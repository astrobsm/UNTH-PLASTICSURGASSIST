// Discharge Summaries API endpoints
import { query } from './_lib/db.js';
import { cors, authenticateRequest } from './_lib/auth.js';
import { idempotent, rememberResponse } from './_lib/idempotency.js';
import { buildSummaryUpdate } from './_lib/dischargeSummaryUpdate.js';
import { notifyUsers } from './_lib/notify.js';
import { notifyDischargeDecision } from './_lib/approvalQueue.js';

async function ensureTable() {
  await query(`
    CREATE TABLE IF NOT EXISTS discharge_summaries (
      id SERIAL PRIMARY KEY,
      patient_id VARCHAR(100),
      admission_id VARCHAR(100),
      prepared_by VARCHAR(255),
      discharge_date TIMESTAMPTZ,
      admission_date TIMESTAMPTZ,
      patient_name VARCHAR(255),
      hospital_number VARCHAR(100),
      age INTEGER,
      gender VARCHAR(20),
      primary_diagnosis TEXT,
      secondary_diagnoses JSONB DEFAULT '[]',
      comorbidities JSONB DEFAULT '[]',
      hospital_course TEXT,
      procedures_performed JSONB DEFAULT '[]',
      investigations JSONB DEFAULT '[]',
      discharge_medications JSONB DEFAULT '[]',
      follow_up_instructions TEXT,
      follow_up_date TIMESTAMPTZ,
      follow_up_clinic VARCHAR(255),
      dietary_advice TEXT,
      activity_restrictions TEXT,
      wound_care_instructions TEXT,
      warning_symptoms TEXT,
      emergency_contact VARCHAR(255),
      referrals JSONB DEFAULT '[]',
      condition_at_discharge VARCHAR(100),
      discharge_type VARCHAR(100),
      discharge_readiness_score INTEGER,
      discharging_doctor VARCHAR(255),
      discharging_consultant VARCHAR(255),
      notes TEXT,
      status VARCHAR(50) DEFAULT 'draft',
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    )
  `);
  try { await query('CREATE INDEX IF NOT EXISTS idx_discharge_summaries_patient ON discharge_summaries(patient_id)'); } catch {}
}

export default async function handler(req, res) {
  if (cors(req, res)) return;

  // Verify authentication
  const authResult = authenticateRequest(req);
  if (!authResult.authenticated) {
    return res.status(401).json({ error: 'Unauthorized', message: authResult.error });
  }

  const { method } = req;
  const userId = authResult.user.id;
  const userRole = authResult.user.role;

  try {
    await ensureTable();

    switch (method) {
      case 'GET':
        return await handleGet(req, res, userId, userRole);
      case 'POST':
        if (await idempotent(req, res, authResult.user)) return;
        return await handlePost(req, res, userId, userRole, authResult.user);
      case 'PUT':
        return await handlePut(req, res, userId, userRole, authResult.user);
      case 'DELETE':
        return await handleDelete(req, res, userId, userRole);
      default:
        res.setHeader('Allow', ['GET', 'POST', 'PUT', 'DELETE']);
        return res.status(405).json({ error: `Method ${method} not allowed` });
    }
  } catch (error) {
    console.error('Discharge Summaries API error:', error);
    return res.status(500).json({ error: 'Internal server error', message: error.message });
  }
}

