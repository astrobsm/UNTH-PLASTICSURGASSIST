-- ============================================================================
-- Wound care and chronic ulcers: five CME articles for the CME library.
--
-- GENERATED from src/data/cme/wound by scripts/wound-cme-sql.ts. Do not edit
-- by hand; change the articles and regenerate.
--
-- Adds only. Each article is skipped if its id already exists, so running this
-- twice is harmless and no learner progress is touched. Tagged 'all_levels' so
-- every level sees them (api/learning-content.js).
-- ============================================================================

BEGIN;

DO $wound$
DECLARE
  cat UUID;
  added INTEGER := 0;
BEGIN
  -- Filed under Surgery 2 if it exists, else the first active category. The
  -- category only satisfies the foreign key; the tag decides who sees them.
  SELECT id INTO cat FROM rotation_categories WHERE code = 'SURG2' AND is_active;
  IF cat IS NULL THEN
    SELECT id INTO cat FROM rotation_categories WHERE is_active ORDER BY level, code LIMIT 1;
  END IF;
  IF cat IS NULL THEN
    RAISE EXCEPTION 'No rotation categories found: the CME library (migration 010) is not installed';
  END IF;

  INSERT INTO topics (id, category_id, name, description, order_index)
  VALUES ('7a1d0c4e-5b2f-4c3a-9e10-000000000100', cat, 'Wound Care and Chronic Ulcers',
          'Wound care, wound classification, chronic leg ulcers, ulcer phases and time in wound healing', 0)
  ON CONFLICT (id) DO NOTHING;

  -- 1. Principles of Modern Wound Care
  IF NOT EXISTS (SELECT 1 FROM cme_articles WHERE id = '7a1d0c4e-5b2f-4c3a-9e10-000000000101') THEN
    INSERT INTO cme_articles (id, topic_id, category_id, title, abstract, authors, cme_credits,
                              estimated_reading_minutes, difficulty_level, keywords)
    VALUES ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', '7a1d0c4e-5b2f-4c3a-9e10-000000000100', cat, 'Principles of Modern Wound Care', 'Every wound heals by the same biology, but each wound stalls for its own reason. Modern wound care is therefore a disciplined sequence: find and treat the cause, assess the wound systematically, prepare the wound bed (TIME/TIMERS), choose a dressing for what the wound needs today, and close the wound by the simplest reliable method on the reconstructive ladder. This article sets out that sequence as a wound care specialist would apply it on a busy plastic surgery ward, including the options when advanced dressings are not available.',
            'UNTH Department of Plastic Surgery', 1.0, 11, 'medium',
            ARRAY['all_levels', 'wound care']);
    INSERT INTO article_sections (article_id, section_type, section_order, title, content) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'introduction', 1, 'Overview', 'Every wound heals by the same biology, but each wound stalls for its own reason. Modern wound care is therefore a disciplined sequence: find and treat the cause, assess the wound systematically, prepare the wound bed (TIME/TIMERS), choose a dressing for what the wound needs today, and close the wound by the simplest reliable method on the reconstructive ladder. This article sets out that sequence as a wound care specialist would apply it on a busy plastic surgery ward, including the options when advanced dressings are not available.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'learning_objectives', 2, 'Learning objectives', '- Take a wound-focused history and examine a wound systematically
- Apply the TIME and TIMERS frameworks of wound bed preparation
- Choose the right method of debridement and know when NOT to debride
- Separate local from spreading infection using NERDS and STONEES
- Match a dressing to the wound bed and exudate level
- Treat the cause: offloading, compression, revascularisation, nutrition and glycaemic control
- Know the indications and contraindications of negative pressure wound therapy'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 3, 'Treat the patient, then the wound', 'A wound is a symptom. A dressing applied to an ulcer whose cause is untreated will be changed for months. Before choosing any dressing, answer three questions:

1. Why did this wound occur?
2. Why has it not healed?
3. What does the patient need from treatment (healing, symptom control, or limb and life preservation)?

### Wound-focused history

- **Onset and cause:** trauma, burn, pressure, spontaneous breakdown, insect bite, injection, traditional medicine or caustic herbal application
- **Duration and course:** enlarging, static or healing; previous treatment and response
- **Symptoms:** pain (ischaemic rest pain, claudication, pain on elevation or dependency), itching, bleeding, smell, discharge
- **Comorbidities:** diabetes, peripheral arterial disease, venous disease or previous DVT, sickle cell disease, HIV, renal and liver disease, malignancy, rheumatoid disease, leprosy
- **Drugs:** steroids, cytotoxics, hydroxyurea, immunosuppressants, anticoagulants
- **Social:** smoking, alcohol, nutrition, occupation (prolonged standing), footwear, mobility, cost of care and who will do the dressings at home

### Wound examination

- **Site** and relation to pressure points, joints and the gaiter area
- **Size:** length x width x depth in cm, plus tracing or a calibrated photograph; measure the same way each time
- **Wound bed:** percentage of necrotic (black), slough (yellow), granulation (red) and epithelial (pink) tissue; exposed bone, tendon or hardware
- **Exudate:** amount (none, low, moderate, heavy) and type (serous, haemoserous, purulent, green)
- **Edge:** sloping, punched out, undermined, rolled or everted; any tunnelling
- **Periwound skin:** maceration, erythema, induration, eczema, callus, lipodermatosclerosis
- **Odour, pain score**, regional lymph nodes, pulses, sensation (10 g monofilament)

### Baseline investigations

- Full blood count, random glucose and HbA1c, urea and electrolytes, albumin, haemoglobin genotype where relevant, HIV screening with consent
- **Ankle brachial pressure index (ABPI)** for every lower limb ulcer before compression; toe pressures if the arteries are calcified (diabetes, renal failure)
- **Swab** using the Levine technique (rotate on clean viable tissue after cleansing, enough pressure to express fluid) or tissue culture after debridement. Do not swab dry slough.
- **Plain X-ray** or MRI when bone is exposed or probe-to-bone is positive
- **Biopsy** of the edge and the floor for any atypical ulcer or one not healing after 12 weeks of good care'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 4, 'Wound bed preparation: TIME and TIMERS', 'Wound bed preparation removes the barriers that hold a wound in the inflammatory phase. TIME (Schultz 2003) was extended to TIMERS (Atkin 2019) by adding Regeneration and Social factors.

| Letter | Problem | Action |
|---|---|---|
| T | Tissue: non-viable or deficient | Debride; restore a viable base |
| I | Infection or inflammation | Cleanse, antiseptics, systemic antibiotics if spreading; manage biofilm |
| M | Moisture imbalance | Hydrate a dry bed; absorb or remove excess exudate |
| E | Edge not advancing or undermined | Reassess cause, refresh the edge, consider biopsy |
| R | Regeneration and repair | Grafts, flaps, NPWT, cellular and tissue products |
| S | Social and patient factors | Adherence, cost, home care, education, nutrition |

### Note on the word TIME

TIME is an acronym, not a statement about duration. Examiners like to ask what the letters stand for. Time as duration (how long healing should take) is covered in the article on time concepts.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 5, 'Debridement', 'Debridement converts a chronic wound bed back into an acute one: it removes necrotic tissue, slough, biofilm and senescent cells, and reduces bacterial load.

### Methods

- **Surgical / sharp:** fastest and most selective; in theatre for large or deep wounds, at the bedside (conservative sharp) for loose slough. Debride to bleeding, viable tissue.
- **Autolytic:** the body''s own enzymes under a moist dressing (hydrogel, hydrocolloid). Painless, cheap, slow; avoid in infected wounds.
- **Enzymatic:** collagenase or papain preparations; useful when surgery is not possible.
- **Mechanical:** wet-to-dry gauze, irrigation, monofilament pads. Wet-to-dry is non-selective and painful and removes healthy tissue with the slough.
- **Biological:** sterile larvae (maggot therapy) for sloughy wounds when surgery is unsuitable.
- **Hydrosurgical or ultrasonic:** precise, but needs equipment.

### When not to debride

- **Dry, stable black eschar on an ischaemic foot or heel:** keep it dry and protected. Debriding exposes a wound that cannot heal. Assess for revascularisation first.
- **Pyoderma gangrenosum:** surgery provokes extension (pathergy).
- **Suspected malignancy:** biopsy first, do not debride away the diagnosis.
- **Patients on full anticoagulation** or with a bleeding disorder: only with preparation.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 6, 'Infection: from contamination to sepsis', 'All open wounds carry bacteria. What matters is the balance between bacterial load and host resistance. The infection continuum runs:

1. **Contamination:** bacteria present, not multiplying
2. **Colonisation:** bacteria multiplying, no host damage
3. **Local infection** (formerly critical colonisation): delayed healing and subtle signs
4. **Spreading infection:** cellulitis, lymphangitis, crepitus
5. **Systemic infection:** sepsis

Biofilm (bacteria in a self-secreted matrix) is present in most chronic wounds, resists antibiotics, and is best managed by repeated debridement plus topical antiseptics.

### NERDS and STONEES (Sibbald 2006)

**NERDS** (superficial, local infection: treat topically)
- Non-healing wound
- Exudate increased
- Red, friable, bleeding granulation
- Debris (slough, dead tissue)
- Smell

**STONEES** (deep or surrounding infection: add systemic antibiotics)
- Size bigger
- Temperature raised (periwound difference more than 3°C)
- Os: probes to or exposes bone
- New areas of breakdown
- Exudate, Erythema or Edema (oedema)
- Smell

Three or more signs in either list suggests infection at that level.

### Topical antimicrobials

- **Povidone-iodine and cadexomer iodine:** broad spectrum, cheap; avoid large areas in thyroid disease, pregnancy and renal failure
- **Silver dressings:** broad spectrum; use for 2 weeks then review (the "2-week challenge")
- **Medical-grade honey:** antibacterial, debriding and deodorising; widely available locally (use sterile medical-grade honey, not table honey, on open wounds)
- **Polyhexanide (PHMB)** and hypochlorous solutions for cleansing biofilm
- Cytotoxic agents (hydrogen peroxide, strong hypochlorite, Eusol) damage granulation tissue; do not use them for routine daily care'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 7, 'Cleansing and moisture balance', '**Cleansing:** warm sterile saline or clean potable water is adequate for most wounds. Irrigation at 4–15 psi removes debris without driving bacteria into tissue; a 35 mL syringe with a 19 G needle gives about 8 psi.

**Moisture:** epithelial cells migrate across a moist surface, not under a dry scab. Too dry stops migration; too wet macerates the edge. The dressing must match the exudate.

### Choosing a dressing

| Wound bed | Exudate | Suitable dressing |
|---|---|---|
| Dry necrotic or sloughy | Low | Hydrogel under a film or gauze |
| Sloughy | Moderate | Hydrocolloid, hydrofibre, honey |
| Any bed | Heavy | Alginate, hydrofibre, foam, NPWT |
| Infected | Any | Iodine, silver, honey, PHMB |
| Clean granulating | Low to moderate | Foam, non-adherent contact layer, hydrocolloid |
| Cavity or sinus | Any | Loose packing with alginate or hydrofibre ribbon |
| Epithelialising | Low | Film, thin hydrocolloid, paraffin gauze |
| Fragile skin | Any | Silicone contact layer, no adhesive tape |

### When advanced dressings are not available

