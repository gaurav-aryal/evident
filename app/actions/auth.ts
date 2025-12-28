'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export async function signUp(formData: FormData) {
  const supabase = await createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const fullName = formData.get('fullName') as string
  const orgName = formData.get('orgName') as string

  // Sign up the user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  })

  if (authError) {
    return { error: authError.message }
  }

  if (!authData.user) {
    return { error: 'Failed to create user' }
  }

  // Create organization
  const { data: org, error: orgError } = await supabase
    .from('organizations')
    .insert({
      name: orgName,
      framework: 'SOC2',
      subscription_status: 'trial',
    })
    .select()
    .single()

  if (orgError) {
    return { error: 'Failed to create organization: ' + orgError.message }
  }

  // Create user record
  const { error: userError } = await supabase.from('users').insert({
    org_id: org.id,
    email,
    full_name: fullName,
    role: 'admin',
    auth_id: authData.user.id,
  })

  if (userError) {
    return { error: 'Failed to create user record: ' + userError.message }
  }

  // Initialize SOC 2 controls for the organization
  await initializeControls(org.id)

  redirect('/dashboard')
}

export async function signIn(formData: FormData) {
  const supabase = await createClient()

  const email = formData.get('email') as string
  const password = formData.get('password') as string

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    return { error: error.message }
  }

  redirect('/dashboard')
}

export async function signOut() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  redirect('/login')
}

export async function getCurrentUser() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return null
  }

  const { data: userData } = await supabase
    .from('users')
    .select('*, organizations(*)')
    .eq('auth_id', user.id)
    .single()

  return userData
}

async function initializeControls(orgId: string) {
  const supabase = await createClient()

  // SOC 2 controls template
  const controls = [
    {
      org_id: orgId,
      code: 'CC1.1',
      name: 'Demonstrate Commitment to Integrity and Ethical Values',
      description: 'The entity demonstrates a commitment to integrity and ethical values.',
      category: 'Common Criteria - Control Environment',
      status: 'not_started',
    },
    {
      org_id: orgId,
      code: 'CC1.2',
      name: 'Exercise Oversight Responsibility',
      description: 'The board of directors demonstrates independence from management and exercises oversight of the development and performance of internal control.',
      category: 'Common Criteria - Control Environment',
      status: 'not_started',
    },
    {
      org_id: orgId,
      code: 'CC1.3',
      name: 'Establish Structure, Authority, and Responsibility',
      description: 'Management establishes, with board oversight, structures, reporting lines, and appropriate authorities and responsibilities.',
      category: 'Common Criteria - Control Environment',
      status: 'not_started',
    },
    {
      org_id: orgId,
      code: 'CC1.4',
      name: 'Demonstrate Commitment to Competence',
      description: 'The entity demonstrates a commitment to attract, develop, and retain competent individuals.',
      category: 'Common Criteria - Control Environment',
      status: 'not_started',
    },
    {
      org_id: orgId,
      code: 'CC1.5',
      name: 'Enforce Accountability',
      description: 'The entity holds individuals accountable for their internal control responsibilities.',
      category: 'Common Criteria - Control Environment',
      status: 'not_started',
    },
    {
      org_id: orgId,
      code: 'CC6.1',
      name: 'Implement Logical Access Security Software',
      description: 'The entity implements logical access security software, infrastructure, and architectures to protect information assets.',
      category: 'Common Criteria - Logical Access',
      status: 'not_started',
    },
    {
      org_id: orgId,
      code: 'CC6.2',
      name: 'Restrict Logical Access',
      description: 'Prior to issuing system credentials and granting system access, the entity registers and authorizes new users.',
      category: 'Common Criteria - Logical Access',
      status: 'not_started',
    },
    {
      org_id: orgId,
      code: 'CC6.3',
      name: 'Remove Access When Appropriate',
      description: 'The entity removes access to systems when appropriate.',
      category: 'Common Criteria - Logical Access',
      status: 'not_started',
    },
    {
      org_id: orgId,
      code: 'CC6.6',
      name: 'Implement Encryption',
      description: 'The entity implements encryption over protected information.',
      category: 'Common Criteria - Logical Access',
      status: 'not_started',
    },
    {
      org_id: orgId,
      code: 'CC7.2',
      name: 'Address Security Incidents',
      description: 'The entity monitors system components for anomalies that are indicative of malicious acts or errors.',
      category: 'Common Criteria - System Operations',
      status: 'not_started',
    },
    {
      org_id: orgId,
      code: 'CC7.4',
      name: 'Respond to Security Incidents',
      description: 'The entity responds to identified security incidents by executing a defined incident response program.',
      category: 'Common Criteria - System Operations',
      status: 'not_started',
    },
    {
      org_id: orgId,
      code: 'CC8.1',
      name: 'Authorize System Changes',
      description: 'The entity authorizes, designs, develops, tests, approves, and implements changes to infrastructure and software.',
      category: 'Common Criteria - Change Management',
      status: 'not_started',
    },
    {
      org_id: orgId,
      code: 'CC9.1',
      name: 'Identify and Assess Vendor Risks',
      description: 'The entity identifies, selects, and manages vendors to support services.',
      category: 'Common Criteria - Risk Mitigation',
      status: 'not_started',
    },
    {
      org_id: orgId,
      code: 'A1.2',
      name: 'Implement Backup and Recovery',
      description: 'The entity implements data backup processes and recovery infrastructure.',
      category: 'Availability',
      status: 'not_started',
    },
  ]

  await supabase.from('controls').insert(controls)
}
