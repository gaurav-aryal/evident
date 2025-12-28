'use server'

import { createClient } from '@/lib/supabase/server'
import { Control, ComplianceStats, ControlWithEvidence } from '@/lib/types/database'
import { revalidatePath } from 'next/cache'

export async function getComplianceStats(): Promise<ComplianceStats | null> {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  const { data: userData } = await supabase
    .from('users')
    .select('org_id')
    .eq('auth_id', user.id)
    .single()

  if (!userData) return null

  const { data: controls } = await supabase
    .from('controls')
    .select('status')
    .eq('org_id', userData.org_id)

  if (!controls) return null

  const total = controls.length
  const passed = controls.filter((c) => c.status === 'pass').length
  const in_progress = controls.filter((c) => c.status === 'in_progress').length
  const failed = controls.filter((c) => c.status === 'fail').length
  const needs_evidence = controls.filter((c) => c.status === 'needs_evidence').length

  return {
    total_controls: total,
    passed_controls: passed,
    in_progress_controls: in_progress,
    failed_controls: failed,
    needs_evidence_controls: needs_evidence,
    compliance_percentage: total > 0 ? Math.round((passed / total) * 100) : 0,
  }
}

export async function getControls(): Promise<ControlWithEvidence[]> {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return []

  const { data: userData } = await supabase
    .from('users')
    .select('org_id')
    .eq('auth_id', user.id)
    .single()

  if (!userData) return []

  const { data: controls } = await supabase
    .from('controls')
    .select(
      `
      *,
      evidence:evidence(count),
      assigned_user:users!controls_assigned_to_fkey(id, full_name, email)
    `
    )
    .eq('org_id', userData.org_id)
    .order('code', { ascending: true })

  if (!controls) return []

  return controls.map((c: any) => ({
    ...c,
    evidence_count: c.evidence?.[0]?.count || 0,
    assigned_user: c.assigned_user,
  }))
}

export async function getControlById(id: string): Promise<Control | null> {
  const supabase = await createClient()

  const { data } = await supabase
    .from('controls')
    .select('*')
    .eq('id', id)
    .single()

  return data
}

export async function updateControlStatus(id: string, status: string) {
  const supabase = await createClient()

  const { error } = await supabase
    .from('controls')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id)

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/dashboard')
  revalidatePath('/controls')
  return { success: true }
}

export async function getControlsByCategory() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return {}

  const { data: userData } = await supabase
    .from('users')
    .select('org_id')
    .eq('auth_id', user.id)
    .single()

  if (!userData) return {}

  const { data: controls } = await supabase
    .from('controls')
    .select('*')
    .eq('org_id', userData.org_id)
    .order('code', { ascending: true })

  if (!controls) return {}

  const grouped = controls.reduce((acc: Record<string, Control[]>, control: Control) => {
    if (!acc[control.category]) {
      acc[control.category] = []
    }
    acc[control.category].push(control)
    return acc
  }, {})

  return grouped
}