- Saline-moistened gauze changed before it dries (it must never be allowed to dry and stick)
- Medical-grade honey for sloughy and infected wounds
- Povidone-iodine soaked gauze for short courses in infected wounds
- Paraffin gauze (tulle) as a non-adherent layer over grafts and clean wounds
- Pack cavities loosely: tight packing causes ischaemia and pain'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 8, 'Treat the cause', '- **Venous ulcer:** graduated compression (40 mmHg at the ankle with multilayer bandaging) once ABPI is 0.8 or above; leg elevation; refer for venous surgery or ablation to reduce recurrence
- **Arterial ulcer:** vascular assessment; revascularisation; no compression when ABPI is below 0.5
- **Diabetic foot ulcer:** offloading (total contact cast is the gold standard, or a removable walker), glycaemic control, treat infection and ischaemia
- **Pressure ulcer:** repositioning schedule, pressure-redistributing mattress, manage continence and moisture
- **Sickle cell ulcer:** rest, elevation, compression where tolerated, treat anaemia, haematology input
- **Nutrition:** energy 30–35 kcal/kg/day and protein 1.25–1.5 g/kg/day in adults with pressure ulcers (NPIAP/EPUAP 2019); correct zinc, vitamin C and iron deficiency if present
- **Stop smoking:** nicotine constricts vessels and carbon monoxide reduces oxygen delivery'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 9, 'Negative pressure wound therapy', 'NPWT applies sub-atmospheric pressure (usually continuous at −125 mmHg) through foam or gauze under an airtight film. It removes exudate and oedema, draws the wound edges together, increases granulation tissue, and reduces dressing changes. Dressings are usually changed every 48–72 hours.

### Indications

- Large or deep acute and chronic wounds, dehisced surgical wounds, open abdomen
- Bolster over a skin graft on an irregular or mobile bed
- Diabetic foot wounds after debridement or amputation
- Open fractures as a bridge to definitive cover (it does not replace a flap)

### Contraindications and cautions

- Malignancy in the wound
- Untreated osteomyelitis
- Necrotic tissue with eschar that has not been debrided
- Non-enteric or unexplored fistulae
- Exposed blood vessels, anastomoses, nerves or organs (protect with a contact layer, or do not use)
- Bleeding risk or anticoagulation: caution'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 10, 'The reconstructive ladder', 'Close the wound by the simplest method that gives a durable, functional result:

1. Healing by secondary intention
2. Direct (primary) closure or delayed primary closure
3. Split-thickness or full-thickness skin graft
4. Local flap
5. Regional or pedicled flap
6. Free tissue transfer

The modern "reconstructive elevator" allows going straight to the more complex option when it gives a better result (for example a flap over exposed bone, tendon without paratenon, or a joint).'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 11, 'Exam tips', '- List the letters of TIME and TIMERS and give one action for each
- Be ready to name the contraindications to NPWT
- Know the classic examination question: when is debridement contraindicated?
- Quote the infection continuum from contamination to systemic infection'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 12, 'Common mistakes to avoid', '- Swabbing pus or dry slough and treating the colonisers that grow
- Applying compression without measuring ABPI
- Wet-to-dry gauze as routine care: it strips new epithelium
- Routine use of hydrogen peroxide or strong hypochlorite on granulating wounds
- Changing the dressing type every few days instead of giving one plan two weeks to work'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'key_points', 13, 'Key points', '- Treat the cause first; the dressing is the last decision, not the first
- TIME/TIMERS: Tissue, Infection/inflammation, Moisture, Edge, Regeneration, Social factors
- Do not debride a dry, stable eschar on an ischaemic limb
- NERDS = local infection (topical treatment); STONEES = deep infection (systemic antibiotics)
- Check ABPI before any compression; no compression if ABPI is below 0.5
- Match the dressing to the exudate: hydrate the dry wound, absorb the wet one
- Biopsy any ulcer that is atypical or not healing after 12 weeks of good care'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'clinical_pearls', 14, 'Clinical pearls', '- A wound that is getting bigger despite good care is either infected, ischaemic, under pressure or malignant until proven otherwise
- Pain that rises in a previously painless neuropathic ulcer is a sign of deep infection
- Measure every wound the same way at every visit: without measurement there is no progress, only opinion
- A heel eschar that is dry and stable is a biological dressing; leave it alone until the circulation is known');
    INSERT INTO article_references (article_id, reference_number, citation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 1, 'Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11 Suppl 1:S1–28.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 2, 'Atkin L, Bućko Z, Conde Montero E, et al. Implementing TIMERS: the race against hard-to-heal wounds. J Wound Care. 2019;28(3 Suppl 3):S1–S50.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 3, 'Sibbald RG, Woo K, Ayello EA. Increased bacterial burden and infection: the story of NERDS and STONES. Adv Skin Wound Care. 2006;19(8):447–461.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 4, 'European Pressure Ulcer Advisory Panel, National Pressure Injury Advisory Panel, Pan Pacific Pressure Injury Alliance. Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. 2019.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 5, 'Bailey & Love''s Short Practice of Surgery. 28th ed. CRC Press; 2023.');
    INSERT INTO article_self_assessments (article_id, question_number, question_text, option_a, option_b,
                                          option_c, option_d, option_e, correct_option, explanation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 1, 'In the TIMERS framework of wound bed preparation, what does the letter "E" stand for?', 'Exudate', 'Edge of the wound', 'Erythema', 'Eschar', NULL, 'B', 'TIMERS = Tissue, Infection/inflammation, Moisture, Edge, Regeneration, Social factors. A non-advancing or undermined edge needs reassessment of the cause, refreshing of the edge or biopsy.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 2, 'A 68-year-old diabetic has a dry, stable black eschar on the heel. The foot pulses are absent. What is the most appropriate first step?', 'Sharp debridement of the eschar at the bedside', 'Hydrogel to soften the eschar', 'Keep the eschar dry and protected, and arrange vascular assessment', 'Negative pressure wound therapy', NULL, 'C', 'A dry, stable eschar on an ischaemic limb should not be debrided until the circulation is assessed. Debridement exposes a wound that cannot heal and may lead to limb loss.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 3, 'Which sign belongs to STONEES and therefore suggests deep infection needing systemic antibiotics?', 'Friable granulation', 'Debris in the wound bed', 'Wound probes to bone', 'Non-healing', NULL, 'C', 'STONEES: Size bigger, Temperature raised, Os (probes to bone), New breakdown, Exudate, Erythema/Edema, Smell. Friable granulation, debris and non-healing are NERDS signs of superficial infection.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 4, 'Which is a contraindication to negative pressure wound therapy?', 'Dehisced laparotomy wound', 'Malignancy in the wound', 'Skin graft on an irregular bed', 'Debrided diabetic foot wound', NULL, 'B', 'NPWT is contraindicated over malignancy, untreated osteomyelitis, undebrided necrotic eschar, unexplored non-enteric fistulae and exposed vessels or organs.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 5, 'A heavily exuding sloughy venous ulcer has an ABPI of 0.9. Which plan is most appropriate?', 'Hydrogel and no compression', 'Dry gauze changed weekly', 'Alginate or hydrofibre dressing with multilayer compression', 'Wet-to-dry gauze twice daily', NULL, 'C', 'Heavy exudate needs an absorbent dressing (alginate, hydrofibre or foam). An ABPI of 0.8 or above allows full compression, which treats the cause of a venous ulcer.');
    added := added + 1;
  END IF;

  -- 2. Wound Classifications
  IF NOT EXISTS (SELECT 1 FROM cme_articles WHERE id = '7a1d0c4e-5b2f-4c3a-9e10-000000000102') THEN
    INSERT INTO cme_articles (id, topic_id, category_id, title, abstract, authors, cme_credits,
                              estimated_reading_minutes, difficulty_level, keywords)
    VALUES ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', '7a1d0c4e-5b2f-4c3a-9e10-000000000100', cat, 'Wound Classifications', 'No single classification describes a wound completely. Each system answers a different question: how long has it been there (duration), how was it caused (mechanism), how dirty is it (contamination), how deep is it (depth), what does the bed look like (colour), and how bad is a wound of one particular cause (aetiology-specific systems such as pressure injury staging, Wagner, University of Texas, CEAP and Gustilo-Anderson). A complete wound description combines several of these. This article covers each system, its use, and the decision it supports.',
            'UNTH Department of Plastic Surgery', 1.0, 10, 'medium',
            ARRAY['all_levels', 'wound care']);
    INSERT INTO article_sections (article_id, section_type, section_order, title, content) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'introduction', 1, 'Overview', 'No single classification describes a wound completely. Each system answers a different question: how long has it been there (duration), how was it caused (mechanism), how dirty is it (contamination), how deep is it (depth), what does the bed look like (colour), and how bad is a wound of one particular cause (aetiology-specific systems such as pressure injury staging, Wagner, University of Texas, CEAP and Gustilo-Anderson). A complete wound description combines several of these. This article covers each system, its use, and the decision it supports.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'learning_objectives', 2, 'Learning objectives', '- Classify a wound by duration, mechanism, contamination, depth and mode of healing
- Describe a wound bed using the colour classification
- Stage pressure injuries using the NPIAP 2016 system
- Grade diabetic foot ulcers by Wagner, University of Texas, SINBAD and WIfI
- Use the CEAP classification for venous disease and Gustilo-Anderson for open fractures
- Combine systems into a complete wound description'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 3, 'By duration: acute and chronic', '- **Acute wound:** progresses through haemostasis, inflammation, proliferation and remodelling in an orderly and timely way. Examples: surgical incisions, clean lacerations, most burns.
- **Chronic (hard-to-heal) wound:** fails to progress through the orderly sequence of repair in a timely manner, usually stuck in the inflammatory phase. In practice a wound not healed after **4–6 weeks** of appropriate care; many research definitions use 3 months.

The time threshold is a trigger to look for the cause, not a diagnosis. Common causes of chronicity: ischaemia, venous hypertension, pressure, neuropathy, infection and biofilm, malnutrition, diabetes, malignancy, and repeated trauma.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 4, 'By mechanism of injury', '| Type | Description | Key management point |
|---|---|---|
| Abrasion | Friction removes epidermis and part of the dermis | Remove embedded dirt early to prevent traumatic tattooing |
| Contusion | Bleeding into tissue without a break in skin | Watch for compartment syndrome and haematoma |
| Laceration | Tear from blunt force; ragged, bruised edges with tissue bridges | Debride devitalised edges before closure |
| Incised | Sharp object; clean, straight edges, bleeds freely | Primary closure; check deep structures (tendon, nerve) |
| Puncture / stab | Depth greater than length | Explore; deep structure and body cavity injury |
| Avulsion / degloving | Skin and subcutaneous tissue torn off the deep fascia | Assess flap viability; often needs defatting and grafting |
| Crush | Compression of tissue | Extensive hidden necrosis; rhabdomyolysis; compartment syndrome |
| Bite | Human or animal | Contaminated; usually leave open or delayed closure; antibiotics |
| Gunshot / blast | Low or high energy | Cavitation and contamination; serial debridement |
| Burns | Thermal, chemical, electrical, radiation | Depth and TBSA guide management |'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 5, 'By contamination (surgical wound class)', 'The CDC surgical wound classification predicts the risk of surgical site infection and guides antibiotic prophylaxis.

| Class | Definition | Example | Approximate SSI risk |
|---|---|---|---|
| I Clean | Non-inflamed; respiratory, GI, genital and urinary tracts not entered | Hernia repair, breast surgery | 1–2% |
| II Clean-contaminated | Tract entered under controlled conditions, no unusual contamination | Elective cholecystectomy | 5–10% |
| III Contaminated | Open fresh accidental wounds; major break in sterile technique; gross spillage from the gut | Fresh traumatic laceration, enterotomy with spillage | 15–20% |
| IV Dirty-infected | Old traumatic wounds with devitalised tissue; existing clinical infection or perforated viscus | Abscess drainage, faecal peritonitis | 30–40% |