async function handleGet(req, res, userId, userRole) {
  const { action, summaryId, patientId, admissionId, startDate, endDate, status } = req.query;

  switch (action) {
    case 'detail':
      if (!summaryId) {
        return res.status(400).json({ error: 'Summary ID required' });
      }
      const detailResult = await query(
        `SELECT ds.*, p.full_name as patient_name, p.hospital_number,
                p.date_of_birth, p.phone, p.address,
                u.full_name as prepared_by_name,
                approver.full_name as approved_by_name
         FROM discharge_summaries ds
         LEFT JOIN patients p ON ds.patient_id = p.id
         LEFT JOIN users u ON ds.prepared_by = u.id
         LEFT JOIN users approver ON ds.approved_by = approver.id
         WHERE ds.id = $1`,
        [summaryId]
      );
      if (detailResult.rows.length === 0) {
        return res.status(404).json({ error: 'Discharge summary not found' });
      }
      return res.status(200).json({ summary: detailResult.rows[0] });

    case 'by-patient':
      if (!patientId) {
        return res.status(400).json({ error: 'Patient ID required' });
      }
      const patientSummaries = await query(
        `SELECT ds.*, u.full_name as prepared_by_name
         FROM discharge_summaries ds
         LEFT JOIN users u ON ds.prepared_by = u.id
         WHERE ds.patient_id = $1
         ORDER BY ds.discharge_date DESC`,
        [patientId]
      );
      return res.status(200).json({ summaries: patientSummaries.rows });

    case 'by-admission':
      if (!admissionId) {
        return res.status(400).json({ error: 'Admission ID required' });
      }
      const admissionSummary = await query(
        `SELECT ds.*, p.full_name as patient_name, p.hospital_number,
                u.full_name as prepared_by_name
         FROM discharge_summaries ds
         LEFT JOIN patients p ON ds.patient_id = p.id
         LEFT JOIN users u ON ds.prepared_by = u.id
         WHERE ds.admission_id = $1`,
        [admissionId]
      );
      return res.status(200).json({ summary: admissionSummary.rows[0] || null });

    case 'pending-approval':
      // Get summaries pending consultant approval
      const pendingResult = await query(
        `SELECT ds.*, p.full_name as patient_name, p.hospital_number,
                u.full_name as prepared_by_name
         FROM discharge_summaries ds
         LEFT JOIN patients p ON ds.patient_id = p.id
         LEFT JOIN users u ON ds.prepared_by = u.id
         WHERE ds.status = 'pending_approval'
         ORDER BY ds.discharge_date DESC`
      );
      return res.status(200).json({ summaries: pendingResult.rows });

    case 'my-summaries':
      // Get summaries prepared by current user
      const myResult = await query(
        `SELECT ds.*, p.full_name as patient_name, p.hospital_number
         FROM discharge_summaries ds
         LEFT JOIN patients p ON ds.patient_id = p.id
         WHERE ds.prepared_by = $1
         ORDER BY ds.created_at DESC
         LIMIT 50`,
        [userId]
      );
      return res.status(200).json({ summaries: myResult.rows });

    case 'statistics':
      // Get discharge summary statistics
      const statsResult = await query(
        `SELECT 
           COUNT(*) as total_summaries,
           COUNT(*) FILTER (WHERE status = 'approved') as approved,
           COUNT(*) FILTER (WHERE status = 'pending_approval') as pending,
           COUNT(*) FILTER (WHERE status = 'draft') as drafts,
           COUNT(DISTINCT patient_id) as unique_patients
         FROM discharge_summaries 
         WHERE prepared_by = $1 
         AND created_at >= CURRENT_DATE - INTERVAL '30 days'`,
        [userId]
      );
      return res.status(200).json({ statistics: statsResult.rows[0] });

    case 'recent':
    default:
      // Get recent discharge summaries
      let listQuery = `
        SELECT ds.*, 
               COALESCE(p.full_name, p.first_name || ' ' || p.last_name) as patient_name, 
               p.hospital_number,
               COALESCE(u.full_name, u.username) as prepared_by_name
        FROM discharge_summaries ds
        LEFT JOIN patients p ON ds.patient_id = p.id
        LEFT JOIN users u ON ds.prepared_by = u.id
        WHERE 1=1
      `;
      const listParams = [];
      
      if (status) {
        listParams.push(status);
        listQuery += ` AND ds.status = $${listParams.length}`;
      }
      if (startDate) {
        listParams.push(startDate);
        listQuery += ` AND ds.discharge_date >= $${listParams.length}::date`;
      }
      if (endDate) {
        listParams.push(endDate);
        listQuery += ` AND ds.discharge_date <= $${listParams.length}::date`;
      }
      
      listQuery += ` ORDER BY ds.discharge_date DESC, ds.created_at DESC LIMIT 100`;
      
      const listResult = await query(listQuery, listParams);
      return res.status(200).json({ summaries: listResult.rows });
  }
}

