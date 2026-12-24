import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Diabetic Foot and Gangrene: Prevention, Diagnosis and Management`,

  overview: `The diabetic foot is one of the commonest and most costly surgical problems in any Nigerian teaching hospital. A patient with long-standing diabetes walks barefoot on hot ground, steps on a nail or burns the sole on a hot surface, feels nothing, and keeps walking. Days later the foot is swollen, a toe has turned black, and the patient arrives in the emergency room febrile, hyperglycaemic and septic. A large share of the lower limb amputations performed in our hospitals are done for this sequence of events, and many of them could have been prevented by an examination of the feet, a pair of suitable shoes and early referral.

Diabetes-related foot disease is not a single disease. It is the end point of three interacting processes: peripheral neuropathy, which removes the protective sensation of pain and deforms the foot; peripheral artery disease, which starves the tissues of oxygen and impairs healing; and infection, which spreads rapidly through the compartments of the foot in a host whose immune response is blunted by hyperglycaemia. Gangrene, the death of tissue, is the visible end result when ischaemia, infection or both overwhelm the tissues. Charcot neuroarthropathy adds a fourth, often missed, problem: a destructive inflammatory process in the bones and joints of the insensate foot.

This lecture follows the patient from risk to recovery. It begins with definitions and epidemiology, then the applied anatomy of the foot and the pathophysiology of neuropathy, ischaemia and infection. It sets out the classification systems in current use (Wagner, University of Texas, SINBAD, the IWGDF/IDSA infection classification and WIfI) and the risk stratification used for prevention. It then covers clinical assessment, investigation and its interpretation, and the management of the ulcer: offloading, debridement, infection control, revascularisation and wound care. The surgical sections deal with the emergency management of the septic foot and wet gangrene, the principles of minor and major amputation, and Charcot neuroarthropathy. Later sections cover complications, prognosis, special groups, prevention and practice in a resource-limited setting.

The core is pitched at the MBBS final examination, where a candidate must be able to examine a diabetic foot, classify an ulcer, recognise the foot that needs urgent surgery and describe the principles of prevention. The added depth on infection severity grading, osteomyelitis, non-invasive vascular testing, WIfI staging, amputation level selection and Charcot foot is aimed at senior residents preparing for the Part II examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria. Throughout, the guiding principle is that of the International Working Group on the Diabetic Foot (IWGDF): every diabetic foot ulcer is a medical emergency and should be managed by a multidisciplinary team from the first day.`,

  learningObjectives: [
    `Define diabetic foot ulcer, diabetes-related foot infection, osteomyelitis, gangrene and chronic limb-threatening ischaemia, and describe the global and Nigerian burden of diabetic foot disease.`,
    `Explain the pathophysiology of diabetic foot disease, including sensory, motor and autonomic neuropathy, peripheral artery disease, impaired host defence and the biomechanics of plantar ulceration.`,
    `Classify a diabetic foot ulcer with the Wagner, University of Texas and SINBAD systems, grade infection severity with the IWGDF/IDSA classification and stage the threatened limb with WIfI.`,
    `Perform and interpret a focused examination of the diabetic foot, including monofilament testing, pulse examination, ankle–brachial and toe–brachial indices and the probe-to-bone test.`,
    `Select and interpret investigations for infection, osteomyelitis and ischaemia, including deep tissue culture, plain radiography, MRI, Doppler waveforms, toe pressures and transcutaneous oxygen tension.`,
    `Outline a step-by-step management plan for the diabetic foot ulcer, covering offloading, debridement, antibiotic therapy, glycaemic control, revascularisation and wound care.`,
    `Recognise the septic diabetic foot and wet gangrene as surgical emergencies, and describe the principles of incision and drainage, guillotine amputation and definitive amputation at an appropriate level.`,
    `Diagnose and manage acute Charcot neuroarthropathy, and plan prevention through risk stratification, education, footwear and organised foot care services in a resource-limited setting.`,
  ],

  sections: [
    {
      title: `Definitions, Scope and Epidemiology`,
      content: `Precise terms matter, because they determine how a foot is classified, how severe the problem is judged to be and how outcomes are compared between centres. The definitions below follow the IWGDF 2023 guidelines, which are the international reference for this subject.`,
      subsections: [
        {
          title: `Core definitions`,
          content: `- **Diabetes-related foot disease:** disease of the foot of a person with current or previous diabetes, including one or more of peripheral neuropathy, peripheral artery disease, infection, ulcer, neuro-osteoarthropathy (Charcot foot), gangrene or amputation.
- **Diabetic foot ulcer (DFU):** a break of the skin of the foot that involves at least the epidermis and part of the dermis in a person with diabetes, usually accompanied by neuropathy and/or peripheral artery disease in the lower limb.
- **Loss of protective sensation (LOPS):** inability to feel the 10 g Semmes–Weinstein monofilament or a vibrating 128 Hz tuning fork at the standard sites, so that the patient no longer perceives injury.
- **Diabetes-related foot infection (DFI):** a pathological state of the foot in which micro-organisms invade and multiply in tissues and provoke a host inflammatory response with tissue destruction. It is diagnosed clinically, not by a swab result.
- **Diabetes-related osteomyelitis:** infection of bone, usually by contiguous spread from an overlying ulcer.
- **Gangrene:** death of tissue in bulk. Dry gangrene is mummified, dark, hard and demarcated, typically from arterial insufficiency without infection. Wet gangrene is moist, swollen, malodorous and infected, with spreading necrosis.
- **Chronic limb-threatening ischaemia (CLTI):** peripheral artery disease with ischaemic rest pain, gangrene or a non-healing ulcer of more than two weeks' duration.
- **Minor amputation:** amputation through or distal to the ankle joint (toe, ray, transmetatarsal, Lisfranc, Chopart). **Major amputation:** any amputation proximal to the ankle.`,
        },
        {
          title: `Why the term matters: the foot in remission`,
          content: `A healed diabetic foot ulcer is not cured. Because the underlying neuropathy, deformity and arterial disease persist, recurrence is the rule rather than the exception. The IWGDF therefore speaks of a foot "in remission" after healing, and the period after healing is when prevention must be most intensive. Students who learn this concept early understand why follow-up, footwear and education are not optional extras but the main treatment.`,
        },
        {
          title: `Global picture`,
          content: `Diabetes is increasing fastest in low- and middle-income countries, including sub-Saharan Africa, and the diabetic foot rises with it. The International Diabetes Federation estimated that about 537 million adults were living with diabetes worldwide in 2021, and a large proportion of those in Africa are undiagnosed. Undiagnosed diabetes means that the foot ulcer is sometimes the first presentation of the disease.

- The lifetime risk of a foot ulcer in a person with diabetes has been estimated at 19–34%.
- Around half of diabetic foot ulcers are clinically infected at presentation, and infection is the most common immediate cause of amputation in diabetes.
- Peripheral artery disease is present in up to half of patients with a diabetic foot ulcer in large European series, and its presence roughly doubles the risk of non-healing and amputation.
- Recurrence after healing is very common: about 40% within one year and around 65% within five years.
- Diabetes is the leading cause of non-traumatic lower limb amputation, and most of these amputations are preceded by a foot ulcer.
- Mortality is high. The five-year mortality of a person with a diabetic foot ulcer is comparable with that of several common cancers, and after major amputation it exceeds 50% in many series.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Published Nigerian hospital series, including the multicentre MEDFUN study of diabetic foot ulcers, describe a pattern that every resident in Enugu will recognise:

- Late presentation, often after weeks of home treatment, herbal applications, hot water soaks or care from a patent medicine dealer or traditional healer.
- A high proportion of advanced ulcers (Wagner grade 3 or worse) with established infection or gangrene at the first hospital visit.
- High rates of amputation and of in-hospital death, with sepsis, renal failure and cardiovascular events as the usual causes of death.
- Barefoot walking, poorly fitting footwear, burns from hot water or exhaust pipes, and minor trauma at work or on farms as frequent precipitating events.
- Financial barriers: out-of-pocket payment for antibiotics, dressings, imaging and surgery delays care and leads to discharge against medical advice.
- Refusal or delay of amputation for cultural reasons, which converts a below-knee amputation into an above-knee one or a fatal sepsis.

Neuropathy is the dominant pathway in most African series, but peripheral artery disease is increasingly recognised, especially in older patients, smokers and those with renal disease. Exact national prevalence figures vary widely between studies and should not be quoted as if they were precise.`,
        },
        {
          title: `Risk factors for ulceration and amputation`,
          content: `| Category | Risk factor |
|---|---|
| Neuropathic | Loss of protective sensation, foot deformity, limited joint mobility, high plantar pressure, callus |
| Vascular | Peripheral artery disease, smoking, hypertension, dyslipidaemia |
| History | Previous ulcer, previous amputation (major or minor), Charcot foot |
| Systemic | Long duration of diabetes, poor glycaemic control, chronic kidney disease (especially dialysis), retinopathy with poor vision |
| Social | Barefoot walking, unsuitable footwear, poverty, living alone, low health literacy, late presentation |

A previous ulcer or amputation is the strongest single predictor of a new ulcer.`,
        },
      ],
    },
    {
      title: `Applied Anatomy of the Foot`,
      content: `The surgeon who drains a diabetic foot must know where pus goes. Infection in the diabetic foot spreads along tendon sheaths and within fascial compartments, often far beyond what the skin shows, and an incision placed without anatomical knowledge either misses the pus or devascularises the remaining tissue.`,
      subsections: [
        {
          title: `Compartments and plantar spaces`,
          content: `The plantar aponeurosis and its intermuscular septa divide the sole into medial, central and lateral compartments, with interosseous compartments between the metatarsals and a separate calcaneal compartment in the hindfoot.

- **Medial compartment:** abductor hallucis and flexor hallucis brevis.
- **Central compartment:** flexor digitorum brevis, the long flexor tendons, quadratus plantae and adductor hallucis. It is the commonest site of deep plantar abscess.
- **Lateral compartment:** abductor and flexor digiti minimi.
- **Interosseous compartments:** the interossei, between the metatarsals.

Because the compartments are bounded by tough fascia, a deep plantar infection raises compartment pressure, compresses small vessels and causes ischaemic necrosis even in a foot with good pulses. Pus tracks proximally along the flexor tendon sheaths into the central compartment and, through the tarsal tunnel, into the leg. The dorsum of the foot has thin skin and loose tissue, so dorsal swelling in a plantar infection is a sign of deep spread rather than a dorsal source.`,
        },
        {
          title: `Arterial supply and angiosomes`,
          content: `The foot is supplied by three source arteries, each feeding defined three-dimensional blocks of tissue called angiosomes:

- **Posterior tibial artery:** medial heel, medial ankle and the whole plantar surface through the medial and lateral plantar arteries.
- **Anterior tibial artery (continuing as dorsalis pedis):** the dorsum of the foot and toes.
- **Peroneal (fibular) artery:** lateral ankle and lateral heel through its calcaneal branches.

In diabetes, atherosclerosis characteristically affects the tibial and peroneal arteries below the knee, often sparing the femoral and popliteal segments and sometimes sparing the pedal arteries. This crural pattern explains why a patient can have a palpable popliteal pulse and a gangrenous toe. The angiosome concept guides revascularisation: where possible, the artery feeding the angiosome of the wound is the one opened or bypassed. It also guides incisions and flaps, which should respect angiosome boundaries.`,
        },
        {
          title: `Biomechanics of ulceration`,
          content: `In normal gait the heel strikes first, the load passes along the lateral border of the foot and then across the metatarsal heads, and the hallux provides push-off. The metatarsal heads, the hallux and the heel are therefore the sites of highest plantar pressure and of most neuropathic ulcers. Motor neuropathy weakens the intrinsic muscles, producing clawed toes, prominent metatarsal heads and a forward shift of the protective fat pad. Limited joint mobility from glycation of collagen stiffens the subtalar and first metatarsophalangeal joints and increases peak pressure. Callus forms over high-pressure points and acts like a stone in the shoe, causing haemorrhage and breakdown beneath it.`,
        },
      ],
    },
    {
      title: `Pathophysiology`,
      content: `The classical teaching is a triad of neuropathy, ischaemia and infection, with impaired healing underlying all three. In practice the ulcers are described as neuropathic, ischaemic or neuroischaemic, and the distinction determines management.`,
      subsections: [
        {
          title: `Peripheral neuropathy`,
          content: `Chronic hyperglycaemia damages nerves through the polyol pathway (sorbitol accumulation), formation of advanced glycation end products, oxidative stress and microvascular disease of the vasa nervorum. The longest fibres are affected first, giving a distal symmetrical "stocking" pattern.

