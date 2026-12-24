import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Wound Classification and Assessment: A Systematic Approach and the TIME Principles`,

  overview: `Every house officer sees wounds every day: the laceration from a motorcycle crash in the emergency room at midnight, the discharging laparotomy wound on the surgical ward, the sacral pressure injury in a patient with a spinal cord injury, the diabetic foot that smells before you reach the bed, and the long-standing leg ulcer that has been dressed with herbs, palm oil and toothpaste before arrival. The quality of care each of these patients receives depends less on the dressing that is eventually applied than on the quality of the first assessment. A wound that is described as "dirty, dressed" in the notes has not been assessed; a wound that is described by its cause, site, size, depth, bed, exudate, edge, surrounding skin, neurovascular status and the patient factors that will govern its healing has been assessed, and the management plan almost writes itself.

This lecture gives you a structured way of looking at any wound. It begins with definitions and the burden of wounds, then revises the anatomy of the skin and soft tissues and the essentials of healing physiology that explain why wounds are classified the way they are. It then works through the classification systems a house officer must know and use: by mechanism and aetiology, by depth and tissue involved, by contamination and infection risk, by time course (acute versus chronic), and the specific grading systems for burns, pressure injuries, diabetic foot ulcers, open fractures and skin tears. The central part of the lecture is the systematic bedside assessment, followed by a detailed treatment of the TIME framework (Tissue management, Infection and inflammation control, Moisture balance, and Epithelial or Edge advancement), which is the organising principle of modern wound care and turns an assessment into a plan. The lecture closes with investigations and their interpretation, the local and systemic factors that delay healing, management algorithms for acute and chronic wounds, documentation and photography, special groups, and practice in resource-limited Nigerian settings.

By the end of this lecture you should be able to examine any wound, classify it in a way your seniors and the nursing team understand, recognise the wounds that are dangerous or that need a specialist, and write an assessment and plan that another doctor could follow without having to unwrap the dressing again.`,

  learningObjectives: [
    `Define acute, chronic and hard-to-heal wounds and explain the biological basis for the distinction`,
    `Classify wounds by mechanism, depth, contamination class and time course, and apply the specific grading systems for burns, pressure injuries, diabetic foot ulcers, open fractures and skin tears`,
    `Perform and document a systematic wound assessment covering history, measurement, wound bed, exudate, edge, periwound skin, pain and neurovascular status`,
    `Apply the TIME framework (Tissue management, Infection control, Moisture balance, Epithelial or Edge advancement) to convert an assessment into a structured management plan`,
    `Distinguish contamination, colonisation, local infection, spreading infection and systemic infection, and choose appropriate sampling, antiseptic and antibiotic strategies`,
    `Select and interpret investigations for wounds, including blood tests, wound cultures, plain radiographs, ankle–brachial pressure index and biopsy`,
    `Identify local and systemic factors that delay healing and plan their correction`,
    `Recognise wounds that require urgent senior or specialist referral, and adapt assessment and care to resource-limited settings`,
  ],

  sections: [
    {
      title: `Definitions and the Burden of Wounds`,
      content: `A **wound** is a disruption of the normal anatomical structure and function of the skin and, often, of the underlying tissues. The disruption may be produced by mechanical, thermal, chemical, electrical or radiation energy, by pressure and shear, by loss of blood supply, by infection, by malignancy, or deliberately by a surgeon. The definition matters because it reminds you that a wound is a loss of function as well as of structure: the barrier against infection and fluid loss, temperature regulation, sensation and, in the hand and face, communication and work.

**Wound healing** is the restoration of that structure and function. In adult human skin healing is almost always by repair (replacement with scar) rather than true regeneration, except for superficial injuries confined to the epidermis and superficial dermis, which heal by re-epithelialisation from adnexal structures with little or no scar.

Wounds are a large and growing part of the work of every hospital. Globally, trauma, burns, surgical wounds, diabetic foot disease, venous and arterial leg ulcers and pressure injuries together account for a substantial share of hospital bed days and nursing time, and chronic wounds are a major cost to health systems in every country where they have been studied. In Nigeria and across West Africa the pattern of wounds reflects the local burden of disease: road traffic crashes (especially motorcycle crashes), interpersonal violence, domestic and industrial burns, diabetic foot disease presenting late with sepsis, pressure injuries in patients with spinal cord injury or prolonged immobility, chronic leg ulcers from venous disease, sickle cell disease and infection, Buruli ulcer in endemic communities, and malignant transformation in long-standing scars and ulcers. Reliable national figures for wound prevalence are not available, which is one more reason why careful local documentation is valuable.`,
      subsections: [
        {
          title: `Key Terms Used in This Lecture`,
          content: `| Term | Meaning |
|---|---|
| Acute wound | A wound that proceeds through the normal phases of healing in an orderly and timely way |
| Chronic or hard-to-heal wound | A wound that fails to progress through orderly, timely repair, conventionally not healing as expected within about 4–6 weeks despite appropriate care |
| Ulcer | A break in the continuity of an epithelial surface with loss of tissue, usually chronic |
| Primary intention | Healing after the wound edges are brought together by sutures, staples, tape or glue |
| Secondary intention | Healing of an open wound by granulation, contraction and epithelialisation |
| Tertiary intention | Delayed primary closure of a wound left open for a period, usually 3–5 days |
| Slough | Yellow or cream, moist, stringy or adherent non-viable tissue made of fibrin, dead cells and debris |
| Eschar | Black or brown, dry, leathery necrotic tissue |
| Undermining | Tissue destruction extending under an intact wound edge |
| Tunnelling or sinus | A channel extending from the wound into deeper tissue in one direction |
| Periwound | The skin within about 4 cm of the wound edge |`
        },
        {
          title: `Why Classification Matters`,
          content: `Classification is not an academic exercise. Each system answers a practical question:

- Mechanism tells you what injuries to expect and which structures to examine.
- Depth tells you whether the wound can heal on its own and which reconstructive option is needed.
- Contamination class tells you the infection risk, whether antibiotics are indicated and whether to close now or later.
- Time course tells you whether you are dealing with a normal healing process or with an underlying cause that must be found and treated.
- Specific grading systems (burns, pressure injuries, diabetic foot, open fractures) give a shared language for urgency, referral and prognosis.

A good wound description combines these: for example, "a contaminated, 6 cm full-thickness laceration over the dorsum of the right hand from a machete, 4 hours old, with an exposed extensor tendon".`
        }
      ]
    },
    {
      title: `Skin Anatomy and Healing Physiology for Wound Care`,
      content: `The skin is the largest organ of the body. Its thickness varies from less than 1 mm on the eyelids to several millimetres on the back, palms and soles, and it is thinner in infants and the elderly. Understanding its layers explains how deep a wound is, how it will heal, and why some wounds heal without scarring while others need grafts or flaps.

The **epidermis** is a stratified squamous keratinised epithelium with no blood vessels. Its basal layer contains the dividing keratinocytes that regenerate the surface, along with melanocytes, Langerhans cells and Merkel cells. The epidermis is nourished by diffusion from the dermis, so an injury limited to the epidermis heals rapidly and without scar.

The **dermis** is divided into a thin papillary dermis, rich in capillary loops, and a thicker reticular dermis composed of dense collagen and elastin that gives skin its strength. Hair follicles, sweat glands and sebaceous glands extend from the epidermis down into the dermis and subcutaneous fat; they are lined by epithelial cells that can resurface a partial-thickness wound. The deeper the injury, the fewer the surviving adnexal structures, and the slower and more scarred the healing.

The **subcutaneous tissue** (hypodermis) contains fat lobules, larger vessels and cutaneous nerves. Beneath it lies the **deep fascia**, then muscle, tendon, nerve, vessel, bone and joint. Exposure of tendon without paratenon, bone without periosteum, joints, or implants changes the wound from one that can granulate to one that usually needs flap cover.`,
      subsections: [
        {
          title: `Blood Supply of the Skin`,
          content: `Skin is supplied by perforating vessels that arise from deep source arteries and pass through or around muscles and fascia to form interconnected plexuses at the level of the deep fascia, the subdermis and the dermis. The territory of skin and deep tissue supplied by a single source artery is called an **angiosome**. This anatomy explains several clinical observations:

- Degloving injuries shear the skin off the deep fascia and tear the perforators, so skin that looks intact may die over the following days.
- Flaps of skin raised in a laceration survive best when their base is wide and orientated towards their blood supply; distally based flaps on the shin often necrose.
- Peripheral arterial disease reduces perfusion pressure across whole angiosomes, so a small wound on the foot may enlarge despite good local care.
- Smoking, hypothermia, hypovolaemia and vasoconstrictors reduce skin perfusion and oxygen delivery to the wound.`
        },
        {
          title: `Skin Appendages and Regional Variation`,
          content: `Areas with many adnexal structures, such as the face and scalp, heal partial-thickness injuries quickly and are also forgiving when closed primarily, because their blood supply is excellent. The pretibial skin, the dorsum of the foot and the skin over the sacrum have a thin subcutaneous layer and less robust perfusion, so wounds here heal slowly and break down easily. Palmar and plantar skin is thick, glabrous and anchored by fibrous septa, which limits swelling but also makes infection in the hand and foot spread along tendon sheaths and fascial spaces rather than to the surface. Pigmented skin, as in most of our patients, is more prone to hypertrophic scarring and keloid formation and to post-inflammatory hyper- or hypopigmentation; erythema is harder to see, so warmth, induration, pain and swelling must be sought more deliberately when assessing for infection.`
        },
        {
          title: `Phases of Healing: What You Need at the Bedside`,
          content: `Wound healing is a continuous process conventionally divided into four overlapping phases. Detailed physiology is the subject of the next lecture in this module; here we revise what you need to assess a wound.

| Phase | Approximate timing in an acute wound | Main events | What you see |
|---|---|---|---|
| Haemostasis | Minutes to hours | Vasoconstriction, platelet plug, fibrin clot, release of growth factors | Bleeding stops, clot forms |
| Inflammation | Days 1–4 approximately | Neutrophils clear bacteria; macrophages clear debris and orchestrate repair | Redness, warmth, swelling and pain confined to the wound margin |
| Proliferation | Days 4–21 approximately | Angiogenesis, fibroblast migration, collagen deposition, granulation tissue, contraction by myofibroblasts, re-epithelialisation | Red granular bed, wound shrinks, pink epithelial edge advances |
| Remodelling or maturation | From about week 3 to 12–18 months | Type III collagen replaced by type I, cross-linking, scar matures | Scar flattens, softens and pales |

Tensile strength of a sutured wound is only a small fraction of normal at one week, rises steeply over the next six weeks, and never fully returns; a mature scar reaches roughly 70–80% of the strength of unwounded skin. This is why skin sutures can be removed early from the face but abdominal fascial closure must hold for weeks, and why patients should avoid heavy lifting after a laparotomy.`
        },
        {
          title: `Modes of Healing`,
          content: `- **Primary intention**: clean wounds with little tissue loss are closed directly. Epithelial bridging occurs within 24–48 hours and the wound heals with a fine linear scar.
- **Secondary intention**: open wounds fill with granulation tissue, contract and epithelialise. Contraction can reduce the area of a wound substantially but causes contracture across joints and distortion of the face.
- **Tertiary intention (delayed primary closure)**: contaminated wounds are cleaned, debrided and left open, then closed after a few days when the bed is clean and there is no infection.
- **Partial-thickness healing**: wounds that leave adnexal structures re-epithelialise from those islands as well as from the edges, which is why superficial burns and split-skin graft donor sites heal in 1–3 weeks.`
        },
        {
          title: `Why Chronic Wounds Stall`,
          content: `A chronic wound is usually stuck in a prolonged inflammatory state. Persistent stimuli such as necrotic tissue, biofilm, repeated pressure, venous hypertension, ischaemia or a foreign body keep neutrophils and macrophages active. They release excessive proteases (matrix metalloproteinases and neutrophil elastase) and reactive oxygen species that degrade growth factors, their receptors and the new extracellular matrix. Cells at the edge become senescent and stop responding to growth signals, and the edge may roll under (epibole). The TIME framework, described later, was designed to identify and correct exactly these barriers.`
        }
      ]
    },
    {
      title: `Classification by Mechanism and Aetiology`,
      content: `The first question about any wound is "what caused it?". The mechanism predicts the pattern of tissue damage, the degree of contamination, the hidden injuries to look for and the expected course.

