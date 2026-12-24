/**
 * Writes the CME library update scripts, one per batch whose articles are all
 * rewritten, to database/content/library/batch-NN.sql. Batch 0 is the wound
 * care section.
 *   npx vite-node scripts/library-cme-sql.ts
 */
import { writeFileSync } from 'fs';
import { LAST_BATCH, batchFileName, batchReady, libraryBatchSql } from '../src/data/cme/library/librarySql';

for (let b = 0; b <= LAST_BATCH; b++) {
  if (!batchReady(b)) continue;
  const out = `database/content/library/${batchFileName(b)}`;
  const sql = libraryBatchSql(b);
  writeFileSync(out, sql);
  console.log(`wrote ${out} (${Math.round(sql.length / 1024)} KB)`);
}