Classes I and II are closed primarily. Class III and IV wounds are usually left open or closed by delayed primary closure.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 6, 'By depth', '- **Superficial:** epidermis only (abrasion, superficial burn). Heals by regeneration without scar.
- **Partial thickness:** epidermis and part of the dermis. Heals from the skin appendages (hair follicles, sweat glands) as well as the edges.
- **Full thickness:** through the whole dermis into the subcutaneous fat. No appendages left, so it heals only from the edges by contraction and epithelialisation, or needs a graft or flap.
- **Complex / deep:** involves fascia, muscle, tendon, bone, joint or a body cavity.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 7, 'By mode of healing', '- **Primary intention:** edges brought together (sutures, staples, glue) soon after injury. Minimal granulation, fine scar.
- **Secondary intention:** left open to heal by granulation, contraction and epithelialisation. Used for infected, heavily contaminated or tissue-loss wounds. Slower, larger scar.
- **Tertiary intention (delayed primary closure):** left open for about 3–5 days to clean up, then closed once clean.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 8, 'By the colour of the wound bed', '| Colour | Tissue | Meaning | Aim |
|---|---|---|---|
| Black | Necrosis or eschar | Dead tissue | Debride (unless dry and ischaemic) |
| Yellow | Slough (fibrin, dead cells, bacteria) | Not ready to heal | Debride, absorb exudate |
| Green | Infected | Pus, often Pseudomonas when green-blue | Treat infection |
| Red | Healthy granulation | Healing | Protect, keep moist |
| Pink | New epithelium | Final stage | Protect |

Record each tissue as a percentage of the wound area (for example 60% red, 30% yellow, 10% black). **Hypergranulation** (red tissue raised above the skin) stops epithelial migration and may need a foam dressing, a steroid cream or silver nitrate.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 9, 'Pressure injury staging (NPIAP 2016)', '| Stage | Description |
|---|---|
| Stage 1 | Intact skin with non-blanchable erythema |
| Stage 2 | Partial-thickness loss with exposed dermis; pink moist bed or intact serum blister; no slough |
| Stage 3 | Full-thickness skin loss; fat visible; slough or eschar may be present; no fascia, muscle or bone |
| Stage 4 | Full-thickness skin and tissue loss with exposed fascia, muscle, tendon, ligament, cartilage or bone |
| Unstageable | Full-thickness loss hidden by slough or eschar |
| Deep tissue pressure injury | Persistent non-blanchable deep red, maroon or purple discolouration, or a blood-filled blister |

Also recognised: medical device related pressure injury and mucosal membrane pressure injury. In dark skin, stage 1 may show only as a change in warmth, firmness, pain or a darker area rather than redness.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 10, 'Diabetic foot ulcer classifications', 'A diabetic foot ulcer is graded by depth, infection and ischaemia. Several systems are in use.

### Wagner (Meggitt-Wagner) grades

| Grade | Description |
|---|---|
| 0 | Intact skin, high-risk foot (deformity, callus) |
| 1 | Superficial ulcer |
| 2 | Deep ulcer to tendon, capsule or bone, without abscess or osteomyelitis |
| 3 | Deep ulcer with abscess, osteomyelitis or septic arthritis |
| 4 | Localised gangrene (toes or forefoot) |
| 5 | Gangrene of the whole foot |

Simple and widely known, but it does not record ischaemia separately from infection.

### University of Texas classification

Grades by depth and stages by infection and ischaemia, giving a matrix that predicts amputation.

- **Grade 0:** pre- or post-ulcerative lesion, fully epithelialised
- **Grade 1:** superficial wound, not involving tendon, capsule or bone
- **Grade 2:** wound penetrating to tendon or capsule
- **Grade 3:** wound penetrating to bone or joint

- **Stage A:** clean
- **Stage B:** infected
- **Stage C:** ischaemic
- **Stage D:** infected and ischaemic

Risk of amputation rises with both grade and stage; stage D carries the highest risk.

### SINBAD and WIfI

- **SINBAD** scores Site (forefoot 0, mid or hindfoot 1), Ischaemia, Neuropathy, Bacterial infection, Area (1 cm² or more) and Depth, each 0 or 1, total 0–6. Recommended by IWGDF for communication between units and audit. A score of 3 or more predicts poorer healing.
- **WIfI** (Society for Vascular Surgery) grades Wound, Ischaemia and foot Infection each 0–3 to estimate amputation risk and benefit from revascularisation.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 11, 'Venous disease: CEAP', 'CEAP describes Clinical class, Etiology, Anatomy and Pathophysiology. The clinical classes:

| Class | Clinical sign |
|---|---|
| C0 | No visible signs |
| C1 | Telangiectasia or reticular veins |
| C2 | Varicose veins |
| C3 | Oedema |
| C4 | Skin changes: pigmentation, eczema (C4a); lipodermatosclerosis, atrophie blanche (C4b); corona phlebectatica (C4c) |
| C5 | Healed venous ulcer |
| C6 | Active venous ulcer (C6r recurrent) |'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 12, 'Open fractures: Gustilo-Anderson', '| Type | Description |
|---|---|
| I | Wound under 1 cm, clean, simple fracture |
| II | Wound 1–10 cm, moderate soft tissue damage |
| IIIA | High energy or wound over 10 cm, but adequate soft tissue cover of bone |
| IIIB | Extensive soft tissue loss with periosteal stripping; needs a flap |
| IIIC | Arterial injury requiring repair |

The final type is assigned after debridement in theatre, not in the emergency room. Type IIIB is the plastic surgeon''s fracture: aim for definitive soft tissue cover within 72 hours (BOAST guidance).'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 13, 'Skin tears (ISTAP)', '- **Type 1:** no skin loss; the flap can be laid back to cover the bed
- **Type 2:** partial flap loss
- **Type 3:** total flap loss; the whole bed is exposed

Common in the elderly and in patients on long-term steroids. Use silicone dressings and avoid adhesive tape.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 14, 'Putting it together', 'A complete description uses several systems at once. For example:

"A 6-week chronic, full-thickness, traumatic wound over the anterior tibia, 5 x 3 cm, 70% red and 30% yellow, moderate serous exudate, sloping edge with a pink advancing margin, no cellulitis; ABPI 1.0."

