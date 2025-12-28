export type Organization = {
  id: string
  name: string
  framework: string
  subscription_status: 'trial' | 'active' | 'inactive' | 'cancelled'
  stripe_customer_id: string | null
  stripe_subscription_id: string | null
  created_at: string
  updated_at: string
}

export type User = {
  id: string
  org_id: string
  email: string
  full_name: string | null
  role: 'admin' | 'member' | 'auditor'
  auth_id: string | null
  created_at: string
  updated_at: string
}

export type Control = {
  id: string
  org_id: string
  code: string
  name: string
  description: string | null
  category: string
  status: 'not_started' | 'in_progress' | 'pass' | 'fail' | 'needs_evidence'
  assigned_to: string | null
  created_at: string
  updated_at: string
}

export type Evidence = {
  id: string
  control_id: string
  org_id: string
  file_name: string
  file_url: string
  file_type: string | null
  file_size: number | null
  uploaded_by: string | null
  notes: string | null
  uploaded_at: string
  version: number
}

export type Policy = {
  id: string
  org_id: string
  type: string
  title: string
  file_url: string
  version: string
  status: 'draft' | 'active' | 'archived'
  approved_by: string | null
  approved_at: string | null
  created_at: string
  updated_at: string
}

export type PolicyAcknowledgement = {
  id: string
  policy_id: string
  user_id: string
  acknowledged_at: string
  ip_address: string | null
}

export type AuditLog = {
  id: string
  org_id: string
  user_id: string | null
  action: string
  entity_type: string | null
  entity_id: string | null
  details: Record<string, any> | null
  created_at: string
}

export type Comment = {
  id: string
  org_id: string
  control_id: string
  user_id: string
  content: string
  created_at: string
  updated_at: string
}

// Compliance dashboard stats
export type ComplianceStats = {
  total_controls: number
  passed_controls: number
  in_progress_controls: number
  failed_controls: number
  needs_evidence_controls: number
  compliance_percentage: number
}

// Control with evidence count
export type ControlWithEvidence = Control & {
  evidence_count: number
  assigned_user: Pick<User, 'id' | 'full_name' | 'email'> | null
}