- **Sensory neuropathy:** loss of pain, pressure and temperature sensation. Repetitive stress and minor injuries (a nail, a burn, a tight shoe) are not felt, so the patient keeps walking on a wound.
- **Motor neuropathy:** wasting of the intrinsic foot muscles causes clawing of the toes, prominence of the metatarsal heads and abnormal loading.
- **Autonomic neuropathy:** loss of sweating gives dry, fissured skin that cracks and admits bacteria; arteriovenous shunting gives a warm foot with distended dorsal veins and increased bone blood flow, which contributes to Charcot neuroarthropathy.

Neuropathy alone does not cause ulceration. It is the combination of an insensate foot with deformity, high pressure and trauma that does.`,
        },
        {
          title: `Peripheral artery disease`,
          content: `Diabetes causes atherosclerosis that is earlier, more diffuse, more distal and more often bilateral than in people without diabetes, with heavy medial calcification (Mönckeberg sclerosis) of the tibial arteries. Medial calcification makes the arteries incompressible, which falsely raises ankle pressures and makes the ankle–brachial index unreliable. Collateral circulation is poor. Symptoms are frequently absent because neuropathy masks claudication and rest pain, so many patients present with tissue loss as the first sign of arterial disease.

The old idea of "small vessel disease" as an untreatable occlusive disease of the arterioles in diabetes is wrong and has cost limbs. Microvascular dysfunction exists, but the arterioles are not occluded, and a diabetic foot with ischaemia should be assessed for revascularisation in the same way as any other.`,
        },
        {
          title: `Infection and impaired host defence`,
          content: `Hyperglycaemia impairs neutrophil chemotaxis, phagocytosis and intracellular killing. Ischaemia reduces the delivery of oxygen, leucocytes and antibiotics. The signs of inflammation are blunted, so a deep infection can be present with little fever, no leucocytosis and only modest local redness. Infection in turn increases metabolic demand, causes septic thrombosis of digital arteries and raises compartment pressure, which is why an infected toe in a foot with palpable pulses can turn black within hours.

Most diabetic foot infections begin in an ulcer. Chronic and previously treated wounds are polymicrobial. Acute infections in antibiotic-naive patients are usually caused by aerobic Gram-positive cocci, chiefly Staphylococcus aureus and beta-haemolytic streptococci. Chronic, deep or necrotic wounds add Gram-negative bacilli (Escherichia coli, Klebsiella, Proteus, Pseudomonas aeruginosa) and obligate anaerobes. In hot climates, including Nigeria, Gram-negative organisms and Pseudomonas are reported more often than in temperate countries.`,
        },
        {
          title: `Impaired healing`,
          content: `Even after offloading and infection control, diabetic wounds heal slowly. Glycation of collagen, reduced growth factor activity, abnormal fibroblast and keratinocyte function, persistent inflammation with high matrix metalloproteinase activity, and microvascular dysfunction all contribute. Chronic kidney disease, malnutrition, anaemia and smoking further impair healing. These factors explain why a wound that would heal in two weeks in a healthy person may take three months in a patient with diabetes.`,
        },
        {
          title: `Pathways to ulcer and gangrene`,
          content: `| Pathway | Typical sequence | Typical site |
|---|---|---|
| Neuropathic | LOPS + deformity + repetitive pressure → callus → haemorrhage → ulcer | Plantar metatarsal heads, hallux, heel |
| Ischaemic | PAD + minor trauma or tight shoe → ulcer that does not heal → dry gangrene | Tips of toes, borders of foot, heel |
| Neuroischaemic | Both: painless ulcer in a cool, pulseless foot | Margins of foot, toes, heel |
| Infective | Ulcer or puncture → infection → septic thrombosis → wet gangrene | Any; often a toe or the forefoot |
| Thermal or chemical | Hot water soak, hot ground, exhaust pipe or caustic herbal paste on insensate skin | Sole, dorsum, heel |`,
        },
      ],
    },
    {
      title: `Classification Systems`,
      content: `A classification should describe the wound reproducibly, guide treatment and predict outcome. No single system does all three, so in practice two or three are used together: one for the wound (Wagner, University of Texas or SINBAD), one for infection severity (IWGDF/IDSA) and, where there is ischaemia, one for the threatened limb (WIfI). The IWGDF recommends SINBAD for communication between health professionals and IWGDF/IDSA for infection.`,
      subsections: [
        {
          title: `Wagner classification`,
          content: `The Wagner (Meggitt–Wagner) classification is the system most often asked about in examinations. It grades depth and gangrene but does not separately record ischaemia or infection.

| Grade | Description |
|---|---|
| 0 | No open lesion; intact skin, but a foot at risk (deformity, callus, healed ulcer) |
| 1 | Superficial ulcer involving skin and subcutaneous tissue |
| 2 | Deep ulcer reaching tendon, joint capsule or bone, without abscess or osteomyelitis |
| 3 | Deep ulcer with abscess, osteomyelitis or septic arthritis |
| 4 | Localised gangrene of the forefoot or heel |
| 5 | Gangrene of the whole foot |

Its weakness is that grades 4 and 5 describe gangrene, which is usually a vascular problem, while grades 1–3 describe depth and infection; it does not tell you whether a grade 1 ulcer is ischaemic.`,
        },
        {
          title: `University of Texas classification`,
          content: `The University of Texas (UT) system combines depth (grade) with the presence of infection and ischaemia (stage), and predicts amputation better than Wagner. Risk of amputation rises with both grade and stage, and stage is the stronger predictor.

| Stage | Grade 0: pre- or post-ulcerative lesion, healed | Grade 1: superficial wound | Grade 2: to tendon or capsule | Grade 3: to bone or joint |
|---|---|---|---|---|
| A | Clean | Clean | Clean | Clean |
| B | Infected | Infected | Infected | Infected |
| C | Ischaemic | Ischaemic | Ischaemic | Ischaemic |
| D | Infected and ischaemic | Infected and ischaemic | Infected and ischaemic | Infected and ischaemic |`,
        },
        {
          title: `SINBAD score`,
          content: `SINBAD is simple, needs no equipment beyond clinical examination and was validated across centres on three continents, including Africa. Each item scores 0 or 1, giving a total of 0–6; higher totals predict slower healing and amputation, and a score of 3 or more is commonly used to identify a high-risk ulcer.

| Item | Score 0 | Score 1 |
|---|---|---|
| Site | Forefoot | Midfoot or hindfoot |
| Ischaemia | Pedal blood flow intact (at least one palpable pulse) | Clinical evidence of reduced pedal flow |
| Neuropathy | Protective sensation intact | Protective sensation lost |
| Bacterial infection | None | Present |
| Area | Less than 1 cm² | 1 cm² or more |
| Depth | Confined to skin and subcutaneous tissue | Reaching muscle, tendon or deeper |`,
        },
        {
          title: `IWGDF/IDSA infection classification`,
          content: `This classification grades the severity of infection and drives decisions on admission, route of antibiotic and surgery.

| Grade | Clinical description |
|---|---|
| 1 (uninfected) | No local or systemic signs of infection |
| 2 (mild) | At least two of: local swelling or induration, erythema more than 0.5 cm and up to 2 cm around the wound, local tenderness or pain, local warmth, purulent discharge; skin and subcutaneous tissue only; no systemic signs |
| 3 (moderate) | Erythema extending 2 cm or more from the wound margin, or infection of deeper structures (abscess, osteomyelitis, septic arthritis, fasciitis); no systemic signs |
| 4 (severe) | Any foot infection with systemic inflammatory response: at least two of temperature above 38 °C or below 36 °C, heart rate above 90/min, respiratory rate above 20/min or PaCO2 below 4.3 kPa, white cell count above 12 or below 4 x 10⁹/L or more than 10% band forms |

Osteomyelitis is added as "(O)" after grade 3 or 4, for example 3(O). Other causes of inflammation, such as gout, acute Charcot foot, fracture, thrombosis and venous stasis, must be excluded before calling a foot infected.`,
        },
        {
          title: `WIfI staging of the threatened limb`,
          content: `The Society for Vascular Surgery WIfI system grades Wound (0–3), Ischaemia (0–3) and foot Infection (0–3), and combines them into a clinical stage of 1–4 that estimates the one-year risk of amputation and the likely benefit of revascularisation; a fifth stage is reserved for the unsalvageable foot.

| Ischaemia grade | ABI | Ankle systolic pressure | Toe pressure or TcPO2 |
|---|---|---|---|
| 0 | 0.80 or more | Above 100 mmHg | 60 mmHg or more |
| 1 | 0.60–0.79 | 70–100 mmHg | 40–59 mmHg |
| 2 | 0.40–0.59 | 50–70 mmHg | 30–39 mmHg |
| 3 | 0.39 or less | Below 50 mmHg | Below 30 mmHg |

Wound grade runs from 0 (no ulcer, ischaemic rest pain) to 3 (extensive deep ulcer or gangrene involving forefoot and midfoot or full-thickness heel ulcer). Infection grade mirrors IWGDF/IDSA (0 uninfected to 3 severe). Stage 4 limbs carry a high amputation risk, and in stages 3 and 4 with significant ischaemia, revascularisation offers the greatest benefit.`,
        },
      ],
    },
    {
      title: `Clinical Assessment`,
      content: `Assessment has three aims: to find out why the ulcer formed, to judge how severe the threat to limb and life is, and to identify every factor that will stop it healing. It should be systematic, and both feet must be examined with the shoes and socks off.`,
      subsections: [
        {
          title: `History`,
          content: `- **The ulcer:** how and when it started, precipitating trauma (nail, burn, new shoes, hot water soak), duration, pain, discharge, odour, previous treatment including herbal or caustic applications.
- **Systemic symptoms:** fever, rigors, vomiting, confusion, loss of glycaemic control (high readings despite usual treatment are often the first sign of deep infection).
- **Diabetes:** type, duration, treatment, adherence, recent HbA1c, hypoglycaemia, other complications (retinopathy, nephropathy, previous ulcer or amputation).
- **Vascular symptoms:** claudication, rest pain that is worse at night and relieved by hanging the leg over the bed, smoking.
- **Comorbidity:** ischaemic heart disease, heart failure, stroke, renal disease and dialysis, vision, mobility, nutrition.
- **Social:** occupation, footwear, barefoot walking, who will dress the wound, ability to pay, distance from hospital, beliefs about amputation.`,
        },
        {
          title: `General examination`,
          content: `Look for sepsis (temperature, pulse, respiratory rate, blood pressure, mental state, capillary refill), dehydration and diabetic ketoacidosis or hyperosmolar state, pallor, nutritional status, and evidence of other end-organ damage. A patient with a severe diabetic foot infection is a sick medical patient first: recognise and resuscitate sepsis before planning surgery.`,
        },
        {
          title: `Examination of the foot`,
          content: `1. Inspect both feet, including between the toes and the heels: skin colour, dryness, fissures, callus, nail disease, fungal infection, deformity (claw or hammer toes, hallux valgus, prominent metatarsal heads, rocker-bottom midfoot), swelling and footwear wear patterns.
2. Describe any ulcer: site, size (length, width and depth in centimetres), edge, base (granulation, slough, necrosis), exposed tendon or bone, surrounding cellulitis (measure from the wound edge), discharge, odour and crepitus.
3. Feel for temperature difference between the feet, tenderness, fluctuance and induration; a hot, swollen, red foot with intact skin suggests acute Charcot foot or infection.
4. Probe the wound with a sterile blunt metal probe: a hard, gritty feel of bone is a positive probe-to-bone test.
5. Palpate the dorsalis pedis and posterior tibial pulses on both sides, and the popliteal and femoral pulses; note capillary refill and Buerger's sign.
6. Test sensation with a 10 g monofilament and a 128 Hz tuning fork; also test ankle reflexes.
7. Examine footwear inside and out for foreign bodies, rough seams and wear that shows abnormal loading.`,
        },
        {
          title: `Testing for loss of protective sensation`,
          content: `The 10 g Semmes–Weinstein monofilament is applied perpendicular to the skin with enough force to bend it, for about two seconds, at the plantar surface of the hallux and the first, third and fifth metatarsal heads, avoiding callus and ulcers. The patient's eyes are closed and they say "yes" when they feel it. The IWGDF method applies the filament three times at each site, one of them a sham application in which the filament is not applied, in random order. Protective sensation is present at a site if at least two of the three answers are correct, and absent if two of the three are wrong; it is then retested at that site. Loss of protective sensation at any site places the foot at risk.

