// Patients API endpoint for Vercel serverless
import { ensureDobEstimatedColumn, dobEstimatedFrom } from '../_lib/patientDob.js';
import { query } from '../_lib/db.js';
import { cors, authenticateRequest } from '../_lib/auth.js';
import { idempotent, rememberResponse } from '../_lib/idempotency.js';
import { normalizeHospitalNumber, findPatientsByHospitalNumber, duplicateResponse, listDuplicateHospitalNumbers } from '../_lib/hospitalNumber.js';
import { mergePatients, recordCounts } from '../_lib/patientMerge.js';

export default async function handler(req, res) {
  if (cors(req, res)) return;

  const auth = authenticateRequest(req);
  if (!auth.authenticated) {
    return res.status(401).json({ error: auth.error });
  }

  const { method } = req;
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathParts = url.pathname.replace('/api/patients', '').split('/').filter(Boolean);
  const patientId = pathParts[0];
  const subResource = pathParts[1];

  try {
    switch (method) {
      case 'GET':
        // Query form first. /api/patients/:id/name-history never reaches this
        // file — Vercel routes two-segment paths to patients/[id].js, which
        // knows nothing about name history, so the subpath 404'd. The query
        // form lands on /api/patients directly and cannot be mis-routed.
        // Is this patient number already registered? Asked by the registration
        // form as soon as the number is typed, before anything else is filled.
        {
          // Patients already sharing a number (ignoring case/punctuation), for merging.
          if (url.searchParams.get('hospital_number_duplicates') !== null) {
            if (!['admin', 'super_admin', 'consultant'].includes(auth.user.role)) {
              return res.status(403).json({ error: 'Administrators only' });
            }
            const duplicates = await listDuplicateHospitalNumbers(query);
            // How much is recorded against each, so the fuller record is kept.
            const counts = await recordCounts(duplicates.flatMap(g => g.patients.map(p => p.id)));
            for (const g of duplicates) for (const p of g.patients) p.records = counts[String(p.id)] || { total: 0, tables: {} };
            return res.status(200).json({ duplicates });
          }
          const lookup = url.searchParams.get('hospital_number_lookup');
          if (lookup !== null) {
            const matches = await findPatientsByHospitalNumber(query, lookup);
            return res.status(200).json({ normalized: normalizeHospitalNumber(lookup), exists: matches.length > 0, matches });
          }
        }
        {
          const nameHistoryId = url.searchParams.get('name_history');
          if (nameHistoryId) {
            return await getPatientNameHistory(nameHistoryId, res);
          }
        }
        if (patientId && subResource === 'name-history') {
          return await getPatientNameHistory(patientId, res);
        }
        if (patientId) {
          return await getPatient(patientId, res);
        }
        return await getAllPatients(url.searchParams, res);
      case 'POST':
        // Merge two registrations of one patient — administrators only.
        if (url.searchParams.get('action') === 'merge') {
          if (!['admin', 'super_admin'].includes(auth.user.role)) {
            return res.status(403).json({ error: 'Only an administrator can merge patient records' });
          }
          try {
            const b = req.body || {};
            const result = await mergePatients({ keepId: b.keepId, dropId: b.dropId, force: !!b.force, user: auth.user });
            return res.status(200).json({ success: true, ...result });
          } catch (e) {
            return res.status(e.status || 500).json({ error: e.message, code: e.code });
          }
        }
        if (await idempotent(req, res, auth.user)) return;
        return await createPatient(req.body, auth.user, req, res);
      case 'PUT':
      case 'PATCH':
        if (!patientId) {
          return res.status(400).json({ error: 'Patient ID required' });
        }
        return await updatePatient(patientId, req.body, auth.user, res);
      case 'DELETE':
        if (!patientId) {
          return res.status(400).json({ error: 'Patient ID required' });
        }
        // Hard delete, no audit trail — administrators only.
        // Mirrors the gate in api/patients/[id].js.
        if (!['admin', 'super_admin'].includes(auth.user.role)) {
          return res.status(403).json({ error: 'Only administrators may delete patient records' });
        }
        return await deletePatient(patientId, res);
      default:
        res.status(405).json({ error: 'Method not allowed' });
    }
  } catch (error) {
    console.error('Patients API error:', error);
    res.status(500).json({ error: 'Internal server error', message: error.message });
  }
}

