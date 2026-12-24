import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Lower Extremity Amputation: Indications, Level Selection, Technique and Rehabilitation`,

  overview: `Amputation of the lower limb is one of the oldest operations in surgery and one of the most misunderstood. It is too often treated as a failure, delegated to the most junior surgeon on the list and performed at the end of the day. In reality a well-judged amputation, done at the right level, with good technique and followed by proper rehabilitation, can return a patient to walking, work and family life. A badly judged one leaves a painful, unhealed or contracted stump that never takes a prosthesis, and it commonly leads to revision at a higher level, a wheelchair, or death. The operation deserves the same planning, seniority and care as any reconstruction.

Lower extremity amputation means the surgical removal of all or part of the lower limb, from a single toe to the whole limb with part of the pelvis. The decision rests on three questions that this lecture returns to repeatedly. First, is amputation truly indicated, or can the limb be saved by revascularisation, debridement, reconstruction or time? Second, if amputation is needed, at what level will the wound heal and the patient function best? Third, what does this particular patient need afterwards, in pain control, wound care, prevention of contracture, prosthetic fitting, psychological support and protection of the other limb?

The indications differ by setting. In high-income countries most major lower limb amputations are performed for peripheral arterial disease and diabetes, usually in older patients with heavy cardiovascular comorbidity. In Nigeria and much of West Africa the picture is more mixed: diabetic foot sepsis is rising quickly and is now a leading indication in many centres, but trauma from road traffic crashes, gangrene following treatment by traditional bone setters, malignant tumours (including squamous cell carcinoma arising in chronic ulcers and burn scars) and neglected infection still account for a large share, and patients are often younger. Late presentation, limited vascular and interventional services, cost of prostheses and cultural resistance to amputation shape decisions in ways a textbook written elsewhere does not describe.

This lecture covers definitions, epidemiology, applied anatomy and the biology of wound healing at each level, the indications and the evidence on salvage versus amputation, assessment of tissue viability, the levels of amputation and how to choose between them, operative principles and the key steps of the commonest operations, perioperative care, complications, rehabilitation and prosthetic principles, special groups, and practice in a resource-limited setting. It is written for final-year students who must understand the principles and for senior residents who must be able to plan and perform the operation and defend their decisions in the fellowship examination.`,

  learningObjectives: [
    `List the indications for lower extremity amputation and explain how their relative frequency differs between high-income countries and Nigeria.`,
    `Assess a threatened limb clinically and with investigations (ABPI, toe pressure, TcPO2, duplex, angiography) to decide between salvage and amputation and to predict healing at each level.`,
    `Describe the levels of lower limb amputation, from toe to hemipelvectomy, with their advantages, disadvantages and functional consequences, including energy cost of walking.`,
    `Explain the operative principles common to all amputations (skin flaps, muscle handling, nerve and vessel management, bone shaping) and outline the steps of transtibial, transfemoral and knee disarticulation amputation.`,
    `Plan perioperative care, including antibiotic and thromboprophylaxis, analgesia, stump dressing and prevention of contracture.`,
    `Recognise and manage early and late complications, including wound failure, infection, contracture, neuroma, phantom limb pain and contralateral limb loss.`,
    `Outline rehabilitation and prosthetic principles, including functional (K) levels, socket and foot choices, and the role of early walking aids.`,
    `Adapt the principles to children, the elderly, pregnant women, mass casualty or conflict settings, and resource-limited Nigerian practice.`,
  ],

  sections: [
    {
      title: `Definitions and Terminology`,
      content: `Precise language matters because level names describe both the operation and the prosthesis that will be prescribed. Modern terminology follows the International Organization for Standardization (ISO 8549) convention, which names an amputation by the bone through which it passes: transtibial rather than below-knee, transfemoral rather than above-knee. Older terms remain in everyday clinical use and in examinations, and you must know both.`,
      subsections: [
        {
          title: `Core definitions`,
          content: `- **Amputation** is removal of a limb or part of a limb through bone.
- **Disarticulation** is removal through a joint, leaving the articular surface of the proximal bone intact (for example knee disarticulation, hip disarticulation, Syme ankle disarticulation).
- **Major amputation** is conventionally any amputation at or proximal to the ankle; **minor amputation** is distal to the ankle (toe, ray, transmetatarsal and midfoot amputations).
- **Residual limb** is the preferred term for the stump; patients often prefer it, and it is the term used in prosthetic prescriptions.
- **Guillotine (open) amputation** is a rapid transverse division of all tissues at one level, without flaps, done to control sepsis or in an unstable patient; it is always followed by a planned definitive procedure.
- **Definitive amputation** is the final, closed, prosthesis-ready operation.
- **Revision amputation** is reoperation on a residual limb, either at the same level (to correct a bony or soft tissue problem) or at a higher level (after wound failure or recurrent disease).
- **Primary amputation** is amputation as the first treatment (for example, unreconstructable ischaemia or a mangled limb); **secondary amputation** follows a failed attempt at salvage.`,
        },
        {
          title: `Terms used in limb deficiency and prosthetics`,
          content: `- **Congenital limb deficiency** is a limb absent or incomplete at birth. It is described using the ISO/ISPO system as **transverse** (the limb ends like an amputation) or **longitudinal** (a reduction along the long axis, such as fibular hemimelia or proximal femoral focal deficiency).
- **End-bearing** describes a residual limb that can take body weight directly through its end (knee disarticulation, Syme). Transtibial and transfemoral residual limbs are **not** end-bearing and must take load through the socket on other surfaces.
- **Myoplasty** is suturing antagonist muscle groups to each other over the bone end; **myodesis** is suturing muscle directly to bone through drill holes. Myodesis gives better muscle control and is preferred where tissue quality allows.
- **Socket** is the part of the prosthesis that contains the residual limb; the **suspension** keeps it on; the **pylon** connects socket to foot; the **terminal device** in the lower limb is the prosthetic foot.`,
        },
      ],
    },
    {
      title: `Epidemiology and Indications`,
      content: `Reliable worldwide figures for amputation are scarce because most low and middle-income countries have no amputation registry. What is known comes from high-income national data and from hospital series elsewhere. In the United States, an estimated 1.6 million people were living with limb loss in 2005, a number projected to more than double by 2050 because of diabetes and an ageing population (Ziegler-Graham and colleagues). Dysvascular disease, mostly with diabetes, accounts for the majority of new lower limb amputations in such countries, and people with diabetes carry a many-fold higher risk of amputation than those without.`,
      subsections: [
        {
          title: `Nigerian and West African picture`,
          content: `Hospital series from Nigeria consistently show a different mix from Western data. Trauma (mainly road traffic crashes, including motorcycle injuries), complications of treatment by traditional bone setters, diabetic foot disease and malignancy are the leading indications, with the share due to diabetes rising over time. Patients are on average younger than in Western series, men outnumber women, and late presentation with established gangrene or overwhelming sepsis is common. Mortality after major amputation in these series is considerable and is concentrated in patients with diabetic sepsis and in those operated late.

Several features are particular to our practice:
- **Traditional bone setter gangrene**: tight splints made of sticks and bandages applied to fractures cause compartment syndrome, ischaemia and gangrene. Patients often arrive days later with a dead, infected limb.
- **Marjolin ulcer**: squamous cell carcinoma arising in a chronic leg ulcer, osteomyelitis sinus or burn scar. When it invades bone or is extensive, amputation is often the only curative option.
- **Late diabetic foot sepsis**: wet gangrene, necrotising soft tissue infection and ascending sepsis in patients with undiagnosed or poorly controlled diabetes.
- **Refusal and delay**: fear, cost, belief that the limb must be buried with the body, and resort to alternative healers delay consent; many patients discharge themselves against advice and return with a worse limb.`,
        },
        {
          title: `Indications for amputation`,
          content: `The classical indications are summarised in British teaching as the three Ds: the limb is **dead, deadly (dangerous) or a damned nuisance**.