async function handlePost(req, res, userId, userRole, authUser) {
  const { action } = req.query;
  const body = req.body;

  // If no action specified, treat direct POST as 'create' for sync compatibility
  const actualAction = action || 'create';

  switch (actualAction) {
    case 'create':
      const {
        patient_id: patientId,
        admission_id: admissionId,
        discharge_date: dischargeDate,
        admission_date: admissionDate,
        patient_name: patientName,
        hospital_number: hospitalNumber,
        age,
        gender,
        primary_diagnosis: primaryDiagnosis,
        secondary_diagnoses: secondaryDiagnoses,
        comorbidities,
        hospital_course: hospitalCourse,
        procedures_performed: procedures,
        investigations,
        discharge_medications: dischargeMedications,
        follow_up_instructions: followUpInstructions,
        follow_up_date: followUpDate,
        follow_up_clinic: followUpClinic,
        dietary_advice: dietaryAdvice,
        activity_restrictions: activityRestrictions,
        wound_care_instructions: woundCareInstructions,
        warning_symptoms: warningSymptoms,
        emergency_contact: emergencyContact,
        referrals,
        condition_at_discharge: conditionOnDischarge,
        discharge_type: dischargeType,
        discharge_readiness_score,
        discharging_doctor,
        discharging_consultant,
        notes,
        status: summaryStatus = 'draft'
      } = body;
      
      if (!patientId) {
        return res.status(400).json({ error: 'Patient ID required' });
      }
      
      // Check if summary already exists for this admission
      if (admissionId) {
        const existingCheck = await query(
          `SELECT id FROM discharge_summaries WHERE admission_id = $1`,
          [admissionId]
        );
        if (existingCheck.rows.length > 0) {
          return res.status(400).json({ 
            error: 'Discharge summary already exists for this admission',
            existingSummaryId: existingCheck.rows[0].id
          });
        }
      }
      
      const newSummary = await query(
        `INSERT INTO discharge_summaries 
         (patient_id, admission_id, prepared_by, discharge_date, admission_date,
          patient_name, hospital_number, age, gender,
          primary_diagnosis, secondary_diagnoses, comorbidities, hospital_course, 
          procedures_performed, investigations, discharge_medications, follow_up_instructions,
          follow_up_date, follow_up_clinic, dietary_advice, activity_restrictions,
          wound_care_instructions, warning_symptoms, emergency_contact,
          referrals, condition_at_discharge, discharge_type, discharge_readiness_score,
          discharging_doctor, discharging_consultant, notes, status)
         VALUES ($1, $2, $3, $4::date, $5::date, $6, $7, $8, $9, $10, $11, $12, $13, $14,
                 $15, $16, $17, $18::date, $19, $20, $21, $22, $23, $24, $25, $26, $27,
                 $28, $29, $30, $31, $32)
         RETURNING *`,
        [
          patientId, admissionId, userId,
          dischargeDate || new Date().toISOString().split('T')[0],
          admissionDate,
          patientName, hospitalNumber, age, gender,
          primaryDiagnosis,
          JSON.stringify(secondaryDiagnoses || []),
          JSON.stringify(comorbidities || []),
          hospitalCourse,
          JSON.stringify(procedures || []),
          JSON.stringify(investigations || []),
          JSON.stringify(dischargeMedications || []),
          followUpInstructions, followUpDate, followUpClinic,
          dietaryAdvice, activityRestrictions, woundCareInstructions,
          JSON.stringify(warningSymptoms || []),
          emergencyContact,
          JSON.stringify(referrals || []),
          conditionOnDischarge, dischargeType || 'routine',
          discharge_readiness_score || 0,
          discharging_doctor, discharging_consultant,
          notes, summaryStatus
        ]
      );
      
      // Log activity
      await logActivity(userId, 'discharge_summary', `Created discharge summary for patient`, { 
        patientId, 
        summaryId: newSummary.rows[0].id 
      });
      
      {
        const responseBody = { discharge: newSummary.rows[0], id: newSummary.rows[0].id };
        await rememberResponse(req, authUser || { id: userId }, 201, responseBody);
        return res.status(201).json(responseBody);
      }

    case 'submit-for-approval':
      const { summaryId } = body;
      
      // Verify ownership
      const ownerCheck = await query(
        `SELECT prepared_by FROM discharge_summaries WHERE id = $1`,
        [summaryId]
      );
      
      if (ownerCheck.rows.length === 0) {
        return res.status(404).json({ error: 'Summary not found' });
      }
      
      if (ownerCheck.rows[0].prepared_by !== userId && userRole !== 'super_admin') {
        return res.status(403).json({ error: 'Only the preparer can submit for approval' });
      }
      
      await query(
        `UPDATE discharge_summaries 
         SET status = 'pending_approval', updated_at = CURRENT_TIMESTAMP
         WHERE id = $1`,
        [summaryId]
      );
      
      return res.status(200).json({ success: true, message: 'Submitted for approval' });

    default:
      return res.status(400).json({ error: 'Invalid action' });
  }
}