That one sentence tells the next doctor the duration, depth, cause, size, bed, exudate, phase and whether compression is safe.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 15, 'Exam tips', '- Draw the University of Texas matrix (grades 0–3 by stages A–D) from memory
- Know why Wagner is criticised: it mixes depth, infection and ischaemia
- Explain why a partial-thickness wound heals faster than a full-thickness one
- Give the CDC class and an example for each'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 16, 'Common mistakes to avoid', '- Calling every leg ulcer "chronic" without stating the cause
- Recording only "dressed" in the notes without size or bed description
- Assigning the Gustilo type in the emergency room before debridement
- Using Wagner alone and missing ischaemia'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'key_points', 17, 'Key points', '- Chronic = failure to heal in an orderly and timely manner; in practice not healed after 4–6 weeks
- CDC wound classes: clean, clean-contaminated, contaminated, dirty-infected
- Full-thickness wounds have no appendages left and heal only from the edges
- Colour: black necrosis, yellow slough, green infection, red granulation, pink epithelium
- NPIAP: stages 1–4, unstageable and deep tissue pressure injury
- University of Texas adds infection and ischaemia stages to depth grades
- Gustilo IIIB needs a flap; the final type is decided after debridement'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'clinical_pearls', 18, 'Clinical pearls', '- Stage 1 pressure injury is easily missed in dark skin; feel for warmth and firmness
- Unstageable is not a stage of severity; it means the floor cannot be seen yet
- A pressure injury is never "reverse staged": a healing stage 4 is a healing stage 4, not a stage 2
- Classify a diabetic foot ulcer only after it has been probed and debrided');
    INSERT INTO article_references (article_id, reference_number, citation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 1, 'Mangram AJ, Horan TC, Pearson ML, et al. Guideline for prevention of surgical site infection, 1999. Infect Control Hosp Epidemiol. 1999;20(4):250–278.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 2, 'Edsberg LE, Black JM, Goldberg M, et al. Revised National Pressure Ulcer Advisory Panel pressure injury staging system. J Wound Ostomy Continence Nurs. 2016;43(6):585–597.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 3, 'Wagner FW Jr. The dysvascular foot: a system for diagnosis and treatment. Foot Ankle. 1981;2(2):64–122.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 4, 'Armstrong DG, Lavery LA, Harkless LB. Validation of a diabetic wound classification system: the contribution of depth, infection, and ischemia to risk of amputation. Diabetes Care. 1998;21(5):855–859.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 5, 'Mills JL Sr, Conte MS, Armstrong DG, et al. The Society for Vascular Surgery Lower Extremity Threatened Limb Classification System: risk stratification based on Wound, Ischemia, and foot Infection (WIfI). J Vasc Surg. 2014;59(1):220–234.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 6, 'Lurie F, Passman M, Meisner M, et al. The 2020 update of the CEAP classification system and reporting standards. J Vasc Surg Venous Lymphat Disord. 2020;8(3):342–352.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 7, 'Gustilo RB, Anderson JT. Prevention of infection in the treatment of one thousand and twenty-five open fractures of long bones. J Bone Joint Surg Am. 1976;58(4):453–458.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 8, 'LeBlanc K, Baranoski S, et al. International Skin Tear Advisory Panel: a tool kit to aid in the prevention, assessment, and treatment of skin tears. Adv Skin Wound Care. 2013;26(10):459–476.');
    INSERT INTO article_self_assessments (article_id, question_number, question_text, option_a, option_b,
                                          option_c, option_d, option_e, correct_option, explanation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 1, 'An elective cholecystectomy without spillage is which CDC wound class?', 'Clean', 'Clean-contaminated', 'Contaminated', 'Dirty-infected', NULL, 'B', 'The biliary tract is entered under controlled conditions without unusual contamination: clean-contaminated (class II).'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 2, 'A sacral wound shows full-thickness loss with fat visible but the floor is completely covered by yellow slough. How is it staged?', 'Stage 2', 'Stage 3', 'Stage 4', 'Unstageable', NULL, 'D', 'When slough or eschar hides the floor so the depth cannot be confirmed, the injury is unstageable until debridement reveals the base.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 3, 'A diabetic foot ulcer penetrates to the joint capsule and is infected, with normal pulses. What is its University of Texas classification?', 'Grade 1 Stage B', 'Grade 2 Stage B', 'Grade 3 Stage B', 'Grade 2 Stage D', NULL, 'B', 'Grade 2 = penetrating to tendon or capsule. Stage B = infected without ischaemia. Grade 3 would require penetration to bone or joint.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 4, 'An open tibial fracture after debridement has extensive soft tissue loss with exposed, stripped bone and no vascular injury. What is the Gustilo-Anderson type?', 'II', 'IIIA', 'IIIB', 'IIIC', NULL, 'C', 'IIIB = extensive soft tissue loss with periosteal stripping, needing flap cover. IIIC requires an arterial injury needing repair.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 5, 'Why does a partial-thickness wound heal faster than a full-thickness wound of the same area?', 'It has less exudate', 'Epithelium regenerates from surviving skin appendages within the wound', 'It contracts more', 'It is less likely to be colonised', NULL, 'B', 'Hair follicles and sweat glands survive in the deep dermis and act as islands of epithelial regrowth across the whole wound. A full-thickness wound can only heal from its edges.');
    added := added + 1;
  END IF;

  -- 3. Chronic Leg Ulcers: Non-specific, Specific and Neoplastic
  IF NOT EXISTS (SELECT 1 FROM cme_articles WHERE id = '7a1d0c4e-5b2f-4c3a-9e10-000000000103') THEN
    INSERT INTO cme_articles (id, topic_id, category_id, title, abstract, authors, cme_credits,
                              estimated_reading_minutes, difficulty_level, keywords)
    VALUES ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', '7a1d0c4e-5b2f-4c3a-9e10-000000000100', cat, 'Chronic Leg Ulcers: Non-specific, Specific and Neoplastic', 'An ulcer is a break in the continuity of the covering epithelium (skin or mucous membrane) with loss of surface tissue and death of the surface cells. A chronic leg ulcer is an open lesion between the knee and the ankle (by convention the foot is usually included) that remains unhealed for at least 4–6 weeks. In temperate countries most leg ulcers are venous, arterial or mixed. In tropical Africa the spectrum is wider: traumatic and tropical ulcers, sickle cell ulcers, Buruli ulcer, diabetic and neuropathic ulcers, and malignant ulcers (Marjolin''s ulcer, acral melanoma, Kaposi sarcoma) are all seen on the same ward. The classical clinico-pathological classification divides ulcers into three groups: non-specific, specific and neoplastic (malignant). This article describes each group with its subtypes, typical examples and distinguishing features.',
            'UNTH Department of Plastic Surgery', 1.0, 18, 'medium',
            ARRAY['all_levels', 'wound care']);
    INSERT INTO article_sections (article_id, section_type, section_order, title, content) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'introduction', 1, 'Overview', 'An ulcer is a break in the continuity of the covering epithelium (skin or mucous membrane) with loss of surface tissue and death of the surface cells. A chronic leg ulcer is an open lesion between the knee and the ankle (by convention the foot is usually included) that remains unhealed for at least 4–6 weeks. In temperate countries most leg ulcers are venous, arterial or mixed. In tropical Africa the spectrum is wider: traumatic and tropical ulcers, sickle cell ulcers, Buruli ulcer, diabetic and neuropathic ulcers, and malignant ulcers (Marjolin''s ulcer, acral melanoma, Kaposi sarcoma) are all seen on the same ward. The classical clinico-pathological classification divides ulcers into three groups: non-specific, specific and neoplastic (malignant). This article describes each group with its subtypes, typical examples and distinguishing features.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'learning_objectives', 2, 'Learning objectives', '- Define an ulcer and a chronic leg ulcer
- Classify leg ulcers into non-specific, specific and neoplastic groups
- Describe the clinical features of each subtype: site, edge, floor, discharge and surrounding skin
- Recognise ulcers that are common in tropical practice: tropical, sickle cell, Buruli, leishmanial and neuropathic leprosy ulcers
- Recognise the features that should make you suspect malignancy, and know when to biopsy
- Outline the investigation and principles of treatment for each group'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 3, 'The classification at a glance', '| Group | Basis | Examples |
|---|---|---|
| Non-specific | No single specific organism or disease process; the ulcer results from trauma, poor circulation, loss of sensation, pressure, or physical or chemical injury | Traumatic, venous, arterial, neuropathic, pressure, tropical, sickle cell, hypertensive (Martorell), vasculitic, pyoderma gangrenosum |
| Specific | Caused by a specific organism or disease with characteristic clinical, microbiological or histological features | Tuberculous, syphilitic (gumma), Buruli, leprosy, yaws, cutaneous leishmaniasis, fungal (mycetoma, chromoblastomycosis), cutaneous diphtheria |
| Neoplastic (malignant) | A malignant tumour presenting as an ulcer, or arising in a chronic ulcer or scar | Marjolin''s ulcer, squamous cell carcinoma, basal cell carcinoma, acral melanoma, Kaposi sarcoma, sarcomas, cutaneous lymphoma, metastases |

Some ulcers sit on a boundary. Tropical ulcer has implicated organisms (fusobacteria and spirochaetes) but no single specific pathogen, so most texts list it as non-specific and some as specific. Leprosy is a specific disease, but its plantar ulcer forms by the neuropathic mechanism. Know both placements and say why.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 4, 'A. Non-specific ulcers', 'These are the commonest. The diagnosis rests on the history, the site, the vascular and neurological examination, and excluding a specific or malignant cause.

### 1. Traumatic ulcers

- **Mechanical:** lacerations and abrasions that fail to heal, ill-fitting footwear, friction
- **Physical:** thermal burns, cold injury, electrical injury, radiation ulcers (late, painful, poorly vascularised bed)
- **Chemical:** caustic agents, extravasation of drugs, injection injuries; caustic herbal and traditional medicine applications are a common local cause
- **Iatrogenic:** plaster and splint sores, tight bandages, tourniquet injury
- **Factitious (dermatitis artefacta):** bizarre shapes, straight edges, sites the patient can reach, fail to heal despite good care

**Features:** history of injury; edge sloping when healing; floor granulating unless infected. They become chronic through infection, repeated trauma, poor nutrition or an underlying vascular cause.

### 2. Venous (gravitational, varicose, post-thrombotic) ulcers

**Cause:** sustained venous hypertension from incompetent superficial, perforator or deep veins (primary varicose veins or post-thrombotic syndrome).

- **Site:** gaiter area, classically above the medial malleolus
- **Shape and edge:** shallow, irregular, sloping edge
- **Floor:** granulation or slough; often heavy exudate
- **Surrounding skin:** haemosiderin pigmentation, venous eczema, lipodermatosclerosis (inverted champagne-bottle leg), atrophie blanche, oedema, varicose veins
- **Pain:** mild to moderate, eased by elevation
- **Pulses:** present; ABPI normal (0.8 or above) unless mixed disease

**Treatment:** multilayer compression (after ABPI), elevation, exercise of the calf pump, dressing for exudate, then superficial venous surgery or ablation to reduce recurrence. Split skin grafts help large clean ulcers.

### 3. Arterial (ischaemic) ulcers

**Cause:** atherosclerotic peripheral arterial disease, thromboangiitis obliterans (Buerger''s disease) in young smokers, emboli, arterial injury.

- **Site:** toes, heel, dorsum of the foot, over the malleoli and pressure points
- **Shape and edge:** punched out, well defined
- **Floor:** pale, little granulation, may contain black necrosis; tendons may be exposed; little exudate
- **Surrounding skin:** cold, shiny, hairless, thin; pallor on elevation, dependent rubor; delayed capillary refill
- **Pain:** severe, worse at night and on elevation, relieved by hanging the leg down
- **Pulses:** reduced or absent; ABPI below 0.9 (below 0.5 = severe ischaemia)

**Treatment:** vascular assessment (Doppler, duplex, angiography) and revascularisation; no compression when ABPI is below 0.5; keep dry necrosis dry until revascularised.

### 4. Mixed arterial and venous ulcers

Features of both. ABPI between 0.5 and 0.8. Reduced compression only under specialist supervision, after vascular review.

### 5. Neuropathic (trophic, perforating) ulcers

**Cause:** loss of protective sensation, so repetitive pressure goes unnoticed. Causes include diabetes mellitus (the commonest), leprosy, spina bifida and myelomeningocele, spinal cord injury, peripheral nerve injury, alcoholic neuropathy, tabes dorsalis and syringomyelia.

- **Site:** weight-bearing points: under the metatarsal heads, heel, tips of toes, over bony deformities
- **Shape and edge:** punched out, surrounded by thick callus
- **Floor:** may be deep, sometimes down to bone or joint
- **Pain:** painless (the patient may walk on it)
- **Surrounding foot:** warm, dry skin (autonomic neuropathy), clawed toes, Charcot deformity; pulses often present unless neuro-ischaemic
- **Test:** 10 g monofilament, vibration sense, ankle reflexes

**Treatment:** offloading (total contact cast or a removable walker), debridement of callus, treat infection and osteomyelitis, protective footwear, glycaemic control. Many diabetic foot ulcers are neuro-ischaemic, so always check the circulation.

### 6. Pressure ulcers (pressure injuries)

Sustained pressure over bony prominences in immobile patients: on the leg, the heel, the malleoli and the fibular head. Often undermined. Staged by the NPIAP system (see Wound Classifications). Treatment: relieve pressure, nutrition, debridement, flap closure for selected deep ulcers.

### 7. Tropical (phagedenic) ulcer

**Who:** children and young adults in rural tropical communities, often malnourished, after minor trauma in wet conditions.

**Cause:** polymicrobial: Fusobacterium species (F. ulcerans) with spirochaetes (Treponema vincentii) and other anaerobes. No single specific pathogen, hence usually classed as non-specific.

- **Site:** lower third of the leg, anterolateral, and the dorsum of the foot; usually single
- **Acute phase:** a painful papule or blister that breaks down rapidly over days into an ulcer with a raised, oedematous edge, a foul-smelling grey or brown sloughy floor and a profuse discharge
- **Chronic phase:** the edge becomes thick and callous, the floor pale and fibrotic; it may reach the periosteum and cause periostitis of the tibia
- **Complications:** chronic non-healing ulcer, contractures, osteomyelitis, and squamous cell carcinoma (Marjolin''s ulcer) years later

**Treatment:** acute phase: penicillin or metronidazole, cleansing, nutrition, rest and elevation; chronic phase: excision of the callous ulcer to a healthy base and split skin grafting.

### 8. Haematological ulcers

**Sickle cell ulcer** (the most important locally):
- Usually HbSS; adolescents and young adults
- **Site:** around the malleoli (medial or lateral)
- Painful, often bilateral, slow to heal and frequently recurrent
- **Cause:** vaso-occlusion, chronic haemolysis with low nitric oxide, venous incompetence, minor trauma

**Treatment:** rest, elevation, compression if tolerated, dressing, treat anaemia and infection, haematology review; grafts often fail and ulcers recur, so protect the healed skin.

**Others:** thalassaemia, hereditary spherocytosis, polycythaemia, cryoglobulinaemia, and drug-induced ulcers from **hydroxyurea** (painful malleolar ulcers that heal when the drug is stopped).

### 9. Vasculitic, hypertensive and inflammatory ulcers

- **Vasculitic:** rheumatoid arthritis, SLE, polyarteritis nodosa, systemic sclerosis. Multiple, painful, punched-out ulcers with purpura or livedo; biopsy and autoimmune screen.
- **Hypertensive ischaemic ulcer (Martorell):** very painful, on the lateral or posterolateral lower leg or over the Achilles tendon, with a violaceous edge and black necrosis; in long-standing hypertension or diabetes with normal foot pulses. Responds to excision and grafting.
- **Pyoderma gangrenosum:** a rapidly enlarging, very painful ulcer with a violaceous, undermined edge and purulent floor; associated with inflammatory bowel disease, rheumatoid arthritis and haematological malignancy. A diagnosis of exclusion (biopsy to rule out infection and cancer). Debridement makes it worse (pathergy). Treated with steroids or other immunosuppression.
- **Others:** necrobiosis lipoidica (diabetes), calciphylaxis (end-stage renal failure), gouty tophi that ulcerate.

### 10. Other non-specific ulcers

- **Lymphoedema-related** ulceration and weeping
- **Infective non-specific:** pyogenic (staphylococcal or streptococcal) ulcers, ecthyma, and the wound left after necrotising soft tissue infection
- **Snakebite necrosis:** cytotoxic envenoming (carpet viper in northern Nigeria) with tissue loss
- **Injection drug use** ulcers'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 5, 'B. Specific ulcers', 'Specific ulcers are caused by a particular organism or disease and usually have a characteristic appearance. The diagnosis is confirmed by microbiology, serology or histology, and treatment is directed at the cause.

### 1. Tuberculous ulcer

**Forms:** scrofuloderma (breakdown of skin over a caseating lymph node, bone or joint), lupus vulgaris, tuberculous chancre, tuberculosis verrucosa cutis.

- **Edge:** undermined; thin, bluish, friable
- **Floor:** pale, weak granulation with caseous material
- **Discharge:** thin, watery or yellow caseous
- **Surrounding:** may show sinuses and scarring; matted regional nodes
- Painless or mildly painful; often a history of cough, weight loss or night sweats

**Investigations:** biopsy (caseating granulomas, AFB), GeneXpert MTB/RIF on tissue or pus, culture, chest X-ray, HIV test.

**Treatment:** standard anti-tuberculous chemotherapy under the national programme (2 months rifampicin, isoniazid, pyrazinamide and ethambutol, then 4 months rifampicin and isoniazid); surgery only for residual disease.

### 2. Syphilitic ulcers

- **Primary chancre:** painless, indurated, clean-based genital ulcer with rubbery nodes
- **Tertiary gumma:** the leg ulcer form. Punched out, with a "wash-leather" (chamois) slough on the floor; painless; over subcutaneous bones, especially the tibia (may cause sabre tibia); heals with a thin, tissue-paper scar

**Investigations:** non-treponemal test (VDRL or RPR) and treponemal test (TPHA or TPPA); biopsy.

**Treatment:** benzathine penicillin G per national STI guidelines (late syphilis needs three weekly doses).

### 3. Buruli ulcer (Mycobacterium ulcerans)

A neglected tropical disease of West and Central Africa (Côte d''Ivoire, Ghana, Benin, Cameroon and Nigeria), linked to slow-flowing water and swamps. Mostly children aged 5–15.

**Pathology:** the toxin mycolactone causes painless necrosis of fat and suppresses the local immune response, so there is extensive damage with little pain or fever.

**Clinical stages:** painless nodule, papule, plaque or diffuse oedema, then ulcer.

- **Edge:** extensively undermined (often far beyond the visible ulcer)
- **Floor:** white-yellow "cotton wool" necrotic slough
- **Pain:** little or none
- **Site:** limbs, lower more than upper

**WHO categories:** I = single lesion under 5 cm; II = single lesion 5–15 cm; III = lesion over 15 cm, multiple lesions, critical sites (eye, breast, genitalia) or osteomyelitis.

**Diagnosis:** IS2404 PCR (reference test), Ziehl-Neelsen microscopy, culture, histology.

**Treatment:** WHO-recommended antibiotics for 8 weeks (rifampicin with clarithromycin), wound care, then debridement and skin grafting for large lesions; physiotherapy and splinting from the start to prevent contractures. Most category I lesions heal with antibiotics alone.

### 4. Leprosy (Hansen''s disease) ulcer

Mycobacterium leprae damages peripheral nerves. The common leprosy ulcer is a **plantar neuropathic (trophic) ulcer** under the metatarsal heads or heel: painless, punched out, rimmed by callus, with associated anaesthesia, claw toes and thickened peripheral nerves (posterior tibial, common peroneal, ulnar). Ulcers can also arise in lepromatous skin lesions and lepra reactions.

**Diagnosis:** slit-skin smear, nerve thickening, anaesthetic patches.

**Treatment:** WHO multidrug therapy through the leprosy programme; rest and offloading; protective footwear; self-care education.

### 5. Yaws (Treponema pallidum pertenue)

Children in humid tropical areas. A primary "mother yaw" papilloma that ulcerates, followed by secondary lesions and later gummatous ulcers similar to tertiary syphilis. Treated with a single dose of azithromycin or benzathine penicillin.

### 6. Cutaneous leishmaniasis

Transmitted by sandflies; seen in the Sahel and northern Nigeria. A papule on an exposed site grows into a painless ulcer with a raised, indurated "volcano" edge and a crusted floor, often with satellite nodules along lymphatics. Diagnosis by slit-skin smear or biopsy showing amastigotes (Leishman-Donovan bodies). Small lesions may heal spontaneously over months; larger ones need antimonials or other specialist treatment.

### 7. Fungal ulcers

- **Mycetoma (Madura foot):** painless swelling of the foot with multiple discharging sinuses and grains (black grains suggest eumycetoma, white or yellow grains often actinomycetoma). The surface may ulcerate. Biopsy and grain culture; actinomycetoma responds to antibiotics, eumycetoma needs antifungals and often surgery.
- **Chromoblastomycosis:** warty nodules and plaques on the leg that ulcerate.
- **Sporotrichosis:** nodular ulcers along lymphatics.

### 8. Other specific ulcers

- **Cutaneous diphtheria:** punched-out ulcer with a grey membrane
- **Chancroid** (Haemophilus ducreyi): painful, ragged genital ulcer with suppurative nodes
- **Atypical mycobacteria** (for example Mycobacterium marinum)
- **Guinea worm (dracunculiasis):** formerly a major cause of leg ulcers in Nigeria, which was certified free of transmission by WHO in 2013'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 6, 'C. Neoplastic (malignant) ulcers', 'A malignant ulcer either starts as a tumour that ulcerates, or arises in a long-standing ulcer or scar. Every chronic ulcer should be examined with malignancy in mind.

### 1. Marjolin''s ulcer

A malignant change, almost always **squamous cell carcinoma**, arising in a chronic ulcer or scar. Basal cell carcinoma, melanoma and sarcomas occur rarely.

**Predisposing lesions:** burn scars (the commonest), chronic tropical ulcers, chronic osteomyelitis sinuses, venous ulcers, pressure sores, and unhealed traumatic wounds.

**Latency:** usually long, averaging about 30 years (the chronic type). An acute type within a year of injury is rare.

**Features that should raise suspicion in a long-standing ulcer:**
- A change in behaviour: sudden growth, new pain, or new bleeding
- Raised, everted or rolled edge
- Exuberant, friable, cauliflower-like granulation
- Foul smell and increased discharge
- Induration and fixity of the base
- Enlarged regional (inguinal) lymph nodes

It is often painless because scar tissue has few nerve endings, and it grows slowly at first because scar is poorly vascularised, but it is aggressive, with a higher rate of nodal metastasis than ordinary cutaneous SCC.

**Diagnosis:** multiple incisional biopsies from the edge and the centre (a single biopsy can miss it); X-ray or MRI for bone invasion; examination and ultrasound of regional nodes; chest X-ray.

**Treatment:** wide local excision with clear margins (commonly 2 cm or more) and reconstruction (graft or flap); amputation when bone or a major joint is invaded or excision would leave a useless limb; management of involved nodes; radiotherapy as an adjunct.

**Prevention:** early excision and grafting of deep burns, no wound left unhealed for years, and biopsy of any chronic ulcer that changes.

### 2. Squamous cell carcinoma (epithelioma)

Arising de novo on sun-damaged skin, in people with albinism (a major risk group in Nigeria), in chronic scars, or after radiation and arsenic exposure.

- **Edge:** raised and everted
- **Floor:** necrotic, cauliflower-like, bleeds easily
- **Base:** indurated, may be fixed
- **Discharge:** blood-stained and foul
- **Nodes:** regional nodes enlarged and hard if involved

### 3. Basal cell carcinoma (rodent ulcer)

Mostly on the face and sun-exposed skin; uncommon on the leg and uncommon in dark skin, but frequent in people with albinism. Slowly growing ulcer with a **raised, rolled, pearly edge**, fine telangiectasia, and a central crusted ulcer. It invades locally ("rodent") and rarely metastasises. Treated by excision with margins, or Mohs surgery.

### 4. Malignant melanoma

In black Africans the commonest type is **acral lentiginous melanoma** on the sole of the foot, the heel and under the nails. It often presents late as an ulcerated, fungating mass misdiagnosed as a "non-healing ulcer", a fungal infection or a diabetic foot ulcer.

**Clues:** pigmentation at the edge (it may be amelanotic), satellite nodules, in-transit deposits along the leg, enlarged inguinal nodes, history of a pigmented lesion that changed.

**Diagnosis:** excisional or incisional biopsy; Breslow thickness and ulceration determine prognosis and the excision margin. Never cauterise or curette a suspected melanoma.

### 5. Kaposi sarcoma

Purple-brown plaques and nodules on the feet and legs, often with lymphoedema, which can ulcerate and bleed. Two forms are seen locally: endemic African Kaposi sarcoma and the HIV-associated form. Diagnosis is by biopsy; test for HIV. Treatment is antiretroviral therapy (for HIV-associated disease), chemotherapy or radiotherapy, with local wound care.

### 6. Other neoplastic ulcers

- Soft tissue sarcomas and dermatofibrosarcoma protuberans that ulcerate through the skin
- Cutaneous lymphoma (including mycosis fungoides)
- Metastatic deposits in the skin
- Merkel cell carcinoma (rare)

### When to biopsy a leg ulcer

- Any ulcer that has not healed after **12 weeks** of appropriate treatment
- Atypical site, appearance or behaviour
- Raised, rolled or everted edge, or exuberant granulation
- Sudden change in a long-standing ulcer or scar
- Pigmentation, or suspicion of melanoma
- Before grafting a chronic ulcer of uncertain cause

Take the biopsy from the edge, including normal skin, and from the floor; for a large ulcer, take several.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 7, 'Bedside comparison of the common types', '| Type | Typical site | Edge | Floor | Pain |
|---|---|---|---|---|
| Venous | Medial gaiter area | Sloping, irregular | Granulation, heavy exudate | Mild, eased by elevation |
| Arterial | Toes, heel, pressure points | Punched out | Pale, necrotic | Severe, worse on elevation |
| Neuropathic | Metatarsal heads, heel | Punched out, callus rim | Deep, may reach bone | Painless |
| Tropical | Lower third leg, anterolateral | Raised, then callous | Grey, foul slough | Painful when acute |
| Sickle cell | Around the malleoli | Sloping or punched out | Sloughy | Painful |
| Tuberculous | Over nodes, bones | Undermined, bluish | Caseous, pale | Mild |
| Gumma | Over the tibia | Punched out | Wash-leather slough | Painless |
| Buruli | Limbs | Widely undermined | Cotton-wool slough | Painless |
| SCC / Marjolin | Scar or chronic ulcer | Raised, everted | Cauliflower, bleeds | Variable |
| BCC | Face (rare on leg) | Rolled, pearly | Crusted | Painless |'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 8, 'Approach to a patient with a chronic leg ulcer', '1. **History:** duration, onset, pain pattern, trauma, travel and water exposure, family history of sickle cell disease, diabetes, smoking, drugs, previous treatment.
2. **Examine the ulcer:** site, size, shape, edge, floor, discharge, base, surrounding skin (see Clinical Phases of an Ulcer).
3. **Examine the limb:** pulses and ABPI, veins, sensation, joints and footwear, regional nodes.
4. **General examination:** pallor, jaundice, nutrition, signs of systemic disease.
5. **Investigations:** FBC, haemoglobin genotype, glucose and HbA1c, renal function, albumin, HIV, syphilis serology, swab or tissue culture, X-ray, duplex, and biopsy where indicated.
6. **Treat the cause, prepare the bed, and close the wound** (grafts or flaps), then prevent recurrence.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 9, 'Exam tips', '- Give the classification with at least three examples in each group
- Describe the edge, floor and discharge of tuberculous, syphilitic, Buruli and malignant ulcers
- Know the WHO Buruli categories and the 8-week antibiotic regimen
- List the features that suggest malignant change in a chronic ulcer
- Explain why tropical ulcer may be listed as either specific or non-specific'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 10, 'Common mistakes to avoid', '- Treating an acral melanoma for months as a fungal or diabetic ulcer
- Taking a single central biopsy from a suspected Marjolin''s ulcer
- Debriding pyoderma gangrenosum
- Applying compression to an ulcer without measuring ABPI
- Skin grafting a chronic ulcer without excising the callous edge and base'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'key_points', 11, 'Key points', '- Three groups: non-specific (commonest), specific (a particular organism or disease) and neoplastic (malignant)
- Venous: gaiter area, sloping edge, pigmentation; arterial: punched out, painful, absent pulses
- Neuropathic: painless, punched out, callus rim, under pressure points
- Undermined edge: tuberculous, Buruli and pressure ulcers, and pyoderma gangrenosum
- Wash-leather slough = gumma; cotton-wool slough with wide undermining = Buruli
- Marjolin''s ulcer is SCC in a chronic ulcer or scar, usually after decades; biopsy several sites
- Acral melanoma presents on the sole as a "non-healing ulcer"'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'clinical_pearls', 12, 'Clinical pearls', '- A chronic burn scar ulcer in an adult is Marjolin''s ulcer until a biopsy says otherwise
- A painless deep ulcer under the first metatarsal head means a numb foot; test sensation before anything else
- Buruli lesions are larger than they look: the undermining often extends well beyond the visible edge
- A pigmented ulcer on the sole of an African patient is acral melanoma until proven otherwise
- Hydroxyurea is a cause of painful malleolar ulcers in sickle cell patients; review the drug list');
    INSERT INTO article_references (article_id, reference_number, citation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 1, 'Badoe EA, Archampong EQ, da Rocha-Afodu JT, eds. Principles and Practice of Surgery including Pathology in the Tropics. 4th ed. Ghana Publishing Corporation.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 2, 'Bailey & Love''s Short Practice of Surgery. 28th ed. CRC Press; 2023.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 3, 'Scottish Intercollegiate Guidelines Network. Management of chronic venous leg ulcers (SIGN 120). Edinburgh: SIGN; 2010.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 4, 'World Health Organization. Treatment of Mycobacterium ulcerans disease (Buruli ulcer): guidance for health workers. Geneva: WHO; 2012.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 5, 'Phillips RO, Robert J, Abass KM, et al. Rifampicin and clarithromycin (extended release) versus rifampicin and streptomycin for limited Buruli ulcer lesions: a randomised, open-label, non-inferiority phase 3 trial. Lancet. 2020;395(10232):1259–1267.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 6, 'Minniti CP, Eckman J, Sebastiani P, Steinberg MH, Ballas SK. Leg ulcers in sickle cell disease. Am J Hematol. 2010;85(10):831–833.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 7, 'Bazaliński D, Przybek-Mita J, Barańska B, Więch P. Marjolin''s ulcer in chronic wounds: review of available literature. Contemp Oncol (Pozn). 2017;21(3):197–202.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 8, 'Maverakis E, Ma C, Shinkai K, et al. Diagnostic criteria of ulcerative pyoderma gangrenosum: a Delphi consensus of international experts. JAMA Dermatol. 2018;154(4):461–466.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 9, 'Hafner J, Nobbe S, Partsch H, et al. Martorell hypertensive ischemic leg ulcer: a model of ischemic subcutaneous arteriolosclerosis. Arch Dermatol. 2010;146(9):961–968.');
    INSERT INTO article_self_assessments (article_id, question_number, question_text, option_a, option_b,
                                          option_c, option_d, option_e, correct_option, explanation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 1, 'A 9-year-old from a swampy rural area has a painless ulcer of the forearm with widely undermined edges and a white cotton-wool slough. What is the most likely diagnosis?', 'Tropical ulcer', 'Buruli ulcer', 'Tuberculous ulcer', 'Pyoderma gangrenosum', NULL, 'B', 'Buruli ulcer (Mycobacterium ulcerans) causes painless necrosis from the toxin mycolactone, with extensive undermining and cotton-wool slough, in children near slow-flowing water. Tropical ulcer is painful with a foul grey slough.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 2, 'Which ulcer is classified as a specific ulcer?', 'Venous ulcer', 'Sickle cell ulcer', 'Tertiary syphilitic gumma', 'Martorell ulcer', NULL, 'C', 'A gumma is caused by a specific organism (Treponema pallidum) with characteristic features: punched-out edge and wash-leather slough. The others are non-specific ulcers.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 3, 'A 52-year-old has had an ulcer in a childhood burn scar on the leg for 30 years. It has recently enlarged, bleeds and has an everted edge. What is the next step?', 'Silver dressings for two weeks', 'Split skin graft', 'Multiple incisional biopsies from the edge and floor', 'Compression bandaging', NULL, 'C', 'This is suspicious of Marjolin''s ulcer (squamous cell carcinoma in a chronic scar). Multiple biopsies are needed because a single biopsy may miss the malignant area.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 4, 'Which edge is characteristic of a basal cell carcinoma?', 'Undermined', 'Punched out', 'Raised, rolled and pearly', 'Sloping', NULL, 'C', 'BCC (rodent ulcer) has a raised, rolled, pearly edge with telangiectasia. SCC has a raised, everted edge; tuberculous ulcers are undermined; healing and venous ulcers slope.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 5, 'A 16-year-old with HbSS has a painful ulcer above the medial malleolus. Which statement is correct?', 'It is a specific ulcer', 'It usually heals quickly after a skin graft and rarely recurs', 'Hydroxyurea therapy may contribute to malleolar ulceration', 'Compression is always contraindicated', NULL, 'C', 'Sickle cell ulcers are non-specific, painful, slow to heal and recurrent; grafts often fail. Hydroxyurea is a recognised cause of painful malleolar ulcers. Compression can help if the patient tolerates it and arterial flow is normal.');
    added := added + 1;
  END IF;

  -- 4. Clinical Phases of an Ulcer: Extension, Transition, Repair and Indolence
  IF NOT EXISTS (SELECT 1 FROM cme_articles WHERE id = '7a1d0c4e-5b2f-4c3a-9e10-000000000104') THEN
    INSERT INTO cme_articles (id, topic_id, category_id, title, abstract, authors, cme_credits,
                              estimated_reading_minutes, difficulty_level, keywords)
    VALUES ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', '7a1d0c4e-5b2f-4c3a-9e10-000000000100', cat, 'Clinical Phases of an Ulcer: Extension, Transition, Repair and Indolence', 'An ulcer is not a fixed lesion. At any moment it is spreading, cleaning up, healing or stuck, and what you see on its floor, edge, discharge and surrounding skin tells you which. The classical clinical description recognises four phases: the phase of extension (spreading), the phase of transition, the phase of repair (healing), and the indolent (callous, chronic) phase. Recognising the phase at each dressing tells you whether treatment is working and what to do next. The phases map closely onto the modern biology of wound healing and the TIME framework.',
            'UNTH Department of Plastic Surgery', 1.0, 10, 'medium',
            ARRAY['all_levels', 'wound care']);
    INSERT INTO article_sections (article_id, section_type, section_order, title, content) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'introduction', 1, 'Overview', 'An ulcer is not a fixed lesion. At any moment it is spreading, cleaning up, healing or stuck, and what you see on its floor, edge, discharge and surrounding skin tells you which. The classical clinical description recognises four phases: the phase of extension (spreading), the phase of transition, the phase of repair (healing), and the indolent (callous, chronic) phase. Recognising the phase at each dressing tells you whether treatment is working and what to do next. The phases map closely onto the modern biology of wound healing and the TIME framework.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'learning_objectives', 2, 'Learning objectives', '- Describe the parts of an ulcer: margin, edge, floor, base, discharge and surrounding skin