The 128 Hz tuning fork is applied to the dorsum of the distal phalanx of the hallux; if vibration is not felt, test more proximally. Where neither instrument is available, the Ipswich Touch Test (lightly touching the tips of the first, third and fifth toes of each foot with the index finger for one to two seconds) is a validated alternative; failure to feel the touch at two or more of the six sites indicates loss of protective sensation.`,
        },
        {
          title: `Neuropathic versus ischaemic ulcer`,
          content: `| Feature | Neuropathic ulcer | Ischaemic ulcer |
|---|---|---|
| Site | Plantar pressure points (metatarsal heads, hallux, heel) | Toe tips, borders of foot, heel, between toes |
| Pain | Painless | Painful, unless neuropathy coexists |
| Edge | Punched out with surrounding callus | Irregular, no callus |
| Base | Pink granulation, bleeds on debridement | Pale, sloughy or necrotic, bleeds little |
| Foot temperature | Warm | Cool |
| Pulses | Palpable, often bounding | Weak or absent |
| Skin | Dry, fissured, distended veins | Thin, shiny, hairless, dependent rubor |
| Sensation | Lost | May be preserved |

Most ulcers in practice are neuroischaemic, with features of both.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations answer four questions: how sick is the patient, is there infection and of what, is the bone involved, and is there ischaemia that needs treatment? None replaces the clinical examination, and in a resource-limited setting the bedside tests (probe-to-bone, Doppler, monofilament) carry most of the weight.`,
      subsections: [
        {
          title: `Blood tests`,
          content: `- **Full blood count:** leucocytosis supports infection, but a normal count does not exclude severe infection; anaemia impairs healing.
- **Blood glucose, electrolytes, urea and creatinine:** look for hyperglycaemic emergencies, acute kidney injury from sepsis or dehydration, and baseline renal function before contrast or nephrotoxic antibiotics.
- **HbA1c:** reflects control over the previous two to three months.
- **ESR and C-reactive protein:** an ESR above 70 mm/h strongly supports osteomyelitis in a patient with a foot ulcer; CRP and procalcitonin help distinguish infected from uninfected ulcers and are useful to monitor response.
- **Blood cultures:** in every patient with systemic signs.
- **Albumin, lipid profile, ECG and, where indicated, echocardiography:** nutrition and cardiovascular risk before surgery.`,
        },
        {
          title: `Microbiology`,
          content: `Culture only clinically infected wounds. Superficial swabs grow colonising organisms and mislead. The preferred specimen is deep tissue taken by curettage or biopsy from the base of the cleaned and debrided ulcer, or pus aspirated from a deep collection. Bone obtained at surgery or by percutaneous biopsy (through intact skin where possible) is the reference standard for osteomyelitis, and allows both culture and histology. Send specimens before antibiotics if the patient is stable, but never delay antibiotics in a septic patient to obtain them.`,
        },
        {
          title: `Imaging for osteomyelitis`,
          content: `| Test | Role and interpretation |
|---|---|
| Plain radiograph | First imaging in every diabetic foot ulcer: shows cortical erosion, periosteal reaction, bone destruction, gas, foreign bodies and Charcot changes. Changes lag behind infection by two weeks or more, so repeat at 2–4 weeks if the first is normal and suspicion persists |
| MRI | Most accurate widely available test: marrow oedema with low T1 and high T2 signal in bone adjacent to an ulcer, sinus tracts and abscesses. Distinguishing osteomyelitis from acute Charcot foot can be difficult |
| White cell scan or PET-CT | Alternatives where MRI is contraindicated or unavailable; seldom available in our setting |
| Ultrasound | Detects collections, guides aspiration, and assesses arteries with Doppler |
| CT | Shows gas, cortical destruction and sequestra; useful for surgical planning when MRI is not available |

The probe-to-bone test is the bedside cornerstone. In a high-prevalence population (an infected, deep ulcer), a positive test makes osteomyelitis likely; in a low-prevalence population (a superficial, uninfected ulcer), a negative test makes it unlikely. Combining probe-to-bone with a plain radiograph and ESR is a practical diagnostic approach where MRI is not available.`,
        },
        {
          title: `Vascular assessment`,
          content: `Every patient with a diabetic foot ulcer needs a vascular assessment, even when the ulcer looks neuropathic.

- **Pulse palpation:** palpable pedal pulses do not exclude PAD, and absent pulses do not quantify it.
- **Hand-held Doppler waveforms:** a triphasic pedal waveform makes significant PAD unlikely; monophasic or absent signals indicate disease.
- **Ankle–brachial index (ABI):** ankle systolic pressure divided by the higher brachial pressure. An ABI below 0.9 indicates PAD. An ABI above 1.3 indicates incompressible, calcified arteries, and a normal-looking ABI in diabetes may also be falsely reassuring.
- **Toe pressure and toe–brachial index (TBI):** digital arteries calcify less, so toe pressures are more reliable in diabetes. A TBI below 0.7 suggests PAD.
- **Transcutaneous oxygen tension (TcPO2):** measures skin oxygenation.

The IWGDF advises urgent vascular imaging and consideration of revascularisation when the toe pressure is below 30 mmHg or the TcPO2 is below 25 mmHg (and, where only ankle measurements are possible, an ankle pressure below 50 mmHg or an ABI below 0.5), and in any ulcer that fails to improve after 4–6 weeks of good care despite less severe test results. A toe pressure of at least 30 mmHg or a TcPO2 of at least 25 mmHg makes healing more likely, and a TcPO2 above about 40 mmHg is favourable for healing of an amputation stump.`,
        },
        {
          title: `Anatomical arterial imaging`,
          content: `Imaging is done when revascularisation is being considered, not for diagnosis alone.

- **Duplex ultrasound:** non-invasive, cheap and repeatable, but operator-dependent and limited by calcification in the tibial arteries.
- **CT angiography:** fast and widely available in larger centres; calcification causes blooming artefact in crural vessels, and contrast load matters in renal impairment.
- **MR angiography:** good for crural and pedal vessels without iodinated contrast.
- **Digital subtraction angiography:** the reference standard, and can be combined with endovascular treatment in the same session. It must show the pedal arteries so that a target for bypass or angioplasty can be identified.`,
        },
      ],
    },
    {
      title: `Diabetic Foot Infection and Osteomyelitis`,
      content: `Infection is the commonest immediate reason a diabetic foot is amputated. The diagnosis is clinical, the severity grade determines where and how the patient is treated, and surgery is often more important than the choice of antibiotic.`,
      subsections: [
        {
          title: `Step-by-step approach`,
          content: `1. Decide whether the foot is infected using clinical signs, after excluding mimics such as acute Charcot foot and gout.
2. Grade severity with the IWGDF/IDSA classification and look specifically for osteomyelitis.
3. Admit all severe infections and moderate infections with complicating features (ischaemia, inability to comply, failed outpatient treatment, social circumstances).
4. Resuscitate and control glucose in severe infection; treat sepsis as for any other source.
5. Take deep tissue specimens, then start empirical antibiotics chosen by severity, recent antibiotic exposure and local resistance patterns.
6. Request urgent surgical review for any abscess, gas, necrotising infection, compartment syndrome or wet gangrene. Drain within hours, not days.
7. Assess perfusion in every case; if there is significant ischaemia, plan revascularisation as soon as infection is controlled, ideally within days.
8. Narrow antibiotics to culture results and clinical response; stop them when infection has resolved, not when the wound has healed.`,
        },
        {
          title: `Empirical antibiotic choice`,
          content: `Doses below are standard adult doses for normal renal function; adjust for renal impairment and follow the local antibiogram. Guidelines differ in detail, and the IWGDF/IDSA guideline deliberately does not name one preferred regimen.

| Severity | Likely organisms | Example regimens |
|---|---|---|
| Mild, no recent antibiotics | Staphylococcus aureus, streptococci | Oral flucloxacillin 500 mg–1 g 6-hourly, or oral cefalexin 500 mg 6-hourly, or oral amoxicillin–clavulanate 625 mg 8-hourly; clindamycin 300–450 mg 6–8-hourly in penicillin allergy |
| Moderate | Gram-positive cocci plus Gram-negative bacilli; anaerobes if necrotic or ischaemic | IV amoxicillin–clavulanate 1.2 g 8-hourly, or IV ceftriaxone 1–2 g daily plus IV metronidazole 500 mg 8-hourly |
| Severe | Polymicrobial including Pseudomonas and anaerobes | IV piperacillin–tazobactam 4.5 g 6–8-hourly, or a carbapenem (for example meropenem 1 g 8-hourly) where resistant Gram-negative organisms are likely |
| MRSA risk | Previous MRSA, high local prevalence | Add IV vancomycin (dose by weight and levels) or linezolid 600 mg 12-hourly |

Pseudomonas does not need empirical cover in temperate countries unless risk factors exist, but the IWGDF acknowledges that it is commoner in warm climates and with frequent wet dressings, so cover is reasonable in a moderate or severe infection in Nigeria.`,
        },
        {
          title: `Duration of antibiotic therapy`,
          content: `| Situation | Suggested duration (IWGDF/IDSA 2023) |
|---|---|
| Skin and soft tissue infection | 1–2 weeks; up to 3–4 weeks if improving slowly or with severe ischaemia |
| Osteomyelitis with all infected bone resected, clean bone margin and no residual soft tissue infection | Short course of a few days (commonly 2–5 days) after surgery; treat any remaining soft tissue infection for its own duration |
| Osteomyelitis after resection with residual infected bone (positive margin) | About 3 weeks |
| Osteomyelitis treated without surgery | 6 weeks |

Antibiotics are not given to "help an uninfected ulcer heal" or to prevent infection. This practice breeds resistance and does not improve healing.`,
        },
        {
          title: `Surgery versus antibiotics for osteomyelitis`,
          content: `Osteomyelitis of the forefoot can be treated by antibiotics alone, by surgical resection of infected bone, or by both. Antibiotics alone are reasonable for small forefoot lesions without necrosis, abscess or exposed bone, in a well-perfused foot, especially when surgery would destabilise the foot. Surgery is preferred when there is a sequestrum, extensive bone destruction, exposed bone, abscess, necrosis, a non-healing ulcer over the infected bone, or failure of medical treatment. Typical operations are excision of a metatarsal head, resection of a phalanx, ray amputation or calcanectomy. In our setting, where prolonged antibiotics and repeated imaging are expensive and adherence is difficult, a limited resection of infected bone is often the more reliable and cheaper option.`,
        },
      ],
    },
    {
      title: `Gangrene and the Septic Diabetic Foot`,
      content: `Gangrene in the diabetic foot arises from ischaemia, infection or both. Distinguishing dry from wet gangrene, and recognising the necrotising or gas-forming infection, is the single most important bedside judgement in this subject, because it decides whether the patient goes to theatre tonight or can be planned for later.`,
      subsections: [
        {
          title: `Dry versus wet gangrene`,
          content: `| Feature | Dry gangrene | Wet gangrene |
|---|---|---|
| Mechanism | Gradual arterial occlusion without infection | Infection with septic thrombosis, often on ischaemia |
| Appearance | Black, hard, shrivelled, mummified | Swollen, moist, grey-green or black, blistered |
| Line of demarcation | Clear, with a red line of separation | Poorly defined; spreading |
| Odour and discharge | None | Foul, purulent |
| Systemic upset | Minimal | Sepsis, often severe |
| Urgency | Elective: assess and revascularise; may auto-amputate | Emergency: resuscitate, antibiotics, debride or amputate within hours |

Dry gangrene of a toe in a well patient is not an emergency. It is kept dry and clean (painting with povidone–iodine helps), the circulation is assessed and improved if possible, and amputation is done once perfusion allows healing. The great error is to amputate a dry ischaemic toe without assessing the circulation, producing a larger wound that does not heal and a cascade of higher amputations.`,
        },
        {
          title: `Necrotising and gas-forming infection`,
          content: `Necrotising soft tissue infection of the diabetic foot is polymicrobial in most cases, with anaerobes and Gram-negative organisms; clostridial gas gangrene is less common but devastating. Warning signs are:

- Pain or toxicity out of proportion to the visible skin changes, though neuropathy may abolish pain.
- Rapid spread of erythema or oedema over hours, dusky or bronzed skin, haemorrhagic bullae and skin necrosis.
- Crepitus, or gas on the radiograph tracking along tissue planes.
- Grey, "dishwater" discharge and a foul smell.
- Severe sepsis, acidosis and uncontrolled hyperglycaemia.

These patients need resuscitation, broad-spectrum IV antibiotics including anaerobic cover, and radical surgical debridement within hours. Delay is measured in lost tissue and lost lives.`,
        },
        {
          title: `Emergency management of the septic foot`,
          content: `1. Resuscitate: oxygen, IV access, crystalloid, blood cultures, lactate, urine output monitoring, and treatment of diabetic ketoacidosis or hyperosmolar state with a variable-rate IV insulin infusion.
2. Start empirical broad-spectrum IV antibiotics within the first hour of recognising sepsis.
3. Obtain a plain radiograph of the foot for gas, foreign body and bone destruction.
4. Assess perfusion quickly by pulses and Doppler, but do not delay drainage of sepsis for vascular imaging.
5. Take the patient to theatre urgently for incision, drainage and debridement of all necrotic and infected tissue, opening every involved compartment and tendon sheath.
6. If the foot is unsalvageable with life-threatening sepsis, perform a guillotine (open) amputation, usually at the ankle or just above it, to control sepsis rapidly, followed by a definitive below-knee amputation days later once the patient is stable.
7. Return to theatre at 24–48 hours for a second look, and repeat as often as needed until the wound is clean.
8. Once sepsis is controlled, complete vascular assessment and revascularise if needed before definitive closure or reconstruction.`,
        },
        {
          title: `Principles of incision and drainage`,
          content: `- Incisions follow the path of infection and the anatomy of the compartments, not the convenience of the skin. A medial longitudinal incision decompresses the medial and central plantar spaces; dorsal incisions decompress the interosseous compartments.
- Avoid weight-bearing areas of the heel and metatarsal heads where possible, and preserve viable plantar skin, which cannot be replaced.
- Follow pus proximally along tendon sheaths; infected tendons are excised, because dead tendon acts as a wick for infection.
- Remove all necrotic tissue and infected bone back to bleeding, healthy tissue; send deep tissue and bone for culture and histology.
- Leave the wound open, packed loosely or under negative pressure wound therapy once bleeding has stopped and necrosis is removed.
- Release the tourniquet before closing any wound, and in an ischaemic foot avoid using one at all.`,
        },
      ],
    },
    {
      title: `Management of the Diabetic Foot Ulcer`,
      content: `The IWGDF summarises ulcer care in six components: relief of pressure and protection of the ulcer, restoration of tissue perfusion, treatment of infection, metabolic control and treatment of comorbidity, local wound care, and education of the patient and family. All six must run together. An ulcer that is debrided and dressed perfectly but walked on every day will not heal.`,
      subsections: [
        {
          title: `Offloading: the treatment most often missed`,
          content: `A plantar neuropathic ulcer heals only if pressure is taken off it. Because the patient feels no pain, he will walk on the ulcer unless prevented.

| Option | Use and comments |
|---|---|
| Non-removable knee-high device: total contact cast (TCC) or a walker made irremovable | First choice for neuropathic plantar forefoot and midfoot ulcers; heals more ulcers faster than removable devices because the patient cannot take it off |
| Removable knee-high walker | When a non-removable device is contraindicated or not tolerated; effective only if worn all the time |
| Ankle-high device, forefoot or cast shoe, felted foam | When knee-high devices are unavailable or unsuitable |
| Crutches, wheelchair, bed rest | Adjuncts; bed rest is impractical long term and carries risks |
| Surgical offloading | Achilles tendon lengthening or gastrocnemius recession for forefoot ulcers, metatarsal head resection, digital flexor tenotomy for toe-tip ulcers |

A total contact cast should not be used in a foot with uncontrolled infection, significant ischaemia or a heel ulcer with poor perfusion. In resource-limited settings, a well-padded plaster below-knee cast with a window or a locally made walker, together with crutches, can substitute when a formal TCC service is not available, provided the skin is checked regularly.`,
        },
        {
          title: `Debridement`,
          content: `Sharp debridement with a scalpel, scissors or curette removes callus, slough, necrotic tissue and the non-healing edge, converting a chronic wound into an acute one. It decompresses the wound, reveals its true depth and allows proper probing and deep sampling.

- In a neuropathic foot, debridement can be done at the bedside or in clinic without anaesthesia, repeated as often as necessary, usually weekly.
- In an ischaemic foot, be cautious: aggressive debridement of a dry ischaemic wound before revascularisation can enlarge it. Remove only loose slough and drain pus until perfusion has been improved.
- Larval (maggot) therapy, enzymatic and hydrosurgical debridement are alternatives when sharp debridement is not possible, but none is superior to sharp debridement.`,
        },
        {
          title: `Wound care and dressings`,
          content: `Dressings should keep the wound moist but not wet, absorb exudate, protect the surrounding skin and allow inspection. The IWGDF guidelines find no evidence that one dressing type heals diabetic foot ulcers better than another, with a few specific exceptions, so cost, availability and exudate level should guide choice. The IWGDF advises against using antimicrobial dressings (silver or iodine products) with the aim of speeding healing; an antiseptic such as dilute povidone–iodine may still be used for short periods on an infected wound alongside systemic treatment, but it does not replace debridement or antibiotics.

Adjuncts with some evidence in specific situations include:

- **Negative pressure wound therapy:** for post-operative wounds after debridement or minor amputation, to promote granulation and allow delayed closure or grafting.
- **Sucrose-octasulfate impregnated dressings:** in non-infected neuroischaemic ulcers that fail standard care.
- **Autologous leucocyte, platelet and fibrin patch:** in hard-to-heal ulcers where available.
- **Hyperbaric oxygen therapy:** considered for non-healing neuroischaemic or ischaemic ulcers despite best care, where available.
- **Topical oxygen therapy:** may be considered as an adjunct for non-healing ulcers.

Locally popular treatments such as honey or sugar dressings are inexpensive, but evidence for them in diabetic foot ulcers is weak; they must never replace offloading, debridement, infection control and revascularisation. Caustic herbal pastes and hot water soaks cause burns and must be firmly discouraged.`,
        },
        {
          title: `Closing the wound: the reconstructive ladder`,
          content: `After debridement, infection control and, where needed, revascularisation, many wounds are large and expose tendon or bone. Leaving every wound to heal by secondary intention means months of dressings, prolonged admission and a fragile scar on a weight-bearing surface. The plastic surgeon's role is to close the wound reliably once the foot is ready.

Prerequisites before any closure:

- Infection controlled: no residual necrosis or pus, and a healthy granulating or freshly debrided bed; bone margins clear where osteomyelitis was present.
- Adequate perfusion at the wound, if necessary after revascularisation; closure in a foot with a toe pressure below 30 mmHg usually fails.
- Glycaemic control, correction of anaemia and hypoalbuminaemia, and cessation of smoking.
- A plan for offloading the repaired area after surgery.

| Option | Typical use | Comments |
|---|---|---|
| Secondary intention, often with NPWT | Small wounds, or to prepare a bed for grafting | Slow; NPWT speeds granulation over exposed structures |
| Delayed primary closure | Clean wounds after debridement or minor amputation | Only without tension; avoid closing over residual infection |
| Split-thickness skin graft | Granulating beds on the dorsum, the sides of the foot or non-weight-bearing areas | Cheap and widely available; breaks down on plantar weight-bearing skin and will not take on bare bone or tendon without paratenon or periosteum |
| Local random or digital flaps | Small defects over a metatarsal head or toe; toe fillet flap after ray amputation | The toe fillet flap uses tissue that would otherwise be discarded |
| Local axial flaps | Weight-bearing heel and midfoot defects, for example the medial plantar artery flap | Replaces glabrous sole with like tissue; needs an intact posterior tibial supply |
| Pedicled reverse sural artery flap | Heel, ankle and distal leg defects | Robust in many hands, but venous congestion and failure are commoner in diabetes and PAD |
| Free tissue transfer (for example anterolateral thigh or gracilis) | Large defects in a carefully selected, well-revascularised patient | Feasible in specialist centres; needs a reliable recipient artery, often after bypass |

The best reconstruction is the simplest one that gives durable, sensate or well-padded cover on the weight-bearing surface. Whatever the method, the repaired foot still lacks protective sensation and must go back into protective footwear, or the ulcer will recur at the edge of the repair.`,
        },
        {
          title: `Metabolic and systemic care`,
          content: `- **Glycaemic control:** most inpatients with infection need insulin; use a variable-rate IV insulin infusion in sepsis, ketoacidosis or the perioperative period, then a basal–bolus regimen. Avoid hypoglycaemia, which is common when sepsis resolves and appetite returns.
- **Cardiovascular protection:** statin, antiplatelet therapy in symptomatic PAD, blood pressure control and smoking cessation reduce cardiovascular death, which is the commonest cause of death in these patients.
- **Nutrition:** correct protein–energy malnutrition and anaemia; involve the dietitian.
- **Renal function:** adjust antibiotic doses, minimise contrast and avoid nephrotoxins.
- **Oedema:** treat heart failure and dependent oedema, which slow healing.`,
        },
        {
          title: `Monitoring progress`,
          content: `Measure the ulcer at every visit and photograph it. An ulcer that has not reduced in area by about 50% after four weeks of good standard care is unlikely to heal and should be reassessed: is offloading really happening, is there ischaemia, is there undiagnosed osteomyelitis, is the diagnosis correct? A biopsy is needed for an atypical ulcer that fails to heal, because a squamous cell carcinoma (Marjolin ulcer), Kaposi sarcoma or amelanotic melanoma can masquerade as a diabetic ulcer, particularly on the sole of an African patient.`,
        },
      ],
    },
    {
      title: `Peripheral Artery Disease and Revascularisation`,
      content: `Ischaemia is the factor that most often decides whether a diabetic foot ulcer heals or ends in amputation. A foot with infection and ischaemia is in more danger than a foot with either alone, and both must be treated urgently.`,
      subsections: [
        {
          title: `When to revascularise`,
          content: `- Consider urgent vascular imaging and revascularisation when toe pressure is below 30 mmHg, TcPO2 is below 25 mmHg, or the WIfI stage indicates high benefit.
- Consider it also in any ulcer that does not improve within 4–6 weeks despite good standard care, whatever the bedside test results.
- Do not revascularise when the risk–benefit ratio is clearly unfavourable: a bedbound patient with severe frailty, a short life expectancy, or a foot already beyond salvage, where primary amputation is more appropriate.
- In a foot with infection and ischaemia, drain sepsis first and revascularise as soon as possible afterwards, ideally within days, because ongoing ischaemia lets infection progress.`,
        },
        {
          title: `Endovascular versus open surgery`,
          content: `The choice depends on the anatomy, the availability of a good vein, the patient's fitness and local expertise.

| Feature | Endovascular (angioplasty, with or without stent) | Open bypass (usually with autologous vein) |
|---|---|---|
| Best suited to | Short or multiple tibial lesions, frail patients, no usable vein | Long occlusions, good great saphenous vein, a suitable distal target, fitter patients |
| Anaesthesia | Local, with sedation | Regional or general |
| Durability | Lower, with more re-interventions | Better long-term patency with vein |
| Contrast load | Yes, a concern in renal disease | Less, but an operative risk |

