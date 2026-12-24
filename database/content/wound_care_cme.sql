-- ============================================================================
-- Wound care and chronic ulcers: CME articles for the CME library.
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

  -- 2. The TIME Framework: Principles of Modern Wound Care
  IF NOT EXISTS (SELECT 1 FROM cme_articles WHERE id = '7a1d0c4e-5b2f-4c3a-9e10-000000000106') THEN
    INSERT INTO cme_articles (id, topic_id, category_id, title, abstract, authors, cme_credits,
                              estimated_reading_minutes, difficulty_level, keywords)
    VALUES ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', '7a1d0c4e-5b2f-4c3a-9e10-000000000100', cat, 'The TIME Framework: Principles of Modern Wound Care', 'TIME is the organising principle of modern wound care. It is an acronym for the four barriers that stop a wound from healing and the four corresponding actions that remove them: **T – Tissue management**, **I – Infection (and inflammation) control**, **M – Moisture balance** and **E – Epithelial (edge) advancement**. The framework was set out by an international advisory board led by Gregory Schultz in 2003 as a practical, bedside way of applying the concept of **wound bed preparation**, and it was reviewed and extended by Leaper and colleagues in 2012, about a decade after its introduction. It has since been built upon by the TIME clinical decision support tool, by TIMERS (which adds Regeneration and Social factors), by the DIME approach and by the wound hygiene protocol, but the four core principles have not changed.

The power of TIME lies in its simplicity. A chronic wound looks complicated: it may be sloughy, smelly, wet, painful and static all at once. TIME breaks that complexity into four questions that any doctor or nurse can ask at every dressing change. Is the tissue in the wound bed alive? Is bacterial burden or inflammation stopping healing? Is the wound too wet or too dry? Is the edge moving? Each letter names a clinical problem, the cellular and molecular biology behind it, the interventions that correct it, and the clinical outcome that proves it has been corrected. When all four barriers have been removed, the wound either heals by itself or is ready for definitive closure with a skin graft or flap.

TIME is never applied in isolation. It sits inside holistic assessment: the cause of the wound (venous hypertension, ischaemia, neuropathy, pressure, sickle cell disease, malignancy, infection) and the patient (nutrition, glycaemic control, anaemia, smoking, drugs, social circumstances) must be identified and treated first, or no dressing will succeed. TIME is also a cycle rather than a checklist completed once: the wound is reassessed at each review, and the dominant barrier at one visit may be different from the dominant barrier at the next.

This lecture covers the history and definitions of wound bed preparation, the biology of the stalled chronic wound, the assessment that must come before TIME, each of the four letters in depth (problem, biology, clinical assessment, every intervention with its indications and contraindications, and the expected outcome), the TIME clinical decision support tool, the extensions of TIME, the application of TIME to the common chronic wounds seen at UNTH, worked case examples, special patient groups, and the practice of TIME with the materials that are actually available in a Nigerian teaching hospital and its satellite clinics.',
            'UNTH Department of Plastic Surgery', 1.0, 79, 'medium',
            ARRAY['all_levels', 'wound care']);
    INSERT INTO article_sections (article_id, section_type, section_order, title, content) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'introduction', 1, 'Overview', 'TIME is the organising principle of modern wound care. It is an acronym for the four barriers that stop a wound from healing and the four corresponding actions that remove them: **T – Tissue management**, **I – Infection (and inflammation) control**, **M – Moisture balance** and **E – Epithelial (edge) advancement**. The framework was set out by an international advisory board led by Gregory Schultz in 2003 as a practical, bedside way of applying the concept of **wound bed preparation**, and it was reviewed and extended by Leaper and colleagues in 2012, about a decade after its introduction. It has since been built upon by the TIME clinical decision support tool, by TIMERS (which adds Regeneration and Social factors), by the DIME approach and by the wound hygiene protocol, but the four core principles have not changed.

The power of TIME lies in its simplicity. A chronic wound looks complicated: it may be sloughy, smelly, wet, painful and static all at once. TIME breaks that complexity into four questions that any doctor or nurse can ask at every dressing change. Is the tissue in the wound bed alive? Is bacterial burden or inflammation stopping healing? Is the wound too wet or too dry? Is the edge moving? Each letter names a clinical problem, the cellular and molecular biology behind it, the interventions that correct it, and the clinical outcome that proves it has been corrected. When all four barriers have been removed, the wound either heals by itself or is ready for definitive closure with a skin graft or flap.

TIME is never applied in isolation. It sits inside holistic assessment: the cause of the wound (venous hypertension, ischaemia, neuropathy, pressure, sickle cell disease, malignancy, infection) and the patient (nutrition, glycaemic control, anaemia, smoking, drugs, social circumstances) must be identified and treated first, or no dressing will succeed. TIME is also a cycle rather than a checklist completed once: the wound is reassessed at each review, and the dominant barrier at one visit may be different from the dominant barrier at the next.

This lecture covers the history and definitions of wound bed preparation, the biology of the stalled chronic wound, the assessment that must come before TIME, each of the four letters in depth (problem, biology, clinical assessment, every intervention with its indications and contraindications, and the expected outcome), the TIME clinical decision support tool, the extensions of TIME, the application of TIME to the common chronic wounds seen at UNTH, worked case examples, special patient groups, and the practice of TIME with the materials that are actually available in a Nigerian teaching hospital and its satellite clinics.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'learning_objectives', 2, 'Learning objectives', '- Define wound bed preparation and state what each letter of TIME stands for, with the clinical problem that each letter addresses
- Explain the cellular and molecular biology of the stalled chronic wound: persistent inflammation, protease imbalance, biofilm, senescent cells and the non-migratory edge
- Assess a wound systematically using TIME, recording tissue type, signs of local and spreading infection, exudate level and type, and edge characteristics
- Select an appropriate debridement method, topical antimicrobial, dressing class and edge therapy for a given wound, stating the indications and contraindications of each
- Describe the history of TIME (Schultz 2003, Leaper 2012) and its extensions: the TIME clinical decision support tool, TIMERS, DIME and wound hygiene
- Use percentage area reduction at four weeks to decide when a management plan is failing and needs to change
- Apply TIME to venous leg ulcers, diabetic foot ulcers, pressure injuries, sickle cell ulcers and other chronic wounds, adapting it to children, older adults and pregnant women
- Practise TIME safely with locally available materials, recognising which traditional and improvised applications are harmful'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'content', 3, 'Wound bed preparation and the origins of TIME', '**Wound bed preparation** is the management of a wound to accelerate endogenous healing or to facilitate the effectiveness of other therapeutic measures such as skin grafts, flaps, skin substitutes and advanced therapies. The idea grew from the recognition that a chronic wound is not simply an acute wound that is taking longer: it is biologically different, and the differences are the reasons it does not heal.

The concept was described in the late 1990s and around 2000 by several groups, notably Vincent Falanga and Gary Sibbald and their colleagues, who argued that the wound bed must be prepared by removing necrotic tissue, achieving bacterial balance and controlling exudate before healing or closure can succeed. In 2003 an international advisory board on wound bed preparation, with Schultz as first author, published a systematic approach in a supplement of Wound Repair and Regeneration. That paper introduced the **TIME** acronym as a practical summary that linked the molecular abnormalities of chronic wounds to clinical observations and clinical actions.

### The four letters at a glance

| Letter | Principle | Clinical problem | Main action | Outcome sought |
|---|---|---|---|---|
| T | Tissue management | Non-viable or deficient tissue | Debridement, tissue replacement | Viable, vascular wound bed |
| I | Infection and inflammation control | High bacterial burden, biofilm, prolonged inflammation | Cleansing, debridement, antimicrobials, anti-inflammatory therapy | Bacterial balance, reduced inflammation |
| M | Moisture balance | Desiccation or excess exudate | Hydrating or absorbent dressings, NPWT, treat cause of exudate | Moist, not wet, wound bed; intact periwound skin |
| E | Epithelial (edge) advancement | Non-advancing or undermined edge | Reassess, refashion edge, advanced therapies | Advancing edge, shrinking wound |

The original 2003 paper presented each letter as a row of a table whose columns ran from clinical observation, through proposed pathophysiology and wound bed preparation actions, to the effect of those actions and the clinical outcome. That structure is the best way to answer an examination question on TIME: for each letter give the problem, the biology, the action and the outcome.

### History and evolution of the framework

| Year | Development | Contribution |
|---|---|---|
| 1962 | Winter, Nature | Moist wounds in pigs epithelialised faster than air-dried wounds under a scab: the basis of M |
| 2000 | Falanga; Sibbald and colleagues | Wound bed preparation described as a concept |
| 2003 | Schultz and the international advisory board | TIME acronym linking molecular abnormalities to bedside actions |
| 2011 | Sibbald and colleagues | Healability assessment and DIME (Debridement, Infection/inflammation, Moisture, Edge) |
| 2012 | Leaper and colleagues | Ten-year review; stronger evidence on biofilm, proteases and the edge; TIME reaffirmed |
| 2019 | Moore and colleagues | TIME clinical decision support tool (ABCDE structure) |
| 2019 | Atkin and colleagues | TIMERS: adds Regeneration/repair and Social factors |
| 2020 | Murphy and colleagues | Wound hygiene: cleanse, debride, refashion edges, dress, at every change |

The 2012 review by Leaper and colleagues, titled "Extending the TIME concept: what have we learned in the past 10 years?", concluded that the framework remained valid, that the evidence for biofilm as a cause of chronicity had grown, and that TIME should be used within a holistic assessment rather than as a dressing selection tool alone.

### Acute versus chronic wounds

An **acute wound** progresses through haemostasis, inflammation, proliferation and remodelling in an orderly and timely way. A **chronic** or **hard-to-heal wound** fails to progress through these phases; most guidelines use a pragmatic threshold of about 4–6 weeks without significant progress, and many authors now prefer the term hard-to-heal because chronicity is a biological state, not merely a duration.

Chronic wounds are common. In high-income countries they are estimated to affect about 1–2% of the population during their lifetime, and they consume a large share of nursing time. Reliable population figures for Nigeria and West Africa do not exist; published Nigerian data are mostly single-centre hospital series. In teaching hospital practice, including UNTH, the commonest hard-to-heal wounds are diabetic foot ulcers, post-traumatic wounds and open fractures, burns, pressure injuries in spinal cord injury and in the bedridden, sickle cell leg ulcers, venous ulcers, Buruli ulcer, chronic osteomyelitis sinuses and malignant ulcers. Every one of them can be managed with TIME once its cause has been addressed.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'content', 4, 'The biology of the stalled chronic wound', 'TIME is not an arbitrary list; each letter targets a specific biological abnormality. Understanding the biology lets the clinician predict which intervention will help and explain why a wound has stopped healing.

In an acute wound, inflammation is short-lived. Neutrophils arrive within hours and clear bacteria and debris; macrophages follow and switch from a pro-inflammatory (M1) to a reparative (M2) phenotype, releasing growth factors such as platelet-derived growth factor (PDGF), transforming growth factor beta (TGF-β), vascular endothelial growth factor (VEGF) and fibroblast growth factors. Fibroblasts lay down matrix, angiogenesis produces granulation tissue, and keratinocytes migrate across the moist, provisional matrix from the edges and from adnexal remnants. In a chronic wound this sequence stalls in a self-perpetuating inflammatory phase.

### Molecular differences between acute and chronic

| Feature | Acute healing wound | Chronic wound |
|---|---|---|
| Inflammation | Brief, resolves in days | Prolonged, self-perpetuating |
| Pro-inflammatory cytokines (TNF-α, IL-1β, IL-6) | Rise then fall | Persistently raised |
| Proteases (MMP-2, MMP-8, MMP-9, neutrophil elastase) | Balanced by inhibitors | Excessive |
| Tissue inhibitors of metalloproteinases (TIMPs) | Adequate | Reduced |
| Growth factors | Available and active | Degraded by proteases, trapped or reduced |
| Extracellular matrix | Built and remodelled | Degraded faster than it is made |
| Fibroblasts and keratinocytes | Proliferative, responsive | Many senescent, poorly responsive to growth factors |
| Bacteria | Planktonic, cleared | Biofilm communities, tolerant of antibiotics and host defences |
| Wound surface pH | Becomes acidic as it heals | Often neutral to alkaline |
| Oxygen | Adequate after angiogenesis | Often hypoxic because of the underlying disease |

The central abnormality is **protease imbalance**. Neutrophils and macrophages, kept active by bacteria, biofilm and dead tissue, release matrix metalloproteinases and elastase. These enzymes destroy new matrix, fibronectin and growth factors and their receptors. The fluid of a chronic wound therefore inhibits cell proliferation in the laboratory, whereas acute wound fluid stimulates it. This is why chronic exudate must be managed, and why dead tissue and biofilm, which drive the inflammation, must be removed.

### Biofilm and chronicity

A **biofilm** is a structured community of microorganisms attached to a surface and to each other, embedded in a self-produced matrix of extracellular polymeric substance (polysaccharides, proteins and extracellular DNA). Bacteria in biofilm communicate by quorum sensing, grow slowly, exchange resistance genes and are far more tolerant of antibiotics, antiseptics and phagocytes than free-floating (planktonic) bacteria.

Biofilm is found in most chronic wounds and in few acute wounds; a meta-analysis published in 2017 estimated its prevalence in chronic wounds at about 78%. It cannot be reliably seen with the naked eye, although a shiny, gelatinous film that reforms quickly after cleansing, and a wound that fails to respond to antibiotics, should raise suspicion. Biofilm keeps the wound in the inflammatory phase and explains much of the protease excess.

Laboratory and clinical studies of biofilm maturity, notably by Wolcott and colleagues in 2010, showed that sharp debridement disrupts biofilm and opens a short window, of the order of one to three days, during which the reforming community is more susceptible to antimicrobials before it matures again. This is the biological basis of repeated, maintenance debridement and of the wound hygiene protocol.

### Senescent cells and the non-migratory edge

Fibroblasts from chronic venous and diabetic ulcers show features of **cellular senescence**: reduced proliferation, altered morphology and a diminished response to PDGF and TGF-β. The proportion of senescent fibroblasts correlates with failure to heal.

At the edge of a non-healing ulcer the keratinocytes are often hyperproliferative but **non-migratory**: they pile up to form a thick, hyperkeratotic rim instead of moving across the wound. Studies of non-healing venous ulcer edges have shown abnormal activation of signalling pathways such as nuclear β-catenin and c-myc, which inhibit migration. Where the edge has stopped advancing, the epidermis may roll over the dermal edge to form **epibole**, and the wound bed effectively becomes walled off.

These observations explain the E of TIME: an edge that is senescent, rolled or callused will not advance until it is surgically refreshed, and it may need an external stimulus (a graft, a skin substitute, a growth factor or negative pressure) to restart healing. They also explain why every chronic wound must be biopsied if it fails to progress: a malignant edge also fails to advance.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'content', 5, 'Before TIME: the patient and the cause', 'The single commonest error in wound care is to treat the wound and ignore the patient. TIME prepares the wound bed, but it cannot overcome uncorrected venous hypertension, critical ischaemia, unrelieved pressure, uncontrolled diabetes or malnutrition. Every assessment starts with three questions: what caused this wound, what in this patient is stopping it from healing, and can it heal at all?

### Identify and treat the cause

| Cause | Key assessment | Treatment that must accompany TIME |
|---|---|---|
| Venous hypertension | Clinical signs, ABPI, duplex ultrasound | Compression, elevation, superficial venous surgery or ablation |
| Arterial insufficiency | Pulses, ABPI, toe pressures, duplex or angiography | Revascularisation; no compression if ABPI below 0.5 |
| Neuropathy (diabetes, leprosy) | Monofilament, vibration, foot deformity | Offloading: total contact cast, removable walker, footwear |
| Pressure | Site, position, mobility, support surface | Repositioning, pressure-redistributing mattress, seating |
| Sickle cell disease | Haemoglobin genotype, haemoglobin level | Compression where perfusion allows, treat anaemia, hydroxyurea under haematology |
| Infection (osteomyelitis, Buruli, TB) | Probe to bone, X-ray, culture, PCR | Antimicrobial therapy, sequestrectomy, excision |
| Malignancy | Biopsy of edge and base | Wide excision, staging, oncology |
| Vasculitis, pyoderma gangrenosum | History, autoimmune screen, biopsy | Immunosuppression; avoid aggressive debridement |

The **ankle–brachial pressure index** (ABPI) must be measured before compression is applied to a leg ulcer. A value of 0.8–1.3 generally allows full compression of about 40 mmHg at the ankle; a value of about 0.5–0.8 suggests mixed disease and calls for reduced compression (commonly about 20–30 mmHg) under specialist supervision, although guidelines differ slightly on the lower cut-off (some use 0.6); a value below 0.5 indicates severe ischaemia, prohibits compression and requires urgent vascular referral. A value above 1.3 suggests calcified, incompressible vessels (common in diabetes and renal failure) and is unreliable; toe pressures or duplex are then needed.

### Patient factors that impair healing

- **Nutrition:** protein–energy malnutrition, low albumin as a marker of illness, deficiencies of vitamin C, zinc and iron. Screen with a validated tool (for example MUST) and involve a dietitian. Protein needs in a patient with a large chronic wound are commonly estimated at about 1.25–1.5 g/kg/day.
- **Glycaemic control:** hyperglycaemia impairs neutrophil function, collagen synthesis and angiogenesis; check HbA1c and capillary glucose and optimise treatment.
- **Anaemia and hypoxia:** correct anaemia, treat heart and lung disease, stop smoking (nicotine and carbon monoxide reduce tissue oxygen delivery).
- **Drugs:** systemic corticosteroids, cytotoxic chemotherapy, other immunosuppressants and some biologic agents delay healing.
- **Renal and liver failure, HIV infection and other immunosuppression.**
- **Oedema:** of any cause; it lengthens the diffusion distance for oxygen and nutrients.
- **Pain:** poorly controlled pain raises catecholamines, causes vasoconstriction and reduces adherence to dressings and compression.
- **Psychosocial factors:** poverty, cost of dressings and transport, distance from the clinic, cultural beliefs about wounds, depression, and use of traditional remedies.

### Healability: setting the goal

Sibbald and colleagues, in their 2011 update of wound bed preparation, divided wounds into three groups. This classification decides how TIME is applied.

| Category | Definition | Example | Aim of TIME |
|---|---|---|---|
| Healable | Cause can be corrected and the patient can heal | Venous ulcer with good arterial supply and adherence to compression | Full TIME, including aggressive debridement and edge stimulation |
| Maintenance (non-healing) | Could heal, but the cause cannot currently be corrected (patient or system factors) | Venous ulcer in a patient who cannot tolerate compression | Prevent deterioration, control infection and exudate, conservative debridement |
| Non-healable | Cause cannot be corrected | Ulcer in unreconstructable ischaemia, fungating malignancy, terminal illness | Comfort: control pain, odour, exudate and bleeding; avoid aggressive sharp debridement |

The goal must be agreed with the patient and family and documented. A non-healable wound managed as though it were healable exposes the patient to painful procedures that cannot succeed; a healable wound managed as maintenance condemns the patient to years of dressings.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'content', 6, 'T – Tissue management', '**The problem.** The wound bed contains non-viable tissue (necrotic tissue, eschar, slough, devitalised fat, tendon or bone, foreign material) or deficient tissue (a wound bed that is pale, poorly vascularised or lacking granulation).

**The biology.** Non-viable tissue is a physical barrier to granulation and to keratinocyte migration. It is a culture medium and an attachment surface for bacteria and biofilm, and it releases damage-associated molecular patterns and endotoxin that keep neutrophils and macrophages active, so it perpetuates inflammation and protease excess. Necrotic tissue also hides the true size and depth of the wound and any underlying abscess, sinus, bone or joint, so the wound cannot be accurately assessed until it is debrided. Necrotic tissue at the wound edge mechanically prevents the edge from moving.

**The action.** Debridement, the removal of devitalised, contaminated or foreign material from the wound, and, where tissue is deficient, tissue replacement (grafts, flaps, skin substitutes).

**The outcome.** A viable, well-vascularised wound bed of healthy red granulation tissue, with the full extent of the wound visible.

### Assessing the tissue in the wound bed

Describe the wound bed by tissue type and estimate the percentage of the surface covered by each. The total should add up to 100%.

| Tissue | Appearance | Significance |
|---|---|---|
| Necrotic eschar | Black or brown, dry, hard, leathery | Dead dermis and subcutis; hides depth |
| Slough | Yellow, cream or grey, stringy or adherent, moist | Fibrin, dead cells, bacteria and exudate proteins |
| Healthy granulation | Bright or beefy red, moist, granular, bleeds a little on touch | Viable bed; ready for epithelialisation or graft |
| Unhealthy granulation | Dark red, dusky, friable, bleeds easily, or pale and flat | Suggests infection, biofilm, ischaemia or anaemia |
| Hypergranulation | Raised above the skin surface, soft, shiny | Excess moisture, friction or local infection; blocks the edge; treat the cause, then a foam with light pressure, a topical corticosteroid or silver nitrate cautery |
| Epithelial tissue | Pink or pearly, at edges or as islands | Healing |
| Exposed structures | Tendon, bone, joint capsule, hardware | Needs specialist plan; usually flap cover |

Probe the wound gently with a sterile blunt probe to detect undermining, tunnelling and bone. A positive **probe-to-bone test** in a diabetic foot ulcer strongly suggests osteomyelitis, particularly in a high-prevalence setting, and should prompt plain radiography and, where needed, bone biopsy or MRI.

Distinguish slough from tendon and fascia: slough wipes or lifts away and is amorphous; tendon is white, glistening and fibrous with a longitudinal grain and must be preserved. Distinguish dry eschar on an ischaemic foot (leave it until perfusion is known) from wet, boggy necrosis with infection (an emergency).

### Methods of debridement

| Method | How it works | Main indications | Contraindications and cautions |
|---|---|---|---|
| Surgical (in theatre) | Excision to bleeding viable tissue under anaesthesia | Extensive necrosis, wet gangrene, necrotising infection, abscess, osteomyelitis | Unreconstructed critical ischaemia (debride after or with revascularisation); patient unfit for anaesthesia |
| Conservative sharp | Scalpel, scissors, curette at the bedside, above viable tissue | Adherent slough or necrosis in a perfused wound; maintenance debridement | Bleeding disorders, anticoagulation, ischaemia, pyoderma gangrenosum, untrained operator |
| Autolytic | Moist dressings let endogenous enzymes and macrophages liquefy dead tissue | Small amounts of slough, painful wounds, patients unfit for sharp debridement | Infected wounds; heavily exuding wounds; slow (days to weeks); maceration risk |
| Enzymatic | Topical collagenase or other proteolytic agents | Adherent slough when sharp debridement is unavailable | Cost and availability; some agents inactivated by silver and iodine |
| Mechanical | Irrigation, monofilament debridement pads, wet-to-dry gauze | Loose slough and debris; irrigation for all wounds | Wet-to-dry gauze is non-selective, painful and removes new tissue; no longer recommended routinely |
| Biological (larval) | Sterile Lucilia sericata larvae secrete proteolytic enzymes and ingest dead tissue | Sloughy wounds, including some with poor perfusion | Availability, patient acceptance, wounds near major vessels or body cavities |
| Hydrosurgical | High-pressure saline jet cuts and aspirates tissue | Burns, large sloughy wounds | Cost, aerosol, need for theatre or trained staff |
| Ultrasonic | Low-frequency ultrasound fragments slough and disrupts biofilm | Painful sloughy wounds | Availability, cost |

**Selection** depends on the amount and type of non-viable tissue, the perfusion of the limb, pain, bleeding risk, the skills available, the setting and the goal of care. In practice methods are often combined: surgical debridement first, then maintenance sharp or mechanical debridement at each dressing change, with autolytic dressings between.

### Principles of surgical and sharp debridement

1. Confirm perfusion first. In a leg or foot wound, palpate pulses and measure ABPI or toe pressures; if critical ischaemia is present, involve vascular surgery before excising dry eschar.
2. Obtain consent, including the possibility that the wound will look larger afterwards, and explain why.
3. Provide analgesia: systemic analgesia, local infiltration, regional block or general anaesthesia. For bedside debridement a topical anaesthetic such as lidocaine–prilocaine 5% cream applied under occlusion for about 30–60 minutes is commonly used.
4. Debride from the centre towards the edges, removing all non-viable tissue to punctate bleeding, while preserving tendon, nerve, vessels and viable skin.
5. Take deep tissue specimens for culture after cleansing, and bone for culture and histology when osteomyelitis is suspected.
6. Achieve haemostasis with pressure, adrenaline-soaked gauze, diathermy or ligation, and a haemostatic alginate.
7. Remove foreign material such as gravel, sutures, sequestra and traditional applications.
8. Plan the next step: maintenance debridement, NPWT, or closure. A wound debrided to healthy tissue in theatre may need a second look within 48 hours, especially after necrotising infection or a heavily contaminated open fracture.

Debridement is not a single event. Chronic wounds produce slough and biofilm continuously, so maintenance debridement at every dressing change, within the competence of the person doing it, is part of T.

### When not to debride, and deficient tissue

Debridement can do harm. The main situations in which aggressive debridement should be withheld or modified are:

- **Dry, stable eschar on an ischaemic limb:** it acts as a natural biological dressing; debriding it without revascularisation creates a larger, non-healing, infected wound. Keep it dry and clean with an antiseptic paint until perfusion has been assessed and improved. If it becomes wet, fluctuant or surrounded by spreading erythema, it must be debrided urgently.
- **Pyoderma gangrenosum and other inflammatory ulcers:** pathergy means that sharp debridement enlarges the ulcer. Gentle autolytic debridement and systemic immunosuppression are used instead.
- **Suspected malignancy:** biopsy first; do not simply debride and dress a malignant ulcer.
- **Bleeding risk:** coagulopathy, thrombocytopenia, anticoagulation; debride in theatre with haemostatic support or use non-surgical methods.
- **Non-healable or palliative wounds:** debride only to control odour, infection or bleeding.
- **Heel eschar in a patient with poor perfusion:** heel pressure ulcers with dry stable eschar are generally left intact and offloaded.

**Deficient tissue** (a pale, flat, poorly vascular bed, or exposed tendon or bone) needs tissue to be brought in rather than removed: negative pressure wound therapy to stimulate granulation, dermal substitutes, local or free flaps for exposed bone, tendon, joints and hardware, and correction of the cause of poor perfusion.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'content', 7, 'I – Infection and inflammation control', '**The problem.** A high bacterial burden, biofilm, local or spreading infection, or prolonged inflammation from a non-infective cause.

**The biology.** Bacteria and their products (endotoxin, exotoxins, proteases) and biofilm keep the wound in the inflammatory phase. Neutrophils and macrophages release reactive oxygen species and proteases that degrade matrix and growth factors; bacteria compete with host cells for oxygen and nutrients; endotoxin impairs fibroblast function and collagen deposition. The wound stalls, enlarges or breaks down, and infection may spread to cause cellulitis, abscess, osteomyelitis, sepsis or limb loss. Non-infective inflammation, as in vasculitis and pyoderma gangrenosum, produces the same final common pathway of tissue destruction.

**The action.** Cleansing and debridement to reduce bioburden and disrupt biofilm, topical antiseptics or antimicrobial dressings for local infection, systemic antibiotics for spreading or systemic infection and osteomyelitis, and specific therapy for non-infective inflammation.

**The outcome.** Bacterial balance (a bioburden the host can manage), resolution of the signs of infection, and a reduced inflammatory state allowing granulation and epithelialisation.

### The infection continuum

All chronic wounds contain microorganisms. The question is not whether bacteria are present but whether they are harming the host. The International Wound Infection Institute (IWII) describes a continuum.

| Stage | Definition | Clinical picture | Management |
|---|---|---|---|
| Contamination | Non-replicating organisms on the surface | No host reaction | Cleansing |
| Colonisation | Replicating organisms without host injury | Healing proceeds normally | Cleansing, debridement as needed; no antimicrobials |
| Local infection (covert) | Organisms invade and harm the host locally; subtle signs | Delayed healing, friable bleeding granulation, pocketing, odour, increased pain or exudate | Antiseptic cleansing, debridement, topical antimicrobials |
| Local infection (overt) | Classical signs within the wound and immediate periwound | Erythema, warmth, swelling, purulence, new breakdown | As above; consider systemic antibiotics |
| Spreading infection | Infection beyond the wound margin | Spreading erythema (cellulitis), lymphangitis, crepitus, extension into deep tissues | Systemic antibiotics, debridement, topical antiseptics |
| Systemic infection | Infection with a systemic response | Fever, tachycardia, hypotension, confusion, sepsis | Resuscitation, IV antibiotics, urgent surgical source control |

**Biofilm** spans the continuum; it may be present in a wound that shows only covert signs, and it is suspected in any wound that fails to heal despite optimal care or responds to antibiotics only transiently.

The old quantitative threshold of more than 10⁵ colony-forming units per gram of tissue, derived from studies of wound closure and graft take, is still quoted in examinations; it is a useful reminder that graft failure follows heavy bacterial burden, particularly with beta-haemolytic streptococci, which can destroy a graft at much lower counts. In practice infection is a clinical diagnosis.

### Recognising infection: NERDS and STONEES

Sibbald and colleagues proposed two mnemonics that separate superficial critical colonisation or local infection from deep and surrounding infection.

| NERDS (superficial; treat topically) | STONEES (deep or surrounding; treat systemically) |
|---|---|
| Non-healing wound | Size bigger |
| Exudate increased | Temperature raised (periwound, measured or felt) |
| Red, friable granulation that bleeds easily | Os: probes to or exposes bone |
| Debris (yellow or black necrotic tissue) | New areas of breakdown or satellite lesions |
| Smell (unpleasant odour) | Exudate increased |
| | Erythema and/or oedema extending beyond the wound edge (cellulitis) |
| | Smell |

Three or more NERDS signs suggest superficial bacterial damage, managed with cleansing, debridement and topical antimicrobials. Three or more STONEES signs suggest deep or surrounding infection that needs systemic antibiotics as well. Signs may be blunted in the immunosuppressed, the diabetic, the malnourished, the elderly and the ischaemic, in whom pain, increased exudate or simple failure to heal may be the only clue.

**Diabetic foot infection** is classified by the IWGDF/IDSA system as uninfected, mild (skin and subcutaneous tissue, erythema up to 2 cm), moderate (erythema over 2 cm or deeper structures, no systemic signs), or severe (with systemic inflammatory response); osteomyelitis is recorded separately. The grade decides the route of antibiotics and the need for admission and surgery.

### Wound sampling and its interpretation

Swabbing every wound is wasteful and misleading, because every chronic wound grows bacteria. Take a sample only when there are clinical signs of infection or the wound is deteriorating, and treat the patient, not the swab result.

- **Deep tissue biopsy** (after cleansing and debridement) is the most reliable sample.
- **Bone biopsy** (percutaneous or at surgery) for suspected osteomyelitis, sent for culture and histology.
- **Swab by the Levine technique** if tissue cannot be obtained: cleanse the wound with saline, remove slough, then rotate the swab over a 1 cm² area of viable tissue with enough pressure to express fluid. Do not swab pus, slough or dry eschar.
- **Blood cultures** if there are systemic signs.
- **Special tests** when a specific infection is suspected: IS2404 PCR for Buruli ulcer, GeneXpert and mycobacterial culture for tuberculosis, fungal culture and histology for mycetoma or deep mycoses.

Interpretation: a heavy growth of Staphylococcus aureus or beta-haemolytic streptococci in a clinically infected wound is significant; a mixed growth of skin flora or coliforms from a superficial swab of a clean-looking wound usually is not. Pseudomonas aeruginosa causes green exudate and a characteristic sweet odour and often signals biofilm; it is common in moist, long-standing wounds and in burns.

### Cleansing, antiseptics and antimicrobial dressings

**Cleansing** at every dressing change removes loose debris, exudate and planktonic bacteria. Normal saline or potable (drinkable) tap water are acceptable for most chronic wounds; Cochrane reviews have found no evidence that tap water increases infection compared with saline. Antiseptic cleansing solutions containing surfactants (for example PHMB with betaine, or hypochlorous acid and super-oxidised solutions) are used when biofilm or infection is suspected. Clean the periwound skin as well, out to about 10–20 cm, removing scale and dead skin.

| Agent | Forms | Mode of action and uses | Cautions |
|---|---|---|---|
| Iodine (povidone-iodine, cadexomer iodine) | Solution, ointment, cadexomer paste or powder | Broad spectrum, active against biofilm; cadexomer absorbs exudate and releases iodine slowly | Thyroid disease, pregnancy and lactation, neonates, iodine allergy, large wounds (absorption) |
| Silver | Alginates, foams, hydrofibres, silver sulfadiazine 1% cream | Silver ions bind bacterial membranes, enzymes and DNA; broad spectrum | Cost; avoid prolonged use without review; silver sulfadiazine forms a pseudoeschar |
| Medical-grade honey | Gels, impregnated dressings | Osmotic, low pH, hydrogen peroxide (and methylglyoxal in Leptospermum honey); antibacterial and desloughing | Use sterile medical-grade products; may sting; monitor glucose in diabetes in very large wounds |
| PHMB (polyhexanide) | Solutions, gels, impregnated gauze and foam | Disrupts bacterial membranes; low toxicity; often combined with betaine | Rare hypersensitivity |
| Hypochlorous acid and sodium hypochlorite | Super-oxidised solutions; dilute hypochlorite (Dakin''s) | Rapid broad-spectrum killing | Dilute hypochlorite is cytotoxic at higher strengths; use only short-term |
| Acetic acid | 1–5% solution | Lowers pH; effective against Pseudomonas | Stinging; short courses |
| Octenidine | Solutions, gels | Broad spectrum, low toxicity | Avoid instillation into deep cavities under pressure |
| Dialkylcarbamoyl chloride (DACC) | Coated dressings | Binds bacteria hydrophobically; no active agent released | Do not combine with creams that coat the surface |

**The two-week challenge.** International consensus on the use of antimicrobial dressings (notably for silver, 2012) recommends a trial of about two weeks. If the wound improves and the signs of infection resolve, stop the antimicrobial and return to a standard dressing. If there is improvement but signs persist, continue with review. If there is no improvement, reassess the patient and the cause, and consider a different antimicrobial or systemic therapy. Antimicrobial dressings are not intended for indefinite use.

### Systemic antibiotics and non-infective inflammation

Systemic antibiotics are indicated for **spreading infection, systemic infection, osteomyelitis**, infection in an immunocompromised host or around an exposed prosthesis, and for **moderate or severe diabetic foot infection**. They are not indicated for colonisation or for a positive swab from a clinically uninfected wound; inappropriate use drives resistance, causes adverse effects and does nothing to biofilm.

Principles:

- Start empirically according to the likely organism, severity and the local antibiogram, then narrow the spectrum according to tissue culture results.
- Gram-positive cocci (Staphylococcus aureus, streptococci) dominate acute and mild infections; chronic, previously treated and diabetic wounds are often polymicrobial with Gram-negative bacilli and anaerobes.
- For uncomplicated cellulitis around a wound, flucloxacillin (for example 500 mg–1 g orally every 6 hours) is a standard choice where MRSA is not suspected; clindamycin or a macrolide in penicillin allergy. Antibiotic choices and doses for severe and diabetic foot infection differ between guidelines and must follow local protocol.
- Duration: about 1–2 weeks for most soft tissue infections; longer (often about 6 weeks) for osteomyelitis treated without complete resection of infected bone.
- **Source control is surgical.** Antibiotics cannot sterilise an abscess, wet gangrene or necrotising infection; these need urgent debridement.

**Non-infective inflammation** is part of the I of TIME, which is why the letter is often written as infection and inflammation. Pyoderma gangrenosum, vasculitic ulcers, rheumatoid ulcers and some ulcers of connective tissue disease need systemic corticosteroids or other immunosuppression under specialist care, and wound management that avoids trauma. Topical corticosteroids are used on the hypergranulation tissue and inflamed edge of some wounds, and on venous eczema around an ulcer.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'content', 8, 'M – Moisture balance', '**The problem.** A wound that is too dry (desiccation) or too wet (excess exudate with maceration of the edge and periwound skin).

**The biology.** Keratinocytes migrate across a moist, viable surface. In a dry wound a scab forms and the epithelium must burrow beneath it through the deeper, viable dermis, which is slower; desiccation also kills superficial cells and deepens the wound. Winter demonstrated in 1962, in partial-thickness wounds in domestic pigs, that wounds kept moist under a polythene film epithelialised about twice as fast as wounds left exposed to the air. A moist environment also retains growth factors and cytokines at the wound surface, supports autolytic debridement and reduces pain.

Too much moisture is equally harmful. Exudate from a chronic wound is rich in proteases (MMPs and elastase) and inflammatory cytokines. When it pools in the wound or leaks onto the skin, it degrades new matrix and growth factors, macerates the edge so that it turns white, soft and wrinkled, erodes the periwound skin (moisture-associated skin damage), and spreads the wound. Excess exudate also leaks through dressings, soils clothing, smells and damages quality of life, and frequent dressing changes cool the wound and disturb healing.

**The action.** Hydrate the dry wound, absorb or remove fluid from the wet wound, protect the periwound skin, and above all treat the cause of excess exudate.

**The outcome.** A moist, but not wet, wound bed with healthy, intact periwound skin, and dressings that need changing no more often than their design intends.

### Assessing exudate and periwound skin

Record the amount, type, colour, consistency and odour of exudate, the state of the periwound skin, and how often the dressing is saturated.

| Exudate type | Appearance | Usual meaning |
|---|---|---|
| Serous | Clear, amber, thin | Normal in inflammation; high volume in venous and lymphatic oedema |
| Serosanguinous | Pink, thin | Small capillary damage; common after debridement |
| Sanguinous (haemoserous) | Red | Trauma to granulation tissue; friable infected granulation; malignancy |
| Fibrinous | Cloudy, with strands | Inflammation, fibrin |
| Purulent | Thick, yellow, grey or green, often malodorous | Infection; green with sweet odour suggests Pseudomonas |
| Seropurulent | Cloudy, yellow or tan | Impending or early infection |

A practical grading of amount is **none, scant (low), moderate or copious (high)**, judged by how much of the dressing is wet at change and how often it must be changed. A sudden increase in exudate is a sign of infection or of an untreated cause such as worsening oedema.

**Periwound skin:** maceration (white, soggy, wrinkled skin at the edge) indicates excess moisture; excoriation and erythema of the surrounding skin suggest irritant dermatitis from exudate or adhesive trauma; scaling, itching and eczema around a venous ulcer suggest venous (stasis) dermatitis or contact allergy to a dressing or topical agent. Dryness and fissuring of the surrounding skin are common in neuropathic feet.

### Dressing classes and their uses

| Dressing class | Moisture action | Best for | Avoid or caution |
|---|---|---|---|
| Hydrogels | Donate moisture | Dry wounds, dry slough and eschar (autolysis), painful dry wounds | Heavily exuding wounds; maceration |
| Hydrocolloids | Retain moisture, mild absorption, occlusive | Low-exudate wounds, autolysis, pressure injury on low-risk sites | Infected wounds, heavy exudate, fragile skin, ischaemic wounds |
| Films (semipermeable) | Retain moisture; allow vapour exchange | Superficial wounds, secondary dressing, donor sites | Exuding wounds, fragile skin |
| Alginates | Absorb exudate, form a gel; haemostatic | Moderate to heavy exudate, cavities, after sharp debridement | Dry wounds (adhere and dry the bed) |
| Hydrofibres (carboxymethylcellulose) | Absorb and lock exudate vertically, limit lateral spread | Moderate to heavy exudate, protect edges from maceration | Dry wounds |
| Foams | Absorb, insulate, cushion | Moderate to heavy exudate, under compression, over prominences | Dry wounds |
| Superabsorbent polymers | Absorb and retain large volumes | Copious exudate, lymphorrhoea | Dry wounds |
| Non-adherent contact layers (silicone, paraffin gauze) | Protect bed; let exudate pass to secondary dressing | Fragile granulation, skin grafts, donor sites, painful wounds | Paraffin gauze may dry and adhere if not changed |
| Negative pressure wound therapy | Removes exudate, reduces oedema, contracts wound | Large exuding wounds, cavity wounds, graft fixation | See NPWT subsection |

No single dressing class has been proven superior for healing chronic wounds; dressings are chosen for the moisture state, the depth, the bioburden, the periwound skin, pain, the frequency of change that is practical, and cost. The dressing must be changed as the wound changes: a hydrogel used on a dry sloughy wound becomes inappropriate once the wound starts to exude.

### Treating the cause of excess exudate

Dressings manage exudate; they do not stop it. Persistent copious exudate usually has a cause that must be treated:

- **Venous hypertension and oedema:** compression therapy (multilayer bandage systems or two-layer kits, inelastic short-stretch bandages, or compression hosiery once healed) after ABPI confirms adequate perfusion, together with leg elevation and calf muscle exercise. Compression is the single most effective treatment for venous ulcer exudate and for healing.
- **Lymphoedema:** compression, manual lymphatic drainage, skin care.
- **Infection or biofilm:** I of TIME.
- **Systemic causes:** heart failure, hypoalbuminaemia, renal failure and liver disease all increase oedema and exudate.
- **Dependency:** patients who sit with legs down all day, or who sleep in a chair because of breathlessness or habit; advise elevation above the level of the heart for periods during the day.
- **Malignancy:** fungating wounds produce heavy, malodorous exudate; palliative management with absorbent dressings, charcoal layers and topical metronidazole for odour.

### Negative pressure wound therapy

**Negative pressure wound therapy** (NPWT) applies sub-atmospheric pressure to the wound through a foam or gauze filler under an occlusive film connected to a suction source and canister. A commonly used setting is about −125 mmHg continuous, with lower pressures (about −80 mmHg) or intermittent modes used for painful, ischaemic or fragile wounds.

**Mechanisms:** removal of exudate and proteases, reduction of interstitial oedema, macrodeformation (drawing the wound edges together), microdeformation of cells that stimulates proliferation and angiogenesis, increased local blood flow at the margins, and a closed, moist environment.

**Indications:** large or deep exuding wounds, open abdomen (with specialised systems), traumatic wounds and open fractures awaiting cover, diabetic foot wounds after debridement and amputation, pressure injuries after debridement, sternal and other dehisced surgical wounds, fixation of skin grafts, and closed incision management in high-risk surgery.

**Contraindications:** untreated osteomyelitis, malignancy in the wound, necrotic tissue with eschar not debrided, exposed blood vessels, anastomoses, organs or nerves without a protective layer, non-enteric unexplored fistulae. **Cautions:** active bleeding or anticoagulation, difficult haemostasis, wounds near major vessels, and ischaemic limbs.

Improvised NPWT systems built from sterile foam or gauze, a perforated drain tube, adhesive film and wall or portable suction have been reported from several Nigerian and other low-resource centres where commercial devices are unaffordable. They need meticulous seal checks and a regulated, monitored pressure source, because an unmonitored leak means no therapy and an uncontrolled high-pressure source can cause bleeding and tissue injury.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'content', 9, 'E – Epithelial (edge) advancement', '**The problem.** The wound edge is not advancing: it is static, thickened, callused, rolled under (epibole), undermined, macerated, or the wound has stopped shrinking despite correction of T, I and M.

**The biology.** Healing ends with re-epithelialisation: keratinocytes at the edge and in adnexal remnants loosen their attachments, migrate across the provisional matrix, proliferate behind the migrating front and re-establish the basement membrane. Migration needs a moist, viable, matrix-rich surface, intact signalling, and cells that are capable of responding. In chronic wounds the edge keratinocytes may be non-migratory and hyperproliferative, the fibroblasts senescent and unresponsive to growth factors, and the matrix degraded by proteases. The edge may roll over so that the epidermis covers the cut dermal margin, after which migration effectively stops. Undermining means that the visible edge is unsupported by underlying tissue.

**The action.** Reassess the whole cycle and the cause; refashion the edge; biopsy a static or abnormal edge; consider adjunctive and advanced therapies; and consider surgical closure.

**The outcome.** An advancing, flat, pink epithelial edge, a measurably shrinking wound, and eventually complete epithelialisation or successful closure.

### Assessing the edge

| Edge feature | Description | Usual meaning and action |
|---|---|---|
| Flat, attached, pink, advancing | Edge merges with wound bed; epithelial rim visible | Healing; continue current plan |
| Rolled (epibole) | Epidermis curled over the dermal edge, smooth and rounded | Stalled; excise or curette the rolled edge |
| Hyperkeratotic or callused | Thick, white or yellow rim, especially on the plantar foot | Neuropathic pressure; pare callus, offload |
| Macerated | White, soft, wrinkled | Excess moisture; improve absorption, protect skin |
| Undermined | Edge overhangs a cavity; probe passes beneath | Shear, infection or tunnelling; debride or deroof, fill cavity |
| Punched out | Sharp, vertical edge | Arterial ulcer or vasculitis; check perfusion |
| Sloping | Shelving, bluish edge | Healing venous or traumatic ulcer |
| Raised, everted, pearly or nodular | Edge rolled outward or beaded | Suspect malignancy (squamous cell carcinoma, basal cell carcinoma); biopsy |
| Violaceous, undermined, rapidly enlarging, very painful | Purple overhanging edge | Pyoderma gangrenosum; biopsy and avoid sharp debridement |

Any ulcer edge that is raised, everted, nodular, bleeding easily or rolled outwards, and any wound that fails to progress after about 12 weeks of correct treatment, should be biopsied to exclude malignancy. In Nigerian practice, Marjolin''s ulcer (squamous cell carcinoma arising in a chronic ulcer or burn scar) is a well-recognised and often late-presenting cause of a non-healing wound.

### Measuring progress: the 4-week rule

The E of TIME depends on measurement. Without measurement the clinician cannot tell whether the edge is advancing.

**Methods:**
- **Length by width** of the greatest dimensions at right angles: simple, but overestimates area by about a quarter to a half because wounds are not rectangular.
- **Tracing** on sterile acetate film and counting squares or calculating area: more accurate; the tracings form a record.
- **Standardised photography** with a ruler and the patient identifier in the frame, at the same distance and angle at each visit.
- **Digital planimetry** and smartphone applications where available.
- **Depth** with a sterile probe at the deepest point, and the extent of undermining and tunnelling using the clock face (12 o''clock towards the head).

**Percentage area reduction (PAR)** = (initial area minus current area) divided by initial area, multiplied by 100.

Prospective studies of diabetic foot ulcers (Sheehan and colleagues, 2003) and of venous ulcers showed that the percentage reduction in area over the first four weeks of good care is a strong predictor of healing by twelve weeks. A reduction of less than about **40–50% over four weeks** identifies a wound that is unlikely to heal with the current plan. At that point the clinician should reassess the diagnosis, the cause, adherence (compression, offloading), the patient factors and each letter of TIME, and consider biopsy and advanced or surgical therapies, rather than continuing the same dressing for months.

### Edge refashioning and surgical closure

**Refashioning the edge** is the simplest edge therapy. Using a scalpel or curette, the clinician excises rolled, callused, devitalised or macerated edge tissue back to a bleeding, healthy margin, deroofs undermining, and removes hyperkeratosis from the surrounding skin. This converts a stalled chronic edge into a fresh acute edge and is one of the four steps of the wound hygiene protocol. Callus around a neuropathic ulcer must be pared regularly, because callus raises plantar pressure and hides undermining and haematoma.

**Surgical closure** should be considered as soon as the wound bed is prepared, instead of waiting for slow secondary healing:

| Technique | Indication | Requirement |
|---|---|---|
| Delayed primary closure | Clean wounds after contamination is controlled | Tension-free approximation |
| Split-thickness skin graft | Large granulating wounds with healthy bed | Vascular bed, low bacterial burden, no exposed bare bone or tendon without paratenon |
| Pinch or punch grafts | Small chronic ulcers (for example venous) | Simple, can be done under local anaesthesia |
| Meshed graft | Exuding wounds; large areas | Allows drainage and expansion |
| Local flap | Exposed bone, tendon, joint; pressure injuries | Healthy local tissue, control of cause (pressure) |
| Regional or free flap | Large defects with exposed structures | Specialist plastic surgery, adequate recipient vessels |

Skin graft take requires a well-vascularised bed, absence of beta-haemolytic streptococci and heavy bacterial load, haemostasis, immobilisation (a tie-over bolster or NPWT), and correction of oedema. A graft placed on a wound that has not been prepared by TIME will fail.

### Adjunctive and advanced therapies

When a well-prepared wound with a corrected cause still fails to progress, adjunctive therapies may restart healing. Their evidence varies and most are expensive and scarcely available in Nigeria, so they are reserved for selected cases.

| Therapy | Rationale | Evidence and use |
|---|---|---|
| Topical growth factors | Replace degraded factors; recombinant PDGF-BB (becaplermin) gel | Evidence for neuropathic diabetic foot ulcers; cost and availability limit use |
| Platelet-rich plasma and autologous platelet gels | Concentrated autologous growth factors | Mixed evidence; feasible locally with a centrifuge |
| Skin substitutes and dermal matrices | Acellular or cellular scaffolds and living cells | Evidence in diabetic and venous ulcers; expensive |
| Cultured epidermal autografts | Keratinocyte sheets | Burns; specialist centres |
| NPWT | Macro- and microdeformation, granulation | Diabetic foot and complex wounds |
| Electrical stimulation | Mimics endogenous wound currents, galvanotaxis of cells | Some evidence in pressure and venous ulcers |
| Hyperbaric oxygen therapy | Raises tissue oxygen, supports angiogenesis and leucocyte killing | Selected ischaemic diabetic foot ulcers; trial results conflict; limited availability |
| Topical oxygen | Local oxygen delivery | Emerging evidence in diabetic foot ulcers |
| Protease-modulating matrices | Bind and inactivate excess MMPs | Used in stalled wounds; evidence modest |
| Low-frequency ultrasound | Debridement, biofilm disruption, stimulation | Adjunct in venous and diabetic wounds |

Advanced therapies should never be used to bypass T, I and M or treatment of the cause: a growth factor applied to a sloughy, infected, wet wound under uncorrected venous hypertension will simply be degraded.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'content', 10, 'The TIME clinical decision support tool', 'TIME was originally a framework for thinking about the wound bed. Over time it became clear that clinicians, particularly non-specialists, were using TIME mainly to choose dressings and were neglecting the patient, the cause and the evaluation of outcome. In 2019 Moore and colleagues, on behalf of an international group, published an updated **TIME clinical decision support tool** (TIME CDST) in the Journal of Wound Care, designed to embed TIME in a holistic, structured pathway that generalists can follow. The tool is built on five steps, remembered as **ABCDE**.

### The ABCDE steps of the TIME CDST