| Category | Examples | Comment |
|---|---|---|
| Dead limb | Gangrene from peripheral arterial disease, diabetes, embolism, frostbite, purpura fulminans, bone setter splint, snakebite with tissue necrosis | Dry gangrene can wait for demarcation; wet gangrene is an emergency |
| Dangerous limb | Wet gangrene with sepsis, necrotising fasciitis, gas gangrene, malignant tumour, crush injury with myoglobinuria | Life takes priority over limb |
| Damned nuisance | Chronic osteomyelitis with destroyed function, painful useless limb after nerve injury, severe deformity, intractable ulceration, failed reconstruction | Elective; the patient must make an informed choice |
| Mangled limb | Gustilo IIIC open fracture, severe crush, traumatic near-amputation | Decided by injury severity, ischaemia time and the patient as a whole |
| Congenital | Fibular hemimelia, proximal femoral focal deficiency | Amputation or disarticulation can allow better prosthetic function |`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Physiology`,
      content: `Amputation surgery is applied anatomy. The level chosen and the flaps designed depend on where the blood supply runs, which muscles will cover the bone, which nerves will be divided and which joints and lever arms remain for walking.`,
      subsections: [
        {
          title: `Blood supply of the leg and skin flaps`,
          content: `The superficial femoral artery becomes the popliteal artery, which divides below the knee into the anterior tibial artery and the tibioperoneal trunk; the trunk gives the posterior tibial and peroneal arteries. In atherosclerotic disease the anterior compartment is usually the most ischaemic part of the leg, while the calf muscles (gastrocnemius and soleus) receive a richer supply from sural branches of the popliteal artery and remain viable longer. This is the anatomical basis of the **long posterior myocutaneous flap** of the Burgess transtibial amputation: the posterior skin is carried on the well-perfused gastrocnemius, while the anterior skin over the tibia is thin and poorly vascularised.

Skin is supplied by perforators through the deep fascia. Flaps must therefore be raised **with** the deep fascia (fasciocutaneous) or with the underlying muscle (myocutaneous), never by separating skin from fascia, which devascularises the edges. In the thigh, the profunda femoris artery supplies the thigh muscles and often remains patent when the superficial femoral artery is occluded; a patent profunda is why most transfemoral amputations heal even in severe disease.`,
        },
        {
          title: `Nerves, muscles and lever arms`,
          content: `- **Nerves** divided in a transtibial amputation include the tibial, superficial and deep peroneal, sural and saphenous nerves. In a transfemoral amputation the sciatic nerve is the most important; it is accompanied by a substantial artery (the arteria comitans nervi ischiadici) that must be ligated.
- **Hip adductors**: adductor magnus inserts along the distal femur. Dividing it without reattachment leaves the femur pulled into abduction and flexion by the unopposed abductors and hip flexors, giving a poor prosthetic gait. Adductor myodesis restores the femur to its normal adducted alignment.
- **Knee extensor mechanism**: a transtibial amputation must preserve the patellar tendon insertion on the tibial tuberosity, otherwise active knee extension is lost and the stump is functionally a knee disarticulation.
- **Lever arm**: a longer residual limb gives more leverage to control the prosthesis and more surface area to spread socket pressure, so length is preserved where healing allows, up to the point where room must be left for prosthetic components.`,
        },
        {
          title: `Energy cost of walking`,
          content: `Walking with a prosthesis costs more energy than normal walking, and the cost rises with the level of amputation and with the underlying cause. Classic studies by Waters and colleagues showed that amputees choose a slower walking speed to keep oxygen consumption within an acceptable range, and that vascular amputees pay a higher cost than traumatic amputees at the same level.

| Level | Approximate increase in energy cost over normal walking |
|---|---|
| Syme or long transtibial (traumatic) | About 10–25% |
| Transtibial (vascular) | About 20–40% |
| Knee disarticulation | Intermediate between transtibial and transfemoral |
| Transfemoral (traumatic) | About 60–70% |
| Transfemoral (vascular) | About 100% or more |
| Bilateral transfemoral | Often beyond the reserve of an elderly vascular patient |

The practical lesson is simple. An elderly patient with heart failure or chronic lung disease may manage a transtibial prosthesis but will rarely walk functionally with a transfemoral one. **Saving the knee is the single most important decision in lower limb amputation.**`,
        },
        {
          title: `Wound healing biology at amputation level`,
          content: `A residual limb heals only if three conditions are met: adequate perfusion of the skin flaps, absence of uncontrolled infection, and a host able to heal (nutrition, glycaemic control, absence of severe immunosuppression). Each of these is assessed before surgery. The distal skin edge of a flap is the most vulnerable point. Tension on closure, haematoma, oedema, pressure from tight dressings and trauma from a fall all push a marginal flap into necrosis. Most wound failures declare themselves in the first three weeks.`,
        },
      ],
    },
    {
      title: `Clinical Assessment of the Threatened Limb`,
      content: `Every patient considered for amputation needs a complete assessment of the limb, the whole patient and the patient's goals. The aim is to answer, in order: can this limb be saved and should it be; if not, what is the most distal level that will heal; and is the patient fit for the operation, or does a staged approach make more sense?`,
      subsections: [
        {
          title: `History`,
          content: `- **Cause and tempo**: acute ischaemia (embolism, trauma, bone setter splint) or chronic limb-threatening ischaemia; duration of rest pain, ulceration or gangrene; spreading infection.
- **Diabetes**: duration, control, previous foot ulcers or amputations, neuropathy, renal disease, retinopathy.
- **Cardiorespiratory status**: angina, heart failure, previous stroke, chronic lung disease, exercise tolerance before the current illness.
- **Function before illness**: did the patient walk, with or without aids, and how far? Were they already bedbound? This is the best single predictor of prosthetic walking afterwards.
- **Social circumstances**: home (stairs, toilet), occupation, carers, ability to afford a prosthesis.
- **The patient's own wishes**, beliefs and fears; previous refusal of amputation.`,
        },
        {
          title: `Examination`,
          content: `- **General**: sepsis (fever, tachycardia, hypotension, confusion), dehydration, anaemia, nutritional state, signs of heart failure.
- **Limb**: extent of gangrene, line of demarcation, whether gangrene is dry (mummified, well demarcated) or wet (moist, swollen, foul smelling, with spreading cellulitis), crepitus suggesting gas in tissues, lymphangitis, compartment tension.
- **Pulses**: femoral, popliteal, dorsalis pedis and posterior tibial, bilaterally. A palpable popliteal pulse is not required for a transtibial amputation to heal, but its presence is reassuring.
- **Skin**: temperature gradient, capillary refill, colour on elevation (Buerger test), quality of skin at the proposed flap sites, scars, previous incisions.
- **Joints**: fixed flexion contracture of the knee or hip. A knee that cannot extend to within roughly 20–25 degrees of straight will struggle with a transtibial prosthesis.
- **Neurology**: protective sensation (10 g monofilament), motor power, and cognition, which affects the ability to learn to use a prosthesis.
- **Opposite limb**: pulses, ulcers, deformity. The other leg will carry the patient during rehabilitation and is itself at risk.`,
        },
        {
          title: `Classifying the diabetic and ischaemic foot`,
          content: `Classification helps communication, guides urgency and predicts the risk of amputation.

| System | Grades | Use |
|---|---|---|
| Wagner | 0 intact skin at risk; 1 superficial ulcer; 2 deep ulcer to tendon or capsule; 3 deep ulcer with abscess or osteomyelitis; 4 forefoot gangrene; 5 whole foot gangrene | Simple, widely taught; ignores ischaemia and infection separately |
| University of Texas | Depth grades 0–3, each staged A (clean), B (infected), C (ischaemic), D (infected and ischaemic) | Adds infection and ischaemia; predicts amputation better than Wagner |
| SVS WIfI | Wound, Ischaemia and foot Infection each graded 0–3, combined into clinical stages 1–4 | Recommended by global vascular guidelines; stage 4 carries the highest one-year amputation risk |
| IWGDF/IDSA infection | Uninfected, mild, moderate, severe (with systemic inflammatory response) | Guides antibiotic choice and urgency of surgery |
| Rutherford (chronic ischaemia) | Categories 0–6; 4 rest pain, 5 minor tissue loss, 6 major tissue loss | Grades the ischaemic component |`,
        },
        {
          title: `Classifying the mangled lower limb`,
          content: `For open tibial fractures the **Gustilo–Anderson classification** is standard. Type IIIC (an open fracture with an arterial injury requiring repair) carries the highest amputation rate. Scoring systems such as the **Mangled Extremity Severity Score (MESS)** combine skeletal and soft tissue injury, limb ischaemia, shock and age.

| MESS component | Points |
|---|---|
| Skeletal or soft tissue injury (low to very high energy) | 1–4 |
| Limb ischaemia (reduced pulse to cool, paralysed, insensate limb) | 1–3, doubled if ischaemia exceeds six hours |
| Shock (normotensive, transient hypotension, persistent hypotension) | 0–2 |
| Age (under 30, 30–50, over 50 years) | 0–2 |

In the original series a score of 7 or more predicted amputation. Later prospective work by the Lower Extremity Assessment Project (LEAP) group showed that no score (MESS, LSI, PSI, NISSSA or HFS-97) is accurate enough to decide amputation on its own; a low score helps predict salvage, but a high score does not reliably predict amputation. LEAP also showed that **absent plantar sensation at presentation should not, by itself, be used to decide amputation**, because many such limbs recovered sensation, and that functional outcome at two years (and at seven years) was similar after salvage and after amputation, both being poor in many patients. The decision is clinical, made by senior surgeons, ideally two consultants, and documented with photographs.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations serve three purposes: to look for a revascularisation option, to predict healing at a proposed level, and to prepare the patient for anaesthesia. No single test predicts healing perfectly; clinical judgement, including the appearance and bleeding of tissues at operation, remains decisive.`,
      subsections: [
        {
          title: `Tests of perfusion and healing potential`,
          content: `| Test | Favourable for healing | Unfavourable | Pitfalls |
|---|---|---|---|
| Ankle–brachial pressure index (ABPI) | 0.9–1.3 is normal | Below 0.5 suggests severe disease; ankle pressure below 50 mmHg suggests critical ischaemia | Falsely high or incompressible (above about 1.3–1.4) in diabetes and renal failure because of medial calcification |
| Toe pressure / toe–brachial index | Toe pressure above 30 mmHg | Below 30 mmHg predicts poor healing of foot wounds | Not measurable after toe loss or with toe gangrene |
| Transcutaneous oxygen tension (TcPO2) | Above 40 mmHg | Below 20 mmHg predicts failure; 20–40 mmHg is indeterminate | Affected by oedema, cellulitis, skin thickness and room temperature |
| Skin perfusion pressure | Above about 40 mmHg | Below about 30 mmHg | Limited availability |
| Arterial duplex ultrasound | Identifies inflow and run-off for bypass or angioplasty | Diffuse disease with no target vessel | Operator dependent |
| CT or MR angiography; catheter angiography | Maps arteries for revascularisation | No reconstructable target | Contrast nephropathy in diabetic renal disease |

In most Nigerian hospitals only clinical examination, handheld Doppler and ABPI are routinely available. A practical approach is to combine pulse examination, Doppler signals, the state of the skin at the proposed level and, at operation, brisk bleeding from cut skin and healthy contracting muscle.`,
        },
        {
          title: `Laboratory and imaging work-up`,
          content: `- **Full blood count**: anaemia (common, may need correction), leucocytosis in sepsis, platelets.
- **Urea, creatinine and electrolytes**: renal impairment from diabetes, sepsis or rhabdomyolysis; hyperkalaemia after reperfusion or crush.
- **Blood glucose and HbA1c**: hyperglycaemia must be controlled; new diabetes is often diagnosed at presentation.
- **Serum albumin and total lymphocyte count**: an albumin of at least 35 g/L and a total lymphocyte count of at least 1.5 × 10⁹/L were associated with better healing in classic series of diabetic amputations (Dickhaut and Pinzur). Low values do not forbid surgery, but they warn of failure and call for nutritional support.
- **Inflammatory markers** (CRP, ESR) to monitor infection; blood cultures in sepsis.
- **Creatine kinase and urine myoglobin** in crush injury and prolonged ischaemia.
- **Group and save or cross-match**: transfemoral and hip level amputations can bleed significantly.
- **Plain radiographs** of the foot or leg: gas in soft tissues, osteomyelitis, foreign bodies, fractures, bone destruction by tumour.
- **MRI** for extent of osteomyelitis or tumour; **staging CT** of the chest in malignancy.
- **ECG and echocardiography** where cardiac disease is suspected; many dysvascular amputees have significant coronary disease.
- **Tissue biopsy** for any chronic ulcer suspicious of malignancy before amputation, and histology of the specimen afterwards, including the bone margin in osteomyelitis and tumour.`,
        },
      ],
    },
    {
      title: `Deciding Between Salvage and Amputation`,
      content: `The decision to amputate is irreversible, so it should be made deliberately, by a senior surgeon, with the patient and family, and with input from vascular, orthopaedic, plastic, anaesthetic and rehabilitation colleagues where these exist. A useful habit is to ask: what is the best realistic outcome with salvage, at what cost in operations, time and risk, and how does that compare with a good amputation and prosthesis?`,
      subsections: [
        {
          title: `Chronic limb-threatening ischaemia`,
          content: `For chronic limb-threatening ischaemia, the 2019 Global Vascular Guidelines recommend that every patient be assessed by a vascular specialist for revascularisation before major amputation, unless the limb is unsalvageable or the patient is unfit or non-ambulant. Primary amputation is reasonable when:
- tissue loss is so extensive that a functional foot cannot be saved even with perfect perfusion (for example gangrene extending to the heel or midfoot with extensive necrosis);
- there is no target vessel for revascularisation;
- the patient is bedbound, has a fixed flexion contracture of the knee or hip, or has severe dementia, so that salvage would not restore walking;
- the patient has a life expectancy too short to benefit from a prolonged salvage programme;
- uncontrolled sepsis threatens life.

Failed revascularisation does not always mean a higher amputation level, but a failed bypass with occlusion of the profunda femoris can push the level up to transfemoral. This is one reason to involve the vascular surgeon before the first operation, not after the last.`,
        },
        {
          title: `The diabetic foot`,
          content: `The International Working Group on the Diabetic Foot (IWGDF) emphasises urgent surgical drainage of infection, debridement of dead tissue, assessment for and correction of ischaemia, offloading and a multidisciplinary foot team. Many feet that look hopeless on admission can be saved with minor amputations (toe, ray, transmetatarsal) once infection is drained and perfusion is adequate. A diabetic patient with a palpable foot pulse and a wet forefoot gangrene usually needs urgent debridement and a minor amputation, not a below-knee amputation. Conversely, wet gangrene ascending above the ankle with systemic sepsis calls for urgent guillotine amputation to save life.`,
        },
        {
          title: `The mangled limb`,
          content: `Factors that favour primary amputation in severe lower limb trauma include:
- prolonged warm ischaemia (generally beyond about six hours) with a non-viable distal limb;
- extensive muscle loss, especially of more than one compartment, with segmental bone loss;
- disruption of the tibial nerve with no prospect of repair, combined with other severe injury (not loss of plantar sensation alone);
- life-threatening multiple injuries in which a long salvage operation would endanger survival;
- severe crush injury with ongoing rhabdomyolysis and acute kidney injury;
- an elderly or very sick patient who could not withstand repeated reconstructive operations.

Salvage attempts in patients who later need amputation carry the cost of multiple operations, prolonged hospital stay, infection and expense. Late amputation after failed salvage is common, and patients should be told this at the outset.`,
        },
        {
          title: `Communicating and consenting`,
          content: `Consent for amputation should be taken by a senior surgeon and should cover: the reason, the alternatives (including doing nothing), the proposed level and the possibility that a higher level may be needed at operation, the risk of wound failure and re-amputation, phantom sensation and pain, the expected rehabilitation path and realistic chance of walking, and the risk of death. Allow time where the clinical situation permits, involve family members the patient wishes to involve, and ask what should be done with the amputated limb; in many Nigerian communities the family will want to bury it, and hospitals should have a respectful process for releasing it. A patient with capacity may refuse amputation, even if this will result in death; this decision must be respected, documented and revisited.`,
        },
      ],
    },
    {
      title: `Levels of Lower Limb Amputation`,
      content: `The general rule is to amputate at the most distal level that will heal reliably and give the best function with a prosthesis. In practice this means choosing between a short list of standard levels, each of which has a well developed prosthetic solution.`,
      subsections: [
        {
          title: `Summary of levels`,
          content: `| Level | Description | Advantages | Disadvantages |
|---|---|---|---|
| Toe and ray | Removal of a toe, or toe with its metatarsal | Minimal functional loss; walks without prosthesis | Transfer ulcers; hallux loss affects push-off |
| Transmetatarsal (TMA) | All toes removed through metatarsal shafts | Shoe filler only; good function | Needs good plantar flap; equinus deformity |
| Lisfranc / Chopart | Tarsometatarsal or midtarsal disarticulation | Preserves heel and length | Equinovarus deformity unless tendons balanced |
| Syme | Ankle disarticulation with heel pad retained | End-bearing; can walk short distances without prosthesis | Heel pad migration; bulky ankle; needs posterior tibial pulse |
| Transtibial (below-knee) | Through tibia and fibula | Preserves knee; best functional level for most | Not end-bearing; flexion contracture risk |
| Knee disarticulation / Gritti–Stokes | Through knee joint, or supracondylar with patella | End-bearing; long lever; no muscle imbalance | Prosthetic knee centre lower than opposite side; bulky |
| Transfemoral (above-knee) | Through femur | Heals reliably | High energy cost; many elderly never walk with it |
| Hip disarticulation | Removal at hip joint | For tumour or extensive sepsis | Difficult prosthetic use; few walk functionally |
| Hemipelvectomy | Removal of limb with part of pelvis | Tumour clearance | Major operation; prosthetic use limited |`,
        },
        {
          title: `Minor amputations of the foot`,
          content: `- **Toe amputation** is usually done through the proximal phalanx or as a disarticulation at the metatarsophalangeal joint. Leaving the base of the proximal phalanx of the hallux preserves some of the plantar fascia and the windlass mechanism.
- **Ray amputation** removes a toe with part of its metatarsal, through a racquet incision. It is useful for osteomyelitis of a metatarsal head or infection tracking along a flexor tendon sheath. Removing the first ray or more than two rays weakens the foot and may make transmetatarsal amputation a better choice.
- **Transmetatarsal amputation** uses a long plantar flap and a short dorsal flap; the metatarsals are divided in a smooth parabolic curve following the normal cascade, with the plantar surfaces bevelled. An Achilles tendon lengthening is often added to prevent equinus and forefoot stump ulceration.
- **Lisfranc and Chopart amputations** leave an unbalanced foot pulled into equinus and varus by the triceps surae and tibialis posterior. They require tendo Achilles lengthening and often transfer of tibialis anterior to the talar neck or cuboid. They are less often performed in dysvascular patients because of high failure rates.`,
        },
        {
          title: `Syme ankle disarticulation`,
          content: `In the Syme amputation the foot is removed at the ankle, the malleoli are trimmed flush with the plafond, and the heel pad is preserved and secured beneath the end of the tibia. The result is a durable end-bearing residual limb that allows short distances of walking without a prosthesis, for example to the toilet at night. It needs a healthy heel pad with a good posterior tibial artery supply. Its main problem is posterior and medial migration of the heel pad, prevented by tenodesis of the Achilles tendon to the posterior tibia or by anchoring the pad through drill holes. It is valuable in trauma and in children, but in dysvascular adults it heals less reliably and the bulbous ankle makes cosmetic prosthetic fitting harder.`,
        },
        {
          title: `Choosing between major levels`,
          content: `- **Transtibial** is the default major level when perfusion allows, the knee is functional and there is no fixed flexion contracture beyond about 20–25 degrees.
- **Knee disarticulation or Gritti–Stokes** is a good choice when the tibia is not salvageable but the distal thigh is healthy, in children (it preserves the distal femoral physis), and in non-ambulant patients, in whom it gives a long balanced lever for sitting and transfers and avoids the hip flexion contracture common after short transfemoral amputation.
- **Transfemoral** is chosen when the knee region is not viable, in a bedbound patient with a severe fixed knee flexion contracture, or after failure of a lower level. Preserve as much femoral length as possible while leaving room (roughly 10–12 cm above the knee joint line) for a prosthetic knee mechanism.
- **Hip disarticulation and hemipelvectomy** are mostly reserved for proximal tumours, uncontrollable sepsis of the thigh and severe trauma.

Where a vascular patient's transtibial level is doubtful, many surgeons still attempt transtibial amputation, because the functional gain from saving the knee is large, accepting a revision rate. In a frail, bedbound patient with poor perfusion, a primary transfemoral or knee level operation may be kinder than repeated failed attempts at a lower level.`,
        },
      ],
    },
    {
      title: `General Operative Principles`,
      content: `Every amputation, whatever its level, follows the same principles: plan the flaps before cutting, handle tissues gently, deal correctly with vessels, nerves, muscle and bone, and close without tension over a well-padded bone end. The residual limb is the patient's new foot, and the surgeon is building it.`,
      subsections: [
        {
          title: `Preoperative preparation`,
          content: `- **Mark the side and level** with the patient awake, and complete the WHO Surgical Safety Checklist.
- **Optimise**: correct dehydration, anaemia, hyperglycaemia and electrolyte disturbance; treat sepsis with intravenous antibiotics and source control, but do not delay surgery for life-threatening sepsis.
- **Antibiotic prophylaxis**: give an intravenous dose within 60 minutes before incision. Regimens differ between guidelines and hospitals; co-amoxiclav 1.2 g IV, or cefuroxime 1.5 g IV with metronidazole 500 mg IV, are common choices, with a glycopeptide added where MRSA is a concern. For high amputations in ischaemic limbs, cover against Clostridium species is traditionally advised, which is why anaerobic cover is included; older UK guidance used benzylpenicillin for this purpose. Patients already on treatment for infection continue their therapeutic regimen. Follow local policy.
- **Thromboprophylaxis**: low molecular weight heparin (for example enoxaparin 40 mg subcutaneously once daily, adjusted for renal function) plus mechanical prophylaxis to the other leg.
- **Anaesthesia**: spinal or epidural anaesthesia is often preferred for frail patients; an epidural or a perineural catheter placed in the sciatic or tibial nerve sheath at operation reduces early postoperative pain.
- **Tourniquet**: a thigh tourniquet reduces blood loss in transtibial amputation and is widely used, including in vascular patients, provided there is no previous bypass graft or stent under the cuff. It is avoided in transfemoral amputation where it would lie at the operative site.`,
        },
        {
          title: `Skin and soft tissue`,
          content: `- Design flaps so that the scar lies away from weight-bearing areas and the bone end is covered by well-vascularised muscle and skin.
- The combined length of the flaps must comfortably exceed the anteroposterior diameter of the limb at the level of bone section (a common teaching guide is about one and a half times that diameter), so the skin closes without tension; it is wiser to make the flaps generous and trim them at closure.
- Do not undermine skin or separate it from the deep fascia.
- In infection, open guillotine amputation is followed by definitive closure once sepsis has resolved, typically after several days.
- Avoid dog-ears by careful trimming rather than by excessive tension.`,
        },
        {
          title: `Vessels, nerves, muscle and bone`,
          content: `- **Vessels**: identify, separate and doubly ligate (or transfix) the major arteries; ligate veins separately. Release the tourniquet before closure and secure meticulous haemostasis, because a haematoma is a leading cause of wound failure.
- **Nerves**: draw each major nerve down gently, divide it cleanly with a sharp blade well proximal to the bone end so the neuroma forms within healthy muscle away from the scar and socket, and ligate a nerve with a large accompanying vessel (the sciatic). Do not crush, stretch violently or diathermy nerves. Advanced options for symptomatic or high-risk patients include **targeted muscle reinnervation (TMR)** and **regenerative peripheral nerve interface (RPNI)**, which give the cut nerve a muscle target and reduce neuroma and phantom pain in published series.
- **Muscle**: divide muscle so that it can be brought over the bone end. Myodesis (muscle sutured to bone) or myoplasty (antagonist to antagonist) stabilises muscle, improves control and pads the bone end. In ischaemic limbs, excise any muscle that is pale, does not contract and does not bleed.
- **Bone**: divide with a saw, cooling with saline to limit thermal necrosis; bevel sharp edges (particularly the anterior tibia) and round them with a rasp; remove loose bone fragments and periosteal tags, which can form spurs.`,
        },
        {
          title: `Closure and dressing`,
          content: `- Close the fascia or muscle layer over the bone, then the skin with interrupted sutures or staples, without tension.
- A suction drain is used selectively; many surgeons use one in transfemoral amputation.
- Apply a soft, non-constrictive dressing. A **rigid dressing** (plaster or a removable rigid dressing) in transtibial amputation protects the wound from falls, controls oedema and keeps the knee straight, and is favoured in many rehabilitation centres.
- Never wrap a crepe bandage tightly in a circular fashion at the proximal end; this acts as a tourniquet and causes distal oedema and ischaemia.`,
        },
      ],
    },
    {
      title: `Operative Technique at the Common Levels`,
      content: `The following descriptions are outlines to support understanding and examination answers; they do not replace supervised training in theatre and the operative atlases listed in the references.`,
      subsections: [
        {
          title: `Transtibial amputation: long posterior flap`,
          content: `The Burgess long posterior myocutaneous flap is the standard technique for dysvascular patients.
1. Mark the tibial section at a level that leaves roughly 12–15 cm of tibia below the knee joint line in an average adult (a practical guide is 2.5 cm of tibia for every 30 cm of body height). Never go so short that the patellar tendon insertion is lost.
2. Mark a short anterior incision across two-thirds of the circumference at the level of bone section, and a long posterior flap extending distally so that it can reach the anterior incision without tension.
3. Divide the anterior skin and fascia down to bone; divide the anterior compartment muscles, ligating the anterior tibial vessels and dividing the deep peroneal nerve.
4. Divide the fibula 1–2 cm proximal to the tibial cut, so that its end does not protrude.
5. Score the tibia and bevel its anterior surface at about 45 degrees before completing the cut; smooth all edges.
6. Develop the posterior flap: divide the deep posterior muscles at the level of the bone cut, ligate the posterior tibial and peroneal vessels, divide the tibial nerve proximally, and keep gastrocnemius and much of soleus in the flap. Trim bulky soleus to reduce flap thickness.
7. Release the tourniquet, secure haemostasis, then bring the gastrocnemius fascia forward over the bone end and suture it to the anterior periosteum and fascia (myoplasty), followed by skin closure.

Alternatives include the **skew flap** (equal anteromedial and posterolateral fasciocutaneous flaps) and **sagittal flaps**; comparative trials have not shown clear superiority of one technique over another, and the surgeon should use the flap that best fits the available healthy skin.`,
        },
        {
          title: `Knee disarticulation and Gritti–Stokes`,
          content: `- **Knee disarticulation**: a long anterior flap (or sagittal flaps) is raised, the patellar tendon is detached from the tibial tuberosity, the cruciate ligaments and capsule are divided, and the hamstring tendons are cut. The femoral condyles may be trimmed to reduce bulk. The patellar tendon is sutured to the cruciate stumps to centralise the quadriceps, and the hamstrings may be attached to the same complex. The result is an end-bearing, well-balanced residual limb.
- **Gritti–Stokes amputation**: the femur is divided just above the condyles, the articular surface of the patella is removed, and the patella is fixed to the cut end of the femur to give an end-bearing surface. It avoids the bulky condyles but can fail if the patella migrates.
- Both levels give the prosthetic knee a lower centre than the normal side, which is acceptable to most patients, and modern polycentric prosthetic knees reduce this problem.`,
        },
        {
          title: `Transfemoral amputation`,
          content: `1. Use equal anterior and posterior fish-mouth flaps, or a longer anterior flap, based on the level of femoral division.
2. Divide quadriceps distally, keeping a long cuff for myodesis; identify and ligate the superficial femoral artery and vein separately in the adductor (Hunter) canal.
3. Divide the femur at the planned level, leaving room above the knee for the prosthetic joint, and round off the bone end.
4. Identify the sciatic nerve, ligate its accompanying artery, draw it down gently and divide it sharply well proximal to the bone end.
5. Perform **adductor myodesis**: suture adductor magnus to the lateral cortex of the femur through drill holes with the hip held in adduction, then suture quadriceps over the bone end to the posterior femur with the hip extended. This maintains the femur in its normal adducted position and improves gait (the Gottschalk technique).
6. Close over a drain where needed; apply a soft dressing and, once the wound allows, a compression sock or shrinker.`,
        },
        {
          title: `Amputation for malignancy`,
          content: `Most limb sarcomas are now treated by limb salvage, but amputation remains the right operation when a tumour cannot be removed with a clear margin and a useful limb, for example with encasement of the main neurovascular bundle, a pathological fracture with widespread contamination, or a fungating, infected tumour. Squamous cell carcinoma in a Marjolin ulcer with bone invasion is the commonest such indication in our practice.
- **Biopsy first**, by or after discussion with the surgeon who will do the definitive operation. The biopsy track must lie where it can be excised with the specimen, because it is contaminated with tumour.
- **Stage before operating**: MRI of the whole involved bone for skip lesions, CT of the chest, and nodal assessment (clinical and ultrasound of the inguinal region for squamous cell carcinoma).
- **Level and margin**: amputate to give a wide margin, conventionally through the bone proximal to the involved compartment or above the proximal extent of tumour on MRI, with flaps designed around the tumour rather than to a classical pattern.
- **Send the bone margin** for histology, label the specimen and discuss the result at a multidisciplinary tumour meeting, which also decides on chemotherapy or radiotherapy.
- **Rotationplasty** (Van Nes type) is an option for a child with a distal femoral sarcoma: the leg is rotated 180 degrees so the ankle works as a knee inside a transtibial-type prosthesis.`,
        },
        {
          title: `Bone bridging, osseointegration and nerve surgery`,
          content: `These techniques belong to specialist practice but are increasingly examined at fellowship level.
- **Ertl osteomyoplastic transtibial amputation** creates a bone bridge between the tibia and fibula, using a periosteal sleeve or a strut of fibula, to form a stable, partly end-bearing platform and prevent fibular instability. It is mainly used in young trauma patients; comparative studies have not shown clear superiority over standard technique, and it adds operative time.
- **Osseointegration** anchors a titanium implant directly into the residual femur or tibia, with a skin opening through which the prosthesis attaches without a socket. It helps patients who cannot tolerate a socket (short residual limb, skin problems) and improves control, but carries a risk of chronic infection at the skin opening, implant loosening and periprosthetic fracture. It is offered only in specialist centres.
- **Targeted muscle reinnervation (TMR)** transfers the cut end of a major nerve to a motor branch of a nearby muscle; **regenerative peripheral nerve interface (RPNI)** wraps the nerve end in a small free muscle graft. Both give the regenerating axons a target, and randomised and cohort data suggest they reduce neuroma and phantom pain. They can be done at the primary amputation or for an established painful neuroma.`,
        },
        {
          title: `Guillotine amputation for sepsis`,
          content: `When a foot or leg is the source of life-threatening sepsis (wet gangrene, necrotising fasciitis, gas gangrene), the priority is rapid source control.
1. Resuscitate and start broad-spectrum intravenous antibiotics, but do not delay surgery to complete resuscitation in septic shock.
2. Perform a transverse open amputation through healthy tissue, usually just above the ankle for foot sepsis, without closing the wound.
3. Leave the wound open with saline or antiseptic dressings, or with negative pressure therapy where available.
4. Return to theatre within about 3–7 days, once the patient is stable and infection has settled, for a definitive transtibial amputation with a proper flap.

Staged amputation (guillotine at the ankle followed by definitive transtibial amputation) gives lower rates of wound infection and revision than a primary transtibial operation in a foot with ascending infection. Where the patient is too unstable for even a guillotine, **cryoamputation** (packing the limb in ice to freeze it and halt sepsis and toxin absorption) has been used as a temporising measure.`,
        },
      ],
    },
    {
      title: `Postoperative Care and Early Rehabilitation`,
      content: `The first few weeks after operation decide whether the residual limb will heal, whether the joints above remain straight and whether the patient remains motivated. Rehabilitation begins before the operation and continues on the first postoperative day.`,
      subsections: [
        {
          title: `The first week`,
          content: `- **Pain**: use a multimodal regimen. Continue the epidural or perineural infusion for several days if available, and add regular paracetamol (1 g orally or intravenously every 6 hours in adults over 50 kg) and an opioid as needed. Use NSAIDs cautiously in elderly diabetic and renal patients.
- **Fluids and glucose**: maintain hydration; keep blood glucose controlled; feed early, with supplements if albumin is low.
- **Wound**: inspect at 48–72 hours unless the dressing is soaked or the patient is septic; leave a rigid dressing undisturbed unless there is concern.
- **Position**: no pillow under the knee or between the thighs; keep the knee straight on a stump board when sitting in a wheelchair; lie prone for periods each day to stretch the hip flexors.
- **Mobilise**: sit out on the first day, transfer practice, exercises for the residual limb, the other leg and the arms; strengthen hip extensors and abductors.
- **Protect the other foot**: heel protection, daily inspection, appropriate footwear; pressure ulcers on the heel of the remaining limb are a preventable disaster.`,
        },
        {
          title: `Shaping the residual limb`,
          content: `Oedema must be controlled and the limb shaped to a cylindrical or slightly conical form ready for a socket. This is done with a removable rigid dressing, a figure-of-eight elastic bandage applied with greater pressure distally, or an elastic shrinker sock once the wound is sound. Early walking aids such as the **pneumatic post-amputation mobility aid (PPAM aid)** let suitable patients stand and walk in parallel bars within the first weeks, which helps oedema, balance and morale. They are used under physiotherapist supervision and only when the wound is healing.`,
        },
        {
          title: `Psychological and social care`,
          content: `Grief, anger, depression and anxiety are common after amputation, and body image changes are profound. Patients worry about work, marriage, income and their place in the community. Introduce the patient to a successful amputee where possible, involve the family, screen for depression and refer for counselling or psychiatric care where needed. Discharge planning should consider home access, toilet facilities, the cost and availability of a prosthesis, and follow-up for the other foot.`,
        },
      ],
    },
    {
      title: `Complications and Their Management`,
      content: `Complications are common after amputation, especially in dysvascular and diabetic patients. They are best understood as early (in hospital) and late (after discharge), and as local and systemic.`,
      subsections: [
        {
          title: `Early complications`,
          content: `| Complication | Recognition | Management |
|---|---|---|
| Haemorrhage and haematoma | Swollen, tense stump; soaked dressing; falling haemoglobin | Return to theatre for evacuation and haemostasis |
| Wound infection | Erythema, discharge, fever, rising CRP | Open the wound, drain, culture, antibiotics; debride |
| Flap necrosis / wound dehiscence | Dark, dusky or black edges; gaping wound | Small areas: dressings or local debridement; extensive: revision, often to a higher level |
| Gas gangrene | Crepitus, bronze skin, toxaemia, rapid spread | Emergency radical debridement or higher amputation, high-dose IV benzylpenicillin with clindamycin |
| Thromboembolism | Leg swelling, chest pain, breathlessness | Prevent with LMWH; treat with therapeutic anticoagulation |
| Medical complications | Myocardial infarction, stroke, pneumonia, AKI, delirium | Optimise before, monitor after; early mobilisation |
| Fall onto the stump | Common in the first weeks as patients forget the limb is missing | Rigid dressing; education; inspect for wound damage |
| Death | Highest in elderly diabetic and septic patients and after transfemoral amputation | Careful selection, early source control, critical care support |`,
        },
        {
          title: `Late local complications`,
          content: `- **Joint contracture**: knee flexion contracture after transtibial and hip flexion and abduction contracture after transfemoral amputation. Prevention (positioning, prone lying, exercises) is far easier than treatment; established contractures may need serial casting or surgical release, and severe knee contracture may force conversion to a higher level.
- **Symptomatic neuroma**: a localised, exquisitely tender point, often with a positive Tinel sign, worse in the socket. Treat with socket modification, desensitisation, local anaesthetic and steroid injection; surgical excision with proximal transposition into muscle, TMR or RPNI for resistant cases.
- **Bony problems**: spurs, heterotopic ossification (especially after blast injury), a sharp anterior tibial edge or a fibula longer than the tibia; these cause pain and skin breakdown and may need revision.
- **Skin problems**: folliculitis, epidermoid cysts, contact dermatitis, verrucous hyperplasia from poor socket contact, and pressure ulcers. Hygiene, a well-fitting socket and good liner care prevent most of them.
- **Stump pain** from ischaemia, infection, bursitis or poor socket fit must be distinguished from phantom pain, because each needs a different treatment.
- **Terminal overgrowth in children** (discussed in the special groups section).`,
        },
        {
          title: `Phantom sensation and phantom limb pain`,
          content: `- **Phantom sensation** is the feeling that the missing part is still present. It is almost universal, usually painless and fades or "telescopes" (the phantom foot feels closer to the stump) over months.
- **Phantom limb pain** is pain felt in the missing part. It affects a majority of amputees at some time, is often worst in the first six months and is commonly described as burning, cramping, shooting or crushing. Severe or prolonged pain in the limb before amputation is associated with a greater risk.
- **Mechanisms** involve peripheral nerve changes (neuroma activity), spinal sensitisation and cortical reorganisation in the somatosensory cortex.
- **Treatment** is multimodal and evidence is limited. Options include gabapentin or pregabalin, amitriptyline at low dose at night, opioids for short periods, mirror therapy and graded motor imagery, transcutaneous electrical nerve stimulation, desensitisation, a well-fitting prosthesis used early, and treatment of any neuroma. Perioperative epidural or perineural blocks reduce early postoperative pain, but trials have not consistently shown that they prevent long-term phantom pain.
- Tell patients before surgery that phantom sensations are normal; it relieves considerable anxiety.`,
        },
        {
          title: `Systemic and long-term outcomes`,
          content: `Dysvascular amputees have a poor long-term prognosis because amputation is a marker of advanced systemic atherosclerosis and diabetes. Published series show that a large proportion, commonly around half, die within five years of major amputation, mostly from cardiovascular disease. A substantial proportion lose the opposite leg within a few years. Secondary prevention is therefore part of amputation care: antiplatelet therapy, a statin, blood pressure and glucose control, smoking cessation and lifelong surveillance of the remaining foot. Traumatic amputees in good general health have a much better outlook, but they face long-term risks of back pain, osteoarthritis of the remaining knee and hip, and cardiovascular disease from reduced activity.`,
        },
      ],
    },
    {
      title: `Prosthetics and Functional Rehabilitation`,
      content: `A prosthesis is prescribed for a patient, not for a level. The rehabilitation team (surgeon, rehabilitation physician, physiotherapist, prosthetist, occupational therapist and nurse) assesses the patient's physical and cognitive ability, motivation and home environment, and then chooses components that match the expected level of activity.`,
      subsections: [
        {
          title: `Functional (K) levels`,
          content: `The Medicare Functional Classification Levels, used internationally, grade expected activity and guide component choice.

| Level | Description | Typical components |
|---|---|---|
| K0 | No ability or potential to walk or transfer safely with a prosthesis | Prosthesis not indicated; wheelchair |
| K1 | Can use a prosthesis for transfers or walking on level surfaces at a fixed pace (limited household walker) | Simple foot (SACH), locked or stance-control knee |
| K2 | Can walk with ability to negotiate low barriers such as kerbs and stairs (limited community walker) | Flexible keel foot, stance-control or polycentric knee |
| K3 | Can walk with variable cadence and cross most barriers (community walker) | Energy-storing foot, fluid-controlled knee |
| K4 | Exceeds basic walking, with high impact or stress (child, active adult, athlete) | High-performance feet and knees |`,
        },
        {
          title: `Prosthetic components`,
          content: `- **Transtibial sockets**: the patellar tendon bearing (PTB) socket loads pressure-tolerant areas (patellar tendon, medial tibial flare, popliteal region) and relieves pressure-sensitive ones (tibial crest, fibular head); the total surface bearing (TSB) socket with a silicone or gel liner distributes load across the whole limb and is now widely used.
- **Transfemoral sockets**: quadrilateral sockets with ischial seating, or ischial containment sockets, which hold the femur in adduction and give better mediolateral stability.
- **Suspension**: cuff or supracondylar wedge, pin-lock liner, suction or vacuum systems.
- **Feet**: the solid ankle cushion heel (SACH) foot is cheap and durable; dynamic or energy-storing feet suit active users. The **Jaipur foot**, developed in India, is low-cost, can be used barefoot and squatting, and suits many users in low-resource settings.
- **Knees**: single-axis, polycentric, stance-control (weight-activated brake), and fluid or microprocessor-controlled knees in order of increasing cost and function.`,
        },
        {
          title: `Timing and process of fitting`,
          content: `Once the wound has healed and oedema has settled, casting for a first (interim) prosthesis can begin, often several weeks after operation. The residual limb continues to shrink for months, so the first socket often needs to be modified or replaced. Gait training progresses from parallel bars to walking aids to independent walking where possible. A realistic goal is agreed with the patient: for many elderly vascular transfemoral amputees the most valuable outcome is safe independent transfer and a wheelchair life, not prosthetic walking. Bilateral amputees, those with severe cardiac disease and those with cognitive impairment need a careful assessment before a prosthesis is ordered.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Children, the elderly, pregnant women and casualties of conflict or mass injury each require modifications to the principles above.`,
      subsections: [
        {
          title: `Children`,
          content: `- **Indications**: congenital limb deficiency, trauma (road traffic crashes, machinery and domestic accidents), malignancy (osteosarcoma and Ewing sarcoma), meningococcal or other purpura fulminans, and, in our setting, bone setter gangrene.
- **Preserve length and growth plates**: a growing limb will grow less after a transdiaphyseal amputation because the distal physis is lost. A short through-knee residual limb in a small child may become a good length by maturity, while a transfemoral amputation may become very short. Disarticulation preserves the physis at the end of the proximal bone and is preferred where possible.
- **Terminal bony overgrowth**: after transdiaphyseal amputation in children, new appositional bone forms at the cut end, producing a sharp spike that can pierce skin, especially in the fibula, tibia and femur. It is the commonest complication of paediatric amputation. Disarticulation avoids it; capping the bone end with an osteochondral graft (for example from the amputated part) reduces it; established overgrowth is treated by revision.
- **Congenital deficiencies**: in severe fibular hemimelia, Syme or Boyd amputation in early childhood, with prosthetic fitting around the age of walking, often gives better function than repeated limb lengthening. In proximal femoral focal deficiency, options include knee fusion with Syme amputation or rotationplasty, decided in specialist centres.
- **Prosthetic needs**: children outgrow sockets quickly, requiring frequent replacements; they adapt very well and most become highly active walkers.
- **Paediatric doses** and fluid regimens must be weight-based; use paediatric anaesthetic and analgesic protocols.`,
        },
        {
          title: `The elderly`,
          content: `Most dysvascular amputees are elderly and have cardiac, renal and cerebrovascular disease, diabetes and often cognitive impairment. Key considerations are:
- comprehensive geriatric assessment and early involvement of the anaesthetist;
- the realistic chance of walking: patients who were not walking before amputation rarely walk afterwards;
- choosing a level that will heal at the first operation, because each failed operation increases mortality and loss of independence;
- delirium prevention (avoid deep sedation, treat pain, maintain sleep and orientation, involve family);
- careful attention to pressure areas and the opposite heel;
- planning for wheelchair independence and home modification as an equally valid outcome.`,
        },
        {
          title: `Pregnancy`,
          content: `Amputation in pregnancy is rare and usually follows trauma or malignancy. Principles are: resuscitate the mother first, because fetal survival depends on maternal survival; position with left lateral tilt after about 20 weeks of gestation to avoid aortocaval compression; involve obstetricians and arrange fetal monitoring where the fetus is viable; prefer regional anaesthesia where suitable; use thromboprophylaxis with LMWH because pregnancy and immobility combine to raise VTE risk; choose antibiotics safe in pregnancy (penicillins and cephalosporins); and adapt imaging to minimise radiation, using ultrasound and MRI where possible. Prosthetic fitting must allow for weight change and oedema in late pregnancy.`,
        },
        {
          title: `Trauma, conflict and mass casualties`,
          content: `International Committee of the Red Cross (ICRC) and military experience emphasises:
- amputation at the lowest level compatible with debridement of dead and contaminated tissue, preserving all viable tissue for later flap design, rather than at a classical "ideal" level;
- leaving the wound open after debridement of war and blast injuries, with delayed primary closure at about five days;
- never closing a contaminated traumatic amputation primarily;
- awareness of heterotopic ossification after blast injury;
- tetanus prophylaxis and appropriate antibiotic cover in all open injuries.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the principles of amputation surgery need no expensive equipment: a sharp knife, a saw, sutures, good judgement and careful technique. The greater challenges in Nigerian practice lie in late presentation, limited vascular and rehabilitation services, the cost of prostheses, and the beliefs of patients and families.`,
      subsections: [
        {
          title: `Clinical decision-making without advanced tests`,
          content: `- Without TcPO2 or toe pressures, rely on careful clinical examination, a handheld Doppler, ABPI with awareness of calcification, and the appearance of tissues at operation: skin edges should bleed briskly with bright red blood and muscle should be pink and contract when touched with diathermy.
- When the level is doubtful in a septic patient, perform an open guillotine amputation and decide the definitive level a few days later, when demarcation and the patient's condition are clearer.
- In the diabetic foot, early aggressive drainage and debridement on presentation, with minor amputation where needed, saves more limbs than any expensive test.
- Refer for revascularisation where a service exists within reach, especially for younger patients with focal disease.`,
        },
        {
          title: `Prevention and the health system`,
          content: `- **Diabetic foot education**: daily foot inspection, appropriate footwear, prompt attention to any blister or ulcer, and regular foot checks at diabetes clinics.
- **Engagement with traditional bone setters**: education programmes that teach the danger of tight splints and the signs of compartment syndrome, and encourage early referral, have been advocated in Nigeria.
- **Road safety**: helmets for motorcyclists, seat belts and enforcement of traffic laws reduce traumatic amputation.
- **Early treatment of chronic ulcers and burn scars** reduces the incidence of Marjolin ulcer requiring amputation; biopsy any chronic ulcer that changes in character.
- **Rehabilitation services**: national orthopaedic hospitals and some teaching hospitals have prosthetic and orthotic workshops; low-cost polypropylene technology and feet such as the Jaipur foot make prostheses more affordable. Early referral, even before the wound is healed, allows the patient to plan.`,
        },
        {
          title: `Cultural and ethical aspects`,
          content: `Many patients refuse amputation initially because of fear, belief that a body must be buried whole, stigma, or hope of a cure elsewhere. A respectful approach includes: explaining in plain language, using pictures and, where possible, meeting a successful amputee; involving family members and, where the patient wishes, religious leaders; agreeing in advance how the amputated limb will be released for burial; and documenting refusals carefully while keeping the door open. Coercion has no place, but neither does a passive acceptance of a refusal that has not been fully informed.`,
        },
      ],
    },
    {
      title: `Prognosis and Quality Standards`,
      content: `Outcome after amputation depends on the cause, the level, the patient's general health and the quality of care. Traumatic transtibial amputees in good health usually return to walking and often to work. Elderly dysvascular patients have substantial short-term mortality, particularly after transfemoral amputation and when operated in sepsis, and many do not achieve prosthetic walking.

Markers of a good amputation service include:
- decisions made by a senior surgeon after multidisciplinary review, with documented assessment for revascularisation in ischaemic limbs;
- surgery on a planned daytime list by an experienced surgeon, rather than as an out-of-hours add-on, except when sepsis requires urgent source control;
- a high ratio of transtibial to transfemoral amputations among patients who were walking before, reflecting effort to save the knee;
- low rates of revision to a higher level and of wound failure;
- early referral to rehabilitation, with prosthetic assessment within weeks of surgery;
- routine secondary cardiovascular prevention and lifelong foot protection for the remaining limb;
- an audit of outcomes, including 30-day mortality, revision rates and walking at one year.`,
    },
  ],

  keyPoints: [
    `Amputation is a reconstructive operation that builds a new weight-bearing organ; it deserves senior planning and careful technique.`,
    `In high-income countries most major lower limb amputations are for dysvascular disease and diabetes; in Nigeria trauma, bone setter gangrene, diabetic foot sepsis and malignancy dominate, in younger patients who often present late.`,
    `Every ischaemic limb should be assessed for revascularisation before major amputation unless it is clearly unsalvageable or the patient cannot benefit.`,
    `Choose the most distal level that will heal and give useful function; saving the knee is the single most important decision because energy cost rises steeply from transtibial to transfemoral level.`,
    `Wet gangrene with sepsis needs urgent guillotine amputation for source control, followed by delayed definitive amputation.`,
    `ABPI is falsely raised in calcified diabetic vessels; toe pressure above 30 mmHg and TcPO2 above 40 mmHg favour healing.`,
    `Skin flaps are raised with deep fascia or muscle, closed without tension, over a bevelled, smooth bone end padded by myodesis or myoplasty.`,
    `Nerves are divided sharply, under gentle traction, well proximal to the bone end; the sciatic nerve's accompanying artery must be ligated.`,
    `Adductor myodesis in transfemoral amputation keeps the femur adducted and improves gait.`,
    `Contracture prevention (no pillows under the knee, prone lying, exercises) begins on the first postoperative day.`,
    `Phantom sensation is almost universal; phantom limb pain is common and is treated with multimodal therapy including neuropathic agents and mirror therapy.`,
    `In children, disarticulation preserves growth plates and avoids terminal bony overgrowth, the commonest paediatric complication.`,
    `Dysvascular amputees have high five-year mortality and a high risk of losing the other leg, so secondary prevention and foot protection are part of amputation care.`,
  ],

  examTips: [
    `When asked about level selection, structure your answer around healing potential, function (energy cost and the knee) and the patient (general fitness, pre-morbid mobility, goals).`,
    `Know the steps of a long posterior flap transtibial amputation, including the bevel of the anterior tibia and cutting the fibula 1–2 cm shorter than the tibia.`,
    `Be able to explain why the posterior flap is used: the anterior skin is poorly perfused while the gastrocnemius carries a reliable blood supply.`,
    `For trauma questions, quote LEAP: scores such as MESS cannot decide amputation alone, and absent plantar sensation is not an indication by itself.`,
    `Always mention the opposite limb, cardiovascular secondary prevention and rehabilitation in a long answer on amputation; examiners look for whole-patient care.`,
    `In a Nigerian context, discuss bone setter gangrene, Marjolin ulcer and late diabetic sepsis, and the cultural issues around consent and disposal of the limb.`,
    `Distinguish phantom sensation, phantom limb pain and residual limb (stump) pain, because the causes and treatments differ.`,
  ],

  clinicalPearls: [
    `If you can feel a femoral pulse and the skin of the upper calf is warm and healthy, a transtibial amputation will usually heal even without a popliteal pulse; the gastrocnemius is a generous flap.`,
    `A fixed knee flexion contracture of more than about 25 degrees turns a transtibial residual limb into an obstacle; consider knee disarticulation instead in a non-walker.`,
    `Never put a pillow under the knee of a new transtibial amputee; it feels comfortable and produces a contracture within days.`,
    `In a septic diabetic foot, open the foot early and widely; a two-stage approach (guillotine then definitive) heals better than a heroic one-stage closure in infected tissue.`,
    `Check the heel of the remaining foot every day; a pressure ulcer there can cost the patient their only weight-bearing limb.`,
    `Tell patients before surgery about phantom sensations; patients who are warned are far less frightened when they occur.`,
    `A tight circular bandage at the top of a residual limb is a tourniquet; bandage in a figure of eight with pressure graded from distal to proximal.`,
    `In children, a short through-knee amputation grows; a short transfemoral one does not keep pace, because the distal femoral physis has been removed.`,
  ],

  commonMistakes: [
    `Amputating an ischaemic limb without a documented vascular assessment for revascularisation.`,
    `Choosing a transfemoral level "to be safe" in a patient who could walk with a transtibial prosthesis, sacrificing the knee unnecessarily.`,
    `Attempting a primary closed transtibial amputation through infected, oedematous tissue in a septic patient instead of staging the operation.`,
    `Undermining skin flaps or closing them under tension, causing edge necrosis and revision to a higher level.`,
    `Cutting nerves under strong traction with diathermy or leaving them long near the scar, producing painful neuromas in the socket.`,
    `Leaving the fibula longer than the tibia or the anterior tibial edge sharp, creating pressure points that break down in the socket.`,
    `Neglecting contracture prevention, rehabilitation referral and protection of the opposite foot after surgery.`,
    `Performing transdiaphyseal amputation in a child where a disarticulation would have preserved growth and avoided terminal overgrowth.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Krajbich JI, Pinzur MS, Potter BK, Stevens PM, eds. Atlas of Amputations and Limb Deficiencies: Surgical, Prosthetic, and Rehabilitation Principles. 4th ed. Rosemont, IL: American Academy of Orthopaedic Surgeons; 2016.`,
    `Conte MS, Bradbury AW, Kolh P, et al. Global vascular guidelines on the management of chronic limb-threatening ischemia. J Vasc Surg. 2019;69(6S):3S–125S.`,
    `Mills JL Sr, Conte MS, Armstrong DG, et al. The Society for Vascular Surgery Lower Extremity Threatened Limb Classification System: risk stratification based on Wound, Ischemia, and foot Infection (WIfI). J Vasc Surg. 2014;59(1):220–234.`,
    `Schaper NC, van Netten JJ, Apelqvist J, et al. Practical guidelines on the prevention and management of diabetes-related foot disease (IWGDF 2023 update). Diabetes Metab Res Rev. 2024;40(3):e3657.`,
    `Bosse MJ, MacKenzie EJ, Kellam JF, et al. An analysis of outcomes of reconstruction or amputation after leg-threatening injuries. N Engl J Med. 2002;347(24):1924–1931.`,
    `Johansen K, Daines M, Howey T, Helfet D, Hansen ST Jr. Objective criteria accurately predict amputation following lower extremity trauma. J Trauma. 1990;30(5):568–572.`,
    `Gustilo RB, Mendoza RM, Williams DN. Problems in the management of type III (severe) open fractures: a new classification of type III open fractures. J Trauma. 1984;24(8):742–746.`,
    `Bosse MJ, MacKenzie EJ, Kellam JF, et al. A prospective evaluation of the clinical utility of the lower-extremity injury-severity scores. J Bone Joint Surg Am. 2001;83(1):3–14.`,
    `Bosse MJ, McCarthy ML, Jones AL, et al. The insensate foot following severe lower extremity trauma: an indication for amputation? J Bone Joint Surg Am. 2005;87(12):2601–2608.`,
    `Waters RL, Perry J, Antonelli D, Hislop H. Energy cost of walking of amputees: the influence of level of amputation. J Bone Joint Surg Am. 1976;58(1):42–46.`,
    `Ziegler-Graham K, MacKenzie EJ, Ephraim PL, Travison TG, Brookmeyer R. Estimating the prevalence of limb loss in the United States: 2005 to 2050. Arch Phys Med Rehabil. 2008;89(3):422–429.`,
    `Thanni LO, Tade AO. Extremity amputation in Nigeria: a review of indications and mortality. Surgeon. 2007;5(4):213–217.`,
    `Yinusa W, Ugbeye ME. Problems of amputation surgery in a developing country. Int Orthop. 2003;27(2):121–124.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 68-year-old man with type 2 diabetes has dry gangrene of the second and third toes. Femoral and popliteal pulses are palpable but foot pulses are absent. His ABPI is 1.4 and the arteries are incompressible. Which investigation best predicts whether a minor forefoot amputation will heal?`,
      options: [
        `Repeat ABPI after exercise`,
        `Erythrocyte sedimentation rate`,
        `Toe pressure or transcutaneous oxygen tension of the forefoot`,
        `Plain radiograph of the foot`,
        `Serum HbA1c`,
      ],
      correctAnswer: 2,
      explanation: `Medial arterial calcification in diabetes makes the ankle vessels incompressible, so an ABPI above 1.3 is falsely high and useless for predicting healing; repeating it after exercise does not overcome this. Toe vessels are relatively spared from calcification, so a toe pressure above 30 mmHg, or a forefoot TcPO2 above 40 mmHg, best predicts healing of a forefoot wound. ESR and a radiograph help assess infection and osteomyelitis, and HbA1c reflects glycaemic control, but none measures tissue perfusion at the planned level.`,
    },
    {
      id: 'q2',
      question: `A 55-year-old woman with diabetes presents with a swollen, foul-smelling, wet gangrenous foot, cellulitis extending to mid-calf, temperature 39.2°C, pulse 124/min and blood pressure 85/50 mmHg despite 2 litres of crystalloid. The calf skin just below the knee looks healthy. What is the most appropriate surgical plan?`,
      options: [
        `Urgent guillotine amputation just above the ankle, with definitive transtibial amputation once sepsis settles`,
        `Primary closed transtibial amputation with a long posterior flap tonight`,
        `Primary transfemoral amputation tonight`,
        `Intravenous antibiotics for 72 hours, then decide the level`,
        `Angiography to plan revascularisation before any surgery`,
      ],
      correctAnswer: 0,
      explanation: `She has septic shock from wet gangrene and needs urgent source control alongside resuscitation and antibiotics. A guillotine ankle amputation is quick and removes the septic focus; a definitive transtibial amputation through healthy tissue follows days later, with fewer wound infections and revisions than a primary closed transtibial operation through oedematous, infected tissue. Transfemoral amputation sacrifices the knee unnecessarily. Delaying surgery for antibiotics or angiography risks death from uncontrolled sepsis.`,
    },
    {
      id: 'q3',
      question: `During a transtibial amputation for peripheral arterial disease, the trainee asks why a long posterior flap is preferred over equal anterior and posterior flaps. What is the best explanation?`,
      options: [
        `The posterior flap contains the tibial nerve, which improves sensation over the stump`,
        `Anterior flaps leave the scar on the weight-bearing patellar tendon area`,
        `The posterior flap is technically quicker to raise`,
        `The anterior compartment muscles are needed for myodesis to the femur`,
        `The gastrocnemius carries a reliable blood supply from sural branches, while the anterior skin over the tibia is thin and poorly perfused`,
      ],
      correctAnswer: 4,
      explanation: `In atherosclerotic disease the anterior compartment and its overlying skin are the most ischaemic part of the leg, while gastrocnemius is supplied by sural branches of the popliteal artery and stays viable longer. The Burgess long posterior myocutaneous flap carries skin on this well-perfused muscle and places the scar anteriorly, away from the posterior socket wall. The tibial nerve is divided proximally to avoid neuroma, not preserved for sensation. Speed and myodesis to the femur are irrelevant to transtibial flap choice.`,
    },
    {
      id: 'q4',
      question: `A 72-year-old woman with heart failure (exercise tolerance 50 metres before her illness) needs a major amputation for unreconstructable ischaemia. Healing is likely at either transtibial or transfemoral level. Why is transtibial amputation preferred?`,
      options: [
        `It has a lower risk of phantom limb pain`,
        `It preserves the knee and lowers the energy cost of prosthetic walking substantially compared with transfemoral amputation`,
        `It does not require a prosthesis for walking`,
        `It heals more reliably than transfemoral amputation`,
        `It avoids the need for postoperative rehabilitation`,
      ],
      correctAnswer: 1,
      explanation: `Energy cost of walking rises steeply with level: vascular transtibial amputees use roughly 20–40% more energy than normal, while vascular transfemoral amputees may need double. An elderly patient with heart failure is far more likely to walk with a transtibial prosthesis. Transfemoral amputations actually heal more reliably, so healing is not the reason. Phantom pain occurs at all levels. A transtibial amputee still needs a prosthesis and full rehabilitation, so those options are wrong.`,
    },
    {
      id: 'q5',
      question: `A 25-year-old motorcyclist has a Gustilo IIIB open tibial fracture with a viable, well-perfused foot but absent plantar sensation on arrival. The orthopaedic registrar suggests primary transtibial amputation because of the sensory loss. What does the best available evidence suggest?`,
      options: [
        `Primary amputation is indicated because absent plantar sensation always indicates tibial nerve transection`,
        `A MESS of 7 or more alone should decide amputation`,
        `Amputation gives clearly better two-year function than reconstruction`,
        `Salvage should be abandoned if fixation would take more than one operation`,
        `Absent plantar sensation at presentation should not by itself decide amputation, because many such limbs recover sensation`,
      ],
      correctAnswer: 4,
      explanation: `The LEAP study showed that many patients with absent plantar sensation at presentation recovered sensation at two years, and outcomes did not differ from those with sensation. Absent sensation often reflects neurapraxia, not transection. LEAP also found two-year functional outcome similar after reconstruction and amputation, and that scores such as MESS are not accurate enough to decide amputation alone. Needing several operations is not, by itself, a reason to abandon salvage in a young patient with a viable foot.`,
    },
    {
      id: 'q6',
      question: `On the second day after a left transtibial amputation, a nurse places a pillow under the patient's residual limb to make him comfortable. What is the main concern with this practice?`,
      options: [
        `It promotes a knee flexion contracture that may prevent prosthetic fitting`,
        `It increases the risk of phantom limb pain`,
        `It causes compression of the common peroneal nerve`,
        `It increases the risk of wound infection`,
        `It promotes hip abduction contracture`,
      ],
      correctAnswer: 0,
      explanation: `A pillow under the knee holds it flexed, and within days a knee flexion contracture can develop. A transtibial socket cannot accommodate a significant fixed flexion deformity, so walking may become impossible. The knee should be kept straight with a stump board or rigid dressing, and the patient should lie prone for periods. The pillow does not cause phantom pain or wound infection. The common peroneal nerve has been divided, and hip abduction contracture is a problem of transfemoral, not transtibial, amputation.`,
    },
    {
      id: 'q7',
      question: `A 60-year-old man had a transfemoral amputation. At review his femur lies abducted and flexed within the residual limb, and he walks with a lurching gait in his prosthesis. Which operative step would most likely have prevented this?`,
      options: [
        `Ligation of the artery accompanying the sciatic nerve`,
        `Cutting the femur 2 cm longer`,
        `Myodesis of adductor magnus to the femur with the hip held in adduction`,
        `Use of a suction drain`,
        `Equal anterior and posterior fish-mouth flaps`,
      ],
      correctAnswer: 2,
      explanation: `Adductor magnus inserts on the distal femur. If it is divided without reattachment, the unopposed abductors and hip flexors pull the femur into abduction and flexion, giving a poor prosthetic gait. Reattaching adductor magnus to the femur through drill holes with the hip adducted restores normal femoral alignment. Ligating the sciatic artery prevents bleeding, not malalignment. A slightly longer femur, drains and flap design do not correct muscle imbalance.`,
    },
    {
      id: 'q8',
      question: `A 34-year-old man had a transtibial amputation two years ago. He now complains of a sharp, localised pain on the posterolateral residual limb when wearing his socket, with a positive Tinel sign over a small tender nodule. His phantom sensation is painless. What is the most likely diagnosis?`,
      options: [
        `Phantom limb pain`,
        `Terminal bony overgrowth`,
        `Recurrent ischaemia of the residual limb`,
        `Verrucous hyperplasia`,
        `Symptomatic neuroma`,
      ],
      correctAnswer: 4,
      explanation: `A localised, exquisitely tender nodule with a positive Tinel sign, made worse by socket pressure, is a symptomatic neuroma, here probably of the sural or superficial peroneal nerve. Phantom limb pain is felt in the missing part, and his phantom is painless. Terminal overgrowth is a complication in children. Ischaemia causes diffuse pain with colour and temperature change. Verrucous hyperplasia is a warty skin change from poor distal socket contact, not a tender nodule.`,
    },
    {
      id: 'q9',
      question: `A 7-year-old girl needs amputation for a crushed, unreconstructable leg below a normal knee joint. The surgeon chooses a site that will preserve growth and avoid bony spikes. Which complication specific to children is being avoided by choosing disarticulation where possible?`,
      options: [
        `Heterotopic ossification`,
        `Terminal bony overgrowth`,
        `Phantom limb pain`,
        `Choke syndrome`,
        `Heel pad migration`,
      ],
      correctAnswer: 1,
      explanation: `After transdiaphyseal amputation in a growing child, appositional new bone forms at the cut end, producing a sharp spike that can pierce the skin. This terminal overgrowth is the commonest complication of paediatric amputation and is avoided by disarticulation, which also preserves the physis. Heterotopic ossification is linked to blast injury. Phantom pain is actually less common in young children. Choke syndrome results from a poorly fitting socket, and heel pad migration complicates the Syme amputation.`,
    },
    {
      id: 'q10',
      question: `A 40-year-old man presents three weeks after a tibial fracture was treated by a traditional bone setter with tight wooden splints. The leg below the mid-calf is black, shrivelled and dry, with a clear line of demarcation and no systemic upset. The knee region and upper calf are healthy. What is the most appropriate management?`,
      options: [
        `Emergency guillotine amputation at the level of the gangrene tonight`,
        `Transfemoral amputation to ensure healing`,
        `Fasciotomy of all four compartments`,
        `Planned definitive transtibial amputation after optimisation and counselling`,
        `Conservative management awaiting auto-amputation`,
      ],
      correctAnswer: 3,
      explanation: `This is dry, demarcated gangrene from compartment syndrome caused by tight splints, with no sepsis. Dry gangrene is not an emergency, so there is time to optimise, counsel and plan a definitive transtibial amputation through the healthy upper calf. A guillotine operation is for wet gangrene with sepsis. Transfemoral amputation sacrifices a healthy knee. Fasciotomy is far too late once the muscle is dead. Waiting for auto-amputation risks infection, prolonged suffering and loss of length.`,
    },
    {
      id: 'q11',
      question: `In a transtibial amputation, how should the bones be shaped?`,
      options: [
        `Tibia and fibula cut at the same level, ends left square`,
        `Fibula cut 1–2 cm shorter than the tibia, with the anterior tibia bevelled and edges smoothed`,
        `Fibula left 2 cm longer than the tibia to widen the weight-bearing surface`,
        `Fibula removed completely to the knee joint`,
        `Tibia cut obliquely from posterior to anterior, leaving a posterior spike`,
      ],
      correctAnswer: 1,
      explanation: `The fibula is divided 1–2 cm proximal to the tibial cut so its end does not protrude laterally and create a pressure point. The anterior tibial crest is bevelled at about 45 degrees and all edges are smoothed with a rasp, because the anterior skin is thin and a sharp edge breaks down in the socket. Square ends at the same level, a longer fibula or a posterior spike all produce pressure points. Removing the whole fibula sacrifices stability and is not routine.`,
    },
    {
      id: 'q12',
      question: `A 65-year-old woman, bedbound for two years after a stroke, with a fixed 60-degree knee flexion contracture, has extensive ischaemic gangrene of the foot. Which amputation level is most appropriate?`,
      options: [
        `Transmetatarsal amputation`,
        `Syme amputation`,
        `Transtibial amputation with long posterior flap`,
        `Hip disarticulation`,
        `Knee disarticulation or transfemoral amputation`,
      ],
      correctAnswer: 4,
      explanation: `She will not walk again, and a fixed 60-degree knee contracture means a transtibial residual limb would stick forward, be knocked and ulcerate, with no prosthetic benefit. A through-knee or transfemoral amputation heals reliably and helps sitting, transfers and nursing; knee disarticulation gives a long, balanced lever. Transmetatarsal and Syme levels will not heal in extensive foot gangrene. Hip disarticulation is an unnecessarily large operation reserved for proximal tumours or sepsis.`,
    },
    {
      id: 'q13',
      question: `A patient is scheduled for transtibial amputation for diabetic gangrene. Preoperative serum albumin is 24 g/L and total lymphocyte count is 0.9 × 10⁹/L. How should these results influence management?`,
      options: [
        `They predict impaired wound healing and call for nutritional support and attention to the risk of wound failure`,
        `They are irrelevant to amputation healing`,
        `They mandate transfemoral amputation`,
        `They indicate that surgery must be postponed for three months`,
        `They show active malignancy that must be investigated first`,
      ],
      correctAnswer: 0,
      explanation: `Low albumin and low total lymphocyte count reflect malnutrition and impaired immunity and were associated with poor healing of diabetic amputations in classic series, with albumin of at least 35 g/L and lymphocytes of at least 1.5 × 10⁹/L predicting better outcomes. They warn of wound failure and call for nutritional support, but they do not mandate a higher level or a long delay, particularly if gangrene or sepsis need treatment. They do not indicate malignancy.`,
    },
    {
      id: 'q14',
      question: `Six months after a transfemoral amputation, a 50-year-old man reports a constant burning and cramping pain in his missing foot, worst at night. His residual limb is healed and non-tender with a well-fitting socket. Which treatment is most appropriate first?`,
      options: [
        `Revision amputation to a higher level`,
        `Long-term high-dose opioid therapy`,
        `Neuropathic analgesia such as gabapentin or amitriptyline, with mirror therapy and physiotherapy`,
        `Exploration of the sciatic nerve`,
        `Removal of the prosthesis for six weeks`,
      ],
      correctAnswer: 2,
      explanation: `This is phantom limb pain, felt in the missing part, with no residual limb pathology. First-line treatment is multimodal: neuropathic agents such as gabapentin, pregabalin or low-dose amitriptyline, with mirror therapy or graded motor imagery, TENS and continued prosthetic use. Revision amputation does not relieve phantom pain and may worsen it. Long-term high-dose opioids carry dependence and are not first-line. Nerve exploration is for a proven neuroma, and stopping prosthetic use tends to worsen phantom pain.`,
    },
    {
      id: 'q15',
      question: `A 70-year-old man is to undergo transtibial amputation for unreconstructable chronic ischaemia. He has no infection. Which perioperative measure is supported as standard practice?`,
      options: [
        `Withholding thromboprophylaxis because of bleeding risk`,
        `A tight circular crepe bandage at the knee to reduce oedema`,
        `Nil by mouth for five days after surgery`,
        `Low molecular weight heparin thromboprophylaxis with intravenous antibiotic prophylaxis at induction`,
        `Elective postoperative ventilation`,
      ],
      correctAnswer: 3,
      explanation: `Major amputation carries a high risk of venous thromboembolism, so LMWH (for example enoxaparin 40 mg subcutaneously daily, adjusted for renal function) is standard, and intravenous antibiotic prophylaxis at induction reduces wound and clostridial infection. Withholding thromboprophylaxis is wrong. A tight circular bandage at the top of the residual limb acts as a tourniquet. Early feeding aids healing, so prolonged fasting is harmful. Routine postoperative ventilation is unnecessary and increases complications.`,
    },
    {
      id: 'q16',
      question: `A 45-year-old farmer has a non-healing ulcer on a 20-year-old burn scar of the lower leg. It has become fungating with rolled, everted edges, and radiographs show tibial cortical destruction. Inguinal nodes are not enlarged. What is the most appropriate next step?`,
      options: [
        `Split-skin grafting of the ulcer`,
        `Long-term antibiotics for chronic osteomyelitis`,
        `Immediate transfemoral amputation without further investigation`,
        `Topical antiseptic dressings and review in three months`,
        `Biopsy to confirm the diagnosis, then staging and planning of definitive surgery, likely amputation`,
      ],
      correctAnswer: 4,
      explanation: `A chronic ulcer in a burn scar with rolled edges and bone destruction suggests a Marjolin ulcer, a squamous cell carcinoma. Histological confirmation by biopsy is essential before amputation, followed by staging (including nodal assessment and chest imaging). With bone invasion, amputation is usually needed for cure. Grafting or dressings over a cancer delay treatment, antibiotics treat the wrong disease, and amputation without a tissue diagnosis is unjustified and leaves the level unplanned.`,
    },
    {
      id: 'q17',
      question: `A diabetic patient with a palpable dorsalis pedis pulse has wet gangrene of the great toe with pus tracking along the flexor hallucis longus sheath into the forefoot. There is no systemic sepsis. What is the most appropriate operation?`,
      options: [
        `Urgent first ray amputation with drainage of the tendon sheath and debridement, leaving the wound open`,
        `Primary transtibial amputation`,
        `Toe disarticulation with primary closure`,
        `Syme amputation`,
        `Antibiotics alone and review in a week`,
      ],
      correctAnswer: 0,
      explanation: `With good perfusion and infection confined to the first ray and its flexor sheath, the limb is salvageable. Urgent ray amputation with drainage of the tracking infection and debridement, leaving the wound open, controls sepsis while preserving the foot. A transtibial or Syme amputation sacrifices far more than needed in a well-perfused foot. Toe disarticulation with primary closure leaves pus in the sheath and fails. Antibiotics alone cannot treat undrained pus and dead tissue.`,
    },
    {
      id: 'q18',
      question: `A fit 28-year-old man had a traumatic transtibial amputation. Two months after surgery his residual limb is healed and he walks with a prosthesis. He hopes to return to farming, carry loads and walk on uneven ground at varying speeds. Which functional (K) level best describes his expected activity?`,
      options: [
        `K0`,
        `K1`,
        `K2`,
        `K3 or K4`,
        `Not classifiable until two years after surgery`,
      ],
      correctAnswer: 3,
      explanation: `The Medicare Functional Classification Levels guide prosthetic prescription. K3 describes a community walker with variable cadence who can cross most environmental barriers; K4 describes high-impact or high-stress activity beyond basic walking. A fit young traumatic amputee aiming at farm work fits K3 or K4 and should receive dynamic components. K0 means no prosthetic potential, K1 limited household walking at fixed pace, and K2 limited community walking. The level is set at prescription and reviewed, not delayed for two years.`,
    },
    {
      id: 'q19',
      question: `During a transfemoral amputation, the surgeon divides the sciatic nerve. Which technique is correct?`,
      options: [
        `Divide it at the level of the bone cut with diathermy`,
        `Draw it down gently, ligate its accompanying artery and divide it sharply well proximal to the bone end`,
        `Crush it with an artery forceps before dividing it level with the skin`,
        `Leave it long and suture it to the skin closure to anchor it`,
        `Stretch it forcibly and avulse it from the spinal canal`,
      ],
      correctAnswer: 1,
      explanation: `The sciatic nerve should be drawn down gently, its accompanying artery (the arteria comitans nervi ischiadici) ligated, and the nerve divided cleanly with a sharp blade so that it retracts into healthy muscle away from the bone end, scar and socket. Diathermy, crushing and division at the bone or skin level encourage painful neuromas where pressure falls. Forcible traction or avulsion can injure proximal nerve roots and is never appropriate.`,
    },
    {
      id: 'q20',
      question: `Which statement about the Syme amputation is correct?`,
      options: [
        `It is performed through the tarsometatarsal joints`,
        `It requires a long posterior myocutaneous flap from the calf`,
        `It produces an end-bearing residual limb using the preserved heel pad`,
        `It is the preferred major level in elderly dysvascular patients with absent posterior tibial pulses`,
        `It shortens the limb by the length of the tibia`,
      ],
      correctAnswer: 2,
      explanation: `The Syme amputation is an ankle disarticulation in which the malleoli are trimmed and the heel pad is preserved and secured under the tibia, giving a durable end-bearing residual limb that allows short walks without a prosthesis. Tarsometatarsal disarticulation is the Lisfranc amputation. A long posterior calf flap belongs to transtibial amputation. Syme amputation needs a good posterior tibial supply to the heel pad and heals less reliably in dysvascular patients. It shortens the limb only by the height of the foot.`,
    },
    {
      id: 'q21',
      question: `A 63-year-old man had a transtibial amputation for diabetic gangrene. On the fifth postoperative day the anterior skin edges of the flap are black over 4 cm, with dehiscence exposing the tibia. He is afebrile. What is the most likely outcome and best management?`,
      options: [
        `Daily dressings will heal the wound within one week`,
        `Secondary suturing of the black edges without debridement`,
        `Split-skin graft directly onto the exposed bare tibia`,
        `Revision, often at a higher level, after assessing perfusion and the knee`,
        `Hyperbaric oxygen as definitive treatment`,
      ],
      correctAnswer: 3,
      explanation: `Full-thickness flap necrosis with exposed bone indicates failure of the transtibial wound, usually from inadequate perfusion. Small areas of edge necrosis can heal with dressings, but exposed tibia rarely does. The usual answer is revision, often to knee disarticulation or transfemoral level, after reassessment. Suturing necrotic edges guarantees further breakdown. A skin graft will not take on bare cortex without periosteum. Hyperbaric oxygen is not an established definitive treatment and is rarely available.`,
    },
    {
      id: 'q22',
      question: `A 4-year-old boy with severe fibular hemimelia has a markedly short leg with an unstable, deformed foot. His parents ask about options. In established specialist practice, which treatment often gives the best long-term function?`,
      options: [
        `Repeated limb lengthening procedures throughout childhood with retention of the foot`,
        `Early Syme or Boyd amputation with prosthetic fitting`,
        `Transfemoral amputation`,
        `Observation until skeletal maturity, then decide`,
        `Knee arthrodesis alone`,
      ],
      correctAnswer: 1,
      explanation: `In severe fibular hemimelia with a large predicted length discrepancy and an unstable foot, early Syme or Boyd amputation with prosthetic fitting around walking age gives reliable function, and children adapt well. Repeated lengthening involves many operations and complications and often leaves a stiff, painful foot. Transfemoral amputation needlessly sacrifices the knee. Waiting until maturity delays function during critical years. Knee arthrodesis is used in proximal femoral focal deficiency, not as treatment for fibular hemimelia alone.`,
    },
    {
      id: 'q23',
      question: `A 67-year-old man with diabetes and ischaemic heart disease has had a transtibial amputation. At discharge, which intervention most improves his long-term survival and limb outcome?`,
      options: [
        `Prophylactic amputation of the opposite foot`,
        `Avoiding a prosthesis to reduce cardiac strain`,
        `Long-term prophylactic antibiotics`,
        `Annual radiographs of the residual limb`,
        `Antiplatelet therapy, statin, blood pressure and glucose control, smoking cessation and regular foot protection`,
      ],
      correctAnswer: 4,
      explanation: `Dysvascular amputees have high five-year mortality, mostly from cardiovascular disease, and a high risk of losing the other leg. Secondary prevention (antiplatelet, statin, blood pressure and glucose control, smoking cessation) and protection of the remaining foot (footwear, inspection, foot clinic review) address both. Prophylactic contralateral amputation is never indicated. Avoiding a prosthesis reduces activity and independence. Long-term antibiotics promote resistance without benefit, and routine radiographs of a healed residual limb do not improve outcome.`,
    },
    {
      id: 'q24',
      question: `A 35-year-old man is trapped under a lorry for eight hours. His leg is pulseless, cold, insensate and paralysed below the knee, with extensive muscle crush and a comminuted tibial fracture. He is hypotensive and has dark urine. What is the most appropriate approach?`,
      options: [
        `Resuscitation, management of rhabdomyolysis and early amputation through viable tissue, with the wound left open`,
        `Vascular repair and external fixation, then observe the limb`,
        `Fasciotomy and limb salvage with repeated debridements over several weeks`,
        `Primary closed transtibial amputation with a long posterior flap`,
        `Delay surgery for 48 hours to allow demarcation`,
      ],
      correctAnswer: 0,
      explanation: `Prolonged warm ischaemia beyond six hours, a paralysed insensate limb, extensive crush and shock with myoglobinuria all favour early amputation; attempting salvage risks reperfusion injury, hyperkalaemia and acute kidney injury. He needs resuscitation with aggressive fluids and amputation through viable tissue, left open, with delayed closure. Revascularising a dead limb can be fatal. Long salvage programmes endanger his life. Primary closure of a contaminated crush wound is wrong, and delay worsens rhabdomyolysis and sepsis.`,
    },
    {
      id: 'q25',
      question: `A 58-year-old man with diabetes refuses a recommended transtibial amputation for spreading wet gangrene, saying his body must be buried whole. He is alert, understands the risk of death and repeats his decision consistently. What is the most appropriate action?`,
      options: [
        `Proceed with surgery under general anaesthetic because it is in his best interests`,
        `Ask the family to give consent on his behalf`,
        `Respect his decision, document the discussion, offer alternatives and agreed arrangements for releasing the limb, and revisit the decision`,
        `Discharge him immediately since he has refused treatment`,
        `Administer sedation and seek consent when he is calmer`,
      ],
      correctAnswer: 2,
      explanation: `An adult with capacity may refuse treatment, even if refusal leads to death. The surgeon should explore his concerns, explain that the amputated limb can be released to the family for burial, involve family or religious leaders if he wishes, offer the best alternative care, document carefully and keep revisiting the decision. Operating without consent is assault. Relatives cannot consent for a competent adult. Discharging him abandons his care, and sedating him to obtain consent is coercive and invalid.`,
    },
  ],
};

export default article;
