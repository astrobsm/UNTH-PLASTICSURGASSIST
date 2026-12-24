/**
 * Writes the wound care CME library insert script.
 *   npx vite-node scripts/wound-cme-sql.ts
 */
import { writeFileSync } from 'fs';
import { woundLibrarySql } from '../src/data/cme/wound/librarySql';

const out = 'database/content/wound_care_cme.sql';
writeFileSync(out, woundLibrarySql());
console.log(`wrote ${out}`);
