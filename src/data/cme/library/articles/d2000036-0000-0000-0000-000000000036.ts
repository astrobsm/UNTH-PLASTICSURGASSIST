import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Hand Infections: Anatomy, Diagnosis and Surgical Management`,

  overview: `Hand infections are among the commonest surgical emergencies seen in any accident and emergency department, general surgical clinic or plastic surgery unit. Most begin trivially: a thorn prick while farming, a splinter from a market stall, a manicure, a nail bitten too short, a fish bone, a knuckle that struck a tooth in a fight, or a cut from a kitchen knife. Most also end trivially if they are recognised early and treated correctly. The problem is that the hand is a small, crowded, functionally precious organ in which pus has very little room to spread, tendons and joints lie only millimetres beneath the skin, and a delay of a day or two can turn a simple paronychia into osteomyelitis of the distal phalanx, or a tendon sheath infection into a stiff, useless finger that ends in amputation.

The surgeon who manages hand infections well needs three things. The first is anatomy: a clear picture of the closed compartments of the hand (the nail fold, the pulp, the flexor tendon sheaths, the radial and ulnar bursae, the thenar and midpalmar spaces, the web spaces and the space of Parona in the forearm), because the anatomy predicts where pus will collect, how it will spread and where it should be drained. The second is clinical judgement: the ability to tell cellulitis, which is treated with elevation, splintage and antibiotics, from an abscess or a closed-space infection, which must be drained, and to recognise the infections that are true emergencies (pyogenic flexor tenosynovitis, deep space abscesses, septic arthritis, fight bites and necrotising soft tissue infection). The third is operative discipline: drainage under adequate anaesthesia, with a tourniquet, through incisions that respect the neurovascular bundles and the flexor creases, followed by elevation, splintage and early movement.

In Nigeria and much of West Africa, hand infections present a particular set of challenges. Many patients are manual workers, farmers, traders, artisans and housewives for whom the hand is the livelihood. Presentation is often late, after days or weeks of self-medication with over-the-counter antibiotics, application of herbal or caustic preparations, or incision by untrained practitioners. Diabetes mellitus, often undiagnosed, is a frequent underlying factor in adults, and HIV infection changes the spectrum and severity of disease. The surgeon therefore meets advanced disease: deep space abscesses, tendon necrosis, osteomyelitis, pyarthrosis and necrotising infection, in patients who may also be malnourished or hyperglycaemic.

This lecture covers the definitions, epidemiology, applied anatomy, microbiology and pathophysiology of hand infections; a systematic approach to history, examination and investigation; each of the specific infections in turn (paronychia, felon, pyogenic flexor tenosynovitis, deep space infections, bites, septic arthritis, osteomyelitis, necrotising infections and the atypical infections); the operative principles common to all; complications and rehabilitation; special groups; and practical management where resources are limited. Throughout, the aim is the one that guides every hand surgeon: not merely to eradicate the infection, but to preserve a sensate, mobile, pain-free and useful hand.`,

  learningObjectives: [
    `Describe the applied anatomy of the closed compartments of the hand, including the pulp, nail fold, flexor sheaths, radial and ulnar bursae, deep palmar spaces, web spaces and the space of Parona, and explain how this anatomy determines the spread and drainage of pus.`,
    `List the common causative organisms of hand infections, including those associated with human bites, animal bites, diabetes, aquatic exposure and immunosuppression, and choose appropriate empirical antibiotics.`,
    `Differentiate cellulitis from abscess and closed-space infection on clinical grounds, and recognise the hand infections that require emergency surgical drainage.`,
    `Diagnose and manage acute and chronic paronychia, felon, herpetic whitlow, pyogenic flexor tenosynovitis, deep space abscesses, web space (collar stud) abscesses and septic arthritis of the hand.`,
    `Explain the particular dangers of the clenched-fist human bite injury and outline its correct assessment and operative management.`,
    `Describe the principles of surgical drainage in the hand: anaesthesia, tourniquet, incision placement, debridement, irrigation, wound management, splintage and early mobilisation.`,
    `Recognise necrotising soft tissue infection of the hand and upper limb and outline its emergency management.`,
    `Discuss the complications of hand infections and their prevention, and adapt management to children, diabetic patients, people living with HIV, pregnant women and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Definitions, Scope and Epidemiology`,
      content: `A **hand infection** is any infection of the skin, subcutaneous tissue, closed fascial compartments, tendon sheaths, bursae, joints or bones of the hand and wrist. The term covers a wide range of conditions, from superficial cellulitis to limb-threatening necrotising fasciitis. Clinically it is most useful to group them by anatomical site, because the site determines both the natural history and the operation.`,
      subsections: [
        {
          title: `Key definitions`,
          content: `- **Cellulitis**: diffuse, spreading infection of the skin and subcutaneous tissue without a localised collection of pus. It is red, warm, tender and swollen, with ill-defined margins, and is treated non-operatively.
- **Abscess**: a localised collection of pus walled off by granulation tissue. It is fluctuant if superficial, but in the hand many abscesses lie in tight compartments and are tense rather than fluctuant.
- **Closed-space infection**: infection within an anatomically confined compartment (pulp, tendon sheath, bursa, deep palmar space, joint). Pressure rises quickly, causing severe throbbing pain, ischaemia and necrosis of the contents. These require surgical decompression.
- **Lymphangitis**: infection spreading along lymphatic channels, seen as red streaks running up the forearm, often with tender epitrochlear or axillary lymph nodes. It indicates streptococcal infection in many cases and signals systemic spread.
- **Paronychia**: infection of the soft tissue fold around the nail plate.
- **Felon**: infection of the closed, septated pulp space of the distal phalanx.
- **Whitlow**: an old general term for infection of the fingertip; today it survives mainly in the phrase **herpetic whitlow**, a viral infection of the fingertip.
- **Pyogenic flexor tenosynovitis**: bacterial infection within the synovial sheath of a flexor tendon.
- **Deep space infection**: infection of the thenar, midpalmar or hypothenar spaces, or of the web spaces.`,
        },
        {
          title: `Epidemiology`,
          content: `Hand infections are common throughout the world. In high-income countries the most frequent are paronychia, felon, infected wounds and bite injuries; injecting drug use and diabetes account for a growing share of severe cases. Most series report a male predominance in adults of working age, reflecting occupational exposure and fights, and the dominant hand is affected more often.

In Nigeria and other West African countries, reports from teaching hospitals describe the same broad spectrum but with consistently later presentation and more advanced disease. Recurrent themes in the regional literature are:

- Penetrating injuries during farming, fishing, trading and artisan work (thorns, splinters, fish spines, nails and metal fragments).
- Delay in presentation, often after self-medication, traditional treatment, application of herbal pastes or hot fomentation, and incision with unsterile instruments.
- A high proportion of patients with diabetes mellitus, some diagnosed for the first time when they present with the hand infection.
- Complications at presentation, including tendon necrosis, osteomyelitis and stiff joints, and a significant rate of digital amputation.

Precise local incidence figures are not well established, and the surgeon should not quote numbers that have not been measured. What matters for practice is the pattern: in our setting, assume that the infection may be more advanced than it looks, look for diabetes and HIV in every adult with a significant hand infection, and expect that some patients will need more than one operation.`,
        },
        {
          title: `Why hand infections matter`,
          content: `The hand is the main instrument by which most people earn a living. A stiff finger, a contracted first web, an amputated thumb or a chronically discharging sinus can end a career as a tailor, a mechanic, a farmer or a surgeon. Hand infections also matter because:

- They can spread rapidly to adjacent compartments and to the forearm.
- They can cause systemic sepsis, especially in diabetic and immunosuppressed patients.
- Necrotising infections of the upper limb carry a real mortality.
- Inadequate early treatment is the commonest preventable cause of poor outcome.`,
        },
      ],
    },
    {
      title: `Applied Anatomy of the Hand for Infection`,
      content: `The behaviour of every hand infection is dictated by anatomy. The key concept is that the palmar side of the hand is tightly bound by fascia and fibrous septa into closed compartments, while the dorsal side has loose, distensible skin and subcutaneous tissue. Lymphatic drainage of the whole hand, including the palm, passes predominantly to the dorsum. This is why **a palmar infection often causes more swelling on the back of the hand than on the palm**, a classic trap for the unwary: dorsal oedema does not mean the infection is on the dorsum.`,
      subsections: [
        {
          title: `The nail fold and fingertip`,
          content: `The nail plate is surrounded by the **perionychium**: the proximal nail fold (eponychium) and the two lateral nail folds (paronychium). Beneath the nail plate lies the nail bed, which is adherent to the periosteum of the distal phalanx. The **germinal matrix** lies under the proximal nail fold and produces the nail; damage to it during drainage causes a permanently deformed nail.

The **pulp** of the fingertip is a unique closed space. Numerous vertical fibrous septa run from the skin to the periosteum of the distal phalanx, dividing the fat into small compartments and stabilising the pulp for pinch and grip. Infection here raises pressure quickly within these unyielding compartments, compromising the blood supply to the pulp and to the diaphysis of the distal phalanx (the epiphysis has a separate supply and is often spared, which matters in children). The pulp space is closed proximally by the attachment of the septa at the distal interphalangeal (DIP) flexion crease, so pulp infections do not usually spread proximally into the tendon sheath, although they can.`,
        },
        {
          title: `The flexor tendon sheaths`,
          content: `Each flexor tendon in the finger runs within a synovial sheath, a closed, double-layered tube lined by synovium, which lies inside the fibro-osseous canal formed by the annular (A1–A5) and cruciate (C1–C3) pulleys.

- The sheaths of the **index, middle and ring fingers** extend from the distal phalanx to about the level of the distal palmar crease (the necks of the metacarpals). They end blindly proximally.
- The sheath of the **little finger** usually continues into the **ulnar bursa**, which envelops the flexor tendons in the carpal tunnel and extends to just proximal to the wrist.
- The sheath of **flexor pollicis longus** continues into the **radial bursa**, which runs through the carpal tunnel to just proximal to the wrist.
- In many people the radial and ulnar bursae communicate, either directly or through the space of Parona. Infection in one can therefore spread to the other, producing a **horseshoe abscess** involving both the thumb and the little finger.

There are important variations, and the textbook pattern is not universal, but the clinical point holds: tenosynovitis of the thumb or little finger can track quickly into the palm and wrist, whereas that of the central three fingers is usually confined to the digit and distal palm.`,
        },
        {
          title: `The deep palmar spaces`,
          content: `Deep to the flexor tendons and lumbricals, and superficial to the interossei and metacarpals, lies a potential space divided by a fibrous septum (the **midpalmar or oblique septum**) running from the palmar aponeurosis to the third metacarpal.

- The **thenar space** lies radial to this septum, between the flexor tendons of the index finger in front and adductor pollicis behind. It is bounded radially by the thenar muscles and extends into the first web.
- The **midpalmar space** lies ulnar to the septum, deep to the flexor tendons of the middle, ring and little fingers, and superficial to the third and fourth metacarpals and their interossei.
- The **hypothenar space** is a small compartment around the hypothenar muscles, bounded by the fifth metacarpal and the hypothenar septum.

The lumbrical canals connect these spaces with the web spaces distally, which explains how a web space abscess can extend into the palm and vice versa.`,
        },
        {
          title: `Web spaces and the dorsum`,
          content: `The **web spaces** are the fat-filled spaces between the bases of the fingers at the level of the metacarpophalangeal (MCP) joints, bounded by the natatory ligament distally and the palmar aponeurosis proximally. A web space infection begins on the palmar side, but because the palmar skin is thick and tightly bound, pus tracks through the web to the loose dorsal skin, forming an hourglass or **collar stud (dumbbell) abscess** with palmar and dorsal components joined by a narrow neck.

