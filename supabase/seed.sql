-- SOC 2 Trust Service Criteria - Seed Data
-- These are the core controls for SOC 2 Type I compliance

-- Common Criteria (CC) - Control Environment
INSERT INTO controls (code, name, description, category, status) VALUES
('CC1.1', 'Demonstrate Commitment to Integrity and Ethical Values', 'The entity demonstrates a commitment to integrity and ethical values.', 'Common Criteria - Control Environment', 'not_started'),
('CC1.2', 'Exercise Oversight Responsibility', 'The board of directors demonstrates independence from management and exercises oversight of the development and performance of internal control.', 'Common Criteria - Control Environment', 'not_started'),
('CC1.3', 'Establish Structure, Authority, and Responsibility', 'Management establishes, with board oversight, structures, reporting lines, and appropriate authorities and responsibilities in the pursuit of objectives.', 'Common Criteria - Control Environment', 'not_started'),
('CC1.4', 'Demonstrate Commitment to Competence', 'The entity demonstrates a commitment to attract, develop, and retain competent individuals in alignment with objectives.', 'Common Criteria - Control Environment', 'not_started'),
('CC1.5', 'Enforce Accountability', 'The entity holds individuals accountable for their internal control responsibilities in the pursuit of objectives.', 'Common Criteria - Control Environment', 'not_started'),

-- Common Criteria (CC) - Communication and Information
('CC2.1', 'Obtain and Use Information', 'The entity obtains or generates and uses relevant, quality information to support the functioning of internal control.', 'Common Criteria - Communication', 'not_started'),
('CC2.2', 'Internally Communicate Information', 'The entity internally communicates information, including objectives and responsibilities for internal control, necessary to support the functioning of internal control.', 'Common Criteria - Communication', 'not_started'),
('CC2.3', 'Communicate with External Parties', 'The entity communicates with external parties regarding matters affecting the functioning of internal control.', 'Common Criteria - Communication', 'not_started'),

-- Common Criteria (CC) - Risk Assessment
('CC3.1', 'Specify Suitable Objectives', 'The entity specifies objectives with sufficient clarity to enable the identification and assessment of risks relating to objectives.', 'Common Criteria - Risk Assessment', 'not_started'),
('CC3.2', 'Identify and Analyze Risk', 'The entity identifies risks to the achievement of its objectives across the entity and analyzes risks as a basis for determining how the risks should be managed.', 'Common Criteria - Risk Assessment', 'not_started'),
('CC3.3', 'Assess Fraud Risk', 'The entity considers the potential for fraud in assessing risks to the achievement of objectives.', 'Common Criteria - Risk Assessment', 'not_started'),
('CC3.4', 'Identify and Analyze Significant Change', 'The entity identifies and assesses changes that could significantly impact the system of internal control.', 'Common Criteria - Risk Assessment', 'not_started'),

-- Common Criteria (CC) - Monitoring Activities
('CC4.1', 'Select and Develop Control Activities', 'The entity selects and develops control activities that contribute to the mitigation of risks to the achievement of objectives to acceptable levels.', 'Common Criteria - Monitoring', 'not_started'),
('CC4.2', 'Select and Develop Technology Controls', 'The entity selects and develops general control activities over technology to support the achievement of objectives.', 'Common Criteria - Monitoring', 'not_started'),

-- Common Criteria (CC) - Control Activities
('CC5.1', 'Select and Develop Ongoing Evaluations', 'The entity selects, develops, and performs ongoing and/or separate evaluations to ascertain whether the components of internal control are present and functioning.', 'Common Criteria - Control Activities', 'not_started'),
('CC5.2', 'Evaluate and Communicate Deficiencies', 'The entity evaluates and communicates internal control deficiencies in a timely manner to those parties responsible for taking corrective action.', 'Common Criteria - Control Activities', 'not_started'),

