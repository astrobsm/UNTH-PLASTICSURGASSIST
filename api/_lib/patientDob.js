// Whether a patient's date of birth is exact or was estimated from the age they
// gave (patients who do not know their date of birth register with an age).
// One additive, nullable column; existing patients read as not estimated.
import { query } from './db.js';

let ready = false;
export async function ensureDobEstimatedColumn() {
  if (ready) return;
  await query(`ALTER TABLE patients ADD COLUMN IF NOT EXISTS dob_estimated BOOLEAN DEFAULT FALSE`);
  ready = true;
}

/** The flag from a request body (dob_estimated or dobEstimated), or undefined when not sent. */
export function dobEstimatedFrom(body) {
  const v = body?.dob_estimated ?? body?.dobEstimated;
  if (v === undefined || v === null || v === '') return undefined;
  return v === true || v === 'true' || v === 1 || v === '1';
}
