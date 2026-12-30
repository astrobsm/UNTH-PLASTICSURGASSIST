-- UNTH PSA: condition-review consult letters, MDT units, weekly unit reviews.
-- Approved by the owner 30 Dec 2026. ADDITIVE ONLY; safe to run more than once.
DO $$
BEGIN
  IF to_regclass('delivered_consults') IS NOT NULL THEN
    ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS patient_id TEXT;
    ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS encounter_id INTEGER;
    ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS specialty TEXT;
    ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS urgency TEXT;
    ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS letter_text TEXT;
    ALTER TABLE delivered_consults ADD COLUMN IF NOT EXISTS source TEXT;
    CREATE INDEX IF NOT EXISTS idx_delivered_consults_encounter ON delivered_consults (encounter_id, specialty);
    CREATE INDEX IF NOT EXISTS idx_delivered_consults_patient ON delivered_consults (patient_id);
  END IF;
END $$;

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

SELECT to_regclass('delivered_consults') AS consults_table, to_regclass('mdt_unit_reviews') AS unit_reviews_table;
