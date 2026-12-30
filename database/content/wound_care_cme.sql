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

  -- 1. Principles of Modern Wound Care: From Assessment to Closure
  IF NOT EXISTS (SELECT 1 FROM cme_articles WHERE id = '7a1d0c4e-5b2f-4c3a-9e10-000000000101') THEN
    INSERT INTO cme_articles (id, topic_id, category_id, title, abstract, authors, cme_credits,
                              estimated_reading_minutes, difficulty_level, keywords)
    VALUES ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', '7a1d0c4e-5b2f-4c3a-9e10-000000000100', cat, 'Principles of Modern Wound Care: From Assessment to Closure', 'Every wound heals by the same biology, but every hard-to-heal wound stalls for its own reason. Modern wound care is therefore not the choice of a dressing: it is a disciplined clinical sequence that a surgeon can apply to any wound, from a fresh laceration to a ten-year-old leg ulcer. The sequence is: assess the whole patient and the wound; find and treat the cause; cleanse; remove non-viable tissue; control bacterial burden and recognise infection early; maintain a moist but not wet wound bed with a dressing chosen for what the wound needs today; optimise nutrition, glycaemia, perfusion and oxygenation; use adjuncts such as negative pressure wound therapy where they add value; close the wound by the simplest reliable method on the reconstructive ladder; and document everything in a way that shows whether the plan is working.

This lecture develops each of those principles in depth for the junior resident preparing for the WACS and NPMCN Part I examinations and working on a busy Nigerian surgical ward. It begins with definitions, wound classification and what is genuinely known about the burden of wounds globally and in West Africa. It then reviews the biology of healing and the reasons wounds fail, before working through holistic assessment, investigations and their interpretation, treatment of the underlying cause, cleansing, debridement, infection and biofilm, dressings, negative pressure wound therapy, nutrition and systemic optimisation, the reconstructive ladder, pain control, documentation and special patient groups. Throughout, it gives the options that work when advanced products are not on the shelf.

Wound bed preparation and the TIME framework (Tissue, Infection/inflammation, Moisture, Edge) are the organising idea of chronic wound care. They are summarised briefly here because a separate article in this section (wc-6, The TIME Framework) covers them in full; read the two together. This article gives depth to everything that surrounds TIME: the assessment that must come before it, the causes it cannot treat on its own, and the surgical closure that should follow it.',
            'UNTH Department of Plastic Surgery', 1.0, 72, 'medium',
            ARRAY['all_levels', 'wound care']);
    INSERT INTO article_sections (article_id, section_type, section_order, title, content) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'introduction', 1, 'Overview', 'Every wound heals by the same biology, but every hard-to-heal wound stalls for its own reason. Modern wound care is therefore not the choice of a dressing: it is a disciplined clinical sequence that a surgeon can apply to any wound, from a fresh laceration to a ten-year-old leg ulcer. The sequence is: assess the whole patient and the wound; find and treat the cause; cleanse; remove non-viable tissue; control bacterial burden and recognise infection early; maintain a moist but not wet wound bed with a dressing chosen for what the wound needs today; optimise nutrition, glycaemia, perfusion and oxygenation; use adjuncts such as negative pressure wound therapy where they add value; close the wound by the simplest reliable method on the reconstructive ladder; and document everything in a way that shows whether the plan is working.

This lecture develops each of those principles in depth for the junior resident preparing for the WACS and NPMCN Part I examinations and working on a busy Nigerian surgical ward. It begins with definitions, wound classification and what is genuinely known about the burden of wounds globally and in West Africa. It then reviews the biology of healing and the reasons wounds fail, before working through holistic assessment, investigations and their interpretation, treatment of the underlying cause, cleansing, debridement, infection and biofilm, dressings, negative pressure wound therapy, nutrition and systemic optimisation, the reconstructive ladder, pain control, documentation and special patient groups. Throughout, it gives the options that work when advanced products are not on the shelf.

Wound bed preparation and the TIME framework (Tissue, Infection/inflammation, Moisture, Edge) are the organising idea of chronic wound care. They are summarised briefly here because a separate article in this section (wc-6, The TIME Framework) covers them in full; read the two together. This article gives depth to everything that surrounds TIME: the assessment that must come before it, the causes it cannot treat on its own, and the surgical closure that should follow it.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'learning_objectives', 2, 'Learning objectives', '- Define acute, chronic (hard-to-heal) and complex wounds, and classify wounds by aetiology, depth, contamination and tissue type
- Take a holistic wound history and perform a systematic wound examination, recording measurements that allow progress to be judged
- Request and interpret the key investigations in wound care: ABPI and toe pressures, blood glucose and HbA1c, albumin and haemoglobin, wound and tissue cultures, imaging and biopsy
- Identify and treat the underlying cause of the common chronic wounds: venous, arterial, diabetic, pressure, sickle cell, infective and malignant ulcers
- Choose an appropriate cleansing solution, method of debridement and dressing for a given wound bed, and state when debridement is contraindicated
- Distinguish contamination, colonisation, local, spreading and systemic infection, and prescribe topical or systemic antimicrobials appropriately
- State the mechanisms, indications, contraindications and complications of negative pressure wound therapy, including improvised systems
- Plan wound closure using the reconstructive ladder and elevator, and recognise the requirements for skin graft take
- Document a wound so that healing can be measured, and recognise when a plan is failing and must change'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 3, 'Definitions, classification and burden of wounds', 'A **wound** is a disruption of the normal anatomical structure and function of the skin and the tissues beneath it. The disruption may be caused by trauma, surgery, heat, cold, chemicals, radiation, pressure, ischaemia, infection or neoplasia. Wound care is the set of measures that restore that structure and function as quickly, safely and durably as the patient''s condition allows.

An **acute wound** passes through the phases of healing in an orderly and timely sequence. A **chronic** or **hard-to-heal wound** fails to do so. There is no universal time threshold: most guidelines use failure to show meaningful progress after about 4–6 weeks of appropriate care, and the term hard-to-heal is increasingly preferred because chronicity is a biological state (persistent inflammation, protease excess, biofilm and senescent cells) rather than merely a duration. A **complex wound** is one that involves deep structures, has a large surface area, is infected or ischaemic, or occurs in a patient whose comorbidities threaten healing.

### Ways of classifying a wound

| Basis | Categories | Why it matters |
|---|---|---|
| Duration and behaviour | Acute; chronic (hard-to-heal) | Chronic wounds need a search for the cause |
| Aetiology | Traumatic, surgical, burn, pressure, venous, arterial, neuropathic, infective, malignant, inflammatory | Determines the cause-specific treatment |
| Depth | Superficial (epidermis), partial thickness (into dermis), full thickness (through dermis), deep (fascia, muscle, bone) | Partial thickness heals from adnexal remnants; full thickness heals only from the edges or by closure |
| Contamination (surgical) | Clean, clean-contaminated, contaminated, dirty | Predicts surgical site infection and need for prophylaxis |
| Tissue in the bed | Necrotic (black), sloughy (yellow), granulating (red), epithelialising (pink), hypergranulating | Guides debridement and dressing choice |
| Exudate | None, low, moderate, heavy | Guides dressing absorbency |
| Mode of closure | Primary, delayed primary, secondary intention | Defines the surgical plan |

The surgical contamination classes are clean (no viscus entered, no inflammation), clean-contaminated (respiratory, alimentary or genitourinary tract entered under controlled conditions), contaminated (open fresh traumatic wounds, gross spillage, major break in sterile technique) and dirty or infected (old traumatic wounds with devitalised tissue, existing infection or perforated viscus).

### Disease-specific classifications

Several wound types have their own validated classification. They are covered in detail in the relevant articles, but the junior resident should know which one applies to which wound.

| Wound | Classification | Key feature |
|---|---|---|
| Diabetic foot ulcer | Wagner (grades 0–5); University of Texas (grade plus stage); SINBAD; IWGDF/IDSA infection grades | Wagner is depth-based; Texas adds infection and ischaemia; IWGDF/IDSA grades infection |
| Pressure injury | NPIAP/EPUAP stages 1–4, unstageable, deep tissue pressure injury | Staged by the deepest tissue visible, never reverse-staged as it heals |
| Venous disease | CEAP (C0–C6) | C5 is a healed ulcer, C6 an active ulcer |
| Burn | Superficial epidermal, superficial dermal, deep dermal, full thickness | Depth predicts healing time and need for grafting |
| Skin tear | ISTAP types 1–3 | Type 1 no skin loss, type 2 partial flap loss, type 3 total flap loss |
| Open fracture | Gustilo–Anderson I, II, IIIA, IIIB, IIIC | IIIB needs soft tissue cover; IIIC has an arterial injury needing repair |

### Epidemiology: what is and is not known

In high-income countries chronic wounds are commonly estimated to affect about 1–2% of the population during their lifetime, and wound care consumes a large proportion of community nursing time and health budgets. The commonest chronic wounds there are venous leg ulcers, diabetic foot ulcers and pressure injuries, and their prevalence rises steeply with age, obesity and diabetes.

Reliable population-based figures for Nigeria and West Africa do not exist. Published Nigerian data are mostly single-centre hospital series, which describe who reaches a teaching hospital rather than the true burden. Those series consistently show that the wounds filling surgical wards in the region differ from those in Europe: traumatic wounds from road traffic crashes and machinery, open fractures, burns (particularly in children and from kerosene and gas explosions), diabetic foot disease presenting late and often after traditional or self-treatment, pressure injuries in patients with spinal cord injury, sickle cell leg ulcers, Buruli ulcer in endemic areas, chronic osteomyelitis with discharging sinuses, necrotising soft tissue infections and malignant ulcers, including squamous cell carcinoma arising in chronic scars (Marjolin''s ulcer). Diabetic foot disease is a leading cause of non-traumatic lower limb amputation in Nigerian hospital series. Late presentation, cost of care borne by the family, and the use of harmful topical applications are recurring themes. Treat any precise local percentage you hear with caution unless you can name its source.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 4, 'The biology of healing and why wounds fail', 'Normal healing is a continuous process conventionally divided into four overlapping phases. Understanding each phase explains why particular patient factors and interventions help or harm.

| Phase | Timing (acute wound) | Key cells and mediators | Main events |
|---|---|---|---|
| Haemostasis | Minutes | Platelets, fibrin, PDGF, TGF-β | Vasoconstriction, platelet plug, fibrin clot that acts as a provisional matrix |
| Inflammation | First 3–5 days | Neutrophils, then macrophages | Removal of bacteria and debris; macrophages release growth factors and direct repair |
| Proliferation | About day 3 to 3 weeks | Fibroblasts, endothelial cells, keratinocytes, myofibroblasts | Granulation tissue, angiogenesis, type III collagen, contraction, epithelialisation |
| Remodelling | 3 weeks to 1–2 years | Fibroblasts, matrix metalloproteinases | Type III replaced by type I collagen; scar strength reaches about 80% of normal skin at best |

The macrophage is the pivotal cell: wounds in experimental animals depleted of macrophages heal poorly, whereas neutropenia alone delays healing less. Epithelial cells migrate across a moist, viable surface from the wound edge and from surviving hair follicles and sweat glands; this is why partial-thickness wounds heal from the bed as well as the edge, and why a dry scab slows epithelialisation (Winter 1962).

### The stalled chronic wound

A hard-to-heal wound is held in a prolonged inflammatory state. The features that distinguish it from an acute wound are:

- **Persistent inflammation**, driven by necrotic tissue, foreign material, bacteria and biofilm, repeated trauma or pressure, and ischaemia–reperfusion
- **Protease excess**: high levels of matrix metalloproteinases and neutrophil elastase degrade growth factors, their receptors and the new extracellular matrix faster than it is laid down
- **Biofilm**: communities of bacteria within a self-produced matrix that resist antibiotics and host defences and sustain inflammation
- **Senescent cells**: fibroblasts and keratinocytes that no longer respond to growth factors
- **A non-migratory edge**: hyperproliferative but non-advancing keratinocytes at a rolled or undermined edge
- **Hypoxia**: from arterial disease, oedema, venous hypertension or pressure

Wound bed preparation aims to convert this chronic biology back into acute biology, which is why debridement (which creates a fresh acute wound) is so central.

### Factors that impair healing

| Group | Factor | Mechanism |
|---|---|---|
| Local | Infection and biofilm | Prolonged inflammation, protease release, tissue destruction |
| Local | Ischaemia and hypoxia | Collagen synthesis and neutrophil killing are oxygen dependent |
| Local | Necrotic tissue, foreign body | Physical barrier and nidus for infection |
| Local | Oedema, pressure, shear, repeated trauma | Reduced perfusion, cell injury |
| Local | Previous radiotherapy | Endarteritis, fibrosis, depleted fibroblasts |
| Systemic | Diabetes mellitus | Microvascular disease, neuropathy, impaired neutrophil function, glycation of collagen |
| Systemic | Malnutrition | Lack of protein, energy, vitamin C, zinc |
| Systemic | Anaemia, sickle cell disease | Reduced oxygen delivery, vaso-occlusion |
| Systemic | Smoking | Vasoconstriction, carbon monoxide, impaired fibroblast function |
| Systemic | Drugs | Corticosteroids (blunt inflammation; vitamin A partly reverses), cytotoxics, hydroxyurea, anti-VEGF agents |
| Systemic | Renal and liver failure, HIV, malignancy, old age | Multiple pathways |

A useful bedside question is: which of these factors can I correct in this patient this week?'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 5, 'Holistic assessment of the patient and wound', 'A wound is a symptom. The dressing is the last decision, not the first. Before choosing any treatment, the clinician must answer four questions:

1. Why did this wound occur?
2. Why has it not healed?
3. Can it heal (is it healable, maintenance or non-healable)?
4. What does the patient want from treatment: healing, symptom control, or preservation of limb and life?

The third question, introduced into wound bed preparation by Sibbald and colleagues, is important and often skipped. A **healable** wound has an adequate blood supply and a treatable cause. A **maintenance** wound could heal, but patient or system factors (for example inability to tolerate compression, continued smoking, or lack of access to offloading) prevent it for now. A **non-healable** wound has an uncorrectable cause, such as unreconstructable ischaemia or advanced malignancy. Aggressive sharp debridement and moist healing are appropriate for the first; for the last, the goals change to comfort, odour and exudate control, and prevention of infection.

### The wound-focused history

- **Onset and mechanism:** trauma, burn, pressure, spontaneous breakdown, insect bite, injection, surgery, or traditional or caustic herbal application
- **Duration and course:** enlarging, static or healing; previous treatments, who gave them and the response
- **Symptoms:** pain and its character (ischaemic rest pain relieved by dependency; venous aching relieved by elevation; burning neuropathic pain), itching, bleeding, odour, discharge
- **Vascular history:** claudication, rest pain, previous deep vein thrombosis, varicose veins, leg fractures
- **Comorbidities:** diabetes, hypertension, peripheral arterial disease, sickle cell disease, HIV, chronic kidney or liver disease, rheumatoid arthritis and vasculitis, leprosy, malignancy, previous radiotherapy
- **Drugs:** corticosteroids, cytotoxics, hydroxyurea, immunosuppressants, anticoagulants, antiplatelets, nicorandil
- **Social and functional:** smoking, alcohol, diet and income, occupation (prolonged standing), footwear, mobility and continence, who will do dressings at home, distance from hospital, and who pays

In Nigerian practice it is essential to ask specifically, and without judgement, what has been applied to the wound. Many patients have tried herbal pastes, battery acid, kerosene, hot fomentation or powdered antibiotics before presentation, and some of these explain the appearance of the wound.

### Systematic wound examination

Examine the patient first (general condition, pallor, jaundice, oedema, hydration, nutritional state, vital signs), then the limb, then the wound.

- **Site:** relationship to pressure points, joints, the gaiter area (venous), the toes and heel (arterial and pressure) and the plantar forefoot (neuropathic)
- **Size:** maximum length, width perpendicular to it, and depth in centimetres, plus a tracing or a photograph with a ruler in the frame
- **Wound bed:** percentage of necrotic, sloughy, granulating and epithelialising tissue; exposed bone, tendon, joint, vessel or hardware
- **Exudate:** amount and type (serous, haemoserous, purulent; green suggests Pseudomonas)
- **Edge:** sloping (healing or venous), punched out (arterial, neuropathic, syphilitic), undermined (pressure, tuberculous, Buruli), rolled (basal cell carcinoma) or everted (squamous cell carcinoma); sinuses and tunnels
- **Periwound skin:** maceration, erythema and its extent, induration, warmth, callus, eczema, lipodermatosclerosis, haemosiderin staining, atrophie blanche
- **Odour** after cleansing, and **pain score** at rest and at dressing change
- **Regional lymph nodes**, all peripheral pulses, capillary refill, and sensation with a 10 g monofilament and a 128 Hz tuning fork
- **Probe:** a sterile blunt metal probe to the wound floor; a gritty, hard feel of bone in a diabetic foot ulcer is the probe-to-bone test

### Features of the common ulcers compared

| Feature | Venous | Arterial | Neuropathic (diabetic) | Pressure |
|---|---|---|---|---|
| Site | Gaiter area, especially medial malleolus | Toes, heel, shin, pressure points | Plantar metatarsal heads, hallux, heel | Sacrum, heels, ischium, trochanters, occiput |
| Edge | Sloping, irregular | Punched out | Punched out with surrounding callus | Often undermined |
| Bed | Shallow, granulating or sloughy | Pale, dry, necrotic, may expose tendon | Variable; may probe to bone | Varies with stage |
| Exudate | Moderate to heavy | Low | Variable | Variable |
| Pain | Aching, eased by elevation | Severe, worse on elevation and at night | Often painless | Variable; may be absent in spinal injury |
| Surrounding skin | Oedema, eczema, haemosiderin, lipodermatosclerosis | Shiny, hairless, cool, pale on elevation | Dry, warm, callused, deformed foot | Non-blanching erythema around |
| Pulses | Present (may be hard to feel through oedema) | Reduced or absent | Often present | Usually present |

### Red flags for an atypical ulcer

Suspect an atypical cause and biopsy the edge (and the floor) when:

- The ulcer is in an unusual site for its supposed cause
- The edge is rolled, everted, raised or nodular, or there is exuberant granulation that bleeds easily
- There is a violaceous, undermined edge with rapid painful extension (pyoderma gangrenosum)
- The ulcer arises in a long-standing scar, burn, sinus or osteomyelitis tract (Marjolin''s ulcer)
- There are regional lymph nodes without obvious infection
- The ulcer has not reduced in size after about 12 weeks of good standard care, despite treatment of the cause

A wedge biopsy should include the edge and normal skin. Several sites should be sampled in a large ulcer, because malignant change may be focal.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 6, 'Investigations and their interpretation', 'Investigations in wound care answer three questions: what caused the wound, what is stopping it from healing, and is the patient fit for the planned treatment. Request them because they will change management, not by routine.

### Blood tests

| Test | Purpose | Interpretation |
|---|---|---|
| Full blood count | Anaemia, infection, haematological disease | Anaemia reduces oxygen delivery; a threshold of about 10 g/dL is often quoted, but evidence for any precise cut-off is weak; neutrophilia suggests infection; thrombocytosis may reflect chronic inflammation |
| Random glucose, HbA1c | Diagnosis and control of diabetes | Hyperglycaemia impairs neutrophil function; HbA1c reflects about the previous 2–3 months |
| Urea, electrolytes, creatinine | Renal function, drug dosing | Uraemia impairs healing; adjust antibiotic doses |
| Albumin, total protein | Nutritional and inflammatory state | Low albumin is a marker of illness and inflammation as much as of nutrition; do not use it alone to diagnose malnutrition |
| CRP, ESR | Infection and osteomyelitis | Very high ESR in a diabetic foot ulcer raises suspicion of osteomyelitis; trends are more useful than single values |
| Haemoglobin electrophoresis | Sickle cell disease | In any unexplained leg ulcer in a young adult |
| HIV serology | Immune status | With consent and counselling |
| Liver function, clotting | Before major debridement or flap surgery | Coagulopathy changes surgical planning |

### Vascular assessment: ABPI and beyond

The **ankle brachial pressure index (ABPI)** is the ratio of the highest ankle systolic pressure (dorsalis pedis or posterior tibial, measured with a hand-held Doppler) to the highest brachial systolic pressure. It must be measured in every lower limb ulcer before compression is applied.

| ABPI | Interpretation | Implication |
|---|---|---|
| Above 1.3 | Incompressible, calcified arteries | Unreliable; measure toe pressures or assess Doppler waveforms |
| 0.9–1.3 | Normal | Full compression safe if clinically venous |
| 0.8–0.9 | Mild arterial disease | Full compression usually acceptable with monitoring |
| 0.5–0.8 | Moderate arterial disease | Reduced compression only under specialist supervision; vascular referral |
| Below 0.5 | Severe arterial disease | No compression; urgent vascular referral |

Thresholds vary slightly between guidelines (some use 0.8 rather than 0.9 as the lower limit for full compression), so follow your unit protocol. In diabetes and renal failure the arteries are often calcified and the ABPI is falsely normal or high. **Toe pressures** and toe brachial index, transcutaneous oxygen pressure and Doppler waveform analysis are more reliable there; in a diabetic foot ulcer, the IWGDF advises urgent vascular imaging and consideration of revascularisation when the toe pressure is below about 30 mmHg or the transcutaneous oxygen pressure below about 25 mmHg. Duplex ultrasound maps arterial and venous disease; CT or MR angiography or catheter angiography plan revascularisation.

### Microbiology: when and how to sample

All open wounds grow bacteria, so a swab result means nothing without clinical signs. Sample only when there are clinical signs of infection, or before surgery such as grafting, or for surveillance of resistant organisms.

- **Cleanse first** with saline and remove loose debris and slough.
- **Levine technique:** rotate a moistened swab over 1 cm² of clean, viable tissue with enough pressure to express tissue fluid.
- **Tissue biopsy or curettage** from the base after debridement is more accurate than a swab, and is the preferred specimen in diabetic foot infection.
- **Bone biopsy** (percutaneous or at surgery) is the reference standard for osteomyelitis and guides prolonged antibiotics.
- Do not swab pus alone, dry eschar or the surface of slough: you will culture colonisers.

Quantitative tissue culture showing more than 10⁵ organisms per gram of tissue is associated with failure of skin grafts and delayed closure (Robson and colleagues). Beta-haemolytic streptococci (Streptococcus pyogenes) cause graft loss at much lower counts, so their presence in a graft bed is a reason to treat and delay grafting.

### Imaging and histology

- **Plain radiograph:** foreign bodies, gas in soft tissue, fractures, periosteal reaction and cortical destruction in osteomyelitis (changes may lag 2–3 weeks behind infection), Charcot foot
- **Ultrasound:** abscesses and collections, foreign bodies, venous reflux and deep vein thrombosis on duplex
- **MRI:** the most accurate imaging for osteomyelitis and the extent of deep infection, where available
- **CT:** deep collections, bony anatomy, CT angiography
- **Histology:** biopsy of the edge for malignancy, vasculitis, pyoderma gangrenosum, tuberculosis and Buruli ulcer (with Ziehl–Neelsen stain and, for Buruli, PCR for Mycobacterium ulcerans)'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 7, 'Treat the cause', 'No dressing heals an ulcer whose cause continues. Treating the cause is usually more important for the outcome than any wound product, and it is the principle most often neglected on busy wards.

| Wound | Cause to treat | Key intervention |
|---|---|---|
| Venous leg ulcer | Venous hypertension | Graduated compression (about 40 mmHg at the ankle) once arterial disease is excluded; elevation; calf muscle exercise; superficial venous ablation reduces recurrence |
| Arterial ulcer | Ischaemia | Vascular assessment and revascularisation; risk factor control; no compression when severe |
| Diabetic foot ulcer | Neuropathy, pressure, ischaemia, infection | Offloading, glycaemic control, treat infection, revascularise, foot care education |
| Pressure injury | Pressure, shear, moisture | Repositioning, pressure-redistributing surface, continence and moisture care, nutrition |
| Sickle cell ulcer | Vaso-occlusion, venous hypertension, anaemia | Rest, elevation, compression if tolerated, treat anaemia, haematology care |
| Buruli ulcer | Mycobacterium ulcerans | WHO antibiotic regimen, then surgery as needed |
| Malignant ulcer | Neoplasm | Biopsy, staging, excision or oncological treatment |
| Pyoderma gangrenosum | Neutrophilic dermatosis | Systemic immunosuppression; avoid surgery in the active phase |

### Offloading the diabetic foot

Offloading is to the plantar neuropathic ulcer what compression is to the venous ulcer. The IWGDF guidelines recommend a non-removable knee-high offloading device (a **total contact cast** or a removable walker rendered non-removable) as the first choice for a neuropathic plantar forefoot or midfoot ulcer, provided there is no untreated infection or severe ischaemia. Removable devices work only if worn; patients take them off at home. Where casts are unavailable, a well-made felted foam dressing, crutches, a wheelchair, bed rest with heel protection, or a locally made total contact cast from plaster of Paris are better than nothing. Ill-fitting shoes caused the ulcer in many patients and must not be put back on.

### Compression for venous disease

- Measure the ABPI first; repeat it every 3–6 months during treatment, or sooner if pain or colour changes develop
- Multilayer (four-layer or two-layer kits) or short-stretch bandaging delivers sustained pressure; long-stretch crepe bandages alone do not
- Pad bony prominences and the shape of the leg so that pressure is graduated (highest at the ankle)
- Once healed, the patient needs lifelong compression hosiery (class 2 or 3) and assessment for superficial venous surgery or endovenous ablation: superficial surgery reduced ulcer recurrence in the ESCHAR trial, and early endovenous ablation speeded healing in the EVRA trial
- Take particular care in heart failure, severe peripheral neuropathy and arterial disease, where compression can cause harm

### Pressure relief and Buruli ulcer

**Pressure injuries:** reposition at a frequency set by the individual''s risk and support surface (many units use about 2–4 hourly as a starting point), keep the head of the bed at or below 30 degrees when safe to reduce shear, use a pressure-redistributing mattress, float the heels, manage incontinence and moisture, and treat the nutritional deficit. Spinal cord injured patients need education on pressure lifts and skin inspection for life.

**Buruli ulcer:** caused by Mycobacterium ulcerans and endemic in parts of southern Nigeria and elsewhere in West Africa. WHO now recommends rifampicin 10 mg/kg orally once daily with clarithromycin 7.5 mg/kg orally twice daily for 8 weeks. Many lesions heal with antibiotics alone; surgery (debridement and skin grafting) is reserved for large lesions or those not healing, and is best timed after antibiotics have been started. Physiotherapy prevents contractures across joints.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 8, 'Wound bed preparation: TIME in brief, and cleansing', 'Wound bed preparation is the management of a wound to accelerate endogenous healing or to make other treatments, such as grafts and flaps, effective. The TIME framework (Schultz and colleagues, 2003) is its practical bedside summary. It is presented here only in outline; the full lecture, including the biology of each letter, the TIME clinical decision support tool and worked cases, is in **wc-6, The TIME Framework**.

| Letter | Barrier | Main actions | Sign it is corrected |
|---|---|---|---|
| T | Non-viable or deficient tissue | Debridement | Viable, red, vascular base |
| I | Infection, inflammation, biofilm | Cleansing, debridement, topical antiseptics, systemic antibiotics when spreading | Fewer signs of infection, less odour and exudate |
| M | Moisture imbalance | Hydrating or absorbent dressings, NPWT, compression | Moist but not wet bed, intact periwound skin |
| E | Edge not advancing | Reassess cause, refresh edge, biopsy, advanced therapies | Edge advancing, wound shrinking |

**TIMERS** (Atkin and colleagues, 2019) adds **R** for Regeneration and repair (grafts, flaps, cellular and tissue products, NPWT) and **S** for Social and patient factors (understanding, adherence, cost, who dresses the wound). The **wound hygiene** concept (Murphy and colleagues, 2020) translates TIME into four actions at every dressing change: cleanse the wound and periwound skin, debride, refashion the edge, and dress.

### How TIME fits the rest of this lecture

TIME is applied only after the holistic assessment and treatment of the cause described above. The remaining sections expand the principles behind each letter from a surgical viewpoint: cleansing and debridement (T), infection and biofilm (I), dressings and NPWT (M), and closure on the reconstructive ladder (E and R). Systemic optimisation and documentation underpin all of them. In examinations, use TIME to structure an answer about the wound bed, but always begin with the patient and the cause.

### Cleansing solutions

Cleansing removes loose debris, exudate, residual dressing material and planktonic bacteria from the wound surface and periwound skin. It does not remove established biofilm by itself, but it is the first step of every dressing change and of the wound hygiene protocol.

| Solution | Use | Comment |
|---|---|---|
| Sterile 0.9% sodium chloride | Most wounds | Isotonic, non-toxic, cheap; warm it to body temperature |
| Clean potable tap water | Most chronic wounds and lacerations in adults | Cochrane review found no evidence that it increases infection compared with saline; use when water quality is reliable |
| Polyhexanide (PHMB) and betaine | Sloughy, biofilm-suspected or infected wounds | Surfactant plus antiseptic; low cytotoxicity |
| Hypochlorous acid and super-oxidised solutions | Infected wounds, biofilm | Low concentration; less toxic than traditional hypochlorite |
| Povidone-iodine (diluted) | Contaminated and infected wounds, short term | Broad spectrum; avoid prolonged use over large areas |
| Chlorhexidine (aqueous, low concentration) | Skin and contaminated wounds | Keep away from eyes, ears and meninges |
| Hydrogen peroxide, Eusol, strong hypochlorite | Not for routine use | Cytotoxic to fibroblasts and keratinocytes; hydrogen peroxide in closed cavities risks gas embolism |

The traditional practice of daily Eusol and hydrogen peroxide dressings persists on many Nigerian wards. It damages granulation tissue and is rarely justified; brief use on a grossly contaminated, malodorous wound before surgical debridement is the only defensible indication.

### Cleansing methods and pressures

- **Irrigation** at about 4–15 psi removes debris and bacteria without driving them into tissue. A 35 mL syringe with a 19 gauge needle or cannula gives about 8 psi, and is the cheapest effective device.
- Pressures above about 15 psi can damage tissue and spread bacteria into deeper planes; bulb syringes and gravity flow give pressures too low to cleanse a contaminated wound.
- **Volume** matters more than the solution in a contaminated acute wound: use generous volumes, often in the order of 1–2 litres for a large traumatic wound, more for open fractures.
- **Swabbing** with gauze is gentle mechanical cleansing; avoid cotton wool, which sheds fibres into the wound.
- **Periwound skin** must be cleansed too, removing scale, dried exudate and old dressing adhesive, because it harbours bacteria that recolonise the wound.
- Showering a chronic leg ulcer or foot wound with clean water before dressing is acceptable and appreciated by patients.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 9, 'Debridement', '**Debridement** is the removal of devitalised, necrotic or contaminated tissue and foreign material from a wound until healthy, bleeding tissue is reached. It removes a physical barrier to healing, a culture medium for bacteria, a reservoir of biofilm and a source of inflammatory and protease stimulus. It also reveals the true size and depth of the wound and converts the stalled chronic wound bed into an acute one. Debridement is rarely a single event in chronic wounds: maintenance debridement at repeated visits is often needed, because biofilm and slough re-form within days.

### Methods compared

| Method | How it works | Advantages | Disadvantages |
|---|---|---|---|
| Surgical (excisional) | Scalpel, scissors, curette, Versajet in theatre | Fastest, most complete, gives tissue for culture | Anaesthesia, bleeding, removes some viable tissue |
| Conservative sharp | Bedside removal of loose slough above viable tissue | Quick, cheap, repeatable | Needs skill; limited depth |
| Autolytic | Moist dressing lets the body''s enzymes liquefy slough | Painless, selective, cheap | Slow; avoid in infection and ischaemia |
| Enzymatic | Collagenase or papain preparations | Selective; when surgery is unsuitable | Cost, availability, slower than sharp |
| Mechanical | Wet-to-dry gauze, monofilament pads, irrigation | Simple | Wet-to-dry is painful and non-selective |
| Biological (larval) | Sterile Lucilia sericata larvae | Selective; antimicrobial effect | Acceptability, supply, not for dry or deep cavities near vessels |
| Hydrosurgical, ultrasonic | High-pressure water jet; low-frequency ultrasound | Precise, controllable | Equipment cost, aerosol |
| Osmotic | Honey, hypertonic preparations | Cheap, deodorising, widely available | Slow; sting; use medical-grade honey |

### Principles of surgical debridement

1. Optimise the patient first: resuscitation, blood glucose, haemoglobin, and stopping or bridging anticoagulants where safe.
2. Give adequate anaesthesia. For local infiltration, lidocaine maximum doses are commonly given as about 3 mg/kg plain (some sources allow 4.5 mg/kg) and 7 mg/kg with adrenaline; follow your unit protocol.
3. Use a tourniquet for limbs where appropriate, but release it before closure to check bleeding and viability.
4. Excise from superficial to deep and from the centre outwards, removing all necrotic and grossly contaminated tissue.
5. Assess muscle viability by the four Cs: colour, consistency, contractility and capacity to bleed.
6. Preserve vital structures (nerves, major vessels, tendons with paratenon) where viable, and keep bone with periosteal attachment.
7. Send deep tissue and bone for culture and, where any doubt exists, histology.
8. Irrigate generously, achieve haemostasis, and dress the wound or apply NPWT.
9. Plan a second look within about 24–48 hours for traumatic and necrotising wounds, where viability is uncertain.

In necrotising soft tissue infection, debridement is the treatment, not an adjunct: excise until the fascia no longer strips with finger dissection and the tissues bleed, and return to theatre within 24 hours.

### When not to debride

- **Dry, stable black eschar on an ischaemic foot or heel:** keep it dry and protected (it acts as a biological dressing) until the circulation has been assessed and, if possible, restored. Debridement of an unperfused foot creates a larger wound that cannot heal.
- **Pyoderma gangrenosum:** surgery provokes extension (pathergy).
- **Suspected malignancy:** biopsy first; do not debride away the diagnosis.
- **Uncontrolled coagulopathy or full anticoagulation:** only with preparation and haemostatic support.
- **Palliative wounds:** aggressive debridement is not appropriate when the goal is comfort.
- **Unclear anatomy near major vessels or nerves:** debride in theatre with a senior, not at the bedside.

The exception to the eschar rule is infection: a wet, fluctuant or boggy eschar with surrounding cellulitis or a collection beneath must be drained and debrided even in an ischaemic limb, ideally with urgent vascular input.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 10, 'Infection and biofilm', 'All open wounds contain bacteria. What determines whether bacteria cause harm is the balance between bacterial load and virulence on one side and host resistance on the other. The International Wound Infection Institute (IWII 2022) describes a continuum:

1. **Contamination:** bacteria present but not multiplying
2. **Colonisation:** bacteria multiplying without host damage
3. **Local infection:** bacteria invading the tissue, with subtle or overt local signs (formerly called critical colonisation)
4. **Spreading infection:** extension into surrounding tissue, with cellulitis, lymphangitis or crepitus
5. **Systemic infection:** sepsis and organ dysfunction

Signs of infection may be blunted in diabetes, immunosuppression, ischaemia and old age, so the threshold for suspecting infection in these patients must be low.

### Recognising infection: NERDS and STONEES

Sibbald and colleagues described two mnemonics to separate superficial from deep infection.

| NERDS (superficial: topical therapy) | STONEES (deep or surrounding: systemic therapy) |
|---|---|
| Non-healing wound | Size bigger |
| Exudate increased | Temperature raised in periwound skin |
| Red, friable, bleeding granulation | Os: probes to or exposes bone |
| Debris (slough, dead tissue) | New areas of breakdown or satellite ulcers |
| Smell | Exudate, Erythema or Edema (oedema) |
| | Smell |

Three or more signs in either list suggest infection at that level. Increasing pain in a previously painless neuropathic ulcer is a particularly important warning sign of deep infection.

### Diabetic foot infection grading

The IWGDF/IDSA classification is used to decide on admission and the route of antibiotics.

| Grade | Severity | Features |
|---|---|---|
| 1 | Uninfected | No local or systemic signs |
| 2 | Mild | At least two local signs (swelling or induration, erythema more than 0.5 cm, tenderness, warmth, purulent discharge); skin and subcutaneous tissue only; erythema no more than 2 cm around the wound |
| 3 | Moderate | Erythema beyond 2 cm, or deeper structures (abscess, osteomyelitis, septic arthritis, fasciitis); no systemic signs |
| 4 | Severe | Any foot infection with systemic inflammatory response signs |

Osteomyelitis is indicated by adding "(O)" to grade 3 or 4, a convention introduced in the 2019 revision and kept in the 2023 IWGDF/IDSA guideline; osteomyelitis alone, without soft tissue signs, is graded 3(O). Grades 3 and 4 usually need admission, and grade 4 needs intravenous antibiotics and urgent surgical review.

### Biofilm

Biofilm is a structured community of microorganisms embedded in a self-produced extracellular polymeric matrix and attached to the wound surface. It is thought to be present in most chronic wounds. It cannot be reliably seen with the naked eye, although a shiny, gelatinous film that re-forms quickly after removal is suggestive. Bacteria in biofilm are relatively tolerant of antibiotics and antiseptics and protected from neutrophils, and they sustain chronic inflammation.

Management relies on disruption and suppression rather than eradication: repeated sharp or mechanical debridement and vigorous cleansing to break up the biofilm, followed by a topical antiseptic dressing applied within the window before the biofilm matures again (often described as 24–72 hours). Systemic antibiotics do not eradicate biofilm.

### Topical antimicrobials

| Agent | Use | Cautions |
|---|---|---|
| Povidone-iodine, cadexomer iodine | Broad spectrum; cadexomer also absorbs exudate | Avoid large areas or prolonged use in thyroid disease, pregnancy, lactation, neonates and renal failure |
| Silver (sulfadiazine cream, silver dressings) | Broad spectrum, burns and infected wounds | Silver sulfadiazine avoided in pregnancy near term, premature infants and neonates in the first 2 months; review silver dressings after 2 weeks (the two-week challenge) |
| Medical-grade honey | Antibacterial, osmotic debridement, deodorising | Use sterile medical-grade honey; table honey may contain spores |
| PHMB | Cleansing and dressings for biofilm | Rare hypersensitivity |
| Hypochlorous acid | Cleansing, biofilm | Low concentration only |
| Topical antibiotics (for example fusidic acid, mupirocin, gentamicin powder) | Not recommended for chronic wounds | Resistance, sensitisation; mupirocin reserved for MRSA decolonisation |

The international consensus is that a topical antimicrobial should be used for a defined period, usually about 2 weeks, and then reviewed. If the wound has improved and signs of infection have gone, stop it; if it has not, reassess the cause rather than switching endlessly between products.

### Systemic antibiotics

Systemic antibiotics are indicated for spreading or systemic infection, osteomyelitis and moderate or severe diabetic foot infection; they are not indicated for colonisation or for local infection without spread. Start empirically according to the likely organism and local antibiogram, take deep tissue samples first where possible, and narrow when cultures return.

- **Mild cellulitis or mild diabetic foot infection:** usually Gram-positive cocci. Oral flucloxacillin 500 mg–1 g every 6 hours is a standard choice; amoxicillin–clavulanate 625 mg orally every 8 hours if anaerobes or Gram-negatives are suspected; clarithromycin or doxycycline in penicillin allergy. Typical duration is 1–2 weeks.
- **Moderate to severe infection:** intravenous broad-spectrum therapy covering Gram-positive, Gram-negative and anaerobic organisms, chosen by local protocol, with urgent surgical drainage or debridement.
- **Osteomyelitis:** in diabetic foot osteomyelitis the IWGDF/IDSA suggests about 6 weeks of antibiotics when bone is not resected, about 3 weeks when infected bone remains at the resection margin, and only a few days when all infected bone has been removed.
- **Necrotising soft tissue infection:** surgery first and fast; antibiotics (often including clindamycin for toxin suppression) are an adjunct.

Antibiotic choices and durations differ between national guidelines and depend heavily on local resistance patterns, which in many Nigerian centres include high rates of resistance among Gram-negative organisms and MRSA. Check your hospital''s antibiogram. Always check tetanus immunisation in traumatic and chronic wounds; give tetanus toxoid 0.5 mL intramuscularly and, for tetanus-prone wounds in incompletely immunised patients, human tetanus immunoglobulin 250 IU intramuscularly (higher doses are advised in some guidelines for heavily contaminated wounds).'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 11, 'Dressings: matching the product to the wound', 'The ideal dressing maintains a moist wound environment, removes excess exudate, allows gaseous exchange, provides thermal insulation, is impermeable to bacteria, is free of particles and toxic contaminants, and can be removed without trauma to the wound or pain (Turner''s criteria). No single dressing does all of this for every wound, and no dressing heals a wound whose cause is untreated. The choice depends on the wound bed, exudate level, infection, depth, periwound skin, pain, the frequency of change that is practical, and cost.

The basis of moist wound healing is Winter''s 1962 experiment showing that superficial wounds in pigs epithelialised faster under a polythene film than when exposed to air to form a scab. Too dry a wound stops epithelial migration; too wet a wound macerates the edge and periwound skin.

### Dressing classes

| Class | Properties | Best for | Avoid in |
|---|---|---|---|
| Films (polyurethane) | Semi-permeable, transparent, no absorbency | Superficial wounds, IV sites, secondary dressing | Exuding wounds, fragile skin |
| Hydrogels | Donate moisture | Dry slough and necrosis, autolytic debridement | Heavy exudate, ischaemic dry eschar |
| Hydrocolloids | Gel on contact with exudate; occlusive | Low to moderate exudate, sloughy or granulating | Infected wounds, heavy exudate |
| Alginates | Calcium alginate, haemostatic, gel-forming | Moderate to heavy exudate, cavities, bleeding wounds | Dry wounds |
| Hydrofibres | Carboxymethylcellulose, vertical wicking | Moderate to heavy exudate | Dry wounds |
| Foams | Absorbent, cushioning | Moderate exudate, granulating wounds, pressure areas | Dry wounds |
| Antimicrobials | Iodine, silver, honey, PHMB | Local infection, biofilm, high-risk wounds | Long-term use without review |
| Contact layers | Silicone, paraffin tulle | Grafts, fragile and painful wounds | Heavy exudate without a secondary absorbent |
| Superabsorbents | Polymer cores | Very heavy exudate | Low exudate |

### Choosing by wound bed and exudate

| Wound bed | Exudate | Suggested approach |
|---|---|---|
| Dry necrotic (perfused limb) | Low | Hydrogel under a film to soften for autolytic or sharp debridement |
| Dry necrotic (ischaemic limb) | Low | Keep dry; povidone-iodine paint; vascular referral |
| Sloughy | Moderate | Honey, hydrofibre or hydrocolloid; sharp debridement where safe |
| Any bed | Heavy | Alginate, hydrofibre, foam or superabsorbent; NPWT; treat oedema |
| Infected | Any | Antimicrobial dressing plus systemic antibiotics if spreading |
| Clean granulating | Low to moderate | Foam, silicone contact layer, hydrocolloid |
| Cavity or sinus | Any | Loose packing with alginate or hydrofibre ribbon |
| Epithelialising | Low | Film, thin hydrocolloid, paraffin tulle |
| Hypergranulating | Moderate | Foam with light pressure; topical steroid or silver nitrate if persistent |
| Fragile periwound skin | Any | Silicone dressings, barrier film, no adhesive tape |

### When advanced dressings are unavailable

Most Nigerian patients pay for their dressings, and many advanced products are unavailable or unaffordable. Sound wound care does not depend on them.

- **Saline-moistened gauze** changed before it dries, so that it never sticks; it is moist wound healing at low cost when done properly.
- **Paraffin tulle** (locally made by sterilising gauze impregnated with soft paraffin) as a non-adherent layer over grafts and clean wounds.
- **Medical-grade honey** for sloughy and infected wounds; good evidence in burns and reasonable in other wounds.
- **Povidone-iodine soaked gauze** for short courses in infected wounds.
- **Sugar dressings** (granulated sugar packed into a cleansed wound) have a long history as an osmotic antibacterial in resource-limited settings; evidence is limited but they are cheap.
- **Absorbent padding** made from gauze-wrapped cotton wool as a secondary dressing.
- **Pack cavities loosely:** tight packing causes ischaemia and pain and blocks drainage.
- **Plan the frequency of change** around exudate, not habit: daily changes of a clean wound waste materials and disturb healing.

Harmful practices still seen include application of herbal pastes, raw honey from the market, kerosene, battery fluid, toothpaste, antibiotic powder from crushed tablets, and hot fomentation on neuropathic feet. Explain clearly and respectfully why each is harmful.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 12, 'Negative pressure wound therapy', '**Negative pressure wound therapy (NPWT)** applies sub-atmospheric pressure to the wound through a porous interface (open-cell foam or gauze) sealed under an adhesive film and connected by tubing to a pump and canister. It was described clinically by Argenta and Morykwas in 1997; their companion animal studies (Morykwas and colleagues, 1997) found that a continuous pressure of about −125 mmHg maximised blood flow and granulation tissue formation. Typical settings are −75 to −125 mmHg, continuous or intermittent, with dressing changes every 48–72 hours (about three times a week).

### Mechanisms

- **Macrodeformation:** contracts the foam and draws the wound edges together, reducing wound size
- **Microdeformation:** mechanical strain at the foam–wound interface stimulates cell proliferation and angiogenesis
- **Fluid removal:** removes exudate and interstitial oedema, improving perfusion and removing inhibitory proteases
- **Moist, closed environment:** protects the wound from external contamination and reduces dressing changes
- **Granulation tissue formation:** promotes a healthy bed ready for graft or delayed closure

NPWT does not debride a wound and does not treat infection on its own. It is a bridge to closure, not a substitute for surgery.

### Indications

- Large or deep acute and chronic wounds after adequate debridement
- Dehisced surgical wounds, sternal wounds and the open abdomen (with a visceral protective layer)
- Bolster over a skin graft on an irregular, concave or mobile bed (improves take)
- Diabetic foot wounds after debridement or minor amputation
- Open fractures and degloving injuries as a temporary bridge to definitive soft tissue cover
- Pressure injuries after debridement
- Closed incision NPWT over high-risk surgical incisions to reduce wound complications

### Contraindications and complications

**Contraindications:** malignancy in the wound (except palliatively), untreated osteomyelitis, undebrided necrotic tissue or eschar, non-enteric or unexplored fistulae, and exposed blood vessels, vascular anastomoses, nerves or organs.

**Cautions:** active bleeding, anticoagulation, difficult haemostasis, untreated infection, and wounds near vessels after irradiation or infection.

**Complications:** bleeding (rarely catastrophic from an eroded vessel), retained foam fragments (count pieces in and out), infection under a poorly managed dressing, periwound maceration and blistering, pain at changes, and pressure damage from tubing. A disconnected or leaking system that is left in place becomes an occlusive, unchanged, wet dressing, which is worse than a simple dressing.

NPWT is not a substitute for flap cover of exposed bone without periosteum, tendon without paratenon, joints or hardware for long periods; it buys time and improves the bed, but delay in definitive cover of open fractures increases infection.

### Improvised NPWT in limited settings

Commercial NPWT units are expensive and often unavailable. Many units in sub-Saharan Africa, including Nigerian centres, have described improvised systems using sterile foam or gauze, a perforated drain or nasogastric tube, an adhesive film or locally available transparent sheeting, and wall suction or a portable suction machine. Published series are mostly small and observational, but report acceptable results in selected wounds.

Key safety rules for improvised systems: regulate the suction (wall suction can exceed safe pressures, so use a regulator set to about −125 mmHg or lower), maintain a seal, check the system at every nursing round, change the dressing every 48–72 hours, protect exposed structures with a non-adherent layer, and never use it over the contraindications listed above.

### Other adjunct therapies and their evidence

Many adjuncts are marketed for hard-to-heal wounds. None replaces treatment of the cause, debridement and closure, and most are expensive. The junior resident should know what each is and roughly how strong the evidence is.

| Adjunct | What it is | Evidence and place |
|---|---|---|
| Hyperbaric oxygen therapy | 100% oxygen at raised atmospheric pressure in a chamber | IWGDF 2023 suggests it may be considered for ischaemic or neuro-ischaemic diabetic foot ulcers not healing with best care; trial results are mixed and chambers are scarce |
| Topical oxygen | Oxygen delivered locally to the wound | Some trial support in diabetic foot ulcers; not widely available |
| Sucrose octasulfate dressing | Protease-modulating dressing | Suggested by IWGDF for non-infected neuro-ischaemic diabetic foot ulcers not healing with standard care |
| Autologous leucocyte, platelet and fibrin patch | Patch made from the patient''s own blood | Suggested by IWGDF as an adjunct for hard-to-heal diabetic foot ulcers where available |
| Platelet-rich plasma | Concentrated platelets applied to the wound | Low-cost to prepare, but evidence is inconsistent; use within audit or research |
| Recombinant growth factors | For example becaplermin (PDGF) gel | Modest benefit in neuropathic ulcers; cost and availability limit use |
| Cellular and tissue-based products | Bioengineered skin, placental membranes, acellular dermal matrices | Some benefit in selected ulcers; very expensive; dermal matrices also have a reconstructive role under a later graft |
| Electrical stimulation, ultrasound | Physical therapies | Limited evidence; specialist use |

Before reaching for any adjunct, confirm that the basics have been done well: diagnosis, cause treated, debridement, infection controlled, patient optimised. Most non-healing wounds on a Nigerian ward fail on the basics, not for lack of an adjunct.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 13, 'Nutrition and systemic optimisation', 'Healing is anabolic and energy-demanding. The patient with a large burn, a necrotising infection or a stage 4 pressure injury may need far more protein and energy than at rest, while many of the patients on a Nigerian surgical ward are already undernourished at admission because of poverty, prolonged illness, or the cost of care diverting food money.

### Nutritional assessment and targets

- **Screen** every patient with a significant wound using a validated tool (for example MUST) and weight, BMI, recent weight loss and dietary intake; mid-upper arm circumference is useful when weighing is impractical.
- **Energy:** the EPUAP/NPIAP 2019 guideline recommends about 30–35 kcal/kg/day for adults with pressure injuries who are malnourished or at risk.
- **Protein:** about 1.25–1.5 g/kg/day in the same group; more in major burns.
- **Fluid:** about 1 mL per kcal per day unless restricted, more with heavy exudate or fever.
- **Micronutrients:** correct documented deficiencies of vitamin C, zinc and iron. Routine high-dose supplementation in a patient who is not deficient has not been shown to speed healing.
- **Route:** oral diet with high-protein snacks first, then oral nutritional supplements, then enteral tube feeding if intake remains inadequate.

Local high-protein, affordable foods such as beans, eggs, groundnuts, crayfish, fish and soya products can be recommended in a plan the family can actually follow. Refer to the dietitian for anyone with a large or slow wound.

### Other systemic factors to correct

| Factor | Target or action | Note |
|---|---|---|
| Glycaemia | Inpatient glucose broadly within about 6–10 mmol/L, avoiding hypoglycaemia | Insulin is usually needed in infection or around surgery; targets vary by guideline |
| Anaemia | Treat the cause; transfuse when symptomatic or before major surgery by local threshold | Iron deficiency is common; sickle cell patients need haematology input |
| Smoking | Stop completely, ideally at least 4 weeks before elective flap surgery | Nicotine replacement is safer than smoking |
| Oedema | Elevation, compression, treat heart and renal failure | Oedema reduces perfusion and increases exudate |
| Perfusion | Revascularise where possible; avoid hypotension and hypothermia | Warm, well-perfused patients heal better |
| Drugs | Review corticosteroids, immunosuppressants and anticoagulants with the prescribing team | Vitamin A has been used to counter steroid effects, with limited evidence |
| Pain and sleep | Adequate analgesia | Pain causes vasoconstriction and reduces adherence |'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 14, 'Closure and the reconstructive ladder', 'The aim of wound care is a closed, durable, functional and acceptable wound in the shortest time. Once the cause is controlled and the wound bed prepared, the surgeon chooses the method of closure. The **reconstructive ladder** lists the options from simplest to most complex:

1. Healing by secondary intention
2. Primary closure, or delayed primary closure
3. Split-thickness skin graft
4. Full-thickness skin graft
5. Local flap
6. Regional or pedicled distant flap
7. Free tissue transfer

The traditional teaching was to climb the ladder one rung at a time. Gottlieb and Krieger (1994) proposed the **reconstructive elevator**: go directly to the rung that gives the best form and function, even if it is more complex. Later concepts, such as the reconstructive matrix and the reconstructive clockwork, add considerations of technology, surgical risk and patient preference. The principle remains: use the simplest method that will give a durable result for this wound in this patient.

### Modes of healing and timing

| Mode | Description | When used |
|---|---|---|
| Primary intention | Edges apposed at the time of injury or surgery | Clean wounds, early presentation, tension-free closure possible |
| Delayed primary closure (tertiary intention) | Wound left open and closed after about 3–5 days when clean | Contaminated traumatic wounds, bites, war wounds, delayed presentation |
| Secondary intention | Wound left to granulate, contract and epithelialise | Infected wounds, small wounds in concave areas, patients unfit for surgery |
| Delayed reconstruction | Closure by graft or flap after a longer period of open management | Large wounds after wound bed preparation |

Terminology varies between textbooks: most use tertiary intention as a synonym for delayed primary closure, so define your terms in an examination answer.

Secondary intention relies on wound contraction by myofibroblasts. This is useful in small wounds in concave sites (the medial canthus, the perineum) but causes contractures across joints, in the face and in the neck, and produces unstable scars over large areas, which are at risk of later ulceration and malignant change.

### Skin grafts: requirements for take

A skin graft has no blood supply of its own and depends on the bed. Graft take proceeds through three stages: **plasmatic imbibition** (the graft absorbs nutrients from the bed in the first 24–48 hours), **inosculation** (graft and bed capillaries link up from about 48–72 hours) and **revascularisation**, with ingrowth of new vessels so that the graft is usually pink and adherent by about the fifth day.

Requirements for take:

- A **vascular bed:** healthy granulation tissue, muscle, fascia, periosteum, paratenon or perichondrium. Bare bone, bare tendon, bare cartilage and irradiated or chronically infected beds do not accept grafts.
- **Low bacterial load:** fewer than about 10⁵ organisms per gram, and no beta-haemolytic streptococci
- **Close contact** without haematoma or seroma: meticulous haemostasis, fenestration or meshing, tie-over or NPWT bolster
- **Immobilisation** to prevent shear: splints, bolster dressings, bed rest for lower limb grafts

The commonest causes of graft failure are haematoma or seroma, shear, infection and an inadequate bed. Split-thickness grafts take more reliably and leave a donor site that heals in about 10–14 days, but contract more and are less durable; full-thickness grafts give better colour, texture and less contraction, but need a better bed and leave a donor site that must be closed.

### When a flap is needed

A flap brings its own blood supply and is needed when the bed cannot support a graft or when durable padding is required:

- Exposed bone without periosteum, tendon without paratenon, cartilage without perichondrium, joints, nerves, major vessels or hardware
- Gustilo–Anderson IIIB open fractures, ideally covered early as part of combined orthoplastic care (the BOAST guidance aims for definitive soft tissue cover within 72 hours where possible)
- Pressure injuries over the sacrum, ischium and trochanter (fasciocutaneous or musculocutaneous rotation and advancement flaps after excision of the ulcer and bony prominence)
- Irradiated beds, and areas of repeated breakdown that need durable cover
- Wounds over weight-bearing surfaces such as the heel

Local and regional flaps (for example the gastrocnemius flap for the upper third of the tibia, the soleus for the middle third, and fasciocutaneous or reverse sural flaps for the lower third and heel) are widely used where free tissue transfer is not available. Before any flap for a pressure injury, the cause must be controlled: a flap in a patient who still lies on it will break down.

### Complications of wounds and scars, and prognosis

| Complication | Recognition | Management |
|---|---|---|
| Surgical site infection | Pain, erythema, discharge, fever, usually from about the third to the seventh postoperative day | Open and drain the wound, culture, antibiotics if spreading or systemic |
| Wound dehiscence | Serosanguinous discharge, then separation of the wound; burst abdomen is an emergency | Cover with moist sterile packs, resuscitate, return to theatre; NPWT or delayed closure for superficial dehiscence |
| Hypertrophic scar | Raised, red scar confined to the original wound, appears within weeks, often improves with time | Pressure garments, silicone gel or sheets, intralesional steroid, revise if tension or contracture |
| Keloid | Extends beyond the original wound margins, persists, common in people of African descent, earlobe, chest and shoulders | Intralesional triamcinolone, silicone, pressure; excision alone has a high recurrence rate, so combine it with adjuvant therapy |
| Contracture | Scar shortening across a joint, neck or eyelid with loss of function | Prevent by splinting, positioning, physiotherapy and early grafting; release with grafts or flaps (for example Z-plasty) |
| Unstable scar | Repeated breakdown of thin scar over bone or a joint | Excise and replace with a graft or flap |
| Marjolin''s ulcer | Ulceration, raised edge or nodule in a chronic scar or sinus | Biopsy; wide excision, node assessment and reconstruction |
| Chronic sinus | Persistent discharge from a track | Look for a foreign body, suture, sequestrum or retained necrotic tissue; image and excise the track |

**Prognosis** depends more on the cause and the patient than on the wound. Venous ulcers usually heal with sustained compression but recur commonly unless compression continues and venous surgery is considered. Diabetic foot ulcers carry a high risk of recurrence and amputation, and a diabetic foot ulcer is a marker of increased mortality, so these patients need lifelong foot protection. Pressure injuries heal when pressure is relieved and nutrition restored, but recur when the original risk factors persist. Acute traumatic and surgical wounds treated promptly usually heal well; the main determinants of outcome are contamination, delay to debridement and the timing of definitive cover.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 15, 'Pain, documentation and monitoring', 'Wound pain is common, undertreated and a major cause of poor adherence. Documentation is the only way to know whether a plan is working. Both are core principles, not afterthoughts.

### Managing wound pain

- **Assess** pain with a numeric or faces scale at rest, at dressing change and at night; record it with every wound assessment.
- **Find the cause:** ischaemia, infection, inflammation, exposed nerve endings, an adherent dressing or tight bandaging.
- **Systemic analgesia** following the WHO ladder: paracetamol (1 g orally or intravenously every 6 hours in adults, maximum 4 g/day, less in low body weight or liver disease) and NSAIDs where safe, adding opioids for severe pain.
- **Pre-emptive analgesia** about 30–60 minutes before dressing changes, and topical lidocaine gel on the wound bed where appropriate.
- **Atraumatic dressing technique:** soak adherent dressings off, choose silicone or non-adherent contact layers, let the patient call time-outs.
- **Neuropathic pain** may need agents such as amitriptyline or gabapentinoids.
- Rising pain in a neuropathic or previously painless wound suggests deep infection or ischaemia.

### What to document at each review

| Item | Detail |
|---|---|
| Date, clinician | Who assessed and when |
| Aetiology and goal | Healable, maintenance or non-healable; goal of care |
| Size | Length x width x depth (cm), undermining by clock face, tracing or calibrated photograph |
| Bed | Percentage of each tissue type; exposed structures |
| Exudate | Amount and type |
| Edge and periwound skin | Character, maceration, cellulitis and its extent (mark the margin) |
| Infection signs | NERDS and STONEES findings |
| Pain | Score at rest and at change |
| Treatment | Cleansing, debridement, dressing, frequency, offloading or compression |
| Plan | Review date and the criteria that would change the plan |

Photographs must be taken with consent, with a ruler and a patient identifier in the frame, and stored securely within the hospital record, not on personal phones.

### Is the plan working?

Healing should be measured, not guessed. Length multiplied by width overestimates the true area, especially in irregular wounds, but if done the same way each time it shows the trend. **Percentage area reduction** after about 4 weeks of good care is a useful predictor: in both venous and diabetic foot ulcers, wounds that have not reduced by roughly 40–50% at 4 weeks are unlikely to heal by 12 weeks with the same treatment (Sheehan and colleagues, 2003, in diabetic foot ulcers).

When a wound is not progressing, ask in order:

1. Is the diagnosis right? (consider biopsy)
2. Is the cause being treated (compression worn, offloading used, revascularisation achieved)?
3. Is there infection or osteomyelitis?
4. Is the patient optimised (nutrition, glucose, haemoglobin, smoking)?
5. Is the wound bed prepared (TIME)?
6. Is it time to close it surgically?

Do not change the dressing product every few days in the hope of a different result: give one plan a fair trial of about 2 weeks and judge it by measurement.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 16, 'Special groups and resource-limited practice', 'The principles of wound care are universal, but their application changes with age, pregnancy and the resources available. A plan that cannot be carried out by the patient''s family after discharge is not a good plan.

### Children

- Children heal faster and contract wounds more vigorously, so contractures after burns and secondary intention healing across joints are common; splint and plan early grafting.
- Their larger surface area to weight ratio increases systemic absorption of topical agents: avoid extensive povidone-iodine and silver sulfadiazine in neonates, and calculate all doses by weight.
- Dressing changes are frightening and painful: use adequate analgesia, distraction, the presence of a parent and, for large wounds, sedation or anaesthesia.
- Consider non-accidental injury when the history does not fit the injury, particularly in burns with clear immersion lines or pattern injuries.
- Nutrition must account for growth as well as healing.

### Older adults

- Thin skin, reduced dermal blood supply, slower epithelialisation and frequent comorbidity slow healing.
- Skin tears are common; realign the flap without tension, use silicone contact layers and Steri-Strips rather than sutures, and avoid adhesive tapes (ISTAP guidance).
- Pressure injuries develop quickly in immobile, incontinent or confused patients; risk assessment on admission and prevention are essential.
- Polypharmacy (anticoagulants, steroids) and undernutrition must be reviewed.
- Goals of care should be discussed: for some frail patients a maintenance or palliative wound plan is appropriate.

### Pregnancy

- Avoid prolonged or extensive povidone-iodine, which can affect the fetal thyroid, and silver sulfadiazine near term.
- Choose antibiotics that are safe in pregnancy (penicillins and cephalosporins are generally preferred; avoid tetracyclines).
- Caesarean section wounds, perineal wounds and wounds in women with obesity or diabetes are at increased risk of infection and dehiscence; closed incision NPWT may be used for high-risk incisions.
- Pregnancy increases venous pressure in the legs, so venous ulcers may worsen; compression is safe when arterial disease is excluded.

### Wound care with limited resources

| Principle | Low-cost implementation |
|---|---|
| Cleansing | Boiled and cooled or clean potable water, or saline; 35 mL syringe and cannula for irrigation |
| Debridement | Conservative sharp debridement at the bedside; honey or sugar for slough |
| Moisture balance | Saline gauze changed before drying; paraffin tulle; absorbent pads |
| Infection control | Short courses of povidone-iodine; honey; targeted antibiotics guided by culture |
| Offloading | Plaster of Paris total contact casts, felt, crutches, bed rest |
| Compression | Short-stretch or layered bandaging after ABPI with a hand-held Doppler |
| NPWT | Improvised systems with regulated wall suction |
| Closure | Early split-thickness grafting; local and pedicled flaps |
| Education | Teach family members to dress the wound and recognise infection |

The greatest gains in resource-limited settings come from early presentation, early surgical debridement and closure, treating the cause, and stopping harmful practices, not from expensive products. Shortening hospital stay by early grafting is often the most cost-effective intervention a surgeon can offer a family paying out of pocket.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 17, 'Exam tips', '- Structure any wound question as: patient, cause, wound bed (TIME), closure, prevention of recurrence; examiners reward this order
- Know the factors affecting wound healing, divided into local and systemic, with the mechanism for each
- Be able to draw the ABPI table and state when compression is safe, reduced or contraindicated
- List the methods of debridement with one advantage and one disadvantage each, and the contraindications to debridement
- Know the contraindications to NPWT and the requirements for skin graft take; both are favourite short questions
- Quote the infection continuum and the NERDS and STONEES mnemonics, and when to use systemic antibiotics
- For viva questions on the reconstructive ladder, mention the reconstructive elevator (Gottlieb and Krieger 1994) and give an example of when you would skip rungs'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'content', 18, 'Common mistakes to avoid', '- Choosing a dressing before establishing the cause of the wound
- Applying compression without measuring the ABPI, or trusting a high ABPI in a diabetic patient
- Swabbing pus or dry slough and treating the colonisers that grow
- Prescribing systemic antibiotics for colonised wounds without clinical signs of infection
- Using wet-to-dry gauze, Eusol or hydrogen peroxide as routine care on granulating wounds
- Debriding a dry ischaemic eschar before vascular assessment
- Changing the dressing type every few days instead of giving one plan a measured trial
- Leaving an NPWT system running over exposed bone or hardware for weeks instead of arranging flap cover
- Grafting onto a bed with streptococcal infection, haematoma, bare bone or bare tendon'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'key_points', 19, 'Key points', '- Treat the patient and the cause first; the dressing is the last decision, not the first
- A chronic (hard-to-heal) wound is held in prolonged inflammation with protease excess, biofilm, senescent cells and a non-migratory edge
- Decide whether a wound is healable, maintenance or non-healable before choosing aggressive treatment
- Measure the ABPI before any compression; no compression below 0.5, and use toe pressures when arteries are calcified
- Cleanse with saline or clean water at about 4–15 psi; avoid routine Eusol and hydrogen peroxide
- Debride to healthy bleeding tissue, but never debride a dry stable eschar on an ischaemic limb until perfusion is known
- NERDS signs indicate local infection (topical therapy); STONEES signs indicate deep or spreading infection (systemic antibiotics)
- Swab only clinically infected wounds after cleansing, using the Levine technique, or send deep tissue
- Match the dressing to the wound bed and exudate: hydrate the dry wound and absorb the wet one
- NPWT removes exudate and oedema and draws edges together, but does not debride and does not replace flap cover
- Nutrition targets for adults with pressure injuries are about 30–35 kcal/kg/day and 1.25–1.5 g/kg/day of protein
- Close the wound by the simplest reliable method on the reconstructive ladder, or use the elevator when a flap gives a better result
- Biopsy any atypical ulcer or one not healing after about 12 weeks of good care
- A wound that has not reduced by about 40–50% in area at 4 weeks needs reassessment'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 'clinical_pearls', 20, 'Clinical pearls', '- A wound that is getting bigger despite good care is infected, ischaemic, under pressure or malignant until proven otherwise
- Increasing pain in a previously painless neuropathic ulcer means deep infection until proven otherwise
- A heel eschar that is dry and stable is a biological dressing; leave it alone until the circulation is known
- If the dressing is soaked through between changes, the problem is usually oedema or untreated venous hypertension, not the dressing
- Ask every patient what has been put on the wound at home; the answer often explains its appearance
- A positive probe-to-bone test in a diabetic foot ulcer makes osteomyelitis likely; get an X-ray and plan bone sampling
- Measure every wound the same way at every visit: without measurement there is no progress, only opinion
- The cheapest effective irrigation device on any ward is a 35 mL syringe and a 19 gauge cannula');
    INSERT INTO article_references (article_id, reference_number, citation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 1, 'Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11 Suppl 1:S1–S28.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 2, 'Atkin L, Bućko Z, Conde Montero E, et al. Implementing TIMERS: the race against hard-to-heal wounds. J Wound Care. 2019;28(Suppl 3a):S1–S50.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 3, 'Sibbald RG, Woo K, Ayello EA. Increased bacterial burden and infection: the story of NERDS and STONES. Adv Skin Wound Care. 2006;19(8):447–461.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 4, 'International Wound Infection Institute (IWII). Wound Infection in Clinical Practice: Principles of Best Practice. Wounds International; 2022.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 5, 'Murphy C, Atkin L, Swanson T, et al. Defying hard-to-heal wounds with an early antibiofilm intervention strategy: wound hygiene. J Wound Care. 2020;29(Suppl 3b).'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 6, 'European Pressure Ulcer Advisory Panel, National Pressure Injury Advisory Panel, Pan Pacific Pressure Injury Alliance. Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. The International Guideline. 3rd ed. 2019.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 7, 'International Working Group on the Diabetic Foot (IWGDF). Guidelines on the Prevention and Management of Diabetes-Related Foot Disease. 2023.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 8, 'Argenta LC, Morykwas MJ. Vacuum-assisted closure: a new method for wound control and treatment: clinical experience. Ann Plast Surg. 1997;38(6):563–576.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 9, 'Morykwas MJ, Argenta LC, Shelton-Brown EI, McGuirt W. Vacuum-assisted closure: a new method for wound control and treatment: animal studies and basic foundation. Ann Plast Surg. 1997;38(6):553–562.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 10, 'Winter GD. Formation of the scab and the rate of epithelization of superficial wounds in the skin of the young domestic pig. Nature. 1962;193:293–294.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 11, 'Gottlieb LJ, Krieger LM. From the reconstructive ladder to the reconstructive elevator. Plast Reconstr Surg. 1994;93(7):1503–1504.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 12, 'Grayson ML, Gibbons GW, Balogh K, Levin E, Karchmer AW. Probing to bone in infected pedal ulcers: a clinical sign of underlying osteomyelitis in diabetic patients. JAMA. 1995;273(9):721–723.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 13, 'Sheehan P, Jones P, Caselli A, Giurini JM, Veves A. Percent change in wound area of diabetic foot ulcers over a 4-week period is a robust predictor of complete healing in a 12-week prospective trial. Diabetes Care. 2003;26(6):1879–1882.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 14, 'Fernandez R, Griffiths R. Water for wound cleansing. Cochrane Database Syst Rev. 2012;(2):CD003861.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 15, 'World Health Organization. Treatment of Mycobacterium ulcerans disease (Buruli ulcer): guidance for health workers. Geneva: WHO; 2012.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 16, 'Phillips RO, Robert J, Abass KM, et al. Rifampicin and clarithromycin (extended release) versus rifampicin and streptomycin for limited Buruli ulcer lesions: a randomised, open-label, non-inferiority phase 3 trial. Lancet. 2020;395(10232):1259–1267.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 17, 'O''Connell PR, McCaskie AW, Sayers RD, eds. Bailey & Love''s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 18, 'Chung KC, ed. Grabb and Smith''s Plastic Surgery. 8th ed. Philadelphia: Wolters Kluwer; 2020.');
    INSERT INTO article_self_assessments (article_id, question_number, question_text, option_a, option_b,
                                          option_c, option_d, option_e, correct_option, explanation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 1, 'A 58-year-old market trader has had a shallow, sloughy ulcer above the medial malleolus for 9 months. Exudate is heavy, the surrounding skin shows haemosiderin staining and lipodermatosclerosis, and the foot pulses are palpable. She has been using silver dressings for 3 months. What is the most important next step to achieve healing?', 'Change to a cadexomer iodine dressing', 'Start a 2-week course of oral flucloxacillin', 'Measure the ABPI and, if adequate, apply multilayer compression', 'Take a punch biopsy from the centre of the ulcer', 'Apply a split-thickness skin graft', 'C', 'This is a classic venous ulcer, and the untreated cause is venous hypertension. After ABPI confirms adequate arterial supply, graduated compression treats the cause and is the single most effective intervention. Switching antimicrobial dressings repeats the mistake of treating the wound instead of the cause. There are no signs of spreading infection to justify antibiotics. Biopsy would be considered if the ulcer failed to respond to good care, and from the edge, not the centre. Grafting without compression will fail.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 2, 'A 70-year-old man with diabetes and absent foot pulses has a dry, firmly adherent black eschar on the heel. There is no surrounding erythema, fluctuance or discharge, and he is systemically well. What is the most appropriate management of the eschar?', 'Keep it dry and protected, offload the heel and arrange urgent vascular assessment', 'Sharp debridement of the eschar in theatre', 'Hydrogel under a film to soften the eschar', 'Negative pressure wound therapy over the eschar', 'Wet-to-dry gauze dressings twice daily', 'A', 'A dry, stable eschar on an ischaemic limb acts as a biological dressing. Removing it, either surgically, autolytically with hydrogel, or mechanically, creates an open wound that cannot heal without perfusion and may lead to amputation. Vascular assessment and revascularisation come first. NPWT is contraindicated over undebrided necrotic tissue. The answer would change if the eschar became wet or fluctuant with cellulitis, when drainage and debridement are needed even in ischaemia.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 3, 'A house officer plans to swab a chronic pressure injury on the sacrum because it "looks dirty". The wound has stable slough, minimal exudate, no odour and no surrounding erythema, and is slowly reducing in size. What is the best advice?', 'Swab the slough before cleansing to capture all organisms', 'Swab the pus at the edge and start antibiotics according to sensitivities', 'Send a swab weekly to monitor colonisation', 'Start empirical amoxicillin–clavulanate without sampling', 'Do not swab; there are no clinical signs of infection', 'E', 'All open chronic wounds are colonised, so a swab will always grow organisms and invites unnecessary antibiotics. Sampling is indicated only when clinical signs of infection are present, before grafting, or for resistant organism surveillance. If sampling is needed, cleanse first and use the Levine technique on viable tissue, or send deep tissue. Swabbing slough or pus cultures colonisers, routine weekly swabs add cost without benefit, and empirical antibiotics are unjustified in a healing, uninfected wound.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 4, 'A 45-year-old woman with type 2 diabetes has a plantar ulcer under the first metatarsal head. The area of cellulitis extends 3 cm from the wound edge, and a sterile metal probe touches gritty bone. She is afebrile, with normal pulse and respiratory rate. How would this infection be graded in the IWGDF/IDSA classification?', 'Grade 2 (mild)', 'Grade 3 (moderate) with osteomyelitis', 'Grade 4 (severe)', 'Grade 1 (uninfected)', 'Grade 2 with osteomyelitis', 'B', 'Erythema extending more than 2 cm and involvement of deep structures (bone, shown by a positive probe-to-bone test) without systemic inflammatory signs is moderate infection, grade 3, with "O" added for osteomyelitis. Grade 2 is limited to skin and subcutaneous tissue with erythema of 2 cm or less. Grade 4 requires systemic signs such as fever, tachycardia or tachypnoea. Grade 1 has no signs of infection. She needs admission, X-ray, bone sampling and antibiotics.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 5, 'A 35-year-old man has a 10 cm laceration on the forearm from broken glass, presenting 2 hours after injury. On the ward the only cleansing materials available are sterile saline, a 35 mL syringe and a 19 gauge cannula, a bulb syringe, and a bottle of hydrogen peroxide. Which cleansing approach is best?', 'Hydrogen peroxide poured into the wound, then saline', 'Gentle gravity flow of saline from an infusion bag', 'Bulb syringe irrigation with saline', 'Saline irrigation through the 35 mL syringe and 19 gauge cannula', 'Swabbing with cotton wool soaked in saline', 'D', 'A 35 mL syringe with a 19 gauge needle or cannula generates about 8 psi, within the effective and safe range of about 4–15 psi, and removes debris and bacteria without driving them into tissue. Gravity flow and bulb syringes generate too little pressure to cleanse a contaminated wound. Hydrogen peroxide is cytotoxic and adds nothing to mechanical cleansing. Cotton wool sheds fibres that act as foreign bodies, so gauze should be used if swabbing is needed.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 6, 'A 52-year-old man has a large sacral pressure injury covered with thick, wet, foul-smelling slough over 70% of the bed. He is fit for anaesthesia. Which method of debridement is most appropriate first?', 'Surgical debridement in theatre', 'Autolytic debridement with hydrogel and a film', 'Enzymatic debridement with collagenase', 'Wet-to-dry gauze dressings changed three times daily', 'Larval therapy as the sole method', 'A', 'A large, infected-looking sloughy wound in a patient fit for anaesthesia is best treated by surgical debridement: it is the fastest and most complete method, provides deep tissue for culture and reveals the true extent of the wound. Autolytic debridement is slow and should be avoided in infected wounds. Enzymatic agents are slower and less available. Wet-to-dry gauze is painful and non-selective. Larval therapy is an option when surgery is unsuitable, not the first choice here.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 7, 'A 40-year-old woman has a painful leg ulcer that began as a pustule and has enlarged rapidly over 3 weeks. It has a violaceous, undermined edge. She has ulcerative colitis. The ulcer worsened after bedside debridement last week. What is the most likely diagnosis?', 'Venous ulcer with secondary infection', 'Necrotising fasciitis', 'Pyoderma gangrenosum', 'Marjolin''s ulcer', 'Buruli ulcer', 'C', 'A rapidly enlarging, painful ulcer with a violaceous undermined edge, an associated inflammatory bowel disease and worsening after surgical trauma (pathergy) is characteristic of pyoderma gangrenosum. It is treated with systemic immunosuppression, and surgery in the active phase is avoided. A venous ulcer is not usually so rapid or violaceous. Necrotising fasciitis causes systemic toxicity and spreads along fascia within hours. Marjolin''s ulcer arises in chronic scars. Buruli ulcer is typically painless with undermined edges.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 8, 'A 62-year-old man with diabetes and chronic kidney disease has a non-healing toe ulcer. His ABPI is 1.5 on both sides. Foot pulses are difficult to feel. What is the most appropriate next vascular investigation?', 'Repeat the ABPI after 2 weeks', 'Accept the result as normal and proceed with compression', 'Venous duplex ultrasound of the leg', 'Measure the ABPI in the arms only', 'Toe pressures or transcutaneous oxygen measurement', 'E', 'An ABPI above about 1.3 indicates incompressible, calcified arteries, which are common in diabetes and renal failure; the reading is falsely high and cannot exclude significant arterial disease. Toe arteries are less often calcified, so toe pressures or transcutaneous oxygen pressure, with Doppler waveform analysis, give a reliable assessment; values below about 30 mmHg predict poor healing. Repeating the ABPI will give the same misleading result. Venous duplex does not assess arterial supply. Compression could be dangerous.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 9, 'A 30-year-old man has a 12 x 8 cm clean, granulating wound on the anterior thigh after debridement of a traumatic degloving injury. Tissue culture grows Streptococcus pyogenes at a low count. What is the best management before definitive closure?', 'Apply a split-thickness skin graft immediately, since the count is low', 'Treat the streptococcal infection and delay grafting until it is cleared', 'Apply a full-thickness skin graft instead of a split-thickness graft', 'Allow the wound to heal by secondary intention', 'Raise a free flap to cover the wound', 'B', 'Beta-haemolytic streptococci produce enzymes, such as streptokinase and proteases, that dissolve the fibrin bond between graft and bed; they cause graft loss even at counts below the usual 10⁵ organisms per gram threshold. The infection should be treated with appropriate antibiotics and the wound grafted once it is cleared. A full-thickness graft is even more vulnerable. Secondary intention of a wound this size would be slow and produce an unstable scar. A free flap is unnecessary for a well-vascularised granulating bed.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 10, 'A 25-year-old man has a dehisced laparotomy wound with healthy granulation, heavy serous exudate and no exposed bowel. The dressings are soaked every few hours. Which is the most appropriate dressing strategy?', 'Hydrogel under a film', 'Dry gauze changed four times a day', 'Polyurethane film alone', 'Negative pressure wound therapy or a highly absorbent alginate, hydrofibre or foam dressing', 'Hydrocolloid wafer changed weekly', 'D', 'A clean, deep, heavily exuding wound needs exudate removal: NPWT removes fluid, draws edges together and reduces dressing changes, and high-absorbency dressings are an alternative. Hydrogels donate moisture and will worsen maceration. Dry gauze adheres and requires frequent painful changes. Films and hydrocolloids have little or no absorbency for heavy exudate and will leak. The choice of dressing should always follow the exudate level and wound bed rather than habit.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 11, 'A 48-year-old woman with a malignant fungating breast wound asks for "the suction machine dressing" she saw used on another patient. Which feature of her wound is a contraindication to negative pressure wound therapy for healing purposes?', 'Moderate exudate', 'Malignancy in the wound bed', 'Location on the chest wall', 'Her age', 'Odour from the wound', 'B', 'Malignancy in the wound is a contraindication to NPWT used for healing, because of concern about stimulating tumour growth and because the wound cannot heal while tumour persists; NPWT is occasionally used purely for palliation by specialists. Exudate is an indication rather than a contraindication. Chest wall location is not a problem provided vital structures are not exposed. Age has no bearing. Odour is managed with charcoal dressings, topical metronidazole and antiseptics.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 12, 'A 68-year-old woman with a stage 4 sacral pressure injury weighs 50 kg. She is eating poorly and has lost weight. According to the EPUAP/NPIAP guideline, what are her approximate daily energy and protein targets?', '1,000 kcal and 30 g protein', '2,500 kcal and 120 g protein', '1,250 kcal and 40 g protein', '1,000 kcal and 100 g protein', '1,500–1,750 kcal and 62–75 g protein', 'E', 'The guideline recommends about 30–35 kcal/kg/day and 1.25–1.5 g/kg/day of protein for adults with pressure injuries who are malnourished or at risk. For 50 kg this is about 1,500–1,750 kcal and 62–75 g protein daily. The lower options would maintain a deficit, and 100–120 g of protein is excessive and may be harmful in renal impairment. Intake should be achieved first by diet and oral supplements, escalating to tube feeding if needed.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 13, 'A 22-year-old motorcyclist has a Gustilo–Anderson IIIB open fracture of the distal third of the tibia, with exposed bone stripped of periosteum, after a thorough debridement and skeletal stabilisation. NPWT has been applied. What is the most appropriate definitive soft tissue plan?', 'Flap cover as soon as possible, ideally within about 72 hours of injury', 'Continue NPWT until granulation covers the bone, then skin graft', 'Split-thickness skin graft directly onto the bone', 'Healing by secondary intention under dressings', 'Delayed primary closure under tension after 5 days', 'A', 'Bone stripped of periosteum will not accept a skin graft and needs vascularised cover by a flap. Combined orthoplastic guidance aims for definitive cover within about 72 hours, because delay increases deep infection and non-union. NPWT is only a bridge and prolonged use over exposed bone increases infection. A graft onto bare bone fails. Secondary intention of exposed bone is slow and risks osteomyelitis. Closure under tension risks necrosis and compartment problems.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 14, 'A 55-year-old man presents with a non-healing ulcer that has developed within a burn scar on his leg sustained in childhood. The edge is raised and everted, and there is a firm inguinal lymph node. What is the most important next step?', 'Sharp debridement of the ulcer bed', 'Apply a silver dressing for 2 weeks', 'Start compression bandaging', 'Incisional biopsy of the ulcer edge from several sites', 'Apply NPWT to promote granulation', 'D', 'An ulcer in a long-standing burn scar with an everted edge and regional lymphadenopathy suggests Marjolin''s ulcer, usually squamous cell carcinoma. Biopsy of the edge from several sites is essential before any other treatment, because malignant change can be focal. Debridement may remove the diagnostic tissue. Silver dressings and compression delay the diagnosis and treat nothing. NPWT is contraindicated in malignancy. Staging and wide excision with node assessment follow a positive biopsy.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 15, 'A resident applies a silver dressing to a locally infected chronic ulcer showing NERDS signs. When should the use of the silver dressing be reviewed?', 'After 6 months', 'Only when the ulcer has healed', 'After about 2 weeks', 'After 48 hours', 'After 3 months', 'C', 'The international consensus on silver dressings recommends a "two-week challenge": use the antimicrobial dressing for about 2 weeks and then review. If signs of infection have resolved, stop it; if there is improvement but signs persist, continue with review; if there is no improvement, reassess the cause and the plan. Forty-eight hours is too short to judge. Using silver for months or until healing adds cost, risks toxicity and allows an unaddressed cause to persist.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 16, 'A diabetic patient has a neuropathic plantar forefoot ulcer with no infection and an adequate toe pressure. Despite good dressings for 8 weeks, it has not changed in size. He walks to work daily in ordinary shoes. What intervention is most likely to heal the ulcer?', 'Change to a honey dressing', 'Apply a hydrocolloid dressing changed weekly', 'Start oral antibiotics for presumed biofilm', 'Excise the ulcer and close it primarily', 'Non-removable knee-high offloading such as a total contact cast', 'E', 'Repetitive pressure on an insensate foot is the cause of a neuropathic plantar ulcer, and offloading is the key treatment. IWGDF guidelines recommend a non-removable knee-high device, such as a total contact cast, as first choice when there is no untreated infection or severe ischaemia. Changing dressings does not remove the cause. Antibiotics are not indicated without clinical infection. Excision and primary closure under continued weight-bearing will break down.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 17, 'An 8-month-old infant has a 4% total body surface area scald on the chest. Which topical regimen requires particular caution in this child?', 'Extensive application of povidone-iodine for several weeks', 'Paraffin tulle with a gauze secondary dressing', 'Silicone contact layer and foam', 'Medical-grade honey', 'Saline cleansing at each dressing change', 'A', 'Infants have a high surface area to weight ratio and thin skin, so topical agents are absorbed systemically more readily; prolonged, extensive povidone-iodine can cause iodine toxicity and thyroid dysfunction. Silver sulfadiazine is similarly avoided in neonates in the first 2 months. Paraffin tulle, silicone contact layers and foam are safe non-adherent options. Medical-grade honey is sterile and used in paediatric burns. Saline cleansing is safe at any age.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 18, 'A split-thickness skin graft applied to a granulating lower leg wound has failed in its central portion by the fifth day. On the first dressing change, a dark clot was found under that area. What was the most likely cause of graft failure?', 'Infection with Staphylococcus epidermidis', 'An excessively thin graft', 'Haematoma separating the graft from its bed', 'Use of a meshed rather than sheet graft', 'Inadequate donor site dressing', 'C', 'Haematoma and seroma are the commonest causes of graft failure: blood under the graft prevents plasmatic imbibition and inosculation, so the graft dies over the collection. Meticulous haemostasis, meshing or fenestration, and a bolster or NPWT reduce the risk. Staphylococcus epidermidis is a commensal of low virulence. Thin grafts actually take more readily. Meshing reduces haematoma by allowing drainage. The donor site dressing does not affect take at the recipient site.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 19, 'A 60-year-old woman has a venous ulcer that measured 20 cm² four weeks ago. After 4 weeks of compression and appropriate dressings, it measures 18 cm². She reports wearing the bandages consistently. What is the most appropriate interpretation and action?', 'Healing is on track; continue unchanged for another 12 weeks', 'Reduce the compression because it is causing delayed healing', 'Change to a different antimicrobial dressing every week', 'Area reduction is inadequate; reassess the diagnosis, cause, infection and patient factors', 'Stop compression and allow the ulcer to heal by secondary intention', 'D', 'The area has reduced by only 10% in 4 weeks. Ulcers that fail to reduce by roughly 40–50% at 4 weeks are unlikely to heal by 12 weeks with the same treatment, so the plan must be reassessed: confirm the diagnosis (consider biopsy), check the arterial supply, look for infection, optimise nutrition and consider surgery or venous intervention. Continuing unchanged wastes time. Reducing or stopping compression removes the treatment of the cause. Rotating dressings without reassessment is a common mistake.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 20, 'A 35-year-old man with sickle cell anaemia (HbSS) has a 5 cm ulcer over the lateral malleolus for 6 months. His haemoglobin is 7 g/dL. The ulcer is clean, and ABPI is 1.0. Which management plan best treats the cause and promotes healing?', 'Immediate split-thickness skin grafting without other measures', 'Rest, leg elevation, compression as tolerated, optimisation of anaemia with haematology input, and moist dressings', 'Long-term oral ciprofloxacin', 'Daily Eusol dressings', 'Below-knee amputation', 'B', 'Sickle cell ulcers arise from vaso-occlusion, venous hypertension, anaemia and local trauma. The cause is addressed by rest, elevation, compression where tolerated (the ABPI is normal), correction of anaemia and haematology care, with moist wound healing and later grafting if needed. Grafting without these measures has high failure and recurrence rates. Antibiotics are not indicated in a clean ulcer. Eusol damages granulation tissue. Amputation is grossly inappropriate.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 21, 'A 28-year-old farmer from a riverine community in southern Nigeria has a painless, large ulcer on the forearm with deeply undermined edges. PCR of a swab confirms Mycobacterium ulcerans. What is the recommended initial treatment?', 'Wide surgical excision followed by grafting before any antibiotic', 'Oral flucloxacillin for 2 weeks', 'Isoniazid alone for 6 months', 'Rifampicin and clarithromycin for 8 weeks, with surgery if needed', 'Topical silver sulfadiazine alone', 'D', 'WHO recommends rifampicin 10 mg/kg once daily with clarithromycin 7.5 mg/kg twice daily for 8 weeks for Buruli ulcer. Many lesions heal on antibiotics alone, and surgery is reserved for large or slow lesions, timed after antibiotics have started. Excision without antibiotics was older practice with higher recurrence. Flucloxacillin does not treat mycobacteria. Isoniazid monotherapy is ineffective and promotes resistance. Topical silver does not treat the infection. Physiotherapy prevents joint contracture.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 22, 'A 75-year-old woman on warfarin sustains a skin tear on the forearm. The skin flap is viable and can cover the defect completely without tension. What is the most appropriate management?', 'Excise the flap and allow healing by secondary intention', 'Realign the flap, secure with adhesive strips or a silicone contact layer, and avoid adhesive tape', 'Suture the flap tightly with interrupted nylon sutures', 'Apply a hydrocolloid and remove it daily', 'Apply a split-thickness skin graft', 'B', 'This is a type 1 skin tear (no tissue loss) in the ISTAP classification. The flap should be cleansed, realigned without tension and held with adhesive closure strips or a silicone contact layer, with the direction of removal marked to avoid lifting it. Sutures cut through fragile skin, which is also damaged by adhesive tape and hydrocolloids, especially when changed daily. Excising a viable flap creates an unnecessary wound. Grafting is unnecessary when the patient''s own skin can cover the defect.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 23, 'On a ward round, a house officer suggests switching a malnourished patient''s healing leg ulcer from saline gauze to an expensive foam dressing that the family cannot afford. The wound is clean, granulating, with low exudate, and is reducing steadily in size. What is the best advice?', 'Change to the foam dressing because modern dressings always heal faster', 'Change to dry gauze to reduce cost further', 'Start a silver dressing to prevent infection', 'Begin NPWT to accelerate healing', 'Continue correctly applied moist saline gauze and focus on nutrition and the cause', 'E', 'The wound is progressing, so the plan is working. Moist saline gauze changed before it dries maintains moist wound healing at low cost; there is no strong evidence that an expensive dressing would heal this clean wound faster, and the family would bear the cost. Nutrition is a correctable systemic barrier. Dry gauze adheres and strips new epithelium. Prophylactic silver in an uninfected, healing wound is unjustified. NPWT is unnecessary for a small, clean, low-exudate wound.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 24, 'A surgical registrar uses an improvised negative pressure dressing on a debrided thigh wound, connected directly to wall suction. Which safety measure is most important?', 'Change the dressing every 7 days to reduce cost', 'Use the highest wall suction available to maximise granulation', 'Fit a regulator to limit the pressure to about −125 mmHg or less and check the seal regularly', 'Place the foam directly on an exposed femoral vessel', 'Leave the system off at night to allow the wound to rest', 'C', 'Unregulated wall suction can generate pressures far above therapeutic levels, causing pain, tissue damage and bleeding, so a regulator set to about −125 mmHg or less is essential, with regular checks of the seal. Dressings should be changed every 48–72 hours, not weekly. Higher pressures do not improve granulation. Exposed vessels must never be in direct contact with foam. A switched-off system leaves an occlusive, wet, undrained dressing, which increases infection risk.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000101', 25, 'A 50-year-old man on long-term prednisolone 20 mg daily for rheumatoid arthritis has a slowly healing surgical wound. Which statement best describes the effect of corticosteroids on healing and its management?', 'Steroids blunt the inflammatory phase and reduce collagen synthesis; review the dose with the prescribing team, and vitamin A has been used to counter the effect', 'Steroids accelerate healing by reducing inflammation, so the dose should be increased', 'Steroids impair only the remodelling phase and have no effect on early healing', 'Steroids should be stopped abruptly on the day the wound is noticed', 'Steroids affect healing only when given intravenously', 'A', 'Corticosteroids suppress the inflammatory phase, impair macrophage function, reduce fibroblast proliferation and collagen synthesis, and delay epithelialisation and contraction. The dose should be reviewed with the prescribing team, but long-term steroids must never be stopped abruptly because of the risk of adrenal crisis. Vitamin A has been used to partly reverse the inhibitory effect on healing, though evidence is limited. Steroids do not accelerate healing, affect several phases, and act by any route.');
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

  -- 3. Wound Classifications: Systems, Uses and Clinical Decisions
  IF NOT EXISTS (SELECT 1 FROM cme_articles WHERE id = '7a1d0c4e-5b2f-4c3a-9e10-000000000102') THEN
    INSERT INTO cme_articles (id, topic_id, category_id, title, abstract, authors, cme_credits,
                              estimated_reading_minutes, difficulty_level, keywords)
    VALUES ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', '7a1d0c4e-5b2f-4c3a-9e10-000000000100', cat, 'Wound Classifications: Systems, Uses and Clinical Decisions', 'A wound is a disruption of the normal anatomical structure and function of the skin and the tissues beneath it. That definition is simple, but the wounds seen on a surgical ward are not: a clean thyroidectomy incision, a motorcycle degloving injury of the leg, a sacral pressure injury in a paraplegic patient, a neuro-ischaemic diabetic foot and a flame burn of the chest are all wounds, and each demands a different decision. Classification is the tool that turns a description into a decision. It allows the surgeon to predict how the wound will behave, to choose between closing it and leaving it open, to decide whether antibiotics, compression, offloading, revascularisation or a flap are needed, to communicate unambiguously with colleagues, and to audit outcomes.

No single classification describes a wound completely, because each system answers a different question. Duration asks how long the wound has been present and whether it is following the normal sequence of repair (acute or chronic). Mechanism asks how it was caused (incised, lacerated, crushed, bitten, burnt, shot). Contamination asks how heavily it is colonised and therefore how likely it is to become infected (the CDC surgical wound classes). Depth asks which tissue layers are lost (superficial, partial thickness, full thickness, complex). Mode of healing asks how it will close (primary, secondary or tertiary intention). The wound bed classification, by colour and by the TIME framework, asks what the surface looks like today and what must be done to it. Finally, aetiology-specific systems grade the severity of a wound of one particular cause: the NPIAP stages for pressure injuries, Wagner, University of Texas, SINBAD and WIfI for the diabetic foot, CEAP for venous disease, Fontaine and Rutherford for limb ischaemia, Gustilo–Anderson and Tscherne for open and closed fractures, the ISTAP types for skin tears, and the depth categories for burns.

This lecture works through each system in turn: its definitions, the biology that underpins it, its strengths and weaknesses, and the clinical decision it supports. It then shows how investigations refine the classification, how the combined classification drives a step-by-step management plan, how the systems behave in children, the elderly and pregnant women, and how they are used in a resource-limited setting such as a Nigerian teaching hospital, where Doppler machines, transcutaneous oximetry and microbiology may be scarce but a careful bedside classification costs nothing. The central message is that a wound is never adequately documented by one word ("dirty", "chronic", "deep"): a complete wound description combines several systems in one sentence, and that sentence tells the next doctor what to do.',
            'UNTH Department of Plastic Surgery', 1.0, 81, 'medium',
            ARRAY['all_levels', 'wound care']);
    INSERT INTO article_sections (article_id, section_type, section_order, title, content) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'introduction', 1, 'Overview', 'A wound is a disruption of the normal anatomical structure and function of the skin and the tissues beneath it. That definition is simple, but the wounds seen on a surgical ward are not: a clean thyroidectomy incision, a motorcycle degloving injury of the leg, a sacral pressure injury in a paraplegic patient, a neuro-ischaemic diabetic foot and a flame burn of the chest are all wounds, and each demands a different decision. Classification is the tool that turns a description into a decision. It allows the surgeon to predict how the wound will behave, to choose between closing it and leaving it open, to decide whether antibiotics, compression, offloading, revascularisation or a flap are needed, to communicate unambiguously with colleagues, and to audit outcomes.

No single classification describes a wound completely, because each system answers a different question. Duration asks how long the wound has been present and whether it is following the normal sequence of repair (acute or chronic). Mechanism asks how it was caused (incised, lacerated, crushed, bitten, burnt, shot). Contamination asks how heavily it is colonised and therefore how likely it is to become infected (the CDC surgical wound classes). Depth asks which tissue layers are lost (superficial, partial thickness, full thickness, complex). Mode of healing asks how it will close (primary, secondary or tertiary intention). The wound bed classification, by colour and by the TIME framework, asks what the surface looks like today and what must be done to it. Finally, aetiology-specific systems grade the severity of a wound of one particular cause: the NPIAP stages for pressure injuries, Wagner, University of Texas, SINBAD and WIfI for the diabetic foot, CEAP for venous disease, Fontaine and Rutherford for limb ischaemia, Gustilo–Anderson and Tscherne for open and closed fractures, the ISTAP types for skin tears, and the depth categories for burns.

This lecture works through each system in turn: its definitions, the biology that underpins it, its strengths and weaknesses, and the clinical decision it supports. It then shows how investigations refine the classification, how the combined classification drives a step-by-step management plan, how the systems behave in children, the elderly and pregnant women, and how they are used in a resource-limited setting such as a Nigerian teaching hospital, where Doppler machines, transcutaneous oximetry and microbiology may be scarce but a careful bedside classification costs nothing. The central message is that a wound is never adequately documented by one word ("dirty", "chronic", "deep"): a complete wound description combines several systems in one sentence, and that sentence tells the next doctor what to do.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'learning_objectives', 2, 'Learning objectives', '- Define a wound, an acute wound and a chronic (hard-to-heal) wound, and explain the cellular and molecular reasons why some wounds fail to heal
- Classify any wound by duration, mechanism, contamination class, depth and intended mode of healing, and state the management decision each classification supports
- Apply the CDC surgical wound classes and SSI definitions to choose antibiotic prophylaxis and decide between primary and delayed closure
- Describe a wound bed using the colour classification, the TIME/TIMERS framework and the wound infection continuum, and choose a matching dressing or debridement strategy
- Stage pressure injuries using the NPIAP 2016 system, including unstageable and deep tissue injury, and recognise early injury in darkly pigmented skin
- Grade a diabetic foot ulcer using Wagner, University of Texas, SINBAD, IWGDF/IDSA infection grades and WIfI, and explain what each adds
- Use CEAP, the ankle–brachial pressure index, Fontaine and Rutherford to classify leg ulcers and decide when compression is safe
- Classify open fractures by Gustilo–Anderson and closed soft tissue injury by Tscherne, and plan the timing of debridement and soft tissue cover
- Combine systems into a complete wound description and adapt classification and management to children, older adults, pregnancy and resource-limited practice'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 3, 'Definitions and why we classify wounds', 'The vocabulary of wounds must be precise, because the same word carries different consequences in different contexts. A "dirty" wound to an anaesthetist may simply mean a wound that has not been cleaned; to a surgeon it is CDC class IV and should not be closed primarily.

- **Wound:** a disruption of the normal anatomical structure and function of the skin or mucosa, with or without loss of underlying tissue.
- **Acute wound:** a wound that proceeds through an orderly and timely sequence of repair (haemostasis, inflammation, proliferation and remodelling) to a sustained restoration of anatomical and functional integrity. Surgical incisions, clean lacerations and most superficial burns behave this way.
- **Chronic (hard-to-heal) wound:** a wound that has failed to proceed through the orderly and timely sequence of repair, or that has proceeded without restoring sustained integrity. In practice a wound that has not healed, or has not reduced substantially in size, after **4–6 weeks** of appropriate care is treated as chronic; many research definitions use 12 weeks. The newer term "hard-to-heal" is used in international consensus documents because it stresses failure to progress rather than mere age.
- **Ulcer:** a break in the continuity of an epithelial surface with progressive loss of surface tissue. The word implies a lesion that has arisen from within (ischaemia, venous hypertension, neuropathy, pressure, infection or tumour) or a wound that is not healing.
- **Erosion:** loss of epidermis only, healing without a scar. **Excoriation** is an erosion caused by scratching.
- **Sinus:** a blind track lined by granulation tissue leading from an epithelial surface into the tissues. **Fistula:** an abnormal communication between two epithelial surfaces.
- **Surgical site infection (SSI):** infection of the incision or of the organ or space operated upon, occurring within 30 days of the operation. For implant surgery the 1999 CDC guideline extended this to one year; current US (NHSN) surveillance instead uses 90 days for a specified list of operations, such as joint replacement, breast surgery and hernia repair.

### What a good classification must do

A classification is only useful if it changes what the clinician does. Good systems share several properties:

- **Clinical relevance:** each category is linked to a decision (close or leave open, compress or not, revascularise or not, graft or flap).
- **Prognostic value:** higher categories predict worse outcomes, such as infection, non-healing, amputation or death. The University of Texas and WIfI systems were validated against amputation; the CDC classes were validated against SSI rates.
- **Reproducibility:** two observers should assign the same category. Systems based on objective features (depth to bone, measured ankle pressure) are more reproducible than those based on judgement (the extent of soft tissue damage in Gustilo type II versus IIIA).
- **Simplicity:** a system that cannot be remembered at 2 a.m. on a busy emergency take will not be used.
- **Comprehensiveness without overlap:** each wound should fit one category only. The Wagner system is criticised because infection and ischaemia appear in some grades but not others, so two very different feet can share a grade.

No single system meets all of these. This is why a complete description uses several, each answering its own question.

### An overview of the major systems

| Question asked | System | Main decision supported |
|---|---|---|
| How long and is it progressing? | Acute versus chronic; phases of healing | Search for a cause of chronicity |
| How was it caused? | Mechanism (incised, lacerated, crush, bite, burn, missile) | Exploration, debridement, closure, antibiotics |
| How contaminated is it? | CDC wound class I–IV | Prophylaxis; primary versus delayed closure |
| How deep is it? | Superficial, partial, full thickness, complex | Expected healing route; graft or flap |
| How will it close? | Primary, secondary, tertiary intention | Timing and method of closure |
| What does the bed look like? | Colour; TIME/TIMERS; infection continuum | Debridement and dressing choice |
| Pressure injury | NPIAP 2016 stages | Offloading, debridement, reconstruction |
| Diabetic foot | Wagner, University of Texas, SINBAD, IWGDF/IDSA, WIfI | Antibiotics, revascularisation, amputation risk |
| Venous and arterial disease | CEAP; ABPI; Fontaine; Rutherford | Compression safety; vascular referral |
| Open and closed fractures | Gustilo–Anderson; Tscherne | Timing of debridement and flap cover |
| Skin tears | ISTAP types 1–3 | Flap realignment and dressing |
| Burns | Depth and total body surface area | Fluids, excision and grafting |'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 4, 'Epidemiology and burden of wounds', 'Wounds are among the commonest problems in surgical practice, yet good population data are scarce, especially in sub-Saharan Africa. What follows distinguishes what is well established globally from what is reported in West African hospital series. Figures are given only where they are widely published; local numbers that are not in the literature are deliberately not quoted.

### Global picture

- **Surgical site infection:** SSI is one of the commonest healthcare-associated infections worldwide. The World Health Organization, in the evidence reviews behind its 2016 global guidelines for the prevention of SSI, found that SSI was the most frequently surveyed and most frequent healthcare-associated infection in low- and middle-income countries, with rates substantially higher than in high-income countries.
- **Chronic leg ulcers:** in high-income countries the prevalence of active leg ulceration is usually quoted at roughly 0.1–0.3% of adults, rising steeply with age, and venous disease accounts for the majority.
- **Diabetic foot ulcers:** the lifetime risk of a foot ulcer in a person with diabetes has been estimated at 19–34%, and recurrence after healing is common, with about 40% recurring within one year in a frequently cited review (Armstrong, Boulton and Bus, 2017). Diabetic foot disease precedes most non-traumatic lower limb amputations.
- **Pressure injuries:** these remain common in hospitals and long-term care facilities worldwide and are widely regarded as a marker of the quality of nursing and medical care.
- **Trauma and burns:** road traffic injury is a leading cause of death and disability in young adults globally, with the burden concentrated in low- and middle-income countries; WHO estimates that the large majority of burn deaths also occur in low- and middle-income countries.

### Nigerian and West African practice

Nigerian data are largely hospital-based case series rather than community surveys, so they describe the patients who reach hospital, not the true prevalence. The consistent themes in these series and in daily practice at UNTH are:

- **Trauma predominates** among acute wounds: road traffic crashes (particularly motorcycle crashes), assaults, gunshot injuries, farm and machine injuries, and falls. Open tibial fractures with soft tissue loss and degloving injuries of the lower limb are frequent referrals to plastic surgery.
- **Burns** are common, especially flame burns from kerosene and petrol (including fuel tanker explosions) and scalds in children. Many patients present late, after traditional remedies, with infected wounds whose depth has progressed.
- **Diabetic foot disease** is a major cause of admission and of major amputation in Nigerian teaching hospitals. Late presentation, footwear practices, walking barefoot, poor glycaemic control and limited access to vascular imaging contribute.
- **Chronic wounds** in the tropics include not only venous, arterial and diabetic ulcers but also sickle cell leg ulcers, tropical ulcers, Buruli ulcer (reported from parts of southern Nigeria), leprosy plantar ulcers, ulcers following snakebite or traditional scarification, and malignant ulcers such as Marjolin''s ulcer in chronic burn scars.
- **Surgical site infection** rates reported from Nigerian centres are generally higher than those from high-income countries, reflecting late presentation, emergency surgery, malnutrition, anaemia, prolonged operations and limited resources for infection prevention.

These features matter for classification: a system developed for elderly venous ulcer patients in Europe must be applied with judgement to a young farmer with a tropical ulcer, and a diabetic foot classified without any vascular assessment will be misclassified.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 5, 'The biology behind the classifications', 'Every classification of wounds is ultimately a statement about biology: which tissues are lost, which cells remain to repair them, and what is stopping repair. A surgeon who understands the biology can reason through an unfamiliar wound instead of memorising tables.

### Skin anatomy relevant to wound depth

- **Epidermis:** stratified squamous keratinising epithelium, 0.05–1.5 mm thick depending on site. It is avascular and regenerates from its basal layer. Loss confined to the epidermis heals by regeneration without scarring.
- **Dermis:** the papillary dermis (thin, loosely arranged, rich in capillary loops) and the reticular dermis (thick, dense collagen and elastin). The dermis provides tensile strength. Its thickness varies greatly: thin on the eyelid, thick on the back.
- **Skin appendages:** hair follicles, sebaceous glands and sweat glands are lined by epithelium and extend into the deep dermis and subcutaneous fat. After a partial-thickness injury these surviving epithelial islands migrate outwards and resurface the wound from within, which is why partial-thickness wounds heal quickly.
- **Subcutaneous tissue:** fat and fibrous septa carrying the vessels that supply the skin through the subdermal plexus.
- **Deep fascia, muscle, tendon, bone:** exposure of these structures defines a complex wound and usually changes reconstruction from a graft to a flap, because bare tendon (without paratenon), bare bone (without periosteum) and bare cartilage (without perichondrium) will not support a skin graft.

### The phases of normal healing

| Phase | Timing (approximate) | Key cells and events |
|---|---|---|
| Haemostasis | Minutes to hours | Vasoconstriction, platelet plug, fibrin clot; platelets release PDGF and TGF-beta |
| Inflammation | Day 1 to about day 4–6 | Neutrophils clear bacteria; macrophages (from about 48–72 hours) clear debris and orchestrate repair |
| Proliferation | About day 4 to week 3 | Fibroblasts lay down type III collagen; angiogenesis forms granulation tissue; myofibroblasts contract; epithelial migration |
| Remodelling (maturation) | Week 3 to 1–2 years | Type III collagen replaced by type I; cross-linking; tensile strength reaches about 80% of normal skin at most |

The phases overlap. Tensile strength of an incision is only a few per cent of normal in the first week, which is why sutures are left long enough and why patients are told to avoid heavy lifting after laparotomy.

### Why chronic wounds stall

A chronic wound is usually locked in a prolonged inflammatory phase. The common features are:

- **Persistent inflammation:** neutrophils and macrophages remain, releasing proteases and reactive oxygen species.
- **Excess matrix metalloproteinases and elastase:** these degrade growth factors, their receptors and newly formed matrix faster than they are produced.
- **Senescent cells:** fibroblasts and keratinocytes in chronic wounds respond poorly to growth factors.
- **Biofilm:** communities of bacteria in a self-produced polymeric matrix, tolerant of antibiotics and host defences, are found in most chronic wounds and perpetuate inflammation.
- **An underlying cause:** ischaemia, venous hypertension, repetitive pressure or shear, neuropathy, oedema, malnutrition, uncontrolled diabetes, immunosuppression, smoking, radiation damage, foreign body or malignancy.

The practical consequence is that the time threshold (4–6 weeks) is a trigger to find the cause, not a diagnosis. Debridement, by removing senescent cells and biofilm, is thought to convert a chronic wound back towards an acute one, which is the biological basis of wound bed preparation.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 6, 'Classification by duration and healing phase', 'The first question about any wound is whether it is acute or chronic, because the approach differs completely. An acute wound is managed by cleaning, debridement and closure; a chronic wound is managed first by diagnosis of the cause.

| Feature | Acute wound | Chronic (hard-to-heal) wound |
|---|---|---|
| Course | Orderly, predictable phases | Stalled, usually in inflammation |
| Cause | External injury or surgery | Underlying disease or persisting insult |
| Exudate | Rich in growth factors, stimulates cell growth | Rich in proteases, inhibits cell growth |
| Bacteria | Planktonic contamination | Biofilm usually present |
| Key action | Clean, debride, close | Diagnose and correct the cause, then prepare the bed |
| Examples | Incision, laceration, fresh burn | Venous, arterial, diabetic, pressure, sickle cell, malignant ulcer |

### Clinical phases of an ulcer

Tropical and classical surgical texts describe the clinical phases of an ulcer, which help decide whether a chronic ulcer is getting better or worse:

- **Spreading (extension) phase:** a floor of slough or necrotic tissue, an inflamed or undermined edge, copious exudate and surrounding cellulitis. Management is control of infection and debridement.
- **Healing (repair) phase:** a red granular floor, scanty serous discharge and a sloping edge with a blue-white rim of advancing epithelium, often with a pink zone of new epithelium. Management is protection, moisture balance and, if large, a skin graft.
- **Callous (indolent) phase:** pale, flat granulations, little discharge and a thickened, fibrotic, raised edge with no advancing epithelium. The base is often fixed. Management is excision of the fibrotic edge and base, correction of the cause and grafting; always consider biopsy to exclude malignancy.

Some writers add a **transition phase** between spreading and healing, in which slough is separating and granulation is appearing.

### Clinico-pathological classification of ulcers

Classical surgical teaching, still common in WACS and NPMCN examinations, divides ulcers into three groups by their underlying pathology. The grouping matters because it decides whether the key step is correcting a physiological cause, giving a specific treatment, or obtaining tissue for histology.

| Group | Meaning | Examples | Guiding principle |
|---|---|---|---|
| Non-specific | No single causative organism or pathognomonic histology; caused by a local or systemic disturbance | Traumatic, venous, arterial, neuropathic, pressure, diabetic, sickle cell and other haematological ulcers, tropical ulcer | Identify and correct the underlying cause, prepare the bed, then close |
| Specific | Caused by a particular organism or disease with recognisable features | Tuberculous, syphilitic (gumma), Buruli (Mycobacterium ulcerans), leprosy-related, cutaneous leishmaniasis, actinomycosis | Confirm the diagnosis and give disease-specific treatment, with surgery as an adjunct |
| Malignant (neoplastic) | Ulcerated primary or secondary tumour, or malignant change in a chronic wound | Squamous cell carcinoma, basal cell carcinoma (rodent ulcer), melanoma, Marjolin''s ulcer, Kaposi sarcoma | Biopsy before treatment; excision with margins, node assessment and staging |

Classical bedside features point to the group: an undermined edge with a bluish, thin margin suggests tuberculosis or Buruli ulcer; a punched-out edge with a "wash-leather" slough suggests a gumma; a rolled, pearly edge suggests basal cell carcinoma; an everted edge suggests squamous cell carcinoma. **Sickle cell ulcers** sit in the non-specific group: they typically occur around the malleoli in young patients with HbSS, are painful, recur often, and are managed by optimising the haematological disease with a haematologist (transfusion in selected refractory cases), protecting the leg, compression when oedema is present and the ABPI allows, and grafting or flap cover, accepting a high recurrence rate.

### Measuring progress

Classification by duration is only meaningful if the wound is measured. Record the greatest length and the greatest width at right angles, the depth with a sterile probe, any undermining or tunnelling by clock face, and the percentage of each tissue type. Tracing on acetate film or a calibrated photograph allows the area to be calculated.

A widely used prognostic rule, from venous and diabetic ulcer studies, is that a wound that has not reduced in area by about 40–50% over the first 4 weeks of good standard care is unlikely to heal within 12 weeks. Such a wound should be reassessed: is the diagnosis right, is the cause corrected, is there infection, ischaemia or malignancy, and is the patient adherent to compression or offloading?'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 7, 'Classification by mechanism of injury', 'The mechanism determines the hidden extent of damage, the degree of contamination and the likely injury to deep structures. A small skin wound may conceal extensive deep injury (stab, high-velocity missile, crush), while a large skin wound may have little deep damage (clean incision). The mechanism must therefore be obtained from the history and confirmed by examination and exploration.

| Type | Description | Key management point |
|---|---|---|
| Abrasion | Friction removes epidermis and part of the dermis | Scrub out embedded grit as early as possible, ideally within the first 24 hours, to prevent traumatic tattooing |
| Contusion | Bleeding into tissue without a skin break | Look for haematoma, compartment syndrome and underlying fracture |
| Laceration | Tearing by blunt force; ragged, bruised edges with tissue bridges in the depth | Debride devitalised edges; explore for deep injury |
| Incised wound | Cut by a sharp edge; clean, straight edges, bleeds freely | Primary closure; examine tendons, nerves and vessels |
| Stab or puncture | Depth greater than length | Explore; suspect body cavity or deep structure injury |
| Avulsion or degloving | Skin and fat torn off the deep fascia, or a flap raised by shear | Assess flap viability; non-viable skin may be defatted and replaced as a graft |
| Crush | Compression between two forces | Extensive hidden necrosis; rhabdomyolysis; compartment syndrome |
| Bite | Human or animal teeth | Heavily contaminated; irrigate, debride, usually delay closure (except the face); antibiotics |
| Missile (gunshot) | Low or high energy projectile; blast | Cavitation, contamination; serial debridement; do not close primarily |
| Burn | Thermal, chemical, electrical, radiation, cold | Depth and TBSA guide management |
| Injection and extravasation | Chemical injury from drugs, traditional preparations or high-pressure injection | Early exploration for high-pressure injection; elevation and observation for most extravasations |

### Tidy and untidy wounds

Plastic and hand surgeons classify traumatic wounds as **tidy** or **untidy**, a distinction attributed to Rank and Wakefield. It is one of the most useful bedside decisions in trauma.

| Feature | Tidy wound | Untidy wound |
|---|---|---|
| Mechanism | Sharp (glass, knife, scalpel) | Crush, avulsion, burst, missile, bite |
| Edges | Clean cut | Ragged, contused, devitalised |
| Tissue loss | Usually none | Often present |
| Contamination | Minimal | Often heavy |
| Deep structures | Divided cleanly, suitable for primary repair | Damaged over a length, often needing grafts or delayed reconstruction |
| Management | Primary repair of all structures | Debride, stabilise, delay definitive reconstruction; staged repair |

An untidy wound can be converted into a tidy one by thorough surgical debridement, after which structures may be repaired. Attempting a primary repair of nerves and tendons in an untidy wound that has not been adequately debrided invites infection and failure.

### Bites, missiles and crush injuries

- **Human bites:** the "fight bite" over a metacarpophalangeal joint is a penetrating injury of the joint until proven otherwise. Explore in theatre, wash out the joint and leave the skin open. Common organisms include streptococci, Staphylococcus aureus, anaerobes and Eikenella corrodens.
- **Dog and cat bites:** Pasteurella multocida is characteristic; cat bites are deep punctures with a high infection risk. Facial bites are usually closed primarily after thorough irrigation because the blood supply is excellent and the cosmetic stakes are high. Prophylaxis is commonly oral co-amoxiclav (for adults 625 mg 8-hourly for 3–5 days); local guidelines vary. Consider rabies post-exposure prophylaxis for dog and other mammal bites, which is particularly relevant in Nigeria where canine rabies is endemic.
- **Gunshot wounds:** the energy transferred, not the size of the entry wound, determines the damage. High-energy wounds cause temporary cavitation that damages tissue far from the track and sucks in contamination. Such wounds are debrided, left open and re-inspected in 48–72 hours. By contrast, many low-energy handgun wounds confined to soft tissue need only wound toilet, antibiotics and observation rather than formal excision of the track.
- **Crush and degloving injuries:** the skin may look intact while the deep perforators supplying it have been torn. Closed degloving (Morel-Lavallée lesion) presents as a fluctuant collection over the greater trochanter or thigh. Open degloving of the leg after a motorcycle or vehicle wheel injury is a classic plastic surgery emergency: non-viable degloved skin is excised and may be defatted and reapplied as a full-thickness or split graft.

### Tetanus-prone wounds

Every traumatic wound must be assessed for tetanus risk, and this is a classification in its own right. A wound is considered **tetanus-prone** if it is a puncture-type or deep wound, contains foreign bodies, has extensive devitalised tissue, is contaminated with soil or manure, is a compound fracture, is a burn requiring surgical intervention that is delayed, or occurs in a patient with systemic sepsis. Wounds needing surgery that is delayed beyond about 6 hours are also included in some schedules.

Management combines thorough debridement (the most important measure), a tetanus toxoid-containing vaccine according to immunisation history, and human tetanus immunoglobulin for tetanus-prone wounds in patients who are not fully immunised or whose status is unknown. The usual intramuscular dose of human tetanus immunoglobulin is 250 IU; the UK schedule recommends 500 IU for heavily contaminated wounds or when more than 24 hours have passed. National schedules differ in detail, so follow the local protocol. In Nigeria, where many adults have uncertain immunisation records, treat the status as unknown unless documented.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 8, 'Contamination: CDC wound classes and SSI', 'The surgical wound classification, introduced by the American National Research Council in the 1960s and incorporated into the CDC guideline for prevention of surgical site infection (Mangram and colleagues, 1999), classifies a wound at the end of the operation according to the degree of microbial contamination. It predicts the risk of SSI and guides prophylaxis and closure.

| Class | Definition | Examples | Traditional SSI risk |
|---|---|---|---|
| I Clean | Uninfected operative wound; no inflammation; respiratory, alimentary, genital and urinary tracts not entered; closed primarily | Inguinal hernia repair, thyroidectomy, breast surgery, elective plastic surgery | Under about 2% |
| II Clean-contaminated | Respiratory, alimentary, genital or urinary tract entered under controlled conditions without unusual contamination | Elective cholecystectomy, appendicectomy for non-perforated appendicitis, elective colectomy with bowel preparation, caesarean section | About 5–10% |
| III Contaminated | Open, fresh, accidental wounds; major breaks in sterile technique; gross spillage from the gut; acute non-purulent inflammation | Fresh traumatic laceration, enterotomy with spillage, open cardiac massage | About 15–20% |
| IV Dirty-infected | Old traumatic wounds with devitalised tissue; existing clinical infection or perforated viscus | Drainage of an abscess, faecal peritonitis, perforated appendix with pus, debridement of necrotising infection | About 30–40% |

The SSI percentages are the traditional figures from older series; modern rates are lower because of better prophylaxis, but the gradient between classes persists. The wound class is only one predictor of SSI: the patient''s physical status (ASA score) and the duration of surgery also contribute, which is why the US NNIS risk index combined all three.

### Definitions of surgical site infection

The CDC divides SSI by depth, mirroring the anatomical layers:

- **Superficial incisional SSI:** involves only the skin and subcutaneous tissue of the incision, within 30 days. At least one of purulent drainage, organisms isolated from an aseptically obtained culture, the incision being deliberately opened by the surgeon in the presence of pain, swelling, redness or heat, or a diagnosis by the surgeon.
- **Deep incisional SSI:** involves the fascia and muscle layers, within 30 days, or within the longer surveillance window for specified implant operations.
- **Organ or space SSI:** involves any part of the anatomy other than the incision that was opened or manipulated, such as an intra-abdominal abscess or empyema.

A stitch abscess (minimal inflammation confined to the points of suture penetration) is not counted as an SSI.

### Prophylaxis by class

- **Class I:** prophylaxis is not routinely needed for clean soft tissue surgery without implants, but is given when an implant or prosthesis is inserted (breast implant, mesh, joint prosthesis) or when infection would be catastrophic.
- **Class II:** prophylaxis is indicated for most operations.
- **Class III:** antibiotics are usually given as a short pre-emptive course (for example for fresh open fractures and bites), not as a single prophylactic dose.
- **Class IV:** the antibiotic is treatment rather than prophylaxis, continued according to the infection found, together with source control.

For most procedures the first-line agent is cefazolin, 2 g intravenously for adults (3 g if the patient weighs 120 kg or more; 30 mg/kg in children), given within 60 minutes before incision and repeated if the operation lasts longer than about 4 hours or blood loss exceeds about 1500 mL. Metronidazole is added when anaerobes are expected (colorectal surgery). Prolonging prophylaxis beyond the operation does not reduce SSI and promotes resistance; WHO (2016) recommends against continuing it after the operation for this purpose. Where cefazolin is unavailable, local protocols substitute other agents such as cefuroxime or ceftriaxone; follow the hospital policy.

### Closure decisions by class

- **Class I and II:** primary closure.
- **Class III:** primary closure is acceptable for many fresh traumatic wounds after thorough irrigation and debridement, especially on the face and scalp, where the blood supply is excellent. Wounds with heavy contamination, delayed presentation or devitalised tissue are left open.
- **Class IV:** the skin and subcutaneous tissue are usually left open for delayed primary closure after about 3–5 days, or for healing by secondary intention. Negative pressure wound therapy can bridge the interval.

A traumatic wound that presents late is not automatically dirty, and an early wound is not automatically clean: the decision is based on what is found after debridement, not on the clock alone.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 9, 'Depth, tissue involved and mode of healing', 'Depth determines how a wound will heal and what reconstruction it needs. The key distinction is whether epithelial elements survive in the wound bed.

| Depth | Tissues lost | Healing source | Expected result |
|---|---|---|---|
| Superficial (epidermal) | Epidermis only | Basal layer regeneration | Heals in days without scar |
| Partial thickness, superficial | Epidermis and papillary dermis | Appendages and edges | Heals in about 10–14 days, minimal scar |
| Partial thickness, deep | Epidermis and most of the dermis | Few surviving deep appendages | Slow healing over 3 weeks or more; hypertrophic scarring likely |
| Full thickness | Whole dermis, into fat | Edges only (contraction and epithelialisation) | Small wounds contract; larger ones need a graft or flap |
| Complex (deep) | Fascia, muscle, tendon, bone, joint, viscera | Requires reconstruction | Flap often needed for exposed vital structures |

The surviving appendages explain why a superficial partial-thickness wound heals from many islands at once across the bed and so heals quickly, whereas a full-thickness wound can only heal inwards from its margins. A full-thickness wound more than a few centimetres across will take many weeks to heal by contraction and will leave a contracted scar, which is why these wounds are grafted.

### Burn depth

Burn depth is the clearest clinical application of depth classification.

| Depth (older name) | Appearance | Capillary refill | Sensation | Healing |
|---|---|---|---|---|
| Superficial (epidermal, first degree) | Red, dry, no blisters | Brisk | Painful | About 5–7 days, no scar |
| Superficial partial thickness (superficial second degree) | Pink, moist, blistered | Brisk | Very painful | Within about 2 weeks, minimal scar |
| Deep partial thickness (deep second degree) | Mottled red and white, drier | Sluggish or absent | Reduced | Over 3 weeks; hypertrophic scar; usually excised and grafted |
| Full thickness (third degree) | White, waxy, leathery or charred; thrombosed vessels | Absent | Insensate | Only from edges; excise and graft |
| Fourth degree (some texts) | Involves muscle, tendon or bone | Absent | Insensate | Reconstruction or amputation |

Burns are dynamic: a deep partial-thickness burn may convert to full thickness over 48–72 hours if the zone of stasis is lost to hypovolaemia, infection or oedema. Depth is therefore reassessed at 48–72 hours. A burn that has not healed by about 2–3 weeks is usually excised and grafted, because healing beyond that time carries a high risk of hypertrophic scarring.

### Depth and the reconstructive ladder

Depth classification feeds directly into the reconstructive ladder (or elevator):

- Partial-thickness wounds are allowed to heal by secondary intention under a moist dressing.
- Full-thickness wounds with a vascular bed (fat, muscle, paratenon, periosteum, granulation tissue) can be skin grafted.
- Complex wounds with exposed bone without periosteum, tendon without paratenon, cartilage without perichondrium, joints, nerves, vessels or implants need a flap, or occasionally a dermal substitute or negative pressure therapy to build a graftable bed.

In open fractures, a wound that exposes bone after debridement (Gustilo IIIB) is the classic indication for flap cover. Classifying the depth correctly after debridement, not before, is what allows the correct rung to be chosen.

### Classification by mode of healing

The mode of healing is a classification of intention: the surgeon decides how the wound will close, based on its contamination, depth, tissue loss and blood supply.

| Mode | Definition | Indications | Characteristics |
|---|---|---|---|
| Primary intention | Edges approximated soon after injury by sutures, staples, tape or glue | Clean or clean-contaminated wounds without tissue loss; most fresh facial wounds | Minimal granulation; fine linear scar; rapid healing |
| Secondary intention | Wound left open to heal by granulation, contraction and epithelialisation | Infected, heavily contaminated or tissue-loss wounds; pressure injuries; some fingertip injuries | Slow; wound contraction by myofibroblasts; wider scar; risk of contracture across joints |
| Tertiary intention (delayed primary closure) | Wound left open for about 3–5 days, then closed if clean | Contaminated and dirty wounds, bites, high-energy missile wounds after debridement | Combines infection control with the cosmetic benefit of closure |
| Closure by graft or flap | Tissue imported to close the defect | Tissue loss too large for direct closure or for acceptable secondary healing | Planned along the reconstructive ladder |

The rationale for waiting 3–5 days before delayed primary closure is that by this time the wound''s local defences (neutrophils, macrophages and new capillaries) are well established, and the wound can be inspected to confirm that it is clean before it is closed.

Terminology varies between textbooks. Some use "tertiary intention" and "delayed primary closure" interchangeably, as here; others reserve **delayed primary closure** for closure within the first few days, before granulation tissue forms, and use **secondary closure** for suturing a wound later, after it has granulated, which usually requires excision of the granulation tissue and edges. State the definition you are using in an examination answer.

### Contraction and contracture

**Wound contraction** is the active centripetal movement of the wound edges, driven by myofibroblasts, which reduces the size of an open wound. It is beneficial on a loose area such as the back or buttock, where a large wound can shrink dramatically. **Contracture** is the pathological end result when contraction or scar shortening distorts or limits a mobile part, such as a flexion contracture of the elbow, axilla or neck after a burn left to heal by secondary intention.

Contraction is greatest in full-thickness wounds left open, less after split-thickness grafting, and least after full-thickness grafting or flap cover. This is why wounds across flexor surfaces of joints, the face and the hands are grafted or flapped early rather than left to heal by secondary intention.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 10, 'Describing the wound bed', 'The surface of an open wound changes from week to week, and its classification decides today''s treatment. Three complementary tools are used: the colour classification, the TIME (and TIMERS) framework, and the wound infection continuum.

### The colour classification

| Colour | Tissue | Meaning | Aim of treatment |
|---|---|---|---|
| Black | Necrosis or dry eschar | Dead tissue | Debride, unless dry and stable on an ischaemic limb awaiting vascular assessment |
| Yellow | Slough: fibrin, dead cells, leucocytes, bacteria | Not ready to heal | Debride; manage exudate |
| Green | Infected tissue, often with pus | Infection; blue-green with a sweet smell suggests Pseudomonas | Treat infection; debride |
| Red | Healthy granulation tissue | Proliferative phase | Protect; keep moist; graft if large |
| Pink | New epithelium | Final stage of healing | Protect; low-adherent dressing |

Record each tissue as a percentage of the wound area, for example 60% red, 30% yellow and 10% black. Most wounds are mixed, and the worst tissue sets the immediate priority. **Hypergranulation** (red tissue raised above the surrounding skin) blocks epithelial migration; it is managed by treating any cause (excess moisture, friction, infection), with foam dressings, topical corticosteroid or silver nitrate cautery. Pale, flat or friable granulation that bleeds easily suggests infection or poor perfusion; heaped or unusual granulation in a long-standing wound must be biopsied to exclude malignancy.

### The TIME and TIMERS framework

TIME was introduced as a framework for wound bed preparation (Schultz and colleagues, 2003) and extended to TIMERS by an international consensus (Atkin and colleagues, 2019).

| Letter | Problem | Clinical signs | Action |
|---|---|---|---|
| T Tissue | Non-viable or deficient tissue | Necrosis, slough | Debridement: sharp, surgical, autolytic, enzymatic, mechanical or larval |
| I Infection or inflammation | High bacterial burden, biofilm, inflammation | Pain, odour, friable tissue, delayed healing, cellulitis | Cleansing, debridement, topical antiseptics, systemic antibiotics when spreading |
| M Moisture imbalance | Too wet or too dry | Maceration or desiccation | Absorbent dressings, compression, or hydrating dressings |
| E Edge | Non-advancing or undermined edge | Rolled, callused or undermined edge | Debride edge, correct cause, consider advanced therapies, biopsy |
| R Regeneration or repair | Failure of tissue to regenerate | Static wound despite above | Grafts, flaps, negative pressure, biological therapies |
| S Social and patient factors | Factors outside the wound | Nutrition, adherence, finance, pain, psychological state | Holistic assessment and support |

TIME is not a classification of severity; it is a checklist that ensures every barrier to healing is addressed.

### The wound infection continuum

The International Wound Infection Institute describes a continuum of increasing bacterial burden:

- **Contamination:** organisms are present but not multiplying. All open wounds are contaminated.
- **Colonisation:** organisms are multiplying without a host reaction or delay in healing.
- **Local infection:** organisms invade the tissue and cause a host response. Covert (subtle) signs include delayed healing, hypergranulation, friable granulation, pocketing, new pain and increasing malodour. Overt signs are the classic redness, warmth, swelling, purulent discharge and wound breakdown.
- **Spreading infection:** extending induration or erythema, lymphangitis, crepitus, and spread into deeper tissues.
- **Systemic infection:** fever, sepsis, septic shock and organ dysfunction.

Biofilm can exist at any point on the continuum. Swab results must be interpreted against this clinical picture: a positive swab from a clean, granulating wound shows colonisation and does not need systemic antibiotics. If cultures are needed, the Levine technique (rotating a swab over 1 cm² of cleansed viable tissue with enough pressure to express fluid) or a tissue biopsy after debridement is more reliable than a swab of surface pus or slough.

### Exudate, edge and surrounding skin

- **Exudate:** record the amount (none, scant, moderate, heavy) and type: serous (clear, straw coloured), serosanguineous, sanguineous, purulent, or haemopurulent. A sudden increase, a change to purulent, or a foul odour suggests infection. Heavy exudate in a leg ulcer suggests oedema and points to compression.
- **Edge:** sloping (healing), punched-out (arterial, syphilitic, neuropathic), undermined (tuberculous, Buruli, pressure), rolled or pearly (basal cell carcinoma), everted (squamous cell carcinoma, Marjolin''s ulcer). A callused edge is typical of neuropathic plantar ulcers.
- **Surrounding skin:** maceration, eczema, cellulitis, lipodermatosclerosis, haemosiderin pigmentation, atrophie blanche, satellite lesions or tracks.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 11, 'Pressure injury staging (NPIAP 2016)', 'A pressure injury is localised damage to the skin and underlying soft tissue, usually over a bony prominence or related to a medical device, resulting from intense or prolonged pressure, or pressure combined with shear. The term "pressure injury" replaced "pressure ulcer" in the 2016 revision of the National Pressure Ulcer Advisory Panel (now NPIAP) system (Edsberg and colleagues, 2016), because stage 1 and deep tissue injuries have intact skin. Arabic numerals replaced Roman numerals.

| Stage | Description |
|---|---|
| Stage 1 | Intact skin with a localised area of non-blanchable erythema; changes in sensation, temperature or firmness may precede visible change |
| Stage 2 | Partial-thickness skin loss with exposed dermis; the bed is viable, pink or red and moist; may present as an intact or ruptured serum-filled blister; fat and deeper tissues are not visible; no granulation, slough or eschar |
| Stage 3 | Full-thickness skin loss; fat is visible; granulation tissue and rolled edges (epibole) often present; slough or eschar may be visible; undermining and tunnelling may occur; fascia, muscle, tendon, ligament, cartilage and bone are not exposed |
| Stage 4 | Full-thickness skin and tissue loss with exposed or directly palpable fascia, muscle, tendon, ligament, cartilage or bone; slough, eschar, epibole, undermining and tunnelling are common |
| Unstageable | Full-thickness skin and tissue loss in which the extent of damage cannot be confirmed because it is obscured by slough or eschar; once removed, a stage 3 or 4 injury will be revealed |
| Deep tissue pressure injury | Intact or non-intact skin with persistent non-blanchable deep red, maroon or purple discolouration, or epidermal separation revealing a dark wound bed or blood-filled blister |

Two additional definitions are recognised: **medical device related pressure injury** (staged using the same system, conforming to the shape of the device) and **mucosal membrane pressure injury** (on mucosa from a device such as an endotracheal or nasogastric tube; not staged because the tissue anatomy differs).

### Pathophysiology and risk assessment

Pressure exceeding capillary perfusion pressure for long enough causes ischaemia, and deformation of cells causes direct injury. Muscle is more sensitive to pressure than skin, so damage often starts deep, at the bone–muscle interface, and the visible skin lesion is the tip of a cone of necrosis (the "iceberg" effect). Shear, friction, moisture (incontinence, sweat), immobility, sensory loss, poor nutrition, anaemia and hypotension all increase risk.

Risk assessment tools structure judgement. The **Braden scale** scores six subscales (sensory perception, moisture, activity, mobility, nutrition, and friction and shear), giving a total of 6–23; a lower score means higher risk, and a score of 18 or less is commonly used to identify patients at risk. The Waterlow and Norton scores are alternatives. No tool replaces a skin inspection at admission and at least daily thereafter in at-risk patients.

### Staging rules and pigmented skin

- **Never reverse stage.** A stage 4 injury that is healing is described as a healing stage 4, not as a stage 3 or stage 2, because the lost muscle and fat are replaced by scar, not by the original tissue.
- **Unstageable is not a severity grade;** it means the floor cannot yet be seen. Stable, dry, adherent eschar on the heel of an ischaemic limb should not be removed, because it acts as a natural cover.
- **Stage only pressure injuries.** Moisture-associated skin damage (incontinence dermatitis), skin tears, burns and venous ulcers are not staged with this system.
- **Darkly pigmented skin:** non-blanchable erythema may be invisible. Look for localised warmth or coolness, oedema, induration or bogginess, pain, and a change in colour to a darker, purplish or bluish hue compared with surrounding skin. Good natural light and palpation are essential. This is a frequent cause of missed stage 1 injury in Nigerian and other African patients.

### Management by stage

- **All stages:** redistribute pressure (repositioning schedule, support surfaces, heel offloading), manage moisture and incontinence, optimise nutrition (energy, protein, micronutrients), treat anaemia and control pain.
- **Stage 1 and deep tissue injury:** remove pressure completely from the area and monitor; deep tissue injury may evolve rapidly into a stage 3 or 4 wound or resolve.
- **Stage 2:** moist wound healing with hydrocolloid, film or foam dressings.
- **Stage 3 and 4:** debridement of necrotic tissue, treatment of infection, management of exudate, and negative pressure wound therapy in selected cases. Investigate for osteomyelitis when bone is exposed or palpable.
- **Surgical reconstruction:** for stage 3 and 4 injuries that fail to heal, particularly in spinal cord injury. The principles are excision of the ulcer, bursa, scar and heterotopic calcification, ostectomy of the underlying bony prominence, obliteration of dead space, and cover with a large, well-vascularised flap (for example gluteal rotation or advancement flaps for sacral injuries, tensor fasciae latae for trochanteric, gluteal or posterior thigh flaps for ischial), with the suture line away from the pressure point. Recurrence is common unless the causes (spasticity, nutrition, seating, social support) are corrected.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 12, 'Diabetic foot ulcer classifications', 'A diabetic foot ulcer is classified by its depth, the presence and severity of infection, and the presence and severity of ischaemia, with neuropathy, site and area adding prognostic information. These are the factors that predict healing and amputation. Classification must be done after the ulcer has been cleaned, debrided and probed, because callus and slough conceal the true depth. The probe-to-bone test, in which a sterile blunt metal probe touches hard gritty bone, makes osteomyelitis likely in a high-risk population; a negative test makes it less likely in a low-risk population.

### Wagner (Meggitt–Wagner) grades

| Grade | Description |
|---|---|
| 0 | Intact skin; a high-risk foot (deformity, callus, previous ulcer) |
| 1 | Superficial ulcer of skin or subcutaneous tissue |
| 2 | Deep ulcer to tendon, capsule or bone, without abscess or osteomyelitis |
| 3 | Deep ulcer with abscess, osteomyelitis or septic arthritis |
| 4 | Localised gangrene of the toes or forefoot |
| 5 | Gangrene of the whole foot |

Wagner is simple and universally known, and examiners still expect it. Its weakness is that it mixes depth (grades 1–3), infection (grade 3) and ischaemia (grades 4–5) in one linear scale, so it cannot record a superficial ulcer that is ischaemic or infected, and it does not distinguish gangrene due to infection from gangrene due to ischaemia.

### University of Texas classification

The University of Texas system (Armstrong, Lavery and Harkless, 1998) separates depth (grade) from infection and ischaemia (stage) in a matrix of 16 cells.

| Stage | Grade 0: pre- or post-ulcerative, epithelialised | Grade 1: superficial, not to tendon, capsule or bone | Grade 2: penetrates to tendon or capsule | Grade 3: penetrates to bone or joint |
|---|---|---|---|---|
| A Clean | 0A | 1A | 2A | 3A |
| B Infected | 0B | 1B | 2B | 3B |
| C Ischaemic | 0C | 1C | 2C | 3C |
| D Infected and ischaemic | 0D | 1D | 2D | 3D |

The risk of amputation rises with both grade and stage, and the validation study showed that stage (the presence of infection and ischaemia) predicted amputation more strongly than grade. A stage D ulcer of any grade carries the highest risk.

### SINBAD and IWGDF/IDSA infection grades

**SINBAD** scores six items, each 0 or 1: Site (forefoot 0; midfoot or hindfoot 1), Ischaemia (pedal blood flow intact 0; clinical evidence of reduced flow 1), Neuropathy (protective sensation intact 0; lost 1), Bacterial infection (none 0; present 1), Area (under 1 cm² 0; 1 cm² or more 1) and Depth (confined to skin and subcutaneous tissue 0; reaching muscle, tendon or deeper 1). The total ranges from 0 to 6; a score of 3 or more is associated with poorer healing. The IWGDF 2023 guidance recommends SINBAD for communication between health professionals and for audit, because it needs no special equipment.

The **IWGDF/IDSA infection classification** grades severity, which guides antibiotic choice and the need for admission:

| Grade | Clinical description |
|---|---|
| 1 Uninfected | No local or systemic signs of infection |
| 2 Mild | At least two of: local swelling or induration, erythema 0.5–2 cm around the wound, local tenderness or pain, local warmth, purulent discharge; skin and subcutaneous tissue only; no systemic signs |
| 3 Moderate | Erythema extending more than 2 cm, or involvement of deeper structures (abscess, osteomyelitis, septic arthritis, fasciitis); no systemic signs |
| 4 Severe | Any foot infection with two or more features of the systemic inflammatory response (temperature over 38 °C or under 36 °C, heart rate over 90, respiratory rate over 20 or PaCO2 under 4.3 kPa, white cell count over 12 or under 4 x 10^9/L or over 10% immature forms) |

The 2019 IWGDF/IDSA update added "(O)" to denote osteomyelitis. Because bone is a deep structure, osteomyelitis is always at least moderate: it is recorded as grade 3(O), or grade 4(O) if two or more systemic inflammatory features are present, even when the soft tissue signs are slight. Mild infection can be treated with oral antibiotics covering Gram-positive cocci; moderate infection with deep involvement and all severe infections need admission, urgent surgical assessment and, for severe infection, intravenous broad-spectrum antibiotics.

### WIfI: the threatened limb

The Society for Vascular Surgery WIfI system (Mills and colleagues, 2014) grades three components from 0 to 3, because a threatened limb is defined by all three.

| Grade | Wound | Ischaemia (ABI; ankle systolic; toe pressure or TcPO2) | Foot infection |
|---|---|---|---|
| 0 | No ulcer, no gangrene; ischaemic rest pain only | ABI 0.80 or more; ankle over 100 mmHg; toe pressure 60 mmHg or more | Uninfected |
| 1 | Small shallow ulcer on the distal leg or foot; no exposed bone unless limited to the distal phalanx | ABI 0.60–0.79; ankle 70–100 mmHg; toe pressure 40–59 mmHg | Mild |
| 2 | Deeper ulcer with exposed bone, joint or tendon; or gangrene limited to the digits | ABI 0.40–0.59; ankle 50–70 mmHg; toe pressure 30–39 mmHg | Moderate |
| 3 | Extensive deep ulcer involving the forefoot or midfoot or full-thickness heel; or extensive gangrene | ABI under 0.40; ankle under 50 mmHg; toe pressure under 30 mmHg | Severe (systemic signs) |

The combined score is mapped to clinical stages 1–5 that estimate the one-year risk of major amputation and the likely benefit of revascularisation. Because ankle pressures are often falsely high in diabetes (medial arterial calcification), toe pressures or transcutaneous oxygen are preferred when available. WIfI is recommended in vascular surgery guidelines for patients with peripheral artery disease and a foot ulcer.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 13, 'Leg ulcers: venous and arterial systems', 'Most chronic leg ulcers are venous, arterial, mixed or neuropathic, and the critical decision is whether the arterial supply is adequate for compression. Two systems classify the underlying disease (CEAP for veins; Fontaine and Rutherford for arteries), and the ankle–brachial pressure index links them.

### CEAP for chronic venous disease

CEAP stands for Clinical class, Etiology, Anatomy and Pathophysiology, and was updated in 2020 (Lurie and colleagues).

| Class | Clinical sign |
|---|---|
| C0 | No visible or palpable signs of venous disease |
| C1 | Telangiectasia or reticular veins |
| C2 | Varicose veins (C2r recurrent) |
| C3 | Oedema |
| C4a | Pigmentation or eczema |
| C4b | Lipodermatosclerosis or atrophie blanche |
| C4c | Corona phlebectatica |
| C5 | Healed venous ulcer |
| C6 | Active venous ulcer (C6r recurrent) |

The E (primary, secondary, congenital), A (superficial, deep, perforator) and P (reflux, obstruction) components are added after duplex scanning. The clinical class is used at the bedside; the full classification is used for research and planning intervention.

### ABPI: measurement and interpretation

The ankle–brachial pressure index is the highest ankle systolic pressure (dorsalis pedis or posterior tibial) divided by the highest brachial systolic pressure, measured with a handheld Doppler with the patient supine.

| ABPI | Interpretation | Compression |
|---|---|---|
| Over 1.3 | Incompressible, calcified arteries (diabetes, renal failure, elderly) | Unreliable; measure toe pressure or use duplex |
| 0.9–1.3 | Normal | Full compression safe |
| 0.8–0.9 | Mild arterial disease | Full compression usually safe |
| 0.5–0.8 | Moderate arterial disease (mixed ulcer) | Reduced compression under specialist supervision; vascular referral |
| Under 0.5 | Severe arterial disease | Compression contraindicated; urgent vascular referral |

Thresholds differ slightly between guidelines (some use 0.8 and others 0.9 as the lower limit for full compression), so follow the local protocol. ABPI must be measured before compression is applied to any leg ulcer, and repeated periodically.

### Fontaine and Rutherford

| Fontaine stage | Description | Rutherford category | Description |
|---|---|---|---|
| I | Asymptomatic | 0 | Asymptomatic |
| IIa | Claudication at a distance over 200 m | 1 | Mild claudication |
| IIb | Claudication at a distance under 200 m | 2 | Moderate claudication |
| IIb | (as above) | 3 | Severe claudication |
| III | Ischaemic rest pain | 4 | Ischaemic rest pain |
| IV | Ulceration or gangrene | 5 | Minor tissue loss |
| IV | (as above) | 6 | Major tissue loss above the transmetatarsal level |

Fontaine stages III and IV and Rutherford categories 4–6 constitute **chronic limb-threatening ischaemia**, which demands vascular imaging and consideration of revascularisation before any operation on the wound itself. Debriding or grafting an ischaemic wound without improving inflow usually enlarges it.

### Distinguishing the common leg ulcers

| Feature | Venous | Arterial | Neuropathic |
|---|---|---|---|
| Site | Gaiter area, especially above the medial malleolus | Toes, heel, shin, pressure points, lateral malleolus | Plantar metatarsal heads, heel, under callus |
| Edge | Sloping, irregular | Punched out | Punched out with surrounding callus |
| Floor | Granulation or slough, shallow | Pale, necrotic, may expose tendon | Healthy granulation if not ischaemic |
| Pain | Mild, eased by elevation | Severe, worse on elevation and at night | Painless |
| Surrounding skin | Oedema, pigmentation, eczema, lipodermatosclerosis | Pale, shiny, hairless, cool | Dry, cracked; deformity; warm if Charcot |
| Pulses | Present (may be hard to feel through oedema) | Absent or weak | Usually present unless neuro-ischaemic |
| Key test | Duplex for reflux | ABPI, toe pressure, duplex or angiography | Monofilament, vibration sense |
| Core treatment | Compression, then treat superficial reflux | Revascularisation | Offloading |'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 14, 'Trauma systems: fractures and skin tears', 'In the injured limb the soft tissue wound is often more important for outcome than the fracture. Two systems are standard: Gustilo–Anderson for open fractures and Tscherne for the soft tissue injury accompanying closed fractures. The ISTAP classification describes the skin tears common in fragile skin.

### Gustilo–Anderson open fractures

The original classification (Gustilo and Anderson, 1976) was subdivided for type III by Gustilo, Mendoza and Williams in 1984.

| Type | Description |
|---|---|
| I | Wound under 1 cm; clean; minimal soft tissue damage; simple fracture pattern |
| II | Wound 1–10 cm; moderate soft tissue damage without extensive flaps or avulsion |
| IIIA | High-energy injury or extensive soft tissue damage, but adequate soft tissue cover of bone after debridement; includes segmental and comminuted fractures regardless of wound size, farmyard injuries and gunshot wounds |
| IIIB | Extensive soft tissue loss with periosteal stripping and bone exposure; requires local or free flap cover; usually massive contamination |
| IIIC | Open fracture with an arterial injury requiring repair, regardless of soft tissue injury |

Important rules: the **final type is assigned in theatre after debridement**, not in the emergency department, because the true extent of damage is not known until then. Infection and amputation rates rise steeply from type I to type IIIC. Interobserver agreement is only moderate, which is a recognised weakness.

The British Orthopaedic Association and British Association of Plastic, Reconstructive and Aesthetic Surgeons standard (BOAST, updated 2017) and the NICE trauma guidance recommend: intravenous antibiotics as soon as possible, ideally within 1 hour of injury; photographing the wound and covering it with a saline-soaked dressing; splintage; debridement by senior orthopaedic and plastic surgeons together, immediately for gross contamination or vascular compromise, within 12 hours for high-energy injuries, and within 24 hours for other open fractures; and definitive soft tissue cover within 72 hours of injury where it cannot be achieved at the first operation. Type IIIB is the plastic surgeon''s fracture.

### Tscherne closed soft tissue injury

Oestern and Tscherne graded the soft tissue injury of closed fractures, because a severely crushed closed fracture can behave worse than a simple open one.

| Grade | Description |
|---|---|
| C0 | Little or no soft tissue injury; indirect, simple fracture |
| C1 | Superficial abrasion or contusion from pressure of a fragment from within |
| C2 | Deep contaminated abrasion with localised skin or muscle contusion; impending compartment syndrome |
| C3 | Extensive skin contusion or crush, subcutaneous degloving, severe muscle damage, decompensated compartment syndrome or major vascular injury |

A grade C2 or C3 injury delays definitive internal fixation until the soft tissue settles (the "wrinkle sign"), often with temporary external fixation.

### Skin tears (ISTAP)

A skin tear is a traumatic wound caused by shear, friction or blunt force that separates the skin layers. The International Skin Tear Advisory Panel classifies them into three types:

- **Type 1, no skin loss:** a linear or flap tear that can be repositioned to cover the wound bed.
- **Type 2, partial flap loss:** the flap cannot be repositioned to cover the whole bed.
- **Type 3, total flap loss:** the entire wound bed is exposed.

Skin tears are common in the elderly, neonates and patients on long-term corticosteroids. Management is to control bleeding, clean, gently realign the flap (a moistened cotton bud helps) and apply a non-adherent silicone dressing, marking an arrow to show the direction of removal so that the flap is not lifted. Avoid sutures in thin skin; use adhesive strips sparingly or not at all, and never use adhesive tape on fragile skin.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 15, 'Investigations and management algorithms', 'Most wounds are classified at the bedside, but investigations confirm depth, define the cause and detect complications. Each test should answer a question that changes management.

| Investigation | Question answered | Interpretation pearls |
|---|---|---|
| Full blood count | Anaemia, infection | Anaemia impairs healing; leucocytosis supports infection but may be absent in diabetes |
| Blood glucose and HbA1c | Undiagnosed or poorly controlled diabetes | Screen every chronic wound; hyperglycaemia impairs neutrophil function |
| Serum albumin and nutritional screen | Malnutrition | Albumin is an inflammation marker as much as a nutritional one; use a nutrition screening tool |
| Renal function and electrolytes | Renal disease; drug dosing; crush injury | Creatine kinase and urine myoglobin in crush injury |
| Haemoglobin electrophoresis | Sickle cell disease in a young African patient with a malleolar ulcer | HbSS most often; ulcers recur |
| ESR and CRP | Osteomyelitis; monitoring treatment | A raised ESR (often quoted over 70 mm/h) supports osteomyelitis under a diabetic foot ulcer |
| Wound swab (Levine) or tissue culture | Organism in clinically infected wounds | Culture only clinically infected wounds; deep tissue or bone is better than a surface swab |
| Plain X-ray | Foreign body, gas, fracture, osteomyelitis, Charcot changes | Bony changes of osteomyelitis lag by about 2 weeks |
| ABPI, toe pressure, TcPO2 | Arterial supply; compression safety | ABPI over 1.3 is unreliable; TcPO2 under about 30 mmHg predicts poor healing |
| Duplex ultrasound | Venous reflux; arterial stenosis; collections | Defines CEAP E, A and P |
| CT or MR angiography; digital subtraction angiography | Revascularisation planning | DSA allows treatment at the same sitting |
| MRI | Osteomyelitis, abscess, extent of necrotising infection | Most sensitive imaging for osteomyelitis |
| Biopsy (edge and base) | Malignancy, specific infection, vasculitis | Biopsy any ulcer that is atypical or not healing after about 12 weeks of correct care |
| HIV and syphilis serology; specific tests | Immunosuppression; specific ulcers | IS2404 PCR for Buruli ulcer; GeneXpert or histology for tuberculosis |

### When a classification is wrong

Investigations most often change the classification in four situations:

- **The ischaemic "venous" ulcer:** a gaiter ulcer with oedema is assumed to be venous, but the ABPI is 0.5, so it is a mixed ulcer and full compression would be dangerous.
- **The deep "superficial" ulcer:** a small plantar ulcer under callus probes to bone after debridement. It is University of Texas grade 3 with probable osteomyelitis, not grade 1.
- **The malignant "chronic" ulcer:** an ulcer in a burn scar that has been dressed for years develops an everted edge; biopsy shows squamous cell carcinoma (Marjolin''s ulcer).
- **The hidden necrotising infection:** a small wound with pain out of proportion, tense oedema, bullae, crepitus or systemic toxicity is necrotising soft tissue infection until proved otherwise. Laboratory scores such as LRINEC have poor sensitivity and must not delay surgical exploration, the only reliable diagnostic test.

### The acute traumatic wound

1. Resuscitate according to ATLS principles; control haemorrhage with direct pressure; do not clamp blindly.
2. Take a history of mechanism, time, contamination, tetanus status and comorbidity; examine distal circulation, sensation and movement before anaesthesia.
3. Classify: mechanism (tidy or untidy), contamination class, depth, tissue loss and deep structure injury; photograph the wound.
4. Give tetanus prophylaxis and, for contaminated, bite and open fracture wounds, antibiotics.
5. Under adequate anaesthesia, irrigate with copious saline or clean drinking-quality water and debride all devitalised tissue and foreign material.
6. Reclassify after debridement and choose the mode of closure: primary for clean and most facial wounds, delayed primary for contaminated or dirty wounds, graft or flap for tissue loss.
7. Repair deep structures in tidy wounds; in untidy wounds stabilise, debride and stage reconstruction.
8. Plan dressings, elevation, splintage, review in 48 hours and suture removal.

### The chronic wound

1. Confirm chronicity and take a full history: duration, previous treatment, pain, diabetes, smoking, sickle cell disease, trauma, traditional treatments and medications such as corticosteroids.
2. Examine the wound systematically (site, size, shape, edge, floor, base, discharge, surrounding skin, regional nodes) and the whole limb and patient.
3. Assign the aetiology: venous, arterial, mixed, neuropathic, pressure, haematological, infective (specific), inflammatory, malignant or other.
4. Measure the ABPI before any compression and test sensation with a 10 g monofilament.
5. Grade with the aetiology-specific system: CEAP, WIfI, University of Texas or SINBAD, NPIAP stage.
6. Correct the cause: compression for venous ulcers, revascularisation for ischaemia, offloading for neuropathic and pressure ulcers, disease-specific treatment for sickle cell, Buruli and tuberculous ulcers, excision for malignancy.
7. Prepare the wound bed using TIME: debride, treat infection, balance moisture, manage the edge.
8. Address systemic and social factors: glycaemic control, nutrition, anaemia, smoking, adherence and cost.
9. Close when ready: graft, flap or continued secondary healing.
10. Measure regularly; if the area has not reduced by about 40–50% at 4 weeks, reassess and consider biopsy.

### Choosing a dressing by wound class

| Wound bed | Exudate | Aim | Suitable dressings |
|---|---|---|---|
| Black, dry necrosis (perfused limb) | Low | Rehydrate and debride | Sharp debridement; hydrogel under a film |
| Black, dry necrosis (ischaemic limb) | Low | Keep dry pending revascularisation | Dry dressing, povidone-iodine painting |
| Yellow slough | Moderate to heavy | Debride and absorb | Alginate, hydrofibre, honey, sharp debridement |
| Green, infected | Heavy | Reduce bacterial burden | Antimicrobial dressing (silver, iodine, honey) plus systemic antibiotics if spreading |
| Red granulation | Moderate | Protect and absorb | Foam, low-adherent dressing; skin graft if large |
| Pink epithelium | Low | Protect | Low-adherent silicone dressing, film |
| Cavity | Variable | Fill dead space | Alginate or hydrofibre rope; negative pressure therapy |

In a resource-limited setting, honey, saline gauze changed often enough to stay moist, and povidone-iodine are inexpensive and effective; the principle (match the dressing to the wound class) matters more than the brand.

### Operative principles

- **Debridement:** excise to bleeding, viable tissue. Muscle viability is judged by the four Cs (colour, consistency, contractility and capacity to bleed). Bone fragments without soft tissue attachment are removed in open fractures. Take tissue for culture after initial debridement.
- **Serial debridement:** high-energy, necrotising, missile and heavily contaminated wounds are re-inspected every 24–72 hours until clean.
- **Dead space:** obliterate it with tissue (muscle flaps), drains or negative pressure, because haematoma and seroma become infected.
- **Closure without tension:** tension causes ischaemia of the wound edges, dehiscence and wide scars.
- **Skin grafting:** requires a vascular bed free of slough and with a low bacterial load. Streptococcus pyogenes (beta-haemolytic streptococcus) in the wound is a recognised contraindication because its enzymes cause graft loss.
- **Flap cover:** for exposed bone, tendon, joints, implants, vessels and nerves, and for pressure injuries over bony prominences.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 16, 'Complications, prognosis and special groups', 'The complications of wounds follow from their classification: dirty and untidy wounds become infected, full-thickness wounds contract, chronic wounds recur, and long-standing ulcers and scars may become malignant.

| Complication | Most likely in | Prevention and management |
|---|---|---|
| Wound infection and SSI | Class III and IV wounds; diabetes; malnutrition | Debridement, prophylaxis, delayed closure; drain pus, culture, targeted antibiotics |
| Necrotising soft tissue infection | Diabetes, immunosuppression, contaminated trauma, injections | Early radical debridement, broad-spectrum antibiotics, resuscitation, critical care |
| Dehiscence | Infection, tension, malnutrition, steroids, raised abdominal pressure | Correct cause; resuture or heal by secondary intention |
| Hypertrophic scar and keloid | Deep partial-thickness burns, wounds healing over 3 weeks, dark skin (keloid) | Early grafting of slow-healing burns; pressure garments, silicone, intralesional steroid |
| Contracture | Full-thickness wounds across joints healed by secondary intention | Early grafting; splintage; release and grafting or flaps |
| Osteomyelitis | Stage 4 pressure injuries, diabetic foot grade 3, open fractures | Debridement of bone, prolonged antibiotics guided by bone culture |
| Marjolin''s ulcer | Chronic burn scars, chronic osteomyelitis sinuses, chronic ulcers | Biopsy non-healing or changing ulcers; wide excision with margins and node assessment |
| Tetanus | Tetanus-prone wounds in non-immune patients | Debridement, immunisation and immunoglobulin |
| Amputation | Diabetic foot with infection and ischaemia; Gustilo IIIC | Early classification, revascularisation, multidisciplinary foot care |

### Prognosis

Prognosis is built into the better classifications. In the University of Texas system, amputation risk rises with both grade and stage, and stage D ulcers do worst. WIfI clinical stage predicts the one-year risk of major amputation and the benefit of revascularisation. Gustilo type predicts infection, non-union and amputation, with IIIC injuries having the poorest outcomes. Pressure injuries of stage 3 and 4 in spinal cord injury frequently recur after flap reconstruction unless seating, spasticity, nutrition and social support are addressed. For venous ulcers, recurrence is common after healing and is reduced by continued compression and by correction of superficial venous reflux, as shown in the ESCHAR and EVRA trials. For diabetic foot ulcers, about 40% recur within one year of healing, so "remission" rather than "cure" is the appropriate language.

### Children

- The commonest wounds are lacerations, scalds and flame burns, bites, and degloving and crush injuries of the limbs.
- Children''s skin is thinner, so a burn of the same temperature and duration is deeper; body surface area estimation uses the Lund and Browder chart because the head is proportionally larger and the legs smaller.
- Pressure injuries occur in neonates and critically ill children, often device related (oximeter probes, masks, tubes, casts). Paediatric risk tools such as the Braden Q scale exist.
- Consider non-accidental injury when the mechanism does not fit the wound: immersion scalds with clear tide-lines, cigarette burns, patterned bruises or bites, and delayed presentation.
- Wounds heal faster in children, but hypertrophic scarring and contractures that tether growth are common, and many children need repeated release operations as they grow.
- Antibiotic and immunoglobulin doses are weight-based; check the paediatric formulary.

### The elderly

- Thin, fragile skin with a flattened dermo-epidermal junction is prone to skin tears (ISTAP) and pressure injuries.
- Healing is slower, inflammation is blunted, and signs of infection may be subtle; delirium or reduced mobility may be the only signs.
- Comorbidity (diabetes, peripheral arterial disease, heart failure, renal disease, malnutrition, dementia) frequently converts acute wounds into chronic ones.
- Calcified arteries make ABPI unreliable; toe pressures are preferred.
- Polypharmacy matters: corticosteroids, anticoagulants, and cytotoxic drugs impair healing or increase bleeding.

### Pregnancy

- The caesarean section wound is classified as clean-contaminated (class II) because the genital tract is entered. Prophylactic antibiotics (for example cefazolin) are given before skin incision rather than after cord clamping, as recommended by WHO and NICE, because this reduces maternal infection without harming the baby.
- Obesity, diabetes (including gestational diabetes), prolonged labour, ruptured membranes, chorioamnionitis and emergency surgery increase SSI risk.
- Tetanus toxoid is safe and recommended in pregnancy; maternal and neonatal tetanus remain important in Nigeria.
- Avoid drugs unsafe in pregnancy (for example tetracyclines and fluoroquinolones in most circumstances) when treating wound infections, and take care with imaging that uses ionising radiation.
- Perineal tears are classified separately (first to fourth degree, with subdivisions of third-degree tears), using the same principle of grading by the tissues involved.

### Practice in resource-limited settings

Classification is cheap; it needs a trained eye, a ruler, a sterile probe and a pen. Many of the most useful decisions require no technology:

- **Bedside tests replace machines:** palpate pulses and assess capillary refill and skin temperature when Doppler is unavailable, but recognise that palpable pulses do not exclude significant disease in diabetes. A handheld Doppler and a sphygmomanometer allow ABPI and are inexpensive investments for any wound clinic.
- **Probe-to-bone and plain radiography** detect most osteomyelitis where MRI is not accessible.
- **Clinical infection grading (IWGDF/IDSA)** guides antibiotic use even when cultures cannot be obtained, and helps prevent antibiotics being given for colonised wounds.
- **Wound measurement and photography** with a mobile phone (with consent) document progress and allow remote review by a consultant.
- **Low-cost wound care:** honey, sugar dressings, saline-moistened gauze, povidone-iodine, locally improvised negative pressure systems and split-thickness skin grafting under local or regional anaesthesia are all used successfully in African practice.
- **Late presentation after traditional treatment** is common; classification must be repeated after debridement, because traditional applications can mask necrosis and deepen burns.
- **Cost and adherence** are part of TIMERS: a compression bandage the patient cannot afford to replace, or offloading footwear that cannot be worn on a farm, will fail. Discuss realistic options and involve the family.
- **Biopsy** of the chronic ulcer must never be omitted merely because histology is slow or costly; a missed Marjolin''s ulcer is far more expensive.

### Putting it together: the complete description

A complete wound description combines duration, aetiology, site, size, depth, bed, exudate, edge, surrounding skin, infection grade, vascular status and the disease-specific grade. For example:

"A 10-week chronic neuropathic ulcer over the plantar aspect of the right first metatarsal head in a 58-year-old man with type 2 diabetes, 2.5 by 2 cm, probing to bone after debridement of surrounding callus, 70% red and 30% yellow, moderate seropurulent exudate, punched-out callused edge, erythema 1 cm around the wound with local warmth, no systemic signs; dorsalis pedis and posterior tibial pulses present; ABPI 1.4 (incompressible), toe pressure 65 mmHg; monofilament sensation absent. University of Texas 3B; IWGDF/IDSA grade 3 (moderate, because infection reaches bone), recorded as 3(O) once osteomyelitis is confirmed; SINBAD 4; WIfI wound 2, ischaemia 0, foot infection 2."

Note how the systems interlock: the small rim of erythema alone would suggest mild infection, but once the probe reaches bone the infection involves a deep structure, which by definition makes it at least moderate.

That sentence tells the next doctor that the ulcer needs offloading, investigation and treatment of osteomyelitis, culture-guided antibiotics and debridement, but not revascularisation, and it allows the team to audit outcome against established systems.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 17, 'Exam tips', '- Be able to draw the University of Texas 4 x 4 matrix from memory and explain why it is better than Wagner
- Give the four CDC wound classes with a definition, an example and the closure decision for each; caesarean section and elective cholecystectomy are class II
- When asked to classify wounds, structure the answer by the question each system answers (duration, mechanism, contamination, depth, healing, bed, aetiology) rather than reciting lists
- Explain the biology: why partial-thickness wounds heal faster, why chronic wounds stall (proteases, senescent cells, biofilm), and why delayed primary closure waits 3–5 days
- For pressure injuries, know the definitions of unstageable and deep tissue pressure injury, and state the rule against reverse staging
- In an open fracture question, always say that the Gustilo type is finalised after debridement and mention joint orthoplastic management and the BOAST timelines
- Quote the ABPI bands and their implications for compression, and know that calcified vessels give falsely high values'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'content', 18, 'Common mistakes to avoid', '- Writing "chronic ulcer, dressed" without the cause, size, depth, bed description or vascular status
- Applying compression to a leg ulcer without first measuring the ABPI, or trusting an ABPI over 1.3 in a diabetic patient
- Assigning the Gustilo–Anderson type in the emergency department before debridement
- Using the Wagner grade alone and so failing to record ischaemia in a superficial ulcer
- Reverse staging a healing pressure injury (calling a healing stage 4 a stage 2)
- Closing contaminated or dirty traumatic wounds primarily, especially bites and high-energy missile wounds of the limbs
- Prescribing systemic antibiotics on the basis of a surface swab from a colonised, non-infected wound
- Grafting onto exposed bone without periosteum or tendon without paratenon, or onto a wound containing beta-haemolytic streptococci'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'key_points', 19, 'Key points', '- No single classification is complete: duration, mechanism, contamination, depth, mode of healing, bed and aetiology-specific grade each answer a different question
- A chronic (hard-to-heal) wound fails to progress through orderly repair; the 4–6 week threshold is a trigger to find the cause, not a diagnosis
- Tidy wounds are repaired primarily; untidy wounds are debrided, converted to tidy wounds and reconstructed in stages
- CDC wound classes are clean, clean-contaminated, contaminated and dirty-infected; classes III and IV are usually left open or closed by delayed primary closure
- Partial-thickness wounds heal from surviving appendages; full-thickness wounds heal only from the edges and usually need grafting if large
- Exposed bone without periosteum, tendon without paratenon and cartilage without perichondrium need a flap rather than a graft
- The colour classification and TIME/TIMERS framework guide debridement and dressing choice; swab only clinically infected wounds
- NPIAP 2016 stages pressure injuries 1–4, unstageable and deep tissue pressure injury; never reverse stage, and look for warmth, induration and darker hue in pigmented skin
- University of Texas separates depth (grades 0–3) from infection and ischaemia (stages A–D); stage predicts amputation more strongly than grade
- WIfI grades wound, ischaemia and foot infection 0–3; ABPI over 1.3 is unreliable and toe pressures are preferred in diabetes
- Measure the ABPI before compressing any leg ulcer; under 0.5 is a contraindication to compression and requires urgent vascular referral
- The Gustilo–Anderson type is assigned after debridement; IIIB needs flap cover, ideally within 72 hours of injury, and IIIC has an arterial injury requiring repair'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 'clinical_pearls', 20, 'Clinical pearls', '- Classify a diabetic foot ulcer only after debriding the callus and probing; the ulcer under callus is usually deeper than it looks
- In dark skin, stage 1 pressure injury and early cellulitis are felt (warmth, induration, tenderness) more than seen; examine in daylight and compare with the other side
- A wound that has not shrunk by about 40–50% in 4 weeks of good care will probably not heal in 12 weeks: reassess the diagnosis rather than change the dressing
- Stable, dry eschar on an ischaemic heel is a biological dressing; leave it until the circulation has been assessed
- Pain out of proportion to a small wound, with tense oedema or bullae, is necrotising infection until surgical exploration proves otherwise
- A positive swab from a clean granulating wound means colonisation, not infection; treat the patient, not the culture report
- Every chronic ulcer with an everted or rolled edge, exuberant granulation or change in behaviour, especially in an old burn scar, gets a biopsy of the edge
- A fight bite over a knuckle is an open joint injury until explored in theatre');
    INSERT INTO article_references (article_id, reference_number, citation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 1, 'O''Connell PR, McCaskie AW, Sayers RD, eds. Bailey & Love''s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 2, 'Mangram AJ, Horan TC, Pearson ML, Silver LC, Jarvis WR. Guideline for prevention of surgical site infection, 1999. Infect Control Hosp Epidemiol. 1999;20(4):250–278.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 3, 'World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. Geneva: WHO; 2016 (2nd ed. 2018).'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 4, 'Edsberg LE, Black JM, Goldberg M, McNichol L, Moore L, Sieggreen M. Revised National Pressure Ulcer Advisory Panel pressure injury staging system. J Wound Ostomy Continence Nurs. 2016;43(6):585–597.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 5, 'European Pressure Ulcer Advisory Panel, National Pressure Injury Advisory Panel, Pan Pacific Pressure Injury Alliance. Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. The International Guideline. 3rd ed. 2019.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 6, 'Wagner FW Jr. The dysvascular foot: a system for diagnosis and treatment. Foot Ankle. 1981;2(2):64–122.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 7, 'Armstrong DG, Lavery LA, Harkless LB. Validation of a diabetic wound classification system: the contribution of depth, infection, and ischemia to risk of amputation. Diabetes Care. 1998;21(5):855–859.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 8, 'Ince P, Abbas ZG, Lutale JK, et al. Use of the SINBAD classification system and score in comparing outcome of foot ulcer management on three continents. Diabetes Care. 2008;31(5):964–967.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 9, 'Mills JL Sr, Conte MS, Armstrong DG, et al. The Society for Vascular Surgery Lower Extremity Threatened Limb Classification System: risk stratification based on Wound, Ischemia, and foot Infection (WIfI). J Vasc Surg. 2014;59(1):220–234.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 10, 'International Working Group on the Diabetic Foot. IWGDF Guidelines on the prevention and management of diabetes-related foot disease. 2023 update. Available at iwgdfguidelines.org.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 11, 'Armstrong DG, Boulton AJM, Bus SA. Diabetic foot ulcers and their recurrence. N Engl J Med. 2017;376(24):2367–2375.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 12, 'Lurie F, Passman M, Meisner M, et al. The 2020 update of the CEAP classification system and reporting standards. J Vasc Surg Venous Lymphat Disord. 2020;8(3):342–352.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 13, 'Gustilo RB, Anderson JT. Prevention of infection in the treatment of one thousand and twenty-five open fractures of long bones: retrospective and prospective analyses. J Bone Joint Surg Am. 1976;58(4):453–458.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 14, 'Gustilo RB, Mendoza RM, Williams DN. Problems in the management of type III (severe) open fractures: a new classification of type III open fractures. J Trauma. 1984;24(8):742–746.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 15, 'British Orthopaedic Association and British Association of Plastic, Reconstructive and Aesthetic Surgeons. BOAST: Open Fractures. 2017.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 16, 'Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11(Suppl 1):S1–S28.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 17, 'Atkin L, Bućko Z, Conde Montero E, et al. Implementing TIMERS: the race against hard-to-heal wounds. J Wound Care. 2019;28(Suppl 3a):S1–S50.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 18, 'LeBlanc K, Baranoski S, et al. International Skin Tear Advisory Panel: a tool kit to aid in the prevention, assessment, and treatment of skin tears using a simplified classification system. Adv Skin Wound Care. 2013;26(10):459–476.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 19, 'International Wound Infection Institute. Wound Infection in Clinical Practice: Principles of Best Practice. London: Wounds International; 2022.');
    INSERT INTO article_self_assessments (article_id, question_number, question_text, option_a, option_b,
                                          option_c, option_d, option_e, correct_option, explanation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 1, 'A 34-year-old woman undergoes an elective open cholecystectomy for symptomatic gallstones. The cystic duct is divided and ligated without bile spillage, and there is no acute inflammation. At the end of the operation, how should the wound be classified and closed?', 'Class I clean; primary closure without prophylaxis', 'Class II clean-contaminated; primary closure', 'Class III contaminated; delayed primary closure', 'Class III contaminated; primary closure over a drain', 'Class IV dirty-infected; leave open for secondary healing', 'B', 'The biliary tract (part of the alimentary tract) has been entered under controlled conditions without unusual contamination, which defines CDC class II, clean-contaminated. Such wounds are closed primarily and prophylaxis is appropriate. Class I requires that no tract be entered. Class III requires gross spillage, a major break in asepsis, acute non-purulent inflammation or a fresh traumatic wound. Class IV implies established infection or a perforated viscus, and only then is the skin left open.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 2, 'A 70-year-old man, bedbound after a stroke, has a sacral wound. There is full-thickness skin loss and the entire base is covered by adherent yellow-brown slough, so the floor cannot be seen. Fat is visible at one edge. How should this injury be staged under the NPIAP 2016 system?', 'Stage 2 pressure injury', 'Stage 3 pressure injury', 'Stage 4 pressure injury', 'Unstageable pressure injury', 'Deep tissue pressure injury', 'D', 'When full-thickness loss is present but the base is obscured by slough or eschar, the depth cannot be confirmed and the injury is unstageable until debridement reveals it; it will prove to be a stage 3 or 4 injury. Visible fat alone does not allow stage 3 to be assigned when the floor is hidden, because bone or muscle could lie beneath. Stage 2 has no slough. Deep tissue injury describes persistent maroon or purple discolouration or a blood blister, not a sloughy open wound.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 3, 'A 55-year-old diabetic farmer has a plantar ulcer under the first metatarsal head. After debridement of callus, a sterile probe reaches the joint capsule but not bone. There is purulent discharge with 1 cm of surrounding erythema and no systemic signs. Both foot pulses are easily palpable and toe pressure is 70 mmHg. What is the University of Texas classification?', 'Grade 2, stage B', 'Grade 1, stage B', 'Grade 3, stage B', 'Grade 2, stage D', 'Grade 2, stage A', 'A', 'A wound penetrating to tendon or capsule, but not bone or joint, is grade 2; purulence with erythema indicates infection, while normal pulses with a toe pressure of 70 mmHg exclude significant ischaemia, giving stage B. Grade 3 would require penetration to bone or into the joint. Stage D needs both infection and ischaemia, and stage A means clean. Grade 1 is superficial and does not reach the capsule, which is why classification is done only after debridement and probing.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 4, 'A 28-year-old motorcyclist has an open tibial fracture with a 6 cm wound. In theatre, after debridement of devitalised muscle and contaminated tissue, the tibia is widely exposed with stripped periosteum and cannot be covered by local tissue. Distal pulses are normal. What is the Gustilo–Anderson type, and what is the principal soft tissue requirement?', 'Type II; delayed primary closure', 'Type IIIA; split-thickness skin graft', 'Type IIIC; arterial repair before cover', 'Type IIIA; primary closure', 'Type IIIB; flap cover, ideally within 72 hours', 'E', 'Extensive soft tissue loss with periosteal stripping and exposed bone needing flap cover defines Gustilo IIIB, regardless of the initial wound length; the type is assigned after debridement. BOAST recommends definitive cover within 72 hours of injury. Type II and IIIA have adequate soft tissue cover of bone, so neither fits. IIIC requires an arterial injury needing repair, but pulses are normal. A skin graft will not take on bone stripped of periosteum, so a flap is required.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 5, 'Two patients each have a 4 x 4 cm scald on the forearm. In patient X the burn is pink, moist, blistered and very painful with brisk capillary refill; in patient Y it is white, leathery and insensate. Which statement best explains why patient X will heal far faster?', 'Patient X has a lower bacterial load in the wound', 'Wound contraction is greater in partial-thickness burns', 'Epithelium regenerates from surviving hair follicles and sweat glands across the bed', 'Partial-thickness burns produce less exudate', 'Myofibroblasts appear earlier in superficial wounds', 'C', 'Patient X has a superficial partial-thickness burn: the skin appendages, lined by epithelium, survive in the deeper dermis and resurface the wound from many islands at once, so it heals within about two weeks. Patient Y has a full-thickness burn with no appendages left and can heal only from the edges, so it needs excision and grafting. Contraction is actually greater in full-thickness wounds. Bacterial load, exudate and myofibroblast timing do not explain the difference.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 6, 'A 62-year-old woman has a 3-month-old ulcer above the medial malleolus with surrounding pigmentation, oedema and lipodermatosclerosis. Foot pulses are difficult to feel because of oedema. The nurse plans four-layer compression. What must be done first?', 'Measure the ankle–brachial pressure index with a handheld Doppler', 'Send a wound swab for culture and sensitivity', 'Request duplex ultrasound to map venous reflux', 'Biopsy the ulcer edge to exclude malignancy', 'Start oral pentoxifylline to improve healing', 'A', 'Before compression is applied to any leg ulcer, arterial disease must be excluded by measuring the ABPI, because compressing an ischaemic limb can cause necrosis. Impalpable pulses make this essential. Duplex is useful later to plan treatment of superficial reflux but does not determine compression safety at the bedside. A swab is not needed without clinical infection. Biopsy is reserved for atypical or non-healing ulcers. Pentoxifylline is an adjunct, not a prerequisite.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 7, 'A 66-year-old man with long-standing type 2 diabetes and chronic kidney disease has a shallow ulcer on the dorsum of the foot. Pedal pulses are not palpable, but his ABPI measures 1.5 on both sides. Which is the most appropriate next step to assess the arterial supply?', 'Accept the ABPI as normal and begin compression', 'Repeat the ABPI with the patient sitting', 'Measure toe pressures or transcutaneous oxygen', 'Assess capillary refill time in the toes', 'Proceed to an exercise treadmill test', 'C', 'An ABPI over 1.3 indicates incompressible, calcified tibial arteries, common in diabetes and renal failure, and is unreliable; it may conceal severe ischaemia. Digital arteries are usually spared, so toe pressures or TcPO2 give a truer picture, and WIfI uses them for this reason. Starting compression on a falsely reassuring ABPI is dangerous. Sitting raises the ankle pressure further. Capillary refill is imprecise, and treadmill testing assesses claudication rather than tissue perfusion for wound healing.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 8, 'A 25-year-old man is brought in 8 hours after a dog bit his forearm, leaving several deep, ragged lacerations contaminated with soil. He cannot recall any tetanus vaccination, and rabies post-exposure prophylaxis is being arranged separately. After irrigation and debridement, which wound plan is most appropriate?', 'Primary closure, co-amoxiclav and tetanus toxoid alone', 'Primary closure, no antibiotic, toxoid plus immunoglobulin', 'Delayed closure, no antibiotic, tetanus toxoid alone', 'Delayed closure, co-amoxiclav and tetanus toxoid alone', 'Delayed closure, co-amoxiclav, toxoid plus immunoglobulin', 'E', 'This is a contaminated (class III), untidy, tetanus-prone wound in a patient of unknown immune status. Limb bites are usually left open or closed after a delay, with co-amoxiclav to cover Pasteurella, streptococci, staphylococci and anaerobes. Tetanus-prone wounds in patients not known to be fully immunised need both a toxoid-containing vaccine and human tetanus immunoglobulin, so toxoid alone (the strongest distractor) is inadequate. Primary closure of a contaminated limb bite and withholding antibiotics both increase the risk of infection.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 9, 'A 9-month-old sacral wound in a paraplegic man has a red granular base with no slough, after earlier debridement exposed the sacrum. It has now filled with granulation tissue and is much shallower. How should the injury be documented?', 'Stage 2 pressure injury, healing', 'Healing stage 4 pressure injury', 'Stage 3 pressure injury, healing', 'Unstageable pressure injury', 'Resolved deep tissue pressure injury', 'B', 'Pressure injuries are never reverse staged. The wound once exposed bone, so it is a stage 4 injury; as it heals it is documented as a healing stage 4, because the lost muscle and fat are replaced by scar tissue, not by the original layers, and the healed tissue remains vulnerable. Calling it stage 3 or stage 2 misrepresents both its history and its risk. Unstageable applies only when slough or eschar hides the base, and deep tissue injury describes intact discoloured skin.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 10, 'A 48-year-old man has a laceration of the volar wrist from a broken glass bottle 3 hours ago. The edges are clean, there is no tissue loss and minimal contamination. Examination shows division of flexor carpi radialis and loss of sensation in the median nerve distribution. How should the wound be classified and managed?', 'Untidy wound; debride, dress and repair structures at 3 weeks', 'Untidy wound; skin closure now, structures repaired electively later', 'Contaminated wound; leave open for delayed primary closure', 'Tidy wound; primary repair of tendon and nerve in theatre', 'Tidy wound; skin closure in the emergency department and outpatient review', 'D', 'A clean cut from glass with no tissue loss and minimal contamination is a tidy wound, and all divided structures should be repaired primarily, with nerve repair under magnification in theatre. Untidy wounds result from crush, avulsion or bites and need debridement and often staged repair. Leaving this wound open would sacrifice the advantage of a clean, early wound. Simply closing the skin in the emergency department ignores the nerve and tendon injury and leads to a much worse result after delayed repair.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 11, 'A 45-year-old diabetic woman has a forefoot ulcer with cellulitis spreading 4 cm from its edge but no deep abscess. Her temperature is 38.6 °C, pulse 112 per minute, respiratory rate 24 per minute and white cell count 16 x 10^9/L. What is the IWGDF/IDSA infection grade?', 'Grade 1, uninfected', 'Grade 2, mild', 'Grade 4, severe', 'Grade 3, moderate', 'Grade 3(O), moderate with osteomyelitis', 'C', 'Any diabetic foot infection accompanied by two or more systemic inflammatory response features (here temperature, heart rate, respiratory rate and white cell count) is grade 4, severe, needing admission, intravenous broad-spectrum antibiotics and urgent surgical assessment. Erythema over 2 cm would make the infection moderate if there were no systemic signs, which is why grade 3 is a strong distractor. Mild infection is limited to 0.5–2 cm of erythema. Nothing here suggests osteomyelitis.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 12, 'A wound on the shin of a 40-year-old man is 4 weeks old. The bed is covered with 80% yellow slough and 20% pale granulation, with moderate exudate and no signs of spreading infection. Pulses and ABPI are normal. Using wound bed principles, what is the immediate priority?', 'Debride the slough and use an absorbent dressing', 'Apply a split-thickness skin graft', 'Start systemic antibiotics for six weeks', 'Apply a hydrocolloid and leave for 7 days', 'Begin topical corticosteroid to reduce granulation', 'A', 'Yellow slough is non-viable tissue that delays healing and harbours bacteria; the T of TIME (tissue) is addressed first by debridement, and the moderate exudate needs an absorbent dressing such as an alginate. A graft will not take on slough. Systemic antibiotics are not indicated without spreading or systemic infection. An occlusive hydrocolloid suits low-exudate wounds and could cause maceration here. Topical steroid is used for hypergranulation, not for slough.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 13, 'An 82-year-old woman on long-term prednisolone bumps her shin on a bed rail, raising a flap of skin that covers about half of the wound bed; the rest of the flap has been lost. How is this classified and managed?', 'ISTAP type 1; suture the flap back', 'Partial-thickness abrasion; leave exposed to dry', 'ISTAP type 3; split-thickness skin graft', 'Stage 2 pressure injury; hydrocolloid', 'ISTAP type 2; realign the flap and apply a silicone dressing', 'E', 'A skin tear with partial flap loss is ISTAP type 2, and management is to clean, gently realign the remaining flap over the bed and apply a non-adherent silicone dressing, marked with an arrow showing the direction of removal. Type 1 has no skin loss and type 3 total flap loss. Sutures tear fragile steroid-thinned skin. This is a traumatic skin tear, not a pressure injury, and exposure to dry air delays healing.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 14, 'A 30-year-old man had a laparotomy for a perforated appendix with generalised purulent peritonitis. After peritoneal lavage and closure of the fascia, how should the skin and subcutaneous tissue be managed?', 'Primary closure with subcuticular sutures', 'Primary closure with interrupted sutures and a subcutaneous drain', 'Skin graft to the subcutaneous fat at the first operation', 'Leave open for delayed primary closure after about 3–5 days', 'Primary closure and extend antibiotic prophylaxis to 2 weeks', 'D', 'A perforated viscus with pus is a CDC class IV, dirty-infected wound with a high SSI risk. The skin and fat are usually left open and closed by delayed primary closure after 3–5 days, once local defences are established and the wound is seen to be clean, or allowed to heal by secondary intention. Primary closure, with or without a drain, invites wound abscess. Prolonged antibiotics do not replace sound wound management. Grafting onto contaminated fat is inappropriate.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 15, 'A diabetic foot ulcer is being graded for an audit comparing outcomes across three hospitals. The ulcer is on the forefoot, measures 2 cm², reaches tendon, is infected, and the patient has lost protective sensation; foot pulses are normal. What is the SINBAD score?', 'Two', 'Four', 'Three', 'Five', 'Six', 'B', 'SINBAD scores each item 0 or 1: forefoot site scores 0, normal pulses (ischaemia) score 0, lost sensation (neuropathy) scores 1, bacterial infection scores 1, an area of 1 cm² or more scores 1, and depth reaching tendon scores 1, giving a total of four. A score of 3 or more predicts poorer healing. Common errors are scoring the forefoot as 1 (only midfoot and hindfoot score) or forgetting that area and depth score separately, which produces totals of 5 or 3.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 16, 'A 19-year-old man with homozygous sickle cell disease (HbSS) has a recurrent ulcer above the lateral malleolus. He asks why his ulcer keeps coming back. In the classical clinico-pathological classification, which group does this ulcer belong to, and what is the guiding management principle?', 'Specific ulcer; treat the causative organism', 'Neoplastic ulcer; wide excision', 'Specific ulcer; anti-tuberculous therapy', 'Neoplastic ulcer; biopsy and radiotherapy', 'Non-specific ulcer; treat the underlying disease and close the wound', 'E', 'Sickle cell leg ulcers have no single causative organism or pathognomonic histology, so they are non-specific ulcers of haematological origin. Management combines optimising the disease with a haematologist (transfusion in selected refractory cases), protection from trauma, compression where oedema exists and the ABPI allows, and grafting or flaps, with a high recurrence rate. Specific ulcers, such as tuberculous or Buruli ulcers, have a defined cause. A neoplastic label is applied only if biopsy shows malignancy.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 17, 'A 58-year-old man with diabetes has a heel ulcer with exposed calcaneus and extensive surrounding necrosis, cellulitis extending 4 cm from the edge without systemic signs, and a toe pressure of 25 mmHg. Using WIfI, which component most urgently determines the next step?', 'Ischaemia grade 3; urgent vascular imaging and consideration of revascularisation', 'Wound grade 3; immediate below-knee amputation', 'Foot infection grade 1; oral antibiotics and review', 'Wound grade 1; dressings and offloading only', 'Ischaemia grade 0; proceed to flap reconstruction', 'A', 'A toe pressure under 30 mmHg is WIfI ischaemia grade 3, and combined with a grade 3 wound (full-thickness heel ulcer with exposed bone) and moderate infection, this is a high-stage limb in which revascularisation is likely to benefit, so urgent vascular imaging is needed alongside drainage and antibiotics. Amputation is not automatic before vascular assessment. Erythema over 2 cm without systemic signs is moderate (grade 2) infection, and the wound is not grade 1 either; reconstruction without improved inflow would fail.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 18, 'A 64-year-old man has had an ulcer in an old flame-burn scar on the posterior knee for 15 years. Recently it has enlarged, developed a raised, everted edge and begun to bleed on contact. What is the most appropriate next step?', 'Change to a silver dressing for 4 weeks', 'Excise and split-skin graft without histology', 'Incisional biopsy from the edge and base of the ulcer', 'Wound swab and a course of oral antibiotics', 'Negative pressure wound therapy to stimulate healing', 'C', 'A long-standing ulcer in a burn scar that changes behaviour, with an everted edge and contact bleeding, suggests Marjolin''s ulcer, usually squamous cell carcinoma. Multiple biopsies of the edge and base establish the diagnosis before definitive treatment, which is wide excision with margins and assessment of regional nodes. Excision without histology risks inadequate margins and loses staging information. Antimicrobial dressings, antibiotics or negative pressure therapy only delay diagnosis and may promote tumour growth.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 19, 'A 40-year-old woman is having an elective abdominoplasty with no implant. At what time should a single dose of intravenous cefazolin be given, if prophylaxis is used?', 'At the end of the operation, after skin closure', 'Within 60 minutes before skin incision', 'On the evening before surgery', 'Twice daily for 5 days after surgery', 'Only if the wound becomes red on the first day', 'B', 'Prophylactic antibiotics work by achieving adequate tissue concentrations at the moment of contamination, so they are given within 60 minutes before incision and repeated if the operation is prolonged or blood loss is heavy. A dose after closure is too late. A dose the evening before gives inadequate levels during surgery. Continuing for days after surgery does not reduce SSI and promotes resistance, as stated in WHO guidance. Treating redness on the first day is treatment, not prophylaxis.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 20, 'A 23-year-old man has a closed tibial plateau fracture after a crush injury. The skin over the proximal tibia shows extensive contusion and blistering, the muscle compartments are tense and there are areas of subcutaneous degloving. What is the Tscherne grade, and what does it imply for fixation?', 'C0; immediate internal fixation', 'C1; early internal fixation', 'C2; internal fixation within 24 hours', 'C3; temporary spanning external fixation and delayed definitive fixation', 'Gustilo IIIA; debridement and primary closure', 'D', 'Extensive skin contusion or crush, subcutaneous degloving and compartment syndrome define Tscherne grade C3, the most severe closed soft tissue injury. Fasciotomy is needed for compartment syndrome, and definitive internal fixation is delayed until the soft tissues recover, typically using temporary spanning external fixation. C1 and C2 describe lesser abrasion and contusion. Gustilo applies only to open fractures, and this fracture is closed. Early plating through damaged skin risks necrosis and deep infection.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 21, 'A wound clinic nurse sends a swab from a clean, granulating, shrinking leg ulcer. It grows Staphylococcus aureus and Pseudomonas aeruginosa. There is no pain, odour, erythema or change in exudate. What does this result represent, and what is the correct action?', 'Local infection; start oral ciprofloxacin', 'Spreading infection; admit for intravenous antibiotics', 'Biofilm infection; surgical debridement to bleeding tissue', 'Colonisation; continue current management without antibiotics', 'Systemic infection; take blood cultures', 'D', 'All open wounds carry organisms. A wound that is granulating and shrinking with no local or systemic signs is colonised, not infected, and antibiotics are not indicated; prescribing them selects resistance and causes side effects. Local infection would show covert or overt signs such as new pain, odour, friable granulation or delayed healing. Spreading and systemic infection need cellulitis or systemic features. Surgical debridement is not required for a healthy, healing bed.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 22, 'A 35-year-old Nigerian woman with dark skin has been bedbound in the intensive care unit for 4 days. Over her sacrum the skin is intact, but the area is warmer, firmer and more painful than the surrounding skin, with a slightly darker purplish hue. Redness is not visible. What is the most likely classification?', 'Moisture-associated skin damage', 'Stage 1 pressure injury or evolving deep tissue injury', 'Stage 2 pressure injury', 'Normal skin; no injury', 'Unstageable pressure injury', 'B', 'In darkly pigmented skin, non-blanchable erythema is often invisible. Localised warmth, induration, pain and a darker or purplish hue over a bony prominence indicate a stage 1 pressure injury, or, if the discolouration is deep maroon or purple, an evolving deep tissue injury. Stage 2 requires loss of epidermis. Unstageable implies an open wound covered by slough or eschar. Moisture-associated damage is superficial, diffuse and related to incontinence. Dismissing the findings as normal is the classic error.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 23, 'A 52-year-old woman has a leg ulcer with an ABPI of 0.45, rest pain at night relieved by hanging the leg over the bed, and a pale, punched-out ulcer on the shin. Which Fontaine stage applies, and what is the priority?', 'Stage IIa; supervised exercise therapy', 'Stage IIb; four-layer compression', 'Stage I; risk factor modification only', 'Stage III; sharp debridement and skin graft', 'Stage IV; urgent vascular assessment before wound surgery', 'E', 'Tissue loss (ulceration or gangrene) defines Fontaine stage IV, and an ABPI under 0.5 confirms severe ischaemia: this is chronic limb-threatening ischaemia. Compression is contraindicated, and debridement or grafting before inflow is improved usually enlarges the wound. Urgent vascular imaging and revascularisation come first. Stage III is rest pain without tissue loss. Stages I and II describe asymptomatic disease and claudication and are managed with exercise and risk factor control.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 24, 'A surgeon plans to close a 10 x 8 cm defect on the dorsum of the hand after debridement of a degloving injury. Extensor tendons are exposed and their paratenon has been stripped. Which reconstructive choice is most appropriate?', 'Split-thickness skin graft directly onto the tendons', 'Healing by secondary intention under moist dressings', 'Flap cover, for example a groin or reverse radial forearm flap', 'Primary closure under tension', 'Full-thickness skin graft from the groin', 'C', 'Tendon without paratenon, like bone without periosteum, is avascular and will not support a skin graft of any thickness, so a flap is required: a pedicled groin flap, reverse radial forearm flap or free flap. Secondary intention would leave the tendons exposed to desiccation and infection, and the resulting contraction would stiffen the hand. Primary closure under tension is impossible for a defect of this size and would cause edge necrosis.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000102', 25, 'A 60-year-old man with diabetes has a neuropathic plantar ulcer that has been treated with weekly dressings for 6 weeks. Its area has not changed. Offloading has been advised, but he continues to walk barefoot on his farm. Pulses are normal. What is the best interpretation and action?', 'The cause is uncorrected; offload and exclude osteomyelitis', 'The dressing is wrong; switch to a silver dressing', 'The ulcer is now chronic; refer for amputation', 'The ulcer is infected; give two weeks of oral antibiotics', 'The ulcer needs a split-thickness skin graft', 'A', 'A wound that has not shrunk by about 40–50% after 4 weeks of standard care is unlikely to heal, and the commonest reason in a neuropathic ulcer is continued pressure. The cause must be corrected with realistic offloading (a total contact cast or removable walker, or affordable alternatives), and failure to heal should prompt a search for osteomyelitis. Changing the dressing does not address pressure. Antibiotics need clinical infection, amputation is not indicated, and a graft on a weight-bearing ulcer that is not offloaded will fail.');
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
    VALUES ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', '7a1d0c4e-5b2f-4c3a-9e10-000000000100', cat, 'Clinical Phases of an Ulcer: Extension, Transition, Repair and Indolence', 'An ulcer is a break in the continuity of a covering epithelium (skin or mucous membrane) with progressive destruction of the surface tissue. It is never a fixed lesion. At any given dressing an ulcer is either spreading, cleaning itself up, healing, or stuck, and the floor, edge, discharge, base and surrounding skin tell the examining surgeon which of these is happening. The classical clinical teaching, handed down through the British and Indian clinical surgery texts and through the tropical surgery tradition of West Africa, recognises four clinical phases: the **phase of extension** (the spreading ulcer), the **phase of transition** (the ulcer that has stopped spreading and is cleaning), the **phase of repair** (the healing ulcer) and the **indolent phase** (the callous, chronic, non-healing ulcer).

These four phases are far more than examination vocabulary. Each one is the bedside expression of a particular state of the wound healing biology: uncontrolled inflammation with a high bacterial burden, the resolution of inflammation and the start of proliferation, active proliferation with contraction and epithelialisation, and a stalled wound held in chronic inflammation by an untreated cause, biofilm, fibrosis or malignant change. Recognising the phase therefore tells the surgeon whether the present treatment is working, whether to give or stop systemic antibiotics, whether to debride, which dressing to choose, when the bed is ready for a skin graft, and when to stop dressing and take a biopsy.

In Nigerian practice the question matters every day. Wards at the University of Nigeria Teaching Hospital (UNTH) carry traumatic ulcers treated for weeks with traditional applications before presentation, diabetic foot ulcers, sickle cell leg ulcers, pressure injuries in spinal cord injury patients, Buruli ulcers, tropical ulcers and Marjolin''s ulcers arising in old burn scars. The same ulcer can pass through all four phases during one admission, and it can slip backwards. Different parts of one large ulcer can be in different phases at the same moment.

This lecture covers the definitions, the epidemiology of chronic ulcers, the anatomy of an ulcer and the physiology of skin repair, the biology that underlies each clinical phase, each of the four phases in detail (features, causes, biological correlate and management), the dynamics of moving between phases, the systematic clinical examination, the classification systems that a resident must know alongside the phases, the investigations and how to interpret them, phase-directed management algorithms and operative principles, complications and prognosis, special patient groups, and the realities of practice where culture, histology and Doppler may be scarce. The guiding principle throughout is that the phase describes the state of the wound, while the cause decides its fate: no ulcer leaves the indolent phase until its cause has been found and dealt with.',
            'UNTH Department of Plastic Surgery', 1.0, 69, 'medium',
            ARRAY['all_levels', 'wound care']);
    INSERT INTO article_sections (article_id, section_type, section_order, title, content) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'introduction', 1, 'Overview', 'An ulcer is a break in the continuity of a covering epithelium (skin or mucous membrane) with progressive destruction of the surface tissue. It is never a fixed lesion. At any given dressing an ulcer is either spreading, cleaning itself up, healing, or stuck, and the floor, edge, discharge, base and surrounding skin tell the examining surgeon which of these is happening. The classical clinical teaching, handed down through the British and Indian clinical surgery texts and through the tropical surgery tradition of West Africa, recognises four clinical phases: the **phase of extension** (the spreading ulcer), the **phase of transition** (the ulcer that has stopped spreading and is cleaning), the **phase of repair** (the healing ulcer) and the **indolent phase** (the callous, chronic, non-healing ulcer).

These four phases are far more than examination vocabulary. Each one is the bedside expression of a particular state of the wound healing biology: uncontrolled inflammation with a high bacterial burden, the resolution of inflammation and the start of proliferation, active proliferation with contraction and epithelialisation, and a stalled wound held in chronic inflammation by an untreated cause, biofilm, fibrosis or malignant change. Recognising the phase therefore tells the surgeon whether the present treatment is working, whether to give or stop systemic antibiotics, whether to debride, which dressing to choose, when the bed is ready for a skin graft, and when to stop dressing and take a biopsy.

In Nigerian practice the question matters every day. Wards at the University of Nigeria Teaching Hospital (UNTH) carry traumatic ulcers treated for weeks with traditional applications before presentation, diabetic foot ulcers, sickle cell leg ulcers, pressure injuries in spinal cord injury patients, Buruli ulcers, tropical ulcers and Marjolin''s ulcers arising in old burn scars. The same ulcer can pass through all four phases during one admission, and it can slip backwards. Different parts of one large ulcer can be in different phases at the same moment.

This lecture covers the definitions, the epidemiology of chronic ulcers, the anatomy of an ulcer and the physiology of skin repair, the biology that underlies each clinical phase, each of the four phases in detail (features, causes, biological correlate and management), the dynamics of moving between phases, the systematic clinical examination, the classification systems that a resident must know alongside the phases, the investigations and how to interpret them, phase-directed management algorithms and operative principles, complications and prognosis, special patient groups, and the realities of practice where culture, histology and Doppler may be scarce. The guiding principle throughout is that the phase describes the state of the wound, while the cause decides its fate: no ulcer leaves the indolent phase until its cause has been found and dealt with.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'learning_objectives', 2, 'Learning objectives', '- Define an ulcer, a chronic wound and the four classical clinical phases, and describe the parts of an ulcer (margin, edge, floor, base, discharge, surrounding skin)
- Describe the characteristic floor, edge, discharge, base, surrounding skin, size trend and symptoms of the extension, transition, repair and indolent phases, and tabulate them for comparison
- Relate each clinical phase to the biological phases of wound healing and to the TIME framework of wound bed preparation
- Explain why ulcers become indolent and plan the steps that convert an indolent ulcer back into a healing wound, including biopsy for malignant change
- Examine an ulcer systematically, recognise the types of edge and floor and their causes, and measure the healing trajectory objectively
- Select and interpret investigations (culture, biopsy, imaging, ankle brachial pressure index, blood tests) appropriate to the phase and the suspected cause
- Construct a phase-directed management plan covering debridement, antibiotics, dressings, negative pressure wound therapy, skin grafting and flap cover
- Adapt the assessment and management of ulcers to children, the elderly, pregnant women and resource-limited settings'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 3, 'Definitions and the concept of clinical phases', 'Precise language is the foundation of the topic. Examiners expect a resident to define the terms before describing the phases.

### Core definitions

- **Ulcer:** a break in the continuity of the covering epithelium, skin or mucous membrane, with progressive destruction of the surface tissue. It differs from an erosion, which is loss of epithelium only, without breach of the basement membrane, and which heals without a scar.
- **Wound:** any disruption of the normal anatomical structure and function of tissue. All ulcers are wounds; not all wounds are ulcers.
- **Acute wound:** a wound that proceeds through an orderly and timely sequence of repair to restore anatomical and functional integrity.
- **Chronic (hard to heal) wound:** a wound that has failed to proceed through that orderly sequence, or has not achieved closure in the expected time. Many authorities use failure to heal by 4–6 weeks, or failure to reduce in area by about half over 4 weeks of appropriate care, as a working definition.
- **Sinus:** a blind track lined by granulation tissue leading from an epithelial surface into the tissues.
- **Fistula:** an abnormal communication between two epithelial surfaces.
- **Slough:** soft, moist, yellow or grey devitalised tissue made of fibrin, dead cells, leucocytes and bacteria.
- **Eschar:** dry, black or brown, leathery necrotic tissue.
- **Granulation tissue:** new connective tissue made of capillary loops, fibroblasts, macrophages and a provisional matrix; it gives the floor its red, granular appearance.

### What a clinical phase means

A clinical phase is a description of the **current behaviour** of an ulcer, judged from what can be seen and felt. It is not a diagnosis and it does not name the cause. A venous ulcer, a diabetic foot ulcer and a traumatic ulcer can each be in the extension, transition, repair or indolent phase.

The four phases are:

1. The phase of extension: the ulcer is enlarging; destruction exceeds repair.
2. The phase of transition: the ulcer has stopped enlarging; slough is separating and granulation is appearing; destruction and repair are roughly in balance.
3. The phase of repair: the ulcer is healing by granulation, contraction and epithelialisation; repair exceeds destruction.
4. The indolent phase: the ulcer is static over weeks or months, neither spreading nor healing.

Two qualifications must always be added in an examination answer. First, the phases are **not one-way**: infection, trauma, pressure or a failure of compression can push a healing ulcer back into extension. Second, the phases can **coexist**: the proximal half of a large ulcer may be granulating while the distal half is still sloughy, so the description should be zonal for large ulcers.

### Why the phase matters clinically

- It tells you whether the current treatment is working, objectively and at each dressing.
- It decides whether systemic antibiotics are needed (extension with spreading infection) or should be stopped (transition and repair).
- It decides the kind of debridement and the dressing (an exudate and slough problem in extension and transition, a moisture and protection problem in repair, an edge and base problem in the indolent phase).
- It tells you when a bed is ready for a skin graft (repair, with healthy bleeding granulation and no beta-haemolytic streptococci).
- It flags the ulcer that must be biopsied (indolent, long-standing, in a scar, or with a raised everted edge).
- It gives a common language for the team: nurses, residents and consultants can record the phase and the size at each dressing and see the trajectory.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 4, 'Epidemiology and burden of chronic ulcers', 'Chronic ulcers are common, costly and under-recorded everywhere. In high-income countries the dominant groups are venous leg ulcers, diabetic foot ulcers, pressure injuries and arterial ulcers, and they mainly affect older people. Large health-economic studies from the United Kingdom and the United States have shown that chronic wounds consume a substantial share of nursing time and health budgets, and that most of that cost is driven by wounds that do not heal, that is, by ulcers stuck in the indolent phase. Ageing populations, obesity and the rising prevalence of diabetes mean the burden is increasing.

### The pattern in Nigeria and West Africa

Reliable population-level prevalence figures for chronic ulcers in Nigeria are not available, and a resident should not quote invented numbers. What is well documented in hospital-based series from Nigerian and other West African centres is the **spectrum**, which is much wider than in temperate countries and much younger:

- **Traumatic ulcers** after road traffic injuries, farm injuries and burns, often presenting late after treatment with herbal pastes, hot fomentation or caustic applications, so that many arrive in the extension phase.
- **Diabetic foot ulcers**, which are a leading cause of diabetes-related admissions and major amputations in Nigerian teaching hospitals, frequently presenting with established infection and gangrene.
- **Sickle cell leg ulcers**. Nigeria has the largest number of people living with sickle cell disease of any country, and malleolar ulcers in these patients are notoriously slow and prone to recur, spending long periods in the indolent phase.
- **Pressure injuries** in patients with spinal cord injury, stroke and prolonged immobility, especially where turning schedules and pressure-redistributing mattresses are limited.
- **Specific tropical ulcers**: Buruli ulcer (Mycobacterium ulcerans, endemic in parts of southern Nigeria and much of West Africa), tropical phagedenic ulcer, leprosy plantar ulcers, cutaneous tuberculosis and the deep mycoses.
- **Malignant ulcers**: Marjolin''s ulcer (squamous cell carcinoma in old burn scars and chronic ulcers) is a well-recognised and comparatively frequent presentation in West African series, as is acral lentiginous melanoma of the sole, which may be mistaken for a benign indolent ulcer.
- **HIV-associated ulcers** and Kaposi sarcoma.

The practical lesson is that the indolent phase in a West African patient has a long differential diagnosis, and that late presentation means the extension phase with life-threatening infection is commonly the first phase seen.

### Risk factors that prolong each phase

| Factor | Phase it mainly prolongs | Mechanism |
|---|---|---|
| Delay in presentation, traditional applications | Extension | Necrosis, infection and chemical injury |
| Poorly controlled diabetes | Extension and indolent | Impaired neutrophil function, neuropathy, ischaemia |
| Sickle cell disease | Indolent | Vaso-occlusion, haemolysis, venous stasis, low nitric oxide |
| Peripheral arterial disease | Extension and indolent | Hypoxia, poor delivery of cells and antibiotics |
| Venous hypertension untreated | Indolent | Fibrin cuffs, leucocyte trapping, lipodermatosclerosis |
| Malnutrition and hypoalbuminaemia | Transition and repair | Inadequate protein for collagen and immunity |
| Anaemia | Repair | Reduced oxygen delivery |
| Corticosteroids, cytotoxics | Repair | Suppressed inflammation and collagen synthesis |
| Smoking | Repair | Vasoconstriction and carbon monoxide |
| HIV with low CD4 count | Extension | Impaired immunity |
| Repeated trauma, pressure, poor offloading | Indolent and relapse | Repeated tissue injury |'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 5, 'Anatomy of an ulcer and the physiology of skin', 'Every ulcer is described by the same six parts. Learning them precisely makes the description of each phase straightforward, because the phases differ part by part.

### The parts of an ulcer

- **Margin:** the line where normal skin ends and the ulcer begins. It can be regular or irregular, and its shape (circular, oval, serpiginous) is noted.
- **Edge:** the zone between the margin and the floor. Its form (sloping, punched out, undermined, rolled, everted, callous) is the single most useful diagnostic sign.
- **Floor:** the exposed surface that you see: slough, granulation, necrotic tissue, exposed tendon or bone.
- **Base:** the tissue on which the ulcer rests, assessed by palpation, not inspection: soft, indurated, mobile or fixed to deep structures such as periosteum.
- **Discharge:** amount, character (serous, purulent, sanguineous, seropurulent) and smell.
- **Surrounding skin:** colour, temperature, oedema, induration, pigmentation, scarring, maceration, sensation and the state of hair and nails.

### Skin layers and why depth matters

The skin consists of the epidermis, a stratified squamous keratinised epithelium with no blood vessels, resting on a basement membrane over the dermis. The dermis has a thin superficial papillary layer and a thick reticular layer of dense collagen, and contains the adnexal structures: hair follicles, sebaceous glands and sweat glands. The subcutaneous fat lies beneath, then deep fascia, muscle and bone.

Adnexal structures are lined by epithelium that can regenerate the epidermis. This is why a partial-thickness wound heals by epithelialisation from both the edge and the adnexal remnants within the floor, quickly and with little scarring, while a full-thickness ulcer has no adnexal reservoir and must heal from the edge only. Epithelium migrates only a limited distance across granulation tissue, so a large full-thickness ulcer that relies on edge migration alone may stall, which is a common route into the indolent phase.

The dermal blood supply comes from the subdermal plexus, fed by perforators from the underlying fascia and muscle. Granulation tissue depends on this plexus. Anything that damages it (ischaemia, scarring, radiation, repeated pressure) leaves a pale, poorly vascularised floor.

### Mechanisms of closure of an ulcer

An open ulcer closes by three overlapping processes:

1. Granulation: the defect fills with new vascular connective tissue.
2. Contraction: myofibroblasts in the granulation tissue pull the edges centripetally, reducing the area. Contraction can reduce a lax-skinned defect substantially and is maximal where the surrounding skin is mobile, such as the trunk and neck, and limited over the tibia and the scalp.
3. Epithelialisation: keratinocytes at the edge flatten, lose their attachments, migrate over the moist granulation surface, proliferate and stop when they meet (contact inhibition).

Contraction is useful in reducing area but is harmful across joints and on the face, where it produces contractures and ectropion. Uncontrolled contraction and excessive scar are the late price of leaving a large ulcer to heal secondarily rather than grafting it in the repair phase.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 6, 'The biology of healing behind the phases', 'Normal healing proceeds through four overlapping biological phases. The clinical phases of an ulcer map onto them, and the mapping is the explanation for every clinical sign.

### The four biological phases

| Biological phase | Timing in an acute wound | Key cells and events |
|---|---|---|
| Haemostasis | Minutes–hours | Platelets, fibrin clot, release of PDGF and TGF-beta |
| Inflammation | Day 1 to about day 4–6 | Neutrophils clear bacteria; macrophages clear debris and switch to a reparative role |
| Proliferation | About day 4 to week 3 | Fibroblasts, angiogenesis, granulation tissue, myofibroblast contraction, epithelialisation |
| Remodelling | Week 3 to 1–2 years | Type III collagen replaced by type I, cross-linking, scar maturation |

The macrophage is the pivotal cell. It orchestrates the transition from inflammation to proliferation by switching from a pro-inflammatory phenotype, which kills bacteria and breaks down debris, to a reparative phenotype that secretes growth factors for fibroblasts and new vessels. A wound that cannot make this switch is stuck in inflammation.

Scar strength recovers slowly: a mature scar reaches only about 70–80% of the tensile strength of unwounded skin.

### The biology of a chronic wound

Chronic wounds share a recognisable biological profile, described in the wound bed preparation literature:

- **Persistent inflammation:** excess neutrophils and pro-inflammatory cytokines (TNF-alpha, IL-1).
- **Excess proteases:** high levels of matrix metalloproteinases and neutrophil elastase degrade the new matrix and the growth factors and their receptors.
- **Senescent cells:** fibroblasts and keratinocytes in the chronic wound edge proliferate poorly and respond weakly to growth factors.
- **Biofilm:** communities of bacteria in a self-produced polymeric matrix, tolerant to antibiotics and antiseptics and to host defences, which sustain low-grade inflammation without florid signs.
- **Hypoxia:** from arterial disease, venous hypertension with fibrin cuffs, oedema or pressure.
- **A non-migratory edge:** keratinocytes at the edge of a chronic wound are hyperproliferative but fail to migrate, producing the heaped, callous rim of the indolent ulcer.

These features explain why an indolent ulcer does not heal under dressings alone, and why excision of its edge and base to fresh bleeding tissue converts it back into an acute wound.

### Mapping clinical to biological phases

| Clinical phase | Biological state | TIME problem that dominates |
|---|---|---|
| Extension | Uncontrolled inflammation; spreading infection or ongoing ischaemic necrosis | T (non-viable tissue) and I (infection) |
| Transition | Inflammation resolving; proliferation beginning | T (residual slough) and M (exudate) |
| Repair | Active proliferation, contraction, epithelialisation | M (moisture balance) and protection |
| Indolent | Stalled chronic inflammation, senescence, biofilm, fibrosis | E (non-advancing edge), plus untreated cause |

**TIME** (Schultz and colleagues, 2003) stands for Tissue (non-viable or deficient), Infection or Inflammation, Moisture imbalance and Edge of wound (non-advancing or undermined). Later extensions added R for repair and regeneration and S for social and patient factors (TIMERS). TIME is a framework for wound bed preparation; the clinical phases are a framework for describing behaviour. They are complementary, and in an examination answer it is good practice to use both.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 7, 'Phase 1: the phase of extension', 'In the phase of extension the ulcer is actively enlarging. Tissue destruction outpaces repair. The usual drivers are infection, continuing ischaemia, unrelieved pressure, ongoing trauma or chemical injury, an expanding malignancy or an active specific disease such as Buruli ulcer or pyoderma gangrenosum.

### Characteristic features of extension

- **Floor:** covered by yellow slough, debris and frequently black or grey necrotic tissue; no healthy granulation is visible.
- **Discharge:** copious, purulent, often foul-smelling; it may be blood-stained. A green-blue discharge with a sweetish smell suggests Pseudomonas; a putrid smell suggests anaerobes.
- **Edge:** inflamed, red, oedematous, irregular and ragged; it may be undermined where infection tracks beneath the skin.
- **Base:** indurated by inflammatory oedema.
- **Surrounding skin:** red, hot, swollen and tender (cellulitis); the zone of erythema may be advancing between examinations, sometimes with lymphangitic streaks.
- **Size:** increasing between visits; satellite areas of breakdown may appear.
- **Symptoms and signs:** pain and tenderness; tender enlarged regional lymph nodes; fever, tachycardia and malaise when infection is spreading. Crepitus, rapidly spreading dusky skin, pain out of proportion and bullae signal necrotising soft tissue infection, a surgical emergency.

### Causes and the biology of extension

The biological state is a prolonged, uncontrolled inflammatory phase. In infective extension, the bacterial burden has crossed from colonisation to local and then spreading infection on the infection continuum. Neutrophils, bacterial toxins and proteases destroy tissue faster than macrophages and fibroblasts can rebuild.

Non-infective drivers of extension must be recognised, because antibiotics will not stop them:

- Critical limb ischaemia: dry or wet gangrene extends as perfusion fails.
- Pressure: an unrelieved sacral or heel pressure injury deepens and widens.
- Pyoderma gangrenosum: a rapidly enlarging, very painful ulcer with a violaceous undermined edge, worsened by debridement (pathergy).
- Buruli ulcer: extension driven by the toxin mycolactone, often painless and with little systemic upset despite wide undermining. WHO now recommends 8 weeks of oral rifampicin with clarithromycin, which replaced the older rifampicin and streptomycin regimen; surgery is reserved for debridement and cover of large lesions after antimicrobial therapy has started.
- Tropical (phagedenic) ulcer: a rapidly spreading, painful, sloughy ulcer of the lower leg in poorly nourished people, with a mixed infection including fusiform bacilli and anaerobes; it responds to debridement, penicillin or metronidazole and nutritional support, but may become indolent and, years later, undergo malignant change.
- Malignancy: a squamous cell carcinoma or melanoma enlarges steadily.
- Vasculitis and calciphylaxis.
- Self-inflicted injury (dermatitis artefacta).

### Management in the extension phase

The aims are to stop the spread, save life and limb, and turn the ulcer into the transition phase.

1. Assess for sepsis and for necrotising infection; resuscitate and take blood cultures where the patient is systemically unwell.
2. Take a deep tissue specimen (or a properly taken swab by the Levine technique after cleansing) for culture before antibiotics, and send tissue for histology if the ulcer is atypical.
3. Start empirical systemic antibiotics when infection is spreading (cellulitis, lymphangitis, systemic features), then narrow them according to culture. Choose by local guidance and the likely organisms; a typical adult regimen for non-severe cellulitis is flucloxacillin 500 mg–1 g orally 6-hourly, with intravenous therapy and broader cover (for example amoxicillin-clavulanate or a cephalosporin plus metronidazole) for severe, diabetic or polymicrobial infection. Guidelines differ, and local antibiograms should decide.
4. Perform surgical (sharp) debridement of necrotic tissue and slough, deroofing undermined areas and draining pus; in necrotising infection this is radical and urgent, with a planned second look.
5. Rest and elevate the limb; offload pressure areas; splint where necessary.
6. Treat the cause: control blood glucose, assess perfusion and refer for revascularisation if ischaemic, stop caustic applications, treat sickle crisis or anaemia.
7. Choose absorbent, antimicrobial dressings changed often enough to control exudate (for example alginate or foam with silver or iodine, or honey); avoid occlusive dressings over uncontrolled infection.
8. Mark the edge of cellulitis and measure the ulcer so spread can be judged objectively at each review.

A pitfall is to treat a non-infective extension (pyoderma gangrenosum, vasculitis, ischaemia, malignancy) with repeated courses of antibiotics and debridement. When extension continues despite adequate antibiotics and drainage, reconsider the diagnosis and take a biopsy.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 8, 'Phase 2: the phase of transition', 'The phase of transition is the turning point. The ulcer has stopped spreading and is beginning to clean itself. Destruction and repair are roughly in balance, and the treatment has started to work. It is a short phase in a well-managed acute ulcer and a long one in an ulcer whose cause has only partly been treated.

### Characteristic features of transition

- **Floor:** slough is separating and lifting off at its margins; islands of red granulation tissue appear between residual patches of slough.
- **Discharge:** decreasing in amount and changing from purulent to seropurulent or serous; the smell diminishes.
- **Edge:** inflammation is subsiding; the edge becomes better defined and less oedematous; undermining begins to adhere.
- **Base:** induration is softening.
- **Surrounding skin:** erythema, warmth and swelling are resolving; tenderness is reduced; the marked line of cellulitis is receding.
- **Size:** static; the ulcer is no longer enlarging, though the area may briefly appear larger once necrotic tissue is removed.
- **Symptoms:** pain is easing, fever has settled, and nodes are less tender.

### Biology of transition

Transition corresponds to the end of the inflammatory phase and the beginning of the proliferative phase. Bacterial load has been brought below the level that drives tissue destruction, neutrophil influx falls, and macrophages switch towards their reparative phenotype. Autolytic and enzymatic separation of slough proceeds at the interface between dead and living tissue, which is why slough lifts at its margins first. Capillary buds and fibroblasts appear in the cleaned areas and form the first islands of granulation.

On the TIME framework, transition is the stage of continuing T (residual non-viable tissue) and M (moisture and exudate), with infection largely controlled. The task is wound bed preparation: completing the debridement and creating a clean, moist, granulating bed.

### Management in the transition phase

- Continue cleansing with saline or clean potable water and remove remaining slough. Sharp debridement is fastest; autolytic debridement with hydrogels or hydrocolloids, and enzymatic or larval debridement where available, are alternatives for patients unfit for repeated procedures.
- Reassess systemic antibiotics: once cellulitis and systemic signs have resolved, systemic antibiotics can usually be stopped. Colonisation and the presence of organisms on a swab are not indications to continue them.
- Match the dressing to the falling exudate: move from highly absorbent dressings to foam or hydrocolloid as exudate falls.
- Avoid cytotoxic antiseptics on new granulation; if an antiseptic is needed for residual surface bioburden, use it for a defined period and review.
- Correct nutrition: check albumin, haemoglobin and micronutrient intake, and give protein and energy supplements where intake is poor.
- Continue to treat the cause: start compression once arterial disease has been excluded in venous ulcers, continue offloading in diabetic and pressure ulcers.
- Consider negative pressure wound therapy for large, deep or exudative ulcers once necrotic tissue has been removed and there is no untreated osteomyelitis or malignancy in the bed.
- Plan definitive closure: decide whether the ulcer will be grafted, flapped or allowed to heal secondarily, and prepare the patient (consent, blood, donor site) so that surgery happens as soon as the bed enters the repair phase.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 9, 'Phase 3: the phase of repair', 'In the phase of repair the ulcer is actively healing by granulation, contraction and epithelialisation. Repair now exceeds destruction. This is the phase in which a skin graft takes best, and the phase that must be protected from complacency, trauma and infection.

### Characteristic features of repair

- **Floor:** healthy granulation tissue: bright (beefy) red, moist, finely granular like velvet, flat or slightly concave, and bleeding readily on light touch.
- **Discharge:** scanty and serous (or serosanguineous).
- **Edge:** sloping and gently inclined, with three visible coloured zones of advancing epithelium.
- **Base:** soft and mobile, without induration.
- **Surrounding skin:** normal colour and temperature, not tender, not oedematous.
- **Size:** decreasing at each measurement; wound contraction is visible as puckering of the surrounding skin.
- **Symptoms:** little or no pain; the patient is systemically well.

### The three zones of a healing edge

| Zone | Position | Colour | What it represents |
|---|---|---|---|
| Outer | Next to normal skin | White | Fibrosis and maturing epithelium, the early scar |
| Middle | Between the two | Blue (bluish-purple) | Thin, translucent new epithelium through which vessels show |
| Inner | Next to the floor | Red | Healthy granulation tissue |

Described from outside in, the order is **white, blue, red**. The blue zone is the clinical proof that keratinocytes are migrating across the floor. Its presence around the whole circumference is the most reassuring sign in wound care; its absence on a static ulcer means the edge has stopped advancing.

### Healthy and unhealthy granulation

| Feature | Healthy granulation | Unhealthy granulation |
|---|---|---|
| Colour | Bright red, pink | Pale, dusky, dark red or grey |
| Surface | Fine, granular, moist | Smooth and glassy, or friable and exuberant |
| Bleeding on touch | Bleeds readily | Does not bleed (ischaemic) or bleeds profusely and is friable (infected or malignant) |
| Level | Flush with or below skin | Heaped above skin (hypergranulation) |
| Discharge | Scanty serous | Purulent or copious |
| Smell | None | Offensive |
| Edge | Advancing blue zone | Static, rolled or callous |

Hypergranulation (overgranulation) above the level of the skin prevents epithelium migrating over it. Causes include excess moisture, friction, occlusive dressings and low-grade infection. It is treated by correcting moisture, applying light pressure with a foam dressing, a short course of topical corticosteroid, or silver nitrate cautery, and by excluding malignancy if it persists or bleeds.

### Management in the repair phase

- Protect: handle the floor gently, use non-adherent contact layers (paraffin gauze, silicone mesh) under secondary absorbent dressings, and change dressings no more often than needed.
- Keep moist: a moist wound epithelialises faster than a dry one; avoid letting the dressing dry out and avoid cytotoxic agents such as strong hypochlorite, hydrogen peroxide or undiluted povidone-iodine on granulation.
- Stop systemic antibiotics if they are still running without a clear indication.
- Maintain the cause-specific treatment: compression for venous ulcers, offloading for neuropathic and pressure ulcers, glycaemic control, nutritional support.
- Close large ulcers surgically: an ulcer larger than a few centimetres, or one over a joint or on the face, should be grafted once the bed is healthy rather than left to heal over months with contracture. Split-thickness skin graft (often meshed on the limbs) is the workhorse. Flaps are needed where bone without periosteum, tendon without paratenon, cartilage without perichondrium, exposed joints, vessels, nerves or implants are in the floor.
- Before grafting, confirm the bed: healthy bleeding granulation, minimal exudate, and no beta-haemolytic streptococci on culture. A quantitative count above about 10 to the power of 5 organisms per gram of tissue predicts graft failure, while beta-haemolytic streptococci (Streptococcus pyogenes) cause graft loss at any count, because their fibrinolysins and streptokinase dissolve the fibrin that anchors the graft.
- Remodelling begins once closed: protect new epithelium from shear, moisturise, use pressure garments for burns and silicone for hypertrophic tendency, and prevent recurrence.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 10, 'Phase 4: the indolent phase', 'The indolent (callous, chronic) ulcer is stuck. It shows no tendency to heal and no tendency to spread, often for months or years. It is the most important phase in practice, because it is where most of the cost, suffering and missed diagnoses lie, and because no dressing alone will move it.

### Characteristic features of indolence

- **Floor:** pale, flat, smooth and glassy granulation, or no granulation at all; pale pink or white fibrous tissue, sometimes a thin adherent layer of slough; the floor does not bleed when touched.
- **Discharge:** scanty, serous or absent.
- **Edge:** thick, raised, hard (callous) and indurated, a heaped rim of fibrous tissue and hyperkeratotic epithelium that cannot migrate across the floor; there is no blue zone.
- **Base:** indurated and often fixed to underlying structures, for example to the periosteum of the subcutaneous surface of the tibia, which may show periostitis on radiographs.
- **Surrounding skin:** fibrotic, thickened, pigmented and often scaly; in venous disease there is lipodermatosclerosis, haemosiderin staining, atrophie blanche and varicose eczema; in sickle cell disease there is scarring and hyperpigmentation around the malleoli.
- **Size:** static over weeks or months; measurements do not change.
- **Symptoms:** usually painless, although venous and sickle cell ulcers can be persistently painful.

### Why an ulcer becomes indolent

- **The cause has not been treated:** venous hypertension without compression, ischaemia without revascularisation, pressure without offloading, neuropathy without protective footwear.
- **Repeated trauma or friction**, including tight bandages and scratching.
- **Persistent infection or biofilm**, including underlying osteomyelitis.
- **A poorly vascularised, fibrotic base**: old scar tissue, previous radiotherapy, chronic lymphoedema.
- **Systemic factors**: malnutrition, anaemia, diabetes, sickle cell disease, renal failure, corticosteroids and immunosuppression, smoking.
- **Inappropriate care**: dressings that are allowed to dry out, repeated use of cytotoxic agents, traditional caustic applications.
- **Specific disease not yet diagnosed**: tuberculosis, Buruli ulcer, leprosy, deep mycosis, leishmaniasis, pyoderma gangrenosum.
- **Malignant change**: Marjolin''s ulcer.

### Marjolin''s ulcer and the indolent ulcer

Marjolin''s ulcer is a malignant ulcer, most often well-differentiated squamous cell carcinoma, arising in a chronic ulcer, an old burn scar, an osteomyelitis sinus or other chronic scar. It is named after Jean-Nicolas Marjolin, who described ulceration arising in scars in 1828; he did not recognise its malignant nature, which was established later in the nineteenth century, and the eponym itself was popularised by Da Costa in the early twentieth century. Classically the latent period is long, commonly decades in burn scars, and the tumour behaves aggressively with a significant risk of regional nodal spread.

Features that should prompt biopsy of any indolent ulcer:

- Long duration, especially in a scar or over an old osteomyelitis sinus
- Change in behaviour: new pain, bleeding, increase in size or discharge
- Raised, everted or rolled edge
- Exuberant, friable, cauliflower granulation or a floor that bleeds very easily
- Foul blood-stained discharge
- Enlarged, hard regional lymph nodes

Biopsy should be incisional, taken from the edge including adjacent normal skin, and from several sites in a large ulcer because malignant change can be focal. Management of confirmed carcinoma is wide local excision with histologically clear margins (margins of about 2–4 cm are commonly advised, though there is no trial evidence for a single figure), or amputation when bone or joint is invaded or excision is not reconstructable, with assessment and treatment of the regional nodes, and reconstruction by graft or flap.

### Restarting healing: converting chronic to acute

1. Re-establish the diagnosis: review the history and the ulcer, and investigate the cause (perfusion, venous system, glucose, haemoglobin genotype, specific infections).
2. Biopsy the ulcer when it is long-standing, in a scar, atypical or behaving differently, and before any major reconstruction.
3. Treat the cause: compression, revascularisation, offloading, glycaemic control, nutrition, transfusion or hydroxyurea in sickle cell disease where indicated, treatment of osteomyelitis.
4. Excise the callous edge and the fibrotic base down to bleeding tissue. This removes senescent cells, biofilm and fibrosis and converts the chronic wound into an acute wound that can progress through the normal phases.
5. Prepare and close: apply a split-thickness skin graft (often meshed) on a healthy bed, use negative pressure wound therapy to prepare the bed or to secure the graft, and use a local or free flap where vital structures are exposed or the base is unsuitable for a graft.
6. Prevent recurrence: lifelong compression hosiery after venous ulcers, protective footwear and foot care in diabetes and leprosy, skin care and pressure-area education, and regular follow-up.

On the TIME framework the indolent ulcer is principally an E problem (the edge does not advance), driven by T (non-viable fibrous tissue) and I (biofilm), on a background of an untreated cause.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 11, 'The four phases compared and their dynamics', '| Feature | Extension | Transition | Repair | Indolent |
|---|---|---|---|---|
| Floor | Slough, necrosis, no granulation | Slough separating, islands of granulation | Red, moist granulation that bleeds on touch | Pale, glassy or fibrous; does not bleed |
| Discharge | Copious, purulent, foul | Decreasing, seropurulent | Scanty, serous | Scanty or none |
| Edge | Inflamed, oedematous, irregular, may be undermined | Settling, becoming defined | Sloping, white, blue and red zones | Thick, raised, hard, callous |
| Base | Indurated (inflammatory) | Softening | Soft, mobile | Indurated, fibrotic, may be fixed |
| Surrounding skin | Red, hot, swollen, tender | Inflammation resolving | Normal | Fibrotic, pigmented, scaly |
| Size trend | Increasing | Static | Decreasing | Static for weeks or months |
| Pain | Marked | Easing | Minimal | Usually painless |
| Lymph nodes | Tender, enlarged | Settling | Normal | Normal, unless malignant change |
| Biology | Uncontrolled inflammation | Inflammation ending | Proliferation | Stalled chronic inflammation |
| Key action | Antibiotics if spreading, debride, drain | Complete debridement, prepare bed | Protect, then graft | Biopsy, treat cause, excise edge and base |

### Phases move in both directions

- **Forwards:** extension to transition to repair is the expected path with good care, and repair ends in closure and remodelling.
- **Backwards:** a healing ulcer that suddenly becomes painful, wetter, more offensive and larger has slipped back into extension. Look for infection (especially beta-haemolytic streptococci), trauma, renewed pressure, a failure of compression or offloading, or a decline in glycaemic control.
- **Sideways into indolence:** an ulcer that has cleaned (transition) but whose cause has not been treated drifts into the indolent phase instead of repairing.
- **Out of indolence:** surgical excision of the edge and base deliberately converts the ulcer into an acute wound, which then passes through repair.
- **Malignant change** can arise at any time in a chronic ulcer; a previously indolent ulcer that begins to extend without infection must be biopsied.

### Measuring the healing trajectory

Size trend is the most objective marker of the phase, so measure at every review.

- Record the longest length and the greatest width perpendicular to it, and the depth with a sterile probe; length multiplied by width overestimates the true area but is reproducible if the same method is used.
- Trace the outline on a sterile transparent film, or photograph the ulcer with a ruler in the field at a fixed distance and angle.
- Record undermining and tracking by the clock-face method.
- Calculate the percentage reduction in area. In diabetic foot ulcers, a reduction in area of about half over the first 4 weeks of good care was shown by Sheehan and colleagues to predict healing at 12 weeks, and similar early area change has been used as a surrogate end point in venous ulcers. An ulcer that has not reduced by this much after 4 weeks of appropriate treatment should be reassessed: is the cause treated, is there infection or osteomyelitis, could it be malignant?
- Structured scoring tools such as the Bates-Jensen Wound Assessment Tool or the PUSH tool for pressure ulcers can make serial documentation consistent.

### Documenting the phase at each dressing

A useful dressing-chart entry contains: date, site, dimensions (length, width, depth), undermining, the floor (percentage granulation, slough and necrosis), the edge (including the presence of a blue zone), the discharge (amount, type, smell), the surrounding skin, pain score, the clinical phase, and the plan. When this is done consistently, the phase trend becomes obvious to anyone reading the notes, and stalled healing is spotted within weeks rather than months.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 12, 'Clinical examination of an ulcer', 'The examination follows the traditional sequence of history, inspection, palpation, examination of the regional lymph nodes and of the vascular and nervous supply of the area, and a general examination. The phase is the conclusion drawn from the local examination; the cause comes from the whole examination.

### History

- Duration, mode of onset (trauma, blister, spontaneous, in a scar) and progress (spreading, static, healing, recurrent)
- Pain: severity, rest pain, relief with dependency (arterial) or elevation (venous)
- Discharge, bleeding, smell
- Previous treatment: dressings, antibiotics, traditional applications, previous grafts
- Systemic symptoms: fever, weight loss, cough, night sweats
- Comorbidities: diabetes, sickle cell disease, HIV, renal failure, varicose veins, deep vein thrombosis, peripheral arterial disease, leprosy, spinal cord injury
- Drugs: corticosteroids, cytotoxics, hydroxyurea (which itself is associated with leg ulcers in some patients)
- Occupation, residence near water (Buruli ulcer), smoking, mobility and social circumstances

### Inspection and palpation

**Inspection:** number, site, size (measured), shape, margin, edge, floor, discharge and surrounding skin.

**Palpation:**
- Tenderness and temperature of the ulcer and surrounding skin
- The edge: induration (a hard edge suggests callosity or malignancy)
- The base: induration, mobility and fixity to deep structures
- Bleeding on touch: healthy granulation bleeds; pale ischaemic floor does not; malignant tissue is friable
- Depth with a sterile blunt probe: a probe that reaches hard gritty bone (probe to bone test) in a diabetic foot ulcer strongly suggests osteomyelitis
- Surrounding oedema (pitting or non-pitting) and sensation

**Then examine:** regional lymph nodes, arterial pulses and the ankle brachial pressure index, the venous system (varicosities, signs of chronic venous insufficiency), sensation (10 g monofilament, vibration), nearby joints for movement and contracture, and a full general examination.

### Types of edge and their causes

| Edge | Appearance | Typical causes |
|---|---|---|
| Sloping | Gently inclined, often with blue-white advancing epithelium | Healing ulcers, venous and traumatic ulcers |
| Punched out | Vertical, sharply cut, as if by a punch | Syphilitic gumma, arterial and neuropathic (trophic) ulcers, leprosy |
| Undermined | Overhangs the floor; a probe passes under the skin | Tuberculous, Buruli and pressure ulcers; pyoderma gangrenosum |
| Raised and rolled (beaded) | Smooth, pearly, rolled, with telangiectasia | Basal cell carcinoma |
| Raised and everted | Heaped up and turned outward | Squamous cell carcinoma, Marjolin''s ulcer, other malignant ulcers |
| Thick and callous | Hard, heaped fibrous rim | Indolent ulcers, chronic tropical, sickle cell and neuropathic ulcers |

### Floor and discharge clues

| Finding | Suggests |
|---|---|
| Red granulation that bleeds on touch | Repair phase |
| Pale, flat, glassy granulation | Indolent or ischaemic ulcer |
| Yellow slough with pus | Extension or early transition |
| Wash-leather slough | Syphilitic gumma |
| Cotton-wool white necrotic slough with wide undermining | Buruli ulcer |
| Caseous material, thin watery discharge | Tuberculous ulcer |
| Grains in the discharge | Mycetoma |
| Black eschar | Ischaemia or full-thickness necrosis |
| Exposed bone, tendon or joint | Deep ulcer; exclude osteomyelitis and septic arthritis |
| Cauliflower, friable tissue | Malignancy |
| Green-blue discharge, sweet smell | Pseudomonas aeruginosa |
| Blood-stained foul discharge | Malignancy or mixed anaerobic infection |

### Common leg and foot ulcers compared

The phase tells you how the ulcer is behaving; this comparison helps name the cause, which decides whether it can leave the indolent phase.

| Feature | Venous | Arterial | Neuropathic | Sickle cell |
|---|---|---|---|---|
| Typical site | Gaiter area, above the medial malleolus | Toes, heel, pressure points, shin | Plantar pressure points, metatarsal heads | Around the malleoli, often lateral |
| Edge | Sloping, irregular | Punched out | Punched out, surrounded by callus | Thick, often callous |
| Floor | Granulation or slough, often moist | Pale, little granulation, may expose tendon | Often healthy granulation once callus removed | Pale or sloughy, slow to granulate |
| Discharge | Moderate to heavy | Scanty | Variable | Variable |
| Pain | Aching, eased by elevation | Severe, rest pain eased by dependency | Painless | Often severe |
| Surrounding skin | Haemosiderin, eczema, lipodermatosclerosis | Shiny, hairless, cold | Warm, dry, sensory loss | Scarred, hyperpigmented |
| Pulses and ABPI | Pulses present, ABPI normal | Pulses absent, ABPI low | Pulses often present; ABPI may be falsely high | Usually normal |
| Key treatment of cause | Compression, superficial venous surgery | Revascularisation | Offloading, glucose control, footwear | Treat anaemia and disease activity, compression if venous component, rest |

Mixed ulcers are common in the elderly, and a diabetic patient may have neuropathy and ischaemia together (neuroischaemic ulcer).'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 13, 'Classification systems used alongside the phases', 'The four clinical phases describe behaviour. A complete answer adds the classification relevant to the cause and to infection, because these guide prognosis and treatment. The following systems are those most often tested.

### The wound infection continuum

The International Wound Infection Institute describes a continuum of increasing microbial burden:

| Stage | Description | Usual phase | Action |
|---|---|---|---|
| Contamination | Organisms present but not multiplying | Any | Routine cleansing |
| Colonisation | Multiplying organisms, no host reaction | Any | Routine care; no antibiotics |
| Local (covert) infection | Subtle signs: delayed healing, friable granulation, increased exudate, odour, pocketing | Transition or indolent | Antiseptic dressings, debridement |
| Local (overt) infection | Classical local signs: erythema, warmth, swelling, pain, pus | Extension | Topical antiseptics, often systemic antibiotics |
| Spreading infection | Extending cellulitis, lymphangitis, crepitus | Extension | Systemic antibiotics, debridement |
| Systemic infection | Sepsis, organ dysfunction | Extension | Resuscitation, intravenous antibiotics, urgent surgery |

Biofilm is present across much of this continuum and is particularly relevant in the indolent phase.

### Diabetic foot ulcer classifications

**Wagner classification:**

| Grade | Description |
|---|---|
| 0 | Intact skin, foot at risk (deformity, callus) |
| 1 | Superficial ulcer |
| 2 | Deep ulcer to tendon, capsule or bone, without abscess or osteomyelitis |
| 3 | Deep ulcer with abscess, osteomyelitis or joint sepsis |
| 4 | Localised gangrene (forefoot or heel) |
| 5 | Gangrene of the whole foot |

The **University of Texas classification** grades depth (0 to III: pre- or post-ulcerative site, superficial, to tendon or capsule, to bone or joint) and stages each grade as clean (A), infected (B), ischaemic (C) or both infected and ischaemic (D); stage and grade together predict amputation risk better than depth alone. The **IWGDF/IDSA infection classification** grades infection as uninfected, mild, moderate or severe, with the addition of osteomyelitis; this drives the decision to admit and to use intravenous antibiotics. The SINBAD and WIfI (wound, ischaemia, foot infection) systems are also widely used, the latter particularly by vascular surgeons.

### Pressure injury and venous classifications

**NPIAP/EPUAP pressure injury staging:**

| Stage | Description |
|---|---|
| Stage 1 | Intact skin with non-blanchable erythema (may look different in darkly pigmented skin) |
| Stage 2 | Partial-thickness loss with exposed dermis |
| Stage 3 | Full-thickness skin loss; fat visible; no exposed fascia, muscle, tendon or bone |
| Stage 4 | Full-thickness loss with exposed fascia, muscle, tendon, ligament, cartilage or bone |
| Unstageable | Full-thickness loss obscured by slough or eschar |
| Deep tissue injury | Persistent non-blanchable deep red, maroon or purple discolouration |

In darkly pigmented skin, early pressure injury is easily missed by looking for redness; feel for warmth, induration, bogginess and pain, and compare with surrounding skin.

**CEAP clinical classes** for chronic venous disease run from C0 (no visible signs) through C1 (telangiectasia), C2 (varicose veins), C3 (oedema), C4 (skin changes such as pigmentation, eczema and lipodermatosclerosis), C5 (healed venous ulcer) to C6 (active venous ulcer). An active venous ulcer in any of the four clinical phases is C6.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 14, 'Investigations and their interpretation', 'Investigations are directed by the phase and the suspected cause. In the extension phase they are aimed at the infection and the patient''s physiology; in the indolent phase they are aimed at finding why healing has stopped, including malignancy.

### Blood tests

| Test | What it shows | Interpretation |
|---|---|---|
| Full blood count | Anaemia, leucocytosis | Leucocytosis supports spreading infection; anaemia impairs repair |
| ESR and CRP | Inflammation | Very high ESR in a diabetic foot ulcer raises suspicion of osteomyelitis; falling CRP tracks control of infection |
| Random glucose, HbA1c | Glycaemic control | Poor control prolongs extension and impairs repair |
| Haemoglobin electrophoresis or genotype | Sickle cell disease | Essential in any young patient with a malleolar ulcer |
| Serum albumin, prealbumin | Nutrition (also falls in inflammation) | Low values are associated with poor healing; interpret with intake and CRP |
| Urea, electrolytes, creatinine | Renal function | Guides antibiotic doses and fluid management |
| HIV serology | Immune status | Atypical or extensive ulcers, Kaposi sarcoma |
| Blood cultures | Bacteraemia | When the patient is febrile or septic |
| Syphilis serology | Gumma | Punched-out ulcer with wash-leather slough |

### Microbiology

- **Swabs** should be taken only when there are clinical signs of infection, after cleansing the surface and removing slough. The Levine technique (rotating the swab over a 1 cm square of viable tissue with enough pressure to express fluid) gives a more representative sample than a surface swab of pus.
- **Tissue specimens** taken at debridement from the deep, viable part of the wound are more reliable than swabs, and bone specimens are the reference standard for osteomyelitis.
- **Quantitative culture**, where available, helps decide graft timing: more than about 10 to the power of 5 organisms per gram, or any beta-haemolytic streptococcus, predicts graft loss.
- **Specific tests**: Ziehl-Neelsen stain, mycobacterial culture and GeneXpert for tuberculosis; IS2404 PCR for Buruli ulcer; fungal stains and culture for mycetoma and deep mycoses; slit-skin smear for leprosy.

A positive swab in an ulcer without clinical signs of infection reflects colonisation and is not an indication for systemic antibiotics.

### Biopsy and histology

Biopsy is indicated for an indolent ulcer of long duration, an ulcer in a scar, an ulcer with a raised, rolled or everted edge, exuberant or friable granulation, an ulcer that fails to respond to appropriate treatment, an atypical site or appearance, and before major reconstruction.

Take an incisional wedge from the edge, including the margin of adjacent normal skin and the floor, and take several samples from different parts of a large ulcer. Send tissue for histology and, when indicated, for culture. Histology can confirm squamous or basal cell carcinoma, melanoma, Kaposi sarcoma, granulomatous inflammation (tuberculosis, leprosy, deep mycosis), vasculitis and the neutrophilic infiltrate of pyoderma gangrenosum (a diagnosis of exclusion).

### Imaging and vascular assessment

- **Plain radiographs:** periosteal reaction, cortical erosion and sequestrum (osteomyelitis), gas in soft tissue (necrotising infection), foreign bodies, Charcot changes, and periostitis beneath indolent tibial ulcers. Early osteomyelitis may not be visible for 2–3 weeks.
- **MRI:** the most accurate widely used imaging for osteomyelitis and deep abscess.
- **Ultrasound:** collections, foreign bodies, and duplex study of the venous system (reflux, deep vein obstruction) and the arteries.
- **Ankle brachial pressure index (ABPI):** the ratio of ankle to brachial systolic pressure measured with a hand-held Doppler.

| ABPI | Interpretation | Implication for compression |
|---|---|---|
| Above 1.3 | Incompressible, calcified vessels (diabetes, renal failure) | Unreliable; use toe pressures or duplex |
| 0.9–1.3 | Normal | Full compression safe if venous |
| 0.8–0.9 | Mild arterial disease | Full compression usually safe |
| 0.5–0.8 | Moderate arterial disease (mixed ulcer) | Reduced compression under specialist supervision |
| Below 0.5 | Severe arterial disease | Compression contraindicated; refer for revascularisation |

Thresholds vary slightly between guidelines; the principle is that arterial disease must be excluded before compression. **Toe pressures and transcutaneous oxygen** measurements help where vessels are calcified, and angiography (CT or catheter) plans revascularisation.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 15, 'Phase-directed management and operative principles', 'Management has three layers that run in parallel: treat the patient (resuscitation, nutrition, comorbidity), treat the cause, and treat the wound according to its phase. The wound layer is where the phases guide every decision.

### A step-by-step algorithm

1. Assess the patient: sepsis, comorbidities, nutrition, pain, mobility and social circumstances.
2. Assess the ulcer fully and record its phase, size and features.
3. Establish the cause: perfusion, venous system, glucose, haemoglobin genotype, sensation, pressure history, specific infections and, when indicated, biopsy.
4. If in extension: treat sepsis, take deep cultures, give systemic antibiotics if infection is spreading, debride and drain urgently, offload and elevate.
5. If in transition: complete debridement, stop unnecessary antibiotics, manage exudate, correct nutrition, start cause-specific treatment such as compression, and plan closure.
6. If in repair: protect the bed, keep it moist, maintain cause-specific treatment, and graft or flap large or functionally important ulcers once the bed is ready.
7. If indolent: re-examine the diagnosis, biopsy, treat the cause, excise the callous edge and fibrotic base, and close with graft or flap.
8. Reassess the trajectory every 2–4 weeks; an ulcer that is not shrinking by about half over 4 weeks of good care goes back to step 3.
9. After closure: remodelling care and prevention of recurrence.

### Dressings by phase

| Phase | Wound need | Suitable dressings | Avoid |
|---|---|---|---|
| Extension | Absorb heavy exudate, reduce bioburden, frequent inspection | Alginate, hydrofibre or foam; silver, iodine (cadexomer) or medical-grade honey; saline or dilute antiseptic packs | Occlusive dressings over uncontrolled infection |
| Transition | Debride remaining slough, manage falling exudate | Hydrogel or hydrocolloid for autolysis; foam; NPWT when necrosis removed | Prolonged antiseptics on new granulation |
| Repair | Moist, protected bed | Non-adherent contact layer with foam or gauze; hydrocolloid for small shallow ulcers | Drying out, cytotoxic agents, traumatic dressing removal |
| Indolent | Correct the cause and the edge | Dressings only support; surgery and cause correction move the ulcer | Expecting a dressing alone to heal it |

No single dressing has been shown to be best for all ulcers. In resource-limited settings, saline-moistened gauze changed regularly, honey and simple non-adherent layers are acceptable when used thoughtfully.

### Debridement and negative pressure therapy

**Debridement** removes non-viable tissue, biofilm and senescent cells. The methods are:

- Surgical or sharp debridement: fastest and most complete; essential in necrotising infection and extensive necrosis; performed to bleeding tissue except where ischaemia means the limb must be revascularised first.
- Autolytic: the body''s own enzymes under a moist dressing (hydrogel, hydrocolloid); slow but selective and painless.
- Enzymatic: topical proteolytic preparations, where available.
- Mechanical: wet-to-dry gauze, irrigation; non-selective and painful.
- Biological: sterile larvae (maggot therapy) selectively digest slough.

Dry, stable eschar on an ischaemic heel or toe should not be debrided before vascular assessment, because the wound created may not heal and may extend.

**Negative pressure wound therapy** applies subatmospheric pressure through a foam or gauze interface under an occlusive film. It removes exudate, reduces oedema, draws the edges together and promotes granulation, and it is useful in the transition phase to prepare a bed and in the repair phase to secure a skin graft. Contraindications include untreated osteomyelitis, malignancy in the wound, untreated necrotic tissue with eschar, exposed vessels or organs and non-enteric unexplored fistulae. Improvised systems using wall suction have been described for low-resource settings but need careful monitoring.

### Operative principles of closure

- **Timing:** operate when the ulcer is in the repair phase (healthy bleeding granulation, minimal exudate, no beta-haemolytic streptococci) or immediately after excising an indolent ulcer to bleeding tissue.
- **Excision:** in indolent and chronic ulcers excise the callous edge and the fibrotic base en bloc and send it for histology; in suspected malignancy excise with oncological margins after a biopsy diagnosis.
- **Split-thickness skin graft:** the workhorse for a healthy vascular bed; mesh on the limbs to allow drainage and conformity; secure with a tie-over bolster, a compressive dressing or NPWT; immobilise the part; inspect at about the fifth postoperative day unless signs of infection demand earlier review.
- **Flaps:** required where the bed cannot support a graft: bone without periosteum, tendon without paratenon, joints, vessels, nerves, implants, and pressure sore cavities. Examples include fasciocutaneous and muscle flaps for pressure sores, local flaps on the leg (such as the reverse sural artery flap for the heel and distal leg) and free flaps where local options are absent.
- **Cause-specific surgery:** superficial venous surgery or ablation reduces recurrence of venous ulcers; revascularisation precedes reconstruction in ischaemic limbs; offloading surgery (for example tendon lengthening or exostectomy) may be needed in neuropathic feet.
- **Amputation:** for unsalvageable limbs, life-threatening infection, or extensive malignancy; in Nigerian practice late presentation still makes this a common outcome of diabetic foot sepsis.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 16, 'Complications, prognosis, special groups and low-resource care', 'Complications arise from the ulcer itself, from its cause and from treatment. Prognosis depends more on the cause and on whether it can be corrected than on the phase at presentation. Special patient groups and resource-limited settings change how the phases are assessed and managed, but not the principles.

### Complications of ulcers

| Complication | Phase most associated | Management |
|---|---|---|
| Cellulitis, abscess, necrotising infection | Extension | Antibiotics, drainage, radical debridement |
| Septicaemia | Extension | Resuscitation, intravenous antibiotics, source control |
| Haemorrhage (erosion of a vessel) | Extension, malignancy | Pressure, ligation, investigate cause |
| Osteomyelitis and septic arthritis | Extension, indolent | Bone biopsy and culture, prolonged antibiotics, excision of infected bone |
| Tetanus | Any open ulcer | Immunisation status, toxoid, immunoglobulin when indicated |
| Contracture and deformity | Repair (uncontrolled contraction) | Early grafting, splintage, physiotherapy, release |
| Periostitis and fixation to bone | Indolent | Excision and flap cover |
| Lymphoedema and recurrent erysipelas | Indolent | Compression, skin care, prophylaxis in recurrent cases |
| Malignant change (Marjolin''s ulcer) | Indolent | Biopsy, wide excision or amputation, nodal management |
| Amyloidosis (secondary) | Long-standing indolent infection | Treat underlying chronic sepsis |
| Recurrence after healing | After repair | Treat the cause; long-term prevention |

### Prognosis

- Acute traumatic ulcers in otherwise healthy patients usually progress quickly from extension to repair once debrided and covered.
- Venous ulcers heal in most patients with good compression, but recurrence is common without lifelong hosiery and correction of superficial reflux.
- Diabetic foot ulcers carry a high risk of recurrence and of amputation, and amputation is associated with substantial mortality over the following years.
- Sickle cell ulcers are slow to heal and frequently recur, so prolonged indolent periods are typical.
- Pressure injuries heal when pressure is relieved and nutrition is restored; deep stage 4 ulcers often need flap reconstruction and recur if the cause is not managed.
- Marjolin''s ulcer has a poorer prognosis than primary cutaneous squamous cell carcinoma, worse with nodal spread.
- An early reduction in ulcer area (about half in 4 weeks) is favourable, while a static size despite good care is unfavourable and should trigger reassessment.

### Children

- The causes differ: trauma and burns, Buruli ulcer (a large share of cases in endemic African areas are children under 15), sickle cell disease in older children and adolescents, pressure injuries in children with spina bifida or cerebral palsy, and noma in malnourished young children.
- Healing is generally faster, and the extension phase can be dramatic but responds quickly to debridement and antibiotics.
- Antibiotic doses are weight-based; drug and fluid calculations must be checked carefully.
- Contracture is a particular risk across growing joints, so early grafting and splintage are important.
- Anaesthesia for repeated dressings should be planned to minimise distress; play and parental involvement help.
- Safeguarding must be considered when the injury pattern does not fit the history.

### The elderly and pregnancy

**The elderly:** thin skin, reduced dermal blood flow, slower epithelialisation and a weaker inflammatory response mean that signs of the extension phase may be muted, and sepsis may present only as confusion or reduced intake. Multiple comorbidities, polypharmacy, malnutrition, immobility and arterial disease are common. Pressure-area care, nutrition and careful assessment of perfusion before compression are central. Surgery should be planned with realistic goals, and limb salvage weighed against function and life expectancy.

**Pregnancy:** ulcers are uncommon but leg oedema and varicose veins worsen in pregnancy, and pregnant women with sickle cell disease or diabetes are at increased risk. Choose antibiotics that are safe in pregnancy (most penicillins and cephalosporins are acceptable; tetracyclines are avoided), use compression for venous disease with obstetric agreement, consider thromboprophylaxis because both pregnancy and immobility raise thrombotic risk, avoid radiation where possible, and time elective reconstruction for after delivery unless the ulcer is threatening.

### Phases in resource-limited practice

Most of the clinical phase assessment requires only eyes, hands, a ruler and a probe, which is why the classical phases remain valuable wherever investigations are scarce. The practices in the following subsections keep care safe and effective when culture, histology, Doppler, NPWT and modern dressings are limited.

### Assessment without full investigations

- Use the phase description and serial measurement on a transparent film or a photograph with a ruler as the main monitoring tools.
- Use a hand-held Doppler where available; where not, palpate pulses carefully, check capillary refill and the Buerger test, and do not apply high compression without excluding arterial disease clinically.
- Use probe to bone and plain radiographs as practical tests for osteomyelitis.
- Prioritise biopsy for the ulcer that matters: indolent, in a scar, with a raised edge, or atypical. A biopsy that is sent is worth more than many weeks of dressings.
- Check haemoglobin genotype, glucose, HIV status and haemoglobin, which are widely available and change management.

### Treatment with limited resources

- Sharp debridement at the bedside or in a minor theatre is cheap and effective.
- Clean potable water or boiled cooled water is acceptable for cleansing; normal saline is not essential.
- Honey, used thoughtfully, provides an antimicrobial, autolytic and moist environment at low cost.
- Paraffin gauze with absorbent cotton gauze serves as a non-adherent dressing for the repair phase.
- Simple elevation, bed rest and plaster or crepe bandaging can offload and compress when commercial systems are unavailable, provided arterial disease has been excluded.
- Split-thickness skin grafting with a hand knife (such as a Humby or Watson knife) is a core skill that shortens admissions dramatically; meshing can be imitated by pie-crusting the graft with a blade.
- Improvised NPWT using wall suction and sterile foam or gauze has been used, but needs close supervision of pressure and seal.
- Educate patients and families to recognise the phases: worsening pain, smell and discharge mean return early.

### Counteracting harmful practices

Late presentation after traditional treatment is a major reason for ulcers arriving in the extension phase. Caustic herbal pastes, hot fomentation, tight bandages and the application of substances such as battery fluid or kerosene cause chemical burns and necrosis. Counsel without blame, involve community health workers, and explain that an ulcer that is spreading, painful and smelly needs hospital care promptly. Advocate for primary prevention: foot care education for people with diabetes, early treatment of injuries, pressure-area care in the community, and sickle cell clinics that examine the legs at each visit.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 17, 'Exam tips', '- Always open with the definition of an ulcer and list the parts (margin, edge, floor, base, discharge, surrounding skin) before describing the phases
- Tabulate the four phases by floor, discharge, edge, base, surrounding skin, size trend and pain; examiners reward a clear comparison table
- Describe the three zones of the healing edge from outside in: white, blue, red, and say what each represents
- Link each clinical phase to the biological phase of healing and to the TIME framework to show understanding rather than memory
- State that phases are not one-way and can coexist in one ulcer; this is a common discriminating point in vivas
- In a long case with a chronic ulcer, always say you would biopsy the edge of an indolent ulcer to exclude malignancy
- Know the causes of each edge type, especially undermined, punched out, rolled and everted'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'content', 18, 'Common mistakes to avoid', '- Describing an ulcer as clean or dirty without stating its floor, edge, discharge, base, surrounding skin and phase
- Continuing systemic antibiotics in the transition and repair phases because a swab grew organisms
- Grafting onto a pale, glassy indolent floor without excising it, or onto a bed carrying beta-haemolytic streptococci
- Dressing an indolent ulcer for months without biopsy, and so missing Marjolin''s ulcer
- Applying compression to a leg ulcer without measuring the ABPI or otherwise excluding arterial disease
- Treating every extending ulcer as infection, and so worsening pyoderma gangrenosum with debridement or missing critical ischaemia
- Relying on a single assessment rather than serial measurement to judge the phase'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'key_points', 19, 'Key points', '- An ulcer is a break in the covering epithelium with progressive destruction of surface tissue; its clinical phase describes its current behaviour, not its cause
- The four classical phases are extension, transition, repair and indolence
- Extension: sloughy or necrotic floor, copious foul pus, inflamed oedematous edge, surrounding cellulitis, enlarging, painful, tender nodes
- Transition: slough separating, islands of granulation, discharge falling and becoming serous, inflammation settling, size static
- Repair: bright red granulation that bleeds on touch, scanty serous discharge, sloping edge with white, blue and red zones, shrinking, painless
- Indolent: pale glassy or fibrous floor, thick hard callous edge, fixed indurated base, fibrotic pigmented skin, static for months, usually painless
- The clinical phases mirror wound biology: uncontrolled inflammation, resolution, proliferation and stalled chronic inflammation
- Phases can reverse and coexist; record the phase and the measured size at every dressing
- Systemic antibiotics are for spreading infection in the extension phase, not for colonisation in the transition, repair or indolent phases
- Graft in the repair phase on healthy bleeding granulation free of beta-haemolytic streptococci
- Biopsy long-standing, scar-based, changing or raised-edge indolent ulcers to exclude Marjolin''s ulcer
- An indolent ulcer is moved only by treating its cause and excising the callous edge and fibrotic base, converting it into an acute wound'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 'clinical_pearls', 20, 'Clinical pearls', '- Granulation that does not bleed when touched is not healthy granulation; suspect ischaemia or indolence
- An indolent ulcer will not heal under any dressing until its cause is treated and its callous edge and fibrotic base are excised
- A healing ulcer that suddenly becomes painful, wet and offensive has slipped back into extension; look for streptococcal infection, trauma or lost compression
- The blue zone at the edge is the best single sign that an ulcer is healing
- Measure every time: the size trend is the most objective marker of the phase, and a static size for 4 weeks of good care demands reassessment
- Extension that continues despite good antibiotics and drainage is not simple infection; think of ischaemia, pyoderma gangrenosum, Buruli ulcer or malignancy and biopsy
- In darkly pigmented skin, the erythema of extension and early pressure injury is hard to see; feel for warmth, induration and tenderness
- Do not debride dry, stable eschar on an ischaemic foot before vascular assessment');
    INSERT INTO article_references (article_id, reference_number, citation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 1, 'Williams NS, O''Connell PR, McCaskie AW, eds. Bailey & Love''s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 2, 'Das S. A Manual on Clinical Surgery. Kolkata: S. Das (latest edition).'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 3, 'Badoe EA, Archampong EQ, da Rocha-Afodu JT, eds. Principles and Practice of Surgery including Pathology in the Tropics. 4th ed. Accra; 2009.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 4, 'Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11 Suppl 1:S1–S28.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 5, 'Eming SA, Martin P, Tomic-Canic M. Wound repair and regeneration: mechanisms, signaling, and translation. Sci Transl Med. 2014;6(265):265sr6.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 6, 'Sheehan P, Jones P, Caselli A, Giurini JM, Veves A. Percent change in wound area of diabetic foot ulcers over a 4-week period is a robust predictor of complete healing in a 12-week prospective trial. Diabetes Care. 2003;26(6):1879–1882.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 7, 'Frykberg RG, Banks J. Challenges in the treatment of chronic wounds. Adv Wound Care. 2015;4(9):560–582.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 8, 'International Wound Infection Institute. Wound Infection in Clinical Practice: Principles of Best Practice. Wounds International; 2022.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 9, 'European Pressure Ulcer Advisory Panel, National Pressure Injury Advisory Panel, Pan Pacific Pressure Injury Alliance. Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. The International Guideline. 2019.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 10, 'International Working Group on the Diabetic Foot. IWGDF Guidelines on the Prevention and Management of Diabetes-Related Foot Disease. 2023.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 11, 'Leaper DJ, Schultz G, Carville K, et al. Extending the TIME concept: what have we learned in the past 10 years? Int Wound J. 2012;9 Suppl 2:1–19.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 12, 'World Health Organization. Treatment of Mycobacterium ulcerans disease (Buruli ulcer): guidance for health workers. Geneva: WHO; 2012.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 13, 'Phillips RO, Robert J, Abass KM, et al. Rifampicin and clarithromycin (extended release) versus rifampicin and streptomycin for limited Buruli ulcer lesions: a randomised, open-label, non-inferiority phase 3 trial. Lancet. 2020;395(10232):1259–1267.');
    INSERT INTO article_self_assessments (article_id, question_number, question_text, option_a, option_b,
                                          option_c, option_d, option_e, correct_option, explanation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 1, 'A 34-year-old farmer has a leg ulcer after a hoe injury three weeks ago, treated at home with a herbal paste. The ulcer has enlarged since admission, the floor is covered by yellow slough and grey necrotic tissue, there is copious foul pus, the edge is red and oedematous, and erythema extends 6 cm up the leg. He is febrile with tender inguinal nodes. Which phase is the ulcer in?', 'Indolent phase', 'Phase of repair', 'Phase of extension', 'Phase of transition', 'Phase of remodelling', 'C', 'An enlarging ulcer with slough and necrosis, copious purulent discharge, an inflamed oedematous edge, spreading cellulitis, fever and tender regional nodes is in the phase of extension: destruction is outpacing repair. Transition would show slough separating with islands of granulation and settling inflammation. Repair shows red granulation and a sloping edge. Indolence is static and usually painless. Remodelling is a biological phase after closure, not a clinical phase of an open ulcer.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 2, 'The ulcer in a 28-year-old woman was debrided and treated with antibiotics for spreading cellulitis. A week later the cellulitis has resolved and she is afebrile. Slough is lifting from the margins with patches of red granulation between, and discharge has become seropurulent. A swab grows Staphylococcus aureus. What is the most appropriate next step?', 'Stop systemic antibiotics and continue debridement with exudate-appropriate dressings', 'Change to a broader intravenous antibiotic because the swab is positive', 'Apply a split-thickness skin graft immediately', 'Take a biopsy of the edge to exclude malignancy', 'Apply full compression bandaging without further assessment', 'A', 'This is the transition phase: infection is controlled, slough is separating and granulation is appearing. Once spreading infection has resolved, systemic antibiotics can usually stop; a positive swab without clinical signs reflects colonisation. Escalating antibiotics treats the swab, not the patient. Grafting is premature while slough remains. A biopsy is not indicated in a short-history, improving ulcer. Compression needs arterial disease excluded first and is not the key step here.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 3, 'Which description correctly gives the three zones of a healing ulcer edge, from the normal skin inwards towards the floor?', 'Red granulation, blue epithelium, white fibrosis', 'Blue epithelium, white fibrosis, red granulation', 'White fibrosis, red granulation, blue epithelium', 'Red granulation, white fibrosis, blue epithelium', 'White fibrosis, blue epithelium, red granulation', 'E', 'From outside inwards the healing edge shows an outer white zone of fibrosis and maturing epithelium, a middle blue zone of thin translucent new epithelium through which vessels show, and an inner red zone of granulation tissue. The reverse order describes the same zones from the floor outwards, which is a common slip. Any order placing granulation next to normal skin, or epithelium next to the floor, misunderstands how keratinocytes migrate from the margin across granulation.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 4, 'A 52-year-old man has had an ulcer over the medial tibia for four years. The floor is pale and glassy and does not bleed on touch, the edge is thick, hard and heaped, the base is fixed to bone, and the size has not changed in six months. Last month it began to bleed and became painful. What is the most important next step?', 'Silver dressings for a further six weeks', 'Incisional biopsy from several sites at the edge', 'Oral antibiotics for two weeks', 'Split-thickness skin graft onto the existing floor', 'Four-layer compression bandaging', 'B', 'A long-standing indolent ulcer that has changed behaviour, with new bleeding and pain, must be biopsied to exclude Marjolin''s ulcer; samples should come from the edge at several sites because malignant change can be focal. Dressings and antibiotics would delay a cancer diagnosis. Grafting onto a pale glassy floor fails and would bury a possible tumour. Compression may help a venous cause but is secondary to excluding malignancy and requires an ABPI first.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 5, 'Which feature most reliably distinguishes the repair phase from the transition phase of an ulcer?', 'Absence of fever and systemic upset', 'A change from purulent to serous discharge', 'A marked reduction in pain', 'Resolution of the surrounding cellulitis', 'Measured shrinkage with a blue zone at the edge', 'E', 'Both transition and repair can be afebrile, less painful and free of cellulitis, and serous discharge can occur late in transition. What defines repair is active healing: a measured decrease in size, with epithelium advancing from a sloping edge (the blue zone). In transition the ulcer is static while slough separates. Each distractor reflects resolution of inflammation, which begins in transition, so none separates the two phases as reliably as the size trend and the edge.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 6, 'A split-thickness skin graft is planned for a granulating leg ulcer in a 40-year-old man. The bed is red and bleeds on touch. Culture of a tissue biopsy grows a beta-haemolytic Streptococcus pyogenes at a low count. What should be done?', 'Postpone grafting and treat the streptococcus before re-culture', 'Proceed with grafting because the count is low', 'Proceed with grafting and give a single prophylactic dose at induction', 'Proceed with a meshed graft so that exudate can drain', 'Apply NPWT over the graft and proceed', 'A', 'Beta-haemolytic streptococci cause graft loss at any count because their fibrinolysins and streptokinase dissolve the fibrin that anchors the graft. Grafting should be postponed and the streptococcus treated, then the bed re-cultured. The 10 to the power of 5 organisms per gram threshold applies to other bacteria, not this organism. Meshing, NPWT and a single prophylactic dose do not neutralise streptococcal fibrinolysis reliably, so grafting now risks complete failure.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 7, 'A granulating ulcer on the dorsum of the foot is healing well, but over two weeks its floor has risen above the level of the surrounding skin, appears soft and shiny, and the edge has stopped advancing. It is under an occlusive hydrocolloid. Cultures are unremarkable. What is the most appropriate treatment?', 'Start systemic antibiotics', 'Excise the ulcer with 2 cm margins', 'Reduce moisture, apply a pressure foam dressing, and consider silver nitrate cautery', 'Change to wet-to-dry gauze dressings', 'Apply a split-thickness skin graft over the raised tissue', 'C', 'This is hypergranulation: granulation heaped above skin level, often from excess moisture and occlusion, which stops epithelium migrating. Treatment is to correct moisture, apply light pressure with foam, and use silver nitrate or a short course of topical steroid; persistent or bleeding tissue should be biopsied. Antibiotics are not indicated without infection. Wide excision is for proven malignancy. Wet-to-dry gauze is non-selective and damages new epithelium. Grafting onto exuberant tissue generally fails.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 8, 'A 19-year-old with sickle cell anaemia (HbSS) has had a painful ulcer over the lateral malleolus for 14 months. The floor is pale with a thin layer of slough, the edge is thick and raised, the surrounding skin is scarred and pigmented, and the ulcer has not changed in size for three months. Which statement best explains why it has not healed?', 'Extension phase driven by uncontrolled bacterial infection', 'Transition phase that will heal with more time', 'Repair phase that simply needs more time', 'Indolent phase caused by the wrong choice of dressing', 'Indolent phase sustained by vaso-occlusion, haemolysis and fibrosis', 'E', 'A static ulcer with a pale floor, a thick raised edge and fibrotic surroundings is indolent. In sickle cell disease the underlying causes (vaso-occlusion, haemolysis with reduced nitric oxide, venous stasis and a scarred base) keep it stuck, so changing dressings alone will not heal it. Extension would show spreading inflammation. Transition and repair need active cleaning or shrinkage, which is absent. Attributing indolence to the dressing ignores the cause, which is the classic error.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 9, 'Which biological finding is most characteristic of an ulcer in the indolent phase?', 'A switch of macrophages to a reparative phenotype', 'Abundant myofibroblasts actively contracting the wound', 'Orderly replacement of type III by type I collagen', 'Excess matrix metalloproteinases, senescent fibroblasts and biofilm', 'A dense fibrin clot rich in platelets releasing PDGF', 'D', 'Chronic, indolent wounds are characterised by persistent inflammation, excess matrix metalloproteinases that degrade matrix and growth factors, senescent fibroblasts and keratinocytes that respond poorly, and biofilm. The macrophage switch belongs to transition, active myofibroblast contraction to repair, orderly collagen replacement to remodelling after closure, and a platelet-rich fibrin clot to haemostasis. Recognising this profile explains why excising the edge and base converts the ulcer into an acute wound.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 10, 'A 60-year-old woman with a venous ulcer had been healing steadily with compression: the ulcer was shrinking and the edge had a blue zone. Over three days it has become painful, wetter and offensive, larger, and the surrounding skin is red and hot. What is the best interpretation?', 'The ulcer has entered the indolent phase', 'The ulcer has slipped back into the phase of extension, probably from infection', 'This is the expected transition between repair and remodelling', 'Malignant change has occurred and the ulcer needs amputation', 'The ulcer is in the transition phase and needs no change in treatment', 'B', 'Phases are not one-way. A healing ulcer that rapidly becomes painful, wet, offensive and larger with surrounding cellulitis has slipped back into extension, most often from infection (beta-haemolytic streptococci are a classic culprit) or from trauma or lost compression. The indolent phase is static and painless. Remodelling occurs after closure. Malignant change develops slowly, and amputation is never the first response. Calling this transition ignores the spreading inflammation that needs active treatment.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 11, 'A 7-year-old girl from a riverine community has a painless forearm ulcer that has enlarged over six weeks despite two courses of oral antibiotics. The floor has white cotton-wool slough and the edge is undermined widely. She is afebrile. Why has antibiotic therapy failed?', 'The antibiotic dose was too low for her weight', 'An anaerobic infection that needed metronidazole', 'An indolent ulcer that needs excision of a callous edge', 'Pyoderma gangrenosum that needs wide debridement', 'Mycobacterium ulcerans infection driven by mycolactone toxin', 'E', 'A painless, widely undermined ulcer with cotton-wool slough in a child near water is Buruli ulcer. Its extension is driven by the toxin mycolactone, and it needs specific combination antimycobacterial therapy (WHO recommends rifampicin with clarithromycin), not routine antibiotics. Underdosing or anaerobes would not explain this picture. An indolent ulcer is static, not enlarging. Pyoderma gangrenosum is very painful, and debridement worsens it through pathergy, so wide debridement is wrong.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 12, 'A 45-year-old woman has a rapidly enlarging, exquisitely painful leg ulcer with a violaceous, undermined edge. She has ulcerative colitis. Each debridement has been followed by further enlargement, and cultures show only skin flora. What is the most likely cause of continuing extension?', 'Pyoderma gangrenosum', 'Necrotising fasciitis', 'Venous ulceration', 'Marjolin''s ulcer', 'Tropical phagedenic ulcer', 'A', 'A painful, rapidly enlarging ulcer with a violaceous undermined edge, an association with inflammatory bowel disease, worsening after debridement (pathergy) and non-specific cultures is pyoderma gangrenosum, a diagnosis of exclusion treated with immunosuppression, not further surgery. Necrotising fasciitis causes systemic toxicity and responds to debridement. Venous ulcers have a sloping edge and are not this aggressive. Marjolin''s ulcer has an everted edge and slow course. Tropical ulcer responds to debridement and antibiotics.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 13, 'A 65-year-old diabetic man has a forefoot ulcer with dry black eschar over a toe, rest pain and absent foot pulses. There is no cellulitis or fluctuance. The ABPI cannot be measured because the vessels are incompressible. What is the most appropriate next step?', 'Immediate sharp debridement of the eschar to bleeding tissue', 'Four-layer compression bandaging', 'Split-thickness skin graft after removing the eschar', 'Vascular assessment with toe pressures or duplex imaging and referral for revascularisation', 'Wet-to-dry gauze dressings to soften the eschar', 'D', 'Dry, stable eschar on an ischaemic foot should not be debrided before vascular assessment, because the wound created may not heal and may extend. With incompressible vessels the ABPI is unreliable, so toe pressures or duplex imaging are needed and revascularisation should be considered. Compression is contraindicated in severe arterial disease. Grafting onto an ischaemic bed fails. Wet-to-dry dressings convert dry gangrene into wet gangrene and invite infection.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 14, 'A 50-year-old man has a 3 cm venous ulcer that has been dressed with good technique and compression for four weeks. Its area has fallen by only 10%. ABPI is 1.0. Which response is most appropriate?', 'Continue the same treatment unchanged for another three months', 'Change to a different silver dressing and review in three months', 'Reassess the cause with duplex study, look for infection and consider biopsy', 'Start long-term oral antibiotics', 'Stop compression because it is not working', 'C', 'Failure to reduce in area by about half over four weeks of good care predicts non-healing and should trigger reassessment: confirm the cause (duplex for reflux or obstruction), look for infection or a missed specific diagnosis, and biopsy if atypical or persistent. Continuing unchanged or switching dressings delays action. Long-term antibiotics without infection breed resistance. With an ABPI of 1.0, compression is safe and remains the mainstay, so stopping it is wrong.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 15, 'A 48-year-old man has a burn scar from early childhood in the popliteal fossa in which an ulcer has been present for a year. The ulcer edge is raised and everted, the floor is friable, and there is a hard 2 cm node in the groin. Which edge type and diagnosis fit best?', 'Undermined edge; tuberculous ulcer', 'Raised everted edge; squamous cell carcinoma in a scar (Marjolin''s ulcer)', 'Rolled beaded edge; basal cell carcinoma', 'Punched-out edge; syphilitic gumma', 'Sloping edge; healing traumatic ulcer', 'B', 'A raised, everted edge with a friable floor in a long-standing burn scar, with a hard regional node, is typical of squamous cell carcinoma in a scar, Marjolin''s ulcer. A rolled, pearly edge suggests basal cell carcinoma, which rarely spreads to nodes. Undermined edges are seen in tuberculous, Buruli and pressure ulcers. A punched-out edge suggests gumma, arterial or neuropathic ulcers. A sloping edge belongs to healing ulcers and would not accompany a hard node.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 16, 'An 8 cm by 6 cm ulcer over the anterior ankle of a 30-year-old woman has a healthy red granulating floor that bleeds on touch, scanty serous discharge, a blue zone at the edge, and no beta-haemolytic streptococci on culture. What is the best plan?', 'Continue dressings until it heals secondarily', 'Excise the floor and edge to bleeding tissue before any cover', 'Start systemic antibiotics before closure', 'Apply a split-thickness skin graft and splint the ankle', 'Biopsy the edge to exclude malignancy before deciding', 'D', 'This large ulcer is in the repair phase with a bed ready for grafting. Over a joint, months of secondary healing would cause contracture, so a split-thickness skin graft with ankle splintage is the best plan. Excision of edge and base is for the indolent ulcer with a callous rim and pale floor. Antibiotics are not indicated without infection. Biopsy is reserved for indolent, scar-based or atypical ulcers, not a healthy healing one.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 17, 'Which ulcer edge is classically described as undermined?', 'Tuberculous ulcer of the neck from a caseating lymph node', 'Basal cell carcinoma of the nose', 'Healing traumatic ulcer of the shin', 'Ischaemic ulcer of the toe', 'Squamous cell carcinoma arising in a burn scar', 'A', 'An undermined edge, where the skin overhangs the floor and a probe passes beneath, is typical of tuberculous ulcers, as well as Buruli and pressure ulcers and pyoderma gangrenosum; the disease spreads in the subcutaneous tissue faster than it destroys the skin. Basal cell carcinoma has a rolled, beaded edge. Healing ulcers have a sloping edge. Ischaemic ulcers are punched out. Squamous cell carcinoma has a raised, everted edge.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 18, 'A 70-year-old woman has a leg ulcer with an ABPI of 0.45. The floor is pale, the edge punched out, and she has rest pain at night relieved by hanging the leg over the bed. Which management is most appropriate?', 'High compression four-layer bandaging', 'Reduced compression under specialist supervision', 'Split-thickness skin graft', 'Excision of the edge and base with a local flap', 'Avoid compression and refer for vascular imaging and revascularisation', 'E', 'An ABPI below 0.5 with rest pain relieved by dependency indicates severe arterial disease. Compression is contraindicated and may cause necrosis, so referral for imaging and revascularisation is the priority. Reduced compression is reserved for moderate arterial disease (ABPI about 0.5–0.8). Grafting or flap reconstruction on an ischaemic leg fails until perfusion is restored. The pale floor reflects ischaemia, and no local wound measure will move it before revascularisation.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 19, 'A 55-year-old diabetic man has a plantar ulcer under the first metatarsal head. A sterile blunt probe passes to hard, gritty bone. ESR is markedly raised. A plain radiograph is normal. How should these findings be interpreted?', 'Osteomyelitis is excluded by the normal radiograph', 'The ulcer is superficial and can be offloaded alone', 'Osteomyelitis is likely; obtain MRI and bone specimen for culture', 'The ulcer is in the repair phase and needs grafting', 'The raised ESR reflects diabetes and can be ignored', 'C', 'A positive probe to bone test with a markedly raised ESR in a diabetic foot ulcer strongly suggests osteomyelitis. Early osteomyelitis is often invisible on plain radiographs for 2–3 weeks, so a normal film does not exclude it. MRI and bone culture (the reference standard) guide prolonged targeted antibiotics or excision of infected bone. A probe reaching bone means the ulcer is deep, not superficial. Grafting over osteomyelitis fails, and the ESR is not explained by diabetes alone.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 20, 'Under the TIME framework, which problem dominates an indolent ulcer with a thick callous rim and no advancing epithelium?', 'Tissue deficiency from inadequate granulation alone', 'Edge of wound non-advancing', 'Moisture excess from heavy exudate', 'Infection with spreading cellulitis', 'Inflammation from an acute allergic reaction to a dressing', 'B', 'TIME stands for Tissue, Infection or Inflammation, Moisture and Edge. The indolent ulcer, with a callous rim and no blue zone, is principally an Edge problem, the edge failing to advance, sustained by non-viable fibrous tissue and biofilm. Heavy exudate fits extension and transition. Spreading cellulitis fits extension. A dressing allergy causes surrounding dermatitis, not a callous edge. Treating the edge by excision, after the cause, is what moves the ulcer.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 21, 'A 62-year-old bedbound man with a stroke has a sacral lesion. The skin is intact but there is a 5 cm area of firm, warm, tender, boggy tissue that is darker than the surrounding skin and does not blanch. How is this best classified?', 'Deep tissue pressure injury', 'Stage 2 pressure injury', 'Stage 4 pressure injury', 'Unstageable pressure injury', 'Moisture-associated dermatitis', 'A', 'Intact skin with a persistent non-blanching, deep maroon or darker discolouration and firm, boggy, warm tissue fits a deep tissue pressure injury, which may evolve rapidly into full-thickness loss. Stage 2 has exposed dermis. Stage 4 exposes fascia, muscle, tendon or bone. Unstageable injuries are full-thickness wounds obscured by slough or eschar. In darkly pigmented skin redness is hard to see, so warmth, induration and tenderness must be felt; moisture damage is superficial and not boggy.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 22, 'Which ulcer has a classical wash-leather slough on its floor?', 'Buruli ulcer', 'Tuberculous ulcer', 'Basal cell carcinoma', 'Syphilitic gumma', 'Healing venous ulcer', 'D', 'A syphilitic gumma typically has a punched-out edge and a wash-leather slough on its floor, and is confirmed by serology and response to penicillin. Buruli ulcer has cotton-wool necrotic slough with wide undermining. Tuberculous ulcers have caseous material and an undermined edge with thin watery discharge. Basal cell carcinoma has a rolled, pearly edge and usually a crusted centre. A healing venous ulcer has red granulation and a sloping edge with a blue zone.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 23, 'A 48-year-old man has a 5 by 4 cm indolent ulcer over the subcutaneous surface of the tibia for three years. Biopsy shows chronic inflammation and fibrosis only. Venous reflux has been treated and he wears compression. After excising the callous edge and fibrotic base, bare cortical bone without periosteum is exposed in the centre. What is the best reconstruction?', 'Split-thickness skin graft directly onto the bare cortex', 'Local or free flap to cover the exposed bone', 'Leave to heal by secondary intention with dressings', 'Full-thickness skin graft onto the bare cortex', 'Primary closure under tension', 'B', 'Bone without periosteum cannot nourish a skin graft, so split- or full-thickness grafts placed directly on bare cortex fail. Flap cover, local where tissue allows or free where it does not, provides its own blood supply. Healing by secondary intention over bare bone is slow, may never complete and risks osteomyelitis. Primary closure under tension on the shin, where skin is tight, leads to dehiscence and necrosis. The cause has been treated and malignancy excluded, so reconstruction can proceed.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 24, 'A traumatic leg ulcer in a 25-year-old man has been debrided and the slough is separating. He is afebrile with no cellulitis. The ulcer measures 10 by 8 cm and is moderately exudative. NPWT is available. Which situation would be a contraindication to applying NPWT to this ulcer?', 'Moderate serous exudate', 'Islands of granulation between residual slough', 'Plan to graft once the bed is ready', 'Recent sharp debridement', 'An exposed major artery in the floor of the wound', 'E', 'NPWT is useful in the transition phase to remove exudate, reduce oedema and promote granulation before grafting, so moderate exudate, granulating islands, recent debridement and a plan to graft are indications rather than barriers. Exposed major vessels are a contraindication because suction can cause catastrophic haemorrhage. Other contraindications include untreated osteomyelitis, malignancy in the wound, untreated necrotic tissue with eschar and unexplored non-enteric fistulae.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000104', 25, 'A 4-year-old malnourished child has an ulcer that is spreading rapidly, with foul discharge and grey necrotic slough, fever and tender nodes. After debridement and antibiotics the ulcer stops spreading and slough begins to lift. The family asks when it can be closed. What is the most appropriate answer?', 'Immediately, because children heal fast', 'Only after it heals by itself, as children should not have grafts', 'Once the bed shows healthy bleeding granulation, with nutrition corrected and contracture prevented', 'After a biopsy, because all childhood ulcers may be malignant', 'Never, because amputation is safer in a malnourished child', 'C', 'The ulcer has moved from extension to transition. Closure should follow when the bed reaches the repair phase with healthy bleeding granulation, while nutrition is corrected (essential for repair) and contracture over growing joints is prevented by timely grafting and splintage. Grafting immediately, while slough remains, risks failure. Children can and should be grafted when needed. Routine biopsy is not indicated in a short-history, improving ulcer. Amputation is not justified in a responding ulcer.');
    added := added + 1;
  END IF;

  -- 6. Time Concepts in Wound Healing: The Clock Behind Every Decision
  IF NOT EXISTS (SELECT 1 FROM cme_articles WHERE id = '7a1d0c4e-5b2f-4c3a-9e10-000000000105') THEN
    INSERT INTO cme_articles (id, topic_id, category_id, title, abstract, authors, cme_credits,
                              estimated_reading_minutes, difficulty_level, keywords)
    VALUES ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', '7a1d0c4e-5b2f-4c3a-9e10-000000000100', cat, 'Time Concepts in Wound Healing: The Clock Behind Every Decision', 'Almost every decision in wound care has a clock attached to it. How long can a contaminated laceration wait before it is closed? When should facial sutures come out, and why must palm sutures stay twice as long? On which day is a skin graft first inspected, and why does a haematoma found on that day matter so much? When does a burn that has not healed stop being a dressing problem and become an operation? At what point is a leg ulcer called chronic, at what point must its management change, and at what point must it be biopsied? When is a scar mature enough to judge, and when is it too early to revise it? The answers to all of these questions come from the same source: the biological timetable of tissue repair.

This lecture is about those timelines. It starts with the definitions that put wounds on a time axis (acute and chronic, primary, delayed primary and secondary closure), then follows the normal healing sequence hour by hour and week by week, with the cells, mediators and structural changes that dominate each period. It then translates that biology into the practical time rules that a surgical trainee uses every day: the gain in tensile strength, the golden period and its modern reinterpretation, the timing of closure of traumatic and open-fracture wounds, suture removal by site, skin graft take and donor site healing, the critical periods of flaps, the burn three-week rule and the timing of excision, the chronic wound thresholds that predict healing, and scar maturation with the timing of every scar intervention. It ends with the factors that slow or speed the clock, the special clocks of children, the elderly and pregnancy, and the realities of time in Nigerian practice, where late presentation and prior traditional treatment are common and the time rules must be applied with judgement.

The TIME acronym (Tissue, Infection or inflammation, Moisture, Edge), which organises wound bed preparation, is a different concept despite the similar name and is covered in its own article (wc-6). Here "time" means the clock: when things happen, how long they take, and when the surgeon must act. Examiners at the WACS and NPMCN Part I examinations test these figures constantly, but they reward candidates who can explain the biology behind each number rather than recite it. The aim of this lecture is that you know not only what to do but when, and why.',
            'UNTH Department of Plastic Surgery', 1.0, 80, 'medium',
            ARRAY['all_levels', 'wound care']);
    INSERT INTO article_sections (article_id, section_type, section_order, title, content) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'introduction', 1, 'Overview', 'Almost every decision in wound care has a clock attached to it. How long can a contaminated laceration wait before it is closed? When should facial sutures come out, and why must palm sutures stay twice as long? On which day is a skin graft first inspected, and why does a haematoma found on that day matter so much? When does a burn that has not healed stop being a dressing problem and become an operation? At what point is a leg ulcer called chronic, at what point must its management change, and at what point must it be biopsied? When is a scar mature enough to judge, and when is it too early to revise it? The answers to all of these questions come from the same source: the biological timetable of tissue repair.

This lecture is about those timelines. It starts with the definitions that put wounds on a time axis (acute and chronic, primary, delayed primary and secondary closure), then follows the normal healing sequence hour by hour and week by week, with the cells, mediators and structural changes that dominate each period. It then translates that biology into the practical time rules that a surgical trainee uses every day: the gain in tensile strength, the golden period and its modern reinterpretation, the timing of closure of traumatic and open-fracture wounds, suture removal by site, skin graft take and donor site healing, the critical periods of flaps, the burn three-week rule and the timing of excision, the chronic wound thresholds that predict healing, and scar maturation with the timing of every scar intervention. It ends with the factors that slow or speed the clock, the special clocks of children, the elderly and pregnancy, and the realities of time in Nigerian practice, where late presentation and prior traditional treatment are common and the time rules must be applied with judgement.

The TIME acronym (Tissue, Infection or inflammation, Moisture, Edge), which organises wound bed preparation, is a different concept despite the similar name and is covered in its own article (wc-6). Here "time" means the clock: when things happen, how long they take, and when the surgeon must act. Examiners at the WACS and NPMCN Part I examinations test these figures constantly, but they reward candidates who can explain the biology behind each number rather than recite it. The aim of this lecture is that you know not only what to do but when, and why.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'learning_objectives', 2, 'Learning objectives', '- Define acute and chronic wounds and the time-based types of wound closure (primary, delayed primary, secondary and tertiary intention)
- Describe the timing of each phase of normal healing, the dominant cell at each stage and the key mediators and structural events
- State the gain in wound tensile strength over time, explain the collagen kinetics behind it and apply it to suture choice and return to activity
- Apply the golden period and its modern reinterpretation to the timing of closure of traumatic wounds, bites and open fractures
- State the usual times for suture removal by body site and the factors that should prolong them
- Describe the timeline of skin graft take, graft inspection, donor site healing and the critical periods of flap monitoring and pedicle division
- Apply the burn three-week rule, the evolution of burn depth and the timing of excision and grafting
- Use time thresholds to define chronicity, predict healing at four weeks, choose when to biopsy and recognise late malignant change
- Describe the timeline of scar maturation and the correct timing of silicone, pressure therapy, steroid injection, radiotherapy and scar revision
- Adjust these time rules for children, the elderly, pregnancy, systemic disease and the late presentations common in Nigerian practice'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 3, 'Why time matters: definitions and the time axis', 'A wound is a disruption of the normal anatomical structure and function of a tissue. Repair is the process that restores continuity; in adult human skin it is almost always repair by scar rather than true regeneration. The process follows a predictable sequence that can be placed on a time axis, and most of the classifications used in wound care are, at heart, statements about time.

The first and most important time-based distinction is between acute and chronic wounds. An **acute wound** progresses through the normal phases of healing in an orderly and timely way and reaches a durable result within the expected period for its size and site. A **chronic wound** (the preferred modern term is hard-to-heal wound) fails to progress through that orderly sequence and has not healed in the expected time. There is no single universal cut-off, but the definitions in common use are summarised below.

| Definition | Time threshold | Where used |
|---|---|---|
| Hard-to-heal (clinical) | Not healed after 4–6 weeks of appropriate care | Most clinical guidance and wound care services |
| Chronic wound (research) | Present for more than 3 months | Many trials and epidemiological studies |
| Venous leg ulcer | Open skin lesion of the leg not healed within 2 weeks (some definitions) | Venous ulcer guidance (definitions differ) |
| Non-healing on 4-week test | Less than 40–50% area reduction at 4 weeks | Prognostic rule for venous and diabetic ulcers |

The point to grasp is that chronicity is defined by failure against an expected timeline, not by the cause of the wound. A pressure injury can be acute in its first days, and a surgical wound can become chronic if it dehisces and stalls.

### Closure by intention: a time-based classification

| Type | Timing | Typical use |
|---|---|---|
| Primary intention | Closed at the time of presentation or operation | Clean incisions and clean, fresh lacerations |
| Delayed primary closure | Left open, closed at about 3–5 days before granulation is established | Contaminated or heavily soiled wounds, many bites, war wounds |
| Secondary intention | Left open to heal by granulation, contraction and epithelialisation | Infected wounds, abscess cavities, some pressure injuries and small concave defects |
| Tertiary intention (secondary suture) | Closed after granulation has formed, usually after more than about 7–10 days | Dehisced or infected wounds that have been cleaned up |

The reason delayed primary closure is done at about the third to fifth day is biological. By then the inflammatory phase has cleared bacteria and debris, the wound''s local defences have peaked, and the edges have not yet become rigid with granulation tissue and early fibrosis. A wound closed in this window behaves much like a primarily closed wound. A wound closed later, once it is full of granulation tissue, usually needs that tissue trimmed or excised and the edges freshened before closure.

### The burden of wounds and the cost of delay

Chronic wounds are common everywhere and are a large and growing burden on health systems as populations age and diabetes becomes more prevalent. In high-income countries most chronic wounds are venous leg ulcers, diabetic foot ulcers and pressure injuries in older people. In Nigeria and much of West Africa the mix is different: traumatic wounds (road traffic injuries, machete and gunshot wounds), burns (including kerosene, flame and petrol scavenging injuries), infective ulcers, sickle cell leg ulcers, diabetic foot disease (increasingly common and often presenting late), Buruli ulcer in endemic areas, and malignancy arising in chronic wounds and scars. Reliable national figures for wound prevalence are not available, so be cautious with any number you hear quoted.

What is well documented in Nigerian surgical practice is the problem of **time to presentation**. Patients frequently arrive days or weeks after injury, often after treatment at home, by a patent medicine vendor, a traditional healer or a traditional bone setter. The time rules in this lecture were mostly derived from patients seen early. Applying them to a patient seen late requires the surgeon to estimate where on the biological timeline the wound now sits, rather than counting days on the calendar alone. A wound seen on the tenth day after injury that has been dressed with herbs is not a day-ten wound in the textbook sense; it is usually a contaminated wound that must be managed as such.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 4, 'The biological clock: phases of normal healing', 'Normal healing is classically divided into four overlapping phases. The overlap is the rule rather than the exception: a wound may be epithelialising at its edges while still inflamed at its centre, and remodelling begins in the oldest parts of the granulation tissue while the newest parts are still proliferating.

| Phase | Approximate timing | Dominant cells | Main events |
|---|---|---|---|
| Haemostasis | Seconds to hours | Platelets | Vasoconstriction, platelet plug, coagulation cascade, fibrin clot; release of PDGF, TGF-beta and other mediators |
| Inflammation | Day 0 to about day 4–6 | Neutrophils, then macrophages | Vasodilatation and increased permeability; neutrophils clear bacteria; macrophages clear debris and orchestrate repair |
| Proliferation | About day 3 to week 3 | Fibroblasts, endothelial cells, keratinocytes, myofibroblasts | Granulation tissue, collagen synthesis (mostly type III at first), angiogenesis, epithelialisation, contraction |
| Remodelling (maturation) | About week 3 to 1–2 years | Fibroblasts, myofibroblasts (declining) | Collagen reorganisation and cross-linking, type III replaced by type I, fall in vascularity and cellularity, scar flattens and pales |

The timings in this table are those of a clean incisional wound in a healthy adult. Larger, contaminated or open wounds stay longer in each phase, and in a chronic wound the sequence stalls, usually in a persistent inflammatory state.

### Haemostasis: the first minutes

Injury exposes subendothelial collagen and tissue factor. Within seconds there is reflex vasoconstriction mediated by catecholamines, thromboxane A2 and endothelin, lasting roughly 5–10 minutes. Platelets adhere to exposed collagen through von Willebrand factor and the glycoprotein Ib receptor, become activated, change shape, release the contents of their alpha granules and dense granules, and aggregate. The coagulation cascade converts fibrinogen to fibrin, which binds the platelet plug into a stable clot.

The clot is not only a seal. It is a provisional matrix of fibrin and fibronectin along which inflammatory cells, fibroblasts and keratinocytes will migrate, and it is a store of growth factors. Platelet-derived growth factor (PDGF) and transforming growth factor beta (TGF-beta) released in these first minutes recruit neutrophils, macrophages and fibroblasts and so start the entire repair cascade. This is why a wound that never forms a clot (for example in a patient with severe thrombocytopenia) can heal poorly, and why topical platelet-rich preparations were developed. After the initial vasoconstriction, vasodilatation follows, mediated by histamine, prostaglandins, kinins and nitric oxide, and the inflammatory phase begins.

### Inflammation: hours to the fifth day

- **Neutrophils** arrive within hours, attracted by complement fragments (C5a), bacterial products, interleukin-8 and platelet factors. Their numbers **peak at about 24–48 hours**. They phagocytose bacteria and release proteases and reactive oxygen species. In a clean wound they are not essential: experimental neutropenia does not stop a sterile wound from healing.
- **Monocytes and macrophages** enter from about 48 hours and are the dominant cell from about **48–72 hours** onwards. The macrophage is the **essential cell of healing**: it removes debris and spent neutrophils, and it secretes PDGF, TGF-beta, vascular endothelial growth factor (VEGF), fibroblast growth factor and interleukins that drive fibroblast proliferation, collagen synthesis and angiogenesis. Depletion of macrophages produces markedly impaired healing.
- **Lymphocytes** appear later, from about day 5–7, and probably modulate the transition from inflammation to repair.
- **Mast cells** contribute histamine and other mediators and are implicated in itch and in abnormal scarring.

Clinically, the inflammatory phase is the period of redness, warmth, swelling and pain around a fresh wound. It normally settles within about five days. Inflammation that worsens rather than settles after the third or fourth postoperative day suggests infection, haematoma or another complication rather than normal healing, and the timing helps to distinguish them (see the section on postoperative timelines).

### Proliferation: day three to week three

From about the third day, **fibroblasts** migrate into the wound along the fibrin scaffold, proliferate under the influence of PDGF and TGF-beta, and begin to synthesise collagen, fibronectin, glycosaminoglycans and proteoglycans. Collagen synthesis rises steeply in the first week and **peaks at about 2–3 weeks**. The early collagen is predominantly type III, which is finer and weaker than the type I collagen of normal dermis.

**Angiogenesis** is driven by hypoxia in the wound centre, VEGF, fibroblast growth factor and angiopoietins. New capillary loops grow into the wound from about the third day, giving granulation tissue its characteristic red, granular, easily bleeding surface. Healthy granulation tissue is therefore a sign that the wound has entered the proliferative phase; its appearance in an open wound typically takes several days to a week or more depending on the bed.

**Epithelialisation** starts within 24 hours: keratinocytes at the wound edge and in surviving hair follicles and sweat glands loosen their attachments, migrate across the provisional matrix, and then proliferate. **Contraction** begins at about day 4–5 as fibroblasts differentiate into **myofibroblasts** containing alpha-smooth muscle actin; contraction is most active in the second and third weeks.

### Remodelling: week three to two years

Remodelling begins at about three weeks, when the rate of collagen synthesis falls to balance the rate of collagen breakdown by matrix metalloproteinases. Net collagen content of the wound plateaus, but the collagen is continuously degraded and replaced. Type III collagen is progressively replaced by type I, fibres become thicker and better aligned along lines of stress, and intermolecular and intramolecular cross-links form through the action of lysyl oxidase. This cross-linking, not the amount of collagen, accounts for most of the late gain in strength.

At the same time the wound becomes less cellular and less vascular. Myofibroblasts undergo apoptosis, capillaries regress, and the scar changes from red, raised and firm to pale, flat and supple. In adults this takes about 12–18 months and sometimes longer; in children and in pigmented skin the immature phase is often longer and more vigorous. Failure of myofibroblast apoptosis and persistent collagen synthesis are features of hypertrophic scars and keloids. The practical lesson is that the final appearance of a scar cannot be judged until remodelling is complete, which is the basis of the rule to defer elective scar revision.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 5, 'Epithelialisation, contraction and rates of healing', 'Two processes close an open wound: epithelialisation, which covers it, and contraction, which shrinks it. Their timing explains many everyday rules, from when a patient may shower to why a wound over a joint left to heal by secondary intention becomes a contracture.

### Sealing of a sutured incision

In a well-apposed incision the gap between the edges is tiny, and migrating keratinocytes bridge it within **24–48 hours**. After this the wound is sealed against bacterial entry from the surface, although it remains mechanically very weak. This is the biological basis for these common practices:
- A clean, closed surgical wound needs only a simple protective dressing, which is usually left undisturbed for about 48 hours unless it is soaked or infection is suspected.
- Most patients may shower gently from about 48 hours after a clean closure; current guidance permits showering at this point, while soaking in a bath or swimming is generally deferred until the wound is fully healed.
- Epithelium also grows down suture tracks. Sutures left in too long allow epithelialised tracks to form, which later fibrose into the cross-hatched "railroad track" marks, hence the importance of timely removal.

### Epithelialisation of open wounds

An open wound epithelialises from two sources: the wound edges and the surviving epidermal appendages (hair follicles, sweat and sebaceous glands) in its base. Migration from the edges is slow, commonly quoted at roughly 1 mm a day under good conditions and only once a healthy, moist granulating bed exists. This simple figure has large practical consequences. A wound 4 cm wide relying on edge migration alone needs at least three weeks even under ideal conditions, and in reality much longer.

This is why **partial-thickness wounds** heal so much faster than full-thickness ones of the same area. A superficial partial-thickness burn or a split-thickness skin graft donor site has thousands of appendages in its base, each a source of keratinocytes, so it resurfaces from many islands at once in about 7–14 days. A full-thickness wound has lost all its appendages and can only heal from its edges or by contraction. Thin skin with few appendages (elderly skin, previously grafted or irradiated skin) resurfaces more slowly.

Moist wound healing, established by Winter''s experiments in the 1960s, roughly doubles the rate of epithelialisation compared with a dry scab, because cells migrate across a moist surface rather than burrowing beneath a dry eschar.

### Wound contraction and contracture

**Contraction** is the active, centripetal movement of the full-thickness wound edges, produced by myofibroblasts. It begins at about day 4–5, is most active in the second and third weeks, and can reduce the area of an open wound considerably, particularly where the surrounding skin is loose (trunk, neck, buttock). Contraction is beneficial: it reduces the area that must be epithelialised.

**Contracture** is the pathological end result when contraction or scar shortening across a mobile area limits movement or distorts a structure: a flexion contracture of the neck, axilla, elbow, hand or popliteal fossa after a burn, or ectropion of the eyelid. Contracture develops over weeks to months, during the proliferative and remodelling phases.

Timing matters at every step:
- Splinting in the position of function and early movement must start while contraction is active (the first weeks), not after the contracture has formed.
- Early skin grafting of a burn across a joint reduces contracture, because a graft inhibits contraction of the bed. Full-thickness grafts and flaps inhibit contraction more than thin split-thickness grafts.
- Contraction is inhibited by a graft only when it is applied early. A wound allowed to contract for several weeks before grafting will already have shortened.

### Measuring the rate of healing

Because time to healing depends on wound size, a raw change in area is a poor comparator between wounds. Clinicians use:
- **Percentage area reduction** from baseline, the basis of the four-week rules for venous and diabetic ulcers (see the chronic wound section).
- **Linear healing rate** (Gilman''s parameter), the change in area divided by the mean perimeter, which approximates the average distance the edge advances per unit time and allows comparison of wounds of different sizes.
- **Serial tracings and photographs** dated at each review. In a resource-limited clinic, a ruler measurement of the longest length and the widest width perpendicular to it, a tracing on clean transparent film, and a dated phone photograph with a ruler in frame are cheap and reliable.

Whatever method is used, it must be the same at each visit and the date must be recorded, because the time rules only work if progress is measured against time.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 6, 'Tensile strength over time', 'Tensile strength is the load per unit cross-sectional area that a wound can withstand before it breaks. Breaking strength is the total load the wound can withstand regardless of its thickness. In clinical writing the two are often used loosely together. The classical animal and human studies (notably Levenson and colleagues in rat skin in the 1960s) give a consistent pattern, summarised below.

| Time after injury | Approximate strength (% of unwounded skin) | Biological explanation |
|---|---|---|
| First 3–5 days (lag phase) | Very low; strength depends on sutures and fibrin | Inflammatory phase, little new collagen |
| 1 week | About 3–5% | Early collagen deposition, mostly type III |
| 2 weeks | About 10% | Rapid collagen synthesis |
| 3 weeks | About 20% | Collagen content approaching plateau; remodelling begins |
| 6 weeks | About 50% | Cross-linking and reorientation |
| 3 months | About 80% | Mature cross-linked type I collagen |
| Maximum | About 70–80%; never 100% | Scar collagen is never as organised as normal dermis |

Two features deserve emphasis. First, the curve is sigmoid: very little strength is gained in the first few days (the **lag phase**), the steepest rise is during the second to sixth weeks, and the curve then flattens. Second, the plateau is permanent. A scar never regains the full strength of unwounded skin or fascia.

### Collagen kinetics behind the curve

The amount of collagen in the wound rises quickly to a plateau at about three weeks, yet strength continues to rise for months afterwards. The explanation is that strength depends on the quality of collagen rather than its quantity. During remodelling, collagen fibres become thicker, type I replaces type III, fibres align along lines of tension, and covalent cross-links are formed by lysyl oxidase. Agents that interfere with cross-linking, such as lathyrogens in experimental work and the copper deficiency that impairs lysyl oxidase, produce wounds with normal collagen content but low strength.

Vitamin C (ascorbic acid) is a cofactor for prolyl and lysyl hydroxylase. Without it, collagen cannot form a stable triple helix, which is why scurvy causes both failure of new wounds to heal and the breakdown of old scars. Corticosteroids suppress inflammation and fibroblast activity and so reduce the slope of the curve, particularly when given in the first few days after injury.

### Practical consequences for the surgeon

- **The sutures carry the load in the first week.** Removing skin sutures early from a wound under tension (lower limb, back, over joints) invites dehiscence. Skin tapes applied after removal transfer some of the load during the vulnerable weeks that follow.
- **Fascial closure must last far longer than skin closure.** Abdominal fascia at six weeks has only about half the strength of unwounded fascia. This is why the abdominal wall is closed with slowly absorbable monofilament (such as polydioxanone, which retains strength for several weeks) or non-absorbable suture, using a suture length to wound length ratio of at least 4:1 and small bites.
- **Absorbable sutures must outlast the lag phase.** A rapidly absorbed braided suture (such as rapid polyglactin) loses most of its strength in about 10–14 days, which is acceptable in the mouth or for skin of the face and children''s skin but not for fascia or tendon.
- **Return to activity.** Patients are commonly advised to avoid heavy lifting and strenuous exercise for about 6 weeks after a major abdominal closure, a figure that reflects the strength curve; advice varies between units and should be individualised.
- **Tendon repair.** Repaired tendons are weakest at about the first to third week, when softening at the repair site coincides with early collagen deposition. Protected early active motion programmes aim to promote gliding without exceeding this low strength; full loading is usually deferred until about 10–12 weeks.
- **Incisional hernia** is in part a disease of time: most develop within the first one to three years after laparotomy, often from fascial separation that began in the first postoperative weeks.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 7, 'The golden period and the timing of closure', 'Every traumatic wound is contaminated. Whether contamination becomes infection depends on the number and virulence of the organisms, the presence of dead tissue and foreign material, the blood supply, and the host. Classical quantitative bacteriology suggested that infection becomes likely once the bacterial count exceeds about 10^5 organisms per gram of tissue, a threshold associated with Robson and colleagues. Beta-haemolytic streptococci are an important exception and can cause infection and graft loss at much lower counts.

Bacteria multiply with time, and so the idea of a **golden period** arose: a window after injury in which a wound can be closed primarily with an acceptable risk of infection. The classical figure was about **6 hours**. The modern view is more nuanced.

| Factor | Effect on the safe time to primary closure |
|---|---|
| Site with excellent blood supply (face, scalp) | Can often be closed safely well beyond 12–24 hours after thorough cleaning |
| Clean, sharp laceration of trunk or limb | Commonly closed up to about 12–24 hours after thorough irrigation and debridement |
| Crush, devitalised or heavily contaminated wound | No safe period; debride and leave open |
| Bite wound (human or animal) | Most limb and hand bites are left open; facial bites are usually closed primarily after thorough irrigation |
| Diabetic, immunosuppressed or poorly perfused patient | Shorter safe period; lower threshold to leave open |
| Foreign body or soil that cannot be fully removed | Leave open regardless of time |

Systematic reviews of laceration closure have not identified a single time cut-off that reliably predicts infection. What matters more than the clock is the quality of the wound toilet, the amount of dead tissue, the contamination and the blood supply. Time remains a useful warning sign: the longer the delay, the more carefully the wound should be judged and the lower the threshold for leaving it open.

### Delayed primary and secondary closure

When primary closure is unsafe, the wound is debrided, irrigated, packed or dressed and reviewed. **Delayed primary closure at about 3–5 days** is the standard for contaminated war and civilian trauma wounds and many bites. At the planned return to theatre or the dressing clinic, the wound is inspected: if it is clean, without slough, purulence or spreading cellulitis, it is closed directly or with a skin graft; if not, it is debrided again and the cycle repeated.

**Secondary closure** (tertiary intention) is closure after granulation has formed, usually beyond about 7–10 days. The granulation tissue is excised or trimmed back, the edges are undermined and freshened, and the wound is closed or grafted. Healthy granulation tissue is an excellent bed for a split-thickness graft, so grafting is often the simplest secondary closure of a large open wound.

Leaving a wound to heal entirely by secondary intention is reasonable for small, concave wounds in areas where contraction does no harm, but it is a poor choice across joints, on the face near free margins (eyelid, lip, nasal ala) and on the hand, where contraction causes contracture or distortion.

### Open fractures: the critical time points

Open fractures are the clearest example of time-critical wound management, and the time points are widely agreed, although exact figures differ between guidelines:
- **Antibiotics as soon as possible**, ideally within 1 hour of injury. Delay in antibiotic administration is one of the strongest modifiable predictors of deep infection.
- **Tetanus prophylaxis** according to immunisation status.
- **Debridement** by senior orthopaedic and plastic surgeons together. UK guidance (BOAST and NICE) recommends immediate debridement for highly contaminated wounds (agricultural, aquatic, sewage) and those with vascular compromise, within 12 hours for other high-energy injuries and within 24 hours for other open fractures.
- **Definitive soft tissue cover** within about 72 hours of injury if it is not achieved at the first debridement, and ideally at the same sitting as definitive fixation.

The 72-hour figure owes much to Godina''s landmark series of free flaps for lower limb trauma (1986), in which flaps performed within 72 hours had lower rates of flap failure and infection, and shorter hospital stay and fewer operations, than those done in the subacute period (72 hours to 3 months) or later. Later series have shown that the principle is "early, thorough debridement followed by early cover", rather than a rigid number. In Nigerian practice, access to theatre and to microsurgery often delays cover; local and pedicled flaps (such as gastrocnemius, soleus, reverse sural and fasciocutaneous flaps) still allow early cover, and the time spent waiting for a free flap must be weighed against the rising risk of infection.

### Bites, hands and special wounds

- **Human bites**, including the "fight bite" over the metacarpophalangeal joint, are high risk regardless of time. They are explored, irrigated, left open and treated with antibiotics (co-amoxiclav is the usual first choice). A patient presenting after 24 hours with a red, swollen knuckle needs exploration in theatre for septic arthritis.
- **Dog bites** of the face are usually closed primarily after thorough irrigation because the blood supply is excellent and the cosmetic cost of leaving them open is high. Limb and hand bites, especially puncture wounds and those presenting late, are usually left open.
- **Rabies** post-exposure prophylaxis is time-sensitive and should start as soon as possible after exposure; WHO schedules give vaccine on days 0, 3, 7 and a further dose, with rabies immunoglobulin infiltrated into the wound for category III exposures. Follow the current national or WHO schedule, which has been shortened in recent revisions.
- **Hand wounds** have little tolerance for delay because of the closed compartments and tendon sheaths. Flexor sheath infection (Kanavel signs) and deep space infection are surgical emergencies.
- **Gunshot wounds:** low-energy wounds may be treated with local wound care; high-energy wounds need debridement and delayed closure, often with a second look at 24–72 hours because the extent of dead muscle declares itself over the first days.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 8, 'The postoperative wound timeline and suture removal', 'A clean surgical wound follows a predictable course, and knowing what is normal on each day allows the surgeon to recognise what is not.

| Time after operation | Normal findings | Worrying findings |
|---|---|---|
| 0–48 hours | Mild pain, slight serous ooze, mild erythema at suture holes | Expanding swelling or tense bruising (haematoma); rapidly spreading erythema, severe pain or systemic toxicity (streptococcal or clostridial infection, necrotising infection) |
| 48 hours to day 5 | Wound sealed; dressing can be removed; inflammation settling | Increasing erythema, heat and tenderness; discharge; fever (commonly staphylococcal surgical site infection, typically around days 4–7) |
| Days 5–10 | Healing ridge palpable under the incision by about the end of the first week | Absent healing ridge with serosanguinous discharge from an abdominal wound: impending fascial dehiscence (classically around days 5–8) |
| Weeks 2–6 | Scar red and firm; strength increasing | Persistent sinus (suture or foreign body), late abscess, implant infection |
| Up to 30 or 90 days | Scar maturing | Surgical site infection by definition: within 30 days, or 90 days for selected procedures with an implant |

The **healing ridge** is a palpable induration under the incision, a sign of normal collagen deposition, that appears towards the end of the first week. Its absence on about the fifth to ninth day after laparotomy is a sign that the fascia may be separating.

### Suture removal times by site

The time for removal of non-absorbable skin sutures balances two opposing risks. Removing them too early, before the wound has enough strength, causes dehiscence and a stretched scar. Leaving them too long causes epithelialised suture tracks, cross-hatching and infection of the suture holes. The figures below are those in standard use; individual units vary slightly.

| Site | Usual time to removal |
|---|---|
| Eyelids | 3–5 days |
| Face | 4–5 days |
| Neck | 5–7 days |
| Scalp | 7–10 days |
| Chest, abdomen and back | 10–14 days |
| Upper limb | 10–14 days |
| Lower limb | 14 days |
| Over joints (extensor surfaces), palms and soles | 14–21 days |

Sites with an excellent blood supply and little tension (face, eyelids) heal fastest and show suture marks earliest, so sutures come out first there. Sites with a poorer blood supply, thick skin or high tension (back, lower limb, sole) need the longest support. A common compromise on the face is to remove sutures at about the fourth or fifth day and apply adhesive skin tapes for a further week.

### When to leave sutures longer

Extend the suture removal time, often by several days, or remove alternate sutures first and the rest a few days later, in these situations:
- Systemic corticosteroids, immunosuppression or chemotherapy
- Diabetes, particularly when poorly controlled
- Malnutrition, hypoalbuminaemia and advanced age
- Smoking
- Previously irradiated tissue
- Wounds under tension, over mobile joints or in oedematous limbs
- Obesity, for trunk wounds
- Infection or haematoma that has been treated during the healing period

Absorbable subcuticular sutures avoid the removal question entirely and are widely used for clean incisions and in children, in whom suture removal is distressing. Staples are generally removed on the same schedule as sutures. Deep dermal absorbable sutures, placed to take tension off the skin, are particularly useful on the trunk and limbs, where early removal of skin sutures would otherwise risk a stretched scar.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 9, 'Skin grafts: the timeline of take', 'A skin graft is tissue detached completely from its blood supply and moved to a recipient bed, on which it depends entirely for survival until new vessels connect. "Take" is the process by which this happens. It follows a reliable timetable, and almost every rule of graft care follows from it.

| Phase | Approximate timing | What happens |
|---|---|---|
| Adherence | Immediately; fibrin fixation over the first 72 hours | Fibrin glues the graft to the bed; it is later replaced by fibrous tissue, which anchors the graft firmly by about the end of the first week or so |
| Plasmatic imbibition | 0–48 hours | The graft absorbs a fibrinogen-free plasma-like fluid from the bed by capillary action; it swells, may gain weight, and its cells survive by diffusion |
| Inosculation | About 48–72 hours | Cut ends of graft and bed capillaries align and connect, and a sluggish circulation begins |
| Revascularisation (neovascularisation) | From about day 3–5 onwards | New vessels grow from the bed into the graft, and preexisting graft vessels are used as conduits; normal circulation is established |
| Lymphatic reconnection | From about day 5 | Oedema of the graft resolves |
| Reinnervation | Begins at about 2–4 weeks; continues for months to 1–2 years | Nerves grow in from the bed and edges; sensation returns slowly and often incompletely, pain first, then touch and temperature |

The critical period is therefore the first 3–5 days. During this time anything that separates the graft from its bed, even by a thin layer, prevents imbibition and inosculation and the graft dies.

### Why grafts fail, and when

| Cause | Timing and mechanism | Prevention |
|---|---|---|
| Haematoma | First 24–48 hours; blood lifts the graft off the bed | Meticulous haemostasis, meshing or fenestration, early inspection in high-risk sites |
| Seroma | First days; fluid under the graft | Meshing or pie-crusting, tie-over or negative pressure dressing |
| Shear | Any movement in the first 5–7 days disrupts the fragile vascular connections | Immobilisation, splints, tie-over bolster, negative pressure dressing |
| Infection | Classically day 3–5; streptococci (beta-haemolytic) destroy fibrin and can dissolve a graft even at low counts; Pseudomonas common | Prepare the bed, treat streptococcal colonisation before grafting, early inspection if smell or discharge |
| Poor bed | Exposed bone without periosteum, tendon without paratenon, cartilage without perichondrium, irradiated or ischaemic tissue | Choose a flap rather than a graft |
| Technical | Graft placed upside down, too thick for the bed | Check the shiny dermal side faces the bed |

The pattern of loss on inspection hints at the cause: localised loss over a raised area suggests haematoma or seroma; patchy, sloughy loss with smell suggests infection; loss at the edges or over a moving joint suggests shear.

### When to inspect a graft

- In most clean sites, the graft is **first inspected at about day 3–5**. By this time inosculation has occurred, and a haematoma or seroma found then can still be evacuated (by incising or rolling the graft) with salvage of the overlying graft.
- Inspect **earlier (at 24–48 hours)** where the risk of haematoma or infection is high: grafts on a bed that bled at operation, on a burn wound with known heavy colonisation, or when the patient develops fever, pain, smell or strike-through discharge.
- Some surgeons leave a tie-over bolster or negative pressure dressing undisturbed for 5–7 days when the bed is clean and immobilisation is critical (for example on the scalp or over a joint).
- At inspection, a graft that has taken is pink, adherent and blanches with capillary refill. A graft that is white, dusky, mobile or lifted by fluid is at risk. A graft that is pink and adherent at the fifth day will usually take.

Most units then dress the graft at intervals, start gentle mobilisation over about the second week, and begin moisturising and massage once it is stable, usually from about 2–3 weeks.

### Donor sites, contraction and late changes

**Split-thickness donor sites** heal by epithelialisation from the remaining appendages, usually in **about 7–14 days** for a standard-thickness graft; thicker grafts, elderly skin and infected donor sites take longer. A donor site can usually be reharvested once it has healed and matured enough, commonly after about 2–3 weeks, a key resource in major burns where donor sites are scarce. Thin skin over the scalp heals fast and is a valuable reharvest site, including in children.

**Full-thickness donor sites** have no appendages left and must be closed directly.

**Graft contraction** has two components:
- **Primary contraction** is the immediate elastic recoil of the graft when it is cut, due to elastin in the dermis. It is greatest in **full-thickness grafts** (roughly 40% in area) and least in thin split-thickness grafts.
- **Secondary contraction** is the shrinkage of the healed graft and bed over the following weeks and months. It is greatest in **thin split-thickness grafts** and least in full-thickness grafts, which is why full-thickness grafts are preferred on the face, eyelids, fingers and flexor creases.

**Pigmentation:** split-thickness grafts often become hyperpigmented, particularly in dark skin and with sun exposure in the first months; full-thickness grafts from above the clavicle match the face best. Sun protection for at least the first year is advised. **Hair growth** depends on transfer of intact follicles, which mainly occurs with full-thickness grafts.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 10, 'Flaps: critical periods and ischaemia times', 'Unlike a graft, a flap carries its own blood supply. Its time-critical risks are therefore different: failure of the pedicle (arterial or venous) rather than failure of the bed. Most vascular failures of free flaps declare themselves within the **first 48–72 hours**, and the majority within the first 24 hours, which is the basis of intensive early monitoring.

| Period | Monitoring practice (typical, varies between units) |
|---|---|
| First 24 hours | Hourly clinical checks: colour, capillary refill, temperature, turgor, and Doppler signal where available |
| 24–72 hours | Every 2–4 hours |
| After 72 hours | Less frequent checks; late failures are uncommon and usually due to infection, pressure or haematoma |

Clinical signs of compromise and their timing are shown below.

| Feature | Arterial insufficiency | Venous congestion |
|---|---|---|
| Colour | Pale, white or mottled | Purple, blue or dusky |
| Capillary refill | Slow or absent | Brisk, then lost as congestion worsens |
| Temperature | Cool | Initially warm, then cool |
| Turgor | Flat, soft | Tense, swollen |
| Pinprick | Little or no bleeding | Rapid dark blood |

Salvage depends on speed. Return to theatre for re-exploration should be immediate once compromise is suspected, because salvage rates fall with every hour of delay and the no-reflow phenomenon develops after prolonged ischaemia.

### Tissue tolerance to ischaemia

Different tissues tolerate ischaemia for different lengths of time, which governs replantation, free tissue transfer and the management of limb ischaemia and compartment syndrome. The figures below are those commonly quoted; they are approximate and depend on temperature.

| Tissue or part | Approximate tolerance |
|---|---|
| Skeletal muscle (warm) | About 4–6 hours before irreversible damage begins |
| Skin and fat (warm) | Several hours longer than muscle |
| Major limb part containing muscle (for replantation) | Warm about 6 hours; cooled about 12 hours |
| Digit, which contains little muscle | Warm about 12 hours; cooled about 24 hours, sometimes longer |
| Peripheral nerve | Several hours; degeneration then begins and recovery is poorer |

The practical lessons: an amputated part should be wrapped in moist gauze, placed in a sealed bag and the bag placed on ice (never in direct contact with ice); a limb with acute compartment syndrome needs fasciotomy without delay because muscle dies within hours; and a tourniquet on a limb is generally released or let down after about 2 hours in the upper limb (guidance varies, often 2–2.5 hours in the lower limb).

### Pedicle division, delay and expansion

- **Pedicled flaps that need division**, such as cross-finger, groin, cross-leg, forehead and abdominal flaps, are usually divided at about **2–3 weeks**, once the flap has developed enough blood supply from its new bed. A clamp test (occluding the pedicle and checking flap perfusion) can confirm readiness. Division is delayed when the bed is poor, the patient has had radiotherapy or infection, or the flap is large.
- **The delay phenomenon:** partially raising a flap and returning it to its bed increases its reliable length when it is finally transferred. The benefit is usually maximal at about 10–14 days after the delay procedure, as choke vessels dilate and vessels reorient.
- **Tissue expansion:** after expander insertion the wound is allowed to heal for about 2–3 weeks before inflation begins; inflation is then performed at intervals (commonly weekly), and expansion often takes 6–12 weeks or longer before the expanded flap is transferred.
- **Venous congestion managed with leeches** typically needs leech therapy over several days until the flap develops venous outflow, with antibiotic prophylaxis against Aeromonas.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 11, 'Burns: healing time, depth and the three-week rule', 'Burn wound healing time is determined mainly by depth, because depth determines how many epidermal appendages survive. Healing time in turn predicts scarring. This relationship is the single most important time concept in burn surgery.

| Depth | Clinical features | Usual healing time | Scar outcome |
|---|---|---|---|
| Superficial (epidermal) | Red, painful, no blisters, blanches | 3–7 days | No scar |
| Superficial partial thickness (superficial dermal) | Blisters, pink moist base, brisk refill, very painful | Within about 14 days | Minimal; pigment change common, especially in dark skin |
| Deep partial thickness (deep dermal) | Mottled or cherry red, sluggish or absent refill, reduced sensation | More than 21 days if left; often much longer | Hypertrophic scarring and contracture likely |
| Full thickness | White, waxy, brown or charred, leathery, insensate, no refill | Does not heal except slowly from the edges | Requires excision and grafting |

**The three-week rule:** a burn that is not expected to heal within about 2–3 weeks should be excised and grafted. The evidence comes from the strong association between healing time and hypertrophic scarring. In Deitch and colleagues'' classic study, hypertrophic scars were uncommon in burns that healed within 10–14 days, occurred in about one-third of sites healing in 14–21 days and in about three-quarters of those healing in more than 21 days. Cubison and colleagues later reported a similar relationship in children, with the risk of hypertrophic scarring rising steeply in burns that took longer than about three weeks to heal.

### Burn depth evolves: the 48–72 hour reassessment

Burn depth is dynamic in the first days. Jackson''s three zones describe the wound: a central **zone of coagulation** (irreversibly dead), a surrounding **zone of stasis** (injured, poorly perfused, potentially salvageable) and an outer **zone of hyperaemia** (which recovers). Over the first 48–72 hours, the zone of stasis may recover or progress to necrosis depending on resuscitation, infection, oedema, pressure and desiccation.

The time consequences are:
- The first assessment of depth is an estimate. Depth should be **reassessed at about 48–72 hours**, when the true extent of injury has declared itself. Clinical assessment by an experienced surgeon is correct in only about two-thirds of indeterminate burns; laser Doppler imaging, where available, is most accurate between about 48 hours and 5 days after injury.
- Under-resuscitation, infection and tight dressings convert salvageable zones of stasis into full thickness loss. Good early care saves depth.
- A burn that is clearly healing by about 10–14 days can be left; one that is not, or is clearly deep, should be listed for excision.

### Timing of excision and grafting

Early tangential excision, introduced by Janzekovic in 1970, transformed burn care. Instead of waiting weeks for the eschar to separate spontaneously, the dead tissue is shaved off in layers down to bleeding viable tissue and grafted. Definitions of "early" vary, but most units aim to excise deep burns within the **first 5 days** (often days 2–5, once the patient is resuscitated and stable), and many begin within 48–72 hours in large burns.

Compared with delayed excision, early excision and grafting reduces infection and sepsis, length of stay and, in many studies, mortality in large burns in adults, and it reduces hypertrophic scarring and contracture. Blood loss per percentage excised is lower when excision is done in the first days than after about the first week, when the wound becomes hyperaemic and colonised.

Other time points in burns:
- **Fluid resuscitation is timed from the moment of burning, not from arrival.** The unit protocol (ATLS 10th edition) gives 2 mL of crystalloid (Hartmann''s or Ringer''s lactate) per kg per % total body surface area over 24 hours in adults with thermal burns, 3 mL in children under 14 (or 30 kg or less when the age is unknown) and 4 mL in high-voltage electrical injury, with half in the first 8 hours from the time of injury and half over the next 16 hours. A patient who arrives 4 hours after injury therefore has only 4 hours left in which to receive the first half. The historical Parkland formula (4 mL for every thermal burn) has been replaced by ATLS 2 mL for adult thermal burns to limit fluid creep; titrate to urine output (0.5–1 mL/kg/hour in adults, 1–1.5 mL/kg/hour in children and with pigmenturia or high-voltage injury).
- **Escharotomy** of circumferential full-thickness burns of the limbs or chest is needed early, usually within the first hours, as oedema develops.
- **Spontaneous eschar separation** in an unexcised full-thickness burn takes about 2–3 weeks, accompanied by colonisation and infection; this is the "conservative" timeline that early excision avoids.
- **Pressure garments and splints** begin once the grafts or healed areas are stable (usually 2–3 weeks), and continue until the scar matures.

### Burns in Nigerian practice

Burns are a major cause of injury in Nigeria, with flame burns from kerosene and petrol, scalds in children, and mass-casualty fuel tanker and petrol scavenging disasters well reported in the literature. Several time-related problems are common:
- **Late presentation** after home remedies (eggs, toothpaste, palm oil, herbal pastes) or treatment at a private clinic, so the wound arrives infected and its depth has progressed.
- **Delayed excision** because of limited theatre time, blood, donor site or anaesthetic capacity. Where early excision is not possible, the three-week rule still applies: prepare the wound and graft the granulating bed as soon as it is ready, rather than waiting for months.
- **Contracture** developing in patients discharged before healing or lost to follow-up, particularly of the neck, axilla, hand and popliteal fossa. Splinting and physiotherapy from the first week, not after discharge, prevents much of this.
- **Marjolin''s ulcer:** squamous cell carcinoma arising in chronic burn scars and unhealed burn wounds is well documented in Nigerian series and often presents late. Every unhealed area within an old burn scar should be biopsied rather than dressed indefinitely.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 12, 'Chronic wounds: time as a decision tool', 'In chronic wound care, time is not only a description of the wound but a tool for making decisions. A small number of evidence-based time thresholds tell the clinician when a treatment is working, when to change course and when to look for an alternative diagnosis. These sit alongside the TIME framework for wound bed preparation (covered in wc-6): TIME tells you what barrier to treat, and the clock tells you whether your treatment of it is succeeding.

| Time point | Rule | Action if missed |
|---|---|---|
| 2 weeks | Any wound that has not changed at all in about 2 weeks needs its plan reviewed | Reassess cause, bed, infection, adherence and dressing choice |
| 2 weeks (antimicrobial) | The "two-week challenge": give a topical antimicrobial dressing for about 2 weeks, then review | Stop the antimicrobial if infection has resolved or if there is no response; change strategy |
| 4 weeks | Venous leg ulcer: less than about 40% area reduction predicts failure to heal by 24 weeks | Reassess diagnosis, compression, infection, arterial supply |
| 4 weeks | Diabetic foot ulcer: less than about 50% area reduction predicts failure to heal by 12 weeks | Reassess offloading, infection, osteomyelitis, perfusion; consider advanced therapies |
| 4–6 weeks | Not healed after appropriate care: hard-to-heal by definition | Full holistic reassessment, specialist referral |
| 12 weeks | Ulcer not healed after 12 weeks of appropriate treatment | Biopsy to exclude malignancy or an atypical cause |
| Any time | Atypical features (rolled or raised edge, exophytic tissue, unusual site, bleeding, pain out of proportion) | Biopsy immediately; do not wait for 12 weeks |

### The four-week rules and their evidence

The four-week rules come from two influential cohort studies. **Kantor and Margolis (2000)** studied venous leg ulcers treated with compression and showed that the percentage change in ulcer area over the first 4 weeks was a strong prognostic index of healing at 24 weeks; ulcers that reduced by less than about 40% were unlikely to heal in that time. **Sheehan and colleagues (2003)**, using data from a diabetic foot ulcer trial, showed that a reduction of about 50% or more in area at 4 weeks predicted healing by 12 weeks, whereas ulcers that failed to reach this were unlikely to heal in that period despite good standard care.

These are prognostic, not therapeutic, rules. Failing the four-week test does not mean the wound will never heal; it means the current plan is unlikely to heal it in a reasonable time and should change. The test only works if the wound is accurately measured at baseline and at 4 weeks, with the same method each time.

### The twelve-week biopsy rule and malignancy

Malignancy can both cause an ulcer (basal cell carcinoma, squamous cell carcinoma, melanoma, including acral lentiginous melanoma of the sole, which is the commonest pattern in black Africans, and Kaposi sarcoma) and arise in a long-standing ulcer or scar (Marjolin''s ulcer). For this reason, most guidance recommends **biopsy of any ulcer that has not healed after about 12 weeks** of appropriate treatment, and immediate biopsy whenever the appearance is atypical.

**Marjolin''s ulcer** is the term for malignant change, usually squamous cell carcinoma, in a chronic wound or scar. The latency is long: the commonly quoted average is around 30 years after the original injury, although an acute form arising within a year is described. The clinical lesson is that a burn scar, chronic osteomyelitis sinus, venous ulcer or chronic tropical ulcer that has been present for years must be watched for life, and any change (new ulceration in a stable scar, rolled edges, exophytic growth, bleeding, smell, new pain or regional lymphadenopathy) is an indication for biopsy. Biopsy should be taken from the edge and the base, and multiple sites may be needed because malignant change can be patchy.

### Disease-specific clocks

- **Diabetic foot:** diabetic foot infection, especially with abscess, gas or necrotising features, is an emergency needing surgery within hours. Osteomyelitis is commonly treated with about 6 weeks of antibiotics if bone is not resected, and for a much shorter course (often days to about 3 weeks, depending on margins and guidance) after complete resection. Total contact casting or offloading must be continuous, because a single day of unprotected walking can undo weeks of healing.
- **Venous leg ulcers:** with good compression, many venous ulcers heal within about 12–24 weeks. Early endovenous ablation of superficial reflux, compared with deferred ablation, has been shown to shorten healing time (the EVRA trial). Recurrence is common, so compression is continued after healing.
- **Pressure injuries:** tissue damage can begin within hours of unrelieved pressure in vulnerable patients. Repositioning schedules (traditionally every 2 hours) should be individualised to the patient, the support surface and skin inspection, as current international guidance advises. A deep tissue pressure injury may take days to declare its full depth.
- **Buruli ulcer** (Mycobacterium ulcerans), endemic in parts of West Africa including southern Nigeria, is treated by WHO recommendation with **8 weeks** of combination antibiotics (rifampicin 10 mg/kg orally once daily with clarithromycin 7.5 mg/kg orally twice daily is the current regimen). Lesions may initially enlarge or new lesions appear during treatment (a paradoxical reaction), which does not mean treatment failure; surgery is generally deferred until the antibiotic course has had time to work.
- **Sickle cell leg ulcers** are notoriously slow, often taking months to heal, and recurrence is common; healing times should not be judged against the same clock as venous ulcers.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 13, 'Scars: maturation and the timing of interventions', 'Every full-thickness wound heals with a scar, and the scar keeps changing for many months. Understanding its timeline lets the surgeon counsel the patient realistically, start scar treatments at the right moment and avoid revising a scar that would have improved by itself.

| Time after healing | Typical scar appearance |
|---|---|
| 0–3 months | Red or dark, raised, firm, often itchy; contracting |
| 3–6 months | Peak of redness and firmness in many scars; hypertrophy becomes apparent if it is going to develop |
| 6–12 months | Gradual softening, flattening and fading |
| 12–18 months or more | Mature: pale (or pigmented in dark skin), flat, soft and supple; longer in children and in burns |

**Hypertrophic scars** usually appear within 1–3 months of healing, remain within the borders of the original wound and tend to regress, at least partly, over 1–2 years. **Keloids** may appear months or even years after the injury, extend beyond the borders of the original wound, do not regress spontaneously and recur frequently after excision alone. Both are more common in people of African descent, in children and young adults, and at sites of tension such as the presternal area, shoulders, upper back and earlobes.

### Timing of scar treatments

| Intervention | When to start | Duration |
|---|---|---|
| Massage and moisturising | Once the wound is fully epithelialised and stable | Throughout maturation |
| Silicone gel or sheet | Once fully epithelialised (usually 2–3 weeks after closure) | At least 12 hours a day, ideally longer, for at least 2–3 months; longer for high-risk scars |
| Pressure garments (burns) | Once grafts and healed areas tolerate pressure, about 2–3 weeks | About 23 hours a day at roughly 20–30 mmHg until the scar matures, often 6–12 months or more; refitted as they lose tension |
| Splinting across joints | From the first days after injury or grafting | Until the scar is mature and contracture risk has passed |
| Sun protection | From healing | At least the first 12 months |
| Intralesional triamcinolone | For established hypertrophic scars and keloids | Repeated at about 4–6 week intervals; concentration typically 10–40 mg/mL depending on site and thickness |
| Postoperative radiotherapy after keloid excision | Usually within the first 24–72 hours after excision | Short fractionated course, specialist protocol |
| Elective scar revision | After maturation, usually at least 12 months | Single procedure or staged |

These times reflect the evidence and expert consensus summarised in the international scar management guidelines (Mustoe and colleagues, 2002, and subsequent updates). Prevention measures (silicone, pressure, tape) work best when started early, during the proliferative and early remodelling phases; treatments for established scars can be started at any time.

### When to revise, and when not to wait

The general rule is to **defer elective scar revision until the scar is mature**, usually at least 12 months and longer in children and burns. Many scars that look poor at 3 months improve greatly by 12 months, and operating on an immature, inflamed scar risks a worse result. Patients should be told before their first operation that a scar takes a year or more to settle and should not be judged earlier.

The important exceptions, where early intervention is right, are:
- **Functional contractures** that are limiting movement or threatening a structure: ectropion with corneal exposure, neck contracture preventing intubation or causing deformity, microstomia, hand and joint contractures, and contractures that would distort a growing child''s skeleton. These are released early, without waiting for maturity.
- **Unstable scars** that repeatedly break down, and any scar with features suggestive of malignant change.
- **Grossly malpositioned closures** where an early revision clearly helps, for example a mismatched vermilion border.

In children with burn contractures, surgery is often staged and repeated through growth because the scar does not grow at the same rate as the skeleton; the clock here includes the timing of growth spurts.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 14, 'Other clinical clocks in wound care', 'A number of other time points recur in surgical wound care and in examinations. They are grouped here for convenience.

| Topic | Key time point |
|---|---|
| Surgical antibiotic prophylaxis | Within 60 minutes before incision (120 minutes for vancomycin and fluoroquinolones) |
| Redosing cefazolin | About every 4 hours during long operations, or after major blood loss |
| Duration of prophylaxis | Single dose or no longer than 24 hours for most clean and clean-contaminated operations |
| Surgical site infection definition | Within 30 days of surgery, or 90 days for selected procedures with an implant |
| Wound dressing after clean surgery | Leave undisturbed about 48 hours unless soaked or infection suspected |
| Showering after clean surgery | Usually permitted from about 48 hours |
| Negative pressure wound therapy | Dressing changes every 48–72 hours (more often if infected) |
| Tourniquet | Usually let down after about 2 hours in the upper limb, about 2–2.5 hours in the lower limb (guidance varies) |
| Tetanus-prone wound | Includes wounds needing surgical care that is delayed beyond about 6 hours |
| Necrotising soft tissue infection | Debridement within hours of diagnosis; return for a second look within about 24 hours |
| Compartment syndrome | Fasciotomy as soon as the diagnosis is made; muscle damage becomes irreversible within hours |
| Peripheral nerve regeneration | About 1 mm a day after an initial delay, so recovery is measured in months |

### Surgical site infection and prophylaxis timing

The timing of antibiotic prophylaxis follows from the biology of contamination. The antibiotic must be in the tissues at the moment bacteria are introduced, which is at incision, and must remain above the minimum inhibitory concentration until closure. Hence the standard recommendation to give the first dose **within 60 minutes before incision**, and within 120 minutes for agents that are infused slowly (vancomycin, fluoroquinolones). A dose given after the incision, or more than 2 hours before it, is associated with higher infection rates.

For cefazolin, the usual adult dose is 2 g intravenously (3 g in patients weighing 120 kg or more, according to the American guidelines), redosed about every 4 hours in long operations or after major blood loss. Prolonging prophylaxis beyond 24 hours does not reduce infection and promotes resistance and Clostridioides difficile infection.

The timing of surgical site infection itself is a diagnostic clue. Infection within the first 24–48 hours with rapidly spreading erythema, severe pain, bullae or systemic toxicity suggests beta-haemolytic streptococci or clostridia and needs urgent review for necrotising infection. Most staphylococcal and mixed infections appear around the fourth to seventh day.

### Tetanus and the time from injury

Tetanus remains a real risk in Nigeria, where immunisation coverage in adults is incomplete and wounds are often contaminated with soil. A wound is regarded as tetanus-prone if, among other things, it needs surgical intervention that is delayed for more than about 6 hours, has a large amount of devitalised tissue, is a puncture or bite, is contaminated with soil or manure, contains a foreign body, is associated with a compound fracture, or occurs in a patient with systemic sepsis.

Management depends on the immunisation history and the wound category: tetanus toxoid-containing vaccine for incompletely immunised or uncertainly immunised patients, and human tetanus immunoglobulin (commonly 250 IU intramuscularly, increased to 500 IU when more than 24 hours have passed or the wound is heavily contaminated, according to UK guidance) for tetanus-prone wounds in patients who are not fully immunised. Thorough wound debridement is as important as either. National schedules differ, so follow local guidance. The incubation period of tetanus is commonly 3–21 days, which is why a patient with a neglected wound may develop it after the wound has apparently healed.

### Nerve injury: a slower clock

Nerves associated with wounds run on their own, much slower timetable, and examiners often ask about it alongside skin healing.
- **Wallerian degeneration** of the axon distal to a division begins within hours to days. Distal muscle stimulation remains possible for only a few days, which is useful when identifying motor branches (for example of the facial nerve) at early exploration.
- **Regeneration** proceeds at roughly 1 mm a day (often remembered as about an inch a month) once axons have crossed the repair, after an initial delay of some weeks. Advancing Tinel''s sign is used to follow it, and the expected time to reach a muscle can be estimated from the distance.
- **Timing of repair:** a cleanly divided nerve in a clean wound is best repaired primarily. A nerve in a contaminated or crushed wound is tagged and repaired, or grafted, once the wound is clean, usually within the first few weeks.
- **Motor end plates** degenerate progressively after denervation, and useful motor recovery becomes unlikely if reinnervation has not occurred within about 12–18 months. This is why proximal injuries do worse and why nerve or tendon transfers are considered early when the distance is long.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 15, 'Factors that change the clock', 'All the time points above apply to healthy adults with clean wounds. Many local and systemic factors slow healing, and the surgeon must adjust expectations and time rules accordingly. Knowing which phase each factor affects helps predict which time point will be delayed.

| Factor | Phase mainly affected | Practical effect on timing |
|---|---|---|
| Infection and high bacterial burden | Prolonged inflammation | Delayed closure; graft loss in the first week; chronicity |
| Ischaemia and hypoxia | Proliferation (fibroblast, collagen, angiogenesis) | Slow granulation; poor graft take; delayed suture removal |
| Diabetes mellitus | Inflammation and proliferation | Slower healing, higher infection risk; extend suture times |
| Corticosteroids | Inflammation and proliferation | Lower strength curve; extend suture times; vitamin A is often used to counter the effect (doses vary) |
| Malnutrition, hypoalbuminaemia | Proliferation and remodelling | Slow healing, dehiscence |
| Vitamin C or zinc deficiency | Collagen synthesis | Failure to heal, breakdown of old scars (vitamin C) |
| Smoking | Vasoconstriction and hypoxia | Flap and wound necrosis; advise stopping at least 4 weeks before elective surgery |
| Previous radiotherapy | All phases; progressive endarteritis | Poor healing for years; prefer well-vascularised flaps |
| Chemotherapy | Proliferation | Delay elective surgery; timing of wound healing before restarting agents |
| Anaemia and sickle cell disease | Oxygen delivery | Slow healing, chronic ulcers |
| HIV infection, advanced | Inflammation | Slower healing in advanced disease with low CD4 counts |
| Oedema | Diffusion and perfusion | Slow healing; elevation and compression shorten healing time |
| Advanced age | All phases, slower | Longer times to epithelialisation and strength |

Anti-angiogenic agents such as bevacizumab are a specific example of a drug with a time rule: elective surgery is generally deferred for several weeks after the last dose, and the drug is not restarted until the wound has healed, because of the risk of dehiscence.

### Children

Children heal faster and more vigorously than adults. Epithelialisation is quicker, donor sites heal sooner, and sutures on the face can often be removed slightly earlier. However:
- Scars in children are more active and take longer to mature, often 18–24 months or more, and hypertrophic scarring after burns is common.
- Contractures in children interfere with growth and may recur as the child grows, so long-term follow-up is essential.
- Absorbable sutures and tissue adhesive avoid painful suture removal.
- The burn three-week rule applies; there is good evidence linking healing time and hypertrophic scarring in children.
- In Nigeria, scalds and flame burns are common in young children; time to presentation and early excision of deep areas are major determinants of outcome.

### The elderly

In older people every phase of healing is slower. Epithelialisation is delayed because the epidermis is thinner and has fewer appendages, the dermis is thinner, collagen synthesis is slower and the inflammatory response is blunted. Comorbidity (diabetes, arterial disease, heart failure), polypharmacy (steroids, anticoagulants), malnutrition and immobility are common. In practice:
- Expect donor sites, partial thickness burns and ulcers to take longer to heal.
- Extend suture removal times, particularly on the lower limb.
- Elderly skin tears and pretibial lacerations heal slowly and are best managed with careful apposition using adhesive strips rather than tight sutures, with expected healing over weeks.
- Paradoxically, elderly scars usually mature faster and become less hypertrophic than those of younger people.

### Pregnancy

Pregnancy does not, by itself, prevent normal healing, but several time-related issues arise. Elective scar revisions and aesthetic procedures are deferred until after delivery and breastfeeding. Keloids and hypertrophic scars may become more active during pregnancy. Caesarean section wounds follow the usual timeline; obesity, diabetes, prolonged labour and emergency surgery increase the risk of infection, which usually appears in the first week. Intralesional steroids and radiotherapy for keloids are generally avoided in pregnancy, and the safety of each drug used on a wound should be checked. Burns in pregnancy follow the same depth and timing rules, with additional obstetric considerations for resuscitation and fetal monitoring.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 16, 'Applying time rules in a resource-limited setting', 'The time rules in this lecture are robust, but applying them in a busy Nigerian teaching hospital, a general hospital or a rural clinic requires adaptation. The aim is not to abandon the rules because resources are limited, but to use them to prioritise.

**Estimate biological time, not calendar time.** A patient may present days or weeks after injury. Ask when and how the injury occurred, what has been applied, and whether the wound has been sutured elsewhere. Then examine the wound and decide where it sits on the healing timeline: is it contaminated and inflamed, granulating, epithelialising, or chronic and stalled? Manage the wound you see, not the one the calendar predicts.

**Use time rules to triage.** Open fractures, hand injuries, necrotising infections, compartment syndrome, compromised flaps and major burns need action measured in hours. Clean lacerations can wait a little for a properly equipped closure. Chronic ulcers need regular, measured review rather than urgent surgery.

**Document time.** Record the date and time of injury, the time of presentation, the time antibiotics were given, the time of debridement, and the date of every wound measurement. Without dates, no time rule can be applied, and progress cannot be audited.

### Practical tools when equipment is scarce

- **Measurement:** a paper ruler, a sterile transparent film tracing and a dated phone photograph with a ruler in frame are enough to apply the four-week and twelve-week rules. Keep tracings in the case notes.
- **Wound charts:** a simple chart with columns for date, size, bed tissue, exudate, edge and plan makes it obvious when a wound has stalled for two weeks.
- **Graft inspection:** where negative pressure devices are unavailable, a tie-over bolster or simple foam and crepe dressing with immobilisation achieves good take; inspect on time and evacuate any haematoma.
- **Improvised negative pressure:** improvised systems using sterile gauze or foam, transparent film and wall or portable suction have been widely described in low-resource settings; change on the same 48–72 hour schedule and stop if the seal or suction cannot be maintained.
- **Scar care:** where silicone and custom pressure garments are unaffordable, massage with plain emollient, early splinting, locally tailored pressure garments and clear advice to wait a year before judging the scar still help.
- **Follow-up:** many patients cannot afford frequent visits. Agree specific dates tied to the biology (graft inspection at about the fifth day, suture removal by site, four-week ulcer measurement, three-month scar review) rather than open-ended "come back if there is a problem".

### Common sources of delay and how to reduce them

| Source of delay | Consequence | Mitigation |
|---|---|---|
| Presentation after traditional or home treatment | Infected, deeper wounds; tetanus risk | Public education; treat as contaminated; check tetanus status |
| Waiting for theatre space | Missed golden period for open fractures; late burn excision | Prioritise time-critical cases; local anaesthetic procedures where safe; early debridement in the emergency theatre |
| Cost of dressings and antibiotics | Interrupted treatment; chronicity | Use cheap effective options (saline, honey where appropriate, simple dressings); avoid prolonged costly antimicrobials without review |
| Loss to follow-up | Contractures, missed malignancy, unhealed ulcers | Fixed review dates, phone contact, teaching the family wound care |
| Delay in histology results | Missed malignancy in chronic ulcers | Biopsy early; track results actively |

The common thread is that time lost early cannot be recovered later. A day of delay in an open fracture, a compromised flap or a deep burn can cost weeks of treatment and a worse final result.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 17, 'Exam tips', '- Draw the healing timeline as overlapping curves with the dominant cell in each phase; examiners like to see that the phases overlap
- Quote the strength figures at 1 week, 3 weeks and 3 months, then explain that late strength comes from cross-linking, not collagen quantity
- When asked about the golden period, state the classical 6 hours and then explain why modern practice judges the wound rather than the clock
- Describe graft take as a timetable (adherence, imbibition, inosculation, revascularisation) and link each cause of graft failure to the period it disrupts
- Explain the three-week rule for burns with Deitch''s data on healing time and hypertrophic scarring
- For chronic ulcers, name the four-week area reduction thresholds and the twelve-week biopsy rule, and mention Marjolin''s ulcer with its long latency
- Distinguish primary from secondary graft contraction: primary is greatest in full-thickness grafts, secondary in thin split-thickness grafts
- In a viva on open fractures, give the sequence of time points (antibiotics, debridement, cover) and cite Godina for early cover'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'content', 18, 'Common mistakes to avoid', '- Closing a heavily contaminated, crushed or bitten wound primarily because the patient arrived "within 6 hours"
- Removing lower-limb or back sutures at day five and getting a dehiscence or a stretched scar
- Leaving facial sutures for ten days and producing railroad track marks
- Waiting six weeks for a deep partial-thickness burn to heal by itself instead of grafting it by about three weeks
- Judging burn depth once on admission and never reassessing it at 48–72 hours
- Leaving a graft dressing undisturbed for a week despite fever, smell or strike-through discharge
- Continuing the same chronic wound treatment for months without measuring the wound against time
- Dressing an unhealed area in an old burn scar for years without a biopsy
- Revising an immature scar at three months when it would have improved with time
- Delaying release of a functional contracture (ectropion, neck, hand) to wait for scar maturity'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'key_points', 19, 'Key points', '- A chronic (hard-to-heal) wound is defined by failure against an expected timeline: not healed after 4–6 weeks of appropriate care, or more than 3 months in many research definitions
- Healing phases overlap: haemostasis in minutes, inflammation day 0 to about day 4–6, proliferation day 3 to week 3, remodelling week 3 to 1–2 years
- Neutrophils peak at 24–48 hours; macrophages dominate from 48–72 hours and are the essential cell of healing; collagen synthesis peaks at 2–3 weeks
- A sutured incision is sealed by epithelium in 24–48 hours, but its strength is only about 3–5% at 1 week, 20% at 3 weeks and 80% at 3 months, never 100%
- Late gain in strength comes from collagen cross-linking and reorganisation, not from more collagen
- The golden period is a warning, not a rule: contamination, dead tissue, blood supply and debridement quality matter more than the number of hours
- Contaminated wounds are debrided and left open, with delayed primary closure at about 3–5 days
- Open fractures: antibiotics within about 1 hour, debridement within 12–24 hours (immediately if heavily contaminated), definitive cover within about 72 hours
- Suture removal: eyelids and face 3–5 days, neck 5–7, scalp 7–10, trunk and upper limb 10–14, lower limb 14, joints, palms and soles 14–21 days
- Graft take: imbibition 0–48 hours, inosculation 48–72 hours, revascularisation from day 3–5; inspect at about day 3–5, earlier if haematoma or infection is suspected
- Most free flap failures occur in the first 48–72 hours; pedicled flaps are usually divided at 2–3 weeks
- Burns not expected to heal in 2–3 weeks should be excised and grafted; reassess depth at 48–72 hours and aim to excise deep burns within about 5 days
- Chronic wounds: less than 40% (venous) or 50% (diabetic) area reduction at 4 weeks means change the plan; biopsy any ulcer unhealed at 12 weeks, or earlier if atypical
- Scars mature over 12–18 months or longer; defer elective revision until maturity, but release functional contractures early'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 'clinical_pearls', 20, 'Clinical pearls', '- If a wound has not changed in two weeks, the plan has not worked: change the plan, not just the dressing
- A graft that is pink and adherent at the fifth day will usually take; a haematoma found under it needs evacuating that same day
- Face sutures out at four to five days with tapes afterwards; palm and sole sutures not before two weeks
- Tell every patient before surgery that a scar takes a year or more to settle, so nobody judges the result at six weeks
- Burn resuscitation starts at the time of burning; a patient who arrives four hours late has only four hours left for the first half of the fluid
- A red, swollen knuckle a day after a fight is a human bite into the joint until proven otherwise, regardless of what the patient says
- Rapidly spreading erythema and severe pain within 24–48 hours of surgery is not a routine wound infection; think of streptococci, clostridia and necrotising infection
- In a chronic ulcer with a rolled or heaped edge, biopsy today; the twelve-week rule is the latest point, not the earliest');
    INSERT INTO article_references (article_id, reference_number, citation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 1, 'Williams NS, O''Connell PR, McCaskie AW, eds. Bailey and Love''s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 2, 'Chung KC, ed. Grabb and Smith''s Plastic Surgery. 8th ed. Philadelphia: Wolters Kluwer; 2020.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 3, 'Gurtner GC, Werner S, Barrandon Y, Longaker MT. Wound repair and regeneration. Nature. 2008;453(7193):314–321.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 4, 'Levenson SM, Geever EF, Crowley LV, Oates JF, Berard CW, Rosen H. The healing of rat skin wounds. Ann Surg. 1965;161:293–308.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 5, 'Godina M. Early microsurgical reconstruction of complex trauma of the extremities. Plast Reconstr Surg. 1986;78(3):285–292.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 6, 'Deitch EA, Wheelahan TM, Rose MP, Clothier J, Cotter J. Hypertrophic burn scars: analysis of variables. J Trauma. 1983;23(10):895–898.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 7, 'Cubison TCS, Pape SA, Parkhouse N. Evidence for the link between healing time and the development of hypertrophic scars (HTS) in paediatric burns due to scald injury. Burns. 2006;32(8):992–999.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 8, 'Janzekovic Z. A new concept in the early excision and immediate grafting of burns. J Trauma. 1970;10(12):1103–1108.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 9, 'Kantor J, Margolis DJ. A multicentre study of percentage change in venous leg ulcer area as a prognostic index of healing at 24 weeks. Br J Dermatol. 2000;142(5):960–964.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 10, 'Sheehan P, Jones P, Caselli A, Giurini JM, Veves A. Percent change in wound area of diabetic foot ulcers over a 4-week period is a robust predictor of complete healing in a 12-week prospective trial. Diabetes Care. 2003;26(6):1879–1882.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 11, 'Mustoe TA, Cooter RD, Gold MH, et al. International clinical recommendations on scar management. Plast Reconstr Surg. 2002;110(2):560–571.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 12, 'Bratzler DW, Dellinger EP, Olsen KM, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195–283.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 13, 'British Orthopaedic Association and British Association of Plastic, Reconstructive and Aesthetic Surgeons. BOAST: Open fractures. British Orthopaedic Association; 2017.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 14, 'National Institute for Health and Care Excellence. Fractures (complex): assessment and management (NG37). London: NICE; 2016.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 15, 'World Health Organization. Treatment of Mycobacterium ulcerans disease (Buruli ulcer): guidance for health workers. Geneva: WHO; 2012.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 16, 'Phillips RO, Robert J, Abass KM, et al. Rifampicin and clarithromycin (extended release) versus rifampicin and streptomycin for limited Buruli ulcer lesions: a randomised, open-label, non-inferiority phase 3 trial. Lancet. 2020;395(10232):1259–1267.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 17, 'Gohel MS, Heatley F, Liu X, et al. A randomized trial of early endovenous ablation in venous ulceration (EVRA). N Engl J Med. 2018;378(22):2105–2114.');
    INSERT INTO article_self_assessments (article_id, question_number, question_text, option_a, option_b,
                                          option_c, option_d, option_e, correct_option, explanation) VALUES
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 1, 'A 25-year-old man has a clean, sharp 4 cm laceration of the forearm closed in the emergency room. On the third day he asks why he still has to keep the wound protected when "the skin has already sealed". Which statement best describes the wound at this point?', 'The wound is sealed by epithelium but has very little tensile strength, and the sutures are carrying the load', 'The wound has about 20% of the strength of normal skin, so the sutures can safely be removed', 'Collagen synthesis has peaked and the wound is entering the remodelling phase', 'Neutrophils have disappeared and fibroblasts are the only cells present', 'The wound has reached its maximum strength and only cosmetic maturation remains', 'A', 'A sutured incision is sealed by migrating keratinocytes within 24–48 hours, but on the third day it is still in the lag phase with almost no tensile strength; the sutures hold it together. About 20% strength is reached only at about three weeks. Collagen synthesis peaks at 2–3 weeks, not on the third day. Inflammatory cells, especially macrophages, are still abundant. A scar never reaches more than about 80% of normal strength, and that takes months.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 2, 'In an experimental model, a clean incised skin wound is studied after selective depletion of one cell type. Healing is markedly impaired, with poor fibroblast proliferation and little angiogenesis. Which cell type was most probably depleted?', 'Neutrophils', 'Lymphocytes', 'Mast cells', 'Macrophages', 'Eosinophils', 'D', 'The macrophage, dominant from about 48–72 hours, is the essential cell of healing. It removes debris and secretes PDGF, TGF-beta, VEGF and fibroblast growth factors that drive fibroblast proliferation, collagen synthesis and angiogenesis, so its loss impairs repair. Neutrophil depletion does not stop a clean wound from healing because their main role is clearing bacteria. Lymphocytes and mast cells modulate healing but are not essential. Eosinophils have no central role in normal skin repair.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 3, 'A 45-year-old woman is planning to return to work as a market trader carrying heavy loads after an elective midline laparotomy. At six weeks, approximately what proportion of the strength of unwounded fascia does her wound have, and what is the main determinant of later gain?', 'About 10%; gain comes from further collagen deposition', 'About 50%; gain comes mainly from collagen cross-linking and reorganisation', 'About 80%; no further gain occurs after this point', 'About 100%; the fascia is fully healed', 'About 20%; gain comes from fibrin deposition', 'B', 'Wounds have roughly 50% of the strength of unwounded tissue at about six weeks and approach 80% by three months. Collagen content plateaus at about three weeks, so the later gain comes from cross-linking, type III to type I replacement and alignment of fibres rather than more collagen. Ten to twenty percent corresponds to the second and third weeks. Eighty percent is reached at about three months, and full strength is never regained. Fibrin contributes only in the first days.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 4, 'A 30-year-old farmer presents 5 hours after a hoe injury to the leg. The wound is 8 cm long, contaminated with soil and manure, with crushed, dusky muscle at its base. What is the most appropriate management of the wound?', 'Primary closure because he presented within the golden period of 6 hours', 'Primary closure over a drain with prolonged antibiotics', 'Thorough debridement, leave open, and plan delayed primary closure at about 3–5 days', 'Immediate split-thickness skin grafting after washout', 'Dressings alone, allowing healing by secondary intention over the following months', 'C', 'A crushed, soil-contaminated wound with devitalised muscle is unsafe to close at any time, so the golden period is irrelevant. It should be debrided, irrigated, left open and reassessed, with delayed primary closure at about 3–5 days once clean. Primary closure, with or without a drain, traps bacteria and dead tissue. A graft on an unprepared, contaminated bed will fail. Secondary intention across a leg wound of this size is slow and leaves a poor scar when closure is achievable.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 5, 'A 7-year-old girl had a dog bite laceration of the cheek 14 hours ago. The wound is clean-edged after irrigation, with no tissue loss. Her immunisations are up to date and rabies post-exposure prophylaxis has been arranged. What is the most appropriate wound management?', 'Leave open for delayed primary closure at five days', 'Allow healing by secondary intention', 'Debride and apply a full-thickness skin graft', 'Leave open and close at three weeks after scar maturation', 'Thorough irrigation and debridement, then primary closure', 'E', 'Facial dog bites are usually closed primarily after thorough irrigation and minimal debridement, even many hours after injury, because the rich facial blood supply lowers the infection risk and leaving the wound open gives a poor cosmetic result. Delayed primary closure suits contaminated limb bites and late hand bites. Secondary intention on the cheek causes contraction and distortion. A graft is unnecessary without tissue loss. Waiting three weeks makes no biological sense and is not a recognised strategy.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 6, 'A 28-year-old motorcyclist arrives with a Gustilo type IIIB open tibial fracture. Theatre access is limited and the team asks which time point is most strongly associated with the risk of deep infection and should be achieved first. What is the most appropriate answer?', 'Definitive soft tissue cover within 7 days', 'Intravenous antibiotics as soon as possible, ideally within 1 hour of injury', 'Internal fixation within 24 hours', 'Wound swab culture before any antibiotic is given', 'Free flap cover within 6 hours', 'B', 'Early antibiotic administration, ideally within an hour of injury, is the first and one of the most important time-critical steps in open fracture care; delay is strongly associated with deep infection. Debridement then follows within 12–24 hours, and definitive cover within about 72 hours, not seven days. Free flap cover within six hours is neither realistic nor required. Fixation timing matters but follows debridement. Swabbing before antibiotics adds nothing useful and delays treatment.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 7, 'A 40-year-old man is to have free flap reconstruction of an open lower leg fracture after debridement. Based on the landmark work of Godina, within what time from injury should definitive cover ideally be achieved?', 'Within 6 hours', 'Within 24 hours', 'Within 72 hours', 'Between 2 and 6 weeks', 'After 3 months, once the fracture has united', 'C', 'Godina (1986) showed that free flaps done within 72 hours of injury had lower failure and infection rates and shorter hospital stays than those in the subacute period, and current guidance aims for definitive cover within about 72 hours. Six or 24 hours is not required and may precede adequate debridement. Cover in the subacute period of Godina (72 hours to 3 months), which includes two to six weeks, was associated with more flap failure and infection. Waiting for union leaves bone and metalwork exposed and is unacceptable.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 8, 'A 35-year-old woman had excision of a naevus from the upper eyelid with fine non-absorbable sutures. On which day are the sutures most appropriately removed?', 'Days 3–5', 'Days 7–10', 'Days 10–14', 'Day 14', 'Days 14–21', 'A', 'Eyelid skin is thin, well vascularised and under little tension, so it heals fast and shows suture marks early; sutures are removed at about 3–5 days. Seven to ten days is the scalp figure, ten to fourteen days the trunk and upper limb, fourteen days the lower limb, and fourteen to twenty-one days the palms, soles and joints. Leaving eyelid sutures for a week or more risks epithelialised tracks and railroad scars.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 9, 'A 60-year-old diabetic woman on long-term prednisolone had a 10 cm laceration on the shin sutured. When should her sutures be removed?', 'At day 5, to reduce suture marks', 'At day 7, as for most limb wounds', 'At day 10, the standard time for the upper limb', 'At 14 days or later, with removal of alternate sutures first and taping afterwards', 'Never; non-absorbable sutures should be left to extrude', 'D', 'Lower-limb sutures are normally removed at about 14 days, and diabetes, steroids and age slow the gain in strength, so removal should be at least this late, often staged with alternate sutures first and supported by tapes. Removal at five, seven or ten days risks dehiscence in a slow-healing, tension-bearing wound. Leaving non-absorbable sutures indefinitely causes infection of the suture tracks and railroad scarring.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 10, 'A 50-year-old man has a split-thickness skin graft to a leg wound. At what period after grafting does the graft survive mainly by absorbing plasma-like fluid from the bed?', 'Days 3–5', 'Days 5–7', 'Weeks 2–4', 'Months 3–6', 'The first 48 hours', 'E', 'Plasmatic imbibition sustains the graft by diffusion of fluid from the bed during the first 48 hours. Inosculation, the end-to-end linking of graft and bed capillaries, follows at about 48–72 hours, and revascularisation by new vessel ingrowth is established from about day 3–5. Weeks two to four mark the start of reinnervation. By three to six months the graft is mature, and imbibition plays no role.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 11, 'A 22-year-old man has a split-thickness skin graft to a forearm defect. On the second postoperative day he has a fever, the dressing smells and there is green strike-through. What is the most appropriate next step?', 'Leave the dressing undisturbed until the planned inspection at day 7', 'Take down the dressing now, inspect the graft and treat any infection or collection', 'Start oral antibiotics and review at day 5 without disturbing the graft', 'Return to theatre to remove the graft and regraft immediately', 'Apply a further layer of dressing over the existing one', 'B', 'Fever, smell and strike-through on the second day suggest infection or a collection under the graft, which destroys it within the critical first 3–5 days. The dressing must be taken down early, the graft inspected, collections evacuated and infection treated, often with topical and systemic agents guided by culture. Waiting until day five or seven risks complete graft loss. Antibiotics alone without inspection miss collections. Immediate regrafting onto an infected bed would fail.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 12, 'A 9-year-old boy with a burn of the dorsum of the hand is to have reconstruction. The surgeon chooses a full-thickness graft rather than a thin split-thickness graft over the hand. What is the main time-related reason?', 'Full-thickness grafts take faster because they are thicker', 'Full-thickness grafts show less primary contraction', 'Full-thickness grafts show less secondary contraction during the following months', 'Full-thickness grafts do not need inspection in the first week', 'Full-thickness donor sites heal by epithelialisation within 7 days', 'C', 'Secondary contraction, the shrinkage of a healed graft and its bed over the following weeks and months, is greatest in thin split-thickness grafts and least in full-thickness grafts, which matters over mobile areas such as the hand. Primary contraction, immediate recoil from elastin, is actually greatest in full-thickness grafts. Thicker grafts revascularise less readily, not faster. All grafts need timely inspection. Full-thickness donor sites must be closed directly because no appendages remain.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 13, 'A free anterolateral thigh flap was used to reconstruct a scalp defect. Twenty hours after surgery the nurse reports that the flap is purple, swollen and tense, with very brisk capillary refill, and pinprick produces dark blood. What is the most appropriate next step?', 'Immediate return to theatre for exploration of the anastomosis', 'Observation with hourly monitoring until 72 hours', 'Elevate the head and review in the morning', 'Start an oral anticoagulant and recheck in 24 hours', 'Wait for demarcation and debride the flap after 2 weeks', 'A', 'A purple, tense flap with brisk refill and dark bleeding indicates venous congestion, the commonest cause of early free flap failure. Most failures occur in the first 48–72 hours and salvage rates fall with every hour, so immediate re-exploration is needed. Observation, elevation or overnight review waste time. Oral anticoagulation does not correct a thrombosed vein. Waiting for demarcation accepts flap loss that could have been salvaged.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 14, 'A 26-year-old man had a groin flap to cover a dorsal hand defect. On what timescale is division of the pedicle usually planned?', 'At 48–72 hours, once inosculation has occurred', 'At 5–7 days, once the skin has sealed', 'At 6 months, once the scar is mature', 'At 2–3 weeks, once the flap has gained blood supply from its new bed', 'At 12 weeks, once the wound has 80% of its strength', 'D', 'Pedicled flaps such as groin, cross-finger and cross-leg flaps are usually divided at about 2–3 weeks, when the flap has developed enough blood supply from the recipient bed; a clamp test can confirm readiness. Forty-eight to seventy-two hours describes graft inosculation, not flap independence. Five to seven days is too early. Waiting six months or twelve weeks keeps the hand tethered to the groin, causing stiffness, with no benefit.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 15, 'A 32-year-old woman sustains a flame burn of the forearm. On admission the depth appears mixed. When is the depth best reassessed to decide on surgery?', 'Within the first 6 hours, before oedema develops', 'At about 48–72 hours, when the zone of stasis has declared itself', 'At 3 weeks, when the burn has healed or not', 'At 6 weeks, when granulation is established', 'Depth never changes, so a single assessment is sufficient', 'B', 'Burn depth evolves over the first 48–72 hours as the zone of stasis either recovers or progresses to necrosis depending on resuscitation, infection and oedema, so depth should be reassessed then. Assessment in the first hours is only an estimate. Waiting three or six weeks to decide misses the window for early excision and increases hypertrophic scarring. The statement that depth never changes is wrong and leads to under-treatment.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 16, 'A 14-year-old girl has a scald of the chest treated with dressings. At day 18 it is still only partly healed with a mottled base and sluggish capillary refill. What is the most appropriate management?', 'Continue dressings until healed, however long it takes', 'Apply pressure garments now over the unhealed areas', 'Start intralesional triamcinolone to prevent hypertrophic scarring', 'Defer surgery until the scar matures at 12 months', 'Excision of the unhealed deep areas and split-thickness skin grafting', 'E', 'This is a deep partial-thickness burn that will not heal within about three weeks, and the risk of hypertrophic scarring rises sharply beyond this point (about three-quarters of sites healing after 21 days scar). Excision and grafting shortens healing and reduces scarring. Continuing dressings indefinitely accepts a high risk of hypertrophic scars and contracture. Pressure garments and steroid injections are used after healing, not on open wounds. Waiting a year is for scar revision, not unhealed burns.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 17, 'A 70 kg man with a 40% total body surface area flame burn arrives 4 hours after injury, having received no fluid. Using the ATLS 10th edition rate of 2 mL/kg/% TBSA for an adult thermal burn, how should the first half of the 24-hour volume be given?', '2,800 mL over the next 8 hours', '2,800 mL over the next 4 hours', '5,600 mL over the next 24 hours at a constant rate', '5,600 mL over the next 4 hours', '2,800 mL over the next 16 hours', 'B', 'The 24-hour volume is 2 x 70 x 40, which is 5,600 mL; half (2,800 mL) is due in the first 8 hours timed from the burn, not from arrival. Four hours have already passed, so the 2,800 mL must be given over the remaining 4 hours, then titrated to urine output. Giving it over 8 or 16 hours ignores the time already lost. A constant 24-hour rate under-resuscitates early. 5,600 mL over 4 hours is the historical Parkland 4 mL figure, now replaced for adult thermal burns.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 18, 'A 55-year-old woman with a venous leg ulcer has had good compression for 4 weeks. The ulcer area has fallen from 20 cm² to 17 cm². Her ankle–brachial pressure index is 1.0. What is the best interpretation and action?', 'Healing is on track; continue the same treatment for another 3 months', 'The ulcer has failed to heal; amputate', 'Compression has failed; stop it permanently', 'Healing by 24 weeks is unlikely; reassess the diagnosis, adherence, infection and reflux, and change the plan', 'Immediate wide excision for presumed malignancy', 'D', 'A 15% area reduction at four weeks is well below the roughly 40% threshold that predicts healing of a venous ulcer by 24 weeks (Kantor and Margolis). The plan should change: confirm the diagnosis, check adherence and bandaging, treat infection and consider superficial venous ablation. Continuing unchanged wastes months. Stopping compression removes the treatment of the cause. Amputation and wide excision are not indicated without other features; biopsy is reserved for atypical or 12-week non-healing ulcers.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 19, 'A 58-year-old man with diabetes has a plantar forefoot ulcer offloaded in a total contact cast. Over 4 weeks the area has reduced by 25%. There is no clinical infection. According to Sheehan and colleagues, what does this predict?', 'Healing is unlikely within 12 weeks on the current plan', 'Healing is certain within 12 weeks', 'The ulcer is malignant and needs biopsy today', 'Osteomyelitis is confirmed', 'Offloading can now be stopped', 'A', 'Sheehan and colleagues showed that diabetic foot ulcers with less than about 50% area reduction at four weeks are unlikely to heal by 12 weeks despite good care, so the plan should be reviewed: perfusion, occult infection or osteomyelitis, adherence to offloading and adjunctive therapies. Slow healing does not confirm osteomyelitis or malignancy, though both should be considered. Healing cannot be called certain. Stopping offloading would make healing even less likely.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 20, 'A 62-year-old man has had an ulcer within an old childhood flame burn scar on his leg for 8 months, dressed by a nurse at a health centre. The edge has become raised and everted and it bleeds easily. What is the most appropriate next step?', 'Change to a silver dressing for two weeks', 'Wait until 12 weeks of specialist treatment before biopsy', 'Biopsy of the edge and base now', 'Apply a split-thickness skin graft', 'Start intralesional triamcinolone injections', 'C', 'A chronic ulcer in an old burn scar with a raised, everted, bleeding edge suggests Marjolin''s ulcer, squamous cell carcinoma arising after a long latency. Atypical features call for immediate biopsy of the edge and base; the twelve-week rule is the latest point for biopsy, not the earliest. An antimicrobial dressing treats bacterial burden, not cancer. Grafting over an undiagnosed malignancy is dangerous. Steroid injection is for hypertrophic scars and keloids.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 21, 'A 24-year-old woman with a healed caesarean section wound four months ago complains that the scar is red, raised and itchy but confined to the incision. She asks for surgical revision now. What is the most appropriate advice?', 'Immediate excision and resuturing, because early revision gives the best result', 'Excision followed by radiotherapy', 'No treatment is possible; the scar is permanent', 'Laser resurfacing now as definitive treatment', 'Silicone and massage, with review; elective revision only after maturation at about 12 months or more', 'E', 'A red, raised, itchy scar within the incision at four months is an immature or hypertrophic scar, which often improves with time, silicone and massage, and intralesional steroid if needed. Elective revision is deferred until maturity, at least 12 months. Early excision of an immature scar risks a worse result. Radiotherapy after excision is a keloid strategy. Saying nothing can be done is wrong. Laser may have a role but is not the definitive first step.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 22, 'A 6-year-old boy has a burn scar contracture of the lower eyelid, 3 months after healing, with ectropion and corneal exposure. The parents were told to wait a year for the scar to mature. What is the most appropriate management?', 'Wait 12–18 months for the scar to mature, with lubricants', 'Pressure garment to the face for six months before deciding', 'Intralesional triamcinolone injections at 4–6 week intervals', 'Early release of the contracture with a full-thickness graft', 'Silicone gel alone until maturation', 'D', 'The rule to defer revision until scar maturity does not apply to functional contractures. Ectropion with corneal exposure threatens the eye and needs early release, usually with a full-thickness graft, which resists secondary contraction. Waiting a year risks exposure keratopathy and corneal ulceration. Pressure garments, steroid injections and silicone may help scar quality but cannot correct an established contracture threatening the cornea.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 23, 'A 30-year-old woman has an earlobe keloid excised. The surgeon plans adjuvant treatment to reduce recurrence. Which timing is most appropriate?', 'Radiotherapy started within about 24–72 hours of excision', 'Radiotherapy started at 6 months if the keloid recurs', 'Intralesional steroid only after the keloid has fully recurred', 'No adjuvant treatment until 12 months have passed', 'Pressure therapy started only at 6 months', 'A', 'Keloids recur frequently after excision alone. Adjuvant radiotherapy is most effective when given early, usually within the first 24–72 hours after excision, while fibroblasts are proliferating; postoperative steroid injections or earlobe pressure clips are alternatives started early. Waiting for recurrence or for twelve months allows the keloid to re-form. Pressure started at six months is too late to influence the early fibroblast response. Specialist radiotherapy protocols vary.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 24, 'A 40-year-old man undergoes a 5-hour elective reconstruction with cefazolin prophylaxis. According to standard guidance, which of the following is the most appropriate prophylaxis schedule?', 'First dose at the end of surgery and continued for 5 days', 'First dose 3 hours before incision, with no redosing', 'First dose within 60 minutes before incision, redosed at about 4 hours, stopped within 24 hours', 'First dose 30 minutes after incision and continued until drains are removed', 'First dose on the ward the night before, then oral antibiotics for a week', 'C', 'Prophylactic antibiotics must be in the tissues at incision and maintained until closure, so cefazolin is given within 60 minutes before incision and redosed at about four hours in long cases or after major blood loss. Prophylaxis beyond 24 hours does not reduce infection and promotes resistance. A dose after incision, at the end of surgery or more than two hours before incision is associated with higher infection rates, and the night-before dose is far too early.'),
      ('7a1d0c4e-5b2f-4c3a-9e10-000000000105', 25, 'A 38-year-old farmer from southern Nigeria has a painless, undermined ulcer on the forearm confirmed as Buruli ulcer by PCR. After 4 weeks of rifampicin and clarithromycin the ulcer is slightly larger. What is the most appropriate action?', 'Stop antibiotics and perform wide excision immediately', 'Continue the full 8-week antibiotic course, recognising a possible paradoxical reaction, and reassess before surgery', 'Switch to topical antibiotics only', 'Stop treatment as the organism is resistant', 'Amputate the limb to prevent spread', 'B', 'WHO recommends eight weeks of rifampicin with clarithromycin for Buruli ulcer. Lesions can enlarge or new lesions appear during or after treatment as a paradoxical immune reaction, which does not indicate failure. The course should be completed and the wound reassessed; surgery such as debridement or grafting is planned once the antibiotics have had time to act. Stopping early, assuming resistance, or switching to topical agents risks relapse. Amputation is never the response to a slowly responding ulcer.');
    added := added + 1;
  END IF;

  RAISE NOTICE 'Wound care CME: % article(s) added, % already present', added, 6 - added;
END
$wound$;

COMMIT;
