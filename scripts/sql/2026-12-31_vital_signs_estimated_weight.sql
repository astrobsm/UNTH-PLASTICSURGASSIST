-- ============================================================================
-- OPTIONAL — owner to approve and run. Vital signs: weight and height estimated
-- from knee height + MUAC (31 Dec 2026).
-- ============================================================================
-- The Vital Signs tab now offers "Can't weigh? Estimate from knee height + MUAC"
-- (Ross Laboratories weight, Chumlea height, US black adults, adults only — as
-- confirmed for CAREBRIDGE, 16 Dec 2026). The app works WITHOUT these columns:
-- the reading saves, but on the server an estimated weight then looks measured
-- (the "est." label survives only on the device that saved it, and the
-- nutrition record counts it in weight change). With them, api/vital-signs.js
-- saves the method and tape figures, the table shows "est.", and
-- api/_lib/nutrition.js keeps estimated weights out of weight change.
--
--   weight_method   'measured' or 'knee_height_muac'   (NULL on older rows = measured)
--   height_cm       estimated height, cm (vital_signs has no height column today)
--   height_method   'measured' or 'knee_height'
--   knee_height_cm  heel-to-knee height, cm
--   muac_cm         mid-upper arm circumference, cm
--   notes           e.g. "(estimated from knee height 50 cm, MUAC 28 cm)"
--
-- Additive only: six nullable columns. No existing row, policy or trigger changes.

ALTER TABLE vital_signs ADD COLUMN IF NOT EXISTS weight_method TEXT;
ALTER TABLE vital_signs ADD COLUMN IF NOT EXISTS height_cm NUMERIC(5,1);
ALTER TABLE vital_signs ADD COLUMN IF NOT EXISTS height_method TEXT;
ALTER TABLE vital_signs ADD COLUMN IF NOT EXISTS knee_height_cm NUMERIC(4,1);
ALTER TABLE vital_signs ADD COLUMN IF NOT EXISTS muac_cm NUMERIC(4,1);
ALTER TABLE vital_signs ADD COLUMN IF NOT EXISTS notes TEXT;

-- Verify:
-- SELECT column_name, data_type FROM information_schema.columns
--  WHERE table_name = 'vital_signs' AND column_name IN ('weight_method','height_cm','height_method','knee_height_cm','muac_cm','notes');
