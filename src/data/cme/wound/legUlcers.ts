/**
 * CME: Chronic leg ulcers classified as non-specific, specific and neoplastic.
 * Ranges use an en dash (see principles.ts).
 */
import type { CMEArticle } from '../../../services/medicalTrainingService';

export const CHRONIC_LEG_ULCERS: CMEArticle = {
  title: 'Chronic Leg Ulcers: Non-specific, Specific and Neoplastic',
  overview: `An ulcer is a break in the continuity of the covering epithelium (skin or mucous membrane) with loss of surface tissue and death of the surface cells. A chronic leg ulcer is an open lesion between the knee and the ankle (by convention the foot is usually included) that remains unhealed for at least 4–6 weeks. In temperate countries most leg ulcers are venous, arterial or mixed. In tropical Africa the spectrum is wider: traumatic and tropical ulcers, sickle cell ulcers, Buruli ulcer, diabetic and neuropathic ulcers, and malignant ulcers (Marjolin's ulcer, acral melanoma, Kaposi sarcoma) are all seen on the same ward. The classical clinico-pathological classification divides ulcers into three groups: non-specific, specific and neoplastic (malignant). This article describes each group with its subtypes, typical examples and distinguishing features.`,
  learningObjectives: [
    'Define an ulcer and a chronic leg ulcer',
    'Classify leg ulcers into non-specific, specific and neoplastic groups',
    'Describe the clinical features of each subtype: site, edge, floor, discharge and surrounding skin',
    'Recognise ulcers that are common in tropical practice: tropical, sickle cell, Buruli, leishmanial and neuropathic leprosy ulcers',
    'Recognise the features that should make you suspect malignancy, and know when to biopsy',
    'Outline the investigation and principles of treatment for each group',
  ],
  sections: [
    {
      title: 'The classification at a glance',
      content: `| Group | Basis | Examples |
|---|---|---|
| Non-specific | No single specific organism or disease process; the ulcer results from trauma, poor circulation, loss of sensation, pressure, or physical or chemical injury | Traumatic, venous, arterial, neuropathic, pressure, tropical, sickle cell, hypertensive (Martorell), vasculitic, pyoderma gangrenosum |
| Specific | Caused by a specific organism or disease with characteristic clinical, microbiological or histological features | Tuberculous, syphilitic (gumma), Buruli, leprosy, yaws, cutaneous leishmaniasis, fungal (mycetoma, chromoblastomycosis), cutaneous diphtheria |
| Neoplastic (malignant) | A malignant tumour presenting as an ulcer, or arising in a chronic ulcer or scar | Marjolin's ulcer, squamous cell carcinoma, basal cell carcinoma, acral melanoma, Kaposi sarcoma, sarcomas, cutaneous lymphoma, metastases |

Some ulcers sit on a boundary. Tropical ulcer has implicated organisms (fusobacteria and spirochaetes) but no single specific pathogen, so most texts list it as non-specific and some as specific. Leprosy is a specific disease, but its plantar ulcer forms by the neuropathic mechanism. Know both placements and say why.`,
    },
    {
      title: 'A. Non-specific ulcers',
      content: `These are the commonest. The diagnosis rests on the history, the site, the vascular and neurological examination, and excluding a specific or malignant cause.`,
      subsections: [
        {
          title: '1. Traumatic ulcers',
          content: `- **Mechanical:** lacerations and abrasions that fail to heal, ill-fitting footwear, friction
- **Physical:** thermal burns, cold injury, electrical injury, radiation ulcers (late, painful, poorly vascularised bed)
- **Chemical:** caustic agents, extravasation of drugs, injection injuries; caustic herbal and traditional medicine applications are a common local cause
- **Iatrogenic:** plaster and splint sores, tight bandages, tourniquet injury
- **Factitious (dermatitis artefacta):** bizarre shapes, straight edges, sites the patient can reach, fail to heal despite good care

**Features:** history of injury; edge sloping when healing; floor granulating unless infected. They become chronic through infection, repeated trauma, poor nutrition or an underlying vascular cause.`,
        },
        {
          title: '2. Venous (gravitational, varicose, post-thrombotic) ulcers',
          content: `**Cause:** sustained venous hypertension from incompetent superficial, perforator or deep veins (primary varicose veins or post-thrombotic syndrome).

- **Site:** gaiter area, classically above the medial malleolus
- **Shape and edge:** shallow, irregular, sloping edge
- **Floor:** granulation or slough; often heavy exudate
- **Surrounding skin:** haemosiderin pigmentation, venous eczema, lipodermatosclerosis (inverted champagne-bottle leg), atrophie blanche, oedema, varicose veins
- **Pain:** mild to moderate, eased by elevation
- **Pulses:** present; ABPI normal (0.8 or above) unless mixed disease

**Treatment:** multilayer compression (after ABPI), elevation, exercise of the calf pump, dressing for exudate, then superficial venous surgery or ablation to reduce recurrence. Split skin grafts help large clean ulcers.`,
        },
        {
          title: '3. Arterial (ischaemic) ulcers',
          content: `**Cause:** atherosclerotic peripheral arterial disease, thromboangiitis obliterans (Buerger's disease) in young smokers, emboli, arterial injury.

- **Site:** toes, heel, dorsum of the foot, over the malleoli and pressure points
- **Shape and edge:** punched out, well defined
- **Floor:** pale, little granulation, may contain black necrosis; tendons may be exposed; little exudate
- **Surrounding skin:** cold, shiny, hairless, thin; pallor on elevation, dependent rubor; delayed capillary refill
- **Pain:** severe, worse at night and on elevation, relieved by hanging the leg down
- **Pulses:** reduced or absent; ABPI below 0.9 (below 0.5 = severe ischaemia)

**Treatment:** vascular assessment (Doppler, duplex, angiography) and revascularisation; no compression when ABPI is below 0.5; keep dry necrosis dry until revascularised.`,
        },
        {
          title: '4. Mixed arterial and venous ulcers',
          content: `Features of both. ABPI between 0.5 and 0.8. Reduced compression only under specialist supervision, after vascular review.`,
        },
        {
          title: '5. Neuropathic (trophic, perforating) ulcers',
          content: `**Cause:** loss of protective sensation, so repetitive pressure goes unnoticed. Causes include diabetes mellitus (the commonest), leprosy, spina bifida and myelomeningocele, spinal cord injury, peripheral nerve injury, alcoholic neuropathy, tabes dorsalis and syringomyelia.

- **Site:** weight-bearing points: under the metatarsal heads, heel, tips of toes, over bony deformities
- **Shape and edge:** punched out, surrounded by thick callus
- **Floor:** may be deep, sometimes down to bone or joint
- **Pain:** painless (the patient may walk on it)
- **Surrounding foot:** warm, dry skin (autonomic neuropathy), clawed toes, Charcot deformity; pulses often present unless neuro-ischaemic
- **Test:** 10 g monofilament, vibration sense, ankle reflexes

**Treatment:** offloading (total contact cast or a removable walker), debridement of callus, treat infection and osteomyelitis, protective footwear, glycaemic control. Many diabetic foot ulcers are neuro-ischaemic, so always check the circulation.`,
        },
        {
          title: '6. Pressure ulcers (pressure injuries)',
          content: `Sustained pressure over bony prominences in immobile patients: on the leg, the heel, the malleoli and the fibular head. Often undermined. Staged by the NPIAP system (see Wound Classifications). Treatment: relieve pressure, nutrition, debridement, flap closure for selected deep ulcers.`,
        },
        {
          title: '7. Tropical (phagedenic) ulcer',
          content: `**Who:** children and young adults in rural tropical communities, often malnourished, after minor trauma in wet conditions.

**Cause:** polymicrobial: Fusobacterium species (F. ulcerans) with spirochaetes (Treponema vincentii) and other anaerobes. No single specific pathogen, hence usually classed as non-specific.

- **Site:** lower third of the leg, anterolateral, and the dorsum of the foot; usually single
- **Acute phase:** a painful papule or blister that breaks down rapidly over days into an ulcer with a raised, oedematous edge, a foul-smelling grey or brown sloughy floor and a profuse discharge
- **Chronic phase:** the edge becomes thick and callous, the floor pale and fibrotic; it may reach the periosteum and cause periostitis of the tibia
- **Complications:** chronic non-healing ulcer, contractures, osteomyelitis, and squamous cell carcinoma (Marjolin's ulcer) years later

**Treatment:** acute phase: penicillin or metronidazole, cleansing, nutrition, rest and elevation; chronic phase: excision of the callous ulcer to a healthy base and split skin grafting.`,
        },
        {
          title: '8. Haematological ulcers',
          content: `**Sickle cell ulcer** (the most important locally):
- Usually HbSS; adolescents and young adults
- **Site:** around the malleoli (medial or lateral)
- Painful, often bilateral, slow to heal and frequently recurrent
- **Cause:** vaso-occlusion, chronic haemolysis with low nitric oxide, venous incompetence, minor trauma

**Treatment:** rest, elevation, compression if tolerated, dressing, treat anaemia and infection, haematology review; grafts often fail and ulcers recur, so protect the healed skin.

**Others:** thalassaemia, hereditary spherocytosis, polycythaemia, cryoglobulinaemia, and drug-induced ulcers from **hydroxyurea** (painful malleolar ulcers that heal when the drug is stopped).`,
        },
        {
          title: '9. Vasculitic, hypertensive and inflammatory ulcers',
          content: `- **Vasculitic:** rheumatoid arthritis, SLE, polyarteritis nodosa, systemic sclerosis. Multiple, painful, punched-out ulcers with purpura or livedo; biopsy and autoimmune screen.
- **Hypertensive ischaemic ulcer (Martorell):** very painful, on the lateral or posterolateral lower leg or over the Achilles tendon, with a violaceous edge and black necrosis; in long-standing hypertension or diabetes with normal foot pulses. Responds to excision and grafting.
- **Pyoderma gangrenosum:** a rapidly enlarging, very painful ulcer with a violaceous, undermined edge and purulent floor; associated with inflammatory bowel disease, rheumatoid arthritis and haematological malignancy. A diagnosis of exclusion (biopsy to rule out infection and cancer). Debridement makes it worse (pathergy). Treated with steroids or other immunosuppression.
- **Others:** necrobiosis lipoidica (diabetes), calciphylaxis (end-stage renal failure), gouty tophi that ulcerate.`,
        },
        {
          title: '10. Other non-specific ulcers',
          content: `- **Lymphoedema-related** ulceration and weeping
- **Infective non-specific:** pyogenic (staphylococcal or streptococcal) ulcers, ecthyma, and the wound left after necrotising soft tissue infection
- **Snakebite necrosis:** cytotoxic envenoming (carpet viper in northern Nigeria) with tissue loss
- **Injection drug use** ulcers`,
        },
      ],
    },
    {
      title: 'B. Specific ulcers',
      content: `Specific ulcers are caused by a particular organism or disease and usually have a characteristic appearance. The diagnosis is confirmed by microbiology, serology or histology, and treatment is directed at the cause.`,
      subsections: [
        {
          title: '1. Tuberculous ulcer',
          content: `**Forms:** scrofuloderma (breakdown of skin over a caseating lymph node, bone or joint), lupus vulgaris, tuberculous chancre, tuberculosis verrucosa cutis.

- **Edge:** undermined; thin, bluish, friable
- **Floor:** pale, weak granulation with caseous material
- **Discharge:** thin, watery or yellow caseous
- **Surrounding:** may show sinuses and scarring; matted regional nodes
- Painless or mildly painful; often a history of cough, weight loss or night sweats

**Investigations:** biopsy (caseating granulomas, AFB), GeneXpert MTB/RIF on tissue or pus, culture, chest X-ray, HIV test.

**Treatment:** standard anti-tuberculous chemotherapy under the national programme (2 months rifampicin, isoniazid, pyrazinamide and ethambutol, then 4 months rifampicin and isoniazid); surgery only for residual disease.`,
        },
        {
          title: '2. Syphilitic ulcers',
          content: `- **Primary chancre:** painless, indurated, clean-based genital ulcer with rubbery nodes
- **Tertiary gumma:** the leg ulcer form. Punched out, with a "wash-leather" (chamois) slough on the floor; painless; over subcutaneous bones, especially the tibia (may cause sabre tibia); heals with a thin, tissue-paper scar

**Investigations:** non-treponemal test (VDRL or RPR) and treponemal test (TPHA or TPPA); biopsy.

**Treatment:** benzathine penicillin G per national STI guidelines (late syphilis needs three weekly doses).`,
        },
        {
          title: '3. Buruli ulcer (Mycobacterium ulcerans)',
          content: `A neglected tropical disease of West and Central Africa (Côte d'Ivoire, Ghana, Benin, Cameroon and Nigeria), linked to slow-flowing water and swamps. Mostly children aged 5–15.

**Pathology:** the toxin mycolactone causes painless necrosis of fat and suppresses the local immune response, so there is extensive damage with little pain or fever.

**Clinical stages:** painless nodule, papule, plaque or diffuse oedema, then ulcer.

- **Edge:** extensively undermined (often far beyond the visible ulcer)
- **Floor:** white-yellow "cotton wool" necrotic slough
- **Pain:** little or none
- **Site:** limbs, lower more than upper

**WHO categories:** I = single lesion under 5 cm; II = single lesion 5–15 cm; III = lesion over 15 cm, multiple lesions, critical sites (eye, breast, genitalia) or osteomyelitis.

**Diagnosis:** IS2404 PCR (reference test), Ziehl-Neelsen microscopy, culture, histology.

**Treatment:** WHO-recommended antibiotics for 8 weeks (rifampicin with clarithromycin), wound care, then debridement and skin grafting for large lesions; physiotherapy and splinting from the start to prevent contractures. Most category I lesions heal with antibiotics alone.`,
        },
        {
          title: '4. Leprosy (Hansen\'s disease) ulcer',
          content: `Mycobacterium leprae damages peripheral nerves. The common leprosy ulcer is a **plantar neuropathic (trophic) ulcer** under the metatarsal heads or heel: painless, punched out, rimmed by callus, with associated anaesthesia, claw toes and thickened peripheral nerves (posterior tibial, common peroneal, ulnar). Ulcers can also arise in lepromatous skin lesions and lepra reactions.

**Diagnosis:** slit-skin smear, nerve thickening, anaesthetic patches.

**Treatment:** WHO multidrug therapy through the leprosy programme; rest and offloading; protective footwear; self-care education.`,
        },
        {
          title: '5. Yaws (Treponema pallidum pertenue)',
          content: `Children in humid tropical areas. A primary "mother yaw" papilloma that ulcerates, followed by secondary lesions and later gummatous ulcers similar to tertiary syphilis. Treated with a single dose of azithromycin or benzathine penicillin.`,
        },
        {
          title: '6. Cutaneous leishmaniasis',
          content: `Transmitted by sandflies; seen in the Sahel and northern Nigeria. A papule on an exposed site grows into a painless ulcer with a raised, indurated "volcano" edge and a crusted floor, often with satellite nodules along lymphatics. Diagnosis by slit-skin smear or biopsy showing amastigotes (Leishman-Donovan bodies). Small lesions may heal spontaneously over months; larger ones need antimonials or other specialist treatment.`,
        },
        {
          title: '7. Fungal ulcers',
          content: `- **Mycetoma (Madura foot):** painless swelling of the foot with multiple discharging sinuses and grains (black grains suggest eumycetoma, white or yellow grains often actinomycetoma). The surface may ulcerate. Biopsy and grain culture; actinomycetoma responds to antibiotics, eumycetoma needs antifungals and often surgery.
- **Chromoblastomycosis:** warty nodules and plaques on the leg that ulcerate.
- **Sporotrichosis:** nodular ulcers along lymphatics.`,
        },
        {
          title: '8. Other specific ulcers',
          content: `- **Cutaneous diphtheria:** punched-out ulcer with a grey membrane
- **Chancroid** (Haemophilus ducreyi): painful, ragged genital ulcer with suppurative nodes
- **Atypical mycobacteria** (for example Mycobacterium marinum)
- **Guinea worm (dracunculiasis):** formerly a major cause of leg ulcers in Nigeria, which was certified free of transmission by WHO in 2013`,
        },
      ],
    },
    {
      title: 'C. Neoplastic (malignant) ulcers',
      content: `A malignant ulcer either starts as a tumour that ulcerates, or arises in a long-standing ulcer or scar. Every chronic ulcer should be examined with malignancy in mind.`,
      subsections: [
        {
          title: '1. Marjolin\'s ulcer',
          content: `A malignant change, almost always **squamous cell carcinoma**, arising in a chronic ulcer or scar. Basal cell carcinoma, melanoma and sarcomas occur rarely.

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

**Prevention:** early excision and grafting of deep burns, no wound left unhealed for years, and biopsy of any chronic ulcer that changes.`,
        },
        {
          title: '2. Squamous cell carcinoma (epithelioma)',
          content: `Arising de novo on sun-damaged skin, in people with albinism (a major risk group in Nigeria), in chronic scars, or after radiation and arsenic exposure.

- **Edge:** raised and everted
- **Floor:** necrotic, cauliflower-like, bleeds easily
- **Base:** indurated, may be fixed
- **Discharge:** blood-stained and foul
- **Nodes:** regional nodes enlarged and hard if involved`,
        },
        {
          title: '3. Basal cell carcinoma (rodent ulcer)',
          content: `Mostly on the face and sun-exposed skin; uncommon on the leg and uncommon in dark skin, but frequent in people with albinism. Slowly growing ulcer with a **raised, rolled, pearly edge**, fine telangiectasia, and a central crusted ulcer. It invades locally ("rodent") and rarely metastasises. Treated by excision with margins, or Mohs surgery.`,
        },
        {
          title: '4. Malignant melanoma',
          content: `In black Africans the commonest type is **acral lentiginous melanoma** on the sole of the foot, the heel and under the nails. It often presents late as an ulcerated, fungating mass misdiagnosed as a "non-healing ulcer", a fungal infection or a diabetic foot ulcer.

**Clues:** pigmentation at the edge (it may be amelanotic), satellite nodules, in-transit deposits along the leg, enlarged inguinal nodes, history of a pigmented lesion that changed.

**Diagnosis:** excisional or incisional biopsy; Breslow thickness and ulceration determine prognosis and the excision margin. Never cauterise or curette a suspected melanoma.`,
        },
        {
          title: '5. Kaposi sarcoma',
          content: `Purple-brown plaques and nodules on the feet and legs, often with lymphoedema, which can ulcerate and bleed. Two forms are seen locally: endemic African Kaposi sarcoma and the HIV-associated form. Diagnosis is by biopsy; test for HIV. Treatment is antiretroviral therapy (for HIV-associated disease), chemotherapy or radiotherapy, with local wound care.`,
        },
        {
          title: '6. Other neoplastic ulcers',
          content: `- Soft tissue sarcomas and dermatofibrosarcoma protuberans that ulcerate through the skin
- Cutaneous lymphoma (including mycosis fungoides)
- Metastatic deposits in the skin
- Merkel cell carcinoma (rare)`,
        },
        {
          title: 'When to biopsy a leg ulcer',
          content: `- Any ulcer that has not healed after **12 weeks** of appropriate treatment
- Atypical site, appearance or behaviour
- Raised, rolled or everted edge, or exuberant granulation
- Sudden change in a long-standing ulcer or scar
- Pigmentation, or suspicion of melanoma
- Before grafting a chronic ulcer of uncertain cause

Take the biopsy from the edge, including normal skin, and from the floor; for a large ulcer, take several.`,
        },
      ],
    },
    {
      title: 'Bedside comparison of the common types',
      content: `| Type | Typical site | Edge | Floor | Pain |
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
| BCC | Face (rare on leg) | Rolled, pearly | Crusted | Painless |`,
    },
    {
      title: 'Approach to a patient with a chronic leg ulcer',
      content: `1. **History:** duration, onset, pain pattern, trauma, travel and water exposure, family history of sickle cell disease, diabetes, smoking, drugs, previous treatment.
2. **Examine the ulcer:** site, size, shape, edge, floor, discharge, base, surrounding skin (see Clinical Phases of an Ulcer).
3. **Examine the limb:** pulses and ABPI, veins, sensation, joints and footwear, regional nodes.
4. **General examination:** pallor, jaundice, nutrition, signs of systemic disease.
5. **Investigations:** FBC, haemoglobin genotype, glucose and HbA1c, renal function, albumin, HIV, syphilis serology, swab or tissue culture, X-ray, duplex, and biopsy where indicated.
6. **Treat the cause, prepare the bed, and close the wound** (grafts or flaps), then prevent recurrence.`,
    },
  ],
  keyPoints: [
    'Three groups: non-specific (commonest), specific (a particular organism or disease) and neoplastic (malignant)',
    'Venous: gaiter area, sloping edge, pigmentation; arterial: punched out, painful, absent pulses',
    'Neuropathic: painless, punched out, callus rim, under pressure points',
    'Undermined edge: tuberculous, Buruli and pressure ulcers, and pyoderma gangrenosum',
    'Wash-leather slough = gumma; cotton-wool slough with wide undermining = Buruli',
    'Marjolin\'s ulcer is SCC in a chronic ulcer or scar, usually after decades; biopsy several sites',
    'Acral melanoma presents on the sole as a "non-healing ulcer"',
  ],
  examTips: [
    'Give the classification with at least three examples in each group',
    'Describe the edge, floor and discharge of tuberculous, syphilitic, Buruli and malignant ulcers',
    'Know the WHO Buruli categories and the 8-week antibiotic regimen',
    'List the features that suggest malignant change in a chronic ulcer',
    'Explain why tropical ulcer may be listed as either specific or non-specific',
  ],
  clinicalPearls: [
    'A chronic burn scar ulcer in an adult is Marjolin\'s ulcer until a biopsy says otherwise',
    'A painless deep ulcer under the first metatarsal head means a numb foot; test sensation before anything else',
    'Buruli lesions are larger than they look: the undermining often extends well beyond the visible edge',
    'A pigmented ulcer on the sole of an African patient is acral melanoma until proven otherwise',
    'Hydroxyurea is a cause of painful malleolar ulcers in sickle cell patients; review the drug list',
  ],
  commonMistakes: [
    'Treating an acral melanoma for months as a fungal or diabetic ulcer',
    'Taking a single central biopsy from a suspected Marjolin\'s ulcer',
    'Debriding pyoderma gangrenosum',
    'Applying compression to an ulcer without measuring ABPI',
    'Skin grafting a chronic ulcer without excising the callous edge and base',
  ],
  references: [
    'Badoe EA, Archampong EQ, da Rocha-Afodu JT, eds. Principles and Practice of Surgery including Pathology in the Tropics. 4th ed. Ghana Publishing Corporation.',
    'Bailey & Love\'s Short Practice of Surgery. 28th ed. CRC Press; 2023.',
    'Scottish Intercollegiate Guidelines Network. Management of chronic venous leg ulcers (SIGN 120). Edinburgh: SIGN; 2010.',
    'World Health Organization. Treatment of Mycobacterium ulcerans disease (Buruli ulcer): guidance for health workers. Geneva: WHO; 2012.',
    'Phillips RO, Robert J, Abass KM, et al. Rifampicin and clarithromycin (extended release) versus rifampicin and streptomycin for limited Buruli ulcer lesions: a randomised, open-label, non-inferiority phase 3 trial. Lancet. 2020;395(10232):1259–1267.',
    'Minniti CP, Eckman J, Sebastiani P, Steinberg MH, Ballas SK. Leg ulcers in sickle cell disease. Am J Hematol. 2010;85(10):831–833.',
    'Bazaliński D, Przybek-Mita J, Barańska B, Więch P. Marjolin\'s ulcer in chronic wounds: review of available literature. Contemp Oncol (Pozn). 2017;21(3):197–202.',
    'Maverakis E, Ma C, Shinkai K, et al. Diagnostic criteria of ulcerative pyoderma gangrenosum: a Delphi consensus of international experts. JAMA Dermatol. 2018;154(4):461–466.',
    'Hafner J, Nobbe S, Partsch H, et al. Martorell hypertensive ischemic leg ulcer: a model of ischemic subcutaneous arteriolosclerosis. Arch Dermatol. 2010;146(9):961–968.',
  ],
  selfAssessment: [
    {
      id: 'wc-3-q1',
      question: 'A 9-year-old from a swampy rural area has a painless ulcer of the forearm with widely undermined edges and a white cotton-wool slough. What is the most likely diagnosis?',
      options: ['Tropical ulcer', 'Buruli ulcer', 'Tuberculous ulcer', 'Pyoderma gangrenosum'],
      correctAnswer: 1,
      explanation: 'Buruli ulcer (Mycobacterium ulcerans) causes painless necrosis from the toxin mycolactone, with extensive undermining and cotton-wool slough, in children near slow-flowing water. Tropical ulcer is painful with a foul grey slough.',
    },
    {
      id: 'wc-3-q2',
      question: 'Which ulcer is classified as a specific ulcer?',
      options: ['Venous ulcer', 'Sickle cell ulcer', 'Tertiary syphilitic gumma', 'Martorell ulcer'],
      correctAnswer: 2,
      explanation: 'A gumma is caused by a specific organism (Treponema pallidum) with characteristic features: punched-out edge and wash-leather slough. The others are non-specific ulcers.',
    },
    {
      id: 'wc-3-q3',
      question: 'A 52-year-old has had an ulcer in a childhood burn scar on the leg for 30 years. It has recently enlarged, bleeds and has an everted edge. What is the next step?',
      options: [
        'Silver dressings for two weeks',
        'Split skin graft',
        'Multiple incisional biopsies from the edge and floor',
        'Compression bandaging',
      ],
      correctAnswer: 2,
      explanation: 'This is suspicious of Marjolin\'s ulcer (squamous cell carcinoma in a chronic scar). Multiple biopsies are needed because a single biopsy may miss the malignant area.',
    },
    {
      id: 'wc-3-q4',
      question: 'Which edge is characteristic of a basal cell carcinoma?',
      options: ['Undermined', 'Punched out', 'Raised, rolled and pearly', 'Sloping'],
      correctAnswer: 2,
      explanation: 'BCC (rodent ulcer) has a raised, rolled, pearly edge with telangiectasia. SCC has a raised, everted edge; tuberculous ulcers are undermined; healing and venous ulcers slope.',
    },
    {
      id: 'wc-3-q5',
      question: 'A 16-year-old with HbSS has a painful ulcer above the medial malleolus. Which statement is correct?',
      options: [
        'It is a specific ulcer',
        'It usually heals quickly after a skin graft and rarely recurs',
        'Hydroxyurea therapy may contribute to malleolar ulceration',
        'Compression is always contraindicated',
      ],
      correctAnswer: 2,
      explanation: 'Sickle cell ulcers are non-specific, painful, slow to heal and recurrent; grafts often fail. Hydroxyurea is a recognised cause of painful malleolar ulcers. Compression can help if the patient tolerates it and arterial flow is normal.',
    },
  ],
};
