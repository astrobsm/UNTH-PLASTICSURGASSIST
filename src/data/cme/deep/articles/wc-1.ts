import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Principles of Modern Wound Care: From Assessment to Closure',
  overview: `Every wound heals by the same biology, but every hard-to-heal wound stalls for its own reason. Modern wound care is therefore not the choice of a dressing: it is a disciplined clinical sequence that a surgeon can apply to any wound, from a fresh laceration to a ten-year-old leg ulcer. The sequence is: assess the whole patient and the wound; find and treat the cause; cleanse; remove non-viable tissue; control bacterial burden and recognise infection early; maintain a moist but not wet wound bed with a dressing chosen for what the wound needs today; optimise nutrition, glycaemia, perfusion and oxygenation; use adjuncts such as negative pressure wound therapy where they add value; close the wound by the simplest reliable method on the reconstructive ladder; and document everything in a way that shows whether the plan is working.

This lecture develops each of those principles in depth for the junior resident preparing for the WACS and NPMCN Part I examinations and working on a busy Nigerian surgical ward. It begins with definitions, wound classification and what is genuinely known about the burden of wounds globally and in West Africa. It then reviews the biology of healing and the reasons wounds fail, before working through holistic assessment, investigations and their interpretation, treatment of the underlying cause, cleansing, debridement, infection and biofilm, dressings, negative pressure wound therapy, nutrition and systemic optimisation, the reconstructive ladder, pain control, documentation and special patient groups. Throughout, it gives the options that work when advanced products are not on the shelf.

Wound bed preparation and the TIME framework (Tissue, Infection/inflammation, Moisture, Edge) are the organising idea of chronic wound care. They are summarised briefly here because a separate article in this section (wc-6, The TIME Framework) covers them in full; read the two together. This article gives depth to everything that surrounds TIME: the assessment that must come before it, the causes it cannot treat on its own, and the surgical closure that should follow it.`,
  learningObjectives: [
    'Define acute, chronic (hard-to-heal) and complex wounds, and classify wounds by aetiology, depth, contamination and tissue type',
    'Take a holistic wound history and perform a systematic wound examination, recording measurements that allow progress to be judged',
    'Request and interpret the key investigations in wound care: ABPI and toe pressures, blood glucose and HbA1c, albumin and haemoglobin, wound and tissue cultures, imaging and biopsy',
    'Identify and treat the underlying cause of the common chronic wounds: venous, arterial, diabetic, pressure, sickle cell, infective and malignant ulcers',
    'Choose an appropriate cleansing solution, method of debridement and dressing for a given wound bed, and state when debridement is contraindicated',
    'Distinguish contamination, colonisation, local, spreading and systemic infection, and prescribe topical or systemic antimicrobials appropriately',
    'State the mechanisms, indications, contraindications and complications of negative pressure wound therapy, including improvised systems',
    'Plan wound closure using the reconstructive ladder and elevator, and recognise the requirements for skin graft take',
    'Document a wound so that healing can be measured, and recognise when a plan is failing and must change',
  ],
  sections: [
    {
      title: 'Definitions, classification and burden of wounds',
      content: `A **wound** is a disruption of the normal anatomical structure and function of the skin and the tissues beneath it. The disruption may be caused by trauma, surgery, heat, cold, chemicals, radiation, pressure, ischaemia, infection or neoplasia. Wound care is the set of measures that restore that structure and function as quickly, safely and durably as the patient's condition allows.

An **acute wound** passes through the phases of healing in an orderly and timely sequence. A **chronic** or **hard-to-heal wound** fails to do so. There is no universal time threshold: most guidelines use failure to show meaningful progress after about 4–6 weeks of appropriate care, and the term hard-to-heal is increasingly preferred because chronicity is a biological state (persistent inflammation, protease excess, biofilm and senescent cells) rather than merely a duration. A **complex wound** is one that involves deep structures, has a large surface area, is infected or ischaemic, or occurs in a patient whose comorbidities threaten healing.`,
      subsections: [
        {
          title: 'Ways of classifying a wound',
          content: `| Basis | Categories | Why it matters |
|---|---|---|
| Duration and behaviour | Acute; chronic (hard-to-heal) | Chronic wounds need a search for the cause |
| Aetiology | Traumatic, surgical, burn, pressure, venous, arterial, neuropathic, infective, malignant, inflammatory | Determines the cause-specific treatment |
| Depth | Superficial (epidermis), partial thickness (into dermis), full thickness (through dermis), deep (fascia, muscle, bone) | Partial thickness heals from adnexal remnants; full thickness heals only from the edges or by closure |
| Contamination (surgical) | Clean, clean-contaminated, contaminated, dirty | Predicts surgical site infection and need for prophylaxis |
| Tissue in the bed | Necrotic (black), sloughy (yellow), granulating (red), epithelialising (pink), hypergranulating | Guides debridement and dressing choice |
| Exudate | None, low, moderate, heavy | Guides dressing absorbency |
| Mode of closure | Primary, delayed primary, secondary intention | Defines the surgical plan |

The surgical contamination classes are clean (no viscus entered, no inflammation), clean-contaminated (respiratory, alimentary or genitourinary tract entered under controlled conditions), contaminated (open fresh traumatic wounds, gross spillage, major break in sterile technique) and dirty or infected (old traumatic wounds with devitalised tissue, existing infection or perforated viscus).`,
        },
        {
          title: 'Disease-specific classifications',
          content: `Several wound types have their own validated classification. They are covered in detail in the relevant articles, but the junior resident should know which one applies to which wound.

| Wound | Classification | Key feature |
|---|---|---|
| Diabetic foot ulcer | Wagner (grades 0–5); University of Texas (grade plus stage); SINBAD; IWGDF/IDSA infection grades | Wagner is depth-based; Texas adds infection and ischaemia; IWGDF/IDSA grades infection |
| Pressure injury | NPIAP/EPUAP stages 1–4, unstageable, deep tissue pressure injury | Staged by the deepest tissue visible, never reverse-staged as it heals |
| Venous disease | CEAP (C0–C6) | C5 is a healed ulcer, C6 an active ulcer |
| Burn | Superficial epidermal, superficial dermal, deep dermal, full thickness | Depth predicts healing time and need for grafting |
| Skin tear | ISTAP types 1–3 | Type 1 no skin loss, type 2 partial flap loss, type 3 total flap loss |
| Open fracture | Gustilo–Anderson I, II, IIIA, IIIB, IIIC | IIIB needs soft tissue cover; IIIC has an arterial injury needing repair |`,
        },
        {
          title: 'Epidemiology: what is and is not known',
          content: `In high-income countries chronic wounds are commonly estimated to affect about 1–2% of the population during their lifetime, and wound care consumes a large proportion of community nursing time and health budgets. The commonest chronic wounds there are venous leg ulcers, diabetic foot ulcers and pressure injuries, and their prevalence rises steeply with age, obesity and diabetes.

Reliable population-based figures for Nigeria and West Africa do not exist. Published Nigerian data are mostly single-centre hospital series, which describe who reaches a teaching hospital rather than the true burden. Those series consistently show that the wounds filling surgical wards in the region differ from those in Europe: traumatic wounds from road traffic crashes and machinery, open fractures, burns (particularly in children and from kerosene and gas explosions), diabetic foot disease presenting late and often after traditional or self-treatment, pressure injuries in patients with spinal cord injury, sickle cell leg ulcers, Buruli ulcer in endemic areas, chronic osteomyelitis with discharging sinuses, necrotising soft tissue infections and malignant ulcers, including squamous cell carcinoma arising in chronic scars (Marjolin's ulcer). Diabetic foot disease is a leading cause of non-traumatic lower limb amputation in Nigerian hospital series. Late presentation, cost of care borne by the family, and the use of harmful topical applications are recurring themes. Treat any precise local percentage you hear with caution unless you can name its source.`,
        },
      ],
    },
    {
      title: 'The biology of healing and why wounds fail',
      content: `Normal healing is a continuous process conventionally divided into four overlapping phases. Understanding each phase explains why particular patient factors and interventions help or harm.

| Phase | Timing (acute wound) | Key cells and mediators | Main events |
|---|---|---|---|
| Haemostasis | Minutes | Platelets, fibrin, PDGF, TGF-β | Vasoconstriction, platelet plug, fibrin clot that acts as a provisional matrix |
| Inflammation | First 3–5 days | Neutrophils, then macrophages | Removal of bacteria and debris; macrophages release growth factors and direct repair |
| Proliferation | About day 3 to 3 weeks | Fibroblasts, endothelial cells, keratinocytes, myofibroblasts | Granulation tissue, angiogenesis, type III collagen, contraction, epithelialisation |
| Remodelling | 3 weeks to 1–2 years | Fibroblasts, matrix metalloproteinases | Type III replaced by type I collagen; scar strength reaches about 80% of normal skin at best |

The macrophage is the pivotal cell: wounds in experimental animals depleted of macrophages heal poorly, whereas neutropenia alone delays healing less. Epithelial cells migrate across a moist, viable surface from the wound edge and from surviving hair follicles and sweat glands; this is why partial-thickness wounds heal from the bed as well as the edge, and why a dry scab slows epithelialisation (Winter 1962).`,
      subsections: [
        {
          title: 'The stalled chronic wound',
          content: `A hard-to-heal wound is held in a prolonged inflammatory state. The features that distinguish it from an acute wound are:

- **Persistent inflammation**, driven by necrotic tissue, foreign material, bacteria and biofilm, repeated trauma or pressure, and ischaemia–reperfusion
- **Protease excess**: high levels of matrix metalloproteinases and neutrophil elastase degrade growth factors, their receptors and the new extracellular matrix faster than it is laid down
- **Biofilm**: communities of bacteria within a self-produced matrix that resist antibiotics and host defences and sustain inflammation
- **Senescent cells**: fibroblasts and keratinocytes that no longer respond to growth factors
- **A non-migratory edge**: hyperproliferative but non-advancing keratinocytes at a rolled or undermined edge
- **Hypoxia**: from arterial disease, oedema, venous hypertension or pressure

Wound bed preparation aims to convert this chronic biology back into acute biology, which is why debridement (which creates a fresh acute wound) is so central.`,
        },
        {
          title: 'Factors that impair healing',
          content: `| Group | Factor | Mechanism |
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

A useful bedside question is: which of these factors can I correct in this patient this week?`,
        },
      ],
    },
    {
      title: 'Holistic assessment of the patient and wound',
      content: `A wound is a symptom. The dressing is the last decision, not the first. Before choosing any treatment, the clinician must answer four questions:

1. Why did this wound occur?
2. Why has it not healed?
3. Can it heal (is it healable, maintenance or non-healable)?
4. What does the patient want from treatment: healing, symptom control, or preservation of limb and life?

The third question, introduced into wound bed preparation by Sibbald and colleagues, is important and often skipped. A **healable** wound has an adequate blood supply and a treatable cause. A **maintenance** wound could heal, but patient or system factors (for example inability to tolerate compression, continued smoking, or lack of access to offloading) prevent it for now. A **non-healable** wound has an uncorrectable cause, such as unreconstructable ischaemia or advanced malignancy. Aggressive sharp debridement and moist healing are appropriate for the first; for the last, the goals change to comfort, odour and exudate control, and prevention of infection.`,
      subsections: [
        {
          title: 'The wound-focused history',
          content: `- **Onset and mechanism:** trauma, burn, pressure, spontaneous breakdown, insect bite, injection, surgery, or traditional or caustic herbal application
- **Duration and course:** enlarging, static or healing; previous treatments, who gave them and the response
- **Symptoms:** pain and its character (ischaemic rest pain relieved by dependency; venous aching relieved by elevation; burning neuropathic pain), itching, bleeding, odour, discharge
- **Vascular history:** claudication, rest pain, previous deep vein thrombosis, varicose veins, leg fractures
- **Comorbidities:** diabetes, hypertension, peripheral arterial disease, sickle cell disease, HIV, chronic kidney or liver disease, rheumatoid arthritis and vasculitis, leprosy, malignancy, previous radiotherapy
- **Drugs:** corticosteroids, cytotoxics, hydroxyurea, immunosuppressants, anticoagulants, antiplatelets, nicorandil
- **Social and functional:** smoking, alcohol, diet and income, occupation (prolonged standing), footwear, mobility and continence, who will do dressings at home, distance from hospital, and who pays

In Nigerian practice it is essential to ask specifically, and without judgement, what has been applied to the wound. Many patients have tried herbal pastes, battery acid, kerosene, hot fomentation or powdered antibiotics before presentation, and some of these explain the appearance of the wound.`,
        },
        {
          title: 'Systematic wound examination',
          content: `Examine the patient first (general condition, pallor, jaundice, oedema, hydration, nutritional state, vital signs), then the limb, then the wound.

- **Site:** relationship to pressure points, joints, the gaiter area (venous), the toes and heel (arterial and pressure) and the plantar forefoot (neuropathic)
- **Size:** maximum length, width perpendicular to it, and depth in centimetres, plus a tracing or a photograph with a ruler in the frame
- **Wound bed:** percentage of necrotic, sloughy, granulating and epithelialising tissue; exposed bone, tendon, joint, vessel or hardware
- **Exudate:** amount and type (serous, haemoserous, purulent; green suggests Pseudomonas)
- **Edge:** sloping (healing or venous), punched out (arterial, neuropathic, syphilitic), undermined (pressure, tuberculous, Buruli), rolled (basal cell carcinoma) or everted (squamous cell carcinoma); sinuses and tunnels
- **Periwound skin:** maceration, erythema and its extent, induration, warmth, callus, eczema, lipodermatosclerosis, haemosiderin staining, atrophie blanche
- **Odour** after cleansing, and **pain score** at rest and at dressing change
- **Regional lymph nodes**, all peripheral pulses, capillary refill, and sensation with a 10 g monofilament and a 128 Hz tuning fork
- **Probe:** a sterile blunt metal probe to the wound floor; a gritty, hard feel of bone in a diabetic foot ulcer is the probe-to-bone test`,
        },
        {
          title: 'Features of the common ulcers compared',
          content: `| Feature | Venous | Arterial | Neuropathic (diabetic) | Pressure |
|---|---|---|---|---|
| Site | Gaiter area, especially medial malleolus | Toes, heel, shin, pressure points | Plantar metatarsal heads, hallux, heel | Sacrum, heels, ischium, trochanters, occiput |
| Edge | Sloping, irregular | Punched out | Punched out with surrounding callus | Often undermined |
| Bed | Shallow, granulating or sloughy | Pale, dry, necrotic, may expose tendon | Variable; may probe to bone | Varies with stage |
| Exudate | Moderate to heavy | Low | Variable | Variable |
| Pain | Aching, eased by elevation | Severe, worse on elevation and at night | Often painless | Variable; may be absent in spinal injury |
| Surrounding skin | Oedema, eczema, haemosiderin, lipodermatosclerosis | Shiny, hairless, cool, pale on elevation | Dry, warm, callused, deformed foot | Non-blanching erythema around |
| Pulses | Present (may be hard to feel through oedema) | Reduced or absent | Often present | Usually present |`,
        },
        {
          title: 'Red flags for an atypical ulcer',
          content: `Suspect an atypical cause and biopsy the edge (and the floor) when:

- The ulcer is in an unusual site for its supposed cause
- The edge is rolled, everted, raised or nodular, or there is exuberant granulation that bleeds easily
- There is a violaceous, undermined edge with rapid painful extension (pyoderma gangrenosum)
- The ulcer arises in a long-standing scar, burn, sinus or osteomyelitis tract (Marjolin's ulcer)
- There are regional lymph nodes without obvious infection
- The ulcer has not reduced in size after about 12 weeks of good standard care, despite treatment of the cause

A wedge biopsy should include the edge and normal skin. Several sites should be sampled in a large ulcer, because malignant change may be focal.`,
        },
      ],
    },
    {
      title: 'Investigations and their interpretation',
      content: `Investigations in wound care answer three questions: what caused the wound, what is stopping it from healing, and is the patient fit for the planned treatment. Request them because they will change management, not by routine.`,
      subsections: [
        {
          title: 'Blood tests',
          content: `| Test | Purpose | Interpretation |
|---|---|---|
| Full blood count | Anaemia, infection, haematological disease | Anaemia reduces oxygen delivery; a threshold of about 10 g/dL is often quoted, but evidence for any precise cut-off is weak; neutrophilia suggests infection; thrombocytosis may reflect chronic inflammation |
| Random glucose, HbA1c | Diagnosis and control of diabetes | Hyperglycaemia impairs neutrophil function; HbA1c reflects about the previous 2–3 months |
| Urea, electrolytes, creatinine | Renal function, drug dosing | Uraemia impairs healing; adjust antibiotic doses |
| Albumin, total protein | Nutritional and inflammatory state | Low albumin is a marker of illness and inflammation as much as of nutrition; do not use it alone to diagnose malnutrition |
| CRP, ESR | Infection and osteomyelitis | Very high ESR in a diabetic foot ulcer raises suspicion of osteomyelitis; trends are more useful than single values |
| Haemoglobin electrophoresis | Sickle cell disease | In any unexplained leg ulcer in a young adult |
| HIV serology | Immune status | With consent and counselling |
| Liver function, clotting | Before major debridement or flap surgery | Coagulopathy changes surgical planning |`,
        },
        {
          title: 'Vascular assessment: ABPI and beyond',
          content: `The **ankle brachial pressure index (ABPI)** is the ratio of the highest ankle systolic pressure (dorsalis pedis or posterior tibial, measured with a hand-held Doppler) to the highest brachial systolic pressure. It must be measured in every lower limb ulcer before compression is applied.

| ABPI | Interpretation | Implication |
|---|---|---|
| Above 1.3 | Incompressible, calcified arteries | Unreliable; measure toe pressures or assess Doppler waveforms |
| 0.9–1.3 | Normal | Full compression safe if clinically venous |
| 0.8–0.9 | Mild arterial disease | Full compression usually acceptable with monitoring |
| 0.5–0.8 | Moderate arterial disease | Reduced compression only under specialist supervision; vascular referral |
| Below 0.5 | Severe arterial disease | No compression; urgent vascular referral |

Thresholds vary slightly between guidelines (some use 0.8 rather than 0.9 as the lower limit for full compression), so follow your unit protocol. In diabetes and renal failure the arteries are often calcified and the ABPI is falsely normal or high. **Toe pressures** and toe brachial index, transcutaneous oxygen pressure and Doppler waveform analysis are more reliable there; in a diabetic foot ulcer, the IWGDF advises urgent vascular imaging and consideration of revascularisation when the toe pressure is below about 30 mmHg or the transcutaneous oxygen pressure below about 25 mmHg. Duplex ultrasound maps arterial and venous disease; CT or MR angiography or catheter angiography plan revascularisation.`,
        },
        {
          title: 'Microbiology: when and how to sample',
          content: `All open wounds grow bacteria, so a swab result means nothing without clinical signs. Sample only when there are clinical signs of infection, or before surgery such as grafting, or for surveillance of resistant organisms.

- **Cleanse first** with saline and remove loose debris and slough.
- **Levine technique:** rotate a moistened swab over 1 cm² of clean, viable tissue with enough pressure to express tissue fluid.
- **Tissue biopsy or curettage** from the base after debridement is more accurate than a swab, and is the preferred specimen in diabetic foot infection.
- **Bone biopsy** (percutaneous or at surgery) is the reference standard for osteomyelitis and guides prolonged antibiotics.
- Do not swab pus alone, dry eschar or the surface of slough: you will culture colonisers.

Quantitative tissue culture showing more than 10⁵ organisms per gram of tissue is associated with failure of skin grafts and delayed closure (Robson and colleagues). Beta-haemolytic streptococci (Streptococcus pyogenes) cause graft loss at much lower counts, so their presence in a graft bed is a reason to treat and delay grafting.`,
        },
        {
          title: 'Imaging and histology',
          content: `- **Plain radiograph:** foreign bodies, gas in soft tissue, fractures, periosteal reaction and cortical destruction in osteomyelitis (changes may lag 2–3 weeks behind infection), Charcot foot
- **Ultrasound:** abscesses and collections, foreign bodies, venous reflux and deep vein thrombosis on duplex
- **MRI:** the most accurate imaging for osteomyelitis and the extent of deep infection, where available
- **CT:** deep collections, bony anatomy, CT angiography
- **Histology:** biopsy of the edge for malignancy, vasculitis, pyoderma gangrenosum, tuberculosis and Buruli ulcer (with Ziehl–Neelsen stain and, for Buruli, PCR for Mycobacterium ulcerans)`,
        },
      ],
    },
    {
      title: 'Treat the cause',
      content: `No dressing heals an ulcer whose cause continues. Treating the cause is usually more important for the outcome than any wound product, and it is the principle most often neglected on busy wards.

| Wound | Cause to treat | Key intervention |
|---|---|---|
| Venous leg ulcer | Venous hypertension | Graduated compression (about 40 mmHg at the ankle) once arterial disease is excluded; elevation; calf muscle exercise; superficial venous ablation reduces recurrence |
| Arterial ulcer | Ischaemia | Vascular assessment and revascularisation; risk factor control; no compression when severe |
| Diabetic foot ulcer | Neuropathy, pressure, ischaemia, infection | Offloading, glycaemic control, treat infection, revascularise, foot care education |
| Pressure injury | Pressure, shear, moisture | Repositioning, pressure-redistributing surface, continence and moisture care, nutrition |
| Sickle cell ulcer | Vaso-occlusion, venous hypertension, anaemia | Rest, elevation, compression if tolerated, treat anaemia, haematology care |
| Buruli ulcer | Mycobacterium ulcerans | WHO antibiotic regimen, then surgery as needed |
| Malignant ulcer | Neoplasm | Biopsy, staging, excision or oncological treatment |
| Pyoderma gangrenosum | Neutrophilic dermatosis | Systemic immunosuppression; avoid surgery in the active phase |`,
      subsections: [
        {
          title: 'Offloading the diabetic foot',
          content: `Offloading is to the plantar neuropathic ulcer what compression is to the venous ulcer. The IWGDF guidelines recommend a non-removable knee-high offloading device (a **total contact cast** or a removable walker rendered non-removable) as the first choice for a neuropathic plantar forefoot or midfoot ulcer, provided there is no untreated infection or severe ischaemia. Removable devices work only if worn; patients take them off at home. Where casts are unavailable, a well-made felted foam dressing, crutches, a wheelchair, bed rest with heel protection, or a locally made total contact cast from plaster of Paris are better than nothing. Ill-fitting shoes caused the ulcer in many patients and must not be put back on.`,
        },
        {
          title: 'Compression for venous disease',
          content: `- Measure the ABPI first; repeat it every 3–6 months during treatment, or sooner if pain or colour changes develop
- Multilayer (four-layer or two-layer kits) or short-stretch bandaging delivers sustained pressure; long-stretch crepe bandages alone do not
- Pad bony prominences and the shape of the leg so that pressure is graduated (highest at the ankle)
- Once healed, the patient needs lifelong compression hosiery (class 2 or 3) and assessment for superficial venous surgery or endovenous ablation: superficial surgery reduced ulcer recurrence in the ESCHAR trial, and early endovenous ablation speeded healing in the EVRA trial
- Take particular care in heart failure, severe peripheral neuropathy and arterial disease, where compression can cause harm`,
        },
        {
          title: 'Pressure relief and Buruli ulcer',
          content: `**Pressure injuries:** reposition at a frequency set by the individual's risk and support surface (many units use about 2–4 hourly as a starting point), keep the head of the bed at or below 30 degrees when safe to reduce shear, use a pressure-redistributing mattress, float the heels, manage incontinence and moisture, and treat the nutritional deficit. Spinal cord injured patients need education on pressure lifts and skin inspection for life.

**Buruli ulcer:** caused by Mycobacterium ulcerans and endemic in parts of southern Nigeria and elsewhere in West Africa. WHO now recommends rifampicin 10 mg/kg orally once daily with clarithromycin 7.5 mg/kg orally twice daily for 8 weeks. Many lesions heal with antibiotics alone; surgery (debridement and skin grafting) is reserved for large lesions or those not healing, and is best timed after antibiotics have been started. Physiotherapy prevents contractures across joints.`,
        },
      ],
    },
    {
      title: 'Wound bed preparation: TIME in brief, and cleansing',
      content: `Wound bed preparation is the management of a wound to accelerate endogenous healing or to make other treatments, such as grafts and flaps, effective. The TIME framework (Schultz and colleagues, 2003) is its practical bedside summary. It is presented here only in outline; the full lecture, including the biology of each letter, the TIME clinical decision support tool and worked cases, is in **wc-6, The TIME Framework**.

| Letter | Barrier | Main actions | Sign it is corrected |
|---|---|---|---|
| T | Non-viable or deficient tissue | Debridement | Viable, red, vascular base |
| I | Infection, inflammation, biofilm | Cleansing, debridement, topical antiseptics, systemic antibiotics when spreading | Fewer signs of infection, less odour and exudate |
| M | Moisture imbalance | Hydrating or absorbent dressings, NPWT, compression | Moist but not wet bed, intact periwound skin |
| E | Edge not advancing | Reassess cause, refresh edge, biopsy, advanced therapies | Edge advancing, wound shrinking |

**TIMERS** (Atkin and colleagues, 2019) adds **R** for Regeneration and repair (grafts, flaps, cellular and tissue products, NPWT) and **S** for Social and patient factors (understanding, adherence, cost, who dresses the wound). The **wound hygiene** concept (Murphy and colleagues, 2020) translates TIME into four actions at every dressing change: cleanse the wound and periwound skin, debride, refashion the edge, and dress.`,
      subsections: [
        {
          title: 'How TIME fits the rest of this lecture',
          content: `TIME is applied only after the holistic assessment and treatment of the cause described above. The remaining sections expand the principles behind each letter from a surgical viewpoint: cleansing and debridement (T), infection and biofilm (I), dressings and NPWT (M), and closure on the reconstructive ladder (E and R). Systemic optimisation and documentation underpin all of them. In examinations, use TIME to structure an answer about the wound bed, but always begin with the patient and the cause.`,
        },
        {
          title: 'Cleansing solutions',
          content: `Cleansing removes loose debris, exudate, residual dressing material and planktonic bacteria from the wound surface and periwound skin. It does not remove established biofilm by itself, but it is the first step of every dressing change and of the wound hygiene protocol.

| Solution | Use | Comment |
|---|---|---|
| Sterile 0.9% sodium chloride | Most wounds | Isotonic, non-toxic, cheap; warm it to body temperature |
| Clean potable tap water | Most chronic wounds and lacerations in adults | Cochrane review found no evidence that it increases infection compared with saline; use when water quality is reliable |
| Polyhexanide (PHMB) and betaine | Sloughy, biofilm-suspected or infected wounds | Surfactant plus antiseptic; low cytotoxicity |
| Hypochlorous acid and super-oxidised solutions | Infected wounds, biofilm | Low concentration; less toxic than traditional hypochlorite |
| Povidone-iodine (diluted) | Contaminated and infected wounds, short term | Broad spectrum; avoid prolonged use over large areas |
| Chlorhexidine (aqueous, low concentration) | Skin and contaminated wounds | Keep away from eyes, ears and meninges |
| Hydrogen peroxide, Eusol, strong hypochlorite | Not for routine use | Cytotoxic to fibroblasts and keratinocytes; hydrogen peroxide in closed cavities risks gas embolism |

The traditional practice of daily Eusol and hydrogen peroxide dressings persists on many Nigerian wards. It damages granulation tissue and is rarely justified; brief use on a grossly contaminated, malodorous wound before surgical debridement is the only defensible indication.`,
        },
        {
          title: 'Cleansing methods and pressures',
          content: `- **Irrigation** at about 4–15 psi removes debris and bacteria without driving them into tissue. A 35 mL syringe with a 19 gauge needle or cannula gives about 8 psi, and is the cheapest effective device.
- Pressures above about 15 psi can damage tissue and spread bacteria into deeper planes; bulb syringes and gravity flow give pressures too low to cleanse a contaminated wound.
- **Volume** matters more than the solution in a contaminated acute wound: use generous volumes, often in the order of 1–2 litres for a large traumatic wound, more for open fractures.
- **Swabbing** with gauze is gentle mechanical cleansing; avoid cotton wool, which sheds fibres into the wound.
- **Periwound skin** must be cleansed too, removing scale, dried exudate and old dressing adhesive, because it harbours bacteria that recolonise the wound.
- Showering a chronic leg ulcer or foot wound with clean water before dressing is acceptable and appreciated by patients.`,
        },
      ],
    },
    {
      title: 'Debridement',
      content: `**Debridement** is the removal of devitalised, necrotic or contaminated tissue and foreign material from a wound until healthy, bleeding tissue is reached. It removes a physical barrier to healing, a culture medium for bacteria, a reservoir of biofilm and a source of inflammatory and protease stimulus. It also reveals the true size and depth of the wound and converts the stalled chronic wound bed into an acute one. Debridement is rarely a single event in chronic wounds: maintenance debridement at repeated visits is often needed, because biofilm and slough re-form within days.`,
      subsections: [
        {
          title: 'Methods compared',
          content: `| Method | How it works | Advantages | Disadvantages |
|---|---|---|---|
| Surgical (excisional) | Scalpel, scissors, curette, Versajet in theatre | Fastest, most complete, gives tissue for culture | Anaesthesia, bleeding, removes some viable tissue |
| Conservative sharp | Bedside removal of loose slough above viable tissue | Quick, cheap, repeatable | Needs skill; limited depth |
| Autolytic | Moist dressing lets the body's enzymes liquefy slough | Painless, selective, cheap | Slow; avoid in infection and ischaemia |
| Enzymatic | Collagenase or papain preparations | Selective; when surgery is unsuitable | Cost, availability, slower than sharp |
| Mechanical | Wet-to-dry gauze, monofilament pads, irrigation | Simple | Wet-to-dry is painful and non-selective |
| Biological (larval) | Sterile Lucilia sericata larvae | Selective; antimicrobial effect | Acceptability, supply, not for dry or deep cavities near vessels |
| Hydrosurgical, ultrasonic | High-pressure water jet; low-frequency ultrasound | Precise, controllable | Equipment cost, aerosol |
| Osmotic | Honey, hypertonic preparations | Cheap, deodorising, widely available | Slow; sting; use medical-grade honey |`,
        },
        {
          title: 'Principles of surgical debridement',
          content: `1. Optimise the patient first: resuscitation, blood glucose, haemoglobin, and stopping or bridging anticoagulants where safe.
2. Give adequate anaesthesia. For local infiltration, lidocaine maximum doses are commonly given as about 3 mg/kg plain (some sources allow 4.5 mg/kg) and 7 mg/kg with adrenaline; follow your unit protocol.
3. Use a tourniquet for limbs where appropriate, but release it before closure to check bleeding and viability.
4. Excise from superficial to deep and from the centre outwards, removing all necrotic and grossly contaminated tissue.
5. Assess muscle viability by the four Cs: colour, consistency, contractility and capacity to bleed.
6. Preserve vital structures (nerves, major vessels, tendons with paratenon) where viable, and keep bone with periosteal attachment.
7. Send deep tissue and bone for culture and, where any doubt exists, histology.
8. Irrigate generously, achieve haemostasis, and dress the wound or apply NPWT.
9. Plan a second look within about 24–48 hours for traumatic and necrotising wounds, where viability is uncertain.

In necrotising soft tissue infection, debridement is the treatment, not an adjunct: excise until the fascia no longer strips with finger dissection and the tissues bleed, and return to theatre within 24 hours.`,
        },
        {
          title: 'When not to debride',
          content: `- **Dry, stable black eschar on an ischaemic foot or heel:** keep it dry and protected (it acts as a biological dressing) until the circulation has been assessed and, if possible, restored. Debridement of an unperfused foot creates a larger wound that cannot heal.
- **Pyoderma gangrenosum:** surgery provokes extension (pathergy).
- **Suspected malignancy:** biopsy first; do not debride away the diagnosis.
- **Uncontrolled coagulopathy or full anticoagulation:** only with preparation and haemostatic support.
- **Palliative wounds:** aggressive debridement is not appropriate when the goal is comfort.
- **Unclear anatomy near major vessels or nerves:** debride in theatre with a senior, not at the bedside.

The exception to the eschar rule is infection: a wet, fluctuant or boggy eschar with surrounding cellulitis or a collection beneath must be drained and debrided even in an ischaemic limb, ideally with urgent vascular input.`,
        },
      ],
    },
    {
      title: 'Infection and biofilm',
      content: `All open wounds contain bacteria. What determines whether bacteria cause harm is the balance between bacterial load and virulence on one side and host resistance on the other. The International Wound Infection Institute (IWII 2022) describes a continuum:

1. **Contamination:** bacteria present but not multiplying
2. **Colonisation:** bacteria multiplying without host damage
3. **Local infection:** bacteria invading the tissue, with subtle or overt local signs (formerly called critical colonisation)
4. **Spreading infection:** extension into surrounding tissue, with cellulitis, lymphangitis or crepitus
5. **Systemic infection:** sepsis and organ dysfunction

Signs of infection may be blunted in diabetes, immunosuppression, ischaemia and old age, so the threshold for suspecting infection in these patients must be low.`,
      subsections: [
        {
          title: 'Recognising infection: NERDS and STONEES',
          content: `Sibbald and colleagues described two mnemonics to separate superficial from deep infection.

| NERDS (superficial: topical therapy) | STONEES (deep or surrounding: systemic therapy) |
|---|---|
| Non-healing wound | Size bigger |
| Exudate increased | Temperature raised in periwound skin |
| Red, friable, bleeding granulation | Os: probes to or exposes bone |
| Debris (slough, dead tissue) | New areas of breakdown or satellite ulcers |
| Smell | Exudate, Erythema or Edema (oedema) |
| | Smell |

Three or more signs in either list suggest infection at that level. Increasing pain in a previously painless neuropathic ulcer is a particularly important warning sign of deep infection.`,
        },
        {
          title: 'Diabetic foot infection grading',
          content: `The IWGDF/IDSA classification is used to decide on admission and the route of antibiotics.

| Grade | Severity | Features |
|---|---|---|
| 1 | Uninfected | No local or systemic signs |
| 2 | Mild | At least two local signs (swelling or induration, erythema more than 0.5 cm, tenderness, warmth, purulent discharge); skin and subcutaneous tissue only; erythema no more than 2 cm around the wound |
| 3 | Moderate | Erythema beyond 2 cm, or deeper structures (abscess, osteomyelitis, septic arthritis, fasciitis); no systemic signs |
| 4 | Severe | Any foot infection with systemic inflammatory response signs |

Osteomyelitis is indicated by adding "(O)" to grade 3 or 4, a convention introduced in the 2019 revision and kept in the 2023 IWGDF/IDSA guideline; osteomyelitis alone, without soft tissue signs, is graded 3(O). Grades 3 and 4 usually need admission, and grade 4 needs intravenous antibiotics and urgent surgical review.`,
        },
        {
          title: 'Biofilm',
          content: `Biofilm is a structured community of microorganisms embedded in a self-produced extracellular polymeric matrix and attached to the wound surface. It is thought to be present in most chronic wounds. It cannot be reliably seen with the naked eye, although a shiny, gelatinous film that re-forms quickly after removal is suggestive. Bacteria in biofilm are relatively tolerant of antibiotics and antiseptics and protected from neutrophils, and they sustain chronic inflammation.

Management relies on disruption and suppression rather than eradication: repeated sharp or mechanical debridement and vigorous cleansing to break up the biofilm, followed by a topical antiseptic dressing applied within the window before the biofilm matures again (often described as 24–72 hours). Systemic antibiotics do not eradicate biofilm.`,
        },
        {
          title: 'Topical antimicrobials',
          content: `| Agent | Use | Cautions |
|---|---|---|
| Povidone-iodine, cadexomer iodine | Broad spectrum; cadexomer also absorbs exudate | Avoid large areas or prolonged use in thyroid disease, pregnancy, lactation, neonates and renal failure |
| Silver (sulfadiazine cream, silver dressings) | Broad spectrum, burns and infected wounds | Silver sulfadiazine avoided in pregnancy near term, premature infants and neonates in the first 2 months; review silver dressings after 2 weeks (the two-week challenge) |
| Medical-grade honey | Antibacterial, osmotic debridement, deodorising | Use sterile medical-grade honey; table honey may contain spores |
| PHMB | Cleansing and dressings for biofilm | Rare hypersensitivity |
| Hypochlorous acid | Cleansing, biofilm | Low concentration only |
| Topical antibiotics (for example fusidic acid, mupirocin, gentamicin powder) | Not recommended for chronic wounds | Resistance, sensitisation; mupirocin reserved for MRSA decolonisation |

The international consensus is that a topical antimicrobial should be used for a defined period, usually about 2 weeks, and then reviewed. If the wound has improved and signs of infection have gone, stop it; if it has not, reassess the cause rather than switching endlessly between products.`,
        },
        {
          title: 'Systemic antibiotics',
          content: `Systemic antibiotics are indicated for spreading or systemic infection, osteomyelitis and moderate or severe diabetic foot infection; they are not indicated for colonisation or for local infection without spread. Start empirically according to the likely organism and local antibiogram, take deep tissue samples first where possible, and narrow when cultures return.

- **Mild cellulitis or mild diabetic foot infection:** usually Gram-positive cocci. Oral flucloxacillin 500 mg–1 g every 6 hours is a standard choice; amoxicillin–clavulanate 625 mg orally every 8 hours if anaerobes or Gram-negatives are suspected; clarithromycin or doxycycline in penicillin allergy. Typical duration is 1–2 weeks.
- **Moderate to severe infection:** intravenous broad-spectrum therapy covering Gram-positive, Gram-negative and anaerobic organisms, chosen by local protocol, with urgent surgical drainage or debridement.
- **Osteomyelitis:** in diabetic foot osteomyelitis the IWGDF/IDSA suggests about 6 weeks of antibiotics when bone is not resected, about 3 weeks when infected bone remains at the resection margin, and only a few days when all infected bone has been removed.
- **Necrotising soft tissue infection:** surgery first and fast; antibiotics (often including clindamycin for toxin suppression) are an adjunct.

Antibiotic choices and durations differ between national guidelines and depend heavily on local resistance patterns, which in many Nigerian centres include high rates of resistance among Gram-negative organisms and MRSA. Check your hospital's antibiogram. Always check tetanus immunisation in traumatic and chronic wounds; give tetanus toxoid 0.5 mL intramuscularly and, for tetanus-prone wounds in incompletely immunised patients, human tetanus immunoglobulin 250 IU intramuscularly (higher doses are advised in some guidelines for heavily contaminated wounds).`,
        },
      ],
    },
    {
      title: 'Dressings: matching the product to the wound',
      content: `The ideal dressing maintains a moist wound environment, removes excess exudate, allows gaseous exchange, provides thermal insulation, is impermeable to bacteria, is free of particles and toxic contaminants, and can be removed without trauma to the wound or pain (Turner's criteria). No single dressing does all of this for every wound, and no dressing heals a wound whose cause is untreated. The choice depends on the wound bed, exudate level, infection, depth, periwound skin, pain, the frequency of change that is practical, and cost.

The basis of moist wound healing is Winter's 1962 experiment showing that superficial wounds in pigs epithelialised faster under a polythene film than when exposed to air to form a scab. Too dry a wound stops epithelial migration; too wet a wound macerates the edge and periwound skin.`,
      subsections: [
        {
          title: 'Dressing classes',
          content: `| Class | Properties | Best for | Avoid in |
|---|---|---|---|
| Films (polyurethane) | Semi-permeable, transparent, no absorbency | Superficial wounds, IV sites, secondary dressing | Exuding wounds, fragile skin |
| Hydrogels | Donate moisture | Dry slough and necrosis, autolytic debridement | Heavy exudate, ischaemic dry eschar |
| Hydrocolloids | Gel on contact with exudate; occlusive | Low to moderate exudate, sloughy or granulating | Infected wounds, heavy exudate |
| Alginates | Calcium alginate, haemostatic, gel-forming | Moderate to heavy exudate, cavities, bleeding wounds | Dry wounds |
| Hydrofibres | Carboxymethylcellulose, vertical wicking | Moderate to heavy exudate | Dry wounds |
| Foams | Absorbent, cushioning | Moderate exudate, granulating wounds, pressure areas | Dry wounds |
| Antimicrobials | Iodine, silver, honey, PHMB | Local infection, biofilm, high-risk wounds | Long-term use without review |
| Contact layers | Silicone, paraffin tulle | Grafts, fragile and painful wounds | Heavy exudate without a secondary absorbent |
| Superabsorbents | Polymer cores | Very heavy exudate | Low exudate |`,
        },
        {
          title: 'Choosing by wound bed and exudate',
          content: `| Wound bed | Exudate | Suggested approach |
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
| Fragile periwound skin | Any | Silicone dressings, barrier film, no adhesive tape |`,
        },
        {
          title: 'When advanced dressings are unavailable',
          content: `Most Nigerian patients pay for their dressings, and many advanced products are unavailable or unaffordable. Sound wound care does not depend on them.

- **Saline-moistened gauze** changed before it dries, so that it never sticks; it is moist wound healing at low cost when done properly.
- **Paraffin tulle** (locally made by sterilising gauze impregnated with soft paraffin) as a non-adherent layer over grafts and clean wounds.
- **Medical-grade honey** for sloughy and infected wounds; good evidence in burns and reasonable in other wounds.
- **Povidone-iodine soaked gauze** for short courses in infected wounds.
- **Sugar dressings** (granulated sugar packed into a cleansed wound) have a long history as an osmotic antibacterial in resource-limited settings; evidence is limited but they are cheap.
- **Absorbent padding** made from gauze-wrapped cotton wool as a secondary dressing.
- **Pack cavities loosely:** tight packing causes ischaemia and pain and blocks drainage.
- **Plan the frequency of change** around exudate, not habit: daily changes of a clean wound waste materials and disturb healing.

Harmful practices still seen include application of herbal pastes, raw honey from the market, kerosene, battery fluid, toothpaste, antibiotic powder from crushed tablets, and hot fomentation on neuropathic feet. Explain clearly and respectfully why each is harmful.`,
        },
      ],
    },
    {
      title: 'Negative pressure wound therapy',
      content: `**Negative pressure wound therapy (NPWT)** applies sub-atmospheric pressure to the wound through a porous interface (open-cell foam or gauze) sealed under an adhesive film and connected by tubing to a pump and canister. It was described clinically by Argenta and Morykwas in 1997; their companion animal studies (Morykwas and colleagues, 1997) found that a continuous pressure of about −125 mmHg maximised blood flow and granulation tissue formation. Typical settings are −75 to −125 mmHg, continuous or intermittent, with dressing changes every 48–72 hours (about three times a week).`,
      subsections: [
        {
          title: 'Mechanisms',
          content: `- **Macrodeformation:** contracts the foam and draws the wound edges together, reducing wound size
- **Microdeformation:** mechanical strain at the foam–wound interface stimulates cell proliferation and angiogenesis
- **Fluid removal:** removes exudate and interstitial oedema, improving perfusion and removing inhibitory proteases
- **Moist, closed environment:** protects the wound from external contamination and reduces dressing changes
- **Granulation tissue formation:** promotes a healthy bed ready for graft or delayed closure

NPWT does not debride a wound and does not treat infection on its own. It is a bridge to closure, not a substitute for surgery.`,
        },
        {
          title: 'Indications',
          content: `- Large or deep acute and chronic wounds after adequate debridement
- Dehisced surgical wounds, sternal wounds and the open abdomen (with a visceral protective layer)
- Bolster over a skin graft on an irregular, concave or mobile bed (improves take)
- Diabetic foot wounds after debridement or minor amputation
- Open fractures and degloving injuries as a temporary bridge to definitive soft tissue cover
- Pressure injuries after debridement
- Closed incision NPWT over high-risk surgical incisions to reduce wound complications`,
        },
        {
          title: 'Contraindications and complications',
          content: `**Contraindications:** malignancy in the wound (except palliatively), untreated osteomyelitis, undebrided necrotic tissue or eschar, non-enteric or unexplored fistulae, and exposed blood vessels, vascular anastomoses, nerves or organs.

**Cautions:** active bleeding, anticoagulation, difficult haemostasis, untreated infection, and wounds near vessels after irradiation or infection.

**Complications:** bleeding (rarely catastrophic from an eroded vessel), retained foam fragments (count pieces in and out), infection under a poorly managed dressing, periwound maceration and blistering, pain at changes, and pressure damage from tubing. A disconnected or leaking system that is left in place becomes an occlusive, unchanged, wet dressing, which is worse than a simple dressing.

NPWT is not a substitute for flap cover of exposed bone without periosteum, tendon without paratenon, joints or hardware for long periods; it buys time and improves the bed, but delay in definitive cover of open fractures increases infection.`,
        },
        {
          title: 'Improvised NPWT in limited settings',
          content: `Commercial NPWT units are expensive and often unavailable. Many units in sub-Saharan Africa, including Nigerian centres, have described improvised systems using sterile foam or gauze, a perforated drain or nasogastric tube, an adhesive film or locally available transparent sheeting, and wall suction or a portable suction machine. Published series are mostly small and observational, but report acceptable results in selected wounds.

Key safety rules for improvised systems: regulate the suction (wall suction can exceed safe pressures, so use a regulator set to about −125 mmHg or lower), maintain a seal, check the system at every nursing round, change the dressing every 48–72 hours, protect exposed structures with a non-adherent layer, and never use it over the contraindications listed above.`,
        },
        {
          title: 'Other adjunct therapies and their evidence',
          content: `Many adjuncts are marketed for hard-to-heal wounds. None replaces treatment of the cause, debridement and closure, and most are expensive. The junior resident should know what each is and roughly how strong the evidence is.

| Adjunct | What it is | Evidence and place |
|---|---|---|
| Hyperbaric oxygen therapy | 100% oxygen at raised atmospheric pressure in a chamber | IWGDF 2023 suggests it may be considered for ischaemic or neuro-ischaemic diabetic foot ulcers not healing with best care; trial results are mixed and chambers are scarce |
| Topical oxygen | Oxygen delivered locally to the wound | Some trial support in diabetic foot ulcers; not widely available |
| Sucrose octasulfate dressing | Protease-modulating dressing | Suggested by IWGDF for non-infected neuro-ischaemic diabetic foot ulcers not healing with standard care |
| Autologous leucocyte, platelet and fibrin patch | Patch made from the patient's own blood | Suggested by IWGDF as an adjunct for hard-to-heal diabetic foot ulcers where available |
| Platelet-rich plasma | Concentrated platelets applied to the wound | Low-cost to prepare, but evidence is inconsistent; use within audit or research |
| Recombinant growth factors | For example becaplermin (PDGF) gel | Modest benefit in neuropathic ulcers; cost and availability limit use |
| Cellular and tissue-based products | Bioengineered skin, placental membranes, acellular dermal matrices | Some benefit in selected ulcers; very expensive; dermal matrices also have a reconstructive role under a later graft |
| Electrical stimulation, ultrasound | Physical therapies | Limited evidence; specialist use |

Before reaching for any adjunct, confirm that the basics have been done well: diagnosis, cause treated, debridement, infection controlled, patient optimised. Most non-healing wounds on a Nigerian ward fail on the basics, not for lack of an adjunct.`,
        },
      ],
    },
    {
      title: 'Nutrition and systemic optimisation',
      content: `Healing is anabolic and energy-demanding. The patient with a large burn, a necrotising infection or a stage 4 pressure injury may need far more protein and energy than at rest, while many of the patients on a Nigerian surgical ward are already undernourished at admission because of poverty, prolonged illness, or the cost of care diverting food money.`,
      subsections: [
        {
          title: 'Nutritional assessment and targets',
          content: `- **Screen** every patient with a significant wound using a validated tool (for example MUST) and weight, BMI, recent weight loss and dietary intake; mid-upper arm circumference is useful when weighing is impractical.
- **Energy:** the EPUAP/NPIAP 2019 guideline recommends about 30–35 kcal/kg/day for adults with pressure injuries who are malnourished or at risk.
- **Protein:** about 1.25–1.5 g/kg/day in the same group; more in major burns.
- **Fluid:** about 1 mL per kcal per day unless restricted, more with heavy exudate or fever.
- **Micronutrients:** correct documented deficiencies of vitamin C, zinc and iron. Routine high-dose supplementation in a patient who is not deficient has not been shown to speed healing.
- **Route:** oral diet with high-protein snacks first, then oral nutritional supplements, then enteral tube feeding if intake remains inadequate.

Local high-protein, affordable foods such as beans, eggs, groundnuts, crayfish, fish and soya products can be recommended in a plan the family can actually follow. Refer to the dietitian for anyone with a large or slow wound.`,
        },
        {
          title: 'Other systemic factors to correct',
          content: `| Factor | Target or action | Note |
|---|---|---|
| Glycaemia | Inpatient glucose broadly within about 6–10 mmol/L, avoiding hypoglycaemia | Insulin is usually needed in infection or around surgery; targets vary by guideline |
| Anaemia | Treat the cause; transfuse when symptomatic or before major surgery by local threshold | Iron deficiency is common; sickle cell patients need haematology input |
| Smoking | Stop completely, ideally at least 4 weeks before elective flap surgery | Nicotine replacement is safer than smoking |
| Oedema | Elevation, compression, treat heart and renal failure | Oedema reduces perfusion and increases exudate |
| Perfusion | Revascularise where possible; avoid hypotension and hypothermia | Warm, well-perfused patients heal better |
| Drugs | Review corticosteroids, immunosuppressants and anticoagulants with the prescribing team | Vitamin A has been used to counter steroid effects, with limited evidence |
| Pain and sleep | Adequate analgesia | Pain causes vasoconstriction and reduces adherence |`,
        },
      ],
    },
    {
      title: 'Closure and the reconstructive ladder',
      content: `The aim of wound care is a closed, durable, functional and acceptable wound in the shortest time. Once the cause is controlled and the wound bed prepared, the surgeon chooses the method of closure. The **reconstructive ladder** lists the options from simplest to most complex:

1. Healing by secondary intention
2. Primary closure, or delayed primary closure
3. Split-thickness skin graft
4. Full-thickness skin graft
5. Local flap
6. Regional or pedicled distant flap
7. Free tissue transfer

The traditional teaching was to climb the ladder one rung at a time. Gottlieb and Krieger (1994) proposed the **reconstructive elevator**: go directly to the rung that gives the best form and function, even if it is more complex. Later concepts, such as the reconstructive matrix and the reconstructive clockwork, add considerations of technology, surgical risk and patient preference. The principle remains: use the simplest method that will give a durable result for this wound in this patient.`,
      subsections: [
        {
          title: 'Modes of healing and timing',
          content: `| Mode | Description | When used |
|---|---|---|
| Primary intention | Edges apposed at the time of injury or surgery | Clean wounds, early presentation, tension-free closure possible |
| Delayed primary closure (tertiary intention) | Wound left open and closed after about 3–5 days when clean | Contaminated traumatic wounds, bites, war wounds, delayed presentation |
| Secondary intention | Wound left to granulate, contract and epithelialise | Infected wounds, small wounds in concave areas, patients unfit for surgery |
| Delayed reconstruction | Closure by graft or flap after a longer period of open management | Large wounds after wound bed preparation |

Terminology varies between textbooks: most use tertiary intention as a synonym for delayed primary closure, so define your terms in an examination answer.

Secondary intention relies on wound contraction by myofibroblasts. This is useful in small wounds in concave sites (the medial canthus, the perineum) but causes contractures across joints, in the face and in the neck, and produces unstable scars over large areas, which are at risk of later ulceration and malignant change.`,
        },
        {
          title: 'Skin grafts: requirements for take',
          content: `A skin graft has no blood supply of its own and depends on the bed. Graft take proceeds through three stages: **plasmatic imbibition** (the graft absorbs nutrients from the bed in the first 24–48 hours), **inosculation** (graft and bed capillaries link up from about 48–72 hours) and **revascularisation**, with ingrowth of new vessels so that the graft is usually pink and adherent by about the fifth day.

Requirements for take:

- A **vascular bed:** healthy granulation tissue, muscle, fascia, periosteum, paratenon or perichondrium. Bare bone, bare tendon, bare cartilage and irradiated or chronically infected beds do not accept grafts.
- **Low bacterial load:** fewer than about 10⁵ organisms per gram, and no beta-haemolytic streptococci
- **Close contact** without haematoma or seroma: meticulous haemostasis, fenestration or meshing, tie-over or NPWT bolster
- **Immobilisation** to prevent shear: splints, bolster dressings, bed rest for lower limb grafts

The commonest causes of graft failure are haematoma or seroma, shear, infection and an inadequate bed. Split-thickness grafts take more reliably and leave a donor site that heals in about 10–14 days, but contract more and are less durable; full-thickness grafts give better colour, texture and less contraction, but need a better bed and leave a donor site that must be closed.`,
        },
        {
          title: 'When a flap is needed',
          content: `A flap brings its own blood supply and is needed when the bed cannot support a graft or when durable padding is required:

- Exposed bone without periosteum, tendon without paratenon, cartilage without perichondrium, joints, nerves, major vessels or hardware
- Gustilo–Anderson IIIB open fractures, ideally covered early as part of combined orthoplastic care (the BOAST guidance aims for definitive soft tissue cover within 72 hours where possible)
- Pressure injuries over the sacrum, ischium and trochanter (fasciocutaneous or musculocutaneous rotation and advancement flaps after excision of the ulcer and bony prominence)
- Irradiated beds, and areas of repeated breakdown that need durable cover
- Wounds over weight-bearing surfaces such as the heel

Local and regional flaps (for example the gastrocnemius flap for the upper third of the tibia, the soleus for the middle third, and fasciocutaneous or reverse sural flaps for the lower third and heel) are widely used where free tissue transfer is not available. Before any flap for a pressure injury, the cause must be controlled: a flap in a patient who still lies on it will break down.`,
        },
        {
          title: 'Complications of wounds and scars, and prognosis',
          content: `| Complication | Recognition | Management |
|---|---|---|
| Surgical site infection | Pain, erythema, discharge, fever, usually from about the third to the seventh postoperative day | Open and drain the wound, culture, antibiotics if spreading or systemic |
| Wound dehiscence | Serosanguinous discharge, then separation of the wound; burst abdomen is an emergency | Cover with moist sterile packs, resuscitate, return to theatre; NPWT or delayed closure for superficial dehiscence |
| Hypertrophic scar | Raised, red scar confined to the original wound, appears within weeks, often improves with time | Pressure garments, silicone gel or sheets, intralesional steroid, revise if tension or contracture |
| Keloid | Extends beyond the original wound margins, persists, common in people of African descent, earlobe, chest and shoulders | Intralesional triamcinolone, silicone, pressure; excision alone has a high recurrence rate, so combine it with adjuvant therapy |
| Contracture | Scar shortening across a joint, neck or eyelid with loss of function | Prevent by splinting, positioning, physiotherapy and early grafting; release with grafts or flaps (for example Z-plasty) |
| Unstable scar | Repeated breakdown of thin scar over bone or a joint | Excise and replace with a graft or flap |
| Marjolin's ulcer | Ulceration, raised edge or nodule in a chronic scar or sinus | Biopsy; wide excision, node assessment and reconstruction |
| Chronic sinus | Persistent discharge from a track | Look for a foreign body, suture, sequestrum or retained necrotic tissue; image and excise the track |

**Prognosis** depends more on the cause and the patient than on the wound. Venous ulcers usually heal with sustained compression but recur commonly unless compression continues and venous surgery is considered. Diabetic foot ulcers carry a high risk of recurrence and amputation, and a diabetic foot ulcer is a marker of increased mortality, so these patients need lifelong foot protection. Pressure injuries heal when pressure is relieved and nutrition restored, but recur when the original risk factors persist. Acute traumatic and surgical wounds treated promptly usually heal well; the main determinants of outcome are contamination, delay to debridement and the timing of definitive cover.`,
        },
      ],
    },
    {
      title: 'Pain, documentation and monitoring',
      content: `Wound pain is common, undertreated and a major cause of poor adherence. Documentation is the only way to know whether a plan is working. Both are core principles, not afterthoughts.`,
      subsections: [
        {
          title: 'Managing wound pain',
          content: `- **Assess** pain with a numeric or faces scale at rest, at dressing change and at night; record it with every wound assessment.
- **Find the cause:** ischaemia, infection, inflammation, exposed nerve endings, an adherent dressing or tight bandaging.
- **Systemic analgesia** following the WHO ladder: paracetamol (1 g orally or intravenously every 6 hours in adults, maximum 4 g/day, less in low body weight or liver disease) and NSAIDs where safe, adding opioids for severe pain.
- **Pre-emptive analgesia** about 30–60 minutes before dressing changes, and topical lidocaine gel on the wound bed where appropriate.
- **Atraumatic dressing technique:** soak adherent dressings off, choose silicone or non-adherent contact layers, let the patient call time-outs.
- **Neuropathic pain** may need agents such as amitriptyline or gabapentinoids.
- Rising pain in a neuropathic or previously painless wound suggests deep infection or ischaemia.`,
        },
        {
          title: 'What to document at each review',
          content: `| Item | Detail |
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

Photographs must be taken with consent, with a ruler and a patient identifier in the frame, and stored securely within the hospital record, not on personal phones.`,
        },
        {
          title: 'Is the plan working?',
          content: `Healing should be measured, not guessed. Length multiplied by width overestimates the true area, especially in irregular wounds, but if done the same way each time it shows the trend. **Percentage area reduction** after about 4 weeks of good care is a useful predictor: in both venous and diabetic foot ulcers, wounds that have not reduced by roughly 40–50% at 4 weeks are unlikely to heal by 12 weeks with the same treatment (Sheehan and colleagues, 2003, in diabetic foot ulcers).

When a wound is not progressing, ask in order:

1. Is the diagnosis right? (consider biopsy)
2. Is the cause being treated (compression worn, offloading used, revascularisation achieved)?
3. Is there infection or osteomyelitis?
4. Is the patient optimised (nutrition, glucose, haemoglobin, smoking)?
5. Is the wound bed prepared (TIME)?
6. Is it time to close it surgically?

Do not change the dressing product every few days in the hope of a different result: give one plan a fair trial of about 2 weeks and judge it by measurement.`,
        },
      ],
    },
    {
      title: 'Special groups and resource-limited practice',
      content: `The principles of wound care are universal, but their application changes with age, pregnancy and the resources available. A plan that cannot be carried out by the patient's family after discharge is not a good plan.`,
      subsections: [
        {
          title: 'Children',
          content: `- Children heal faster and contract wounds more vigorously, so contractures after burns and secondary intention healing across joints are common; splint and plan early grafting.
- Their larger surface area to weight ratio increases systemic absorption of topical agents: avoid extensive povidone-iodine and silver sulfadiazine in neonates, and calculate all doses by weight.
- Dressing changes are frightening and painful: use adequate analgesia, distraction, the presence of a parent and, for large wounds, sedation or anaesthesia.
- Consider non-accidental injury when the history does not fit the injury, particularly in burns with clear immersion lines or pattern injuries.
- Nutrition must account for growth as well as healing.`,
        },
        {
          title: 'Older adults',
          content: `- Thin skin, reduced dermal blood supply, slower epithelialisation and frequent comorbidity slow healing.
- Skin tears are common; realign the flap without tension, use silicone contact layers and Steri-Strips rather than sutures, and avoid adhesive tapes (ISTAP guidance).
- Pressure injuries develop quickly in immobile, incontinent or confused patients; risk assessment on admission and prevention are essential.
- Polypharmacy (anticoagulants, steroids) and undernutrition must be reviewed.
- Goals of care should be discussed: for some frail patients a maintenance or palliative wound plan is appropriate.`,
        },
        {
          title: 'Pregnancy',
          content: `- Avoid prolonged or extensive povidone-iodine, which can affect the fetal thyroid, and silver sulfadiazine near term.
- Choose antibiotics that are safe in pregnancy (penicillins and cephalosporins are generally preferred; avoid tetracyclines).
- Caesarean section wounds, perineal wounds and wounds in women with obesity or diabetes are at increased risk of infection and dehiscence; closed incision NPWT may be used for high-risk incisions.
- Pregnancy increases venous pressure in the legs, so venous ulcers may worsen; compression is safe when arterial disease is excluded.`,
        },
        {
          title: 'Wound care with limited resources',
          content: `| Principle | Low-cost implementation |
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

The greatest gains in resource-limited settings come from early presentation, early surgical debridement and closure, treating the cause, and stopping harmful practices, not from expensive products. Shortening hospital stay by early grafting is often the most cost-effective intervention a surgeon can offer a family paying out of pocket.`,
        },
      ],
    },
  ],
  keyPoints: [
    'Treat the patient and the cause first; the dressing is the last decision, not the first',
    'A chronic (hard-to-heal) wound is held in prolonged inflammation with protease excess, biofilm, senescent cells and a non-migratory edge',
    'Decide whether a wound is healable, maintenance or non-healable before choosing aggressive treatment',
    'Measure the ABPI before any compression; no compression below 0.5, and use toe pressures when arteries are calcified',
    'Cleanse with saline or clean water at about 4–15 psi; avoid routine Eusol and hydrogen peroxide',
    'Debride to healthy bleeding tissue, but never debride a dry stable eschar on an ischaemic limb until perfusion is known',
    'NERDS signs indicate local infection (topical therapy); STONEES signs indicate deep or spreading infection (systemic antibiotics)',
    'Swab only clinically infected wounds after cleansing, using the Levine technique, or send deep tissue',
    'Match the dressing to the wound bed and exudate: hydrate the dry wound and absorb the wet one',
    'NPWT removes exudate and oedema and draws edges together, but does not debride and does not replace flap cover',
    'Nutrition targets for adults with pressure injuries are about 30–35 kcal/kg/day and 1.25–1.5 g/kg/day of protein',
    'Close the wound by the simplest reliable method on the reconstructive ladder, or use the elevator when a flap gives a better result',
    'Biopsy any atypical ulcer or one not healing after about 12 weeks of good care',
    'A wound that has not reduced by about 40–50% in area at 4 weeks needs reassessment',
  ],
  examTips: [
    'Structure any wound question as: patient, cause, wound bed (TIME), closure, prevention of recurrence; examiners reward this order',
    'Know the factors affecting wound healing, divided into local and systemic, with the mechanism for each',
    'Be able to draw the ABPI table and state when compression is safe, reduced or contraindicated',
    'List the methods of debridement with one advantage and one disadvantage each, and the contraindications to debridement',
    'Know the contraindications to NPWT and the requirements for skin graft take; both are favourite short questions',
    'Quote the infection continuum and the NERDS and STONEES mnemonics, and when to use systemic antibiotics',
    'For viva questions on the reconstructive ladder, mention the reconstructive elevator (Gottlieb and Krieger 1994) and give an example of when you would skip rungs',
  ],
  clinicalPearls: [
    'A wound that is getting bigger despite good care is infected, ischaemic, under pressure or malignant until proven otherwise',
    'Increasing pain in a previously painless neuropathic ulcer means deep infection until proven otherwise',
    'A heel eschar that is dry and stable is a biological dressing; leave it alone until the circulation is known',
    'If the dressing is soaked through between changes, the problem is usually oedema or untreated venous hypertension, not the dressing',
    'Ask every patient what has been put on the wound at home; the answer often explains its appearance',
    'A positive probe-to-bone test in a diabetic foot ulcer makes osteomyelitis likely; get an X-ray and plan bone sampling',
    'Measure every wound the same way at every visit: without measurement there is no progress, only opinion',
    'The cheapest effective irrigation device on any ward is a 35 mL syringe and a 19 gauge cannula',
  ],
  commonMistakes: [
    'Choosing a dressing before establishing the cause of the wound',
    'Applying compression without measuring the ABPI, or trusting a high ABPI in a diabetic patient',
    'Swabbing pus or dry slough and treating the colonisers that grow',
    'Prescribing systemic antibiotics for colonised wounds without clinical signs of infection',
    'Using wet-to-dry gauze, Eusol or hydrogen peroxide as routine care on granulating wounds',
    'Debriding a dry ischaemic eschar before vascular assessment',
    'Changing the dressing type every few days instead of giving one plan a measured trial',
    'Leaving an NPWT system running over exposed bone or hardware for weeks instead of arranging flap cover',
    'Grafting onto a bed with streptococcal infection, haematoma, bare bone or bare tendon',
  ],
  references: [
    'Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11 Suppl 1:S1–S28.',
    'Atkin L, Bućko Z, Conde Montero E, et al. Implementing TIMERS: the race against hard-to-heal wounds. J Wound Care. 2019;28(Suppl 3a):S1–S50.',
    'Sibbald RG, Woo K, Ayello EA. Increased bacterial burden and infection: the story of NERDS and STONES. Adv Skin Wound Care. 2006;19(8):447–461.',
    'International Wound Infection Institute (IWII). Wound Infection in Clinical Practice: Principles of Best Practice. Wounds International; 2022.',
    'Murphy C, Atkin L, Swanson T, et al. Defying hard-to-heal wounds with an early antibiofilm intervention strategy: wound hygiene. J Wound Care. 2020;29(Suppl 3b).',
    'European Pressure Ulcer Advisory Panel, National Pressure Injury Advisory Panel, Pan Pacific Pressure Injury Alliance. Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. The International Guideline. 3rd ed. 2019.',
    'International Working Group on the Diabetic Foot (IWGDF). Guidelines on the Prevention and Management of Diabetes-Related Foot Disease. 2023.',
    'Argenta LC, Morykwas MJ. Vacuum-assisted closure: a new method for wound control and treatment: clinical experience. Ann Plast Surg. 1997;38(6):563–576.',
    'Morykwas MJ, Argenta LC, Shelton-Brown EI, McGuirt W. Vacuum-assisted closure: a new method for wound control and treatment: animal studies and basic foundation. Ann Plast Surg. 1997;38(6):553–562.',
    'Winter GD. Formation of the scab and the rate of epithelization of superficial wounds in the skin of the young domestic pig. Nature. 1962;193:293–294.',
    'Gottlieb LJ, Krieger LM. From the reconstructive ladder to the reconstructive elevator. Plast Reconstr Surg. 1994;93(7):1503–1504.',
    'Grayson ML, Gibbons GW, Balogh K, Levin E, Karchmer AW. Probing to bone in infected pedal ulcers: a clinical sign of underlying osteomyelitis in diabetic patients. JAMA. 1995;273(9):721–723.',
    'Sheehan P, Jones P, Caselli A, Giurini JM, Veves A. Percent change in wound area of diabetic foot ulcers over a 4-week period is a robust predictor of complete healing in a 12-week prospective trial. Diabetes Care. 2003;26(6):1879–1882.',
    'Fernandez R, Griffiths R. Water for wound cleansing. Cochrane Database Syst Rev. 2012;(2):CD003861.',
    'World Health Organization. Treatment of Mycobacterium ulcerans disease (Buruli ulcer): guidance for health workers. Geneva: WHO; 2012.',
    'Phillips RO, Robert J, Abass KM, et al. Rifampicin and clarithromycin (extended release) versus rifampicin and streptomycin for limited Buruli ulcer lesions: a randomised, open-label, non-inferiority phase 3 trial. Lancet. 2020;395(10232):1259–1267.',
    'O\'Connell PR, McCaskie AW, Sayers RD, eds. Bailey & Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Chung KC, ed. Grabb and Smith\'s Plastic Surgery. 8th ed. Philadelphia: Wolters Kluwer; 2020.',
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 58-year-old market trader has had a shallow, sloughy ulcer above the medial malleolus for 9 months. Exudate is heavy, the surrounding skin shows haemosiderin staining and lipodermatosclerosis, and the foot pulses are palpable. She has been using silver dressings for 3 months. What is the most important next step to achieve healing?',
      options: [
        'Change to a cadexomer iodine dressing',
        'Start a 2-week course of oral flucloxacillin',
        'Measure the ABPI and, if adequate, apply multilayer compression',
        'Take a punch biopsy from the centre of the ulcer',
        'Apply a split-thickness skin graft',
      ],
      correctAnswer: 2,
      explanation: 'This is a classic venous ulcer, and the untreated cause is venous hypertension. After ABPI confirms adequate arterial supply, graduated compression treats the cause and is the single most effective intervention. Switching antimicrobial dressings repeats the mistake of treating the wound instead of the cause. There are no signs of spreading infection to justify antibiotics. Biopsy would be considered if the ulcer failed to respond to good care, and from the edge, not the centre. Grafting without compression will fail.',
    },
    {
      id: 'q2',
      question: 'A 70-year-old man with diabetes and absent foot pulses has a dry, firmly adherent black eschar on the heel. There is no surrounding erythema, fluctuance or discharge, and he is systemically well. What is the most appropriate management of the eschar?',
      options: [
        'Keep it dry and protected, offload the heel and arrange urgent vascular assessment',
        'Sharp debridement of the eschar in theatre',
        'Hydrogel under a film to soften the eschar',
        'Negative pressure wound therapy over the eschar',
        'Wet-to-dry gauze dressings twice daily',
      ],
      correctAnswer: 0,
      explanation: 'A dry, stable eschar on an ischaemic limb acts as a biological dressing. Removing it, either surgically, autolytically with hydrogel, or mechanically, creates an open wound that cannot heal without perfusion and may lead to amputation. Vascular assessment and revascularisation come first. NPWT is contraindicated over undebrided necrotic tissue. The answer would change if the eschar became wet or fluctuant with cellulitis, when drainage and debridement are needed even in ischaemia.',
    },
    {
      id: 'q3',
      question: 'A house officer plans to swab a chronic pressure injury on the sacrum because it "looks dirty". The wound has stable slough, minimal exudate, no odour and no surrounding erythema, and is slowly reducing in size. What is the best advice?',
      options: [
        'Swab the slough before cleansing to capture all organisms',
        'Swab the pus at the edge and start antibiotics according to sensitivities',
        'Send a swab weekly to monitor colonisation',
        'Start empirical amoxicillin–clavulanate without sampling',
        'Do not swab; there are no clinical signs of infection',
      ],
      correctAnswer: 4,
      explanation: 'All open chronic wounds are colonised, so a swab will always grow organisms and invites unnecessary antibiotics. Sampling is indicated only when clinical signs of infection are present, before grafting, or for resistant organism surveillance. If sampling is needed, cleanse first and use the Levine technique on viable tissue, or send deep tissue. Swabbing slough or pus cultures colonisers, routine weekly swabs add cost without benefit, and empirical antibiotics are unjustified in a healing, uninfected wound.',
    },
    {
      id: 'q4',
      question: 'A 45-year-old woman with type 2 diabetes has a plantar ulcer under the first metatarsal head. The area of cellulitis extends 3 cm from the wound edge, and a sterile metal probe touches gritty bone. She is afebrile, with normal pulse and respiratory rate. How would this infection be graded in the IWGDF/IDSA classification?',
      options: [
        'Grade 2 (mild)',
        'Grade 3 (moderate) with osteomyelitis',
        'Grade 4 (severe)',
        'Grade 1 (uninfected)',
        'Grade 2 with osteomyelitis',
      ],
      correctAnswer: 1,
      explanation: 'Erythema extending more than 2 cm and involvement of deep structures (bone, shown by a positive probe-to-bone test) without systemic inflammatory signs is moderate infection, grade 3, with "O" added for osteomyelitis. Grade 2 is limited to skin and subcutaneous tissue with erythema of 2 cm or less. Grade 4 requires systemic signs such as fever, tachycardia or tachypnoea. Grade 1 has no signs of infection. She needs admission, X-ray, bone sampling and antibiotics.',
    },
    {
      id: 'q5',
      question: 'A 35-year-old man has a 10 cm laceration on the forearm from broken glass, presenting 2 hours after injury. On the ward the only cleansing materials available are sterile saline, a 35 mL syringe and a 19 gauge cannula, a bulb syringe, and a bottle of hydrogen peroxide. Which cleansing approach is best?',
      options: [
        'Hydrogen peroxide poured into the wound, then saline',
        'Gentle gravity flow of saline from an infusion bag',
        'Bulb syringe irrigation with saline',
        'Saline irrigation through the 35 mL syringe and 19 gauge cannula',
        'Swabbing with cotton wool soaked in saline',
      ],
      correctAnswer: 3,
      explanation: 'A 35 mL syringe with a 19 gauge needle or cannula generates about 8 psi, within the effective and safe range of about 4–15 psi, and removes debris and bacteria without driving them into tissue. Gravity flow and bulb syringes generate too little pressure to cleanse a contaminated wound. Hydrogen peroxide is cytotoxic and adds nothing to mechanical cleansing. Cotton wool sheds fibres that act as foreign bodies, so gauze should be used if swabbing is needed.',
    },
    {
      id: 'q6',
      question: 'A 52-year-old man has a large sacral pressure injury covered with thick, wet, foul-smelling slough over 70% of the bed. He is fit for anaesthesia. Which method of debridement is most appropriate first?',
      options: [
        'Surgical debridement in theatre',
        'Autolytic debridement with hydrogel and a film',
        'Enzymatic debridement with collagenase',
        'Wet-to-dry gauze dressings changed three times daily',
        'Larval therapy as the sole method',
      ],
      correctAnswer: 0,
      explanation: 'A large, infected-looking sloughy wound in a patient fit for anaesthesia is best treated by surgical debridement: it is the fastest and most complete method, provides deep tissue for culture and reveals the true extent of the wound. Autolytic debridement is slow and should be avoided in infected wounds. Enzymatic agents are slower and less available. Wet-to-dry gauze is painful and non-selective. Larval therapy is an option when surgery is unsuitable, not the first choice here.',
    },
    {
      id: 'q7',
      question: 'A 40-year-old woman has a painful leg ulcer that began as a pustule and has enlarged rapidly over 3 weeks. It has a violaceous, undermined edge. She has ulcerative colitis. The ulcer worsened after bedside debridement last week. What is the most likely diagnosis?',
      options: [
        'Venous ulcer with secondary infection',
        'Necrotising fasciitis',
        'Pyoderma gangrenosum',
        'Marjolin\'s ulcer',
        'Buruli ulcer',
      ],
      correctAnswer: 2,
      explanation: 'A rapidly enlarging, painful ulcer with a violaceous undermined edge, an associated inflammatory bowel disease and worsening after surgical trauma (pathergy) is characteristic of pyoderma gangrenosum. It is treated with systemic immunosuppression, and surgery in the active phase is avoided. A venous ulcer is not usually so rapid or violaceous. Necrotising fasciitis causes systemic toxicity and spreads along fascia within hours. Marjolin\'s ulcer arises in chronic scars. Buruli ulcer is typically painless with undermined edges.',
    },
    {
      id: 'q8',
      question: 'A 62-year-old man with diabetes and chronic kidney disease has a non-healing toe ulcer. His ABPI is 1.5 on both sides. Foot pulses are difficult to feel. What is the most appropriate next vascular investigation?',
      options: [
        'Repeat the ABPI after 2 weeks',
        'Accept the result as normal and proceed with compression',
        'Venous duplex ultrasound of the leg',
        'Measure the ABPI in the arms only',
        'Toe pressures or transcutaneous oxygen measurement',
      ],
      correctAnswer: 4,
      explanation: 'An ABPI above about 1.3 indicates incompressible, calcified arteries, which are common in diabetes and renal failure; the reading is falsely high and cannot exclude significant arterial disease. Toe arteries are less often calcified, so toe pressures or transcutaneous oxygen pressure, with Doppler waveform analysis, give a reliable assessment; values below about 30 mmHg predict poor healing. Repeating the ABPI will give the same misleading result. Venous duplex does not assess arterial supply. Compression could be dangerous.',
    },
    {
      id: 'q9',
      question: 'A 30-year-old man has a 12 x 8 cm clean, granulating wound on the anterior thigh after debridement of a traumatic degloving injury. Tissue culture grows Streptococcus pyogenes at a low count. What is the best management before definitive closure?',
      options: [
        'Apply a split-thickness skin graft immediately, since the count is low',
        'Treat the streptococcal infection and delay grafting until it is cleared',
        'Apply a full-thickness skin graft instead of a split-thickness graft',
        'Allow the wound to heal by secondary intention',
        'Raise a free flap to cover the wound',
      ],
      correctAnswer: 1,
      explanation: 'Beta-haemolytic streptococci produce enzymes, such as streptokinase and proteases, that dissolve the fibrin bond between graft and bed; they cause graft loss even at counts below the usual 10⁵ organisms per gram threshold. The infection should be treated with appropriate antibiotics and the wound grafted once it is cleared. A full-thickness graft is even more vulnerable. Secondary intention of a wound this size would be slow and produce an unstable scar. A free flap is unnecessary for a well-vascularised granulating bed.',
    },
    {
      id: 'q10',
      question: 'A 25-year-old man has a dehisced laparotomy wound with healthy granulation, heavy serous exudate and no exposed bowel. The dressings are soaked every few hours. Which is the most appropriate dressing strategy?',
      options: [
        'Hydrogel under a film',
        'Dry gauze changed four times a day',
        'Polyurethane film alone',
        'Negative pressure wound therapy or a highly absorbent alginate, hydrofibre or foam dressing',
        'Hydrocolloid wafer changed weekly',
      ],
      correctAnswer: 3,
      explanation: 'A clean, deep, heavily exuding wound needs exudate removal: NPWT removes fluid, draws edges together and reduces dressing changes, and high-absorbency dressings are an alternative. Hydrogels donate moisture and will worsen maceration. Dry gauze adheres and requires frequent painful changes. Films and hydrocolloids have little or no absorbency for heavy exudate and will leak. The choice of dressing should always follow the exudate level and wound bed rather than habit.',
    },
    {
      id: 'q11',
      question: 'A 48-year-old woman with a malignant fungating breast wound asks for "the suction machine dressing" she saw used on another patient. Which feature of her wound is a contraindication to negative pressure wound therapy for healing purposes?',
      options: [
        'Moderate exudate',
        'Malignancy in the wound bed',
        'Location on the chest wall',
        'Her age',
        'Odour from the wound',
      ],
      correctAnswer: 1,
      explanation: 'Malignancy in the wound is a contraindication to NPWT used for healing, because of concern about stimulating tumour growth and because the wound cannot heal while tumour persists; NPWT is occasionally used purely for palliation by specialists. Exudate is an indication rather than a contraindication. Chest wall location is not a problem provided vital structures are not exposed. Age has no bearing. Odour is managed with charcoal dressings, topical metronidazole and antiseptics.',
    },
    {
      id: 'q12',
      question: 'A 68-year-old woman with a stage 4 sacral pressure injury weighs 50 kg. She is eating poorly and has lost weight. According to the EPUAP/NPIAP guideline, what are her approximate daily energy and protein targets?',
      options: [
        '1,000 kcal and 30 g protein',
        '2,500 kcal and 120 g protein',
        '1,250 kcal and 40 g protein',
        '1,000 kcal and 100 g protein',
        '1,500–1,750 kcal and 62–75 g protein',
      ],
      correctAnswer: 4,
      explanation: 'The guideline recommends about 30–35 kcal/kg/day and 1.25–1.5 g/kg/day of protein for adults with pressure injuries who are malnourished or at risk. For 50 kg this is about 1,500–1,750 kcal and 62–75 g protein daily. The lower options would maintain a deficit, and 100–120 g of protein is excessive and may be harmful in renal impairment. Intake should be achieved first by diet and oral supplements, escalating to tube feeding if needed.',
    },
    {
      id: 'q13',
      question: 'A 22-year-old motorcyclist has a Gustilo–Anderson IIIB open fracture of the distal third of the tibia, with exposed bone stripped of periosteum, after a thorough debridement and skeletal stabilisation. NPWT has been applied. What is the most appropriate definitive soft tissue plan?',
      options: [
        'Flap cover as soon as possible, ideally within about 72 hours of injury',
        'Continue NPWT until granulation covers the bone, then skin graft',
        'Split-thickness skin graft directly onto the bone',
        'Healing by secondary intention under dressings',
        'Delayed primary closure under tension after 5 days',
      ],
      correctAnswer: 0,
      explanation: 'Bone stripped of periosteum will not accept a skin graft and needs vascularised cover by a flap. Combined orthoplastic guidance aims for definitive cover within about 72 hours, because delay increases deep infection and non-union. NPWT is only a bridge and prolonged use over exposed bone increases infection. A graft onto bare bone fails. Secondary intention of exposed bone is slow and risks osteomyelitis. Closure under tension risks necrosis and compartment problems.',
    },
    {
      id: 'q14',
      question: 'A 55-year-old man presents with a non-healing ulcer that has developed within a burn scar on his leg sustained in childhood. The edge is raised and everted, and there is a firm inguinal lymph node. What is the most important next step?',
      options: [
        'Sharp debridement of the ulcer bed',
        'Apply a silver dressing for 2 weeks',
        'Start compression bandaging',
        'Incisional biopsy of the ulcer edge from several sites',
        'Apply NPWT to promote granulation',
      ],
      correctAnswer: 3,
      explanation: 'An ulcer in a long-standing burn scar with an everted edge and regional lymphadenopathy suggests Marjolin\'s ulcer, usually squamous cell carcinoma. Biopsy of the edge from several sites is essential before any other treatment, because malignant change can be focal. Debridement may remove the diagnostic tissue. Silver dressings and compression delay the diagnosis and treat nothing. NPWT is contraindicated in malignancy. Staging and wide excision with node assessment follow a positive biopsy.',
    },
    {
      id: 'q15',
      question: 'A resident applies a silver dressing to a locally infected chronic ulcer showing NERDS signs. When should the use of the silver dressing be reviewed?',
      options: [
        'After 6 months',
        'Only when the ulcer has healed',
        'After about 2 weeks',
        'After 48 hours',
        'After 3 months',
      ],
      correctAnswer: 2,
      explanation: 'The international consensus on silver dressings recommends a "two-week challenge": use the antimicrobial dressing for about 2 weeks and then review. If signs of infection have resolved, stop it; if there is improvement but signs persist, continue with review; if there is no improvement, reassess the cause and the plan. Forty-eight hours is too short to judge. Using silver for months or until healing adds cost, risks toxicity and allows an unaddressed cause to persist.',
    },
    {
      id: 'q16',
      question: 'A diabetic patient has a neuropathic plantar forefoot ulcer with no infection and an adequate toe pressure. Despite good dressings for 8 weeks, it has not changed in size. He walks to work daily in ordinary shoes. What intervention is most likely to heal the ulcer?',
      options: [
        'Change to a honey dressing',
        'Apply a hydrocolloid dressing changed weekly',
        'Start oral antibiotics for presumed biofilm',
        'Excise the ulcer and close it primarily',
        'Non-removable knee-high offloading such as a total contact cast',
      ],
      correctAnswer: 4,
      explanation: 'Repetitive pressure on an insensate foot is the cause of a neuropathic plantar ulcer, and offloading is the key treatment. IWGDF guidelines recommend a non-removable knee-high device, such as a total contact cast, as first choice when there is no untreated infection or severe ischaemia. Changing dressings does not remove the cause. Antibiotics are not indicated without clinical infection. Excision and primary closure under continued weight-bearing will break down.',
    },
    {
      id: 'q17',
      question: 'An 8-month-old infant has a 4% total body surface area scald on the chest. Which topical regimen requires particular caution in this child?',
      options: [
        'Extensive application of povidone-iodine for several weeks',
        'Paraffin tulle with a gauze secondary dressing',
        'Silicone contact layer and foam',
        'Medical-grade honey',
        'Saline cleansing at each dressing change',
      ],
      correctAnswer: 0,
      explanation: 'Infants have a high surface area to weight ratio and thin skin, so topical agents are absorbed systemically more readily; prolonged, extensive povidone-iodine can cause iodine toxicity and thyroid dysfunction. Silver sulfadiazine is similarly avoided in neonates in the first 2 months. Paraffin tulle, silicone contact layers and foam are safe non-adherent options. Medical-grade honey is sterile and used in paediatric burns. Saline cleansing is safe at any age.',
    },
    {
      id: 'q18',
      question: 'A split-thickness skin graft applied to a granulating lower leg wound has failed in its central portion by the fifth day. On the first dressing change, a dark clot was found under that area. What was the most likely cause of graft failure?',
      options: [
        'Infection with Staphylococcus epidermidis',
        'An excessively thin graft',
        'Haematoma separating the graft from its bed',
        'Use of a meshed rather than sheet graft',
        'Inadequate donor site dressing',
      ],
      correctAnswer: 2,
      explanation: 'Haematoma and seroma are the commonest causes of graft failure: blood under the graft prevents plasmatic imbibition and inosculation, so the graft dies over the collection. Meticulous haemostasis, meshing or fenestration, and a bolster or NPWT reduce the risk. Staphylococcus epidermidis is a commensal of low virulence. Thin grafts actually take more readily. Meshing reduces haematoma by allowing drainage. The donor site dressing does not affect take at the recipient site.',
    },
    {
      id: 'q19',
      question: 'A 60-year-old woman has a venous ulcer that measured 20 cm² four weeks ago. After 4 weeks of compression and appropriate dressings, it measures 18 cm². She reports wearing the bandages consistently. What is the most appropriate interpretation and action?',
      options: [
        'Healing is on track; continue unchanged for another 12 weeks',
        'Reduce the compression because it is causing delayed healing',
        'Change to a different antimicrobial dressing every week',
        'Area reduction is inadequate; reassess the diagnosis, cause, infection and patient factors',
        'Stop compression and allow the ulcer to heal by secondary intention',
      ],
      correctAnswer: 3,
      explanation: 'The area has reduced by only 10% in 4 weeks. Ulcers that fail to reduce by roughly 40–50% at 4 weeks are unlikely to heal by 12 weeks with the same treatment, so the plan must be reassessed: confirm the diagnosis (consider biopsy), check the arterial supply, look for infection, optimise nutrition and consider surgery or venous intervention. Continuing unchanged wastes time. Reducing or stopping compression removes the treatment of the cause. Rotating dressings without reassessment is a common mistake.',
    },
    {
      id: 'q20',
      question: 'A 35-year-old man with sickle cell anaemia (HbSS) has a 5 cm ulcer over the lateral malleolus for 6 months. His haemoglobin is 7 g/dL. The ulcer is clean, and ABPI is 1.0. Which management plan best treats the cause and promotes healing?',
      options: [
        'Immediate split-thickness skin grafting without other measures',
        'Rest, leg elevation, compression as tolerated, optimisation of anaemia with haematology input, and moist dressings',
        'Long-term oral ciprofloxacin',
        'Daily Eusol dressings',
        'Below-knee amputation',
      ],
      correctAnswer: 1,
      explanation: 'Sickle cell ulcers arise from vaso-occlusion, venous hypertension, anaemia and local trauma. The cause is addressed by rest, elevation, compression where tolerated (the ABPI is normal), correction of anaemia and haematology care, with moist wound healing and later grafting if needed. Grafting without these measures has high failure and recurrence rates. Antibiotics are not indicated in a clean ulcer. Eusol damages granulation tissue. Amputation is grossly inappropriate.',
    },
    {
      id: 'q21',
      question: 'A 28-year-old farmer from a riverine community in southern Nigeria has a painless, large ulcer on the forearm with deeply undermined edges. PCR of a swab confirms Mycobacterium ulcerans. What is the recommended initial treatment?',
      options: [
        'Wide surgical excision followed by grafting before any antibiotic',
        'Oral flucloxacillin for 2 weeks',
        'Isoniazid alone for 6 months',
        'Rifampicin and clarithromycin for 8 weeks, with surgery if needed',
        'Topical silver sulfadiazine alone',
      ],
      correctAnswer: 3,
      explanation: 'WHO recommends rifampicin 10 mg/kg once daily with clarithromycin 7.5 mg/kg twice daily for 8 weeks for Buruli ulcer. Many lesions heal on antibiotics alone, and surgery is reserved for large or slow lesions, timed after antibiotics have started. Excision without antibiotics was older practice with higher recurrence. Flucloxacillin does not treat mycobacteria. Isoniazid monotherapy is ineffective and promotes resistance. Topical silver does not treat the infection. Physiotherapy prevents joint contracture.',
    },
    {
      id: 'q22',
      question: 'A 75-year-old woman on warfarin sustains a skin tear on the forearm. The skin flap is viable and can cover the defect completely without tension. What is the most appropriate management?',
      options: [
        'Excise the flap and allow healing by secondary intention',
        'Realign the flap, secure with adhesive strips or a silicone contact layer, and avoid adhesive tape',
        'Suture the flap tightly with interrupted nylon sutures',
        'Apply a hydrocolloid and remove it daily',
        'Apply a split-thickness skin graft',
      ],
      correctAnswer: 1,
      explanation: 'This is a type 1 skin tear (no tissue loss) in the ISTAP classification. The flap should be cleansed, realigned without tension and held with adhesive closure strips or a silicone contact layer, with the direction of removal marked to avoid lifting it. Sutures cut through fragile skin, which is also damaged by adhesive tape and hydrocolloids, especially when changed daily. Excising a viable flap creates an unnecessary wound. Grafting is unnecessary when the patient\'s own skin can cover the defect.',
    },
    {
      id: 'q23',
      question: 'On a ward round, a house officer suggests switching a malnourished patient\'s healing leg ulcer from saline gauze to an expensive foam dressing that the family cannot afford. The wound is clean, granulating, with low exudate, and is reducing steadily in size. What is the best advice?',
      options: [
        'Change to the foam dressing because modern dressings always heal faster',
        'Change to dry gauze to reduce cost further',
        'Start a silver dressing to prevent infection',
        'Begin NPWT to accelerate healing',
        'Continue correctly applied moist saline gauze and focus on nutrition and the cause',
      ],
      correctAnswer: 4,
      explanation: 'The wound is progressing, so the plan is working. Moist saline gauze changed before it dries maintains moist wound healing at low cost; there is no strong evidence that an expensive dressing would heal this clean wound faster, and the family would bear the cost. Nutrition is a correctable systemic barrier. Dry gauze adheres and strips new epithelium. Prophylactic silver in an uninfected, healing wound is unjustified. NPWT is unnecessary for a small, clean, low-exudate wound.',
    },
    {
      id: 'q24',
      question: 'A surgical registrar uses an improvised negative pressure dressing on a debrided thigh wound, connected directly to wall suction. Which safety measure is most important?',
      options: [
        'Change the dressing every 7 days to reduce cost',
        'Use the highest wall suction available to maximise granulation',
        'Fit a regulator to limit the pressure to about −125 mmHg or less and check the seal regularly',
        'Place the foam directly on an exposed femoral vessel',
        'Leave the system off at night to allow the wound to rest',
      ],
      correctAnswer: 2,
      explanation: 'Unregulated wall suction can generate pressures far above therapeutic levels, causing pain, tissue damage and bleeding, so a regulator set to about −125 mmHg or less is essential, with regular checks of the seal. Dressings should be changed every 48–72 hours, not weekly. Higher pressures do not improve granulation. Exposed vessels must never be in direct contact with foam. A switched-off system leaves an occlusive, wet, undrained dressing, which increases infection risk.',
    },
    {
      id: 'q25',
      question: 'A 50-year-old man on long-term prednisolone 20 mg daily for rheumatoid arthritis has a slowly healing surgical wound. Which statement best describes the effect of corticosteroids on healing and its management?',
      options: [
        'Steroids blunt the inflammatory phase and reduce collagen synthesis; review the dose with the prescribing team, and vitamin A has been used to counter the effect',
        'Steroids accelerate healing by reducing inflammation, so the dose should be increased',
        'Steroids impair only the remodelling phase and have no effect on early healing',
        'Steroids should be stopped abruptly on the day the wound is noticed',
        'Steroids affect healing only when given intravenously',
      ],
      correctAnswer: 0,
      explanation: 'Corticosteroids suppress the inflammatory phase, impair macrophage function, reduce fibroblast proliferation and collagen synthesis, and delay epithelialisation and contraction. The dose should be reviewed with the prescribing team, but long-term steroids must never be stopped abruptly because of the risk of adrenal crisis. Vitamin A has been used to partly reverse the inhibitory effect on healing, though evidence is limited. Steroids do not accelerate healing, affect several phases, and act by any route.',
    },
  ],
};

export default article;