| Step | Meaning | What it includes |
|---|---|---|
| A | Assess the patient, their wellbeing and their wound | History, comorbidities, medication, nutrition, pain, psychosocial factors, cause and duration of the wound, wound measurements |
| B | Bring in a multidisciplinary team and informal carers | Referral to vascular, diabetic, plastic surgery, tissue viability, dietetic and podiatry services; involve the patient and family to promote holistic patient care |
| C | Control and treat the underlying barriers | Compression, offloading, revascularisation, glycaemic control, nutrition, management of comorbidities |
| D | Decide on appropriate treatment | Apply TIME to the wound bed and periwound skin: T, I, M and E, choosing interventions and dressings |
| E | Evaluate and reassess the treatment and goals | Set a date for review, measure progress, and change the plan if the wound is not improving |

The A, B and C steps all come before D. In other words, the TIME letters themselves are only the fourth of five steps; the CDST makes the point that assessment of the patient, team working and treatment of the cause are as important as the dressing.

### Using the tool at the bedside

A practical sequence derived from the CDST, suitable for a ward round or a dressing clinic, is:

1. Confirm the diagnosis and cause of the wound, and ask whether it is healable, maintenance or non-healable.
2. Record patient factors that need correcting today: blood glucose, haemoglobin, nutrition, pain, oedema, smoking, drugs.
3. Decide who else must be involved and refer.
4. Treat the cause: compression, offloading, revascularisation, pressure relief.
5. Work through T, I, M and E, and record the dominant barrier at this visit.
6. Choose one intervention for each barrier present and record the expected outcome.
7. Protect the periwound skin.
8. Measure the wound and set the review date, usually about two weeks for a change of dressing strategy and four weeks for the percentage area reduction check.
9. At review, evaluate against the goal and either continue, step down (for example stop an antimicrobial), or step up (biopsy, refer, advanced therapy, surgery).

The CDST is deliberately simple, so that it can be laminated on a dressing trolley or built into an electronic record. At UNTH it maps directly onto the wound assessment chart: tissue types and percentages (T), infection signs (I), exudate and periwound skin (M), edge and measurements (E), and the plan and review date (Evaluate).'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'content', 11, 'Extensions of TIME: TIMERS, DIME and wound hygiene', 'Since 2003 several groups have extended or adapted TIME. Examiners expect a candidate to name them and to state what each adds. None replaces the four core principles; each reinforces a part of the framework that was being neglected in practice.

### TIMERS

**TIMERS** was proposed by Atkin and colleagues in 2019, in a Journal of Wound Care supplement titled "Implementing TIMERS: the race against hard-to-heal wounds". It keeps the four TIME letters and adds two:

- **R: Regeneration and repair of tissue.** When a wound is not progressing after the TIME barriers have been addressed (commonly judged at about four weeks), consider therapies that actively stimulate repair: skin substitutes, growth factors, platelet-rich plasma, NPWT, electrical stimulation, oxygen therapies, and surgical closure.
- **S: Social and patient-related factors.** Patient understanding, adherence, pain, quality of life, psychological wellbeing, social support, finances and access to care. These determine whether any plan is actually carried out.

In Nigeria the S of TIMERS often decides the outcome: a patient who cannot afford dressings or transport to the clinic, or who has been told that a wound is spiritual in origin, will not adhere to compression or offloading however good the plan. Discussing cost, involving the family and teaching home care are therefore clinical interventions in their own right.

### DIME and healability

**DIME** was described by Sibbald and colleagues in their 2011 update of wound bed preparation. It replaces T with **D for Debridement**, keeping Infection or inflammation, Moisture and Edge. Its principal contribution was not the change of letter but the explicit link to **healability**: before applying DIME, the clinician decides whether the wound is healable, maintenance or non-healable, and the intensity of each letter is adjusted.

| DIME letter | Healable wound | Maintenance or non-healable wound |
|---|---|---|
| D | Active sharp or surgical debridement to bleeding tissue | Conservative removal of slough only; avoid sharp debridement in ischaemia |
| I | Topical and systemic treatment as needed | Topical antiseptics to reduce bacterial burden and odour; povidone-iodine paint for dry stable eschar |
| M | Moist interactive dressings | Moisture reduction and odour control are often preferred |
| E | Edge stimulation, advanced therapies, grafts | Not a priority; aim is comfort and stability |

### Wound hygiene

The **wound hygiene** consensus (Murphy and colleagues, 2020) is an anti-biofilm strategy built on the observation that biofilm reforms quickly after it is disrupted. It recommends four actions at every dressing change, for every hard-to-heal wound, from the first presentation:

1. **Cleanse** the wound bed and the periwound skin, using an antiseptic surfactant solution where biofilm or infection is suspected.
2. **Debride** the wound bed, removing slough, debris and suspected biofilm by whatever method is safely available.
3. **Refashion the edges**, removing dead, callused or rolled skin so that the edge can advance.
4. **Dress** the wound with an appropriate dressing, often an antimicrobial dressing where infection or biofilm is suspected.

Wound hygiene is in effect T, I and E carried out in a routine, repeated way at every change, rather than reserved for a specialist. A later consensus (2022) extended it with a step-up and step-down approach to antimicrobials and guidance on when to escalate.

### Comparison of the frameworks

| Framework | Year | Focus | Distinctive feature |
|---|---|---|---|
| TIME | 2003 | Wound bed barriers | Links molecular abnormalities to bedside actions |
| Extended TIME (Leaper) | 2012 | Ten-year evidence review | Biofilm, holistic assessment, TIME reaffirmed |
| DIME | 2011 | Wound bed in context of healability | Debridement intensity adjusted to whether the wound can heal |
| TIME CDST | 2019 | Whole patient pathway | ABCDE: assess, bring in team, control cause, decide, evaluate |
| TIMERS | 2019 | Hard-to-heal wounds | Adds Regeneration/repair and Social factors |
| Wound hygiene | 2020 | Biofilm | Cleanse, debride, refashion edges, dress at every change |

In an examination answer, describe TIME fully, then state that it has been extended by TIMERS and incorporated into the TIME CDST, that DIME emphasises healability, and that wound hygiene operationalises the anti-biofilm parts of T, I and E.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'content', 12, 'TIME applied to common chronic wounds', 'TIME is universal, but its emphasis changes with the cause of the wound. The table below summarises how each letter is applied to the wounds most often seen on the plastic surgery, general surgery and medical wards at UNTH.

### Emphasis of TIME by wound type

| Wound | Treat the cause | T | I | M | E |
|---|---|---|---|---|---|
| Venous leg ulcer | Compression after ABPI; venous surgery | Sharp or autolytic removal of slough | Treat cellulitis; topical antimicrobial for local infection | Often heavy exudate; absorbent dressings under compression | Refashion edge; pinch or split-skin graft; compression hosiery after healing |
| Diabetic foot ulcer | Offloading, glycaemic control, revascularisation | Aggressive sharp debridement of callus and necrosis if perfused | IWGDF/IDSA grading; probe to bone; tissue or bone culture | Moist, avoid maceration between toes | Pare callus every 1–2 weeks; PAR at 4 weeks; NPWT; grafts and flaps |
| Arterial ulcer | Revascularisation first | Leave dry stable eschar until revascularised | Low threshold for systemic antibiotics | Keep dry eschar dry; avoid occlusion | Healing depends on perfusion |
| Pressure injury | Repositioning, support surface, nutrition | Surgical debridement of necrosis except stable heel eschar | Osteomyelitis under sacral and ischial ulcers | Absorbent dressings; NPWT for cavities | Flap reconstruction for deep ulcers in suitable patients |
| Sickle cell ulcer | Treat anaemia; haematology; compression if perfused | Gentle debridement; very painful | Topical antiseptics | Moist dressings | Grafts often fail; recurrence common |
| Burn wound | Resuscitation, nutrition | Early excision of deep burns | Topical antimicrobials (silver sulfadiazine, honey) | Moist environment for partial-thickness | Grafting of deep burns; scar management |
| Malignant or fungating wound | Oncological treatment | Minimal; avoid bleeding | Topical metronidazole for odour | Absorbent, odour-controlling dressings | Not the goal; palliative |

### Wounds where TIME must be modified

- **Pyoderma gangrenosum:** sharp debridement causes pathergy. Control inflammation (I) with systemic corticosteroids or other immunosuppression; use gentle autolytic debridement and non-adherent dressings.
- **Ischaemic wounds:** T is postponed until perfusion is restored; M means keeping dry eschar dry; I is aggressive because infection in an ischaemic limb progresses rapidly.
- **Buruli ulcer:** the cause is Mycobacterium ulcerans; WHO-recommended combination antibiotic therapy for eight weeks is the primary treatment, with surgical debridement and grafting reserved for selected lesions; TIME then guides wound care alongside physiotherapy to prevent contractures.
- **Marjolin''s ulcer and other malignant ulcers:** biopsy, then wide excision with appropriate margins and reconstruction; TIME is not a substitute.
- **Radiation ulcers:** poorly vascularised bed (deficient tissue); excision of irradiated tissue and vascularised flap cover are often needed.
- **Wounds over exposed hardware or bone:** T includes removal of infected hardware or sequestra; E usually requires flap cover rather than secondary healing.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'content', 13, 'Worked case examples', 'The following cases show how to work through TIME at the bedside. In each, the cause and the patient come first, then each letter is assessed, the dominant barrier identified and a plan made with an expected outcome and a review date.

### Case 1: sloughy venous leg ulcer

A 58-year-old market trader has had an ulcer above the medial malleolus for five months. There is haemosiderin staining and lipodermatosclerosis. The ulcer measures 6 by 4 cm, is 70% yellow slough and 30% red granulation, and has heavy serous exudate with macerated edges. The ankle–brachial pressure index is 0.95. There is no cellulitis.

- **Cause:** venous hypertension. Plan compression after confirming ABPI; arrange duplex ultrasound for possible superficial venous intervention.
- **T:** slough is the dominant barrier. Conservative sharp debridement under topical anaesthetic, then a monofilament pad or autolytic action between visits.
- **I:** no NERDS or STONEES signs beyond debris; cleanse with saline or tap water; no antibiotics.
- **M:** heavy exudate; a superabsorbent or foam dressing under compression, with a barrier film to the macerated edge. The exudate should fall within one to two weeks of compression.
- **E:** refashion edge once slough is cleared; measure by tracing; expect at least 40% area reduction at four weeks; consider pinch or split-skin graft once the bed is red.

**Expected outcome:** a clean granulating ulcer within about two weeks, exudate reduced, and progressive shrinkage. Compression hosiery for life after healing to prevent recurrence.

### Case 2: infected neuropathic diabetic foot ulcer

A 62-year-old man with type 2 diabetes (HbA1c 11%) presents with an ulcer under the first metatarsal head. It is surrounded by thick callus, has purulent discharge, and erythema extends 4 cm onto the dorsum. The probe touches bone. Foot pulses are palpable; he is afebrile with a normal heart rate.

- **Cause:** neuropathy with plantar pressure, poor glycaemic control. Admit, optimise glucose with insulin, plan offloading.
- **I:** this is a moderate diabetic foot infection (erythema more than 2 cm, deep tissue involvement, no systemic signs) with probable osteomyelitis. Take deep tissue and bone specimens, start empirical systemic antibiotics per local protocol, X-ray the foot and consider MRI where available.
- **T:** surgical debridement in theatre of callus, necrotic tissue, and infected bone, with specimens for culture and histology.
- **M:** after debridement, moderate exudate; alginate or foam, or NPWT once infection is controlled.
- **E:** pare callus every 1–2 weeks; offloading with a total contact cast or removable walker once infection is controlled; measure area; if under about 50% reduction at four weeks despite offloading, reassess perfusion and consider advanced therapies or surgical closure.

**Expected outcome:** control of infection within days to a week, a clean bed, then steady shrinkage with offloading. Without offloading the ulcer will not heal, however good the dressing.

### Case 3: static ulcer with a rolled edge

A 45-year-old woman has a 3 cm post-traumatic ulcer on the shin that has been dressed for 14 weeks. The bed is red and granulating, exudate is low and there are no signs of infection, but the area has not changed in the last six weeks. The edge is smooth, rounded and slightly raised.

- **Cause:** trauma; check ABPI (normal), haemoglobin and nutrition.
- **T, I, M:** apparently corrected. The dominant barrier is **E**.
- **Assessment of the edge:** rolled edge (epibole). Because the wound has been static for more than 12 weeks and the edge is raised, take a punch or incisional biopsy from the edge to exclude squamous cell carcinoma.
- **Action:** if benign, excise the rolled edge back to bleeding tissue and either allow the refreshed edge to advance or close with a split-thickness skin graft. Consider occult biofilm (wound hygiene with an antiseptic cleanser for two weeks).

**Teaching point:** a red, clean wound that is not shrinking is not a dressing problem; it is an edge problem or a diagnosis problem.

### Case 4: dry heel eschar in an ischaemic leg

An 80-year-old woman with long-standing hypertension and diabetes has a dry black eschar on the heel after a hospital admission. Foot pulses are absent and the ABPI cannot be measured reliably because the vessels are incompressible. There is no erythema, fluctuance or discharge.

- **Cause:** pressure on an ischaemic limb. Offload the heel completely with a pillow under the calf or a heel offloading device; refer to vascular surgery for arterial imaging.
- **T:** do **not** debride a dry, stable eschar in an ischaemic limb. It acts as a natural cover.
- **I:** paint the eschar with povidone-iodine to keep it dry and reduce bacterial load; inspect daily for signs of infection.
- **M:** keep dry; avoid occlusive hydrocolloid or hydrogel, which would soften the eschar and invite infection.
- **E:** not the goal until perfusion is improved.

**Escalation:** if the eschar becomes boggy or fluctuant, or cellulitis develops, the wound has become an emergency and needs urgent debridement and antibiotics, with vascular input. If revascularisation is possible, debridement follows it.

### Case 5: dry sloughy pressure injury

A 30-year-old man with a spinal cord injury has a sacral pressure injury with dry, adherent yellow-brown slough, minimal exudate and no surrounding erythema. He is on a pressure-relieving mattress and two-hourly turns, and his nutrition has been reviewed.

- **Cause:** pressure and shear; continue repositioning, check the support surface and seating, manage continence to avoid faecal contamination.
- **T:** the slough is dry and adherent. Options are sharp debridement in theatre or at the bedside (sensation is absent, but bleeding must be controlled), or autolytic debridement with a hydrogel under a secondary dressing.
- **M:** the wound is too dry: hydrogel adds moisture.
- **I:** watch for deep infection and osteomyelitis of the sacrum, particularly if the base becomes hard or the wound fails to progress.
- **E:** once clean, a deep pressure injury in a young, motivated patient is a candidate for flap reconstruction (for example a gluteal rotation or perforator flap), after which pressure-care education prevents recurrence.

**Teaching point:** the same tissue type (slough) can need moisture added (dry wound) or removed (wet wound); T and M are always assessed together.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'content', 14, 'Special patient groups', 'TIME applies to every age group, but the biology of healing, the risks of particular agents and the practicalities of care differ.

### Children

Children usually heal quickly because they have good perfusion and few comorbidities; when a child''s wound becomes chronic, look for an unusual cause such as Buruli ulcer, sickle cell disease, osteomyelitis, malnutrition, non-accidental injury, immunodeficiency, or a traditional application.

- **T:** debridement under general anaesthesia or procedural sedation is often kinder than repeated bedside procedures; minimise painful dressing changes.
- **I:** avoid large-area povidone-iodine in neonates and infants because of iodine absorption and thyroid suppression; avoid silver sulfadiazine in neonates under two months (kernicterus risk) and in late pregnancy. Do not use raw, unsterilised honey in infants under one year because of the risk of botulism; only sterile medical-grade honey products should be used.
- **M:** non-adherent silicone contact layers and atraumatic dressings reduce pain and fear.
- **E:** children''s skin grafts take well; consider early grafting to reduce hospital stay. Plan for growth: contractures across joints need splinting and later release.
- **S:** involve the parents, address school absence and the cost of prolonged care.

### Older adults

Older adults heal more slowly. Ageing skin has a thinner epidermis, flattened dermo-epidermal junction, reduced collagen and fewer fibroblasts, and slower inflammatory and proliferative responses. Comorbidities (diabetes, peripheral arterial disease, heart failure, chronic kidney disease) and polypharmacy are common.

- **Assess perfusion** in every leg wound; arterial and mixed disease are common.
- **Fragile skin:** avoid strong adhesives; use silicone dressings and tubular retention; skin tears are a risk at every dressing change.
- **Nutrition and hydration:** frequently impaired; screen and supplement.
- **Cognition and mobility:** affect adherence to offloading, compression and repositioning; involve carers.
- **Goals:** many older patients have maintenance or non-healable wounds; comfort, odour and exudate control may be the appropriate aims.

### Pregnancy and lactation

Chronic wounds are uncommon in pregnancy, but caesarean wound infection and dehiscence, perineal wound breakdown, burns and diabetic foot ulcers in women with pre-existing diabetes are seen.

- **Iodine:** avoid prolonged or large-area povidone-iodine and cadexomer iodine in pregnancy and lactation because of fetal and neonatal thyroid effects.
- **Silver sulfadiazine:** avoid near term because of the theoretical risk of neonatal kernicterus.
- **Systemic antibiotics:** choose agents safe in pregnancy (penicillins and cephalosporins are generally preferred); avoid tetracyclines and, as a rule, fluoroquinolones.
- **NPWT:** widely used for complex caesarean wounds.
- **Positioning:** avoid prolonged supine positioning in late pregnancy for procedures; aortocaval compression.
- **Glycaemic control:** tight control in gestational and pre-existing diabetes benefits both the wound and the pregnancy.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'content', 15, 'TIME with locally available materials', 'Most Nigerian patients pay for their own dressings, and many wounds are managed in general hospitals, primary health centres and at home. TIME does not require expensive products; it requires correct principles. The most important interventions (treating the cause, debridement, cleansing, compression, offloading, nutrition and surgical closure) are cheap or free compared with prolonged dressing.

### Low-cost options for each letter

| Letter | Low-cost or locally available options | Notes |
|---|---|---|
| T | Sharp debridement with scalpel and forceps; theatre debridement; autolysis under moist saline or paraffin gauze; honey | Sharp debridement by a trained doctor or nurse is the most effective and cheapest method |
| I | Saline or boiled and cooled water for cleansing; povidone-iodine 10%; dilute hypochlorite (Dakin''s) solution prepared by pharmacy; acetic acid 1–5% for Pseudomonas; honey; topical metronidazole for odour | Use antiseptics for limited periods, then review; avoid routine antibiotics |
| M | Paraffin gauze, gauze and cotton wool pads as secondary dressings; improvised NPWT with foam, drain and wall suction; crepe or locally made compression bandages | Change frequency adjusted to exudate; protect skin with petroleum jelly or zinc oxide paste |
| E | Edge refashioning with a scalpel; split-skin grafts with a hand-held knife; pinch grafts under local anaesthesia; local flaps | Grafting early shortens admission and is cheaper than months of dressing |

**Sugar and honey:** granulated sugar and honey have long been used in Nigerian hospitals for sloughy and infected wounds. Their osmotic and antibacterial effects are real; medical-grade honey has the best evidence. Food-grade honey is not sterile and may contain spores, and must never be used in infants.

**Dilute hypochlorite:** Dakin''s solution and its diluted forms (commonly around 0.025% for chronic wound use, up to about 0.5% in the original preparation) are effective against a broad range of organisms; stronger solutions are cytotoxic. Any locally prepared solution should be made by pharmacy to a defined concentration, labelled, and used only for short courses.

**Eusol and hydrogen peroxide:** traditional in many units, but cytotoxic to granulation tissue and fibroblasts; most guidelines no longer recommend their routine use, and hydrogen peroxide should never be irrigated into closed cavities under pressure because of the risk of gas embolism.

### Harmful practices to recognise and stop

Patients often arrive after weeks of treatment elsewhere. Ask specifically about what has been applied.

- **Traditional applications:** herbal pastes, leaves, cow dung, palm kernel oil mixtures, hot fomentation and caustic powders can cause chemical burns, tetanus, infection and malignant change in the long term. Remove all foreign material and debride.
- **Crushed antibiotic tablets and capsule powder** sprinkled on wounds: ineffective against biofilm, irritant, and drives resistance.
- **Repeated courses of oral antibiotics** for a colonised wound without debridement or treatment of the cause.
- **Tight, non-graduated bandages** on an ischaemic or untested leg, which can cause pressure necrosis.
- **Gentian violet on open wounds** for long periods: it stains, may be cytotoxic and obscures assessment.
- **Leaving the wound exposed to dry under the sun or a fan:** desiccation slows epithelialisation.

Tetanus immunisation status must be checked for every chronic wound; tetanus remains a real risk in Nigeria, particularly after traditional treatment.

### Organising a wound service

- **A standard wound assessment chart** based on TIME, with tissue percentages, infection signs, exudate, edge, measurements and a review date.
- **Standardised photography** with consent, stored with the patient record, so that progress is visible to the whole team.
- **A limited formulary** of a few well-understood products (saline, povidone-iodine, a hydrogel, an alginate, a foam, paraffin gauze, a silver or honey dressing, compression bandages) is better than many products used without a plan.
- **Training** of nurses and junior doctors in conservative sharp debridement, ABPI measurement, compression bandaging, callus paring and improvised NPWT.
- **Multidisciplinary links** with diabetology, vascular surgery, haematology, dermatology, dietetics, physiotherapy, social work and community health workers, which together form the B of the TIME CDST.
- **Audit** of healing rates, time to healing, amputation rates and recurrence, which allows a unit to show improvement and argue for resources.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'content', 16, 'Complications, pitfalls and prognosis', 'Applying TIME well prevents most of the complications of chronic wounds, but the framework can be misapplied. Recognising the failure modes is as important as knowing the letters.

### Complications of chronic wounds and their care

| Complication | Cause | Prevention and management |
|---|---|---|
| Spreading infection, sepsis | Uncontrolled bioburden, missed abscess | Regular assessment for STONEES signs; early debridement; systemic antibiotics |
| Osteomyelitis | Exposed or probing bone | Probe to bone, imaging, bone biopsy, resection, prolonged antibiotics |
| Haemorrhage | Sharp debridement, fragile granulation, malignancy, NPWT over vessels | Haemostatic technique, alginates, protect vessels, correct coagulopathy |
| Pain | Debridement, adherent dressings, infection, ischaemia | Analgesia before procedures, atraumatic dressings, treat cause |
| Periwound dermatitis and maceration | Exudate, adhesive trauma, allergy | Barrier films, correct dressing absorbency, avoid sensitisers |
| Contact allergy | Lanolin, topical antibiotics (neomycin), fragrances, some adhesives | Patch testing when suspected; avoid sensitising topicals |
| Contractures | Wounds across joints, prolonged healing | Splinting, physiotherapy, early grafting |
| Marjolin''s ulcer | Malignant change in long-standing ulcers and scars | Biopsy any non-healing or changing ulcer; excise |
| Amputation | Diabetic foot infection, ischaemia | Early multidisciplinary care, offloading, revascularisation |
| Recurrence | Persistent cause | Compression hosiery, footwear, pressure care, education |

### Common pitfalls in applying TIME

- **Dressing-led care:** choosing a dressing without diagnosing the cause; the cause, not the dressing, decides healing.
- **Changing products every few days:** no plan is given a fair trial; set a goal and review at about two weeks.
- **Never changing products:** the same dressing for months on a static wound, ignoring the four-week rule.
- **Debriding dry eschar on an ischaemic foot:** turns a stable lesion into a wet, infected, enlarging wound.
- **Swabbing and treating colonisation with antibiotics:** promotes resistance and misses the real barrier.
- **Using antimicrobial dressings indefinitely:** apply the two-week challenge.
- **Ignoring the periwound skin:** maceration and dermatitis enlarge the wound.
- **Failing to biopsy:** a static, rolled or abnormal edge after about 12 weeks needs histology.
- **Ignoring the patient''s priorities and costs:** the S of TIMERS; a plan the patient cannot afford will not be followed.

