-- Condition review consult letters, MDT membership and weekly unit reviews
-- (owner-approved 30 Dec 2026). ADDITIVE ONLY: nothing is dropped, renamed or
-- changed. Safe to run more than once. The API runs the same statements on
-- first use (api/_lib/reviewReferrals.js, REVIEW_REFERRALS_SQL).

-- Outgoing consults written from a signed condition review.
ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS patient_id TEXT;
ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS encounter_id INTEGER;
ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS specialty TEXT;
ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS urgency TEXT;
ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS letter_text TEXT;
ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS source TEXT;
CREATE INDEX IF NOT EXISTS idx_delivered_consults_encounter ON delivered_consults (encounter_id, specialty);
CREATE INDEX IF NOT EXISTS idx_delivered_consults_patient ON delivered_consults (patient_id);

-- Each invited unit's weekly review on the patient's timeline. The weekly
-- slots are derived from start_date when read; `weeks` holds only what staff
-- recorded: [{due_date, status: done|missed, note, by_user, by_user_id, at}].
CREATE TABLE IF NOT EXISTS mdt_unit_reviews (
  id SERIAL PRIMARY KEY,
  patient_id TEXT NOT NULL,
  unit TEXT NOT NULL,
  delivered_consult_id INTEGER,
  encounter_id INTEGER,
  start_date DATE NOT NULL DEFAULT CURRENT_DATE,
  status TEXT NOT NULL DEFAULT 'active',
  closed_at TIMESTAMPTZ,
  closed_reason TEXT,
  weeks JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);
CREATE UNIQUE INDEX IF NOT EXISTS uq_mdt_unit_reviews_active ON mdt_unit_reviews (patient_id, unit) WHERE status = 'active';
CREATE INDEX IF NOT EXISTS idx_mdt_unit_reviews_patient ON mdt_unit_reviews (patient_id);
