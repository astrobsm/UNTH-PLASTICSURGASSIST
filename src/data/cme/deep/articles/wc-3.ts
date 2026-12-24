import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Chronic Leg Ulcers: Non-specific, Specific and Neoplastic',
  overview: `An ulcer is a break in the continuity of the covering epithelium (skin or mucous membrane) with progressive loss of the surface tissue and death of the surface cells. A chronic leg ulcer is an open lesion on the lower leg (between the knee and the ankle; by convention the foot is usually included in clinical practice) that has failed to heal within 4–6 weeks, or that has not followed the orderly sequence of haemostasis, inflammation, proliferation and remodelling expected of an acute wound. In temperate countries almost all leg ulcers are venous, arterial, mixed or diabetic. In tropical Africa the spectrum is much wider: traumatic and tropical ulcers, sickle cell ulcers, Buruli ulcer, neuropathic ulcers of leprosy and diabetes, ulcers left after snakebite or traditional medicine applications, and malignant ulcers (Marjolin's ulcer, acral lentiginous melanoma and Kaposi sarcoma) are all seen on the same ward at UNTH.

The classical clinico-pathological classification divides ulcers into three groups. **Non-specific ulcers** have no single specific causative organism or disease with a pathognomonic tissue reaction; they result from trauma, impaired circulation, loss of sensation, pressure, haematological disease, vasculitis or physical and chemical injury. **Specific ulcers** are caused by a particular organism or disease that produces a characteristic clinical picture and a characteristic microscopic or microbiological signature (tuberculosis, syphilis, Buruli ulcer, leprosy, yaws, leishmaniasis, the deep mycoses). **Neoplastic (malignant) ulcers** are tumours that present as an ulcer, either arising de novo or developing in a long-standing ulcer or scar.

This lecture works through the definitions, epidemiology and pathophysiology of chronicity, the systematic bedside description of an ulcer, each group with its subtypes and their distinguishing features, the investigations and how to interpret them, a step-by-step management algorithm, the operative principles of closure, complications and prognosis, special patient groups, and the realities of practice where Doppler, histology and compression bandages may be scarce. Throughout, the guiding rule is simple: every chronic ulcer has a cause, and the cause decides the treatment. A chronic ulcer that is dressed for months without a diagnosis is a failure of assessment, not of dressings.`,
  learningObjectives: [
    'Define an ulcer and a chronic leg ulcer, and explain the biological reasons why a wound becomes chronic',
    'Classify leg ulcers into non-specific, specific and neoplastic groups, giving the subtypes and examples of each, and justify the placement of boundary cases such as tropical ulcer and the leprosy plantar ulcer',
    'Describe an ulcer systematically (site, size, shape, edge, floor, base, discharge, surrounding skin, regional nodes) and use the edge and floor to narrow the differential diagnosis',
    'Recognise the ulcers that dominate tropical practice: tropical, sickle cell, Buruli, leprosy, leishmanial and traditional medicine ulcers',
    'Interpret the ankle–brachial pressure index, haemoglobin electrophoresis, IS2404 PCR, GeneXpert, syphilis serology and ulcer biopsy in the context of a leg ulcer',
    'Construct a management plan for venous, arterial, neuropathic, sickle cell, Buruli and malignant ulcers, including the indications for compression, offloading, antibiotics, revascularisation, grafting, flaps and amputation',
    'List the features that suggest malignant change in a chronic ulcer and plan the biopsy and definitive treatment of Marjolin\'s ulcer',
    'Adapt the assessment and management of leg ulcers to children, older adults, pregnant women and resource-limited settings',
  ],
  sections: [
    {
      title: 'Definitions and the classical classification',
      content: `A few definitions must be exact, because examiners test them and because they determine how a patient is managed.

- **Ulcer:** a break in the continuity of an epithelial surface with loss of surface tissue and death of the surface cells. A wound that is healing in an orderly way is usually called a wound; the word ulcer implies a lesion that is not healing, or that arose from within rather than from an outside injury.
- **Erosion:** loss of epidermis only; heals without a scar.
- **Chronic wound or ulcer:** one that fails to progress through the normal phases of repair in an orderly and timely fashion. The pragmatic time threshold used in most guidelines is 4–6 weeks; many venous ulcer guidelines use 6 weeks, and a 12-week failure to heal despite correct treatment is the commonly used trigger for biopsy and specialist reassessment.
- **Sinus:** a blind track lined by granulation tissue that opens onto an epithelial surface. **Fistula:** an abnormal communication between two epithelial surfaces. Both may coexist with an ulcer, as in chronic osteomyelitis beneath a tibial ulcer.
- **Recurrent ulcer:** a new ulcer at or near the site of a previously healed one; recurrence is the norm in venous and sickle cell disease unless the cause is controlled.`,
      subsections: [
        {
          title: 'The three groups at a glance',
          content: `| Group | Basis | Leg ulcer examples |
|---|---|---|
| Non-specific | No single specific organism or disease with a pathognomonic tissue reaction | Traumatic, venous, arterial, mixed, neuropathic, diabetic, pressure, tropical, sickle cell, hypertensive (Martorell), vasculitic, pyoderma gangrenosum, lymphoedema, snakebite and chemical ulcers |
| Specific | A particular organism or disease with characteristic clinical, microbiological or histological features | Tuberculous, syphilitic gumma, yaws, Buruli, leprosy, cutaneous leishmaniasis, mycetoma, chromoblastomycosis, sporotrichosis, cutaneous diphtheria, atypical mycobacteria |
| Neoplastic | A malignant tumour presenting as an ulcer, or malignant change in a chronic ulcer or scar | Marjolin's ulcer, squamous cell carcinoma, basal cell carcinoma, acral lentiginous melanoma, Kaposi sarcoma, soft tissue sarcomas, cutaneous lymphoma, metastases |

The classification is clinico-pathological, not aetiological in the modern sense, and it is best understood as a diagnostic sieve: first exclude a neoplastic ulcer (the one you must not miss), then look for a specific cause (because it has a specific cure), and then define the mechanism of the non-specific ulcer (because that determines compression, offloading or revascularisation).`,
        },
        {
          title: 'Boundary cases and how to argue them',
          content: `- **Tropical ulcer:** organisms are implicated (Fusobacterium species with spirochaetes and other anaerobes), but no single specific pathogen and no specific histology, so most surgical texts list it as non-specific; some older tropical texts list it as specific. State both and give the reason.
- **Leprosy plantar ulcer:** leprosy is a specific disease, but the plantar ulcer forms by a non-specific neuropathic mechanism (repetitive pressure on an anaesthetic foot). It is usually listed under specific ulcers because the underlying disease must be diagnosed and treated.
- **Diabetic foot ulcer:** non-specific; the mechanism may be neuropathic, ischaemic, neuro-ischaemic or infective.
- **Marjolin's ulcer:** a neoplastic ulcer that began as a non-specific one. The original ulcer or scar is the predisposing lesion, not the classification.
- **Pyoderma gangrenosum:** a non-specific (inflammatory, neutrophilic) ulcer, but it mimics infection and malignancy, so it is a diagnosis of exclusion.`,
        },
        {
          title: 'Other classifications you should know',
          content: `Leg ulcers can also be classified by aetiological mechanism (vascular, neuropathic, metabolic, haematological, infective, inflammatory, neoplastic, traumatic and iatrogenic), by depth (partial or full thickness, or by tissue involved), and by phase (extension, transition, repair and indolent; see the article on clinical phases of ulcers). Disease-specific systems are used for individual ulcer types: CEAP for chronic venous disease, Fontaine and Rutherford for limb ischaemia, Wagner, University of Texas and WIfI for the diabetic foot, the NPIAP stages for pressure injuries, and the WHO categories for Buruli ulcer. A good examination answer uses the classical three-group scheme as the frame and the disease-specific systems inside it.`,
        },
      ],
    },
    {
      title: 'Epidemiology: global and West African',
      content: `In high-income countries the prevalence of active leg ulceration in adults is commonly quoted at about 0.1–0.3%, rising steeply with age, and roughly 1% of adults will have a leg ulcer at some time in their lives. Venous disease causes most of these ulcers (usually quoted as about 60–80%), arterial disease alone a smaller proportion, and mixed arterio-venous disease a further important minority. Diabetes adds a large burden of foot ulceration: the lifetime risk of a foot ulcer in a person with diabetes has been estimated at 19–34%, and recurrence after healing is very common.

The West African picture is different, and published data are mostly hospital-based case series rather than population studies, so the figures cannot be extrapolated to the community. What is consistently reported is the following:`,
      subsections: [
        {
          title: 'The tropical spectrum',
          content: `- **Traumatic ulcers**, often after minor injuries in agricultural workers and children, made chronic by infection, malnutrition, delayed presentation and the application of caustic herbal preparations, hot compresses or other traditional remedies.
- **Diabetic foot ulcers** are a leading cause of surgical admission and of major lower limb amputation in Nigerian teaching hospitals, and patients frequently present late with established infection or gangrene.
- **Sickle cell ulcers**: Nigeria has the largest population of people living with sickle cell disease in the world, so malleolar ulcers are a regular problem in adolescent and young adult HbSS patients, although the reported prevalence of ulceration in African cohorts is generally lower than in older Jamaican series.
- **Buruli ulcer** is endemic in parts of West and Central Africa (notably Côte d'Ivoire, Ghana, Benin and Cameroon) and has been confirmed in southern Nigeria; many cases are probably unreported.
- **Tropical (phagedenic) ulcer** has become less common with better nutrition and footwear, but is still seen in rural children and young adults.
- **Malignant ulcers**: in Nigerian series squamous cell carcinoma is the commonest skin cancer in black patients, and a large share of it arises in chronic ulcers and burn scars (Marjolin's ulcer). Acral lentiginous melanoma of the sole is the commonest melanoma type in black Africans, and people with albinism carry a very high burden of sun-related squamous and basal cell carcinoma.
- **Kaposi sarcoma** of the legs is seen in both endemic and HIV-associated forms.`,
        },
        {
          title: 'Why patients present late',
          content: `Late presentation drives much of the morbidity seen locally. The reasons include cost, distance from specialist care, the belief that a chronic sore is spiritual or will respond to local remedies, the painlessness of neuropathic, Buruli and early malignant ulcers, and repeated unsupervised courses of antibiotics. The clinical consequence is that the ulcer you see in clinic is often large, infected, contracted and of uncertain cause, and that the malignant ulcer has often already spread to the inguinal nodes. Your history must therefore cover what has been applied to the ulcer, by whom, and for how long.`,
        },
      ],
    },
    {
      title: 'Why ulcers become chronic: pathophysiology',
      content: `An acute wound moves through haemostasis, inflammation, proliferation and remodelling. A chronic ulcer is stuck, usually in a prolonged, self-perpetuating inflammatory phase. Understanding why helps you choose treatment that removes the brake rather than simply covering the wound.`,
      subsections: [
        {
          title: 'The chronic wound microenvironment',
          content: `- **Excess proteases:** neutrophils and macrophages release matrix metalloproteinases (MMP-2, MMP-8, MMP-9) and neutrophil elastase in excess of their inhibitors (TIMPs). These degrade the new extracellular matrix and growth factors as fast as they form.
- **Growth factor deficiency and trapping:** platelet-derived growth factor, transforming growth factor beta and others are degraded or bound in fibrin cuffs.
- **Senescent cells:** fibroblasts and keratinocytes at the edge of a chronic ulcer show reduced proliferative capacity and respond poorly to growth signals; this is one reason for excising or refreshing a callous edge.
- **Biofilm:** polymicrobial communities embedded in a self-produced matrix colonise most chronic wounds, resist antibiotics and host defences, and sustain inflammation. They are disrupted mechanically by debridement and reform within days, which is the rationale for repeated maintenance debridement.
- **Hypoxia and poor perfusion:** fibroblast collagen synthesis and neutrophil killing are oxygen dependent; ischaemic tissue cannot heal.
- **Systemic factors:** malnutrition (especially protein, vitamin C and zinc deficiency), anaemia, uncontrolled diabetes, renal and liver failure, corticosteroids and cytotoxic drugs, smoking, and immobility.`,
        },
        {
          title: 'Venous hypertension and the skin',
          content: `In the standing position the calf muscle pump empties the deep veins during walking, and competent valves in the superficial, perforating and deep veins prevent reflux, so ambulatory venous pressure falls from about the height of the column of blood (roughly 80–100 mmHg at the ankle) to a much lower value. When valves are incompetent (primary varicose veins or post-thrombotic damage), or the calf pump fails (ankle stiffness, paralysis, obesity), pressure stays high during walking. This **ambulatory venous hypertension** is transmitted to the capillaries of the gaiter area.

Several mechanisms have been proposed to link venous hypertension to ulceration, and they are complementary rather than competing:

- **Fibrin cuff theory (Browse and Burnand):** fibrinogen leaks into the pericapillary space and polymerises into cuffs that were thought to impede oxygen diffusion.
- **Growth factor trap theory:** macromolecules leaking from capillaries trap growth factors.
- **White cell trapping theory:** leucocytes adhere in the venous microcirculation, become activated and release proteolytic enzymes and free radicals, causing tissue damage.

The visible results are oedema, haemosiderin deposition from extravasated red cells, venous eczema, lipodermatosclerosis (fibrosis of the skin and subcutaneous fat) and atrophie blanche (white avascular scarring), and finally ulceration after minor trauma.`,
        },
        {
          title: 'Ischaemia, neuropathy and pressure',
          content: `- **Arterial disease:** reduced perfusion pressure means that even minor trauma exceeds the tissue's capacity to repair; the ulcer forms at the most distal and pressure-exposed points (toes, heel, malleoli, dorsum of the foot). Pain at rest reflects nerve ischaemia.
- **Neuropathy:** sensory loss removes the warning of repeated pressure and minor injury; motor neuropathy causes intrinsic muscle wasting, claw toes and prominent metatarsal heads; autonomic neuropathy dries and cracks the skin and opens arteriovenous shunts. Repetitive moderate pressure on an insensate foot produces callus, haemorrhage beneath it, and then ulceration.
- **Pressure:** external pressure above capillary closing pressure (classically quoted as about 32 mmHg) for long enough causes ischaemic necrosis; shear and moisture lower the threshold. Necrosis starts in deep tissues next to bone, which explains the iceberg shape of a pressure ulcer.
- **Sickle cell disease:** vaso-occlusion in the skin microcirculation, chronic haemolysis with depletion of nitric oxide and resulting vasculopathy, anaemia with reduced oxygen delivery, venous incompetence and minor trauma combine; the malleolar skin has a poor blood supply and is easily injured.`,
        },
      ],
    },
    {
      title: 'Examining an ulcer: the systematic description',
      content: `Examiners expect a fixed order, and so do patients, because a structured examination rarely misses a diagnosis. Inspect the ulcer, palpate it, examine the regional lymph nodes, examine the limb (arterial, venous, neurological, joints and footwear) and then examine the patient as a whole.`,
      subsections: [
        {
          title: 'Inspection: site, size, shape and number',
          content: `- **Site** is the single most useful clue: gaiter area above the medial malleolus (venous); toes, heel, dorsum and pressure points (arterial); plantar metatarsal heads and heel (neuropathic); around either malleolus in a young HbSS patient (sickle cell); lower third of the leg anterolaterally (tropical); over the tibia (gumma); lateral calf or Achilles region with severe pain (Martorell); any burn scar or osteomyelitis sinus (Marjolin).
- **Size:** measure length and width at right angles, or trace onto a transparent film; photograph with a scale. Serial measurements are the only objective proof of healing; a reduction in area of less than about 30–40% after 4 weeks of correct treatment predicts failure to heal.
- **Shape:** irregular (venous), punched out and round (arterial, neuropathic, gumma), geometric with straight edges (factitious), serpiginous (tuberculous, tertiary syphilis), linear along lymphatics (sporotrichosis, leishmaniasis satellites).
- **Number:** multiple ulcers suggest vasculitis, pyoderma gangrenosum, sickle cell disease, Kaposi sarcoma, metastases, or a specific infection.`,
        },
        {
          title: 'The edge: five classic types',
          content: `| Edge | Appearance | Typical causes |
|---|---|---|
| Sloping | Shelves gently from the floor to the skin; the pink or blue zone is new epithelium | Healing ulcers, venous ulcers, healing traumatic ulcers |
| Punched out | Vertical drop to the floor, sharply defined | Arterial ulcer, neuropathic ulcer, gumma, some vasculitic ulcers |
| Undermined | Skin overhangs a floor that extends beneath it; the overhanging skin is thin, bluish and friable | Tuberculous ulcer, Buruli ulcer, pressure ulcer, pyoderma gangrenosum, carbuncle |
| Raised and pearly (rolled) | Rounded, translucent, beaded edge with telangiectasia | Basal cell carcinoma |
| Everted | Edge grows over the surrounding skin and is turned outwards | Squamous cell carcinoma, Marjolin's ulcer, fungating tumours |

Remember: the margin is the line between the ulcer and normal skin; the edge is the tissue between the margin and the floor. Describing the edge correctly answers half the exam question.`,
        },
        {
          title: 'Floor, base, discharge and surroundings',
          content: `- **Floor** (what you see): healthy red granulation bleeds easily and is a good bed for a graft; pale, flat granulation suggests ischaemia, anaemia or chronicity; yellow slough, black necrosis or eschar; wash-leather slough (gumma); cotton-wool slough (Buruli); caseous material (tuberculosis); cauliflower-like friable tissue (squamous carcinoma); exposed tendon or bone (deep ulcer, often ischaemic or neuropathic).
- **Base** (what you feel): the tissue on which the ulcer rests; induration suggests chronicity or malignancy; fixity to bone suggests periosteal involvement or tumour invasion.
- **Discharge:** serous (venous), purulent (infection), foul (anaerobes, tropical ulcer, fungating tumour), blood-stained (malignancy), caseous or watery (tuberculosis), grains (mycetoma).
- **Depth:** measured in millimetres and described by the deepest structure exposed.
- **Surrounding skin:** pigmentation, eczema, lipodermatosclerosis, varicosities, cellulitis, oedema, callus, scars, satellite nodules (leishmaniasis, melanoma in-transit deposits, Kaposi sarcoma), shiny hairless skin (ischaemia), maceration.
- **Regional nodes:** always examine the popliteal and inguinal nodes; hard nodes suggest malignancy; tender nodes infection; matted nodes tuberculosis.`,
        },
        {
          title: 'Examining the limb and the patient',
          content: `- **Arterial:** femoral, popliteal, dorsalis pedis and posterior tibial pulses; capillary refill; Buerger's test (pallor on elevation, dependent rubor); handheld Doppler and ABPI.
- **Venous:** varicose veins standing, the tap and cough tests, the site of reflux by handheld Doppler, scars of previous surgery or fractures (post-thrombotic risk).
- **Neurological:** 10 g monofilament at standard plantar sites, vibration with a 128 Hz tuning fork, ankle reflexes, thickened peripheral nerves (leprosy).
- **Joints and calf pump:** ankle range of movement (a fixed ankle disables the calf pump), foot deformity, footwear.
- **General:** pallor and jaundice (haemolysis), nutrition, signs of diabetes, connective tissue disease, inflammatory bowel disease, HIV, tuberculosis and malignancy.`,
        },
      ],
    },
    {
      title: 'Non-specific ulcers I: venous, arterial and mixed',
      content: `These three account for most leg ulcers in older adults worldwide and are increasingly common in Nigerian practice as the population ages and diabetes, obesity and smoking increase. The decisive bedside measurement is the ankle–brachial pressure index (ABPI): highest ankle systolic pressure (dorsalis pedis or posterior tibial) divided by the higher of the two brachial systolic pressures, measured with a handheld Doppler.

| ABPI | Interpretation | Compression |
|---|---|---|
| Above 1.3 | Incompressible, calcified arteries (diabetes, renal failure, old age); the reading is falsely high | Do not rely on it; measure toe pressures or use duplex |
| 0.9–1.3 | Normal | Full compression (about 40 mmHg at the ankle) is safe |
| 0.8–0.9 | Mild arterial disease | Full compression usually acceptable with monitoring |
| 0.5–0.8 | Moderate arterial disease (mixed ulcer if venous signs coexist) | Reduced compression (about 20–30 mmHg) under specialist supervision after vascular review |
| Below 0.5 | Severe ischaemia | No compression; urgent vascular referral |

Guidelines differ slightly on the cut-offs (some use 0.8 and others 0.9 as the lower limit for full compression), so quote the local guideline and always interpret the number alongside the clinical picture.`,
      subsections: [
        {
          title: 'Venous ulcers',
          content: `**Cause:** sustained ambulatory venous hypertension from incompetent superficial veins (great or small saphenous), perforators or deep veins, either primary or post-thrombotic, often aggravated by obesity, immobility and a stiff ankle.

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
8. Lifelong class 2 or 3 compression stockings after healing to prevent recurrence.`,
        },
        {
          title: 'Arterial (ischaemic) ulcers',
          content: `**Causes:** atherosclerotic peripheral arterial disease (smokers, diabetes, hypertension, dyslipidaemia, renal failure), thromboangiitis obliterans (Buerger's disease) in young male smokers, embolism, arterial injury, and vasospastic and small-vessel disease.

- **Site:** toes, the tips and between the toes, the heel, the dorsum of the foot, over the malleoli and other pressure points
- **Shape and edge:** punched out, well defined, regular
- **Floor:** pale with little or no granulation, often black necrosis; tendons may be exposed; little exudate
- **Surrounding skin:** cold, shiny, thin and hairless; thickened nails; pallor on elevation and dependent rubor (Buerger's sign); capillary refill delayed
- **Pain:** severe, worse at night and on elevation, relieved by hanging the leg over the side of the bed; patients often sleep sitting in a chair, causing dependent oedema that can mislead you into thinking the ulcer is venous
- **Pulses:** reduced or absent; ABPI usually below 0.9 (falsely normal or high when arteries are calcified)

**Fontaine stages:** I asymptomatic; II intermittent claudication (IIa mild, IIb moderate to severe); III ischaemic rest pain; IV ulceration or gangrene. **Rutherford categories** grade 0–6, with categories 5 (minor tissue loss) and 6 (major tissue loss) corresponding to ulcers and gangrene. An ischaemic ulcer means **chronic limb-threatening ischaemia**.

**Management:**
1. Urgent vascular assessment: toe pressures or transcutaneous oxygen (values below about 30 mmHg suggest poor healing potential), arterial duplex, and CT or catheter angiography when revascularisation is being planned.
2. Revascularisation (endovascular angioplasty or surgical bypass) is the only treatment that heals a significantly ischaemic ulcer.
3. Best medical therapy: stop smoking, antiplatelet therapy, a statin, control of diabetes and blood pressure, analgesia.
4. Keep dry necrosis and dry gangrene dry and do not debride it until perfusion is restored; debride wet gangrene and infection urgently.
5. No compression when the ABPI is below 0.5, and none in suspected critical ischaemia.
6. Minor or major amputation when revascularisation is impossible or has failed and pain, sepsis or necrosis cannot be controlled.`,
        },
        {
          title: 'Mixed arterio-venous ulcers',
          content: `Features of venous disease (gaiter site, pigmentation, lipodermatosclerosis, varicose veins) coexist with arterial insufficiency, typically with an ABPI of 0.5–0.8. They are increasingly common in older patients. Management combines reduced compression (applied by experienced staff, with close monitoring for pain, numbness or skin damage) with vascular assessment and, where indicated, revascularisation first. A venous ulcer that becomes more painful under compression should prompt a repeat ABPI.`,
        },
      ],
    },
    {
      title: 'Non-specific ulcers II: neuropathic, diabetic, pressure and traumatic',
      content: `These ulcers share a mechanical cause acting on tissue that cannot protect itself, either because the patient cannot feel injury or cannot move away from it.`,
      subsections: [
        {
          title: 'Neuropathic (trophic, perforating) ulcers',
          content: `**Causes:** diabetes mellitus (by far the commonest), leprosy, spina bifida and myelomeningocele, spinal cord injury, peripheral nerve injury (sciatic, posterior tibial), alcoholic and nutritional neuropathy, HIV and drug-related neuropathy, tabes dorsalis, syringomyelia and hereditary sensory neuropathies.

- **Site:** weight-bearing points: under the first and fifth metatarsal heads, the heel, the tips of clawed toes and the apex of a Charcot deformity
- **Shape and edge:** punched out, surrounded by a thick rim of callus
- **Floor:** may be deep, sometimes down to bone or joint; sinus formation is common
- **Pain:** absent; patients often walk on the ulcer
- **Surrounding foot:** warm, dry, cracked skin; distended dorsal veins (arteriovenous shunting); clawed toes; pulses often present unless neuro-ischaemic
- **Testing:** 10 g monofilament, 128 Hz tuning fork, ankle reflexes; a probe that reaches bone strongly suggests osteomyelitis`,
        },
        {
          title: 'The diabetic foot ulcer',
          content: `Diabetic foot ulcers may be neuropathic, ischaemic or neuro-ischaemic, and infection converts any of them into a limb-threatening emergency. Common grading systems:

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
6. Education and protective footwear after healing; recurrence rates are high, so the healed foot is a foot in remission.`,
        },
        {
          title: 'Pressure ulcers (pressure injuries)',
          content: `On the leg and foot, pressure ulcers occur over the heel, malleoli, fibular head and the lateral border of the foot in immobile patients: the elderly, the critically ill, patients with spinal cord injury or stroke, and those in plaster casts. The NPIAP system stages them as stage 1 (non-blanchable erythema of intact skin), stage 2 (partial-thickness skin loss with exposed dermis), stage 3 (full-thickness skin loss with visible fat), stage 4 (full-thickness tissue loss with exposed fascia, muscle, tendon or bone), unstageable (base obscured by slough or eschar) and deep tissue pressure injury (persistent non-blanchable deep red, maroon or purple discoloration). Treat by relieving pressure (repositioning, heel offloading boots, pressure-redistributing surfaces), correcting nutrition, debriding, managing infection and, for selected deep ulcers in motivated patients, flap closure. Stable dry heel eschar in an ischaemic foot is usually left intact.`,
        },
        {
          title: 'Traumatic ulcers',
          content: `- **Mechanical:** lacerations and abrasions that fail to heal; friction from ill-fitting shoes; degloving injuries; pretibial lacerations in the elderly with thin skin.
- **Physical:** thermal burns, cold injury, electrical injury, and radiation ulcers (late, painful, with a poorly vascularised fibrotic bed that usually needs excision and flap cover).
- **Chemical:** caustic agents, extravasation of intravenous drugs and contrast, injection injuries, and caustic herbal or traditional applications, which are a frequent local cause of deep full-thickness ulcers.
- **Iatrogenic:** plaster and splint sores, tight bandages, tourniquet injury, compression applied to an ischaemic leg.
- **Snakebite:** cytotoxic envenoming (for example by the carpet viper, Echis ocellatus, in northern Nigeria) can cause extensive necrosis and a chronic ulcer; tight tourniquets and incisions worsen it.
- **Factitious (dermatitis artefacta):** bizarre geometric shapes, straight edges, sites the patient can reach, ulcers that heal under occlusive plaster and recur when it is removed; approach with tact and psychiatric support.

Traumatic ulcers become chronic through infection, repeated trauma, poor nutrition, an unrecognised vascular or haematological cause, or harmful applications.`,
        },
      ],
    },
    {
      title: 'Non-specific ulcers III: tropical, haematological and inflammatory',
      content: `This group contains several ulcers that are particularly important in Nigerian practice and that examiners favour because they test clinical recognition.`,
      subsections: [
        {
          title: 'Tropical (phagedenic) ulcer',
          content: `**Who:** children and young adults in rural tropical communities, often malnourished, after minor trauma in warm, wet conditions; farm workers and school children walking barefoot.

**Cause:** polymicrobial: Fusobacterium species (notably Fusobacterium ulcerans) with spirochaetes (Treponema vincentii) and other anaerobes, acting on tissue made vulnerable by malnutrition and trauma.

- **Site:** lower third of the leg, anterolateral surface, and dorsum of the foot; usually single
- **Acute phase:** a painful papule, pustule or haemorrhagic blister that breaks down within days into a rapidly spreading ulcer with a raised, oedematous, slightly undermined edge, a foul-smelling grey, brown or green sloughy floor and profuse discharge; regional nodes are usually not enlarged and systemic upset is mild
- **Chronic phase:** after weeks the ulcer stops spreading; the edge becomes thick, raised and callous, the floor pale and fibrotic, and the base fixed; it may reach the periosteum and cause periostitis and new bone formation on the tibia
- **Complications:** chronic non-healing ulcer, contractures and equinus deformity, osteomyelitis, exposed bone, and squamous cell carcinoma (Marjolin's ulcer) decades later

**Treatment:** in the acute phase, penicillin and/or metronidazole at standard doses, cleansing, elevation and rest, and nutritional rehabilitation; most acute ulcers then heal or become small. In the chronic phase antibiotics achieve little: excise the callous ulcer and fibrotic base to healthy bleeding tissue and apply a split-thickness skin graft, or a flap if bone is exposed. Biopsy any long-standing tropical ulcer before closure.`,
        },
        {
          title: 'Sickle cell leg ulcers',
          content: `- Mostly HbSS (less often HbSC and sickle beta thalassaemia); onset usually in adolescence or early adulthood, more often in males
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
7. Protect healed skin: stockings, protective footwear and avoiding trauma.`,
        },
        {
          title: 'Hypertensive and vasculitic ulcers',
          content: `- **Martorell hypertensive ischaemic leg ulcer:** caused by subcutaneous arteriolosclerosis in long-standing, often poorly controlled hypertension, frequently with diabetes. It presents as a very painful ulcer on the lateral or posterolateral lower leg or over the Achilles tendon, with a red to violaceous edge and black necrosis, and spreads in early phases. Foot pulses are normal. Biopsy of the edge shows arteriolar wall thickening and medial calcification. Treat by controlling blood pressure, analgesia, early necrosectomy and split-skin grafting, which also relieves pain.
- **Vasculitic ulcers:** rheumatoid arthritis, systemic lupus erythematosus, polyarteritis nodosa, granulomatosis with polyangiitis, cryoglobulinaemia and systemic sclerosis. Usually multiple, painful and punched out, with purpura, livedo reticularis or digital infarcts. Investigate with inflammatory markers, an autoimmune screen (ANA, rheumatoid factor, ANCA, complement), hepatitis B and C serology, urinalysis, and a deep biopsy; treat the underlying disease with the rheumatologist.`,
        },
        {
          title: 'Pyoderma gangrenosum and other inflammatory ulcers',
          content: `- **Pyoderma gangrenosum:** a neutrophilic dermatosis that begins as a tender pustule and rapidly enlarges into a very painful ulcer with a violaceous, undermined edge and a purulent, necrotic floor; it heals with cribriform scars. Associations include inflammatory bowel disease, inflammatory arthritis and haematological disorders (myeloma, myelodysplasia, leukaemia). It is a diagnosis of exclusion: biopsy the edge to show a neutrophilic infiltrate and to exclude infection, vasculitis and malignancy. The 2018 Delphi consensus criteria require one major criterion (neutrophilic infiltrate on biopsy of the ulcer edge) and at least four of eight minor criteria. **Pathergy** means that debridement, grafting or even a biopsy can enlarge the ulcer, so avoid surgery in the active phase. Treat with systemic corticosteroids or ciclosporin, or biologics for refractory disease, with gentle non-adherent dressings.
- **Necrobiosis lipoidica:** yellow-brown atrophic shiny plaques on the shins, associated with diabetes, which may ulcerate.
- **Calciphylaxis:** very painful necrotic ulcers with livedo in end-stage renal disease.
- **Lymphoedema-related ulceration:** weeping, papillomatous skin with lymphorrhoea; in tropical Africa think of filarial lymphoedema and podoconiosis (non-filarial elephantiasis from barefoot contact with irritant volcanic clay soils).
- **Infective non-specific ulcers:** ecthyma (streptococcal or staphylococcal punched-out crusted ulcers), ulcers left after necrotising soft tissue infection, and ulcers in injecting drug users.`,
        },
      ],
    },
    {
      title: 'Specific ulcers',
      content: `Specific ulcers are caused by a particular organism or disease and usually have a characteristic appearance and a confirmatory test. Their importance lies in the fact that they have a specific cure: a Buruli ulcer treated with antibiotics, a gumma treated with penicillin, or a tuberculous ulcer treated with anti-tuberculous chemotherapy will heal, whereas grafting it without treating the cause usually fails.`,
      subsections: [
        {
          title: 'Tuberculous ulcer',
          content: `**Forms in the skin:** scrofuloderma (breakdown of skin over a caseating lymph node, bone or joint, the commonest form), lupus vulgaris (chronic plaques with apple-jelly nodules on diascopy), tuberculous chancre (primary inoculation), tuberculosis verrucosa cutis (warty plaques after inoculation in a sensitised host) and tuberculous gumma (metastatic abscess).

- **Edge:** undermined; thin, bluish and friable
- **Floor:** pale, weak granulation with caseous material
- **Discharge:** thin, watery or yellow caseous
- **Surroundings:** sinuses, puckered scars, matted regional nodes; the ulcer may overlie a tuberculous bone or joint
- **Symptoms:** painless or mildly painful; ask about cough, weight loss, night sweats and contacts

**Investigations:** biopsy of the edge (caseating granulomas with epithelioid cells and Langhans giant cells; acid-fast bacilli on Ziehl-Neelsen stain), GeneXpert MTB/RIF on tissue or pus (which also detects rifampicin resistance), mycobacterial culture, chest X-ray, and an HIV test.

**Treatment:** standard anti-tuberculous chemotherapy under the national tuberculosis programme: 2 months of rifampicin, isoniazid, pyrazinamide and ethambutol, then 4 months of rifampicin and isoniazid, with pyridoxine; longer courses for bone and joint disease according to programme guidance. Surgery is limited to diagnostic biopsy, drainage, excision of residual nodes or sinus tracks, and grafting of large residual defects after chemotherapy has begun.`,
        },
        {
          title: 'Syphilitic ulcers and yaws',
          content: `- **Primary chancre:** painless, indurated, clean-based genital ulcer with rubbery, painless inguinal nodes; rare on the leg.
- **Tertiary gumma:** the leg ulcer form. A painless subcutaneous swelling that breaks down into a punched-out ulcer with a firm, rubbery base and a 'wash-leather' (chamois) slough on the floor; often over subcutaneous bone, especially the tibia, where gummatous periostitis may thicken the bone (the classic sabre tibia is a sign of congenital syphilis and of yaws rather than of acquired tertiary disease); serpiginous gummas may coalesce; heals with a thin, white, tissue-paper scar.
- **Investigations:** a non-treponemal test (VDRL or RPR; titre reflects activity) and a treponemal test (TPHA, TPPA or treponemal rapid test; stays positive for life); biopsy shows granulomas with plasma cells and endarteritis; test for HIV.
- **Treatment:** benzathine penicillin G 2.4 million units intramuscularly once weekly for three weeks for late syphilis, according to national STI guidelines; doxycycline is the usual alternative in penicillin allergy.

**Yaws** (Treponema pallidum subspecies pertenue) affects children in humid tropical areas. A primary 'mother yaw' papilloma ulcerates and crusts; secondary papillomata and bone lesions follow; tertiary lesions produce destructive gummatous ulcers resembling tertiary syphilis. Serology cannot distinguish yaws from syphilis, so the age, setting and clinical picture decide. WHO recommends a single oral dose of azithromycin (30 mg/kg, maximum 2 g), with benzathine penicillin as the alternative.`,
        },
        {
          title: 'Buruli ulcer (Mycobacterium ulcerans)',
          content: `A neglected tropical disease of West and Central Africa, associated with slow-flowing or stagnant water, swamps and riverine farming. Most patients are children aged 5–15 years, but any age can be affected.

**Pathology:** the lipid toxin **mycolactone** causes cell death in subcutaneous fat and suppresses the local immune response, producing extensive necrosis with little pain, fever or lymphadenopathy. Histology shows contiguous coagulative necrosis of fat with clumps of extracellular acid-fast bacilli and little inflammation.

**Clinical forms:** pre-ulcerative lesions (a painless mobile nodule, a papule, an indurated plaque, or diffuse non-pitting oedema of a whole limb segment, which may be mistaken for cellulitis), then ulceration. Osteomyelitis may complicate disease.

- **Edge:** extensively undermined, often far beyond the visible ulcer
- **Floor:** white-yellow 'cotton wool' necrotic slough
- **Pain:** little or none; the patient is usually well
- **Site:** limbs, lower more often than upper; any part of the body

**WHO categories:** I, a single lesion under 5 cm in diameter; II, a single lesion 5–15 cm; III, a single lesion over 15 cm, multiple lesions, lesions at critical sites (eye, breast, genitalia) or osteomyelitis.

**Diagnosis:** IS2404 PCR on swabs from the undermined edge or fine-needle aspirates of pre-ulcerative lesions is the reference test; Ziehl-Neelsen microscopy is cheap but less sensitive; culture is slow (weeks to months); histology helps where PCR is unavailable.

**Treatment:**
1. WHO-recommended combination antibiotics for 8 weeks: rifampicin 10 mg/kg orally once daily plus clarithromycin 7.5 mg/kg orally twice daily. The randomised trial of Phillips and colleagues (which used extended-release clarithromycin once daily) showed this all-oral approach to be as effective as rifampicin with daily streptomycin injections, the regimen of the 2012 WHO guidance, which it has now replaced. Check the current national Buruli ulcer programme protocol, including for pregnancy.
2. Wound care with regular dressings; most category I and many category II lesions heal with antibiotics alone.
3. Surgery for large lesions after antibiotics have started: debridement of necrotic tissue and split-thickness skin grafting; extensive excision of healthy-looking tissue is no longer advised.
4. Physiotherapy, positioning and splinting from the start to prevent contractures, which are the main long-term disability.
5. Paradoxical reactions (temporary worsening or new lesions during or after treatment) are immune responses to killed bacilli, not treatment failure; continue therapy.`,
        },
        {
          title: 'Leprosy (Hansen\'s disease) ulcers',
          content: `Mycobacterium leprae damages peripheral nerves, and the common leprosy ulcer is a **plantar neuropathic (trophic) ulcer** under the metatarsal heads or the heel: painless, punched out and rimmed by callus, with anaesthesia, claw toes, foot drop (common peroneal nerve) and thickened peripheral nerves (posterior tibial, common peroneal, sural, ulnar, greater auricular). Ulcers may also arise in lepromatous skin lesions, in type 2 reactions (erythema nodosum leprosum) and in Lucio phenomenon.

**Diagnosis:** the WHO cardinal signs (definite loss of sensation in a pale or reddish skin patch, a thickened or enlarged peripheral nerve with loss of sensation or weakness, or acid-fast bacilli in a slit-skin smear).

**Treatment:** WHO multidrug therapy through the national leprosy programme (rifampicin, dapsone and clofazimine; 6 months for paucibacillary and 12 months for multibacillary disease under current WHO guidance), corticosteroids for neuritis and reactions, rest and offloading of the ulcer (plaster casts work well), protective footwear and self-care education. Squamous carcinoma can develop in long-standing leprosy ulcers.`,
        },
        {
          title: 'Cutaneous leishmaniasis and fungal ulcers',
          content: `- **Cutaneous leishmaniasis** is transmitted by sandflies and occurs in the Sahel and savanna belt, including northern Nigeria. A papule on an exposed site enlarges over weeks into a painless ulcer with a raised, indurated 'volcano' edge and a crusted floor, sometimes with satellite nodules along lymphatics (sporotrichoid spread). Diagnosis is by slit-skin smear, aspirate or biopsy showing amastigotes (Leishman-Donovan bodies), or PCR. Small lesions may heal spontaneously over months, leaving a scar; larger, multiple or disfiguring lesions need intralesional or systemic antimonials or other specialist treatment.
- **Mycetoma (Madura foot):** a chronic granulomatous infection after thorn inoculation, causing painless swelling of the foot with multiple discharging sinuses and grains; the surface may ulcerate and bone is invaded late. Black grains suggest eumycetoma (fungal); white or yellow grains suggest actinomycetoma (bacterial). Diagnose by biopsy and grain culture; actinomycetoma responds to prolonged antibiotics, whereas eumycetoma needs antifungals and often surgical excision or amputation.
- **Chromoblastomycosis:** slowly growing warty nodules and plaques on the leg that ulcerate; sclerotic (Medlar) bodies on histology.
- **Sporotrichosis:** nodular ulcers in a line along the lymphatics after inoculation.`,
        },
        {
          title: 'Other specific ulcers',
          content: `- **Cutaneous diphtheria:** a punched-out ulcer with a grey adherent membrane; important as a source of outbreaks.
- **Chancroid** (Haemophilus ducreyi): painful, ragged, purulent genital ulcer with suppurative inguinal nodes (buboes); has also been reported as a cause of non-genital chronic skin ulcers in children in the tropics.
- **Atypical mycobacteria** such as Mycobacterium marinum (fish tank granuloma) and rapidly growing mycobacteria after injections or surgery.
- **Amoebic ulceration** of the skin (rare), usually perianal or around a colostomy or drain site.
- **Guinea worm (dracunculiasis):** formerly a major cause of leg ulcers and septic arthritis in Nigeria; WHO certified Nigeria free of transmission in 2013, so it is now of historical interest only.`,
        },
      ],
    },
    {
      title: 'Neoplastic (malignant) ulcers',
      content: `A malignant ulcer either starts as a tumour that ulcerates, or arises in a long-standing ulcer or scar. Every chronic ulcer should be examined with malignancy in mind, because a missed malignant ulcer is the most consequential error in leg ulcer practice.`,
      subsections: [
        {
          title: 'Marjolin\'s ulcer',
          content: `Malignant change, almost always **well-differentiated squamous cell carcinoma**, arising in a chronic ulcer or scar. Basal cell carcinoma, melanoma and sarcomas are rare.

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

**Prevention:** early excision and grafting of deep burns; no chronic ulcer left unhealed for years; and biopsy of any chronic ulcer or scar that changes.`,
        },
        {
          title: 'Squamous cell carcinoma (epithelioma)',
          content: `Arises de novo on sun-damaged skin, in people with albinism (a major risk group in Nigeria, in whom tumours appear from early adulthood), in chronic scars and ulcers, after radiation or arsenic exposure, and in immunosuppressed patients, including those with HIV.

- **Edge:** raised and everted
- **Floor:** necrotic, cauliflower-like, bleeds easily on touch
- **Base:** indurated, may be fixed to deep structures
- **Discharge:** blood-stained and foul
- **Nodes:** hard, enlarged and later fixed when involved

Treatment is surgical excision with clear margins (commonly 4–6 mm for low-risk tumours and wider for high-risk ones), with nodal management and radiotherapy for advanced disease. In albinism, regular skin surveillance, sun protection and early excision of premalignant keratoses save lives.`,
        },
        {
          title: 'Basal cell carcinoma (rodent ulcer)',
          content: `Mostly on the face and other sun-exposed skin; uncommon on the leg and uncommon in dark skin, but frequent in people with albinism. A slowly growing nodule ulcerates centrally, leaving an ulcer with a **raised, rolled, pearly edge**, fine telangiectasia over the edge, and a crusted centre that bleeds intermittently. Pigmented basal cell carcinoma may mimic melanoma. It invades locally ('rodent') and very rarely metastasises. Treat by excision with margins (about 4 mm for small well-defined tumours), Mohs micrographic surgery for high-risk sites, or radiotherapy in patients unfit for surgery.`,
        },
        {
          title: 'Acral lentiginous melanoma',
          content: `In black Africans the commonest melanoma subtype is **acral lentiginous melanoma** of the sole, the heel and the nail unit. It often presents late as an ulcerated, fungating, sometimes amelanotic mass misdiagnosed for months as a 'non-healing ulcer', a fungal infection, a diabetic foot ulcer, a pyogenic granuloma or trauma.

**Clues:** a history of a pigmented patch that changed; irregular pigmentation at the edge or on the surrounding skin; Hutchinson's sign (pigment extending onto the nail fold) in subungual melanoma; satellite or in-transit nodules along the leg; enlarged inguinal nodes; weight loss and hepatomegaly in advanced disease.

**Diagnosis:** excision biopsy with a narrow margin for small lesions, or incisional biopsy of the thickest part of a large lesion. Breslow thickness and ulceration determine the T stage, prognosis and excision margin. Never cauterise, curette or shave a suspected melanoma.

**Treatment:** wide local excision with margins based on Breslow thickness (1 cm for tumours up to 1 mm thick, 1–2 cm for 1–2 mm, and 2 cm for thicker tumours), reconstruction of the weight-bearing heel with a flap where possible, ray or digital amputation for subungual tumours, nodal staging and dissection for involved nodes, and systemic therapy where available. Late presentation is the main reason for the poor survival reported in African series.`,
        },
        {
          title: 'Kaposi sarcoma and other malignant ulcers',
          content: `- **Kaposi sarcoma** (human herpesvirus 8): purple-brown macules, plaques and nodules on the feet and legs, often with woody lymphoedema, which can ulcerate, bleed and become infected. Endemic African and HIV-associated forms are both seen. Diagnose by biopsy and test for HIV. Treatment is antiretroviral therapy for HIV-associated disease, chemotherapy (for example liposomal anthracyclines or paclitaxel where available) or radiotherapy for symptomatic or extensive disease, with local wound care.
- **Soft tissue sarcomas and dermatofibrosarcoma protuberans** that ulcerate through the skin; never shell out a soft tissue mass without imaging and core biopsy.
- **Cutaneous lymphoma**, including mycosis fungoides in its tumour stage.
- **Metastatic deposits** in the skin from breast, lung, kidney, gut or melanoma.
- **Merkel cell carcinoma** (rare): a rapidly growing red nodule on sun-exposed skin in older or immunosuppressed patients.`,
        },
        {
          title: 'When to biopsy a leg ulcer',
          content: `- Any ulcer that has not healed or substantially improved after **12 weeks** of appropriate treatment
- An atypical site, appearance or behaviour for the presumed cause
- A raised, rolled or everted edge, or exuberant friable granulation
- Sudden change in a long-standing ulcer or scar
- Pigmentation, or any suspicion of melanoma
- Suspected specific infection (tuberculosis, Buruli, leishmaniasis, fungal) or vasculitis
- Before grafting a chronic ulcer of uncertain cause

**Technique:** take a wedge or punch biopsy from the edge including adjacent normal skin and the ulcer floor; for large ulcers take several samples from different areas; send one sample in formalin for histology and one fresh (in saline, not formalin) for microbiology including mycobacterial culture and PCR when infection is suspected. In suspected pyoderma gangrenosum, take the biopsy despite the risk of pathergy, because missing infection or cancer is worse.`,
        },
      ],
    },
    {
      title: 'Bedside differential diagnosis',
      content: `The table below summarises the features that distinguish the commoner ulcers. In practice several features are combined: an ulcer that does not fit the pattern of its presumed cause should be biopsied.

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
| Acral melanoma | Sole, heel, nail unit | Irregular, may be pigmented | Fungating | Variable |`,
      subsections: [
        {
          title: 'Pain as a diagnostic clue',
          content: `Painless ulcers: neuropathic (diabetes, leprosy), Buruli, gumma, leishmaniasis, early malignant ulcers, and ulcers in scars. Very painful ulcers: arterial, Martorell, pyoderma gangrenosum, vasculitis, sickle cell, calciphylaxis, acute tropical ulcer, and infected ulcers. A previously painless ulcer that becomes painful has changed: think of infection, ischaemia or malignant transformation.`,
        },
      ],
    },
    {
      title: 'Investigations and their interpretation',
      content: `Investigations follow the clinical diagnosis; they are not a substitute for it. Choose them in three tiers: those every chronic ulcer needs, those that confirm a suspected cause, and those that plan surgery.`,
      subsections: [
        {
          title: 'Baseline tests for every chronic ulcer',
          content: `| Test | What it tells you |
|---|---|
| Full blood count | Anaemia delays healing; leucocytosis suggests infection; reticulocytosis with anaemia suggests haemolysis |
| Haemoglobin electrophoresis (genotype) | HbSS or HbSC in a young patient with a malleolar ulcer |
| Fasting glucose and HbA1c | Undiagnosed or uncontrolled diabetes |
| Urea, creatinine and electrolytes | Renal failure, contrast safety, drug dosing |
| Serum albumin and nutritional screen | Malnutrition; albumin also falls with inflammation, so interpret alongside clinical assessment |
| ESR and C-reactive protein | Raised in infection, osteomyelitis, vasculitis and malignancy; useful to follow treatment of osteomyelitis |
| HIV test (with consent) | Affects the differential (Kaposi sarcoma, tuberculosis, atypical infections) and treatment |
| Syphilis serology | Gumma, and as part of HIV care |
| ABPI | Arterial status and safety of compression |`,
        },
        {
          title: 'Tests that confirm the cause',
          content: `- **Wound microbiology:** a superficial swab grows colonisers and should be taken only when there are clinical signs of infection, after cleansing, using the Levine technique (rotate the swab over 1 cm² with enough pressure to express fluid); deep tissue or bone samples are far more reliable. Treat the patient, not the swab.
- **Mycobacterial tests:** Ziehl-Neelsen stain, GeneXpert MTB/RIF (tuberculosis), IS2404 PCR (Buruli ulcer), mycobacterial culture.
- **Histology:** the definitive test for malignancy, tuberculosis, vasculitis, leishmaniasis, deep fungal infection, Martorell ulcer and pyoderma gangrenosum.
- **Venous duplex:** maps superficial, perforator and deep reflux and obstruction before ablation or surgery.
- **Arterial imaging:** arterial duplex, CT angiography or catheter angiography when revascularisation is being considered; toe pressures and transcutaneous oxygen predict healing potential.
- **Autoimmune screen:** ANA, rheumatoid factor, ANCA, complement, cryoglobulins and hepatitis serology for suspected vasculitis.`,
        },
        {
          title: 'Imaging for bone and deep tissue',
          content: `- **Plain X-ray:** periosteal reaction, cortical erosion, sequestrum, gas in soft tissue, foreign bodies, Charcot changes; bone changes lag behind infection by 2–3 weeks, so a normal early film does not exclude osteomyelitis.
- **Probe-to-bone test:** a sterile metal probe that reaches bone in a diabetic foot ulcer strongly supports osteomyelitis, especially in a high-risk patient; a negative test in a low-risk patient makes it less likely. Combine it with X-ray and inflammatory markers rather than using it alone.
- **MRI:** the most accurate imaging for osteomyelitis and for the extent of tumour invasion; limited availability and cost locally.
- **Ultrasound:** collections, nodal assessment and guided aspiration.
- **CT:** bone destruction, staging of malignancy, and surgical planning.`,
        },
      ],
    },
    {
      title: 'Management: a step-by-step algorithm',
      content: `Management of any chronic leg ulcer follows the same sequence: diagnose the cause, correct the patient, prepare the wound bed, close the wound, and prevent recurrence. The commonest reason for failure is skipping the first step.`,
      subsections: [
        {
          title: 'The algorithm',
          content: `1. Take a full history and examine the ulcer, limb and patient systematically.
2. Exclude malignancy first: biopsy any ulcer with suspicious features, any ulcer in a scar that has changed, and any ulcer that has failed 12 weeks of correct treatment.
3. Identify and treat specific causes: tuberculosis, syphilis, yaws, Buruli ulcer, leprosy, leishmaniasis and deep fungal infection have specific drug treatment that must start before surgery.
4. Define the mechanism of a non-specific ulcer: measure the ABPI, assess sensation, look for venous disease, check the haemoglobin genotype, glucose, blood pressure and drug history.
5. Correct systemic factors: glycaemic control, anaemia, nutrition (protein, energy, vitamins and zinc), smoking cessation, blood pressure, oedema and heart failure, immunosuppressive drugs where possible.
6. Treat the mechanism: compression for venous ulcers, revascularisation for ischaemic ulcers, offloading for neuropathic and pressure ulcers, haematology care for sickle cell ulcers, immunosuppression for pyoderma gangrenosum and vasculitis.
7. Prepare the wound bed using the TIME principles: Tissue (debride non-viable tissue), Infection and inflammation (treat clinical infection systemically, use topical antiseptics for local critical colonisation, disrupt biofilm), Moisture (balance exudate with appropriate dressings), and Edge (refresh a non-advancing edge, consider biopsy or adjuncts).
8. Measure progress: if the area has not reduced by about 40% in 4 weeks, reassess the diagnosis and plan.
9. Close the wound when the bed is healthy: by secondary intention for small ulcers, or by skin grafting or flap cover.
10. Prevent recurrence: lifelong compression for venous disease, footwear and foot care for neuropathic feet, surveillance of scars, education, and regular review.`,
        },
        {
          title: 'Debridement and dressings',
          content: `- **Sharp or surgical debridement** is the fastest way to convert a chronic wound into an acute one; it removes necrotic tissue, senescent cells and biofilm. Do it at the bedside for small ulcers and in theatre for extensive ulcers, deep infection or when exposing bone. Do not sharply debride dry ischaemic necrosis before revascularisation, or pyoderma gangrenosum.
- **Other methods:** autolytic (hydrogels and occlusive dressings), enzymatic, mechanical (wet-to-dry gauze is painful and non-selective but available), and larval (maggot) therapy where available.
- **Dressing choice** follows the wound: hydrogels for dry sloughy wounds, alginates and foams for heavy exudate, non-adherent contact layers for fragile beds, and antimicrobial dressings (silver, iodine, honey) for short periods in locally infected wounds. Medical-grade honey and diluted antiseptics (for example dilute acetic acid for Pseudomonas) are cheap and useful.
- **Negative pressure wound therapy** reduces exudate and oedema and promotes granulation, and is useful to prepare a large clean ulcer for grafting and to secure a graft; improvised systems are widely used in Nigerian hospitals but require careful monitoring.`,
        },
        {
          title: 'Antibiotics: when and when not',
          content: `All chronic ulcers are colonised, so antibiotics are not given simply because a swab grows bacteria. Give systemic antibiotics for clinical infection: spreading cellulitis, lymphangitis, increasing pain, purulent discharge, fever, crepitus, or deep infection and osteomyelitis. Choose empirically by likely organisms (streptococci and staphylococci in most leg ulcer infections; polymicrobial including anaerobes and Gram-negative organisms in moderate to severe diabetic foot infection), take deep specimens first, and narrow according to culture. Specific ulcers need specific regimens (anti-tuberculous therapy, penicillin for syphilis, rifampicin and clarithromycin for Buruli ulcer). Avoid long courses of topical antibiotics, which sensitise skin and select resistant organisms.`,
        },
      ],
    },
    {
      title: 'Operative principles: excision, grafting, flaps, amputation',
      content: `Surgery closes ulcers whose cause has been corrected; it does not cure ulcers whose cause persists. A graft on a venous ulcer without compression, or on a gumma without penicillin, will fail.`,
      subsections: [
        {
          title: 'Preparing for closure',
          content: `- The bed should be flat, red, granulating and bleeding when scratched, with minimal slough and controlled exudate.
- Quantitative bacteriology (the classic threshold for graft failure is more than 100,000 organisms per gram of tissue) is rarely available locally; as a clinical rule, beta-haemolytic streptococci (Streptococcus pyogenes) on a recent swab mean a graft is likely to fail, so treat them before grafting. Pseudomonas also reduces take.
- Chronic callous ulcers need **excision of the callous edge and fibrotic base** down to healthy, bleeding tissue (converting it to an acute wound) before grafting; grafting onto a chronic pale base fails.
- Haemoglobin, albumin and glucose should be optimised; patients with sickle cell disease may need transfusion support.`,
        },
        {
          title: 'Skin grafts',
          content: `- **Split-thickness skin grafts** are the workhorse for leg ulcers; meshing (for example 1.5:1) lets exudate escape and increases coverage. Harvest from the thigh, secure with sutures or staples, and immobilise with a bolster or negative pressure dressing.
- **Pinch and punch grafts** are simple, can be done under local anaesthesia, and suit small venous ulcers.
- Graft take depends on a vascularised bed, close contact, immobility and absence of infection; failure is usually due to haematoma, seroma, shear or infection.
- **Postoperative care:** elevate the limb for the first several days, then mobilise gradually with compression (for venous ulcers); inspect the graft at about 3–5 days, earlier if infection is suspected.`,
        },
        {
          title: 'Flaps and amputation',
          content: `- **Flaps** are needed when bone without periosteum, tendon without paratenon, joints, hardware or neurovascular structures are exposed, or after wide excision of malignancy. In the leg the options by third are: upper third, gastrocnemius muscle flaps; middle third, soleus muscle flaps; lower third and foot, fasciocutaneous flaps (including the reverse sural artery flap), local rotation and transposition flaps, cross-leg flaps where microsurgery is unavailable, and free flaps where expertise exists. Flaps in a radiated or ischaemic field need careful assessment of perfusion first.
- **Amputation** is indicated for unreconstructable ischaemia with uncontrolled pain or sepsis, life-threatening infection (wet gangrene, necrotising infection), malignancy invading bone or joint when limb salvage is not possible, or a limb that will be less functional than a prosthesis. Choose the level by perfusion, soft tissue cover and prosthetic availability; preserve the knee whenever possible because it greatly improves walking with a prosthesis.`,
        },
      ],
    },
    {
      title: 'Complications and prognosis',
      content: `Complications arise from the ulcer, from its cause and from treatment.`,
      subsections: [
        {
          title: 'Complications of chronic leg ulcers',
          content: `- **Infection:** cellulitis, lymphangitis, abscess, necrotising soft tissue infection and septicaemia; tetanus in unimmunised patients (give tetanus prophylaxis).
- **Osteomyelitis and periostitis** beneath tibial and foot ulcers.
- **Haemorrhage** from eroded varices or vessels, or from a malignant ulcer.
- **Contractures** and joint stiffness (especially equinus at the ankle), which disable the calf pump and perpetuate venous ulceration; Buruli and tropical ulcers are notorious.
- **Malignant change** (Marjolin's ulcer).
- **Lymphoedema** after repeated cellulitis.
- **Contact dermatitis** from topical agents.
- **Psychosocial consequences:** pain, odour, social isolation, depression, loss of work and schooling, and financial hardship.
- **Amputation and death** in ischaemic and diabetic disease and in neglected malignancy.`,
        },
        {
          title: 'Prognosis by type',
          content: `- **Venous ulcers:** most heal with good compression within months, but recurrence is common without continued compression and correction of superficial reflux.
- **Arterial ulcers:** prognosis depends on successful revascularisation; chronic limb-threatening ischaemia carries a high risk of amputation and death.
- **Diabetic foot ulcers:** recurrence after healing is frequent, and mortality after a diabetic foot ulcer or major amputation is high, reflecting associated cardiovascular disease.
- **Sickle cell ulcers:** slow healing and frequent recurrence over many years.
- **Buruli ulcer:** cure with antibiotics is now the rule; the main burden is contracture and disability from late presentation.
- **Specific ulcers** generally heal well once the cause is treated.
- **Marjolin's ulcer and acral melanoma:** prognosis depends on stage, and nodal involvement at presentation is common locally, which worsens survival.`,
        },
      ],
    },
    {
      title: 'Special groups and resource-limited practice',
      content: `Age, pregnancy and the resources available change both the differential diagnosis and the plan.`,
      subsections: [
        {
          title: 'Children and adolescents',
          content: `- The differential is different: trauma, tropical ulcer, Buruli ulcer, yaws, sickle cell ulcers (from adolescence), ecthyma, burns and scald scars, and pressure ulcers in children with spina bifida or cerebral palsy. Venous and arterial ulcers are rare.
- Contractures develop quickly in growing children, so splinting and physiotherapy start early.
- Weight-based dosing for antibiotics; ensure immunisation including tetanus.
- Schooling and nutrition are part of treatment; consider child protection where injuries are unexplained.`,
        },
        {
          title: 'Older adults',
          content: `- Venous, arterial, mixed, diabetic and pressure ulcers dominate; malignancy rises with age.
- Thin skin tears easily (pretibial lacerations become chronic ulcers); calcified arteries make the ABPI unreliable; polypharmacy and cognitive impairment affect concordance with compression and offloading.
- Nutritional deficiency, immobility and social isolation are common and must be addressed; involve family carers.`,
        },
        {
          title: 'Pregnancy',
          content: `- Pregnancy increases venous pressure (gravid uterus, increased blood volume, progesterone-related venous dilatation) and the risk of deep vein thrombosis, so varicose veins and venous ulcers may worsen; compression and elevation are safe and are the mainstay, and venous interventions are generally deferred until after delivery.
- Sickle cell disease in pregnancy carries high maternal and fetal risk; leg ulcers need joint care with haematology and obstetrics.
- Drug choices change: avoid tetracyclines (including doxycycline), and use anti-tuberculous, anti-leprosy and anti-syphilitic regimens according to national programme guidance for pregnancy; benzathine penicillin is the treatment of choice for syphilis in pregnancy. Hydroxyurea is generally avoided in pregnancy.`,
        },
        {
          title: 'Practice in resource-limited settings',
          content: `- **Diagnosis without Doppler:** pulses, capillary refill, Buerger's test and the pattern of pain identify most arterial ulcers; when no Doppler is available and pulses are weak or absent, do not apply firm compression.
- **Compression without commercial systems:** well-applied crepe bandages in layers, Unna's boot (zinc paste) or elastic stockings, taught to the patient and carer, are better than no compression in a confirmed venous ulcer with normal pulses.
- **Offloading without total contact casts:** plaster of Paris casts with a window, felt padding, crutches, adapted sandals and rest.
- **Histology delays:** send biopsies early, keep a register of awaited results, and do not graft a suspicious ulcer until the result is back.
- **Affordable wound care:** saline cleansing, honey, dilute acetic acid, gentian violet only on intact skin, improvised negative pressure therapy, and pinch grafts under local anaesthesia.
- **Harmful practices:** ask about and gently discourage caustic herbal applications, hot fomentations, scarification and tight bandages; work with families rather than against them.
- **Systems:** tuberculosis, leprosy and Buruli ulcer programmes provide free drugs and follow-up; link patients to them. Community health workers can identify early pre-ulcerative Buruli lesions.`,
        },
      ],
    },
  ],
  keyPoints: [
    'A chronic leg ulcer is one that has not healed within 4–6 weeks; every chronic ulcer has a cause, and the cause decides treatment',
    'The classical classification divides ulcers into non-specific (commonest), specific (a particular organism or disease) and neoplastic (malignant)',
    'Use the classification as a diagnostic sieve: exclude malignancy first, then specific causes, then define the mechanism of a non-specific ulcer',
    'Venous ulcers: gaiter area, sloping edge, pigmentation and lipodermatosclerosis, palpable pulses; compression after ABPI is the cornerstone',
    'Arterial ulcers: punched out, painful at night and on elevation, absent pulses; revascularisation is the treatment and compression is contraindicated when ABPI is below 0.5',
    'Neuropathic ulcers: painless, punched out, callus rim, under pressure points; offloading plus treatment of infection and ischaemia',
    'Undermined edge: tuberculous, Buruli and pressure ulcers and pyoderma gangrenosum; everted edge: squamous carcinoma; rolled pearly edge: basal cell carcinoma',
    'Wash-leather slough means gumma; cotton-wool slough with wide painless undermining in a child means Buruli ulcer',
    'Buruli ulcer is diagnosed by IS2404 PCR and treated with rifampicin plus clarithromycin for 8 weeks, with surgery reserved for large lesions',
    'Sickle cell ulcers are painful malleolar ulcers of HbSS adolescents and young adults; they heal slowly and recur, and hydroxyurea has been reported to cause or aggravate them',
    'Marjolin\'s ulcer is squamous carcinoma in a chronic ulcer or scar, usually after decades; take multiple biopsies from edge and centre',
    'Acral lentiginous melanoma of the sole is the commonest melanoma in black Africans and is often mistreated as a non-healing ulcer',
    'Biopsy any ulcer that fails to heal after 12 weeks of correct treatment or that looks or behaves atypically',
  ],
  examTips: [
    'Answer classification questions with the three groups, three or more examples in each, and the reason for placing boundary cases such as tropical ulcer and the leprosy plantar ulcer',
    'Describe an ulcer in a fixed order: site, size, shape, number, edge, floor, base, discharge, depth, surrounding skin and regional nodes, then the limb and the patient',
    'Draw the five types of edge with an example of each; it is a favourite short-answer question',
    'Know the ABPI bands and what each means for compression, and remember that calcified arteries give falsely high readings',
    'Know the WHO Buruli categories, the diagnostic test (IS2404 PCR) and the 8-week rifampicin and clarithromycin regimen',
    'List the features of malignant change in a chronic ulcer and the steps in managing Marjolin\'s ulcer, including when to amputate',
    'For any ulcer you are asked to manage, structure the answer: diagnose the cause, correct the patient, prepare the bed, close the wound, prevent recurrence',
  ],
  clinicalPearls: [
    'A chronic burn scar ulcer in an adult is Marjolin\'s ulcer until biopsies say otherwise; one benign biopsy is not enough if the edge is everted',
    'A painless deep ulcer under the first metatarsal head means a numb foot; test sensation and probe for bone before anything else',
    'Buruli lesions are larger than they look: the undermining often extends well beyond the visible edge, so plan excision and grafting on what you feel, not what you see',
    'A pigmented or fungating lesion on the sole of an African patient is acral melanoma until proven otherwise',
    'Hydroxyurea has been reported to cause painful malleolar ulcers; read the drug chart, but leave the decision to stop it to the haematologist',
    'An arterial ulcer patient who sleeps in a chair develops dependent oedema that mimics venous disease; feel the pulses and measure the ABPI',
    'An ulcer that becomes worse after debridement suggests pyoderma gangrenosum (pathergy)',
    'Ask every patient what has been applied to the ulcer; caustic herbal remedies are a common, unspoken cause of deep chronic ulcers locally',
  ],
  commonMistakes: [
    'Treating an acral melanoma for months as a fungal, traumatic or diabetic ulcer',
    'Taking a single central biopsy from a suspected Marjolin\'s ulcer, or grafting a changing chronic ulcer without biopsy',
    'Applying compression to a leg ulcer without measuring the ABPI, or trusting a high ABPI in a diabetic patient',
    'Debriding dry ischaemic necrosis before revascularisation, or debriding pyoderma gangrenosum',
    'Skin grafting a chronic ulcer without excising the callous edge and fibrotic base, or before treating the specific cause',
    'Prescribing antibiotics because a swab grew bacteria from a clinically uninfected ulcer',
    'Excising wide margins of healthy-looking tissue in Buruli ulcer instead of starting the 8-week antibiotic regimen first',
    'Forgetting physiotherapy and splinting, so that a healed ulcer leaves a disabling contracture',
  ],
  references: [
    'O\'Connell PR, McCaskie AW, Sayers RD, eds. Bailey & Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Badoe EA, Archampong EQ, da Rocha-Afodu JT, eds. Principles and Practice of Surgery including Pathology in the Tropics. 4th ed. Accra: Ghana Publishing Corporation.',
    'Scottish Intercollegiate Guidelines Network. Management of chronic venous leg ulcers (SIGN 120). Edinburgh: SIGN; 2010.',
    'O\'Donnell TF Jr, Passman MA, Marston WA, et al. Management of venous leg ulcers: clinical practice guidelines of the Society for Vascular Surgery and the American Venous Forum. J Vasc Surg. 2014;60(2 Suppl):3S–59S.',
    'Lurie F, Passman M, Meisner M, et al. The 2020 update of the CEAP classification system and reporting standards. J Vasc Surg Venous Lymphat Disord. 2020;8(3):342–352.',
    'Gohel MS, Heatley F, Liu X, et al. A randomized trial of early endovenous ablation in venous ulceration. N Engl J Med. 2018;378(22):2105–2114.',
    'Gohel MS, Barwell JR, Taylor M, et al. Long term results of compression therapy alone versus compression plus surgery in chronic venous ulceration (ESCHAR): randomised controlled trial. BMJ. 2007;335(7610):83.',
    'Armstrong DG, Boulton AJM, Bus SA. Diabetic foot ulcers and their recurrence. N Engl J Med. 2017;376(24):2367–2375.',
    'International Working Group on the Diabetic Foot. IWGDF Guidelines on the prevention and management of diabetes-related foot disease. 2023 update. Available at iwgdfguidelines.org.',
    'European Pressure Ulcer Advisory Panel, National Pressure Injury Advisory Panel, Pan Pacific Pressure Injury Alliance. Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. The International Guideline. 3rd ed. 2019.',
    'World Health Organization. Treatment of Mycobacterium ulcerans disease (Buruli ulcer): guidance for health workers. Geneva: WHO; 2012.',
    'Phillips RO, Robert J, Abass KM, et al. Rifampicin and clarithromycin (extended release) versus rifampicin and streptomycin for limited Buruli ulcer lesions: a randomised, open-label, non-inferiority phase 3 trial. Lancet. 2020;395(10232):1259–1267.',
    'Minniti CP, Eckman J, Sebastiani P, Steinberg MH, Ballas SK. Leg ulcers in sickle cell disease. Am J Hematol. 2010;85(10):831–833.',
    'Maverakis E, Ma C, Shinkai K, et al. Diagnostic criteria of ulcerative pyoderma gangrenosum: a Delphi consensus of international experts. JAMA Dermatol. 2018;154(4):461–466.',
    'Hafner J, Nobbe S, Partsch H, et al. Martorell hypertensive ischemic leg ulcer: a model of ischemic subcutaneous arteriolosclerosis. Arch Dermatol. 2010;146(9):961–968.',
    'Bazaliński D, Przybek-Mita J, Barańska B, Więch P. Marjolin\'s ulcer in chronic wounds: review of available literature. Contemp Oncol (Pozn). 2017;21(3):197–202.',
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 9-year-old boy from a riverine farming community has a painless ulcer on the forearm that has enlarged over 6 weeks. He is afebrile and well. The ulcer has a white cotton-wool slough, and the skin edge is undermined by about 3 cm all round. There are no enlarged lymph nodes. Which investigation is the reference test for the most likely diagnosis?',
      options: [
        'Ziehl-Neelsen stain of a swab from the floor',
        'IS2404 PCR on a swab from the undermined edge',
        'GeneXpert MTB/RIF on pus from the ulcer',
        'Slit-skin smear for amastigotes',
        'Tissue culture on Lowenstein-Jensen medium at 37 °C',
      ],
      correctAnswer: 1,
      explanation: 'This is Buruli ulcer: a painless, widely undermined ulcer with cotton-wool slough in a child near water, caused by mycolactone-producing Mycobacterium ulcerans. IS2404 PCR, sampled from the undermined edge, is the WHO reference diagnostic test. Ziehl-Neelsen microscopy is cheap but much less sensitive. GeneXpert detects Mycobacterium tuberculosis, not M. ulcerans. Slit-skin smear is for leishmaniasis or leprosy. M. ulcerans grows slowly at about 30 °C, so culture at 37 °C is inappropriate and too slow to guide treatment.',
    },
    {
      id: 'q2',
      question: 'A 68-year-old woman has a shallow, irregular ulcer above the medial malleolus with haemosiderin pigmentation and lipodermatosclerosis. Foot pulses are faintly palpable. The ABPI is 0.65. What is the most appropriate next step in management?',
      options: [
        'Four-layer compression bandaging delivering about 40 mmHg at the ankle',
        'Immediate split-thickness skin grafting',
        'Endovenous ablation of the great saphenous vein before any other measure',
        'Vascular assessment and reduced compression under specialist supervision',
        'Below-knee amputation planning because of mixed disease',
      ],
      correctAnswer: 3,
      explanation: 'Venous features with an ABPI of 0.5–0.8 indicate a mixed arterio-venous ulcer. Full compression of about 40 mmHg risks pressure necrosis in an underperfused leg, so reduced compression (about 20–30 mmHg) is used only after vascular assessment and under supervision. Grafting without addressing both venous and arterial components will fail. Superficial venous ablation helps healing and recurrence, but arterial status must be defined first. Amputation is not indicated for a mixed ulcer with moderate disease.',
    },
    {
      id: 'q3',
      question: 'A 52-year-old farmer has had an ulcer in a childhood burn scar on the shin for 30 years. Over the last 3 months it has enlarged, bleeds on touch, has an everted edge and a foul discharge. A firm 2 cm inguinal node is palpable. What is the most appropriate next step?',
      options: [
        'Multiple incisional biopsies from the edge and centre of the ulcer',
        'A two-week course of oral antibiotics and silver dressings, then review',
        'Excision of the ulcer and split-thickness skin grafting in one stage',
        'Inguinal lymph node dissection',
        'Four-layer compression bandaging',
      ],
      correctAnswer: 0,
      explanation: 'A changing, bleeding, everted ulcer in a long-standing burn scar is Marjolin\'s ulcer (squamous carcinoma) until proven otherwise. Tissue diagnosis comes first, using several biopsies from edge and centre because a single sample can miss tumour. Antibiotics and dressings only delay diagnosis. Excision and grafting before histology risks positive margins and inadequate treatment. Node dissection precedes confirmation of malignancy and nodal staging, which may include fine-needle aspiration. Compression has no role here.',
    },
    {
      id: 'q4',
      question: 'A 58-year-old man with type 2 diabetes has a painless, punched-out plantar ulcer under the first metatarsal head surrounded by thick callus. The foot is warm with bounding pedal pulses, and he cannot feel a 10 g monofilament. A sterile probe reaches bone. There is no cellulitis. Which statement is most correct?',
      options: [
        'This is an ischaemic ulcer and needs urgent angiography',
        'Compression bandaging is the key to healing this ulcer',
        'Osteomyelitis is unlikely because there is no cellulitis',
        'The ulcer should be grafted once the callus has been trimmed',
        'Osteomyelitis is likely and an X-ray and deep bone specimen are indicated',
      ],
      correctAnswer: 4,
      explanation: 'A positive probe-to-bone test in a diabetic foot ulcer strongly supports osteomyelitis, so plain X-ray (repeated if early films are normal), ideally MRI, and bone sampling for culture are indicated. The warm foot, bounding pulses and absent monofilament sensation indicate a neuropathic ulcer, not an ischaemic one. Compression is for venous ulcers; this ulcer needs offloading. Osteomyelitis is often present without overlying cellulitis. Grafting a plantar ulcer over infected bone without offloading will fail.',
    },
    {
      id: 'q5',
      question: 'Which one of the following ulcers is correctly classified as a specific ulcer?',
      options: [
        'Venous ulcer above the medial malleolus',
        'Sickle cell ulcer over the lateral malleolus',
        'Tertiary syphilitic gumma over the tibia',
        'Martorell hypertensive ischaemic ulcer',
        'Pyoderma gangrenosum in ulcerative colitis',
      ],
      correctAnswer: 2,
      explanation: 'A specific ulcer is caused by a particular organism or disease with a characteristic clinical and histological picture. A gumma is caused by Treponema pallidum, has a punched-out edge and wash-leather slough, and is confirmed serologically and histologically. Venous, sickle cell and Martorell ulcers are non-specific ulcers caused by venous hypertension, haematological vaso-occlusion and arteriolosclerosis respectively. Pyoderma gangrenosum is a non-specific neutrophilic inflammatory ulcer diagnosed by exclusion.',
    },
    {
      id: 'q6',
      question: 'A 17-year-old with HbSS has had a very painful ulcer just above the lateral malleolus for 5 months. He has been on hydroxyurea for 2 years with fewer crises. Pulses are normal. Which action is most appropriate?',
      options: [
        'Discuss the possible contribution of hydroxyurea with the haematologist while optimising local wound care',
        'Stop hydroxyurea immediately on the surgical ward without consulting haematology',
        'Apply full compression without checking the ABPI because sickle cell ulcers are venous',
        'Graft the ulcer immediately because sickle cell ulcers heal well after grafting',
        'Classify the ulcer as specific and start anti-tuberculous therapy',
      ],
      correctAnswer: 0,
      explanation: 'Hydroxyurea has been reported to cause painful malleolar ulcers, but it also reduces crises, so the decision to stop it belongs with the haematologist, while wound care, analgesia, rest and elevation continue. Stopping it unilaterally may provoke crises. ABPI must be checked before compression in every leg ulcer. Sickle cell ulcers have high graft failure and recurrence rates and are not quick wins. They are non-specific ulcers; there is no reason to suspect tuberculosis.',
    },
    {
      id: 'q7',
      question: 'Which edge type is most characteristic of a basal cell carcinoma?',
      options: [
        'Undermined, thin and bluish',
        'Punched out with a vertical wall',
        'Sloping, with a pink or blue rim of new epithelium',
        'Everted and growing over the surrounding skin',
        'Raised, rolled and pearly with telangiectasia',
      ],
      correctAnswer: 4,
      explanation: 'Basal cell carcinoma (rodent ulcer) has a raised, rolled, pearly or translucent edge with fine telangiectasia and a crusted central ulcer. An undermined bluish edge suggests tuberculosis. A punched-out edge suggests arterial, neuropathic or syphilitic ulcers. A sloping edge with new epithelium is seen in healing and venous ulcers. An everted edge growing over the surrounding skin is the hallmark of squamous cell carcinoma, including Marjolin\'s ulcer, which is the most important distractor to separate from BCC.',
    },
    {
      id: 'q8',
      question: 'A 12-year-old rural boy develops a painful blister on the anterolateral lower leg after a scratch while farming. Within a week it has become a rapidly spreading ulcer with a raised, oedematous edge and a foul-smelling grey slough. He is thin and mildly anaemic. Which management is most appropriate at this stage?',
      options: [
        'Immediate wide excision and split-thickness skin grafting',
        'Penicillin and/or metronidazole, cleansing, rest and elevation, and nutritional support',
        'Rifampicin and clarithromycin for 8 weeks',
        'Benzathine penicillin 2.4 million units weekly for three weeks',
        'Incisional biopsy to exclude squamous carcinoma before any treatment',
      ],
      correctAnswer: 1,
      explanation: 'This is an acute tropical (phagedenic) ulcer: a painful, rapidly spreading ulcer with a foul grey slough in a malnourished child, caused by fusobacteria and spirochaetes. Acute-phase treatment is antibiotics active against anaerobes and spirochaetes, cleansing, rest, elevation and nutrition. Excision and grafting are for the chronic callous phase. Rifampicin and clarithromycin treat Buruli ulcer, which is painless and undermined. Weekly benzathine penicillin is for late syphilis. Malignancy is not a concern in a one-week ulcer.',
    },
    {
      id: 'q9',
      question: 'A 70-year-old smoker has a painful, punched-out ulcer on the dorsum of the foot with a pale floor. He sleeps in a chair because the pain is worse lying flat, and his ankle is swollen. Pedal pulses are absent. What is the most important next step?',
      options: [
        'Four-layer compression to reduce the ankle oedema',
        'Sharp debridement of the ulcer floor at the bedside',
        'Split-thickness skin graft after two weeks of dressings',
        'ABPI or toe pressures and urgent vascular referral for revascularisation assessment',
        'Diuretics for the oedema, then review in clinic in 6 weeks',
      ],
      correctAnswer: 3,
      explanation: 'Rest pain relieved by dependency, a punched-out pale ulcer and absent pulses indicate chronic limb-threatening ischaemia. The swelling is dependent oedema from sleeping in a chair, not venous disease. Perfusion must be quantified and revascularisation assessed urgently because it is the only treatment that heals the ulcer. Compression may cause necrosis. Sharp debridement of an ischaemic wound before revascularisation enlarges it. Grafts will not take on an ischaemic bed, and diuretics with delayed review risk limb loss.',
    },
    {
      id: 'q10',
      question: 'A 40-year-old man with ulcerative colitis develops a rapidly enlarging, exquisitely painful ulcer on the shin with a violaceous undermined edge. It began as a pustule after a minor knock and enlarged after a surgical debridement last week. Cultures are negative. What is the most likely diagnosis?',
      options: [
        'Martorell hypertensive ischaemic ulcer',
        'Tuberculous ulcer',
        'Pyoderma gangrenosum',
        'Necrotising fasciitis',
        'Buruli ulcer',
      ],
      correctAnswer: 2,
      explanation: 'A painful, rapidly enlarging ulcer with a violaceous undermined edge, a pustular start, association with inflammatory bowel disease and worsening after debridement (pathergy) is pyoderma gangrenosum. It is treated with systemic immunosuppression after biopsy excludes infection and malignancy. Martorell ulcers occur in hypertensive patients on the lateral calf without pathergy. Tuberculous and Buruli ulcers are usually painless. Necrotising fasciitis produces systemic toxicity and positive cultures, and needs urgent surgery rather than steroids.',
    },
    {
      id: 'q11',
      question: 'A 64-year-old woman with long-standing poorly controlled hypertension and type 2 diabetes has an extremely painful ulcer on the posterolateral lower leg above the Achilles tendon, with a violaceous edge and black necrosis. Foot pulses are normal and the ABPI is 1.0. What is the most likely diagnosis?',
      options: [
        'Venous ulcer',
        'Arterial ulcer from atherosclerotic occlusion',
        'Neuropathic diabetic ulcer',
        'Calciphylaxis',
        'Martorell hypertensive ischaemic ulcer',
      ],
      correctAnswer: 4,
      explanation: 'A very painful necrotic ulcer on the lateral or posterolateral leg over the Achilles region, in long-standing hypertension with diabetes and normal foot pulses, is the Martorell ulcer caused by subcutaneous arteriolosclerosis. Venous ulcers are medial and less painful. Atherosclerotic arterial ulcers have absent pulses and a low ABPI. Neuropathic ulcers are painless and plantar. Calciphylaxis produces similar painful necrosis but occurs mainly in end-stage renal disease, which this patient does not have.',
    },
    {
      id: 'q12',
      question: 'A 35-year-old man has a painless, punched-out ulcer on the sole under the first metatarsal head, rimmed by callus. He has claw toes, a hypopigmented anaesthetic patch on the thigh and a thickened common peroneal nerve. Which management is most appropriate in addition to treating the ulcer?',
      options: [
        'WHO multidrug therapy through the leprosy programme, offloading and protective footwear',
        'Anti-tuberculous therapy for 6 months',
        'Rifampicin and clarithromycin for 8 weeks',
        'Wide excision with 2 cm margins and skin grafting',
        'Four-layer compression bandaging',
      ],
      correctAnswer: 0,
      explanation: 'An anaesthetic skin patch with a thickened peripheral nerve is diagnostic of leprosy, and the plantar ulcer is a neuropathic (trophic) ulcer. The disease is treated with WHO multidrug therapy (rifampicin, dapsone and clofazimine) through the national programme, and the ulcer heals with rest, offloading (plaster casts work well) and protective footwear. Anti-tuberculous therapy and the Buruli regimen are wrong organisms. Wide excision is for malignancy. Compression is for venous ulcers, not plantar neuropathic ones.',
    },
    {
      id: 'q13',
      question: 'A 45-year-old woman has a painless ulcer over the anterior tibia with a punched-out edge, a rubbery base and a yellowish wash-leather slough. The VDRL is positive at a titre of 1:32 and the TPHA is positive. HIV test is negative. Which treatment is most appropriate?',
      options: [
        'A single dose of azithromycin 30 mg/kg',
        'Benzathine penicillin G 2.4 million units intramuscularly once',
        'Benzathine penicillin G 2.4 million units intramuscularly weekly for three weeks',
        'Excision of the ulcer and split-thickness skin grafting',
        'Anti-tuberculous therapy for 6 months',
      ],
      correctAnswer: 2,
      explanation: 'A punched-out painless tibial ulcer with wash-leather slough and positive non-treponemal and treponemal tests is a tertiary syphilitic gumma. Late syphilis is treated with benzathine penicillin G 2.4 million units intramuscularly weekly for three weeks, per national STI guidance. A single dose treats early syphilis only. Single-dose azithromycin is the WHO treatment for yaws in children. Excision is unnecessary because gummas heal with penicillin. Anti-tuberculous therapy treats a different specific ulcer.',
    },
    {
      id: 'q14',
      question: 'A 55-year-old man presents with a fungating, bleeding mass on the heel that has been treated for 8 months as a fungal infection and then as a diabetic ulcer, although his glucose is normal. There is a rim of irregular brown pigmentation and a hard inguinal node. Which statement about management is correct?',
      options: [
        'Shave excision of the lesion is adequate for diagnosis',
        'Incisional biopsy of the thickest part, avoiding cautery or curettage, then staging',
        'Curettage and cautery will control bleeding and confirm the diagnosis',
        'Topical antifungals should be continued for another 6 weeks',
        'Amputation should be done before any biopsy to avoid seeding',
      ],
      correctAnswer: 1,
      explanation: 'A pigmented, fungating heel lesion in an African adult is acral lentiginous melanoma until proven otherwise. A large lesion is diagnosed by incisional biopsy of its thickest part so that Breslow thickness can be measured, followed by staging of the node and distant sites. Shave biopsy, curettage and cautery destroy the information needed for thickness and margins. Further antifungals simply continue the delay that worsens prognosis. Amputation without a tissue diagnosis is unjustified and may be unnecessary.',
    },
    {
      id: 'q15',
      question: 'In the classical classification of leg ulcers, why do most surgical texts classify tropical (phagedenic) ulcer as a non-specific ulcer?',
      options: [
        'Because no organisms can be isolated from the ulcer',
        'Because it occurs only in malnourished children',
        'Because it always becomes malignant',
        'Because it is polymicrobial with no single specific pathogen or characteristic histology',
        'Because it responds only to surgery and never to antibiotics',
      ],
      correctAnswer: 3,
      explanation: 'Tropical ulcer is associated with Fusobacterium species, spirochaetes and other anaerobes, but no single specific organism and no characteristic histological reaction, so most surgical texts list it as non-specific; some tropical texts list it as specific because organisms are implicated. Organisms are isolated, so the first option is false. It also affects young adults. Malignant change occurs in a minority of chronic cases, not always. Acute-phase tropical ulcers respond to penicillin or metronidazole; surgery is for the chronic phase.',
    },
    {
      id: 'q16',
      question: 'A 62-year-old woman with a venous ulcer of 4 months has had good compression and dressing care. Its area has reduced by only 10% over the last 8 weeks. The edge is now slightly raised and the floor bleeds easily with exuberant granulation. What is the next best step?',
      options: [
        'Increase the compression to 60 mmHg',
        'Switch to a silver dressing for 4 more weeks',
        'Apply a split-thickness skin graft',
        'Take biopsies from the edge and the floor',
        'Start oral ciprofloxacin for 2 weeks',
      ],
      correctAnswer: 3,
      explanation: 'An ulcer that is not healing despite correct treatment, with a newly raised edge and exuberant, easily bleeding granulation, must be biopsied to exclude malignancy (including squamous or basal cell carcinoma) and atypical causes. Higher compression is unsafe and addresses the wrong problem. Changing dressings repeats a failing plan. Grafting before histology may bury a tumour. Antibiotics without clinical signs of infection are not indicated, and ciprofloxacin covers streptococci poorly.',
    },
    {
      id: 'q17',
      question: 'A 7-year-old girl with category III Buruli ulcer of the leg (a 20 cm ulcer over the knee) has started rifampicin and clarithromycin. At week 5 the ulcer edge looks more inflamed and a new small nodule appears nearby. PCR remains positive. What is the most appropriate interpretation and action?',
      options: [
        'Treatment failure: switch to streptomycin injections',
        'A likely paradoxical reaction: continue antibiotics and wound care, with knee splinting and physiotherapy',
        'Malignant transformation: biopsy and wide excision',
        'Drug resistance: add isoniazid and pyrazinamide',
        'Secondary tuberculosis: start standard anti-tuberculous therapy',
      ],
      correctAnswer: 1,
      explanation: 'Temporary worsening or new lesions during Buruli treatment are usually paradoxical reactions, an immune response to killed bacilli as mycolactone suppression lifts, not treatment failure; PCR can remain positive because it detects dead organisms. Antibiotics and wound care continue, with surgery for large lesions later, and splinting and physiotherapy are vital for a lesion over the knee to prevent contracture. Switching to streptomycin, adding anti-tuberculous drugs, or assuming malignancy in a child at week 5 are unjustified.',
    },
    {
      id: 'q18',
      question: 'A 26-year-old man has a chronic ulcer behind the knee overlying a matted mass of popliteal nodes. The ulcer has thin, bluish, undermined edges, a pale floor with yellow caseous material and a watery discharge. He reports night sweats. Which investigation is most useful to confirm the diagnosis and detect drug resistance?',
      options: [
        'VDRL and TPHA',
        'IS2404 PCR',
        'Slit-skin smear',
        'Haemoglobin electrophoresis',
        'GeneXpert MTB/RIF on tissue or pus',
      ],
      correctAnswer: 4,
      explanation: 'Thin, bluish, undermined edges, caseous material, watery discharge and matted nodes describe a tuberculous ulcer (scrofuloderma). GeneXpert MTB/RIF on tissue or pus detects Mycobacterium tuberculosis and rifampicin resistance within hours, and should be accompanied by biopsy, culture and an HIV test. Syphilis serology suits a gumma with wash-leather slough. IS2404 PCR detects M. ulcerans, which causes cotton-wool slough without matted nodes. Slit-skin smear is for leprosy and leishmaniasis. Haemoglobin electrophoresis is for sickle cell ulcers.',
    },
    {
      id: 'q19',
      question: 'A 30-year-old woman with a confirmed venous ulcer (ABPI 1.05) and great saphenous vein reflux on duplex is starting compression therapy in clinic. Based on the EVRA trial, what additional intervention most improves her outcome?',
      options: [
        'Early endovenous ablation of the superficial reflux alongside compression',
        'Delaying any venous intervention until the ulcer has healed for a year',
        'Long-term oral antibiotics to suppress colonisation',
        'Systemic corticosteroids to reduce inflammation',
        'Bed rest without compression until healing',
      ],
      correctAnswer: 0,
      explanation: 'The EVRA trial showed that early endovenous ablation of superficial venous reflux, added to compression, shortened time to healing and increased ulcer-free time compared with compression and deferred ablation. Delaying intervention loses that benefit. Long-term antibiotics do not improve healing in uninfected ulcers and promote resistance. Corticosteroids impair healing and are not indicated for venous ulcers. Bed rest without compression cannot be sustained and does not correct the venous hypertension that drives the ulcer.',
    },
    {
      id: 'q20',
      question: 'A 48-year-old man has a 6 cm chronic tropical ulcer of 3 years on the anterior shin. The edge is thick and callous, the floor pale and fibrotic, and the base fixed. Biopsy shows chronic inflammation only. X-ray shows periosteal thickening without osteomyelitis. What is the best definitive treatment?',
      options: [
        'Oral metronidazole for 6 weeks',
        'Continued saline dressings until the ulcer heals',
        'Excision of the callous edge and fibrotic base to healthy tissue and skin grafting',
        'Below-knee amputation',
        'Four-layer compression for 12 weeks',
      ],
      correctAnswer: 2,
      explanation: 'In the chronic phase a tropical ulcer has a callous edge and avascular fibrotic base that will not epithelialise; antibiotics no longer help. Once biopsy excludes malignancy, the ulcer is excised to a healthy bleeding bed and closed with a split-thickness skin graft, or a flap if bone is exposed. Long antibiotic courses and indefinite dressings have already failed. Amputation is not justified for a benign reconstructable ulcer. Compression treats venous hypertension, which is not the problem here.',
    },
    {
      id: 'q21',
      question: 'A house officer reports that a swab from a clean, granulating, slowly healing venous ulcer has grown Staphylococcus aureus and Proteus species. There is no cellulitis, increased pain or fever. What is the most appropriate response?',
      options: [
        'Start oral flucloxacillin and ciprofloxacin for 2 weeks',
        'Admit for intravenous antibiotics',
        'Do not give systemic antibiotics; continue compression and wound bed care',
        'Apply topical gentamicin cream daily',
        'Stop compression until the swab is negative',
      ],
      correctAnswer: 2,
      explanation: 'All chronic ulcers are colonised, and a positive swab from a clinically uninfected ulcer does not justify antibiotics. Systemic antibiotics are reserved for clinical infection such as spreading cellulitis, increasing pain, purulence or systemic signs. Oral or intravenous antibiotics here add cost, side effects and resistance without benefit. Topical antibiotics sensitise skin and select resistant organisms. Stopping compression removes the treatment that is actually healing the ulcer. Treat the patient, not the swab.',
    },
    {
      id: 'q22',
      question: 'A 25-year-old woman with albinism has a 2 cm ulcer on the sun-exposed lower leg with a raised, everted edge, an indurated base and a friable floor that bleeds easily. Inguinal nodes are not palpable. What is the most likely diagnosis?',
      options: [
        'Basal cell carcinoma',
        'Venous ulcer',
        'Keratoacanthoma that will regress spontaneously',
        'Cutaneous leishmaniasis',
        'Squamous cell carcinoma',
      ],
      correctAnswer: 4,
      explanation: 'People with albinism have a very high risk of sun-induced skin cancer from early adulthood, and a raised, everted edge with an indurated, friable bleeding floor is the classic appearance of squamous cell carcinoma. Basal cell carcinoma has a rolled, pearly edge with telangiectasia rather than an everted one. A venous ulcer at 25 without venous signs is unlikely. Assuming a keratoacanthoma will regress is unsafe; it should be excised and examined. Leishmaniasis has a volcano edge and crust and is painless.',
    },
    {
      id: 'q23',
      question: 'Which pair correctly matches the floor appearance with the ulcer type?',
      options: [
        'Wash-leather slough: tertiary syphilitic gumma',
        'Cotton-wool slough: tuberculous ulcer',
        'Caseous material: Buruli ulcer',
        'Cauliflower-like friable tissue: venous ulcer',
        'Pale floor with exposed tendon: sickle cell ulcer only',
      ],
      correctAnswer: 0,
      explanation: 'A wash-leather (chamois) slough is the classic floor of a tertiary syphilitic gumma. Cotton-wool slough belongs to Buruli ulcer, not tuberculosis, and caseous material belongs to tuberculosis, not Buruli ulcer, so the second and third options have the pairings reversed. Cauliflower-like friable tissue suggests squamous carcinoma, not a venous ulcer. A pale floor with exposed tendon is typical of an arterial ulcer and is not restricted to sickle cell disease.',
    },
    {
      id: 'q24',
      question: 'A 66-year-old man with diabetes and chronic kidney disease has a non-healing heel ulcer. Pedal pulses are not palpable, but the ABPI is 1.45. What is the correct interpretation and next step?',
      options: [
        'The ABPI is normal, so arterial disease is excluded and compression is safe',
        'The ABPI indicates severe ischaemia and amputation is required',
        'The ABPI indicates venous disease and the ulcer should be compressed',
        'The ABPI is falsely high from calcified arteries; measure toe pressures or perform arterial duplex',
        'The ABPI is irrelevant in heel ulcers and no vascular assessment is needed',
      ],
      correctAnswer: 3,
      explanation: 'An ABPI above about 1.3 in diabetes and renal failure usually reflects incompressible, calcified tibial arteries, so the reading is falsely high and does not exclude ischaemia, especially with impalpable pulses. Toe pressures (digital arteries are less often calcified), transcutaneous oxygen or arterial duplex are needed. Assuming normal perfusion and applying compression could cause necrosis. A high ABPI does not indicate severe ischaemia or venous disease, and every heel ulcer in a diabetic patient needs vascular assessment.',
    },
    {
      id: 'q25',
      question: 'A 38-year-old man has a 9 cm Marjolin\'s ulcer of the mid-shin confirmed on biopsy as well-differentiated squamous cell carcinoma. MRI shows tumour invading the tibial cortex and medullary cavity. A hard, mobile inguinal node is proven malignant on fine-needle aspiration. Chest X-ray is clear. What is the most appropriate surgical treatment?',
      options: [
        'Wide local excision with 2 cm margins and a split-thickness skin graft on the tibia',
        'Above-the-tumour amputation with inguinal lymph node dissection',
        'Radiotherapy alone to the leg',
        'Curettage of the tibia and soleus flap cover, leaving the node',
        'Palliative dressings only',
      ],
      correctAnswer: 1,
      explanation: 'Bone invasion by Marjolin\'s ulcer usually makes limb-preserving excision with clear margins impossible, so amputation proximal to the tumour is indicated, with therapeutic dissection of the cytologically proven inguinal nodes, and adjuvant radiotherapy considered. Wide excision and grafting onto invaded tibia would leave tumour behind and graft would not take on bare cortex. Radiotherapy alone is reserved for unresectable or unfit patients. Curettage leaves disease and ignores the node. With no distant metastases, palliation alone is inappropriate.',
    },
  ],
};

export default article;