/** The summary as the preparer's notification needs it (never throws). */
async function summaryForNotice(summaryId) {
  try {
    const r = await query(
      `SELECT ds.id, ds.patient_id, ds.prepared_by, ds.patient_name, ds.hospital_number, ds.primary_diagnosis, ds.created_at,
              COALESCE(u.full_name, u.username) AS prepared_by_name
         FROM discharge_summaries ds
         LEFT JOIN users u ON u.id::text = ds.prepared_by::text
        WHERE ds.id = $1`, [summaryId]);
    return r.rows[0] || null;
  } catch {
    return null;
  }
}

async function handlePut(req, res, userId, userRole, authUser) {
  // A PUT with no action is an edit (the device sync sends it that way).
  const action = req.query.action || 'update';
  const body = req.body;

  switch (action) {
    case 'update': {
      // The device sync sends the record itself (id, snake_case fields).
      const summaryId = body.summaryId ?? req.query.summaryId ?? body.id;
      
      if (!summaryId) {
        return res.status(400).json({ error: 'Summary ID required' });
      }
      
      // Check ownership and status
      const summaryCheck = await query(
        `SELECT prepared_by, status FROM discharge_summaries WHERE id = $1`,
        [summaryId]
      );
      
      if (summaryCheck.rows.length === 0) {
        return res.status(404).json({ error: 'Summary not found' });
      }
      
      const canEdit = String(summaryCheck.rows[0].prepared_by) === String(userId) ||
                      userRole === 'consultant' ||
                      userRole === 'super_admin';
      
      if (!canEdit) {
        return res.status(403).json({ error: 'Access denied' });
      }
      
      // Don't allow editing approved summaries (except by super_admin)
      if (['approved', 'finalized'].includes(summaryCheck.rows[0].status) && userRole !== 'super_admin') {
        return res.status(400).json({ error: 'Cannot edit approved summaries' });
      }
      
      const update = buildSummaryUpdate(summaryId, body);
      if (!update) {
        return res.status(400).json({ error: 'Nothing to update' });
      }
      const updateResult = await query(update.sql, update.params);
      
      return res.status(200).json({ summary: updateResult.rows[0] });
    }

    case 'approve':
      // Approve discharge summary (consultants only)
      if (userRole !== 'consultant' && userRole !== 'super_admin') {
        return res.status(403).json({ error: 'Only consultants can approve discharge summaries' });
      }
      
      const { summaryId: approvalSummaryId, feedback, amendments, fromQueue } = body;

      // From the approval queue (summary not opened): act only on one still waiting.
      if (fromQueue) {
        const st = await query(`SELECT status FROM discharge_summaries WHERE id = $1`, [approvalSummaryId]);
        if (!st.rows[0]) return res.status(404).json({ error: 'Summary not found' });
        if (st.rows[0].status !== 'pending_approval') {
          return res.status(409).json({ error: `This summary is no longer waiting for approval (it is ${String(st.rows[0].status).replace(/_/g, ' ')})` });
        }
      }
      
      await query(
        `UPDATE discharge_summaries 
         SET status = 'approved',
             approved_by = $1,
             approved_at = CURRENT_TIMESTAMP,
             approval_feedback = $2,
             amendments = COALESCE(amendments, '[]'::jsonb) || $3::jsonb,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $4`,
        [userId, feedback, JSON.stringify(amendments || []), approvalSummaryId]
      );
      
      // Update the admission status if linked. Keep the real discharge date if the
      // admission was already closed: approving days later must not move it.
      await query(
        `UPDATE admissions SET status = 'discharged', discharge_date = COALESCE(discharge_date, CURRENT_TIMESTAMP)
         WHERE id = (SELECT admission_id FROM discharge_summaries WHERE id = $1)`,
        [approvalSummaryId]
      );

      // Tell the doctor who prepared it (app push; never fails the approval).
      await notifyDischargeDecision(query, notifyUsers, {
        summary: await summaryForNotice(approvalSummaryId), user: authUser || { id: userId, role: userRole }, outcome: 'approved',
      });
      
      return res.status(200).json({ success: true, message: 'Discharge summary approved' });

    case 'reject':
      // Reject/request changes (consultants only)
      if (userRole !== 'consultant' && userRole !== 'super_admin') {
        return res.status(403).json({ error: 'Only consultants can reject discharge summaries' });
      }
      
      const { summaryId: rejectSummaryId, reason, requiredChanges, fromQueue: rejectFromQueue } = body;

      if (rejectFromQueue) {
        if (String(reason || '').trim().length < 3) return res.status(400).json({ error: 'Say what needs changing' });
        const st = await query(`SELECT status FROM discharge_summaries WHERE id = $1`, [rejectSummaryId]);
        if (!st.rows[0]) return res.status(404).json({ error: 'Summary not found' });
        if (st.rows[0].status !== 'pending_approval') {
          return res.status(409).json({ error: `This summary is no longer waiting for approval (it is ${String(st.rows[0].status).replace(/_/g, ' ')})` });
        }
      }
      
      await query(
        `UPDATE discharge_summaries 
         SET status = 'draft',
             approval_feedback = $1,
             required_changes = $2,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $3`,
        [reason, JSON.stringify(requiredChanges || []), rejectSummaryId]
      );

      // The reason goes to the preparer's "For your action" inbox, with an app push (never fails the request).
      const notice = String(reason || '').trim()
        ? await notifyDischargeDecision(query, notifyUsers, {
          summary: await summaryForNotice(rejectSummaryId), user: authUser || { id: userId, role: userRole }, outcome: 'returned', reason,
        })
        : { comment_id: null };
      
      return res.status(200).json({ success: true, message: 'Changes requested', comment_id: notice.comment_id });

    case 'finalize':
      // Mark as final and print-ready
      const { summaryId: finalizeSummaryId } = body;
      
      const finalizeCheck = await query(
        `SELECT status FROM discharge_summaries WHERE id = $1`,
        [finalizeSummaryId]
      );
      
      if (finalizeCheck.rows[0]?.status !== 'approved') {
        return res.status(400).json({ error: 'Only approved summaries can be finalized' });
      }
      
      await query(
        `UPDATE discharge_summaries 
         SET status = 'finalized', 
             finalized_at = CURRENT_TIMESTAMP,
             updated_at = CURRENT_TIMESTAMP
         WHERE id = $1`,
        [finalizeSummaryId]
      );
      
      return res.status(200).json({ success: true, message: 'Summary finalized' });

    default:
      return res.status(400).json({ error: 'Invalid action' });
  }
}