Global vascular guidelines suggest that in a patient fit for surgery with a usable great saphenous vein and long-segment disease, vein bypass is often preferred; endovascular therapy is first choice in many others. Healing is monitored clinically and by repeat perfusion measurements after the procedure. Where neither service exists, as in many Nigerian hospitals, early referral to a centre that provides them, before the foot is lost, is the correct decision.`,
        },
        {
          title: `Medical treatment of PAD`,
          content: `All patients with diabetes and PAD need smoking cessation, a high-intensity statin, antiplatelet therapy (for example aspirin 75 mg daily or clopidogrel 75 mg daily in symptomatic disease), blood pressure and glucose control. Some guidelines add low-dose rivaroxaban 2.5 mg twice daily with aspirin in selected patients after revascularisation or with high cardiovascular risk; this choice should be individualised because of bleeding risk. Vasodilators such as pentoxifylline have no proven role in healing diabetic foot ulcers. These drugs reduce cardiovascular death but do not substitute for revascularisation of the threatened limb.`,
        },
      ],
    },
    {
      title: `Amputation: Indications, Level and Technique`,
      content: `Amputation is not a failure of treatment when it is the right operation at the right level at the right time. It can be life-saving, and a well-performed below-knee amputation with a good prosthesis may give a better life than months of futile salvage. The goals are to remove all dead and infected tissue, to achieve primary healing at the most distal level that will heal, and to leave a functional stump for walking.`,
      subsections: [
        {
          title: `Indications`,
          content: `- **Life-threatening sepsis:** wet gangrene, necrotising infection or extensive sepsis that cannot be controlled by debridement alone.
- **Extensive tissue loss:** where the remaining foot would not be functional, for example loss of most of the heel or of the whole forefoot and midfoot.
- **Non-reconstructable ischaemia:** with gangrene, uncontrollable rest pain or a non-healing ulcer, where revascularisation is not possible or has failed.
- **Patient choice:** after long, failed attempts at salvage, some patients reasonably prefer amputation and rehabilitation.
- **Non-walking patients:** with flexion contracture, where a below-knee stump would be pressure-damaged, an above-knee or through-knee amputation is often better.`,
        },
        {
          title: `Minor amputations`,
          content: `| Operation | Indication | Key points |
|---|---|---|
| Toe amputation | Gangrene or osteomyelitis of a lesser toe | Remove the infected phalanges; disarticulation at the MTP joint exposes cartilage, so excising the metatarsal head articular surface is sometimes preferred |
| Hallux amputation | Gangrene or osteomyelitis of the great toe | Preserve the base of the proximal phalanx where possible to keep plantar fascia function; loss of the hallux shifts pressure to the second metatarsal |
| Ray amputation | Toe gangrene or osteomyelitis extending to the metatarsal head | Racquet incision; remove toe and part of metatarsal; leave open if infected; single central rays are well tolerated, multiple rays less so |
| Transmetatarsal amputation (TMA) | Gangrene or infection of several toes or the forefoot | Long plantar flap; bevel the metatarsals in a smooth parabola; consider tendo-Achilles lengthening to prevent equinus |
| Lisfranc and Chopart | More proximal forefoot loss | Prone to equinus and varus deformity; need tendon balancing (Achilles lengthening, tibialis anterior transfer) |
| Syme amputation | Hindfoot preservation not possible but heel pad viable | Through the ankle with the heel pad brought forward; needs good heel perfusion |

Partial foot amputations heal only with adequate perfusion and offloading, and they create new pressure points. Specialist footwear and lifelong surveillance are needed.`,
        },
        {
          title: `Major amputations`,
          content: `- **Transtibial (below-knee) amputation:** the preferred major amputation because preservation of the knee greatly improves the chance of walking with a prosthesis. The standard technique uses a long posterior myocutaneous flap (Burgess), dividing the tibia about 12–15 cm below the knee joint line, bevelling the anterior tibia and dividing the fibula 1–2 cm shorter. Skew flaps are an alternative.
- **Through-knee amputation:** gives a long, end-bearing stump with strong thigh muscles; useful in non-walkers and some walkers when below-knee healing is doubtful.
- **Transfemoral (above-knee) amputation:** heals more reliably in severe ischaemia but greatly increases the energy cost of walking; many elderly patients with diabetes will not walk on an above-knee prosthesis.

General principles: handle tissue gently, avoid tension on closure, divide nerves sharply under gentle traction so they retract, secure haemostasis, use myodesis or myoplasty to stabilise muscle, drain the wound if needed, and protect the stump from flexion contracture (a rigid dressing or a board for the below-knee stump).`,
        },
        {
          title: `Choosing the level`,
          content: `The level is decided by the extent of infection and necrosis, the blood supply at the proposed level and the patient's functional potential.

- Clinical signs at the level of the proposed flaps: healthy, warm, non-oedematous skin and bleeding at incision.
- Palpable pulse immediately above the level, or a good Doppler signal.
- TcPO2 at the proposed flap site: values above about 40 mmHg predict healing; values below about 20 mmHg predict failure.
- Functional potential: a patient who walked before is likely to benefit most from a below-knee level; a bedbound patient with knee contracture may do better with a through-knee or above-knee level.

In emergency sepsis, a two-stage approach (guillotine amputation then definitive amputation) gives better healing of the definitive stump than a one-stage amputation through contaminated tissue.`,
        },
        {
          title: `After amputation`,
          content: `Early mobilisation, stump care, prevention of contracture, phantom pain management, physiotherapy and early prosthetic fitting determine whether the patient walks again. The remaining foot is now at very high risk: it carries extra load, and the same neuropathy and arterial disease affect it. A large proportion of patients with a major amputation go on to lose the other limb within a few years. The contralateral foot must be examined at every visit and protected with suitable footwear.`,
        },
      ],
    },
    {
      title: `Charcot Neuroarthropathy`,
      content: `Charcot neuroarthropathy (Charcot foot) is a progressive, inflammatory destruction of the bones and joints of the insensate foot. It is easily mistaken for cellulitis, gout, deep vein thrombosis or a sprain, and a missed diagnosis leads to severe deformity, ulceration over the deformity, osteomyelitis and amputation.`,
      subsections: [
        {
          title: `Pathogenesis and presentation`,
          content: `Two theories combine. The neurotraumatic theory holds that repetitive unfelt trauma damages bones and joints. The neurovascular theory holds that autonomic neuropathy increases bone blood flow and osteoclastic resorption. Minor trauma then triggers an uncontrolled inflammatory cascade mediated by pro-inflammatory cytokines and the RANKL pathway, causing osteolysis, fractures and dislocation.

The typical patient has long-standing diabetes and dense neuropathy and presents with a hot, red, swollen foot, often after minor trauma, with little or no pain. The temperature of the affected foot is usually more than 2 °C higher than the opposite foot. The skin is intact, which helps to distinguish it from infection, although the two can coexist.`,
        },
        {
          title: `Stages and patterns`,
          content: `| Eichenholtz stage | Clinical and radiological features |
|---|---|
| 0 (prodromal) | Hot, swollen foot; radiographs normal; MRI shows bone marrow oedema and microfractures |
| I (fragmentation) | Bone fragmentation, joint subluxation and dislocation; foot hot and swollen |
| II (coalescence) | Absorption of debris, sclerosis, early fusion; swelling and warmth subside |
| III (consolidation) | Bony healing in a stable but often deformed position (rocker-bottom foot) |

The Eichenholtz stages describe activity over time; an anatomical classification describes where the destruction is, which predicts deformity and stability. The Sanders–Frykberg patterns are the most widely taught:

| Pattern | Joints involved | Clinical significance |
|---|---|---|
| I | Forefoot: metatarsophalangeal and interphalangeal joints | Least deforming; may resemble osteomyelitis |
| II | Tarsometatarsal (Lisfranc) joints | Common; rocker-bottom collapse and plantar ulceration |
| III | Naviculocuneiform, talonavicular and calcaneocuboid (Chopart) joints | Common; collapse of the arch, often with pattern II |
| IV | Ankle and subtalar joints | Unstable, deforms quickly; high risk of ulceration over the malleoli and of major amputation |
| V | Calcaneus (posterior tubercle) | Rare; avulsion fracture weakens push-off |

The midfoot (patterns II and III) is the commonest site, producing collapse of the arch and a rocker-bottom foot with a plantar prominence that ulcerates. Hindfoot and ankle involvement is less common but more unstable, and usually needs longer immobilisation and earlier surgical opinion.`,
        },
        {
          title: `Management`,
          content: `1. Suspect Charcot foot in any hot, swollen foot in a patient with neuropathy, and obtain bilateral radiographs; if they are normal and suspicion remains, MRI shows the active stage 0 changes.
2. Immobilise and offload immediately with a non-removable knee-high device, usually a total contact cast, changed every one to two weeks. A removable walker is a second choice.
3. Continue offloading until remission: resolution of swelling and redness, and a temperature difference between the feet of less than about 2 °C maintained on repeated measurement, with radiological consolidation. This commonly takes several months.
4. Transition gradually to a Charcot restraint orthotic walker and then custom footwear with moulded insoles.
5. Reserve surgery (exostectomy of a plantar prominence, arthrodesis, deformity correction with internal or external fixation) for unstable deformity, recurrent ulceration over a bony prominence that cannot be accommodated, or failure of conservative care.

Bisphosphonates and other drugs have not been shown to change outcome and are not recommended routinely.`,
        },
        {
          title: `Charcot foot or osteomyelitis?`,
          content: `| Feature | Acute Charcot foot | Osteomyelitis |
|---|---|---|
| Skin | Usually intact | Usually an ulcer that probes to bone |
| Site | Midfoot joints, multiple bones | Forefoot or heel, under the ulcer |
| Systemic signs | Absent | May be present |
| Elevation test | Redness often fades on elevation | Redness persists |
| MRI | Periarticular, multiple-bone marrow oedema; no sinus tract | Focal marrow change adjacent to ulcer, sinus tract, abscess |

When doubt remains, bone biopsy settles the question.`,
        },
      ],
    },
    {
      title: `Complications, Prognosis and Special Groups`,
      content: `The diabetic foot is a marker of systemic disease. Patients die more often from heart attack, stroke, renal failure and sepsis than from the foot itself, and the foot ulcer should prompt a full review of cardiovascular and renal risk.`,
      subsections: [
        {
          title: `Complications`,
          content: `- **Local:** spreading infection, abscess, osteomyelitis, septic arthritis, tendon necrosis, compartment syndrome, gangrene, non-healing, recurrence and malignant change in a chronic ulcer.
- **Systemic:** sepsis and septic shock, diabetic ketoacidosis and hyperosmolar state, acute kidney injury, myocardial infarction, stroke, venous thromboembolism and hospital-acquired pneumonia.
- **After surgery:** stump breakdown, wound infection, re-amputation at a higher level, flexion contracture, phantom limb pain, falls and depression.
- **Social and psychological:** loss of work and income, dependence, depression and family financial hardship.`,
        },
        {
          title: `Prognosis`,
          content: `Outcomes depend on the presence of ischaemia, infection and renal failure, the size and depth of the ulcer, and the speed of referral to a multidisciplinary team. Healing rates are lower and amputation rates higher in neuroischaemic than in purely neuropathic ulcers. Recurrence is common, and remission requires lifelong care. Mortality after a diabetic foot ulcer is high, and after a major amputation it is higher still, so cardiovascular risk management is part of foot care. Multidisciplinary foot services in several countries have been associated with substantial reductions in major amputation rates, which is the strongest argument for organising them in our hospitals.`,
        },
        {
          title: `Special groups`,
          content: `- **Children and adolescents:** diabetic foot ulceration is rare in childhood because neuropathy and PAD take years to develop. Adolescents and young adults with poorly controlled type 1 diabetes of long duration can develop neuropathy, so foot examination and education begin in childhood clinics. A foot ulcer in a child with diabetes should prompt a search for trauma, ill-fitting shoes and poor control.
