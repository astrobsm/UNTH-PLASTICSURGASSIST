-- 025: read-only team briefing links.
--
-- A signed-in doctor makes a link + 4-digit PIN for someone who has no account
-- (a ward nurse, a doctor from another unit). The link shows the patient's
-- briefing slideshow, read-only: no photographs, no sensitive conditions, no
-- download. It stops working when the patient is discharged, when it expires
-- (at most 30 days), when a doctor withdraws it, or after 15 wrong PINs.
--
-- Run by the OWNER, not by the app: api/briefing-links.js never creates these
-- tables, and answers "not set up" until this has been run.
-- Safe to run twice. Undo with 025_briefing_team_links.down.sql.

-- The copy link holders see: one per patient, replaced whenever a doctor's
-- device has the briefing open and its content changes. Photographs and
-- sensitive conditions are removed on the device AND checked by the server.
CREATE TABLE IF NOT EXISTS patient_briefings (
  patient_id TEXT PRIMARY KEY,
  admission_id INTEGER,
  copy JSONB NOT NULL,
  content_hash TEXT NOT NULL,
  published_by INTEGER,
  published_by_name TEXT,
  published_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  CONSTRAINT patient_briefings_copy_size CHECK (octet_length(copy::text) <= 614400)
);

CREATE TABLE IF NOT EXISTS briefing_team_links (
  id SERIAL PRIMARY KEY,
  -- Only hashes are kept: the link and PIN are shown once, to the doctor who
  -- made them, and cannot be read back.
  token_hash TEXT NOT NULL UNIQUE,
  pin_salt TEXT NOT NULL,
  pin_hash TEXT NOT NULL,
  patient_id TEXT NOT NULL,
  -- The admission the link was made in; NULL for a clinic patient.
  admission_id INTEGER,
  label TEXT NOT NULL CHECK (char_length(label) BETWEEN 1 AND 120),
  created_by INTEGER,
  created_by_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  expires_at TIMESTAMPTZ NOT NULL,
  failed_streak INTEGER NOT NULL DEFAULT 0 CHECK (failed_streak >= 0),
  failed_total INTEGER NOT NULL DEFAULT 0 CHECK (failed_total >= 0),
  locked_until TIMESTAMPTZ,
  revoked_at TIMESTAMPTZ,
  revoked_by INTEGER,
  revoked_by_name TEXT,
  revoke_reason TEXT,
  open_count INTEGER NOT NULL DEFAULT 0,
  last_opened_at TIMESTAMPTZ,
  CONSTRAINT briefing_team_links_max_30_days CHECK (expires_at <= created_at + interval '30 days 5 minutes')
);
CREATE INDEX IF NOT EXISTS idx_briefing_team_links_patient ON briefing_team_links (patient_id, created_at DESC);

-- Every attempt to open a link, refused or not. Append-only.
CREATE TABLE IF NOT EXISTS briefing_link_log (
  id BIGSERIAL PRIMARY KEY,
  link_id INTEGER,
  at TIMESTAMPTZ NOT NULL DEFAULT now(),
  outcome TEXT NOT NULL,
  ip TEXT,
  user_agent TEXT
);
CREATE INDEX IF NOT EXISTS idx_briefing_link_log_link ON briefing_link_log (link_id, at DESC);

CREATE OR REPLACE FUNCTION briefing_link_log_append_only() RETURNS trigger
  LANGUAGE plpgsql SET search_path = pg_catalog AS $$
BEGIN
  RAISE EXCEPTION 'briefing_link_log is append-only';
END $$;
DROP TRIGGER IF EXISTS briefing_link_log_no_change ON briefing_link_log;
CREATE TRIGGER briefing_link_log_no_change BEFORE UPDATE OR DELETE ON briefing_link_log
  FOR EACH ROW EXECUTE FUNCTION briefing_link_log_append_only();

-- Nobody but the app's own database user may touch these tables. On Supabase
-- the public API roles (anon, authenticated) get rights to new tables by
-- default; take them away. Harmless on any other Postgres.
REVOKE ALL ON patient_briefings, briefing_team_links, briefing_link_log FROM PUBLIC;
REVOKE ALL ON SEQUENCE briefing_team_links_id_seq, briefing_link_log_id_seq FROM PUBLIC;
DO $$
DECLARE r TEXT;
BEGIN
  FOREACH r IN ARRAY ARRAY['anon', 'authenticated'] LOOP
    IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = r) THEN
      EXECUTE format('REVOKE ALL ON patient_briefings, briefing_team_links, briefing_link_log FROM %I', r);
      EXECUTE format('REVOKE ALL ON SEQUENCE briefing_team_links_id_seq, briefing_link_log_id_seq FROM %I', r);
    END IF;
  END LOOP;
END $$;