- Describe the characteristic features of the extension, transition, repair and indolent phases
- Recognise the three zones of a healing edge
- Explain why an ulcer becomes indolent and how to restart healing
- Relate the clinical phases to the biological phases of wound healing
- Examine an ulcer systematically and describe the edge types and their causes'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 3, 'Anatomy of an ulcer', '- **Margin:** the line where normal skin ends and the ulcer begins
- **Edge:** the zone between the margin and the floor; its shape is the most useful diagnostic sign
- **Floor:** the exposed surface you see (slough, granulation, necrosis)
- **Base:** what the ulcer rests on; felt, not seen (soft, indurated, fixed to bone)
- **Discharge:** amount, type and smell
- **Surrounding skin:** colour, warmth, oedema, induration, pigmentation, scarring, sensation'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 4, 'Phase 1: Extension (spreading) phase', 'The ulcer is actively enlarging. Tissue breakdown outpaces repair, usually because of infection, continuing ischaemia, pressure or trauma.

- **Floor:** covered by yellow slough, debris and sometimes black necrotic tissue; no healthy granulation
- **Discharge:** copious, purulent, often foul-smelling; may be blood-stained
- **Edge:** inflamed, red, oedematous and irregular; may be undermined
- **Surrounding skin:** red, hot, swollen and tender (cellulitis); the zone of redness may advance
- **Base:** indurated from inflammation
- **Size:** increasing between visits
- **Symptoms:** painful; regional lymph nodes may be enlarged and tender; there may be lymphangitis and fever

