import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Arthritis of Surgical Importance: Septic, Tuberculous, Degenerative and Inflammatory Joint Disease',

  overview: `Arthritis means inflammation of a joint, but in everyday surgical practice the word covers every process that damages a synovial joint: infection, crystal deposition, autoimmune synovitis, bleeding, avascular necrosis, loss of protective sensation and simple wear. Most arthritis is managed by physicians and general practitioners. A smaller group of conditions belongs to the surgeon, either because delay destroys the joint within days (acute septic arthritis), because the diagnosis needs tissue (tuberculosis, atypical infection, synovial tumours), or because the end stage of a chronic disease can only be relieved by operation (osteoarthritis, rheumatoid arthritis, haemophilic and sickle cell arthropathy).

For the student on Surgery 2 the most important single lesson is this: **a hot, swollen, painful joint is septic arthritis until proved otherwise**. Articular cartilage is avascular and is digested by bacterial toxins, neutrophil proteases and raised intra-articular pressure. In the hip of a child, pressure from pus can also cut off the blood supply to the femoral head. Cartilage that is lost is not replaced. A delay of a few days, a missed aspiration or a course of oral antibiotics given "to see if it settles" can leave a child with a dislocated, ankylosed or shortened limb for life. In our wards the late presentations of septic and tuberculous arthritis, often after traditional bone setter treatment or scarification, remain a daily reminder of this.

The second lesson is that the surgeon must also recognise the mimics. Gout, pseudogout, reactive arthritis, a flare of rheumatoid arthritis, haemarthrosis, sickle cell bone crisis, transient synovitis of the hip and juxta-articular osteomyelitis can all present as a painful joint. The single test that separates most of them is **aspiration of the joint with synovial fluid analysis**, and every house officer should be able to request it, interpret it and, in the knee, perform it.

This lecture is organised from first principles. It starts with definitions, classification and the applied anatomy of the synovial joint, then sets out a structured approach to the patient with a painful joint and the interpretation of synovial fluid. It then covers in turn acute septic arthritis in adults and in children, gonococcal arthritis and prosthetic joint infection, tuberculous arthritis, crystal arthritis, osteoarthritis, rheumatoid and other inflammatory arthritides, and the special arthropathies of haemophilia, sickle cell disease and neuropathic (Charcot) joints. It closes with the principles of joint operations, the complications and sequelae of arthritis, and practice in a resource-limited hospital. Osteomyelitis, bone tumours and spinal tuberculosis have their own articles in this library and are mentioned here only where they bear on the joint.`,

  learningObjectives: [
    'Define arthritis and classify the arthritides of surgical importance by cause, number of joints involved and tempo of onset.',
    'Take a focused history and examination of a patient with a painful swollen joint and construct a differential diagnosis.',
    'Request and interpret synovial fluid analysis (appearance, cell count, Gram stain, culture and crystal microscopy) and blood tests including CRP and ESR.',
    'Describe the pathophysiology, clinical features, investigation and emergency management of acute septic arthritis in neonates, children and adults, including the Kocher criteria for the irritable hip.',
    'Outline the diagnosis and management of tuberculous arthritis, including the radiological features and the place of surgery alongside antituberculous chemotherapy.',
    'Distinguish gout and calcium pyrophosphate arthritis from septic arthritis and describe the acute and long-term management of gout.',
    'Explain the staged management of osteoarthritis from conservative care to osteotomy and arthroplasty, and the radiological grading used to describe it.',
    'Describe the surgical problems of rheumatoid arthritis and ankylosing spondylitis, including cervical spine instability, tendon rupture and perioperative drug management.',
    'Recognise haemophilic, sickle cell and neuropathic arthropathy and outline their surgical management.',
    'Adapt the investigation and treatment of arthritis to a resource-limited setting without compromising the principle of early drainage of an infected joint.',
  ],

  sections: [
    {
      title: 'Definitions, scope and classification',
      content: `**Arthritis** is inflammation of a joint. **Arthralgia** is joint pain without objective signs of inflammation. **Arthropathy** is a broader term for any disease of a joint, inflammatory or not. **Synovitis** is inflammation of the synovial membrane, and **effusion** is an excess of fluid within the joint cavity. A **pyarthrosis** is pus in a joint; a **haemarthrosis** is blood in a joint; a **lipohaemarthrosis** is blood and marrow fat, and it implies an intra-articular fracture.

Arthritis is of surgical importance when one of four things is true:

- The joint will be destroyed without urgent surgical drainage (septic arthritis, including gonococcal and prosthetic joint infection).
- The diagnosis needs aspiration or tissue that the surgeon obtains (tuberculosis, fungal infection, pigmented villonodular synovitis, synovial chondromatosis).
- The disease has reached an end stage in which pain or deformity can be relieved only by operation (osteoarthritis, rheumatoid arthritis, haemophilic arthropathy, avascular necrosis).
- The arthritis complicates or alters surgical care for another reason (gout flaring after an operation, rheumatoid neck instability at intubation, ankylosing spondylitis and spinal fracture).`,
      subsections: [
        {
          title: 'Classification by number of joints',
          content: `The number of joints involved is the most useful first step in diagnosis.

| Pattern | Definition | Common surgical causes | Common medical causes |
| --- | --- | --- | --- |
| Monoarthritis | One joint | Septic arthritis, tuberculosis, haemarthrosis, trauma, osteoarthritis | Gout, pseudogout, early reactive arthritis |
| Oligoarthritis | Two to four joints | Gonococcal arthritis, neonatal septic arthritis (often multifocal), sickle cell disease | Reactive arthritis, psoriatic arthritis, juvenile idiopathic arthritis |
| Polyarthritis | Five or more joints | Rarely surgical at onset; late surgical reconstruction | Rheumatoid arthritis, systemic lupus erythematosus, viral arthritis |

An acute monoarthritis is a surgical emergency until infection has been excluded. Polyarticular septic arthritis does occur, especially in neonates, in rheumatoid arthritis, in immunosuppressed patients and with gonococcal or staphylococcal bacteraemia, and it carries a higher mortality than monoarticular disease.`,
        },
        {
          title: 'Classification by cause',
          content: `| Group | Examples | Key surgical point |
| --- | --- | --- |
| Infective | Pyogenic (Staphylococcus aureus, streptococci, Gram-negative bacilli, Salmonella in sickle cell disease), gonococcal, tuberculous, brucella, fungal | Aspirate, drain, culture, treat early |
| Crystal | Gout (monosodium urate), calcium pyrophosphate deposition (pseudogout) | Mimics infection; the two can coexist |
| Degenerative | Primary and secondary osteoarthritis | Staged care; arthroplasty at end stage |
| Inflammatory autoimmune | Rheumatoid arthritis, spondyloarthritides, juvenile idiopathic arthritis, lupus | Medical first; surgery for complications |
| Haematological | Haemophilic arthropathy, sickle cell arthropathy and avascular necrosis | Factor cover; crisis versus infection |
| Neuropathic | Charcot joint in diabetes, leprosy, tabes dorsalis, syringomyelia | Painless destruction; protect and stabilise |
| Traumatic | Haemarthrosis, post-traumatic osteoarthritis | Look for fracture and ligament injury |
| Neoplastic and tumour-like | Pigmented villonodular synovitis, synovial chondromatosis, synovial sarcoma (rarely intra-articular) | Recurrent haemarthrosis or a mass needs imaging and biopsy |`,
        },
        {
          title: 'Classification by tempo',
          content: `- **Acute** (hours to a few days): septic arthritis, gout, pseudogout, haemarthrosis, trauma, sickle cell crisis.
- **Subacute** (days to weeks): gonococcal arthritis, reactive arthritis, brucellosis, partially treated septic arthritis.
- **Chronic** (weeks to years): tuberculosis, osteoarthritis, rheumatoid arthritis, neuropathic joints, fungal arthritis.

Tempo matters because a partially treated pyogenic infection can look subacute and be mistaken for tuberculosis, while tuberculosis can produce an acute-on-chronic flare that looks pyogenic. When in doubt, aspirate and send fluid for both pyogenic culture and mycobacterial testing.`,
        },
      ],
    },
    {
      title: 'Applied anatomy and physiology of the synovial joint',
      content: `A synovial joint has articular surfaces covered by hyaline cartilage, a fibrous capsule lined by synovial membrane, a cavity containing a thin film of synovial fluid, and stabilising ligaments and muscles. Understanding four features of this anatomy explains most of the surgical behaviour of arthritis.`,
      subsections: [
        {
          title: 'Articular cartilage',
          content: `Hyaline cartilage has no blood vessels, nerves or lymphatics. Chondrocytes receive nutrients by diffusion from synovial fluid, helped by the pumping effect of cyclical loading. The matrix is mainly type II collagen and proteoglycans (aggrecan), which hold water and give cartilage its resistance to compression.

Because it is avascular, cartilage has almost no capacity to heal. Bacterial toxins, neutrophil enzymes (collagenases, elastase) and cytokines such as interleukin-1 begin to degrade proteoglycan within hours of infection, and in experimental septic arthritis measurable cartilage loss appears within a few days. Immobility starves cartilage of nutrition and adds to the damage, which is one reason early movement after drainage is encouraged.`,
        },
        {
          title: 'Synovium and synovial fluid',
          content: `The synovium is a thin, highly vascular membrane with no basement membrane separating its capillaries from the joint cavity. Bacteria in the blood therefore seed the synovium easily, which explains why haematogenous spread is the commonest route of joint infection. Synovial cells secrete hyaluronic acid and lubricin, which make normal fluid clear, pale yellow and very viscous (it forms a long "string" between finger and thumb).

Normal synovial fluid contains fewer than 200 white cells per cubic millimetre, mostly mononuclear. Inflammation increases the cell count, lowers viscosity (enzymes break down hyaluronate) and makes the fluid cloudy. Synovial glucose normally approximates the blood glucose; it falls in infection because organisms and neutrophils consume it.`,
        },
        {
          title: 'Metaphysis inside the capsule',
          content: `In four joints the metaphysis lies partly inside the joint capsule: the **hip** (proximal femur), the **shoulder** (proximal humerus), the **elbow** (radial neck) and the **ankle** (distal lateral tibia and fibula). Osteomyelitis of the metaphysis in these joints can rupture directly into the joint, so osteomyelitis and septic arthritis frequently coexist there, especially in children.

In infants under about 18 months, transphyseal vessels cross the growth plate, so metaphyseal infection can spread into the epiphysis and the joint. This is why neonatal septic arthritis is so often accompanied by osteomyelitis, and why the growth plate is so often damaged.`,
        },
        {
          title: 'Blood supply of the femoral head',
          content: `In the child the femoral head is supplied mainly by retinacular branches of the medial circumflex femoral artery that run up the femoral neck **inside the capsule**, beneath the synovium. A tense effusion of pus raises intracapsular pressure above venous and then arterial pressure, and the retinacular vessels are compressed. The result is avascular necrosis of the capital epiphysis, which may appear on radiographs weeks later, long after the infection has been cured.

The practical consequence is that **septic arthritis of the hip is a surgical emergency that cannot be treated by antibiotics alone**. The capsule must be opened to decompress the joint. The same principle of intracapsular tamponade explains why a tense haemarthrosis of the hip after an undisplaced intracapsular fracture is sometimes aspirated.`,
        },
      ],
    },
    {
      title: 'Approach to the patient with a painful swollen joint',
      content: `The aim of assessment is to answer three questions quickly. Is this joint infected? If not, what is the cause? And is the patient systemically unwell (sepsis) and in need of resuscitation before anything else?`,
      subsections: [
        {
          title: 'History',
          content: `- **Onset and tempo**: sudden onset over hours suggests crystal arthritis, haemarthrosis or infection; gradual onset over weeks suggests tuberculosis or a chronic arthropathy.
- **Systemic symptoms**: fever, rigors, malaise and anorexia point to infection, although up to half of adults with septic arthritis have no recorded fever, and the elderly and immunosuppressed may have none.
- **Source of infection**: recent skin sepsis, boils, pyomyositis, urinary infection, intravenous drug use, dental infection, recent joint injection or arthroscopy, a nearby wound, or scarification or incisions by traditional healers.
- **Risk factors**: age over 80 years, diabetes mellitus, rheumatoid arthritis, existing joint disease, a prosthetic joint, HIV infection, sickle cell disease, corticosteroid or biologic therapy, chronic kidney disease and alcohol misuse.
- **Sexual history**: in a young sexually active adult with migratory polyarthralgia, tenosynovitis and skin pustules, think of disseminated gonococcal infection.
- **Previous attacks**: recurrent self-limiting attacks of the first metatarsophalangeal joint point to gout; known haemophilia or sickle cell disease changes the differential completely.
- **Contact with tuberculosis**, weight loss, night sweats and "night cries" in a child (pain on relaxation of protective muscle spasm during sleep) suggest tuberculous arthritis.
- **Drugs**: diuretics and low-dose aspirin raise urate; anticoagulants cause haemarthrosis; immunosuppressants blunt signs of infection.`,
        },
        {
          title: 'Examination',
          content: `Examine the whole patient first: temperature, pulse, blood pressure, respiratory rate and conscious level, looking for sepsis. Look for a portal of entry, for tophi, rheumatoid nodules, psoriatic plaques, urethral discharge, skin pustules, lymphadenopathy and signs of chronic disease.

Then examine the joint by **look, feel, move**:

- **Look**: swelling, erythema, scars, sinuses, deformity, muscle wasting and the position in which the joint is held. An infected hip is held flexed, abducted and externally rotated, the position of greatest capsular volume; an infected knee is held slightly flexed.
- **Feel**: warmth compared with the opposite side, effusion (patellar tap and fluctuation test at the knee), synovial thickening (boggy in tuberculosis and rheumatoid arthritis), tenderness over the joint line versus the metaphysis.
- **Move**: in septic arthritis all movements are severely painful and the patient resists even a few degrees of passive movement. In periarticular conditions (cellulitis, bursitis, metaphyseal osteomyelitis) a small arc of gentle movement is often possible. Pseudoparalysis (refusal to move a limb) is the classic sign in the neonate.

Always examine the joint above and below, and in a child with a painful knee always examine the hip, because hip pain is commonly referred to the knee along the obturator nerve.`,
        },
        {
          title: 'Blood tests',
          content: `- **Full blood count**: leucocytosis supports infection but a normal count does not exclude it.
- **C-reactive protein (CRP)** and **erythrocyte sedimentation rate (ESR)**: usually raised in septic arthritis. CRP rises and falls within days and is the most useful marker for monitoring response to treatment. ESR is slower, and it is also raised by anaemia, pregnancy, sickle cell disease and chronic infection, so it is less specific in our population.
- **Blood cultures**: take at least two sets before antibiotics; they are positive in roughly a third to a half of adults with non-gonococcal septic arthritis and sometimes identify the organism when synovial culture fails.
- **Serum urate**: may be normal during an acute gout attack and should not be used to diagnose or exclude gout at that time.
- **Others as indicated**: blood glucose, renal function, clotting screen and factor levels in suspected haemophilia, haemoglobin electrophoresis, HIV serology, rheumatoid factor and anti-CCP antibodies, and procalcitonin where available.`,
        },
        {
          title: 'Synovial fluid analysis',
          content: `Aspiration is the key investigation and should be done **before antibiotics** whenever this does not cause dangerous delay. Use full aseptic technique; never aspirate through cellulitic or infected skin if another approach exists, because this may introduce organisms into a sterile joint. Send fluid in a sterile container for Gram stain and culture, in a blood culture bottle where possible (this improves the yield), in an EDTA tube for cell count, and a fresh sample for polarised light microscopy for crystals. In chronic monoarthritis also send fluid for acid-fast bacilli, mycobacterial culture and GeneXpert MTB/RIF.

| Feature | Normal | Non-inflammatory (e.g. OA) | Inflammatory (e.g. RA, gout) | Septic | Haemorrhagic |
| --- | --- | --- | --- | --- | --- |
| Appearance | Clear, pale yellow | Clear, yellow | Cloudy, yellow | Turbid, purulent | Bloody or xanthochromic |
| Viscosity | High | High | Low | Low | Variable |
| White cells per cubic mm | Under 200 | 200–2,000 | 2,000–50,000 | Usually over 50,000 | Variable |
| Neutrophils | Under 25% | Under 25% | Often over 50% | Usually over 90% | Variable |
| Glucose (fluid to blood) | Nearly equal | Nearly equal | Mildly reduced | Markedly reduced | Nearly equal |
| Gram stain and culture | Negative | Negative | Negative | Often positive | Negative |

These thresholds overlap. Gout and rheumatoid flares can exceed 50,000 cells per cubic millimetre, and early, partially treated, gonococcal or prosthetic infection can have much lower counts. A synovial count over 50,000 strongly increases the probability of infection, and the higher the count the more likely infection becomes, but **no cell count excludes sepsis**. A negative Gram stain also does not exclude infection; it is positive in only about half to two-thirds of culture-proven non-gonococcal cases. Crystals do not exclude infection either, because gout and sepsis can coexist.`,
        },
        {
          title: 'Imaging',
          content: `- **Plain radiographs**: often normal in early septic arthritis apart from soft tissue swelling or a widened joint space. They provide a baseline, show chondrocalcinosis, gouty erosions, osteoarthritis, fractures, foreign bodies and chronic changes of tuberculosis, and reveal hip subluxation in infants.
- **Ultrasound**: the most practical test for a joint effusion, especially at the hip, where clinical detection of fluid is unreliable. It guides aspiration. An effusion does not prove infection (transient synovitis also causes one), but the absence of an effusion makes septic arthritis of the hip unlikely.
- **MRI**: shows effusion, synovitis, cartilage loss, marrow oedema and adjacent osteomyelitis or abscess; it is the best test to detect coexisting osteomyelitis and is valuable in the pelvis and spine, but it must not delay drainage.
- **CT**: useful for sternoclavicular and sacroiliac joints and for guiding aspiration of deep joints.
- **Isotope bone scan**: rarely needed now; may help localise infection in infants with multifocal disease.`,
        },
      ],
    },
    {
      title: 'Acute septic arthritis in adults',
      content: `Acute septic (pyogenic) arthritis is infection of a joint by pyogenic bacteria. It is the most important arthritis of surgical importance because it is common, it destroys the joint quickly and it can kill. The annual incidence in the general population in high-income countries is roughly 2–10 per 100,000, and much higher in people with rheumatoid arthritis or a prosthetic joint. Case fatality in adults is commonly reported at around 5–15%, higher with polyarticular infection, old age and rheumatoid arthritis. Reliable population figures for Nigeria are not available, but septic arthritis is a common emergency in our hospitals and presentation is often late.`,
      subsections: [
        {
          title: 'Routes of infection and organisms',
          content: `Organisms reach the joint by three routes:

1. Haematogenous spread from a distant focus such as skin sepsis, pyomyositis, urinary or respiratory infection, or intravenous drug use. This is the commonest route.
2. Direct inoculation by a penetrating wound, a thorn, a bite, injection, aspiration, arthroscopy or traditional scarification.
3. Contiguous spread from adjacent osteomyelitis, particularly in joints where the metaphysis is intracapsular, or from an overlying abscess.

| Group | Usual organisms |
| --- | --- |
| Most adults | Staphylococcus aureus (the commonest overall), streptococci |
| Young sexually active adults | Neisseria gonorrhoeae |
| Elderly, diabetic, urinary or abdominal source | Gram-negative bacilli (Escherichia coli, Klebsiella, Pseudomonas) |
| Intravenous drug users | Staphylococcus aureus including MRSA, Pseudomonas; unusual joints (sternoclavicular, sacroiliac) |
| Sickle cell disease | Salmonella species and Staphylococcus aureus |
| Human and animal bites | Mixed flora including anaerobes, Eikenella (human), Pasteurella (cat and dog) |
| Prosthetic joints | Coagulase-negative staphylococci, Staphylococcus aureus, Cutibacterium (especially shoulder) |
| Immunosuppressed and HIV | Wider range including Gram-negatives, fungi and mycobacteria |

Methicillin-resistant Staphylococcus aureus (MRSA) is reported in Nigerian surgical isolates and local antibiograms should guide empirical choice where they exist.`,
        },
        {
          title: 'Pathology and stages',
          content: `Bacteria multiply in the synovium and joint fluid and provoke an intense neutrophil response. The sequence is:

1. Acute synovitis with a serous, then turbid effusion.
2. Pus formation with rising intra-articular pressure, enzymatic digestion of cartilage and, in the hip, compression of the femoral head blood supply.
3. Destruction of cartilage and subchondral bone, capsular distension, pathological subluxation or dislocation, and spread to bone and periarticular soft tissues with sinus formation.
4. Healing by fibrous or bony ankylosis, or by a painful, stiff, deformed joint with secondary osteoarthritis.

The aim of treatment is to stop the process at the first or second stage, before cartilage is lost.`,
        },
        {
          title: 'Clinical features in adults',
          content: `The knee is involved in about half of adult cases, followed by the hip, shoulder, ankle and wrist. Typically the patient has a hot, red, swollen, very painful joint with an effusion and severe restriction of active and passive movement developing over one or two days. Fever is common but not universal. In intravenous drug users the sternoclavicular and sacroiliac joints are characteristically involved. In the elderly, in diabetic patients and in those on steroids or biologics the picture may be muted: a joint that is a little warmer and stiffer than usual, mild confusion, or a fall.

Infection of a joint already affected by rheumatoid arthritis is notoriously difficult to recognise because it looks like a flare. **Any rheumatoid joint that is disproportionately painful compared with the other joints should be aspirated.**`,
        },
        {
          title: 'Differential diagnosis',
          content: `| Condition | Distinguishing features |
| --- | --- |
| Gout | Sudden onset often overnight, first MTP joint, previous attacks, negatively birefringent needle crystals |
| Pseudogout (CPPD) | Elderly, knee or wrist, chondrocalcinosis on X-ray, positively birefringent rhomboid crystals |
| Reactive arthritis | Recent diarrhoea or urethritis, oligoarthritis of lower limb, conjunctivitis, enthesitis, sterile fluid |
| Rheumatoid flare | Known RA, several joints flaring together; must still exclude infection |
| Haemarthrosis | Trauma, anticoagulation, haemophilia; bloody aspirate |
| Cellulitis or prepatellar bursitis | Swelling superficial to the joint, joint movement relatively preserved, no true effusion |
| Acute osteomyelitis near a joint | Metaphyseal tenderness, some joint movement possible; MRI distinguishes |
| Sickle cell bone crisis | Known SCD, multiple sites, pain out of proportion; infection must be excluded |`,
        },
        {
          title: 'Management algorithm for the adult',
          content: `1. Resuscitate if the patient is septic: oxygen, intravenous access, fluids, lactate, blood cultures and urine output monitoring, following sepsis care bundles.
2. Take blood cultures and baseline blood tests (FBC, CRP, ESR, urea and electrolytes, glucose).
3. Aspirate the joint before antibiotics where this can be done promptly; send fluid for Gram stain, culture, cell count and crystals.
4. Start empirical intravenous antibiotics immediately after aspiration (or immediately, if the patient is septic and aspiration will be delayed).
5. Drain the joint: arthroscopic washout or open arthrotomy for the knee, shoulder and ankle; open arthrotomy for the hip in almost all cases; repeated closed needle aspiration is an option for accessible joints only when surgery is not available or the patient is unfit, and must be repeated until the fluid is clear.
6. Splint the joint for comfort in the early phase, then start active and passive movement as pain allows.
7. Review the antibiotic choice when culture results return; monitor clinical response and CRP.
8. Reassess at 24–48 hours: persistent fever, rising CRP or reaccumulation of pus means repeat washout and a search for adjacent osteomyelitis or abscess.
9. Switch to oral antibiotics once the patient is improving, afebrile and CRP is falling, and complete the course.
10. Follow up for stiffness, deformity and secondary osteoarthritis.`,
        },
        {
          title: 'Antibiotic choice and duration',
          content: `Empirical choice depends on age, risk factors, the Gram stain and local resistance. Commonly cited regimens (for example in the British Society for Rheumatology hot joint guideline and standard texts) are:

- **No risk factors for atypical organisms**: flucloxacillin 2 g IV every 6 hours. In penicillin allergy, clindamycin 600–900 mg IV every 8 hours or a second- or third-generation cephalosporin if the allergy is not anaphylactic.
- **Elderly, frail, recurrent urinary infection or recent abdominal surgery**: a third-generation cephalosporin such as ceftriaxone 2 g IV once daily (or cefuroxime) to cover Gram-negative organisms.
- **MRSA risk** (known colonisation, recent hospital admission, nursing home, local high prevalence): vancomycin IV, dosed by weight and adjusted to trough levels and renal function, added to Gram-negative cover where needed.
- **Suspected gonococcal infection**: ceftriaxone 1 g IV or IM once daily (see the next section).
- **Intravenous drug users**: discuss with microbiology; cover Staphylococcus aureus including MRSA and Pseudomonas.

Duration has traditionally been about 2 weeks intravenously followed by about 4 weeks orally (6 weeks in total) for native joint infection in adults. A randomised trial in adults with native joint septic arthritis treated by surgical drainage (Gjika and colleagues, 2019, mostly hand and wrist joints) found 2 weeks of antibiotics non-inferior to 4 weeks, and many units now use shorter courses with early oral switch for uncomplicated cases. Guidelines differ, and longer courses remain usual for the hip, for coexisting osteomyelitis, for Staphylococcus aureus bacteraemia and for prosthetic infection. Decide duration with clinical response, CRP trend and microbiology advice.`,
        },
      ],
    },
    {
      title: 'Septic arthritis in neonates and children',
      content: `Septic arthritis in children is more common than in adults and the consequences of missed diagnosis are worse, because the growing joint and the physis can be permanently damaged. The peak age is under 3 years. The hip and knee account for most cases, followed by the ankle, elbow and shoulder. Staphylococcus aureus is the commonest organism at all ages. In children of 6 months to 4 years in high-income countries Kingella kingae is now recognised as a frequent cause, detected mainly by PCR because it grows poorly in standard culture; its contribution in Nigeria is uncertain because PCR is not routinely available.`,
      subsections: [
        {
          title: 'The neonate and young infant',
          content: `Neonatal septic arthritis is often part of a systemic infection and frequently multifocal. Risk factors are prematurity, umbilical catheterisation, femoral venepuncture, prolonged admission and maternal infection. Organisms include Staphylococcus aureus, group B streptococcus and Gram-negative bacilli.

Systemic signs may be few. The baby may simply be irritable, feed poorly, have a low-grade or absent fever, and lie with one limb still (**pseudoparalysis**). The hip is held flexed, abducted and externally rotated and nappy changing causes crying. Because the transphyseal vessels are open, adjacent osteomyelitis is common, and the outcomes include destruction of the femoral head and neck, pathological dislocation (the "Tom Smith" hip, after the surgeon who described it in 1874), limb length discrepancy and growth arrest. Any neonate with a still, swollen or painful limb needs ultrasound and aspiration of the joint the same day.`,
        },
        {
          title: 'The irritable hip: septic or transient synovitis?',
          content: `Transient synovitis is a common, self-limiting, non-infective inflammation of the hip in children of 3–10 years, often after a viral illness. It causes a limp or hip pain with a small effusion and resolves in days. Septic arthritis of the hip presents with the same complaint. Distinguishing the two is one of the classic decisions in paediatric surgery.

| Feature | Transient synovitis | Septic arthritis of the hip |
| --- | --- | --- |
| General condition | Well, may have had a recent viral illness | Unwell, toxic, febrile |
| Temperature | Normal or mildly raised | Usually over 38.5 °C |
| Weight bearing | Limps but usually bears weight | Refuses to bear weight |
| Hip movement | Limited at extremes, especially internal rotation | Almost all movement resisted |
| White cell count | Usually normal | Often over 12,000 per cubic mm |
| ESR and CRP | Normal or mildly raised | Raised (ESR over 40 mm/h, CRP over 20 mg/L) |
| Ultrasound | Small effusion | Effusion, often larger, sometimes echogenic |
| Aspirate | Clear, low cell count, sterile | Turbid or purulent, high cell count, often culture positive |

Kocher and colleagues (1999) derived four predictors: non-weight-bearing, temperature over 38.5 °C, ESR over 40 mm/h and white cell count over 12,000 per cubic millimetre. In their original cohort the predicted probability of septic arthritis rose from under 1% with no predictor to about 3% with one, about 40% with two, about 93% with three and over 99% with all four. Caird and colleagues (2006) found that a CRP over 20 mg/L added further discrimination. Later validation studies found lower predictive values than the original, so the criteria guide but do not replace clinical judgement. **A child with two or more predictors should have the hip aspirated under ultrasound or in theatre, and a child who is getting worse should be aspirated whatever the score.**`,
        },
        {
          title: 'Management in children',
          content: `1. Resuscitate and give analgesia.
2. Take blood cultures, FBC, CRP and ESR.
3. Aspirate the joint (under ultrasound or in theatre) before antibiotics unless the child is septic.
4. Drain promptly: arthrotomy of the hip is the standard in most centres, especially in our setting where presentation is late; arthroscopic or needle washout is used for the knee, ankle and shoulder in some units.
5. Start empirical IV antibiotics: in children beyond the neonatal period, an antistaphylococcal agent such as cloxacillin or flucloxacillin or a first-generation cephalosporin (cefazolin); ceftriaxone or cefuroxime gives broader cover for young children and those with sickle cell disease. Neonates need cover for group B streptococcus and Gram-negatives (for example cloxacillin plus gentamicin or a third-generation cephalosporin), following neonatal guidelines. Doses are weight-based and should be taken from the national or hospital paediatric formulary.
6. Rest the joint briefly in a comfortable position (traction or a splint for the hip), then mobilise.
7. Switch to oral therapy early when the child is improving and CRP is falling.

The Finnish randomised trial (Peltola and colleagues, 2009) showed that in uncomplicated childhood septic arthritis, 2–4 days of intravenous therapy followed by oral therapy for a total of 10 days was as effective as 30 days, provided the child improved clinically and CRP fell below 20 mg/L. That trial involved mostly Staphylococcus aureus and Haemophilus influenzae in a high-income setting. Many paediatric guidelines now recommend short IV courses and 2–3 weeks of total therapy for uncomplicated disease, with longer courses for neonates, MRSA, sickle cell disease, coexisting osteomyelitis and slow responders.`,
        },
        {
          title: 'Children with sickle cell disease',
          content: `Children with sickle cell disease are susceptible to bone and joint infection because of functional hyposplenism, infarcted bone and gut ischaemia allowing Salmonella bacteraemia. Septic arthritis must be distinguished from vaso-occlusive bone crisis and from dactylitis, which can produce identical pain, swelling and fever. Infection is more likely with a single painful site that does not respond to usual crisis care within 24–48 hours, high or persistent fever, very high CRP and an effusion on ultrasound. When doubt remains, aspirate. Empirical antibiotics must cover Salmonella as well as Staphylococcus aureus; a third-generation cephalosporin is commonly used, and fluoroquinolones are an alternative in older children in some guidelines.`,
        },
      ],
    },
    {
      title: 'Gonococcal arthritis and prosthetic joint infection',
      content: `Two special forms of joint infection behave differently from ordinary pyogenic arthritis and need to be recognised because their diagnosis and treatment differ.`,
      subsections: [
        {
          title: 'Disseminated gonococcal infection',
          content: `Neisseria gonorrhoeae is the commonest cause of septic arthritis in young sexually active adults in many settings, and women (especially during menstruation and pregnancy) are affected more often than men. Mucosal infection is frequently asymptomatic. There are two presentations, which overlap:

- **Arthritis-dermatitis syndrome**: fever, migratory polyarthralgia, tenosynovitis of the wrist, hand and ankle tendons, and a sparse rash of painless pustules or vesiculopustules on an erythematous base on the limbs. Joint cultures are usually negative; blood cultures are sometimes positive.
- **Purulent monoarthritis or oligoarthritis**: usually knee, wrist or ankle, with a purulent effusion that may grow the organism.

Synovial culture is positive in fewer than half of cases. Take swabs or nucleic acid amplification tests from the urethra, cervix, rectum and pharynx, which give a higher yield. The CDC 2021 sexually transmitted infections guideline recommends ceftriaxone 1 g IV or IM every 24 hours, continued until 24–48 hours after clinical improvement, then completion of at least 7 days of therapy guided by susceptibility; doxycycline is added if chlamydia has not been excluded. Purulent joints still need aspiration or washout. Treat sexual partners and screen for HIV and syphilis. The prognosis for the joint is generally good with early treatment.`,
        },
        {
          title: 'Prosthetic joint infection',
          content: `Infection of a hip or knee replacement occurs after roughly 1–2% of primary arthroplasties in published series and is one of the most serious complications in orthopaedics. As joint replacement becomes more widely available in Nigeria, every surgeon will see these patients.

Organisms adhere to the implant and form a **biofilm**, within which they are protected from antibiotics and host defences. This is why implant infection usually cannot be cured by antibiotics alone.

| Type (after Tsukayama) | Timing and features | Usual surgical strategy |
| --- | --- | --- |
| Early postoperative | Within about 4 weeks of surgery; wound drainage, erythema, fever | Debridement, antibiotics and implant retention (DAIR) with exchange of modular parts |
| Acute haematogenous | Sudden onset in a previously well-functioning joint, often with a distant source | DAIR if symptoms under about 3 weeks and implant stable |
| Late chronic | Insidious pain, loosening, sinus; months to years after surgery | One-stage or two-stage revision |
| Positive intraoperative cultures | Unexpected positive cultures at revision for presumed aseptic loosening | Antibiotics, often prolonged |

The 2018 International Consensus definition gives two major criteria, either of which confirms infection: a sinus tract communicating with the prosthesis, or two positive cultures of the same organism. Minor criteria include raised serum CRP and D-dimer, raised synovial white cell count and neutrophil percentage, positive leucocyte esterase, positive alpha-defensin, a single positive culture and histology showing acute inflammation. In a painful arthroplasty, never start antibiotics before aspiration and tissue sampling unless the patient is septic, because doing so makes later diagnosis very difficult.`,
        },
      ],
    },
    {
      title: 'Tuberculous arthritis',
      content: `Tuberculosis remains a major cause of chronic monoarthritis in Nigeria, which carries one of the highest tuberculosis burdens in the world, and HIV co-infection has increased the frequency of extrapulmonary disease. Osteoarticular tuberculosis accounts for a small proportion of all tuberculosis, and of this about half affects the spine. After the spine, the hip and knee are the commonest sites, followed by the ankle, elbow, wrist and shoulder. Spinal tuberculosis has its own article in this library.`,
      subsections: [
        {
          title: 'Pathology',
          content: `Mycobacterium tuberculosis reaches the joint by haematogenous spread from a primary focus, which is often silent. Disease starts either in the synovium (synovial form) or in juxta-articular bone, usually the metaphysis or epiphysis (osseous form), from which it spreads into the joint. Caseating granulomas form, the synovium thickens and becomes oedematous and covered with fibrin (rice bodies may form), and granulation tissue (pannus) spreads over the cartilage, eroding first at the margins where cartilage is unprotected. Unlike pyogenic infection, the cartilage is destroyed slowly because mycobacteria lack proteolytic enzymes, so the joint space is preserved for longer.

Caseous material can track through the capsule to form a **cold abscess**, which lacks the heat and redness of a pyogenic abscess and may point far from the joint, and then a chronic discharging **sinus**. Secondary pyogenic infection of a sinus changes the picture and worsens the prognosis. Healing is by fibrous ankylosis, and sometimes bony ankylosis after secondary infection.`,
        },
        {
          title: 'Clinical features',
          content: `- Insidious onset of pain and swelling of a single joint over weeks to months, often with a limp.
- Constitutional symptoms: low-grade evening fever, night sweats, weight loss and anorexia, although these are absent in many patients.
- "Night cries" in children: the muscle spasm that protects the joint relaxes in sleep, painful movement wakes the child.
- A swollen, warm (but not hot), boggy joint with thickened synovium and marked wasting of the surrounding muscles.
- Restriction of movement in all directions with protective spasm. At the hip the early (synovitis) stage gives flexion, abduction and external rotation with apparent lengthening; with established arthritis this changes to flexion, adduction and internal rotation with apparent shortening, followed by true shortening, subluxation and sinuses.
- Enlarged regional lymph nodes and evidence of pulmonary or other tuberculosis in some patients.

Look for HIV infection in every patient with osteoarticular tuberculosis.`,
        },
        {
          title: 'Radiology and staging of hip tuberculosis',
          content: `The classic plain radiographic triad (**Phemister triad**) is:

1. Juxta-articular osteoporosis.
2. Peripheral (marginal) osseous erosions.
3. Gradual narrowing of the joint space, late in the disease.

This contrasts with pyogenic arthritis, in which the joint space narrows early and quickly, and with rheumatoid arthritis, which is usually polyarticular and symmetrical. Other features are soft tissue swelling, lytic lesions in the acetabulum or femoral head, "wandering acetabulum" with upward migration, and, in children, epiphyseal enlargement from hyperaemia.

Staging systems for hip tuberculosis, such as the one popularised by Tuli and others, describe progression from synovitis with normal radiographs, through early arthritis with osteopenia and preserved joint space, to advanced arthritis with joint space loss and erosion, and finally to subluxation or dislocation with gross destruction. The value of staging is prognostic: synovitis and early arthritis can heal with a mobile joint, while advanced disease heals with stiffness or ankylosis.

MRI shows synovial thickening, effusion, bone marrow oedema, erosions and abscesses earlier than plain films. Chest radiography should be done in all patients.`,
        },
        {
          title: 'Diagnosis',
          content: `Diagnosis rests on tissue. Synovial fluid is usually inflammatory with lymphocytes predominating, and acid-fast bacilli are seldom seen on a smear. The best specimen is **synovial biopsy** (open, arthroscopic or needle), sent for histology (caseating granulomas), Ziehl–Neelsen stain, mycobacterial culture and **GeneXpert MTB/RIF** (or Xpert Ultra), which detects the organism and rifampicin resistance within hours and is widely available in Nigeria through the national tuberculosis programme. Pus from a cold abscess is also a good specimen. ESR is usually raised; a positive tuberculin skin test or interferon gamma release assay supports but does not prove the diagnosis in an endemic population.

Always send part of every biopsy for routine pyogenic culture and histology for other conditions, because chronic fungal infection, pigmented villonodular synovitis and tumours can look the same.`,
        },
        {
          title: 'Treatment',
          content: `**Antituberculous chemotherapy is the main treatment.** The standard regimen for drug-susceptible disease is an intensive phase of isoniazid, rifampicin, pyrazinamide and ethambutol for 2 months followed by a continuation phase of isoniazid and rifampicin. WHO guidance gives 6 months for most forms of tuberculosis, but many authorities and national programmes treat bone and joint tuberculosis for 9–12 months because of slow response and difficulty in judging cure; guidelines differ, and the Nigerian national programme guideline should be followed. Drug-resistant disease needs specialist regimens.

Supportive measures are as important: rest of the joint in the acute phase (traction for the hip), then mobilisation, nutrition, and treatment of HIV with attention to drug interactions.

Surgery has a defined, supporting role ("middle path" approach associated with Tuli):

- **Biopsy** for diagnosis.
- **Synovectomy and debridement** when disease does not respond to about 3–6 months of chemotherapy, or for heavy synovial disease.
- **Drainage of cold abscesses** and excision of chronic sinuses.
- **Correction of deformity** and, in healed disease, **arthrodesis** for a painful unstable joint (classically the knee and ankle in a manual labourer), or **arthroplasty** of a hip or knee once the disease has been quiescent and under chemotherapy cover, which is increasingly reported with acceptable reactivation rates.
- **Excision arthroplasty** (for example Girdlestone resection of the hip) for severe destruction with persistent infection.`,
        },
      ],
    },
    {
      title: 'Crystal arthritis: gout and pseudogout',
      content: `Crystal arthritis is a medical condition, but the surgeon meets it often: as a hot joint that must be distinguished from infection, as a flare after an operation, as tophi that ulcerate or compress nerves, and as chondrocalcinosis on a knee radiograph.`,
      subsections: [
        {
          title: 'Gout',
          content: `Gout is caused by deposition of monosodium urate crystals in and around joints when serum urate is persistently raised above its saturation point (about 0.36–0.40 mmol/L, or 6.0–6.8 mg/dL). Most hyperuricaemia is due to under-excretion by the kidney; contributing factors are male sex, obesity, alcohol (especially beer and spirits), purine-rich diet, fructose drinks, diuretics, low-dose aspirin, chronic kidney disease, metabolic syndrome, and high cell turnover in myeloproliferative disease or after chemotherapy. Gout is now seen more frequently in urban Nigerian populations, in line with increasing obesity and metabolic disease.

The acute attack is sudden, often at night, with excruciating pain, redness and swelling, classically of the first metatarsophalangeal joint (podagra), but also the ankle, midfoot, knee, wrist and olecranon bursa. Triggers include surgery, trauma, dehydration, fasting, alcohol binges and starting or stopping urate-lowering therapy. Fever and a raised white cell count and CRP are common, which is why gout is so easily confused with infection.

Diagnosis is confirmed by **needle-shaped, negatively birefringent crystals** under polarised light, often inside neutrophils. Radiographs in chronic gout show "punched-out" juxta-articular erosions with overhanging edges and relatively preserved joint space. Ultrasound may show the "double contour" sign over cartilage.`,
        },
        {
          title: 'Management of gout',
          content: `Treat the acute attack early with one of the following, chosen by comorbidity:

- **NSAID** at full dose (for example naproxen 500 mg orally twice daily) with gastric protection, avoided in renal impairment, heart failure and peptic ulcer disease.
- **Colchicine** in low dose: the ACR 2020 guideline supports a low-dose regimen (1.2 mg then 0.6 mg an hour later on the first day, followed by maintenance doses); UK guidance uses 500 micrograms two to four times daily. Higher doses cause diarrhoea without more benefit. Reduce or avoid in renal impairment and with interacting drugs such as clarithromycin.
- **Corticosteroid**: prednisolone 30–35 mg orally daily for 3–5 days, or an intra-articular steroid injection once infection has been excluded.
- Ice and rest of the joint.

Do not stop established urate-lowering therapy during an attack. Long-term urate-lowering therapy with **allopurinol** is indicated for recurrent attacks, tophi, erosive disease and urate stones. Start low (100 mg daily, or less in renal impairment) and increase gradually to reach a target serum urate below 0.36 mmol/L (6 mg/dL), with prophylactic colchicine or NSAID for the first few months. Febuxostat is an alternative. HLA-B58:01 screening is advised in some populations at higher risk of allopurinol hypersensitivity.

Surgery for gout is limited to excision of tophi that ulcerate, become infected, compress nerves (carpal tunnel) or interfere with footwear and joint function, and to reconstruction of joints destroyed by chronic tophaceous disease. Wounds over tophi heal slowly.`,
        },
        {
          title: 'Calcium pyrophosphate deposition',
          content: `Calcium pyrophosphate dihydrate (CPPD) deposition occurs mainly in the elderly. It can cause acute arthritis ("pseudogout"), usually of the knee or wrist, chronic arthropathy resembling osteoarthritis, or be asymptomatic. Radiographs show **chondrocalcinosis**: linear calcification of the menisci, the triangular fibrocartilage of the wrist or the symphysis pubis. The crystals are **rhomboid and weakly positively birefringent**. In patients under about 60 years with CPPD, look for haemochromatosis, hyperparathyroidism and hypomagnesaemia. Acute attacks are treated by aspiration, NSAID, colchicine or steroid injection after infection has been excluded.

| Feature | Gout | Pseudogout (CPPD) |
| --- | --- | --- |
| Crystal | Monosodium urate | Calcium pyrophosphate dihydrate |
| Shape | Needle | Rhomboid or rod |
| Birefringence | Strongly negative | Weakly positive |
| Typical patient | Middle-aged man, metabolic syndrome | Elderly, either sex |
| Typical joint | First MTP, ankle, knee | Knee, wrist |
| X-ray | Punched-out erosions, tophi | Chondrocalcinosis |`,
        },
      ],
    },
    {
      title: 'Osteoarthritis',
      content: `Osteoarthritis (OA) is a disease of the whole joint in which focal loss of articular cartilage is accompanied by new bone formation at the joint margins (osteophytes), subchondral sclerosis and cysts, synovial inflammation and changes in ligaments and muscles. It is the commonest joint disease worldwide and a leading cause of disability in older adults. Knee OA is the most frequent form encountered in Nigerian clinical practice and is common in middle-aged and elderly women, in whom obesity and heavy physical work are important contributors.`,
      subsections: [
        {
          title: 'Primary and secondary osteoarthritis',
          content: `**Primary OA** has no single identifiable cause and is associated with age, female sex, obesity, genetic factors and joint loading. It typically affects the knees, hips, distal and proximal interphalangeal joints of the hands, the first carpometacarpal joint, the first MTP joint and the spine.

**Secondary OA** follows an identifiable insult that damages cartilage or alters joint mechanics:

- Previous septic or tuberculous arthritis.
- Intra-articular fractures and malunion, ligament injury and meniscectomy.
- Developmental dysplasia of the hip, slipped capital femoral epiphysis and Perthes disease.
- Avascular necrosis, including that of sickle cell disease.
- Inflammatory arthritis, haemophilia, crystal disease and neuropathic joints.
- Malalignment (genu varum and valgum), including untreated childhood Blount disease and rickets, which are relevant in our population.

Secondary OA often presents at a younger age and is a major reason for arthroplasty in young adults in our setting.`,
        },
        {
          title: 'Clinical features and grading',
          content: `The patient complains of pain that is worse with activity and relieved by rest, short-lived morning stiffness (usually under 30 minutes, which distinguishes it from inflammatory arthritis), reduced walking distance, crepitus and, later, deformity, instability and night pain. On examination there may be bony swelling, a small cool effusion, crepitus, limited painful movement, quadriceps wasting and varus deformity of the knee or fixed flexion, adduction and external rotation of the hip with an antalgic or Trendelenburg gait. Heberden nodes (DIP) and Bouchard nodes (PIP) are seen in the hands.

The radiological hallmarks are **joint space narrowing, osteophytes, subchondral sclerosis and subchondral cysts**. Weight-bearing views are needed for the knee. The Kellgren–Lawrence grading is the most widely used.

| Grade | Radiographic description |
| --- | --- |
| 0 | No features of osteoarthritis |
| 1 | Doubtful joint space narrowing, possible osteophytic lipping |
| 2 | Definite osteophytes, possible joint space narrowing |
| 3 | Moderate multiple osteophytes, definite narrowing, some sclerosis, possible deformity of bone ends |
| 4 | Large osteophytes, marked narrowing, severe sclerosis, definite deformity of bone ends |

Radiographic severity correlates only loosely with symptoms. Treat the patient, not the X-ray. Clinical diagnosis without imaging is acceptable in a patient over 45 years with typical activity-related pain and brief morning stiffness, as NICE (2022) advises.`,
        },
        {
          title: 'Non-operative management',
          content: `The core treatments for every patient (NICE NG226 and OARSI guidance) are:

- **Education** about the condition and its course.
- **Exercise**: local muscle strengthening (quadriceps for the knee, hip abductors) and general aerobic fitness. This is the most effective non-drug treatment.
- **Weight loss** if overweight; even modest weight loss reduces knee pain.
- Walking aids (a stick in the opposite hand), appropriate footwear and activity modification.

Drug treatment is an adjunct:

- **Topical NSAIDs** are the first-line pharmacological treatment for knee OA and are considered for other affected joints.
- **Oral NSAIDs** at the lowest effective dose for the shortest time, with a proton pump inhibitor, if topical treatment is insufficient; caution in the elderly, in renal disease and in cardiovascular disease.
- **Paracetamol** and weak opioids are no longer recommended as routine first-line treatment in NICE 2022 because of limited benefit, although paracetamol remains widely used for its safety.
- **Intra-articular corticosteroid** gives short-term relief of a painful flare.
- Glucosamine and intra-articular hyaluronan are not recommended by NICE, and chondroitin has little evidence of useful benefit.

**Arthroscopic lavage and debridement are not recommended for degenerative knee OA** unless there is a true mechanical locking from a loose body; randomised trials show no lasting benefit over sham surgery or physiotherapy.`,
        },
        {
          title: 'Operative management',
          content: `Refer for surgery when pain and loss of function substantially affect quality of life despite adequate non-operative care. Surgery should not be refused on grounds of age, sex, smoking or obesity alone, but these factors affect risk and must be discussed.

| Procedure | Principle | Typical indication |
| --- | --- | --- |
| Realignment osteotomy (high tibial, distal femoral, periacetabular) | Shift load to the healthier compartment, preserve the joint | Younger active patient, unicompartmental knee OA with malalignment, hip dysplasia |
| Unicompartmental knee arthroplasty | Replace one compartment only | Isolated medial compartment OA with intact ligaments |
| Total knee arthroplasty | Resurface femur, tibia and often patella | End-stage tricompartmental knee OA |
| Total hip arthroplasty | Replace acetabulum and femoral head | End-stage hip OA, one of the most successful operations in surgery |
| Arthrodesis | Fuse the joint in a functional position | Ankle, first MTP, wrist, small joints; young labourer where arthroplasty would fail |
| Excision arthroplasty | Remove the joint surfaces | Salvage after failed infected arthroplasty, some small joints |

Arthroplasty relieves pain reliably, but carries risks of infection, venous thromboembolism, dislocation (hip), stiffness (knee), periprosthetic fracture, nerve injury, leg length inequality and eventual loosening and wear. Implant survivorship of total hip and knee replacement is high in registry data over 10–15 years. In Nigeria the main barriers are cost of implants, availability of trained teams and theatre infrastructure, and the high consequences of infection, so patient selection, strict theatre discipline and thromboprophylaxis are essential.`,
        },
      ],
    },
    {
      title: 'Rheumatoid arthritis and other inflammatory arthritides',
      content: `Rheumatoid arthritis (RA) is a chronic autoimmune disease characterised by symmetrical inflammatory polyarthritis of small and large joints. The global prevalence is about 0.5–1% in many populations; RA was once thought to be rare in Africa, but it is increasingly diagnosed in Nigeria, often at a late stage with established deformity. Modern disease-modifying therapy has greatly reduced the need for surgery, but the surgeon still meets RA in three ways: the complications that need operation, the perioperative management of a patient on immunosuppressive drugs, and the anaesthetic hazards of the rheumatoid neck.`,
      subsections: [
        {
          title: 'Pathology and diagnosis',
          content: `Synovial proliferation forms an invasive **pannus** that erodes cartilage and bone at the joint margins, stretches capsules, ligaments and tendons, and causes characteristic deformities. Extra-articular features include rheumatoid nodules, anaemia, vasculitis, scleritis, pulmonary fibrosis and nodules, pericarditis, Felty syndrome and amyloidosis.

The 2010 ACR/EULAR classification criteria are applied to a patient with at least one swollen joint not better explained by another disease. A score of 6 or more out of 10 classifies definite RA.

| Domain | Categories and points |
| --- | --- |
| Joint involvement | 1 large joint (0); 2–10 large joints (1); 1–3 small joints (2); 4–10 small joints (3); more than 10 joints including at least 1 small joint (5) |
| Serology (RF and anti-CCP) | Both negative (0); low positive (2); high positive (3) |
| Acute phase reactants (CRP, ESR) | Both normal (0); either abnormal (1) |
| Duration of symptoms | Under 6 weeks (0); 6 weeks or more (1) |

Radiographs show periarticular osteopenia, symmetrical joint space narrowing and marginal erosions, without the osteophytes of OA.`,
        },
        {
          title: 'Deformities and surgical problems',
          content: `- **Hand and wrist**: ulnar deviation and volar subluxation at the MCP joints, swan neck and boutonnière deformities of the fingers, Z-thumb, and the caput ulnae syndrome, in which the dorsally prominent ulnar head erodes the extensor tendons, causing sequential rupture of the ulnar-sided extensors (the **Vaughan-Jackson lesion**). Flexor pollicis longus may rupture over a scaphoid spur (the Mannerfelt lesion). Carpal tunnel syndrome from flexor tenosynovitis is common.
- **Foot**: hallux valgus, clawing of the lesser toes and painful metatarsal heads ("walking on pebbles").
- **Large joints**: knee, hip, shoulder and elbow destruction requiring arthroplasty.
- **Cervical spine**: atlantoaxial subluxation from erosion of the transverse ligament, basilar invagination (cranial settling) and subaxial subluxation, which may cause myelopathy or sudden cord compression.

Surgical options include tenosynovectomy, synovectomy (now used less often), tendon transfer or grafting for ruptures, excision of the distal ulna (Darrach procedure), arthrodesis of the wrist, thumb and ankle, MCP joint silicone arthroplasty, forefoot reconstruction, and hip, knee, shoulder and elbow replacement. A general principle is to operate on the lower limb before the upper limb where both need surgery, because upper limb repairs would be stressed by crutches after lower limb operations, although the most symptomatic problem is often addressed first.`,
        },
        {
          title: 'Perioperative care in RA',
          content: `- **Cervical spine**: obtain flexion and extension lateral radiographs of the cervical spine before general anaesthesia in patients with long-standing or severe RA, neck symptoms or neurological signs. An anterior atlanto-dental interval over about 3 mm in an adult suggests instability; the posterior interval is a better predictor of neurological risk. Inform the anaesthetist; awake fibreoptic intubation or in-line stabilisation may be needed.
- **Disease-modifying drugs**: the 2022 ACR/AAHKS guideline for elective hip and knee arthroplasty recommends **continuing methotrexate, sulfasalazine, hydroxychloroquine and leflunomide** through surgery, **withholding biologics** and scheduling surgery at the end of the dosing interval (restarting once the wound is healing and there is no infection, usually after about 2 weeks), and withholding JAK inhibitors for a few days before surgery. Guidelines for other operations are less specific.
- **Corticosteroids**: continue the usual daily dose; do not stop abruptly. Routine supraphysiological "stress dosing" is not recommended by the ACR guideline for patients on their usual dose, though local practice varies.
- **Infection and wound healing**: higher risk of wound complications and of septic arthritis; any unexpectedly painful joint must be aspirated.`,
        },
        {
          title: 'Spondyloarthritis and juvenile arthritis',
          content: `**Ankylosing spondylitis** (axial spondyloarthritis) affects young adults, mainly men, with inflammatory back pain, sacroiliitis, enthesitis and progressive spinal fusion ("bamboo spine"). Surgical aspects are hip arthritis requiring arthroplasty (with a higher risk of heterotopic ossification), kyphotic deformity treated by spinal osteotomy, and **fractures of the rigid spine after minor trauma**, which are unstable, often missed and associated with neurological injury and high mortality. Any patient with ankylosing spondylitis and new neck or back pain after a fall should be assumed to have a fracture until CT or MRI excludes it. Intubation may be difficult because of the fixed cervical spine.

**Psoriatic arthritis**, **reactive arthritis** and **enteropathic arthritis** share features of asymmetric oligoarthritis, dactylitis and enthesitis.

**Juvenile idiopathic arthritis** (arthritis beginning before 16 years and lasting at least 6 weeks) can cause growth disturbance, limb length discrepancy, joint contractures and uveitis. Surgical treatment includes soft tissue releases, corrective osteotomy, epiphysiodesis and, in young adults, arthroplasty with custom small implants.`,
        },
      ],
    },
    {
      title: 'Haemophilic, sickle cell and neuropathic arthropathy',
      content: `Three conditions damage joints by mechanisms other than infection or autoimmunity. Each has particular surgical hazards.`,
      subsections: [
        {
          title: 'Haemophilic arthropathy',
          content: `Haemophilia A (factor VIII deficiency) and B (factor IX deficiency) are X-linked recessive disorders affecting males. In severe disease (factor level under 1%) spontaneous bleeding into joints begins in early childhood, mainly into the knees, elbows and ankles. Repeated bleeding into one joint (a **target joint**) causes iron deposition, chronic synovitis with a hypertrophic, friable, vascular synovium that bleeds more easily, and progressive cartilage destruction. The result is a stiff, deformed joint with fixed flexion, muscle wasting and secondary OA in young men.

**Acute haemarthrosis**: tingling and tightness, then a hot, swollen, very painful joint held flexed. Management is immediate replacement of the deficient factor (by the haemophilia team, aiming for levels appropriate to a joint bleed), rest, ice, compression, elevation and analgesia without NSAIDs that impair platelets, followed by physiotherapy. Aspiration is reserved for a tense, very painful effusion or suspected infection and must be done under factor cover. Infection should be suspected in a patient with HIV or a central venous device who does not respond to factor replacement.

**Chronic synovitis** is treated by prophylactic factor replacement, physiotherapy and, if bleeding persists, **synovectomy**: radiosynovectomy (radioactive isotope injection), chemical synovectomy or arthroscopic or open synovectomy. End-stage arthropathy is treated by arthroplasty or arthrodesis under continuous factor cover with a haemophilia team. In Nigeria, the very limited availability of factor concentrates is the main barrier; surgery should never be undertaken without a secured supply of factor for the operation and the postoperative period, and in an emergency fresh frozen plasma and cryoprecipitate are inferior substitutes. Inhibitor development complicates management further.`,
        },
        {
          title: 'Sickle cell disease and the joint',
          content: `Sickle cell disease affects joints in several ways:

- **Vaso-occlusive bone crises** and dactylitis (hand-foot syndrome in infants).
- **Septic arthritis and osteomyelitis**, with Salmonella and Staphylococcus aureus.
- **Avascular necrosis** of the femoral head (and humeral head), which is common in adolescents and young adults with HbSS and HbSC disease and is a major cause of disabling secondary hip OA in our population.

Avascular necrosis is staged by radiographs and MRI (Ficat and Arlet, or the Steinberg and ARCO systems): early stages have normal radiographs with MRI changes, then sclerosis and cysts, then subchondral collapse (the "crescent sign"), and finally joint space narrowing and acetabular involvement. Before collapse, core decompression with or without bone grafting may relieve pain and slow progression, although evidence in sickle cell disease is mixed. After collapse, total hip arthroplasty is the definitive treatment.

Surgery in sickle cell disease carries higher risks of acute chest syndrome, painful crisis, infection, blood loss and implant loosening. Preoperative simple transfusion to raise haemoglobin to about 100 g/L is recommended before low- and medium-risk surgery in HbSS (and HbS beta-zero thalassaemia) on the basis of the TAPS randomised trial, which excluded high-risk surgery; for high-risk operations the transfusion strategy (often exchange transfusion) is decided with the haematologist; avoid hypothermia, dehydration, hypoxia and acidosis, and involve haematology and anaesthesia early.`,
        },
        {
          title: 'Neuropathic (Charcot) arthropathy',
          content: `A neuropathic joint is a progressive, destructive arthropathy in a joint that has lost protective pain and proprioceptive sensation. The causes and typical sites are:

| Cause | Typical joints |
| --- | --- |
| Diabetes mellitus (commonest today) | Midfoot (tarsometatarsal), ankle |
| Leprosy | Foot, ankle, hand |
| Tabes dorsalis (tertiary syphilis) | Knee, hip |
| Syringomyelia | Shoulder, elbow, wrist |
| Spinal cord injury, spina bifida | Lower limb joints |
| Alcoholic and other neuropathies, congenital insensitivity to pain | Foot |

Leprosy and diabetes are both relevant in Nigeria. The acute Charcot foot presents as a warm, red, swollen foot, often painless or only mildly painful, in a patient with neuropathy, and it is frequently misdiagnosed as cellulitis, gout or deep vein thrombosis. Radiographs may initially be normal; MRI shows marrow oedema. The Eichenholtz stages are development (fragmentation), coalescence and reconstruction (consolidation).

Treatment in the active stage is **offloading and immobilisation**, classically in a total contact cast, until the temperature difference between the feet settles and swelling resolves, followed by protective footwear. Surgery is reserved for unstable deformity, recurrent ulceration over bony prominences and infection, and consists of exostectomy, realignment arthrodesis or, for uncontrolled infection, amputation. Infection in a Charcot foot (osteomyelitis beneath an ulcer) must be distinguished from the inflammatory phase.`,
        },
      ],
    },
    {
      title: 'Principles of joint operations',
      content: `Every house officer and junior resident will assist at, and the resident will perform, joint aspiration and washout. Knowledge of the other operations in this section is needed for examinations and for counselling patients.`,
      subsections: [
        {
          title: 'Aspiration of the knee',
          content: `1. Explain the procedure and obtain consent; check clotting status if relevant.
2. Lie the patient supine with the knee extended and the quadriceps relaxed.
3. Identify the superolateral (or superomedial) corner of the patella; the lateral suprapatellar approach is commonly used.
4. Prepare the skin widely with an antiseptic and use sterile gloves and a no-touch technique; avoid infected or cellulitic skin.
5. Infiltrate local anaesthetic into the skin and subcutaneous tissue.
6. Insert a 19 or 21 gauge needle (or larger for thick pus) just beneath the superolateral border of the patella, directed medially and slightly posteriorly into the patellofemoral space, aspirating as you advance.
7. Aspirate as much fluid as possible, gently compressing the suprapatellar pouch.
8. Note the volume and appearance and distribute the fluid into the correct containers.
9. Apply a sterile dressing and document the procedure.

The hip, shoulder and smaller joints are best aspirated under ultrasound or image guidance. Never inject corticosteroid into a joint until infection has been excluded.`,
        },
        {
          title: 'Arthrotomy and washout',
          content: `Open arthrotomy is the standard for the infected hip, and for any joint where arthroscopy is unavailable or has failed.

- **Hip**: an anterior (Smith-Petersen interval) or anterolateral approach is used; the capsule is incised (often with a small window of capsule excised to allow continued drainage), pus is evacuated and sent for culture, and the joint is irrigated with several litres of saline. Avoid stripping the femoral neck, which carries the retinacular vessels. Some surgeons drill the femoral neck metaphysis if osteomyelitis is suspected. A drain may be left.
- **Knee**: medial or lateral parapatellar arthrotomy, or arthroscopic washout, which allows thorough irrigation, synovectomy of loculated areas and earlier rehabilitation.
- **Shoulder**: deltopectoral approach or arthroscopy.

The wound is closed loosely over a drain or, if heavily contaminated, left partly open. Repeat washout is planned if the patient does not improve within 24–48 hours. Postoperatively, splint for comfort briefly, then begin movement.`,
        },
        {
          title: 'Synovectomy, osteotomy and arthrodesis',
          content: `- **Synovectomy** removes diseased synovium (rheumatoid, haemophilic, tuberculous, pigmented villonodular synovitis). It may be open, arthroscopic, chemical or radioactive.
- **Osteotomy** cuts and realigns bone to redistribute load across a joint. Its success depends on a well-preserved compartment and good range of movement.
- **Arthrodesis** fuses a joint permanently, relieving pain at the cost of movement. It is durable and suitable for young manual workers and for infected or neuropathic joints. Positions of function are agreed in principle: the knee in about 10–15 degrees of flexion, the ankle in neutral dorsiflexion with slight valgus, the hip in about 20–30 degrees of flexion with neutral to slight adduction and slight external rotation, the wrist in slight dorsiflexion. Hip and knee arthrodesis increase stress on adjacent joints and the spine and are now used rarely.`,
        },
        {
          title: 'Arthroplasty and excision arthroplasty',
          content: `**Replacement arthroplasty** resurfaces or replaces the joint with metal, polyethylene or ceramic components fixed with bone cement or by bone ingrowth. Principles: careful patient selection; optimisation of comorbidities, anaemia, diabetes and skin; laminar flow or ultraclean theatre where possible, prophylactic antibiotics within 60 minutes before incision, limited theatre traffic, and meticulous technique; thromboprophylaxis; and early mobilisation.

**Excision arthroplasty** removes the joint surfaces and allows a fibrous pseudarthrosis to form. The Girdlestone procedure of the hip (excision of femoral head and neck) is a salvage operation for uncontrollable infection or failed arthroplasty; it gives a stable enough, painless but short and weak hip. Excision arthroplasty is also used in some small joints (for example the Keller operation for hallux rigidus, now uncommon).`,
        },
      ],
    },
    {
      title: 'Complications, sequelae and prognosis',
      content: `The outcome of arthritis of surgical importance depends above all on the cause, the speed of diagnosis and the adequacy of initial treatment.`,
      subsections: [
        {
          title: 'Complications of septic arthritis',
          content: `| Complication | Mechanism | Prevention and management |
| --- | --- | --- |
| Sepsis and death | Bacteraemia, polyarticular infection, comorbidity | Early resuscitation, antibiotics, source control |
| Chondrolysis and secondary OA | Enzymatic cartilage destruction | Early drainage; later arthroplasty or arthrodesis |
| Avascular necrosis of femoral head | Raised intracapsular pressure on retinacular vessels | Urgent hip arthrotomy |
| Pathological dislocation of the hip | Capsular distension, head and neck destruction (infants) | Early drainage, splintage in abduction; late reconstruction |
| Physeal damage | Infection crossing the growth plate in infants | Early treatment; later limb length equalisation or deformity correction |
| Chronic osteomyelitis | Contiguous spread | Debridement, prolonged antibiotics |
| Fibrous or bony ankylosis | Healing after destruction | Early movement; splint in a position of function if ankylosis is inevitable |
| Recurrence | Inadequate drainage or antibiotics, retained sequestrum | Repeat washout, look for osteomyelitis |

The Choi and Hunka classifications describe the spectrum of hip sequelae after neonatal and infantile infection, from a normal or mildly abnormal head to complete destruction of the head and neck with dislocation, and guide reconstruction. Children with sequelae need follow-up until skeletal maturity.`,
        },
        {
          title: 'Prognosis by condition',
          content: `- **Septic arthritis**: when drained within the first few days, most joints recover good function. Poor prognostic factors are delay of more than a few days, hip or shoulder involvement, infancy, old age, prior joint disease (especially RA), polyarticular infection, Staphylococcus aureus and Gram-negative organisms, and immunosuppression. Even with good treatment, a proportion of adults are left with reduced joint function.
- **Gonococcal arthritis**: generally excellent with prompt treatment.
- **Tuberculous arthritis**: synovial and early disease can heal with a useful range of movement; advanced disease heals with stiffness or ankylosis, and residual deformity may need surgery.
- **Osteoarthritis**: slowly progressive, with fluctuating symptoms; joint replacement gives excellent pain relief for the majority.
- **Rheumatoid arthritis**: outcome has improved greatly with early disease-modifying therapy; late presentation is associated with irreversible deformity and higher cardiovascular mortality.
- **Haemophilic arthropathy**: preventable by prophylactic factor replacement; in its absence, joint damage is progressive from childhood.`,
        },
      ],
    },
    {
      title: 'Special groups and resource-limited practice',
      content: `Many of the patients with arthritis of surgical importance in Nigeria present late, have limited means and are first seen in hospitals without MRI, arthroscopy or reliable microbiology. Good outcomes are still achievable if the core principles are applied.`,
      subsections: [
        {
          title: 'Children, the elderly and pregnancy',
          content: `- **Children**: always examine the hip in a limping child or a child with knee pain; septic arthritis must be drained urgently; use weight-based doses; follow up for growth disturbance; remember non-accidental injury, sickle cell disease and malignancy (leukaemia often presents with bone and joint pain).
- **The elderly**: signs of infection are muted; Gram-negative organisms and crystal arthritis are more common; polypharmacy limits NSAID and colchicine use; consider the risks of anaesthesia and thromboembolism in planning surgery.
- **Pregnancy**: gonococcal infection is more likely to disseminate; NSAIDs should be avoided particularly after about 20 weeks because of effects on fetal renal function and the ductus arteriosus; many antituberculous drugs (isoniazid, rifampicin, ethambutol and, per WHO, pyrazinamide) can be used, but streptomycin is contraindicated; imaging should minimise ionising radiation, with ultrasound and MRI preferred. Septic arthritis in pregnancy is treated by drainage and antibiotics as in any adult, choosing agents safe in pregnancy such as penicillins and cephalosporins.`,
        },
        {
          title: 'Late presentation and traditional treatment',
          content: `Patients often reach hospital after weeks of care from patent medicine vendors, herbalists or traditional bone setters. Common consequences are partially treated infection with negative cultures, skin scarification or incisions that introduce infection, tight splints causing compartment syndrome or pressure sores, and established deformity, dislocation and ankylosis. The approach is to take a careful history of previous treatment, to obtain tissue for culture and histology rather than relying on fluid alone, to look for coexisting osteomyelitis and sequestra, and to set realistic goals with the family. Community education about the urgency of the hot joint, and respectful engagement with traditional practitioners to encourage early referral, are part of surgical care.`,
        },
        {
          title: 'Adapting investigations and treatment',
          content: `- Clinical assessment, plain radiographs and **ultrasound** are available in most hospitals and are enough to diagnose and drain most septic joints. MRI is helpful but must never delay surgery.
- **Aspiration and Gram stain** are cheap and available everywhere; a simple cell count and visual inspection of fluid can guide early decisions.
- Inoculating synovial fluid into a **blood culture bottle** improves culture yield where an automated system exists.
- **GeneXpert** is widely available through the national tuberculosis programme and should be used for synovial tissue and pus in chronic monoarthritis.
- A polarising microscope may not be available; in a suspected crystal arthritis where crystals cannot be examined, the default is still to exclude infection.
- Empirical antibiotics should be guided by any available local antibiogram; avoid using a third-generation cephalosporin for every case, and send specimens before starting treatment.
- **Open arthrotomy** with a basic set of instruments, good light and copious saline is as effective as arthroscopy for drainage, and it is the correct operation for the hip.
- Where arthroplasty is not accessible or affordable, osteotomy, arthrodesis, excision arthroplasty and well-supervised non-operative care can still give good function.
- National health insurance coverage for implants and factor concentrates is limited; early social work and family counselling help the patient plan.`,
        },
      ],
    },
  ],

  keyPoints: [
    'A hot, swollen, painful joint is septic arthritis until proved otherwise; aspirate it before antibiotics whenever this does not cause dangerous delay.',
    'Staphylococcus aureus is the commonest cause of septic arthritis at all ages; think of gonococcus in young sexually active adults, Salmonella in sickle cell disease and Gram-negatives in the elderly.',
    'No synovial fluid cell count, negative Gram stain or presence of crystals excludes septic arthritis; gout and infection can coexist.',
    'Septic arthritis of the hip needs urgent surgical decompression because raised intracapsular pressure threatens the blood supply of the femoral head.',
    'The Kocher criteria (non-weight-bearing, fever over 38.5 °C, ESR over 40 mm/h, WBC over 12,000) help separate septic arthritis from transient synovitis; CRP over 20 mg/L adds value, and clinical judgement overrides any score.',
    'Neonatal septic arthritis is often multifocal with few systemic signs; pseudoparalysis of a limb demands same-day ultrasound and aspiration.',
    'Disseminated gonococcal infection causes migratory polyarthralgia, tenosynovitis and pustular skin lesions; swab mucosal sites and treat with ceftriaxone.',
    'Tuberculous arthritis is chronic, monoarticular and diagnosed by synovial biopsy with histology, culture and GeneXpert; chemotherapy is the main treatment and surgery supports it.',
    'The Phemister triad (juxta-articular osteoporosis, peripheral erosions, gradual joint space narrowing) characterises tuberculous arthritis.',
    'Gout crystals are needle-shaped and negatively birefringent; CPPD crystals are rhomboid and weakly positively birefringent, with chondrocalcinosis on radiographs.',
    'Osteoarthritis is managed first with education, exercise and weight loss; arthroscopic washout is not indicated for degenerative knee OA, and arthroplasty is for end-stage disease.',
    'In rheumatoid arthritis, assess the cervical spine before anaesthesia, continue conventional DMARDs and withhold biologics around elective arthroplasty.',
    'Haemophilic joint surgery is never undertaken without secured factor replacement and a haemophilia team.',
    'An acute Charcot foot is a warm, swollen, often painless foot in a patient with neuropathy; it is treated by offloading in a total contact cast.',
  ],

  examTips: [
    'In a short case of a swollen knee, always present the differential of monoarthritis and say that you would aspirate the joint and send fluid for Gram stain, culture, cell count and crystals.',
    'Examiners commonly ask which joints have an intracapsular metaphysis (hip, shoulder, elbow, ankle) and why this matters for spread of osteomyelitis into the joint.',
    'Know the Kocher criteria and their approximate probabilities by heart, and be ready to explain their limitations in validation studies.',
    'Be able to draw and label the blood supply of the femoral head in a child and explain avascular necrosis after septic arthritis of the hip.',
    'For tuberculous arthritis, quote the Phemister triad, the role of synovial biopsy with GeneXpert, the drug regimen and the indications for surgery.',
    'Distinguish gout from pseudogout using a table: crystal, shape, birefringence, typical patient, typical joint and radiographic sign.',
    'In an OA viva, give the Kellgren–Lawrence grades and a stepped management plan that starts with exercise and weight loss, not with surgery.',
    'For a rheumatoid patient booked for surgery, mention flexion–extension cervical spine radiographs and perioperative DMARD and biologic management.',
  ],

  clinicalPearls: [
    'A child with "knee pain" and a normal knee has a hip problem until proved otherwise; the obturator nerve refers hip pain to the knee.',
    'In a rheumatoid patient, one joint that is far more painful than the rest is infected until aspiration says otherwise.',
    'Inoculating synovial fluid into a blood culture bottle at the bedside improves the culture yield, especially when antibiotics have already been given.',
    'Never aspirate a joint through cellulitic skin when another approach is possible; you may seed a sterile joint.',
    'Serum urate is often normal during an acute gout attack; a normal level does not exclude gout and a high level does not exclude infection.',
    'A sickle cell patient whose "bone crisis" localises to one joint and does not settle in 24–48 hours needs ultrasound and aspiration for infection.',
    'In disseminated gonococcal infection the joint culture is often negative; the urethral, cervical, rectal and pharyngeal tests give the diagnosis.',
    'A painful prosthetic joint should be aspirated before any antibiotic is given; antibiotics first can make diagnosis of implant infection impossible.',
    'An ankylosing spondylitis patient with new neck pain after a minor fall has an unstable fracture until CT or MRI proves otherwise.',
  ],

  commonMistakes: [
    'Starting oral antibiotics for a hot joint "to see if it settles" without aspiration, which masks the diagnosis and allows cartilage destruction.',
    'Treating septic arthritis of the hip with antibiotics alone instead of urgent arthrotomy.',
    'Accepting a negative Gram stain, a cell count under 50,000 or the presence of urate crystals as proof that a joint is not infected.',
    'Examining only the knee in a limping child and missing septic arthritis or a slipped epiphysis of the hip.',
    'Injecting corticosteroid into a joint before infection has been excluded.',
    'Labelling every painful bone or joint in sickle cell disease as a crisis and missing Salmonella or staphylococcal infection.',
    'Diagnosing tuberculous arthritis on clinical grounds alone without tissue, missing drug resistance, fungal infection or tumour.',
    'Offering arthroscopic washout for degenerative knee osteoarthritis without mechanical locking.',
    'Stopping a rheumatoid patient\'s usual corticosteroid abruptly before surgery or anaesthetising without assessing the cervical spine.',
    'Aspirating or operating on a haemophilic joint without factor replacement cover.',
  ],

  references: [
    'Williams NS, O\'Connell PR, McCaskie AW, editors. Bailey & Love\'s Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018.',
    'Blom A, Warwick D, Whitehouse MR, editors. Apley and Solomon\'s System of Orthopaedics and Trauma. 10th ed. Boca Raton: CRC Press; 2018.',
    'Mathews CJ, Weston VC, Jones A, Field M, Coakley G. Bacterial septic arthritis in adults. Lancet. 2010;375(9717):846–855.',
    'Margaretten ME, Kohlwes J, Moore D, Bent S. Does this adult patient have septic arthritis? JAMA. 2007;297(13):1478–1488.',
    'Coakley G, Mathews C, Field M, et al. BSR & BHPR, BOA, RCGP and BSAC guidelines for management of the hot swollen joint in adults. Rheumatology (Oxford). 2006;45(8):1039–1041.',
    'Kocher MS, Zurakowski D, Kasser JR. Differentiating between septic arthritis and transient synovitis of the hip in children: an evidence-based clinical prediction algorithm. J Bone Joint Surg Am. 1999;81(12):1662–1670.',
    'Caird MS, Flynn JM, Leung YL, Millman JE, D\'Italia JG, Dormans JP. Factors distinguishing septic arthritis from transient synovitis of the hip in children: a prospective study. J Bone Joint Surg Am. 2006;88(6):1251–1257.',
    'Peltola H, Pääkkönen M, Kallio P, Kallio MJ; OM-SA Study Group. Prospective, randomized trial of 10 days versus 30 days of antimicrobial treatment, including a short-term course of parenteral therapy, for childhood septic arthritis. Clin Infect Dis. 2009;48(9):1201–1210.',
    'Gjika E, Beaulieu JY, Vakalopoulos K, et al. Two weeks versus four weeks of antibiotic therapy after surgical drainage for native joint bacterial arthritis: a prospective, randomised, non-inferiority trial. Ann Rheum Dis. 2019;78(8):1114–1121.',
    'Parvizi J, Tan TL, Goswami K, et al. The 2018 definition of periprosthetic hip and knee infection: an evidence-based and validated criteria. J Arthroplasty. 2018;33(5):1309–1314.',
    'Centers for Disease Control and Prevention. Sexually Transmitted Infections Treatment Guidelines, 2021. MMWR Recomm Rep. 2021;70(4):1–187.',
    'World Health Organization. WHO consolidated guidelines on tuberculosis. Module 4: treatment. Geneva: WHO; 2022.',
    'Tuli SM. Tuberculosis of the Skeletal System: Bones, Joints, Spine and Bursal Sheaths. New Delhi: Jaypee Brothers Medical Publishers.',
    'FitzGerald JD, Dalbeth N, Mikuls T, et al. 2020 American College of Rheumatology Guideline for the Management of Gout. Arthritis Care Res (Hoboken). 2020;72(6):744–760.',
    'National Institute for Health and Care Excellence. Osteoarthritis in over 16s: diagnosis and management (NICE guideline NG226). London: NICE; 2022.',
    'Kellgren JH, Lawrence JS. Radiological assessment of osteo-arthrosis. Ann Rheum Dis. 1957;16(4):494–502.',
    'Aletaha D, Neogi T, Silman AJ, et al. 2010 Rheumatoid arthritis classification criteria: an American College of Rheumatology/European League Against Rheumatism collaborative initiative. Arthritis Rheum. 2010;62(9):2569–2581.',
    'Goodman SM, Springer BD, Chen AF, et al. 2022 American College of Rheumatology/American Association of Hip and Knee Surgeons Guideline for the Perioperative Management of Antirheumatic Medication in Patients With Rheumatic Diseases Undergoing Elective Total Hip or Total Knee Arthroplasty. Arthritis Care Res (Hoboken). 2022;74(9):1399–1408.',
    'Howard J, Malfroy M, Llewelyn C, et al. The Transfusion Alternatives Preoperatively in Sickle Cell Disease (TAPS) study: a randomised, controlled, multicentre clinical trial. Lancet. 2013;381(9870):930–938.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: 'A 34-year-old woman presents with a 36-hour history of a hot, swollen, very painful right knee. Temperature is 38.4 °C. She resists any passive movement of the knee. She has no previous joint problems. What is the most appropriate next step?',
      options: [
        'Start oral flucloxacillin and review in 48 hours',
        'Request MRI of the knee before any intervention',
        'Aspirate the knee and send fluid for Gram stain, culture, cell count and crystals, then start intravenous antibiotics',
        'Inject intra-articular corticosteroid for a presumed inflammatory flare',
        'Measure serum urate and treat as gout if it is raised',
      ],
      correctAnswer: 2,
      explanation: 'An acute hot monoarthritis with fever and severe restriction of movement is septic arthritis until proved otherwise. Aspiration before antibiotics gives the diagnosis and organism, and IV antibiotics follow immediately. Oral antibiotics without aspiration mask the diagnosis while cartilage is destroyed. MRI is not needed first and would delay treatment. Steroid injection into a possibly infected joint is dangerous. Serum urate is unreliable during an attack and a high level does not exclude infection.',
    },
    {
      id: 'q2',
      question: 'A 4-year-old boy has a 2-day history of a limp and right hip pain. He refuses to bear weight. Temperature is 39.0 °C, white cell count 15,000 per cubic mm and ESR 55 mm/h. Ultrasound shows a right hip effusion. What is the best management?',
      options: [
        'Urgent aspiration and arthrotomy of the hip with intravenous antibiotics',
        'Bed rest and NSAIDs for transient synovitis, with review in a week',
        'Oral antibiotics and outpatient review',
        'Skin traction alone and repeat ultrasound in 48 hours',
        'MRI of the pelvis and decide after the result',
      ],
      correctAnswer: 0,
      explanation: 'All four Kocher predictors are present (non-weight-bearing, fever over 38.5 °C, ESR over 40 mm/h, WBC over 12,000), giving a very high probability of septic arthritis. The hip must be decompressed urgently to protect the femoral head blood supply, with IV antibiotics after aspiration. Treating as transient synovitis or with traction alone risks avascular necrosis and joint destruction. Oral antibiotics are inadequate. MRI may help detect osteomyelitis but must not delay drainage.',
    },
    {
      id: 'q3',
      question: 'Synovial fluid aspirated from the knee of a 68-year-old man is cloudy with a white cell count of 32,000 per cubic mm, 85% neutrophils. Polarised microscopy shows needle-shaped, strongly negatively birefringent crystals. The Gram stain is negative. Culture is pending. Which statement is most accurate?',
      options: [
        'Infection is excluded because crystals have been found',
        'Infection is excluded because the cell count is under 50,000',
        'The crystals are calcium pyrophosphate and the diagnosis is pseudogout',
        'The negative Gram stain rules out a bacterial cause',
        'Gout is confirmed, but infection cannot be excluded until culture is negative',
      ],
      correctAnswer: 4,
      explanation: 'Needle-shaped negatively birefringent crystals are monosodium urate, confirming gout. However, gout and septic arthritis can coexist, no cell count threshold excludes infection, and the Gram stain is positive in only about half of culture-proven cases. Therefore infection cannot be excluded until culture is negative and the clinical course is consistent. Calcium pyrophosphate crystals are rhomboid and weakly positively birefringent, so pseudogout is incorrect.',
    },
    {
      id: 'q4',
      question: 'A 10-day-old preterm neonate, previously treated with an umbilical venous catheter, is irritable and feeding poorly. The left leg lies still in flexion, abduction and external rotation and he cries during nappy changes. Temperature is 37.6 °C. What is the most likely diagnosis?',
      options: [
        'Developmental dysplasia of the hip',
        'Septic arthritis of the left hip',
        'Birth fracture of the femoral shaft',
        'Transient synovitis of the hip',
        'Erb palsy',
      ],
      correctAnswer: 1,
      explanation: 'Pseudoparalysis of a limb held in the position of maximal capsular volume, with irritability and risk factors such as prematurity and umbilical catheterisation, is classic neonatal septic arthritis of the hip; fever is often minimal. Developmental dysplasia is painless. A birth fracture would present soon after delivery with local swelling and crepitus. Transient synovitis occurs in older children of 3–10 years. Erb palsy affects the upper limb.',
    },
    {
      id: 'q5',
      question: 'A 22-year-old woman has 4 days of fever, migratory pains in the wrists, knees and ankles, painful swelling along the dorsal tendons of the right wrist and a few painless pustules on an erythematous base on her forearms. Knee aspirate culture is negative. Which investigation is most likely to confirm the diagnosis?',
      options: [
        'Rheumatoid factor and anti-CCP antibodies',
        'Antistreptolysin O titre',
        'Serum urate',
        'Nucleic acid amplification tests from cervix, rectum and pharynx',
        'Antinuclear antibody',
      ],
      correctAnswer: 3,
      explanation: 'Migratory polyarthralgia, tenosynovitis and pustular skin lesions in a young sexually active woman are typical of disseminated gonococcal infection. Joint cultures are often negative, while mucosal NAAT or culture gives a much higher yield. Rheumatoid serology and antinuclear antibody would test for autoimmune arthritis, which does not explain the pustules and tenosynovitis. ASO suggests post-streptococcal arthritis. Gout is very unlikely in a young woman with this picture.',
    },
    {
      id: 'q6',
      question: 'A 9-year-old boy with HbSS disease presents with fever and severe pain and swelling of the right knee for 3 days. Other sites of crisis pain have settled with analgesia and fluids but the knee is worse. CRP is markedly raised and ultrasound shows a large effusion. Which organisms must empirical antibiotic therapy cover after aspiration?',
      options: [
        'Salmonella species and Staphylococcus aureus',
        'Neisseria gonorrhoeae and Chlamydia trachomatis',
        'Mycobacterium tuberculosis only',
        'Anaerobes and Pasteurella multocida',
        'Coagulase-negative staphylococci and Cutibacterium',
      ],
      correctAnswer: 0,
      explanation: 'A single site that worsens while crisis pain settles elsewhere, with fever, high CRP and an effusion, suggests septic arthritis in sickle cell disease. Salmonella and Staphylococcus aureus are the key organisms, so a third-generation cephalosporin is commonly used. Gonococcus and chlamydia relate to sexually active adults. Tuberculosis is chronic, not a 3-day illness. Pasteurella follows animal bites, and coagulase-negative staphylococci and Cutibacterium are typical of prosthetic joint infection.',
    },
    {
      id: 'q7',
      question: 'A 7-year-old girl has had a painful, swollen left knee for 4 months with an evening fever and weight loss. The knee is warm, boggy and has marked quadriceps wasting. Radiographs show juxta-articular osteoporosis and marginal erosions with a well-preserved joint space. What is the most appropriate diagnostic investigation?',
      options: [
        'Serum rheumatoid factor',
        'Repeat radiographs in 6 weeks',
        'Synovial biopsy for histology, mycobacterial culture and GeneXpert',
        'Serum urate',
        'Antistreptolysin O titre',
      ],
      correctAnswer: 2,
      explanation: 'Chronic monoarthritis with constitutional symptoms, a boggy synovium, muscle wasting and the Phemister features (juxta-articular osteoporosis, peripheral erosions, preserved joint space) strongly suggest tuberculous arthritis. Diagnosis requires tissue: synovial biopsy for histology, culture and GeneXpert, which also detects rifampicin resistance. Rheumatoid factor is usually negative in juvenile arthritis and would not establish tuberculosis. Waiting for repeat films delays treatment. Urate and ASO do not address the likely diagnosis.',
    },
    {
      id: 'q8',
      question: 'A 40-year-old man is confirmed to have drug-susceptible tuberculous arthritis of the right hip with early arthritis on radiographs and no abscess. What is the principal treatment?',
      options: [
        'Immediate total hip arthroplasty',
        'Girdlestone excision arthroplasty',
        'Hip arthrodesis',
        'Arthroscopic synovectomy alone without drugs',
        'Multidrug antituberculous chemotherapy with rest then mobilisation of the joint',
      ],
      correctAnswer: 4,
      explanation: 'Antituberculous chemotherapy (2 months of isoniazid, rifampicin, pyrazinamide and ethambutol, then isoniazid and rifampicin, often extended for bone and joint disease) is the main treatment, with rest followed by mobilisation to preserve movement in early disease. Surgery supports chemotherapy for non-response, abscess, sinus or deformity. Arthroplasty during active disease is inappropriate at this stage. Girdlestone and arthrodesis are for destroyed joints. Synovectomy alone without drugs will not cure tuberculosis.',
    },
    {
      id: 'q9',
      question: 'Which radiographic feature best distinguishes early tuberculous arthritis from acute pyogenic arthritis of the same joint?',
      options: [
        'Soft tissue swelling',
        'Preservation of the joint space for a relatively long time despite bone erosions',
        'Subchondral sclerosis with large osteophytes',
        'Chondrocalcinosis of the menisci',
        'Periosteal reaction along the diaphysis',
      ],
      correctAnswer: 1,
      explanation: 'Mycobacteria lack proteolytic enzymes, so cartilage is destroyed slowly and the joint space is preserved for longer, while juxta-articular osteoporosis and peripheral erosions appear; this is part of the Phemister triad. Pyogenic infection narrows the joint space early. Soft tissue swelling occurs in both. Sclerosis with osteophytes is osteoarthritis. Chondrocalcinosis indicates calcium pyrophosphate deposition. Diaphyseal periosteal reaction suggests osteomyelitis or other bone pathology rather than distinguishing these arthritides.',
    },
    {
      id: 'q10',
      question: 'A 58-year-old obese woman has bilateral knee pain worse on walking and relieved by rest, with morning stiffness of 15 minutes. Weight-bearing radiographs show definite osteophytes and moderate medial joint space narrowing. She has had no treatment. What is the best initial management?',
      options: [
        'Total knee arthroplasty',
        'Arthroscopic washout and debridement',
        'Intra-articular hyaluronan injections',
        'Education, quadriceps strengthening exercise, weight loss and topical NSAID',
        'High tibial osteotomy',
      ],
      correctAnswer: 3,
      explanation: 'Core treatment for osteoarthritis is education, exercise (especially quadriceps strengthening) and weight loss, with topical NSAIDs as first-line pharmacological therapy. Arthroplasty is for end-stage disease that has failed adequate non-operative care. Arthroscopic washout has no lasting benefit in degenerative knee OA without mechanical locking. Hyaluronan injections are not recommended by NICE. Osteotomy is an option for younger, active patients with unicompartmental disease after conservative care fails, not first-line here.',
    },
    {
      id: 'q11',
      question: 'A 62-year-old man has longstanding rheumatoid arthritis and is booked for elective total knee arthroplasty under general anaesthesia. He takes methotrexate weekly and a biologic injection every 2 weeks. Which preoperative step is most important for anaesthetic safety?',
      options: [
        'Stopping methotrexate 4 weeks before surgery',
        'Flexion and extension lateral radiographs of the cervical spine',
        'Echocardiography in all patients with RA',
        'Measuring rheumatoid factor titre',
        'Stopping any corticosteroid the day before surgery',
      ],
      correctAnswer: 1,
      explanation: 'Atlantoaxial and subaxial instability in long-standing RA can cause cord compression during neck manipulation at intubation; flexion and extension cervical radiographs identify it and allow the anaesthetist to plan. Current ACR/AAHKS guidance advises continuing methotrexate, withholding the biologic and timing surgery at the end of the dosing interval. Routine echocardiography is not required. Rheumatoid factor titre does not alter anaesthetic risk. Abruptly stopping corticosteroid risks adrenal crisis.',
    },
    {
      id: 'q12',
      question: 'A 55-year-old woman with rheumatoid arthritis suddenly cannot extend her ring and little fingers at the MCP joints. The ulnar head is prominent dorsally and the wrist shows synovitis. Passive finger movement is full. What is the most likely cause?',
      options: [
        'Posterior interosseous nerve palsy',
        'Volar subluxation of the MCP joints',
        'Ulnar nerve compression at Guyon canal',
        'Trigger finger from flexor tenosynovitis',
        'Attritional rupture of the ulnar-sided extensor tendons over the distal ulna',
      ],
      correctAnswer: 4,
      explanation: 'In caput ulnae syndrome the dorsally prominent, eroded ulnar head abrades the extensor tendons, rupturing them sequentially from the ulnar side (the Vaughan-Jackson lesion). Passive movement is full and the tenodesis effect is lost. Posterior interosseous nerve compression by elbow synovitis can mimic this, but the tenodesis test is preserved and the clinical setting points to the ulnar head. MCP subluxation would limit passive extension. Ulnar nerve compression affects intrinsics and sensation. Trigger finger affects flexion.',
    },
    {
      id: 'q13',
      question: 'A 48-year-old man develops a red, hot, swollen first metatarsophalangeal joint on the second day after a hernia repair. He takes bendroflumethiazide for hypertension. What is the most likely diagnosis?',
      options: [
        'Acute gout',
        'Pseudogout',
        'Charcot arthropathy',
        'Septic arthritis from the hernia wound',
        'Reactive arthritis',
      ],
      correctAnswer: 0,
      explanation: 'Acute gout is classically triggered by surgery, dehydration and fasting, and thiazide diuretics raise urate; the first MTP joint is the commonest site. Pseudogout typically affects the knee or wrist in the elderly. Charcot arthropathy occurs in a neuropathic foot and is usually not acutely painful. Haematogenous septic arthritis of the first MTP joint after a clean hernia repair is uncommon, though aspiration is reasonable if the diagnosis is doubtful. Reactive arthritis follows gut or genital infection.',
    },
    {
      id: 'q14',
      question: 'A 76-year-old woman has an acute painful swollen right knee. Radiographs show linear calcification of both menisci. Aspirate is cloudy and Gram stain negative. Which crystal finding would confirm the most likely diagnosis?',
      options: [
        'Needle-shaped strongly negatively birefringent crystals',
        'Cholesterol plate crystals',
        'Calcium oxalate bipyramidal crystals',
        'Rhomboid weakly positively birefringent crystals',
        'Maltese cross crystals of lipid droplets',
      ],
      correctAnswer: 3,
      explanation: 'Chondrocalcinosis of the menisci in an elderly woman with acute knee arthritis suggests calcium pyrophosphate deposition (pseudogout), confirmed by rhomboid weakly positively birefringent crystals. Needle-shaped negatively birefringent crystals are urate, which would indicate gout. Cholesterol crystals appear in chronic effusions such as rheumatoid. Calcium oxalate crystals occur mainly in renal failure. Maltese cross lipid droplets may be seen after intra-articular fracture. Infection must still be excluded by culture.',
    },
    {
      id: 'q15',
      question: 'A 70-year-old man had a total knee arthroplasty 3 years ago. Over 6 months the knee has become increasingly painful with a small sinus discharging at the lateral wound. The implant appears loose on radiographs. Which strategy is most appropriate?',
      options: [
        'Long-term oral antibiotics without surgery',
        'Arthroscopic washout with implant retention',
        'Staged revision arthroplasty after removal of the infected implant',
        'Open debridement, antibiotics and implant retention',
        'Intra-articular steroid injection',
      ],
      correctAnswer: 2,
      explanation: 'A sinus communicating with the prosthesis is a major criterion and confirms prosthetic joint infection. This is a late chronic infection with a loose implant and mature biofilm, so the implant must be removed; one- or two-stage revision is required, and two-stage is the traditional standard when a sinus is present. DAIR suits early postoperative or acute haematogenous infection with a stable implant. Arthroscopic washout and antibiotics alone cannot eradicate biofilm. Steroid injection is contraindicated.',
    },
    {
      id: 'q16',
      question: 'A 14-year-old boy with severe haemophilia A presents 2 hours after noticing tingling and then pain and swelling of the right knee, which he holds flexed. There is no trauma and no fever. What is the most important immediate treatment?',
      options: [
        'Urgent arthroscopic washout',
        'Immediate aspiration without factor cover',
        'Ibuprofen and rest',
        'Intravenous flucloxacillin',
        'Intravenous factor VIII replacement with rest, ice, compression and elevation',
      ],
      correctAnswer: 4,
      explanation: 'An acute haemarthrosis in severe haemophilia A is treated by immediate factor VIII replacement, with rest, ice, compression, elevation, non-NSAID analgesia and later physiotherapy. Aspiration or surgery without factor cover risks severe bleeding; aspiration is reserved for tense effusions or suspected infection under cover. Ibuprofen impairs platelet function and should be avoided. Antibiotics are not indicated without features of infection, which this afebrile boy with a typical bleed lacks.',
    },
    {
      id: 'q17',
      question: 'A 52-year-old man with long-standing diabetes and peripheral neuropathy presents with a warm, red, swollen right midfoot that is only mildly uncomfortable. There is no ulcer and the skin is intact. The foot is 3 °C warmer than the left. Radiographs are normal. What is the most appropriate management?',
      options: [
        'Offloading in a total contact cast with MRI to confirm the diagnosis',
        'Intravenous antibiotics for cellulitis',
        'Colchicine for gout',
        'Immediate midfoot arthrodesis',
        'Below-knee amputation',
      ],
      correctAnswer: 0,
      explanation: 'A warm, swollen, relatively painless midfoot in a neuropathic diabetic patient with intact skin is acute Charcot arthropathy until proved otherwise; early radiographs are often normal and MRI shows marrow oedema. Treatment is offloading and immobilisation, classically in a total contact cast, until temperature and swelling settle. Antibiotics for presumed cellulitis or colchicine for gout treat a wrong diagnosis while the foot collapses. Arthrodesis is for unstable deformity later. Amputation is not indicated.',
    },
    {
      id: 'q18',
      question: 'A 19-year-old man with HbSS disease has progressive right groin pain for a year. Radiographs show subchondral collapse of the femoral head with a crescent sign and a preserved joint space. What is the most likely diagnosis?',
      options: [
        'Tuberculous arthritis of the hip',
        'Transient synovitis',
        'Avascular necrosis of the femoral head',
        'Slipped capital femoral epiphysis',
        'Primary osteoarthritis',
      ],
      correctAnswer: 2,
      explanation: 'Sickle cell disease commonly causes avascular necrosis of the femoral head in adolescents and young adults. The crescent sign represents subchondral fracture and collapse, with the joint space preserved until late. Tuberculous arthritis causes osteoporosis and marginal erosions with constitutional symptoms. Transient synovitis is a short self-limiting illness in young children. Slipped epiphysis occurs before physeal closure and shows displacement of the epiphysis. Primary OA in a 19-year-old would be unusual and lacks a crescent sign.',
    },
    {
      id: 'q19',
      question: 'A 30-year-old man with ankylosing spondylitis falls from a standing height and complains of new neck pain. He is neurologically intact. Plain cervical radiographs show a fused spine without an obvious fracture. What is the most appropriate next step?',
      options: [
        'Discharge with analgesia because the radiographs are normal',
        'Immobilise the spine in its usual posture and obtain CT, with MRI if needed',
        'Apply a rigid collar forcing the neck into a neutral position',
        'Begin neck physiotherapy for muscle strain',
        'Repeat plain radiographs in 2 weeks',
      ],
      correctAnswer: 1,
      explanation: 'The fused spine in ankylosing spondylitis fractures after minor trauma; fractures are unstable, often invisible on plain films and associated with neurological injury. The patient should be immobilised in his usual, often kyphotic, posture and CT obtained, with MRI where needed. Forcing the neck into neutral in a standard collar can displace a fracture and injure the cord. Discharge, physiotherapy or delayed radiographs risk catastrophic neurological deterioration.',
    },
    {
      id: 'q20',
      question: 'A 3-year-old child has a 3-day history of limping on the right after a cold. He bears weight with a limp, temperature is 37.4 °C, white cell count 8,500 per cubic mm, ESR 15 mm/h and CRP 6 mg/L. Ultrasound shows a small hip effusion. What is the best management?',
      options: [
        'Urgent arthrotomy of the hip',
        'Empirical intravenous ceftriaxone for 3 weeks',
        'MRI under general anaesthesia',
        'Rest, analgesia and close review with a clear plan to reassess if he worsens',
        'Hip spica cast for 6 weeks',
      ],
      correctAnswer: 3,
      explanation: 'With no Kocher predictors and a normal CRP, transient synovitis is most likely; it is managed with rest, analgesia and close review, with re-examination and aspiration if fever, refusal to bear weight or rising markers develop. Arthrotomy is unwarranted without features of infection. Empirical antibiotics without aspiration would be wrong and could mask infection. MRI under anaesthesia is unnecessary for a well child. A spica cast has no role in transient synovitis.',
    },
    {
      id: 'q21',
      question: 'A 65-year-old woman with diabetes has septic arthritis of the knee confirmed by aspiration. Gram stain shows Gram-positive cocci in clusters. She has no MRSA risk factors and no penicillin allergy. After arthroscopic washout, which is the most appropriate empirical antibiotic?',
      options: [
        'Flucloxacillin 2 g intravenously every 6 hours',
        'Oral amoxicillin 500 mg three times daily',
        'Intravenous metronidazole 500 mg every 8 hours',
        'Oral ciprofloxacin 500 mg twice daily',
        'Intravenous gentamicin alone',
      ],
      correctAnswer: 0,
      explanation: 'Gram-positive cocci in clusters indicate staphylococci, most often Staphylococcus aureus; without MRSA risk or penicillin allergy, high-dose intravenous flucloxacillin is the standard empirical choice. Oral amoxicillin is inadequate in dose and route and is inactivated by staphylococcal penicillinase. Metronidazole covers only anaerobes. Ciprofloxacin has poor reliability against Staphylococcus aureus and is not first-line. Gentamicin alone is inadequate for staphylococcal joint infection and is nephrotoxic in a diabetic patient.',
    },
    {
      id: 'q22',
      question: 'Septic arthritis of the hip in a child can cause avascular necrosis of the femoral head even after the infection is cured. What is the main mechanism?',
      options: [
        'Direct bacterial invasion of the ligamentum teres artery',
        'Thrombosis of the profunda femoris artery',
        'Compression of intracapsular retinacular vessels by raised intra-articular pressure',
        'Toxic damage to the obturator nerve',
        'Embolism from infected cardiac valves',
      ],
      correctAnswer: 2,
      explanation: 'In children the femoral head is supplied mainly by retinacular branches of the medial circumflex femoral artery running inside the capsule along the neck. A tense effusion raises intracapsular pressure, compressing these vessels and causing ischaemic necrosis, which is why urgent decompression is required. The artery of the ligamentum teres contributes little. Profunda thrombosis, obturator nerve damage and septic emboli are not the usual mechanism.',
    },
    {
      id: 'q23',
      question: 'A 28-year-old farmer has end-stage post-infective arthritis of the right ankle with a painful, deformed, partially ankylosed joint. Infection has been quiescent for 2 years. He wants a durable solution that will allow heavy manual work. Which operation is most appropriate?',
      options: [
        'Total ankle arthroplasty',
        'Synovectomy',
        'Arthroscopic debridement',
        'Excision arthroplasty of the ankle',
        'Ankle arthrodesis in a functional position',
      ],
      correctAnswer: 4,
      explanation: 'Arthrodesis gives a durable, painless, stable ankle suitable for heavy manual work in a young patient; it is fused in neutral dorsiflexion with slight valgus. Total ankle replacement has limited longevity under heavy load, is less reliable after previous infection and is rarely available. Synovectomy and arthroscopic debridement do not address end-stage destruction. Excision arthroplasty of the ankle would leave an unstable, weight-bearing-incompetent joint and is reserved for salvage.',
    },
    {
      id: 'q24',
      question: 'A 3-year-old child with suspected septic arthritis of the knee has a thorough arthroscopic washout. Culture grows methicillin-sensitive Staphylococcus aureus. By the third day he is afebrile, walking and his CRP has fallen from 140 to 25 mg/L. What is the most appropriate antibiotic plan?',
      options: [
        'Continue intravenous antibiotics for 6 weeks',
        'Stop all antibiotics now',
        'Repeat washout and continue intravenous therapy for 4 weeks',
        'Switch to oral antistaphylococcal therapy to complete a short total course with clinical and CRP review',
        'Switch to oral antituberculous therapy',
      ],
      correctAnswer: 3,
      explanation: 'Randomised evidence in childhood septic arthritis supports a short IV course followed by oral therapy once the child improves and CRP falls, with total courses of about 10 days to 3 weeks for uncomplicated disease. Six weeks of IV therapy adds risk and cost without benefit. Stopping all antibiotics on day 3 is too early. Repeat washout is for failure to improve, which is not the case. Antituberculous therapy is not indicated for confirmed staphylococcal infection.',
    },
    {
      id: 'q25',
      question: 'A 60-year-old woman with rheumatoid arthritis on prednisolone 7.5 mg daily has had a stable flare of several joints. Her right shoulder has become much more painful and swollen than the other joints over 2 days and she feels unwell. What is the most appropriate step?',
      options: [
        'Increase prednisolone to 40 mg daily for a flare',
        'Aspirate the shoulder for Gram stain, culture and cell count',
        'Inject the shoulder with corticosteroid',
        'Arrange a shoulder radiograph and outpatient review',
        'Start a biologic agent',
      ],
      correctAnswer: 1,
      explanation: 'Septic arthritis in rheumatoid arthritis mimics a flare, and steroids blunt systemic signs. One joint that is disproportionately painful compared with the rest, with malaise, must be aspirated to exclude infection. Increasing steroids or injecting steroid into an infected joint would worsen the infection. A radiograph and outpatient review delay diagnosis. Starting a biologic increases infection risk and is wrong without excluding sepsis.',
    },
  ],
};

export default article;