**Prognosis.** Most healable chronic wounds heal when the cause is corrected and TIME is applied systematically: venous ulcers under good compression, neuropathic diabetic foot ulcers with effective offloading, and pressure injuries with pressure relief and nutrition. Recurrence is common unless the cause is controlled for life. Poor prognostic factors include large area and long duration at presentation, failure of early area reduction, ischaemia, deep infection or osteomyelitis, poor nutrition and adherence, and unaddressed social barriers.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'content', 17, 'Exam tips', '- For each letter of TIME, structure the answer as clinical problem, pathophysiology, action and outcome; this mirrors the original 2003 table
- Always start by saying that the cause of the wound and patient factors must be treated before TIME is applied
- Name the extensions and what each adds: TIMERS (R and S), DIME (debridement and healability), TIME CDST (ABCDE), wound hygiene (four steps)
- Be able to list the methods of debridement with one indication and one contraindication for each
- Know the NERDS and STONEES mnemonics and the IWGDF/IDSA grades of diabetic foot infection
- Quote the ABPI thresholds for compression and the four-week area reduction rule as evidence-based decision points
- Mention biofilm and protease imbalance when asked why chronic wounds fail to heal'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'content', 18, 'Common mistakes to avoid', '- Treating the letters of TIME and ignoring the cause, such as compression, offloading or revascularisation
- Changing dressing products every few days without giving one plan a fair trial of about two weeks
- Prescribing systemic antibiotics for colonisation or a positive swab from a clinically uninfected wound
- Sharply debriding a dry, stable eschar on an ischaemic limb before perfusion has been assessed
- Continuing antimicrobial dressings indefinitely instead of applying the two-week challenge
- Applying compression to a leg ulcer without first measuring the ankle–brachial pressure index
- Dressing a static ulcer for months without a biopsy to exclude malignancy'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'key_points', 19, 'Key points', '- TIME stands for Tissue management, Infection and inflammation control, Moisture balance and Epithelial (edge) advancement: the four barriers to healing and their remedies
- TIME was introduced by Schultz and an international advisory board in 2003 as a practical form of wound bed preparation and reviewed by Leaper and colleagues in 2012
- The chronic wound is stuck in inflammation: excess proteases, reduced TIMPs, degraded growth factors, senescent cells and biofilm
- Treat the cause and the patient first: compression, offloading, revascularisation, pressure relief, glucose control and nutrition
- Decide whether the wound is healable, maintenance or non-healable, because this sets the intensity of each letter
- T: debride non-viable tissue to a viable bed, but leave dry stable eschar on an ischaemic limb until perfusion is restored
- I: three or more NERDS signs suggest superficial infection (topical therapy); three or more STONEES signs suggest deep infection (add systemic antibiotics)
- Antimicrobial dressings get a two-week challenge, then stop, continue or change according to response
- M: hydrate the dry wound, absorb the wet one, protect the periwound skin and treat the cause of exudate
- E: refashion rolled or callused edges, biopsy a static or abnormal edge, and consider grafts, flaps and advanced therapies
- Less than about 40–50% area reduction after four weeks of good care predicts failure and demands a change of plan
- The TIME CDST (ABCDE) places TIME inside a holistic pathway; TIMERS adds Regeneration and Social factors; wound hygiene is cleanse, debride, refashion, dress'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 'clinical_pearls', 20, 'Clinical pearls', '- If a wound is not improving, go back to T: there is usually dead tissue or biofilm left behind
- A clean red wound that is not shrinking has an edge problem or a diagnosis problem, not a dressing problem
- A rolled edge will not advance until it is cut back to a bleeding margin
- Moist, not wet: a white, wrinkled edge means the dressing is not coping with the exudate
- Dry black eschar on a pulseless foot is a dressing; wet black eschar is an emergency
- Compression is the most effective dressing for a venous ulcer, and offloading the most effective dressing for a neuropathic ulcer
- Measure and photograph every wound at every review; memory is not a measurement
- Ask every patient what has been applied to the wound before they came to you');
    INSERT INTO article_references (article_id, reference_number, citation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 1, 'Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11 Suppl 1:S1–S28.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 2, 'Leaper DJ, Schultz G, Carville K, Fletcher J, Swanson T, Drake R. Extending the TIME concept: what have we learned in the past 10 years? Int Wound J. 2012;9 Suppl 2:1–19.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 3, 'Falanga V. Classifications for wound bed preparation and stimulation of chronic wounds. Wound Repair Regen. 2000;8(5):347–352.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 4, 'Sibbald RG, Goodman L, Woo KY, et al. Special considerations in wound bed preparation 2011: an update. Adv Skin Wound Care. 2011;24(9):415–436.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 5, 'Moore Z, Dowsett C, Smith G, et al. TIME CDST: an updated tool to address the current challenges in wound care. J Wound Care. 2019;28(3):154–161.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 6, 'Atkin L, Bućko Z, Conde Montero E, et al. Implementing TIMERS: the race against hard-to-heal wounds. J Wound Care. 2019;28(Suppl 3a):S1–S50.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 7, 'Murphy C, Atkin L, Swanson T, et al. Defying hard-to-heal wounds with an early antibiofilm intervention strategy: wound hygiene. J Wound Care. 2020;29(Suppl 3b).'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 8, 'Winter GD. Formation of the scab and the rate of epithelization of superficial wounds in the skin of the young domestic pig. Nature. 1962;193:293–294.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 9, 'International Wound Infection Institute (IWII). Wound infection in clinical practice: principles of best practice. Wounds International; 2022.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 10, 'Sheehan P, Jones P, Caselli A, Giurini JM, Veves A. Percent change in wound area of diabetic foot ulcers over a 4-week period is a robust predictor of complete healing in a 12-week prospective trial. Diabetes Care. 2003;26(6):1879–1882.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 11, 'Senneville É, Albalawi Z, van Asten SA, et al. IWGDF/IDSA guidelines on the diagnosis and treatment of diabetes-related foot infections (IWGDF/IDSA 2023). Clin Infect Dis. 2023.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 12, 'Fernandez R, Griffiths R. Water for wound cleansing. Cochrane Database Syst Rev. 2012;(2):CD003861.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 13, 'O''Connell PR, McCaskie AW, Sayers RD, eds. Bailey & Love''s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 14, 'Wolcott RD, Rumbaugh KP, James G, et al. Biofilm maturity studies indicate sharp debridement opens a time-dependent therapeutic window. J Wound Care. 2010;19(8):320–328.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 15, 'Malone M, Bjarnsholt T, McBain AJ, et al. The prevalence of biofilms in chronic wounds: a systematic review and meta-analysis of published data. J Wound Care. 2017;26(1):20–25.');
    INSERT INTO article_self_assessments (article_id, question_number, question_text, option_a, option_b,
                                          option_c, option_d, option_e, correct_option, explanation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 1, 'A 60-year-old woman has a venous leg ulcer covered with 80% adherent yellow slough. Exudate is moderate, there is no cellulitis and the ankle–brachial pressure index is 1.0. According to the TIME framework, which barrier should be addressed first at the wound bed?', 'Moisture balance, with a superabsorbent dressing', 'Tissue management, by debridement of the slough', 'Infection control, with oral flucloxacillin', 'Edge advancement, with a split-thickness skin graft', 'Regeneration, with a topical growth factor', 'B', 'Slough is non-viable tissue and the dominant barrier, so T comes first: debridement removes a physical barrier, a reservoir for biofilm and a driver of inflammation. Compression treats the cause alongside. Moisture management is needed but does not remove the slough. There are no signs of spreading infection, so systemic antibiotics are not indicated. Grafting or growth factors on a sloughy bed will fail because the bed is not prepared.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 2, 'Which molecular abnormality best explains why fluid from a chronic venous ulcer inhibits fibroblast proliferation in the laboratory, whereas fluid from an acute surgical wound stimulates it?', 'Low concentration of glucose', 'Excess of tissue inhibitors of metalloproteinases', 'Acidic pH below 5', 'Excess matrix metalloproteinases and elastase with reduced TIMPs', 'Absence of neutrophils', 'D', 'Chronic wound fluid contains excessive matrix metalloproteinases (MMP-2, MMP-8, MMP-9) and neutrophil elastase, with reduced TIMPs, so it degrades matrix, growth factors and their receptors. TIMPs are reduced, not excessive. Chronic wounds tend to be neutral or alkaline, not strongly acidic; acidification actually favours healing. Chronic wounds are rich in neutrophils, which are the main source of these proteases. Glucose concentration is not the explanation.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 3, 'An 82-year-old man with absent foot pulses has a dry, black, firmly adherent eschar on the heel. There is no erythema, fluctuance, discharge or odour. Vascular assessment is pending. What is the most appropriate management of the eschar now?', 'Keep it dry, paint it with povidone-iodine and offload the heel', 'Sharp debridement at the bedside to bleeding tissue', 'Apply hydrogel under a hydrocolloid to soften the eschar', 'Apply negative pressure wound therapy', 'Start intravenous antibiotics and debride in theatre', 'A', 'A dry, stable eschar on an ischaemic limb acts as a natural cover; debriding it before revascularisation creates a larger wound that cannot heal. It is kept dry with an antiseptic paint, offloaded and watched daily. Hydrogel and hydrocolloid would soften it and invite infection. NPWT is contraindicated over undebrided eschar. Urgent antibiotics and theatre are needed only if it becomes wet, fluctuant or infected.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 4, 'A diabetic foot ulcer is reviewed weekly. Its area falls from 8 cm² to 6 cm² over four weeks despite apparently good care and a removable offloading boot. Infection is controlled. What is the most appropriate next step?', 'Continue the same plan for a further eight weeks', 'Switch to a silver dressing for two weeks', 'Start a second course of oral antibiotics', 'Apply hydrogel to increase moisture', 'Reassess the cause, adherence and perfusion and consider changing to advanced or surgical therapy', 'E', 'The area reduction is 25% at four weeks, well below the 40–50% threshold that predicts healing at twelve weeks (Sheehan and colleagues). The plan is failing, so the clinician should reassess the diagnosis, perfusion and adherence to offloading (removable boots are often not worn), biopsy if indicated, and step up to advanced therapy or surgery. Continuing unchanged wastes time. Switching dressings or adding antibiotics without a reason ignores the real barriers.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 5, 'A chronic leg ulcer shows increased exudate, a foul smell, bright red granulation that bleeds on light contact, and a little yellow debris. The surrounding skin is normal and the ulcer does not probe to bone. The patient is afebrile. Which management is most appropriate?', 'Oral ciprofloxacin for six weeks', 'Admission for intravenous antibiotics', 'Cleansing, debridement and a topical antimicrobial with review at two weeks', 'No change; these features are normal colonisation', 'Skin grafting to close the wound quickly', 'C', 'These are NERDS signs (non-healing, exudate, red friable granulation, debris, smell), indicating superficial critical colonisation or local infection without deep or spreading features. Management is cleansing, debridement and a topical antimicrobial with a two-week challenge. Systemic antibiotics are reserved for STONEES signs, spreading infection or osteomyelitis. Doing nothing allows deterioration, and grafting onto an infected bed will fail.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 6, 'In 1962 Winter showed that partial-thickness wounds in domestic pigs epithelialised faster when covered with a polythene film than when left exposed. Which principle of TIME is most directly based on this observation?', 'Moisture balance', 'Tissue management', 'Infection control', 'Edge refashioning', 'Social factors', 'A', 'Winter showed that wounds kept moist re-epithelialised about twice as fast as wounds that dried under a scab, because keratinocytes migrate across a moist viable surface instead of burrowing beneath a scab. This underpins M, moisture balance. Tissue management concerns non-viable tissue. Infection control concerns bioburden. Edge refashioning is the surgical refreshing of a stalled margin. Social factors were added in TIMERS, decades later.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 7, 'A 50-year-old woman has a rapidly enlarging, extremely painful leg ulcer with a violaceous, undermined edge. She has ulcerative colitis. A previous sharp debridement made the ulcer larger. Which TIME action is most appropriate?', 'Wide surgical debridement in theatre', 'Maggot debridement therapy', 'Dakin''s solution packs twice daily', 'Systemic immunosuppression with gentle wound care and no sharp debridement', 'Split-thickness skin grafting after debridement', 'D', 'This is pyoderma gangrenosum, a neutrophilic dermatosis associated with inflammatory bowel disease. It shows pathergy, so sharp or surgical debridement enlarges the ulcer. The I of TIME here means controlling inflammation with systemic corticosteroids or other immunosuppression, together with atraumatic dressings. Maggots and strong hypochlorite are traumatic and inappropriate. Grafting during active disease is likely to fail and trigger further ulceration.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 8, 'A venous ulcer has been clean and granulating for six weeks with low exudate, but its area has not changed. The edge is smooth, rounded and raised. It has been present for 16 weeks. What should be done next?', 'Change to an alginate dressing', 'Biopsy the edge and refashion it if benign', 'Increase the compression pressure', 'Start oral antibiotics for biofilm', 'Apply hydrogel to the edge', 'B', 'With T, I and M apparently corrected, the dominant barrier is E. A rolled or raised edge in an ulcer static for more than 12 weeks must be biopsied to exclude squamous cell carcinoma, and a benign rolled edge (epibole) must be excised back to bleeding tissue so that it can advance. An alginate or hydrogel addresses moisture, which is already balanced. Oral antibiotics do not eradicate biofilm and are not indicated.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 9, 'Which pair correctly describes the two letters that TIMERS (Atkin and colleagues, 2019) added to TIME?', 'Revascularisation and Surgery', 'Rest and Splinting', 'Re-evaluation and Sampling', 'Recurrence and Stockings', 'Regeneration or repair of tissue, and Social and patient-related factors', 'E', 'TIMERS adds R for regeneration and repair of tissue (advanced therapies, skin substitutes, surgical closure for wounds that do not progress after TIME barriers are corrected) and S for social and patient-related factors (understanding, adherence, pain, finances, support). The other pairs describe useful activities in wound care but are not the letters added by TIMERS. Revascularisation and re-evaluation fall under treating the cause and evaluation in the TIME CDST.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 10, 'A heavily exuding venous ulcer has a white, soft, wrinkled edge and red, excoriated skin extending 2 cm around it. The ankle–brachial pressure index is 1.0 and the patient is not yet in compression. Which intervention will most reduce the exudate?', 'Hydrocolloid dressing changed weekly', 'Hydrogel to soothe the skin', 'Multilayer compression bandaging with an absorbent dressing', 'Oral furosemide', 'Leaving the wound exposed to dry', 'C', 'The macerated edge and excoriated skin show excess exudate (an M problem) caused by venous hypertension and oedema. With an ABPI of 1.0, full compression is safe and treats the cause, reducing exudate dramatically, while an absorbent dressing and barrier film protect the skin. Hydrocolloids and hydrogels add or retain moisture and worsen maceration. Diuretics do not treat venous oedema. Exposure dries and slows epithelialisation.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 11, 'A 64-year-old diabetic man has a plantar ulcer with purulent discharge and erythema extending 4 cm from the wound edge. The probe reaches bone. He is afebrile with a normal pulse, respiratory rate and white cell count. How is this infection classified by IWGDF/IDSA?', 'Uninfected', 'Moderate infection with probable osteomyelitis', 'Mild infection', 'Severe infection', 'Colonisation only', 'B', 'Erythema more than 2 cm from the wound edge, or involvement of deeper structures, without systemic inflammatory signs is a moderate infection; a positive probe-to-bone test adds probable osteomyelitis, recorded separately. Mild infection is limited to skin and subcutaneous tissue with erythema of 2 cm or less. Severe infection requires systemic signs such as fever, tachycardia or leucocytosis. Purulence excludes uninfected and colonised categories.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 12, 'A resident wants to start negative pressure wound therapy on a sacral pressure injury. Which finding is a contraindication to NPWT at this stage?', 'A cavity 6 cm deep', 'Heavy serous exudate', 'The patient has a spinal cord injury', 'Granulation tissue in the base', 'Untreated osteomyelitis of the sacrum with undebrided necrotic tissue', 'E', 'NPWT is contraindicated over untreated osteomyelitis, undebrided necrotic tissue with eschar, malignancy, exposed vessels or organs, and unexplored fistulae. The wound must first be debrided and the bone infection treated. Deep cavities and heavy exudate are indications for NPWT, not contraindications. Spinal cord injury is a common setting for pressure injuries managed with NPWT. Granulation in the base is the response NPWT aims to promote.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 13, 'A wound has been treated with a silver alginate dressing for two weeks for local infection. The signs of infection have resolved and the wound is granulating and shrinking. What does the two-week challenge recommend?', 'Stop the antimicrobial dressing and change to a non-antimicrobial dressing', 'Continue the silver dressing until the wound has healed', 'Change to a different antimicrobial agent', 'Add oral antibiotics to prevent relapse', 'Take a swab to confirm eradication before any change', 'A', 'Consensus guidance on antimicrobial dressings recommends a trial of about two weeks. If the wound improves and signs of infection resolve, the antimicrobial is stopped and a standard dressing used; continued use adds cost and possible toxicity without benefit. Changing agents is the response to failure, not success. Oral antibiotics are not indicated for a resolved local infection. A swab will grow organisms from any chronic wound and does not guide this decision.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 14, 'A 70-year-old woman with a leg ulcer has an ankle–brachial pressure index of 0.45. Rest pain is present at night. Which statement about compression and T is correct?', 'Full compression of 40 mmHg is safe because the ulcer is venous in appearance', 'Reduced compression of 20 mmHg can be applied by any nurse', 'Compression is safe if the bandage is applied loosely', 'Compression is contraindicated and she needs urgent vascular referral before sharp debridement', 'The ABPI is falsely low and should be ignored', 'D', 'An ABPI below 0.5 with rest pain indicates severe, possibly critical ischaemia. Compression is contraindicated because it may cause pressure necrosis and limb loss, and sharp debridement before revascularisation can create a non-healing wound. Urgent vascular referral is required. Reduced compression is considered only for ABPI 0.5–0.8 under specialist supervision. A loosely applied bandage is still unsafe. A falsely high, not low, ABPI is the problem with calcified vessels.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 15, 'The TIME clinical decision support tool (Moore and colleagues, 2019) structures care in five steps. In which step is the TIME acronym itself applied to the wound bed?', 'Assess the patient, their wellbeing and their wound', 'Bring in a multidisciplinary team and informal carers', 'Decide on appropriate treatment', 'Control and treat the underlying barriers', 'Evaluate and reassess the treatment', 'C', 'In the TIME CDST, the ABCDE steps are Assess, Bring in the team, Control the underlying barriers, Decide on appropriate treatment and Evaluate. TIME is applied at step D, after patient assessment, team involvement and treatment of the cause. This ordering makes the point that dressing selection comes fourth. Step C treats causes such as venous hypertension; step E measures progress and changes the plan when needed.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 16, 'Which observation best supports regular maintenance debridement of a chronic wound rather than a single debridement?', 'Debrided wounds always become sterile', 'Slough is formed only once at the start of the chronic phase', 'Debridement permanently increases growth factor production', 'Sharp debridement eliminates the need for treating the cause', 'Biofilm reforms within days after disruption, giving only a short window of increased susceptibility', 'E', 'Studies of biofilm maturity showed that debridement disrupts biofilm but the community reforms within about one to three days, during which it is more susceptible to antimicrobials. This supports repeated debridement at each dressing change, as in the wound hygiene protocol. Debridement never sterilises a chronic wound, slough is formed continuously, and debridement does not permanently change growth factor production or replace treatment of the cause.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 17, 'A house officer proposes wet-to-dry saline gauze for a granulating wound with scattered slough. Which is the strongest argument against this method?', 'It is too expensive for routine use', 'It is non-selective and painful, removing viable granulation with the slough', 'Saline is toxic to fibroblasts', 'It always causes maceration', 'It is contraindicated in diabetes', 'B', 'Wet-to-dry gauze is a mechanical method that adheres to everything as it dries, so removal strips both slough and new granulation and epithelium, causes pain, cools the wound and may spread bacteria. It is cheap, which is why it persists. Saline is not cytotoxic. The method dries rather than macerates the wound. It is not specifically contraindicated in diabetes, but better selective methods exist.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 18, 'A 7-month-old infant has a scald wound with some slough. A relative suggests applying honey bought from the market. What is the most important reason to refuse this?', 'Unsterilised honey may contain Clostridium botulinum spores, a risk in infants', 'Honey has no antibacterial activity', 'Honey is contraindicated in all burns', 'Honey raises the blood glucose of all patients', 'Honey causes keloids', 'A', 'Food-grade honey is not sterile and can contain Clostridium botulinum spores; infants under one year are at risk of botulism. Only sterile, medical-grade honey products should be used in wounds, and many units avoid honey altogether in infants. Honey does have osmotic, low pH and peroxide-mediated antibacterial activity and is used in burns in adults. Significant hyperglycaemia is unusual. There is no evidence that honey causes keloids.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 19, 'Which feature distinguishes the DIME approach (Sibbald and colleagues, 2011) most clearly from the original TIME framework?', 'It omits moisture balance', 'It recommends systemic antibiotics for every chronic wound', 'It adjusts each letter according to whether the wound is healable, maintenance or non-healable', 'It was designed only for burns', 'It replaces edge advancement with electrical stimulation', 'C', 'DIME replaces T with D for debridement, but its main contribution is linking wound bed preparation to healability: aggressive debridement and edge stimulation for healable wounds, conservative measures and comfort for maintenance and non-healable wounds. DIME keeps moisture and edge letters. It does not recommend routine antibiotics, and it was designed for chronic wounds generally, not burns. Electrical stimulation is one adjunctive edge therapy, not a replacement letter.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 20, 'A wound is to be sampled because it shows spreading cellulitis. No tissue can be obtained. Which swab technique gives the most meaningful result?', 'Swab the pus and slough in the centre of the wound before cleansing', 'Swab the dry eschar at the edge', 'Swab the dressing on removal', 'Cleanse, remove slough, then rotate the swab with pressure over 1 cm² of viable tissue', 'Swab the intact skin 5 cm from the wound', 'D', 'The Levine technique (cleanse with saline, debride slough, then rotate the swab over 1 cm² of viable tissue with enough pressure to express fluid) samples organisms within tissue rather than surface contaminants. Swabbing pus, slough, eschar or the old dressing grows surface colonisers that may not be causing the infection. Intact distant skin does not sample the wound. A deep tissue biopsy remains preferable when it can be taken.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 21, 'A deep, clean sacral pressure injury in a 28-year-old paraplegic man has granulated after debridement and NPWT. He is well nourished and adheres to repositioning. Exposed bone has been covered by granulation but the cavity is still 5 cm deep. What is the most appropriate step to achieve E?', 'Flap reconstruction, such as a gluteal rotation or perforator flap', 'Continue dressings until healing by secondary intention over many months', 'Apply a split-thickness skin graft to the cavity', 'Begin hyperbaric oxygen therapy', 'Apply a topical growth factor', 'A', 'A deep pressure injury in a young, motivated, well-nourished patient whose cause is controlled is best closed with durable, well-vascularised tissue, usually a local flap. Healing by secondary intention takes months and leaves unstable scar over a pressure point. A skin graft over a deep cavity and bony prominence is unlikely to take or to withstand pressure. Hyperbaric oxygen and growth factors are not indicated for a well-perfused prepared wound.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 22, 'Which agent is most appropriate for a short course of topical treatment of a chronic wound colonised with Pseudomonas aeruginosa that has a green exudate and a sweet odour?', 'Silver sulfadiazine in a neonate', 'Topical gentamicin powder', 'Crushed ciprofloxacin tablets', 'Hydrogen peroxide irrigated into the cavity under pressure', 'Acetic acid 1–5% solution', 'E', 'Dilute acetic acid (1–5%) lowers wound pH and is effective against Pseudomonas, and is cheap and widely available; it is used for short courses because it stings. Topical antibiotics and crushed tablets promote resistance and contact sensitisation and do not disrupt biofilm. Silver sulfadiazine is avoided in neonates under two months. Hydrogen peroxide irrigated into closed cavities under pressure risks gas embolism and is cytotoxic.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 23, 'Which list correctly gives the four steps of the wound hygiene protocol (Murphy and colleagues, 2020) to be performed at every dressing change?', 'Assess, bring in team, control, evaluate', 'Cleanse, debride, refashion the edges, dress', 'Swab, antibiotic, dress, review', 'Irrigate, compress, elevate, graft', 'Measure, photograph, document, refer', 'B', 'Wound hygiene is an anti-biofilm strategy: cleanse the wound and periwound skin, debride the bed, refashion the edges, and dress the wound, at every change from the first presentation. Assess, bring in the team, control and evaluate are steps of the TIME CDST. Swabbing and antibiotics are not routine. Compression and grafting treat specific causes and closure. Measurement and documentation are essential but are not the wound hygiene steps.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 24, 'Why are senescent fibroblasts relevant to the E of TIME in a chronic venous ulcer?', 'They produce excess collagen and cause keloids', 'They make the wound too dry', 'They are the main source of matrix metalloproteinases', 'They respond poorly to growth factors, so the wound may need edge stimulation or advanced therapy', 'They prevent bacterial colonisation', 'D', 'Fibroblasts from chronic venous and diabetic ulcers show senescence: reduced proliferation and a diminished response to PDGF and TGF-β. This helps explain why a well-prepared wound may still stall, and why refreshing the edge and adjunctive or advanced therapies are part of E and of the R in TIMERS. Neutrophils and macrophages are the main sources of proteases. Senescent fibroblasts do not cause keloids, dryness or protection from bacteria.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000106', 25, 'A 40-year-old farmer presents with a leg ulcer that has been treated at home for two months with herbal pastes and crushed antibiotic tablets. It is sloughy and has fragments of leaf material in it. He has not had a tetanus booster for over ten years. Besides debridement, what else must be addressed at the first visit?', 'Immediate split-thickness skin grafting', 'Topical gentamicin to replace the crushed tablets', 'Tetanus prophylaxis according to immunisation status, with removal of all foreign material', 'Hydrocolloid dressing left for one week', 'Compression bandaging without ABPI', 'C', 'Traditional applications introduce foreign material and spores, so tetanus immunisation must be checked and prophylaxis given according to status, and all foreign material removed during debridement. Grafting a contaminated sloughy bed will fail. Topical antibiotics, like crushed tablets, promote resistance and sensitisation. A hydrocolloid on a contaminated sloughy wound risks infection. Compression without ABPI is unsafe because arterial disease has not been excluded.');
    added := added + 1;
  END IF;

  -- 3. Wound Classifications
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

  -- 4. Chronic Leg Ulcers: Non-specific, Specific and Neoplastic
  IF NOT EXISTS (SELECT 1 FROM cme_articles WHERE id = '7a1d0c4e-5b2f-4c3a-9e10-000000000103') THEN
    INSERT INTO cme_articles (id, topic_id, category_id, title, abstract, authors, cme_credits,
                              estimated_reading_minutes, difficulty_level, keywords)
    VALUES ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', '7a1d0c4e-5b2f-4c3a-9e10-000000000100', cat, 'Chronic Leg Ulcers: Non-specific, Specific and Neoplastic', 'An ulcer is a break in the continuity of the covering epithelium (skin or mucous membrane) with progressive loss of the surface tissue and death of the surface cells. A chronic leg ulcer is an open lesion on the lower leg (between the knee and the ankle; by convention the foot is usually included in clinical practice) that has failed to heal within 4–6 weeks, or that has not followed the orderly sequence of haemostasis, inflammation, proliferation and remodelling expected of an acute wound. In temperate countries almost all leg ulcers are venous, arterial, mixed or diabetic. In tropical Africa the spectrum is much wider: traumatic and tropical ulcers, sickle cell ulcers, Buruli ulcer, neuropathic ulcers of leprosy and diabetes, ulcers left after snakebite or traditional medicine applications, and malignant ulcers (Marjolin''s ulcer, acral lentiginous melanoma and Kaposi sarcoma) are all seen on the same ward at UNTH.

The classical clinico-pathological classification divides ulcers into three groups. **Non-specific ulcers** have no single specific causative organism or disease with a pathognomonic tissue reaction; they result from trauma, impaired circulation, loss of sensation, pressure, haematological disease, vasculitis or physical and chemical injury. **Specific ulcers** are caused by a particular organism or disease that produces a characteristic clinical picture and a characteristic microscopic or microbiological signature (tuberculosis, syphilis, Buruli ulcer, leprosy, yaws, leishmaniasis, the deep mycoses). **Neoplastic (malignant) ulcers** are tumours that present as an ulcer, either arising de novo or developing in a long-standing ulcer or scar.

This lecture works through the definitions, epidemiology and pathophysiology of chronicity, the systematic bedside description of an ulcer, each group with its subtypes and their distinguishing features, the investigations and how to interpret them, a step-by-step management algorithm, the operative principles of closure, complications and prognosis, special patient groups, and the realities of practice where Doppler, histology and compression bandages may be scarce. Throughout, the guiding rule is simple: every chronic ulcer has a cause, and the cause decides the treatment. A chronic ulcer that is dressed for months without a diagnosis is a failure of assessment, not of dressings.',
            'UNTH Department of Plastic Surgery', 1.0, 74, 'medium',
            ARRAY['all_levels', 'wound care']);
    INSERT INTO article_sections (article_id, section_type, section_order, title, content) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'introduction', 1, 'Overview', 'An ulcer is a break in the continuity of the covering epithelium (skin or mucous membrane) with progressive loss of the surface tissue and death of the surface cells. A chronic leg ulcer is an open lesion on the lower leg (between the knee and the ankle; by convention the foot is usually included in clinical practice) that has failed to heal within 4–6 weeks, or that has not followed the orderly sequence of haemostasis, inflammation, proliferation and remodelling expected of an acute wound. In temperate countries almost all leg ulcers are venous, arterial, mixed or diabetic. In tropical Africa the spectrum is much wider: traumatic and tropical ulcers, sickle cell ulcers, Buruli ulcer, neuropathic ulcers of leprosy and diabetes, ulcers left after snakebite or traditional medicine applications, and malignant ulcers (Marjolin''s ulcer, acral lentiginous melanoma and Kaposi sarcoma) are all seen on the same ward at UNTH.

The classical clinico-pathological classification divides ulcers into three groups. **Non-specific ulcers** have no single specific causative organism or disease with a pathognomonic tissue reaction; they result from trauma, impaired circulation, loss of sensation, pressure, haematological disease, vasculitis or physical and chemical injury. **Specific ulcers** are caused by a particular organism or disease that produces a characteristic clinical picture and a characteristic microscopic or microbiological signature (tuberculosis, syphilis, Buruli ulcer, leprosy, yaws, leishmaniasis, the deep mycoses). **Neoplastic (malignant) ulcers** are tumours that present as an ulcer, either arising de novo or developing in a long-standing ulcer or scar.

This lecture works through the definitions, epidemiology and pathophysiology of chronicity, the systematic bedside description of an ulcer, each group with its subtypes and their distinguishing features, the investigations and how to interpret them, a step-by-step management algorithm, the operative principles of closure, complications and prognosis, special patient groups, and the realities of practice where Doppler, histology and compression bandages may be scarce. Throughout, the guiding rule is simple: every chronic ulcer has a cause, and the cause decides the treatment. A chronic ulcer that is dressed for months without a diagnosis is a failure of assessment, not of dressings.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'learning_objectives', 2, 'Learning objectives', '- Define an ulcer and a chronic leg ulcer, and explain the biological reasons why a wound becomes chronic
- Classify leg ulcers into non-specific, specific and neoplastic groups, giving the subtypes and examples of each, and justify the placement of boundary cases such as tropical ulcer and the leprosy plantar ulcer
- Describe an ulcer systematically (site, size, shape, edge, floor, base, discharge, surrounding skin, regional nodes) and use the edge and floor to narrow the differential diagnosis
- Recognise the ulcers that dominate tropical practice: tropical, sickle cell, Buruli, leprosy, leishmanial and traditional medicine ulcers
- Interpret the ankle–brachial pressure index, haemoglobin electrophoresis, IS2404 PCR, GeneXpert, syphilis serology and ulcer biopsy in the context of a leg ulcer
- Construct a management plan for venous, arterial, neuropathic, sickle cell, Buruli and malignant ulcers, including the indications for compression, offloading, antibiotics, revascularisation, grafting, flaps and amputation
- List the features that suggest malignant change in a chronic ulcer and plan the biopsy and definitive treatment of Marjolin''s ulcer
- Adapt the assessment and management of leg ulcers to children, older adults, pregnant women and resource-limited settings'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 3, 'Definitions and the classical classification', 'A few definitions must be exact, because examiners test them and because they determine how a patient is managed.

- **Ulcer:** a break in the continuity of an epithelial surface with loss of surface tissue and death of the surface cells. A wound that is healing in an orderly way is usually called a wound; the word ulcer implies a lesion that is not healing, or that arose from within rather than from an outside injury.
- **Erosion:** loss of epidermis only; heals without a scar.
- **Chronic wound or ulcer:** one that fails to progress through the normal phases of repair in an orderly and timely fashion. The pragmatic time threshold used in most guidelines is 4–6 weeks; many venous ulcer guidelines use 6 weeks, and a 12-week failure to heal despite correct treatment is the commonly used trigger for biopsy and specialist reassessment.
- **Sinus:** a blind track lined by granulation tissue that opens onto an epithelial surface. **Fistula:** an abnormal communication between two epithelial surfaces. Both may coexist with an ulcer, as in chronic osteomyelitis beneath a tibial ulcer.
- **Recurrent ulcer:** a new ulcer at or near the site of a previously healed one; recurrence is the norm in venous and sickle cell disease unless the cause is controlled.

### The three groups at a glance

| Group | Basis | Leg ulcer examples |
|---|---|---|
| Non-specific | No single specific organism or disease with a pathognomonic tissue reaction | Traumatic, venous, arterial, mixed, neuropathic, diabetic, pressure, tropical, sickle cell, hypertensive (Martorell), vasculitic, pyoderma gangrenosum, lymphoedema, snakebite and chemical ulcers |
| Specific | A particular organism or disease with characteristic clinical, microbiological or histological features | Tuberculous, syphilitic gumma, yaws, Buruli, leprosy, cutaneous leishmaniasis, mycetoma, chromoblastomycosis, sporotrichosis, cutaneous diphtheria, atypical mycobacteria |
| Neoplastic | A malignant tumour presenting as an ulcer, or malignant change in a chronic ulcer or scar | Marjolin''s ulcer, squamous cell carcinoma, basal cell carcinoma, acral lentiginous melanoma, Kaposi sarcoma, soft tissue sarcomas, cutaneous lymphoma, metastases |

The classification is clinico-pathological, not aetiological in the modern sense, and it is best understood as a diagnostic sieve: first exclude a neoplastic ulcer (the one you must not miss), then look for a specific cause (because it has a specific cure), and then define the mechanism of the non-specific ulcer (because that determines compression, offloading or revascularisation).

### Boundary cases and how to argue them

- **Tropical ulcer:** organisms are implicated (Fusobacterium species with spirochaetes and other anaerobes), but no single specific pathogen and no specific histology, so most surgical texts list it as non-specific; some older tropical texts list it as specific. State both and give the reason.
- **Leprosy plantar ulcer:** leprosy is a specific disease, but the plantar ulcer forms by a non-specific neuropathic mechanism (repetitive pressure on an anaesthetic foot). It is usually listed under specific ulcers because the underlying disease must be diagnosed and treated.
- **Diabetic foot ulcer:** non-specific; the mechanism may be neuropathic, ischaemic, neuro-ischaemic or infective.
- **Marjolin''s ulcer:** a neoplastic ulcer that began as a non-specific one. The original ulcer or scar is the predisposing lesion, not the classification.
- **Pyoderma gangrenosum:** a non-specific (inflammatory, neutrophilic) ulcer, but it mimics infection and malignancy, so it is a diagnosis of exclusion.

### Other classifications you should know

Leg ulcers can also be classified by aetiological mechanism (vascular, neuropathic, metabolic, haematological, infective, inflammatory, neoplastic, traumatic and iatrogenic), by depth (partial or full thickness, or by tissue involved), and by phase (extension, transition, repair and indolent; see the article on clinical phases of ulcers). Disease-specific systems are used for individual ulcer types: CEAP for chronic venous disease, Fontaine and Rutherford for limb ischaemia, Wagner, University of Texas and WIfI for the diabetic foot, the NPIAP stages for pressure injuries, and the WHO categories for Buruli ulcer. A good examination answer uses the classical three-group scheme as the frame and the disease-specific systems inside it.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 4, 'Epidemiology: global and West African', 'In high-income countries the prevalence of active leg ulceration in adults is commonly quoted at about 0.1–0.3%, rising steeply with age, and roughly 1% of adults will have a leg ulcer at some time in their lives. Venous disease causes most of these ulcers (usually quoted as about 60–80%), arterial disease alone a smaller proportion, and mixed arterio-venous disease a further important minority. Diabetes adds a large burden of foot ulceration: the lifetime risk of a foot ulcer in a person with diabetes has been estimated at 19–34%, and recurrence after healing is very common.

The West African picture is different, and published data are mostly hospital-based case series rather than population studies, so the figures cannot be extrapolated to the community. What is consistently reported is the following:

### The tropical spectrum

- **Traumatic ulcers**, often after minor injuries in agricultural workers and children, made chronic by infection, malnutrition, delayed presentation and the application of caustic herbal preparations, hot compresses or other traditional remedies.
- **Diabetic foot ulcers** are a leading cause of surgical admission and of major lower limb amputation in Nigerian teaching hospitals, and patients frequently present late with established infection or gangrene.
- **Sickle cell ulcers**: Nigeria has the largest population of people living with sickle cell disease in the world, so malleolar ulcers are a regular problem in adolescent and young adult HbSS patients, although the reported prevalence of ulceration in African cohorts is generally lower than in older Jamaican series.
- **Buruli ulcer** is endemic in parts of West and Central Africa (notably Côte d''Ivoire, Ghana, Benin and Cameroon) and has been confirmed in southern Nigeria; many cases are probably unreported.
- **Tropical (phagedenic) ulcer** has become less common with better nutrition and footwear, but is still seen in rural children and young adults.
- **Malignant ulcers**: in Nigerian series squamous cell carcinoma is the commonest skin cancer in black patients, and a large share of it arises in chronic ulcers and burn scars (Marjolin''s ulcer). Acral lentiginous melanoma of the sole is the commonest melanoma type in black Africans, and people with albinism carry a very high burden of sun-related squamous and basal cell carcinoma.
- **Kaposi sarcoma** of the legs is seen in both endemic and HIV-associated forms.

### Why patients present late

Late presentation drives much of the morbidity seen locally. The reasons include cost, distance from specialist care, the belief that a chronic sore is spiritual or will respond to local remedies, the painlessness of neuropathic, Buruli and early malignant ulcers, and repeated unsupervised courses of antibiotics. The clinical consequence is that the ulcer you see in clinic is often large, infected, contracted and of uncertain cause, and that the malignant ulcer has often already spread to the inguinal nodes. Your history must therefore cover what has been applied to the ulcer, by whom, and for how long.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 5, 'Why ulcers become chronic: pathophysiology', 'An acute wound moves through haemostasis, inflammation, proliferation and remodelling. A chronic ulcer is stuck, usually in a prolonged, self-perpetuating inflammatory phase. Understanding why helps you choose treatment that removes the brake rather than simply covering the wound.

### The chronic wound microenvironment

- **Excess proteases:** neutrophils and macrophages release matrix metalloproteinases (MMP-2, MMP-8, MMP-9) and neutrophil elastase in excess of their inhibitors (TIMPs). These degrade the new extracellular matrix and growth factors as fast as they form.
- **Growth factor deficiency and trapping:** platelet-derived growth factor, transforming growth factor beta and others are degraded or bound in fibrin cuffs.
- **Senescent cells:** fibroblasts and keratinocytes at the edge of a chronic ulcer show reduced proliferative capacity and respond poorly to growth signals; this is one reason for excising or refreshing a callous edge.
- **Biofilm:** polymicrobial communities embedded in a self-produced matrix colonise most chronic wounds, resist antibiotics and host defences, and sustain inflammation. They are disrupted mechanically by debridement and reform within days, which is the rationale for repeated maintenance debridement.
- **Hypoxia and poor perfusion:** fibroblast collagen synthesis and neutrophil killing are oxygen dependent; ischaemic tissue cannot heal.
- **Systemic factors:** malnutrition (especially protein, vitamin C and zinc deficiency), anaemia, uncontrolled diabetes, renal and liver failure, corticosteroids and cytotoxic drugs, smoking, and immobility.

### Venous hypertension and the skin

In the standing position the calf muscle pump empties the deep veins during walking, and competent valves in the superficial, perforating and deep veins prevent reflux, so ambulatory venous pressure falls from about the height of the column of blood (roughly 80–100 mmHg at the ankle) to a much lower value. When valves are incompetent (primary varicose veins or post-thrombotic damage), or the calf pump fails (ankle stiffness, paralysis, obesity), pressure stays high during walking. This **ambulatory venous hypertension** is transmitted to the capillaries of the gaiter area.

Several mechanisms have been proposed to link venous hypertension to ulceration, and they are complementary rather than competing:

- **Fibrin cuff theory (Browse and Burnand):** fibrinogen leaks into the pericapillary space and polymerises into cuffs that were thought to impede oxygen diffusion.
- **Growth factor trap theory:** macromolecules leaking from capillaries trap growth factors.
- **White cell trapping theory:** leucocytes adhere in the venous microcirculation, become activated and release proteolytic enzymes and free radicals, causing tissue damage.

The visible results are oedema, haemosiderin deposition from extravasated red cells, venous eczema, lipodermatosclerosis (fibrosis of the skin and subcutaneous fat) and atrophie blanche (white avascular scarring), and finally ulceration after minor trauma.

### Ischaemia, neuropathy and pressure

- **Arterial disease:** reduced perfusion pressure means that even minor trauma exceeds the tissue''s capacity to repair; the ulcer forms at the most distal and pressure-exposed points (toes, heel, malleoli, dorsum of the foot). Pain at rest reflects nerve ischaemia.
- **Neuropathy:** sensory loss removes the warning of repeated pressure and minor injury; motor neuropathy causes intrinsic muscle wasting, claw toes and prominent metatarsal heads; autonomic neuropathy dries and cracks the skin and opens arteriovenous shunts. Repetitive moderate pressure on an insensate foot produces callus, haemorrhage beneath it, and then ulceration.
- **Pressure:** external pressure above capillary closing pressure (classically quoted as about 32 mmHg) for long enough causes ischaemic necrosis; shear and moisture lower the threshold. Necrosis starts in deep tissues next to bone, which explains the iceberg shape of a pressure ulcer.
- **Sickle cell disease:** vaso-occlusion in the skin microcirculation, chronic haemolysis with depletion of nitric oxide and resulting vasculopathy, anaemia with reduced oxygen delivery, venous incompetence and minor trauma combine; the malleolar skin has a poor blood supply and is easily injured.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 6, 'Examining an ulcer: the systematic description', 'Examiners expect a fixed order, and so do patients, because a structured examination rarely misses a diagnosis. Inspect the ulcer, palpate it, examine the regional lymph nodes, examine the limb (arterial, venous, neurological, joints and footwear) and then examine the patient as a whole.

### Inspection: site, size, shape and number

- **Site** is the single most useful clue: gaiter area above the medial malleolus (venous); toes, heel, dorsum and pressure points (arterial); plantar metatarsal heads and heel (neuropathic); around either malleolus in a young HbSS patient (sickle cell); lower third of the leg anterolaterally (tropical); over the tibia (gumma); lateral calf or Achilles region with severe pain (Martorell); any burn scar or osteomyelitis sinus (Marjolin).
- **Size:** measure length and width at right angles, or trace onto a transparent film; photograph with a scale. Serial measurements are the only objective proof of healing; a reduction in area of less than about 30–40% after 4 weeks of correct treatment predicts failure to heal.
- **Shape:** irregular (venous), punched out and round (arterial, neuropathic, gumma), geometric with straight edges (factitious), serpiginous (tuberculous, tertiary syphilis), linear along lymphatics (sporotrichosis, leishmaniasis satellites).
- **Number:** multiple ulcers suggest vasculitis, pyoderma gangrenosum, sickle cell disease, Kaposi sarcoma, metastases, or a specific infection.

### The edge: five classic types

| Edge | Appearance | Typical causes |
|---|---|---|
| Sloping | Shelves gently from the floor to the skin; the pink or blue zone is new epithelium | Healing ulcers, venous ulcers, healing traumatic ulcers |
| Punched out | Vertical drop to the floor, sharply defined | Arterial ulcer, neuropathic ulcer, gumma, some vasculitic ulcers |
| Undermined | Skin overhangs a floor that extends beneath it; the overhanging skin is thin, bluish and friable | Tuberculous ulcer, Buruli ulcer, pressure ulcer, pyoderma gangrenosum, carbuncle |
| Raised and pearly (rolled) | Rounded, translucent, beaded edge with telangiectasia | Basal cell carcinoma |
| Everted | Edge grows over the surrounding skin and is turned outwards | Squamous cell carcinoma, Marjolin''s ulcer, fungating tumours |

Remember: the margin is the line between the ulcer and normal skin; the edge is the tissue between the margin and the floor. Describing the edge correctly answers half the exam question.

### Floor, base, discharge and surroundings

- **Floor** (what you see): healthy red granulation bleeds easily and is a good bed for a graft; pale, flat granulation suggests ischaemia, anaemia or chronicity; yellow slough, black necrosis or eschar; wash-leather slough (gumma); cotton-wool slough (Buruli); caseous material (tuberculosis); cauliflower-like friable tissue (squamous carcinoma); exposed tendon or bone (deep ulcer, often ischaemic or neuropathic).
- **Base** (what you feel): the tissue on which the ulcer rests; induration suggests chronicity or malignancy; fixity to bone suggests periosteal involvement or tumour invasion.
- **Discharge:** serous (venous), purulent (infection), foul (anaerobes, tropical ulcer, fungating tumour), blood-stained (malignancy), caseous or watery (tuberculosis), grains (mycetoma).
- **Depth:** measured in millimetres and described by the deepest structure exposed.
- **Surrounding skin:** pigmentation, eczema, lipodermatosclerosis, varicosities, cellulitis, oedema, callus, scars, satellite nodules (leishmaniasis, melanoma in-transit deposits, Kaposi sarcoma), shiny hairless skin (ischaemia), maceration.
- **Regional nodes:** always examine the popliteal and inguinal nodes; hard nodes suggest malignancy; tender nodes infection; matted nodes tuberculosis.

### Examining the limb and the patient

- **Arterial:** femoral, popliteal, dorsalis pedis and posterior tibial pulses; capillary refill; Buerger''s test (pallor on elevation, dependent rubor); handheld Doppler and ABPI.
- **Venous:** varicose veins standing, the tap and cough tests, the site of reflux by handheld Doppler, scars of previous surgery or fractures (post-thrombotic risk).
- **Neurological:** 10 g monofilament at standard plantar sites, vibration with a 128 Hz tuning fork, ankle reflexes, thickened peripheral nerves (leprosy).
- **Joints and calf pump:** ankle range of movement (a fixed ankle disables the calf pump), foot deformity, footwear.
- **General:** pallor and jaundice (haemolysis), nutrition, signs of diabetes, connective tissue disease, inflammatory bowel disease, HIV, tuberculosis and malignancy.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 7, 'Non-specific ulcers I: venous, arterial and mixed', 'These three account for most leg ulcers in older adults worldwide and are increasingly common in Nigerian practice as the population ages and diabetes, obesity and smoking increase. The decisive bedside measurement is the ankle–brachial pressure index (ABPI): highest ankle systolic pressure (dorsalis pedis or posterior tibial) divided by the higher of the two brachial systolic pressures, measured with a handheld Doppler.

| ABPI | Interpretation | Compression |
|---|---|---|
| Above 1.3 | Incompressible, calcified arteries (diabetes, renal failure, old age); the reading is falsely high | Do not rely on it; measure toe pressures or use duplex |
| 0.9–1.3 | Normal | Full compression (about 40 mmHg at the ankle) is safe |
| 0.8–0.9 | Mild arterial disease | Full compression usually acceptable with monitoring |
| 0.5–0.8 | Moderate arterial disease (mixed ulcer if venous signs coexist) | Reduced compression (about 20–30 mmHg) under specialist supervision after vascular review |
| Below 0.5 | Severe ischaemia | No compression; urgent vascular referral |

Guidelines differ slightly on the cut-offs (some use 0.8 and others 0.9 as the lower limit for full compression), so quote the local guideline and always interpret the number alongside the clinical picture.

### Venous ulcers

**Cause:** sustained ambulatory venous hypertension from incompetent superficial veins (great or small saphenous), perforators or deep veins, either primary or post-thrombotic, often aggravated by obesity, immobility and a stiff ankle.

- **Site:** gaiter area, classically just above the medial malleolus (the long saphenous territory with its perforators); can be circumferential
- **Shape and edge:** shallow, irregular, with a sloping edge
- **Floor:** granulation tissue or yellow slough, often with heavy serous exudate
- **Surrounding skin:** oedema, haemosiderin pigmentation, venous eczema, lipodermatosclerosis (the inverted champagne-bottle leg), atrophie blanche, corona phlebectatica (ankle flare), varicose veins
- **Pain:** usually mild to moderate, eased by elevation; severe pain suggests infection, atrophie blanche or an arterial component
- **Pulses:** present; ABPI normal unless there is mixed disease

**CEAP:** the 2020 revision grades the clinical class from C0 (no visible signs) through C1 (telangiectasia or reticular veins), C2 (varicose veins), C3 (oedema), C4 (skin changes: C4a pigmentation or eczema, C4b lipodermatosclerosis or atrophie blanche, C4c corona phlebectatica), C5 (healed ulcer) to C6 (active ulcer), with C6r for a recurrent active ulcer. The E, A and P components describe aetiology, anatomy and pathophysiology (reflux, obstruction or both).

**Management:**
1. Confirm the diagnosis: ABPI, then venous duplex to map reflux and obstruction.
2. Compression is the cornerstone: multilayer (four-layer) or short-stretch bandage systems, or two-layer ulcer stocking kits, delivering about 40 mmHg at the ankle when the ABPI permits; reapplied weekly or when strike-through occurs.
3. Leg elevation above heart level when resting, walking and ankle exercises to restore the calf pump, weight loss.
4. Wound bed preparation: cleansing, sharp debridement of slough, an absorbent dressing for exudate, emollients and topical steroid for venous eczema (avoid sensitising topical antibiotics and lanolin).
5. Pentoxifylline (400 mg orally three times daily) improves healing when added to compression in Cochrane analyses and is an option where it is available and affordable.
6. Correct superficial reflux: early endovenous ablation (EVRA trial) shortened time to healing, and superficial venous surgery with compression (ESCHAR trial) reduced recurrence compared with compression alone.
7. Split-thickness skin grafting (often meshed or pinch grafts) for large clean ulcers that are slow to epithelialise, with compression continued after the graft takes.
8. Lifelong class 2 or 3 compression stockings after healing to prevent recurrence.

### Arterial (ischaemic) ulcers

**Causes:** atherosclerotic peripheral arterial disease (smokers, diabetes, hypertension, dyslipidaemia, renal failure), thromboangiitis obliterans (Buerger''s disease) in young male smokers, embolism, arterial injury, and vasospastic and small-vessel disease.

- **Site:** toes, the tips and between the toes, the heel, the dorsum of the foot, over the malleoli and other pressure points
- **Shape and edge:** punched out, well defined, regular
- **Floor:** pale with little or no granulation, often black necrosis; tendons may be exposed; little exudate
- **Surrounding skin:** cold, shiny, thin and hairless; thickened nails; pallor on elevation and dependent rubor (Buerger''s sign); capillary refill delayed
- **Pain:** severe, worse at night and on elevation, relieved by hanging the leg over the side of the bed; patients often sleep sitting in a chair, causing dependent oedema that can mislead you into thinking the ulcer is venous
- **Pulses:** reduced or absent; ABPI usually below 0.9 (falsely normal or high when arteries are calcified)

**Fontaine stages:** I asymptomatic; II intermittent claudication (IIa mild, IIb moderate to severe); III ischaemic rest pain; IV ulceration or gangrene. **Rutherford categories** grade 0–6, with categories 5 (minor tissue loss) and 6 (major tissue loss) corresponding to ulcers and gangrene. An ischaemic ulcer means **chronic limb-threatening ischaemia**.

**Management:**
1. Urgent vascular assessment: toe pressures or transcutaneous oxygen (values below about 30 mmHg suggest poor healing potential), arterial duplex, and CT or catheter angiography when revascularisation is being planned.
2. Revascularisation (endovascular angioplasty or surgical bypass) is the only treatment that heals a significantly ischaemic ulcer.
3. Best medical therapy: stop smoking, antiplatelet therapy, a statin, control of diabetes and blood pressure, analgesia.
4. Keep dry necrosis and dry gangrene dry and do not debride it until perfusion is restored; debride wet gangrene and infection urgently.
5. No compression when the ABPI is below 0.5, and none in suspected critical ischaemia.
6. Minor or major amputation when revascularisation is impossible or has failed and pain, sepsis or necrosis cannot be controlled.

### Mixed arterio-venous ulcers

Features of venous disease (gaiter site, pigmentation, lipodermatosclerosis, varicose veins) coexist with arterial insufficiency, typically with an ABPI of 0.5–0.8. They are increasingly common in older patients. Management combines reduced compression (applied by experienced staff, with close monitoring for pain, numbness or skin damage) with vascular assessment and, where indicated, revascularisation first. A venous ulcer that becomes more painful under compression should prompt a repeat ABPI.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 8, 'Non-specific ulcers II: neuropathic, diabetic, pressure and traumatic', 'These ulcers share a mechanical cause acting on tissue that cannot protect itself, either because the patient cannot feel injury or cannot move away from it.

### Neuropathic (trophic, perforating) ulcers

**Causes:** diabetes mellitus (by far the commonest), leprosy, spina bifida and myelomeningocele, spinal cord injury, peripheral nerve injury (sciatic, posterior tibial), alcoholic and nutritional neuropathy, HIV and drug-related neuropathy, tabes dorsalis, syringomyelia and hereditary sensory neuropathies.

- **Site:** weight-bearing points: under the first and fifth metatarsal heads, the heel, the tips of clawed toes and the apex of a Charcot deformity
- **Shape and edge:** punched out, surrounded by a thick rim of callus
- **Floor:** may be deep, sometimes down to bone or joint; sinus formation is common
- **Pain:** absent; patients often walk on the ulcer
- **Surrounding foot:** warm, dry, cracked skin; distended dorsal veins (arteriovenous shunting); clawed toes; pulses often present unless neuro-ischaemic
- **Testing:** 10 g monofilament, 128 Hz tuning fork, ankle reflexes; a probe that reaches bone strongly suggests osteomyelitis

### The diabetic foot ulcer

Diabetic foot ulcers may be neuropathic, ischaemic or neuro-ischaemic, and infection converts any of them into a limb-threatening emergency. Common grading systems:

| System | What it grades | Key points |
|---|---|---|
| Wagner | Depth and gangrene, grades 0–5 | 0 pre-ulcerative foot; 1 superficial ulcer; 2 deep to tendon or capsule; 3 deep with abscess or osteomyelitis; 4 forefoot gangrene; 5 whole-foot gangrene |
| University of Texas | Depth (grade 0–3) and stage (A clean, B infected, C ischaemic, D infected and ischaemic) | Predicts amputation better than depth alone |
| WIfI (Society for Vascular Surgery) | Wound, ischaemia and foot infection, each 0–3 | Estimates amputation risk and benefit of revascularisation |
| IWGDF/IDSA infection | Uninfected, mild, moderate, severe | Guides antibiotic route and admission |

**Management principles (IWGDF):**
1. Offloading: a non-removable knee-high device (total contact cast or a walker made irremovable) is the first choice for a plantar neuropathic ulcer; removable walkers and therapeutic footwear when casting is contraindicated or unavailable.
2. Assess perfusion in every patient: pulses, ABPI and toe pressures (ABPI is often falsely normal), and refer for revascularisation if ischaemic.
3. Treat infection: deep tissue specimens for culture (not superficial swabs), urgent surgical drainage of abscesses and debridement of necrotic tissue, empirical antibiotics adjusted to culture; X-ray and, where available, MRI for osteomyelitis.
4. Sharp debridement of callus and non-viable tissue at every visit.
5. Metabolic control and nutrition; stop smoking.
6. Education and protective footwear after healing; recurrence rates are high, so the healed foot is a foot in remission.

### Pressure ulcers (pressure injuries)

On the leg and foot, pressure ulcers occur over the heel, malleoli, fibular head and the lateral border of the foot in immobile patients: the elderly, the critically ill, patients with spinal cord injury or stroke, and those in plaster casts. The NPIAP system stages them as stage 1 (non-blanchable erythema of intact skin), stage 2 (partial-thickness skin loss with exposed dermis), stage 3 (full-thickness skin loss with visible fat), stage 4 (full-thickness tissue loss with exposed fascia, muscle, tendon or bone), unstageable (base obscured by slough or eschar) and deep tissue pressure injury (persistent non-blanchable deep red, maroon or purple discoloration). Treat by relieving pressure (repositioning, heel offloading boots, pressure-redistributing surfaces), correcting nutrition, debriding, managing infection and, for selected deep ulcers in motivated patients, flap closure. Stable dry heel eschar in an ischaemic foot is usually left intact.

### Traumatic ulcers

- **Mechanical:** lacerations and abrasions that fail to heal; friction from ill-fitting shoes; degloving injuries; pretibial lacerations in the elderly with thin skin.
- **Physical:** thermal burns, cold injury, electrical injury, and radiation ulcers (late, painful, with a poorly vascularised fibrotic bed that usually needs excision and flap cover).
- **Chemical:** caustic agents, extravasation of intravenous drugs and contrast, injection injuries, and caustic herbal or traditional applications, which are a frequent local cause of deep full-thickness ulcers.
- **Iatrogenic:** plaster and splint sores, tight bandages, tourniquet injury, compression applied to an ischaemic leg.
- **Snakebite:** cytotoxic envenoming (for example by the carpet viper, Echis ocellatus, in northern Nigeria) can cause extensive necrosis and a chronic ulcer; tight tourniquets and incisions worsen it.
- **Factitious (dermatitis artefacta):** bizarre geometric shapes, straight edges, sites the patient can reach, ulcers that heal under occlusive plaster and recur when it is removed; approach with tact and psychiatric support.

Traumatic ulcers become chronic through infection, repeated trauma, poor nutrition, an unrecognised vascular or haematological cause, or harmful applications.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 9, 'Non-specific ulcers III: tropical, haematological and inflammatory', 'This group contains several ulcers that are particularly important in Nigerian practice and that examiners favour because they test clinical recognition.

### Tropical (phagedenic) ulcer

**Who:** children and young adults in rural tropical communities, often malnourished, after minor trauma in warm, wet conditions; farm workers and school children walking barefoot.

**Cause:** polymicrobial: Fusobacterium species (notably Fusobacterium ulcerans) with spirochaetes (Treponema vincentii) and other anaerobes, acting on tissue made vulnerable by malnutrition and trauma.

- **Site:** lower third of the leg, anterolateral surface, and dorsum of the foot; usually single
- **Acute phase:** a painful papule, pustule or haemorrhagic blister that breaks down within days into a rapidly spreading ulcer with a raised, oedematous, slightly undermined edge, a foul-smelling grey, brown or green sloughy floor and profuse discharge; regional nodes are usually not enlarged and systemic upset is mild
- **Chronic phase:** after weeks the ulcer stops spreading; the edge becomes thick, raised and callous, the floor pale and fibrotic, and the base fixed; it may reach the periosteum and cause periostitis and new bone formation on the tibia
- **Complications:** chronic non-healing ulcer, contractures and equinus deformity, osteomyelitis, exposed bone, and squamous cell carcinoma (Marjolin''s ulcer) decades later

**Treatment:** in the acute phase, penicillin and/or metronidazole at standard doses, cleansing, elevation and rest, and nutritional rehabilitation; most acute ulcers then heal or become small. In the chronic phase antibiotics achieve little: excise the callous ulcer and fibrotic base to healthy bleeding tissue and apply a split-thickness skin graft, or a flap if bone is exposed. Biopsy any long-standing tropical ulcer before closure.

### Sickle cell leg ulcers

- Mostly HbSS (less often HbSC and sickle beta thalassaemia); onset usually in adolescence or early adulthood, more often in males
- **Site:** around the medial or lateral malleolus; often bilateral; may become circumferential
- **Features:** painful, often out of proportion to size; punched out or with a sloping edge; sloughy floor; surrounding hyperpigmentation; very slow healing and frequent recurrence
- **Associations:** haemolytic severity (low haemoglobin, high reticulocytes, high lactate dehydrogenase), pulmonary hypertension and priapism (the haemolysis–endothelial dysfunction phenotype)
- **Mechanism:** vaso-occlusion, low nitric oxide bioavailability, anaemia, venous incompetence, minor trauma and infection

**Management:**
1. Joint care with the haematologist: assess transfusion needs, folate, nutrition and zinc status.
2. Bed rest and elevation; compression if tolerated and the ABPI is normal.
3. Regular cleansing, gentle debridement, moisture-balancing dressings, and treatment of infection guided by culture.
4. Adequate analgesia, which is often needed and often neglected.
5. Hydroxyurea (hydroxycarbamide) has been reported to cause painful malleolar ulcers (well documented in myeloproliferative disease; in sickle cell disease the association is debated, and most ulcers occur without it). Some ulcers heal when it is stopped, but the decision rests with the haematologist because the drug reduces crises and acute chest syndrome.
6. Skin grafts and flaps are used for large refractory ulcers, but graft loss and recurrence are common; transfusion support before surgery is often advised.
7. Protect healed skin: stockings, protective footwear and avoiding trauma.

### Hypertensive and vasculitic ulcers

- **Martorell hypertensive ischaemic leg ulcer:** caused by subcutaneous arteriolosclerosis in long-standing, often poorly controlled hypertension, frequently with diabetes. It presents as a very painful ulcer on the lateral or posterolateral lower leg or over the Achilles tendon, with a red to violaceous edge and black necrosis, and spreads in early phases. Foot pulses are normal. Biopsy of the edge shows arteriolar wall thickening and medial calcification. Treat by controlling blood pressure, analgesia, early necrosectomy and split-skin grafting, which also relieves pain.
- **Vasculitic ulcers:** rheumatoid arthritis, systemic lupus erythematosus, polyarteritis nodosa, granulomatosis with polyangiitis, cryoglobulinaemia and systemic sclerosis. Usually multiple, painful and punched out, with purpura, livedo reticularis or digital infarcts. Investigate with inflammatory markers, an autoimmune screen (ANA, rheumatoid factor, ANCA, complement), hepatitis B and C serology, urinalysis, and a deep biopsy; treat the underlying disease with the rheumatologist.

### Pyoderma gangrenosum and other inflammatory ulcers

- **Pyoderma gangrenosum:** a neutrophilic dermatosis that begins as a tender pustule and rapidly enlarges into a very painful ulcer with a violaceous, undermined edge and a purulent, necrotic floor; it heals with cribriform scars. Associations include inflammatory bowel disease, inflammatory arthritis and haematological disorders (myeloma, myelodysplasia, leukaemia). It is a diagnosis of exclusion: biopsy the edge to show a neutrophilic infiltrate and to exclude infection, vasculitis and malignancy. The 2018 Delphi consensus criteria require one major criterion (neutrophilic infiltrate on biopsy of the ulcer edge) and at least four of eight minor criteria. **Pathergy** means that debridement, grafting or even a biopsy can enlarge the ulcer, so avoid surgery in the active phase. Treat with systemic corticosteroids or ciclosporin, or biologics for refractory disease, with gentle non-adherent dressings.
- **Necrobiosis lipoidica:** yellow-brown atrophic shiny plaques on the shins, associated with diabetes, which may ulcerate.
- **Calciphylaxis:** very painful necrotic ulcers with livedo in end-stage renal disease.
- **Lymphoedema-related ulceration:** weeping, papillomatous skin with lymphorrhoea; in tropical Africa think of filarial lymphoedema and podoconiosis (non-filarial elephantiasis from barefoot contact with irritant volcanic clay soils).
- **Infective non-specific ulcers:** ecthyma (streptococcal or staphylococcal punched-out crusted ulcers), ulcers left after necrotising soft tissue infection, and ulcers in injecting drug users.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 10, 'Specific ulcers', 'Specific ulcers are caused by a particular organism or disease and usually have a characteristic appearance and a confirmatory test. Their importance lies in the fact that they have a specific cure: a Buruli ulcer treated with antibiotics, a gumma treated with penicillin, or a tuberculous ulcer treated with anti-tuberculous chemotherapy will heal, whereas grafting it without treating the cause usually fails.

### Tuberculous ulcer

**Forms in the skin:** scrofuloderma (breakdown of skin over a caseating lymph node, bone or joint, the commonest form), lupus vulgaris (chronic plaques with apple-jelly nodules on diascopy), tuberculous chancre (primary inoculation), tuberculosis verrucosa cutis (warty plaques after inoculation in a sensitised host) and tuberculous gumma (metastatic abscess).

- **Edge:** undermined; thin, bluish and friable
- **Floor:** pale, weak granulation with caseous material
- **Discharge:** thin, watery or yellow caseous
- **Surroundings:** sinuses, puckered scars, matted regional nodes; the ulcer may overlie a tuberculous bone or joint
- **Symptoms:** painless or mildly painful; ask about cough, weight loss, night sweats and contacts

**Investigations:** biopsy of the edge (caseating granulomas with epithelioid cells and Langhans giant cells; acid-fast bacilli on Ziehl-Neelsen stain), GeneXpert MTB/RIF on tissue or pus (which also detects rifampicin resistance), mycobacterial culture, chest X-ray, and an HIV test.

**Treatment:** standard anti-tuberculous chemotherapy under the national tuberculosis programme: 2 months of rifampicin, isoniazid, pyrazinamide and ethambutol, then 4 months of rifampicin and isoniazid, with pyridoxine; longer courses for bone and joint disease according to programme guidance. Surgery is limited to diagnostic biopsy, drainage, excision of residual nodes or sinus tracks, and grafting of large residual defects after chemotherapy has begun.

### Syphilitic ulcers and yaws

- **Primary chancre:** painless, indurated, clean-based genital ulcer with rubbery, painless inguinal nodes; rare on the leg.
- **Tertiary gumma:** the leg ulcer form. A painless subcutaneous swelling that breaks down into a punched-out ulcer with a firm, rubbery base and a ''wash-leather'' (chamois) slough on the floor; often over subcutaneous bone, especially the tibia, where gummatous periostitis may thicken the bone (the classic sabre tibia is a sign of congenital syphilis and of yaws rather than of acquired tertiary disease); serpiginous gummas may coalesce; heals with a thin, white, tissue-paper scar.
- **Investigations:** a non-treponemal test (VDRL or RPR; titre reflects activity) and a treponemal test (TPHA, TPPA or treponemal rapid test; stays positive for life); biopsy shows granulomas with plasma cells and endarteritis; test for HIV.
- **Treatment:** benzathine penicillin G 2.4 million units intramuscularly once weekly for three weeks for late syphilis, according to national STI guidelines; doxycycline is the usual alternative in penicillin allergy.

**Yaws** (Treponema pallidum subspecies pertenue) affects children in humid tropical areas. A primary ''mother yaw'' papilloma ulcerates and crusts; secondary papillomata and bone lesions follow; tertiary lesions produce destructive gummatous ulcers resembling tertiary syphilis. Serology cannot distinguish yaws from syphilis, so the age, setting and clinical picture decide. WHO recommends a single oral dose of azithromycin (30 mg/kg, maximum 2 g), with benzathine penicillin as the alternative.

### Buruli ulcer (Mycobacterium ulcerans)

A neglected tropical disease of West and Central Africa, associated with slow-flowing or stagnant water, swamps and riverine farming. Most patients are children aged 5–15 years, but any age can be affected.

**Pathology:** the lipid toxin **mycolactone** causes cell death in subcutaneous fat and suppresses the local immune response, producing extensive necrosis with little pain, fever or lymphadenopathy. Histology shows contiguous coagulative necrosis of fat with clumps of extracellular acid-fast bacilli and little inflammation.

**Clinical forms:** pre-ulcerative lesions (a painless mobile nodule, a papule, an indurated plaque, or diffuse non-pitting oedema of a whole limb segment, which may be mistaken for cellulitis), then ulceration. Osteomyelitis may complicate disease.

- **Edge:** extensively undermined, often far beyond the visible ulcer
- **Floor:** white-yellow ''cotton wool'' necrotic slough
- **Pain:** little or none; the patient is usually well
- **Site:** limbs, lower more often than upper; any part of the body

**WHO categories:** I, a single lesion under 5 cm in diameter; II, a single lesion 5–15 cm; III, a single lesion over 15 cm, multiple lesions, lesions at critical sites (eye, breast, genitalia) or osteomyelitis.

**Diagnosis:** IS2404 PCR on swabs from the undermined edge or fine-needle aspirates of pre-ulcerative lesions is the reference test; Ziehl-Neelsen microscopy is cheap but less sensitive; culture is slow (weeks to months); histology helps where PCR is unavailable.

**Treatment:**
1. WHO-recommended combination antibiotics for 8 weeks: rifampicin 10 mg/kg orally once daily plus clarithromycin 7.5 mg/kg orally twice daily. The randomised trial of Phillips and colleagues (which used extended-release clarithromycin once daily) showed this all-oral approach to be as effective as rifampicin with daily streptomycin injections, the regimen of the 2012 WHO guidance, which it has now replaced. Check the current national Buruli ulcer programme protocol, including for pregnancy.
2. Wound care with regular dressings; most category I and many category II lesions heal with antibiotics alone.
3. Surgery for large lesions after antibiotics have started: debridement of necrotic tissue and split-thickness skin grafting; extensive excision of healthy-looking tissue is no longer advised.
4. Physiotherapy, positioning and splinting from the start to prevent contractures, which are the main long-term disability.
5. Paradoxical reactions (temporary worsening or new lesions during or after treatment) are immune responses to killed bacilli, not treatment failure; continue therapy.

### Leprosy (Hansen''s disease) ulcers

Mycobacterium leprae damages peripheral nerves, and the common leprosy ulcer is a **plantar neuropathic (trophic) ulcer** under the metatarsal heads or the heel: painless, punched out and rimmed by callus, with anaesthesia, claw toes, foot drop (common peroneal nerve) and thickened peripheral nerves (posterior tibial, common peroneal, sural, ulnar, greater auricular). Ulcers may also arise in lepromatous skin lesions, in type 2 reactions (erythema nodosum leprosum) and in Lucio phenomenon.

**Diagnosis:** the WHO cardinal signs (definite loss of sensation in a pale or reddish skin patch, a thickened or enlarged peripheral nerve with loss of sensation or weakness, or acid-fast bacilli in a slit-skin smear).

**Treatment:** WHO multidrug therapy through the national leprosy programme (rifampicin, dapsone and clofazimine; 6 months for paucibacillary and 12 months for multibacillary disease under current WHO guidance), corticosteroids for neuritis and reactions, rest and offloading of the ulcer (plaster casts work well), protective footwear and self-care education. Squamous carcinoma can develop in long-standing leprosy ulcers.

### Cutaneous leishmaniasis and fungal ulcers

- **Cutaneous leishmaniasis** is transmitted by sandflies and occurs in the Sahel and savanna belt, including northern Nigeria. A papule on an exposed site enlarges over weeks into a painless ulcer with a raised, indurated ''volcano'' edge and a crusted floor, sometimes with satellite nodules along lymphatics (sporotrichoid spread). Diagnosis is by slit-skin smear, aspirate or biopsy showing amastigotes (Leishman-Donovan bodies), or PCR. Small lesions may heal spontaneously over months, leaving a scar; larger, multiple or disfiguring lesions need intralesional or systemic antimonials or other specialist treatment.
- **Mycetoma (Madura foot):** a chronic granulomatous infection after thorn inoculation, causing painless swelling of the foot with multiple discharging sinuses and grains; the surface may ulcerate and bone is invaded late. Black grains suggest eumycetoma (fungal); white or yellow grains suggest actinomycetoma (bacterial). Diagnose by biopsy and grain culture; actinomycetoma responds to prolonged antibiotics, whereas eumycetoma needs antifungals and often surgical excision or amputation.
- **Chromoblastomycosis:** slowly growing warty nodules and plaques on the leg that ulcerate; sclerotic (Medlar) bodies on histology.
- **Sporotrichosis:** nodular ulcers in a line along the lymphatics after inoculation.

### Other specific ulcers

- **Cutaneous diphtheria:** a punched-out ulcer with a grey adherent membrane; important as a source of outbreaks.
- **Chancroid** (Haemophilus ducreyi): painful, ragged, purulent genital ulcer with suppurative inguinal nodes (buboes); has also been reported as a cause of non-genital chronic skin ulcers in children in the tropics.
- **Atypical mycobacteria** such as Mycobacterium marinum (fish tank granuloma) and rapidly growing mycobacteria after injections or surgery.
- **Amoebic ulceration** of the skin (rare), usually perianal or around a colostomy or drain site.
- **Guinea worm (dracunculiasis):** formerly a major cause of leg ulcers and septic arthritis in Nigeria; WHO certified Nigeria free of transmission in 2013, so it is now of historical interest only.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 11, 'Neoplastic (malignant) ulcers', 'A malignant ulcer either starts as a tumour that ulcerates, or arises in a long-standing ulcer or scar. Every chronic ulcer should be examined with malignancy in mind, because a missed malignant ulcer is the most consequential error in leg ulcer practice.

### Marjolin''s ulcer

Malignant change, almost always **well-differentiated squamous cell carcinoma**, arising in a chronic ulcer or scar. Basal cell carcinoma, melanoma and sarcomas are rare.

**Predisposing lesions:** burn scars (the commonest, especially unhealed or repeatedly breaking down scars over joints), chronic tropical ulcers, chronic osteomyelitis sinuses, venous ulcers, pressure ulcers, leprosy ulcers, radiation scars and long-standing traumatic wounds.

**Latency:** the chronic type is usually diagnosed decades after the original injury (averages of about 30 years are commonly reported); an acute type within a year of injury is rare and controversial.

**Pathogenesis (proposed):** chronic irritation and repeated cycles of breakdown and repair; poor vascularity and lymphatic obliteration in scar, which may reduce immune surveillance (scar as an immunologically privileged site); toxins and co-carcinogens; and genetic mutations in the chronically proliferating epithelium.

**Features that should raise suspicion:**
- A change in behaviour: sudden enlargement, new pain, new bleeding
- Raised, everted or rolled edge
- Exuberant, friable, cauliflower-like granulation
- Increased foul discharge
- Induration and fixity of the base
- Enlarged, hard inguinal or popliteal nodes

It may be painless because scar has few nerve endings, and it grows slowly at first because scar is poorly vascularised, but once it breaches the scar it is aggressive, with a higher rate of nodal metastasis and a worse prognosis than ordinary cutaneous squamous carcinoma, particularly on the lower limb.

**Diagnosis and staging:**
1. Multiple incisional biopsies from the edge and from the centre (or excision biopsy of small lesions); a single biopsy can miss the tumour, and a benign result from one biopsy does not exclude malignancy if suspicion remains.
2. Plain X-ray and, where available, MRI or CT of the limb to assess bone invasion.
3. Clinical and ultrasound assessment of regional nodes, with fine-needle aspiration of suspicious nodes.
4. Chest X-ray (or CT) for pulmonary metastases.

**Treatment:**
1. Wide local excision with clear margins (margins of 2 cm or more are commonly used) including the scar, with frozen section or delayed reconstruction when margins are uncertain.
2. Reconstruction with a split-thickness skin graft on a healthy bed, or a local, regional or free flap over exposed bone, tendon or joint.
3. Amputation when bone or a major joint is invaded, when the tumour cannot be excised with clear margins while preserving a useful limb, or when sepsis and destruction make the limb useless.
4. Therapeutic lymph node dissection for clinically involved nodes; the role of prophylactic dissection is debated, and practice differs between centres.
5. Adjuvant radiotherapy for close margins, nodal disease or unresectable tumours.

**Prevention:** early excision and grafting of deep burns; no chronic ulcer left unhealed for years; and biopsy of any chronic ulcer or scar that changes.

### Squamous cell carcinoma (epithelioma)

Arises de novo on sun-damaged skin, in people with albinism (a major risk group in Nigeria, in whom tumours appear from early adulthood), in chronic scars and ulcers, after radiation or arsenic exposure, and in immunosuppressed patients, including those with HIV.

- **Edge:** raised and everted
- **Floor:** necrotic, cauliflower-like, bleeds easily on touch
- **Base:** indurated, may be fixed to deep structures
- **Discharge:** blood-stained and foul
- **Nodes:** hard, enlarged and later fixed when involved

Treatment is surgical excision with clear margins (commonly 4–6 mm for low-risk tumours and wider for high-risk ones), with nodal management and radiotherapy for advanced disease. In albinism, regular skin surveillance, sun protection and early excision of premalignant keratoses save lives.

### Basal cell carcinoma (rodent ulcer)

Mostly on the face and other sun-exposed skin; uncommon on the leg and uncommon in dark skin, but frequent in people with albinism. A slowly growing nodule ulcerates centrally, leaving an ulcer with a **raised, rolled, pearly edge**, fine telangiectasia over the edge, and a crusted centre that bleeds intermittently. Pigmented basal cell carcinoma may mimic melanoma. It invades locally (''rodent'') and very rarely metastasises. Treat by excision with margins (about 4 mm for small well-defined tumours), Mohs micrographic surgery for high-risk sites, or radiotherapy in patients unfit for surgery.

### Acral lentiginous melanoma

In black Africans the commonest melanoma subtype is **acral lentiginous melanoma** of the sole, the heel and the nail unit. It often presents late as an ulcerated, fungating, sometimes amelanotic mass misdiagnosed for months as a ''non-healing ulcer'', a fungal infection, a diabetic foot ulcer, a pyogenic granuloma or trauma.

**Clues:** a history of a pigmented patch that changed; irregular pigmentation at the edge or on the surrounding skin; Hutchinson''s sign (pigment extending onto the nail fold) in subungual melanoma; satellite or in-transit nodules along the leg; enlarged inguinal nodes; weight loss and hepatomegaly in advanced disease.

**Diagnosis:** excision biopsy with a narrow margin for small lesions, or incisional biopsy of the thickest part of a large lesion. Breslow thickness and ulceration determine the T stage, prognosis and excision margin. Never cauterise, curette or shave a suspected melanoma.

**Treatment:** wide local excision with margins based on Breslow thickness (1 cm for tumours up to 1 mm thick, 1–2 cm for 1–2 mm, and 2 cm for thicker tumours), reconstruction of the weight-bearing heel with a flap where possible, ray or digital amputation for subungual tumours, nodal staging and dissection for involved nodes, and systemic therapy where available. Late presentation is the main reason for the poor survival reported in African series.

### Kaposi sarcoma and other malignant ulcers

- **Kaposi sarcoma** (human herpesvirus 8): purple-brown macules, plaques and nodules on the feet and legs, often with woody lymphoedema, which can ulcerate, bleed and become infected. Endemic African and HIV-associated forms are both seen. Diagnose by biopsy and test for HIV. Treatment is antiretroviral therapy for HIV-associated disease, chemotherapy (for example liposomal anthracyclines or paclitaxel where available) or radiotherapy for symptomatic or extensive disease, with local wound care.
- **Soft tissue sarcomas and dermatofibrosarcoma protuberans** that ulcerate through the skin; never shell out a soft tissue mass without imaging and core biopsy.
- **Cutaneous lymphoma**, including mycosis fungoides in its tumour stage.
- **Metastatic deposits** in the skin from breast, lung, kidney, gut or melanoma.
- **Merkel cell carcinoma** (rare): a rapidly growing red nodule on sun-exposed skin in older or immunosuppressed patients.

### When to biopsy a leg ulcer

- Any ulcer that has not healed or substantially improved after **12 weeks** of appropriate treatment
- An atypical site, appearance or behaviour for the presumed cause
- A raised, rolled or everted edge, or exuberant friable granulation
- Sudden change in a long-standing ulcer or scar
- Pigmentation, or any suspicion of melanoma
- Suspected specific infection (tuberculosis, Buruli, leishmaniasis, fungal) or vasculitis
- Before grafting a chronic ulcer of uncertain cause

**Technique:** take a wedge or punch biopsy from the edge including adjacent normal skin and the ulcer floor; for large ulcers take several samples from different areas; send one sample in formalin for histology and one fresh (in saline, not formalin) for microbiology including mycobacterial culture and PCR when infection is suspected. In suspected pyoderma gangrenosum, take the biopsy despite the risk of pathergy, because missing infection or cancer is worse.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 12, 'Bedside differential diagnosis', 'The table below summarises the features that distinguish the commoner ulcers. In practice several features are combined: an ulcer that does not fit the pattern of its presumed cause should be biopsied.

| Type | Typical site | Edge | Floor | Pain |
|---|---|---|---|---|
| Venous | Medial gaiter area | Sloping, irregular | Granulation, heavy exudate | Mild, eased by elevation |
| Arterial | Toes, heel, dorsum, pressure points | Punched out | Pale, necrotic | Severe, worse on elevation |
| Neuropathic | Metatarsal heads, heel | Punched out with callus rim | Deep, may reach bone | Painless |
| Tropical | Lower third of leg, anterolateral | Raised, then callous | Grey, foul slough | Painful when acute |
| Sickle cell | Around the malleoli | Sloping or punched out | Sloughy | Painful |
| Martorell | Lateral calf, Achilles region | Violaceous | Black necrosis | Very severe |
| Pyoderma gangrenosum | Shins, often multiple | Violaceous, undermined | Purulent, necrotic | Very severe |
| Tuberculous | Over nodes, bones, joints | Undermined, bluish | Caseous, pale | Mild |
| Gumma | Over the tibia | Punched out | Wash-leather slough | Painless |
| Buruli | Limbs, often a child | Widely undermined | Cotton-wool slough | Painless |
| Leishmaniasis | Exposed skin | Raised, indurated | Crusted | Painless |
| SCC or Marjolin | Scar or chronic ulcer | Raised, everted | Cauliflower, bleeds | Variable |
| BCC | Face (rare on leg) | Rolled, pearly | Crusted | Painless |
| Acral melanoma | Sole, heel, nail unit | Irregular, may be pigmented | Fungating | Variable |

### Pain as a diagnostic clue

Painless ulcers: neuropathic (diabetes, leprosy), Buruli, gumma, leishmaniasis, early malignant ulcers, and ulcers in scars. Very painful ulcers: arterial, Martorell, pyoderma gangrenosum, vasculitis, sickle cell, calciphylaxis, acute tropical ulcer, and infected ulcers. A previously painless ulcer that becomes painful has changed: think of infection, ischaemia or malignant transformation.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 13, 'Investigations and their interpretation', 'Investigations follow the clinical diagnosis; they are not a substitute for it. Choose them in three tiers: those every chronic ulcer needs, those that confirm a suspected cause, and those that plan surgery.

### Baseline tests for every chronic ulcer

| Test | What it tells you |
|---|---|
| Full blood count | Anaemia delays healing; leucocytosis suggests infection; reticulocytosis with anaemia suggests haemolysis |
| Haemoglobin electrophoresis (genotype) | HbSS or HbSC in a young patient with a malleolar ulcer |
| Fasting glucose and HbA1c | Undiagnosed or uncontrolled diabetes |
| Urea, creatinine and electrolytes | Renal failure, contrast safety, drug dosing |
| Serum albumin and nutritional screen | Malnutrition; albumin also falls with inflammation, so interpret alongside clinical assessment |
| ESR and C-reactive protein | Raised in infection, osteomyelitis, vasculitis and malignancy; useful to follow treatment of osteomyelitis |
| HIV test (with consent) | Affects the differential (Kaposi sarcoma, tuberculosis, atypical infections) and treatment |
| Syphilis serology | Gumma, and as part of HIV care |
| ABPI | Arterial status and safety of compression |

### Tests that confirm the cause

- **Wound microbiology:** a superficial swab grows colonisers and should be taken only when there are clinical signs of infection, after cleansing, using the Levine technique (rotate the swab over 1 cm² with enough pressure to express fluid); deep tissue or bone samples are far more reliable. Treat the patient, not the swab.
- **Mycobacterial tests:** Ziehl-Neelsen stain, GeneXpert MTB/RIF (tuberculosis), IS2404 PCR (Buruli ulcer), mycobacterial culture.
- **Histology:** the definitive test for malignancy, tuberculosis, vasculitis, leishmaniasis, deep fungal infection, Martorell ulcer and pyoderma gangrenosum.
- **Venous duplex:** maps superficial, perforator and deep reflux and obstruction before ablation or surgery.
- **Arterial imaging:** arterial duplex, CT angiography or catheter angiography when revascularisation is being considered; toe pressures and transcutaneous oxygen predict healing potential.
- **Autoimmune screen:** ANA, rheumatoid factor, ANCA, complement, cryoglobulins and hepatitis serology for suspected vasculitis.

### Imaging for bone and deep tissue

- **Plain X-ray:** periosteal reaction, cortical erosion, sequestrum, gas in soft tissue, foreign bodies, Charcot changes; bone changes lag behind infection by 2–3 weeks, so a normal early film does not exclude osteomyelitis.
- **Probe-to-bone test:** a sterile metal probe that reaches bone in a diabetic foot ulcer strongly supports osteomyelitis, especially in a high-risk patient; a negative test in a low-risk patient makes it less likely. Combine it with X-ray and inflammatory markers rather than using it alone.
- **MRI:** the most accurate imaging for osteomyelitis and for the extent of tumour invasion; limited availability and cost locally.
- **Ultrasound:** collections, nodal assessment and guided aspiration.
- **CT:** bone destruction, staging of malignancy, and surgical planning.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 14, 'Management: a step-by-step algorithm', 'Management of any chronic leg ulcer follows the same sequence: diagnose the cause, correct the patient, prepare the wound bed, close the wound, and prevent recurrence. The commonest reason for failure is skipping the first step.

### The algorithm

1. Take a full history and examine the ulcer, limb and patient systematically.
2. Exclude malignancy first: biopsy any ulcer with suspicious features, any ulcer in a scar that has changed, and any ulcer that has failed 12 weeks of correct treatment.
3. Identify and treat specific causes: tuberculosis, syphilis, yaws, Buruli ulcer, leprosy, leishmaniasis and deep fungal infection have specific drug treatment that must start before surgery.
4. Define the mechanism of a non-specific ulcer: measure the ABPI, assess sensation, look for venous disease, check the haemoglobin genotype, glucose, blood pressure and drug history.
5. Correct systemic factors: glycaemic control, anaemia, nutrition (protein, energy, vitamins and zinc), smoking cessation, blood pressure, oedema and heart failure, immunosuppressive drugs where possible.
6. Treat the mechanism: compression for venous ulcers, revascularisation for ischaemic ulcers, offloading for neuropathic and pressure ulcers, haematology care for sickle cell ulcers, immunosuppression for pyoderma gangrenosum and vasculitis.
7. Prepare the wound bed using the TIME principles: Tissue (debride non-viable tissue), Infection and inflammation (treat clinical infection systemically, use topical antiseptics for local critical colonisation, disrupt biofilm), Moisture (balance exudate with appropriate dressings), and Edge (refresh a non-advancing edge, consider biopsy or adjuncts).
8. Measure progress: if the area has not reduced by about 40% in 4 weeks, reassess the diagnosis and plan.
9. Close the wound when the bed is healthy: by secondary intention for small ulcers, or by skin grafting or flap cover.
10. Prevent recurrence: lifelong compression for venous disease, footwear and foot care for neuropathic feet, surveillance of scars, education, and regular review.

### Debridement and dressings

- **Sharp or surgical debridement** is the fastest way to convert a chronic wound into an acute one; it removes necrotic tissue, senescent cells and biofilm. Do it at the bedside for small ulcers and in theatre for extensive ulcers, deep infection or when exposing bone. Do not sharply debride dry ischaemic necrosis before revascularisation, or pyoderma gangrenosum.
- **Other methods:** autolytic (hydrogels and occlusive dressings), enzymatic, mechanical (wet-to-dry gauze is painful and non-selective but available), and larval (maggot) therapy where available.
- **Dressing choice** follows the wound: hydrogels for dry sloughy wounds, alginates and foams for heavy exudate, non-adherent contact layers for fragile beds, and antimicrobial dressings (silver, iodine, honey) for short periods in locally infected wounds. Medical-grade honey and diluted antiseptics (for example dilute acetic acid for Pseudomonas) are cheap and useful.
- **Negative pressure wound therapy** reduces exudate and oedema and promotes granulation, and is useful to prepare a large clean ulcer for grafting and to secure a graft; improvised systems are widely used in Nigerian hospitals but require careful monitoring.

### Antibiotics: when and when not

All chronic ulcers are colonised, so antibiotics are not given simply because a swab grows bacteria. Give systemic antibiotics for clinical infection: spreading cellulitis, lymphangitis, increasing pain, purulent discharge, fever, crepitus, or deep infection and osteomyelitis. Choose empirically by likely organisms (streptococci and staphylococci in most leg ulcer infections; polymicrobial including anaerobes and Gram-negative organisms in moderate to severe diabetic foot infection), take deep specimens first, and narrow according to culture. Specific ulcers need specific regimens (anti-tuberculous therapy, penicillin for syphilis, rifampicin and clarithromycin for Buruli ulcer). Avoid long courses of topical antibiotics, which sensitise skin and select resistant organisms.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 15, 'Operative principles: excision, grafting, flaps, amputation', 'Surgery closes ulcers whose cause has been corrected; it does not cure ulcers whose cause persists. A graft on a venous ulcer without compression, or on a gumma without penicillin, will fail.

### Preparing for closure

- The bed should be flat, red, granulating and bleeding when scratched, with minimal slough and controlled exudate.
- Quantitative bacteriology (the classic threshold for graft failure is more than 100,000 organisms per gram of tissue) is rarely available locally; as a clinical rule, beta-haemolytic streptococci (Streptococcus pyogenes) on a recent swab mean a graft is likely to fail, so treat them before grafting. Pseudomonas also reduces take.
- Chronic callous ulcers need **excision of the callous edge and fibrotic base** down to healthy, bleeding tissue (converting it to an acute wound) before grafting; grafting onto a chronic pale base fails.
- Haemoglobin, albumin and glucose should be optimised; patients with sickle cell disease may need transfusion support.

### Skin grafts

- **Split-thickness skin grafts** are the workhorse for leg ulcers; meshing (for example 1.5:1) lets exudate escape and increases coverage. Harvest from the thigh, secure with sutures or staples, and immobilise with a bolster or negative pressure dressing.
- **Pinch and punch grafts** are simple, can be done under local anaesthesia, and suit small venous ulcers.
- Graft take depends on a vascularised bed, close contact, immobility and absence of infection; failure is usually due to haematoma, seroma, shear or infection.
- **Postoperative care:** elevate the limb for the first several days, then mobilise gradually with compression (for venous ulcers); inspect the graft at about 3–5 days, earlier if infection is suspected.

### Flaps and amputation

- **Flaps** are needed when bone without periosteum, tendon without paratenon, joints, hardware or neurovascular structures are exposed, or after wide excision of malignancy. In the leg the options by third are: upper third, gastrocnemius muscle flaps; middle third, soleus muscle flaps; lower third and foot, fasciocutaneous flaps (including the reverse sural artery flap), local rotation and transposition flaps, cross-leg flaps where microsurgery is unavailable, and free flaps where expertise exists. Flaps in a radiated or ischaemic field need careful assessment of perfusion first.
- **Amputation** is indicated for unreconstructable ischaemia with uncontrolled pain or sepsis, life-threatening infection (wet gangrene, necrotising infection), malignancy invading bone or joint when limb salvage is not possible, or a limb that will be less functional than a prosthesis. Choose the level by perfusion, soft tissue cover and prosthetic availability; preserve the knee whenever possible because it greatly improves walking with a prosthesis.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 16, 'Complications and prognosis', 'Complications arise from the ulcer, from its cause and from treatment.

### Complications of chronic leg ulcers

- **Infection:** cellulitis, lymphangitis, abscess, necrotising soft tissue infection and septicaemia; tetanus in unimmunised patients (give tetanus prophylaxis).
- **Osteomyelitis and periostitis** beneath tibial and foot ulcers.
- **Haemorrhage** from eroded varices or vessels, or from a malignant ulcer.
- **Contractures** and joint stiffness (especially equinus at the ankle), which disable the calf pump and perpetuate venous ulceration; Buruli and tropical ulcers are notorious.
- **Malignant change** (Marjolin''s ulcer).
- **Lymphoedema** after repeated cellulitis.
- **Contact dermatitis** from topical agents.
- **Psychosocial consequences:** pain, odour, social isolation, depression, loss of work and schooling, and financial hardship.
- **Amputation and death** in ischaemic and diabetic disease and in neglected malignancy.

### Prognosis by type

- **Venous ulcers:** most heal with good compression within months, but recurrence is common without continued compression and correction of superficial reflux.
- **Arterial ulcers:** prognosis depends on successful revascularisation; chronic limb-threatening ischaemia carries a high risk of amputation and death.
- **Diabetic foot ulcers:** recurrence after healing is frequent, and mortality after a diabetic foot ulcer or major amputation is high, reflecting associated cardiovascular disease.
- **Sickle cell ulcers:** slow healing and frequent recurrence over many years.
- **Buruli ulcer:** cure with antibiotics is now the rule; the main burden is contracture and disability from late presentation.
- **Specific ulcers** generally heal well once the cause is treated.
- **Marjolin''s ulcer and acral melanoma:** prognosis depends on stage, and nodal involvement at presentation is common locally, which worsens survival.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 17, 'Special groups and resource-limited practice', 'Age, pregnancy and the resources available change both the differential diagnosis and the plan.

### Children and adolescents

- The differential is different: trauma, tropical ulcer, Buruli ulcer, yaws, sickle cell ulcers (from adolescence), ecthyma, burns and scald scars, and pressure ulcers in children with spina bifida or cerebral palsy. Venous and arterial ulcers are rare.
- Contractures develop quickly in growing children, so splinting and physiotherapy start early.
- Weight-based dosing for antibiotics; ensure immunisation including tetanus.
- Schooling and nutrition are part of treatment; consider child protection where injuries are unexplained.

### Older adults

- Venous, arterial, mixed, diabetic and pressure ulcers dominate; malignancy rises with age.
- Thin skin tears easily (pretibial lacerations become chronic ulcers); calcified arteries make the ABPI unreliable; polypharmacy and cognitive impairment affect concordance with compression and offloading.
- Nutritional deficiency, immobility and social isolation are common and must be addressed; involve family carers.

### Pregnancy

- Pregnancy increases venous pressure (gravid uterus, increased blood volume, progesterone-related venous dilatation) and the risk of deep vein thrombosis, so varicose veins and venous ulcers may worsen; compression and elevation are safe and are the mainstay, and venous interventions are generally deferred until after delivery.
- Sickle cell disease in pregnancy carries high maternal and fetal risk; leg ulcers need joint care with haematology and obstetrics.
- Drug choices change: avoid tetracyclines (including doxycycline), and use anti-tuberculous, anti-leprosy and anti-syphilitic regimens according to national programme guidance for pregnancy; benzathine penicillin is the treatment of choice for syphilis in pregnancy. Hydroxyurea is generally avoided in pregnancy.

### Practice in resource-limited settings

- **Diagnosis without Doppler:** pulses, capillary refill, Buerger''s test and the pattern of pain identify most arterial ulcers; when no Doppler is available and pulses are weak or absent, do not apply firm compression.
- **Compression without commercial systems:** well-applied crepe bandages in layers, Unna''s boot (zinc paste) or elastic stockings, taught to the patient and carer, are better than no compression in a confirmed venous ulcer with normal pulses.
- **Offloading without total contact casts:** plaster of Paris casts with a window, felt padding, crutches, adapted sandals and rest.
- **Histology delays:** send biopsies early, keep a register of awaited results, and do not graft a suspicious ulcer until the result is back.
- **Affordable wound care:** saline cleansing, honey, dilute acetic acid, gentian violet only on intact skin, improvised negative pressure therapy, and pinch grafts under local anaesthesia.
- **Harmful practices:** ask about and gently discourage caustic herbal applications, hot fomentations, scarification and tight bandages; work with families rather than against them.
- **Systems:** tuberculosis, leprosy and Buruli ulcer programmes provide free drugs and follow-up; link patients to them. Community health workers can identify early pre-ulcerative Buruli lesions.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 18, 'Exam tips', '- Answer classification questions with the three groups, three or more examples in each, and the reason for placing boundary cases such as tropical ulcer and the leprosy plantar ulcer
- Describe an ulcer in a fixed order: site, size, shape, number, edge, floor, base, discharge, depth, surrounding skin and regional nodes, then the limb and the patient
- Draw the five types of edge with an example of each; it is a favourite short-answer question
- Know the ABPI bands and what each means for compression, and remember that calcified arteries give falsely high readings
- Know the WHO Buruli categories, the diagnostic test (IS2404 PCR) and the 8-week rifampicin and clarithromycin regimen
- List the features of malignant change in a chronic ulcer and the steps in managing Marjolin''s ulcer, including when to amputate
- For any ulcer you are asked to manage, structure the answer: diagnose the cause, correct the patient, prepare the bed, close the wound, prevent recurrence'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'content', 19, 'Common mistakes to avoid', '- Treating an acral melanoma for months as a fungal, traumatic or diabetic ulcer
- Taking a single central biopsy from a suspected Marjolin''s ulcer, or grafting a changing chronic ulcer without biopsy
- Applying compression to a leg ulcer without measuring the ABPI, or trusting a high ABPI in a diabetic patient
- Debriding dry ischaemic necrosis before revascularisation, or debriding pyoderma gangrenosum
- Skin grafting a chronic ulcer without excising the callous edge and fibrotic base, or before treating the specific cause
- Prescribing antibiotics because a swab grew bacteria from a clinically uninfected ulcer
- Excising wide margins of healthy-looking tissue in Buruli ulcer instead of starting the 8-week antibiotic regimen first
- Forgetting physiotherapy and splinting, so that a healed ulcer leaves a disabling contracture'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'key_points', 20, 'Key points', '- A chronic leg ulcer is one that has not healed within 4–6 weeks; every chronic ulcer has a cause, and the cause decides treatment
- The classical classification divides ulcers into non-specific (commonest), specific (a particular organism or disease) and neoplastic (malignant)
- Use the classification as a diagnostic sieve: exclude malignancy first, then specific causes, then define the mechanism of a non-specific ulcer
- Venous ulcers: gaiter area, sloping edge, pigmentation and lipodermatosclerosis, palpable pulses; compression after ABPI is the cornerstone
- Arterial ulcers: punched out, painful at night and on elevation, absent pulses; revascularisation is the treatment and compression is contraindicated when ABPI is below 0.5
- Neuropathic ulcers: painless, punched out, callus rim, under pressure points; offloading plus treatment of infection and ischaemia
- Undermined edge: tuberculous, Buruli and pressure ulcers and pyoderma gangrenosum; everted edge: squamous carcinoma; rolled pearly edge: basal cell carcinoma
- Wash-leather slough means gumma; cotton-wool slough with wide painless undermining in a child means Buruli ulcer
- Buruli ulcer is diagnosed by IS2404 PCR and treated with rifampicin plus clarithromycin for 8 weeks, with surgery reserved for large lesions
- Sickle cell ulcers are painful malleolar ulcers of HbSS adolescents and young adults; they heal slowly and recur, and hydroxyurea has been reported to cause or aggravate them
- Marjolin''s ulcer is squamous carcinoma in a chronic ulcer or scar, usually after decades; take multiple biopsies from edge and centre
- Acral lentiginous melanoma of the sole is the commonest melanoma in black Africans and is often mistreated as a non-healing ulcer
- Biopsy any ulcer that fails to heal after 12 weeks of correct treatment or that looks or behaves atypically'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 'clinical_pearls', 21, 'Clinical pearls', '- A chronic burn scar ulcer in an adult is Marjolin''s ulcer until biopsies say otherwise; one benign biopsy is not enough if the edge is everted
- A painless deep ulcer under the first metatarsal head means a numb foot; test sensation and probe for bone before anything else
- Buruli lesions are larger than they look: the undermining often extends well beyond the visible edge, so plan excision and grafting on what you feel, not what you see
- A pigmented or fungating lesion on the sole of an African patient is acral melanoma until proven otherwise
- Hydroxyurea has been reported to cause painful malleolar ulcers; read the drug chart, but leave the decision to stop it to the haematologist
- An arterial ulcer patient who sleeps in a chair develops dependent oedema that mimics venous disease; feel the pulses and measure the ABPI
- An ulcer that becomes worse after debridement suggests pyoderma gangrenosum (pathergy)
- Ask every patient what has been applied to the ulcer; caustic herbal remedies are a common, unspoken cause of deep chronic ulcers locally');
    INSERT INTO article_references (article_id, reference_number, citation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 1, 'O''Connell PR, McCaskie AW, Sayers RD, eds. Bailey & Love''s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 2, 'Badoe EA, Archampong EQ, da Rocha-Afodu JT, eds. Principles and Practice of Surgery including Pathology in the Tropics. 4th ed. Accra: Ghana Publishing Corporation.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 3, 'Scottish Intercollegiate Guidelines Network. Management of chronic venous leg ulcers (SIGN 120). Edinburgh: SIGN; 2010.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 4, 'O''Donnell TF Jr, Passman MA, Marston WA, et al. Management of venous leg ulcers: clinical practice guidelines of the Society for Vascular Surgery and the American Venous Forum. J Vasc Surg. 2014;60(2 Suppl):3S–59S.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 5, 'Lurie F, Passman M, Meisner M, et al. The 2020 update of the CEAP classification system and reporting standards. J Vasc Surg Venous Lymphat Disord. 2020;8(3):342–352.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 6, 'Gohel MS, Heatley F, Liu X, et al. A randomized trial of early endovenous ablation in venous ulceration. N Engl J Med. 2018;378(22):2105–2114.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 7, 'Gohel MS, Barwell JR, Taylor M, et al. Long term results of compression therapy alone versus compression plus surgery in chronic venous ulceration (ESCHAR): randomised controlled trial. BMJ. 2007;335(7610):83.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 8, 'Armstrong DG, Boulton AJM, Bus SA. Diabetic foot ulcers and their recurrence. N Engl J Med. 2017;376(24):2367–2375.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 9, 'International Working Group on the Diabetic Foot. IWGDF Guidelines on the prevention and management of diabetes-related foot disease. 2023 update. Available at iwgdfguidelines.org.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 10, 'European Pressure Ulcer Advisory Panel, National Pressure Injury Advisory Panel, Pan Pacific Pressure Injury Alliance. Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. The International Guideline. 3rd ed. 2019.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 11, 'World Health Organization. Treatment of Mycobacterium ulcerans disease (Buruli ulcer): guidance for health workers. Geneva: WHO; 2012.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 12, 'Phillips RO, Robert J, Abass KM, et al. Rifampicin and clarithromycin (extended release) versus rifampicin and streptomycin for limited Buruli ulcer lesions: a randomised, open-label, non-inferiority phase 3 trial. Lancet. 2020;395(10232):1259–1267.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 13, 'Minniti CP, Eckman J, Sebastiani P, Steinberg MH, Ballas SK. Leg ulcers in sickle cell disease. Am J Hematol. 2010;85(10):831–833.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 14, 'Maverakis E, Ma C, Shinkai K, et al. Diagnostic criteria of ulcerative pyoderma gangrenosum: a Delphi consensus of international experts. JAMA Dermatol. 2018;154(4):461–466.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 15, 'Hafner J, Nobbe S, Partsch H, et al. Martorell hypertensive ischemic leg ulcer: a model of ischemic subcutaneous arteriolosclerosis. Arch Dermatol. 2010;146(9):961–968.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 16, 'Bazaliński D, Przybek-Mita J, Barańska B, Więch P. Marjolin''s ulcer in chronic wounds: review of available literature. Contemp Oncol (Pozn). 2017;21(3):197–202.');
    INSERT INTO article_self_assessments (article_id, question_number, question_text, option_a, option_b,
                                          option_c, option_d, option_e, correct_option, explanation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 1, 'A 9-year-old boy from a riverine farming community has a painless ulcer on the forearm that has enlarged over 6 weeks. He is afebrile and well. The ulcer has a white cotton-wool slough, and the skin edge is undermined by about 3 cm all round. There are no enlarged lymph nodes. Which investigation is the reference test for the most likely diagnosis?', 'Ziehl-Neelsen stain of a swab from the floor', 'IS2404 PCR on a swab from the undermined edge', 'GeneXpert MTB/RIF on pus from the ulcer', 'Slit-skin smear for amastigotes', 'Tissue culture on Lowenstein-Jensen medium at 37 °C', 'B', 'This is Buruli ulcer: a painless, widely undermined ulcer with cotton-wool slough in a child near water, caused by mycolactone-producing Mycobacterium ulcerans. IS2404 PCR, sampled from the undermined edge, is the WHO reference diagnostic test. Ziehl-Neelsen microscopy is cheap but much less sensitive. GeneXpert detects Mycobacterium tuberculosis, not M. ulcerans. Slit-skin smear is for leishmaniasis or leprosy. M. ulcerans grows slowly at about 30 °C, so culture at 37 °C is inappropriate and too slow to guide treatment.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 2, 'A 68-year-old woman has a shallow, irregular ulcer above the medial malleolus with haemosiderin pigmentation and lipodermatosclerosis. Foot pulses are faintly palpable. The ABPI is 0.65. What is the most appropriate next step in management?', 'Four-layer compression bandaging delivering about 40 mmHg at the ankle', 'Immediate split-thickness skin grafting', 'Endovenous ablation of the great saphenous vein before any other measure', 'Vascular assessment and reduced compression under specialist supervision', 'Below-knee amputation planning because of mixed disease', 'D', 'Venous features with an ABPI of 0.5–0.8 indicate a mixed arterio-venous ulcer. Full compression of about 40 mmHg risks pressure necrosis in an underperfused leg, so reduced compression (about 20–30 mmHg) is used only after vascular assessment and under supervision. Grafting without addressing both venous and arterial components will fail. Superficial venous ablation helps healing and recurrence, but arterial status must be defined first. Amputation is not indicated for a mixed ulcer with moderate disease.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 3, 'A 52-year-old farmer has had an ulcer in a childhood burn scar on the shin for 30 years. Over the last 3 months it has enlarged, bleeds on touch, has an everted edge and a foul discharge. A firm 2 cm inguinal node is palpable. What is the most appropriate next step?', 'Multiple incisional biopsies from the edge and centre of the ulcer', 'A two-week course of oral antibiotics and silver dressings, then review', 'Excision of the ulcer and split-thickness skin grafting in one stage', 'Inguinal lymph node dissection', 'Four-layer compression bandaging', 'A', 'A changing, bleeding, everted ulcer in a long-standing burn scar is Marjolin''s ulcer (squamous carcinoma) until proven otherwise. Tissue diagnosis comes first, using several biopsies from edge and centre because a single sample can miss tumour. Antibiotics and dressings only delay diagnosis. Excision and grafting before histology risks positive margins and inadequate treatment. Node dissection precedes confirmation of malignancy and nodal staging, which may include fine-needle aspiration. Compression has no role here.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 4, 'A 58-year-old man with type 2 diabetes has a painless, punched-out plantar ulcer under the first metatarsal head surrounded by thick callus. The foot is warm with bounding pedal pulses, and he cannot feel a 10 g monofilament. A sterile probe reaches bone. There is no cellulitis. Which statement is most correct?', 'This is an ischaemic ulcer and needs urgent angiography', 'Compression bandaging is the key to healing this ulcer', 'Osteomyelitis is unlikely because there is no cellulitis', 'The ulcer should be grafted once the callus has been trimmed', 'Osteomyelitis is likely and an X-ray and deep bone specimen are indicated', 'E', 'A positive probe-to-bone test in a diabetic foot ulcer strongly supports osteomyelitis, so plain X-ray (repeated if early films are normal), ideally MRI, and bone sampling for culture are indicated. The warm foot, bounding pulses and absent monofilament sensation indicate a neuropathic ulcer, not an ischaemic one. Compression is for venous ulcers; this ulcer needs offloading. Osteomyelitis is often present without overlying cellulitis. Grafting a plantar ulcer over infected bone without offloading will fail.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 5, 'Which one of the following ulcers is correctly classified as a specific ulcer?', 'Venous ulcer above the medial malleolus', 'Sickle cell ulcer over the lateral malleolus', 'Tertiary syphilitic gumma over the tibia', 'Martorell hypertensive ischaemic ulcer', 'Pyoderma gangrenosum in ulcerative colitis', 'C', 'A specific ulcer is caused by a particular organism or disease with a characteristic clinical and histological picture. A gumma is caused by Treponema pallidum, has a punched-out edge and wash-leather slough, and is confirmed serologically and histologically. Venous, sickle cell and Martorell ulcers are non-specific ulcers caused by venous hypertension, haematological vaso-occlusion and arteriolosclerosis respectively. Pyoderma gangrenosum is a non-specific neutrophilic inflammatory ulcer diagnosed by exclusion.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 6, 'A 17-year-old with HbSS has had a very painful ulcer just above the lateral malleolus for 5 months. He has been on hydroxyurea for 2 years with fewer crises. Pulses are normal. Which action is most appropriate?', 'Discuss the possible contribution of hydroxyurea with the haematologist while optimising local wound care', 'Stop hydroxyurea immediately on the surgical ward without consulting haematology', 'Apply full compression without checking the ABPI because sickle cell ulcers are venous', 'Graft the ulcer immediately because sickle cell ulcers heal well after grafting', 'Classify the ulcer as specific and start anti-tuberculous therapy', 'A', 'Hydroxyurea has been reported to cause painful malleolar ulcers, but it also reduces crises, so the decision to stop it belongs with the haematologist, while wound care, analgesia, rest and elevation continue. Stopping it unilaterally may provoke crises. ABPI must be checked before compression in every leg ulcer. Sickle cell ulcers have high graft failure and recurrence rates and are not quick wins. They are non-specific ulcers; there is no reason to suspect tuberculosis.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 7, 'Which edge type is most characteristic of a basal cell carcinoma?', 'Undermined, thin and bluish', 'Punched out with a vertical wall', 'Sloping, with a pink or blue rim of new epithelium', 'Everted and growing over the surrounding skin', 'Raised, rolled and pearly with telangiectasia', 'E', 'Basal cell carcinoma (rodent ulcer) has a raised, rolled, pearly or translucent edge with fine telangiectasia and a crusted central ulcer. An undermined bluish edge suggests tuberculosis. A punched-out edge suggests arterial, neuropathic or syphilitic ulcers. A sloping edge with new epithelium is seen in healing and venous ulcers. An everted edge growing over the surrounding skin is the hallmark of squamous cell carcinoma, including Marjolin''s ulcer, which is the most important distractor to separate from BCC.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 8, 'A 12-year-old rural boy develops a painful blister on the anterolateral lower leg after a scratch while farming. Within a week it has become a rapidly spreading ulcer with a raised, oedematous edge and a foul-smelling grey slough. He is thin and mildly anaemic. Which management is most appropriate at this stage?', 'Immediate wide excision and split-thickness skin grafting', 'Penicillin and/or metronidazole, cleansing, rest and elevation, and nutritional support', 'Rifampicin and clarithromycin for 8 weeks', 'Benzathine penicillin 2.4 million units weekly for three weeks', 'Incisional biopsy to exclude squamous carcinoma before any treatment', 'B', 'This is an acute tropical (phagedenic) ulcer: a painful, rapidly spreading ulcer with a foul grey slough in a malnourished child, caused by fusobacteria and spirochaetes. Acute-phase treatment is antibiotics active against anaerobes and spirochaetes, cleansing, rest, elevation and nutrition. Excision and grafting are for the chronic callous phase. Rifampicin and clarithromycin treat Buruli ulcer, which is painless and undermined. Weekly benzathine penicillin is for late syphilis. Malignancy is not a concern in a one-week ulcer.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 9, 'A 70-year-old smoker has a painful, punched-out ulcer on the dorsum of the foot with a pale floor. He sleeps in a chair because the pain is worse lying flat, and his ankle is swollen. Pedal pulses are absent. What is the most important next step?', 'Four-layer compression to reduce the ankle oedema', 'Sharp debridement of the ulcer floor at the bedside', 'Split-thickness skin graft after two weeks of dressings', 'ABPI or toe pressures and urgent vascular referral for revascularisation assessment', 'Diuretics for the oedema, then review in clinic in 6 weeks', 'D', 'Rest pain relieved by dependency, a punched-out pale ulcer and absent pulses indicate chronic limb-threatening ischaemia. The swelling is dependent oedema from sleeping in a chair, not venous disease. Perfusion must be quantified and revascularisation assessed urgently because it is the only treatment that heals the ulcer. Compression may cause necrosis. Sharp debridement of an ischaemic wound before revascularisation enlarges it. Grafts will not take on an ischaemic bed, and diuretics with delayed review risk limb loss.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 10, 'A 40-year-old man with ulcerative colitis develops a rapidly enlarging, exquisitely painful ulcer on the shin with a violaceous undermined edge. It began as a pustule after a minor knock and enlarged after a surgical debridement last week. Cultures are negative. What is the most likely diagnosis?', 'Martorell hypertensive ischaemic ulcer', 'Tuberculous ulcer', 'Pyoderma gangrenosum', 'Necrotising fasciitis', 'Buruli ulcer', 'C', 'A painful, rapidly enlarging ulcer with a violaceous undermined edge, a pustular start, association with inflammatory bowel disease and worsening after debridement (pathergy) is pyoderma gangrenosum. It is treated with systemic immunosuppression after biopsy excludes infection and malignancy. Martorell ulcers occur in hypertensive patients on the lateral calf without pathergy. Tuberculous and Buruli ulcers are usually painless. Necrotising fasciitis produces systemic toxicity and positive cultures, and needs urgent surgery rather than steroids.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 11, 'A 64-year-old woman with long-standing poorly controlled hypertension and type 2 diabetes has an extremely painful ulcer on the posterolateral lower leg above the Achilles tendon, with a violaceous edge and black necrosis. Foot pulses are normal and the ABPI is 1.0. What is the most likely diagnosis?', 'Venous ulcer', 'Arterial ulcer from atherosclerotic occlusion', 'Neuropathic diabetic ulcer', 'Calciphylaxis', 'Martorell hypertensive ischaemic ulcer', 'E', 'A very painful necrotic ulcer on the lateral or posterolateral leg over the Achilles region, in long-standing hypertension with diabetes and normal foot pulses, is the Martorell ulcer caused by subcutaneous arteriolosclerosis. Venous ulcers are medial and less painful. Atherosclerotic arterial ulcers have absent pulses and a low ABPI. Neuropathic ulcers are painless and plantar. Calciphylaxis produces similar painful necrosis but occurs mainly in end-stage renal disease, which this patient does not have.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 12, 'A 35-year-old man has a painless, punched-out ulcer on the sole under the first metatarsal head, rimmed by callus. He has claw toes, a hypopigmented anaesthetic patch on the thigh and a thickened common peroneal nerve. Which management is most appropriate in addition to treating the ulcer?', 'WHO multidrug therapy through the leprosy programme, offloading and protective footwear', 'Anti-tuberculous therapy for 6 months', 'Rifampicin and clarithromycin for 8 weeks', 'Wide excision with 2 cm margins and skin grafting', 'Four-layer compression bandaging', 'A', 'An anaesthetic skin patch with a thickened peripheral nerve is diagnostic of leprosy, and the plantar ulcer is a neuropathic (trophic) ulcer. The disease is treated with WHO multidrug therapy (rifampicin, dapsone and clofazimine) through the national programme, and the ulcer heals with rest, offloading (plaster casts work well) and protective footwear. Anti-tuberculous therapy and the Buruli regimen are wrong organisms. Wide excision is for malignancy. Compression is for venous ulcers, not plantar neuropathic ones.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 13, 'A 45-year-old woman has a painless ulcer over the anterior tibia with a punched-out edge, a rubbery base and a yellowish wash-leather slough. The VDRL is positive at a titre of 1:32 and the TPHA is positive. HIV test is negative. Which treatment is most appropriate?', 'A single dose of azithromycin 30 mg/kg', 'Benzathine penicillin G 2.4 million units intramuscularly once', 'Benzathine penicillin G 2.4 million units intramuscularly weekly for three weeks', 'Excision of the ulcer and split-thickness skin grafting', 'Anti-tuberculous therapy for 6 months', 'C', 'A punched-out painless tibial ulcer with wash-leather slough and positive non-treponemal and treponemal tests is a tertiary syphilitic gumma. Late syphilis is treated with benzathine penicillin G 2.4 million units intramuscularly weekly for three weeks, per national STI guidance. A single dose treats early syphilis only. Single-dose azithromycin is the WHO treatment for yaws in children. Excision is unnecessary because gummas heal with penicillin. Anti-tuberculous therapy treats a different specific ulcer.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 14, 'A 55-year-old man presents with a fungating, bleeding mass on the heel that has been treated for 8 months as a fungal infection and then as a diabetic ulcer, although his glucose is normal. There is a rim of irregular brown pigmentation and a hard inguinal node. Which statement about management is correct?', 'Shave excision of the lesion is adequate for diagnosis', 'Incisional biopsy of the thickest part, avoiding cautery or curettage, then staging', 'Curettage and cautery will control bleeding and confirm the diagnosis', 'Topical antifungals should be continued for another 6 weeks', 'Amputation should be done before any biopsy to avoid seeding', 'B', 'A pigmented, fungating heel lesion in an African adult is acral lentiginous melanoma until proven otherwise. A large lesion is diagnosed by incisional biopsy of its thickest part so that Breslow thickness can be measured, followed by staging of the node and distant sites. Shave biopsy, curettage and cautery destroy the information needed for thickness and margins. Further antifungals simply continue the delay that worsens prognosis. Amputation without a tissue diagnosis is unjustified and may be unnecessary.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 15, 'In the classical classification of leg ulcers, why do most surgical texts classify tropical (phagedenic) ulcer as a non-specific ulcer?', 'Because no organisms can be isolated from the ulcer', 'Because it occurs only in malnourished children', 'Because it always becomes malignant', 'Because it is polymicrobial with no single specific pathogen or characteristic histology', 'Because it responds only to surgery and never to antibiotics', 'D', 'Tropical ulcer is associated with Fusobacterium species, spirochaetes and other anaerobes, but no single specific organism and no characteristic histological reaction, so most surgical texts list it as non-specific; some tropical texts list it as specific because organisms are implicated. Organisms are isolated, so the first option is false. It also affects young adults. Malignant change occurs in a minority of chronic cases, not always. Acute-phase tropical ulcers respond to penicillin or metronidazole; surgery is for the chronic phase.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 16, 'A 62-year-old woman with a venous ulcer of 4 months has had good compression and dressing care. Its area has reduced by only 10% over the last 8 weeks. The edge is now slightly raised and the floor bleeds easily with exuberant granulation. What is the next best step?', 'Increase the compression to 60 mmHg', 'Switch to a silver dressing for 4 more weeks', 'Apply a split-thickness skin graft', 'Take biopsies from the edge and the floor', 'Start oral ciprofloxacin for 2 weeks', 'D', 'An ulcer that is not healing despite correct treatment, with a newly raised edge and exuberant, easily bleeding granulation, must be biopsied to exclude malignancy (including squamous or basal cell carcinoma) and atypical causes. Higher compression is unsafe and addresses the wrong problem. Changing dressings repeats a failing plan. Grafting before histology may bury a tumour. Antibiotics without clinical signs of infection are not indicated, and ciprofloxacin covers streptococci poorly.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 17, 'A 7-year-old girl with category III Buruli ulcer of the leg (a 20 cm ulcer over the knee) has started rifampicin and clarithromycin. At week 5 the ulcer edge looks more inflamed and a new small nodule appears nearby. PCR remains positive. What is the most appropriate interpretation and action?', 'Treatment failure: switch to streptomycin injections', 'A likely paradoxical reaction: continue antibiotics and wound care, with knee splinting and physiotherapy', 'Malignant transformation: biopsy and wide excision', 'Drug resistance: add isoniazid and pyrazinamide', 'Secondary tuberculosis: start standard anti-tuberculous therapy', 'B', 'Temporary worsening or new lesions during Buruli treatment are usually paradoxical reactions, an immune response to killed bacilli as mycolactone suppression lifts, not treatment failure; PCR can remain positive because it detects dead organisms. Antibiotics and wound care continue, with surgery for large lesions later, and splinting and physiotherapy are vital for a lesion over the knee to prevent contracture. Switching to streptomycin, adding anti-tuberculous drugs, or assuming malignancy in a child at week 5 are unjustified.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 18, 'A 26-year-old man has a chronic ulcer behind the knee overlying a matted mass of popliteal nodes. The ulcer has thin, bluish, undermined edges, a pale floor with yellow caseous material and a watery discharge. He reports night sweats. Which investigation is most useful to confirm the diagnosis and detect drug resistance?', 'VDRL and TPHA', 'IS2404 PCR', 'Slit-skin smear', 'Haemoglobin electrophoresis', 'GeneXpert MTB/RIF on tissue or pus', 'E', 'Thin, bluish, undermined edges, caseous material, watery discharge and matted nodes describe a tuberculous ulcer (scrofuloderma). GeneXpert MTB/RIF on tissue or pus detects Mycobacterium tuberculosis and rifampicin resistance within hours, and should be accompanied by biopsy, culture and an HIV test. Syphilis serology suits a gumma with wash-leather slough. IS2404 PCR detects M. ulcerans, which causes cotton-wool slough without matted nodes. Slit-skin smear is for leprosy and leishmaniasis. Haemoglobin electrophoresis is for sickle cell ulcers.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 19, 'A 30-year-old woman with a confirmed venous ulcer (ABPI 1.05) and great saphenous vein reflux on duplex is starting compression therapy in clinic. Based on the EVRA trial, what additional intervention most improves her outcome?', 'Early endovenous ablation of the superficial reflux alongside compression', 'Delaying any venous intervention until the ulcer has healed for a year', 'Long-term oral antibiotics to suppress colonisation', 'Systemic corticosteroids to reduce inflammation', 'Bed rest without compression until healing', 'A', 'The EVRA trial showed that early endovenous ablation of superficial venous reflux, added to compression, shortened time to healing and increased ulcer-free time compared with compression and deferred ablation. Delaying intervention loses that benefit. Long-term antibiotics do not improve healing in uninfected ulcers and promote resistance. Corticosteroids impair healing and are not indicated for venous ulcers. Bed rest without compression cannot be sustained and does not correct the venous hypertension that drives the ulcer.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 20, 'A 48-year-old man has a 6 cm chronic tropical ulcer of 3 years on the anterior shin. The edge is thick and callous, the floor pale and fibrotic, and the base fixed. Biopsy shows chronic inflammation only. X-ray shows periosteal thickening without osteomyelitis. What is the best definitive treatment?', 'Oral metronidazole for 6 weeks', 'Continued saline dressings until the ulcer heals', 'Excision of the callous edge and fibrotic base to healthy tissue and skin grafting', 'Below-knee amputation', 'Four-layer compression for 12 weeks', 'C', 'In the chronic phase a tropical ulcer has a callous edge and avascular fibrotic base that will not epithelialise; antibiotics no longer help. Once biopsy excludes malignancy, the ulcer is excised to a healthy bleeding bed and closed with a split-thickness skin graft, or a flap if bone is exposed. Long antibiotic courses and indefinite dressings have already failed. Amputation is not justified for a benign reconstructable ulcer. Compression treats venous hypertension, which is not the problem here.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 21, 'A house officer reports that a swab from a clean, granulating, slowly healing venous ulcer has grown Staphylococcus aureus and Proteus species. There is no cellulitis, increased pain or fever. What is the most appropriate response?', 'Start oral flucloxacillin and ciprofloxacin for 2 weeks', 'Admit for intravenous antibiotics', 'Do not give systemic antibiotics; continue compression and wound bed care', 'Apply topical gentamicin cream daily', 'Stop compression until the swab is negative', 'C', 'All chronic ulcers are colonised, and a positive swab from a clinically uninfected ulcer does not justify antibiotics. Systemic antibiotics are reserved for clinical infection such as spreading cellulitis, increasing pain, purulence or systemic signs. Oral or intravenous antibiotics here add cost, side effects and resistance without benefit. Topical antibiotics sensitise skin and select resistant organisms. Stopping compression removes the treatment that is actually healing the ulcer. Treat the patient, not the swab.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 22, 'A 25-year-old woman with albinism has a 2 cm ulcer on the sun-exposed lower leg with a raised, everted edge, an indurated base and a friable floor that bleeds easily. Inguinal nodes are not palpable. What is the most likely diagnosis?', 'Basal cell carcinoma', 'Venous ulcer', 'Keratoacanthoma that will regress spontaneously', 'Cutaneous leishmaniasis', 'Squamous cell carcinoma', 'E', 'People with albinism have a very high risk of sun-induced skin cancer from early adulthood, and a raised, everted edge with an indurated, friable bleeding floor is the classic appearance of squamous cell carcinoma. Basal cell carcinoma has a rolled, pearly edge with telangiectasia rather than an everted one. A venous ulcer at 25 without venous signs is unlikely. Assuming a keratoacanthoma will regress is unsafe; it should be excised and examined. Leishmaniasis has a volcano edge and crust and is painless.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 23, 'Which pair correctly matches the floor appearance with the ulcer type?', 'Wash-leather slough: tertiary syphilitic gumma', 'Cotton-wool slough: tuberculous ulcer', 'Caseous material: Buruli ulcer', 'Cauliflower-like friable tissue: venous ulcer', 'Pale floor with exposed tendon: sickle cell ulcer only', 'A', 'A wash-leather (chamois) slough is the classic floor of a tertiary syphilitic gumma. Cotton-wool slough belongs to Buruli ulcer, not tuberculosis, and caseous material belongs to tuberculosis, not Buruli ulcer, so the second and third options have the pairings reversed. Cauliflower-like friable tissue suggests squamous carcinoma, not a venous ulcer. A pale floor with exposed tendon is typical of an arterial ulcer and is not restricted to sickle cell disease.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 24, 'A 66-year-old man with diabetes and chronic kidney disease has a non-healing heel ulcer. Pedal pulses are not palpable, but the ABPI is 1.45. What is the correct interpretation and next step?', 'The ABPI is normal, so arterial disease is excluded and compression is safe', 'The ABPI indicates severe ischaemia and amputation is required', 'The ABPI indicates venous disease and the ulcer should be compressed', 'The ABPI is falsely high from calcified arteries; measure toe pressures or perform arterial duplex', 'The ABPI is irrelevant in heel ulcers and no vascular assessment is needed', 'D', 'An ABPI above about 1.3 in diabetes and renal failure usually reflects incompressible, calcified tibial arteries, so the reading is falsely high and does not exclude ischaemia, especially with impalpable pulses. Toe pressures (digital arteries are less often calcified), transcutaneous oxygen or arterial duplex are needed. Assuming normal perfusion and applying compression could cause necrosis. A high ABPI does not indicate severe ischaemia or venous disease, and every heel ulcer in a diabetic patient needs vascular assessment.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000103', 25, 'A 38-year-old man has a 9 cm Marjolin''s ulcer of the mid-shin confirmed on biopsy as well-differentiated squamous cell carcinoma. MRI shows tumour invading the tibial cortex and medullary cavity. A hard, mobile inguinal node is proven malignant on fine-needle aspiration. Chest X-ray is clear. What is the most appropriate surgical treatment?', 'Wide local excision with 2 cm margins and a split-thickness skin graft on the tibia', 'Above-the-tumour amputation with inguinal lymph node dissection', 'Radiotherapy alone to the leg', 'Curettage of the tibia and soleus flap cover, leaving the node', 'Palliative dressings only', 'B', 'Bone invasion by Marjolin''s ulcer usually makes limb-preserving excision with clear margins impossible, so amputation proximal to the tumour is indicated, with therapeutic dissection of the cytologically proven inguinal nodes, and adjuvant radiotherapy considered. Wide excision and grafting onto invaded tibia would leave tumour behind and graft would not take on bare cortex. Radiotherapy alone is reserved for unresectable or unfit patients. Curettage leaves disease and ignores the node. With no distant metastases, palliation alone is inappropriate.');
    added := added + 1;
  END IF;

  -- 5. Clinical Phases of an Ulcer: Extension, Transition, Repair and Indolence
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

  -- 6. Time Concepts in Wound Healing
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

  RAISE NOTICE 'Wound care CME: % article(s) added, % already present', added, 6 - added;
END
$wound$;

COMMIT;
