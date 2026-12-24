import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Leg Ulcers: Aetiology, Diagnosis and Evidence-Based Management`,

  overview: `A leg ulcer is one of the commonest chronic wounds a surgeon sees, and one of the most mismanaged. It is easy to treat the hole and forget the leg, and easier still to treat the leg and forget the patient. A chronic ulcer is almost never a disease in itself: it is the visible end point of something else, most often venous hypertension, but also arterial insufficiency, diabetic neuropathy, sickle cell disease, infection, vasculitis or cancer. Dressings alone will not heal an ulcer whose cause is left untreated, and the wrong treatment (for example, firm compression on an ischaemic leg) can turn a small ulcer into an amputation.

This lecture builds the subject from first principles for the medical student on the first surgery posting and adds the practical depth a house officer needs on the ward, in the clinic and in the emergency room. It starts with definitions and the size of the problem, globally and in Nigeria, then revises the anatomy and physiology of the venous and arterial circulation of the leg and the biology of wound healing. It sets out a classification of causes and the scoring systems used in practice (CEAP for venous disease, Wagner, University of Texas and WIfI for the diabetic foot). Separate sections then describe venous, arterial and mixed, diabetic and neuropathic ulcers, the ulcers that are particularly important in tropical Africa (sickle cell, Buruli and tropical phagedenic ulcers) and the atypical ulcers that must never be missed, above all Marjolin's ulcer.

The second half of the lecture is about doing. It describes a structured clinical examination of an ulcer, the investigations that matter and how to interpret them (especially the ankle–brachial pressure index), the principles of local wound care using the TIME framework, compression therapy, and the surgical options: debridement, skin grafting, venous surgery, revascularisation and, when necessary, amputation. The final section covers complications, prognosis and prevention of recurrence, special groups (children, the elderly and pregnant women) and how to deliver good care in a hospital with limited resources.

The recommendations draw on standard surgical textbooks and on international guidance, including the Society for Vascular Surgery and American Venous Forum venous ulcer guideline, the Scottish Intercollegiate Guidelines Network (SIGN) guideline on chronic venous leg ulcers, the Global Vascular Guidelines on chronic limb-threatening ischaemia and the International Working Group on the Diabetic Foot (IWGDF). Where guidelines differ, the lecture says so. The single message to carry away is this: **every leg ulcer needs a diagnosis, and every diagnosis starts with the arterial supply.**`,

  learningObjectives: [
    `Define a chronic leg ulcer and describe its burden globally and in Nigerian practice, including the causes that are especially common in tropical Africa`,
    `Explain the anatomy and physiology of the venous and arterial circulation of the leg and use them to explain how venous hypertension, ischaemia and neuropathy produce ulceration`,
    `Distinguish venous, arterial, mixed, diabetic neuropathic, sickle cell, infective, vasculitic and malignant ulcers by history and examination, and know when an ulcer is atypical and needs a biopsy`,
    `Measure and interpret the ankle–brachial pressure index, recognise its pitfalls in diabetes and renal failure, and use the result to decide whether compression is safe`,
    `Apply the TIME framework to wound bed preparation and choose debridement methods and dressings appropriate to the wound`,
    `Describe the principles, safe use and contraindications of compression therapy for venous ulcers`,
    `Outline the indications for and principles of skin grafting, superficial venous intervention, revascularisation and amputation in leg ulcer care`,
    `Recognise and manage the complications of leg ulcers, including cellulitis, osteomyelitis, sepsis and malignant change, and plan prevention of recurrence`,
    `Adapt leg ulcer assessment and management to children, the elderly, pregnant women and resource-limited settings`,
  ],

  sections: [
    {
      title: `Definitions, Burden and Why Ulcers Fail to Heal`,
      content: `An **ulcer** is a break in the continuity of an epithelial surface (skin or mucous membrane) with loss of the full thickness of the epidermis and some of the underlying tissue. This distinguishes it from an **erosion**, in which only part of the epidermis is lost and which heals without a scar. A **leg ulcer** is conventionally defined as a break in the skin of the leg below the knee, including the foot, that has not healed within **6 weeks**; many guidelines use the same 6-week threshold to call any wound chronic. Some authors restrict the term "leg ulcer" to the area between the knee and the ankle and treat foot ulcers (mostly diabetic, pressure or neuropathic) separately, but in clinical practice the two overlap and both are covered here.

The 6-week definition is pragmatic, not biological. A traumatic laceration in a healthy young adult will normally close well within that time. When it does not, something is interfering with healing, and the job of the clinician is to find out what.`,
      subsections: [
        {
          title: `Global epidemiology`,
          content: `In high-income countries, studies of whole populations have found active leg ulcers in roughly 0.1–0.3% of adults, and a history of ulceration at some time in about 1–2%. Prevalence rises steeply with age and is several times higher in people over 80 years. In those series, the causes are distributed approximately as follows:

- **Venous disease**: about 60–80%
- **Arterial disease**: about 10–20%
- **Mixed venous and arterial disease**: about 10–15%
- **Diabetic and neuropathic ulcers**: a substantial further group, often counted separately as foot ulcers
- **Other causes** (vasculitis, malignancy, haematological disease, infection, trauma, drugs): a small but important minority

Venous ulcers are chronic and recurrent: they may stay open for months or years, and a large proportion recur after healing. They impose a heavy burden of pain, odour, social isolation, lost work and nursing time. The cost of care is dominated not by dressings but by the repeated visits needed when the cause is not treated.`,
        },
        {
          title: `The Nigerian and West African picture`,
          content: `Population-based figures for Nigeria are not available, so be wary of quoting precise local prevalence. What hospital series and clinical experience in Nigeria and the wider West African subregion consistently show is a **different mix of causes** from the Western textbook pattern:

