// Database initialization/migration endpoint for Vercel serverless
import { query, getPool } from './_lib/db.js';
import { cors } from './_lib/auth.js';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';

// Length-independent constant-time comparison. crypto.timingSafeEqual throws
// when the buffers differ in length, so hash both sides to a fixed width first.
function timingSafeEquals(a, b) {
  const ha = crypto.createHash('sha256').update(String(a)).digest();
  const hb = crypto.createHash('sha256').update(String(b)).digest();
  return crypto.timingSafeEqual(ha, hb);
}

export default async function handler(req, res) {
  if (cors(req, res)) return;

  // Only allow POST for initialization
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed. Use POST to initialize database.' });
  }

  // Require a secret key to initialize.
  //
  // This gate previously accepted a hardcoded literal ('plasticsurg2024') that
  // is committed to this repository, as an unconditional second key that
  // setting INIT_SECRET did not disable. Worse, when INIT_SECRET was UNSET the
  // comparison `undefined !== undefined` was false and short-circuited the
  // `&&`, so a request carrying no secret at all passed. Either way an
  // unauthenticated caller could run the full DDL plus migrateRoles(), which
  // rewrites users.role across the table, and seed an admin account.
  //
  // Fail closed: no configured secret means the endpoint is disabled.
  const expected = process.env.INIT_SECRET;
  if (!expected) {
    console.error('init-db called but INIT_SECRET is not configured — refusing.');
    return res.status(503).json({ error: 'Database initialization is disabled' });
  }

  const provided = req.headers['x-init-secret'] || req.body?.secret;
  if (typeof provided !== 'string' || !timingSafeEquals(provided, expected)) {
    return res.status(403).json({ error: 'Invalid initialization secret' });
  }

  try {
    console.log('Starting database initialization...');

    // Create tables
    await createTables();
    
    // Create default admin user
    await createDefaultUsers();

    res.status(200).json({ 
      success: true, 
      message: 'Database initialized successfully',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Database initialization error:', error);
    res.status(500).json({ 
      error: 'Database initialization failed', 
      message: error.message 
    });
  }
}

async function createTables() {
  const schema = `
    -- Users table
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      username VARCHAR(100) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      email VARCHAR(255),
      full_name VARCHAR(255),
      role VARCHAR(50) DEFAULT 'house_officer',
      training_level VARCHAR(50) DEFAULT 'house_officer',
      is_approved BOOLEAN DEFAULT FALSE,
      is_active BOOLEAN DEFAULT TRUE,
      must_change_password BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      last_login TIMESTAMP
    );
    
    -- Add must_change_password column if it doesn't exist (for existing databases)
    DO $$ 
    BEGIN 
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'must_change_password') THEN
        ALTER TABLE users ADD COLUMN must_change_password BOOLEAN DEFAULT FALSE;
      END IF;
    END $$;

    -- Add phone column for WhatsApp contact
    DO $$ 
    BEGIN 
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'users' AND column_name = 'phone') THEN
        ALTER TABLE users ADD COLUMN phone VARCHAR(50);
      END IF;
    END $$;

    -- Patients table
    CREATE TABLE IF NOT EXISTS patients (
      id SERIAL PRIMARY KEY,
      hospital_number VARCHAR(100) UNIQUE,
      first_name VARCHAR(100) NOT NULL,
      last_name VARCHAR(100) NOT NULL,
      full_name VARCHAR(255) GENERATED ALWAYS AS (first_name || ' ' || last_name) STORED,
      date_of_birth DATE,
      gender VARCHAR(20),
      phone VARCHAR(50),
      email VARCHAR(255),
      address TEXT,
      blood_group VARCHAR(10),
      allergies TEXT,
      medical_history TEXT,
      primary_diagnosis TEXT,
      secondary_diagnoses JSONB DEFAULT '[]',
      ward VARCHAR(100),
      bed_number VARCHAR(50),
      emergency_contact_name VARCHAR(255),
      emergency_contact_phone VARCHAR(50),
      created_by INTEGER REFERENCES users(id),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    
    -- Add diagnosis columns if they don't exist (for existing databases)
    DO $$ 
    BEGIN 
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'patients' AND column_name = 'primary_diagnosis') THEN
        ALTER TABLE patients ADD COLUMN primary_diagnosis TEXT;
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'patients' AND column_name = 'secondary_diagnoses') THEN
        ALTER TABLE patients ADD COLUMN secondary_diagnoses JSONB DEFAULT '[]';
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'patients' AND column_name = 'patient_type') THEN
        ALTER TABLE patients ADD COLUMN patient_type VARCHAR(50) DEFAULT 'primary';
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'patients' AND column_name = 'consulting_unit') THEN
        ALTER TABLE patients ADD COLUMN consulting_unit VARCHAR(255);
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'patients' AND column_name = 'referring_hospital') THEN
        ALTER TABLE patients ADD COLUMN referring_hospital VARCHAR(255);
      END IF;
    END $$;

    -- Treatment Plans table
    CREATE TABLE IF NOT EXISTS treatment_plans (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      diagnosis TEXT NOT NULL,
      treatment_type VARCHAR(100),
      description TEXT,
      objectives JSONB DEFAULT '[]',
      procedures JSONB DEFAULT '[]',
      medications JSONB DEFAULT '[]',
      investigations JSONB DEFAULT '[]',
      follow_up_schedule JSONB DEFAULT '[]',
      medical_team JSONB,
      discharge_plan JSONB,
      notes TEXT,
      status VARCHAR(50) DEFAULT 'draft',
      created_by INTEGER REFERENCES users(id),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Treatment Plan Modifications table (for approval workflow)
    CREATE TABLE IF NOT EXISTS treatment_plan_modifications (
      id SERIAL PRIMARY KEY,
      plan_id INTEGER REFERENCES treatment_plans(id) ON DELETE CASCADE,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      patient_name VARCHAR(255),
      
      -- Who requested the modification
      requested_by VARCHAR(255) NOT NULL,
      requested_by_role VARCHAR(50) NOT NULL,
      requested_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      
      -- Source of modification
      source VARCHAR(50) DEFAULT 'direct_edit',
      ward_round_id INTEGER,
      mdt_session_id INTEGER,
      specialty_input VARCHAR(255),
      
      -- What's being modified
      modification_type VARCHAR(50) NOT NULL,
      modification_action VARCHAR(50) NOT NULL,
      original_value JSONB,
      proposed_value JSONB NOT NULL,
      reason TEXT NOT NULL,
      clinical_justification TEXT,
      
      -- Approval status
      status VARCHAR(50) DEFAULT 'pending',
      priority VARCHAR(50) DEFAULT 'routine',
      
      -- Approval details
      reviewed_by VARCHAR(255),
      reviewed_by_role VARCHAR(50),
      reviewed_at TIMESTAMP,
      review_comments TEXT,
      
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Surgeries table
    CREATE TABLE IF NOT EXISTS surgeries (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      procedure_name VARCHAR(255) NOT NULL,
      procedure_type VARCHAR(100),
      scheduled_date TIMESTAMP NOT NULL,
      estimated_duration INTEGER,
      surgeon_id INTEGER REFERENCES users(id),
      anesthesia_type VARCHAR(100),
      operating_room VARCHAR(100),
      pre_op_notes TEXT,
      post_op_notes TEXT,
      required_equipment JSONB DEFAULT '[]',
      status VARCHAR(50) DEFAULT 'scheduled',
      actual_start_time TIMESTAMP,
      actual_end_time TIMESTAMP,
      created_by INTEGER REFERENCES users(id),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Add surgery booking demographic/planning columns if they don't exist
    DO $$
    BEGIN
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'surgeries' AND column_name = 'diagnosis') THEN
        ALTER TABLE surgeries ADD COLUMN diagnosis TEXT;
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'surgeries' AND column_name = 'primary_surgeon') THEN
        ALTER TABLE surgeries ADD COLUMN primary_surgeon VARCHAR(255);
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'surgeries' AND column_name = 'start_time') THEN
        ALTER TABLE surgeries ADD COLUMN start_time VARCHAR(10);
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'surgeries' AND column_name = 'case_category') THEN
        ALTER TABLE surgeries ADD COLUMN case_category VARCHAR(50);
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'surgeries' AND column_name = 'ward') THEN
        ALTER TABLE surgeries ADD COLUMN ward VARCHAR(100);
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'surgeries' AND column_name = 'patient_age_at_booking') THEN
        ALTER TABLE surgeries ADD COLUMN patient_age_at_booking INTEGER;
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'surgeries' AND column_name = 'patient_gender') THEN
        ALTER TABLE surgeries ADD COLUMN patient_gender VARCHAR(20);
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'surgeries' AND column_name = 'needs_blood_transfusion') THEN
        ALTER TABLE surgeries ADD COLUMN needs_blood_transfusion BOOLEAN DEFAULT FALSE;
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'surgeries' AND column_name = 'blood_units_requested') THEN
        ALTER TABLE surgeries ADD COLUMN blood_units_requested INTEGER DEFAULT 0;
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'surgeries' AND column_name = 'is_emergency') THEN
        ALTER TABLE surgeries ADD COLUMN is_emergency BOOLEAN DEFAULT FALSE;
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'surgeries' AND column_name = 'is_diabetic') THEN
        ALTER TABLE surgeries ADD COLUMN is_diabetic BOOLEAN DEFAULT FALSE;
      END IF;
    END $$;

    -- Admissions table
    CREATE TABLE IF NOT EXISTS admissions (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      admission_date TIMESTAMP NOT NULL,
      discharge_date TIMESTAMP,
      ward VARCHAR(100),
      bed_number VARCHAR(50),
      admitting_diagnosis TEXT,
      discharge_diagnosis TEXT,
      status VARCHAR(50) DEFAULT 'admitted',
      notes TEXT,
      created_by INTEGER REFERENCES users(id),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    -- Persistent HO assignment + admission geo-stamp (idempotent for existing DBs)
    ALTER TABLE admissions ADD COLUMN IF NOT EXISTS assigned_house_officer VARCHAR(255);
    ALTER TABLE admissions ADD COLUMN IF NOT EXISTS assigned_house_officer_id VARCHAR(100);
    ALTER TABLE admissions ADD COLUMN IF NOT EXISTS assigned_unit VARCHAR(50);
    ALTER TABLE admissions ADD COLUMN IF NOT EXISTS admission_lat DECIMAL(10,7);
    ALTER TABLE admissions ADD COLUMN IF NOT EXISTS admission_lng DECIMAL(10,7);
    ALTER TABLE admissions ADD COLUMN IF NOT EXISTS admission_accuracy_m INTEGER;
    ALTER TABLE admissions ADD COLUMN IF NOT EXISTS admission_address TEXT;
    ALTER TABLE admissions ADD COLUMN IF NOT EXISTS admission_geofence VARCHAR(255);

    -- Lab Orders table
    CREATE TABLE IF NOT EXISTS lab_orders (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      test_type VARCHAR(255) NOT NULL,
      test_name VARCHAR(255),
      priority VARCHAR(50) DEFAULT 'routine',
      clinical_notes TEXT,
      status VARCHAR(50) DEFAULT 'pending',
      results JSONB,
      ordered_by INTEGER REFERENCES users(id),
      ordered_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      completed_at TIMESTAMP,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Prescriptions table
    CREATE TABLE IF NOT EXISTS prescriptions (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      medication_name VARCHAR(255) NOT NULL,
      dosage VARCHAR(100),
      frequency VARCHAR(100),
      duration VARCHAR(100),
      route VARCHAR(100),
      instructions TEXT,
      status VARCHAR(50) DEFAULT 'active',
      prescribed_by INTEGER REFERENCES users(id),
      prescribed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Wound Care Records table
    CREATE TABLE IF NOT EXISTS wound_care_records (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      wound_location VARCHAR(255),
      wound_type VARCHAR(100),
      wound_size TEXT,
      wound_stage VARCHAR(50),
      treatment_provided TEXT,
      dressing_used TEXT,
      observations TEXT,
      next_dressing_date DATE,
      images JSONB DEFAULT '[]',
      recorded_by INTEGER REFERENCES users(id),
      recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- CME Records table
    CREATE TABLE IF NOT EXISTS cme_records (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      topic_id VARCHAR(100),
      topic_title VARCHAR(255),
      category VARCHAR(100),
      score DECIMAL(5,2),
      total_questions INTEGER,
      correct_answers INTEGER,
      time_spent INTEGER,
      completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- CBT Tests table (Computer-Based Test definitions)
    CREATE TABLE IF NOT EXISTS cbt_tests (
      id SERIAL PRIMARY KEY,
      test_number INTEGER NOT NULL,
      level VARCHAR(50) NOT NULL,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      questions JSONB NOT NULL DEFAULT '[]',
      duration INTEGER DEFAULT 600,
      total_marks INTEGER DEFAULT 100,
      pass_mark INTEGER DEFAULT 50,
      scheduled_day VARCHAR(20) DEFAULT 'Tuesday',
      scheduled_time_start VARCHAR(10) DEFAULT '08:00',
      scheduled_time_end VARCHAR(10) DEFAULT '10:00',
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(test_number, level)
    );

    -- CBT Attempts table (User test attempts)
    CREATE TABLE IF NOT EXISTS cbt_attempts (
      id SERIAL PRIMARY KEY,
      test_id INTEGER REFERENCES cbt_tests(id) ON DELETE CASCADE,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      level VARCHAR(50) NOT NULL,
      test_number INTEGER NOT NULL,
      start_time TIMESTAMP NOT NULL,
      end_time TIMESTAMP,
      answers JSONB DEFAULT '{}',
      score INTEGER DEFAULT 0,
      total_marks INTEGER DEFAULT 100,
      percentage DECIMAL(5,2) DEFAULT 0,
      passed BOOLEAN DEFAULT FALSE,
      completed BOOLEAN DEFAULT FALSE,
      flagged_for_review JSONB DEFAULT '[]',
      tab_switch_count INTEGER DEFAULT 0,
      suspicious_activity BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(user_id, level, test_number)
    );
    
    -- Training Progress table (CME topic completions)
    CREATE TABLE IF NOT EXISTS training_progress (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      topic_id VARCHAR(255) NOT NULL,
      level VARCHAR(50) DEFAULT 'house_officer',
      completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(user_id, topic_id)
    );

    -- Trainee Rotations table
    CREATE TABLE IF NOT EXISTS trainee_rotations (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      level VARCHAR(50) NOT NULL,
      department VARCHAR(255) DEFAULT 'Plastic Surgery',
      start_date DATE NOT NULL,
      expected_end_date DATE NOT NULL,
      actual_end_date DATE,
      status VARCHAR(50) DEFAULT 'active',
      extension_count INTEGER DEFAULT 0,
      extension_reasons JSONB DEFAULT '[]',
      sign_out_approved BOOLEAN DEFAULT FALSE,
      sign_out_approved_by INTEGER REFERENCES users(id),
      sign_out_approved_at TIMESTAMP,
      sign_out_comments TEXT,
      self_assessment JSONB,
      supervisor_feedback JSONB,
      final_score DECIMAL(5,2),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Performance Snapshots table (Weekly performance records)
    CREATE TABLE IF NOT EXISTS performance_snapshots (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      rotation_id INTEGER REFERENCES trainee_rotations(id) ON DELETE CASCADE,
      week_number INTEGER NOT NULL,
      cbt_score DECIMAL(5,2) DEFAULT 0,
      patient_care_score DECIMAL(5,2) DEFAULT 0,
      duty_promptness_score DECIMAL(5,2) DEFAULT 0,
      attendance_score DECIMAL(5,2) DEFAULT 0,
      overall_score DECIMAL(5,2) DEFAULT 0,
      snapshot_date DATE NOT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Activity Logs table (Track all user activities)
    CREATE TABLE IF NOT EXISTS activity_logs (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      activity_type VARCHAR(100) NOT NULL,
      description TEXT NOT NULL,
      points INTEGER DEFAULT 0,
      reference_type VARCHAR(100),
      reference_id INTEGER,
      metadata JSONB DEFAULT '{}',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Duty Assignments table
    CREATE TABLE IF NOT EXISTS duty_assignments (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      category VARCHAR(100),
      priority VARCHAR(20) DEFAULT 'medium',
      assigned_by INTEGER REFERENCES users(id),
      assigned_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      due_at TIMESTAMP NOT NULL,
      responded_at TIMESTAMP,
      completed_at TIMESTAMP,
      status VARCHAR(50) DEFAULT 'pending',
      promptness_score INTEGER,
      completion_notes TEXT,
      outcome VARCHAR(100),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Ward Rounds table
    CREATE TABLE IF NOT EXISTS ward_rounds (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      admission_id INTEGER REFERENCES admissions(id),
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      round_date DATE NOT NULL,
      round_type VARCHAR(50) DEFAULT 'routine',
      findings TEXT,
      plan TEXT,
      vital_signs JSONB DEFAULT '{}',
      current_medications JSONB DEFAULT '[]',
      new_orders JSONB DEFAULT '[]',
      consultant_instructions TEXT,
      issues JSONB DEFAULT '[]',
      nursing_notes TEXT,
      addendum TEXT,
      consultant_reviewed BOOLEAN DEFAULT FALSE,
      consultant_reviewed_by INTEGER REFERENCES users(id),
      consultant_reviewed_at TIMESTAMP,
      consultant_feedback TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Discharge Summaries table
    CREATE TABLE IF NOT EXISTS discharge_summaries (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      admission_id INTEGER REFERENCES admissions(id) ON DELETE CASCADE,
      prepared_by INTEGER REFERENCES users(id),
      discharge_date DATE NOT NULL,
      admission_date DATE,
      primary_diagnosis TEXT NOT NULL,
      secondary_diagnoses JSONB DEFAULT '[]',
      hospital_course TEXT,
      procedures JSONB DEFAULT '[]',
      investigations JSONB DEFAULT '[]',
      discharge_medications JSONB DEFAULT '[]',
      follow_up_instructions TEXT,
      follow_up_date DATE,
      follow_up_clinic VARCHAR(255),
      dietary_advice TEXT,
      activity_restrictions TEXT,
      wound_care_instructions TEXT,
      warning_symptoms JSONB DEFAULT '[]',
      emergency_contact VARCHAR(255),
      referrals JSONB DEFAULT '[]',
      condition_on_discharge VARCHAR(100),
      discharge_type VARCHAR(50) DEFAULT 'routine',
      notes TEXT,
      status VARCHAR(50) DEFAULT 'draft',
      approved_by INTEGER REFERENCES users(id),
      approved_at TIMESTAMP,
      approval_feedback TEXT,
      required_changes JSONB DEFAULT '[]',
      amendments JSONB DEFAULT '[]',
      finalized_at TIMESTAMP,
      self_assessment JSONB,
      supervisor_feedback JSONB,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Audit Log table
    CREATE TABLE IF NOT EXISTS audit_log (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id),
      action VARCHAR(100) NOT NULL,
      entity_type VARCHAR(100),
      entity_id INTEGER,
      old_values JSONB,
      new_values JSONB,
      ip_address VARCHAR(50),
      user_agent TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Audit Logs table (HIPAA compliance - PHI access tracking + geo-stamped clinical actions)
    CREATE TABLE IF NOT EXISTS audit_logs (
      id SERIAL PRIMARY KEY,
      user_id VARCHAR(100),
      user_name VARCHAR(255),
      user_role VARCHAR(100),
      action VARCHAR(50) NOT NULL,
      resource_type VARCHAR(100) NOT NULL,
      resource_id VARCHAR(255) NOT NULL,
      resource_identifier VARCHAR(255),
      details TEXT,
      ip_address VARCHAR(100),
      timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      latitude DECIMAL(10,7),
      longitude DECIMAL(10,7),
      accuracy_meters INTEGER,
      geofence_name VARCHAR(255),
      is_inside_geofence BOOLEAN,
      address TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_audit_logs_user ON audit_logs(user_id);
    CREATE INDEX IF NOT EXISTS idx_audit_logs_resource ON audit_logs(resource_type, resource_id);
    CREATE INDEX IF NOT EXISTS idx_audit_logs_timestamp ON audit_logs(timestamp DESC);
    -- Idempotent geo column upgrades for existing databases
    ALTER TABLE audit_logs ADD COLUMN IF NOT EXISTS latitude DECIMAL(10,7);
    ALTER TABLE audit_logs ADD COLUMN IF NOT EXISTS longitude DECIMAL(10,7);
    ALTER TABLE audit_logs ADD COLUMN IF NOT EXISTS accuracy_meters INTEGER;
    ALTER TABLE audit_logs ADD COLUMN IF NOT EXISTS geofence_name VARCHAR(255);
    ALTER TABLE audit_logs ADD COLUMN IF NOT EXISTS is_inside_geofence BOOLEAN;
    ALTER TABLE audit_logs ADD COLUMN IF NOT EXISTS address TEXT;

    -- Sync Queue table (for offline sync)
    CREATE TABLE IF NOT EXISTS sync_queue (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id),
      entity_type VARCHAR(100) NOT NULL,
      entity_id VARCHAR(100),
      action VARCHAR(50) NOT NULL,
      data JSONB,
      status VARCHAR(50) DEFAULT 'pending',
      error_message TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      processed_at TIMESTAMP
    );

    -- Push Subscriptions table (for web push notifications)
    CREATE TABLE IF NOT EXISTS push_subscriptions (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      endpoint TEXT NOT NULL,
      keys JSONB NOT NULL,
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(user_id, endpoint)
    );

    -- MDT Patient Teams table (Multidisciplinary Team)
    CREATE TABLE IF NOT EXISTS mdt_patient_teams (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE UNIQUE,
      patient_name VARCHAR(255),
      hospital_number VARCHAR(100),
      primary_specialty VARCHAR(255) DEFAULT 'Plastic Surgery',
      is_active BOOLEAN DEFAULT TRUE,
      specialties JSONB DEFAULT '[]',
      team_reviews JSONB DEFAULT '[]',
      weekly_harmonizations JSONB DEFAULT '[]',
      referral JSONB DEFAULT '{}'::jsonb,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Add team_reviews and weekly_harmonizations columns if they don't exist (for existing databases)
    DO $$
    BEGIN
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'mdt_patient_teams' AND column_name = 'team_reviews') THEN
        ALTER TABLE mdt_patient_teams ADD COLUMN team_reviews JSONB DEFAULT '[]';
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'mdt_patient_teams' AND column_name = 'weekly_harmonizations') THEN
        ALTER TABLE mdt_patient_teams ADD COLUMN weekly_harmonizations JSONB DEFAULT '[]';
      END IF;
      -- Addendum v2.1: carry referring-team details into the MDT
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'mdt_patient_teams' AND column_name = 'referral') THEN
        ALTER TABLE mdt_patient_teams ADD COLUMN referral JSONB DEFAULT '{}'::jsonb;
      END IF;
    END $$;

    -- MDT Meetings table
    CREATE TABLE IF NOT EXISTS mdt_meetings (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      patient_name VARCHAR(255),
      hospital_number VARCHAR(100),
      meeting_title VARCHAR(255),
      meeting_date DATE NOT NULL,
      meeting_time VARCHAR(20),
      location VARCHAR(255),
      meeting_type VARCHAR(50) DEFAULT 'routine',
      status VARCHAR(50) DEFAULT 'scheduled',
      agenda TEXT,
      attending_specialties JSONB DEFAULT '[]',
      discussion_points TEXT,
      decisions_made TEXT,
      action_items JSONB DEFAULT '[]',
      next_meeting_date DATE,
      created_by VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- MDT Contact Logs table
    CREATE TABLE IF NOT EXISTS mdt_contact_logs (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      patient_name VARCHAR(255),
      hospital_number VARCHAR(100),
      specialty_id VARCHAR(100),
      specialty_name VARCHAR(255),
      contact_type VARCHAR(50),
      contact_date DATE NOT NULL,
      contact_time VARCHAR(20),
      contacted_person VARCHAR(255),
      reason TEXT,
      discussion_summary TEXT,
      outcome TEXT,
      follow_up_required BOOLEAN DEFAULT FALSE,
      follow_up_date DATE,
      created_by VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Create indexes
    CREATE INDEX IF NOT EXISTS idx_patients_hospital_number ON patients(hospital_number);
    CREATE INDEX IF NOT EXISTS idx_patients_name ON patients(last_name, first_name);
    CREATE INDEX IF NOT EXISTS idx_surgeries_date ON surgeries(scheduled_date);
    CREATE INDEX IF NOT EXISTS idx_surgeries_patient ON surgeries(patient_id);
    CREATE INDEX IF NOT EXISTS idx_admissions_patient ON admissions(patient_id);
    CREATE INDEX IF NOT EXISTS idx_admissions_status ON admissions(status);
    CREATE INDEX IF NOT EXISTS idx_lab_orders_patient ON lab_orders(patient_id);
    CREATE INDEX IF NOT EXISTS idx_audit_log_user ON audit_log(user_id);
    CREATE INDEX IF NOT EXISTS idx_audit_log_created ON audit_log(created_at);
    
    -- CBT Indexes
    CREATE INDEX IF NOT EXISTS idx_cbt_tests_level ON cbt_tests(level);
    CREATE INDEX IF NOT EXISTS idx_cbt_attempts_user ON cbt_attempts(user_id);
    CREATE INDEX IF NOT EXISTS idx_cbt_attempts_level ON cbt_attempts(level);
    CREATE INDEX IF NOT EXISTS idx_cbt_attempts_completed ON cbt_attempts(completed);
    
    -- Rotation Indexes
    CREATE INDEX IF NOT EXISTS idx_rotations_user ON trainee_rotations(user_id);
    CREATE INDEX IF NOT EXISTS idx_rotations_status ON trainee_rotations(status);
    CREATE INDEX IF NOT EXISTS idx_rotations_level ON trainee_rotations(level);
    
    -- Performance Indexes
    CREATE INDEX IF NOT EXISTS idx_performance_user ON performance_snapshots(user_id);
    CREATE INDEX IF NOT EXISTS idx_performance_rotation ON performance_snapshots(rotation_id);
    CREATE INDEX IF NOT EXISTS idx_performance_date ON performance_snapshots(snapshot_date);
    
    -- Activity Indexes
    CREATE INDEX IF NOT EXISTS idx_activity_user ON activity_logs(user_id);
    CREATE INDEX IF NOT EXISTS idx_activity_type ON activity_logs(activity_type);
    CREATE INDEX IF NOT EXISTS idx_activity_created ON activity_logs(created_at);
    
    -- Duty Indexes
    CREATE INDEX IF NOT EXISTS idx_duties_user ON duty_assignments(user_id);
    CREATE INDEX IF NOT EXISTS idx_duties_status ON duty_assignments(status);
    CREATE INDEX IF NOT EXISTS idx_duties_due ON duty_assignments(due_at);
    
    -- Ward Round Indexes
    CREATE INDEX IF NOT EXISTS idx_ward_rounds_patient ON ward_rounds(patient_id);
    CREATE INDEX IF NOT EXISTS idx_ward_rounds_user ON ward_rounds(user_id);
    CREATE INDEX IF NOT EXISTS idx_ward_rounds_date ON ward_rounds(round_date);
    
    -- Discharge Indexes
    CREATE INDEX IF NOT EXISTS idx_discharge_patient ON discharge_summaries(patient_id);
    CREATE INDEX IF NOT EXISTS idx_discharge_admission ON discharge_summaries(admission_id);
    
    -- MDT Indexes
    CREATE INDEX IF NOT EXISTS idx_mdt_teams_patient ON mdt_patient_teams(patient_id);
    CREATE INDEX IF NOT EXISTS idx_mdt_teams_active ON mdt_patient_teams(is_active);
    CREATE INDEX IF NOT EXISTS idx_mdt_meetings_patient ON mdt_meetings(patient_id);
    CREATE INDEX IF NOT EXISTS idx_mdt_meetings_date ON mdt_meetings(meeting_date);
    CREATE INDEX IF NOT EXISTS idx_mdt_meetings_status ON mdt_meetings(status);
    CREATE INDEX IF NOT EXISTS idx_mdt_contacts_patient ON mdt_contact_logs(patient_id);
    CREATE INDEX IF NOT EXISTS idx_mdt_contacts_date ON mdt_contact_logs(contact_date);

    -- MDT Documentation table (co-managing team notes)
    CREATE TABLE IF NOT EXISTS mdt_documentation (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      team_name VARCHAR(255) NOT NULL,
      documenter_name VARCHAR(255),
      documenter_role VARCHAR(100),
      documentation_type VARCHAR(50) DEFAULT 'text',
      content TEXT NOT NULL,
      input_method VARCHAR(50) DEFAULT 'typed',
      created_by VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE INDEX IF NOT EXISTS idx_mdt_docs_patient ON mdt_documentation(patient_id);
    CREATE INDEX IF NOT EXISTS idx_mdt_docs_team ON mdt_documentation(team_name);
    CREATE INDEX IF NOT EXISTS idx_mdt_docs_created ON mdt_documentation(created_at);

    -- Blood Transfusion Records table
    CREATE TABLE IF NOT EXISTS blood_transfusions (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      transfusion_date DATE NOT NULL,
      blood_product VARCHAR(100) NOT NULL,
      blood_group VARCHAR(20),
      units INTEGER DEFAULT 1,
      indication TEXT,
      pre_transfusion_hb DECIMAL(5,2),
      post_transfusion_hb DECIMAL(5,2),
      status VARCHAR(50) DEFAULT 'pending',
      adverse_reactions TEXT,
      administered_by VARCHAR(255),
      verified_by VARCHAR(255),
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Burn Patients table
    CREATE TABLE IF NOT EXISTS burn_patients (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      admission_date DATE NOT NULL,
      burn_date DATE,
      mechanism VARCHAR(255),
      tbsa_percentage DECIMAL(5,2) NOT NULL,
      burn_depth VARCHAR(100),
      burn_areas JSONB DEFAULT '[]',
      inhalation_injury BOOLEAN DEFAULT FALSE,
      baux_score INTEGER,
      fluid_requirements JSONB DEFAULT '{}',
      disposition VARCHAR(100),
      status VARCHAR(50) DEFAULT 'admitted',
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Diabetic Foot Assessments table (Limb Salvage)
    CREATE TABLE IF NOT EXISTS diabetic_foot_assessments (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      assessment_date DATE NOT NULL,
      affected_limb VARCHAR(50),
      wagner_grade INTEGER,
      texas_stage VARCHAR(10),
      wifi_wound INTEGER,
      wifi_ischemia INTEGER,
      wifi_infection INTEGER,
      wifi_score INTEGER,
      abi_left DECIMAL(4,2),
      abi_right DECIMAL(4,2),
      tbi_left DECIMAL(4,2),
      tbi_right DECIMAL(4,2),
      risk_category VARCHAR(50),
      treatment_plan TEXT,
      amputation_risk VARCHAR(50),
      status VARCHAR(50) DEFAULT 'active',
      assessed_by VARCHAR(255),
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Preoperative Assessments table
    CREATE TABLE IF NOT EXISTS preoperative_assessments (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      surgery_id INTEGER REFERENCES surgeries(id),
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      assessment_date DATE NOT NULL,
      asa_class INTEGER,
      mallampati_score INTEGER,
      airway_assessment JSONB DEFAULT '{}',
      cardiovascular JSONB DEFAULT '{}',
      respiratory JSONB DEFAULT '{}',
      renal JSONB DEFAULT '{}',
      hepatic JSONB DEFAULT '{}',
      endocrine JSONB DEFAULT '{}',
      hematologic JSONB DEFAULT '{}',
      current_medications JSONB DEFAULT '[]',
      allergies TEXT,
      fasting_status TEXT,
      consent_obtained BOOLEAN DEFAULT FALSE,
      blood_available BOOLEAN DEFAULT FALSE,
      icu_bed_reserved BOOLEAN DEFAULT FALSE,
      fitness_for_surgery VARCHAR(50),
      anesthesia_plan TEXT,
      assessed_by VARCHAR(255),
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- DVT Risk Assessments table
    CREATE TABLE IF NOT EXISTS dvt_assessments (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      assessment_date DATE NOT NULL,
      assessment_type VARCHAR(50) DEFAULT 'caprini',
      risk_factors JSONB DEFAULT '[]',
      score INTEGER DEFAULT 0,
      risk_level VARCHAR(50),
      prophylaxis_recommended TEXT,
      prophylaxis_given BOOLEAN DEFAULT FALSE,
      contraindications TEXT,
      assessed_by VARCHAR(255),
      status VARCHAR(50) DEFAULT 'active',
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Pressure Sore Assessments table (Braden Scale)
    CREATE TABLE IF NOT EXISTS pressure_sore_assessments (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      assessment_date DATE NOT NULL,
      assessment_type VARCHAR(50) DEFAULT 'braden',
      sensory_perception INTEGER,
      moisture INTEGER,
      activity INTEGER,
      mobility INTEGER,
      nutrition INTEGER,
      friction_shear INTEGER,
      score INTEGER DEFAULT 0,
      risk_level VARCHAR(50),
      prevention_measures JSONB DEFAULT '[]',
      existing_ulcers JSONB DEFAULT '[]',
      assessed_by VARCHAR(255),
      status VARCHAR(50) DEFAULT 'active',
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Nutritional Assessments table
    CREATE TABLE IF NOT EXISTS nutritional_assessments (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      assessment_date DATE NOT NULL,
      assessment_type VARCHAR(50) DEFAULT 'must',
      bmi DECIMAL(5,2),
      weight_loss_percentage DECIMAL(5,2),
      acute_illness_effect BOOLEAN DEFAULT FALSE,
      score INTEGER DEFAULT 0,
      risk_level VARCHAR(50),
      nutritional_plan TEXT,
      dietitian_referral BOOLEAN DEFAULT FALSE,
      supplements_prescribed JSONB DEFAULT '[]',
      assessed_by VARCHAR(255),
      status VARCHAR(50) DEFAULT 'active',
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Procedures table (for surgical procedures tracking)
    CREATE TABLE IF NOT EXISTS procedures (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      surgery_id INTEGER REFERENCES surgeries(id),
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      procedure_name VARCHAR(255) NOT NULL,
      procedure_code VARCHAR(50),
      procedure_type VARCHAR(100),
      procedure_date DATE NOT NULL,
      surgeon VARCHAR(255),
      assistant VARCHAR(255),
      anesthetist VARCHAR(255),
      anesthesia_type VARCHAR(100),
      duration_minutes INTEGER,
      blood_loss_ml INTEGER,
      findings TEXT,
      complications TEXT,
      implants_used JSONB DEFAULT '[]',
      status VARCHAR(50) DEFAULT 'completed',
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- WHO Safety Checklists table
    CREATE TABLE IF NOT EXISTS who_safety_checklists (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      surgery_id INTEGER REFERENCES surgeries(id),
      procedure_id INTEGER REFERENCES procedures(id),
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      procedure_name VARCHAR(255),
      checklist_date DATE NOT NULL,
      sign_in JSONB DEFAULT '{}',
      time_out JSONB DEFAULT '{}',
      sign_out JSONB DEFAULT '{}',
      sign_in_completed BOOLEAN DEFAULT FALSE,
      sign_in_by VARCHAR(255),
      sign_in_at TIMESTAMP,
      time_out_completed BOOLEAN DEFAULT FALSE,
      time_out_by VARCHAR(255),
      time_out_at TIMESTAMP,
      sign_out_completed BOOLEAN DEFAULT FALSE,
      sign_out_by VARCHAR(255),
      sign_out_at TIMESTAMP,
      overall_completion DECIMAL(5,2) DEFAULT 0,
      issues_identified JSONB DEFAULT '[]',
      status VARCHAR(50) DEFAULT 'in_progress',
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- =====================================================
    -- SOFT TISSUE INFECTION / NEC MODULE
    -- =====================================================
    
    -- STI/NEC Patient Assessments
    CREATE TABLE IF NOT EXISTS sti_assessments (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      assessment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      classification VARCHAR(100) NOT NULL,
      severity VARCHAR(50) NOT NULL,
      location VARCHAR(100),
      onset_date DATE,
      duration_hours INTEGER,
      clinical_features JSONB DEFAULT '[]',
      systemic_signs JSONB DEFAULT '[]',
      vital_signs JSONB DEFAULT '{}',
      pain_score INTEGER,
      pain_disproportionate BOOLEAN DEFAULT FALSE,
      crepitus BOOLEAN DEFAULT FALSE,
      skin_necrosis BOOLEAN DEFAULT FALSE,
      hemorrhagic_bullae BOOLEAN DEFAULT FALSE,
      lrinec_score INTEGER,
      lrinec_risk VARCHAR(50),
      lrinec_details JSONB DEFAULT '{}',
      qsofa_score INTEGER,
      qsofa_details JSONB DEFAULT '{}',
      comorbidities JSONB DEFAULT '[]',
      diabetes BOOLEAN DEFAULT FALSE,
      diabetes_hba1c DECIMAL(4,1),
      renal_impairment BOOLEAN DEFAULT FALSE,
      creatinine DECIMAL(6,2),
      jaundice BOOLEAN DEFAULT FALSE,
      bilirubin DECIMAL(6,2),
      immunosuppressed BOOLEAN DEFAULT FALSE,
      imaging_ordered JSONB DEFAULT '[]',
      imaging_findings TEXT,
      wound_photos JSONB DEFAULT '[]',
      treatment_stage VARCHAR(100),
      disposition VARCHAR(100),
      assessed_by INTEGER REFERENCES users(id),
      assessed_by_name VARCHAR(255),
      status VARCHAR(50) DEFAULT 'active',
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- STI/NEC Treatment Plans
    CREATE TABLE IF NOT EXISTS sti_treatment_plans (
      id SERIAL PRIMARY KEY,
      assessment_id INTEGER REFERENCES sti_assessments(id) ON DELETE CASCADE,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      protocol_id VARCHAR(100),
      stage VARCHAR(100),
      severity VARCHAR(50),
      antibiotics JSONB DEFAULT '[]',
      surgical_interventions JSONB DEFAULT '[]',
      supportive_care JSONB DEFAULT '[]',
      monitoring_plan JSONB DEFAULT '[]',
      comorbidity_modifications JSONB DEFAULT '[]',
      nutrition_plan JSONB DEFAULT '{}',
      escalation_criteria JSONB DEFAULT '[]',
      auto_orders_approved BOOLEAN DEFAULT FALSE,
      approved_by INTEGER REFERENCES users(id),
      approved_at TIMESTAMP,
      status VARCHAR(50) DEFAULT 'draft',
      created_by INTEGER REFERENCES users(id),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- STI/NEC Auto-Generated Orders (prescriptions, labs, procedures)
    CREATE TABLE IF NOT EXISTS protocol_orders (
      id SERIAL PRIMARY KEY,
      treatment_plan_id INTEGER,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      module VARCHAR(50) NOT NULL,
      order_type VARCHAR(50) NOT NULL,
      order_category VARCHAR(100),
      order_details JSONB NOT NULL,
      priority VARCHAR(50) DEFAULT 'routine',
      status VARCHAR(50) DEFAULT 'pending_approval',
      approved_by INTEGER REFERENCES users(id),
      approved_at TIMESTAMP,
      executed_at TIMESTAMP,
      executed_by INTEGER REFERENCES users(id),
      linked_prescription_id INTEGER,
      linked_lab_order_id INTEGER,
      linked_procedure_id INTEGER,
      tracking_status VARCHAR(50) DEFAULT 'not_started',
      tracking_notes TEXT,
      result TEXT,
      completed_at TIMESTAMP,
      created_by INTEGER REFERENCES users(id),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- STI/NEC Debridement Records
    CREATE TABLE IF NOT EXISTS sti_debridements (
      id SERIAL PRIMARY KEY,
      assessment_id INTEGER REFERENCES sti_assessments(id) ON DELETE CASCADE,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      debridement_number INTEGER DEFAULT 1,
      debridement_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      surgeon VARCHAR(255),
      assistant VARCHAR(255),
      anesthesia_type VARCHAR(100),
      findings TEXT,
      tissue_debrided TEXT,
      wound_dimensions JSONB DEFAULT '{}',
      wound_bed_status VARCHAR(100),
      margins_viable BOOLEAN,
      cultures_sent BOOLEAN DEFAULT FALSE,
      estimated_blood_loss INTEGER,
      dressing_applied VARCHAR(255),
      vac_applied BOOLEAN DEFAULT FALSE,
      vac_settings JSONB DEFAULT '{}',
      next_planned_debridement TIMESTAMP,
      photos JSONB DEFAULT '[]',
      complications TEXT,
      notes TEXT,
      created_by INTEGER REFERENCES users(id),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- =====================================================
    -- PRESSURE SORE MANAGEMENT MODULE (enhanced)
    -- =====================================================

    -- Pressure Sore Wound Records (detailed per-wound tracking)
    CREATE TABLE IF NOT EXISTS pressure_sore_wounds (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      assessment_id INTEGER REFERENCES pressure_sore_assessments(id),
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      location VARCHAR(100) NOT NULL,
      laterality VARCHAR(20),
      current_stage VARCHAR(50) NOT NULL,
      initial_stage VARCHAR(50),
      wound_length DECIMAL(6,2),
      wound_width DECIMAL(6,2),
      wound_depth DECIMAL(6,2),
      undermining BOOLEAN DEFAULT FALSE,
      undermining_details TEXT,
      tunneling BOOLEAN DEFAULT FALSE,
      tunneling_details TEXT,
      wound_bed_tissue JSONB DEFAULT '{}',
      granulation_percent DECIMAL(5,2) DEFAULT 0,
      slough_percent DECIMAL(5,2) DEFAULT 0,
      eschar_percent DECIMAL(5,2) DEFAULT 0,
      exudate_type VARCHAR(50),
      exudate_amount VARCHAR(50),
      wound_edges VARCHAR(100),
      peri_wound_skin VARCHAR(255),
      infection_signs JSONB DEFAULT '[]',
      probe_to_bone BOOLEAN DEFAULT FALSE,
      odor BOOLEAN DEFAULT FALSE,
      pain_level INTEGER,
      braden_score INTEGER,
      braden_risk VARCHAR(50),
      photos JSONB DEFAULT '[]',
      notes TEXT,
      status VARCHAR(50) DEFAULT 'active',
      assessed_by INTEGER REFERENCES users(id),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Pressure Sore Treatment Plans
    CREATE TABLE IF NOT EXISTS pressure_sore_treatment_plans (
      id SERIAL PRIMARY KEY,
      wound_id INTEGER REFERENCES pressure_sore_wounds(id) ON DELETE CASCADE,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      stage VARCHAR(50),
      wound_care_protocol JSONB DEFAULT '{}',
      dressing_type VARCHAR(255),
      dressing_frequency VARCHAR(100),
      debridement_method VARCHAR(255),
      offloading_device VARCHAR(255),
      repositioning_schedule VARCHAR(255),
      nutrition_plan JSONB DEFAULT '{}',
      supplements JSONB DEFAULT '[]',
      antibiotics JSONB DEFAULT '[]',
      surgical_plan JSONB DEFAULT '{}',
      flap_option VARCHAR(255),
      consultations JSONB DEFAULT '[]',
      goals JSONB DEFAULT '[]',
      review_date DATE,
      notes TEXT,
      auto_orders_approved BOOLEAN DEFAULT FALSE,
      approved_by INTEGER REFERENCES users(id),
      approved_at TIMESTAMP,
      status VARCHAR(50) DEFAULT 'draft',
      created_by INTEGER REFERENCES users(id),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Pressure Sore Progress Notes
    CREATE TABLE IF NOT EXISTS pressure_sore_progress (
      id SERIAL PRIMARY KEY,
      wound_id INTEGER REFERENCES pressure_sore_wounds(id) ON DELETE CASCADE,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      assessment_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      wound_length DECIMAL(6,2),
      wound_width DECIMAL(6,2),
      wound_depth DECIMAL(6,2),
      surface_area DECIMAL(8,2),
      granulation_percent DECIMAL(5,2) DEFAULT 0,
      slough_percent DECIMAL(5,2) DEFAULT 0,
      eschar_percent DECIMAL(5,2) DEFAULT 0,
      exudate_type VARCHAR(50),
      exudate_amount VARCHAR(50),
      wound_bed_tissue JSONB DEFAULT '{}',
      infection_signs JSONB DEFAULT '[]',
      peri_wound_status VARCHAR(255),
      healing_trend VARCHAR(50) DEFAULT 'stable',
      healing_rate DECIMAL(5,2),
      current_stage VARCHAR(50),
      repositioning_compliance BOOLEAN DEFAULT TRUE,
      nutrition_compliance BOOLEAN DEFAULT TRUE,
      dressing_used VARCHAR(255),
      pain_level INTEGER,
      photos JSONB DEFAULT '[]',
      notes TEXT,
      assessed_by INTEGER REFERENCES users(id),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- CME Completion Records (for both modules)
    CREATE TABLE IF NOT EXISTS protocol_cme_completions (
      id SERIAL PRIMARY KEY,
      user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
      module VARCHAR(50) NOT NULL,
      article_id VARCHAR(100) NOT NULL,
      score DECIMAL(5,2),
      total_questions INTEGER,
      correct_answers INTEGER,
      answers JSONB DEFAULT '[]',
      passed BOOLEAN DEFAULT FALSE,
      credits_earned DECIMAL(4,1) DEFAULT 0,
      completed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- =====================================================
    -- CROSS-DEVICE SYNC: PAPERWORK, CME, EDUCATION TABLES
    -- =====================================================

    -- Paperwork Documents table (consult requests, discharge summaries, medical reports)
    CREATE TABLE IF NOT EXISTS paperwork_documents (
      id VARCHAR(100) PRIMARY KEY,
      type VARCHAR(50) NOT NULL,
      patient_id VARCHAR(100),
      patient_name VARCHAR(255),
      hospital_number VARCHAR(100),
      title VARCHAR(500),
      content TEXT,
      data JSONB DEFAULT '{}',
      generated_by VARCHAR(50) DEFAULT 'manual',
      created_by VARCHAR(255),
      status VARCHAR(50) DEFAULT 'draft',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      last_modified TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- CME Topics table (AI-generated weekly CME topics)
    CREATE TABLE IF NOT EXISTS cme_topics (
      id VARCHAR(100) PRIMARY KEY,
      title VARCHAR(500),
      category VARCHAR(255),
      description TEXT,
      learning_objectives JSONB DEFAULT '[]',
      content TEXT,
      key_points JSONB DEFAULT '[]',
      clinical_pearls JSONB DEFAULT '[]',
      questions JSONB DEFAULT '[]',
      generated_from JSONB DEFAULT '{}',
      week_of VARCHAR(20),
      estimated_duration INTEGER DEFAULT 30,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- CME Test Sessions table
    CREATE TABLE IF NOT EXISTS cme_test_sessions (
      id VARCHAR(100) PRIMARY KEY,
      user_id VARCHAR(100),
      topic_id VARCHAR(100),
      questions JSONB DEFAULT '[]',
      answers JSONB DEFAULT '{}',
      score INTEGER,
      started_at TIMESTAMP,
      completed_at TIMESTAMP,
      time_spent INTEGER DEFAULT 0,
      passed BOOLEAN DEFAULT FALSE,
      certificate_eligible BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- CME Progress table
    CREATE TABLE IF NOT EXISTS cme_progress (
      id SERIAL PRIMARY KEY,
      user_id VARCHAR(100) NOT NULL,
      topic_id VARCHAR(100) NOT NULL,
      completed BOOLEAN DEFAULT FALSE,
      score DECIMAL(5,2),
      time_spent INTEGER DEFAULT 0,
      attempts INTEGER DEFAULT 0,
      last_attempt TIMESTAMP,
      certificate_earned BOOLEAN DEFAULT FALSE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(user_id, topic_id)
    );

    -- CME Certificates table
    CREATE TABLE IF NOT EXISTS cme_certificates (
      id VARCHAR(100) PRIMARY KEY,
      user_id VARCHAR(100),
      topic_id VARCHAR(100),
      issued_at TIMESTAMP,
      valid_until TIMESTAMP,
      score DECIMAL(5,2),
      credits_earned DECIMAL(4,1) DEFAULT 1.0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- CME Articles table (WACS curriculum articles)
    CREATE TABLE IF NOT EXISTS cme_articles (
      id VARCHAR(100) PRIMARY KEY,
      topic VARCHAR(500),
      category VARCHAR(100),
      subcategory VARCHAR(255),
      title VARCHAR(500),
      content TEXT,
      summary TEXT,
      learning_objectives JSONB DEFAULT '[]',
      key_points JSONB DEFAULT '[]',
      clinical_pearls JSONB DEFAULT '[]',
      case_studies JSONB DEFAULT '[]',
      references_list JSONB DEFAULT '[]',
      author VARCHAR(255) DEFAULT 'AI-CME System',
      published_date TIMESTAMP,
      reading_time_minutes INTEGER DEFAULT 15,
      difficulty_level VARCHAR(50) DEFAULT 'intermediate',
      related_topics JSONB DEFAULT '[]',
      mcq_quiz_id VARCHAR(100),
      view_count INTEGER DEFAULT 0,
      like_count INTEGER DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- CME Reading Progress table
    CREATE TABLE IF NOT EXISTS cme_reading_progress (
      id VARCHAR(100) PRIMARY KEY,
      user_id VARCHAR(100) NOT NULL,
      article_id VARCHAR(100) NOT NULL,
      started_at TIMESTAMP,
      completed_at TIMESTAMP,
      progress_percentage DECIMAL(5,2) DEFAULT 0,
      time_spent_seconds INTEGER DEFAULT 0,
      liked BOOLEAN DEFAULT FALSE,
      bookmarked BOOLEAN DEFAULT FALSE,
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(user_id, article_id)
    );

    -- Educational Topics table
    CREATE TABLE IF NOT EXISTS educational_topics (
      id VARCHAR(100) PRIMARY KEY,
      title VARCHAR(500),
      category VARCHAR(255),
      description TEXT,
      target_levels JSONB DEFAULT '[]',
      keywords JSONB DEFAULT '[]',
      difficulty VARCHAR(50) DEFAULT 'intermediate',
      estimated_study_time INTEGER DEFAULT 30,
      uploaded_by VARCHAR(255),
      uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      status VARCHAR(50) DEFAULT 'active',
      weekly_content_generated BOOLEAN DEFAULT FALSE,
      last_content_generated_at TIMESTAMP,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Weekly Contents table (AI-generated weekly educational content)
    CREATE TABLE IF NOT EXISTS weekly_contents (
      id VARCHAR(100) PRIMARY KEY,
      topic_id VARCHAR(100),
      week_number INTEGER,
      year INTEGER,
      content TEXT,
      references_list JSONB DEFAULT '[]',
      learning_objectives JSONB DEFAULT '[]',
      key_takeaways JSONB DEFAULT '[]',
      clinical_pearls JSONB DEFAULT '[]',
      case_studies JSONB DEFAULT '[]',
      generated_at TIMESTAMP,
      published_at TIMESTAMP,
      view_count INTEGER DEFAULT 0,
      target_levels JSONB DEFAULT '[]',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Topic Schedules table
    CREATE TABLE IF NOT EXISTS topic_schedules (
      id VARCHAR(100) PRIMARY KEY,
      topic_id VARCHAR(100),
      scheduled_week TIMESTAMP,
      status VARCHAR(50) DEFAULT 'scheduled',
      notifications_sent BOOLEAN DEFAULT FALSE,
      target_levels JSONB DEFAULT '[]',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Education User Progress table
    CREATE TABLE IF NOT EXISTS education_user_progress (
      id VARCHAR(100) PRIMARY KEY,
      user_id VARCHAR(100),
      topic_id VARCHAR(100),
      weekly_content_id VARCHAR(100),
      read_at TIMESTAMP,
      completion_percentage DECIMAL(5,2) DEFAULT 0,
      time_spent INTEGER DEFAULT 0,
      mcq_test_taken BOOLEAN DEFAULT FALSE,
      mcq_score DECIMAL(5,2),
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- Clinical indexes for new tables
    CREATE INDEX IF NOT EXISTS idx_sti_assessments_patient ON sti_assessments(patient_id);
    CREATE INDEX IF NOT EXISTS idx_sti_assessments_date ON sti_assessments(assessment_date);
    CREATE INDEX IF NOT EXISTS idx_sti_assessments_classification ON sti_assessments(classification);
    CREATE INDEX IF NOT EXISTS idx_sti_assessments_status ON sti_assessments(status);
    CREATE INDEX IF NOT EXISTS idx_sti_treatment_patient ON sti_treatment_plans(patient_id);
    CREATE INDEX IF NOT EXISTS idx_sti_treatment_assessment ON sti_treatment_plans(assessment_id);
    CREATE INDEX IF NOT EXISTS idx_protocol_orders_patient ON protocol_orders(patient_id);
    CREATE INDEX IF NOT EXISTS idx_protocol_orders_module ON protocol_orders(module);
    CREATE INDEX IF NOT EXISTS idx_protocol_orders_status ON protocol_orders(status);
    CREATE INDEX IF NOT EXISTS idx_protocol_orders_type ON protocol_orders(order_type);
    CREATE INDEX IF NOT EXISTS idx_sti_debridements_patient ON sti_debridements(patient_id);
    CREATE INDEX IF NOT EXISTS idx_sti_debridements_assessment ON sti_debridements(assessment_id);
    CREATE INDEX IF NOT EXISTS idx_ps_wounds_patient ON pressure_sore_wounds(patient_id);
    CREATE INDEX IF NOT EXISTS idx_ps_wounds_location ON pressure_sore_wounds(location);
    CREATE INDEX IF NOT EXISTS idx_ps_wounds_status ON pressure_sore_wounds(status);
    CREATE INDEX IF NOT EXISTS idx_ps_treatment_wound ON pressure_sore_treatment_plans(wound_id);
    CREATE INDEX IF NOT EXISTS idx_ps_treatment_patient ON pressure_sore_treatment_plans(patient_id);
    CREATE INDEX IF NOT EXISTS idx_ps_progress_wound ON pressure_sore_progress(wound_id);
    CREATE INDEX IF NOT EXISTS idx_ps_progress_date ON pressure_sore_progress(assessment_date);
    CREATE INDEX IF NOT EXISTS idx_cme_completions_user ON protocol_cme_completions(user_id);
    CREATE INDEX IF NOT EXISTS idx_cme_completions_module ON protocol_cme_completions(module);

    -- Indexes for cross-device sync tables
    CREATE INDEX IF NOT EXISTS idx_paperwork_patient ON paperwork_documents(patient_id);
    CREATE INDEX IF NOT EXISTS idx_paperwork_type ON paperwork_documents(type);
    CREATE INDEX IF NOT EXISTS idx_paperwork_status ON paperwork_documents(status);
    CREATE INDEX IF NOT EXISTS idx_paperwork_updated ON paperwork_documents(updated_at);
    CREATE INDEX IF NOT EXISTS idx_cme_topics_week ON cme_topics(week_of);
    CREATE INDEX IF NOT EXISTS idx_cme_topics_updated ON cme_topics(updated_at);
    CREATE INDEX IF NOT EXISTS idx_cme_sessions_user ON cme_test_sessions(user_id);
    CREATE INDEX IF NOT EXISTS idx_cme_sessions_topic ON cme_test_sessions(topic_id);
    CREATE INDEX IF NOT EXISTS idx_cme_progress_user ON cme_progress(user_id);
    CREATE INDEX IF NOT EXISTS idx_cme_certificates_user ON cme_certificates(user_id);
    CREATE INDEX IF NOT EXISTS idx_cme_articles_category ON cme_articles(category);
    CREATE INDEX IF NOT EXISTS idx_cme_articles_updated ON cme_articles(updated_at);
    CREATE INDEX IF NOT EXISTS idx_cme_reading_user ON cme_reading_progress(user_id);
    CREATE INDEX IF NOT EXISTS idx_cme_reading_article ON cme_reading_progress(article_id);
    CREATE INDEX IF NOT EXISTS idx_edu_topics_status ON educational_topics(status);
    CREATE INDEX IF NOT EXISTS idx_edu_topics_updated ON educational_topics(updated_at);
    CREATE INDEX IF NOT EXISTS idx_weekly_contents_topic ON weekly_contents(topic_id);
    CREATE INDEX IF NOT EXISTS idx_weekly_contents_updated ON weekly_contents(updated_at);
    CREATE INDEX IF NOT EXISTS idx_topic_schedules_topic ON topic_schedules(topic_id);
    CREATE INDEX IF NOT EXISTS idx_topic_schedules_status ON topic_schedules(status);
    CREATE INDEX IF NOT EXISTS idx_edu_progress_user ON education_user_progress(user_id);
    CREATE INDEX IF NOT EXISTS idx_edu_progress_topic ON education_user_progress(topic_id);

    CREATE INDEX IF NOT EXISTS idx_transfusions_patient ON blood_transfusions(patient_id);
    CREATE INDEX IF NOT EXISTS idx_transfusions_date ON blood_transfusions(transfusion_date);
    CREATE INDEX IF NOT EXISTS idx_burns_patient ON burn_patients(patient_id);
    CREATE INDEX IF NOT EXISTS idx_burns_status ON burn_patients(status);
    CREATE INDEX IF NOT EXISTS idx_diabetic_foot_patient ON diabetic_foot_assessments(patient_id);
    CREATE INDEX IF NOT EXISTS idx_diabetic_foot_date ON diabetic_foot_assessments(assessment_date);
    CREATE INDEX IF NOT EXISTS idx_preop_patient ON preoperative_assessments(patient_id);
    CREATE INDEX IF NOT EXISTS idx_preop_surgery ON preoperative_assessments(surgery_id);
    CREATE INDEX IF NOT EXISTS idx_dvt_patient ON dvt_assessments(patient_id);
    CREATE INDEX IF NOT EXISTS idx_pressure_patient ON pressure_sore_assessments(patient_id);
    CREATE INDEX IF NOT EXISTS idx_nutrition_patient ON nutritional_assessments(patient_id);
    CREATE INDEX IF NOT EXISTS idx_procedures_patient ON procedures(patient_id);
    CREATE INDEX IF NOT EXISTS idx_procedures_date ON procedures(procedure_date);
    CREATE INDEX IF NOT EXISTS idx_who_checklist_patient ON who_safety_checklists(patient_id);
    CREATE INDEX IF NOT EXISTS idx_who_checklist_surgery ON who_safety_checklists(surgery_id);

    -- PS Unit Rosters table (for cross-device roster sync)
    CREATE TABLE IF NOT EXISTS ps_unit_rosters (
      id SERIAL PRIMARY KEY,
      start_date VARCHAR(50) NOT NULL,
      rotation_weeks INTEGER DEFAULT 2,
      house_officer_rotation_weeks INTEGER DEFAULT 2,
      junior_registrar_rotation_weeks INTEGER DEFAULT 6,
      senior_registrars JSONB DEFAULT '[]',
      junior_registrars JSONB DEFAULT '[]',
      house_officers JSONB DEFAULT '[]',
      is_active BOOLEAN DEFAULT TRUE,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    -- Idempotent ALTERs for upgrades from older schemas:
    ALTER TABLE ps_unit_rosters ADD COLUMN IF NOT EXISTS house_officer_rotation_weeks INTEGER DEFAULT 2;
    ALTER TABLE ps_unit_rosters ADD COLUMN IF NOT EXISTS junior_registrar_rotation_weeks INTEGER DEFAULT 6;
    ALTER TABLE ps_unit_rosters ADD COLUMN IF NOT EXISTS junior_registrars JSONB DEFAULT '[]';
    CREATE INDEX IF NOT EXISTS idx_ps_rosters_active ON ps_unit_rosters(is_active);

    -- Shopping Lists table
    CREATE TABLE IF NOT EXISTS shopping_lists (
      id TEXT PRIMARY KEY,
      patient_id TEXT,
      patient_name TEXT,
      hospital_number TEXT,
      category TEXT,
      items JSONB DEFAULT '[]',
      total_items INTEGER DEFAULT 0,
      total_quantity INTEGER DEFAULT 0,
      created_by TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_shopping_lists_patient ON shopping_lists(patient_id);

    -- Call Duty Roster table
    CREATE TABLE IF NOT EXISTS call_duty_roster (
      id SERIAL PRIMARY KEY,
      start_date TEXT NOT NULL,
      end_date TEXT NOT NULL,
      senior_registrar_id TEXT,
      senior_registrar_name TEXT,
      registrar_id TEXT,
      registrar_name TEXT,
      house_officer_id TEXT,
      house_officer_name TEXT,
      month_key TEXT NOT NULL,
      shift_number INTEGER NOT NULL,
      created_by TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_call_duty_month ON call_duty_roster(month_key);

    -- Clinic Duty Logs table
    CREATE TABLE IF NOT EXISTS clinic_duty_logs (
      id SERIAL PRIMARY KEY,
      user_id TEXT NOT NULL,
      user_name TEXT,
      user_role TEXT,
      duty_type TEXT,
      duty_category TEXT,
      patient_id TEXT,
      patient_name TEXT,
      hospital_number TEXT,
      description TEXT,
      notes TEXT,
      status TEXT DEFAULT 'assigned',
      assigned_date TEXT,
      completed_date TEXT,
      duration_minutes INTEGER,
      week_number INTEGER,
      year INTEGER,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_clinic_duty_user ON clinic_duty_logs(user_id);
    CREATE INDEX IF NOT EXISTS idx_clinic_duty_date ON clinic_duty_logs(assigned_date);

    -- SJS/TEN Assessments table
    CREATE TABLE IF NOT EXISTS sjs_assessments (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      age INTEGER,
      sex VARCHAR(10),
      weight DECIMAL(5,2),
      date_of_onset DATE,
      date_of_assessment DATE,
      causative_drug VARCHAR(255),
      other_drug VARCHAR(255),
      days_since_drug_start INTEGER,
      classification VARCHAR(50),
      bsa_detached DECIMAL(5,2),
      organ_involvement JSONB DEFAULT '{}',
      organ_notes JSONB DEFAULT '{}',
      heart_rate INTEGER,
      has_malignancy BOOLEAN DEFAULT FALSE,
      serum_urea DECIMAL(8,2),
      serum_bicarbonate DECIMAL(8,2),
      serum_glucose DECIMAL(8,2),
      nikolsky_sign BOOLEAN DEFAULT FALSE,
      fever_on_admission BOOLEAN DEFAULT FALSE,
      temperature DECIMAL(4,1),
      pain_score INTEGER,
      scorten_score INTEGER,
      scorten_mortality VARCHAR(50),
      patient_aware BOOLEAN DEFAULT FALSE,
      family_counselled BOOLEAN DEFAULT FALSE,
      counselling_notes TEXT,
      assessed_by VARCHAR(255),
      status VARCHAR(50) DEFAULT 'active',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_sjs_assessments_patient ON sjs_assessments(patient_id);
    CREATE INDEX IF NOT EXISTS idx_sjs_assessments_date ON sjs_assessments(date_of_assessment);

    -- Investigation Uploads table
    CREATE TABLE IF NOT EXISTS investigation_uploads (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER,
      hospital_number VARCHAR(100),
      upload_type VARCHAR(20) NOT NULL,
      file_name VARCHAR(500),
      file_data TEXT,
      ocr_text TEXT,
      test_name VARCHAR(255),
      results JSONB,
      ocr_extracted BOOLEAN DEFAULT FALSE,
      status VARCHAR(50) DEFAULT 'pending',
      uploaded_by VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_investigation_uploads_patient ON investigation_uploads(patient_id);

    -- Substance Use Assessments table
    CREATE TABLE IF NOT EXISTS substance_use_assessments (
      id VARCHAR(255) PRIMARY KEY,
      patient_id VARCHAR(255),
      patient_name VARCHAR(255),
      hospital_number VARCHAR(100),
      hospital_id VARCHAR(100),
      primary_substance VARCHAR(100),
      substances JSONB DEFAULT '[]',
      poly_substance_use BOOLEAN DEFAULT FALSE,
      addiction_severity_score JSONB DEFAULT '{}',
      withdrawal_risk_prediction JSONB DEFAULT '{}',
      care_setting_decision JSONB DEFAULT '{}',
      pain_management_support JSONB,
      comorbidities JSONB DEFAULT '[]',
      comorbidity_modifications JSONB DEFAULT '[]',
      social_factors JSONB DEFAULT '{}',
      previous_detox_attempts INTEGER DEFAULT 0,
      previous_treatment_history TEXT,
      consent_obtained BOOLEAN DEFAULT FALSE,
      consent_document JSONB,
      status VARCHAR(50) DEFAULT 'initial_assessment',
      assessed_by VARCHAR(255),
      assessment_date TIMESTAMP,
      audit_log JSONB DEFAULT '[]',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_substance_assessments_patient ON substance_use_assessments(patient_id);
    CREATE INDEX IF NOT EXISTS idx_substance_assessments_status ON substance_use_assessments(status);

    -- Detox Monitoring Records
    CREATE TABLE IF NOT EXISTS detox_monitoring_records (
      id VARCHAR(255) PRIMARY KEY,
      assessment_id VARCHAR(255) REFERENCES substance_use_assessments(id),
      patient_id VARCHAR(255),
      monitoring_date TIMESTAMP,
      vital_signs JSONB DEFAULT '{}',
      withdrawal_score JSONB DEFAULT '{}',
      symptoms JSONB DEFAULT '[]',
      medications_administered JSONB DEFAULT '[]',
      clinical_notes TEXT,
      recorded_by VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_detox_monitoring_assessment ON detox_monitoring_records(assessment_id);

    -- Detox Follow-Ups
    CREATE TABLE IF NOT EXISTS detox_follow_ups (
      id VARCHAR(255) PRIMARY KEY,
      assessment_id VARCHAR(255) REFERENCES substance_use_assessments(id),
      patient_id VARCHAR(255),
      follow_up_date TIMESTAMP,
      follow_up_type VARCHAR(50),
      relapse_status VARCHAR(50),
      current_medications JSONB DEFAULT '[]',
      psychosocial_support JSONB DEFAULT '{}',
      clinical_notes TEXT,
      next_follow_up_date TIMESTAMP,
      recorded_by VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_detox_followups_assessment ON detox_follow_ups(assessment_id);

    -- =====================================================
    -- VITAL SIGNS & FLUID BALANCE
    -- =====================================================

    CREATE TABLE IF NOT EXISTS vital_signs (
      id SERIAL PRIMARY KEY,
      patient_id VARCHAR(100) NOT NULL,
      hospital_number VARCHAR(100),
      temperature DECIMAL(4,1),
      pulse INTEGER,
      bp_systolic INTEGER,
      bp_diastolic INTEGER,
      respiratory_rate INTEGER,
      spo2 INTEGER,
      weight DECIMAL(5,1),
      recorded_by VARCHAR(255),
      date TIMESTAMPTZ DEFAULT NOW(),
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_vital_signs_patient ON vital_signs(patient_id);

    CREATE TABLE IF NOT EXISTS fluid_balance (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER NOT NULL,
      hospital_number VARCHAR(50),
      chart_date DATE NOT NULL DEFAULT CURRENT_DATE,
      recorded_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      entry_type VARCHAR(20) NOT NULL CHECK (entry_type IN ('input', 'output')),
      fluid_type VARCHAR(100) NOT NULL,
      volume_ml INTEGER NOT NULL DEFAULT 0,
      route VARCHAR(50),
      notes TEXT,
      recorded_by VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_fluid_balance_patient ON fluid_balance(patient_id);
    CREATE INDEX IF NOT EXISTS idx_fluid_balance_date ON fluid_balance(chart_date);

    -- Blood glucose monitoring (FBG / RBG capillary readings)
    CREATE TABLE IF NOT EXISTS blood_glucose (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER NOT NULL,
      hospital_number VARCHAR(50),
      reading_date DATE NOT NULL DEFAULT CURRENT_DATE,
      reading_time TIME NOT NULL DEFAULT CURRENT_TIME,
      fbg_mmol DECIMAL(5,2),
      rbg_mmol DECIMAL(5,2),
      unit VARCHAR(10) DEFAULT 'mmol/L',
      notes TEXT,
      recorded_by VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT blood_glucose_at_least_one_reading CHECK (fbg_mmol IS NOT NULL OR rbg_mmol IS NOT NULL)
    );
    CREATE INDEX IF NOT EXISTS idx_blood_glucose_patient ON blood_glucose(patient_id);
    CREATE INDEX IF NOT EXISTS idx_blood_glucose_patient_date ON blood_glucose(patient_id, reading_date DESC, reading_time DESC);

    -- =====================================================
    -- NOTICE BOARD & APPOINTMENTS
    -- =====================================================

    CREATE TABLE IF NOT EXISTS notice_board (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL DEFAULT 'general',
      content TEXT NOT NULL,
      posted_by TEXT,
      posted_by_name TEXT,
      posted_by_role TEXT,
      is_pinned BOOLEAN DEFAULT false,
      is_active BOOLEAN DEFAULT true,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS clinic_appointments (
      id SERIAL PRIMARY KEY,
      patient_number VARCHAR(100) NOT NULL,
      date DATE NOT NULL,
      time_slot VARCHAR(20) NOT NULL,
      doctor_assigned VARCHAR(255) NOT NULL,
      status VARCHAR(50) DEFAULT 'booked',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(date, time_slot)
    );

    -- =====================================================
    -- PROGRESS NOTES
    -- =====================================================

    CREATE TABLE IF NOT EXISTS progress_notes (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER,
      patient_name VARCHAR(255),
      author VARCHAR(255),
      author_role VARCHAR(100),
      date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      vital_signs JSONB DEFAULT '{}',
      lmp VARCHAR(100),
      soap JSONB DEFAULT '{}',
      clinical_images JSONB DEFAULT '[]',
      status VARCHAR(50) DEFAULT 'active',
      geolocation JSONB DEFAULT NULL,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_progress_notes_patient ON progress_notes(patient_id);

    -- =====================================================
    -- STUDENT MANAGEMENT
    -- =====================================================

    CREATE TABLE IF NOT EXISTS students (
      id SERIAL PRIMARY KEY,
      full_name VARCHAR(255) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      university VARCHAR(255),
      matric_number VARCHAR(100),
      posting_start DATE NOT NULL,
      posting_end DATE NOT NULL,
      is_approved BOOLEAN DEFAULT FALSE,
      is_active BOOLEAN DEFAULT TRUE,
      max_patients INTEGER DEFAULT 5,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS student_patient_assignments (
      id SERIAL PRIMARY KEY,
      student_id INTEGER NOT NULL REFERENCES students(id),
      patient_id VARCHAR(255) NOT NULL,
      hospital_number VARCHAR(100),
      assigned_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      is_active BOOLEAN DEFAULT TRUE,
      UNIQUE(student_id, patient_id)
    );

    CREATE TABLE IF NOT EXISTS student_clerkings (
      id SERIAL PRIMARY KEY,
      student_id INTEGER NOT NULL REFERENCES students(id),
      patient_id VARCHAR(255) NOT NULL,
      hospital_number VARCHAR(100),
      chief_complaint TEXT,
      history_of_present_illness TEXT,
      past_medical_history TEXT,
      past_surgical_history TEXT,
      family_history TEXT,
      social_history TEXT,
      drug_history TEXT,
      allergies TEXT,
      review_of_systems JSONB DEFAULT '{}',
      physical_examination JSONB DEFAULT '{}',
      vital_signs JSONB DEFAULT '{}',
      provisional_diagnosis TEXT,
      differential_diagnoses JSONB DEFAULT '[]',
      investigations_requested JSONB DEFAULT '[]',
      plan TEXT,
      evaluation_score INTEGER,
      evaluation_feedback TEXT,
      evaluated_by VARCHAR(255),
      evaluated_at TIMESTAMP WITH TIME ZONE,
      status VARCHAR(50) DEFAULT 'draft',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS student_treatment_plans (
      id SERIAL PRIMARY KEY,
      student_id INTEGER NOT NULL REFERENCES students(id),
      patient_id VARCHAR(255) NOT NULL,
      hospital_number VARCHAR(100),
      diagnosis TEXT,
      treatment_goals JSONB DEFAULT '[]',
      medications JSONB DEFAULT '[]',
      investigations JSONB DEFAULT '[]',
      procedures JSONB DEFAULT '[]',
      nursing_care TEXT,
      diet TEXT,
      follow_up_plan TEXT,
      discharge_criteria TEXT,
      evaluation_score INTEGER,
      evaluation_feedback TEXT,
      evaluated_by VARCHAR(255),
      evaluated_at TIMESTAMP WITH TIME ZONE,
      status VARCHAR(50) DEFAULT 'draft',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );

    -- =====================================================
    -- PATIENT TRANSFERS & TEAM ASSIGNMENTS
    -- =====================================================

    CREATE TABLE IF NOT EXISTS patient_transfers (
      id SERIAL PRIMARY KEY,
      patient_id VARCHAR(255),
      from_ward VARCHAR(255),
      to_ward VARCHAR(255),
      from_bed VARCHAR(100),
      to_bed VARCHAR(100),
      transfer_type VARCHAR(100),
      reason TEXT,
      authorized_by VARCHAR(255),
      receiving_team VARCHAR(255),
      status VARCHAR(50) DEFAULT 'completed',
      transfer_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_patient_transfers_patient ON patient_transfers(patient_id);

    CREATE TABLE IF NOT EXISTS patient_assignments (
      id SERIAL PRIMARY KEY,
      patient_id VARCHAR(255) NOT NULL,
      hospital_number VARCHAR(100),
      consultant_id VARCHAR(50),
      senior_registrar_id VARCHAR(50),
      registrar_id VARCHAR(50),
      house_officer_id VARCHAR(50),
      admission_type VARCHAR(50),
      assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      is_active BOOLEAN DEFAULT TRUE,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE(patient_id)
    );

    -- Add updated_at to patient_assignments if missing (for existing databases)
    DO $$ 
    BEGIN 
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'patient_assignments' AND column_name = 'updated_at') THEN
        ALTER TABLE patient_assignments ADD COLUMN updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP;
      END IF;
    END $$;
    -- Track which unit assigned the team and where the action was taken (idempotent)
    ALTER TABLE patient_assignments ADD COLUMN IF NOT EXISTS unit VARCHAR(50);
    ALTER TABLE patient_assignments ADD COLUMN IF NOT EXISTS house_officer_name VARCHAR(255);
    ALTER TABLE patient_assignments ADD COLUMN IF NOT EXISTS assigned_lat DECIMAL(10,7);
    ALTER TABLE patient_assignments ADD COLUMN IF NOT EXISTS assigned_lng DECIMAL(10,7);
    ALTER TABLE patient_assignments ADD COLUMN IF NOT EXISTS reassigned_at TIMESTAMP;
    ALTER TABLE patient_assignments ADD COLUMN IF NOT EXISTS reassigned_reason VARCHAR(100);

    -- =====================================================
    -- KELOID CARE PROGRAM
    -- =====================================================

    CREATE TABLE IF NOT EXISTS keloid_care_plans (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER NOT NULL REFERENCES patients(id),
      clinical_summary TEXT NOT NULL,
      keloid_locations TEXT[] DEFAULT '{}',
      problems_concerns TEXT[] DEFAULT '{}',
      comorbidities TEXT[] DEFAULT '{}',
      has_no_comorbidities BOOLEAN DEFAULT FALSE,
      risk_factors TEXT[] DEFAULT '{}',
      preop_triamcinolone_count INTEGER DEFAULT 0,
      preop_injection_interval_weeks INTEGER DEFAULT 3,
      surgery_planned BOOLEAN DEFAULT FALSE,
      surgery_date DATE,
      surgery_technique TEXT,
      surgery_notes TEXT,
      postop_triamcinolone_count INTEGER DEFAULT 0,
      postop_injection_interval_weeks INTEGER DEFAULT 3,
      silicone_sheet_start_date DATE,
      silicone_sheet_duration_months INTEGER,
      compression_therapy_start_date DATE,
      compression_therapy_duration_months INTEGER,
      radiotherapy_indicated BOOLEAN DEFAULT FALSE,
      radiotherapy_indications TEXT[] DEFAULT '{}',
      radiotherapy_timing TEXT,
      radiotherapy_dose TEXT,
      radiotherapy_fractions INTEGER,
      radiotherapy_side_effects TEXT[] DEFAULT '{}',
      radiotherapy_management TEXT,
      status VARCHAR(50) DEFAULT 'active',
      phase VARCHAR(50) DEFAULT 'pre_treatment',
      compliance_notes TEXT,
      created_by INTEGER REFERENCES users(id),
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_keloid_plans_patient ON keloid_care_plans(patient_id);

    CREATE TABLE IF NOT EXISTS keloid_pretreatment_tests (
      id SERIAL PRIMARY KEY,
      keloid_plan_id INTEGER NOT NULL REFERENCES keloid_care_plans(id) ON DELETE CASCADE,
      test_type VARCHAR(100) NOT NULL,
      test_name VARCHAR(255) NOT NULL,
      ordered_date DATE NOT NULL,
      result_date DATE,
      result_value TEXT,
      result_status VARCHAR(50) DEFAULT 'pending',
      is_within_normal BOOLEAN,
      notes TEXT,
      created_by INTEGER REFERENCES users(id),
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS keloid_injections (
      id SERIAL PRIMARY KEY,
      keloid_plan_id INTEGER NOT NULL REFERENCES keloid_care_plans(id) ON DELETE CASCADE,
      injection_number INTEGER NOT NULL,
      injection_phase VARCHAR(20) NOT NULL,
      scheduled_date DATE NOT NULL,
      actual_date DATE,
      dose_mg DECIMAL(10,2),
      concentration VARCHAR(50),
      volume_ml DECIMAL(10,2),
      injection_site TEXT,
      response_notes TEXT,
      adverse_effects TEXT,
      administered_by INTEGER REFERENCES users(id),
      status VARCHAR(50) DEFAULT 'scheduled',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );

    -- =====================================================
    -- ROTATION CONFIG & RESPONSIBILITIES
    -- =====================================================

    CREATE TABLE IF NOT EXISTS rotation_configs (
      id SERIAL PRIMARY KEY,
      level VARCHAR(50) NOT NULL,
      commencement_date DATE NOT NULL,
      end_date DATE NOT NULL,
      department VARCHAR(100) DEFAULT 'Plastic Surgery',
      is_active BOOLEAN DEFAULT true,
      notes TEXT DEFAULT '',
      created_by VARCHAR(100),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS assigned_responsibilities (
      id SERIAL PRIMARY KEY,
      user_id VARCHAR(100) NOT NULL,
      title VARCHAR(255) NOT NULL,
      description TEXT DEFAULT '',
      assigned_by VARCHAR(100) NOT NULL,
      due_date DATE,
      status VARCHAR(50) DEFAULT 'pending',
      priority VARCHAR(20) DEFAULT 'medium',
      completion_notes TEXT,
      completed_at TIMESTAMP,
      score INTEGER,
      assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- =====================================================
    -- CLINICAL TABLES MISSING FROM INIT (Dexie-backed)
    -- =====================================================

    -- GFR/CKD Calculations
    CREATE TABLE IF NOT EXISTS gfr_calculations (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      calculation_date DATE NOT NULL DEFAULT CURRENT_DATE,
      age INTEGER,
      gender VARCHAR(10),
      serum_creatinine DECIMAL(6,2),
      gfr_value DECIMAL(8,2),
      ckd_stage VARCHAR(20),
      formula_used VARCHAR(50) DEFAULT 'CKD-EPI',
      notes TEXT,
      calculated_by VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_gfr_patient ON gfr_calculations(patient_id);

    -- Lymphedema Assessments
    CREATE TABLE IF NOT EXISTS lymphedema_assessments (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      hospital_number VARCHAR(100),
      patient_name VARCHAR(255),
      assessment_date DATE NOT NULL DEFAULT CURRENT_DATE,
      affected_limb VARCHAR(50),
      isl_stage VARCHAR(20),
      campisi_stage VARCHAR(20),
      circumference_measurements JSONB DEFAULT '{}',
      volume_measurements JSONB DEFAULT '{}',
      wifi_score INTEGER,
      total_score INTEGER,
      risk_category VARCHAR(50),
      treatment_plan TEXT,
      compression_therapy JSONB DEFAULT '{}',
      mld_therapy JSONB DEFAULT '{}',
      exercise_plan TEXT,
      status VARCHAR(50) DEFAULT 'active',
      assessed_by VARCHAR(255),
      notes TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_lymphedema_patient ON lymphedema_assessments(patient_id);

    -- Call Duty Handover Notes
    CREATE TABLE IF NOT EXISTS call_duty_handover_notes (
      id SERIAL PRIMARY KEY,
      shift_id INTEGER,
      roster_key VARCHAR(100),
      author_id VARCHAR(100),
      author_name VARCHAR(255),
      assignment VARCHAR(100),
      content TEXT,
      patients_seen JSONB DEFAULT '[]',
      pending_tasks JSONB DEFAULT '[]',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_handover_shift ON call_duty_handover_notes(shift_id);

    -- AI Medical Scribe Sessions
    CREATE TABLE IF NOT EXISTS scribe_sessions (
      id VARCHAR(255) PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      context VARCHAR(50),
      status VARCHAR(50) DEFAULT 'active',
      ward_round_id INTEGER,
      raw_transcript TEXT,
      structured_data JSONB DEFAULT '{}',
      recorded_by VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_scribe_patient ON scribe_sessions(patient_id);

    -- Clinic Sessions
    CREATE TABLE IF NOT EXISTS clinic_sessions (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER REFERENCES patients(id) ON DELETE CASCADE,
      date DATE NOT NULL,
      clinic_type VARCHAR(100),
      consultant VARCHAR(255),
      presenting_complaint TEXT,
      examination_findings TEXT,
      assessment TEXT,
      plan TEXT,
      follow_up_date DATE,
      status VARCHAR(50) DEFAULT 'scheduled',
      created_by VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_clinic_sessions_patient ON clinic_sessions(patient_id);
    CREATE INDEX IF NOT EXISTS idx_clinic_sessions_date ON clinic_sessions(date);

    -- Chat & Video Conference (messaging backbone)
    CREATE TABLE IF NOT EXISTS chat_rooms (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255),
      type VARCHAR(50) DEFAULT 'group',
      patient_id INTEGER,
      is_active BOOLEAN DEFAULT TRUE,
      created_by VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS chat_messages (
      id SERIAL PRIMARY KEY,
      room_id INTEGER REFERENCES chat_rooms(id) ON DELETE CASCADE,
      sender_id VARCHAR(100),
      sender_name VARCHAR(255),
      content TEXT,
      type VARCHAR(50) DEFAULT 'text',
      attachments JSONB DEFAULT '[]',
      is_read BOOLEAN DEFAULT FALSE,
      timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    CREATE INDEX IF NOT EXISTS idx_chat_messages_room ON chat_messages(room_id);

    CREATE TABLE IF NOT EXISTS video_conferences (
      id SERIAL PRIMARY KEY,
      room_id INTEGER REFERENCES chat_rooms(id),
      patient_id INTEGER,
      host_id VARCHAR(100),
      host_name VARCHAR(255),
      status VARCHAR(50) DEFAULT 'scheduled',
      scheduled_at TIMESTAMP,
      started_at TIMESTAMP,
      ended_at TIMESTAMP,
      participants JSONB DEFAULT '[]',
      recording_url TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    -- =====================================================
    -- ADD MISSING COLUMNS TO EXISTING TABLES
    -- =====================================================

    -- call_duty_roster: add HO assignment columns (Dexie v32)
    DO $$
    BEGIN
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'call_duty_roster' AND column_name = 'ho_ward_id') THEN
        ALTER TABLE call_duty_roster ADD COLUMN ho_ward_id TEXT;
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'call_duty_roster' AND column_name = 'ho_emergency_id') THEN
        ALTER TABLE call_duty_roster ADD COLUMN ho_emergency_id TEXT;
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'call_duty_roster' AND column_name = 'ho_off_id') THEN
        ALTER TABLE call_duty_roster ADD COLUMN ho_off_id TEXT;
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'call_duty_roster' AND column_name = 'ho_count') THEN
        ALTER TABLE call_duty_roster ADD COLUMN ho_count INTEGER DEFAULT 0;
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'call_duty_roster' AND column_name = 'status') THEN
        ALTER TABLE call_duty_roster ADD COLUMN status VARCHAR(50) DEFAULT 'active';
      END IF;
      -- Consultant on call (round-robin per shift) — used for call-day patient assignment
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'call_duty_roster' AND column_name = 'consultant_id') THEN
        ALTER TABLE call_duty_roster ADD COLUMN consultant_id TEXT;
      END IF;
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'call_duty_roster' AND column_name = 'consultant_name') THEN
        ALTER TABLE call_duty_roster ADD COLUMN consultant_name TEXT;
      END IF;
      -- Full name+phone columns so the server-authoritative roster is self-contained
      IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'call_duty_roster' AND column_name = 'consultant_phone') THEN
        ALTER TABLE call_duty_roster ADD COLUMN consultant_phone TEXT;
        ALTER TABLE call_duty_roster ADD COLUMN senior_registrar_phone TEXT;
        ALTER TABLE call_duty_roster ADD COLUMN registrar_phone TEXT;
        ALTER TABLE call_duty_roster ADD COLUMN ho_ward_name TEXT;
        ALTER TABLE call_duty_roster ADD COLUMN ho_ward_phone TEXT;
        ALTER TABLE call_duty_roster ADD COLUMN ho_emergency_name TEXT;
        ALTER TABLE call_duty_roster ADD COLUMN ho_emergency_phone TEXT;
        ALTER TABLE call_duty_roster ADD COLUMN ho_off_name TEXT;
        ALTER TABLE call_duty_roster ADD COLUMN ho_off_phone TEXT;
      END IF;
    END $$;

    -- =====================================================
    -- OCR SCAN HISTORY & WOUND MEASUREMENTS
    -- =====================================================

    -- OCR Scan History — audit trail for all OCR scans
    CREATE TABLE IF NOT EXISTS ocr_scan_history (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER,
      hospital_number VARCHAR(100),
      document_type VARCHAR(50) NOT NULL DEFAULT 'general',
      scan_source VARCHAR(30) DEFAULT 'camera',
      ocr_method VARCHAR(30),
      ai_processed BOOLEAN DEFAULT FALSE,
      confidence DECIMAL(4,3) DEFAULT 0,
      raw_text TEXT,
      structured_data JSONB DEFAULT '{}',
      image_quality VARCHAR(20),
      processing_time_ms INTEGER,
      error_message TEXT,
      scanned_by INTEGER,
      applied_to_form VARCHAR(50),
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_ocr_scan_history_patient ON ocr_scan_history(patient_id);
    CREATE INDEX IF NOT EXISTS idx_ocr_scan_history_date ON ocr_scan_history(created_at);

    -- Wound Measurements — serial wound measurements for trending
    CREATE TABLE IF NOT EXISTS wound_measurements (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER NOT NULL,
      wound_record_id INTEGER,
      measured_by INTEGER,
      length_cm DECIMAL(6,2),
      width_cm DECIMAL(6,2),
      depth_cm DECIMAL(6,2),
      area_cm2 DECIMAL(8,2),
      granulation_pct DECIMAL(5,2),
      slough_pct DECIMAL(5,2),
      necrotic_pct DECIMAL(5,2),
      epithelialization_pct DECIMAL(5,2),
      wound_type VARCHAR(100),
      wound_bed_color VARCHAR(100),
      edges VARCHAR(100),
      exudate VARCHAR(50),
      exudate_type VARCHAR(50),
      surrounding_skin VARCHAR(100),
      healing_stage VARCHAR(50),
      signs_of_infection JSONB DEFAULT '[]',
      graft_viability VARCHAR(50) DEFAULT 'N/A',
      flap_status VARCHAR(50) DEFAULT 'N/A',
      calibration_type VARCHAR(50) DEFAULT 'none',
      ai_confidence DECIMAL(4,3) DEFAULT 0,
      ai_raw_response JSONB DEFAULT '{}',
      observations TEXT,
      image_data TEXT,
      measured_at TIMESTAMPTZ DEFAULT NOW(),
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_wound_measurements_patient ON wound_measurements(patient_id);
    CREATE INDEX IF NOT EXISTS idx_wound_measurements_record ON wound_measurements(wound_record_id);
    CREATE INDEX IF NOT EXISTS idx_wound_measurements_date ON wound_measurements(measured_at);

    -- ═══════════════════════════════════════════════════════════════════════
    -- WoundProgress Monitor — first-class longitudinal wound tracking.
    --
    -- The pre-existing wound tables (wound_care_records, wound_measurements)
    -- are per-ASSESSMENT rows loosely grouped by patient+type+location, so a
    -- single physical wound cannot be followed cleanly over time. The wounds
    -- table is one row PER PHYSICAL WOUND; wound_assessments is its serial
    -- timeline. This is the entity the Monitor dashboard and analytics run on.
    -- ═══════════════════════════════════════════════════════════════════════
    CREATE TABLE IF NOT EXISTS wounds (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER NOT NULL,
      hospital_number VARCHAR(100),
      label VARCHAR(160),                       -- e.g. "Left heel pressure injury"
      wound_type VARCHAR(100),                  -- burn / pressure_injury / venous_ulcer / dfu / surgical / flap / graft_donor / ...
      anatomical_location VARCHAR(160),
      body_side VARCHAR(20),                     -- left / right / midline / bilateral
      etiology VARCHAR(160),
      stage VARCHAR(60),
      date_first_seen DATE,
      date_of_injury DATE,
      cause TEXT,
      status VARCHAR(30) NOT NULL DEFAULT 'active',   -- active / healed / archived
      -- Denormalised snapshot of the most recent assessment, so the Monitor
      -- dashboard lists wounds without an N+1 over wound_assessments.
      baseline_area_cm2 DECIMAL(8,2),
      latest_area_cm2 DECIMAL(8,2),
      latest_assessment_at TIMESTAMPTZ,
      assessment_count INTEGER NOT NULL DEFAULT 0,
      healing_status VARCHAR(20) DEFAULT 'insufficient_data', -- improving / stagnant / worsening / healed / insufficient_data
      healing_velocity_cm2_per_week DECIMAL(8,3),
      created_by INTEGER,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_wounds_patient ON wounds(patient_id);
    CREATE INDEX IF NOT EXISTS idx_wounds_status ON wounds(status);
    CREATE INDEX IF NOT EXISTS idx_wounds_updated ON wounds(updated_at);

    CREATE TABLE IF NOT EXISTS wound_assessments (
      id SERIAL PRIMARY KEY,
      wound_id INTEGER NOT NULL,
      patient_id INTEGER NOT NULL,
      assessed_by INTEGER,
      assessed_at TIMESTAMPTZ DEFAULT NOW(),
      -- Measurements (mirrors wound_measurements so the existing AI pipeline
      -- output maps straight in).
      length_cm DECIMAL(6,2),
      width_cm DECIMAL(6,2),
      depth_cm DECIMAL(6,2),
      area_cm2 DECIMAL(8,2),
      perimeter_cm DECIMAL(8,2),
      -- Tissue composition (percentages, sum ~100).
      granulation_pct DECIMAL(5,2),
      slough_pct DECIMAL(5,2),
      necrotic_pct DECIMAL(5,2),
      epithelial_pct DECIMAL(5,2),
      bone_pct DECIMAL(5,2),
      foreign_body_pct DECIMAL(5,2),
      -- Qualitative assessment.
      exudate_amount VARCHAR(30),
      exudate_type VARCHAR(50),
      edges VARCHAR(120),
      periwound_skin VARCHAR(160),
      signs_of_infection JSONB DEFAULT '[]',
      pain_score INTEGER,                        -- 0-10
      healing_stage VARCHAR(60),
      -- Standardised scores (nullable — populated where computable).
      push_score DECIMAL(5,2),
      bwat_score DECIMAL(5,2),
      -- AI provenance & clinician sign-off.
      clinical_description TEXT,
      ai_confidence DECIMAL(4,3) DEFAULT 0,
      ai_raw_response JSONB DEFAULT '{}',
      calibration_type VARCHAR(50) DEFAULT 'none',
      scale_reliable BOOLEAN DEFAULT FALSE,
      contour_cm JSONB DEFAULT '[]',             -- centred contour for the serial healing map
      image_url TEXT,                            -- original photo (storage ref)
      overlay_url TEXT,                          -- AI-segmented overlay
      approved_by INTEGER,                       -- clinician who signed off (conflict resolution: approved wins)
      approved_at TIMESTAMPTZ,
      notes TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_wound_assessments_wound ON wound_assessments(wound_id);
    CREATE INDEX IF NOT EXISTS idx_wound_assessments_patient ON wound_assessments(patient_id);
    CREATE INDEX IF NOT EXISTS idx_wound_assessments_date ON wound_assessments(assessed_at);

    -- Clinical Notes OCR Extractions — structured entities from clinical notes
    CREATE TABLE IF NOT EXISTS clinical_notes_extractions (
      id SERIAL PRIMARY KEY,
      patient_id INTEGER NOT NULL,
      hospital_number VARCHAR(100),
      source_type VARCHAR(50) NOT NULL DEFAULT 'ward_round',
      scan_id INTEGER,
      diagnoses JSONB DEFAULT '[]',
      procedures_mentioned JSONB DEFAULT '[]',
      medications_extracted JSONB DEFAULT '[]',
      allergies_extracted JSONB DEFAULT '[]',
      vitals_extracted JSONB DEFAULT '{}',
      labs_extracted JSONB DEFAULT '[]',
      soap_note JSONB DEFAULT '{}',
      entities JSONB DEFAULT '[]',
      confidence DECIMAL(4,3) DEFAULT 0,
      reviewed BOOLEAN DEFAULT FALSE,
      reviewed_by INTEGER,
      reviewed_at TIMESTAMPTZ,
      extracted_by INTEGER,
      created_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_clinical_notes_ext_patient ON clinical_notes_extractions(patient_id);
    CREATE INDEX IF NOT EXISTS idx_clinical_notes_ext_date ON clinical_notes_extractions(created_at);
  `;

  await query(schema);
  console.log('✅ Database tables created successfully');
}

async function createDefaultUsers() {
  // First, migrate old roles to new role system
  await migrateRoles();
  
  // Check if admin exists
  const existing = await query('SELECT id FROM users WHERE username = $1', ['admin']);
  
  if (existing.rows.length === 0) {
    const passwordHash = await bcrypt.hash('Admin@123!', 10);
    
    await query(
      `INSERT INTO users (username, password_hash, email, full_name, role, is_approved, is_active)
       VALUES ($1, $2, $3, $4, $5, true, true)`,
      ['admin', passwordHash, 'admin@hospital.com', 'System Administrator', 'admin']
    );
    
    console.log('✅ Default admin user created');
    console.log('   Email: admin@hospital.com');
    console.log('   Password: Admin@123!');
  } else {
    console.log('ℹ️ Admin user already exists');
    // Ensure admin has correct email (but don't overwrite password)
    await query(
      `UPDATE users SET email = COALESCE(NULLIF(email, ''), $1) WHERE username = $2 AND (email IS NULL OR email = '')`,
      ['admin@hospital.com', 'admin']
    );
  }
}

async function migrateRoles() {
  // Migrate old roles to new role system
  // Old roles: super_admin, super admin, intern, nurse, lab_staff, pharmacy, resident, attending
  // New roles: admin, consultant, senior_registrar, junior_registrar, house_officer
  
  const roleMappings = [
    { oldRole: 'super_admin', newRole: 'admin' },
    { oldRole: 'super admin', newRole: 'admin' },  // Handle space variant
    { oldRole: 'Super Admin', newRole: 'admin' },  // Handle capitalized variant
    { oldRole: 'superadmin', newRole: 'admin' },   // Handle no separator variant
    { oldRole: 'attending', newRole: 'consultant' },
    { oldRole: 'resident', newRole: 'senior_registrar' },
    { oldRole: 'intern', newRole: 'house_officer' },
    { oldRole: 'nurse', newRole: 'house_officer' },
    { oldRole: 'lab_staff', newRole: 'house_officer' },
    { oldRole: 'pharmacy', newRole: 'house_officer' }
  ];
  
  for (const mapping of roleMappings) {
    const result = await query(
      'UPDATE users SET role = $1 WHERE LOWER(role) = LOWER($2)',
      [mapping.newRole, mapping.oldRole]
    );
    if (result.rowCount > 0) {
      console.log(`✅ Migrated ${result.rowCount} users from '${mapping.oldRole}' to '${mapping.newRole}'`);
    }
  }
  
  console.log('✅ Role migration completed');
}