**Biological correlate:** a prolonged, uncontrolled inflammatory phase with a high bacterial load (spreading infection on the infection continuum).

**Management:** swab or tissue culture, systemic antibiotics when infection is spreading, surgical debridement of necrotic tissue and slough, drainage of pus, rest and elevation, treatment of the underlying cause, and close monitoring.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 5, 'Phase 2: Transition phase', 'The ulcer has stopped spreading and is beginning to clean itself. Destruction and repair are roughly in balance.

- **Floor:** slough separating and lifting off; patches of red granulation tissue appearing between areas of slough
- **Discharge:** decreasing and becoming serous or seropurulent; less smell
- **Edge:** inflammation subsiding; the edge is becoming defined
- **Surrounding skin:** redness and swelling resolving; less tender
- **Size:** static
- **Symptoms:** pain easing

**Biological correlate:** the end of the inflammatory phase and the start of the proliferative phase; the wound bed is being prepared.

**Management:** continue cleansing and debridement of remaining slough, choose a dressing for the exudate, consider stopping systemic antibiotics once spreading infection has resolved, and keep treating the cause.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 6, 'Phase 3: Repair (healing) phase', 'The ulcer is actively healing by granulation, contraction and epithelialisation.

- **Floor:** healthy granulation tissue: bright red, moist, granular (like velvet), bleeds easily on touch
- **Discharge:** scanty and serous
- **Edge:** sloping, with three visible zones of growing epithelium
- **Surrounding skin:** normal; no inflammation or tenderness
- **Size:** decreasing at each measurement
- **Symptoms:** little pain

### The three zones of a healing edge

| Zone | Position | Colour | What it is |
|---|---|---|---|
| Outer | Next to normal skin | White | Fibrosis and mature epithelium (early scar) |
| Middle | Between the two | Blue (bluish-purple) | Thin, translucent new epithelium growing in |
| Inner | Next to the floor | Red | Healthy granulation tissue |

These zones are the clinical proof that epithelium is advancing across the wound.

### Biological correlate and management

**Biology:** the proliferative phase: fibroblasts lay down collagen, new capillaries form granulation tissue, myofibroblasts contract the wound, and keratinocytes migrate across from the edge.

**Management:** protect the granulation and new epithelium, keep the bed moist with non-adherent dressings, avoid cytotoxic antiseptics, maintain compression or offloading, and close large ulcers with a split skin graft once the bed is healthy rather than waiting months for secondary healing.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 7, 'Phase 4: Indolent (callous, chronic) phase', 'The ulcer is stuck: it shows no tendency to heal or to spread, often for months or years.

- **Floor:** pale, flat, smooth and glassy granulation, or no granulation at all; pale fibrous tissue, sometimes a thin layer of slough
- **Discharge:** scanty, serous or none
- **Edge:** thick, raised, hard (callous) and indurated; heaped-up fibrous tissue that the epithelium cannot cross
- **Base:** indurated, may be fixed to underlying structures such as the periosteum of the tibia (periostitis)
- **Surrounding skin:** fibrotic, thickened, pigmented, scaly, sometimes with lipodermatosclerosis
- **Size:** static over weeks or months
- **Symptoms:** usually painless

### Why an ulcer becomes indolent

- The cause has not been treated: venous hypertension, ischaemia, pressure, neuropathy
- Repeated trauma or friction
- Persistent infection or biofilm
- A poorly vascularised, fibrotic base (scar tissue)
- Malnutrition, anaemia, diabetes, sickle cell disease, steroids
- Inappropriate dressings (allowed to dry out, cytotoxic agents)
- **Malignant change** (Marjolin''s ulcer)

### Restarting healing

1. Biopsy the ulcer to exclude malignancy, especially if it is long-standing or in a scar.
2. Treat the cause (compression, revascularisation, offloading, nutrition, glycaemic control).
3. Excise the callous edge and the fibrotic base to bleeding tissue: this converts the chronic wound back into an acute one.
4. Cover with a split skin graft (often meshed) or a flap if bone, tendon or vessels are exposed; NPWT can prepare the bed or secure the graft.
5. Prevent recurrence: compression hosiery, footwear, skin care and follow-up.