- **Diabetic foot ulcers** are a major cause of admission, prolonged hospital stay and lower limb amputation in Nigerian teaching hospitals, and patients frequently present late with established infection and gangrene.
- **Traumatic ulcers** that fail to heal, often after road traffic injury, burns or poorly managed wounds, are common.
- **Sickle cell leg ulcers** are a recognised complication of homozygous sickle cell disease (HbSS); Nigeria has the largest population of people living with sickle cell disease in the world.
- **Infective tropical ulcers**, including Buruli ulcer (Mycobacterium ulcerans infection, reported from several southern Nigerian states) and tropical phagedenic ulcer, still occur, especially in rural children and young adults.
- **Malignant ulcers**, particularly squamous cell carcinoma arising in a chronic ulcer or burn scar (Marjolin's ulcer), are an important cause of skin cancer in black Africans, in whom sun-induced skin cancer is uncommon.
- **Venous ulcers** certainly occur and are increasingly seen as the population ages and obesity becomes commoner, but they are a smaller proportion of the total than in European series.

Late presentation after months of self-treatment, traditional remedies or patent medicine dressings is common, and many ulcers arrive with secondary infection, contracture or malignant change already present.`,
        },
        {
          title: `Why ulcers fail to heal`,
          content: `Normal healing proceeds through overlapping phases of haemostasis, inflammation, proliferation and remodelling. A chronic ulcer is usually "stuck" in the inflammatory phase. Its fluid contains high levels of proteases (matrix metalloproteinases and neutrophil elastase) that break down growth factors and new matrix, senescent fibroblasts that no longer respond to growth signals, and often a bacterial biofilm. On top of this local biology sit the systemic and regional factors:

| Category | Factors that impair healing |
|---|---|
| Regional circulation | Venous hypertension, arterial insufficiency, oedema, lymphoedema |
| Local wound | Infection and biofilm, slough and necrotic tissue, foreign body, repeated trauma or pressure, malignancy |
| Systemic | Diabetes, malnutrition (protein, zinc, vitamin C), anaemia, renal and liver failure, sickle cell disease, HIV, smoking |
| Drugs | Systemic corticosteroids, cytotoxic and immunosuppressive drugs, some antiangiogenic agents |
| Patient and social | Immobility, poor adherence to compression or offloading, poverty, distance from care, inappropriate topical remedies |

Healing therefore requires three parallel activities: **diagnose and treat the cause**, **optimise the patient** and **prepare and protect the wound bed**. Every section that follows fits into one of these three.`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Physiology of the Leg`,
      content: `Leg ulcers make sense only when you understand how blood gets into and out of the leg against gravity. The arterial system delivers blood under high pressure; the venous system must return about the same volume uphill at low pressure, relying on valves and muscle pumps.`,
      subsections: [
        {
          title: `The venous system and its valves`,
          content: `The veins of the leg form three interconnected systems:

1. **Superficial veins** lie in the subcutaneous fat above the deep fascia. The great saphenous vein starts anterior to the medial malleolus, runs up the medial leg and thigh and joins the common femoral vein at the saphenofemoral junction in the groin. The small saphenous vein starts behind the lateral malleolus, runs up the back of the calf and usually joins the popliteal vein at the saphenopopliteal junction behind the knee.
2. **Deep veins** lie beneath the deep fascia, accompany the arteries and include the paired tibial and peroneal veins, the popliteal, femoral and common femoral veins, and the muscular (soleal and gastrocnemius) venous sinuses.
3. **Perforating veins** pierce the deep fascia to connect the superficial and deep systems. The clinically important medial calf perforators lie in the lower third of the leg, in the gaiter area just above the medial malleolus, which is exactly where most venous ulcers form.

All three systems contain **bicuspid valves** that normally allow flow only from superficial to deep and from distal to proximal. When valves fail (reflux) or veins are blocked (obstruction), the pressure in the superficial veins of the lower leg rises.`,
        },
        {
          title: `The calf muscle pump and venous pressure`,
          content: `When a person stands still, the pressure in a foot vein equals the weight of the column of blood up to the heart, roughly 80–100 mmHg. During walking, contraction of the calf muscles inside the tight deep fascia squeezes the deep veins and the soleal sinuses, ejecting blood towards the heart; competent valves prevent backflow when the muscle relaxes. In a normal leg this **calf muscle pump** lowers the ankle venous pressure during exercise to around 20–30 mmHg. This fall is called ambulatory venous pressure reduction.

If the valves are incompetent, the deep veins are obstructed or the pump itself fails (a stiff, fixed ankle, paralysis, obesity or a sedentary life), the pressure stays high during walking. This sustained **ambulatory venous hypertension** is the final common pathway of all venous ulceration. Note the important consequence: an ankle that cannot move cannot pump, so ankle mobility and walking are part of treatment, and an ankle fixed in equinus by contracture or pain makes venous ulcers worse.`,
        },
        {
          title: `The arterial supply`,
          content: `The external iliac artery becomes the common femoral artery at the inguinal ligament. This divides into the profunda femoris and the superficial femoral artery, which runs down the adductor canal to become the popliteal artery. Below the knee the popliteal artery gives the anterior tibial artery (continuing on the foot as the dorsalis pedis) and the tibioperoneal trunk, which divides into the posterior tibial and peroneal arteries.

Pulses are examined at the femoral (mid-inguinal point), popliteal (deep in the popliteal fossa with the knee slightly flexed), posterior tibial (behind the medial malleolus) and dorsalis pedis (lateral to the extensor hallucis longus tendon on the dorsum of the foot) sites. The dorsalis pedis is congenitally absent or impalpable in a small proportion of normal people, so a single absent pulse is not diagnostic, but an absent pulse together with an ulcer always demands an objective measurement.

Atherosclerosis typically narrows the superficial femoral artery at the adductor canal in smokers, the aortoiliac segment in younger smokers, and the tibial arteries below the knee in people with diabetes and chronic kidney disease. The tibial disease of diabetes is particularly important because it often coexists with calcified, incompressible arteries that give falsely high ankle pressures.`,
        },
        {
          title: `Skin, nerves and the protective role of sensation`,
          content: `Intact protective sensation is a defence mechanism: a person with normal feeling notices a stone in the shoe, a blister or a hot surface and changes behaviour before the skin breaks. In **peripheral neuropathy** (most commonly diabetic, but also leprosy, alcohol, vitamin B12 deficiency, HIV and spinal cord or nerve injury) this warning is lost. Motor neuropathy weakens the intrinsic foot muscles, producing clawed toes and prominent metatarsal heads that bear abnormal pressure; autonomic neuropathy reduces sweating, so the skin becomes dry and fissures. Repetitive, unnoticed pressure over these points causes callus, haemorrhage beneath the callus and finally ulceration. This is why the plantar surface of the forefoot is the classic site of the neuropathic ulcer.`,
        },
      ],
    },
    {
      title: `Causes and Classification`,
      content: `The first step in managing any ulcer is to place it in an aetiological category. A useful approach is to think through the tissues and the mechanisms: vascular (venous, arterial, small vessel), neuropathic, haematological, infective, inflammatory and immune, neoplastic, traumatic and factitious, and metabolic or drug-related. More than one cause often coexists, especially in older patients.`,
      subsections: [
        {
          title: `An aetiological classification`,
          content: `| Group | Examples |
|---|---|
| Venous | Primary varicose veins, post-thrombotic syndrome, venous outflow obstruction, calf pump failure |
| Arterial | Atherosclerotic peripheral arterial disease, thromboangiitis obliterans (Buerger's disease), embolism, hypertensive arteriolosclerosis (Martorell ulcer) |
| Neuropathic | Diabetes, leprosy, spinal cord injury, spina bifida, alcohol, peripheral nerve injury |
| Haematological | Sickle cell disease, thalassaemia, hereditary spherocytosis, polycythaemia, cryoglobulinaemia |
| Infective | Buruli ulcer, tropical phagedenic ulcer, ecthyma, tuberculosis, deep fungal infection, yaws, syphilis, leishmaniasis |
| Inflammatory and immune | Vasculitis, rheumatoid arthritis, systemic lupus erythematosus, pyoderma gangrenosum, antiphospholipid syndrome |
| Neoplastic | Squamous cell carcinoma (including Marjolin's ulcer), basal cell carcinoma, melanoma, Kaposi sarcoma, lymphoma |
| Traumatic and pressure | Unhealed lacerations, burns, pressure ulcers on the heel and malleoli, plaster sores, injection injury, factitious ulcers |
| Lymphatic and metabolic | Lymphoedema, calciphylaxis in renal failure, necrobiosis lipoidica |
| Drug-related | Hydroxycarbamide (hydroxyurea), methotrexate, injection of drugs into veins of the leg |

In an exam or on the ward, a short list in order of frequency (venous, arterial, mixed, diabetic) followed by "and the causes I must not miss" (malignancy, vasculitis, pyoderma gangrenosum, infection and, in our setting, sickle cell disease and Buruli ulcer) is a sound way to structure a differential diagnosis.`,
        },
        {
          title: `CEAP classification of chronic venous disease`,
          content: `The CEAP system (Clinical, Etiological, Anatomical, Pathophysiological), most recently revised in 2020, is the international standard for describing chronic venous disease. The clinical (C) component is the one used every day.

| Class | Clinical finding |
|---|---|
| C0 | No visible or palpable signs of venous disease |
| C1 | Telangiectasias or reticular veins |
| C2 | Varicose veins (at least 3 mm in diameter when standing) |
| C2r | Recurrent varicose veins |
| C3 | Oedema |
| C4a | Pigmentation or eczema |
| C4b | Lipodermatosclerosis or atrophie blanche |
| C4c | Corona phlebectatica (ankle flare) |
| C5 | Healed venous ulcer |
| C6 | Active venous ulcer |
| C6r | Recurrent active venous ulcer |

The other components describe the aetiology (primary, secondary, congenital), the anatomy (superficial, deep, perforator) and the pathophysiology (reflux, obstruction or both). A patient with an open ulcer, great saphenous reflux on duplex and no deep vein disease would be described as C6, Ep, As, Pr. The **Venous Clinical Severity Score** is a complementary tool for following change over time.`,
        },
        {
          title: `Classification of diabetic foot ulcers`,
          content: `Several systems exist. You should know at least the first two and be aware of the third.

| Wagner grade | Description |
|---|---|
| 0 | Intact skin, at-risk foot (deformity, callus) |
| 1 | Superficial ulcer, no deeper involvement |
| 2 | Deeper ulcer reaching tendon, capsule or bone, without abscess or osteomyelitis |
| 3 | Deep ulcer with abscess, osteomyelitis or septic arthritis |
| 4 | Localised gangrene (toes or forefoot) |
| 5 | Gangrene of the whole foot |

The **University of Texas classification** grades depth (0 pre-ulcerative or healed, 1 superficial, 2 penetrating to tendon or capsule, 3 penetrating to bone or joint) and stages each grade by the presence of infection (B), ischaemia (C) or both (D). Its strength is that it separates infection and ischaemia, which predict amputation independently. The **WIfI system** of the Society for Vascular Surgery scores Wound, Ischaemia and foot Infection each from 0–3 to give an estimate of amputation risk and of the likely benefit of revascularisation, and is endorsed by the Global Vascular Guidelines. The IWGDF recommends the SINBAD score for communication between health professionals and audit.`,
        },
      ],
    },
    {
      title: `Venous Leg Ulcers`,
      content: `Venous ulcers are the commonest chronic leg ulcers worldwide. They arise from sustained ambulatory venous hypertension, which may be due to superficial venous reflux alone (primary varicose veins), deep venous reflux or obstruction after deep vein thrombosis (post-thrombotic syndrome), perforator incompetence or failure of the calf muscle pump. Risk factors include increasing age, female sex, obesity, multiple pregnancies, a previous deep vein thrombosis or leg fracture, a family history of varicose veins, occupations involving long periods of standing, and immobility.`,
      subsections: [
        {
          title: `Pathophysiology of venous ulceration`,
          content: `The exact mechanism by which high venous pressure breaks down skin is still debated, and several theories contribute:

1. High pressure is transmitted to the capillaries of the skin, which become elongated, tortuous and leaky.
2. Fluid, red cells and large molecules such as fibrinogen leak into the tissues. Fibrin was once thought to form a "cuff" around capillaries that blocked oxygen diffusion (the fibrin cuff theory); this is now regarded as a marker of the process rather than its sole cause.
3. White cells become trapped and activated in the capillaries of the dependent leg (the white cell trapping theory), releasing proteases and free radicals that damage the tissue.
4. Extravasated red cells break down, depositing haemosiderin, which causes the brown pigmentation and further inflammation.
5. Chronic inflammation causes fibrosis of the skin and fat (lipodermatosclerosis), and growth factors become trapped in the tissue, unavailable for repair (the growth factor trap theory).
6. The weakened, fibrotic, poorly oxygenated skin breaks down after minor trauma, and the ulcer persists because the venous hypertension persists.

The key clinical lesson from this pathophysiology is that only **lowering the venous pressure**, by compression, elevation, exercise and correction of reflux, addresses the cause.`,
        },
        {
          title: `Clinical features of venous ulcers`,
          content: `Typical features are:

- **Site**: the gaiter area, especially above the medial malleolus; lateral ulcers occur, particularly with small saphenous reflux.
- **Shape and size**: often large, irregular and shallow; may encircle the leg in neglected cases.
- **Edge**: sloping, with a bluish rim of new epithelium when healing.
- **Base**: shallow, with red granulation tissue or yellow fibrinous slough; tendon or bone is rarely exposed.
- **Exudate**: usually moderate to heavy.
- **Pain**: mild to moderate, typically worse at the end of the day and eased by elevating the leg. Severe pain should make you think of infection, atrophie blanche or arterial disease.
- **Surrounding skin**: varicose veins, oedema, haemosiderin pigmentation, venous eczema (itchy, scaly, sometimes weeping), lipodermatosclerosis, atrophie blanche (white, porcelain scars with dilated capillaries, which can ulcerate and are very painful) and corona phlebectatica (a fan of small dilated veins below the malleoli).

In advanced lipodermatosclerosis the lower leg becomes narrow and woody while the calf above remains swollen, giving the "inverted champagne bottle" leg. Pulses are usually present, but oedema may make them difficult to feel, which is why an objective arterial measurement is always required.`,
        },
      ],
    },
    {
      title: `Arterial and Mixed Ulcers`,
      content: `Arterial ulcers result from inadequate arterial inflow, usually from atherosclerosis. They are a sign of severe disease: the Global Vascular Guidelines include tissue loss of more than 2 weeks' duration with objectively confirmed peripheral arterial disease in the definition of **chronic limb-threatening ischaemia (CLTI)**, the most advanced stage of peripheral arterial disease. Risk factors are those of atherosclerosis: smoking, diabetes, hypertension, dyslipidaemia, chronic kidney disease, increasing age and a family history. A young male smoker with severe distal ischaemia and ulcers of the toes or fingers should raise the possibility of thromboangiitis obliterans.`,
      subsections: [
        {
          title: `Clinical features of arterial ulcers`,
          content: `- **History**: intermittent claudication, then rest pain in the foot that is worse at night and relieved by hanging the leg over the side of the bed; the patient may sleep in a chair. Rest pain is a sign of CLTI.
- **Site**: pressure points and distal sites: the toes, between the toes, the heel, the dorsum of the foot, the lateral malleolus and the shin.
- **Appearance**: small, round, deep, "punched out", with a sharp edge and a pale or necrotic base; tendon may be exposed. Little granulation and little exudate.
- **Pain**: often severe, made worse by elevation.
- **Surrounding skin**: cold, pale or mottled, shiny and hairless, with thickened nails and wasted subcutaneous tissue.
- **Signs**: weak or absent pulses; prolonged capillary refill; Buerger's sign (pallor on elevating the leg to 45 degrees, followed by dusky red rubor on dependency); bruits over stenosed arteries.

A useful bedside contrast is with venous ulceration: the venous ulcer is large, shallow, wet and relatively painless in a warm, swollen leg with pulses; the arterial ulcer is small, deep, dry and painful in a cold, thin leg without pulses.`,
        },
        {
          title: `Mixed venous and arterial ulcers`,
          content: `Mixed disease is common in the elderly, and it matters because it changes the treatment. A patient may have all the skin changes of venous disease but also a reduced ankle–brachial index. Compression can still be used if the arterial disease is moderate, but at reduced pressure and with close supervision, and significant arterial disease should be referred for vascular assessment before or alongside venous treatment. In practice, the ABI defines the categories:

| ABI | Interpretation | Compression |
|---|---|---|
| 0.8 or above (and not above about 1.3) | No significant arterial disease | Full therapeutic compression (about 40 mmHg at the ankle) is generally safe |
| 0.5 to below 0.8 | Mixed disease, moderate arterial impairment | Reduced compression only, under specialist supervision; refer for vascular assessment |
| Below 0.5 | Severe arterial disease | Do not compress; urgent vascular referral |
| Above about 1.3 | Incompressible, calcified arteries | ABI unreliable; obtain toe pressures or waveform analysis |

Different guidelines use slightly different cut-offs (some use 0.6 or 0.9), so know the local protocol, but the principle is universal.`,
        },
        {
          title: `Hypertensive ischaemic (Martorell) ulcer`,
          content: `This is an uncommon but very painful ulcer caused by arteriolosclerosis of the small arteries of the skin in patients with long-standing, often poorly controlled, hypertension, frequently with diabetes. The large arteries and pulses are normal and the ABI is often normal. The ulcer typically lies on the lateral or posterolateral aspect of the lower leg, above the ankle, and has a purple, necrotic edge. It is frequently mistaken for pyoderma gangrenosum. Biopsy from the edge shows thickening and calcification of subcutaneous arterioles. Treatment is control of blood pressure, excellent analgesia, debridement and early skin grafting, which also relieves the pain.`,
        },
      ],
    },
    {
      title: `Diabetic and Neuropathic Foot Ulcers`,
      content: `The diabetic foot is one of the commonest reasons for prolonged surgical admission and major amputation in Nigerian hospitals. Ulceration results from three interacting processes: **neuropathy** (loss of protective sensation, deformity and dry skin), **ischaemia** (often tibial disease with calcified arteries) and **infection**, which spreads rapidly along tendon sheaths and fascial planes in the foot and can destroy it within days. Most ulcers are triggered by minor trauma: ill-fitting shoes, walking barefoot, a burn from hot water or a hot surface, or cutting nails and corns with a blade.`,
      subsections: [
        {
          title: `Neuropathic, ischaemic and neuroischaemic ulcers`,
          content: `| Feature | Neuropathic | Ischaemic |
|---|---|---|
| Site | Plantar forefoot, under metatarsal heads, tips of clawed toes, heel | Toe tips, margins of the foot, heel, between toes |
| Surrounding skin | Thick callus around the ulcer; warm, dry skin | Thin, shiny, cool skin; no callus |
| Pain | Usually painless | Often painful, but may be masked by neuropathy |
| Pulses | Present, foot warm with distended veins | Weak or absent |
| Sensation | Reduced to monofilament and vibration | May be normal or reduced |
| Base | Pink, granulating, often deep | Pale, sloughy or necrotic |

Many patients have both (**neuroischaemic** ulcers), and this group has the worst outcome. Always look between the toes and under any callus: a small ulcer under callus may sit over an abscess.`,
        },
        {
          title: `Assessing the diabetic foot ulcer`,
          content: `A systematic assessment includes:

1. **Ulcer**: site, size, depth and what can be seen or felt in the base (tendon, joint capsule, bone).
2. **Probe-to-bone test**: gently probe the base with a sterile blunt metal probe; feeling hard, gritty bone strongly suggests osteomyelitis.
3. **Infection**: classify as uninfected, mild, moderate or severe using the IWGDF and Infectious Diseases Society of America criteria (local signs, extent of cellulitis beyond 2 cm, deep involvement, and systemic signs such as fever, tachycardia or raised white cell count).
4. **Ischaemia**: pulses, ABI, toe pressures, and Doppler waveforms; remember that a normal or high ABI does not exclude ischaemia in diabetes.
5. **Neuropathy**: 10 g monofilament at standard sites, 128 Hz tuning fork vibration, ankle reflexes.
6. **Deformity and footwear**: claw toes, bunions, Charcot foot (a warm, swollen, deformed midfoot), and the shoes the patient actually wears.
7. **Metabolic state**: blood glucose, HbA1c, renal function, and signs of diabetic ketoacidosis or hyperosmolar state in the septic patient.

A diabetic foot with spreading infection, gas in the tissues, an abscess, or sepsis is a **surgical emergency**: it needs admission, intravenous antibiotics after blood cultures and deep tissue samples, glycaemic control and urgent surgical drainage and debridement, usually within hours rather than days.`,
        },
        {
          title: `Principles of diabetic ulcer management`,
          content: `The IWGDF summarises management as treating the five components: offloading, infection, ischaemia, local wound care and the whole patient.

- **Offloading** is the single most important local measure for a plantar neuropathic ulcer. The gold standard is a non-removable knee-high offloading device, such as a total contact cast or an irremovable walker; where these are not available, a removable walker, felted foam, a modified sandal, crutches or bed rest are used. Callus must be pared regularly.
- **Infection** is treated with antibiotics guided by deep tissue culture (not superficial swabs) and by surgical drainage of pus and removal of dead tissue. Osteomyelitis may need resection of infected bone or a prolonged antibiotic course.
- **Ischaemia** should be assessed in every patient, and revascularisation considered whenever the ulcer fails to improve or toe pressure or other perfusion measures are poor.
- **Local care** consists of sharp debridement, moist dressings and protection.
- **The patient**: control of glucose, blood pressure and lipids, stopping smoking, nutrition, treatment of renal disease and education.

Management by a multidisciplinary foot team (surgeon, physician, nurse, podiatrist or orthotist) reduces amputation rates and is recommended wherever it can be organised.`,
        },
      ],
    },
    {
      title: `Tropical, Infective and Haematological Ulcers`,
      content: `Several causes of leg ulceration that are rare in Western textbooks are seen regularly in Nigeria. Each has a distinctive story and a specific treatment, so recognising them saves months of futile dressings.`,
      subsections: [
        {
          title: `Sickle cell leg ulcers`,
          content: `Leg ulcers are a well recognised complication of sickle cell disease, particularly homozygous HbSS, and are less frequent in HbSC disease. They usually appear from adolescence onward, are more common in males, and are associated with markers of severe haemolysis (lower haemoglobin, high reticulocyte count, raised lactate dehydrogenase). Proposed mechanisms include vaso-occlusion in the skin microcirculation, reduced nitric oxide availability from haemolysis, venous incompetence, anaemia, local trauma and infection.

**Clinical features**: single or multiple ulcers around the medial or lateral malleoli, often bilateral, frequently very painful, with a sloughy base and surrounding hyperpigmentation. They are slow to heal and recurrence is common. Always ask an adolescent or young adult with an ankle ulcer about the genotype, and check it if unknown.

**Management**: rest and elevation, treatment of infection, gentle debridement, moist dressings, compression where the ABI allows, nutritional support, good analgesia (these ulcers can be agonising), and haematological review. Blood transfusion programmes have been used for refractory ulcers. Hydroxycarbamide has occasionally been associated with leg ulcers, but it also reduces sickling, so decisions about it belong to the haematologist. Skin grafts can achieve healing, but grafts in sickle cell patients have a recognised failure and recurrence rate, so optimise the patient first.`,
        },
        {
          title: `Buruli ulcer`,
          content: `Buruli ulcer is caused by **Mycobacterium ulcerans**, an environmental mycobacterium associated with slow-moving or stagnant water. It is endemic in parts of West and Central Africa, including southern Nigeria, and affects children under 15 most often, together with others living or farming near wetlands. The organism produces a toxin, mycolactone, which destroys fat and skin and suppresses local immune responses and pain.

**Clinical features**: the disease begins as a painless nodule, papule, plaque or diffuse oedema, usually on a limb. This breaks down to form a characteristically **painless** ulcer with deeply **undermined edges** (the necrosis extends under the skin well beyond the visible ulcer), a white cotton-wool base and surprisingly little systemic illness. Untreated lesions can become very large and heal with severe contractures.

**Diagnosis**: polymerase chain reaction (PCR) for the IS2404 sequence on swabs from the undermined edge or on fine needle aspirates is the WHO-recommended confirmatory test; Ziehl–Neelsen staining for acid-fast bacilli and histology are supportive.

**Treatment**: WHO now recommends **rifampicin 10 mg/kg orally once daily (maximum 600 mg) plus clarithromycin 7.5 mg/kg orally twice daily for 8 weeks** as first-line therapy. This all-oral regimen replaced the older rifampicin plus streptomycin injections after a randomised trial in Ghana and Benin showed it was as effective for early, limited lesions; the 2012 WHO guidance for health workers still lists both, so check the current national programme protocol. Surgery (debridement and skin grafting) is reserved for large lesions or those not healing after antibiotics, and physiotherapy from the start prevents contractures. Suspected cases should be notified and referred to the national Buruli ulcer programme where it exists.`,
        },
        {
          title: `Tropical phagedenic ulcer and other infections`,
          content: `**Tropical phagedenic ulcer** is an acute, rapidly destructive ulcer of the lower leg seen in hot humid regions, mainly in malnourished children and young adults who walk barefoot. It is a polymicrobial infection in which fusobacteria and spirochaetes (Treponema vincentii) are prominent. It starts after a minor abrasion as a painful blister or papule that breaks down within days into an ulcer with a raised edge, a foul-smelling, grey or greenish slough and sometimes exposed tendon or bone. Early treatment with **penicillin and metronidazole**, cleansing, dressings, nutrition and rest usually works. Chronic phagedenic ulcers that have been present for years carry a real risk of squamous cell carcinoma.

Other infective causes to remember are **ecthyma** (a deep streptococcal or staphylococcal infection producing crusted, punched-out ulcers), **cutaneous tuberculosis** (undermined edges, may be associated with lymph node or bone disease), deep fungal infections such as mycetoma (sinuses discharging grains, usually on the foot), **yaws**, **syphilis** (gummatous ulcers) and **leishmaniasis** in travellers or migrants from endemic regions. In patients with HIV infection, atypical infections and Kaposi sarcoma should be considered.`,
        },
      ],
    },
    {
      title: `Atypical Ulcers That Must Not Be Missed`,
      content: `An ulcer is **atypical** if its site, appearance or behaviour does not fit the common causes, or if it fails to improve despite correct treatment of the presumed cause. Guidelines such as SIGN advise biopsy of venous-type ulcers that have not improved after about 12 weeks of appropriate treatment, and earlier biopsy of any ulcer with suspicious features. Suspicious features include a raised, rolled or everted edge, exuberant or friable granulation tissue rising above the skin, bleeding on contact, an unusual site, rapidly increasing size or pain, and enlarged regional lymph nodes.`,
      subsections: [
        {
          title: `Marjolin's ulcer`,
          content: `**Marjolin's ulcer** is the term for a malignancy, almost always a well-differentiated **squamous cell carcinoma**, arising in chronically inflamed or scarred skin: old burn scars, chronic leg ulcers, chronic osteomyelitis sinuses and long-standing phagedenic ulcers. It is important in Nigeria and other African countries, where neglected burns and chronic ulcers are common and where many squamous cell carcinomas of the leg arise in this way.

Typical features are a long latent period (often many years or decades since the original injury), a change in the behaviour of a long-standing ulcer (new pain, bleeding, foul discharge, rapid growth) and an everted, heaped-up edge with a cauliflower-like or friable base. Inguinal lymph nodes may be enlarged.

**Diagnosis** is by **incisional biopsy** from the edge and from more than one site, because a single sample from the centre may show only granulation tissue. X-ray or CT of the underlying bone and assessment of the inguinal nodes complete staging.

**Treatment** is wide local excision with a clear margin (at least about 2 cm is commonly advised, adjusted to size and depth, and confirmed histologically), reconstruction by skin grafting or flaps, management of involved nodes, and amputation when the tumour invades bone or joints or the limb cannot be salvaged. Marjolin's ulcers tend to be more aggressive than ordinary cutaneous squamous cell carcinoma. The best treatment is prevention: heal burns and chronic wounds, graft them early, and biopsy any change.`,
        },
        {
          title: `Vasculitis and pyoderma gangrenosum`,
          content: `**Vasculitic ulcers** occur in rheumatoid arthritis, systemic lupus erythematosus, polyarteritis nodosa and other systemic vasculitides. They are often multiple, punched out and very painful, may be preceded by palpable purpura or livedo reticularis, and occur in unusual sites such as the calf or dorsum of the foot. Ask about joint pain, rashes, mouth ulcers and kidney disease, and check urinalysis, inflammatory markers and autoantibodies. Treatment is of the underlying disease with immunosuppression in partnership with a physician.

**Pyoderma gangrenosum** is a neutrophilic inflammatory disorder associated with inflammatory bowel disease, inflammatory arthritis and blood disorders, but it is idiopathic in many patients. It begins as a painful pustule or nodule that breaks down rapidly into an ulcer with a **purple, undermined, overhanging edge**. A key clue is **pathergy**: the ulcer enlarges after trauma, including surgical debridement or grafting. It is a diagnosis of exclusion; biopsy is performed mainly to rule out infection, vasculitis and malignancy. Treatment is with systemic corticosteroids (for example, prednisolone in the region of 0.5–1 mg/kg daily) or ciclosporin under specialist guidance, with gentle, non-adherent dressings. Aggressive surgical debridement makes it worse, which is why it is essential not to miss it.`,
        },
        {
          title: `Other atypical causes`,
          content: `- **Calciphylaxis**: extremely painful necrotic ulcers with surrounding purple, net-like patches in patients with end-stage renal disease; high mortality; requires renal and specialist input.
- **Other skin cancers**: basal cell carcinoma (pearly rolled edge), melanoma (including acral lentiginous melanoma of the sole, the commonest melanoma subtype in black Africans) and Kaposi sarcoma (purple nodules and plaques, often with HIV).
- **Pressure ulcers**: heels and malleoli of immobile, elderly or paralysed patients, or under badly padded plaster casts.
- **Lymphoedema**: chronic swelling, thick skin, papillomatosis; ulcers are uncommon but weep lymph.
- **Factitious ulcers**: bizarre shapes, straight edges, sites the patient can reach, failure to heal under occlusive dressings that is followed by rapid healing in a sealed cast.
- **Drug injection**: ulcers at injection sites in the groin or leg in people who inject drugs.
- **Necrobiosis lipoidica**: yellowish atrophic shin plaques in diabetes that can ulcerate.`,
        },
      ],
    },
    {
      title: `Clinical Assessment of a Patient With a Leg Ulcer`,
      content: `A structured history and examination will establish the cause of most leg ulcers before any investigation. In examinations, candidates are judged on whether their assessment is systematic and whether it leads logically to a diagnosis and a plan.`,
      subsections: [
        {
          title: `History`,
          content: `Ask about the **ulcer**: when and how it began (trauma, a blister, a lump, spontaneously), how it has changed, previous episodes, pain (character, timing, relation to posture), discharge and odour, and treatments tried, including traditional and over-the-counter remedies.

Ask about the **cause**:

- Venous: varicose veins, leg swelling, previous deep vein thrombosis, leg fracture or surgery, pregnancies, occupation.
- Arterial: claudication distance, rest pain, smoking, diabetes, hypertension, stroke or heart disease.
- Neuropathic: numbness, burning feet, previous foot ulcers or amputations.
- Haematological: sickle cell disease, previous transfusions, painful crises.
- Inflammatory: joint pains, rashes, bowel symptoms.
- Infective and exposure: residence near rivers or swamps (Buruli), walking barefoot, HIV risk.

Ask about **general health**: diabetes control, renal and cardiac disease, nutrition and weight loss, medications (steroids, hydroxycarbamide, anticoagulants), allergies to dressings or antibiotics, mobility, and social support, including who will change dressings and whether the patient can afford them.`,
        },
        {
          title: `Examining the ulcer`,
          content: `Describe the ulcer systematically:

1. **Site** and number.
2. **Size**: measure the longest length and the widest width at right angles; photograph with a ruler and consent.
3. **Shape**: round, oval, irregular, serpiginous.
4. **Edge**: sloping (healing, venous), punched out (arterial, neuropathic, vasculitic, syphilitic), undermined (tuberculosis, Buruli, pyoderma gangrenosum), rolled (basal cell carcinoma), everted (squamous cell carcinoma).
5. **Base or floor**: granulation, slough, necrosis, exposed tendon or bone.
6. **Depth**: measured in millimetres, and whether it reaches deep structures.
7. **Discharge**: serous, purulent, bloody, odour.
8. **Surrounding skin**: colour, temperature, induration, cellulitis, pigmentation, eczema, scarring, callus.
9. **Regional lymph nodes**: inguinal and popliteal nodes, for infection or malignancy.

Then examine the **whole limb and the patient**: varicose veins (standing), oedema, ankle mobility, pulses at every level, capillary refill, Buerger's test, sensation (monofilament and vibration), foot deformity, the other leg, and a general examination including blood pressure, anaemia, jaundice, joints and signs of systemic disease.`,
        },
        {
          title: `Distinguishing the common types`,
          content: `| Feature | Venous | Arterial | Neuropathic | Sickle cell |
|---|---|---|---|---|
| Typical site | Gaiter area, medial malleolus | Toes, heel, lateral malleolus, shin | Plantar forefoot, pressure points | Medial or lateral malleolus |
| Edge | Sloping | Punched out | Punched out with callus | Variable, often punched out |
| Base | Granulation or slough | Pale, necrotic, deep | Pink, may be deep | Slough, slow granulation |
| Pain | Mild, eased by elevation | Severe, worse on elevation | Painless | Often severe |
| Surrounding skin | Pigmentation, eczema, lipodermatosclerosis | Cold, shiny, hairless | Callus, dry warm skin | Hyperpigmented, scarred |
| Pulses | Present | Reduced or absent | Present unless ischaemic | Present |
| Typical patient | Middle-aged or older, often female, obese | Older smoker, diabetic | Diabetic, leprosy | Adolescent or young adult with HbSS |`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations answer four questions: Is the arterial supply adequate? What is the underlying cause? Is there infection or osteomyelitis? Is the patient fit to heal? Order tests to answer these questions, not by routine.`,
      subsections: [
        {
          title: `Ankle–brachial pressure index`,
          content: `The ABI is the ratio of the systolic pressure at the ankle to that in the arm and is mandatory before compression in every patient with a leg ulcer.

**Technique**:

1. Rest the patient lying flat for about 10 minutes.
2. Place a correctly sized cuff on the upper arm and, using a handheld Doppler probe over the brachial artery, inflate until the signal disappears; deflate slowly and record the pressure at which it returns. Repeat on the other arm and use the higher of the two brachial pressures.
3. Place the cuff just above the ankle (covering the ulcer with a clean film if necessary) and measure the pressure at the dorsalis pedis and posterior tibial arteries with the Doppler.
4. For each leg, divide the higher ankle pressure by the higher brachial pressure.

**Interpretation**:

| ABI | Meaning |
|---|---|
| Above about 1.3–1.4 | Incompressible, calcified vessels; result unreliable |
| 1.0 to about 1.3–1.4 | Normal |
| 0.91–0.99 | Borderline |
| 0.5–0.89 | Peripheral arterial disease, mild to moderate |
| Below 0.5 | Severe arterial disease; often rest pain or tissue loss |

The upper limit of normal differs between sources: the American Heart Association statement uses 1.40, while many leg ulcer guidelines treat values above about 1.3 as suspect. An ABI of 0.90 or below is the standard diagnostic threshold for peripheral arterial disease.

**Pitfalls**: calcified arteries in diabetes, chronic kidney disease and old age give falsely high or normal values; oedema and pain make measurement difficult; and a palpable pulse is not a substitute. When the ABI is unreliable, measure **toe pressures** (a toe–brachial index below about 0.7 is abnormal, and a toe pressure below about 30 mmHg suggests impaired healing), examine the **Doppler waveform** (a triphasic signal is reassuring; monophasic is abnormal) or use transcutaneous oxygen measurement where available.`,
        },
        {
          title: `Imaging`,
          content: `- **Venous duplex ultrasound** is the investigation of choice for venous disease. It maps reflux (usually defined as reverse flow of more than 0.5 seconds in superficial veins) in the superficial, deep and perforating veins, shows obstruction from previous thrombosis, and identifies patients who will benefit from superficial venous intervention.
- **Arterial duplex ultrasound** locates and grades arterial stenoses and occlusions.
- **CT angiography or MR angiography** maps arterial disease when revascularisation is being planned; catheter angiography is used when the procedure is endovascular. Check renal function before iodinated contrast, especially in diabetes.
- **Plain X-ray** of the foot or leg looks for osteomyelitis (periosteal reaction, bone destruction, which may take 2–3 weeks to appear), gas in the soft tissues, foreign bodies, vascular calcification and Charcot changes.
- **MRI** is the most sensitive imaging test for osteomyelitis and deep abscesses where available.`,
        },
        {
          title: `Laboratory tests and microbiology`,
          content: `| Test | Why |
|---|---|
| Full blood count | Anaemia (impairs healing), raised white cell count (infection), polycythaemia |
| ESR and C-reactive protein | Infection, osteomyelitis (a very high ESR supports it), vasculitis |
| Blood glucose and HbA1c | Undiagnosed or poorly controlled diabetes |
| Urea, creatinine and electrolytes | Renal disease, before contrast and drugs |
| Serum albumin | Nutrition and protein loss |
| Haemoglobin genotype or electrophoresis | Sickle cell disease in any young patient with a malleolar ulcer |
| Lipid profile | Arterial disease risk |
| HIV and syphilis serology | Where clinically indicated, with counselling and consent |
| Autoantibodies, rheumatoid factor, complement, urinalysis | Suspected vasculitis or connective tissue disease |
| PCR for IS2404 | Suspected Buruli ulcer |

**Wound swabs** are often misused. Every chronic ulcer is colonised by bacteria, so a positive swab from a clean-looking ulcer means nothing and should not trigger antibiotics. Take samples only when there are clinical signs of infection, and prefer deep tissue obtained after cleaning and debridement (or bone in suspected osteomyelitis) to a surface swab. Blood cultures are taken in any patient with systemic signs.

**Biopsy** (incisional or punch, from the edge, including normal skin and ulcer base, often from more than one site) is indicated for atypical ulcers and for those failing to heal despite appropriate treatment. Send tissue for histology and, when infection is suspected, for microbiology including mycobacterial and fungal culture.`,
        },
      ],
    },
    {
      title: `Principles of Local Wound Care`,
      content: `Local wound care is necessary but never sufficient. Its purpose is to create the conditions in which the treated limb can heal: a clean, moist, warm, protected wound free of dead tissue and controlled for infection. Before discussing the details, it helps to see the whole pathway.`,
      subsections: [
        {
          title: `A step-by-step management algorithm`,
          content: `1. **Resuscitate and triage**: identify the emergency (spreading cellulitis, necrotising infection, wet gangrene, sepsis, acute limb ischaemia, bleeding, suspected malignancy) and act on it the same day.
2. **Diagnose the cause** by history and examination.
3. **Assess the arterial supply** objectively (ABI, toe pressures or waveforms) in every patient.
4. **Investigate** for the cause, infection and fitness to heal.
5. **Treat the cause**: compression and venous intervention for venous disease; revascularisation for ischaemia; offloading for neuropathic ulcers; specific therapy for sickle cell disease, Buruli ulcer, vasculitis or pyoderma; excision for malignancy.
6. **Optimise the patient**: glucose, nutrition, anaemia, smoking, oedema, pain, mobility.
7. **Prepare the wound bed** using TIME and choose an appropriate dressing.
8. **Measure progress**: record size every 2–4 weeks. A venous ulcer that has not reduced in area by about 40% after 4 weeks of good care is unlikely to heal quickly, and the diagnosis and treatment should be reviewed.
9. **Close the wound** surgically when the bed is ready and the cause is controlled (skin graft, flap).
10. **Prevent recurrence**: lifelong compression for venous disease, footwear and education for diabetes, risk factor control for arterial disease.`,
        },
        {
          title: `Wound bed preparation: the TIME framework`,
          content: `TIME is a practical checklist for removing barriers to healing in the wound itself.

| Letter | Problem | Action |
|---|---|---|
| T: Tissue | Non-viable tissue (slough, necrosis) | Debridement: sharp, surgical, autolytic, enzymatic, mechanical or larval |
| I: Infection or inflammation | Bacterial burden, biofilm, cellulitis | Cleansing, debridement, topical antiseptics for local infection, systemic antibiotics for spreading infection |
| M: Moisture | Too wet (maceration) or too dry (desiccation) | Absorbent dressings and compression for exudate; hydrating dressings for dry wounds |
| E: Edge | Edge not advancing, undermined or rolled | Reassess cause, debride edge, consider biopsy, adjuncts, grafting |

**Debridement** methods differ in speed and selectivity. Sharp debridement with a scalpel, curette or scissors at the bedside removes loose slough and dead tissue quickly and is within the skills of a trained house officer for superficial tissue; extensive or deep debridement, and debridement of any ischaemic limb, belongs in theatre under senior supervision. **Never sharply debride dry, stable black eschar on an ischaemic foot** until the perfusion has been assessed and, if possible, improved: removing it creates a larger wound that cannot heal. Autolytic debridement with hydrogels or occlusive dressings is slower and gentle. Larval (maggot) therapy and enzymatic agents are used in some centres.`,
        },
        {
          title: `Choosing a dressing`,
          content: `No single dressing has been shown to be best for venous ulcers; Cochrane reviews have not shown clear differences in healing between most modern dressings beneath compression. Choose a dressing to suit the wound, the patient's comfort and what is affordable and available.

| Wound state | Suitable dressings |
|---|---|
| Dry, sloughy | Hydrogel, hydrocolloid (autolytic debridement) |
| Moderate exudate | Foam, hydrocolloid |
| Heavy exudate | Alginate, hydrofibre, foam, absorbent pads; treat the oedema with compression |
| Locally infected or heavily colonised | Silver, iodine (cadexomer or povidone) or medical-grade honey dressings, used for a limited period |
| Clean, granulating, fragile | Low-adherent contact layer (paraffin gauze, silicone mesh) |
| Malodorous | Charcoal dressings, metronidazole gel, treat infection |

Cleanse with clean tap water or normal saline; routine use of cytotoxic antiseptics such as hydrogen peroxide or strong hypochlorite on a clean granulating ulcer harms new tissue. Protect the surrounding skin with emollients or barrier creams, and treat venous eczema with a short course of topical corticosteroid. Patients with leg ulcers often become sensitised to topical antibiotics, lanolin and fragrances; avoid topical antibiotic creams and suspect contact dermatitis if the surrounding skin becomes red and itchy after a new product.`,
        },
        {
          title: `Infection, pain and adjuncts`,
          content: `**Infection** is a clinical diagnosis: increasing pain, spreading erythema, warmth, swelling, purulent discharge, new odour, friable granulation, breakdown of the wound and, in severe cases, fever and systemic signs. Cellulitis around a leg ulcer is usually streptococcal or staphylococcal; treat with flucloxacillin (or a local equivalent according to sensitivities and the hospital antibiotic policy), with clindamycin or a macrolide for penicillin allergy. Diabetic foot infections are often polymicrobial and need broader cover with anaerobic activity when severe. Rapidly spreading pain out of proportion to the signs, skin necrosis, crepitus or systemic toxicity suggests **necrotising soft tissue infection**, which needs emergency surgical debridement.

**Pain** is often under-treated. Use regular paracetamol and, where suitable, NSAIDs (with caution in renal disease and the elderly) or opioids; give analgesia before dressing changes. Pain that suddenly worsens should prompt a search for infection or ischaemia.

**Adjuncts**: **pentoxifylline 400 mg orally three times daily** improves venous ulcer healing when added to compression, according to a Cochrane review, and is a useful option when compression alone has not worked or cannot be tolerated. Negative pressure wound therapy can help prepare large wounds for grafting and secure grafts. Systemic antibiotics do not speed the healing of uninfected ulcers.`,
        },
      ],
    },
    {
      title: `Compression Therapy for Venous Ulcers`,
      content: `Compression is the cornerstone of venous ulcer treatment. Applied correctly, it reduces venous pressure and oedema, narrows dilated veins so that some valves work again, improves the calf pump, reduces inflammation and exudate, and speeds healing. Cochrane reviews show that compression heals venous ulcers faster than no compression and that multi-component systems containing an elastic element work better than single-component systems. Compression is useless if it is not worn, so comfort, education and adherence are as important as the choice of bandage.`,
      subsections: [
        {
          title: `The physics of compression`,
          content: `The pressure under a bandage is described by Laplace's law: pressure rises with the tension in the bandage and the number of layers, and falls as the radius of the limb increases. This has practical consequences:

- A bandage applied at constant tension produces **graduated compression**, highest at the narrow ankle and lower at the wider calf, which is exactly what is wanted.
- Bony prominences and sharp tendons (the shin, the malleoli, the Achilles tendon) have a small radius and receive dangerously high pressure unless padded.
- A thin ankle needs padding to make it more cylindrical; the "inverted champagne bottle" leg must be reshaped with padding before compression.
- The target for a venous ulcer is about **40 mmHg at the ankle**, falling towards the knee.

Bandages are **elastic** (long-stretch, which maintain pressure at rest and during exercise) or **inelastic** (short-stretch, such as the zinc paste Unna boot, which give low pressure at rest but high pressure peaks when the calf contracts against them during walking, a very efficient pump-assisting effect). Short-stretch systems are often better tolerated in mixed disease and in patients who sit a lot.`,
        },
        {
          title: `Choosing and applying compression`,
          content: `Options include four-layer bandaging (padding, crepe, light elastic and cohesive layers), two-layer systems, short-stretch bandages, compression hosiery kits for ulcers, adjustable Velcro wrap devices, and the Unna boot. All reasonable systems that deliver about 40 mmHg work if applied well.

**Before applying**: confirm the ABI, check sensation, treat any acute cellulitis first if the leg is too tender, and measure the ankle circumference.

**Applying a multilayer bandage**:

1. Position the foot at a right angle to the leg (dorsiflexed) so that the bandage does not crease at the ankle.
2. Apply the dressing to the ulcer and protect the surrounding skin.
3. Apply orthopaedic wool from the base of the toes to just below the knee, padding the shin and malleoli.
4. Apply each layer from the base of the toes, including the heel, spiralling up to two fingers' breadth below the knee at a consistent tension and overlap as recommended by the manufacturer.
5. Check that the toes remain pink and warm.

**Warn the patient** to remove the bandage and seek help if the toes become numb, blue, cold or painful, or if new severe pain develops. Bandages are usually changed once or twice weekly, more often if exudate soaks through.`,
        },
        {
          title: `Contraindications and cautions`,
          content: `| Situation | Approach |
|---|---|
| ABI below 0.5, or rest pain or gangrene | No compression; urgent vascular referral |
| ABI 0.5 to below 0.8 | Reduced compression only (for example about 20–30 mmHg or short-stretch), with specialist supervision and close review |
| ABI above about 1.3 or diabetes with calcified arteries | Assess with toe pressures or waveforms before deciding |
| Severe peripheral neuropathy | Caution: the patient cannot feel bandage damage; pad well and check often |
| Uncontrolled heart failure | Caution: shifting fluid centrally may precipitate pulmonary oedema; treat failure first |
| Acute, painful cellulitis | Treat infection; light compression as tolerated, increasing as it settles |
| Acute deep vein thrombosis | Anticoagulate; compression can be used once treatment is established, for symptom relief |
| Allergy to bandage components | Use alternative materials |

Compression that is too tight, unpadded or applied over arterial disease causes pressure necrosis over the shin, the malleoli and the dorsum of the foot, and has led to amputation. This is why measuring the ABI is non-negotiable.`,
        },
      ],
    },
    {
      title: `Surgical and Procedural Management`,
      content: `Surgery has four roles in leg ulcer care: to remove dead and infected tissue, to close the wound, to correct the underlying vascular problem, and, when the limb cannot be saved, to remove it in a way that leaves the patient as functional as possible. Each role requires that the patient be optimised first: blood glucose controlled, anaemia corrected, nutrition improved and infection controlled.`,
      subsections: [
        {
          title: `Debridement and drainage in theatre`,
          content: `Formal surgical debridement is indicated for extensive necrosis, abscesses, necrotising infection, wet gangrene, and infected bone. The principles are:

- Adequate anaesthesia, tourniquet only if the limb is well perfused and the surgeon wants a bloodless field for anatomy (avoid in ischaemic limbs).
- Excise all dead and infected tissue back to bleeding, healthy tissue, opening all pockets and tendon sheaths along which pus tracks; in the diabetic foot, incisions follow the compartments of the foot.
- Send deep tissue and bone for microbiology and histology.
- Leave the wound open, pack loosely or apply negative pressure, and plan a second look within 24–48 hours for severe infection.
- Do not close a contaminated wound primarily.`,
        },
        {
          title: `Skin grafting and flaps`,
          content: `A clean, granulating ulcer whose cause has been controlled can be closed by **split-thickness skin grafting**. Grafting shortens healing time considerably, especially for large ulcers, and relieves pain, but it does not remove the cause: a grafted venous ulcer will break down again without compression and treatment of reflux.

**Requirements for graft take**: a well-vascularised bed of healthy, flat, red granulation tissue (or a freshly debrided bleeding surface), control of oedema, a low bacterial load (beta-haemolytic streptococci in particular cause graft loss and should be cleared before grafting), and immobilisation of the graft against the bed to prevent shear and collection of fluid beneath it.

**Technique**: the graft is harvested from the thigh with a dermatome or Humby knife, often **meshed** so that it expands, covers more area and lets exudate escape. It is fixed with sutures, staples or skin glue, covered with a non-adherent layer and a bolster or negative pressure dressing, and the leg is elevated and rested for the first few days before compression is reapplied. **Pinch grafts** (small islands of skin) are a simple outpatient alternative. Exposed tendon without paratenon, bone without periosteum or joints usually need a **flap** (local, pedicled or free), which requires plastic surgical expertise. Cultured skin substitutes and bioengineered skin exist but are rarely available or affordable.`,
        },
        {
          title: `Treatment of superficial venous reflux`,
          content: `Two landmark British trials changed the role of venous surgery in ulcer care:

- **ESCHAR** (2004) randomised patients with venous ulcers and superficial reflux to compression alone or compression plus superficial venous surgery. Healing at 24 weeks was similar in both groups, but the 12-month ulcer recurrence rate was much lower after surgery (about 12% compared with 28%).
- **EVRA** (2018) compared compression with early endovenous ablation of superficial reflux (within 2 weeks of randomisation) against compression with ablation deferred until healing. Early ablation produced **faster healing** and more ulcer-free time in the first year, and longer follow-up confirmed the healing benefit and found early ablation to be cost-effective.

Current guidelines therefore recommend that every patient with a venous ulcer have duplex scanning and be considered for **early treatment of superficial reflux**. Options include endovenous thermal ablation (laser or radiofrequency) of the saphenous vein under local anaesthesia, ultrasound-guided foam sclerotherapy (cheap, suitable for frail patients and for veins beneath ulcers), and traditional open surgery (saphenofemoral or saphenopopliteal ligation and stripping of the great saphenous vein, with avulsions), which remains the practical choice in many Nigerian hospitals. Incompetent perforators may be treated in selected patients. Deep venous obstruction (for example iliac vein stenosis) can be stented in specialist centres.`,
        },
        {
          title: `Revascularisation and amputation`,
          content: `Patients with arterial ulcers or CLTI need assessment by a vascular surgeon for **revascularisation**: endovascular angioplasty with or without stenting, or open bypass using vein (ideally the great saphenous vein) or prosthetic graft. The choice depends on the anatomy of the disease, the availability of vein, the patient's fitness and local expertise. Without restoring inflow, an ischaemic ulcer will not heal and surgical wounds made in the foot will break down. Best medical therapy (stopping smoking, antiplatelet therapy, a statin, and control of blood pressure and diabetes) is required for all patients with peripheral arterial disease.

**Amputation** is indicated for unreconstructable ischaemia with uncontrollable pain or extensive tissue loss, life-threatening infection that cannot be controlled by debridement (for example wet gangrene of the foot with sepsis), malignancy invading bone or joints, and a non-functional, painful limb. Minor amputations (toe, ray, transmetatarsal) preserve walking and should be chosen when perfusion allows healing. Major amputation is performed at the most distal level that will heal; a below-knee amputation preserves the knee and greatly improves the chance of walking with a prosthesis. In severe sepsis, a **guillotine amputation** followed by formal revision after the infection settles is safer than a definitive amputation through infected tissue. Amputation should be presented to the patient and family honestly, as a treatment that can save life and restore mobility, with early involvement of physiotherapy and prosthetic services.`,
        },
      ],
    },
    {
      title: `Complications, Prognosis, Special Groups and Limited Resources`,
      content: `Chronic ulcers carry complications of their own, have a high rate of recurrence, and need adapting to the patient and the setting. This final section brings these together.`,
      subsections: [
        {
          title: `Complications and their management`,
          content: `| Complication | Recognition | Management |
|---|---|---|
| Cellulitis | Spreading erythema, warmth, pain, fever | Antibiotics, elevation, mark the edge, review in 24–48 hours |
| Necrotising soft tissue infection | Pain out of proportion, skin necrosis, crepitus, toxicity | Resuscitation, broad-spectrum antibiotics, emergency debridement |
| Osteomyelitis | Probe-to-bone, exposed bone, high ESR, X-ray or MRI changes | Bone biopsy and culture, prolonged antibiotics, resection of infected bone |
| Sepsis | Fever or hypothermia, tachycardia, hypotension, confusion | Sepsis bundle, source control by debridement or amputation |
| Bleeding | From varicose veins or eroded vessels | Elevate, direct pressure; treat underlying varicose vein |
| Malignant change | Change in behaviour, rolled or everted edge | Biopsy, wide excision, nodal assessment |
| Contact dermatitis and eczema | Itchy, red surrounding skin after topical agents | Stop the agent, emollient, topical corticosteroid |
| Contracture and equinus ankle | Fixed ankle, reduced calf pump | Physiotherapy, splinting, early grafting |
| Anaemia, hypoalbuminaemia | Chronic losses and inflammation | Nutrition, iron, treat the cause |
| Social and psychological harm | Isolation, depression, loss of work | Support, counselling, odour control |

A bleeding varicose vein over an ulcer can cause life-threatening haemorrhage in an elderly patient living alone. First aid is lying down, elevating the leg high and applying firm direct pressure; it is then treated definitively.`,
        },
        {
          title: `Prognosis and prevention of recurrence`,
          content: `With good compression, a majority of venous ulcers heal within months, but large ulcers, those present for longer, those with deep venous disease or arterial impairment, and those in immobile patients heal more slowly. The great problem is **recurrence**, which is high for venous ulcers in all published series. Recurrence is reduced by:

- **Lifelong compression hosiery** after healing (class 2 or 3 stockings, as tolerated), replaced every 3–6 months as they lose elasticity. Pressure classes differ between national standards (a British class 2 stocking gives about 18–24 mmHg, a European class 2 about 23–32 mmHg), so prescribe by the ankle pressure in mmHg where possible; the stronger the stocking the patient will actually wear, the better.
- **Correction of superficial venous reflux**, as shown by ESCHAR and EVRA.
- Weight loss, regular walking, ankle exercises and elevation of the legs when sitting.
- Skin care with emollients and prompt treatment of minor injuries.
- Regular follow-up, and a clear plan for what the patient should do if the skin breaks down.

For diabetic foot ulcers, recurrence is also common; prevention depends on daily foot inspection, appropriate footwear and insoles, regular care of callus and nails by a trained professional, never walking barefoot, and control of risk factors. For arterial ulcers, the long-term outlook is determined by cardiovascular disease, and secondary prevention reduces both limb loss and deaths from heart attack and stroke.`,
        },
        {
          title: `Children, the elderly and pregnancy`,
          content: `**Children**: chronic leg ulcers in children are uncommon and almost never venous. Think of trauma and burns, sickle cell disease (adolescents), Buruli ulcer, tropical phagedenic ulcer and other infections, pressure ulcers in children with spina bifida or cerebral palsy, and rare vascular malformations. Doses must be weight based, and contracture prevention is essential.

**The elderly**: mixed aetiology is common, the ABI is often unreliable because of calcified vessels, skin is thin and easily injured by tape and bandages, nutrition is often poor, and cognitive impairment, frailty and immobility make adherence difficult. Pressure ulcers on the heels develop rapidly in immobile elderly patients on the ward and should be prevented by heel offloading and regular skin checks.

**Pregnancy**: pregnancy causes or worsens varicose veins and oedema through raised venous pressure and hormonal effects, and it increases the risk of deep vein thrombosis, which can lead to post-thrombotic ulceration later. Compression hosiery is safe in pregnancy. Avoid drugs that are contraindicated in pregnancy (for example tetracyclines, and warfarin, which is teratogenic in the first trimester and generally avoided throughout pregnancy); low molecular weight heparin is the anticoagulant of choice for thrombosis. Venous intervention is generally deferred until after delivery.`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `Many patients in Nigeria pay for their own care, and dressing costs, transport and time off work determine what actually happens. Good care can still be delivered by focusing on the high-value steps:

- **Always establish the arterial status.** A handheld Doppler and a manual sphygmomanometer are inexpensive and make ABI measurement possible in almost any clinic. Where no Doppler is available, do not apply high compression to a leg without clearly palpable foot pulses; refer or use only light support.
- **Compression need not be expensive.** A carefully applied crepe bandage gives only low pressure, but well-applied short-stretch bandages and locally prepared zinc paste (Unna boot) bandages are affordable and effective. Teach a family member to apply them.
- **Simple dressings work.** Saline or clean water cleansing, paraffin gauze, absorbent pads and, for infected or sloughy wounds, honey or povidone-iodine are inexpensive. Expensive dressings do not compensate for untreated venous hypertension.
- **Educate against harmful remedies.** Ask directly about herbal pastes, caustic powders and repeated cycles of unprescribed antibiotics, and explain why they delay healing.
- **Biopsy chronic ulcers.** A biopsy is cheaper than a missed Marjolin's ulcer found after it has invaded bone.
- **Check the genotype and glucose.** Sickle cell disease and undiagnosed diabetes are common, cheap to test for and change management.
- **Graft early.** Prolonged dressing of a large clean ulcer costs more and achieves less than a split-thickness skin graft once the cause is controlled.
- **Refer appropriately** to vascular, plastic and diabetic foot services, and to national Buruli ulcer programmes where they exist.`,
        },
      ],
    },
  ],

  keyPoints: [
    `A leg ulcer is a break in the skin below the knee that has not healed in 6 weeks; it is a sign of an underlying disease, not a diagnosis in itself`,
    `Venous disease causes most leg ulcers in Western populations, but in Nigeria diabetic, traumatic, sickle cell, infective and malignant ulcers form a larger share`,
    `Sustained ambulatory venous hypertension, from reflux, obstruction or calf pump failure, is the final common pathway of all venous ulceration`,
    `Venous ulcers are shallow, wet, gaiter-area ulcers with pigmentation and lipodermatosclerosis; arterial ulcers are small, deep, painful, punched-out ulcers on a cold pulseless foot`,
    `The ankle–brachial pressure index must be measured before compression; below 0.5 contraindicates compression, and a high value in diabetes may be falsely reassuring`,
    `Compression of about 40 mmHg at the ankle is the cornerstone of venous ulcer healing; badly applied compression on an ischaemic leg causes necrosis`,
    `Early treatment of superficial venous reflux speeds healing (EVRA) and reduces recurrence (ESCHAR), so every venous ulcer patient should have a duplex scan`,
    `Diabetic foot ulcers need offloading, treatment of infection, assessment of ischaemia, local care and control of diabetes; spreading infection is a surgical emergency`,
    `Consider sickle cell disease in any adolescent or young adult with a malleolar ulcer, and Buruli ulcer in a child with a painless ulcer with undermined edges`,
    `Biopsy any atypical ulcer or one that fails to improve after about 12 weeks of correct treatment; Marjolin's ulcer is an important cause of skin cancer in Africa`,
    `TIME (tissue, infection or inflammation, moisture, edge) is a practical framework for wound bed preparation; no single dressing is superior`,
    `Prevention of recurrence (lifelong hosiery, correction of reflux, footwear and education) is as important as healing the first ulcer`,
  ],

  examTips: [
    `When asked to "describe an ulcer", go in order: site, size, shape, edge, base, depth, discharge, surrounding skin and regional lymph nodes, then examine the limb and the patient`,
    `Always say you would measure the ABI before compressing, give the cut-offs (0.8 and 0.5) and mention the pitfall of calcified arteries in diabetes and renal failure`,
    `Know the clinical (C) classes of CEAP: C5 is a healed ulcer and C6 an active ulcer, and C4 is divided into a, b and c`,
    `Link the type of ulcer edge to its cause: sloping (venous, healing), punched out (arterial, neuropathic, syphilis), undermined (tuberculosis, Buruli, pyoderma), rolled (basal cell carcinoma), everted (squamous cell carcinoma)`,
    `Be able to define Marjolin's ulcer, state that it is usually a squamous cell carcinoma, and describe the need for biopsy from the edge at more than one site`,
    `Quote the landmark venous trials by name and result: ESCHAR (surgery reduced recurrence) and EVRA (early ablation sped healing)`,
    `In the diabetic foot, list the Wagner grades and explain why the University of Texas or WIfI systems are more useful for predicting amputation`,
  ],

  clinicalPearls: [
    `Severe pain in a supposed venous ulcer is a warning: look for infection, atrophie blanche, arterial disease, vasculitis or pyoderma gangrenosum`,
    `A diabetic patient with a "normal" ABI of 1.4 and a non-healing toe ulcer has calcified arteries until proven otherwise; measure toe pressures or look at the Doppler waveform`,
    `If an ulcer enlarges after you debride it, stop and think of pyoderma gangrenosum before taking the patient back to theatre`,
    `A long-standing ulcer that starts to bleed, smell worse or grow is malignant until a biopsy says otherwise`,
    `In the neuropathic foot, the size of the hole on the surface tells you little; pare the callus and probe the base, because an abscess or bone may lie beneath`,
    `Leave dry black eschar on an ischaemic toe alone until perfusion has been assessed; wet gangrene with sepsis, in contrast, needs urgent drainage or amputation`,
    `A grafted venous ulcer still needs compression and treatment of reflux, or it will break down within months`,
    `Ask every young patient with a malleolar ulcer about their genotype, and every patient with a chronic ulcer what has been applied to it at home`,
  ],

  commonMistakes: [
    `Applying compression bandages without measuring the ABI, or relying on palpable pulses alone`,
    `Treating a colonised but clinically uninfected ulcer with repeated courses of antibiotics on the basis of a surface swab`,
    `Continuing dressings for months without identifying and treating the underlying cause, or without measuring whether the ulcer is getting smaller`,
    `Failing to biopsy a non-healing or atypical ulcer, so that a Marjolin's ulcer or other malignancy is diagnosed late`,
    `Sharply debriding dry gangrene or eschar on an ischaemic foot before revascularisation has been considered`,
    `Discharging a patient with a healed venous ulcer without a plan for lifelong compression and assessment of venous reflux`,
    `Allowing a diabetic patient with a plantar ulcer to continue walking on it without offloading`,
    `Using topical antibiotic creams and multiple sensitising products, causing contact dermatitis around the ulcer`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Lurie F, Passman M, Meisner M, et al. The 2020 update of the CEAP classification system and reporting standards. J Vasc Surg Venous Lymphat Disord. 2020;8:342–352.`,
    `O'Donnell TF Jr, Passman MA, Marston WA, et al. Management of venous leg ulcers: clinical practice guidelines of the Society for Vascular Surgery and the American Venous Forum. J Vasc Surg. 2014;60(2 Suppl):3S–59S.`,
    `Scottish Intercollegiate Guidelines Network. Management of chronic venous leg ulcers (SIGN 120). Edinburgh: SIGN; 2010.`,
    `Barwell JR, Davies CE, Deacon J, et al. Comparison of surgery and compression with compression alone in chronic venous ulceration (ESCHAR study): randomised controlled trial. Lancet. 2004;363:1854–1859.`,
    `Gohel MS, Heatley F, Liu X, et al. A randomized trial of early endovenous ablation in venous ulceration (EVRA). N Engl J Med. 2018;378:2105–2114.`,
    `Conte MS, Bradbury AW, Kolh P, et al. Global vascular guidelines on the management of chronic limb-threatening ischemia. J Vasc Surg. 2019;69(6S):3S–125S.`,
    `Mills JL Sr, Conte MS, Armstrong DG, et al. The Society for Vascular Surgery Lower Extremity Threatened Limb Classification System: risk stratification based on Wound, Ischemia, and foot Infection (WIfI). J Vasc Surg. 2014;59:220–234.`,
    `Schaper NC, van Netten JJ, Apelqvist J, et al. Practical guidelines on the prevention and management of diabetes-related foot disease (IWGDF 2023 update). Diabetes Metab Res Rev. 2024;40:e3657.`,
    `Aboyans V, Criqui MH, Abraham P, et al. Measurement and interpretation of the ankle-brachial index: a scientific statement from the American Heart Association. Circulation. 2012;126:2890–2909.`,
    `Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11(Suppl 1):S1–S28.`,
    `O'Meara S, Cullum N, Nelson EA, Dumville JC. Compression for venous leg ulcers. Cochrane Database Syst Rev. 2012;(11):CD000265.`,
    `Jull AB, Arroll B, Parag V, Waters J. Pentoxifylline for treating venous leg ulcers. Cochrane Database Syst Rev. 2012;(12):CD001733.`,
    `Minniti CP, Kato GJ. Critical reviews: how we treat sickle cell patients with leg ulcers. Am J Hematol. 2016;91:22–30.`,
    `World Health Organization. Treatment of Mycobacterium ulcerans disease (Buruli ulcer): guidance for health workers. Geneva: WHO; 2012.`,
    `Phillips RO, Robert J, Abass KM, et al. Rifampicin and clarithromycin (extended release) versus rifampicin and streptomycin for limited Buruli ulcer lesions: a randomised, open-label, non-inferiority phase 3 trial. Lancet. 2020;395:1259–1267.`,
    `Wagner FW Jr. The dysvascular foot: a system for diagnosis and treatment. Foot Ankle. 1981;2:64–122.`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A 62-year-old woman has a shallow, sloughy ulcer above the right medial malleolus for 5 months. There is brown pigmentation and woody induration of the lower leg, and pedal pulses are difficult to feel because of oedema. The nurse wants to start four-layer compression today. What should be done first?`,
      options: [
        `Take a surface swab and start oral antibiotics`,
        `Arrange a venous duplex scan before any treatment`,
        `Measure the ankle–brachial pressure index with a handheld Doppler`,
        `Apply light crepe bandaging until the oedema settles`,
        `Book a split-thickness skin graft`,
      ],
      correctAnswer: 2,
      explanation: `Compression is the cornerstone of venous ulcer treatment, but it must not be applied until arterial disease has been excluded objectively, and pulses obscured by oedema are unreliable. The ABI is quick and decides whether full, reduced or no compression is safe. Duplex scanning is needed later to plan venous intervention but does not decide compression safety. A swab without signs of infection is unhelpful, crepe gives inadequate pressure, and grafting is premature.`,
    },
    {
      id: `q2`,
      question: `A 70-year-old smoker has a 2 cm deep, punched-out ulcer over the left lateral malleolus with a pale base. He sleeps sitting in a chair because his foot hurts at night. His left ABI is 0.42, measured by the ward nurse. What is the most appropriate management?`,
      options: [
        `Urgent referral for vascular assessment with a view to revascularisation`,
        `Four-layer compression bandaging changed weekly`,
        `Reduced compression with a short-stretch bandage`,
        `Sharp debridement of the ulcer base at the bedside`,
        `Split-thickness skin grafting once the base granulates`,
      ],
      correctAnswer: 0,
      explanation: `Rest pain, a punched-out ulcer and an ABI below 0.5 indicate chronic limb-threatening ischaemia. The ulcer will not heal without restoring inflow, so urgent vascular referral is required, together with best medical therapy. Any compression, including reduced short-stretch compression, is contraindicated at this ABI and can cause necrosis. Aggressive sharp debridement of an ischaemic ulcer enlarges the wound, and a graft will not take on a poorly perfused bed.`,
    },
    {
      id: `q3`,
      question: `A 55-year-old man with type 2 diabetes has a painless ulcer under the head of the right first metatarsal surrounded by thick callus. The foot is warm with bounding pulses, and he cannot feel a 10 g monofilament. A sterile probe touches hard, gritty tissue in the base. What is the most likely complication present?`,
      options: [
        `Charcot neuroarthropathy of the midfoot`,
        `Critical limb ischaemia`,
        `Necrotising fasciitis`,
        `Marjolin's ulcer`,
        `Osteomyelitis of the first metatarsal head`,
      ],
      correctAnswer: 4,
      explanation: `A positive probe-to-bone test in a diabetic foot ulcer strongly suggests osteomyelitis, and should be followed by an X-ray, inflammatory markers and ideally bone culture. Charcot foot presents as a warm, swollen, deformed midfoot rather than gritty bone in a forefoot ulcer. Warm skin and bounding pulses argue against critical ischaemia. There are no features of necrotising infection such as rapid spread or toxicity, and nothing suggests malignant change.`,
    },
    {
      id: `q4`,
      question: `A 17-year-old boy has had a very painful ulcer above the left lateral malleolus for 8 months. It has a sloughy base and surrounding hyperpigmentation. He has had several hospital admissions for "body pains" since childhood, and his conjunctivae are pale and slightly yellow. Which investigation is most likely to reveal the cause?`,
      options: [
        `Venous duplex ultrasound of the left leg`,
        `Haemoglobin electrophoresis or genotype`,
        `Polymerase chain reaction for IS2404 from the ulcer edge`,
        `Incisional biopsy from the ulcer edge`,
        `Fasting lipid profile`,
      ],
      correctAnswer: 1,
      explanation: `A painful malleolar ulcer in an adolescent with recurrent pain crises, pallor and jaundice strongly suggests sickle cell disease, so the genotype is the key test. Venous disease is unlikely at this age. Buruli ulcer is typically painless with undermined edges. Biopsy is reserved for atypical or non-healing ulcers once common causes are excluded, and lipids are relevant to arterial disease, which is improbable in a teenager.`,
    },
    {
      id: `q5`,
      question: `A 9-year-old girl from a riverside village has a painless 6 cm ulcer on the forearm. It began as a painless swelling 2 months ago. The edges are deeply undermined and the base has a white, cotton-wool appearance. She is otherwise well. PCR for IS2404 is positive. What is the recommended first-line treatment?`,
      options: [
        `Immediate wide excision and skin grafting`,
        `Oral flucloxacillin for 2 weeks`,
        `Standard four-drug antituberculous therapy for 6 months`,
        `Rifampicin plus clarithromycin for 8 weeks with physiotherapy`,
        `Oral prednisolone with non-adherent dressings`,
      ],
      correctAnswer: 3,
      explanation: `This is Buruli ulcer, caused by Mycobacterium ulcerans and confirmed by IS2404 PCR. WHO recommends rifampicin with clarithromycin for 8 weeks as first-line treatment, with physiotherapy to prevent contractures. Surgery is reserved for large lesions or those failing antibiotics rather than being the first step. Flucloxacillin does not treat mycobacteria, standard antituberculous therapy is not the recommended regimen, and steroids are used for pyoderma gangrenosum, not infection.`,
    },
    {
      id: `q6`,
      question: `A 68-year-old man has a chronic leg ulcer from a burn he sustained in childhood, at the age of twelve. Over the last 3 months it has grown, started bleeding on contact and developed a heaped-up, everted edge. Firm nodes are palpable in the ipsilateral groin. What is the most appropriate next step?`,
      options: [
        `Incisional biopsy from the ulcer edge at more than one site`,
        `Swab for culture and a course of systemic antibiotics`,
        `Split-thickness skin grafting to close the ulcer`,
        `Four-layer compression bandaging`,
        `Silver dressings and review in 12 weeks`,
      ],
      correctAnswer: 0,
      explanation: `A change in the behaviour of a long-standing burn scar ulcer, with bleeding, an everted edge and enlarged nodes, suggests Marjolin's ulcer (squamous cell carcinoma). Diagnosis requires biopsy from the edge at more than one site, followed by staging and wide excision. Antibiotics, compression or dressings would delay diagnosis of a cancer, and grafting over a tumour without excision is wrong and would spread disease locally.`,
    },
    {
      id: `q7`,
      question: `A 45-year-old woman with ulcerative colitis developed a painful pustule on her shin that rapidly became an ulcer with a purple, overhanging edge. After surgical debridement last week, the ulcer has doubled in size. Swabs and biopsy show no infection or malignancy. What is the most appropriate treatment?`,
      options: [
        `Repeat wider surgical debridement in theatre`,
        `Split-thickness skin graft to the ulcer`,
        `Systemic corticosteroids under specialist guidance`,
        `Four-layer compression bandaging`,
        `Intravenous broad-spectrum antibiotics`,
      ],
      correctAnswer: 2,
      explanation: `A rapidly enlarging ulcer with a violaceous undermined edge in a patient with inflammatory bowel disease, worsening after debridement (pathergy), and with infection and malignancy excluded, is pyoderma gangrenosum. Treatment is immunosuppression, usually systemic corticosteroids or ciclosporin, with gentle dressings. Further debridement or grafting provokes more pathergy. Antibiotics are not indicated when infection has been excluded, and compression does not treat the cause.`,
    },
    {
      id: `q8`,
      question: `A 66-year-old man with long-standing diabetes and chronic kidney disease has a non-healing ulcer on the tip of his second toe. Foot pulses are not palpable, but his ABI is recorded as 1.45 on both readings. What is the best interpretation and next step?`,
      options: [
        `Arterial disease excluded; start full compression`,
        `Arterial disease excluded; treat as a neuropathic ulcer only`,
        `Moderate arterial disease; apply reduced compression`,
        `Severe arterial disease; amputate the toe`,
        `ABI unreliable from calcified vessels; measure toe pressures or Doppler waveforms`,
      ],
      correctAnswer: 4,
      explanation: `An ABI above about 1.3 in a diabetic patient with renal disease and impalpable pulses usually reflects incompressible, calcified tibial arteries, so the value is falsely high and does not exclude ischaemia. Toe pressures, toe–brachial index or Doppler waveform analysis are needed. Assuming normal perfusion and compressing could cause necrosis. There is no basis yet for grading the disease as moderate or for amputation.`,
    },
    {
      id: `q9`,
      question: `A 59-year-old woman has a venous ulcer with an ABI of 1.0 measured at the start of treatment. She has been in good four-layer compression for 12 weeks with high adherence, but the ulcer area has not changed. The edge has become raised and the base friable. What is the most appropriate next step?`,
      options: [
        `Change to a silver dressing and continue for another 12 weeks`,
        `Start long-term oral antibiotics`,
        `Increase the compression to a higher pressure`,
        `Take a biopsy from the ulcer edge`,
        `Refer for immediate below-knee amputation`,
      ],
      correctAnswer: 3,
      explanation: `An ulcer that fails to improve after about 12 weeks of correct treatment, especially with a raised edge and friable base, is atypical and must be biopsied to exclude malignancy or another cause. Changing dressings or adding antibiotics without a diagnosis only delays the answer. Higher compression risks skin damage without addressing the possible cause. Amputation is never the response to an undiagnosed ulcer.`,
    },
    {
      id: `q10`,
      question: `A 50-year-old man has a healing venous ulcer and duplex shows great saphenous vein reflux with competent deep veins. Based on the EVRA trial, what is the advantage of ablating the superficial reflux early, while the ulcer is still open, rather than after healing?`,
      options: [
        `It removes the need for compression during healing`,
        `It produces faster ulcer healing`,
        `It eliminates the risk of deep vein thrombosis`,
        `It makes the ABI measurement unnecessary`,
        `It allows the ulcer to be treated without dressings`,
      ],
      correctAnswer: 1,
      explanation: `EVRA showed that early endovenous ablation of superficial reflux, added to compression, shortened time to healing and increased ulcer-free time compared with deferring ablation until healing. Patients in both arms continued compression, so ablation does not replace it. No intervention eliminates thrombosis risk; ablation itself carries a small risk. ABI is still needed before compression, and dressings are still required while the ulcer is open.`,
    },
    {
      id: `q11`,
      question: `A 58-year-old man with diabetes presents with a swollen, red, foul-smelling foot, fever of 39 °C and a heart rate of 118 per minute. X-ray shows gas in the soft tissues of the forefoot. Blood glucose is 22 mmol/L. After resuscitation and blood cultures, what is the most important next step?`,
      options: [
        `Outpatient oral antibiotics and review in 1 week`,
        `Emergency surgical drainage and debridement`,
        `Total contact cast for offloading`,
        `CT angiography before any intervention`,
        `Hyperbaric oxygen therapy`,
      ],
      correctAnswer: 1,
      explanation: `Severe diabetic foot infection with sepsis and gas in the tissues is a surgical emergency. Alongside intravenous antibiotics and glycaemic control, urgent drainage and debridement of all infected and dead tissue is needed for source control. Outpatient treatment is dangerous. A cast is contraindicated with active infection. Imaging for revascularisation can follow once sepsis is controlled, and hyperbaric oxygen is not a substitute for surgery.`,
    },
    {
      id: `q12`,
      question: `You are applying a multilayer compression bandage to a thin elderly woman with a venous ulcer. Which step best prevents pressure damage over bony prominences?`,
      options: [
        `Applying the bandage with the foot pointed in plantar flexion`,
        `Starting the bandage at the ankle and leaving the foot free`,
        `Applying more tension at the calf than at the ankle`,
        `Using a single elastic layer without padding`,
        `Padding the shin and malleoli with orthopaedic wool to make the limb more cylindrical`,
      ],
      correctAnswer: 4,
      explanation: `By Laplace's law, sub-bandage pressure is highest where the radius is smallest, so bony prominences and a thin ankle receive excessive pressure unless padded. Padding the shin and malleoli reshapes the limb into a cylinder and spreads pressure. The foot should be dorsiflexed and included from the toes, and tension should be consistent, which produces graduated pressure naturally. More tension at the calf reverses the gradient, and an unpadded single layer is unsafe.`,
    },
    {
      id: `q13`,
      question: `A 72-year-old woman has a venous ulcer with surrounding redness. A surface swab grew Staphylococcus aureus and Pseudomonas aeruginosa. The ulcer is not more painful, there is no spreading erythema beyond a narrow rim, no fever and the wound is granulating. What is the correct approach?`,
      options: [
        `Treat as colonisation and continue compression and wound care without antibiotics`,
        `Start oral ciprofloxacin and flucloxacillin for 2 weeks`,
        `Admit for intravenous antibiotics`,
        `Apply topical gentamicin cream daily`,
        `Stop compression until the swab is negative`,
      ],
      correctAnswer: 0,
      explanation: `Chronic ulcers are always colonised, and a positive surface swab without clinical signs of infection does not need antibiotics. A narrow rim of redness around a granulating ulcer is common. Systemic antibiotics do not speed healing of uninfected ulcers and promote resistance. Topical antibiotics sensitise the skin. Stopping compression would remove the treatment that heals the ulcer, and swabs will never become negative.`,
    },
    {
      id: `q14`,
      question: `A 64-year-old woman has a gaiter-area ulcer with venous skin changes. Her ABI is 0.65 and she has no rest pain. What is the most appropriate compression strategy?`,
      options: [
        `Full four-layer compression at about 40 mmHg`,
        `No compression and no referral`,
        `Compression hosiery class 3 immediately`,
        `Reduced compression under specialist supervision with vascular referral`,
        `Pneumatic compression pump at high pressure`,
      ],
      correctAnswer: 3,
      explanation: `An ABI between 0.5 and 0.8 indicates mixed venous and arterial disease. Reduced compression (often short-stretch, around 20–30 mmHg) can be used with specialist supervision and close review, and she should be referred for vascular assessment. Full 40 mmHg compression or class 3 hosiery risks ischaemic damage. Withholding compression altogether forfeits healing, and a high-pressure pump has the same risks as full compression.`,
    },
    {
      id: `q15`,
      question: `A 19-year-old farmer from a humid rural area, who walks barefoot and is underweight, scraped his shin 6 days ago. He now has a painful, rapidly enlarging ulcer with a raised edge and foul, grey slough. What is the most appropriate initial treatment?`,
      options: [
        `Rifampicin plus clarithromycin for 8 weeks`,
        `Immediate wide excision with 2 cm margins`,
        `Penicillin and metronidazole with wound cleansing and nutritional support`,
        `Four-layer compression bandaging`,
        `Systemic corticosteroids`,
      ],
      correctAnswer: 2,
      explanation: `An acute, painful, foul-smelling, rapidly destructive ulcer after minor trauma in a malnourished young person in the humid tropics is a tropical phagedenic ulcer, a polymicrobial infection with fusobacteria and spirochaetes. Early penicillin and metronidazole, cleansing, rest and nutrition are effective. Rifampicin with clarithromycin treats Buruli ulcer, which is painless and slow. Wide excision is for malignancy, compression is for venous ulcers, and steroids would worsen infection.`,
    },
    {
      id: `q16`,
      question: `A 60-year-old man has a venous ulcer that has been cleaned and now has flat, red, healthy granulation tissue. His ABI is 1.05 and compression has controlled the oedema. A wound swab taken because of a sudden increase in exudate grows beta-haemolytic streptococci. He is booked for a skin graft tomorrow. What should be done?`,
      options: [
        `Proceed with the graft as planned`,
        `Cancel the graft and apply compression permanently instead`,
        `Proceed but use a full-thickness graft instead`,
        `Treat the streptococcal infection and defer the graft until it is cleared`,
        `Convert to a free flap reconstruction`,
      ],
      correctAnswer: 3,
      explanation: `Beta-haemolytic streptococci produce enzymes that lyse fibrin and cause graft loss, even when the bed looks healthy, so they should be treated and the graft deferred until cleared. Proceeding risks complete failure. Full-thickness grafts are even more vulnerable and are poorly suited to large leg ulcers. A free flap is unnecessary for a clean, flat bed without exposed deep structures, and abandoning grafting forgoes a useful treatment.`,
    },
    {
      id: `q17`,
      question: `A 54-year-old man with diabetes has a 1.5 cm neuropathic ulcer under the second metatarsal head. Perfusion is adequate and there is no infection. He works as a trader and walks long distances daily. Which intervention most improves the chance of healing?`,
      options: [
        `Offloading with a non-removable knee-high device such as a total contact cast`,
        `Daily silver dressings`,
        `Oral antibiotics for 6 weeks`,
        `Compression bandaging at 40 mmHg`,
        `Pentoxifylline 400 mg three times daily`,
      ],
      correctAnswer: 0,
      explanation: `Repetitive pressure on an insensate foot causes and maintains neuropathic ulcers, so offloading is the most important intervention. IWGDF guidance favours a non-removable knee-high device such as a total contact cast, with regular callus debridement. Dressings help but cannot overcome continued loading. Antibiotics are not indicated without infection. Compression treats venous hypertension, and pentoxifylline has evidence in venous, not neuropathic, ulcers.`,
    },
    {
      id: `q18`,
      question: `A 74-year-old woman with long-standing poorly controlled hypertension and diabetes has an exquisitely painful ulcer with a purple, necrotic edge on the posterolateral aspect of the lower leg. Pedal pulses are palpable and the ABI is normal at 1.0, and biopsy shows thickened, calcified subcutaneous arterioles. What is the diagnosis?`,
      options: [
        `Venous ulcer`,
        `Pyoderma gangrenosum`,
        `Hypertensive ischaemic (Martorell) ulcer`,
        `Atherosclerotic arterial ulcer`,
        `Calciphylaxis`,
      ],
      correctAnswer: 2,
      explanation: `A very painful posterolateral leg ulcer in a hypertensive, often diabetic, patient with normal pulses and ABI, and biopsy showing arteriolosclerosis of subcutaneous arterioles, is a Martorell ulcer. It is often mistaken for pyoderma gangrenosum, which shows neutrophilic infiltration rather than arteriolar changes. Atherosclerotic ulcers have reduced pulses and ABI. Calciphylaxis typically occurs in end-stage renal disease, and the site and features do not fit a venous ulcer.`,
    },
    {
      id: `q19`,
      question: `An 80-year-old man has a gaiter ulcer with lipodermatosclerosis. After four-layer compression was applied yesterday, he phones to say his toes are numb, blue and very painful. What advice is correct?`,
      options: [
        `Take extra paracetamol and keep the bandage on until the clinic visit next week`,
        `Elevate the leg higher and leave the bandage in place`,
        `Walk more to improve the calf pump`,
        `Loosen only the top layer and continue`,
        `Remove the bandage now and attend for urgent review`,
      ],
      correctAnswer: 4,
      explanation: `Numb, blue, painful toes after compression suggest the bandage is too tight or that arterial disease was missed, and continuing risks pressure necrosis and limb loss. The patient should remove the bandage immediately and be seen urgently to recheck the ABI and technique. Analgesia, elevation or walking do not address the cause, and loosening one layer leaves the remaining pressure unknown and potentially dangerous.`,
    },
    {
      id: `q20`,
      question: `A 48-year-old woman's venous ulcer healed after 4 months of compression. Duplex showed great saphenous reflux, which was not treated. Which measure most reduces the risk of recurrence, according to the ESCHAR trial?`,
      options: [
        `Long-term oral antibiotics`,
        `Superficial venous surgery added to compression`,
        `Topical corticosteroid applied to the scar`,
        `Stopping compression once the ulcer has healed`,
        `Aspirin 75 mg daily`,
      ],
      correctAnswer: 1,
      explanation: `ESCHAR found that adding superficial venous surgery to compression did not change 24-week healing but roughly halved 12-month recurrence (about 12% compared with 28%). Recurrence prevention also needs lifelong compression hosiery, so stopping compression is wrong. Antibiotics and topical steroids do not prevent recurrence. Aspirin has been studied in venous ulcers, but the evidence is not strong and it is not the best-established measure.`,
    },
    {
      id: `q21`,
      question: `A 67-year-old man with peripheral arterial disease has dry, black, well-demarcated gangrene of the tip of the third toe, no infection and an ABI of 0.45, and the house officer plans to cut away the eschar on the ward. What is the best response?`,
      options: [
        `Proceed with bedside sharp debridement to expose the base`,
        `Apply a hydrogel to soften and remove the eschar quickly`,
        `Start four-layer compression to reduce oedema`,
        `Perform a below-knee amputation`,
        `Keep the eschar dry and protected and refer for vascular assessment`,
      ],
      correctAnswer: 4,
      explanation: `Dry, stable, uninfected eschar on an ischaemic toe should be kept dry and protected until perfusion is assessed and, where possible, improved. Removing it creates a larger wound that cannot heal, and hydrogel moistening risks converting dry to wet gangrene. Compression is contraindicated at an ABI below 0.5, and major amputation is not indicated for limited dry toe gangrene before the vascular options are known.`,
    },
    {
      id: `q22`,
      question: `A 73-year-old woman with a venous ulcer has developed an intensely itchy, red, weeping rash around the ulcer 1 week after starting a new topical cream containing neomycin and lanolin. There is no fever and the ulcer itself is unchanged. What is the most likely diagnosis?`,
      options: [
        `Spreading cellulitis`,
        `Allergic contact dermatitis`,
        `Necrotising fasciitis`,
        `Marjolin's ulcer`,
        `Acute deep vein thrombosis`,
      ],
      correctAnswer: 1,
      explanation: `Patients with leg ulcers are frequently sensitised to topical antibiotics such as neomycin and to lanolin. An itchy, red, weeping rash around the ulcer after a new product, without fever, is allergic contact dermatitis; treat by stopping the agent and using emollients and a topical steroid. Cellulitis is tender rather than itchy and often causes fever. Necrotising infection causes severe pain and toxicity, and the other options do not fit.`,
    },
    {
      id: `q23`,
      question: `A 4-year-old child presents to a rural clinic with a chronic leg ulcer. Which of the following is the least likely cause in this age group?`,
      options: [
        `Buruli ulcer`,
        `An unhealed burn or traumatic wound`,
        `Tropical phagedenic ulcer`,
        `Primary superficial venous reflux`,
        `A pressure ulcer in a child with spina bifida`,
      ],
      correctAnswer: 3,
      explanation: `Chronic leg ulcers in children are almost never venous; primary superficial venous reflux causing ulceration is a disease of adults. Buruli ulcer mainly affects children under 15 in endemic areas, trauma and burns are common in young children, tropical phagedenic ulcer occurs in children and young adults in the humid tropics, and children with spina bifida develop pressure and neuropathic ulcers because of absent sensation.`,
    },
    {
      id: `q24`,
      question: `In a district hospital without a handheld Doppler, a 65-year-old man has a venous-looking gaiter ulcer. His dorsalis pedis and posterior tibial pulses cannot be felt. What is the safest management?`,
      options: [
        `Avoid high compression and refer or arrange an objective arterial assessment`,
        `Apply four-layer compression because the ulcer looks venous`,
        `Apply compression hosiery class 3`,
        `Perform split-thickness skin grafting without compression`,
        `Apply a tight zinc paste bandage changed monthly`,
      ],
      correctAnswer: 0,
      explanation: `Without an ABI, impalpable foot pulses must be taken as possible arterial disease, and high compression risks necrosis. The safest course is light support only while arranging objective assessment or referral. Venous appearance does not exclude coexisting arterial disease, which is common in the elderly. Class 3 hosiery and tight zinc paste bandages deliver significant pressure, and grafting without addressing the cause is likely to fail.`,
    },
    {
      id: `q25`,
      question: `A 52-year-old man with diabetes has wet gangrene of the forefoot spreading to the midfoot, with fever, hypotension despite fluids and a rising lactate. The foot is not salvageable. What is the most appropriate surgical approach?`,
      options: [
        `Definitive transmetatarsal amputation through infected tissue`,
        `Daily bedside debridement and antibiotics only`,
        `Emergency guillotine amputation followed by formal revision when sepsis settles`,
        `Primary above-knee amputation in all cases`,
        `Delay surgery until the HbA1c has improved`,
      ],
      correctAnswer: 2,
      explanation: `In life-threatening sepsis from an unsalvageable foot, urgent source control by guillotine amputation, often at the ankle, followed by a definitive below-knee amputation once infection settles, is safer than a definitive amputation through infected tissue. A transmetatarsal amputation through spreading infection will fail. Bedside debridement cannot control this sepsis. Above-knee amputation is not required in every case, and delaying for glycaemic control would be fatal.`,
    },
  ],
};

export default article;
