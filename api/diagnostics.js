// Diagnostic endpoint to check environment and connectivity
import { query } from './_lib/db.js';
import { requireRole } from './_lib/auth.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Check for record count action using req.query (Vercel standard)
  const action = req.query?.action;

  // Record counts and the MDT debug list name patients, so they are for admins only.
  if (action === 'counts' || action === 'mdt') {
    const { user } = requireRole(req, res, ['admin', 'super_admin']);
    if (!user) return;
  }

  if (action === 'counts') {
    return await getRecordCounts(res);
  }
  
  if (action === 'mdt') {
    return await getMDTDebug(res);
  }

  const diagnostics = {
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || 'not set',
    vercel: !!process.env.VERCEL,
    
    // Check environment variables (without revealing values)
    envVars: {
      DATABASE_URL: !!process.env.DATABASE_URL ? '✅ Set' : '❌ Missing',
      JWT_SECRET: !!process.env.JWT_SECRET ? '✅ Set' : '❌ Missing (using fallback)',
      ANTHROPIC_API_KEY: !!process.env.ANTHROPIC_API_KEY ? '✅ Set' : '⚠️ Not set (Claude AI features disabled)',
      INIT_ADMIN_SECRET: !!process.env.INIT_ADMIN_SECRET ? '✅ Set' : '⚠️ Not set'
    },
    
    database: {
      connected: false,
      error: null
    },
    
    instructions: null
  };

  // Test database connection
  if (process.env.DATABASE_URL) {
    try {
      const { testConnection } = await import('./_lib/db.js');
      const dbStatus = await testConnection();
      diagnostics.database.connected = dbStatus.success;
      diagnostics.database.serverTime = dbStatus.time;
      if (!dbStatus.success) {
        diagnostics.database.error = dbStatus.message;
      }
    } catch (error) {
      diagnostics.database.error = error.message;
    }
  } else {
    diagnostics.database.error = 'DATABASE_URL not configured';
    diagnostics.instructions = {
      step1: 'Go to Vercel Dashboard → Your Project → Settings → Environment Variables',
      step2: 'Add DATABASE_URL with your PostgreSQL connection string',
      step3: 'Add JWT_SECRET with a secure random string',
      step4: 'Redeploy the application',
      format: 'postgresql://user:password@host:port/database?sslmode=require',
      example: 'postgresql://postgres.xxx:password@aws-0-us-east-1.pooler.supabase.com:6543/postgres'
    };
  }

  // Determine overall status
  const hasDb = diagnostics.database.connected;
  const hasJwt = !!process.env.JWT_SECRET;
  
  if (hasDb && hasJwt) {
    diagnostics.status = '✅ Healthy - All systems operational';
  } else if (hasDb) {
    diagnostics.status = '⚠️ Degraded - JWT_SECRET not configured';
  } else if (!process.env.DATABASE_URL) {
    diagnostics.status = '❌ Critical - DATABASE_URL not configured';
  } else {
    diagnostics.status = '❌ Critical - Database connection failed';
  }

  res.status(200).json(diagnostics);
}

// Get record counts from all main tables
async function getRecordCounts(res) {
  try {
    const countQuery = `
      SELECT 
        (SELECT COUNT(*) FROM patients) as patients,
        (SELECT COUNT(*) FROM treatment_plans) as treatment_plans,
        (SELECT COUNT(*) FROM admissions) as admissions,
        (SELECT COUNT(*) FROM lab_orders) as lab_orders,
        (SELECT COUNT(*) FROM prescriptions) as prescriptions,
        (SELECT COUNT(*) FROM wound_care_records) as wound_care_records,
        (SELECT COUNT(*) FROM ward_rounds) as ward_rounds,
        (SELECT COUNT(*) FROM surgeries) as surgeries,
        (SELECT COUNT(*) FROM discharge_summaries) as discharge_summaries,
        (SELECT COUNT(*) FROM users) as users,
        (SELECT COUNT(*) FROM mdt_patient_teams) as mdt_patient_teams,
        (SELECT COUNT(*) FROM mdt_meetings) as mdt_meetings,
        (SELECT COUNT(*) FROM mdt_contact_logs) as mdt_contact_logs
    `;
    
    const result = await query(countQuery);
    
    // Also get MDT details
    const mdtDetails = await query(`SELECT id, patient_id, patient_name, hospital_number, is_active, created_at FROM mdt_patient_teams ORDER BY created_at DESC LIMIT 10`);
    
    return res.status(200).json({
      success: true,
      timestamp: new Date().toISOString(),
      counts: result.rows[0],
      mdt_details: mdtDetails.rows,
      tableMapping: {
        lab_orders: 'Server table (maps to lab_investigations in IndexedDB)',
        surgeries: 'Server table (maps to surgery_bookings in IndexedDB)',
        wound_care_records: 'Server table (maps to wound_care in IndexedDB)'
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message
    });
  }
}
// Get detailed MDT debug info
async function getMDTDebug(res) {
  try {
    // Check if MDT tables exist
    const tableCheck = await query(`
      SELECT table_name FROM information_schema.tables 
      WHERE table_schema = 'public' AND table_name LIKE 'mdt%'
    `);
    
    // Get MDT counts
    const counts = await query(`
      SELECT 
        (SELECT COUNT(*) FROM mdt_patient_teams) as mdt_teams,
        (SELECT COUNT(*) FROM mdt_meetings) as mdt_meetings,
        (SELECT COUNT(*) FROM mdt_contact_logs) as mdt_contacts
    `);
    
    // Get all MDT patient teams
    const teams = await query(`SELECT * FROM mdt_patient_teams ORDER BY created_at DESC`);
    
    // Get patients to check if patient_id exists
    const patients = await query(`SELECT id, hospital_number, first_name, last_name FROM patients ORDER BY id`);
    
    return res.status(200).json({
      success: true,
      timestamp: new Date().toISOString(),
      mdt_tables: tableCheck.rows.map(r => r.table_name),
      counts: counts.rows[0],
      mdt_patient_teams: teams.rows,
      patients: patients.rows,
      debug_info: {
        message: 'If mdt_patient_teams is empty but patient exists in IndexedDB, the push failed',
        check: 'Verify patient_id in IndexedDB matches a patient.id in PostgreSQL'
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: error.message,
      stack: error.stack
    });
  }
}