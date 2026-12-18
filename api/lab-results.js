// Lab Results API endpoint for Vercel serverless
// Results are stored on their lab order (lab_orders.results, a list; see
// _lib/labResults.js). This returns them for reading on any device:
//   ?patientId=ID   one patient's results           { labResults, results }
//   ?recent=1       every patient's results, last 180 days (the department
//                   lists; not for students)          { labResults }
// labResults is one item per result; results keeps the order rows as before.
import { query } from './_lib/db.js';
import { cors, authenticateRequest } from './_lib/auth.js';
import { flattenOrderResults } from './_lib/labResults.js';

export default async function handler(req, res) {
  if (cors(req, res)) return;

  const auth = authenticateRequest(req);
  if (!auth.authenticated) {
    return res.status(401).json({ error: auth.error });
  }

  try {
    if (req.method === 'GET') {
      const patientId = req.query.patientId;
      const since = req.query.since;
      const recent = req.query.recent === '1';

      if (!patientId && !recent) {
        return res.status(400).json({ error: 'patientId is required' });
      }
      if (!patientId && auth.user?.role === 'student') {
        return res.status(403).json({ error: 'Not available for this role' });
      }

      // Lab results are stored as completed lab orders
      // Check if lab_orders table exists first
      const tableCheck = await query(`
        SELECT EXISTS (
          SELECT FROM information_schema.tables
          WHERE table_name = 'lab_orders'
        )
      `);

      if (!tableCheck.rows[0].exists) {
        return res.status(200).json({ results: [], labResults: [] });
      }

      const params = [];
      let sql = `
        SELECT lo.*, p.hospital_number FROM lab_orders lo
        LEFT JOIN patients p ON p.id = lo.patient_id
        WHERE (lo.status = 'completed' OR lo.results IS NOT NULL)
      `;
      if (patientId) {
        params.push(patientId);
        sql += ` AND lo.patient_id = $${params.length}`;
      } else {
        sql += ` AND COALESCE(lo.completed_at, lo.updated_at, lo.created_at) > NOW() - INTERVAL '180 days'`;
      }
      if (since) {
        params.push(since);
        sql += ` AND lo.updated_at > $${params.length}`;
      }
      sql += ' ORDER BY lo.created_at DESC';
      if (!patientId) sql += ' LIMIT 1000';

      const result = await query(sql, params);
      const labResults = result.rows.flatMap(flattenOrderResults);
      return res.status(200).json(patientId ? { results: result.rows, labResults } : { labResults });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Lab results API error:', error);
    return res.status(500).json({ error: 'Internal server error', message: error.message });
  }
}