-- Common Criteria (CC) - Logical and Physical Access
('CC6.1', 'Implement Logical Access Security Software', 'The entity implements logical access security software, infrastructure, and architectures over protected information assets to protect them from security events to meet the entity''s objectives.', 'Common Criteria - Logical Access', 'not_started'),
('CC6.2', 'Restrict Logical Access', 'Prior to issuing system credentials and granting system access, the entity registers and authorizes new internal and external users whose access is administered by the entity.', 'Common Criteria - Logical Access', 'not_started'),
('CC6.3', 'Remove Access When Appropriate', 'The entity removes access to systems when appropriate.', 'Common Criteria - Logical Access', 'not_started'),
('CC6.4', 'Restrict Physical Access', 'The entity restricts physical access to facilities and protected information assets to authorized personnel to meet the entity''s objectives.', 'Common Criteria - Physical Access', 'not_started'),
('CC6.5', 'Discontinue Access', 'The entity discontinues logical and physical protections over physical assets only after the ability to read or recover data and software from those assets has been diminished and is no longer required to meet the entity''s objectives.', 'Common Criteria - Physical Access', 'not_started'),
('CC6.6', 'Implement Encryption', 'The entity implements encryption over protected information to meet the entity''s objectives.', 'Common Criteria - Logical Access', 'not_started'),
('CC6.7', 'Restrict Access to Configuration Settings', 'The entity restricts the transmission, movement, and removal of information to authorized internal and external users and processes, and protects it during transmission, movement, or removal to meet the entity''s objectives.', 'Common Criteria - Logical Access', 'not_started'),
('CC6.8', 'Implement Boundary Protection', 'The entity implements controls to prevent or detect and act upon the introduction of unauthorized or malicious software to meet the entity''s objectives.', 'Common Criteria - Logical Access', 'not_started'),

-- Common Criteria (CC) - System Operations
('CC7.1', 'Ensure System Availability', 'To meet its objectives, the entity uses detection and monitoring procedures to identify anomalies; procedures are in place to evaluate anomalies to determine whether they represent security events.', 'Common Criteria - System Operations', 'not_started'),
('CC7.2', 'Address Security Incidents', 'The entity monitors system components and the operation of those components for anomalies that are indicative of malicious acts, natural disasters, and errors affecting the entity''s ability to meet its objectives; anomalies are analyzed to determine whether they represent security events.', 'Common Criteria - System Operations', 'not_started'),
('CC7.3', 'Manage System Availability', 'The entity evaluates security events to determine whether they could or have resulted in a failure of the entity to meet its objectives and, if so, takes actions to prevent or address such failures.', 'Common Criteria - System Operations', 'not_started'),
('CC7.4', 'Respond to Security Incidents', 'The entity responds to identified security incidents by executing a defined incident response program to understand, contain, remediate, and communicate security incidents, as appropriate.', 'Common Criteria - System Operations', 'not_started'),
('CC7.5', 'Implement Change Management', 'The entity identifies, develops, and implements activities to recover from identified security incidents.', 'Common Criteria - System Operations', 'not_started'),

-- Common Criteria (CC) - Change Management
('CC8.1', 'Authorize System Changes', 'The entity authorizes, designs, develops or acquires, configures, documents, tests, approves, and implements changes to infrastructure, data, software, and procedures to meet its objectives.', 'Common Criteria - Change Management', 'not_started'),

-- Common Criteria (CC) - Risk Mitigation
('CC9.1', 'Identify and Assess Vendor Risks', 'The entity identifies, selects, and manages vendors to support both the design and implementation of the entity''s services.', 'Common Criteria - Risk Mitigation', 'not_started'),
('CC9.2', 'Monitor and Evaluate Vendor Performance', 'The entity assesses and monitors the ongoing risks related to vendors to support both the design and implementation of controls.', 'Common Criteria - Risk Mitigation', 'not_started'),

-- Additional Criteria - Availability
('A1.1', 'Ensure Availability', 'The entity maintains, monitors, and evaluates current processing capacity and use of system components to manage capacity demand and to enable the implementation of additional capacity to help meet its objectives.', 'Availability', 'not_started'),
('A1.2', 'Implement Backup and Recovery', 'The entity authorizes, designs, develops or acquires, implements, operates, approves, maintains, and monitors environmental protections, software, data backup processes, and recovery infrastructure to meet its objectives.', 'Availability', 'not_started'),
('A1.3', 'Monitor Availability', 'The entity monitors environmental protections, software, data backup processes, and recovery infrastructure to meet its objectives.', 'Availability', 'not_started');

-- Note: This seed data should be inserted per organization
-- The actual implementation will use a function to copy these controls when a new org is created
