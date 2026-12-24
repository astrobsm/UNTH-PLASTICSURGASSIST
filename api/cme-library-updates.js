// CME library updates: apply the lecture-depth batch scripts from inside the app.
//
// The scripts in database/content/library/batch-NN.sql are generated from the
// code (scripts/library-cme-sql.ts). Until now the owner pasted each one into
// the Supabase SQL editor; this runs the same file on the server with the
// app's own connection, so the database password never leaves Vercel.
//
//   GET                      -> every batch with how many of its articles are
//                               already at the text the script carries
//   POST { batch: <number> } -> runs that batch's script and returns its
//                               closing table
//
// Admins only: applying a batch clears learners' answers to the OLD questions
// of each replaced article (owner's decision, 24 Dec 2026). Scripts are
// all-or-nothing and skip articles already current, so a second tap is harmless.
import fs from 'node:fs';
import path from 'node:path';
import { cors, authenticateRequest } from './_lib/auth.js';
import { getPool, query } from './_lib/db.js';

export const CME_UPDATE_ROLES = ['admin', 'super_admin'];
const DIR = path.join(process.cwd(), 'database', 'content', 'library');
const FILE = /^batch-(\d{2})\.sql$/;
// One run at a time across all instances (transaction-scoped advisory lock).
const LOCK_KEY = 72411;

/** Each article a script carries: its id, title and content tag, read from the script itself. */
export function parseBatch(sql) {
  const articles = [];
  const re = /^-- \d+\. (.+)\r?\nDO \$cme\$[\s\S]*?WHERE id = '([0-9a-f-]{36})' AND keywords @> ARRAY\['(deep:[0-9a-f]+)'\]/gm;
  let m;
  while ((m = re.exec(sql))) articles.push({ title: m[1].trim(), id: m[2], tag: m[3] });
  return articles;
}

export function listBatches(dir = DIR) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir)
    .map(f => FILE.exec(f))
    .filter(Boolean)
    .map(m => ({ batch: Number(m[1]), file: m[0] }))
    .sort((a, b) => a.batch - b.batch)
    .map(b => ({ ...b, articles: parseBatch(fs.readFileSync(path.join(dir, b.file), 'utf8')) }));
}

export async function batchStatus(batches) {
  const ids = batches.flatMap(b => b.articles.map(a => a.id));
  const rows = ids.length
    ? (await query('SELECT id::text AS id, keywords FROM cme_articles WHERE id = ANY($1::uuid[])', [ids])).rows
    : [];
  const kw = new Map(rows.map(r => [r.id, r.keywords || []]));
  return batches.map(b => {
    const current = b.articles.filter(a => (kw.get(a.id) || []).includes(a.tag)).length;
    return {
      batch: b.batch,
      articles: b.articles.length,
      current,
      missing: b.articles.filter(a => !kw.has(a.id)).length,
      done: current === b.articles.length,
      titles: b.articles.map(a => a.title),
    };
  });
}

export async function applyBatch(batch, dir = DIR) {
  const entry = listBatches(dir).find(b => b.batch === batch);
  if (!entry) return { status: 404, body: { error: `No script for batch ${batch}` } };
  const sql = fs.readFileSync(path.join(dir, entry.file), 'utf8');

  // The lock is taken inside the script's own transaction, so it also holds
  // through a transaction-mode pooler and is released by COMMIT or ROLLBACK.
  if (!/^BEGIN;\r?$/m.test(sql)) return { status: 500, body: { error: `Batch ${batch} script has no BEGIN` } };
  const locked = sql.replace(/^BEGIN;\r?$/m,
    `BEGIN;\nDO $lock$ BEGIN IF NOT pg_try_advisory_xact_lock(${LOCK_KEY}) THEN RAISE EXCEPTION 'Another CME update is running. Try again in a minute.'; END IF; END $lock$;`);

  const client = await getPool().connect();
  const notices = [];
  const onNotice = (n) => notices.push(n.message);
  client.on('notice', onNotice);
  try {
    const results = await client.query(locked);
    const last = Array.isArray(results) ? results[results.length - 1] : results;
    return { status: 200, body: { batch, table: last?.rows || [], notices } };
  } catch (e) {
    await client.query('ROLLBACK').catch(() => {});
    const busy = /Another CME update is running/.test(e.message);
    return {
      status: busy ? 409 : 500,
      body: { error: busy ? e.message : `Batch ${batch} failed and nothing was changed: ${e.message}`, notices },
    };
  } finally {
    client.off('notice', onNotice);
    client.release();
  }
}

export default async function handler(req, res) {
  if (cors(req, res)) return;
  const auth = authenticateRequest(req);
  if (!auth.authenticated) return res.status(auth.status || 401).json({ error: 'Unauthorized', message: auth.error });
  if (!CME_UPDATE_ROLES.includes(auth.user.role)) {
    return res.status(403).json({ error: 'Only an administrator can apply CME library updates.' });
  }
  try {
    if (req.method === 'GET') {
      const batches = listBatches();
      // An empty list would read as "everything applied"; it means the
      // scripts were not bundled into this deployment (vercel.json includeFiles).
      if (!batches.length) return res.status(500).json({ error: 'The CME update scripts are missing from this deployment. Tell the developer.' });
      return res.status(200).json({ batches: await batchStatus(batches) });
    }
    if (req.method === 'POST') {
      const batch = Number((req.body || {}).batch);
      if (!Number.isInteger(batch) || batch < 0) return res.status(400).json({ error: 'batch must be a whole number' });
      const out = await applyBatch(batch);
      if (out.status === 200) console.log(`CME library batch ${batch} applied by user ${auth.user.id}`);
      return res.status(out.status).json(out.body);
    }
    res.setHeader('Allow', ['GET', 'POST']);
    return res.status(405).json({ error: `Method ${req.method} not allowed` });
  } catch (error) {
    console.error('CME library updates error:', error);
    return res.status(500).json({ error: error.message });
  }
}