**Biological correlate:** the wound is held in a chronic inflammatory state with senescent fibroblasts, excess proteases (matrix metalloproteinases) that destroy growth factors, and biofilm. On the TIME framework, the "E" (edge not advancing) and "T" (non-viable tissue) problems dominate.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 8, 'The four phases compared', '| Feature | Extension | Transition | Repair | Indolent |
|---|---|---|---|---|
| Floor | Slough, necrosis | Slough separating, granulation patches | Red, healthy granulation | Pale, glassy or fibrous |
| Discharge | Copious, purulent, foul | Decreasing, seropurulent | Scanty, serous | Scanty or none |
| Edge | Inflamed, oedematous, irregular | Settling | Sloping, three zones | Thick, raised, callous |
| Surrounding skin | Red, hot, tender | Inflammation resolving | Normal | Fibrotic, pigmented |
| Size trend | Increasing | Static | Decreasing | Static for months |
| Pain | Painful | Easing | Minimal | Usually painless |
| Healing biology | Uncontrolled inflammation | Inflammation ending | Proliferation | Stalled, chronic inflammation |

The phases are not one-way. Infection or trauma can push a healing ulcer back into extension, and different parts of a large ulcer can be in different phases at the same time. Document the phase at each dressing.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 9, 'Examining an ulcer', '**Inspection:** number, site, size (measure), shape, edge, floor, discharge, surrounding skin.

**Palpation:** tenderness, temperature, the edge (induration), the base (induration, mobility, fixity to deep structures), bleeding on touch, depth on probing (probe to bone).

**Then:** regional lymph nodes, arterial pulses and ABPI, venous system, sensation (monofilament), nearby joints for mobility and contracture, and a general examination.

### Types of edge

| Edge | Appearance | Typical causes |
|---|---|---|
| Sloping | Gently inclined, often with blue-white advancing epithelium | Healing ulcers, venous and traumatic ulcers |
| Punched out | Vertical, sharply cut | Syphilitic gumma, arterial and neuropathic (trophic) ulcers, leprosy |
| Undermined | Overhangs the floor; the probe passes under the skin | Tuberculous, Buruli and pressure ulcers; pyoderma gangrenosum |
| Raised and rolled (beaded) | Smooth, pearly, rolled | Basal cell carcinoma |
| Raised and everted | Heaped up, turned outward | Squamous cell carcinoma, Marjolin''s ulcer, malignant ulcers |
| Thick and callous | Hard, heaped fibrous rim | Indolent ulcers, chronic tropical and neuropathic ulcers |

### Floor and discharge clues

**Floor:**
- Healthy red granulation that bleeds on touch: healing
- Pale, flat, glassy granulation: indolent or ischaemic
- Wash-leather slough: syphilitic gumma
- Cotton-wool white necrotic slough: Buruli ulcer
- Caseous material: tuberculosis
- Grains: mycetoma
- Black eschar: ischaemia or full-thickness necrosis
- Exposed bone, tendon or joint: deep ulcer, check for osteomyelitis
- Cauliflower, friable tissue: malignancy

**Discharge:**
- Serous: healing
- Purulent: pyogenic infection
- Green-blue with a sweet smell: Pseudomonas
- Thin, watery or caseous: tuberculosis
- Blood-stained and foul: malignancy, or a mixed anaerobic infection'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 10, 'Exam tips', '- Describe the three zones of a healing edge in order from outside in: white, blue, red
- Tabulate the four phases by floor, discharge, edge and surrounding skin
- Link each clinical phase to its biological phase of wound healing
- Name the causes of an undermined edge and a punched-out edge'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 11, 'Common mistakes to avoid', '- Describing an ulcer as "clean" without stating floor, edge, discharge and surrounding skin
- Grafting onto a pale, glassy, indolent floor without excising it
- Continuing systemic antibiotics in the repair phase when there is no infection
- Missing malignant change in a long-standing indolent ulcer'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'key_points', 12, 'Key points', '- Four clinical phases: extension, transition, repair and indolent
- Extension: slough, copious pus, inflamed edge, cellulitis, enlarging, painful
- Transition: slough separating, granulation appearing, discharge falling
- Repair: red granulation, scanty serous discharge, sloping edge with white, blue and red zones
- Indolent: pale glassy floor, callous edge, static size, painless; biopsy to exclude malignancy
- Phases can reverse and can coexist in one ulcer; record the phase at each visit'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'clinical_pearls', 13, 'Clinical pearls', '- Granulation that does not bleed when touched is not healthy granulation
- An indolent ulcer will not heal under any dressing until the callous edge and fibrous base are excised
- A healing ulcer that suddenly becomes painful and wet has slipped back into extension; look for infection
- Always measure: the size trend is the most objective marker of the phase');
    INSERT INTO article_references (article_id, reference_number, citation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 1, 'Bailey & Love''s Short Practice of Surgery. 28th ed. CRC Press; 2023.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 2, 'Das S. A Manual on Clinical Surgery. Kolkata: S. Das.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 3, 'Badoe EA, Archampong EQ, da Rocha-Afodu JT, eds. Principles and Practice of Surgery including Pathology in the Tropics. 4th ed. Ghana Publishing Corporation.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 4, 'Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11 Suppl 1:S1–28.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 5, 'Eming SA, Martin P, Tomic-Canic M. Wound repair and regeneration: mechanisms, signaling, and translation. Sci Transl Med. 2014;6(265):265sr6.');
    INSERT INTO article_self_assessments (article_id, question_number, question_text, option_a, option_b,
                                          option_c, option_d, option_e, correct_option, explanation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 1, 'An ulcer has a bright red, granular floor that bleeds on touch, scanty serous discharge and a sloping edge. Which phase is it in?', 'Extension', 'Transition', 'Repair', 'Indolent', NULL, 'C', 'Healthy bleeding granulation, scanty serous discharge and a sloping edge with advancing epithelium are the features of the repair (healing) phase.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 2, 'From outside in, what are the three zones of a healing ulcer edge?', 'Red, blue, white', 'White, blue, red', 'Blue, white, red', 'White, red, blue', NULL, 'B', 'Outer white zone (fibrosis and mature epithelium), middle blue zone (thin new epithelium) and inner red zone (granulation tissue).'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 3, 'An ulcer present for two years has a pale, glassy floor, a thick hard raised edge and no change in size. Which step is most important before attempting closure?', 'Hydrogel dressing', 'A course of oral antibiotics', 'Biopsy, then excision of the callous edge and base', 'Silver dressing for two weeks', NULL, 'C', 'This is an indolent ulcer. Biopsy excludes Marjolin''s ulcer; excising the callous edge and fibrous base converts it to an acute wound that can take a graft.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 4, 'Which finding is characteristic of the extension phase?', 'Scanty serous discharge', 'Surrounding cellulitis with a sloughy floor and copious pus', 'A blue zone at the edge', 'Painless static ulcer', NULL, 'B', 'The extension (spreading) phase has slough and necrosis on the floor, copious purulent discharge, an inflamed edge and surrounding cellulitis, and the ulcer is enlarging.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 5, 'An undermined edge is classically seen in which ulcer?', 'Basal cell carcinoma', 'Syphilitic gumma', 'Tuberculous ulcer', 'Venous ulcer', NULL, 'C', 'Undermined edges are seen in tuberculous, Buruli and pressure ulcers and in pyoderma gangrenosum. BCC is rolled, a gumma is punched out, and a venous ulcer is sloping.');
    added := added + 1;
  END IF;

  -- 5. Time Concepts in Wound Healing
  IF NOT EXISTS (SELECT 1 FROM cme_articles WHERE id = '7a1d0c4e-5b2f-4c3a-9e10-000000000105') THEN
    INSERT INTO cme_articles (id, topic_id, category_id, title, abstract, authors, cme_credits,
                              estimated_reading_minutes, difficulty_level, keywords)
    VALUES ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', '7a1d0c4e-5b2f-4c3a-9e10-000000000100', cat, 'Time Concepts in Wound Healing', 'Almost every decision in wound care has a clock attached: how long a wound can safely wait before closure, when sutures come out, when a graft is first inspected, when a burn that has not healed should be grafted, when a chronic wound needs a change of plan or a biopsy, and when a scar is mature enough to revise. These time points come from the biology of healing. This article sets out the timeline of normal healing and the practical time rules that follow from it, so that a trainee knows not only what to do but when.',
            'UNTH Department of Plastic Surgery', 1.0, 12, 'medium',
            ARRAY['all_levels', 'wound care']);
    INSERT INTO article_sections (article_id, section_type, section_order, title, content) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'introduction', 1, 'Overview', 'Almost every decision in wound care has a clock attached: how long a wound can safely wait before closure, when sutures come out, when a graft is first inspected, when a burn that has not healed should be grafted, when a chronic wound needs a change of plan or a biopsy, and when a scar is mature enough to revise. These time points come from the biology of healing. This article sets out the timeline of normal healing and the practical time rules that follow from it, so that a trainee knows not only what to do but when.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'learning_objectives', 2, 'Learning objectives', '- Describe the timing of each phase of wound healing and the dominant cell at each stage
- State the gain in wound tensile strength over time
- Apply the "golden period" and the timing of delayed primary closure
- Know the usual times for suture removal by site
- Describe the timeline of skin graft take and flap monitoring
- Use time thresholds to define chronicity, predict healing and decide when to biopsy
- Know the timing of burn healing, scar maturation and scar revision'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 3, 'The timeline of normal healing', '| Phase | Time after injury | Main events |
|---|---|---|
| Haemostasis | Seconds to hours | Vasoconstriction (5–10 minutes), platelet plug, fibrin clot, release of PDGF and TGF-beta |
| Inflammation | Day 0 to about day 4–6 | Neutrophils peak at 24–48 hours; macrophages dominate from 48–72 hours |
| Proliferation | About day 3 to week 3 | Fibroblasts, collagen synthesis, angiogenesis, granulation, epithelialisation, contraction |
| Remodelling (maturation) | About week 3 to 1–2 years | Collagen reorganisation and cross-linking; type III replaced by type I |

The phases overlap rather than follow each other in strict order.

### Key cells and when they arrive

- **Platelets:** immediately; release growth factors that start the cascade
- **Neutrophils:** within hours, peak at 24–48 hours; clear bacteria and debris; not essential for healing of a clean wound
- **Macrophages:** from 48–72 hours; the **essential** cell of healing (removes debris and orchestrates repair through growth factors); without them wounds heal poorly
- **Lymphocytes:** from about day 5–7
- **Fibroblasts:** from about day 3; collagen production peaks around 2–3 weeks
- **Myofibroblasts:** appear from about day 4–5 and are most active around week 2; they contract the wound
- **Keratinocytes:** begin migrating within 24 hours from the edges and appendages

### Epithelialisation and contraction

- A clean, sutured incision is **sealed by epithelium in 24–48 hours**; this is why most closed surgical wounds can be gently showered after 48 hours
- An open wound epithelialises at roughly 1 mm a day from its edges, only once a healthy granulating bed exists
- **Contraction** begins around day 4–5 and is greatest in the second week; it can reduce an open wound''s area substantially, but across a joint it causes contracture'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 4, 'Tensile strength over time', '| Time after injury | Approximate strength (% of unwounded skin) |
|---|---|
| First 3–5 days (lag phase) | Very low: the wound depends on the sutures |
| 1 week | About 3–5% |
| 3 weeks | About 20% |
| 3 months | About 80% |
| Maximum | About 80%: a scar never regains full strength |

**Practical consequences:**
- Sutures carry the load in the first week; early removal risks dehiscence on tension areas
- Abdominal and other high-tension wounds rely on slowly absorbable or non-absorbable fascial sutures
- Advise against heavy lifting and strenuous use for about 6 weeks after major closure
- A healed wound remains weaker than normal skin for life'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 5, 'The golden period and the timing of closure', 'Bacteria in a contaminated wound multiply with time. Infection becomes likely once the count exceeds about 10^5 organisms per gram of tissue (beta-haemolytic streptococci can cause infection at lower counts).