| Type | Mechanism | Typical features | Practical implications |
|---|---|---|---|
| Incised wound | Sharp edge (knife, glass, scalpel) | Clean straight edges, little tissue loss, bleeds freely | Deep structures (tendon, nerve, artery) often divided; examine function distally |
| Laceration | Blunt force tearing tissue | Irregular, bruised edges, tissue bridges in the depth | More contamination and devitalised tissue; debride before closure |
| Abrasion | Friction against a rough surface | Superficial loss of epidermis, embedded grit | Clean thoroughly to prevent traumatic tattooing |
| Contusion and haematoma | Blunt force without skin breach | Bruising, swelling, sometimes a fluctuant collection | Large haematomas may need drainage; watch for compartment syndrome |
| Puncture or stab | Narrow penetrating object | Small entry, unknown depth | Assume deep injury until proven otherwise; foreign bodies; tetanus risk |
| Avulsion and degloving | Shearing or traction | Flap or loss of skin, separation from fascia | Assess flap viability; may need excision and grafting |
| Crush | Compression between objects | Extensive deep damage beneath modest skin wounds | Compartment syndrome, rhabdomyolysis, late necrosis |
| Bite | Human or animal teeth | Puncture and laceration with heavy contamination | High infection risk; leave open or loosely closed; rabies and tetanus prophylaxis |
| Gunshot and blast | High or low energy missiles, blast wave | Small entry, possibly larger exit, cavitation | Extensive hidden damage; debride and leave open |
| Burn | Thermal, chemical, electrical, radiation | Depth often evolves over 48–72 hours | Estimate area and depth; electrical burns hide deep injury |
| Pressure injury | Sustained pressure and shear over bony prominence | Localised damage, deep tissue often worse than skin | Remove the cause; staging system |
| Vascular ulcer | Venous hypertension, arterial insufficiency, or both | Site and appearance differ by cause | ABPI before compression |
| Neuropathic ulcer | Loss of protective sensation, usually diabetic | Plantar, under pressure points, callus rim | Offloading; exclude ischaemia and osteomyelitis |
| Malignant wound | Primary skin cancer, Marjolin ulcer, fungating metastasis | Rolled or everted edge, friable bed, bleeding | Biopsy; never dress indefinitely without a diagnosis |
| Infective ulcer | Mycobacterium ulcerans, tropical ulcer, mycetoma, necrotising infection | Undermined edges, rapid spread or sinuses | Specific microbiology and treatment |
| Iatrogenic wound | Surgery, extravasation, radiation, tight casts | Context gives the diagnosis | Prevention and early recognition |`,
      subsections: [
        {
          title: `Hidden Injuries Predicted by Mechanism`,
          content: `- A glass laceration on the volar wrist must be presumed to involve flexor tendons, the median or ulnar nerve and the radial or ulnar artery until each has been tested.
- A "fight bite" over the knuckle (metacarpophalangeal joint) from striking a tooth is a penetrating injury of the joint until proven otherwise; it needs exploration, washout and antibiotics.
- A crush injury of the leg with a small skin wound may have extensive muscle necrosis and evolving compartment syndrome.
- A high-voltage electrical burn with small entry and exit points may have deep muscle necrosis along the current path, cardiac arrhythmia and myoglobinuria.
- A small puncture on the sole through a shoe may carry fragments of rubber and Pseudomonas into the plantar space.
- A stab wound to the trunk is assumed to penetrate a body cavity until evaluated by a senior surgeon.`
        },
        {
          title: `Surgical and Iatrogenic Wounds`,
          content: `Surgical wounds are the commonest wounds a house officer manages on the ward. They are planned, clean incisions in most cases, but they may break down (wound dehiscence), become infected (surgical site infection) or be left open deliberately (laparostomy, fasciotomy, debridement wounds). Iatrogenic wounds also include pressure injuries from casts, splints, oxygen masks, nasogastric tubes and urinary catheters (device-related pressure injuries), extravasation injuries from calcium, potassium, contrast, vasopressors or hypertonic dextrose, and radiation wounds. Many iatrogenic wounds are preventable, and their occurrence should prompt an incident report and a review of practice, not concealment.`
        }
      ]
    },
    {
      title: `Classification by Depth and Specific Grading Systems`,
      content: `Depth determines how a wound heals and what reconstruction it needs. The general depth classification applies to all wounds; specific grading systems refine it for burns, pressure injuries, diabetic foot ulcers, open fractures and skin tears.

| Depth | Tissues involved | Healing | Example |
|---|---|---|---|
| Superficial | Epidermis only | Days, no scar | Graze, superficial burn |
| Partial thickness | Epidermis and part of dermis | 1–3 weeks from adnexal remnants; deeper injuries scar | Deep abrasion, blister, split-skin graft donor site |
| Full thickness | Whole dermis into subcutaneous fat | Only from edges, by contraction and epithelialisation; usually needs graft if large | Full-thickness burn, excised lesion |
| Complex or deep | Fascia, muscle, tendon, nerve, vessel, bone, joint or viscera | Needs specialist repair, often flap cover | Open fracture, exposed tendon, degloving |`,
      subsections: [
        {
          title: `Burn Depth`,
          content: `| Depth | Appearance | Capillary refill | Sensation | Expected healing |
|---|---|---|---|---|
| Superficial (epidermal) | Red, dry, no blisters | Brisk | Painful | About a week, no scar |
| Superficial partial thickness | Pink, moist, blisters | Brisk | Very painful | Within 2–3 weeks, minimal scar |
| Deep partial thickness | Mottled red and white, drier | Sluggish or absent | Reduced | Over 3 weeks, hypertrophic scar likely; usually grafted |
| Full thickness | White, brown or black, leathery, dry | Absent | Absent | Only from edges; needs excision and grafting |