- **The elderly:** frailty, cognitive impairment, poor vision, inability to reach or see the feet, living alone and multiple comorbidities all increase risk. Shared decisions about salvage versus primary amputation must take into account realistic walking potential and life expectancy.
- **Pregnancy:** active foot ulceration is uncommon, but women with pre-existing diabetes and neuropathy should have foot examination and protection during pregnancy. Imaging choice must consider the fetus (MRI without gadolinium where possible), and antibiotic choice must avoid drugs harmful in pregnancy such as tetracyclines and fluoroquinolones where alternatives exist.
- **Chronic kidney disease and dialysis:** these patients have the highest risk of ulceration, calcified arteries, poor healing and amputation, and need the most frequent foot surveillance.
- **People living with HIV:** comorbid infection and drug interactions complicate care; screen and manage alongside the HIV clinic.`,
        },
      ],
    },
    {
      title: `Prevention and Practice in a Resource-Limited Setting`,
      content: `Prevention is cheaper, simpler and more effective than any operation in this lecture. Most of it needs no technology: a monofilament, the clinician's hands, education and suitable footwear.`,
      subsections: [
        {
          title: `IWGDF risk stratification`,
          content: `| Risk category | Characteristics | Suggested screening frequency |
|---|---|---|
| 0 (very low) | No LOPS and no PAD | Once a year |
| 1 (low) | LOPS or PAD | Every 6–12 months |
| 2 (moderate) | LOPS + PAD, or LOPS + foot deformity, or PAD + foot deformity | Every 3–6 months |
| 3 (high) | LOPS or PAD with one or more of: history of foot ulcer, a minor or major amputation, end-stage renal disease | Every 1–3 months |

Every person with diabetes should have a foot examination at diagnosis and at least once a year, and the result should be recorded with a risk category, not just "feet normal".`,
        },
        {
          title: `The five cornerstones of prevention`,
          content: `1. Identify the at-risk foot by annual screening.
2. Inspect and examine the at-risk foot regularly at the frequency set by the risk category.
3. Educate the patient, family and health workers: daily self-inspection (with a mirror or a relative), washing and careful drying between toes, moisturising dry skin but not between toes, cutting nails straight across, never walking barefoot indoors or outdoors, checking water temperature with the hand or elbow, checking shoes before wearing, and seeking help on the same day for any wound, swelling or colour change.
4. Ensure routine wearing of appropriate footwear: well-fitting, with enough room for the toes, and for high-risk feet, therapeutic footwear with custom insoles that reduces plantar pressure.
5. Treat pre-ulcerative signs: remove callus, treat fungal infection and fissures, manage ingrown nails and blisters, and correct deformities where appropriate.`,
        },
        {
          title: `Adapting care to our setting`,
          content: `- **Organise a team:** even without a formal foot clinic, a surgeon, physician or endocrinologist, nurse, physiotherapist and orthotist can agree a shared pathway and a weekly joint review.
- **Use cheap, validated tools:** the monofilament, the Ipswich Touch Test, a hand-held Doppler, the probe-to-bone test, SINBAD and the IWGDF/IDSA classification need no expensive equipment.
- **Rational antibiotics:** use a local antibiogram, take deep tissue cultures, avoid antibiotics for uninfected ulcers, and stop them when infection resolves.
- **Low-cost offloading:** locally made walkers, plaster casts, felt padding and crutches are better than no offloading.
- **Footwear:** work with local shoemakers to produce wide, deep, closed shoes; discourage open slippers and barefoot walking.
- **Counselling about amputation:** start early, involve the family and religious leaders where appropriate, explain clearly that delay can cost a higher limb level or life, and record the discussion.
- **Referral:** refer early for revascularisation when ischaemia is suspected, before gangrene makes salvage impossible.
- **Community outreach:** train primary health care workers, community health extension workers and patent medicine vendors to recognise the at-risk foot and refer early; work with diabetes associations and the media.
- **Financial access:** enrolment in health insurance and hospital social welfare support reduce discharge against medical advice.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Diabetic foot disease results from neuropathy, peripheral artery disease and infection acting together; most ulcers are neuropathic or neuroischaemic and arise at sites of high plantar pressure after unfelt trauma.`,
    `Every diabetic foot ulcer should be treated as an emergency and managed by a multidisciplinary team from the first day.`,
    `Loss of protective sensation is diagnosed with the 10 g monofilament, a 128 Hz tuning fork or the Ipswich Touch Test; together with a history of previous ulcer or amputation it is among the strongest predictors of ulceration.`,
    `Wagner grades depth and gangrene; the University of Texas system adds infection and ischaemia; SINBAD (0–6) is recommended by the IWGDF for communication; WIfI stages the threatened limb.`,
    `Infection is a clinical diagnosis graded by the IWGDF/IDSA system; severe infection means systemic inflammatory response and needs admission, IV antibiotics and often urgent surgery.`,
    `Culture deep tissue or bone, not superficial swabs; give antibiotics only for infected wounds, and stop them when infection resolves, not when the ulcer heals.`,
    `A positive probe-to-bone test in an infected, deep ulcer makes osteomyelitis likely; plain radiographs lag by two weeks or more and MRI is the most accurate widely available imaging.`,
    `ABI is unreliable in diabetes because of medial calcification; toe pressures, TBI, TcPO2 and Doppler waveforms are more reliable, and toe pressure below 30 mmHg or TcPO2 below 25 mmHg calls for urgent vascular imaging.`,
    `Offloading with a non-removable knee-high device is the most effective treatment for neuropathic plantar ulcers and the one most often omitted.`,
    `Wet gangrene and necrotising infection are surgical emergencies needing resuscitation, antibiotics and debridement or guillotine amputation within hours; dry gangrene is assessed and revascularised before amputation.`,
    `Below-knee amputation is preferred over above-knee when it will heal, because knee preservation greatly improves walking with a prosthesis.`,
    `Acute Charcot foot presents as a hot, swollen, often painless foot with intact skin; it needs immediate offloading in a non-removable cast until remission.`,
    `Recurrence after healing is the rule, so the healed foot is in remission and needs lifelong risk-based surveillance, education and footwear.`,
  ],

  examTips: [
    `When asked to classify a diabetic foot ulcer, give Wagner for completeness, but show depth by adding the University of Texas or SINBAD score and the IWGDF/IDSA infection grade; examiners reward candidates who know that Wagner ignores ischaemia.`,
    `In a long case, always examine both feet with shoes and socks off, examine the shoes, test sensation with a monofilament and palpate all pulses including the popliteal and femoral; then state the risk category.`,
    `Explain why the ABI is unreliable in diabetes (medial calcification gives falsely high or incompressible readings) and name the alternatives (toe pressure, TBI, TcPO2, Doppler waveforms).`,
    `In a management question, list the six components of ulcer care (offloading, perfusion, infection, metabolic control, wound care, education) before discussing dressings; examiners look for offloading first.`,
    `Be able to state the thresholds: ESR above 70 mm/h for osteomyelitis, toe pressure below 30 mmHg or TcPO2 below 25 mmHg for urgent vascular assessment, temperature difference above 2 °C for active Charcot foot, and 50% area reduction at four weeks as a predictor of healing.`,
    `For the septic foot, describe a two-stage approach (guillotine amputation followed by definitive below-knee amputation) and explain why it improves stump healing.`,
    `Fellowship candidates should be able to draw the plantar compartments, describe the angiosomes of the foot and justify the incision used to drain a deep plantar abscess.`,
  ],

  clinicalPearls: [
    `Unexplained rise in blood glucose in a patient with a foot ulcer is deep infection until proven otherwise, even without fever or leucocytosis.`,
    `Dorsal swelling of the foot in a patient with a plantar ulcer usually means pus has spread deeply through the plantar compartments; examine and image accordingly.`,
    `A palpable popliteal pulse does not exclude ischaemia of the foot; diabetic atherosclerosis typically affects the tibial arteries below the knee.`,
    `A hot, swollen, red foot with intact skin in a neuropathic patient is acute Charcot foot until proved otherwise; elevate the leg for a few minutes, and Charcot redness often fades while cellulitis does not.`,
    `Do not aggressively debride a dry, ischaemic wound before revascularisation; you will make the wound bigger without making it heal.`,
    `Toe tip ulcers in a clawed toe often heal after a simple percutaneous flexor tenotomy, which straightens the toe and removes pressure from the tip.`,
    `Look inside the shoe: a stone, a nail or a rough seam can explain a recurrent ulcer that keeps appearing at the same site.`,
    `An ulcer on the sole of an African patient that does not behave like a diabetic ulcer should be biopsied; acral melanoma and squamous cell carcinoma can masquerade as chronic ulcers.`,
  ],

  commonMistakes: [
    `Treating a plantar neuropathic ulcer with dressings and antibiotics while the patient continues to walk on it without offloading.`,
    `Sending superficial wound swabs and treating whatever grows, rather than deep tissue or bone specimens from clinically infected wounds.`,
    `Relying on a normal or high ABI to exclude peripheral artery disease in a patient with diabetes and calcified arteries.`,
    `Amputating a dry gangrenous toe without assessing and improving the circulation, producing a non-healing wound and a series of higher amputations.`,
    `Delaying surgical drainage of a septic foot to wait for imaging, cultures or "control of blood sugar"; the sugar will not come under control until the pus is drained.`,
    `Misdiagnosing acute Charcot foot as cellulitis or gout and treating it with antibiotics while the patient keeps walking on a collapsing midfoot.`,
    `Continuing antibiotics for weeks until the ulcer heals, or giving them for uninfected ulcers, which breeds resistance without improving healing.`,
    `Discharging a patient after ulcer healing without risk stratification, education, footwear and a follow-up plan, so that the ulcer recurs within months.`,
  ],

  references: [
    `Schaper NC, van Netten JJ, Apelqvist J, Bus SA, Fitridge R, Game F, Monteiro-Soares M, Senneville E; IWGDF Editorial Board. Practical guidelines on the prevention and management of diabetes-related foot disease (IWGDF 2023 update). Diabetes Metab Res Rev. 2024;40(3):e3657.`,
    `Senneville É, Albalawi Z, van Asten SA, et al. IWGDF/IDSA guidelines on the diagnosis and treatment of diabetes-related foot infections (IWGDF/IDSA 2023). Clin Infect Dis. 2023; also published in Diabetes Metab Res Rev. 2024.`,
    `Armstrong DG, Boulton AJM, Bus SA. Diabetic foot ulcers and their recurrence. N Engl J Med. 2017;376(24):2367–2375.`,
    `Wagner FW Jr. The dysvascular foot: a system for diagnosis and treatment. Foot Ankle. 1981;2(2):64–122.`,
    `Lavery LA, Armstrong DG, Harkless LB. Classification of diabetic foot wounds. J Foot Ankle Surg. 1996;35(6):528–531.`,
    `Ince P, Abbas ZG, Lutale JK, et al. Use of the SINBAD classification system and score in comparing outcome of foot ulcer management on three continents. Diabetes Care. 2008;31(5):964–967.`,
    `Mills JL Sr, Conte MS, Armstrong DG, et al. The Society for Vascular Surgery Lower Extremity Threatened Limb Classification System: risk stratification based on Wound, Ischemia, and foot Infection (WIfI). J Vasc Surg. 2014;59(1):220–234.`,
    `Conte MS, Bradbury AW, Kolh P, et al. Global vascular guidelines on the management of chronic limb-threatening ischemia. J Vasc Surg. 2019;69(6S):3S–125S.`,
    `Grayson ML, Gibbons GW, Balogh K, Levin E, Karchmer AW. Probing to bone in infected pedal ulcers: a clinical sign of underlying osteomyelitis in diabetic patients. JAMA. 1995;273(9):721–723.`,
    `Rogers LC, Frykberg RG, Armstrong DG, et al. The Charcot foot in diabetes. Diabetes Care. 2011;34(9):2123–2129.`,
    `Ugwu E, Adeleye O, Gezawa I, et al. Predictors of lower extremity amputation in patients with diabetic foot ulcer: findings from MEDFUN, a multi-center observational study. J Foot Ankle Res. 2019.`,
    `National Institute for Health and Care Excellence. Diabetic foot problems: prevention and management (NG19). London: NICE; 2015, updated.`,
    `International Diabetes Federation. IDF Diabetes Atlas. 10th ed. Brussels: International Diabetes Federation; 2021.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023 (chapters on the diabetic foot and arterial disorders).`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 58-year-old man with type 2 diabetes for 15 years has a painless ulcer under the first metatarsal head, surrounded by thick callus. The base is pink and bleeds on debridement, it does not probe to bone, there is no cellulitis, and both pedal pulses are bounding. He works as a trader and walks all day. Which intervention will most improve the chance of healing?`,
      options: [
        `A two-week course of oral amoxicillin–clavulanate`,
        `A non-removable knee-high offloading device such as a total contact cast`,
        `Daily silver-impregnated dressings`,
        `Hyperbaric oxygen therapy`,
        `Angiography of the leg arteries`,
      ],
      correctAnswer: 1,
      explanation: `This is an uninfected neuropathic plantar ulcer in a well-perfused foot, and the factor preventing healing is continued pressure from walking. A non-removable knee-high device heals these ulcers faster than any other measure because the patient cannot take it off. Antibiotics are not indicated without clinical infection. No dressing has been shown to be superior, and dressings do not offload. Hyperbaric oxygen is for non-healing ischaemic ulcers, and angiography is not needed with bounding pulses.`,
    },
    {
      id: 'q2',
      question: `A 62-year-old woman with diabetes has an ulcer on the dorsum of the second toe. There is erythema extending 3 cm from the wound margin, warmth and purulent discharge. Temperature is 37.2 °C, pulse 84/min, respiratory rate 16/min and white cell count 9.8 x 10⁹/L. The ulcer does not probe to bone. What is the IWGDF/IDSA infection grade?`,
      options: [
        `Grade 1, uninfected`,
        `Grade 2, mild`,
        `Grade 4, severe`,
        `Grade 3, moderate`,
        `Grade 3(O), moderate with osteomyelitis`,
      ],
      correctAnswer: 3,
      explanation: `Erythema extending 2 cm or more from the wound margin without systemic signs defines a moderate (grade 3) infection. Mild infection is limited to erythema up to 2 cm and skin and subcutaneous tissue only. Severe infection requires at least two systemic inflammatory response criteria, which she does not have: her temperature, pulse, respiratory rate and white cell count are normal. The (O) suffix is for osteomyelitis, which is not suggested here because the ulcer does not probe to bone.`,
    },
    {
      id: 'q3',
      question: `A 55-year-old man with diabetes presents with a deep, infected ulcer under the third metatarsal head. A sterile metal probe passed into the wound meets a hard, gritty surface. Plain radiographs taken today are normal. What is the most appropriate interpretation?`,
      options: [
        `Osteomyelitis is likely; the normal radiograph does not exclude it`,
        `Osteomyelitis is excluded by the normal radiograph`,
        `The probe test is only useful in uninfected ulcers`,
        `The finding suggests acute Charcot neuroarthropathy`,
        `A superficial swab culture should decide whether bone is infected`,
      ],
      correctAnswer: 0,
      explanation: `In a deep, infected ulcer the prevalence of osteomyelitis is high, so a positive probe-to-bone test makes it likely. Radiographic changes lag behind infection by two weeks or more, so a normal early film does not exclude it; repeat films, MRI or bone biopsy can confirm. The probe test is most useful in exactly this high-prevalence setting. Acute Charcot foot presents with intact skin, not an ulcer probing to bone. Superficial swabs grow colonisers and cannot diagnose bone infection.`,
    },
    {
      id: 'q4',
      question: `A 67-year-old man with diabetes and chronic kidney disease has a non-healing heel ulcer. Pedal pulses are not palpable. His ankle–brachial index is 1.45 on both sides. What is the best next test of perfusion?`,
      options: [
        `Repeat the ABI after 20 minutes of rest`,
        `Exercise treadmill testing`,
        `Conclude that perfusion is normal and continue dressings`,
        `Capillary refill time alone`,
        `Toe pressure and toe–brachial index, with Doppler waveform analysis`,
      ],
      correctAnswer: 4,
      explanation: `An ABI above 1.3 indicates incompressible, calcified tibial arteries, common in diabetes and renal disease; it does not show normal perfusion. Digital arteries are less often calcified, so toe pressures, the toe–brachial index and Doppler waveforms give a more reliable assessment, as does TcPO2. Repeating the ABI gives the same false result. Treadmill testing is unsuitable with a heel ulcer and neuropathy. Concluding perfusion is normal with absent pulses would be dangerous, and capillary refill is too crude.`,
    },
    {
      id: 'q5',
      question: `A 60-year-old woman with diabetes presents with a swollen, malodorous, blackened forefoot with crepitus to the mid-dorsum. Temperature is 39.1 °C, pulse 122/min, blood pressure 88/56 mmHg and blood glucose 28 mmol/L. Radiographs show gas in the soft tissues. After starting resuscitation and IV antibiotics, what is the most appropriate next step?`,
      options: [
        `CT angiography to plan revascularisation before any surgery`,
        `Wait 48 hours for antibiotics and insulin to control the infection`,
        `Urgent surgical debridement or guillotine amputation within hours`,
        `Hyperbaric oxygen therapy as the definitive treatment`,
        `Daily wound dressings with antiseptic soaks`,
      ],
      correctAnswer: 2,
      explanation: `This is wet gangrene with gas-forming necrotising infection and septic shock. After resuscitation and antibiotics, source control by urgent radical debridement or guillotine amputation is life-saving and must not be delayed. Vascular imaging comes after sepsis is controlled. Waiting for antibiotics and insulin fails because neither penetrates necrotic tissue, and glucose will not settle until the source is removed. Hyperbaric oxygen is not definitive treatment, and dressings alone are inadequate.`,
    },
    {
      id: 'q6',
      question: `A 64-year-old man has dry, black, mummified gangrene of the fourth toe with a clear line of demarcation. He is afebrile and well. There is no discharge or cellulitis. Pedal pulses are absent and toe pressures on that foot are 18 mmHg. What is the most appropriate management?`,
      options: [
        `Immediate amputation of the toe in the emergency theatre`,
        `Immediate below-knee amputation`,
        `Keep the toe dry and clean, and arrange urgent vascular imaging with a view to revascularisation`,
        `Start IV broad-spectrum antibiotics for six weeks`,
        `Total contact cast to offload the forefoot`,
      ],
      correctAnswer: 2,
      explanation: `Dry gangrene without infection in a well patient is not an emergency. A toe pressure below 30 mmHg indicates severe ischaemia, so amputating the toe now would create a wound that cannot heal. The correct sequence is to keep the toe dry, assess and revascularise, then amputate at the most distal level that will heal. Below-knee amputation is premature before vascular assessment. Antibiotics are not indicated without infection, and a total contact cast is contraindicated in significant ischaemia.`,
    },
    {
      id: 'q7',
      question: `A 52-year-old woman with long-standing diabetes and dense neuropathy presents with a warm, red, swollen midfoot after a minor twist a week ago. The skin is intact. The affected foot is 3.5 °C warmer than the other. Pulses are bounding, she is afebrile, and radiographs are normal. What is the most appropriate management?`,
      options: [
        `Immobilise and offload in a non-removable total contact cast pending MRI`,
        `Prescribe oral flucloxacillin for cellulitis`,
        `Treat for gout with colchicine and allow her to walk`,
        `Apply a crepe bandage and allow full weight bearing`,
        `Arrange incision and drainage of the midfoot`,
      ],
      correctAnswer: 0,
      explanation: `A hot, swollen, often painless foot with intact skin and a temperature difference above 2 °C in a neuropathic patient is acute Charcot neuroarthropathy until proven otherwise. Normal radiographs are expected in stage 0, and MRI shows marrow oedema. Immediate offloading in a non-removable cast prevents collapse. Cellulitis is unlikely with intact skin and no systemic signs, and gout treatment with continued walking risks severe deformity. Weight bearing worsens the destruction, and there is no collection to drain.`,
    },
    {
      id: 'q8',
      question: `A 59-year-old man has a clinically infected deep forefoot ulcer. The house officer sends a swab from the surface of the wound, which grows coagulase-negative staphylococci, Enterococcus and Proteus. What is the best way to obtain a reliable culture?`,
      options: [
        `Repeat the superficial swab after irrigation with saline`,
        `Send a swab of the surrounding intact skin`,
        `Treat all three organisms with combined antibiotics`,
        `Rely on blood cultures alone`,
        `Send deep tissue from the base of the debrided ulcer, or bone if osteomyelitis is suspected`,
      ],
      correctAnswer: 4,
      explanation: `Superficial swabs grow colonising organisms and do not reliably reflect the pathogens causing deep infection. Deep tissue obtained by curettage or biopsy from the cleaned, debrided ulcer base, or bone obtained surgically or percutaneously when osteomyelitis is suspected, gives the most useful result. Repeating a swab, even after irrigation, remains superficial. Treating every organism grown from a swab leads to unnecessary broad-spectrum therapy. Blood cultures are often negative and are an adjunct only in systemically unwell patients.`,
    },
    {
      id: 'q9',
      question: `A 63-year-old woman has a mild infection of a superficial toe ulcer, with 1 cm of surrounding erythema and no systemic signs. She has not taken antibiotics recently and has good pedal pulses. Which is the most appropriate antibiotic plan?`,
      options: [
        `IV piperacillin–tazobactam for two weeks`,
        `An oral agent active against staphylococci and streptococci for 1–2 weeks`,
        `IV vancomycin and meropenem for six weeks`,
        `No antibiotic; topical honey only`,
        `Oral ciprofloxacin alone for four weeks`,
      ],
      correctAnswer: 1,
      explanation: `Mild infections in antibiotic-naive patients are usually caused by Staphylococcus aureus and streptococci, so an oral agent such as flucloxacillin, cefalexin or amoxicillin–clavulanate for 1–2 weeks is appropriate. IV broad-spectrum regimens are for moderate or severe infections. Six weeks is for osteomyelitis treated without surgery. A clinically infected wound needs systemic antibiotics, not topical agents alone. Ciprofloxacin alone has poor activity against staphylococci and streptococci, and four weeks is too long.`,
    },
    {
      id: 'q10',
      question: `A 66-year-old man with diabetes has an ischaemic ulcer of the forefoot. Duplex scanning shows a long occlusion of the superficial femoral artery and the tibial arteries, with a patent dorsalis pedis artery. He is fit for surgery and has a good-calibre great saphenous vein. Which revascularisation option is most appropriate?`,
      options: [
        `Primary below-knee amputation`,
        `Lumbar sympathectomy`,
        `Pentoxifylline and observation`,
        `Femoral to distal bypass with autologous vein to the dorsalis pedis artery`,
        `Prostaglandin infusion alone`,
      ],
      correctAnswer: 3,
      explanation: `Global vascular guidelines suggest that in a patient fit for surgery with long-segment disease, a usable great saphenous vein and a suitable distal target, vein bypass is often preferred because of its durability. Primary amputation is unjustified when the foot is salvageable and revascularisation is possible. Lumbar sympathectomy, pentoxifylline and prostaglandin infusion do not restore pulsatile flow and have no proven role in healing diabetic foot ulcers when revascularisation is feasible.`,
    },
    {
      id: 'q11',
      question: `A 57-year-old woman has osteomyelitis of the proximal phalanx of the second toe. She undergoes amputation of the toe at the metatarsophalangeal joint, and histology of the proximal bone margin shows no residual infection. The soft tissues are clean and the foot is well perfused. How long should antibiotics continue after surgery?`,
      options: [
        `Six weeks`,
        `Twelve weeks`,
        `Three weeks`,
        `A short course of a few days`,
        `Until the wound is completely healed`,
      ],
      correctAnswer: 3,
      explanation: `When all infected bone has been resected with clean margins and the soft tissue is clean, IWGDF/IDSA guidance supports only a short course of a few days after surgery. About three weeks is suggested when there is residual infected bone at the margin, and six weeks when osteomyelitis is treated without surgery. Twelve weeks has no advantage. Continuing antibiotics until the wound heals is a common error that breeds resistance without improving healing.`,
    },
    {
      id: 'q12',
      question: `A 61-year-old man with diabetes has a plantar forefoot ulcer that started after he walked barefoot on hot tarmac. Which pathophysiological feature best explains why he did not notice the injury?`,
      options: [
        `Autonomic neuropathy causing dry, fissured skin`,
        `Sensory neuropathy causing loss of protective sensation`,
        `Motor neuropathy causing clawing of the toes`,
        `Medial arterial calcification`,
        `Impaired neutrophil function`,
      ],
      correctAnswer: 1,
      explanation: `Loss of pain, temperature and pressure sensation from sensory neuropathy allows a burn or repetitive injury to go unnoticed, which is the key step in neuropathic ulceration. Autonomic neuropathy causes dry, cracked skin that admits bacteria but does not explain failure to feel heat. Motor neuropathy causes deformity and abnormal loading. Medial calcification affects arterial assessment, and impaired neutrophil function predisposes to infection; neither explains why the injury was not felt.`,
    },
    {
      id: 'q13',
      question: `A 54-year-old man has an ulcer of the forefoot that probes to bone, is not infected and lies in a foot with a toe pressure of 25 mmHg. Using the University of Texas classification, how should this ulcer be classified?`,
      options: [
        `Grade 1, stage A`,
        `Grade 2, stage B`,
        `Grade 3, stage D`,
        `Grade 2, stage C`,
        `Grade 3, stage C`,
      ],
      correctAnswer: 4,
      explanation: `In the University of Texas system, grade 3 describes a wound penetrating to bone or joint, and stage C describes ischaemia without infection. A toe pressure of 25 mmHg indicates significant ischaemia, and the wound is not infected, so it is grade 3, stage C. Grade 2 wounds reach tendon or capsule, not bone. Stage B denotes infection without ischaemia, and stage D denotes both infection and ischaemia. Grade 1 stage A is a clean superficial wound.`,
    },
    {
      id: 'q14',
      question: `A 70-year-old man with diabetes has a septic foot with wet gangrene extending to the midfoot. He is in septic shock. The surgeon decides that the foot cannot be saved. Which operative strategy gives the best chance of primary healing of the final stump?`,
      options: [
        `Guillotine amputation at the ankle to control sepsis, followed by definitive below-knee amputation days later`,
        `One-stage below-knee amputation with primary closure through oedematous, infected tissue`,
        `Transmetatarsal amputation with primary closure`,
        `Above-knee amputation in all cases to guarantee healing`,
        `Ray amputation of the affected toes`,
      ],
      correctAnswer: 0,
      explanation: `In a septic, unsalvageable foot, a rapid guillotine amputation at or just above the ankle controls sepsis quickly, and a definitive below-knee amputation through clean tissue once the patient is stable gives better stump healing. One-stage closure through infected, oedematous tissue risks breakdown. Transmetatarsal and ray amputations are too distal for gangrene extending to the midfoot. Routine above-knee amputation sacrifices the knee and greatly reduces the chance of walking with a prosthesis.`,
    },
    {
      id: 'q15',
      question: `A 48-year-old woman with a diabetic foot ulcer has the following SINBAD findings: forefoot ulcer, palpable pulses, loss of protective sensation, clinically infected, area 2.5 cm², and depth reaching tendon. What is her SINBAD score?`,
      options: [
        `2`,
        `3`,
        `4`,
        `5`,
        `6`,
      ],
      correctAnswer: 2,
      explanation: `Score each SINBAD item 0 or 1: site forefoot 0, ischaemia absent (palpable pulses) 0, neuropathy present 1, bacterial infection present 1, area 1 cm² or more 1, depth to tendon 1. The total is 4. A score of 3 or more is commonly used to identify an ulcer at higher risk of poor outcome. A score of 5 would require either a midfoot or hindfoot site or ischaemia in addition, and 6 would require both.`,
    },
    {
      id: 'q16',
      question: `A 65-year-old man with diabetes has a plantar ulcer and a hot, swollen foot. Over the last two days his blood glucose readings have risen from around 8 to above 20 mmol/L despite usual insulin doses. Temperature is 37.4 °C and the white cell count is normal. The dorsum of the foot is swollen and tender. What is the most likely explanation?`,
      options: [
        `Poor adherence to insulin`,
        `Acute Charcot neuroarthropathy alone`,
        `Steroid effect from an injection`,
        `Superficial cellulitis only`,
        `Deep plantar space infection with spread to the dorsum`,
      ],
      correctAnswer: 4,
      explanation: `Loss of glycaemic control is often the earliest sign of deep infection in a diabetic foot, and fever and leucocytosis are frequently absent because of impaired host response. Dorsal swelling and tenderness in a patient with a plantar ulcer suggest pus spreading through the plantar compartments. Acute Charcot foot does not usually cause such a rise in glucose and usually has intact skin. Nothing suggests steroids or non-adherence, and superficial cellulitis would not explain the dorsal spread.`,
    },
    {
      id: 'q17',
      question: `A 59-year-old woman with diabetes is being considered for a below-knee amputation for an unsalvageable foot. The popliteal pulse is weakly palpable. Which finding at the proposed flap site best predicts primary healing of a below-knee stump?`,
      options: [
        `An ankle–brachial index of 1.2`,
        `A normal HbA1c`,
        `TcPO2 above about 40 mmHg`,
        `Absence of pedal pulses`,
        `A normal C-reactive protein`,
      ],
      correctAnswer: 2,
      explanation: `Transcutaneous oxygen tension at the level of the proposed flaps directly reflects skin perfusion there, and values above about 40 mmHg predict healing while values below about 20 mmHg predict failure. ABI is measured at the ankle, below the amputation level, and is unreliable in diabetes. HbA1c and CRP reflect glycaemic control and inflammation, not local perfusion. Absent pedal pulses are expected in an unsalvageable ischaemic foot and say nothing about the knee level.`,
    },
    {
      id: 'q18',
      question: `A 45-year-old man with diabetes and a healed plantar ulcer attends the diabetes clinic. He has loss of protective sensation, palpable pulses and normal renal function. Using the IWGDF risk stratification, how often should his feet be examined?`,
      options: [
        `Once a year`,
        `Every 1–3 months`,
        `Every 6–12 months`,
        `Every 3–6 months`,
        `Only when he develops a new ulcer`,
      ],
      correctAnswer: 1,
      explanation: `A history of foot ulcer in a person with loss of protective sensation places him in IWGDF risk category 3 (high risk), which calls for examination every 1–3 months. Annual screening is for very low risk (no LOPS, no PAD). Every 6–12 months is for LOPS or PAD alone, and every 3–6 months is for combinations such as LOPS with deformity. Waiting for a new ulcer abandons prevention, and recurrence is common after healing.`,
    },
    {
      id: 'q19',
      question: `A 68-year-old woman needs a transmetatarsal amputation for gangrene of all five toes, after successful revascularisation. Which additional procedure most reduces the risk of later ulceration at the end of the stump?`,
      options: [
        `Fusion of the ankle joint`,
        `Transfer of the peroneus longus to the dorsum`,
        `Excision of the sesamoid bones`,
        `Tendo-Achilles lengthening`,
        `Flexor hallucis longus transfer to the calcaneus`,
      ],
      correctAnswer: 3,
      explanation: `After transmetatarsal amputation, loss of the dorsiflexor lever arm and unopposed calf pull drive the stump into equinus, which concentrates pressure on the distal plantar stump and causes ulceration. Tendo-Achilles lengthening or gastrocnemius recession counters this. Ankle fusion is unnecessary and sacrifices motion. Peroneus longus transfer does not address equinus. The sesamoids are removed with the forefoot. Flexor hallucis longus transfer to the calcaneus is not a recognised procedure for this purpose.`,
    },
    {
      id: 'q20',
      question: `A 60-year-old man has a deep plantar abscess of the central compartment of the foot after a puncture wound. Which approach to drainage is most appropriate?`,
      options: [
        `A medial longitudinal incision that decompresses the central plantar space, avoiding weight-bearing areas`,
        `Multiple small stab incisions over the metatarsal heads`,
        `A transverse incision across the weight-bearing heel`,
        `Needle aspiration and oral antibiotics only`,
        `A dorsal incision alone between the second and third metatarsals`,
      ],
      correctAnswer: 0,
      explanation: `A medial longitudinal incision gives access to the medial and central plantar spaces, allows proximal exploration along tendon sheaths and avoids the weight-bearing surfaces. Stab incisions over metatarsal heads produce painful scars on pressure points and inadequate drainage. Heel incisions damage an irreplaceable weight-bearing surface. Needle aspiration is inadequate for a deep abscess with necrotic tissue. A dorsal incision decompresses interosseous compartments but does not adequately drain the central plantar space alone.`,
    },
    {
      id: 'q21',
      question: `A 56-year-old woman with diabetes has a neuroischaemic toe ulcer. The resident proposes aggressive sharp debridement of the dry black eschar at the bedside. Toe pressure is 22 mmHg and there is no infection. What is the best advice?`,
      options: [
        `Defer aggressive debridement until perfusion has been assessed and improved; remove only loose slough`,
        `Proceed with aggressive debridement to bleeding tissue now`,
        `Debride and apply a total contact cast`,
        `Start broad-spectrum antibiotics before debridement`,
        `Amputate the toe at the bedside`,
      ],
      correctAnswer: 0,
      explanation: `In a significantly ischaemic foot, aggressive debridement of dry eschar before revascularisation enlarges the wound without allowing it to heal. Remove only loose slough and drain any pus, then assess and revascularise. Debriding to bleeding tissue will often find none, extending necrosis. A total contact cast is contraindicated in significant ischaemia. Antibiotics are not indicated without infection. Bedside toe amputation in an ischaemic foot creates a non-healing wound.`,
    },
    {
      id: 'q22',
      question: `A 64-year-old man has a non-healing plantar ulcer of 12 months' duration that has failed to improve despite offloading, good perfusion and treatment of infection. The edge is heaped up and everted, and the ulcer bleeds easily. What is the most appropriate next step?`,
      options: [
        `Change to a different dressing`,
        `Start a further six weeks of antibiotics`,
        `Apply a skin graft directly`,
        `Take a biopsy from the edge and base of the ulcer`,
        `Perform a below-knee amputation`,
      ],
      correctAnswer: 3,
      explanation: `A chronic ulcer with a heaped, everted, friable edge that fails to heal despite good care should be biopsied to exclude malignant change, such as squamous cell carcinoma (Marjolin ulcer) or acral melanoma, both of which can mimic diabetic ulcers on the sole. Changing dressings or adding antibiotics delays diagnosis. A skin graft on an undiagnosed tumour is inappropriate. Amputation is not justified before a tissue diagnosis.`,
    },
    {
      id: 'q23',
      question: `A 50-year-old woman with type 2 diabetes is admitted with a severe foot infection. She is septic, her blood glucose is 24 mmol/L and she has moderate ketonuria. She normally takes metformin and a sulfonylurea. What is the most appropriate glycaemic management on admission?`,
      options: [
        `Continue her oral agents at double dose`,
        `Stop all glucose-lowering treatment until the infection is controlled`,
        `Start a variable-rate intravenous insulin infusion with fluids and monitoring`,
        `Give a single dose of subcutaneous long-acting insulin and recheck in 24 hours`,
        `Add a second oral agent and review in clinic`,
      ],
      correctAnswer: 2,
      explanation: `A septic patient with marked hyperglycaemia and ketonuria needs a variable-rate IV insulin infusion with fluid resuscitation and close glucose and electrolyte monitoring; metformin should be stopped in sepsis because of the risk of lactic acidosis. Doubling oral agents is ineffective and unsafe in acute illness. Stopping all treatment worsens hyperglycaemia and ketosis. A single long-acting dose cannot be titrated to the rapid changes of sepsis and surgery. Outpatient review is inappropriate.`,
    },
    {
      id: 'q24',
      question: `A 47-year-old man with diabetes is reviewed after his foot ulcer has healed. He works on a farm and has loss of protective sensation and claw toes. Which preventive measure is most effective in reducing recurrence?`,
      options: [
        `Prophylactic antibiotics during the rainy season`,
        `Daily soaking of the feet in warm salt water`,
        `Routine application of herbal ointment to the sole`,
        `Annual foot screening only`,
        `Therapeutic footwear with custom insoles worn at all times, with education and regular review`,
      ],
      correctAnswer: 4,
      explanation: `After a healed ulcer, recurrence is common, and the measures with the best evidence are therapeutic footwear that reduces plantar pressure, worn consistently both indoors and outdoors, combined with education and frequent foot review. Prophylactic antibiotics do not prevent ulcers and breed resistance. Soaking macerates skin and risks burns in an insensate foot. Herbal ointments can cause chemical injury. Annual screening is far too infrequent for a high-risk foot.`,
    },
    {
      id: 'q25',
      question: `A 73-year-old woman with diabetes, dense stroke-related hemiplegia and a fixed 40 degree knee flexion contracture has been bedbound for two years. She has an unsalvageable gangrenous foot with spreading infection. Which amputation level is most appropriate?`,
      options: [
        `Transmetatarsal amputation`,
        `Through-knee or above-knee amputation`,
        `Syme amputation`,
        `Below-knee amputation with long posterior flap`,
        `Chopart amputation`,
      ],
      correctAnswer: 1,
      explanation: `In a bedbound patient with a fixed knee flexion contracture and no walking potential, a below-knee stump would be pressed against the bed, break down and serve no function. A through-knee or above-knee amputation heals more reliably and is easier to nurse. Below-knee amputation is preferred in patients who may walk with a prosthesis. Transmetatarsal, Syme and Chopart amputations are too distal for gangrene of the whole foot with spreading infection.`,
    },
  ],
};

export default article;
