-- 026: family briefing links (frozen copy, PIN, opens twice).
--
-- A signed-in doctor, after confirming consent, makes a link + 4-digit PIN for
-- the patient's family. The link shows a FROZEN copy of the briefing made at
-- that moment: no photographs, no sensitive conditions, no presenter notes.
-- A correct PIN uses one of TWO openings. 5 wrong PINs in a row lock it for
-- 15 minutes; 15 in all withdraw it. It expires after at most 30 days.
--
-- Run by the OWNER, not by the app: api/briefing-links.js never creates these
-- tables, and answers "not set up" until this has been run. Independent of 025.
-- Safe to run twice. Undo with 026_briefing_family_links.down.sql.

CREATE TABLE IF NOT EXISTS briefing_family_links (
  id SERIAL PRIMARY KEY,
  -- Only hashes: the link and PIN are shown once, to the doctor who made them.
  token_hash TEXT NOT NULL UNIQUE,
  pin_salt TEXT NOT NULL,
  pin_hash TEXT NOT NULL,
  patient_id TEXT NOT NULL,
  label TEXT NOT NULL CHECK (char_length(label) BETWEEN 1 AND 120),
  -- The doctor confirmed the patient (or guardian) agreed to share with family.
  consent_confirmed BOOLEAN NOT NULL CHECK (consent_confirmed),
  -- The frozen copy, as it was when the link was made.
  copy JSONB NOT NULL,
  max_views INTEGER NOT NULL DEFAULT 2,
  views_used INTEGER NOT NULL DEFAULT 0,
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
  last_opened_at TIMESTAMPTZ,
  CONSTRAINT briefing_family_links_two_openings CHECK (max_views = 2),
  CONSTRAINT briefing_family_links_views CHECK (views_used BETWEEN 0 AND max_views),
  CONSTRAINT briefing_family_links_max_30_days CHECK (expires_at <= created_at + interval '30 days 5 minutes'),
  CONSTRAINT briefing_family_links_copy_size CHECK (octet_length(copy::text) <= 614400)
);
CREATE INDEX IF NOT EXISTS idx_briefing_family_links_patient ON briefing_family_links (patient_id, created_at DESC);

-- Every attempt to open a family link, refused or not. Append-only.
CREATE TABLE IF NOT EXISTS briefing_family_link_log (
  id BIGSERIAL PRIMARY KEY,
  link_id INTEGER,
  at TIMESTAMPTZ NOT NULL DEFAULT now(),
  outcome TEXT NOT NULL,
  ip TEXT,
  user_agent TEXT
);
CREATE INDEX IF NOT EXISTS idx_briefing_family_link_log_link ON briefing_family_link_log (link_id, at DESC);

CREATE OR REPLACE FUNCTION briefing_family_link_log_append_only() RETURNS trigger
  LANGUAGE plpgsql SET search_path = pg_catalog AS $$
BEGIN
  RAISE EXCEPTION 'briefing_family_link_log is append-only';
END $$;
DROP TRIGGER IF EXISTS briefing_family_link_log_no_change ON briefing_family_link_log;
CREATE TRIGGER briefing_family_link_log_no_change BEFORE UPDATE OR DELETE ON briefing_family_link_log
  FOR EACH ROW EXECUTE FUNCTION briefing_family_link_log_append_only();

-- Nobody but the app's own database user may touch these tables (on Supabase
-- the public API roles get rights to new tables by default; take them away).
REVOKE ALL ON briefing_family_links, briefing_family_link_log FROM PUBLIC;
REVOKE ALL ON SEQUENCE briefing_family_links_id_seq, briefing_family_link_log_id_seq FROM PUBLIC;
DO $$
DECLARE r TEXT;
BEGIN
  FOREACH r IN ARRAY ARRAY['anon', 'authenticated'] LOOP
    IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = r) THEN
      EXECUTE format('REVOKE ALL ON briefing_family_links, briefing_family_link_log FROM %I', r);
      EXECUTE format('REVOKE ALL ON SEQUENCE briefing_family_links_id_seq, briefing_family_link_log_id_seq FROM %I', r);
    END IF;
  END LOOP;
END $$;