The **dorsal subcutaneous space** is loose and lies over the extensor tendons, and the **subaponeurotic space** lies beneath the extensor tendons over the metacarpals. Infections here are less common and usually follow penetrating injury.`,
        },
        {
          title: `The space of Parona`,
          content: `The **space of Parona** is a potential space in the distal forearm lying deep to the flexor digitorum profundus tendons and superficial to pronator quadratus. Infection from the radial or ulnar bursa can rupture into it, producing a tense, tender swelling of the distal volar forearm. It is drained through a longitudinal incision on the ulnar or radial side of the distal forearm, protecting the median and ulnar nerves.`,
        },
        {
          title: `Neurovascular bundles and incision planning`,
          content: `The digital neurovascular bundles run along the volar-lateral aspect of each finger, palmar to the midaxial line. An incision placed in the **midaxial line** (joining the dorsal ends of the interphalangeal flexion creases) passes dorsal to the bundle and is safe. Incisions should never cross a flexion crease at a right angle, because the resulting scar contracts and causes a flexion contracture; Bruner zigzag incisions or midaxial incisions avoid this. In the palm, the superficial palmar arch lies roughly at the level of the distal border of the fully abducted thumb (Kaplan's cardinal line), and the recurrent (motor) branch of the median nerve enters the thenar muscles at the junction of this line with a line drawn down the radial border of the middle finger. Both must be protected when draining deep palmar spaces.`,
        },
      ],
    },
    {
      title: `Microbiology and Pathophysiology`,
      content: `Most hand infections are caused by organisms from the patient's own skin or from the inoculating object. The organism, the inoculum, the site of entry and the host defences together determine the outcome.`,
      subsections: [
        {
          title: `Common organisms`,
          content: `| Setting | Usual organisms | Notes |
|---|---|---|
| Community-acquired, most infections | Staphylococcus aureus, Streptococcus pyogenes | S. aureus is the single commonest cause; MRSA prevalence varies widely by region |
| Acute paronychia from nail biting or finger sucking | S. aureus, streptococci, oral anaerobes | Mixed flora, especially in children |
| Chronic paronychia | Candida albicans, mixed bacteria | Associated with wet work and irritant exposure |
| Human bite and fight bite | Streptococci, S. aureus, Eikenella corrodens, anaerobes | Eikenella is resistant to flucloxacillin and clindamycin |
| Dog and cat bites | Pasteurella multocida, Capnocytophaga, streptococci, staphylococci, anaerobes | Cat bites inoculate deeply and infect more often |
| Diabetic hand | Polymicrobial: S. aureus, streptococci, Gram-negative bacilli, anaerobes | Often severe, often late |
| Injecting drug use | S. aureus including MRSA, streptococci, anaerobes | Look for retained needle fragments |
| Fresh or salt water, fish handling | Mycobacterium marinum, Aeromonas, Vibrio species | Chronic nodules suggest M. marinum |
| Necrotising fasciitis | Group A streptococcus (type II) or polymicrobial (type I) | Surgical emergency |
| Fingertip vesicles in health or dental workers | Herpes simplex virus | Herpetic whitlow; do not incise |`,
        },
        {
          title: `Host factors that worsen infection`,
          content: `- **Diabetes mellitus**: impaired neutrophil function, microvascular disease and neuropathy lead to late presentation, polymicrobial infection and a high amputation rate.
- **HIV infection and other immunosuppression** (steroids, chemotherapy, transplant drugs): atypical organisms, poor localisation of pus and higher rates of complications.
- **Malnutrition, chronic kidney disease, liver disease and alcohol misuse**.
- **Peripheral vascular disease** and Raynaud phenomenon.
- **Injecting drug use**.
- **Sickle cell disease**, which predisposes to osteomyelitis (including Salmonella infection) and to dactylitis in young children.`,
        },
        {
          title: `Pathophysiology of closed-space infection`,
          content: `Bacteria inoculated into a confined compartment multiply and provoke an inflammatory exudate. Because the compartment cannot expand, pressure rises; once it exceeds capillary perfusion pressure, the contents become ischaemic. In the pulp this means necrosis of fat and of the distal phalanx; in the tendon sheath it means adhesions, loss of the gliding surface and, if untreated, necrosis of the tendon itself, which depends partly on synovial fluid for nutrition. Ischaemic tissue impairs antibiotic penetration and immune clearance, so infection progresses despite antibiotics. This is the fundamental reason why **antibiotics alone do not cure a closed-space infection once pus has formed**, and why surgical decompression is required.

The process also explains the symptom of throbbing pain that keeps the patient awake at night, which is one of the most reliable clinical indicators that pus is under pressure.`,
        },
      ],
    },
    {
      title: `Clinical Assessment and Investigation`,
      content: `A systematic approach, applied to every patient, avoids the commonest errors: missing a fight bite, missing tenosynovitis, missing diabetes, and missing necrotising infection.`,
      subsections: [
        {
          title: `History`,
          content: `- **Mechanism and timing of injury**: thorn, splinter, needle, bite (human or animal), fight, manicure, fish spine, injection, burns. In any laceration over the MCP joints, ask directly whether the patient punched someone; patients often conceal this.
- **Duration and progression** of pain and swelling. Throbbing pain that disturbs sleep suggests pus under pressure.
- **Previous treatment**: antibiotics taken (which drug, dose and duration), traditional remedies, incisions by others.
- **Systemic symptoms**: fever, rigors, malaise.
- **Occupation, hand dominance and hobbies**, which determine functional priorities.
- **Comorbidities**: diabetes, HIV, sickle cell disease, renal disease, steroid use, injecting drug use.
- **Tetanus immunisation status** and, for animal bites, rabies risk (the animal, its behaviour and whether it can be observed).`,
        },
        {
          title: `Examination`,
          content: `Examine both hands, from fingertips to axilla, in good light.

1. Look for the site of entry, swelling, erythema, lymphangitic streaks, blisters, skin necrosis, discharge and the posture of the fingers. A finger held in slight flexion suggests tenosynovitis.
2. Feel for the point of maximum tenderness, fluctuance, crepitus and warmth. Palpate along the flexor sheath from the fingertip to the palm and, for the thumb and little finger, to the wrist.
3. Assess active and passive movement. Pain on passive extension of a finger is a key sign of tenosynovitis; pain on movement of a joint suggests septic arthritis.
4. Examine sensation and circulation in each digit before any anaesthetic is given, and record the findings.
5. Palpate the epitrochlear and axillary nodes.
6. Assess systemic state: temperature, pulse, blood pressure, respiratory rate, mental state and capillary glucose.

The examiner should always mark the margin of erythema with a pen and record the time. Progression beyond the line despite antibiotics is an objective indication for surgery or for review of the diagnosis.`,
        },
        {
          title: `Investigations and their interpretation`,
          content: `| Investigation | Indication | Interpretation |
|---|---|---|
| Capillary and venous glucose, HbA1c | All adults with significant infection | Hyperglycaemia suggests diabetes and poor control; control glucose before and after surgery |
| Full blood count | Moderate or severe infection | Leucocytosis supports bacterial infection, but a normal count does not exclude it |
| C-reactive protein, ESR | Deep infection, monitoring response | Useful as a baseline and to track response; nonspecific |
| Urea, electrolytes, creatinine | Systemic illness, before nephrotoxic antibiotics | Detect AKI; needed for LRINEC score |
| HIV screening (with counselling and consent) | Severe, recurrent or atypical infection | Changes antibiotic choice and follow-up |
| Plain radiographs (two views) | Bites, penetrating injury, chronic or deep infection | Foreign body (glass, metal), fracture, gas, osteomyelitis, joint destruction; early films may be normal in osteomyelitis |
| Ultrasound | Suspected abscess or tenosynovitis | Shows collections and sheath fluid; operator dependent |
| MRI | Uncertain deep infection, osteomyelitis | Most sensitive for osteomyelitis and deep collections; seldom needed and often unavailable |
| Pus and tissue for Gram stain, culture and sensitivity | Every drainage | Guides definitive antibiotics; send tissue and bone, not just swabs, if chronic |
| AFB, fungal culture and histology | Chronic or indolent infection | M. tuberculosis, atypical mycobacteria, fungi |
| Blood cultures | Systemic sepsis | Take before antibiotics where possible |

Radiographs are mandatory after every human bite over a joint and in any infection that follows penetrating injury, because a retained foreign body or a fracture of the metacarpal head changes the operation. Radiological evidence of osteomyelitis usually takes 10–14 days to appear, so normal films early in the illness do not exclude bone infection.`,
        },
        {
          title: `Severity assessment and the decision to operate`,
          content: `The central question in every hand infection is whether this is **cellulitis** (treat medically) or **pus or a closed-space infection** (drain). Pointers to pus include throbbing pain that disturbs sleep, localised marked tenderness, fluctuance, a tense pulp, the Kanavel signs, failure to improve within 24–48 hours of adequate antibiotics, and ultrasound evidence of a collection. When in doubt in a closed space, explore: the morbidity of a negative exploration is far less than that of undrained pus.

Systemic features (fever, tachycardia, hypotension, confusion), rapidly spreading erythema, skin necrosis, blistering, crepitus or pain out of proportion to the signs suggest severe or necrotising infection and require immediate senior review.`,
        },
        {
          title: `Conditions that mimic hand infection`,
          content: `Not every red, hot, swollen hand is infected, and not every infection looks infected. The commonest error in both directions is to operate on a non-infective inflammatory condition or to give antibiotics for a condition that needs something else.

| Mimic | Clues | Action |
|---|---|---|
| Acute gout or pseudogout | Older patient, previous attacks, diuretics, joint or tophus centred, very red shiny skin | Aspirate for crystals; remember gout and infection can coexist |
| Acute calcific tendinitis | Sudden severe pain near the wrist or a joint, afebrile, calcific deposit on radiograph | Rest, NSAID; settles in days |
| High-pressure injection injury | Paint gun, grease gun or hydraulic line; small entry wound, swelling and pain hours later | Surgical emergency: wide decompression and debridement, not antibiotics alone |
| Foreign body reaction or granuloma | Thorn, splinter or glass, recurrent swelling at the same site | Radiograph or ultrasound; remove the foreign body |
| Pyogenic granuloma | Friable, bleeding red nodule after minor injury | Excision or curettage with histology |
| Insect bite or sting reaction | Itch, rapid onset, no focal pus | Antihistamine, elevation, observe |
| Metastatic or primary tumour | Persistent swelling of a distal phalanx in an older adult, often with a lung primary | Radiograph and biopsy |
| Inflammatory arthritis or dactylitis | Several joints or digits, psoriasis, sickle cell disease | Rheumatology or haematology assessment |

The rule is simple: when the history, the time course or the radiograph does not fit a pyogenic infection, stop and reconsider before the second course of antibiotics or the second incision.`,
        },
      ],
    },
    {
      title: `Paronychia and Subungual Infection`,
      content: `Paronychia is the commonest infection of the hand. It is an infection of the lateral or proximal nail fold, usually following a breach of the seal between the nail fold and the nail plate by nail biting, manicure, a hangnail, an ingrowing nail or minor trauma.`,
      subsections: [
        {
          title: `Acute paronychia`,
          content: `Acute paronychia presents within hours to days of the injury with pain, redness and swelling of one nail fold. Pus may be visible beneath the fold as a yellow line. It may spread around the base of the nail to the opposite fold (a **run-around** infection) or beneath the nail plate (**subungual abscess**), lifting the nail from the bed.

The usual organism is S. aureus; in children who suck their fingers, oral flora including anaerobes are common.

Management depends on whether pus is present:

1. Early cellulitis without pus: warm soaks three to four times daily, elevation, and an oral antistaphylococcal antibiotic such as flucloxacillin 500 mg every 6 hours (or co-amoxiclav where oral flora is suspected). Review in 48 hours.
2. Localised pus: drain under a digital (ring or transthecal) block. The simplest and least damaging technique is to elevate the nail fold from the nail plate with a fine blunt instrument or the flat of a No. 11 blade directed along the nail, releasing the pus without cutting the skin.
3. If the fold cannot be lifted, make a small incision along the lateral nail fold, with the blade directed away from the nail bed to avoid injuring the germinal matrix.
4. Subungual pus or a run-around infection: remove the part of the nail plate that has been lifted (often the proximal third or the lateral strip), preserving the remainder as a natural splint. Place a small piece of non-adherent gauze under the proximal fold to keep it from adhering to the matrix and to allow drainage.

Antibiotics are continued for a short course after drainage if there is surrounding cellulitis; adequate drainage is the main treatment.`,
        },
        {
          title: `Chronic paronychia`,
          content: `Chronic paronychia is an inflammatory condition of the proximal nail fold lasting six weeks or more. It is common in people whose hands are frequently wet or exposed to irritants: cooks, cleaners, washerwomen, fishmongers, bartenders, nurses and people with diabetes. The cuticle is lost, the nail fold becomes thickened, rounded and tender, and the nail develops transverse ridges and discolouration. Several fingers may be affected. Candida and bacteria colonise the space beneath the fold, but the primary process is now regarded as an irritant or contact dermatitis rather than a fungal infection.

Management:

- Keep the hands dry; wear cotton-lined gloves for wet work.
- Avoid manicure and cuticle trimming.
- Topical corticosteroid with or without a topical antifungal for several weeks is the usual first-line treatment.
- Resistant cases may need **eponychial marsupialisation** (excision of a crescent of dorsal skin from the proximal nail fold, leaving the matrix intact, to heal by secondary intention), with or without nail plate removal.
- Exclude a malignancy (squamous cell carcinoma, amelanotic melanoma) in a single digit that fails to respond; biopsy if in doubt.`,
        },
        {
          title: `Paronychia differential diagnosis`,
          content: `| Condition | Distinguishing features |
|---|---|
| Acute bacterial paronychia | Rapid onset, single fold, pus, severe pain |
| Chronic paronychia | Several weeks, multiple fingers, wet work, absent cuticle |
| Herpetic whitlow | Clear vesicles, burning pain out of proportion, no pus |
| Felon | Tense pulp swelling, not the nail fold |
| Subungual melanoma | Pigmented band or nail fold pigment (Hutchinson sign), painless, persistent |
| Squamous cell carcinoma of the nail bed | Persistent unilateral nail fold swelling or ulcer in older adult |
| Ingrowing nail | Lateral fold granulation from embedded nail edge |`,
        },
      ],
    },
    {
      title: `Felon (Pulp Space Infection)`,
      content: `A felon is an abscess of the pulp of the distal phalanx. It usually follows a penetrating injury to the pulp: a thorn, splinter, needle, glucometer lancet or fish bone. It can also follow spread from an untreated paronychia.`,
      subsections: [
        {
          title: `Clinical features`,
          content: `The fingertip becomes swollen, tense, red and exquisitely tender, with severe throbbing pain that typically keeps the patient awake. Because of the septa, the swelling does not extend proximal to the DIP crease, and fluctuance is a late sign. The patient may hold the finger elevated. Untreated, the rising pressure causes:

- Necrosis of the pulp skin and spontaneous discharge through a sinus on the pad.
- **Osteomyelitis of the distal phalanx**, initially of the diaphysis.
- Septic arthritis of the DIP joint.
- Rarely, extension into the distal flexor sheath and pyogenic tenosynovitis.

Early cellulitis of the pulp, before pus has formed, may settle with elevation and antibiotics. A tense, throbbing pulp in a patient who has not slept should be treated as a felon and drained.`,
        },
        {
          title: `Drainage technique`,
          content: `Drainage is done under a digital block with a finger tourniquet. The aim is to decompress the abscess and divide enough septa to drain all loculi, without damaging the digital nerves or creating a painful, unstable fingertip scar.

- **Volar longitudinal incision**: placed directly over the point of maximum tenderness or pointing, in the midline, not crossing the DIP crease. It gives direct access and is now preferred by many surgeons when the abscess points volarly, as it avoids the neurovascular bundles.
- **High lateral (midaxial) incision**: placed just volar to the nail plate on the non-contact side (the ulnar side of the index, middle and ring fingers, the radial side of the thumb and little finger), dorsal to the digital nerve. The septa are divided by passing a blade or haemostat across the pulp, staying close to the bone.
- **Incisions to avoid**: the "fish-mouth" incision around the tip and through-and-through incisions, which devascularise the pulp, leave an unstable, painful tip and risk an insensate pad.

After drainage the cavity is irrigated, any necrotic tissue is removed, a sample is sent for culture, and a loose wick or open packing is placed. The finger is elevated and dressed lightly; dressings are changed after 24–48 hours with soaks, and movement begins early. A radiograph should be taken if the infection has been present for more than about a week or a foreign body is suspected.`,
        },
        {
          title: `Superficial fingertip abscesses`,
          content: `Two superficial fingertip collections are easily confused with a felon and are classic in British surgical teaching.

- **Subcuticular (intradermal) abscess**: a small blister of pus raised beneath the epidermis of the pulp, often after a minor prick. It is painful but the pulp is not tense. It is deroofed with a sterile needle or blade, with no anaesthetic needed in most cases.
- **Collar stud abscess of the pulp**: a superficial subcuticular collection that communicates through a tiny sinus with a deeper pulp abscess. If only the superficial blister is deroofed, the deep component remains and the pain persists. After deroofing, always look for a sinus in the floor; if one is present, the deep collection must be opened and drained as for a felon.
- **Apical (subepithelial) abscess**: a collection beneath the free edge of the nail at the tip of the finger, usually after a splinter. It is drained by removing a small wedge of the overlying distal nail.

The common thread is that the visible collection may be only the surface of a deeper one, so the base of every drained fingertip abscess should be inspected.`,
        },
      ],
    },
    {
      title: `Pyogenic Flexor Tenosynovitis`,
      content: `Pyogenic (suppurative) flexor tenosynovitis is a bacterial infection inside the synovial sheath of a flexor tendon. It is a **surgical emergency**: pus in the sheath destroys the gliding surface, causes adhesions and can lead to tendon necrosis within days, and infection of the thumb or little finger sheath can spread to the radial and ulnar bursae, the palm and the forearm. Most cases follow a penetrating wound over the flexor aspect of a finger, often small and often forgotten, especially over the flexion creases where the sheath lies just beneath the skin. Haematogenous infection, including gonococcal tenosynovitis, is uncommon. S. aureus is the commonest organism, followed by streptococci; polymicrobial infection is common in diabetics and after bites.`,
      subsections: [
        {
          title: `Kanavel's cardinal signs`,
          content: `Allen Kanavel, the Chicago surgeon whose early twentieth-century monograph on hand infections remains a foundation of the subject, described four cardinal signs:

1. The finger is held in a position of **slight flexion** (the position that maximises sheath volume).
2. **Fusiform (uniform) swelling** of the whole digit, the so-called sausage digit.
3. **Tenderness along the course of the flexor tendon sheath**, extending into the palm.
4. **Severe pain on passive extension** of the finger.

Kanavel himself regarded tenderness along the sheath as the most important sign, and pain on passive extension is often described as the earliest; in some modern series fusiform swelling was the sign most often present. No single sign is reliable on its own, and the order in which the four are listed varies between textbooks. Not all four are present early, especially if the patient has taken antibiotics, so the diagnosis is clinical and the threshold for exploration should be low. In the thumb and little finger, look for tenderness and swelling over the thenar or hypothenar eminence and the volar wrist, which suggests spread into the radial or ulnar bursa.`,
        },
        {
          title: `Differential diagnosis`,
          content: `| Condition | Features that help to distinguish it |
|---|---|
| Pyogenic flexor tenosynovitis | All four Kanavel signs; history of puncture; tenderness along the whole sheath |
| Cellulitis of the finger | Diffuse redness, passive extension less painful, no sheath tenderness |
| Felon | Swelling confined to the pulp, distal to the DIP crease |
| Septic arthritis of an IP joint | Swelling and tenderness centred on one joint; pain with any joint movement, including axial loading |
| Herpetic whitlow | Vesicles, no sheath tenderness |
| Acute gout or pseudogout | Joint centred, crystals on aspiration, history of attacks |
| Inflammatory (rheumatoid) tenosynovitis | Chronic, less pain, often several digits |
| Mycobacterial tenosynovitis | Indolent, months, rice bodies, little pain |`,
        },
        {
          title: `Michon classification`,
          content: `Intraoperative findings can be graded by the Michon classification, which correlates with prognosis and guides the extent of surgery.

| Stage | Operative finding | Typical management |
|---|---|---|
| I | Increased fluid in the sheath, serous or cloudy | Limited incisions and closed catheter irrigation |
| II | Purulent fluid, granular (hypertrophic) synovium | Drainage, irrigation and possibly limited synovectomy |
| III | Septic necrosis of the tendon, pulleys or sheath | Open debridement, removal of necrotic tendon; amputation may be considered |`,
        },
        {
          title: `Management`,
          content: `1. Admit, elevate the hand in a sling or on a stockinette suspended from a drip stand, and splint in the position of safe immobilisation (wrist slightly extended, MCP joints flexed, IP joints extended).
2. Take blood for full blood count, CRP, glucose and cultures if systemically unwell, and obtain a radiograph if a foreign body or bone involvement is possible.
3. Start intravenous antibiotics: for example flucloxacillin 1–2 g IV every 6 hours, or co-amoxiclav 1.2 g IV every 8 hours where bites, diabetes or contamination suggest mixed flora; adapt to local MRSA prevalence and to cultures.
4. Very early cases (within about 24–48 hours of onset, with incomplete signs) may be given a short trial of IV antibiotics, elevation and splintage with close review by a senior surgeon. If there is no clear improvement within 12–24 hours, operate.
5. Established cases, and all cases with all four signs, should be drained urgently.

The standard operation is **closed catheter irrigation** through two limited incisions:

- A **proximal incision** in the distal palm, over the A1 pulley, to open the proximal end of the sheath. Cloudy fluid or pus confirms the diagnosis; send it for culture.
- A **distal incision**, either a midaxial incision at the level of the middle phalanx or a small transverse or oblique incision at the DIP crease, opening the sheath distal to the A4 pulley.
- A fine catheter (for example a 16–18 gauge cannula or a small feeding tube) is passed into the sheath from the proximal wound for 1–2 cm, and the sheath is irrigated with saline until the fluid emerging from the distal wound runs clear.
- Many surgeons leave the catheter in place for continuous or intermittent irrigation for about 24–48 hours; others irrigate thoroughly once in theatre and remove it. Practice varies and there is no convincing evidence that one is superior.

Late or advanced cases with necrotic tissue (Michon III) need **open drainage**, usually through a Bruner zigzag or midaxial incision along the whole digit, with debridement of necrotic synovium and tendon, while preserving the A2 and A4 pulleys wherever possible to prevent bowstringing.

Postoperatively the hand is elevated, IV antibiotics are continued until the infection is clearly settling, then switched to oral therapy for a total course usually of about 2–3 weeks depending on severity, and **active movement starts within 24–48 hours**. Hand therapy is essential; without it, the finger stiffens even when the infection is cured.`,
        },
        {
          title: `Horseshoe abscess and bursal infection`,
          content: `Infection of the radial bursa follows flexor pollicis longus tenosynovitis; infection of the ulnar bursa follows little finger tenosynovitis. Because the bursae communicate in many hands, pus can pass from one to the other, producing a **horseshoe abscess**: the thumb and little finger are both swollen and flexed, the thenar and hypothenar eminences are tender, and there is tender swelling of the volar wrist. Extension into the space of Parona causes swelling of the distal volar forearm. Treatment is open drainage of both bursae and of the space of Parona, often with release of the carpal tunnel, through a combination of palmar and distal forearm incisions, with irrigation.`,
        },
        {
          title: `Prognosis`,
          content: `Outcome depends mainly on the stage at operation. Early irrigation usually restores near-normal movement. Poor prognostic factors identified in published series include age over about 43 years, diabetes, peripheral vascular disease or renal failure, subcutaneous purulence, digital ischaemia and polymicrobial infection; patients with several of these factors have a substantially higher risk of amputation. In our setting, late presentation and diabetes are the dominant reasons for stiffness and amputation.`,
        },
      ],
    },
    {
      title: `Deep Space Infections of the Hand`,
      content: `Deep space infections are less common than fingertip infections but more dangerous, because they lie beneath the palmar fascia, close to tendons, nerves and the palmar arches, and because they spread. They usually follow penetrating injury or spread from tenosynovitis or a web space infection.`,
      subsections: [
        {
          title: `Web space (collar stud) abscess`,
          content: `A web space infection usually begins as a callus or fissure on the palm at the base of the fingers in manual workers, or from a small puncture. Pus forms on the palmar side and tracks dorsally to the loose skin of the web, so the patient presents with dorsal swelling between the fingers. The adjacent fingers are **abducted** (held apart), which is a characteristic sign, and active and passive movement is painful but the flexor sheaths are not tender.

Because the abscess is dumbbell shaped, **both the palmar and dorsal components must be drained**. A common approach is a palmar incision, longitudinal or zigzag, over the abscess proximal to the web, together with a separate longitudinal dorsal incision between the metacarpal heads. The web itself must never be incised transversely, because the scar contracts and narrows the web. The two cavities are connected, irrigated and packed loosely.`,
        },
        {
          title: `Thenar space infection`,
          content: `Thenar space infection presents with marked swelling of the thenar eminence and first web, pain, and a thumb held in **abduction** (to reduce tension in the space). Movement of the thumb and index finger is painful. It may follow a puncture wound or spread from index finger or thumb tenosynovitis.

Drainage options:

- A **dorsal incision** in the first web, parallel to the first dorsal interosseous and the second metacarpal (not across the web), entering the space between first dorsal interosseous and adductor pollicis.
- A **palmar incision** parallel and just ulnar to the thenar crease, taking care to stay radial to the superficial palmar arch and to avoid the recurrent motor branch of the median nerve.
- A combined palmar and dorsal approach for extensive collections.`,
        },
        {
          title: `Midpalmar space infection`,
          content: `Midpalmar space infection causes loss of the normal concavity of the palm, which may become flat or even convex; marked dorsal oedema (the back of the hand swells far more than the palm); tenderness in the centre of the palm; and painful, limited movement of the middle and ring fingers. It may follow a penetrating wound or rupture of middle or ring finger tenosynovitis.

It is drained through a palmar incision, either a curved incision along the distal palmar crease or a longitudinal zigzag incision over the third and fourth metacarpals. The palmar fascia is divided, the flexor tendons and lumbricals are retracted, and the space is entered with blunt dissection, protecting the superficial palmar arch and the common digital nerves. An alternative route is through the lumbrical canal from a distal incision.`,
        },
        {
          title: `Hypothenar and dorsal infections`,
          content: `Hypothenar space infections are rare and present with tenderness and swelling over the hypothenar eminence; they are drained through a longitudinal incision along the ulnar border of the hypothenar mass. Dorsal subcutaneous abscesses are drained through longitudinal incisions over the collection, protecting the extensor tendons and the dorsal sensory branches of the radial and ulnar nerves. Subaponeurotic abscesses beneath the extensors are drained through one or two longitudinal incisions over the second and fourth metacarpals.`,
        },
        {
          title: `Summary of deep space infections`,
          content: `| Infection | Key signs | Drainage |
|---|---|---|
| Web space (collar stud) | Dorsal web swelling, adjacent fingers abducted | Separate palmar and dorsal incisions; never across the web |
| Thenar space | Thenar and first web swelling, thumb abducted | Dorsal first web incision, palmar incision near thenar crease, or both |
| Midpalmar space | Loss of palmar concavity, marked dorsal oedema, painful middle and ring finger movement | Palmar incision, protecting superficial arch and digital nerves |
| Hypothenar space | Hypothenar swelling and tenderness | Ulnar border incision |
| Radial and ulnar bursae (horseshoe) | Thumb and little finger flexed, thenar, hypothenar and wrist swelling | Open drainage of both bursae, often with carpal tunnel release |
| Space of Parona | Tense swelling of distal volar forearm after bursal infection | Longitudinal distal forearm incision |`,
        },
      ],
    },
    {
      title: `Bite Injuries, Septic Arthritis and Osteomyelitis`,
      content: `Bites and joint infections are grouped together because the most important bite injury of the hand, the clenched-fist injury, is in reality a penetrating injury of the MCP joint.`,
      subsections: [
        {
          title: `The clenched-fist (fight bite) injury`,
          content: `When a clenched fist strikes an opponent's mouth, an incisor tooth can penetrate the skin, the extensor tendon and the capsule of the MCP joint, and sometimes chip the metacarpal head, inoculating oral flora into the joint. The typical wound is small (often under 1 cm), over the third or fourth MCP joint, and looks innocent. When the fingers are then extended, the layers slide relative to each other, so the skin wound no longer lies over the tendon or capsular wound; the inoculum is sealed in a closed joint, and the injury in the extended hand looks trivial.

Patients frequently present late (after 24 hours or more), deny a fight, and have already developed cellulitis, extensor tenosynovitis, septic arthritis or osteomyelitis. Organisms include streptococci, S. aureus, anaerobes and **Eikenella corrodens**, a Gram-negative bacillus resistant to flucloxacillin, clindamycin and metronidazole but sensitive to penicillin and co-amoxiclav.

Management:

1. Treat every laceration over the dorsum of an MCP joint as a human bite until proved otherwise.
2. Radiograph the hand (looking for a fracture of the metacarpal head, a tooth fragment or joint gas).
3. Explore in theatre under regional or general anaesthesia with a tourniquet, extending the wound longitudinally, and **examine the tendon and joint with the fist clenched** to reproduce the position at injury.
4. If the capsule is breached, perform an arthrotomy, irrigate the joint thoroughly and debride.
5. Leave the skin wound open, or loosely approximated, to heal by secondary intention or delayed closure. Never close a bite wound primarily over a joint.
6. Give co-amoxiclav (for example 1.2 g IV every 8 hours, then 625 mg orally every 8 hours); in true penicillin allergy, regimens such as a fluoroquinolone or doxycycline combined with metronidazole or clindamycin are used, according to local guidance.
7. Splint, elevate, and start movement as soon as pain allows.
8. Check tetanus status and consider HIV and hepatitis B and C exposure.`,
        },
        {
          title: `Other human and animal bites`,
          content: `Occlusional human bites (a true bite, for example on a finger) and animal bites are managed on the same principles: thorough irrigation, debridement of devitalised tissue, radiography if a tooth may have reached bone or joint, leaving puncture wounds open, prophylactic co-amoxiclav for bites to the hand (which are high risk), elevation and early review.

- **Dog bites** cause crush and laceration; infection rate is lower than for cats, but crush injury and tendon or nerve damage are common.
- **Cat bites** produce deep, narrow punctures that seal over and inoculate Pasteurella multocida into tendon sheaths and joints; infection develops rapidly, often within 12–24 hours.
- **Rabies** is endemic in Nigeria. Every animal bite, particularly from dogs, requires assessment of rabies risk and post-exposure prophylaxis according to national and WHO guidance (wound washing with soap and water for about 15 minutes, rabies vaccine and, for category III exposures, rabies immunoglobulin infiltrated into the wound).
- **Tetanus** prophylaxis must be addressed in all bites and penetrating wounds. Bites, puncture wounds, wounds contaminated with soil or manure and wounds with devitalised tissue are tetanus-prone. A booster of tetanus toxoid (for example Td) is given when immunisation is incomplete, uncertain or the last dose was long ago, and human tetanus immunoglobulin is added for tetanus-prone wounds in patients who are unimmunised or whose status is unknown. National schedules differ on the exact intervals, so follow local guidance.`,
        },
        {
          title: `Septic arthritis of the hand and wrist`,
          content: `Septic arthritis of the small joints of the hand usually follows a penetrating injury (including bites), direct spread from adjacent infection (felon to DIP joint, tenosynovitis to PIP joint) or, less commonly, haematogenous spread (including gonococcal arthritis in young adults). The joint is swollen, warm and tender, held slightly flexed, and **any movement, including gentle axial loading, causes severe pain**, which helps to distinguish it from tenosynovitis.

Articular cartilage is rapidly destroyed by bacterial enzymes and the inflammatory response, so septic arthritis is an emergency. Aspiration may confirm the diagnosis (Gram stain, culture, cell count and crystals) but small joints are difficult to aspirate and a dry tap does not exclude infection. Treatment is surgical drainage: arthrotomy through a dorsal or midaxial approach (for IP joints, between the central slip and lateral band; for MCP joints, through the sagittal band or a split in the extensor tendon), irrigation and debridement, followed by IV antibiotics, splintage and early movement. Gout, pseudogout and reactive arthritis are important differential diagnoses.`,
        },
        {
          title: `Osteomyelitis of the hand`,
          content: `Osteomyelitis of the hand most often affects the distal phalanx after a neglected felon, or the metacarpal head after a fight bite. It also follows open fractures and is seen in sickle cell disease. It presents as persisting swelling, pain and discharge, sometimes a sinus, weeks after the initial infection. Radiographs show bone destruction, periosteal reaction and later sequestra; MRI is more sensitive early if available.

Treatment combines surgical debridement (curettage, removal of sequestra and any infected hardware, and excision of the sinus tract), bone or tissue culture, and a prolonged course of antibiotics guided by culture, commonly about 4–6 weeks in total. Severe destruction of a distal phalanx may need terminalisation (amputation) of the digit; small-joint destruction may need later arthrodesis. In children, the epiphysis may survive and the phalanx can remodel remarkably well, so debridement should be conservative.`,
        },
      ],
    },
    {
      title: `Necrotising, Viral and Atypical Hand Infections`,
      content: `A small group of hand infections behave very differently from the common pyogenic infections, and each has a specific trap. Necrotising infection is missed because it looks like cellulitis; herpetic whitlow is harmed by incision; mycobacterial and fungal infections are missed because they are slow.`,
      subsections: [
        {
          title: `Necrotising soft tissue infection`,
          content: `Necrotising fasciitis of the hand and upper limb is uncommon but lethal. It may follow minor trauma, injection (including intramuscular injections by untrained practitioners and injecting drug use), bites or surgery, and is more common in diabetics, the immunosuppressed and alcohol users. Infection spreads along the fascial planes, thrombosing perforating vessels and causing secondary necrosis of the overlying skin.

Warning features:

- **Pain out of proportion** to the visible signs, often the earliest sign.
- Rapidly advancing oedema and erythema beyond the marked line, tense "woody" induration, dusky or violaceous skin, haemorrhagic bullae, skin anaesthesia, and crepitus in gas-forming infection.
- Systemic toxicity: fever or hypothermia, tachycardia, hypotension, confusion, acute kidney injury.

The **LRINEC score** (Laboratory Risk Indicator for Necrotising Fasciitis), derived from CRP, white cell count, haemoglobin, sodium, creatinine and glucose, can raise suspicion, but it has limited sensitivity and **a low score must never delay surgery** when the clinical picture is suggestive. The diagnosis is confirmed at operation: grey, oedematous, non-bleeding fascia, "dishwater" fluid, and the finger test (fascia separates from the underlying tissues with no resistance).

Management is resuscitation, broad-spectrum IV antibiotics (for example a carbapenem or piperacillin-tazobactam, plus clindamycin to suppress toxin production, and cover for MRSA where prevalent, according to local guidance), and **urgent radical debridement** of all necrotic tissue, with planned re-look in theatre within 24–48 hours. Amputation may be needed to save life. Glucose must be controlled and intensive care involved early.`,
        },
        {
          title: `Herpetic whitlow`,
          content: `Herpetic whitlow is a herpes simplex virus (HSV 1 or 2) infection of the fingertip. It occurs in children with herpetic gingivostomatitis who suck their fingers, in adults with oral or genital herpes, and occupationally in health and dental workers exposed to oral secretions.

The patient describes burning, tingling pain, often out of proportion to the signs, followed by clusters of clear vesicles on an erythematous base on the pulp or around the nail. The vesicles may coalesce and become cloudy, but the pulp is not tense and there is no true pus. Lymphangitis and fever may occur.

The key point is that **herpetic whitlow must not be incised**: incision does not help, risks secondary bacterial infection and can spread the virus, including to the blood stream in immunosuppressed patients. Treatment is supportive: protective dressing, analgesia, elevation, and an oral antiviral such as aciclovir (commonly 400 mg three times daily, or valaciclovir) if started within about 48–72 hours, or in immunosuppressed patients. The diagnosis can be confirmed by a Tzanck smear or PCR of vesicle fluid. The infection resolves over about 2–3 weeks; recurrences are possible. Health workers should not handle patients with ungloved hands while lesions are active.`,
        },
        {
          title: `Mycobacterial infections`,
          content: `- **Tuberculous tenosynovitis and dactylitis**: tuberculosis remains common in Nigeria. Tuberculous flexor tenosynovitis presents as a slowly enlarging, relatively painless swelling of the palm and wrist, sometimes with carpal tunnel symptoms, and a "compound palmar ganglion" with swellings above and below the flexor retinaculum that show cross-fluctuation. Rice bodies are characteristic at operation. **Tuberculous dactylitis (spina ventosa)**, seen mostly in children, produces fusiform swelling of a phalanx or metacarpal with a ballooned, expanded bone on radiographs. Diagnosis is by histology, AFB, culture and GeneXpert where available; treatment is standard anti-tuberculous chemotherapy with synovectomy or debridement where indicated.
- **Atypical mycobacteria**: Mycobacterium marinum (fish tank and aquatic exposure) causes chronic nodules or ulcers on the hand, sometimes spreading along lymphatics (sporotrichoid spread), and chronic tenosynovitis. Culture needs special conditions (lower incubation temperature) and the laboratory must be warned. Treatment is prolonged antibiotics such as clarithromycin with ethambutol or rifampicin, and synovectomy for deep infection.`,
        },
        {
          title: `Fungal and other chronic infections`,
          content: `- **Candida** contributes to chronic paronychia.
- **Sporotrichosis** (Sporothrix schenckii) follows thorn or soil injuries and causes nodules along lymphatics.
- **Mycetoma** (Madura hand) is less common in the hand than in the foot but is seen in the Sahelian belt, including northern Nigeria: painless swelling, multiple sinuses and discharge of grains, which may be eumycetoma (fungal) or actinomycetoma (bacterial). Differentiation by grain colour, histology and culture matters because treatment differs.
- **Buruli ulcer** (Mycobacterium ulcerans) occurs in West Africa and can involve the upper limb, causing painless undermined ulcers and contractures.

Any chronic, indolent or recurrent hand infection should prompt tissue biopsy for histology and culture including AFB and fungi, rather than another course of empirical antibiotics.`,
        },
        {
          title: `The diabetic hand`,
          content: `Diabetic hand infection deserves separate mention because it is common in our practice and badly underestimated. Patients present late, sometimes after an unnoticed injury in a neuropathic hand, with extensive infection, tissue necrosis and polymicrobial flora, often with uncontrolled hyperglycaemia or even ketoacidosis. Amputation and mortality rates in published African series are higher than in non-diabetic hand infections.

Principles: correct hyperglycaemia and dehydration (usually with an insulin infusion in severe infection), use broad-spectrum antibiotics covering Gram-negative bacilli and anaerobes until cultures are available, drain and debride early and aggressively, plan a re-look, and involve the physicians. Every adult with a significant hand infection should have a glucose check at presentation.`,
        },
      ],
    },
    {
      title: `Principles of Surgical Drainage and Antibiotic Therapy`,
      content: `Whatever the infection, the same operative principles apply. They separate a well-drained hand that recovers full function from a hand that becomes stiff, scarred or numb.`,
      subsections: [
        {
          title: `Anaesthesia and tourniquet`,
          content: `- **Digital block** (ring block at the base of the finger, or a single subcutaneous volar block at the level of the palmar digital crease) is suitable for paronychia and felon. Plain lidocaine 1–2% is standard; the safety of adrenaline-containing lidocaine in the fingers is now well established in healthy digits, but many surgeons avoid it in infected, ischaemic or diabetic fingers.
- Local anaesthetic works poorly in inflamed, acidic tissue and should not be injected into the infected area. For deeper infections, use a **regional block** (axillary or supraclavicular brachial plexus block, or wrist block for distal infections) or general anaesthesia.
- Intravenous regional anaesthesia (Bier block) is generally avoided in infection because of theoretical concerns about spread.
- An **arm tourniquet** gives a bloodless field so that nerves and vessels can be seen. **Do not exsanguinate the limb with an Esmarch bandage**, which may squeeze infection proximally; simple elevation for a minute before inflation is used instead. A finger tourniquet is used for digital procedures.`,
        },
        {
          title: `Incision, debridement and irrigation`,
          content: `1. Plan incisions to give full access while respecting flexion creases (do not cross them at right angles), avoiding neurovascular bundles (midaxial or Bruner incisions), and allowing extension if needed.
2. Open the abscess or space, take pus and tissue for Gram stain and culture before irrigating.
3. Break down all loculi and explore any tracts; look for foreign bodies.
4. Debride all necrotic and devitalised tissue, including necrotic tendon, but preserve viable structures and critical pulleys.
5. Irrigate copiously with saline.
6. Release the tourniquet, check the circulation and secure haemostasis.
7. **Leave the wound open** or loosely closed over a small wick or drain. Tight packing causes pain and impairs drainage; primary closure of an infected wound invites recurrence.
8. Apply a bulky, non-constrictive dressing and a splint in the safe position.`,
        },
        {
          title: `Postoperative care`,
          content: `- **Elevation** above heart level (sling or stockinette suspension) for the first days; this is one of the most effective and most neglected treatments.
- **Splintage** in the position of safe immobilisation (sometimes called the intrinsic-plus position): wrist extended about 20–30 degrees, MCP joints flexed about 70–90 degrees, IP joints straight. In this position the collateral ligaments of the MCP joints and the volar plates of the IP joints are kept at length, so stiffness is minimised.
- Dressing change and wound inspection at 24–48 hours; begin warm saline or dilute antiseptic soaks and **active movement** as soon as pain allows, usually within 24–72 hours.
- Re-explore promptly if pain, swelling, fever or discharge fail to improve, because residual pus is the usual reason.
- Analgesia adequate to allow exercises.
- Early referral to hand therapy for exercises, oedema control and splinting.`,
        },
        {
          title: `Antibiotic choice and duration`,
          content: `Empirical antibiotics should cover S. aureus and streptococci in most infections, with broader cover for bites, diabetic and immunosuppressed patients, and necrotising infection. Doses below are typical adult doses; local guidelines, MRSA prevalence and culture results should guide final choice, and doses must be adjusted for renal function and body weight.

| Situation | Typical empirical choice | Comment |
|---|---|---|
| Mild cellulitis or paronychia | Flucloxacillin 500 mg orally every 6 hours | Clindamycin 300–450 mg orally every 6–8 hours in penicillin allergy |
| Moderate or deep infection | Flucloxacillin 1–2 g IV every 6 hours | Switch to oral when settling |
| Human or animal bite | Co-amoxiclav 1.2 g IV every 8 hours, or 625 mg orally every 8 hours | Covers Eikenella and Pasteurella; flucloxacillin alone does not |
| Diabetic, severe or polymicrobial infection | Co-amoxiclav or piperacillin-tazobactam, or a third-generation cephalosporin plus metronidazole | Adjust to culture |
| Suspected MRSA | Vancomycin IV, or oral options such as doxycycline or co-trimoxazole for mild infection | Depends on local resistance |
| Necrotising fasciitis | Broad spectrum (for example a carbapenem or piperacillin-tazobactam) plus clindamycin, with MRSA cover where indicated | Surgery is the main treatment |

Duration is individualised. Cellulitis usually needs about 5–7 days; drained abscesses with adequate debridement often need only a short course; tenosynovitis and septic arthritis commonly need about 2–3 weeks in total; osteomyelitis about 4–6 weeks. Guidelines differ on these durations and the evidence base is limited, so follow local protocols and the clinical response.`,
        },
        {
          title: `Management algorithm`,
          content: `1. History, examination, mark erythema, glucose check, tetanus status.
2. Ask: is there a bite, a foreign body, a joint or tendon sheath at risk? Radiograph if so.
3. Ask: is there systemic toxicity or signs of necrotising infection? If yes, resuscitate, give broad antibiotics and take to theatre urgently.
4. Ask: is this cellulitis or pus? Cellulitis: antibiotics, elevation, splint, review at 24–48 hours. Pus or closed-space infection: drain.
5. Drain under adequate anaesthesia with a tourniquet; send samples; leave open.
6. Elevate, splint safely, mobilise early, adjust antibiotics to culture.
7. Failure to improve within 48 hours: re-examine, re-image, and re-explore; look for undrained pus, a foreign body, bone or joint involvement, unusual organisms or unrecognised diabetes or immunosuppression.`,
        },
      ],
    },
    {
      title: `Complications and Rehabilitation`,
      content: `Most complications of hand infection are the result of delay, inadequate drainage or immobility. Many can be prevented, and some can be improved by later reconstruction.`,
      subsections: [
        {
          title: `Early complications`,
          content: `- **Spread of infection** to adjacent spaces, tendon sheaths, joints, bone, forearm and blood stream.
- **Septicaemia and septic shock**, particularly in diabetics.
- **Necrosis of skin, pulp or tendon**, leading to exposed structures that may need flap cover.
- **Iatrogenic injury** to digital nerves, the palmar arch or the motor branch of the median nerve from poorly placed incisions.
- **Recurrent or persistent infection** from inadequate drainage or a retained foreign body.
- **Acute carpal tunnel syndrome** from swelling in radial or ulnar bursal infection.`,
        },
        {
          title: `Late complications`,
          content: `| Complication | Cause | Prevention or management |
|---|---|---|
| Joint stiffness | Immobilisation in poor position, oedema, adhesions | Safe position splint, elevation, early active movement, hand therapy |
| Tendon adhesions | Tenosynovitis with loss of gliding | Early irrigation, early motion; later tenolysis |
| Tendon rupture or loss | Necrosis in late tenosynovitis | Early drainage; later staged tendon reconstruction |
| Flexion contracture | Scar across flexion creases, joint damage | Correct incisions, splinting; later release and grafts |
| Nail deformity | Matrix damage during drainage or from infection | Careful paronychia drainage |
| Painful, unstable or insensate fingertip | Fish-mouth or through-and-through felon incisions | Volar or high lateral incisions |
| Osteomyelitis and chronic sinus | Neglected felon or bite | Early drainage; debridement and prolonged antibiotics |
| Secondary osteoarthritis | Cartilage destruction in septic arthritis | Prompt arthrotomy; later arthrodesis or arthroplasty |
| Amputation | Late presentation, necrosis, diabetes | Early, adequate surgery; glucose control |
| Complex regional pain syndrome | Uncertain; pain and immobility | Analgesia, early mobilisation, therapy |`,
        },
        {
          title: `Rehabilitation`,
          content: `The infection is not "cured" when the wound has healed; it is cured when the hand works. Rehabilitation begins in the ward, not in the clinic six weeks later.

- Teach the patient active flexion and extension exercises of all joints, several times every hour while awake, starting within 24–72 hours of drainage.
- Control oedema with elevation, compression gloves or wraps, and retrograde massage once the wound allows.
- Use static or dynamic splints for contractures.
- Scar management with massage and silicone once healed.
- Plan secondary reconstruction (tenolysis, tendon grafting, contracture release, arthrodesis, ray amputation of a stiff, painful digit that obstructs the rest of the hand) only after infection has resolved and soft tissues are supple, usually several months later.

Where formal hand therapy is limited, the surgeon and ward nurses must take responsibility for teaching and supervising exercises, and the patient and family must understand that their effort largely determines the final result.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Some groups of patients present differently, carry higher risks or need altered treatment.`,
      subsections: [
        {
          title: `Children`,
          content: `- Paronychia is common in children who suck their fingers or bite their nails; oral flora and herpes simplex virus are relatively more frequent. Look in the mouth for herpetic gingivostomatitis before incising a fingertip blister.
- Children rarely tolerate examination or digital blocks well, so drainage is often done under brief general anaesthesia (ketamine is widely used in our setting) with appropriate monitoring.
- In felon and osteomyelitis of the distal phalanx, the epiphysis has a separate blood supply and may survive, allowing remarkable remodelling; avoid overzealous bone debridement.
- Dactylitis in a young child should raise the possibility of sickle cell disease (hand–foot syndrome) or tuberculosis rather than simple pyogenic infection.
- Antibiotic doses are weight based, for example flucloxacillin 12.5–25 mg/kg orally every 6 hours for moderate infection, with higher IV doses for severe infection, according to the national or BNF for Children formulary.
- Consider non-accidental injury when the mechanism is unclear, especially burns and bites.`,
        },
        {
          title: `The elderly`,
          content: `Older patients have more diabetes, vascular disease and renal impairment; they may present with few systemic signs; and they stiffen more quickly. Increasing age (over 43 years in the Pang series) is one of the poor prognostic factors in pyogenic flexor tenosynovitis. Doses of antibiotics must be adjusted for renal function, and early mobilisation is particularly important. Gout and pseudogout are common mimics of infection and should be considered.`,
        },
        {
          title: `Pregnancy`,
          content: `Hand infections in pregnancy are managed on the same surgical principles. Penicillins (flucloxacillin, amoxicillin, co-amoxiclav) and cephalosporins are widely used and considered safe; tetracyclines (including doxycycline) are avoided, fluoroquinolones are generally avoided, and co-trimoxazole needs caution, especially in the first trimester and near term. Regional anaesthesia is preferred to general anaesthesia where possible, and the obstetric team should be informed. Aciclovir is used for herpetic infections where treatment is indicated.`,
        },
        {
          title: `People living with HIV and other immunosuppression`,
          content: `Infections may be more severe, multifocal, recurrent or caused by unusual organisms (mycobacteria, fungi, herpes simplex). Herpetic whitlow can be chronic and ulcerating. Pus may be scanty. A low threshold for tissue biopsy and culture, and close liaison with the HIV or infectious disease physicians, is essential. Antiretroviral therapy should be continued and drug interactions checked. Health workers must take standard precautions, and post-exposure prophylaxis should be available after needlestick injury during drainage.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the treatment of hand infection requires no expensive technology: an accurate examination, a scalpel, a tourniquet, saline, a splint and an elevated arm. The surgeon working at a general hospital or a busy teaching hospital emergency department in Nigeria can achieve excellent results by applying principles consistently.`,
      subsections: [
        {
          title: `Practical adaptations`,
          content: `- **Diagnosis is clinical.** Ultrasound, if available in the emergency department, is a useful bedside adjunct; MRI is rarely needed.
- **Tourniquet**: when a pneumatic tourniquet is not available, a sphygmomanometer cuff inflated above systolic pressure on the upper arm works well for short procedures; for fingers, a sterile glove finger rolled back or a narrow Penrose drain clipped at the base can be used, but **always remove it** and document removal.
- **Anaesthesia**: digital and wrist blocks with lidocaine are cheap and safe; brachial plexus blocks extend what can be done without general anaesthesia; ketamine is valuable in children.
- **Irrigation**: sterile normal saline is preferred; in its absence, large volumes of clean potable water are an acceptable alternative for wound irrigation according to available evidence.
- **Splints**: plaster of Paris slabs moulded in the safe position are cheap and effective; aluminium or thermoplastic splints are not essential.
- **Elevation**: a stockinette sling hung from a drip stand, or a pillow stack, costs almost nothing.
- **Antibiotics**: choose agents that are available, affordable and likely to be completed; cloxacillin or flucloxacillin and co-amoxiclav cover most infections. Emphasise the importance of completing the course and avoiding self-medication.
- **Culture**: where microbiology is limited, Gram stain of pus is still informative and inexpensive.`,
        },
        {
          title: `Prevention and health education`,
          content: `Late presentation is the major cause of poor outcome in our setting, and much of it is preventable:

- Educate the public, community health workers and patent medicine vendors that a painful, swollen finger that disturbs sleep, a bite, or a cut over a knuckle needs hospital care within a day.
- Discourage traditional incisions, herbal applications and hot fomentation, which delay care and add infection or burns.
- Promote prompt wound cleaning after injury, protective gloves in farming, fishing and industrial work, and safe injection practices.
- Screen for and control diabetes.
- Ensure tetanus immunisation and rabies post-exposure prophylaxis after bites.`,
        },
        {
          title: `When to refer`,
          content: `Refer to a hand, plastic or orthopaedic surgeon, or to a centre with these skills, patients with: established flexor tenosynovitis or bursal infection if the receiving surgeon is not experienced in its drainage; deep palmar space infection; necrotising infection; septic arthritis or osteomyelitis; tendon necrosis or exposed structures needing flap cover; and any infection that fails to respond to initial drainage. Referral should never be used as a reason to delay emergency drainage of pus or debridement of necrotising infection when the patient's life or limb is at risk and the local team can do it safely.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Hand infections are common, usually follow minor penetrating injury, and are mostly caused by Staphylococcus aureus and streptococci.`,
    `Anatomy determines behaviour: the palm is divided into closed compartments, so palmar pus causes throbbing pain and spreads along predictable routes, while lymphatic drainage makes the dorsum swell most.`,
    `The key clinical decision is cellulitis (antibiotics, elevation, splintage) versus pus or closed-space infection (surgical drainage); throbbing pain that disturbs sleep suggests pus.`,
    `Acute paronychia with pus is drained by lifting the nail fold or removing part of the nail plate; chronic paronychia is an irritant dermatitis managed by keeping the hands dry and topical steroid.`,
    `A felon is a closed pulp space abscess; drain through a volar longitudinal or high lateral incision, never a fish-mouth incision.`,
    `Kanavel's four signs of pyogenic flexor tenosynovitis are slight flexion, fusiform swelling, tenderness along the sheath and pain on passive extension; it is a surgical emergency.`,
    `Thumb and little finger sheath infections can spread to the radial and ulnar bursae, causing a horseshoe abscess and extension into the space of Parona.`,
    `A web space abscess is collar-stud shaped with palmar and dorsal components; drain both, and never incise across the web.`,
    `Every wound over an MCP joint is a fight bite until proved otherwise: radiograph, explore with the fist clenched, wash out the joint, leave open and give co-amoxiclav.`,
    `Herpetic whitlow must not be incised; treat with protection, analgesia and antivirals when indicated.`,
    `Necrotising fasciitis is suggested by pain out of proportion and rapid spread; a low LRINEC score must not delay radical debridement.`,
    `After drainage: leave wounds open, elevate, splint in the safe position and begin active movement within 24–72 hours.`,
    `Check glucose in every adult with a significant hand infection; diabetes predicts severe infection, polymicrobial flora and amputation.`,
    `Chronic or indolent infection demands tissue biopsy for histology and culture including AFB and fungi, not another course of empirical antibiotics.`,
  ],

  examTips: [
    `Be able to draw the compartments of the hand (pulp, sheaths, radial and ulnar bursae, thenar and midpalmar spaces, web spaces, space of Parona) and explain how each infection spreads.`,
    `List Kanavel's four cardinal signs and be ready to discuss their reliability: tenderness along the sheath and pain on passive extension are the classic key signs, but no single sign is reliable alone and early or partially treated cases may show only some of them.`,
    `When asked about drainage, always describe anaesthesia, tourniquet without exsanguination, incision placement, samples for culture, irrigation, leaving the wound open, elevation, safe-position splint and early movement.`,
    `In any short case or OSCE of a knuckle laceration, ask about a fight and state that it is a human bite until proved otherwise.`,
    `Contrast the thenar space (thumb abducted, first web swelling) with the midpalmar space (loss of palmar concavity, marked dorsal oedema).`,
    `For the fingertip, distinguish paronychia, felon and herpetic whitlow by site, pain, pulp tension and vesicles, and say which must not be incised.`,
    `Mention diabetes, HIV and late presentation after traditional treatment when discussing hand infection in Nigeria; examiners value locally relevant answers.`,
  ],

  clinicalPearls: [
    `Dorsal swelling does not mean dorsal infection; examine the palm for the point of maximum tenderness.`,
    `A patient who could not sleep because of a throbbing finger has pus until proved otherwise.`,
    `Mark the edge of the erythema with a pen and note the time; the line tells you objectively whether antibiotics are working.`,
    `Examine a suspected fight bite with the fist clenched; in extension the tendon and capsular wounds slide away from the skin wound and hide.`,
    `In a child with fingertip blisters, look in the mouth first; herpetic gingivostomatitis means herpetic whitlow, and the scalpel stays in the drawer.`,
    `Elevation is a treatment, not a comfort measure; a dependent infected hand swells, hurts and stiffens.`,
    `Splint in the safe position, never in the position of comfort; a hand left with extended MCP joints and flexed IP joints becomes a claw.`,
    `If a drained hand is not clearly better in 48 hours, there is undrained pus, a foreign body, bone or joint infection, an unusual organism or uncontrolled diabetes.`,
    `Never exsanguinate an infected limb with an Esmarch bandage; elevate for a minute and then inflate the tourniquet.`,
  ],

  commonMistakes: [
    `Treating a closed-space infection such as a felon or tenosynovitis with repeated courses of oral antibiotics instead of drainage.`,
    `Closing a human or animal bite wound primarily, or failing to explore a knuckle laceration that was really a fight bite.`,
    `Incising a herpetic whitlow, causing secondary bacterial infection and viral spread.`,
    `Placing incisions across flexion creases or the web, or using fish-mouth fingertip incisions, causing contractures, narrowed webs and painful unstable pulps.`,
    `Draining only the dorsal part of a collar stud abscess and leaving the palmar component undrained.`,
    `Immobilising the hand in the position of comfort for weeks, so the infection is cured but the hand is stiff.`,
    `Failing to check blood glucose and missing undiagnosed diabetes in an adult with severe hand infection.`,
    `Using flucloxacillin alone for bites, which does not cover Eikenella corrodens or Pasteurella multocida.`,
    `Being reassured by a low LRINEC score when the clinical picture suggests necrotising fasciitis, and delaying debridement.`,
    `Giving repeated empirical antibiotics for a chronic hand infection without taking tissue for mycobacterial and fungal culture and histology.`,
  ],

  references: [
    `Wolfe SW, Pederson WC, Kozin SH, Cohen MS, editors. Green's Operative Hand Surgery. 8th ed. Philadelphia: Elsevier; 2022.`,
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Kanavel AB. Infections of the Hand: A Guide to the Surgical Treatment of Acute and Chronic Suppurative Processes in the Fingers, Hand and Forearm. Philadelphia: Lea & Febiger; 1912.`,
    `Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clin Infect Dis. 2014;59(2):e10–e52.`,
    `Pang HN, Teoh LC, Yam AK, Lee JY, Puhaindran ME, Tan AB. Factors affecting the prognosis of pyogenic flexor tenosynovitis. J Bone Joint Surg Am. 2007;89(8):1742–1748.`,
    `Wong CH, Khin LW, Heng KS, Tan KC, Low CO. The LRINEC (Laboratory Risk Indicator for Necrotizing Fasciitis) score: a tool for distinguishing necrotizing fasciitis from other soft tissue infections. Crit Care Med. 2004;32(7):1535–1541.`,
    `Clark DC. Common acute hand infections. Am Fam Physician. 2003;68(11):2167–2176.`,
    `Rigopoulos D, Larios G, Gregoriou S, Alevizos A. Acute and chronic paronychia. Am Fam Physician. 2008;77(3):339–346.`,
    `World Health Organization. Rabies vaccines: WHO position paper, April 2018. Wkly Epidemiol Rec. 2018;93(16):201–220.`,
    `Talan DA, Abrahamian FM, Moran GJ, Citron DM, Tan JO, Goldstein EJ. Clinical presentation and bacteriologic analysis of infected human bites in patients presenting to emergency departments. Clin Infect Dis. 2003;37(11):1481–1489.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 32-year-old trader presents with a 3-day history of a red, swollen, painful right middle finger after a thorn prick on the volar aspect of the proximal phalanx. The finger is held slightly flexed, is uniformly swollen, and is tender along the volar aspect into the distal palm. Attempted passive extension causes severe pain. What is the most appropriate management?`,
      options: [
        `Oral flucloxacillin and review in one week`,
        `Volar longitudinal incision of the pulp`,
        `Admission, intravenous antibiotics and urgent drainage and irrigation of the flexor sheath`,
        `Aspiration of the proximal interphalangeal joint`,
        `Ultrasound-guided aspiration of the midpalmar space`,
      ],
      correctAnswer: 2,
      explanation: `All four Kanavel signs are present after a volar puncture, so this is pyogenic flexor tenosynovitis, a surgical emergency. It needs admission, elevation, splintage, IV antibiotics and urgent drainage of the sheath, usually by proximal and distal incisions with catheter irrigation. Oral antibiotics alone allow adhesions and tendon necrosis. A pulp incision treats a felon, which would be confined distal to the DIP crease. PIP aspiration suits septic arthritis, where pain centres on one joint. Midpalmar infection causes loss of palmar concavity rather than a sausage digit.`,
    },
    {
      id: 'q2',
      question: `A 24-year-old man has a 6 mm laceration over the dorsum of the right fourth metacarpophalangeal joint. He says he hit it on a door 36 hours ago. The joint is swollen and painful to move. What is the most appropriate next step after radiographs?`,
      options: [
        `Surgical exploration with the fist clenched, joint irrigation, wound left open and co-amoxiclav`,
        `Wound irrigation in the emergency department and primary suture`,
        `Oral flucloxacillin and review in 48 hours`,
        `Steri-strip closure and a tetanus booster only`,
        `Aspiration of the joint and discharge if the aspirate is clear`,
      ],
      correctAnswer: 0,
      explanation: `A small wound over an MCP joint is a clenched-fist human bite until proved otherwise, and late presentation with a painful swollen joint suggests septic arthritis. It needs exploration in theatre, examining with the fist clenched, arthrotomy and washout, leaving the wound open, and co-amoxiclav to cover Eikenella and anaerobes. Primary suture or steri-strips seal infection into the joint. Flucloxacillin does not cover Eikenella corrodens. A clear aspirate from a small joint does not exclude infection and the joint still needs washing out.`,
    },
    {
      id: 'q3',
      question: `A 4-year-old girl has a painful fingertip with a cluster of small, clear vesicles on an erythematous base on the pulp of her index finger. She has had painful mouth ulcers for 5 days and sucks her fingers. The pulp is not tense. What is the most appropriate management?`,
      options: [
        `Incision and drainage of the pulp under ketamine`,
        `Removal of the nail plate`,
        `Intravenous flucloxacillin and splintage`,
        `Protective dressing, analgesia and consideration of oral aciclovir`,
        `Deroofing of the vesicles and topical antibiotic`,
      ],
      correctAnswer: 3,
      explanation: `Clear vesicles, pain and a non-tense pulp in a child with herpetic gingivostomatitis who sucks her fingers indicate herpetic whitlow. Management is supportive: a protective dressing, analgesia and an oral antiviral when presentation is early or the child is immunosuppressed. Incising the pulp, as for a felon, risks secondary bacterial infection and spread of the virus. Removing the nail is not indicated without subungual pus. Deroofing the vesicles carries the same risks as incision. IV flucloxacillin treats a bacterial infection that is not present.`,
    },
    {
      id: 'q4',
      question: `A 40-year-old woman who works as a cook has had swollen, tender proximal nail folds on three fingers for 3 months. The cuticles are absent and the nails show transverse ridging. There is no pus. What is the most appropriate first-line treatment?`,
      options: [
        `Incision of each lateral nail fold`,
        `Keeping the hands dry, protective gloves and a topical corticosteroid`,
        `Oral flucloxacillin for 2 weeks`,
        `Avulsion of all three nail plates`,
        `Oral aciclovir`,
      ],
      correctAnswer: 1,
      explanation: `Chronic paronychia in a wet-work occupation, affecting several fingers with loss of cuticles and nail ridging, is mainly an irritant dermatitis colonised by Candida and bacteria. First-line treatment is avoiding wet work and irritants, wearing cotton-lined gloves, and a topical corticosteroid, with or without an antifungal. Incision treats acute paronychia with pus, which is absent here. Oral antistaphylococcal antibiotics do not address the cause. Nail avulsion or marsupialisation is kept for resistant cases. Aciclovir treats herpes, which this is not.`,
    },
    {
      id: 'q5',
      question: `A 35-year-old farmer has a 4-day history of a tense, red, exquisitely painful thumb pulp after a thorn prick. He has not slept. The swelling stops at the interphalangeal crease. Which incision is most appropriate for drainage?`,
      options: [
        `A fish-mouth incision around the tip of the thumb`,
        `A through-and-through incision across the pulp`,
        `A transverse incision across the interphalangeal flexion crease`,
        `A dorsal incision over the nail plate`,
        `A volar longitudinal incision over the point of maximum tenderness, not crossing the crease`,
      ],
      correctAnswer: 4,
      explanation: `This is a felon, a closed pulp space abscess. A volar longitudinal incision over the point of maximum tenderness, kept distal to the flexion crease, gives direct access and avoids the neurovascular bundles; a high lateral incision on the non-contact side is the alternative. Fish-mouth and through-and-through incisions devascularise the pulp and leave a painful, unstable or insensate tip. A transverse incision across the crease causes contracture. A dorsal approach through the nail does not reach the pulp and damages the nail bed.`,
    },
    {
      id: 'q6',
      question: `A 50-year-old man presents with marked swelling of the dorsum of the left hand. The palm has lost its normal concavity and is tender centrally. Flexion and extension of the middle and ring fingers are painful, but the thumb moves freely and the flexor sheaths are not tender distally. What is the most likely diagnosis?`,
      options: [
        `Thenar space infection`,
        `Midpalmar space infection`,
        `Dorsal subcutaneous abscess`,
        `Web space abscess between the index and middle fingers`,
        `Ulnar bursa infection`,
      ],
      correctAnswer: 1,
      explanation: `Loss of palmar concavity, central palmar tenderness, painful movement of the middle and ring fingers and marked dorsal oedema are classic of midpalmar space infection. The dorsal swelling reflects lymphatic drainage to the dorsum, not dorsal infection. Thenar space infection causes thenar and first web swelling with an abducted, painful thumb. A web space abscess causes swelling between two fingers, which are held apart. Ulnar bursa infection follows little finger tenosynovitis, with hypothenar and wrist tenderness and a flexed little finger.`,
    },
    {
      id: 'q7',
      question: `A 28-year-old labourer has swelling on the dorsum of the hand between the bases of the ring and little fingers, which are held apart. He has a fissured callus on the palm at the base of these fingers. The flexor sheaths are not tender. What is the correct surgical approach?`,
      options: [
        `A single dorsal incision only`,
        `A transverse incision across the web`,
        `Needle aspiration and oral antibiotics`,
        `Separate palmar and dorsal incisions, avoiding the web, to drain both components`,
        `Open drainage of the ring and little finger flexor sheaths`,
      ],
      correctAnswer: 3,
      explanation: `This is a web space (collar stud) abscess beginning beneath the palmar callus and pointing dorsally, with the adjacent fingers abducted. It has palmar and dorsal components joined by a narrow neck, so both must be drained, usually through separate palmar and dorsal longitudinal incisions. Draining only the dorsal side leaves the palmar pus. A transverse incision across the web contracts and narrows it. Aspiration cannot drain a loculated dumbbell collection. The sheaths are not tender, so tenosynovitis is not present.`,
    },
    {
      id: 'q8',
      question: `A 45-year-old man with poorly controlled diabetes presents with a 2-day history of rapidly spreading swelling of the forearm after a minor hand abrasion. He has pain far greater than the visible redness, dusky skin with bullae, pulse 124/min and blood pressure 90/55 mmHg. His LRINEC score is 4. What is the most appropriate management?`,
      options: [
        `Resuscitation, broad-spectrum intravenous antibiotics including clindamycin and urgent radical surgical debridement`,
        `Intravenous flucloxacillin and observe because the LRINEC score is low`,
        `MRI of the forearm before any surgical decision`,
        `Elevation, splintage and review in 24 hours`,
        `Needle aspiration of the bullae for culture before starting antibiotics`,
      ],
      correctAnswer: 0,
      explanation: `Pain out of proportion, rapid spread, dusky skin with bullae and shock in a diabetic indicate necrotising fasciitis. Management is resuscitation, broad-spectrum IV antibiotics with clindamycin to suppress toxins, and urgent radical debridement with a planned re-look. LRINEC has limited sensitivity, so a low score must not delay surgery when the clinical picture is clear. Waiting for MRI or observing for 24 hours wastes time while the infection spreads along the fascia. Cultures are taken at operation and must not delay antibiotics.`,
    },
    {
      id: 'q9',
      question: `A 30-year-old woman has a 2-day history of a painful, swollen lateral nail fold of the index finger after a manicure. A yellow collection of pus is visible beneath the fold, but the nail plate is not lifted. What is the most appropriate management?`,
      options: [
        `Removal of the whole nail plate`,
        `Oral flucloxacillin alone for 7 days`,
        `High lateral incision of the pulp`,
        `Topical corticosteroid and antifungal cream`,
        `Elevation of the nail fold from the nail plate under digital block to release the pus`,
      ],
      correctAnswer: 4,
      explanation: `This is acute paronychia with localised pus beneath the lateral fold. The simplest effective treatment is to lift the fold off the nail plate under digital block, with a blunt instrument or a blade directed along the nail away from the matrix, releasing the pus. Removing the whole nail is unnecessary when the plate is not lifted. Antibiotics alone do not drain established pus. A high lateral pulp incision drains a felon. Topical steroid and antifungal treat chronic paronychia, not an acute abscess.`,
    },
    {
      id: 'q10',
      question: `A 38-year-old man has flexor tenosynovitis of the left little finger. Despite antibiotics, swelling and tenderness have spread to the hypothenar eminence, the volar wrist and the thumb, which is now held flexed and painful to extend. What is the most likely explanation?`,
      options: [
        `Septic arthritis of the wrist`,
        `Thenar space infection from the little finger`,
        `Spread through the ulnar bursa to the radial bursa, forming a horseshoe abscess`,
        `Acute gout of the carpometacarpal joints`,
        `Necrotising fasciitis of the forearm`,
      ],
      correctAnswer: 2,
      explanation: `The little finger sheath usually continues into the ulnar bursa, which often communicates with the radial bursa around flexor pollicis longus. Spread produces a horseshoe abscess, with involvement of both the little finger and thumb, hypothenar and thenar tenderness and wrist swelling. It needs open drainage of both bursae, often with carpal tunnel release. Wrist septic arthritis causes pain on wrist movement without thumb tenosynovitis. The thenar space is not directly connected with the little finger sheath. Gout and necrotising fasciitis do not follow this anatomical pattern.`,
    },
    {
      id: 'q11',
      question: `During drainage of a deep palmar abscess under brachial plexus block, the house officer prepares an Esmarch bandage to exsanguinate the arm before inflating the tourniquet. What should the surgeon advise?`,
      options: [
        `Elevate the limb for about a minute and then inflate the tourniquet without an Esmarch bandage`,
        `Exsanguinate with the Esmarch bandage to obtain the best bloodless field`,
        `Avoid any tourniquet because it will spread infection`,
        `Use a Bier block instead of the brachial plexus block`,
        `Apply a finger tourniquet only`,
      ],
      correctAnswer: 0,
      explanation: `A tourniquet is valuable in hand infection because a bloodless field lets the surgeon see and protect nerves and vessels. However, tight exsanguination with an Esmarch bandage may squeeze infection proximally, so the limb is simply elevated briefly before inflating an arm tourniquet. Avoiding a tourniquet altogether makes deep palmar dissection dangerous. Intravenous regional anaesthesia is generally avoided in infection. A finger tourniquet cannot provide a bloodless field for a palmar space.`,
    },
    {
      id: 'q12',
      question: `A 22-year-old man was bitten on the hand by an unvaccinated stray dog 6 hours ago. There are two puncture wounds on the dorsum with bleeding. He has had no rabies vaccine. Which plan is most appropriate?`,
      options: [
        `Primary suture of the wounds and oral flucloxacillin`,
        `Observation only unless the wound becomes infected`,
        `Rabies vaccine only if the dog dies within 10 days`,
        `Topical antibiotic and dressing only`,
        `Thorough washing and irrigation, leave the punctures open, co-amoxiclav, tetanus prophylaxis and rabies vaccine with immunoglobulin`,
      ],
      correctAnswer: 4,
      explanation: `Transdermal bites from an unvaccinated stray dog in a rabies-endemic country are category III exposures, needing thorough wound washing, rabies vaccine and rabies immunoglobulin infiltrated into the wounds. Hand bites are high risk, so the punctures are left open and co-amoxiclav given to cover Pasteurella, streptococci and anaerobes; tetanus status is addressed. Primary suture of puncture wounds traps bacteria, and flucloxacillin misses Pasteurella. Delaying prophylaxis until the dog dies is unsafe, especially when a stray cannot be observed.`,
    },
    {
      id: 'q13',
      question: `A 55-year-old man presents with a swollen, painful hand. His capillary glucose is 24 mmol/L and he did not know he had diabetes. At operation there is a large midpalmar abscess with necrotic tissue. Which empirical antibiotic approach is most appropriate pending cultures?`,
      options: [
        `Oral flucloxacillin alone`,
        `Broad-spectrum cover such as co-amoxiclav or piperacillin-tazobactam with insulin to control glucose`,
        `No antibiotics, because adequate drainage is sufficient`,
        `Oral aciclovir`,
        `Oral metronidazole alone`,
      ],
      correctAnswer: 1,
      explanation: `Diabetic hand infections are often severe and polymicrobial, involving staphylococci, streptococci, Gram-negative bacilli and anaerobes. Pending cultures, broad-spectrum IV cover such as co-amoxiclav or piperacillin-tazobactam is appropriate, together with glucose control, usually by insulin infusion, and planned re-look surgery. Oral flucloxacillin covers too narrow a range for this severity. Drainage alone is insufficient with necrosis and systemic risk. Metronidazole covers only anaerobes. Aciclovir is for herpes simplex and has no role here.`,
    },
    {
      id: 'q14',
      question: `After drainage of a hand abscess, how should the hand be splinted?`,
      options: [
        `Wrist flexed, MCP joints extended and IP joints flexed`,
        `With the fingers in a fist to rest the tendons`,
        `In the position of comfort the patient prefers`,
        `Wrist extended about 20–30 degrees, MCP joints flexed about 70–90 degrees and IP joints extended`,
        `No splint, with the hand kept dependent to encourage drainage`,
      ],
      correctAnswer: 3,
      explanation: `The safe position keeps the wrist extended, the MCP joints flexed and the IP joints extended, so that the MCP collateral ligaments and the IP volar plates stay at length and stiffness is minimised. The position of comfort, with MCP joints extended and IP joints flexed, leads to a clawed, stiff hand. A full fist splint keeps the IP joints flexed, so their volar plates contract and flexion contractures follow. Dependency increases oedema, pain and stiffness; elevation, not dependency, is part of treatment.`,
    },
    {
      id: 'q15',
      question: `A 26-year-old woman is admitted with flexor tenosynovitis of the index finger. Proximal and distal incisions with catheter irrigation are performed. Which postoperative regimen gives the best functional outcome?`,
      options: [
        `Plaster immobilisation for 3 weeks, then mobilisation`,
        `Strict bed rest with the arm dependent`,
        `Elevation, safe-position splint, intravenous antibiotics and active finger movement within 24–48 hours`,
        `Discharge home on oral antibiotics without follow-up`,
        `Delayed primary closure and immobilisation for 2 weeks before any movement`,
      ],
      correctAnswer: 2,
      explanation: `After sheath irrigation the aims are to clear the infection and preserve tendon gliding. Elevation reduces oedema, the safe-position splint protects joints, IV antibiotics continue until the infection settles, and active movement within 24–48 hours prevents adhesions. Three weeks in plaster or two weeks of immobilisation allows tendon adhesions and joint stiffness even when the infection is cured. A dependent arm swells and stiffens. Discharge without follow-up risks missing residual pus and loses the hand therapy that determines function.`,
    },
    {
      id: 'q16',
      question: `A 42-year-old man had drainage of a felon of the index finger 3 weeks ago but still has a discharging sinus on the pulp. A radiograph shows lysis and a small sequestrum of the distal phalangeal tuft. What is the most appropriate management?`,
      options: [
        `A further 1 week of oral flucloxacillin`,
        `Immediate amputation through the proximal phalanx`,
        `Daily dressings only`,
        `Debridement with removal of the sequestrum, bone culture and a prolonged culture-guided antibiotic course`,
        `Topical antibiotic ointment into the sinus`,
      ],
      correctAnswer: 3,
      explanation: `A persisting sinus with lysis and a sequestrum indicates osteomyelitis of the distal phalanx after a felon. Treatment combines surgical debridement, removal of the sequestrum and sinus tract, bone culture, and a prolonged culture-guided antibiotic course, commonly 4–6 weeks. Short oral courses, topical agents or dressings cannot sterilise dead bone. Amputation through the proximal phalanx is excessive; if the tuft is destroyed, terminalisation at the distal phalanx may be needed, but debridement is attempted first.`,
    },
    {
      id: 'q17',
      question: `A 34-year-old fishmonger has had a slowly enlarging, painless nodule on the dorsum of the hand for 2 months, with new nodules appearing proximally along the forearm. Several courses of oral antibiotics have failed. What is the most appropriate next step?`,
      options: [
        `Biopsy for histology and culture for mycobacteria and fungi, warning the laboratory of possible Mycobacterium marinum`,
        `A further course of flucloxacillin at a higher dose`,
        `Incision and drainage of each nodule`,
        `Intralesional corticosteroid injection`,
        `Reassurance, as this is a benign ganglion`,
      ],
      correctAnswer: 0,
      explanation: `Chronic painless nodules spreading along lymphatics in a person handling fish or water suggest Mycobacterium marinum or sporotrichosis. A chronic infection that fails empirical antibiotics needs tissue biopsy for histology and culture for mycobacteria and fungi, and the laboratory should be told because M. marinum needs a lower incubation temperature. More flucloxacillin will not cover these organisms. Incising each nodule does not establish the diagnosis. Steroid injection could worsen infection. Ganglia do not spread up the forearm.`,
    },
    {
      id: 'q18',
      question: `A 29-year-old man has a painful, swollen proximal interphalangeal joint of the ring finger 2 days after a splinter injury over the joint. The swelling is centred on the joint, and even gentle axial loading causes severe pain, but there is no tenderness along the flexor sheath in the palm. What is the most likely diagnosis?`,
      options: [
        `Pyogenic flexor tenosynovitis`,
        `Felon`,
        `Septic arthritis of the proximal interphalangeal joint`,
        `Chronic paronychia`,
        `Midpalmar space infection`,
      ],
      correctAnswer: 2,
      explanation: `Swelling centred on one joint, severe pain on any movement including gentle axial loading, and a penetrating injury over that joint indicate septic arthritis, which needs urgent arthrotomy and washout. In flexor tenosynovitis the whole digit swells and the sheath is tender into the palm. A felon is confined to the pulp distal to the DIP crease. Chronic paronychia affects the nail fold. Midpalmar infection causes central palmar tenderness and loss of palmar concavity.`,
    },
    {
      id: 'q19',
      question: `A 12-year-old boy has a 5-week history of fusiform swelling of the proximal phalanx of his middle finger with little pain. A radiograph shows an expanded, ballooned phalanx with cortical thinning. He has had a chronic cough and weight loss. What is the most likely diagnosis?`,
      options: [
        `Acute pyogenic osteomyelitis`,
        `Enchondroma`,
        `Felon`,
        `Herpetic whitlow`,
        `Tuberculous dactylitis (spina ventosa)`,
      ],
      correctAnswer: 4,
      explanation: `Spina ventosa is tuberculous dactylitis, typically in children, producing fusiform swelling with a ballooned, expanded phalanx on radiographs. The indolent course, little pain, chronic cough and weight loss strongly support tuberculosis, which remains common in Nigeria. Acute pyogenic osteomyelitis is usually painful and acute. An enchondroma can expand the phalanx but does not cause systemic symptoms. A felon is an acute pulp infection, and herpetic whitlow is a vesicular fingertip infection. Diagnosis needs tissue for histology and culture.`,
    },
    {
      id: 'q20',
      question: `A 36-year-old woman has a red, swollen, warm forearm and dorsum of the hand with ill-defined margins after a scratch 2 days ago. There is no fluctuance, no point of marked tenderness and full painless finger movement. She is afebrile. What is the most appropriate management?`,
      options: [
        `Urgent exploration of the hand in theatre`,
        `Oral flucloxacillin, elevation, marking the erythema and review in 24–48 hours`,
        `Incision over the point of maximum redness`,
        `Oral aciclovir`,
        `MRI of the hand before any treatment`,
      ],
      correctAnswer: 1,
      explanation: `Diffuse redness and warmth with ill-defined margins, no fluctuance, no focal tenderness and painless finger movement indicate cellulitis without a collection or closed-space infection. Treatment is an antistaphylococcal and antistreptococcal antibiotic, elevation, marking the margin of erythema and review in 24–48 hours, operating only if it fails to settle or pus develops. Exploration or incision without pus is unnecessary and harmful. MRI adds nothing at this stage. Aciclovir is for herpetic infection.`,
    },
    {
      id: 'q21',
      question: `A 47-year-old man has an abscess of the thenar space. The thenar eminence and first web are swollen and the thumb is held abducted. Which structure is at particular risk from a careless palmar incision?`,
      options: [
        `The deep branch of the ulnar nerve in the hypothenar region`,
        `The dorsal branch of the radial artery in the anatomical snuffbox`,
        `The extensor pollicis longus tendon`,
        `The flexor carpi ulnaris tendon`,
        `The recurrent motor branch of the median nerve`,
      ],
      correctAnswer: 4,
      explanation: `A palmar approach to the thenar space runs near the thenar crease. The recurrent motor branch of the median nerve enters the thenar muscles near the intersection of Kaplan's cardinal line with a line down the radial border of the middle finger; injury paralyses thenar opposition. The superficial palmar arch must also be protected. The deep ulnar branch lies on the ulnar side of the palm. The radial artery in the snuffbox and extensor pollicis longus are dorsal. Flexor carpi ulnaris lies at the ulnar wrist.`,
    },
    {
      id: 'q22',
      question: `A 31-year-old man punched another man in the mouth during a fight the previous evening. He now presents with a 5 mm cut over the dorsum of his right third MCP joint. Which organism is classically associated with this injury and missed by flucloxacillin?`,
      options: [
        `Pasteurella multocida`,
        `Pseudomonas aeruginosa`,
        `Eikenella corrodens`,
        `Mycobacterium marinum`,
        `Clostridium perfringens`,
      ],
      correctAnswer: 2,
      explanation: `In a clenched-fist injury the teeth inoculate oral flora, including streptococci, staphylococci, anaerobes and Eikenella corrodens, into the MCP joint. Eikenella is a Gram-negative bacillus resistant to flucloxacillin, clindamycin and metronidazole but sensitive to penicillin and co-amoxiclav. Pasteurella is classically linked with dog and especially cat bites. Pseudomonas suggests puncture through footwear or hospital flora. Mycobacterium marinum follows aquatic exposure. Clostridium perfringens causes gas gangrene after heavily contaminated wounds.`,
    },
    {
      id: 'q23',
      question: `A 39-year-old woman has a painful dorsal swelling of the hand, which is red and very oedematous. The palm looks normal, but there is marked tenderness at one point in the palm proximal to the ring finger, and she had a puncture there 4 days ago. What does this illustrate?`,
      options: [
        `Palmar infections often cause more dorsal than palmar swelling because lymphatics drain to the dorsum`,
        `The infection is primarily dorsal and should be drained dorsally`,
        `Dorsal oedema excludes a deep palmar infection`,
        `The dorsal swelling indicates an extensor tendon rupture`,
        `Palmar tenderness in this setting is usually referred pain`,
      ],
      correctAnswer: 0,
      explanation: `Lymph from the palm drains largely to the dorsum, and the dorsal skin is loose while the palmar skin is tightly bound, so palmar infections commonly produce more swelling on the back of the hand. The point of maximum tenderness and the puncture site identify the true site. Draining the dorsum would miss a palmar or deep space collection. Dorsal oedema does not exclude deep infection; it is typical of it. Extensor rupture and referred pain do not explain these findings.`,
    },
    {
      id: 'q24',
      question: `A 33-year-old woman had drainage of a pulp abscess 48 hours ago. She remains febrile with increasing pain and swelling of the finger, and the wound is discharging pus. She has taken her antibiotics regularly. What is the most appropriate next step?`,
      options: [
        `Change to a different oral antibiotic and review in 1 week`,
        `Reassure her that pain is expected after drainage`,
        `Apply a tight compressive dressing`,
        `Re-examine, radiograph and re-explore for undrained pus, a foreign body or bone involvement`,
        `Immobilise the finger in full flexion for 2 weeks`,
      ],
      correctAnswer: 3,
      explanation: `Failure to improve, or worsening, 48 hours after drainage most often means residual undrained pus, a retained foreign body, spread to bone, joint or tendon sheath, an unusual organism or uncontrolled diabetes. The correct response is to re-examine, radiograph, check glucose and re-explore. Changing antibiotics without addressing pus rarely helps and delays treatment. Reassurance ignores clear warning signs. A tight dressing impairs drainage and circulation. Prolonged flexion splinting causes stiffness and does not treat the infection.`,
    },
    {
      id: 'q25',
      question: `A 37-year-old woman has a 4-month history of a painless, soft swelling on the volar aspect of the wrist and palm, with tingling in the thumb and index finger. The swelling fluctuates across the flexor retinaculum. At surgery, numerous small, glistening loose bodies are found in the synovium. What is the most likely diagnosis?`,
      options: [
        `Acute pyogenic radial bursa infection`,
        `Tuberculous tenosynovitis of the flexor tendons (compound palmar ganglion)`,
        `Simple ganglion of the wrist`,
        `Gouty tophus`,
        `Midpalmar space abscess`,
      ],
      correctAnswer: 1,
      explanation: `A chronic, relatively painless swelling above and below the flexor retinaculum with cross-fluctuation, median nerve symptoms and rice bodies at operation is classic tuberculous flexor tenosynovitis, the compound palmar ganglion. It is treated by synovectomy and anti-tuberculous chemotherapy after histology and culture confirm it. Acute pyogenic bursal infection is painful, hot and rapid. A simple ganglion does not contain rice bodies or cross the retinaculum. Gout produces chalky deposits. A midpalmar abscess is acute and painful.`,
    },
  ],
};

export default article;