/** WHERE clause for a patient search: each word must match a name or the hospital number. */
export function patientSearchWhere(search) {
  const words = String(search || '').trim().split(/\s+/).filter(Boolean).slice(0, 5);
  if (!words.length) return { sql: '', params: [] };
  const params = words.map(w => `%${w}%`);
  const sql = ' WHERE ' + words.map((_, i) =>
    `(first_name ILIKE $${i + 1} OR last_name ILIKE $${i + 1} OR hospital_number ILIKE $${i + 1})`).join(' AND ');
  return { sql, params };
}

async function getAllPatients(searchParams, res) {
  const page = Math.max(1, parseInt(searchParams.get('page')) || 1);
  const limit = Math.min(Math.max(1, parseInt(searchParams.get('limit')) || 50), 500);
  const search = searchParams.get('search') || '';
  const offset = (page - 1) * limit;

  // Try with all columns first, fallback if columns missing
  const fullColumns = `id, hospital_number, first_name, last_name, date_of_birth, gender, 
           phone, email, address, blood_group, allergies, medical_history,
           primary_diagnosis, secondary_diagnoses, ward, bed_number,
           emergency_contact_name, emergency_contact_phone,
           created_at, updated_at`;
  
  const basicColumns = `id, hospital_number, first_name, last_name, date_of_birth, gender, 
           phone, email, address, blood_group, allergies, medical_history,
           emergency_contact_name, emergency_contact_phone,
           created_at, updated_at`;

  let queryStr = `SELECT ${fullColumns} FROM patients`;
  const params = [];

  if (search) {
    const w = patientSearchWhere(search);
    queryStr += w.sql;
    params.push(...w.params);
  }

  queryStr += ` ORDER BY created_at DESC LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
  params.push(limit, offset);

  let result;
  try {
    result = await query(queryStr, params);
  } catch (err) {
    // Fallback to basic columns if new columns don't exist
    if (err.message && (err.message.includes('column') || err.message.includes('does not exist'))) {
      console.log('Some columns missing, using basic query');
      let basicQuery = `SELECT ${basicColumns} FROM patients`;
      const basicParams = [];
      if (search) {
        const w = patientSearchWhere(search);
        basicQuery += w.sql;
        basicParams.push(...w.params);
      }
      basicQuery += ` ORDER BY created_at DESC LIMIT $${basicParams.length + 1} OFFSET $${basicParams.length + 2}`;
      basicParams.push(limit, offset);
      result = await query(basicQuery, basicParams);
    } else {
      throw err;
    }
  }

  // Get total count
  let countQuery = 'SELECT COUNT(*) FROM patients';
  let countParams = [];
  if (search) {
    const w = patientSearchWhere(search);
    countQuery += w.sql;
    countParams.push(...w.params);
  }
  const countResult = await query(countQuery, countParams);
  const total = parseInt(countResult.rows[0].count);

  res.status(200).json({
    patients: result.rows,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  });
}

async function getPatient(id, res) {
  const result = await query('SELECT * FROM patients WHERE id = $1', [id]);
  
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Patient not found' });
  }

  res.status(200).json({ patient: result.rows[0] });
}

async function createPatient(data, user, req, res) {
  const {
    hospitalNumber, hospital_number,
    firstName, first_name,
    lastName, last_name,
    dateOfBirth, date_of_birth,
    gender, sex,
    phone,
    email,
    address,
    bloodGroup, blood_group,
    allergies,
    medicalHistory, medical_history, chronic_conditions,
    emergencyContactName, emergency_contact_name,
    emergencyContactPhone, emergency_contact_phone,
    primary_diagnosis, primaryDiagnosis, diagnosis,
    secondary_diagnoses, secondaryDiagnoses
  } = data;

  // Handle both camelCase and snake_case
  const patientData = {
    hospital_number: hospitalNumber || hospital_number,
    first_name: firstName || first_name,
    last_name: lastName || last_name,
    date_of_birth: dateOfBirth || date_of_birth,
    gender: gender || sex,
    phone: phone || '',
    email: email || '',
    address: address || '',
    blood_group: bloodGroup || blood_group || '',
    // NULL = not documented. '' used to mean none / unknown / not asked alike.
    allergies: Array.isArray(allergies) ? (allergies.length ? allergies.join(', ') : null) : (allergies || null),
    medical_history: Array.isArray(medicalHistory || medical_history || chronic_conditions) 
      ? (medicalHistory || medical_history || chronic_conditions).join(', ') 
      : (medicalHistory || medical_history || chronic_conditions || ''),
    primary_diagnosis: primary_diagnosis || primaryDiagnosis || diagnosis || '',
    secondary_diagnoses: secondary_diagnoses || secondaryDiagnoses || [],
    emergency_contact_name: emergencyContactName || emergency_contact_name || '',
    emergency_contact_phone: emergencyContactPhone || emergency_contact_phone || ''
  };

  if (!patientData.first_name || !patientData.last_name) {
    return res.status(400).json({ 
      error: 'First name and last name are required',
      received: data 
    });
  }

  // One written form (PT-12345), and no second registration of the same
  // number however it is typed — case, spaces and dashes are ignored.
  if (patientData.hospital_number) {
    patientData.hospital_number = normalizeHospitalNumber(patientData.hospital_number);
    const taken = await findPatientsByHospitalNumber(query, patientData.hospital_number);
    if (taken.length) return res.status(409).json(duplicateResponse(taken, patientData.hospital_number));
  }

  // Generate hospital number if not provided
  if (!patientData.hospital_number) {
    const timestamp = Date.now().toString().slice(-8);
    patientData.hospital_number = `PS${timestamp}`;
  }

  // Try with all columns first, then fallback progressively
  const insertStrategies = [
    // Strategy 1: Full insert with all columns
    {
      sql: `INSERT INTO patients (
        hospital_number, first_name, last_name, date_of_birth, gender,
        phone, email, address, blood_group, allergies, medical_history,
        primary_diagnosis, secondary_diagnoses,
        emergency_contact_name, emergency_contact_phone, created_by
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)
      RETURNING *`,
      params: [
        patientData.hospital_number,
        patientData.first_name,
        patientData.last_name,
        patientData.date_of_birth || null,
        patientData.gender,
        patientData.phone,
        patientData.email,
        patientData.address,
        patientData.blood_group,
        patientData.allergies,
        patientData.medical_history,
        patientData.primary_diagnosis,
        JSON.stringify(patientData.secondary_diagnoses),
        patientData.emergency_contact_name,
        patientData.emergency_contact_phone,
        user?.id || null
      ]
    },
    // Strategy 2: Without secondary_diagnoses
    {
      sql: `INSERT INTO patients (
        hospital_number, first_name, last_name, date_of_birth, gender,
        phone, email, address, blood_group, allergies, medical_history,
        primary_diagnosis, emergency_contact_name, emergency_contact_phone, created_by
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)
      RETURNING *`,
      params: [
        patientData.hospital_number,
        patientData.first_name,
        patientData.last_name,
        patientData.date_of_birth || null,
        patientData.gender,
        patientData.phone,
        patientData.email,
        patientData.address,
        patientData.blood_group,
        patientData.allergies,
        patientData.medical_history,
        patientData.primary_diagnosis,
        patientData.emergency_contact_name,
        patientData.emergency_contact_phone,
        user?.id || null
      ]
    },
    // Strategy 3: Without created_by
    {
      sql: `INSERT INTO patients (
        hospital_number, first_name, last_name, date_of_birth, gender,
        phone, email, address, blood_group, allergies, medical_history,
        primary_diagnosis, emergency_contact_name, emergency_contact_phone
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
      RETURNING *`,
      params: [
        patientData.hospital_number,
        patientData.first_name,
        patientData.last_name,
        patientData.date_of_birth || null,
        patientData.gender,
        patientData.phone,
        patientData.email,
        patientData.address,
        patientData.blood_group,
        patientData.allergies,
        patientData.medical_history,
        patientData.primary_diagnosis,
        patientData.emergency_contact_name,
        patientData.emergency_contact_phone
      ]
    },
    // Strategy 4: Minimal columns
    {
      sql: `INSERT INTO patients (
        hospital_number, first_name, last_name, date_of_birth, gender,
        phone, email, address, blood_group, allergies, medical_history,
        emergency_contact_name, emergency_contact_phone
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)
      RETURNING *`,
      params: [
        patientData.hospital_number,
        patientData.first_name,
        patientData.last_name,
        patientData.date_of_birth || null,
        patientData.gender,
        patientData.phone,
        patientData.email,
        patientData.address,
        patientData.blood_group,
        patientData.allergies,
        patientData.medical_history,
        patientData.emergency_contact_name,
        patientData.emergency_contact_phone
      ]
    }
  ];

  let lastError = null;
  for (const strategy of insertStrategies) {
    try {
      const result = await query(strategy.sql, strategy.params);
      // An estimated date of birth (registered from the patient's age) is marked as such.
      const estimated = dobEstimatedFrom(data);
      if (estimated !== undefined && result.rows[0]?.id != null) {
        try {
          await ensureDobEstimatedColumn();
          await query(`UPDATE patients SET dob_estimated = $1 WHERE id = $2`, [estimated, result.rows[0].id]);
          result.rows[0].dob_estimated = estimated;
        } catch (e) { console.warn('dob_estimated not stored:', e.message); }
      }
      const responseBody = { patient: result.rows[0] };
      await rememberResponse(req, user, 201, responseBody);
      return res.status(201).json(responseBody);
    } catch (err) {
      lastError = err;
      console.log(`Insert strategy failed: ${err.message}`);
      // If it's a column not found error, try next strategy
      if (err.message && (err.message.includes('column') || err.message.includes('does not exist'))) {
        continue;
      }
      // If it's a duplicate key error, return appropriate response
      if (err.message && (err.message.includes('duplicate') || err.message.includes('unique'))) {
        return res.status(409).json({ error: 'Patient with this hospital number already exists' });
      }
      // For other errors, throw
      throw err;
    }
  }
  
  throw lastError || new Error('All insert strategies failed');
}

async function updatePatient(id, data, user, res) {
  const fields = [];
  const values = [];
  let paramCount = 1;

  const fieldMap = {
    hospitalNumber: 'hospital_number',
    hospital_number: 'hospital_number',
    firstName: 'first_name',
    first_name: 'first_name',
    lastName: 'last_name',
    last_name: 'last_name',
    dateOfBirth: 'date_of_birth',
    date_of_birth: 'date_of_birth',
    gender: 'gender',
    sex: 'gender',
    phone: 'phone',
    email: 'email',
    address: 'address',
    bloodGroup: 'blood_group',
    blood_group: 'blood_group',
    allergies: 'allergies',
    medicalHistory: 'medical_history',
    medical_history: 'medical_history',
    chronic_conditions: 'medical_history',
    emergencyContactName: 'emergency_contact_name',
    emergency_contact_name: 'emergency_contact_name',
    emergencyContactPhone: 'emergency_contact_phone',
    emergency_contact_phone: 'emergency_contact_phone'
  };

  // Changing a patient's number to one another patient already has is refused.
  for (const k of ['hospitalNumber', 'hospital_number']) {
    if (data[k] !== undefined && data[k] !== null && String(data[k]).trim()) {
      data[k] = normalizeHospitalNumber(data[k]);
      const taken = await findPatientsByHospitalNumber(query, data[k], id);
      if (taken.length) return res.status(409).json(duplicateResponse(taken, data[k]));
    }
  }

  for (const [key, dbField] of Object.entries(fieldMap)) {
    if (data[key] !== undefined) {
      fields.push(`${dbField} = $${paramCount}`);
      values.push(data[key]);
      paramCount++;
    }
  }

  if (fields.length === 0) {
    return res.status(400).json({ error: 'No fields to update' });
  }

  // Detect a name change so we can record an audit trail
  const newFirst = data.firstName ?? data.first_name;
  const newLast = data.lastName ?? data.last_name;
  let prior = null;
  if (newFirst !== undefined || newLast !== undefined) {
    try {
      const cur = await query('SELECT first_name, last_name FROM patients WHERE id = $1', [id]);
      if (cur.rows.length) prior = cur.rows[0];
    } catch { /* non-fatal */ }
  }

  fields.push(`updated_at = NOW()`);
  values.push(id);

  const result = await query(
    `UPDATE patients SET ${fields.join(', ')} WHERE id = $${paramCount} RETURNING *`,
    values
  );

  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Patient not found' });
  }

  // Record name-change history (best-effort, never blocks the update)
  if (prior) {
    const after = result.rows[0];
    const nameChanged = (prior.first_name || '') !== (after.first_name || '') ||
                        (prior.last_name || '') !== (after.last_name || '');
    if (nameChanged) {
      await recordNameChange(id, prior, after, user, data.editReason || data.reason || null);
    }
  }

  res.status(200).json({ patient: result.rows[0] });
}

async function ensurePatientNameHistoryTable() {
  try {
    await query(`
      CREATE TABLE IF NOT EXISTS patient_name_history (
        id SERIAL PRIMARY KEY,
        patient_id VARCHAR(255) NOT NULL,
        old_first_name VARCHAR(255),
        old_last_name VARCHAR(255),
        new_first_name VARCHAR(255),
        new_last_name VARCHAR(255),
        changed_by VARCHAR(180),
        changed_by_name VARCHAR(255),
        reason TEXT,
        created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
      )
    `);
    await query(`CREATE INDEX IF NOT EXISTS idx_patient_name_history_pid ON patient_name_history(patient_id, created_at)`);
  } catch (e) {
    console.warn('ensurePatientNameHistoryTable:', e.message);
  }
}

async function recordNameChange(patientId, prior, after, user, reason) {
  try {
    await ensurePatientNameHistoryTable();
    await query(
      `INSERT INTO patient_name_history
         (patient_id, old_first_name, old_last_name, new_first_name, new_last_name, changed_by, changed_by_name, reason)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [String(patientId), prior.first_name, prior.last_name, after.first_name, after.last_name,
       user?.id != null ? String(user.id) : null, user?.fullName || user?.email || null, reason]
    );
  } catch (e) {
    console.warn('recordNameChange:', e.message);
  }
}

async function getPatientNameHistory(patientId, res) {
  await ensurePatientNameHistoryTable();
  try {
    const r = await query(
      `SELECT * FROM patient_name_history WHERE patient_id = $1 ORDER BY created_at DESC`,
      [String(patientId)]
    );
    res.status(200).json({ history: r.rows });
  } catch (e) {
    res.status(200).json({ history: [], error: e.message });
  }
}

async function deletePatient(id, res) {
  const result = await query('DELETE FROM patients WHERE id = $1 RETURNING id', [id]);
  
  if (result.rows.length === 0) {
    return res.status(404).json({ error: 'Patient not found' });
  }

  res.status(200).json({ message: 'Patient deleted successfully' });
}
