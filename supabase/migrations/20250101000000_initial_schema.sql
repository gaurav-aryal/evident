-- EVIDENT Database Schema
-- SOC 2 Compliance Management Platform

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Organizations table
CREATE TABLE organizations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  framework VARCHAR(50) DEFAULT 'SOC2' NOT NULL,
  subscription_status VARCHAR(50) DEFAULT 'trial',
  stripe_customer_id VARCHAR(255),
  stripe_subscription_id VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Users table
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  email VARCHAR(255) UNIQUE NOT NULL,
  full_name VARCHAR(255),
  role VARCHAR(50) DEFAULT 'member' CHECK (role IN ('admin', 'member', 'auditor')),
  auth_id UUID UNIQUE, -- Supabase Auth ID
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_org_id ON users(org_id);
CREATE INDEX idx_users_auth_id ON users(auth_id);

-- SOC 2 Controls table
CREATE TABLE controls (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  code VARCHAR(50) NOT NULL, -- e.g., "CC1.1"
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100) NOT NULL, -- e.g., "Common Criteria", "Access Control"
  status VARCHAR(50) DEFAULT 'not_started' CHECK (status IN ('not_started', 'in_progress', 'pass', 'fail', 'needs_evidence')),
  assigned_to UUID REFERENCES users(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(org_id, code)
);

CREATE INDEX idx_controls_org_id ON controls(org_id);
CREATE INDEX idx_controls_status ON controls(status);
CREATE INDEX idx_controls_category ON controls(category);

-- Evidence files table
CREATE TABLE evidence (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  control_id UUID REFERENCES controls(id) ON DELETE CASCADE,
  org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  file_name VARCHAR(255) NOT NULL,
  file_url TEXT NOT NULL,
  file_type VARCHAR(50),
  file_size BIGINT,
  uploaded_by UUID REFERENCES users(id) ON DELETE SET NULL,
  notes TEXT,
  uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  version INTEGER DEFAULT 1
);

CREATE INDEX idx_evidence_control_id ON evidence(control_id);
CREATE INDEX idx_evidence_org_id ON evidence(org_id);

-- Policies table
CREATE TABLE policies (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  type VARCHAR(100) NOT NULL, -- e.g., "Information Security Policy"
  title VARCHAR(255) NOT NULL,
  file_url TEXT NOT NULL,
  version VARCHAR(50) DEFAULT '1.0',
  status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'archived')),
  approved_by UUID REFERENCES users(id) ON DELETE SET NULL,
  approved_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_policies_org_id ON policies(org_id);
CREATE INDEX idx_policies_type ON policies(type);

-- Policy acknowledgements table
CREATE TABLE policy_acknowledgements (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  policy_id UUID REFERENCES policies(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  acknowledged_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  ip_address VARCHAR(45),
  UNIQUE(policy_id, user_id)
);

CREATE INDEX idx_policy_ack_policy_id ON policy_acknowledgements(policy_id);
CREATE INDEX idx_policy_ack_user_id ON policy_acknowledgements(user_id);

-- Audit logs table
CREATE TABLE audit_logs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action VARCHAR(100) NOT NULL,
  entity_type VARCHAR(50), -- e.g., "control", "evidence", "policy"
  entity_id UUID,
  details JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_audit_logs_org_id ON audit_logs(org_id);
CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_created_at ON audit_logs(created_at);

-- Comments table for collaboration
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  org_id UUID REFERENCES organizations(id) ON DELETE CASCADE,
  control_id UUID REFERENCES controls(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_comments_control_id ON comments(control_id);
CREATE INDEX idx_comments_user_id ON comments(user_id);

-- Functions for updated_at timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Triggers for updated_at
CREATE TRIGGER update_organizations_updated_at BEFORE UPDATE ON organizations FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_controls_updated_at BEFORE UPDATE ON controls FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_policies_updated_at BEFORE UPDATE ON policies FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_comments_updated_at BEFORE UPDATE ON comments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS) Policies

-- Enable RLS on all tables
ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE controls ENABLE ROW LEVEL SECURITY;
ALTER TABLE evidence ENABLE ROW LEVEL SECURITY;
ALTER TABLE policies ENABLE ROW LEVEL SECURITY;
ALTER TABLE policy_acknowledgements ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE comments ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view their own org users" ON users
  FOR SELECT USING (org_id IN (
    SELECT org_id FROM users WHERE auth_id = auth.uid()
  ));

CREATE POLICY "Admins can insert users" ON users
  FOR INSERT WITH CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE auth_id = auth.uid()
      AND role = 'admin'
      AND org_id = users.org_id
    )
  );

CREATE POLICY "Admins can update users" ON users
  FOR UPDATE USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE auth_id = auth.uid()
      AND role = 'admin'
      AND org_id = users.org_id
    )
  );

-- RLS Policies for organizations table
CREATE POLICY "Users can view their own organization" ON organizations
  FOR SELECT USING (id IN (
    SELECT org_id FROM users WHERE auth_id = auth.uid()
  ));

CREATE POLICY "Admins can update their organization" ON organizations
  FOR UPDATE USING (
    id IN (
      SELECT org_id FROM users
      WHERE auth_id = auth.uid()
      AND role = 'admin'
    )
  );

-- RLS Policies for controls table
CREATE POLICY "Users can view their org controls" ON controls
  FOR SELECT USING (org_id IN (
    SELECT org_id FROM users WHERE auth_id = auth.uid()
  ));

CREATE POLICY "Members can update controls" ON controls
  FOR UPDATE USING (org_id IN (
    SELECT org_id FROM users WHERE auth_id = auth.uid()
  ));

-- RLS Policies for evidence table
CREATE POLICY "Users can view their org evidence" ON evidence
  FOR SELECT USING (org_id IN (
    SELECT org_id FROM users WHERE auth_id = auth.uid()
  ));

CREATE POLICY "Users can insert evidence" ON evidence
  FOR INSERT WITH CHECK (org_id IN (
    SELECT org_id FROM users WHERE auth_id = auth.uid()
  ));

CREATE POLICY "Users can delete evidence" ON evidence
  FOR DELETE USING (org_id IN (
    SELECT org_id FROM users WHERE auth_id = auth.uid()
  ));

-- RLS Policies for policies table
CREATE POLICY "Users can view their org policies" ON policies
  FOR SELECT USING (org_id IN (
    SELECT org_id FROM users WHERE auth_id = auth.uid()
  ));

CREATE POLICY "Admins can manage policies" ON policies
  FOR ALL USING (
    org_id IN (
      SELECT org_id FROM users
      WHERE auth_id = auth.uid()
      AND role = 'admin'
    )
  );

-- RLS Policies for comments table
CREATE POLICY "Users can view their org comments" ON comments
  FOR SELECT USING (org_id IN (
    SELECT org_id FROM users WHERE auth_id = auth.uid()
  ));

CREATE POLICY "Users can insert comments" ON comments
  FOR INSERT WITH CHECK (org_id IN (
    SELECT org_id FROM users WHERE auth_id = auth.uid()
  ));

-- RLS Policies for audit logs table
CREATE POLICY "Admins can view audit logs" ON audit_logs
  FOR SELECT USING (
    org_id IN (
      SELECT org_id FROM users
      WHERE auth_id = auth.uid()
      AND role = 'admin'
    )
  );