Burn depth evolves over 48–72 hours, especially when resuscitation is inadequate, so reassess depth at dressing changes. Estimate the total body surface area with the rule of nines in adults, the Lund and Browder chart in children, or the patient's palm (including fingers) as about 1% of body surface area for scattered burns. Erythema alone is not counted in the total.`
        },
        {
          title: `Pressure Injury Staging`,
          content: `The international guideline of the European Pressure Ulcer Advisory Panel, the National Pressure Injury Advisory Panel and the Pan Pacific Pressure Injury Alliance uses the following categories.

| Category | Description |
|---|---|
| Stage 1 | Intact skin with non-blanchable erythema; in darkly pigmented skin look for change in colour, warmth, firmness or pain compared with surrounding skin |
| Stage 2 | Partial-thickness loss with exposed dermis; a shallow pink wound or intact or ruptured serum blister; no slough |
| Stage 3 | Full-thickness skin loss; fat visible; slough or eschar may be present; undermining and tunnelling possible |
| Stage 4 | Full-thickness skin and tissue loss with exposed or palpable fascia, muscle, tendon, ligament, cartilage or bone |
| Unstageable | Full-thickness loss obscured by slough or eschar so depth cannot be confirmed |
| Deep tissue injury | Persistent non-blanchable deep red, maroon or purple discoloration or a blood-filled blister, from pressure and shear at the bone–muscle interface |

Pressure injuries are not reverse staged: a healing stage 4 injury is documented as a healing stage 4 injury, not as a stage 2 injury. Stable dry eschar on an ischaemic heel is usually left intact, whereas eschar elsewhere is often debrided to allow staging.`
        },
        {
          title: `Diabetic Foot Ulcer Grading`,
          content: `The **Wagner classification** is simple and still widely used in Nigerian practice:

| Grade | Description |
|---|---|
| Grade 0 | Intact skin; foot at risk, deformity or callus |
| Grade 1 | Superficial ulcer |
| Grade 2 | Deeper ulcer reaching tendon, capsule or bone, without abscess or osteomyelitis |
| Grade 3 | Deep ulcer with abscess, osteomyelitis or joint sepsis |
| Grade 4 | Localised gangrene of toes or forefoot |
| Grade 5 | Gangrene of the whole foot |

The **University of Texas classification** adds stages for infection and ischaemia to each depth grade, which better predicts amputation. The IWGDF and IDSA classify diabetic foot infection severity as uninfected, mild, moderate or severe (severe meaning systemic inflammatory signs). Whatever system you use, every diabetic foot ulcer assessment must record depth, ischaemia (pulses, ABPI where reliable) and infection, and must include a probe-to-bone test.`
        },
        {
          title: `Open Fractures: Gustilo and Anderson`,
          content: `| Type | Wound | Soft tissue and bone |
|---|---|---|
| Type I | Under 1 cm, clean | Minimal soft-tissue damage, simple fracture |
| Type II | 1–10 cm | Moderate soft-tissue damage, no extensive stripping |
| Type IIIA | Usually over 10 cm or high energy | Extensive damage but adequate soft-tissue cover of bone |
| Type IIIB | High energy | Periosteal stripping and bone exposure needing flap cover |
| Type IIIC | Any size | Arterial injury requiring repair |

The original 1976 system described types I to III; the subdivision of type III into A, B and C was added by Gustilo, Mendoza and Williams in 1984. High-energy mechanisms, farmyard or sewage contamination, and segmental fractures are graded as type III regardless of the size of the skin wound. The final grade is assigned in theatre after debridement. Open fractures need early intravenous antibiotics, tetanus prophylaxis, photographs, a sterile saline-soaked dressing, splintage and urgent orthopaedic and plastic surgical review.`
        },
        {
          title: `Skin Tears in Fragile Skin`,
          content: `Skin tears are traumatic wounds in thin, aged or steroid-damaged skin from friction, shear or blunt force, often during transfers. The International Skin Tear Advisory Panel (ISTAP) classification is:

| Type | Description |
|---|---|
| Type 1 | No skin loss; linear or flap tear that can be repositioned to cover the wound bed |
| Type 2 | Partial flap loss; the flap cannot cover the whole bed |
| Type 3 | Total flap loss exposing the entire wound bed |

Clean the tear, gently realign any viable flap with a moist cotton bud, and secure it with a non-adherent dressing marked with an arrow showing the direction of removal. Avoid sutures and adhesive strips that tear fragile skin.`
        }
      ]
    },
    {
      title: `Classification by Contamination and Infection Risk`,
      content: `All open wounds contain bacteria. The relevant questions are how many, of what kind, in what state (planktonic or biofilm), and whether the host can control them. Classification by contamination guides antibiotic prophylaxis, the timing of closure and the intensity of follow-up.

The **surgical wound classification** used by the CDC and in the WHO surgical site infection guideline is:

| Class | Definition | Examples | Traditional SSI risk |
|---|---|---|---|
| Class I: Clean | Uninfected wound, no inflammation, respiratory, alimentary, genital and urinary tracts not entered, primarily closed | Hernia repair, thyroidectomy, breast surgery | Low, about 1–2% |
| Class II: Clean-contaminated | Respiratory, alimentary, genital or urinary tract entered under controlled conditions without unusual contamination | Elective cholecystectomy, bowel resection with prepared bowel, hysterectomy | Moderate |
| Class III: Contaminated | Open fresh accidental wounds, major break in sterile technique, gross spillage from the gut, acute non-purulent inflammation encountered | Penetrating trauma under 4 hours old, enterotomy with spillage | High |
| Class IV: Dirty or infected | Old traumatic wounds with devitalised tissue, existing clinical infection or perforated viscera | Perforated typhoid ileitis with peritonitis, abscess drainage | Highest; in older series around 40% when closed primarily |

The exact infection rates vary greatly between hospitals and depend on the patient, the operation duration and the care given; quote the class, not a number, in your notes. Clean wounds generally need no antibiotic prophylaxis unless an implant is inserted or infection would be catastrophic. Clean-contaminated operations need a single dose of appropriate prophylaxis, timed so that tissue levels are adequate at incision: most units give it within 60 minutes before incision, and the WHO guideline accepts up to 120 minutes, depending on the half-life of the drug. Prophylaxis is not continued after the end of the operation. Contaminated wounds receive prophylaxis and often a short therapeutic course, depending on the degree of contamination. Dirty wounds need treatment courses of antibiotics, and the skin and subcutaneous tissue are often left open for delayed primary closure.`,
      subsections: [
        {
          title: `Traumatic Wound Contamination`,
          content: `For traumatic wounds, contamination depends on mechanism, environment and time since injury:

- Low contamination: clean incised wounds from glass or knives, seen early.
- Moderate contamination: lacerations from road crashes, wounds seen several hours after injury.
- Heavy contamination: soil, faeces, farmyard or sewage, river water, bites, gunshot wounds, crush injuries, and any wound with devitalised tissue or foreign material.

The traditional "golden period" of 6 hours for primary closure is not absolute. Well-vascularised areas such as the face and scalp can be closed safely much later after thorough cleansing, whereas a heavily contaminated crush wound of the leg should not be closed primarily even when seen within an hour. Judge each wound on its vascularity, contamination, tissue viability and the patient's risk factors.`
        },
        {
          title: `The Wound Infection Continuum`,
          content: `The International Wound Infection Institute describes a continuum of increasing bacterial burden and host impact:

| Stage | Description | Usual action |
|---|---|---|
| Contamination | Organisms present but not multiplying | Cleanse |
| Colonisation | Organisms multiplying without host reaction or delayed healing | Cleanse; no antimicrobials |
| Local (covert or overt) infection | Organisms invade the wound causing local signs or delayed healing; biofilm often involved | Cleanse, debride, topical antiseptic dressings |
| Spreading infection | Invasion beyond the wound edge: cellulitis, lymphangitis, crepitus | Systemic antibiotics plus local care |
| Systemic infection | Sepsis, septic shock, organ dysfunction | Sepsis bundle, systemic antibiotics, urgent surgical source control |

Covert signs of local infection in chronic wounds include hypergranulation, friable granulation that bleeds easily, pocketing or bridging of granulation tissue, new or increasing pain, increasing malodour and delayed healing. Overt signs are erythema, warmth, swelling, purulent discharge, wound breakdown and enlargement.`
        },
        {
          title: `Tetanus-Prone Wounds`,
          content: `Tetanus remains a cause of preventable death in Nigeria, and every wound assessment must include the patient's tetanus immunisation status. Tetanus-prone wounds include puncture wounds, wounds contaminated with soil or manure, wounds with devitalised tissue, compound fractures, burns, bites, wounds with retained foreign bodies, and wounds whose care has been delayed (often taken as more than 6 hours). Management depends on immunisation history:

- Fully immunised with a booster in the last 10 years: no vaccine needed for a clean minor wound; consider a booster for tetanus-prone wounds if the last dose was more than 5 years ago, according to local guidance.
- Incomplete, unknown or no immunisation: give a tetanus toxoid-containing vaccine (for example Td) and complete the primary course; for tetanus-prone wounds also give human tetanus immunoglobulin, commonly 250 IU intramuscularly at a different site (some guidelines advise 500 IU for heavily contaminated wounds or delays beyond 24 hours).

Thorough cleansing and removal of devitalised tissue remain the most important measures. National schedules differ: UK guidance, for example, regards a patient who has had five documented doses as fully protected and reserves immunoglobulin for high-risk wounds, whereas many other guidelines use the 5-year and 10-year booster rules above. Follow the national or hospital protocol and record what was given.`
        },
        {
          title: `Surgical Site Infection Definitions`,
          content: `The CDC criteria are the standard way of defining and auditing surgical site infection (SSI). An SSI occurs within 30 days of the operation, or within 90 days for some procedures in which an implant is left in place.

| Type | Tissues involved | Typical findings |
|---|---|---|
| Superficial incisional | Skin and subcutaneous tissue of the incision | Pus from the incision, organisms cultured, or pain, swelling, redness and heat with the incision deliberately opened |
| Deep incisional | Fascia and muscle layers | Pus from the deep incision, spontaneous dehiscence or deliberate opening with fever or localised pain, or an abscess |
| Organ or space | Any part of the anatomy opened or manipulated, other than the incision | Pus from a drain, an abscess on imaging or at reoperation, such as a pelvic or subphrenic collection |

Superficial SSI usually presents around the fifth to seventh postoperative day; earlier, rapidly spreading infection with severe pain suggests streptococcal or clostridial necrotising infection. The principles of management are to open the wound to release pus, send pus for culture, give systemic antibiotics when there is cellulitis or systemic upset, and look for a deeper source. Scoring systems such as the ASEPSIS and Southampton scores are used in audit and research.

**Wound dehiscence** is separation of the layers of a closed wound. Superficial dehiscence involves skin and fat; a full-thickness abdominal (fascial) dehiscence, often heralded by a sudden gush of serosanguineous fluid from the wound around the seventh to tenth day, may lead to evisceration (burst abdomen). Risk factors include infection, malnutrition, raised intra-abdominal pressure from cough, ileus or ascites, obesity, steroids, emergency surgery and poor closure technique. Cover exposed bowel with warm saline-soaked packs, resuscitate and inform the senior surgeon at once.`
        }
      ]
    },
    {
      title: `Acute Versus Chronic Wounds`,
      content: `An **acute wound** heals through the expected sequence within the expected time for its type and size. A **chronic wound** (now often called a hard-to-heal wound) has failed to proceed through an orderly and timely repair process. There is no single agreed time threshold. Many guidelines treat a wound as chronic if it has not healed in about 4–6 weeks despite appropriate care, and some studies of leg ulcers use 6 weeks or 3 months. A more useful working rule for the ward is that a wound which has not reduced in area by roughly 40–50% after 4 weeks of good standard care is unlikely to heal with that care alone, and needs reassessment of the diagnosis and the plan. This rule is supported by prospective data for diabetic foot ulcers (Sheehan and colleagues) and similar observations in venous leg ulcers.

Chronicity is a signal, not a diagnosis. It means that one or more underlying causes are still active and must be identified: unrelieved pressure, venous hypertension, ischaemia, neuropathy, infection or biofilm, foreign body or bone sequestrum, malnutrition, uncontrolled diabetes, immunosuppression, malignancy or an inflammatory skin disease.`,
      subsections: [
        {
          title: `Features of the Common Chronic Ulcers`,
          content: `| Feature | Venous ulcer | Arterial ulcer | Neuropathic ulcer | Pressure injury | Malignant ulcer |
|---|---|---|---|---|---|
| Typical site | Gaiter area, especially above the medial malleolus | Toes, heel, lateral malleolus, shin, pressure points | Plantar metatarsal heads, heel, toe tips | Sacrum, ischium, heels, trochanters, occiput | Anywhere; scars, burns, sun-exposed skin, chronic sinus |
| Edge | Sloping, irregular | Punched out | Punched out with thick callus rim | Variable, often undermined | Rolled, raised or everted |
| Bed | Shallow, granulating or sloughy | Pale, dry, necrotic, may expose tendon | Pink or granular, may probe to bone | Slough or eschar, often deep | Friable, bleeds, may be fungating |
| Exudate | Heavy | Minimal | Moderate | Variable | Often heavy and malodorous |
| Pain | Aching, relieved by elevation | Severe, worse on elevation and at night | Little or none | Variable | Variable |
| Surrounding skin | Oedema, haemosiderin staining, lipodermatosclerosis, varicose eczema | Shiny, hairless, cool, delayed capillary refill, absent pulses | Dry, fissured, callus, deformity | Non-blanching erythema | Induration, satellite nodules, regional nodes |`
        },
        {
          title: `Ulcers That Must Make You Think Again`,
          content: `- **Marjolin ulcer**: squamous cell carcinoma arising in a long-standing burn scar, chronic ulcer or osteomyelitis sinus. Suspect it when an old ulcer changes, enlarges, bleeds, develops a raised edge or exuberant granulation. It is frequently reported in Nigerian and West African series, partly because burn scars are often left to heal by secondary intention.
- **Buruli ulcer** (Mycobacterium ulcerans): painless nodule or plaque progressing to an extensive ulcer with deeply undermined edges, in endemic areas of southern Nigeria and elsewhere in West Africa.
- **Sickle cell leg ulcer**: painful ulcer near the malleoli in a young patient with sickle cell disease.
- **Tropical phagedenic ulcer**: rapidly enlarging, painful, sloughy ulcer of the lower leg in malnourished people.
- **Pyoderma gangrenosum**: rapidly enlarging painful ulcer with a violaceous undermined edge, worsened by debridement (pathergy), associated with inflammatory bowel disease and arthritis.
- **Vasculitic ulcers**: multiple, painful, punched-out ulcers with purpura, often with systemic features.
- **Necrotising soft-tissue infection**: pain out of proportion to the skin findings, rapidly spreading erythema or dusky skin, bullae, crepitus and systemic toxicity; this is a surgical emergency.`
        }
      ]
    },
    {
      title: `The Systematic Bedside Wound Assessment`,
      content: `Assess the patient before the wound. A patient in shock from haemorrhage or sepsis needs resuscitation first, and an airway burn takes priority over the burn on the leg. In trauma, follow the primary survey, control external haemorrhage with direct pressure, and come back to the wound in the secondary survey.

Then take a focused **wound history**:

- Mechanism, time and place of injury, and the object involved (clean knife, rusty metal, glass, animal or human teeth, soil, water).
- For chronic wounds: duration, how it started, previous episodes, progression, previous treatments and dressings (including traditional and herbal remedies), and what the patient has been told.
- Pain: site, severity, character, timing (at rest, at night, at dressing change, on walking).
- Symptoms of infection: fever, rigors, increasing pain, discharge, smell.
- Relevant comorbidities: diabetes, peripheral arterial disease, venous disease, heart failure, renal and liver disease, sickle cell disease, HIV, malignancy, rheumatological disease, previous radiation.
- Drugs: corticosteroids, other immunosuppressants, cytotoxic chemotherapy, anticoagulants, antiplatelets.
- Nutrition, alcohol, smoking, mobility, continence, occupation, hand dominance (for hand injuries), social support and ability to attend for dressings.
- Tetanus immunisation status; rabies exposure for animal bites; HIV and hepatitis B exposure for needlestick or human bite injuries.
- Allergies, especially to antibiotics, adhesives, iodine and latex.

Then **examine** in a consistent sequence: site, size, depth, wound bed, exudate, odour, edge, periwound skin, pain, the limb or region (perfusion, sensation, function) and the whole patient. Expose adequately, use good light, remove old dressings gently (soak them off with saline if adherent), and clean the wound before judging the bed, because old dressings and exudate can make a healthy wound look dirty.`,
      subsections: [
        {
          title: `Site and Measurement`,
          content: `Describe the site with anatomical precision ("dorsal surface of the left foot over the second metatarsal head", not "left foot"). Use consistent landmarks so that another clinician can find the same wound.

Measure in centimetres with a disposable paper ruler:

1. Length is the longest dimension in the head-to-toe axis.
2. Width is the longest dimension perpendicular to the length.
3. Depth is measured at the deepest point by inserting a sterile cotton-tipped applicator, grasping it at skin level and measuring against the ruler.
4. Undermining and tunnelling are recorded using the clock face, with 12 o'clock towards the patient's head, for example "undermining 2 cm from 2 to 5 o'clock; sinus 4 cm at 9 o'clock".

Length multiplied by width overestimates the true area of an irregular wound; multiplying by 0.785 approximates an ellipse and is more accurate, while wound tracing on acetate film or digital planimetry is better still. The most important principle is consistency: the same method, the same position of the patient and, ideally, the same assessor, so that changes over time are real. Measure at baseline and at least every 1–2 weeks for chronic wounds.`
        },
        {
          title: `Wound Bed Tissue Types`,
          content: `Estimate the percentage of the wound bed covered by each tissue type so that the total is 100%, for example "60% granulation, 30% slough, 10% eschar".

| Tissue | Appearance | Meaning | Usual action |
|---|---|---|---|
| Necrotic tissue or eschar | Black, brown or grey; dry and hard or soft and moist | Dead tissue; harbours bacteria; hides depth | Debride unless a stable dry eschar on an ischaemic limb |
| Slough | Yellow, cream or grey; stringy or adherent | Devitalised tissue and fibrin; delays healing | Debride (sharp, autolytic, mechanical, enzymatic or larval) |
| Healthy granulation | Beefy red, moist, granular, bleeds slightly on contact | Active proliferation | Protect, keep moist |
| Unhealthy granulation | Dark red, dusky or pale, friable, bleeds easily, or bridging | Possible infection, ischaemia or biofilm | Look for infection; consider antimicrobial dressing |
| Hypergranulation | Raised above the skin, soft, shiny | Excess granulation, often from moisture, friction or infection | Treat cause; pressure, foam dressing, topical steroid or silver nitrate as directed |
| Epithelial tissue | Pink or pearly white, at the edge or as islands | Re-epithelialisation | Protect; document advancement |
| Exposed structures | Tendon, bone, joint, hardware, vessel | Wound is complex | Keep moist; urgent senior or plastic surgical review |

Remember that fibrin on a clean granulating bed can look like slough, and that a pale bed may mean ischaemia rather than a lack of effort with dressings.`
        },
        {
          title: `Exudate and Odour`,
          content: `| Type | Appearance | Likely meaning |
|---|---|---|
| Serous | Clear, straw coloured, thin | Normal in the inflammatory phase; heavy amounts in venous disease or oedema |
| Serosanguineous | Pink, thin | Normal early after surgery or trauma |
| Sanguineous | Red, fresh blood | Trauma to granulation tissue, fragile capillaries or bleeding source |
| Purulent | Yellow, green or brown, thick | Infection |
| Haemopurulent | Blood-stained pus | Established infection with tissue damage |
| Fistula fluid | Bile, faeces, urine or saliva | Communication with a hollow organ |

Record the amount (none, scant, moderate, heavy) and how often dressings are soaked through. Green exudate with a sweet smell suggests Pseudomonas. Assess odour after cleansing, because all old dressings smell; persistent malodour after cleansing suggests anaerobes, necrotic tissue or malignancy. Very heavy exudate may lead to protein loss and should prompt attention to nutrition and to the cause, such as oedema or a fistula.`
        },
        {
          title: `Edge and Periwound Skin`,
          content: `The edge tells you whether the wound is healing and sometimes what caused it:

- **Advancing**: flat, attached, with a pink rim of new epithelium. This is the edge of a healing wound.
- **Sloping**: typical of venous ulcers and healing wounds.
- **Punched out**: steep, sharply demarcated; arterial, neuropathic, vasculitic or syphilitic ulcers.
- **Rolled (epibole)**: the epithelium has curled under the edge; healing has stopped and the edge needs refreshing.
- **Raised or everted**: suspicious of malignancy; biopsy.
- **Undermined**: tuberculosis, Buruli ulcer, pyoderma gangrenosum, pressure injury, infection.
- **Callused**: neuropathic ulcer; callus must be pared to reveal the true size.

In the periwound skin look for erythema (and in dark skin for warmth, induration, darker discoloration and tenderness), maceration (white, soggy skin from excess moisture), excoriation, eczema and contact dermatitis from dressings or remedies, oedema, induration, satellite lesions, haemosiderin staining, lipodermatosclerosis and signs of ischaemia. Measure any cellulitis and mark its edge with a pen and time so that progression can be judged.`
        },
        {
          title: `Pain, Perfusion, Sensation and Function`,
          content: `Score pain at rest and at dressing change with a numerical or faces scale, and plan analgesia before the next change. Pain out of proportion to the wound suggests necrotising infection, compartment syndrome or ischaemia.

Examine the region beyond the wound:

- Perfusion: colour, temperature, capillary refill, pulses (dorsalis pedis, posterior tibial, popliteal, femoral; radial and ulnar with an Allen test where relevant), venous filling, Buerger's test in suspected arterial disease.
- Sensation: test light touch and two-point discrimination in the hand; monofilament (10 g) and vibration sense in the diabetic foot.
- Motor function and tendons: test each tendon in hand and wrist wounds individually, looking at posture (loss of the normal cascade of the fingers) as well as active movement against resistance.
- Bone and joint: tenderness, deformity, crepitus, a joint opened by the wound, probe-to-bone.
- Compartments: tense swelling, pain on passive stretch.

Document negative findings explicitly; "sensation intact in the distribution of the digital nerves of the index finger" protects the patient and you.`
        }
      ]
    },
    {
      title: `The TIME Principles of Modern Wound Care`,
      content: `TIME is the framework that turns a wound assessment into a plan. It was proposed by Schultz, Sibbald, Falanga and colleagues in 2003 as a practical tool for **wound bed preparation**, the management of a wound to remove barriers to healing and to stimulate the normal healing process. The acronym stands for:

- **T: Tissue management** (non-viable or deficient tissue)
- **I: Infection and inflammation control**
- **M: Moisture balance**
- **E: Epithelial or Edge advancement** (non-advancing or undermined edge)

Each letter links a clinical observation to its underlying pathophysiology, to a set of interventions, and to the outcome expected when the intervention works. TIME is applied at every assessment, not once: a wound that is mostly necrotic today may be clean but heavily exudating next week and have a stalled edge a month later, and the dominant letter changes accordingly.

TIME must always be applied within a holistic assessment. Treating the wound bed is pointless if the cause is not treated: a venous ulcer needs compression, a pressure injury needs pressure relief, a neuropathic ulcer needs offloading, an ischaemic ulcer needs revascularisation, and the patient needs control of diabetes, nutrition and pain. In 2019 an international expert group (Atkin and colleagues) extended the framework to **TIMERS**, adding **R** for Repair and regeneration (advanced therapies when standard care fails) and **S** for Social and patient-related factors (the patient's understanding, priorities, finances, support and ability to adhere). For our patients, who often pay for each dressing out of pocket and travel long distances, the S is as important as any dressing.

| Letter | Clinical observation | Underlying problem | Interventions | Outcome when corrected |
|---|---|---|---|---|
| T: Tissue | Necrosis, eschar, slough, debris | Non-viable tissue, impaired matrix, cell debris | Debridement: surgical or sharp, autolytic, enzymatic, mechanical, biological | Viable, vascular wound bed |
| I: Infection or inflammation | Signs of infection, biofilm, chronic inflammation | High bacterial burden, prolonged inflammation, high protease activity | Cleansing, debridement, topical antiseptics, systemic antibiotics when spreading, source control | Low bacterial burden, controlled inflammation |
| M: Moisture | Dry bed, or heavy exudate with maceration | Desiccation slows cell migration; excess fluid damages skin and holds proteases | Dressings that donate or absorb moisture, compression, NPWT, treat cause of oedema | Moist, not wet, wound bed; healthy periwound skin |
| E: Edge | Non-advancing, rolled or undermined edge | Non-migrating keratinocytes, senescent cells, abnormal matrix | Reassess cause, refresh edge, biopsy if atypical, advanced therapies, grafts or flaps | Advancing edge, shrinking wound |`,
      subsections: [
        {
          title: `T: Tissue Management`,
          content: `Non-viable tissue is a physical barrier to healing, a nutrient medium for bacteria, a source of inflammation and a mask that hides the true depth and any abscess or exposed bone. Removing it (debridement) is the single most important intervention for most chronic and contaminated wounds.

| Method | How it works | Best for | Cautions |
|---|---|---|---|
| Surgical (in theatre) | Excision to bleeding viable tissue under anaesthesia | Extensive necrosis, necrotising infection, infected diabetic foot, open fractures, deep pressure injuries | Needs theatre, anaesthesia, blood; check perfusion first |
| Conservative sharp (bedside) | Scalpel, scissors or curette removes loose dead tissue above viable tissue | Slough and loose necrosis in a perfused wound | Only by trained staff; avoid in ischaemia, bleeding disorders, near vital structures |
| Autolytic | Moisture-retentive dressings let the body's own enzymes soften dead tissue | Small amounts of slough, patients unfit for sharp debridement | Slow; avoid in infected or ischaemic wounds; can macerate |
| Enzymatic | Topical enzymes such as collagenase digest necrotic tissue | Where sharp debridement is not possible | Cost, availability, slower than sharp |
| Mechanical | Wet-to-dry gauze, irrigation, monofilament debridement pads | Loose debris | Wet-to-dry is painful and non-selective, removing healthy tissue too |
| Biological (larval) | Sterile larvae of Lucilia sericata digest slough | Sloughy chronic wounds | Availability, patient acceptance |

Key principles of tissue management:

1. Check perfusion before debriding a lower-limb wound. In a critically ischaemic foot, stable dry eschar is left intact and the patient is referred for vascular assessment; debriding it creates a larger wound that cannot heal.
2. Debride to bleeding, viable tissue in acute and infected wounds; repeated maintenance debridement is often needed in chronic wounds because slough and biofilm re-form.
3. Send deep tissue (not surface swabs) for culture and, where malignancy or specific infection is possible, for histology.
4. Give analgesia before bedside debridement, and stop if the patient is in pain or bleeding is uncontrolled.
5. Do not debride pyoderma gangrenosum; pathergy makes it worse.`
        },
        {
          title: `I: Infection and Inflammation Control`,
          content: `Infection control means identifying where the wound lies on the infection continuum and responding proportionately. The aim is to reduce bacterial burden and to end the destructive chronic inflammation that keeps a wound open.

**Recognise infection.** In acute wounds the classic signs of erythema, warmth, swelling, pain and pus are reliable. In chronic wounds, look for subtle signs. A widely taught mnemonic (Sibbald and Woo) separates superficial from deep infection:

- **NERDS** (superficial critical colonisation or local infection, usually treated topically): Non-healing, Exudate increased, Red friable granulation, Debris on the surface, Smell.
- **STONEES** (deep or surrounding infection, usually needing systemic antibiotics): Size bigger, Temperature increased around the wound, Os (probes to or exposes bone), New areas of breakdown, Exudate increased, Erythema or Edema (oedema), Smell.

Three or more features in either set suggest infection at that level.

**Sample correctly.** Swab only when infection is suspected clinically, not routinely. Cleanse the wound with saline first, debride surface slough, then use the Levine technique: rotate the swab over about 1 cm² of viable tissue with enough pressure to express fluid, for about 5 seconds. Deep tissue samples or bone biopsy taken at debridement are far more reliable than swabs, particularly in diabetic foot osteomyelitis.

**Biofilm.** Most chronic wounds contain biofilm, communities of bacteria in a self-produced matrix that resist antibiotics, antiseptics and host defences. Biofilm cannot be seen reliably with the naked eye but should be suspected when a wound fails to heal despite good care, has recurrent infection, or has a shiny or gelatinous surface film that re-forms quickly. Its management is repeated cleansing and debridement to disrupt it, followed by topical antiseptics to prevent re-formation.

**Topical antiseptics.** Use them for local infection and suspected biofilm for a defined trial (often two weeks), then review. Options include povidone-iodine and cadexomer iodine, silver dressings, medical-grade honey, polyhexanide (PHMB) and super-oxidised solutions. Avoid prolonged use of topical antibiotics, which promote resistance and sensitisation.

**Systemic antibiotics.** These are indicated for spreading infection (cellulitis, lymphangitis), deep infection (abscess, osteomyelitis, septic arthritis), systemic infection, and for prophylaxis in specific situations (open fractures, bites, heavily contaminated wounds). Choose by likely organisms and local antibiograms, de-escalate on culture results, and set a duration. Antibiotics never replace drainage of pus or excision of dead tissue.

**Inflammation without infection.** Excess inflammation can be driven by pressure, venous hypertension, foreign bodies, contact dermatitis from remedies and dressings, and inflammatory diseases. Treating the driver (compression, offloading, removal of the foreign body, stopping the sensitising agent) is the control measure here.`
        },
        {
          title: `M: Moisture Balance`,
          content: `Cells migrate, divide and lay down matrix best in a moist environment. Winter showed in 1962 that superficial wounds kept moist under occlusion re-epithelialised about twice as fast as wounds left to dry under a scab, and modern dressings are built on that observation. The goal is a wound bed that is moist but not wet. Too little moisture leads to desiccation, eschar formation and slowed epithelial migration; too much leads to maceration of the periwound skin, enlargement of the wound and accumulation of protease-rich exudate that degrades growth factors.

| Wound state | Dressing aim | Examples |
|---|---|---|
| Dry or necrotic | Donate moisture, soften eschar (if debridement is appropriate) | Hydrogels, honey, saline-moistened gauze covered to prevent drying, hydrocolloids |
| Low exudate | Maintain moisture, protect | Hydrocolloids, thin films, low-adherent contact layers, thin foams |
| Moderate exudate | Absorb while keeping the bed moist | Foams, alginates, hydrofibre dressings |
| Heavy exudate | Absorb and lock away fluid, protect skin | Alginates, hydrofibres, superabsorbent pads, NPWT, plus treat the cause |
| Cavity | Fill dead space loosely | Alginate or hydrofibre ribbon, gauze packing, NPWT |

Moisture balance also means treating the cause of excess fluid: compression for venous oedema (after ABPI), elevation, treatment of heart failure or hypoalbuminaemia, control of infection, and management of fistulae with stoma appliances. Protect the periwound skin with barrier films or zinc-based creams, change dressings before strike-through, and avoid tight packing, which causes pressure and pain. In practice where modern dressings are scarce, saline-moistened gauze changed often enough to prevent drying and adherence, honey, and well-padded secondary dressings can achieve acceptable moisture balance.`
        },
        {
          title: `E: Epithelial and Edge Advancement`,
          content: `The edge is the final judge of a wound plan. Measured healing means epithelium is advancing from the edge (and from islands within partial-thickness wounds) and the wound is getting smaller. If the edge is not advancing despite correction of T, I and M, ask why.

Assess the edge at every review:

- Is there a pink rim of new epithelium? Is it advancing from the previous measurement?
- Is the edge rolled (epibole), callused, undermined, raised or macerated?
- Has the area fallen by around 40–50% over 4 weeks of good care? If not, the plan is not working.

Causes of a non-advancing edge include an uncorrected cause (pressure, venous hypertension, ischaemia, neuropathy), persistent infection or biofilm, osteomyelitis or a sequestrum, a foreign body or retained suture, senescent edge cells, malnutrition, smoking, uncontrolled diabetes, steroids, radiation damage, and malignancy.

Actions:

1. Re-examine the diagnosis and the cause; repeat ABPI or vascular review; image for osteomyelitis.
2. Refresh the edge by sharp debridement of rolled or callused margins.
3. Biopsy edge and bed in any wound that is atypical, has a raised or everted edge, bleeds easily, has exuberant granulation, or has not healed after about 3 months of appropriate care, to exclude malignancy and specific infection. Consider biopsy earlier when a wound shows almost no progress over 4–6 weeks although its cause has been corrected.
4. Consider advanced therapies (the R of TIMERS) under specialist guidance: negative pressure wound therapy, split-skin grafting, local or free flaps, cellular and tissue-based products, growth factors or electrical stimulation where available.
5. Address the S: is the patient able to keep the leg elevated, attend for dressings, afford the dressings, or stop smoking?

In a Nigerian teaching hospital the most practical and effective edge-advancement therapy for a large, clean, granulating wound is often timely split-skin grafting, which dramatically shortens hospital stay compared with months of dressings.`
        }
      ]
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Most acute wounds need no investigations beyond a careful examination. Investigations are directed by the history and findings and become important in chronic, infected or complex wounds.

| Investigation | Indication | Interpretation and pitfalls |
|---|---|---|
| Full blood count | Infection, chronic wound, anaemia, preoperative | Leucocytosis suggests infection; anaemia reduces oxygen delivery |
| Blood glucose and HbA1c | All chronic wounds, all infected wounds, all diabetic foot problems | Undiagnosed diabetes is common; hyperglycaemia impairs neutrophil function |
| Urea, creatinine and electrolytes | Sepsis, diabetes, before contrast or nephrotoxic drugs | Renal impairment affects antibiotic dosing |
| CRP and ESR | Suspected deep infection or osteomyelitis | Very high ESR supports osteomyelitis in the diabetic foot; trends matter more than single values |
| Albumin and prealbumin | Nutritional context | Low in inflammation as well as malnutrition; use with clinical nutritional assessment |
| Haemoglobin electrophoresis | Leg ulcer in a young patient | Sickle cell disease |
| HIV serology | Atypical, recurrent or extensive wounds, with consent | Immunosuppression changes organisms and healing |
| Wound swab (Levine technique) | Clinical infection | Swabs show surface colonisers; correlate with clinical signs |
| Deep tissue or bone culture | Debridement, suspected osteomyelitis | More reliable than swabs |
| Blood cultures | Fever, sepsis | Take before antibiotics where it does not delay treatment |
| Plain radiograph | Foreign body, fracture, gas, suspected osteomyelitis | Glass and metal show; wood and plastic often do not; bone changes of osteomyelitis lag by about 2 weeks |
| Ultrasound | Collections, foreign bodies, venous duplex | Operator dependent |
| MRI | Suspected osteomyelitis, deep abscess | Most sensitive for osteomyelitis; limited availability |
| ABPI and Doppler | Every lower-limb ulcer before compression; diabetic foot | See table below |
| Biopsy | Atypical or non-healing wounds | Take from the edge including normal skin, and from the bed; label site |`,
      subsections: [
        {
          title: `Ankle–Brachial Pressure Index`,
          content: `The ABPI is the ratio of the highest ankle systolic pressure (dorsalis pedis or posterior tibial, measured with a handheld Doppler) to the highest brachial systolic pressure. It must be measured before applying compression to any leg ulcer.

| ABPI | Interpretation | Implication |
|---|---|---|
| Above 1.3 | Incompressible, calcified arteries (diabetes, renal failure, elderly) | Value unreliable; use toe pressures or duplex |
| 0.9–1.3 | Normal | Full compression can be used if venous disease is present |
| 0.8–0.9 | Mild arterial disease | Compression usually safe with monitoring |
| 0.5–0.8 | Moderate arterial disease | Reduced compression only under specialist supervision; vascular referral |
| Below 0.5 | Severe or critical ischaemia | No compression; urgent vascular referral |

Thresholds vary slightly between guidelines (some use 1.4 as the upper normal limit). A normal ABPI in a diabetic patient does not exclude arterial disease, because calcification falsely raises ankle pressure, so palpate pulses and listen to the Doppler waveform as well.`
        },
        {
          title: `Probe-to-Bone and Osteomyelitis`,
          content: `In a diabetic foot ulcer, gently insert a sterile blunt metal probe. A hard, gritty feel of bone is a positive test. In a patient with a high pre-test probability (a deep or long-standing infected ulcer), a positive probe-to-bone test makes osteomyelitis likely; in a low-risk patient a negative test makes it unlikely. Combine the test with a plain radiograph, inflammatory markers and, where available, MRI. Bone biopsy for culture and histology is the reference standard and guides antibiotic choice and duration.`
        }
      ]
    },
    {
      title: `Factors That Affect Healing`,
      content: `A wound heals in a patient, not in a dish. Every assessment should end with a list of the factors in this patient that will slow healing and a plan to correct those that can be corrected.

| Local factors | Systemic factors |
|---|---|
| Infection and biofilm | Diabetes mellitus and hyperglycaemia |
| Necrotic tissue and foreign bodies | Malnutrition: protein–energy, vitamin C, zinc deficiency |
| Ischaemia and poor perfusion | Peripheral arterial disease, heart failure, anaemia, hypoxia |
| Venous hypertension and oedema | Smoking and nicotine |
| Pressure, shear and repeated trauma | Corticosteroids, chemotherapy, other immunosuppressants |
| Excess moisture or desiccation | HIV and other immunodeficiencies |
| Haematoma and seroma | Advanced age |
| Tension on the closure | Obesity |
| Previous radiation | Renal and liver failure |
| Malignancy | Sickle cell disease |
| Inappropriate topical agents and traditional remedies | Alcohol misuse, poor mobility, psychosocial factors |`,
      subsections: [
        {
          title: `Nutrition and Wound Healing`,
          content: `Healing requires energy and protein. Malnutrition is common in our surgical wards, especially in patients with long-standing wounds, burns, sepsis, malignancy and prolonged fasting. Screen every patient with a chronic or major wound using a validated tool (such as MUST) or at least weight, weight change, body mass index or mid-upper arm circumference, and dietary history. Common recommendations for adults with pressure injuries and other chronic wounds are about 30–35 kcal/kg/day of energy and 1.25–1.5 g/kg/day of protein, adjusted for renal and hepatic function, with adequate fluids. Correct identified deficiencies of vitamin C, zinc and iron; routine high-dose supplementation in patients who are not deficient is not supported by good evidence. Involve a dietitian early, encourage locally available protein sources (eggs, beans, fish, groundnuts, milk, crayfish), and consider oral nutritional supplements or enteral feeding when intake is inadequate.`
        },
        {
          title: `Smoking, Steroids and Diabetes`,
          content: `- **Smoking** causes vasoconstriction, raises carboxyhaemoglobin and impairs neutrophil and fibroblast function. It increases wound infection, flap failure and dehiscence. Advise stopping, ideally at least 4 weeks before elective surgery, and record that advice.
- **Corticosteroids** inhibit inflammation, collagen synthesis and epithelialisation. Do not stop long-term steroids abruptly (adrenal crisis); discuss dose reduction with the prescribing team. Topical or systemic vitamin A has been used to counter steroid effects, but evidence is limited and doses vary between sources, so follow local senior advice.
- **Diabetes** impairs neutrophil function, angiogenesis and collagen deposition, and contributes neuropathy and vascular disease. Aim for good glycaemic control during the healing period, and screen the feet of every diabetic patient admitted for any reason.`
        }
      ]
    },
    {
      title: `Management Algorithms for the House Officer`,
      content: `Assessment leads to action. The following algorithms describe the house officer's role; they assume that seniors are involved early in complex wounds.

**Acute traumatic wound**

1. Resuscitate and complete the primary survey; control haemorrhage with direct pressure and elevation (a tourniquet only for life-threatening limb bleeding).
2. Take the history, including time of injury, mechanism, tetanus status and comorbidities.
3. Examine the wound and the distal neurovascular and tendon function before giving local anaesthetic.
4. Give analgesia and local anaesthesia (lidocaine 1% by infiltration: plain lidocaine is commonly limited to about 3–4.5 mg/kg, to a maximum of 200–300 mg depending on the reference, and lidocaine with adrenaline to about 7 mg/kg, maximum 500 mg; adrenaline-containing solutions are acceptable in fingers in healthy patients according to current evidence but follow your unit's policy).
5. Irrigate generously with clean water or normal saline at low to moderate pressure; tap water of drinkable quality is as effective as saline for simple lacerations.
6. Explore the wound in good light and a bloodless field; remove foreign bodies; debride devitalised tissue conservatively in the face and hand.
7. Decide on closure: primary closure for clean wounds with viable edges; delayed primary closure for contaminated wounds, bites (except many facial bites, which senior staff may close after thorough cleansing), crush and high-energy injuries; healing by secondary intention for small, contaminated or infected wounds.
8. Give tetanus prophylaxis as indicated; antibiotics for bites, open fractures, heavily contaminated wounds and high-risk patients; rabies post-exposure prophylaxis for suspicious animal bites.
9. Dress, splint and elevate; give written advice on signs of infection and suture removal.
10. Document fully and refer when indicated.

**Chronic wound**

1. Assess the whole patient and the wound systematically; take a photograph with consent.
2. Identify the cause (venous, arterial, neuropathic, pressure, malignant, infective, other) and measure ABPI for lower-limb ulcers.
3. Treat the cause: compression, revascularisation referral, offloading, pressure redistribution, glycaemic control.
4. Apply TIME at every review and record which letter is the main problem.
5. Correct systemic factors: nutrition, anaemia, diabetes, smoking, drugs.
6. Set a review date and an objective target (for example, area reduced by 40–50% in 4 weeks).
7. If the target is not met, reassess the diagnosis, image for osteomyelitis, biopsy, and refer.`,
      subsections: [
        {
          title: `When to Refer Urgently`,
          content: `| Situation | Refer to |
|---|---|
| Suspected necrotising soft-tissue infection | Senior surgeon immediately; theatre |
| Compartment syndrome | Senior surgeon or orthopaedics immediately |
| Critical limb ischaemia, absent pulses with rest pain or gangrene | Vascular surgery urgently |
| Open fracture, exposed bone, tendon, joint or implant | Orthopaedics and plastic surgery |
| Divided tendons, nerves or major vessels, especially in the hand | Plastic or hand surgery |
| Facial wounds involving eyelid margin, lip vermilion, nose cartilage, lacrimal or parotid duct, or facial nerve | Plastic or maxillofacial surgery |
| Burns over about 10% TBSA in adults or 5% in children (thresholds vary between burns services), or of the face, hands, feet, perineum or joints, or circumferential, electrical, chemical or inhalational | Burns unit |
| Severe diabetic foot infection or gangrene | Surgical team urgently; multidisciplinary foot team |
| Atypical ulcer, raised edge, suspected malignancy | Plastic surgery or dermatology for biopsy |
| Wound dehiscence with evisceration | Senior surgeon immediately; cover bowel with warm saline-soaked packs |`
        },
        {
          title: `Complications of a Missed or Poor Assessment`,
          content: `- Missed tendon or nerve division leads to permanent loss of hand function, because late repair is far less successful than primary repair.
- Missed foreign bodies cause chronic infection and sinus formation.
- Closing a contaminated wound leads to abscess, wound breakdown, necrotising infection or tetanus.
- Applying compression to an ischaemic leg causes skin necrosis and may lead to amputation.
- Debriding dry gangrene in an unrevascularised foot creates a larger, non-healing wound.
- Missing osteomyelitis beneath a chronic ulcer leads to recurrent breakdown despite months of dressings.
- Missing malignancy allows a Marjolin ulcer to metastasise to regional lymph nodes.
- Failure to document leads to unnecessary dressing removal, inconsistent care and medicolegal vulnerability.`
        }
      ]
    },
    {
      title: `Documentation, Photography and Communication`,
      content: `Good wound documentation allows any clinician to understand the wound without removing the dressing, shows whether the wound is improving, supports clinical audit and protects patients and staff. A useful structure is: date and time; type and cause; site; size (length, width, depth, undermining and tunnelling); wound bed percentages; exudate type and amount; odour after cleansing; edge; periwound skin; pain score; signs of infection; neurovascular and functional findings; the TIME problem identified; the plan (cleansing, debridement, dressing, frequency, offloading or compression, antibiotics, investigations, referrals); and the date of the next review.

Validated scoring tools such as the Bates-Jensen Wound Assessment Tool or the Pressure Ulcer Scale for Healing (PUSH) can be used to track change objectively, particularly in research and in units with a wound care team.`,
      subsections: [
        {
          title: `Clinical Photography`,
          content: `Photographs are powerful records, but they are part of the medical record and must be handled with the same confidentiality. Follow these rules:

- Obtain and document consent; for children obtain consent from a parent or guardian and assent where possible.
- Use the hospital's approved system or app rather than a personal phone gallery or social media; delete images from personal devices once uploaded.
- Include a ruler with the patient identifier (not the name) and date in the frame.
- Take an overview image to show the location, and a close-up perpendicular to the wound at the same distance and lighting each time.
- Avoid identifiable features such as the face or tattoos unless they are clinically relevant.

Serial photographs taken in the same way make changes visible to patients, seniors and the nursing team, and they help in teaching and in planning reconstruction.`
        },
        {
          title: `Communicating With the Team`,
          content: `Wound care is a team activity involving doctors, nurses, physiotherapists, dietitians, social workers and the patient's family. Hand over wounds at ward rounds and handovers with the same structure you use in the notes. Agree a single dressing plan with the nursing team and record it on the dressing chart, so that the dressing is not changed to a different product by every shift. Explain to the patient what kind of wound they have, what is being done and why, what they can do to help (elevation, offloading, nutrition, stopping smoking), and the warning signs that should make them return early.`
        }
      ]
    },
    {
      title: `Special Groups`,
      content: `Wound assessment principles are the same in every patient, but some groups need particular attention.`,
      subsections: [
        {
          title: `Children`,
          content: `Children's skin is thinner and heals faster, but children are less able to describe their symptoms and less tolerant of painful procedures. Use age-appropriate pain scales, topical anaesthetic creams, distraction, procedural sedation where safe, and the presence of a parent. Burns in children are assessed with the Lund and Browder chart because the head is relatively larger and the legs smaller than in adults. Always ask whether the history fits the injury. Patterns that should raise concern about non-accidental injury include burns with sharp clear margins or a glove and stocking distribution (forced immersion), cigarette burns, bites, bruises in non-mobile infants, injuries of different ages and delayed presentation without explanation. Follow the hospital's safeguarding procedure, document carefully and involve seniors.`
        },
        {
          title: `The Elderly`,
          content: `Aged skin has a flattened dermo-epidermal junction, fewer adnexal structures, reduced collagen and reduced blood supply. It tears easily (skin tears), heals slowly and is prone to pressure injuries. Elderly patients are more likely to have arterial disease, diabetes, heart failure, malnutrition, cognitive impairment and incontinence, all of which affect healing. Assess pressure injury risk on admission using a validated tool such as the Braden scale, examine heels and sacrum daily, and use gentle, atraumatic adhesives and dressings. Signs of infection may be blunted: confusion or a fall may be the only sign of an infected wound.`
        },
        {
          title: `Pregnancy and the Puerperium`,
          content: `Caesarean section wounds are among the commonest surgical wounds in Nigerian hospitals. Obesity, diabetes, prolonged labour, ruptured membranes, chorioamnionitis, anaemia and emergency surgery all raise the risk of surgical site infection and dehiscence. Assess the wound daily for erythema, induration, discharge and separation, and remember that endometritis and pelvic collections can present with fever and wound pain. When choosing antibiotics and topical agents for pregnant or breastfeeding women, check safety; for example tetracyclines are avoided in pregnancy, and prolonged use of large amounts of povidone-iodine on extensive wounds may affect maternal and fetal thyroid function. Tetanus toxoid is safe in pregnancy.`
        },
        {
          title: `Patients With Spinal Cord Injury or Immobility`,
          content: `Patients with spinal cord injury, stroke, coma or major fractures are at the highest risk of pressure injuries, often within hours of admission. Prevention is the treatment: two-hourly repositioning (or as directed by risk), pressure-redistributing mattresses where available, heel offloading, management of moisture and incontinence, nutrition, and daily skin inspection, including under devices. Lack of sensation means the patient will not report pain, and deep tissue injury may be extensive beneath intact skin.`
        }
      ]
    },
    {
      title: `Wound Assessment in Resource-Limited Settings`,
      content: `Many Nigerian hospitals lack dressing products, Doppler machines, MRI, and on-site microbiology at night, and patients often pay out of pocket for each dressing. Excellent wound assessment does not require expensive equipment, and the TIME framework works with simple materials.

- **Assessment tools**: a paper ruler, a sterile cotton-tipped applicator for depth, a torch, a 10 g monofilament (or the Ipswich touch test where monofilaments are unavailable) and a careful history and examination cover most needs. Palpate pulses and assess capillary refill and Buerger's test when no Doppler is available, and treat absent foot pulses as arterial disease until proven otherwise.
- **Tissue management**: timely sharp and surgical debridement is cheap, fast and effective, and avoids weeks of dressings.
- **Infection control**: clean water or saline irrigation, debridement, dilute povidone-iodine or medical-grade honey for local infection, and targeted systemic antibiotics guided by local antibiograms. Use culture when available, and avoid broad-spectrum antibiotics for colonised wounds.
- **Moisture balance**: saline-moistened gauze changed often enough to prevent drying, honey, petroleum-impregnated gauze, and improvised NPWT systems used in some centres under specialist supervision.
- **Edge advancement**: early split-skin grafting of clean granulating wounds shortens hospital stay and lowers total cost.
- **Social factors**: ask about cost, transport and family support; plan dressing frequency around what the family can sustain; teach a family member to dress the wound safely; and link the patient to social welfare services where they exist.

Patients often arrive after treatment with traditional remedies such as herbal pastes, hot fomentation, palm oil, kerosene, toothpaste or ash. Ask about these without judgement, look for contact dermatitis, chemical burns, embedded material and infection, and gently explain why the wound will now be managed differently. Respect and good communication improve adherence far more than criticism.

Late presentation is common: patients often reach a teaching hospital after weeks of home or chemist care, with established sepsis, gangrene or malignant change. A complete assessment at the first contact, including screening for diabetes, HIV and sickle cell disease where relevant, and early senior involvement can still prevent amputation and death.`,
      subsections: [
        {
          title: `A Bedside Checklist for Every Wound`,
          content: `1. Is the patient stable? Resuscitate first.
2. What caused the wound, and when?
3. What does the classification say (mechanism, depth, contamination, acute or chronic, specific grade)?
4. Where exactly is it, and how big and deep is it, including undermining and tunnelling?
5. What does the bed show, in percentages?
6. What is the exudate, and is there odour after cleansing?
7. What does the edge show, and is it advancing?
8. What does the periwound skin show?
9. Is the limb perfused, sensate and functional?
10. Is it infected, and at what level of the continuum?
11. Which TIME letter is the main problem today, and what will I do about it?
12. What patient factors delay healing, and how will I correct them?
13. Is tetanus covered?
14. Who else needs to see this wound, and when will it be reviewed?`
        }
      ]
    }
  ],

  keyPoints: [
    `Assess the patient before the wound: resuscitation, haemorrhage control and the primary survey always come first.`,
    `Classify every wound by mechanism, depth, contamination class and time course, and use specific systems for burns, pressure injuries, diabetic foot ulcers, open fractures and skin tears.`,
    `A chronic or hard-to-heal wound is one that fails to progress through orderly and timely repair, commonly not healed in about 4–6 weeks; failure to shrink by about 40–50% in 4 weeks of good care should prompt reassessment.`,
    `Measure wounds consistently in centimetres: length head-to-toe, width perpendicular, depth with a sterile applicator, and undermining or tunnelling by the clock face.`,
    `Describe the wound bed as percentages of necrotic tissue, slough, granulation and epithelium, and assess odour only after cleansing.`,
    `TIME stands for Tissue management, Infection and inflammation control, Moisture balance, and Epithelial or Edge advancement; apply it at every review to turn assessment into a plan.`,
    `TIMERS adds Repair and regeneration (advanced therapies) and Social and patient factors, which are vital where patients pay for dressings themselves.`,
    `Wound infection is a continuum from contamination to systemic infection; antiseptics treat local infection and biofilm, systemic antibiotics are for spreading, deep or systemic infection, and neither replaces debridement or drainage.`,
    `Measure the ABPI before applying compression to any leg ulcer; an ABPI below 0.5 contraindicates compression, and an ABPI above 1.3 is unreliable.`,
    `Do not debride dry, stable eschar on an ischaemic foot or heel until perfusion has been assessed and addressed.`,
    `Biopsy any ulcer with a raised or everted edge, exuberant or bleeding granulation, or failure to heal after about 3 months of appropriate care; Marjolin ulcer is common in our practice.`,
    `Examine and document distal perfusion, sensation and tendon function before giving local anaesthetic to any limb wound.`,
    `Every wound assessment must record tetanus immunisation status and the prophylaxis given.`,
  ],

  examTips: [
    `Be able to list the four surgical wound classes with definitions and an example of each, and say how the class changes antibiotic use and the decision to close.`,
    `Learn the pressure injury stages, including unstageable and deep tissue injury, and remember that pressure injuries are never reverse staged.`,
    `Know the Wagner and Gustilo–Anderson classifications by heart; examiners often ask for the grade of a described diabetic foot or open fracture.`,
    `Expand the TIME acronym precisely and give the clinical observation, cause, intervention and expected outcome for each letter.`,
    `Prepare a comparison table of venous, arterial and neuropathic ulcers by site, edge, bed, pain and surrounding skin; it is a favourite viva and short note question.`,
    `Know the ABPI bands and their implications for compression, and the reason an ABPI may be falsely normal in diabetes.`,
    `When given a wound in an OSCE, describe it in a fixed order (site, size, shape, edge, bed, exudate, surrounding skin, regional examination), just as you would describe an ulcer in a long case.`,
  ],

  clinicalPearls: [
    `Clean the wound before you judge it: old dressings and exudate make healthy granulation look sloughy and smell infected.`,
    `In dark skin erythema is easy to miss; feel for warmth, induration and tenderness, and compare with the other side.`,
    `A small wound over the knuckle after a fight is a human bite into the joint until proven otherwise.`,
    `Pain out of proportion to the visible wound means necrotising infection, compartment syndrome or ischaemia until proven otherwise.`,
    `A pale bed that will not granulate despite good dressings is often ischaemic; feel the pulses before changing the dressing product again.`,
    `If an old burn scar ulcer starts to bleed or its edge becomes raised, biopsy it the same week.`,
    `Pare the callus of a neuropathic ulcer before measuring it; the true ulcer is often much larger, and it may probe to bone.`,
    `Mark the edge of cellulitis with a pen and the time; the line answers the question "is it spreading?" at the next review.`,
  ],

  commonMistakes: [
    `Writing "wound dirty, dressed" instead of a structured description with measurements, so nobody can tell whether the wound is improving.`,
    `Giving local anaesthetic before testing sensation, tendon function and perfusion in a hand or limb wound.`,
    `Applying compression bandages to a leg ulcer without measuring the ABPI.`,
    `Taking routine swabs from every wound and treating the colonisers with antibiotics, while leaving the necrotic tissue in place.`,
    `Closing contaminated, crush or bite wounds primarily because they are within the "golden period".`,
    `Changing dressing products every few days without reassessing the cause of a non-healing wound or considering biopsy.`,
    `Debriding dry gangrene of an ischaemic toe at the bedside before vascular assessment.`,
    `Forgetting to check and document tetanus immunisation status.`,
    `Failing to screen for diabetes, anaemia, malnutrition and sickle cell disease in patients with chronic wounds.`,
  ],

  references: [
    `Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen 2003;11 Suppl 1:S1–S28.`,
    `Atkin L, Bućko Z, Conde Montero E, et al. Implementing TIMERS: the race against hard-to-heal wounds. J Wound Care 2019;28(Suppl 3a):S1–S50.`,
    `International Wound Infection Institute. Wound Infection in Clinical Practice: Principles of Best Practice. 3rd edn. London: Wounds International; 2022.`,
    `European Pressure Ulcer Advisory Panel, National Pressure Injury Advisory Panel and Pan Pacific Pressure Injury Alliance. Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. The International Guideline. 3rd edn. 2019.`,
    `Mangram AJ, Horan TC, Pearson ML, Silver LC, Jarvis WR. Guideline for prevention of surgical site infection, 1999. Infect Control Hosp Epidemiol 1999;20:250–278.`,
    `World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. 2nd edn. Geneva: WHO; 2018.`,
    `Gustilo RB, Anderson JT. Prevention of infection in the treatment of one thousand and twenty-five open fractures of long bones: retrospective and prospective analyses. J Bone Joint Surg Am 1976;58:453–458.`,
    `Gustilo RB, Mendoza RM, Williams DN. Problems in the management of type III (severe) open fractures: a new classification of type III open fractures. J Trauma 1984;24:742–746.`,
    `Wagner FW. The dysvascular foot: a system for diagnosis and treatment. Foot Ankle 1981;2:64–122.`,
    `Sheehan P, Jones P, Caselli A, Giurini JM, Veves A. Percent change in wound area of diabetic foot ulcers over a 4-week period is a robust predictor of complete healing in a 12-week prospective trial. Diabetes Care 2003;26:1879–1882.`,
    `Sibbald RG, Woo K, Ayello EA. Increased bacterial burden and infection: the story of NERDS and STONES. Adv Skin Wound Care 2006;19:447–461.`,
    `LeBlanc K, Campbell KE, Wood E, Beeckman D. Best practice recommendations for prevention and management of skin tears in aged skin. London: Wounds International; 2018.`,
    `Senneville É, Albalawi Z, van Asten SA, et al. IWGDF/IDSA guidelines on the diagnosis and treatment of diabetes-related foot infections (IWGDF/IDSA 2023). Clin Infect Dis 2023.`,
    `Winter GD. Formation of the scab and the rate of epithelization of superficial wounds in the skin of the young domestic pig. Nature 1962;193:293–294.`,
    `Williams NS, O'Connell PR, McCaskie AW, eds. Bailey and Love's Short Practice of Surgery. 27th edn. Boca Raton: CRC Press; 2018.`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A 34-year-old carpenter presents 2 hours after cutting the volar aspect of his right wrist on broken glass. The 3 cm wound bleeds steadily, and he holds his index and middle fingers slightly straighter than the others. What is the most appropriate next step before you infiltrate local anaesthetic?`,
      options: [
        `Irrigate the wound with 1 litre of saline and close it in layers`,
        `Test and document sensation, individual tendon function and distal perfusion`,
        `Order a plain radiograph of the wrist to look for glass before any examination`,
        `Give intravenous co-amoxiclav and arrange outpatient review`,
        `Apply a tourniquet to the upper arm to obtain a bloodless field for exploration`,
      ],
      correctAnswer: 1,
      explanation: `Loss of the normal finger cascade suggests divided flexor tendons, and glass wounds at the volar wrist often divide nerves and arteries. Sensation, each tendon and perfusion must be examined and documented before local anaesthesia abolishes sensory findings. Closing without examination would miss the injuries. A radiograph is useful for glass but does not replace examination. Antibiotics do not address the structural injury. A tourniquet is not needed for steady bleeding that responds to pressure and is applied in theatre for formal exploration.`,
    },
    {
      id: `q2`,
      question: `During an elective right hemicolectomy for caecal cancer, the bowel is opened under controlled conditions with no spillage. How should the wound be classified?`,
      options: [
        `Clean (Class I)`,
        `Contaminated (Class III)`,
        `Dirty or infected (Class IV)`,
        `Clean-contaminated (Class II)`,
        `Clean with implant`,
      ],
      correctAnswer: 3,
      explanation: `Entry into the alimentary tract under controlled conditions without unusual contamination defines a clean-contaminated (Class II) wound, which warrants single-dose antibiotic prophylaxis within 60 minutes before incision. Clean wounds do not enter these tracts. Contaminated wounds involve gross spillage, a major break in sterile technique or fresh traumatic wounds. Dirty wounds have established infection, perforated viscera or old devitalised traumatic tissue. "Clean with implant" is not a separate CDC class and does not apply here.`,
    },
    {
      id: `q3`,
      question: `A 68-year-old woman with diabetes has a painful 2 cm toe ulcer with dry black eschar on her left second toe. The foot is cool and no pedal pulses are palpable. Her ABPI is 0.4. What is the most appropriate management of the eschar now?`,
      options: [
        `Keep the eschar dry and intact and refer urgently to vascular surgery`,
        `Perform bedside sharp debridement of the eschar to bleeding tissue`,
        `Apply hydrogel under occlusion to soften the eschar for autolytic debridement`,
        `Apply four-layer compression bandaging to reduce oedema`,
        `Perform wet-to-dry gauze dressings three times a day`,
      ],
      correctAnswer: 0,
      explanation: `An ABPI of 0.4 indicates severe ischaemia. Dry, stable eschar on an ischaemic digit acts as a natural barrier and should be kept dry while perfusion is assessed and restored. Debriding it, sharply, autolytically or mechanically, creates a larger wound that cannot heal and invites infection. Hydrogel moistens the eschar and may convert dry to wet gangrene. Compression is absolutely contraindicated below 0.5 and could cause further necrosis. Wet-to-dry dressings are painful and non-selective.`,
    },
    {
      id: `q4`,
      question: `A 72-year-old woman bedbound after a stroke has an area on her sacrum of intact skin with persistent, non-blanchable deep maroon discoloration that is boggy and painful. What is the correct classification?`,
      options: [
        `Stage 1 pressure injury`,
        `Stage 2 pressure injury`,
        `Unstageable pressure injury`,
        `Stage 3 pressure injury`,
        `Deep tissue pressure injury`,
      ],
      correctAnswer: 4,
      explanation: `Persistent non-blanchable deep red, maroon or purple discoloration of intact skin, often boggy and painful, indicates a deep tissue pressure injury from pressure and shear at the bone–muscle interface; it may rapidly evolve into a full-thickness wound. Stage 1 is non-blanchable erythema without the deep discoloration. Stage 2 involves partial-thickness loss with exposed dermis. Unstageable means full-thickness loss obscured by slough or eschar. Stage 3 requires full-thickness skin loss with visible fat.`,
    },
    {
      id: `q5`,
      question: `You review a 55-year-old man's venous leg ulcer. After cleansing, the bed is 90% red granulation, but the dressing is soaked through daily and the surrounding skin is white and soggy for 1 cm around the edge. According to the TIME framework, which element is the main problem?`,
      options: [
        `T: non-viable tissue requiring debridement`,
        `I: spreading infection requiring systemic antibiotics`,
        `M: excess moisture causing periwound maceration`,
        `E: rolled edge requiring sharp refreshment`,
        `R: failure of standard care requiring skin substitutes`,
      ],
      correctAnswer: 2,
      explanation: `Heavy exudate with white, soggy periwound skin is maceration, an M (moisture balance) problem. The response is an absorbent dressing (alginate, hydrofibre or superabsorbent), barrier protection for the skin, more frequent changes and, crucially, treating venous oedema with compression after the ABPI is checked. The bed is clean granulation, so debridement is not the priority. There are no signs of spreading infection. Nothing suggests a rolled edge, and advanced therapies are not indicated before basic care is optimised.`,
    },
    {
      id: `q6`,
      question: `A 60-year-old man with diabetes has a plantar ulcer under the first metatarsal head present for 3 months. A sterile blunt probe passes to a hard, gritty surface. His ESR is markedly raised. What is the most likely diagnosis?`,
      options: [
        `Osteomyelitis of the first metatarsal head`,
        `Superficial callus with no deep involvement`,
        `Charcot neuroarthropathy without infection`,
        `Gout tophus ulcerating through the skin`,
        `Retained foreign body in the plantar space`,
      ],
      correctAnswer: 0,
      explanation: `In a long-standing diabetic foot ulcer, a positive probe-to-bone test together with a markedly raised ESR makes osteomyelitis highly likely. Confirmation is with plain radiography, MRI if available, and ideally bone biopsy for culture and histology to guide antibiotics. Callus does not probe to bone. Charcot foot typically presents with a warm, swollen, deformed midfoot rather than a probing ulcer. Gout tophi produce chalky discharge. A foreign body is possible but does not explain the bony contact and raised ESR as well.`,
    },
    {
      id: `q7`,
      question: `A 40-year-old woman's leg ulcer has been dressed for 6 weeks. Its area was 20 cm² at the start and is 19 cm² now, despite compression with a normal ABPI, a clean bed and controlled exudate. What is the best next step?`,
      options: [
        `Switch to a silver-containing dressing for a further 6 weeks`,
        `Continue the same treatment, as venous ulcers often take months to heal`,
        `Reassess the diagnosis and take a biopsy of the ulcer edge and bed`,
        `Start oral ciprofloxacin for presumed hidden infection`,
        `Stop compression because it is not working`,
      ],
      correctAnswer: 2,
      explanation: `A wound that has not reduced in area by about 40–50% after 4 weeks of good standard care is unlikely to heal with that care alone. When T, I and M appear corrected, the edge is not advancing, so the E step requires reassessment of the cause and a biopsy to exclude malignancy, vasculitis or specific infection. Switching dressings without reassessment is a common mistake. Continuing unchanged ignores the poor trajectory. Antibiotics without signs of infection promote resistance. Stopping compression removes effective treatment of venous hypertension.`,
    },
    {
      id: `q8`,
      question: `A motorcyclist has an open tibial shaft fracture with a 12 cm wound. After debridement, the bone is exposed with extensive periosteal stripping, but the distal pulses are normal and there is no vascular injury. What is the Gustilo–Anderson classification?`,
      options: [
        `Type I`,
        `Type II`,
        `Type IIIA`,
        `Type IIIC`,
        `Type IIIB`,
      ],
      correctAnswer: 4,
      explanation: `Type IIIB open fractures have extensive soft-tissue loss with periosteal stripping and exposed bone needing flap cover. Type I wounds are under 1 cm and clean, and type II are 1–10 cm without extensive soft-tissue damage. Type IIIA has extensive soft-tissue injury but adequate soft-tissue cover of bone. Type IIIC requires an arterial injury needing repair, which is absent here. The final grade is assigned after debridement, and IIIB injuries need early plastic surgical involvement.`,
    },
    {
      id: `q9`,
      question: `A 45-year-old woman's 2-month-old chronic leg ulcer shows increasing pain, friable red granulation that bleeds easily, more exudate and a new malodour after cleansing. There is no surrounding cellulitis, she is afebrile and the ulcer does not probe to bone. What is the most appropriate management?`,
      options: [
        `Admit for intravenous ceftriaxone and metronidazole`,
        `Cleanse, debride and use a topical antiseptic dressing for about 2 weeks, then review`,
        `Take a superficial swab without cleansing and await results before any change`,
        `Apply a topical gentamicin cream daily for 6 weeks`,
        `Arrange urgent surgical amputation`,
      ],
      correctAnswer: 1,
      explanation: `These are covert signs of local infection or biofilm (the NERDS pattern) without spreading or systemic infection. The proportionate response is cleansing, debridement to disrupt biofilm and a topical antiseptic such as iodine, silver, honey or PHMB for a defined trial, usually around 2 weeks, then review. Intravenous antibiotics are for spreading, deep or systemic infection. Swabbing an uncleansed wound grows surface colonisers. Prolonged topical antibiotics promote resistance and sensitisation. Amputation is grossly disproportionate.`,
    },
    {
      id: `q10`,
      question: `Before applying compression to a 70-year-old man's leg ulcer, you measure the brachial systolic pressure as 140 mmHg and the highest ankle pressure as 98 mmHg. What does this indicate?`,
      options: [
        `Normal arterial supply; full compression is safe`,
        `Incompressible calcified arteries; the value is unreliable`,
        `Critical ischaemia; compression is absolutely contraindicated`,
        `Moderate arterial disease; only reduced compression under specialist supervision`,
        `Mild arterial disease; full compression with routine monitoring`,
      ],
      correctAnswer: 3,
      explanation: `The ABPI is 98 divided by 140, which is 0.7, within the 0.5–0.8 band indicating moderate arterial disease. Only reduced compression should be considered, under specialist supervision, and vascular referral is appropriate. Normal values are 0.9–1.3 and mild disease 0.8–0.9, so full compression would risk pressure necrosis. Critical ischaemia is below 0.5. Incompressible vessels give values above 1.3, not a reduced ratio like this one.`,
    },
    {
      id: `q11`,
      question: `A 28-year-old man presents 3 hours after punching another man in the mouth. He has a 5 mm laceration over the dorsum of the right third metacarpophalangeal joint. What is the most appropriate management?`,
      options: [
        `Suture the wound primarily after irrigation and discharge`,
        `Apply adhesive strips and review in a week`,
        `Prescribe oral flucloxacillin alone and review in 48 hours`,
        `Clean the wound and leave it open with no antibiotics because it is small`,
        `Refer for exploration and joint washout, give co-amoxiclav and leave the wound open`,
      ],
      correctAnswer: 4,
      explanation: `A small wound over the knuckle after a punch is a human bite ("fight bite") that often penetrates the extensor mechanism and joint, inoculating oral flora including Eikenella corrodens and anaerobes. It needs surgical exploration and washout, antibiotics such as co-amoxiclav, elevation and the wound left open. Primary suture or adhesive strips trap bacteria in the joint and risk septic arthritis. Flucloxacillin alone does not cover Eikenella. Small size does not reduce the risk of joint involvement.`,
    },
    {
      id: `q12`,
      question: `A 50-year-old farmer presents 10 hours after a rusty hoe cut his foot while working in the field. He cannot remember ever receiving tetanus vaccination. The wound is contaminated with soil. In addition to wound cleansing and debridement, what tetanus prophylaxis should he receive?`,
      options: [
        `A tetanus toxoid-containing vaccine and human tetanus immunoglobulin at a different site`,
        `A tetanus toxoid-containing vaccine only`,
        `Human tetanus immunoglobulin only`,
        `Oral metronidazole only`,
        `No prophylaxis if the wound is thoroughly cleaned`,
      ],
      correctAnswer: 0,
      explanation: `This is a tetanus-prone wound (soil contamination, delay over 6 hours, penetrating injury) in a patient with unknown immunisation. He needs both a tetanus toxoid-containing vaccine to begin active immunisation and human tetanus immunoglobulin (commonly 250 IU intramuscularly, more in some guidelines for heavy contamination) for immediate passive protection, at separate sites. Vaccine alone takes weeks to protect. Immunoglobulin alone leaves him unprotected in future. Antibiotics do not replace immunisation, and cleansing alone is insufficient.`,
    },
    {
      id: `q13`,
      question: `You are documenting a sacral pressure injury. Which method of recording size will best allow colleagues to judge whether it is improving at subsequent reviews?`,
      options: [
        `Describing it as "about the size of a palm"`,
        `Recording only the longest diameter in any direction`,
        `Estimating the area by eye in square centimetres`,
        `Head-to-toe length, perpendicular width, depth with a sterile applicator and undermining by clock face, measured the same way each time`,
        `Measuring only when the wound looks worse`,
      ],
      correctAnswer: 3,
      explanation: `Consistent measurement (length in the head-to-toe axis, perpendicular width, depth with a sterile applicator, and undermining or tunnelling by the clock face with 12 o'clock towards the head) allows meaningful comparison over time, especially if photographs with a ruler are added. Descriptions such as "palm-sized" and visual estimates are subjective. A single diameter misses changes in shape and depth. Measuring only when the wound worsens prevents recognition of trends and of a stalled healing trajectory.`,
    },
    {
      id: `q14`,
      question: `A 47-year-old man with diabetes has a thigh wound. Four hours ago he had mild redness; now he has severe pain far beyond the visible skin changes, dusky skin with bullae, crepitus and a heart rate of 128/min. What is the most appropriate next step?`,
      options: [
        `Mark the erythema and review in 24 hours on oral antibiotics`,
        `Resuscitate, start broad-spectrum intravenous antibiotics and arrange immediate surgical debridement`,
        `Request an MRI to confirm the diagnosis before any surgical decision`,
        `Apply a silver dressing and elevate the limb`,
        `Aspirate the bullae and send the fluid for culture before starting antibiotics`,
      ],
      correctAnswer: 1,
      explanation: `Pain out of proportion, dusky skin, bullae, crepitus and tachycardia indicate necrotising soft-tissue infection, a surgical emergency in which mortality rises with every hour of delay. Management is resuscitation, broad-spectrum intravenous antibiotics and urgent radical surgical debridement. Observation and oral antibiotics are dangerously inadequate. Imaging must never delay surgery when the clinical picture is clear. Dressings do not treat deep infection. Sampling should not delay antibiotics or theatre.`,
    },
    {
      id: `q15`,
      question: `A 58-year-old man has had an ulcer within an old burn scar on his leg for 15 years. Over 3 months it has enlarged, bleeds on touch and has developed a raised, everted edge. He has palpable inguinal lymph nodes. What is the most important next investigation?`,
      options: [
        `Wound swab for culture and sensitivity`,
        `Plain radiograph of the leg`,
        `Incisional biopsy of the ulcer edge and bed for histology`,
        `Ankle–brachial pressure index`,
        `Serum albumin`,
      ],
      correctAnswer: 2,
      explanation: `Change in a long-standing burn scar ulcer, with bleeding, a raised everted edge and regional lymphadenopathy, strongly suggests a Marjolin ulcer (usually squamous cell carcinoma). Biopsy from the edge and bed is essential for diagnosis and staging before definitive excision. A swab identifies colonisers and does not diagnose malignancy. Radiography may show bone invasion but is secondary. ABPI and albumin are useful in chronic wounds but do not answer the urgent question of malignancy.`,
    },
    {
      id: `q16`,
      question: `A 63-year-old woman has a sacral pressure injury covered completely by yellow adherent slough, so the base cannot be seen. How should it be documented?`,
      options: [
        `Stage 2 pressure injury`,
        `Unstageable pressure injury`,
        `Stage 3 pressure injury`,
        `Deep tissue pressure injury`,
        `Stage 4 pressure injury`,
      ],
      correctAnswer: 1,
      explanation: `When full-thickness tissue loss is obscured by slough or eschar so that the depth cannot be confirmed, the injury is unstageable. Once debridement reveals the base it is staged as 3 or 4. Stage 2 is partial thickness with no slough. Stage 3 and stage 4 require the depth to be visible or palpable. Deep tissue injury describes intact or non-intact skin with persistent maroon or purple discoloration, not a sloughy wound.`,
    },
    {
      id: `q17`,
      question: `A 35-year-old man has a 4 cm laceration of the anterior shin from a motorcycle crash that occurred 18 hours ago in a rural area. The wound is soiled with mud, the edges are crushed and dusky, and there is surrounding bruising. What is the most appropriate wound management?`,
      options: [
        `Primary closure with interrupted sutures after brief irrigation`,
        `Closure with adhesive strips because the shin skin is tight`,
        `Primary closure under tension with a pressure dressing`,
        `Topical antibiotic ointment and discharge without debridement`,
        `Irrigate, debride devitalised tissue, leave open and plan delayed primary closure`,
      ],
      correctAnswer: 4,
      explanation: `This is a contaminated, crushed wound with devitalised edges seen late, over a poorly vascularised pretibial area. Primary closure risks infection, breakdown and necrosis. The correct management is thorough irrigation, debridement to viable tissue, leaving it open with a moist dressing, tetanus prophylaxis, antibiotics where indicated, and delayed primary closure or grafting when the wound is clean. Adhesive strips and tension closures both trap contamination and compromise the dusky edges. Ointment without debridement leaves dead tissue in place.`,
    },
    {
      id: `q18`,
      question: `An 82-year-old woman on long-term prednisolone tears the skin of her forearm while being helped from bed. A flap of skin is present and can be realigned to cover the whole wound bed. What is the correct ISTAP type and management?`,
      options: [
        `Type 1; realign the flap, cover with a non-adherent dressing and mark the direction of removal`,
        `Type 3; excise the flap and graft the defect`,
        `Type 2; close the flap with tight sutures`,
        `Type 1; leave the flap and wound exposed to dry`,
        `Type 3; apply adhesive strips under tension to close the gap`,
      ],
      correctAnswer: 0,
      explanation: `A skin tear in which the flap can be repositioned to cover the wound bed without skin loss is ISTAP type 1. Management is gentle cleansing, realignment of the flap with a moistened applicator, and a non-adherent dressing with an arrow indicating the direction of removal to avoid lifting the flap. Type 2 has partial flap loss and type 3 total loss. Sutures and adhesive strips tear fragile skin. Leaving the wound to dry slows healing and lets the flap desiccate.`,
    },
    {
      id: `q19`,
      question: `A 53-year-old man has a neuropathic plantar ulcer. You decide to swab it because it now shows signs of infection. Which technique gives the most clinically useful swab result?`,
      options: [
        `Swab the pus on the old dressing before removing it`,
        `Swab the surrounding intact skin`,
        `Cleanse with saline, debride slough, then rotate the swab over about 1 cm² of viable tissue with pressure for about 5 seconds`,
        `Swab the slough on the surface without cleansing`,
        `Use a dry swab passed quickly in a zig-zag across the whole surface of the uncleansed wound`,
      ],
      correctAnswer: 2,
      explanation: `The Levine technique, after cleansing and removing surface debris, samples organisms within viable tissue and correlates best with tissue culture. Swabbing the dressing, slough or uncleansed surface mainly grows colonisers and contaminants, prompting unnecessary or wrong antibiotics. Intact skin does not reflect wound flora. In diabetic foot infections, deep tissue or bone samples obtained at debridement are better still than any swab and should be sent whenever available.`,
    },
    {
      id: `q20`,
      question: `A 44-year-old woman's abdominal wound is open after a laparotomy for perforated typhoid. It is now clean, 6 cm by 3 cm and 2 cm deep, with a moderately exuding granulating bed. Which dressing approach best achieves moisture balance?`,
      options: [
        `Dry gauze packed tightly into the wound and changed once daily`,
        `A thin transparent film dressing alone`,
        `Leaving the cavity open to the air to dry`,
        `Loosely filling the cavity with an alginate or hydrofibre ribbon under a secondary absorbent dressing`,
        `A hydrogel to donate moisture into the cavity`,
      ],
      correctAnswer: 3,
      explanation: `A moderately exuding cavity needs a loose filler that absorbs exudate and keeps the bed moist, such as an alginate or hydrofibre ribbon, with a secondary absorbent dressing. Tightly packed dry gauze adheres, causes pain and pressure and damages granulation. A film cannot manage moderate exudate and does not fill dead space. Exposure to air dries the bed and slows healing. Hydrogel donates moisture and suits dry wounds, not exuding ones. Where gauze is the only option, saline-moistened gauze loosely placed is acceptable.`,
    },
    {
      id: `q21`,
      question: `A 25-year-old woman with sickle cell anaemia has a painful 3 cm ulcer just above the medial malleolus present for 5 months. Which combination of features most supports this diagnosis rather than a venous ulcer?`,
      options: [
        `Ulcer in an elderly patient with varicose veins and lipodermatosclerosis`,
        `Painless plantar ulcer with callus and absent monofilament sensation`,
        `Ulcer within a 20-year-old burn scar with a raised edge`,
        `Young patient with known haemoglobinopathy, painful malleolar ulcer and slow healing`,
        `Punched-out toe ulcer with absent pulses and rest pain at night`,
      ],
      correctAnswer: 3,
      explanation: `Sickle cell leg ulcers typically affect young patients with known haemoglobin SS, occur near the malleoli, are painful and heal slowly, recurring often. Haemoglobin electrophoresis should be part of the work-up of a leg ulcer in a young patient. Varicose veins and lipodermatosclerosis in an elderly patient suggest venous disease. A painless plantar ulcer with callus suggests neuropathy. A raised edge in a burn scar suggests Marjolin ulcer. Punched-out toe ulcers with absent pulses suggest arterial disease.`,
    },
    {
      id: `q22`,
      question: `A 66-year-old woman's pressure injury has a clean granulating bed and controlled exudate, but the edge is thickened and curled under, and the wound has not shrunk in 5 weeks. What does the E component of TIME recommend first?`,
      options: [
        `Start systemic antibiotics for presumed osteomyelitis`,
        `Apply hydrogel to rehydrate the bed`,
        `Refresh the rolled edge by sharp debridement and reassess the cause, such as pressure relief`,
        `Apply wet-to-dry dressings to the bed`,
        `Stop all dressings and leave the wound exposed`,
      ],
      correctAnswer: 2,
      explanation: `A thickened, curled edge (epibole) indicates that epithelial migration has stopped. The E step is to reassess the cause (is pressure truly relieved, is nutrition adequate, is there osteomyelitis) and to refresh the edge by sharp debridement so keratinocytes can migrate; biopsy and advanced therapies follow if healing still stalls. Antibiotics are not indicated without evidence of infection. The bed is moist enough, so hydrogel is unnecessary. Wet-to-dry dressings damage granulation. Exposure dries the wound.`,
    },
    {
      id: `q23`,
      question: `A 39-year-old woman is on day 3 after an emergency caesarean section. Her wound shows 4 cm of erythema with induration, tenderness and a small purulent discharge; temperature 38.4 °C. The wound has not separated. Where does this lie on the wound infection continuum, and what is the main management?`,
      options: [
        `Spreading infection; open the wound locally to drain pus, send pus for culture and start systemic antibiotics`,
        `Colonisation; reassure and continue routine dressings`,
        `Contamination; cleanse with saline only`,
        `Local covert infection; apply a silver dressing only`,
        `Systemic infection with septic shock; return immediately to theatre for hysterectomy`,
      ],
      correctAnswer: 0,
      explanation: `Erythema and induration extending beyond the wound edge with pus and fever indicate spreading surgical site infection. Management is to release pus by opening part of the wound, send pus for culture, start systemic antibiotics compatible with breastfeeding, and look for deeper sources such as endometritis or collections. Colonisation and contamination involve no host reaction. Topical treatment alone is insufficient for spreading infection. There are no features of septic shock, and hysterectomy is not indicated for a superficial wound infection.`,
    },
    {
      id: `q24`,
      question: `A 4-year-old boy is brought with scald burns to both feet and ankles in a symmetrical sock distribution with sharp, clear upper margins and no splash marks. The mother says he stepped into a bucket of hot water. What is the most important additional step?`,
      options: [
        `Treat the burns and discharge home with dressings`,
        `Calculate burn size with the adult rule of nines`,
        `Apply ice to the burns to reduce depth`,
        `Request a plain radiograph of the feet to exclude fracture before burn care`,
        `Manage the burns and follow the hospital safeguarding procedure with senior involvement`,
      ],
      correctAnswer: 4,
      explanation: `Symmetrical stocking-distribution scalds with sharp margins and no splash marks suggest forced immersion and possible non-accidental injury. Alongside burn care, the child should be admitted, the findings documented carefully, and safeguarding procedures started with senior involvement. Discharge could return the child to danger. The Lund and Browder chart, not the adult rule of nines, is used in children. Ice causes vasoconstriction and deepens burns. Radiographs for occult fractures may form part of a safeguarding work-up but do not replace it.`,
    },
    {
      id: `q25`,
      question: `A 31-year-old man has a 10 cm by 8 cm clean, healthy granulating wound on his thigh 3 weeks after debridement of a necrotising infection. He pays for each dressing himself and travels 3 hours to the hospital. Which option is most appropriate to advance healing?`,
      options: [
        `Continue daily saline gauze dressings until the wound closes by secondary intention`,
        `Arrange split-skin grafting of the granulating wound`,
        `Apply topical antibiotic ointment daily`,
        `Repeat surgical debridement of the healthy granulation`,
        `Start a 6-week course of oral antibiotics`,
      ],
      correctAnswer: 1,
      explanation: `A large, clean, healthy granulating wound is ready for edge advancement by split-skin grafting, which closes the wound within weeks, reduces dressing costs and travel, and lowers the risk of contracture and infection. This addresses both the E (and R) and the S of TIMERS. Months of dressings by secondary intention are costly and slow for a wound this size. Topical or oral antibiotics are not indicated without infection. Debriding healthy granulation destroys the very tissue that will accept the graft.`,
    },
  ],
};

export default article;
