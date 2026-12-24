import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Burn Scar Reconstruction: Contractures, Hypertrophic Scars and Unstable Scars',
  overview: `Burn scar reconstruction is the surgery and rehabilitation of the late consequences of a burn: hypertrophic scars, contractures that limit movement or distort anatomy, unstable scars that break down repeatedly, and the aesthetic and psychological burden of a disfigured face, hand or body. It is the longest phase of burn care. The acute admission lasts weeks; the reconstructive phase often lasts years, and in a burned child it continues until growth is complete.

For the senior resident preparing for the fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria, burn reconstruction is examined as a test of judgement more than of technique. The candidate must explain why a scar contracts, distinguish a hypertrophic scar from a keloid, classify the contracture in front of them, decide when to operate and when to wait, choose between a graft, a local flap, an expanded flap and a free flap, plan the airway of a patient whose chin is fused to the chest, and organise the splinting and pressure therapy without which every release will recur. In our setting the candidate must also recognise the chronic unhealed or ulcerated burn scar as a precursor of Marjolin's ulcer, a squamous cell carcinoma that is still seen far too often in Nigerian practice because patients present late.

Three principles run through this lecture. First, the contracture is always larger than it looks: when it is released fully, the defect is far bigger than the visible band, and the reconstruction must provide enough tissue to resurface the whole of it. Second, the tissue brought in determines the long-term result: thin split-thickness grafts contract again, thicker grafts contract less, and flaps carrying their own blood supply and subcutaneous fat resist recurrence best. Third, surgery is only one part of a programme that also includes pressure, silicone, splinting, exercise, scar massage, sun protection and psychological support, and the patient and family must understand and commit to that programme before the first incision. The lecture moves from definitions and epidemiology through scar biology and classification, to assessment, timing, non-operative care, the operative toolbox, regional reconstruction from head to foot, unstable scars and malignancy, rehabilitation, complications, special groups, and the realities of practice in a resource-limited hospital.`,
  learningObjectives: [
    'Define hypertrophic scar, keloid, scar contracture and unstable scar, and explain the cellular and mechanical basis of burn scar contraction',
    'Classify burn scars and contractures using the Vancouver Scar Scale, POSAS, morphological and regional classifications, including the Kurtzman and Stern axillary classification',
    'Assess a patient for burn reconstruction, set priorities, and decide on the timing of surgery, recognising the indications for urgent early release',
    'Prescribe and supervise non-operative scar management: pressure garments, silicone, splinting, scar massage, intralesional corticosteroid and laser therapy',
    'Select and plan the appropriate reconstructive technique (Z-plasty and its variants, grafts, local and perforator flaps, tissue expansion, dermal substitutes and free flaps) for contractures in each anatomical region',
    'Plan the anaesthetic and airway management of a patient with severe post-burn neck contracture or microstomia',
    'Recognise, investigate and treat Marjolin\'s ulcer and other unstable burn scars',
    'Anticipate, prevent and manage complications of reconstruction, including recurrence, graft loss, expander failure and neurovascular stretch injury',
    'Adapt burn reconstruction to children, the elderly and pregnant women, and to practice in resource-limited settings in West Africa',
  ],
  sections: [
    {
      title: 'Definitions, Scope and Epidemiology',
      content: `Burn reconstruction covers every procedure performed after the acute wound has healed or been closed, with the purpose of restoring function, form and comfort. It is useful to define the conditions precisely, because the examiners will expect precise language and because the treatment of each differs.

- **Hypertrophic scar**: a raised, red, often itchy and tender scar that remains within the boundaries of the original wound, appears within weeks of healing, increases for some months, and tends to regress partially over one to two years.
- **Keloid**: a scar that grows beyond the boundaries of the original wound into normal surrounding skin, does not regress spontaneously, and recurs frequently after excision alone. Keloids are more common in people with darker skin and are a major concern in Nigerian patients.
- **Scar contracture**: shortening of a scar that pulls on adjacent structures, limiting the range of motion of a joint or distorting a free margin such as the eyelid, lip, nostril or ear. A contracture is a functional diagnosis: the scar itself may be flat.
- **Unstable scar**: a scar that breaks down repeatedly or never fully heals, usually because it is thin, adherent to bone or tendon, poorly vascularised, or under tension across a joint. Chronic instability is the soil in which Marjolin's ulcer grows.
- **Mature scar**: a scar that has become pale, flat, soft and pliable, with no further change in colour or thickness. Maturation commonly takes 12–18 months and may take longer in children and in darker skin.

The goals of reconstruction, in order of priority, are to preserve life and vital function (airway, vision, feeding), to restore the function of the hand and major joints, to prevent growth disturbance in children, to provide stable durable skin, and to improve appearance. These goals are not separate: a neck release that restores head extension also allows safe intubation and improves appearance, and a well-chosen facial graft restores both expression and self-esteem.`,
      subsections: [
        {
          title: 'Acute, Intermediate and Late Reconstruction',
          content: `It is helpful to think of reconstruction in three phases.

1. Acute reconstruction happens during the initial admission: early excision and grafting, sheet grafts on the face and hands, and immediate splinting in the position of function. Good acute care is the best prevention of late deformity.
2. Intermediate or urgent reconstruction happens in the first months after healing, for problems that cannot wait for scar maturation, such as an eyelid ectropion threatening the cornea or a neck contracture threatening the airway.
3. Late or elective reconstruction happens after the scar has matured, and includes most contracture releases, resurfacing of aesthetic units, scalp expansion and secondary revisions.

A patient may need procedures in all three phases, and the reconstructive plan should be written as a long-term programme rather than a single operation.`,
        },
        {
          title: 'The Reconstructive Ladder and Elevator',
          content: `The traditional reconstructive ladder runs from healing by secondary intention, through primary closure, skin grafts, local flaps and distant flaps, to free tissue transfer. In burn reconstruction the ladder is a useful checklist but a poor decision tool, because the simplest option is often the one most likely to recur. The concept of the reconstructive elevator asks the surgeon to choose the option that gives the best durable result for that patient, even if it is higher on the ladder. A thin split-thickness graft for a mentosternal neck contracture is simple but frequently recurs; a supraclavicular flap, an expanded flap or a free flap is more complex but more durable. The decision must still respect what the patient, the hospital and the rehabilitation service can sustain.`,
        },
        {
          title: 'Epidemiology and Burden',
          content: `The World Health Organization estimates that burns cause about 180,000 deaths every year worldwide, and that the great majority occur in low- and middle-income countries, particularly in Africa and South-East Asia. Deaths are only part of the burden: non-fatal burns are a leading cause of disability, disfigurement and lost schooling and work, and survivors of large burns in low-resource settings very often live with untreated contractures.

In Nigeria and across West Africa the pattern of injury shapes the pattern of reconstruction. Flame burns from kerosene and petrol (including adulterated kerosene, petrol stored at home and fuel tanker explosions), gas cylinder explosions, and scalds in young children from hot water, soup and pap are the common mechanisms. Patients with epilepsy who fall into open cooking fires sustain deep burns of the hands, face and feet. Many patients receive initial care at home, from traditional healers or in facilities without surgical capacity, and present weeks or months later with healed but severely contracted scars, or with chronic wounds that never closed. Delayed grafting allows prolonged healing by secondary intention, which is the strongest predictor of hypertrophic scarring and contracture.

The exact frequency of contracture after burns varies widely between reports because definitions, follow-up and access to rehabilitation differ. What is consistent in African series is that contractures are common, that the neck, axilla, elbow, hand, knee and foot are the usual sites, that many patients present after years of deformity, and that Marjolin's ulcer arising in neglected burn scars remains a recognised cause of squamous cell carcinoma in our hospitals. The candidate should be able to describe this pattern without quoting figures that cannot be verified.`,
        },
        {
          title: 'Risk Factors for Severe Scarring',
          content: `The risk of hypertrophic scarring and contracture rises with factors related to the burn, the patient and the treatment.

| Category | Risk factor |
| --- | --- |
| Burn | Deep dermal or full-thickness depth; large total body surface area |
| Burn | Burns across flexor surfaces, the neck, axilla and hands |
| Treatment | Healing time longer than about 2–3 weeks; delayed excision and grafting |
| Treatment | Meshed grafts, thin grafts, graft loss, infection |
| Treatment | Failure of splinting and positioning in the acute phase |
| Patient | Young age and darker skin (Fitzpatrick IV–VI) |
| Patient | Genetic predisposition to keloid; poor nutrition |
| Social | Late presentation, poverty, distance from rehabilitation services |

The single most powerful modifiable factor is the time to healing. Wounds that heal within about two weeks seldom form hypertrophic scars; wounds that take longer than three weeks very often do. This is the scientific basis for early excision and grafting of deep dermal burns.`,
        },
      ],
    },
    {
      title: 'Scar Biology and the Mechanism of Contracture',
      content: `Normal wound healing passes through haemostasis, inflammation, proliferation and remodelling. In a hypertrophic burn scar the inflammatory and proliferative phases are prolonged and exaggerated. Fibroblasts proliferate excessively and produce collagen faster than it is broken down; the collagen is laid down in whorls and nodules rather than the parallel bundles of normal dermis, and type III collagen predominates early. The scar is hypervascular, which explains its red colour, and contains increased mast cells and nerve fibres, which contribute to itch and pain.

The central cell of contracture is the myofibroblast. Under the influence of transforming growth factor beta (especially the TGF-β1 isoform) and mechanical tension, fibroblasts differentiate into myofibroblasts that express alpha-smooth muscle actin. These cells exert contractile force on the surrounding matrix, and as they pull, new collagen is deposited and cross-linked in the shortened position, locking the contraction in. In normal healing myofibroblasts disappear by apoptosis once the wound is closed; in hypertrophic scars they persist. This is why contracture continues for months after healing and why a scar held in a shortened position (the comfortable position of flexion that a burned patient naturally adopts) becomes permanently short.

Tension is both a cause and a consequence. Scars under mechanical tension, for example over the sternum, shoulder and across joints, become more hypertrophic, and hypertrophic scars generate tension. This understanding underpins three practical measures: pressure therapy (thought to reduce blood flow, hydration and myofibroblast activity), splinting in the stretched position, and surgical techniques that redirect or break up lines of tension.`,
      subsections: [
        {
          title: 'Hypertrophic Scar Versus Keloid',
          content: `The distinction matters because the treatment and prognosis differ.

| Feature | Hypertrophic scar | Keloid |
| --- | --- | --- |
| Boundaries | Confined to the original wound | Extends beyond the original wound |
| Onset | Within weeks of healing | May appear months later |
| Natural history | Partial regression over 1–2 years | No regression; continues to grow |
| Relation to tension | Strongly related; across joints and flexures | Less related; earlobe, presternal, shoulder |
| Contracture | Common | Uncommon |
| Collagen histology | Fine fibres in nodules, alpha-smooth muscle actin present | Thick hyalinised keloidal collagen bundles |
| Response to excision | Improves with excision and tension release | High recurrence after excision alone |

In practice, extensive burn scars are almost always hypertrophic rather than keloid, although keloids may form at graft donor sites or in small areas within a burn scar, particularly in patients with a personal or family history of keloid.`,
        },
        {
          title: 'Why Grafts Contract',
          content: `Every skin graft shrinks in two ways. Primary contraction is the immediate recoil after harvest, caused by elastin in the dermis; it is greatest in full-thickness grafts because they contain the most dermis. Secondary contraction is the slow shortening of the graft bed over the following months, driven by myofibroblasts in the wound bed; it is greatest with thin split-thickness grafts and least with full-thickness grafts, because a thick dermal layer suppresses myofibroblast activity in the bed.

This is the biological reason behind the clinical rules: use full-thickness or thick split-thickness grafts across joints and on the face, prefer sheet to meshed grafts where contraction would matter, and protect any graft with splinting and pressure until it matures. A graft on a mobile bed with no dermal component, such as a thin meshed graft across the front of the neck, will contract to a degree that recreates the original deformity.`,
        },
      ],
    },
    {
      title: 'Classification and Measurement',
      content: `Classification serves three purposes: it standardises the description, guides the choice of operation, and allows outcomes to be compared. The fellowship candidate should know how to measure a scar, how to describe the morphology of a contracture, and at least one regional classification for each major site.

Scar quality is measured with validated scales. The **Vancouver Scar Scale** (Sullivan and colleagues, 1990) is observer-rated and scores pigmentation, vascularity, pliability and height; it is simple but does not capture symptoms. The **Patient and Observer Scar Assessment Scale (POSAS)** adds a patient component that scores pain, itch, colour, stiffness, thickness and irregularity, and is now the most widely used scale in research. Photographs taken in standard views, with a ruler and colour reference, should accompany every assessment.

Function is measured with goniometry of each affected joint, compared with the normal side, and with functional tests appropriate to the region: mouth opening and intercommissural distance for microstomia, lagophthalmos and scleral show for ectropion, cervicomental angle and range of neck extension and rotation for neck contracture, and grip, pinch and hand function scores for the hand.`,
      subsections: [
        {
          title: 'Morphological Classification of Contractures',
          content: `Contractures are described by the shape of the scar that causes them, because shape determines the technique.

| Type | Description | Usual technique |
| --- | --- | --- |
| Linear band | A narrow cord with supple skin on either side | Z-plasty, multiple Z-plasties, five-flap plasty |
| Broad band | A wide band, often with some normal skin nearby | Release and graft, or local and perforator flaps |
| Sheet or broad area | Extensive scarring with no normal adjacent skin | Release and graft or dermal substitute; expanded or free flap |
| Web | A web across a flexure or between digits | Four-flap or five-flap plasty, V–M or Y–V web plasty |
| Circumferential | Encircling a limb, digit, neck or trunk | Staged release; multiple incisions; graft |
| Contracture with deep involvement | Tendon, joint capsule or bone involved | Release plus capsulotomy, tendon surgery, gradual correction |

The functional severity is often graded by the percentage of the normal range of motion that is lost: a commonly used working scheme calls a loss of less than about a quarter mild, a quarter to a half moderate, more than half severe, and no movement complete. Such schemes are descriptive rather than standardised, and it is better in an examination to state the measured angles.`,
        },
        {
          title: 'Regional Classifications',
          content: `The axilla is classified by Kurtzman and Stern according to which folds and how much of the axillary dome are involved.

| Kurtzman and Stern type | Involvement | Typical reconstruction |
| --- | --- | --- |
| Type 1A | Anterior axillary fold only | Z-plasty, five-flap plasty, local flaps |
| Type 1B | Posterior axillary fold only | Z-plasty, five-flap plasty, local flaps |
| Type 2 | Both folds, dome spared | Local flaps from the dome, release and graft |
| Type 3 | Both folds and the dome | Release and graft, parascapular or other regional flaps |

Neck contractures are commonly described by the position and extent of scarring (anterior, lateral, posterior, circumferential), by the severity of limitation of extension, and by the presence of a mentosternal adhesion, in which the chin is fused to the chest. Several classifications have been published, including a classification of post-burn mentosternal contractures by Onah from Enugu (2005), which grades them by severity to guide the choice of operation; the candidate in a Nigerian examination should know that it exists. Whichever is used, the description should state the cervicomental angle, neck extension, involvement of the lower lip and mandible, and whether intubation by direct laryngoscopy is likely to be possible.

Hand contractures are described by surface (dorsal, palmar, web space, first web) and by the deformity produced, such as the claw hand of dorsal contracture, the boutonnière deformity of a destroyed central slip, and the flexion contracture of palmar burns.`,
        },
      ],
    },
    {
      title: 'Clinical Assessment and Investigations',
      content: `The assessment of a patient for burn reconstruction is a structured history and examination with a written list of problems in order of priority. The patient often has many deformities, and it is easy to be distracted by the most visible one rather than the one that matters most.

The history covers the date and mechanism of injury, the acute treatment received (grafting, time to healing, infection, intensive care, tracheostomy), previous reconstructive procedures, current functional limitations, pain and itch, episodes of scar breakdown, and the patient's own priorities. Ask specifically about schooling, work and marriage, because these define the goals. Ask about epilepsy, sickle cell disease, diabetes, HIV, smoking, and about any psychiatric history or self-inflicted injury, since a burn in a person with untreated epilepsy or depression may be followed by another.

Examination should be regional and systematic, from head to foot. For each area record the morphology of the scar, its maturity (colour, thickness, pliability), the presence of normal skin nearby that might be used as a flap, the range of motion of each joint, any joint subluxation or dislocation, and the condition of potential donor sites. Examine for unstable areas, ulcers, and any everted, nodular or bleeding lesion that might be malignant. Examine the regional lymph nodes in any patient with a chronic ulcer.`,
      subsections: [
        {
          title: 'Investigations and Their Interpretation',
          content: `Burn reconstruction is mostly a clinical exercise, but investigations prepare the patient and answer specific questions.

| Investigation | Purpose and interpretation |
| --- | --- |
| Full blood count | Anaemia is common after major burns and delays healing; correct before major surgery |
| Haemoglobin genotype | Essential in Nigerian practice; sickle cell disease alters anaesthesia, tourniquet use and flap choice |
| Serum albumin, nutritional assessment | Low albumin predicts graft and flap failure; optimise nutrition |
| Blood glucose, HIV and hepatitis screening | Comorbidity and theatre safety |
| Wound swab of unstable scars | Identifies organisms such as Pseudomonas and beta-haemolytic streptococci that destroy grafts |
| Incisional biopsy | Mandatory for any chronic ulcer or suspicious lesion in a scar |
| Plain radiographs | Joint subluxation, bone erosion, heterotopic ossification, osteomyelitis under an ulcer |
| Ultrasound or MRI | Depth of invasion of a malignant ulcer, nodal assessment |
| Doppler or CT angiography | Recipient vessels for free flaps in a scarred field; perforators for local flaps |
| Airway assessment | Mouth opening, neck extension, Mallampati class, previous tracheostomy scar |

Radiographs deserve emphasis. Long-standing contracture of the fingers and toes causes subluxation or dislocation of joints, and release of skin alone will not correct it. Heterotopic ossification, most often around the elbow, presents as progressive loss of movement in a patient whose skin is supple, and is seen on plain films.`,
        },
        {
          title: 'Setting Priorities',
          content: `When a patient has multiple contractures, operate in order of necessity.

1. Threats to life and vital function: airway (neck, microstomia), corneal exposure (eyelids), feeding and oral hygiene (lips).
2. Unstable scars and suspected malignancy.
3. Hands, because hand function determines independence, schooling and work.
4. Major joints in the order that most improves function, usually axilla and elbow before wrist, and knee before ankle in an adult who must walk.
5. Contractures causing growth disturbance in children, such as breast, digit and foot deformity.
6. Aesthetic resurfacing of the face and other visible areas.

Where several areas need treatment, combine procedures that need the same postoperative position and can share donor sites, but avoid releasing contractures that require opposite immobilisation positions in the same operation. A neck release and an axillary release can be combined, because both are splinted in extension and abduction; a neck release and a release of the knees that keeps the patient in bed are often better staged.`,
        },
      ],
    },
    {
      title: 'Timing of Reconstruction',
      content: `The classical teaching is to wait until the scar has matured before elective reconstruction, usually 12–18 months after healing, and in many patients longer. Mature scar is softer, less vascular and less reactive, so incisions heal with less hypertrophy, flaps can be raised more reliably, and the full extent of the residual deformity is clear. Many hypertrophic scars that look alarming at three months soften considerably with pressure and silicone, and some contractures improve enough with therapy that surgery becomes unnecessary.

Waiting is not passive. During the waiting period the patient wears pressure garments, uses silicone, is splinted in the stretched position and exercises daily under the supervision of a therapist. The surgeon reviews regularly, measures, photographs and decides at each visit whether the case is still suitable for waiting.

Some problems cannot wait. Operating early on an immature scar carries a higher risk of recurrence, so the indications for early intervention are specific and must be justified.`,
      subsections: [
        {
          title: 'Indications for Early Release',
          content: `Release is performed before scar maturation when delay would cause irreversible harm.

- Eyelid ectropion with lagophthalmos and exposure keratopathy, which threatens the cornea and therefore sight.
- Severe microstomia that prevents feeding, oral hygiene or dental care, or that will make safe airway management impossible.
- Neck contracture that compromises the airway, prevents intubation, or pulls on the lower lip and mandible.
- Contractures causing joint subluxation or dislocation, such as dorsal hand contracture subluxing the metacarpophalangeal joints, or dorsal foot contracture dislocating the toes.
- Contractures in growing children that are distorting skeletal growth, such as digital flexion contractures, mandibular deformity from neck contracture, and constriction of the developing breast.
- Unstable, chronically ulcerated scar, and any scar with suspected malignancy.
- Exposed vital structures, tendons or joints, and severe contracture that does not respond to therapy and prevents essential activities.

When early release is performed, the surgeon should plan for a higher likelihood of revision and must be especially rigorous with postoperative splinting and pressure therapy.`,
        },
        {
          title: 'When Waiting Is the Wrong Advice',
          content: `In the West African setting, the advice to wait a year is sometimes given to patients who have already waited several years. A patient who presents five years after injury with a mature, fixed contracture is ready for surgery at once; there is nothing to gain from further delay. Equally, a patient who lives far away, cannot afford repeated visits and has no access to pressure garments may be better served by a carefully planned release with durable cover during the first available admission than by a long period of unsupervised waiting. Timing is a clinical decision for the individual patient, not a fixed rule.`,
        },
      ],
    },
    {
      title: 'Non-operative Scar Management',
      content: `Non-operative measures are the foundation of burn scar care. They are started as soon as the wound has healed or the grafts are stable, continued until the scar matures, and resumed after every operation. International clinical recommendations on scar management (Mustoe and colleagues in 2002, updated by Gold and colleagues in 2014) support silicone and pressure as first-line measures for hypertrophic scars, with intralesional corticosteroid, laser and surgery for scars that do not respond.

The patient and family must understand that these measures work slowly, over months, and only if they are used consistently. Explaining the biology in simple language (the scar is still active, still pulling, and the garment and splint are holding it in the right shape while it settles) improves adherence more than any instruction leaflet.`,
      subsections: [
        {
          title: 'Pressure Garment Therapy',
          content: `Pressure therapy has been used since the 1970s and remains the standard for extensive hypertrophic burn scars, although the evidence from randomised trials is modest and mainly supports a reduction in scar height and an improvement in pliability. The mechanism is thought to involve reduced capillary flow, local hypoxia, reduced hydration and reduced myofibroblast activity.

- Pressure most often recommended is about 20–30 mmHg; lower pressures appear less effective and higher pressures cause discomfort, skin breakdown and, in children, skeletal deformity.
- Garments are worn for about 23 hours a day, removed only for bathing, skin care and massage.
- Treatment continues until the scar matures, usually 12–18 months or longer.
- Custom-made garments measured by a trained therapist give the most reliable pressure; they lose elasticity and need replacement every few months, and growing children need frequent remeasurement.
- Concave areas such as the sternum, the face, the palm and the web spaces need inserts or conformers (foam, silicone, thermoplastic) to transmit pressure.
- In children, prolonged facial and chin pressure has been associated with mandibular and dental growth problems, so face masks and chin straps must be monitored.`,
        },
        {
          title: 'Silicone, Massage and Moisturisers',
          content: `Silicone gel sheets and silicone gels are first-line treatment for hypertrophic scars and for prevention after surgery. They are thought to work by occlusion and hydration of the stratum corneum, which reduces keratinocyte signalling to fibroblasts. Sheets are worn for 12 hours or more a day, increasing gradually to avoid maceration and rash, and washed daily. Gels are useful on the face and on mobile areas where sheets do not stay.

Burn scars and grafts lack normal sebaceous and sweat glands, so they are dry, crack easily and itch. Regular application of a plain, fragrance-free emollient, followed by firm scar massage for several minutes a few times a day, keeps the scar supple and reduces itch. Massage should not be vigorous on fragile new scars, which may blister. Sun protection with clothing and sunscreen is important, because sunlight worsens hyperpigmentation of scars and grafts, particularly in darker skin.`,
        },
        {
          title: 'Splinting and Positioning',
          content: `Splints hold the scar in its stretched position so that collagen is laid down at full length. The position is the opposite of the contracture, and for the main areas it is standardised.

| Area | Position of splinting |
| --- | --- |
| Neck | Extension, with a soft or thermoplastic collar; no pillow |
| Axilla | Abduction to about 90 degrees with slight horizontal flexion |
| Elbow | Extension |
| Wrist and hand (dorsal burn) | Wrist 20–30 degrees extension, metacarpophalangeal joints 70–90 degrees flexion, interphalangeal joints extended, thumb abducted |
| Palmar burn | Fingers and palm extended, thumb radially abducted |
| Knee | Extension |
| Ankle | Neutral, 90 degrees |

The hand position after a dorsal burn, sometimes called the intrinsic-plus or safe position, keeps the collateral ligaments of the metacarpophalangeal joints at their longest and prevents the claw deformity. Splints are worn at night and during rest, alternating with active exercise during the day; static progressive and serial splinting are used to gain range gradually in established contractures.`,
        },
        {
          title: 'Corticosteroid, Laser and Other Measures',
          content: `Intralesional triamcinolone acetonide, typically 10–40 mg/mL injected into the dermis of the scar every 4–6 weeks, flattens and softens raised, itchy and painful scars and is especially useful for small areas, discrete nodules and keloids. Side effects include skin atrophy, telangiectasia and hypopigmentation, which is particularly visible in dark skin. Some clinicians combine it with 5-fluorouracil for resistant keloids; practice varies and guidelines differ on this combination.

Laser therapy has changed scar management in high-income centres. The pulsed dye laser reduces redness and itch in vascular immature scars, and ablative fractional carbon dioxide lasers improve the thickness, pliability and texture of established hypertrophic scars, sometimes allowing contracture improvement without excision. Fractional laser in darker skin carries a risk of post-inflammatory hyperpigmentation and must be used with conservative settings. Autologous fat grafting is increasingly used to soften tethered scars and treat painful adherent scars. Itch, which is one of the most distressing symptoms, is treated with emollients, oral antihistamines and, when severe, gabapentinoids, together with cooling and massage.`,
        },
      ],
    },
    {
      title: 'The Operative Toolbox',
      content: `Every contracture operation has two stages: release and resurfacing. The release must be complete, and the resurfacing must provide enough tissue of adequate quality to keep the released area at its full length.

The principles of release are as follows.

1. Incise across the full width of the contracture at its point of maximum tension, usually at the joint crease, and carry the incision into normal tissue at each end. Fish-tail or Y-shaped extensions at the ends prevent a straight-line scar from recontracting at its margins.
2. Release deep to the scar in the plane of normal subcutaneous fat, preserving nerves, vessels and tendons, and divide deeper structures (fascia, capsule, check ligaments) only if they limit movement after the skin is released.
3. Extend the joint gently to the position achieved without excessive tension on neurovascular structures; in long-standing flexion contractures this may be less than full extension.
4. Measure the defect at full release, which is almost always much larger than expected, and choose the resurfacing technique.
5. Achieve meticulous haemostasis before grafting, because haematoma is the commonest cause of graft loss.

Incisional release with grafting preserves tissue; excisional release removes scar and is used when the scar is unstable, very thick, hypertrophic or aesthetically unacceptable. Where scar is supple, it can be kept and incorporated into local flaps, since mature burn scar can survive as a flap when its base is broad and its blood supply is understood.`,
      subsections: [
        {
          title: 'Z-plasty Geometry',
          content: `A Z-plasty transposes two triangular flaps to lengthen a scar along its central limb and change its direction. The central limb lies along the contracture, and the two lateral limbs are of equal length and at equal angles to it. The theoretical gain in length depends on the angle.

| Angle of lateral limbs | Theoretical gain in length of central limb |
| --- | --- |
| 30 degrees | About 25% |
| 45 degrees | About 50% |
| 60 degrees | About 75% |
| 75 degrees | About 100% |
| 90 degrees | About 120% |

In practice the 60 degree Z-plasty is the standard compromise between lengthening and ease of transposition; wider angles produce more lengthening but the flaps are harder to transpose and create bulky dog-ears. The actual gain is less than the theoretical gain because skin is not perfectly elastic, and it is reduced further when the flaps are made of stiff scar. Z-plasty works only when there is lax tissue on either side of the band to borrow; it will not lengthen a broad sheet of scar. A long band is best treated with multiple Z-plasties in series, which gain the same total length with smaller flaps and less lateral tension than one large Z-plasty.`,
        },
        {
          title: 'Z-plasty Variants and Web Plasties',
          content: `Several variants are used in burn surgery.

- **Four-flap Z-plasty**: a Z-plasty with each flap divided into two, giving a more rounded contour; the classic choice for the first web space of the hand.
- **Five-flap plasty (jumping man flap)**: two opposing Z-plasties with a central V–Y advancement; very effective for web contractures of the axilla, first web space, elbow, neck and medial canthus, and for linear bands with lax skin on both sides.
- **Double opposing Z-plasty**: used for webs and epicanthal folds.
- **Y–V and V–Y advancement**: used alone for short webs and combined with Z-plasties.
- **W-plasty and geometric broken-line closure**: used to break up straight scars for aesthetic revision, not for lengthening.

These local techniques are attractive because they bring adjacent skin with similar colour and texture and avoid a donor site, but they depend entirely on the presence of supple skin next to the band.`,
        },
        {
          title: 'Skin Grafts and Dermal Substitutes',
          content: `Skin grafts remain the workhorse of burn contracture release, especially for broad bands and sheet scars.

| Graft | Advantages | Disadvantages |
| --- | --- | --- |
| Thin split-thickness | Reliable take, large areas, donor heals fast | Most secondary contraction; poor colour and texture |
| Thick split-thickness | Less contraction, better quality | Slower donor healing; donor scarring |
| Full-thickness | Least secondary contraction, best colour and texture | Limited donor size; needs well-vascularised bed |
| Meshed graft | Covers large areas, drains well | Mesh pattern, more contraction; avoid on face and hands |
| Sheet graft | Better appearance and less contraction | Risk of haematoma and seroma under the sheet |

Full-thickness grafts from the groin, lower abdomen and lateral trunk can be large if the donor site is closed directly, and expanded full-thickness grafts extend this further. For the face, the supraclavicular region and the scalp give the best colour match in dark skin; the scalp is also an excellent split-thickness donor site in children because it heals quickly and the scar is hidden by hair.

Dermal substitutes, such as a bilayer matrix of bovine collagen and chondroitin sulfate with a temporary silicone layer, are applied to the released bed, allowed to vascularise over about 2–3 weeks, and then covered with a thin split-thickness graft after the silicone layer is removed. They give a neodermis that contracts less than a thin graft alone and are useful over tendons and joints, but they are expensive, demand strict infection control, and are not widely available in Nigeria.`,
        },
        {
          title: 'Local, Regional and Perforator Flaps',
          content: `Flaps bring their own blood supply and subcutaneous tissue and therefore resist recontracture better than grafts. They are preferred across major joints, over exposed tendon, bone or joint, and for recurrent contractures.

- Transposition and rotation flaps from adjacent unburned skin, including the square flap and the trapezoid flap for axillary and elbow contractures.
- Fasciocutaneous flaps based on known vessels: parascapular and scapular flaps for the axilla, the posterior arm flap, and medial and lateral arm flaps.
- Propeller and perforator-based flaps. Hyakusoku and colleagues introduced the propeller flap in 1991 for burn contractures as an island of skin on a central subcutaneous pedicle, rotated about 90 degrees into the released defect. Later perforator propeller flaps, based on a single dissected perforator, can rotate up to 180 degrees. Both are now widely used at the axilla, elbow, knee and neck.
- The supraclavicular artery island flap, based on a branch of the transverse cervical artery, which provides thin, colour-matched skin for the neck and lower face.
- Regional muscle and musculocutaneous flaps, used where bulk or cover of vital structures is needed.

Burned skin can sometimes be included in a flap if it is mature and the vascular basis lies in unburned tissue. Prefabrication and pre-expansion of flaps extend their size.`,
        },
        {
          title: 'Tissue Expansion',
          content: `Tissue expansion generates new skin of the same colour, texture, sensation and hair-bearing quality as the area being reconstructed, which makes it ideal for the scalp, face, neck and trunk. A silicone expander is placed beneath normal skin next to the scar, usually through a short incision at the junction of scar and normal skin or remote from the expander, and is inflated with saline at weekly intervals over about 2–3 months. At the second stage the expander is removed, the scar is excised and the expanded skin is advanced, rotated or transposed into the defect.

Expansion is particularly valuable for burn alopecia, where serial expansion can restore hair-bearing scalp to defects of up to about half of the scalp. The complications are infection, haematoma, exposure or extrusion, deflation, pain, flap ischaemia, and in children, temporary pressure effects on underlying bone. Expansion is less suitable in the limbs, in irradiated or heavily scarred fields, and in patients who cannot attend weekly visits, which is a practical limitation in many Nigerian settings.`,
        },
        {
          title: 'Free Tissue Transfer',
          content: `Free flaps allow single-stage resurfacing of large defects with thin, well-vascularised tissue when local and regional tissue is scarred or insufficient. The anterolateral thigh flap (thinned when necessary), the radial forearm flap, the scapular and parascapular flaps and the superficial circumflex iliac artery perforator flap are common choices for neck, axillary and hand reconstruction.

The main challenges in burn patients are the identification of recipient vessels outside the zone of injury, the thickness of flaps in patients who have regained weight, and the scarcity of unburned donor sites. Recipient vessels may have been injured by the original burn or by previous surgery, so imaging and careful exploration are needed. Free flaps are most clearly indicated for recurrent severe neck contractures, exposed deep structures in the hand, and large unstable scars over joints. In units with limited microsurgical capacity, regional pedicled and expanded flaps can achieve similar goals in many cases.`,
        },
        {
          title: 'A Stepwise Algorithm for Choosing the Technique',
          content: `The choice of technique follows from four questions asked in order: what is the shape of the scar, is there supple tissue next to it, what lies in the base after release, and how durable must the result be.

1. Is the contracture a narrow linear band or web with supple skin on both sides? If yes, use a local geometric technique: single or multiple Z-plasties, a four-flap Z-plasty or a five-flap plasty.
2. Is it a broad band with some unburned or mature supple skin nearby? If yes, consider a local transposition, square, propeller or perforator flap, which brings fat and resists recurrence.
3. Is it a sheet of scar with no usable adjacent tissue? If yes, release fully and resurface with a thick split-thickness or full-thickness sheet graft, or a dermal substitute followed by a thin graft.
4. After release, is tendon without paratenon, bone without periosteum, joint or a neurovascular bundle exposed? If yes, a graft will not survive reliably: use a local, regional or free flap.
5. Is the area a major mobile joint, the neck, or a recurrence after previous grafting? If yes, move up to flap tissue (pre-expanded, regional or free) even when a graft would take.
6. Is the patient able to complete the programme? Tissue expansion and free flaps demand repeated visits, monitoring and therapy; where these cannot be sustained, choose the most durable technique the patient can complete.

Perioperative preparation is common to all of these. Correct anaemia and malnutrition, treat colonised or infected unstable areas before grafting, plan donor sites with the patient, cross-match blood for large releases, and use a tourniquet on the limbs where the haemoglobin genotype allows (it is generally avoided in sickle cell disease). Give prophylactic antibiotics according to local policy when a large raw area is grafted, and assess the risk of venous thromboembolism in adults undergoing long operations or bed rest.`,
        },
      ],
    },
    {
      title: 'Head and Neck Reconstruction',
      content: `The face and neck are where burns most affect identity, and where several structures with free margins (eyelids, lips, nose, ears) are distorted by contracture. Reconstruction follows the principle of aesthetic units described by Gonzalez-Ulloa: the face is divided into units (forehead, cheeks, nose, upper and lower lips, chin, eyelids) and resurfacing an entire unit gives a better appearance than patching part of it, because the scars lie in natural junctions and shadow lines. Sheet grafts or flaps of thick, colour-matched skin are used, and the eyes and mouth are prioritised for function.`,
      subsections: [
        {
          title: 'The Burned Neck',
          content: `Post-burn neck contracture limits extension and rotation, pulls the lower lip and chin down, obliterates the cervicomental angle, and in children causes mandibular retrusion, open bite and dental malocclusion. At its most severe the chin is fused to the sternum.

Release is performed through a horizontal incision across the most constricted part of the scar, usually at the level of the hyoid or the lower neck, extending laterally beyond the edges of the contracture onto the posterior neck or trapezius region. The platysma, if scarred, may need division. Resurfacing options are:

- Thick split-thickness or full-thickness sheet grafts, which are simple but carry a significant risk of recurrence unless splinting and pressure are excellent for many months.
- Local and regional flaps from unburned skin: supraclavicular artery island flaps, cervical and cervicothoracic transposition flaps, and five-flap plasties for bands.
- Pre-expanded flaps from the shoulder, upper chest or back, which give the best colour and thickness when donor skin is available.
- Free flaps for recurrent or very extensive contractures.

After release the neck is splinted in extension with a moulded collar, initially continuously and then at night, usually for 6–12 months. Pillows are not used. Recurrence after grafting is common enough that patients should be warned that a second procedure may be needed.`,
        },
        {
          title: 'Airway Management in Neck Contracture',
          content: `Anaesthesia for a severe neck contracture is one of the most dangerous situations in plastic surgery, and the examiners expect a clear plan. The contracture prevents neck extension and mouth opening, distorts the larynx, and makes face-mask ventilation and direct laryngoscopy difficult or impossible. Loss of the airway after induction of general anaesthesia can be fatal.

1. Assess the airway jointly with the anaesthetist beforehand: mouth opening, neck extension, Mallampati class, previous tracheostomy, and the position of the larynx.
2. The safest techniques preserve spontaneous breathing until the airway is secured: awake fibreoptic intubation with topical anaesthesia and light sedation, or release of the contracture under local anaesthesia (with or without ketamine sedation) to allow conventional intubation once the neck extends.
3. Avoid muscle relaxants until the airway is secured, and have a surgeon ready for an emergency surgical airway, recognising that a front-of-neck access through dense scar is difficult.
4. Video laryngoscopes and supraglottic airways are useful adjuncts but cannot be relied on in severe contracture.
5. Extubation is planned with the same care, because swelling after release and grafting can obstruct the airway.

Ketamine is widely used in African practice because it preserves airway reflexes and spontaneous breathing, but it does not remove the need for a full difficult airway plan.`,
        },
        {
          title: 'Eyelids and Periorbital Region',
          content: `Ectropion of the eyelids after facial burns causes exposure of the cornea, epiphora, conjunctival inflammation, exposure keratopathy and, untreated, corneal ulceration and blindness. The upper eyelid is the more important for corneal protection, but lower lid ectropion is more common.

Release is performed through an incision a few millimetres from the lid margin, parallel to it, extended beyond the medial and lateral canthi, with release of scar until the lid margin moves freely and can be overcorrected. The lower lid, which must resist gravity, is resurfaced with a full-thickness graft from the postauricular or supraclavicular region. The upper lid needs thin, mobile skin and is resurfaced with a thin full-thickness graft (opposite upper eyelid or postauricular skin when available) or a thick split-thickness graft; units differ in their preference, and a thick split-thickness graft is acceptable for either lid when donor skin is scarce. Upper and lower lid releases are usually done separately, so that each graft can be held on maximal stretch. A temporary tarsorrhaphy or Frost suture holds the lid on stretch during graft take. Lubricating eye drops and ointment are used until protection is restored, and an ophthalmologist should be involved early when the cornea is affected.`,
        },
        {
          title: 'Lips, Microstomia and Nose',
          content: `Microstomia after perioral burns restricts eating, speech, oral hygiene, dental care and access for intubation. In children it may be prevented and treated with oral splints (horizontal and vertical commissure stretchers) worn for many months. Established microstomia is treated by commissuroplasty: the scarred commissure is excised to the position of the normal commissure (often marked as a vertical line from the pupil), and the oral mucosa is advanced outward to reconstruct the vermilion, followed by splinting. Eversion of the lower lip from neck contracture usually corrects when the neck is released, and residual lip deformities are treated with full-thickness grafts and mucosal advancement.

Burned noses lose the alar rims and nasal tip, producing notching and retraction. Reconstruction uses composite grafts from the ear for small defects, nasolabial flaps when the cheek is unburned, and forehead flaps when the forehead is available, sometimes after expansion. Nostril stenosis is treated with release, grafting and long-term stenting.`,
        },
        {
          title: 'Ears and Scalp',
          content: `The ear is thin and exposed, and burns cause chondritis, loss of the helical rim and partial or total loss of the ear. Partial defects can be reconstructed with local flaps and cartilage grafts; total reconstruction with autologous costal cartilage is limited by the lack of local skin and often requires a temporoparietal fascial flap covered with a graft. Prosthetic ears are an alternative where osseointegration is available.

Burn alopecia is treated with tissue expansion of the remaining hair-bearing scalp, which is the best technique for defects that are too large for primary excision. Serial excision is used for small areas, and follicular unit hair transplantation can be used for small patches and the eyebrows once the scar is mature and well vascularised.`,
        },
      ],
    },
    {
      title: 'Upper Limb Reconstruction',
      content: `The upper limb is the most commonly contracted region after burns, and the hand is the most important part of it. The goals are a full range of motion at the shoulder and elbow, a stable wrist, a hand that can grasp and pinch, and durable skin that tolerates use. Hand therapy is as important as surgery, and the decision to operate must be made with the therapist.`,
      subsections: [
        {
          title: 'Axilla',
          content: `Axillary contractures limit abduction and flexion of the shoulder, impair hygiene, and in children cause scoliosis and shoulder deformity. The Kurtzman and Stern classification guides treatment. Type 1 contractures of one fold usually have lax skin in the dome and on the other side, and are well treated with Z-plasties or a five-flap plasty. Type 2 contractures involving both folds but sparing the dome can be released with local flaps raised from the dome. Type 3 contractures with dome involvement require release and grafting or regional flaps such as the parascapular flap, the scapular flap, or perforator flaps from the lateral thoracic region.

After release the arm is splinted in abduction, ideally at about 90 degrees with slight horizontal flexion. Prolonged abduction beyond this, especially with external rotation, risks brachial plexus traction injury, so positioning must be checked frequently in the early days.`,
        },
        {
          title: 'Elbow',
          content: `Elbow contractures are usually flexion contractures caused by a band across the antecubital fossa. Linear bands respond to multiple Z-plasties or a five-flap plasty; broad bands need release and graft or a local flap, such as a fasciocutaneous transposition flap or a perforator-based propeller flap from the arm or forearm. The median nerve and brachial artery lie close beneath the antecubital scar and must be protected. Heterotopic ossification is a recognised complication of major burns, most frequently around the elbow, and should be suspected when range of motion decreases despite supple skin; plain radiographs confirm it, and excision is usually delayed until the bone has matured.`,
        },
        {
          title: 'Dorsal Hand Contractures',
          content: `The dorsum of the hand has thin skin directly over the extensor tendons, and deep dorsal burns are common. Contracture of dorsal scar pulls the metacarpophalangeal joints into hyperextension; the intrinsic muscles and long flexors then flex the interphalangeal joints, producing a claw deformity. The palmar arch flattens, the first web space narrows, and the collateral ligaments of the metacarpophalangeal joints shorten if the joints are held in extension.

Release is performed with transverse incisions across the dorsum at the level of the metacarpal heads, extended to the mid-axial lines, until the metacarpophalangeal joints flex fully. If they do not flex after skin release, dorsal capsulotomy and collateral ligament release are needed. The defect is resurfaced with a thick split-thickness or full-thickness sheet graft, and the hand is splinted with the metacarpophalangeal joints flexed and interphalangeal joints extended. Exposed tendon without paratenon usually requires a flap (a dermal substitute is an alternative in selected small defects), such as a reverse radial forearm or posterior interosseous artery flap, or a groin flap in the absence of microsurgical facilities.`,
        },
        {
          title: 'Boutonnière and Digital Deformities',
          content: `A burn boutonnière deformity results from destruction of the central slip of the extensor mechanism over the proximal interphalangeal joint, usually by a deep dorsal burn. The lateral bands then migrate volar to the axis of the proximal interphalangeal joint, so they flex it, while hyperextending the distal interphalangeal joint. Established burn boutonnière is very difficult to correct surgically because the extensor mechanism is scarred and the skin is poor; prevention by splinting the proximal interphalangeal joints in extension during acute care is far more effective. Options for established deformity include extensor reconstruction with flap cover, arthrodesis of the proximal interphalangeal joint in a functional position, and in severely destroyed digits, amputation.

Palmar and digital flexion contractures occur after contact burns in children and in epileptic patients who fall into fires. They are released with mid-lateral or transverse incisions and resurfaced with full-thickness grafts, which match palmar skin best when taken from the hypothenar region or the groin. Long-standing flexion contractures often have shortened neurovascular bundles and volar plates, so full extension may not be achievable at once, and gradual correction with serial splinting or external distraction is used.`,
        },
        {
          title: 'Web Spaces and the First Web',
          content: `Web space contractures produce a dorsal hood that advances the web distally, limiting finger abduction and creating a pseudo-syndactyly. Mild webs are corrected with a V–M plasty, Y–V advancement or a double opposing Z-plasty. The first web space is critical for grasp and pinch; its contractures are treated with a four-flap Z-plasty or five-flap plasty when the scar is a band, and with release, adductor fascia division and grafting or a flap when the scar is broad. After release, the thumb is splinted in palmar and radial abduction.`,
        },
      ],
    },
    {
      title: 'Trunk, Breast, Perineum and Lower Limb',
      content: `Burns of the trunk and lower limb are common in flame injuries and in children who sit or fall in hot water. They cause contracture across the hip, knee and ankle, deformity of the developing breast, and in the perineum, problems with micturition, defaecation and sexual function.`,
      subsections: [
        {
          title: 'Breast Reconstruction After Burns',
          content: `In prepubertal girls with anterior chest burns, the most important rule is to preserve the breast bud, which lies beneath the nipple-areola complex. The breast bud must never be excised or grafted over carelessly during acute or reconstructive surgery, because its loss causes amastia. The overlying scar may still constrain the developing breast, causing a flattened, displaced or asymmetrical breast. This is treated by releasing the scar at the inframammary fold and around the breast mound as development begins, resurfacing the released area with grafts or flaps, and repeating releases as the breast grows. In adult women, burned breasts may need resurfacing, nipple-areola reconstruction, tissue expansion or implants. Abdominal wall scars in women who may become pregnant are discussed under special groups.`,
        },
        {
          title: 'Perineum and Groin',
          content: `Perineal and groin contractures limit hip abduction and flexion, interfere with hygiene and can cause urinary and sexual dysfunction. Bands across the groin respond to multiple Z-plasties and five-flap plasties; broad contractures need release and grafting with careful immobilisation in abduction. The anus and urethral meatus must be protected during surgery, and a urinary catheter is used postoperatively. Stenosis of the vaginal introitus or anus requires release and flap reconstruction.`,
        },
        {
          title: 'Knee and Popliteal Fossa',
          content: `Flexion contracture of the knee prevents walking and is common after burns of the posterior leg. Linear bands are treated with Z-plasties; broad contractures with release and grafting or fasciocutaneous flaps from the posterior thigh or calf, including perforator-based propeller flaps.

The neurovascular bundle in the popliteal fossa is the critical consideration. In long-standing contractures the sciatic, tibial and peroneal nerves, popliteal vessels, hamstrings and posterior capsule are all shortened. Forced extension at operation risks nerve traction injury and arterial spasm or thrombosis. The joint should be extended only as far as it goes without tension on the bundle, grafted in that position, and then gradually extended over the following weeks with serial splints or casts. For severe long-standing contractures, gradual distraction with an external fixator (Ilizarov type frames) achieves correction safely while the soft tissues lengthen.`,
        },
        {
          title: 'Ankle and Foot',
          content: `Dorsal foot contractures pull the toes into hyperextension and can dislocate the metatarsophalangeal joints, producing painful plantar pressure under the metatarsal heads and difficulty with footwear. Release is performed across the dorsum at the level of the metatarsophalangeal joints, with capsulotomy when needed, and resurfacing with grafts; Kirschner wires may hold the toes in position. Posterior ankle contractures produce an equinus deformity, which may need Achilles tendon lengthening in addition to skin release. The sole has specialised glabrous skin; plantar defects are best reconstructed with local plantar flaps such as the medial plantar flap, and unstable plantar scars are a classic site for Marjolin's ulcer.`,
        },
      ],
    },
    {
      title: 'Unstable Scars and Marjolin\'s Ulcer',
      content: `An unstable scar breaks down repeatedly, often over a joint, the shin, the scalp or the sole, and heals slowly each time. The cycle of ulceration and healing creates chronic inflammation and epithelial proliferation that predispose to malignant change. Unstable scars should not be left untreated: they are excised and replaced with stable tissue (a graft on a good bed, or preferably a flap), which both restores function and removes the precursor of cancer.

Marjolin's ulcer is a malignant tumour arising in a chronic wound or scar, most commonly a burn scar. The term honours Jean-Nicolas Marjolin, who described chronic ulcers in scars in the nineteenth century, although malignant change was described more clearly by later authors. Squamous cell carcinoma accounts for the great majority of cases; basal cell carcinoma, melanoma and sarcoma occur rarely. The latent period between injury and malignancy is long, typically decades, although an acute form arising within a year of injury is recognised.

In Nigerian and other African practice, Marjolin's ulcer is a recognised and important cause of cutaneous squamous cell carcinoma, and patients frequently present late with large, fungating lesions, nodal metastases and bone invasion, often after years of traditional or home treatment of a chronic wound.`,
      subsections: [
        {
          title: 'Clinical Features and Diagnosis',
          content: `Suspect malignancy in any burn scar ulcer that has failed to heal for more than about three months, that has changed in character, or that has:

- Everted, raised, rolled or heaped-up edges.
- Exuberant granulation-like tissue, a cauliflower appearance, or contact bleeding.
- A foul-smelling discharge and increasing pain.
- Induration of the base or fixation to underlying structures.
- Enlarged regional lymph nodes.

Diagnosis is by biopsy. Take multiple incisional biopsies from the edges and the centre of the ulcer, because malignant change may be focal and a single biopsy may miss it. Investigate for local invasion and spread with plain radiographs of underlying bone (and MRI or CT where available), ultrasound or fine-needle aspiration of palpable nodes, and chest imaging. Nodal metastasis is more common in Marjolin's ulcer than in ordinary cutaneous squamous cell carcinoma, and lower limb lesions frequently spread to the inguinal nodes.`,
        },
        {
          title: 'Treatment and Prognosis',
          content: `Treatment is surgical.

1. Wide local excision with a margin of normal tissue; margins of about 2–4 cm are commonly recommended for squamous cell carcinoma in a scar, although no trial defines the ideal margin, including any involved deep fascia or periosteum, with frozen section or delayed reconstruction when margins are uncertain.
2. Amputation for tumours that invade bone or joint in a limb, or when excision would leave a non-functional limb; this is not unusual in late presentation.
3. Management of the regional nodes: therapeutic lymph node dissection for clinically or cytologically involved nodes. The role of prophylactic dissection and sentinel node biopsy is debated, and practice differs between centres.
4. Reconstruction with a graft or flap, chosen to give stable cover that will tolerate radiotherapy if needed.
5. Adjuvant radiotherapy for close or involved margins, extensive nodal disease or inoperable disease.

Marjolin's ulcers behave more aggressively than ordinary cutaneous squamous cell carcinoma, with higher rates of recurrence and nodal spread, and the prognosis worsens markedly with nodal involvement. Poor prognostic features reported in published series include lower limb site, large size, deep invasion, poor differentiation and nodal metastasis. Squamous cell carcinoma in a scar is staged with the TNM system used for cutaneous squamous cell carcinoma, and every patient should be discussed at a multidisciplinary tumour board where one exists. After treatment, follow the scar and the regional nodes closely for at least five years, because most recurrences appear in the first two. The best treatment is prevention: early, durable cover of burns and excision of unstable scars.`,
        },
      ],
    },
    {
      title: 'Postoperative Care and Rehabilitation',
      content: `The result of a contracture release is decided in the months after surgery. Grafts and flaps have to take, the released area has to be kept at full length while the new scar matures, and the patient has to regain strength and function.

In the first week, grafts are immobilised with a tie-over or bolster dressing, negative pressure wound therapy where available, or a well-padded bulky dressing, combined with a splint holding the released position. Dressings are inspected at about five days, or earlier if there is fever, pain, odour or discharge. Haematoma and seroma under sheet grafts are evacuated early by small incisions or aspiration. Limbs are elevated, and early mobilisation of the rest of the body prevents chest infection and thromboembolism.

Once the graft is stable, usually by the second week, the therapist begins supervised range-of-motion exercises, alternating with splinting. Pressure garments and silicone are introduced as soon as the graft tolerates them, typically 2–3 weeks after surgery, and continued until maturity. Night splints are continued for 6–12 months for most major joints and for the neck. The family is taught to apply splints, garments and massage, and to recognise early signs of recurrence.`,
      subsections: [
        {
          title: 'Psychosocial Care and Return to Life',
          content: `Burn survivors carry a heavy psychological burden: post-traumatic stress, depression, anxiety about appearance, stigma and social isolation. In West African communities, visible scars may affect marriage prospects and employment, and patients may face beliefs that attribute burns to spiritual causes. Children may be withdrawn from school or bullied. Reconstruction should be accompanied by psychological assessment and support, peer support groups where available, school liaison for children, vocational rehabilitation for adults, and camouflage advice for visible scars. Patients should be asked about their own goals and expectations, because the surgeon's idea of a good result and the patient's may differ. Realistic counselling about the number of stages, the likelihood of revision and the limits of what can be achieved is part of informed consent.`,
        },
      ],
    },
    {
      title: 'Complications and Their Management',
      content: `Complications of burn reconstruction can be grouped as early surgical complications, late failures of the reconstruction, and problems specific to particular techniques.

| Complication | Cause | Prevention and management |
| --- | --- | --- |
| Graft loss | Haematoma, seroma, shear, infection, poor bed | Haemostasis, quilting or bolster, splinting, treat streptococcal and Pseudomonas infection; regraft |
| Flap necrosis | Poor design, tension, scarred pedicle, kinking | Design within known vascular territories, delay or expand, monitor; debride and resurface |
| Recurrent contracture | Incomplete release, thin graft, poor splinting and pressure | Release fully, use thick grafts or flaps, rigorous therapy; repeat release with a flap |
| Neurovascular injury | Forced extension of long-standing contracture | Extend only to safe limit, gradual correction, check pulses and sensation |
| Hypertrophic or keloid scar at donor sites | Patient predisposition, deep harvest | Thin harvest, choose sites, silicone and pressure, early steroid |
| Hyperpigmentation of grafts | Darker skin, sun exposure | Colour-matched donors, sun protection |
| Expander complications | Infection, exposure, deflation, haematoma | Careful pocket design, remote ports, antibiotics; early advancement if near full volume |
| Joint stiffness | Prolonged immobilisation, untreated capsule | Early therapy, capsulotomy at operation |

Recurrence deserves particular attention because it is the commonest late failure. It is usually caused by an incomplete release (the incision did not reach normal tissue or deep tethering was not divided), by thin grafts that contract secondarily, or by failure of splinting and pressure. The answer to recurrence is rarely another thin graft; it is a more durable reconstruction, usually a flap, together with a better rehabilitation plan.`,
      subsections: [
        {
          title: 'Managing Expander Exposure',
          content: `Exposure of a tissue expander through the skin or incision is the most frequent serious expander complication. Management depends on timing and infection. If exposure occurs early, before useful expansion has been achieved, the expander usually has to be removed and the procedure repeated later. If exposure occurs late, when expansion is nearly complete and there is no infection, the surgeon can proceed early to the second stage, remove the expander and advance the expanded tissue, accepting slightly less gain than planned. Infection around an expander is treated with antibiotics, and if it does not settle quickly, the expander is removed.`,
        },
      ],
    },
    {
      title: 'Special Groups and Resource-Limited Practice',
      content: `Burn reconstruction must be adapted to the patient's age, physiology and circumstances, and in our region to the resources available.`,
      subsections: [
        {
          title: 'Children',
          content: `Children have more aggressive hypertrophic scarring, faster recurrence and a growing skeleton that can be deformed by scars. Contractures across the neck, hands, axilla and feet can cause mandibular hypoplasia, scoliosis, limb length differences and joint dislocation. Early release is justified more often than in adults, and children frequently need repeated releases during growth, so families must be prepared for a long programme. Pressure garments must be remeasured often, and facial pressure must be monitored for effects on mandibular growth. Donor sites should be chosen carefully: the scalp is excellent for split-thickness grafts. General anaesthesia is needed even for dressing changes in young children, which affects planning. Play therapy and school support are part of care.`,
        },
        {
          title: 'The Elderly',
          content: `Older patients have thinner skin, slower healing, more comorbidities and less physiological reserve. Donor sites heal slowly and can become chronic wounds, so the smallest effective donor area should be used. Reconstruction focuses on function and independence (hands, mobility, eyelids) rather than aesthetic refinements. Shorter operations, regional anaesthesia, early mobilisation and attention to nutrition, cognition and thromboprophylaxis reduce complications.`,
        },
        {
          title: 'Pregnancy and Women of Childbearing Age',
          content: `Women with extensive abdominal burn scars can become pregnant; the scarred abdominal wall may cause pain, tightness, itching and, occasionally, breakdown as it stretches, and the skin may limit uterine expansion. Published experience suggests that most women with abdominal burn scars, including those burned in childhood, carry a pregnancy to term and deliver normally, so a scarred abdomen is not by itself a reason for prophylactic release or caesarean section. Elective contracture release is generally postponed until after pregnancy, but release of a constricting abdominal scar may be needed if it causes severe pain or skin breakdown; this is decided with the obstetrician. Planning reconstruction in young women should consider future pregnancy and breastfeeding, especially when breasts and the abdominal wall are involved. Local anaesthetic techniques are preferred for any procedure during pregnancy, and teratogenic drugs and laser treatments are avoided.`,
        },
        {
          title: 'Practice in Resource-Limited Settings',
          content: `In many Nigerian and West African hospitals the reconstructive surgeon faces late presentation, limited theatre time, scarce blood, few trained therapists, expensive or unavailable pressure garments, dermal substitutes and lasers, and patients who cannot afford repeated admissions. Good results are still achievable with sound principles.

- Prevention is the most effective intervention: early excision and grafting of deep burns, sheet grafts on the face and hands, and splinting during acute care prevent most contractures.
- Use local tissue well: Z-plasties, five-flap plasties, square flaps and fasciocutaneous and perforator flaps need no special equipment.
- Thick split-thickness and full-thickness grafts can be harvested with a hand knife (Humby or Watson) when powered dermatomes are unavailable.
- Locally made pressure garments sewn from elastic fabric, elasticated tubular bandages and crepe bandages can provide pressure when custom garments are unaffordable, provided they are checked for fit and pressure.
- Splints can be made from thermoplastic, plaster of Paris or moulded PVC pipe, and families can be trained to apply them.
- Train nurses, family members and community health workers in splinting, massage and exercise, since a therapist may not be available after discharge.
- Combine procedures sensibly to reduce the number of admissions, and plan reconstruction with the patient's travel and cost constraints in mind.
- Excise unstable scars and biopsy chronic ulcers early, because late Marjolin's ulcer often ends in amputation.

The skill of the reconstructive surgeon in such a setting is to choose the procedure that gives a durable result with the resources that the patient and the hospital can sustain.`,
        },
      ],
    },
  ],
  keyPoints: [
    'Hypertrophic scars stay within the original wound and partially regress; keloids extend beyond it and recur after simple excision.',
    'Myofibroblasts expressing alpha-smooth muscle actin, driven by TGF-β1 and tension, cause scar contraction; collagen deposited in the shortened position locks it in.',
    'Healing time is the strongest modifiable predictor of hypertrophic scarring: burns healing after about three weeks commonly scar badly.',
    'Thin split-thickness grafts show the most secondary contraction; full-thickness grafts show the least, so use thick grafts or flaps across joints and on the face.',
    'Elective reconstruction usually waits for scar maturation, around 12–18 months, but corneal exposure, airway compromise, microstomia, joint subluxation, growth disturbance and unstable scars justify early release.',
    'Release must be complete, carried into normal tissue at both ends, and the defect is always larger than expected.',
    'A 60 degree Z-plasty gives a theoretical lengthening of about 75%, but it needs supple skin beside the band.',
    'Kurtzman and Stern classify axillary contractures by fold and dome involvement, which guides the choice between Z-plasties, local flaps and grafts.',
    'Severe neck contracture is a difficult airway: secure it with spontaneous breathing preserved, by awake fibreoptic intubation or release under local anaesthesia or ketamine.',
    'Dorsal hand contractures produce claw deformity; splint with the metacarpophalangeal joints flexed and interphalangeal joints extended.',
    'Never excise or damage the breast bud in a burned prepubertal girl.',
    'Any chronic ulcer in a burn scar needs multiple biopsies from the edge and centre to exclude Marjolin\'s ulcer, which behaves aggressively and spreads to nodes.',
    'Pressure, silicone, splinting and therapy decide whether a release lasts; recurrence calls for more durable tissue, usually a flap, not another thin graft.',
  ],
  examTips: [
    'When presenting a burn contracture case, describe the scar (site, morphology, maturity), the function lost (measured angles), the deep structures involved, the available normal tissue and donor sites, then give a prioritised plan.',
    'Be ready to draw a Z-plasty and a five-flap plasty, label the angles, and state the theoretical gain for each angle in the table.',
    'In a viva on neck contracture, always raise the airway before the examiner does, and describe awake fibreoptic intubation or release under local anaesthesia with a surgical airway plan.',
    'Know the difference between primary and secondary graft contraction and which graft shows more of each; it is a favourite short-answer question.',
    'For any chronic burn scar ulcer in a clinical examination, examine the regional nodes, mention biopsy from multiple sites, and discuss Marjolin\'s ulcer.',
    'Name the indications for early release specifically rather than saying "severe cases"; examiners want eyelid, airway, mouth, subluxation, growth and malignancy.',
    'Discuss rehabilitation and the resource-limited setting in every answer: pressure, splinting, local garments and family training show mature judgement.',
  ],
  clinicalPearls: [
    'The released defect is often several times the width of the visible band; plan donor sites for the defect you will create, not the scar you see.',
    'If the metacarpophalangeal joints do not flex after release of dorsal hand scar, the problem is the collateral ligaments and capsule, not the skin.',
    'A child who sleeps with a pillow after a neck release will recontract; remove the pillow and use the collar at night.',
    'In dark skin, supraclavicular and scalp donor sites give the best colour match for the face; abdominal and thigh skin often heals darker.',
    'Loss of elbow motion with supple skin after a major burn is heterotopic ossification until a radiograph proves otherwise.',
    'In long-standing knee flexion contracture, check the foot pulses and sensation after extension in theatre; graft in the safe position and gain the rest gradually.',
    'A pressure garment that the patient cannot afford to replace is ineffective after a few months; plan replacement or a local alternative from the start.',
    'Ketamine preserves breathing and reflexes, but it is not an airway plan; the surgeon must be scrubbed and ready before induction in severe neck contracture.',
  ],
  commonMistakes: [
    'Releasing a contracture only partly, stopping the incision within scar rather than carrying it into normal tissue, so that the contracture recurs at the ends.',
    'Using a thin meshed split-thickness graft across the neck, axilla or hand and expecting it not to contract.',
    'Attempting a Z-plasty on a broad sheet of scar with no adjacent supple skin to borrow.',
    'Inducing general anaesthesia with a muscle relaxant in a patient with a mentosternal contracture before the airway is secured.',
    'Forcing full extension of a long-standing knee or finger flexion contracture at operation, causing nerve traction injury or vascular compromise.',
    'Treating a chronic burn scar ulcer with repeated dressings or a graft without biopsy, missing a Marjolin\'s ulcer.',
    'Neglecting postoperative splinting and pressure therapy, or discharging the patient without training the family, so the surgical gain is lost within months.',
    'Excising or grafting over the breast bud during reconstruction of chest burns in a prepubertal girl.',
  ],
  references: [
    'Herndon DN, editor. Total Burn Care. 5th ed. Edinburgh: Elsevier; 2018. Chapters on reconstruction of burn deformities, hypertrophic scarring and rehabilitation.',
    'Neligan PC, editor. Plastic Surgery. 4th ed. London: Elsevier; 2018. Volume 4, chapters on burn reconstruction.',
    'Chung KC, editor. Grabb and Smith\'s Plastic Surgery. 8th ed. Philadelphia: Wolters Kluwer; 2020.',
    'Kurtzman LC, Stern PJ. Upper extremity burn contractures. Hand Clin. 1990;6(2):261–279.',
    'Hyakusoku H, Yamamoto T, Fumiiri M. The propeller flap method. Br J Plast Surg. 1991;44(1):53–54.',
    'Mustoe TA, Cooter RD, Gold MH, et al. International clinical recommendations on scar management. Plast Reconstr Surg. 2002;110(2):560–571.',
    'Gold MH, Berman B, Clementoni MT, Gauglitz GG, Nahai F, Murcia C. Updated international clinical recommendations on scar management: part 1, evaluating the evidence. Dermatol Surg. 2014;40(8):817–824.',
    'Sullivan T, Smith J, Kermode J, McIver E, Courtemanche DJ. Rating the burn scar. J Burn Care Rehabil. 1990;11(3):256–260.',
    'Draaijers LJ, Tempelman FR, Botman YA, et al. The Patient and Observer Scar Assessment Scale: a reliable and feasible tool for scar evaluation. Plast Reconstr Surg. 2004;113(7):1960–1965.',
    'Kerr-Valentic MA, Samimi K, Rohlen BH, Agarwal JP, Rockwell WB. Marjolin\'s ulcer: modern analysis of an ancient problem. Plast Reconstr Surg. 2009;123(1):184–191.',
    'World Health Organization. Burns: fact sheet. Geneva: WHO; 2023.',
    'Deitch EA, Wheelahan TM, Rose MP, Clothier J, Cotter J. Hypertrophic burn scars: analysis of variables. J Trauma. 1983;23(10):895–898.',
    'Onah II. A classification system for postburn mentosternal contractures. Arch Surg. 2005;140(7):671–675.',
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 6-year-old boy sustained deep facial flame burns from a kerosene lamp explosion. Three months after healing he has a severe lower and upper eyelid ectropion, cannot close his eyes during sleep, and the ophthalmologist reports punctate corneal staining. The facial scars are red and raised. What is the most appropriate management?',
      options: [
        'Continue lubricants and pressure mask until the scars mature at 12–18 months',
        'Intralesional triamcinolone into the eyelid scars every four weeks',
        'Early release of the eyelid contractures with full-thickness grafting and temporary tarsorrhaphy',
        'Permanent complete tarsorrhaphy and defer all reconstruction to adulthood',
        'Fractional carbon dioxide laser to the eyelid scars',
      ],
      correctAnswer: 2,
      explanation: 'Exposure keratopathy threatens sight, so this is a classic indication for early release before scar maturation. The lids are released with incisions beyond the canthi, overcorrected and resurfaced with full-thickness grafts held on stretch by a temporary tarsorrhaphy or Frost suture. Waiting for maturity risks corneal ulceration and blindness. Steroid and laser may soften scars but will not provide the extra tissue needed. A permanent complete tarsorrhaphy blocks vision and does not correct the deficiency of eyelid skin.',
    },
    {
      id: 'q2',
      question: 'A resident plans to release a linear antecubital burn band with lax skin on either side using a single Z-plasty with lateral limbs at 60 degrees to the central limb. What is the theoretical gain in length along the central limb?',
      options: [
        'About 75%',
        'About 25%',
        'About 50%',
        'About 100%',
        'About 120%',
      ],
      correctAnswer: 0,
      explanation: 'The theoretical gain of a Z-plasty increases with the angle of the lateral limbs: about 25% at 30 degrees, 50% at 45 degrees, 75% at 60 degrees, 100% at 75 degrees and 120% at 90 degrees. The 60 degree design is the standard compromise between length gained and ease of transposition. The actual gain is less because skin, and especially scar, is not perfectly elastic. A gain of 100% or 120% requires wider angles that produce flaps that are hard to transpose.',
    },
    {
      id: 'q3',
      question: 'A 24-year-old woman presents four years after a petrol fire with a mature mentosternal contracture; her chin is fused to the upper sternum, mouth opening is 2 cm, and she cannot extend her neck. She is scheduled for neck release. Which airway plan is safest?',
      options: [
        'Intravenous induction with propofol and suxamethonium followed by direct laryngoscopy',
        'Inhalational induction and insertion of a laryngeal mask airway for the whole procedure',
        'Elective tracheostomy under general anaesthesia with muscle relaxation before any release',
        'Awake fibreoptic intubation under topical anaesthesia, with a surgeon ready for a surgical airway',
        'Induction with a long-acting muscle relaxant and video laryngoscopy',
      ],
      correctAnswer: 3,
      explanation: 'Severe neck contracture with limited mouth opening is a predicted difficult airway in which face-mask ventilation and laryngoscopy may fail. Spontaneous breathing must be preserved until the tube is in, by awake fibreoptic intubation or by releasing the contracture under local anaesthesia or ketamine. Muscle relaxants before securing the airway risk a cannot-intubate, cannot-oxygenate situation. A laryngeal mask may not seat in a distorted pharynx. Tracheostomy through dense scar after induction is hazardous and unnecessary when fibreoptic intubation is possible.',
    },
    {
      id: 'q4',
      question: 'An 18-year-old woman has raised, red, itchy scars on the forearm eight months after a hot-oil scald. Which finding most strongly suggests hypertrophic scar rather than keloid?',
      options: [
        'The scar is very itchy and tender',
        'The scar remains within the borders of the original burn and has begun to flatten',
        'The scar is raised more than 3 mm above the skin',
        'The patient has dark skin',
        'The scar contains thick bundles of collagen on biopsy',
      ],
      correctAnswer: 1,
      explanation: 'Hypertrophic scars stay within the boundaries of the original wound and tend to regress partially over one to two years, whereas keloids grow beyond the original wound and do not regress. Itch, tenderness and elevation occur in both. Dark skin predisposes to both, so it does not discriminate. Thick hyalinised collagen bundles are characteristic of keloid rather than hypertrophic scar, which shows finer fibres arranged in nodules with myofibroblasts expressing alpha-smooth muscle actin.',
    },
    {
      id: 'q5',
      question: 'A 30-year-old man has extensive hypertrophic scars on both arms two months after healing of deep dermal burns. The therapist is preparing pressure garments. Which prescription is most appropriate?',
      options: [
        'About 5–10 mmHg worn at night only for three months',
        'About 40–50 mmHg worn for eight hours a day until the scars are flat',
        'About 20–30 mmHg worn for six weeks and then stopped',
        'Any comfortable elastic sleeve worn during the day when the scars itch',
        'About 20–30 mmHg worn for about 23 hours a day until the scars mature',
      ],
      correctAnswer: 4,
      explanation: 'Pressure therapy is most often prescribed at about 20–30 mmHg and worn for about 23 hours a day, removed only for bathing, skin care and massage, until the scar has matured, usually 12–18 months or longer. Lower pressures seem less effective, and much higher pressures cause discomfort, skin breakdown and poor adherence. Six weeks is far too short because the scar remains active for many months. Intermittent wear when symptomatic does not provide the sustained pressure the treatment depends on.',
    },
    {
      id: 'q6',
      question: 'A 7-year-old girl has a healed deep dorsal hand burn. Her metacarpophalangeal joints are drifting into hyperextension and her fingers are beginning to claw. In which position should her night splint hold the hand?',
      options: [
        'Wrist neutral, metacarpophalangeal and interphalangeal joints all fully extended',
        'Wrist in slight extension, metacarpophalangeal joints flexed 70–90 degrees, interphalangeal joints extended, thumb abducted',
        'Wrist flexed, metacarpophalangeal joints extended, interphalangeal joints flexed',
        'Wrist extended, all finger joints flexed into a fist',
        'Wrist neutral, metacarpophalangeal joints extended, thumb adducted across the palm',
      ],
      correctAnswer: 1,
      explanation: 'Dorsal hand contracture pulls the metacarpophalangeal joints into hyperextension and the interphalangeal joints into flexion, producing a claw. The safe position, with the wrist in slight extension, metacarpophalangeal joints flexed about 70–90 degrees and interphalangeal joints extended, keeps the collateral ligaments at full length and stretches the dorsal scar. Splinting with the metacarpophalangeal joints extended reinforces the deformity. A fist position lets the interphalangeal joints develop flexion contractures as the volar plates shorten, and an adducted thumb allows the first web to contract.',
    },
    {
      id: 'q7',
      question: 'A 52-year-old farmer presents with a 6 cm ulcer on the anterior shin within a burn scar from childhood. It has failed to heal for eight months despite dressings, the edges are raised and everted, it bleeds on touch, and there is a firm inguinal node. What is the most important next step?',
      options: [
        'Split-thickness skin grafting after a week of dressings',
        'Wound swab and a six-week course of oral antibiotics',
        'Negative pressure wound therapy to prepare the bed',
        'Multiple incisional biopsies from the edge and centre of the ulcer',
        'Above-knee amputation',
      ],
      correctAnswer: 3,
      explanation: 'A chronic non-healing ulcer in an old burn scar with everted edges, contact bleeding and a palpable node is a Marjolin\'s ulcer until proven otherwise. Diagnosis requires multiple incisional biopsies from the edges and centre because malignant change can be focal. Grafting, negative pressure therapy or prolonged antibiotics delay diagnosis while the tumour spreads. Amputation may eventually be needed if bone is invaded, but it cannot be undertaken without a tissue diagnosis and staging, including assessment of the inguinal node.',
    },
    {
      id: 'q8',
      question: 'A 15-year-old boy cannot abduct his shoulder beyond 60 degrees after a flame burn. Examination shows scarring of both the anterior and posterior axillary folds, and the hair-bearing skin of the axillary dome has been replaced by scar. What is the Kurtzman and Stern type?',
      options: [
        'Type 3',
        'Type 1A',
        'Type 1B',
        'Type 2',
        'Type 4',
      ],
      correctAnswer: 0,
      explanation: 'Kurtzman and Stern classify axillary contractures as type 1A (anterior fold only), type 1B (posterior fold only), type 2 (both folds with the dome spared) and type 3 (both folds and the dome). Involvement of both folds and the dome makes this type 3, which usually needs release with grafting or regional flaps such as a parascapular flap, because there is no supple dome skin for local flaps. Type 2 would allow flaps from the spared dome. There is no type 4 in this classification.',
    },
    {
      id: 'q9',
      question: 'A 35-year-old man has had a 70 degree fixed flexion contracture of the knee for six years. At operation, after release of the popliteal scar, the knee extends to 30 degrees but further extension makes the dorsalis pedis pulse disappear. What is the best course of action?',
      options: [
        'Extend the knee fully and apply a cylinder cast to maintain the correction',
        'Abandon the procedure and close the wound primarily',
        'Perform femoral shortening osteotomy at the same sitting',
        'Divide the hamstring tendons and the posterior capsule and then extend fully',
        'Graft the defect at the safe position and achieve further extension gradually with serial splints or external distraction',
      ],
      correctAnswer: 4,
      explanation: 'In long-standing flexion contractures the popliteal vessels and nerves are shortened, so forcing full extension risks arterial occlusion and nerve traction injury. The knee should be fixed at the position achieved without vascular compromise, the defect grafted, and the remaining correction gained gradually with serial splints or casts or an external fixator that lets the soft tissues lengthen. Forced extension, with or without dividing tendons and capsule, ignores the neurovascular limit. Abandoning the release wastes a correctable gain, and osteotomy is not first-line.',
    },
    {
      id: 'q10',
      question: 'A 20-year-old woman has a narrow linear burn band across the first web space of her dominant hand limiting thumb abduction. The skin on the dorsal and palmar sides of the web is supple and unscarred. Which procedure is most appropriate?',
      options: [
        'Excision of the band and thin meshed split-thickness graft',
        'Groin flap',
        'Four-flap Z-plasty of the first web',
        'Tissue expansion of the dorsum of the hand',
        'Adductor pollicis release alone through a palmar incision',
      ],
      correctAnswer: 2,
      explanation: 'A narrow linear band with supple adjacent skin is the ideal indication for a local Z-plasty technique, and the four-flap Z-plasty is the classic choice for the first web because it deepens the web with a rounded contour using like tissue. A thin meshed graft contracts and gives a poor web. A groin flap is a distant flap for large defects and is excessive here. Expansion of the hand dorsum is slow and unnecessary. Releasing the adductor without addressing the skin band does not correct a cutaneous contracture.',
    },
    {
      id: 'q11',
      question: 'A 9-year-old girl has mature scarring across the anterior chest from a scald at age 3. The nipples are present but the chest skin is tight. Her mother asks about future breast development. What is the most important principle in planning her reconstruction?',
      options: [
        'Preserve the breast bud beneath the nipple-areola complex and release the constricting scar as the breast develops',
        'Excise all chest scar including the nipple-areola complex and resurface with a single full-thickness graft',
        'Insert tissue expanders beneath the breast buds now to prepare skin for development',
        'Delay all intervention until she has completed puberty, regardless of breast shape',
        'Apply firm pressure garments over the breasts throughout puberty to prevent hypertrophy',
      ],
      correctAnswer: 0,
      explanation: 'The breast bud lies beneath the nipple-areola complex and must be preserved; its excision or damage causes amastia. The overlying scar can restrict and distort the developing breast, so it is released at the inframammary fold and around the mound as development begins, with resurfacing by grafts or flaps and repeated releases as needed. Excising the nipple-areola complex destroys the bud. Expanders beneath the bud risk injuring it. Waiting until puberty is complete allows deformity, and prolonged firm pressure restricts development.',
    },
    {
      id: 'q12',
      question: 'A 28-year-old woman with Fitzpatrick type V skin is to have the hypertrophic scar of her left cheek aesthetic unit excised and resurfaced with a graft. Unburned skin is available at all common donor sites. Which donor site gives the best colour and texture match?',
      options: [
        'Lower abdomen full-thickness graft',
        'Anterior thigh thick split-thickness graft',
        'Groin full-thickness graft',
        'Medial arm full-thickness graft',
        'Supraclavicular full-thickness graft',
      ],
      correctAnswer: 4,
      explanation: 'Skin from above the clavicles, such as the supraclavicular and postauricular regions and the scalp, best matches facial colour and texture because it shares similar sun exposure and dermal characteristics. In darker skin, grafts from the abdomen, groin and thigh often heal hyperpigmented and look patchy on the face. The groin and lower abdomen provide large full-thickness grafts and are useful for the hand and limbs. The medial arm is pale and thin and gives a poor colour match for the cheek.',
    },
    {
      id: 'q13',
      question: 'A 12-year-old boy has burn alopecia involving about 40% of the scalp, with healthy hair-bearing scalp elsewhere. The family can attend weekly clinic visits. What is the best reconstructive option?',
      options: [
        'Excision and split-thickness skin grafting',
        'Follicular unit hair transplantation into the scar',
        'Serial tissue expansion of the hair-bearing scalp with advancement flaps',
        'Free latissimus dorsi flap with a skin graft',
        'A wig and no surgery',
      ],
      correctAnswer: 2,
      explanation: 'Tissue expansion of the remaining hair-bearing scalp provides like tissue with hair, colour and texture, and serial expansion can reconstruct defects of up to about half the scalp. Weekly attendance makes it feasible. A skin graft gives a hairless, thin scalp. Follicular transplantation into wide scar is unreliable and suited to small patches. A free flap with graft adds bulk without hair. A wig may be a choice for some patients, but it is not the best reconstructive option when expansion is possible.',
    },
    {
      id: 'q14',
      question: 'A 25-year-old woman is undergoing neck tissue expansion before excision of a burn scar. At the eighth week, with about 90% of the planned volume injected, a small area of the expander becomes visible through the thinned skin. There is no redness, fever or discharge. What is the most appropriate management?',
      options: [
        'Remove the expander immediately and abandon reconstruction',
        'Continue weekly inflation to the full planned volume',
        'Deflate the expander completely and restart in six months',
        'Proceed early to the second stage, remove the expander and advance the expanded flap',
        'Apply a split-thickness graft over the exposed expander',
      ],
      correctAnswer: 3,
      explanation: 'When an expander becomes exposed late, close to the end of expansion and without infection, the usual approach is to proceed early to the second stage and use the tissue already gained, accepting slightly less advancement than planned. Further inflation increases the exposure and risks infection and loss of the whole reconstruction. Removing and abandoning, or deflating and restarting later, wastes nearly complete expansion. A skin graft cannot take on a silicone surface. Early exposure, or infected exposure, usually requires removal.',
    },
    {
      id: 'q15',
      question: 'A 22-year-old man has a 3 cm firm, raised, intensely itchy nodule within a mature burn scar on his upper chest that has not improved after six months of silicone gel. What is the most appropriate next treatment?',
      options: [
        'Excision and primary closure without adjuvant treatment',
        'Intralesional triamcinolone acetonide, 10–40 mg/mL, repeated every 4–6 weeks',
        'Oral prednisolone for three months',
        'Topical hydrocortisone 1% cream twice daily',
        'Split-thickness skin grafting after excision',
      ],
      correctAnswer: 1,
      explanation: 'Intralesional triamcinolone, typically 10–40 mg/mL injected into the scar every 4–6 weeks, is the standard second-line treatment for raised, itchy hypertrophic scars and keloid nodules that do not respond to silicone. The patient should be warned about atrophy and hypopigmentation, which are visible in dark skin. Excision alone on the presternal area has a high recurrence rate, especially if the lesion is keloidal. Systemic steroids carry unnecessary risk, weak topical steroids do not penetrate thick scar, and grafting is not indicated.',
    },
    {
      id: 'q16',
      question: 'A 10-year-old girl has perioral burn scarring with a mouth opening of 15 mm and narrowed commissures; she struggles to eat and her dentist cannot treat her carious teeth. Her scars are mature. What is the most appropriate management?',
      options: [
        'Continue oral splints for another year before any surgery',
        'Full-thickness grafting of the whole perioral unit without commissure surgery',
        'Intralesional steroid to the commissures',
        'Bilateral commissuroplasty with mucosal advancement, followed by oral splinting',
        'Bilateral lip-switch flaps',
      ],
      correctAnswer: 3,
      explanation: 'Established microstomia that interferes with eating and dental care, in a mature scar, is treated by commissuroplasty: the scarred commissures are excised to the normal position and oral mucosa is advanced to form the new vermilion, followed by months of oral splinting to prevent recurrence. Further splinting alone is unlikely to succeed once scar is mature and fixed. Grafting the perioral unit does not widen the commissures. Steroid will not create tissue. Lip-switch flaps reconstruct lip tissue loss, not commissural narrowing.',
    },
    {
      id: 'q17',
      question: 'A 26-year-old trader has an antecubital burn contracture limiting elbow extension to minus 35 degrees, four months after healing. The scar is red, raised and itchy. She can work and has no subluxation or ulceration. What is the best management now?',
      options: [
        'Immediate excision of the scar and full-thickness grafting',
        'Pressure garment, silicone, night extension splint and supervised therapy, with review for surgery after maturation',
        'Free anterolateral thigh flap to resurface the antecubital fossa',
        'Manipulation under anaesthesia to straighten the elbow',
        'Elbow arthrolysis with anterior capsulotomy',
      ],
      correctAnswer: 1,
      explanation: 'A moderate contracture in an immature scar without a threat to function, joint integrity or skin stability is best managed non-operatively: pressure, silicone, extension splinting and therapy, with reassessment for surgery when the scar matures. Many such contractures improve considerably. Early surgery on immature scar has a higher recurrence risk and is reserved for specific indications. A free flap is excessive for this stage. Manipulation tears scar and can injure the joint and neurovascular structures, and the capsule is not the cause here.',
    },
    {
      id: 'q18',
      question: 'A 19-year-old man had release of an anterior neck contracture with a thin meshed split-thickness graft two years ago. The contracture has recurred and he again cannot extend his neck. The shoulders and upper back have unburned skin. Which reconstruction gives the most durable result?',
      options: [
        'Repeat release with another thin meshed split-thickness graft',
        'Multiple Z-plasties within the grafted area',
        'Intralesional triamcinolone and pressure collar alone',
        'Release with a thick split-thickness graft and a soft collar for six weeks',
        'Release and resurfacing with flap tissue such as pre-expanded or supraclavicular flaps',
      ],
      correctAnswer: 4,
      explanation: 'Recurrence after a thin meshed graft reflects the high secondary contraction of thin grafts on a mobile bed. The answer to recurrence is more durable tissue: flaps carrying their own blood supply and fat, such as supraclavicular artery island flaps, pre-expanded flaps from the shoulder or back, or free flaps, combined with prolonged splinting. Another thin graft will likely fail again. Z-plasties need lax adjacent skin, which a grafted sheet lacks. Steroid cannot lengthen a contracture, and a thick graft with six weeks of collar is unlikely to be enough.',
    },
    {
      id: 'q19',
      question: 'A 30-year-old man has flexion of the proximal interphalangeal joint and hyperextension of the distal interphalangeal joint of his middle finger after a deep dorsal hand burn. Which mechanism best explains this deformity?',
      options: [
        'Rupture of the terminal extensor tendon at the distal phalanx',
        'Contracture of the flexor digitorum profundus tendon',
        'Destruction of the central slip with volar migration of the lateral bands',
        'Adhesion of the volar plate of the distal interphalangeal joint',
        'Shortening of the collateral ligaments of the metacarpophalangeal joint',
      ],
      correctAnswer: 2,
      explanation: 'This is a burn boutonnière deformity. Deep dorsal burns destroy the central slip over the proximal interphalangeal joint, and the lateral bands slip volar to the joint axis, so they flex the proximal joint and hyperextend the distal joint. Terminal tendon rupture causes a mallet finger. Flexor contracture would flex both interphalangeal joints. Volar plate adhesion does not explain distal hyperextension. Collateral ligament shortening at the metacarpophalangeal joint limits flexion there and is part of the claw hand, not this deformity.',
    },
    {
      id: 'q20',
      question: 'A senior resident is releasing a broad flexion band across the volar wrist before grafting. Where should the release incision be placed to minimise recurrence?',
      options: [
        'Across the full width of the contracture at the point of maximum tension, extended into normal skin with fish-tail ends',
        'Along the longitudinal axis of the band from the forearm to the palm',
        'Across the central half of the band only, leaving the edges intact',
        'Around the edge of the scar, excising it completely in every case',
        'Through multiple small stab incisions in the scar to allow stretching',
      ],
      correctAnswer: 0,
      explanation: 'A complete release is carried across the full width of the contracture at the point of maximum tension, usually the joint crease, and extended into normal tissue at each end; fish-tail or Y-shaped ends prevent recontracture at the corners. A longitudinal incision does not release a transverse band. Releasing only the central part leaves tethering at the margins and recurrence. Complete excision is indicated for unstable or unsightly scar but is not required for every release. Stab incisions do not give a controlled, complete release.',
    },
    {
      id: 'q21',
      question: 'A 38-year-old woman recovering from a 45% total body surface area burn has progressive loss of elbow flexion and extension three months after discharge. The skin over the elbow is supple and well healed, and there is a firm, tender mass in the posterior elbow. Which investigation is most likely to confirm the diagnosis?',
      options: [
        'Nerve conduction studies of the ulnar nerve',
        'Serum creatine kinase',
        'Duplex ultrasound of the brachial artery',
        'Full blood count and ESR',
        'Plain radiographs of the elbow',
      ],
      correctAnswer: 4,
      explanation: 'Progressive loss of elbow movement with supple overlying skin after a major burn suggests heterotopic ossification, which is most common at the elbow and is shown by plain radiographs as ectopic bone. Nerve conduction studies may be useful later because the ulnar nerve can be entrapped, but they do not confirm the cause of stiffness. Creatine kinase and vascular imaging are not diagnostic. Inflammatory markers are non-specific. Excision of heterotopic bone is usually deferred until it has matured.',
    },
    {
      id: 'q22',
      question: 'Following release of a dorsal hand contracture, part of the extensor tendons is exposed but the paratenon is intact. The surgeon applies a bilayer dermal regeneration template with a silicone outer layer. What is the correct subsequent management?',
      options: [
        'Remove the template after 48 hours and apply a full-thickness graft',
        'Leave the template permanently as definitive cover',
        'Allow the template to vascularise for about 2–3 weeks, then remove the silicone layer and apply a thin split-thickness graft',
        'Apply a thick split-thickness graft directly over the silicone layer at the same operation',
        'Replace the template weekly until epithelialisation occurs from the edges',
      ],
      correctAnswer: 2,
      explanation: 'A bilayer dermal template forms a vascularised neodermis over about 2–3 weeks. The temporary silicone layer is then peeled off and replaced by a thin split-thickness autograft, giving a reconstruction that contracts less than a thin graft alone. Removing it after 48 hours is too early for vascularisation. The silicone layer is not permanent skin. A graft cannot take over silicone. Weekly replacement disrupts vascular ingrowth, and edge epithelialisation alone would give a fragile, contracted scar.',
    },
    {
      id: 'q23',
      question: 'On the first postoperative day after release and grafting of a type 3 axillary contracture, the nurse asks how the arm should be positioned. Which position is most appropriate?',
      options: [
        'Adducted against the chest in a sling to protect the graft',
        'Abducted to about 90 degrees with slight horizontal flexion on a padded splint',
        'Abducted to 150 degrees with full external rotation to maximise stretch',
        'Free positioning as comfortable, with exercises starting the same day',
        'Elevated vertically above the head with the elbow flexed',
      ],
      correctAnswer: 1,
      explanation: 'After axillary release the arm is splinted in abduction of about 90 degrees with slight horizontal flexion, which holds the graft on stretch while reducing the risk of brachial plexus traction. Adduction in a sling allows the graft to contract and recreates the deformity. Hyperabduction with external rotation stretches the brachial plexus and may cause palsy. Free positioning and immediate vigorous exercise risk shear and graft loss. Vertical elevation with elbow flexion is uncomfortable and also strains the plexus.',
    },
    {
      id: 'q24',
      question: 'A resident asks which cellular process is chiefly responsible for the progressive shortening of a hypertrophic burn scar over the months after healing. What is the best answer?',
      options: [
        'Persistence of myofibroblasts expressing alpha-smooth muscle actin under the influence of TGF-β1 and tension',
        'Excessive keratinocyte proliferation in the epidermis',
        'Loss of elastin fibres from the papillary dermis',
        'Increased collagenase activity breaking down type I collagen',
        'Infiltration of the scar by neutrophils',
      ],
      correctAnswer: 0,
      explanation: 'Myofibroblasts, which differentiate from fibroblasts under transforming growth factor beta and mechanical tension, express alpha-smooth muscle actin and exert contractile force on the matrix. In hypertrophic scars they persist instead of undergoing apoptosis, and new collagen is laid down and cross-linked in the shortened position. Keratinocyte signalling influences fibroblasts but does not itself contract the scar. Elastin loss reduces elasticity rather than causing active shortening. Increased collagenase would soften rather than contract, and neutrophils belong to early inflammation.',
    },
    {
      id: 'q25',
      question: 'A 14-year-old girl from a rural community has extensive hypertrophic scars of both legs after a flame burn. Her family cannot afford custom-made pressure garments or replacements, and the nearest therapist is 150 km away. Which plan is most appropriate?',
      options: [
        'Advise that scar management is not possible and wait for spontaneous maturation',
        'Proceed immediately to excision of all scars and grafting',
        'Prescribe oral prednisolone until the scars flatten',
        'Use locally sewn elastic garments or elasticated tubular bandages checked for fit, with silicone where affordable and family-taught massage and splinting',
        'Refer abroad for laser therapy before any other treatment',
      ],
      correctAnswer: 3,
      explanation: 'In resource-limited settings the principles of scar management remain the same but the tools are adapted. Locally sewn elastic garments, elasticated tubular bandages or carefully applied crepe bandages can provide useful pressure if fit and pressure are checked, and the family can be trained in massage, moisturising, splinting and exercise. Abandoning management allows worse scarring and contracture. Excision of immature diffuse scars risks recurrence. Systemic steroids are inappropriate, and overseas laser referral is unrealistic and not first-line.',
    },
  ],
};

export default article;