- **Classical golden period:** about 6 hours from injury for primary closure
- **Modern view:** time matters less than contamination, the blood supply and the quality of debridement. Clean wounds on most sites can be closed after thorough cleaning and debridement up to about 12–24 hours; the face and scalp, which have an excellent blood supply, can be closed even later.
- **Heavily contaminated, crushed or bite wounds, or late presentations:** debride, leave open and perform **delayed primary closure at about 3–5 days**, once the wound is clean
- **Secondary closure:** suturing a granulating wound after more than about 7–10 days, usually after the granulation has been trimmed'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 6, 'Suture removal times', '| Site | Usual time to removal |
|---|---|
| Face and eyelids | 3–5 days |
| Neck | 5–7 days |
| Scalp | 7–10 days |
| Trunk and abdomen | 10–14 days |
| Upper limb | 10–14 days |
| Lower limb | 14 days |
| Over joints, palms and soles | 14–21 days |

Extend these times in patients on steroids, the malnourished, diabetics, smokers, wounds under tension and after irradiation. Leaving sutures too long causes "railroad track" marks; removing them too early causes dehiscence. Taped support after removal protects the young scar.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 7, 'Skin grafts and flaps: timing', 'A skin graft has no blood supply of its own and survives on the bed.

### Phases of graft take

| Phase | Time | What happens |
|---|---|---|
| Adherence | Immediate, fibrin by 72 hours | Fibrin glues graft to bed; fibrous fixation follows |
| Plasmatic imbibition | 0–48 hours | Graft absorbs plasma from the bed; it swells and survives by diffusion |
| Inosculation | 48–72 hours | Graft and bed capillaries link up end to end |
| Revascularisation | From day 3–5 | New vessels grow into the graft; circulation restored |
| Reinnervation | From about 2–4 weeks, over months | Sensation returns slowly and often incompletely |

- First graft inspection is usually at **day 3–5** (earlier if infection, haematoma or seroma is suspected). Anything that separates the graft from its bed in the first 3–5 days (haematoma, seroma, shear, infection) causes graft loss.
- **Split-thickness donor sites** heal in about **7–14 days** (thicker grafts take longer)
- **Graft contraction:** primary contraction (immediate recoil) is greatest in full-thickness grafts; secondary contraction during healing is greatest in thin split-thickness grafts

### Flap timing

- Most flap vascular failures occur in the **first 48–72 hours**, so flaps are monitored closely (colour, capillary refill, temperature, turgor, Doppler), commonly hourly for the first 24 hours, then less often
- A venous problem shows as a congested, purple flap with brisk capillary refill; an arterial problem as a pale, cool flap with absent refill. Return to theatre quickly: salvage rates fall with every hour of delay
- **Pedicled flaps** that need division (for example cross-leg or groin flaps) are divided at about **2–3 weeks**, once the flap has picked up blood supply from its new bed'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 8, 'Burns: the 3-week rule', '| Depth | Usual healing time | Scar |
|---|---|---|
| Superficial (epidermal) | 3–7 days | None |
| Superficial partial thickness | Within about 14 days | Minimal; pigment change |
| Deep partial thickness | More than 21 days | Hypertrophic scarring likely |
| Full thickness | Does not heal except from the edges | Needs grafting |

**Rule:** a burn that will not heal within about 2–3 weeks should be excised and grafted. The risk of hypertrophic scarring rises sharply with healing time: about one-third of burns that take 2–3 weeks to heal develop hypertrophic scars, and about three-quarters of those taking longer than 3 weeks (Deitch 1983).

**Early excision and grafting**, usually within the first 5 days in suitable patients, reduces infection, blood loss, length of stay and scarring compared with waiting for slough to separate.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 9, 'Chronic wounds: time as a decision tool', '- **Definition:** a wound not healed after **4–6 weeks** of appropriate care is chronic (hard-to-heal); research definitions often use 3 months
- **The 4-week test:** measure the area at baseline and at 4 weeks
  - Venous leg ulcers that shrink by less than about **40%** in 4 weeks are unlikely to heal by 24 weeks (Kantor and Margolis 2000)
  - Diabetic foot ulcers that shrink by less than about **50%** in 4 weeks are unlikely to heal by 12 weeks (Sheehan 2003)
  - If the target is missed, reassess the diagnosis, cause, infection and adherence, and change the plan
- **The 12-week rule:** biopsy any ulcer that has not healed after 12 weeks of appropriate treatment
- **The 2-week challenge:** give an antimicrobial dressing 2 weeks, then review; stop it if there is no response or once infection has resolved'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 10, 'Scars: maturation and revision', '- A scar is **immature** (red, raised, firm, itchy) for the first months and matures over **12–18 months** (longer in children and in dark skin), becoming pale, flat and soft
- **Hypertrophic scars** usually appear within 1–3 months of healing, stay within the original wound, and tend to regress over time
- **Keloids** may appear months to years after injury, grow beyond the original wound, and do not regress; they are common in people of African descent
- **Scar revision** is usually deferred until the scar has matured (about 12 months), because many scars improve by themselves. The exception is a contracture that limits function (eyelid, neck, hand, joints), which is released early
- **Silicone gel or sheets:** start once the wound has fully epithelialised; wear for at least 12 hours a day (ideally longer) for at least 2–3 months
- **Pressure garments:** worn about 23 hours a day until the scar is mature, often 6–12 months or more after burns'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 11, 'Other useful time points', '- **Surgical site infection:** defined as infection within **30 days** of surgery (90 days if an implant was placed). Most staphylococcal wound infections declare themselves around days 4–7; streptococcal and clostridial infections can appear within 24–48 hours and progress fast
- **Antibiotic prophylaxis:** give within **60 minutes before incision** (120 minutes for vancomycin and fluoroquinolones); redose cefazolin every 4 hours in long operations or after major blood loss
- **Tetanus:** give immunisation and immunoglobulin according to the immunisation history and how tetanus-prone the wound is; a delay of more than 6 hours before surgical care makes a wound tetanus-prone
- **Dressings:** leave a clean surgical dressing undisturbed for about 48 hours unless it is soaked or the wound is suspected to be infected
- **Negative pressure wound therapy:** dressing changes every 48–72 hours
- **Marjolin''s ulcer:** average latency about 30 years after the original injury, so a burn scar ulcer must be watched for life'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 12, 'Exam tips', '- Draw the timeline of healing with the cell that dominates each phase
- Quote the strength figures at 1 week, 3 weeks and 3 months
- Explain why the golden period is no longer a rigid 6 hours
- Describe the phases of graft take with timings
- Explain the link between burn healing time and hypertrophic scarring'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 13, 'Common mistakes to avoid', '- Closing a heavily contaminated wound primarily because it arrived "within 6 hours"
- Removing lower-limb sutures at day 5 and getting a dehiscence
- Waiting for a deep partial-thickness burn to heal by itself for 6 weeks
- Revising an immature scar at 3 months
- Continuing the same chronic wound treatment for months without measuring progress'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'key_points', 14, 'Key points', '- Inflammation day 0–4/6, proliferation day 3 to week 3, remodelling week 3 to 1–2 years
- The macrophage is the essential cell; neutrophils peak at 24–48 hours
- Strength: about 20% at 3 weeks and about 80% at 3 months, never more
- Contaminated wounds: debride, leave open and close at about 3–5 days
- Graft take: imbibition 0–48 hours, inosculation 48–72 hours, inspect at day 3–5
- A burn not healed by 2–3 weeks should be grafted
- Chronic wound: under 40–50% area reduction by 4 weeks means change the plan; biopsy at 12 weeks
- Defer scar revision until maturity (about 12 months) unless a contracture limits function'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'clinical_pearls', 15, 'Clinical pearls', '- If a wound has not changed in 2 weeks, the plan has not worked: change the plan, not just the dressing
- A graft that is pink and adherent at day 5 will usually take; a haematoma under it needs evacuating that day
- Face sutures out at day 5, palm and sole sutures not before day 14
- Tell the patient a scar takes a year to settle before anyone judges the result');
    INSERT INTO article_references (article_id, reference_number, citation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 1, 'Gurtner GC, Werner S, Barrandon Y, Longaker MT. Wound repair and regeneration. Nature. 2008;453(7193):314–321.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 2, 'Eming SA, Martin P, Tomic-Canic M. Wound repair and regeneration: mechanisms, signaling, and translation. Sci Transl Med. 2014;6(265):265sr6.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 3, 'Levenson SM, Geever EF, Crowley LV, et al. The healing of rat skin wounds. Ann Surg. 1965;161:293–308.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 4, 'Deitch EA, Wheelahan TM, Rose MP, Clothier J, Cotter J. Hypertrophic burn scars: analysis of variables. J Trauma. 1983;23(10):895–898.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 5, 'Kantor J, Margolis DJ. A multicentre study of percentage change in venous leg ulcer area as a prognostic index of healing at 24 weeks. Br J Dermatol. 2000;142(5):960–964.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 6, 'Sheehan P, Jones P, Caselli A, Giurini JM, Veves A. Percent change in wound area of diabetic foot ulcers over a 4-week period is a robust predictor of complete healing in a 12-week prospective trial. Diabetes Care. 2003;26(6):1879–1882.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 7, 'Bratzler DW, Dellinger EP, Olsen KM, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195–283.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 8, 'Thorne CH, ed. Grabb and Smith''s Plastic Surgery. 8th ed. Wolters Kluwer.');
    INSERT INTO article_self_assessments (article_id, question_number, question_text, option_a, option_b,
                                          option_c, option_d, option_e, correct_option, explanation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 1, 'Which cell is considered essential for normal wound healing?', 'Neutrophil', 'Macrophage', 'Lymphocyte', 'Mast cell', NULL, 'B', 'Macrophages, dominant from 48–72 hours, remove debris and release the growth factors that drive fibroblast proliferation and angiogenesis. A clean wound heals without neutrophils, but not without macrophages.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 2, 'Approximately what percentage of the strength of unwounded skin does a wound have at 3 weeks?', '5%', '20%', '50%', '80%', NULL, 'B', 'About 20% at 3 weeks, rising to about 80% at 3 months, which is close to the maximum a scar ever reaches.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 3, 'During which period does a skin graft survive mainly by plasmatic imbibition?', '0–48 hours', 'Days 3–5', 'Days 7–10', 'Weeks 2–4', NULL, 'A', 'Plasmatic imbibition sustains the graft for the first 48 hours, followed by inosculation at 48–72 hours and revascularisation from day 3–5.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 4, 'A venous leg ulcer has shrunk by 15% after 4 weeks of compression. What is the best interpretation?', 'Healing is on track; continue unchanged', 'Healing is unlikely by 24 weeks; reassess the diagnosis and the plan', 'Stop compression', 'Graft immediately without further assessment', NULL, 'B', 'A reduction of less than about 40% in 4 weeks predicts failure to heal by 24 weeks. Reassess the cause, infection, adherence and diagnosis, and consider biopsy if atypical.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 5, 'A deep partial-thickness burn is not expected to heal by 3 weeks. Why is grafting recommended?', 'Grafts heal without any scar', 'Healing beyond 3 weeks carries a high risk of hypertrophic scarring', 'The burn will become full thickness', 'Antibiotics cannot be given after 3 weeks', NULL, 'B', 'About three-quarters of burns taking longer than 3 weeks to heal develop hypertrophic scars, compared with about one-third at 2–3 weeks. Excision and grafting shortens healing and reduces scarring.');
    added := added + 1;
  END IF;

  RAISE NOTICE 'Wound care CME: % article(s) added, % already present', added, 5 - added;
END
$wound$;

COMMIT;
