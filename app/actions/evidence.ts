'use server'

import { createClient } from '@/lib/supabase/server'
import { Evidence } from '@/lib/types/database'
import { revalidatePath } from 'next/cache'

export async function getEvidenceByControlId(controlId: string): Promise<Evidence[]> {
  const supabase = await createClient()

  const { data } = await supabase
    .from('evidence')
    .select('*, uploaded_by:users!evidence_uploaded_by_fkey(full_name, email)')
    .eq('control_id', controlId)
    .order('uploaded_at', { ascending: false })

  return (data as any) || []
}

export async function uploadEvidence(formData: FormData) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Not authenticated' }
  }

  const file = formData.get('file') as File
  const controlId = formData.get('controlId') as string
  const notes = formData.get('notes') as string

  if (!file || !controlId) {
    return { error: 'Missing required fields' }
  }

  // Get user and org info
  const { data: userData } = await supabase
    .from('users')
    .select('id, org_id')
    .eq('auth_id', user.id)
    .single()

  if (!userData) {
    return { error: 'User not found' }
  }

  // Upload file to Supabase Storage
  const fileExt = file.name.split('.').pop()
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`
  const filePath = `${userData.org_id}/${controlId}/${fileName}`

  const { error: uploadError } = await supabase.storage
    .from('evidence')
    .upload(filePath, file, {
      cacheControl: '3600',
      upsert: false,
    })

  if (uploadError) {
    return { error: 'Failed to upload file: ' + uploadError.message }
  }

  // Get public URL
  const {
    data: { publicUrl },
  } = supabase.storage.from('evidence').getPublicUrl(filePath)

  // Create evidence record
  const { error: dbError } = await supabase.from('evidence').insert({
    control_id: controlId,
    org_id: userData.org_id,
    file_name: file.name,
    file_url: publicUrl,
    file_type: file.type,
    file_size: file.size,
    uploaded_by: userData.id,
    notes: notes || null,
  })

  if (dbError) {
    return { error: 'Failed to create evidence record: ' + dbError.message }
  }

  revalidatePath(`/controls/${controlId}`)
  revalidatePath('/dashboard')
  return { success: true }
}

export async function deleteEvidence(evidenceId: string, controlId: string) {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: 'Not authenticated' }
  }

  // Get evidence info to delete from storage
  const { data: evidence } = await supabase
    .from('evidence')
    .select('file_url')
    .eq('id', evidenceId)
    .single()

  if (!evidence) {
    return { error: 'Evidence not found' }
  }

  // Delete from database
  const { error: dbError } = await supabase
    .from('evidence')
    .delete()
    .eq('id', evidenceId)

  if (dbError) {
    return { error: 'Failed to delete evidence: ' + dbError.message }
  }

  // Extract file path from URL and delete from storage
  // Note: This is a simplified version. In production, you'd want better path extraction
  try {
    const urlParts = evidence.file_url.split('/evidence/')
    if (urlParts.length > 1) {
      const filePath = urlParts[1]
      await supabase.storage.from('evidence').remove([filePath])
    }
  } catch (error) {
    // Log error but don't fail the request
    console.error('Failed to delete file from storage:', error)
  }

  revalidatePath(`/controls/${controlId}`)
  revalidatePath('/dashboard')
  return { success: true }
}