async function handleDelete(req, res, userId, userRole) {
  const { summaryId } = req.query;
  
  if (!summaryId) {
    return res.status(400).json({ error: 'Summary ID required' });
  }
  
  // Check ownership and status
  const summaryCheck = await query(
    `SELECT prepared_by, status FROM discharge_summaries WHERE id = $1`,
    [summaryId]
  );
  
  if (summaryCheck.rows.length === 0) {
    return res.status(404).json({ error: 'Summary not found' });
  }
  
  // Only allow deletion of drafts by owner or super_admin
  const canDelete = 
    (summaryCheck.rows[0].prepared_by === userId && summaryCheck.rows[0].status === 'draft') ||
    userRole === 'super_admin';
  
  if (!canDelete) {
    return res.status(403).json({ error: 'Only draft summaries can be deleted' });
  }
  
  await query(`DELETE FROM discharge_summaries WHERE id = $1`, [summaryId]);
  
  return res.status(200).json({ success: true, message: 'Discharge summary deleted' });
}

async function logActivity(userId, activityType, description, metadata = {}) {
  const points = {
    'discharge_summary': 15
  };
  
  await query(
    `INSERT INTO activity_logs (user_id, activity_type, description, points, metadata)
     VALUES ($1, $2, $3, $4, $5)`,
    [userId, activityType, description, points[activityType] || 0, JSON.stringify(metadata)]
  );
}
