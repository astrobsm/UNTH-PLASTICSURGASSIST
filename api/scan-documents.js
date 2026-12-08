// Scanned documents — the server's copy of each scan job (src/services/scanQueue.ts),
// so a scan taken on one device can be opened and checked on another.
//
//   GET  /api/scan-documents?hospital_number=…   -> { documents[] }   (newest first)
//   GET  /api/scan-documents?id=…                -> { document }
//   POST /api/scan-documents  {id, status, …}    -> { document }      (upsert by id)
//
// The page images are wound_images rows of kind 'scan' (GET /api/wound-images?ref=…).
// Updates arrive from an offline queue, possibly late: a status never moves
// backwards (a confirmed scan stays confirmed when an older "waiting" update lands).
import { cors, authenticateRequest } from './_lib/auth.js';
import { query } from './_lib/db.js';

export const STATUSES = ['queued', 'reading', 'ready', 'failed', 'applied', 'discarded'];
/** Higher wins. applied and discarded are final. */
export const STATUS_RANK = { queued: 0, reading: 1, failed: 2, ready: 3, applied: 4, discarded: 4 };

export function nextStatus(current, incoming) {
  if (!STATUSES.includes(incoming)) return current || 'queued';
  if (!current) return incoming;
  if (current === 'applied' || current === 'discarded') return current;
  // failed -> queued is a deliberate retry; otherwise only forward.
  if (current === 'failed' && incoming === 'queued') return incoming;
  return STATUS_RANK[incoming] >= STATUS_RANK[current] ? incoming : current;
}

let ready = false;
async function ensureTable() {
  if (ready) return;
  await query(`
    CREATE TABLE IF NOT EXISTS scan_documents (
      id VARCHAR(80) PRIMARY KEY,
      status VARCHAR(16) NOT NULL DEFAULT 'queued',
      target VARCHAR(40),
      label VARCHAR(160),
      document_type VARCHAR(40),
      patient_name VARCHAR(200),
      hospital_number VARCHAR(60),
      page_refs JSONB NOT NULL DEFAULT '[]',
      fields JSONB,
      raw_text TEXT,
      confidence REAL,
      last_error TEXT,
      created_by INTEGER,
      created_by_name VARCHAR(160),
      applied_by VARCHAR(160),
      applied_at TIMESTAMPTZ,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      updated_at TIMESTAMPTZ DEFAULT NOW()
    );
    CREATE INDEX IF NOT EXISTS idx_scan_documents_hn ON scan_documents(LOWER(hospital_number), created_at DESC);
  `);
  ready = true;
}

const str = (v, n) => (v == null || v === '' ? null : String(v).slice(0, n));
const json = (v) => { if (v == null) return null; try { return JSON.stringify(v); } catch { return null; } };
const toDoc = (r) => r && ({
  ...r,
  page_refs: Array.isArray(r.page_refs) ? r.page_refs : (() => { try { return JSON.parse(r.page_refs || '[]'); } catch { return []; } })(),
});

export default async function handler(req, res) {
  if (cors(req, res)) return;
  const auth = authenticateRequest(req);
  if (!auth.authenticated) return res.status(401).json({ error: auth.error });
  const user = auth.user;

  try {
    await ensureTable();
    if (req.method === 'GET') {
      const url = new URL(req.url, `http://${req.headers.host}`);
      const id = url.searchParams.get('id');
      if (id) {
        const r = await query(`SELECT * FROM scan_documents WHERE id = $1`, [id]);
        if (!r.rows[0]) return res.status(404).json({ error: 'Scan not found' });
        return res.status(200).json({ document: toDoc(r.rows[0]) });
      }
      const hn = (url.searchParams.get('hospital_number') || '').trim();
      if (!hn) return res.status(400).json({ error: 'hospital_number or id is required' });
      const all = url.searchParams.get('all') === '1';
      const r = await query(
        `SELECT * FROM scan_documents
          WHERE LOWER(hospital_number) = LOWER($1) ${all ? '' : "AND status <> 'discarded'"}
          ORDER BY created_at DESC LIMIT 100`,
        [hn],
      );
      return res.status(200).json({ documents: r.rows.map(toDoc) });
    }

    if (req.method === 'POST') {
      let b = req.body;
      if (typeof b === 'string') { try { b = JSON.parse(b); } catch { b = {}; } }
      b = b || {};
      const id = str(b.id, 80);
      if (!id) return res.status(400).json({ error: 'id is required' });
      if (!STATUSES.includes(b.status)) return res.status(400).json({ error: 'status is not valid' });

      const prev = (await query(`SELECT status FROM scan_documents WHERE id = $1`, [id])).rows[0];
      const status = nextStatus(prev?.status, b.status);
      const stale = prev && status !== b.status; // an older update arriving late: keep what is there
      const refs = Array.isArray(b.page_refs) ? b.page_refs.map((x) => String(x).slice(0, 80)).slice(0, 20) : [];
      const userId = Number.isFinite(Number(user?.id)) ? Number(user.id) : null;
      const userName = str(user?.full_name || user?.fullName || user?.name, 160);

      const r = await query(
        `INSERT INTO scan_documents (id, status, target, label, document_type, patient_name, hospital_number,
            page_refs, fields, raw_text, confidence, last_error, created_by, created_by_name, applied_by, applied_at, created_at, updated_at)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,COALESCE($17::timestamptz, NOW()), NOW())
         ON CONFLICT (id) DO UPDATE SET
           status = $2,
           page_refs = CASE WHEN $18 THEN scan_documents.page_refs ELSE EXCLUDED.page_refs END,
           fields = CASE WHEN $18 THEN scan_documents.fields ELSE COALESCE(EXCLUDED.fields, scan_documents.fields) END,
           raw_text = CASE WHEN $18 THEN scan_documents.raw_text ELSE COALESCE(EXCLUDED.raw_text, scan_documents.raw_text) END,
           confidence = CASE WHEN $18 THEN scan_documents.confidence ELSE COALESCE(EXCLUDED.confidence, scan_documents.confidence) END,
           last_error = CASE WHEN $18 THEN scan_documents.last_error ELSE EXCLUDED.last_error END,
           applied_by = COALESCE(scan_documents.applied_by, EXCLUDED.applied_by),
           applied_at = COALESCE(scan_documents.applied_at, EXCLUDED.applied_at),
           updated_at = NOW()
         RETURNING *`,
        [id, status, str(b.target, 40), str(b.label, 160), str(b.document_type, 40), str(b.patient_name, 200),
          str(b.hospital_number, 60), JSON.stringify(refs), json(b.fields), str(b.raw_text, 20000),
          b.confidence != null && b.confidence !== '' && Number.isFinite(Number(b.confidence)) ? Number(b.confidence) : null, str(b.last_error, 300),
          userId, userName, str(b.applied_by, 160), b.applied_at || null, b.created_at || null, !!stale],
      );
      return res.status(200).json({ document: toDoc(r.rows[0]) });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (e) {
    console.error('scan-documents:', e);
    return res.status(500).json({ error: 'Could not read or save the scanned document' });
  }
}
