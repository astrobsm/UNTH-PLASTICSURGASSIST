import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Surgical Wounds and Evidence-Based Wound Management',
  overview: `Every surgeon is, first of all, a manager of wounds. The incision we make in theatre, the laceration that arrives in the emergency room at midnight, the infected caesarean section wound on the gynaecology ward and the chronic ulcer that has been dressed for months in a rural clinic all ask the same questions of the doctor: what kind of wound is this, what is stopping it from healing, and what is the simplest safe way to close it? The house officer is usually the first doctor to see these wounds and is often the person who decides whether they heal quietly or become infected, break down and lengthen the patient's stay by weeks.

This lecture is about the practical management of surgical and acute wounds. We begin with definitions and the burden of wound problems, globally and in Nigeria, then review only as much healing biology as a wound manager needs (a separate library article deals with the physiology of healing in depth). We then work through the classification systems in daily use, a systematic method of assessing and documenting a wound, and the investigations that actually change management. The middle of the lecture is a step-by-step approach to the acute traumatic wound in the emergency room, the choice between primary, delayed primary and secondary closure, and the reconstructive ladder. We then cover wound bed preparation using the TIME framework, debridement, the selection of dressings, and negative pressure wound therapy, including the improvised systems used in many West African hospitals. The final sections deal with surgical site infection (SSI): its definition, the evidence-based prevention bundle, and its recognition and treatment, followed by postoperative wound complications, special patient groups, and wound care where resources are limited.

Two ideas run through the whole lecture. The first is that a wound heals when the patient is fit to heal it and the wound bed is clean, perfused and kept in balance; dressings help, but they never substitute for debridement, drainage, control of infection, offloading and correction of the patient's general condition. The second is that good wound care is mostly disciplined routine: washing hands, cleaning thoroughly, removing dead tissue, documenting what you see, and going back to look. These habits cost almost nothing, and they matter most in hospitals where advanced products are not available.

By the end you should be able to assess any surgical wound, decide how it should be closed, choose an appropriate dressing, recognise and treat a wound infection early, and apply the measures that prevent SSI before, during and after an operation.`,
  learningObjectives: [
    'Define acute, chronic and surgical wounds, the three intentions of healing, and surgical site infection using the CDC superficial, deep and organ/space categories.',
    'Classify a surgical wound by contamination (clean, clean-contaminated, contaminated, dirty) and explain how this class predicts infection risk and guides antibiotic prophylaxis.',
    'Carry out and document a systematic wound assessment, including dimensions, tissue types, exudate, edges, periwound skin, and the signs of local and spreading infection.',
    'Manage an acute traumatic wound in the emergency room step by step: haemostasis, anaesthesia within safe local anaesthetic doses, irrigation, debridement, tetanus prophylaxis and the decision on when and how to close.',
    'Apply the TIME framework to wound bed preparation and choose an appropriate debridement method and dressing for a given wound.',
    'Describe the mechanism, indications, contraindications and practical set-up of negative pressure wound therapy, including improvised systems for resource-limited settings.',
    'List the evidence-based preoperative, intraoperative and postoperative measures that reduce surgical site infection, and prescribe correct surgical antibiotic prophylaxis.',
    'Recognise and manage postoperative wound complications, including SSI, seroma, haematoma, wound dehiscence and necrotising soft tissue infection, and adapt care for children, older adults, pregnant women and patients with diabetes or HIV.',
  ],
  sections: [
    {
      title: 'What Is a Wound? Definitions and Language',
      content: `A **wound** is a disruption of the normal anatomical structure and function of the skin and the tissues beneath it. It may be made deliberately by a surgeon, caused by trauma, burns, pressure or radiation, or arise from disease such as vascular insufficiency, diabetes or malignancy. Agreeing on terms matters, because the ward round decision often depends on a single word in the notes: "clean", "sloughy", "dehisced" or "infected".

**Key terms used in this lecture:**

- **Acute wound:** a wound that progresses through the normal stages of healing in an orderly and timely way, usually within about 4–6 weeks. Surgical incisions and most lacerations are acute wounds.
- **Chronic (hard-to-heal) wound:** a wound that has failed to progress through healing in an orderly and timely way, commonly taken as one that has not healed or shown clear progress after about 4–6 weeks of appropriate care. Examples are venous and diabetic foot ulcers, pressure injuries and chronic osteomyelitis sinuses.
- **Surgical wound:** a wound created by a surgical procedure. It may be closed (sutured or stapled), left open by design, or open because a closed wound has broken down.
- **Surgical wound dehiscence:** separation of the margins of a closed surgical incision, with or without exposure or protrusion of underlying tissue or organs.
- **Surgical site infection (SSI):** infection of the incision or of the organ or space that was operated on, occurring within 30 days of surgery, or within 90 days for certain operations, particularly when an implant is left in place.
- **Contamination, colonisation and infection:** contamination is the presence of non-multiplying organisms; colonisation is multiplying organisms without a host response; local infection is multiplying organisms causing tissue damage and a host response; spreading and systemic infection extend beyond the wound.
- **Slough:** yellow or white devitalised tissue, a mix of fibrin, dead cells and bacteria. **Eschar** is dry black or brown necrotic tissue.
- **Granulation tissue:** red, moist, granular tissue of new capillaries and fibroblasts filling the wound from its base. **Epithelialisation** is the pink, fragile new epidermis growing in from the edges and from skin appendages.

Throughout, think of the wound as part of a patient. Two wounds that look identical behave differently in a well-nourished 25-year-old and in a malnourished, diabetic 70-year-old on steroids.`,
      subsections: [
        {
          title: 'The three intentions of healing',
          content: `How a wound heals depends mainly on how its edges are managed:

- **Primary intention (primary closure):** the wound edges are brought together within hours of the injury or incision, by sutures, staples, adhesive strips or tissue glue. Little granulation tissue forms, epithelium bridges the gap within about 24–48 hours, and the scar is fine. This is the usual outcome of a clean surgical incision.
- **Secondary intention:** the wound is left open and heals by granulation, contraction and epithelialisation from the edges. This is slower, needs more dressings and produces a wider scar, but it is the safe choice for heavily contaminated, infected or tissue-deficient wounds, and for abscess cavities.
- **Tertiary intention (delayed primary closure):** a contaminated wound is cleaned, debrided and left open, usually for about 3–5 days, then closed once it is clean and infection risk has fallen. Closure after granulation tissue has formed, often later, is sometimes called secondary closure.

The intention chosen is a clinical decision made for each wound, and it should be written in the operation note or the emergency room record so that the next doctor knows the plan.`,
        },
        {
          title: 'What a wound manager must know about healing',
          content: `The physiology of repair is covered in detail elsewhere in the library. For practical purposes, remember four overlapping phases and what each needs:

| Phase | Approximate timing | Main events | What the wound needs |
| --- | --- | --- | --- |
| Haemostasis | Minutes | Vasoconstriction, platelet plug, fibrin clot | Control of bleeding, no excess clot |
| Inflammation | First 3–5 days | Neutrophils then macrophages clear debris and bacteria | Removal of dead tissue and foreign material, control of contamination |
| Proliferation | About day 3 to week 3 | Fibroblasts, collagen, new vessels, granulation, contraction, epithelialisation | Oxygen, perfusion, protein, moisture balance, protection |
| Remodelling | Weeks to 1–2 years | Collagen reorganised and cross-linked, scar matures | Time; tensile strength reaches only about 80% of normal skin |

The practical lessons are that a wound is weakest in its first week (when it depends on sutures), that it never regains full strength, and that anything which prolongs inflammation (dead tissue, foreign bodies, infection, repeated trauma) delays everything that follows.`,
        },
      ],
    },
    {
      title: 'Burden of Wound Problems: Global and Nigerian',
      content: `Wound complications are among the commonest adverse events in surgery, and SSI is the most important of them. The World Health Organization identifies SSI as the most frequent healthcare-associated infection in low- and middle-income countries, and a systematic review for WHO by Allegranzi and colleagues (Lancet, 2011) found SSI to be the most frequently surveyed and most common healthcare-associated infection in those settings, at rates well above those reported from high-income countries.

The GlobalSurg Collaborative's international prospective cohort study of gastrointestinal surgery (Lancet Infectious Diseases, 2018), which included Nigerian hospitals, showed a clear gradient: SSI after gastrointestinal surgery was roughly 9% in high Human Development Index countries, 14% in middle and 23% in low Human Development Index countries, and a high proportion of the organisms isolated were resistant to the antibiotic given as prophylaxis. Nigerian single-centre studies of general surgical and caesarean section wounds have generally reported SSI rates higher than those from high-income settings, although figures vary widely with the definition used, the type of surgery and the length of follow-up.

**Why it matters to the patient and the hospital:**

- SSI roughly doubles to triples the length of hospital stay in most series, and increases the risk of readmission, reoperation and death.
- In a health system where most patients pay out of pocket, every extra week of admission, every dressing pack and every course of antibiotics is a direct cost to the family, and wound complications can push households into poverty.
- An infected wound can turn a curative operation into a disaster: a burst abdomen, an infected hernia mesh, an infected fracture implant or a sternal wound infection can each be fatal.
- Antimicrobial resistance is driven in part by inappropriate surgical prophylaxis (wrong timing, wrong drug, prolonged courses) and by treating colonised wounds with antibiotics.

**Acute traumatic wounds** are also a major workload. Road traffic crashes, assault, machete and gunshot injuries, falls and dog bites bring large numbers of contaminated wounds to Nigerian emergency rooms, often after delays in reaching care and after traditional or home treatments have been applied. Delay and contamination change the decision about closure, as discussed below.

**Chronic wounds** (diabetic foot ulcers, pressure injuries, venous ulcers, Buruli ulcer in endemic areas, tropical and sickle cell leg ulcers, and chronic osteomyelitis) form a large hidden burden on surgical wards and outpatient dressing clinics. The growing prevalence of diabetes in Nigeria means the diabetic foot is becoming a commoner cause of surgical admission and amputation.`,
    },
    {
      title: 'Classification of Surgical and Acute Wounds',
      content: `Classification is useful only if it changes what you do. The systems below are the ones that guide decisions about prophylaxis, closure and surveillance.`,
      subsections: [
        {
          title: 'Surgical wound class by contamination',
          content: `The CDC surgical wound classification, derived from the American National Research Council study of the 1960s and the work of Cruse and Foord, is recorded for every operation and predicts infection risk.

| Class | Definition | Examples | Traditionally quoted SSI risk without prophylaxis |
| --- | --- | --- | --- |
| Clean (I) | Uninfected wound, no inflammation, respiratory, alimentary, genital and urinary tracts not entered; primarily closed | Hernia repair, thyroidectomy, breast surgery, excision of skin lesion | About 1–2% |
| Clean-contaminated (II) | Respiratory, alimentary, genital or urinary tract entered under controlled conditions, without unusual contamination | Cholecystectomy, elective bowel resection with prepared bowel, caesarean section, hysterectomy | Under 10% |
| Contaminated (III) | Open, fresh accidental wounds; major break in sterile technique; gross spillage from the gut; acute non-purulent inflammation | Enterotomy with spillage, fresh traumatic wound, inflamed non-perforated appendix | About 15–20% |
| Dirty-infected (IV) | Old traumatic wounds with devitalised tissue; existing clinical infection or perforated viscera | Perforated appendix with pus, faecal peritonitis, drainage of abscess, old traumatic wound with retained dead tissue or faecal contamination | About 30–40% |

The percentages are historical guides; actual rates depend on the patient, the surgeon and the hospital. The class must be set at the end of the operation, because a clean case becomes contaminated if the bowel is opened unexpectedly.

The **wound class combined with patient and procedure factors** gives a better risk estimate. The NNIS risk index adds one point each for an ASA physical status of three or more, a contaminated or dirty wound, and an operation lasting longer than the 75th centile for that procedure.`,
        },
        {
          title: 'Classifying surgical site infection',
          content: `The CDC divides SSI by depth. This matters because management differs at each level.

| Category | Tissues involved | Typical features | Usual treatment |
| --- | --- | --- | --- |
| Superficial incisional | Skin and subcutaneous tissue of the incision | Pus from the incision, erythema, tenderness, swelling, wound opened by the surgeon | Open and drain, dress; antibiotics only for cellulitis or systemic features |
| Deep incisional | Fascia and muscle layers | Deep pus, fascial dehiscence, abscess at the fascia, fever | Return to theatre or bedside exploration, drainage, debridement; antibiotics often needed |
| Organ/space | Any part of the anatomy opened or manipulated other than the incision | Intra-abdominal or pelvic abscess, anastomotic leak, empyema, infected joint or implant | Imaging, percutaneous or surgical drainage, source control, antibiotics |

The time window is 30 days after the operation, or 90 days for specified procedures such as those involving implants. A stitch abscess (minimal inflammation confined to the suture points) is not counted as an SSI in the CDC definition.`,
        },
        {
          title: 'Classifying acute traumatic wounds',
          content: `Traumatic wounds are described by mechanism and by tidiness, which together predict how they should be managed:

| Feature | Tidy wound | Untidy wound |
| --- | --- | --- |
| Mechanism | Sharp: knife, glass | Crush, avulsion, blast, bite, missile, machete with crushing |
| Edges | Clean cut | Ragged, contused, devitalised |
| Contamination | Minimal | Soil, faeces, saliva, foreign material |
| Tissue loss | None or little | Often present |
| Associated injury | Tendon or nerve may be cleanly divided | Fractures, vessel and nerve injury common |
| Usual plan | Primary repair after cleaning | Debridement, often delayed closure, second look |

Other descriptive terms are **abrasion** (loss of surface epidermis), **laceration** (tear or cut through the skin), **incised wound** (clean cut, longer than deep), **stab or puncture wound** (deeper than long, may hide deep injury), **contusion**, **avulsion and degloving** (skin stripped from deeper tissues, often with poor viability), **crush injury**, **bite** and **missile wound**. In medicolegal practice the correct term matters, so describe accurately and avoid calling every wound a "laceration".`,
        },
        {
          title: 'Classifying open wounds by appearance',
          content: `For open wounds, a simple colour-based description of the wound bed is widely used and guides the dressing choice. Always record the approximate percentage of each tissue type.

| Wound bed | Appearance | Meaning | Aim |
| --- | --- | --- | --- |
| Black | Dry, hard eschar | Necrotic tissue | Debride (except stable dry eschar on an ischaemic heel or limb) |
| Yellow | Soft, moist, stringy slough | Devitalised tissue, bacterial burden | Debride, control exudate |
| Green or discoloured with odour | Purulent, malodorous | Infection, often Pseudomonas if green | Treat infection, drain, debride |
| Red | Moist, granular, bleeds easily on contact | Healthy granulation | Protect, keep moist, consider closure or graft |
| Pink | Shiny, fragile new epithelium at edges or in islands | Epithelialisation | Protect from trauma, low-adherent dressing |

Depth is also classified: **partial thickness** wounds lose epidermis and part of the dermis and can re-epithelialise from surviving hair follicles and sweat glands; **full thickness** wounds extend through the dermis and can only heal from the edges or by surgical cover.`,
        },
      ],
    },
    {
      title: 'Systematic Wound Assessment and Documentation',
      content: `A wound must be assessed in the same structured way every time, by every person, so that change can be detected. "Wound is fine" in the notes is useless; "10 × 4 cm open wound, 70% red granulation, 30% yellow slough, moderate serous exudate, no odour, edges flat and advancing, periwound skin intact" tells the next doctor exactly where things stand and lets them see improvement or deterioration.`,
      subsections: [
        {
          title: 'History: the patient and the wound',
          content: `- **The wound:** cause, date and time, mechanism, place of injury (farm, road, home), contamination, first aid and any traditional or herbal applications, previous treatment and its effect.
- **Symptoms:** pain (new or increasing pain is often the first sign of infection), discharge, odour, fever, rigors.
- **Healing capacity:** diabetes, peripheral arterial disease, venous disease, renal and liver failure, malignancy, sickle cell disease, HIV, malnutrition, obesity, previous radiotherapy to the area.
- **Drugs:** corticosteroids, cytotoxic and immunosuppressive drugs, anticoagulants and antiplatelets (bleeding, haematoma), biological agents.
- **Social:** smoking, alcohol, occupation, ability to keep the wound clean and to return for follow-up, cost of dressings.
- **Tetanus immunisation status:** always ask, and record it.
- **Allergies:** especially to antibiotics, chlorhexidine, iodine, adhesives and latex.`,
        },
        {
          title: 'Examination: a structured checklist',
          content: `Examine the wound in good light, with gloves, after removing the old dressing and gently cleaning away loose debris and old dressing material.

- **Site:** anatomical location, relation to joints, vessels, nerves and tendons, pressure points.
- **Size:** length (head to toe), width (side to side, at right angles to length) and depth in centimetres. Measure the longest dimensions with a disposable ruler.
- **Undermining and tunnelling:** probe gently with a sterile cotton-tipped applicator and record direction using the clock face, with 12 o'clock towards the patient's head.
- **Wound bed:** percentage of necrosis, slough, granulation and epithelium; exposed bone, tendon, fascia, mesh or hardware.
- **Exudate:** amount (none, light, moderate, heavy, measured by how quickly dressings are soaked) and type (serous, serosanguinous, haemoserous, purulent).
- **Odour:** after cleaning, not from the old dressing.
- **Edges:** flat and advancing, rolled (epibole, suggesting stalled healing), undermined, macerated, or raised and irregular (think of malignancy).
- **Periwound skin:** erythema and how far it extends (mark it with a pen and time), warmth, induration, oedema, maceration, excoriation, eczema, crepitus.
- **Systemic and regional:** temperature, pulse, blood pressure, lymphadenopathy, distal pulses and sensation in limb wounds.

Probing to bone in a diabetic foot ulcer strongly suggests osteomyelitis and changes management.`,
        },
        {
          title: 'Recognising wound infection',
          content: `Infection in an acute wound is usually obvious; in a chronic wound it can be subtle. The International Wound Infection Institute describes a continuum and the signs at each stage.

| Stage | Signs |
| --- | --- |
| Local (covert) | Hypergranulation, friable granulation that bleeds easily, epithelial bridging and pocketing, increasing exudate, delayed healing beyond expectation, new or increasing pain, increasing malodour |
| Local (overt) | Erythema, warmth, swelling, purulent discharge, wound breakdown and enlargement, new satellite ulcers |
| Spreading | Erythema extending beyond about 2 cm from the wound edge, lymphangitis, crepitus, induration, wound breakdown with or without satellite lesions |
| Systemic | Fever or hypothermia, tachycardia, hypotension, confusion, sepsis, septic shock |

**Red flags for necrotising soft tissue infection** must never be missed: pain out of proportion to the visible signs, rapidly spreading erythema with dusky, purple or blistered skin, anaesthesia of the overlying skin, crepitus, a "dishwater" grey discharge, and a patient who looks far sicker than the wound suggests. This is a surgical emergency requiring resuscitation, broad-spectrum antibiotics and immediate radical debridement.`,
        },
        {
          title: 'Documentation and clinical photography',
          content: `Record every assessment in a standard format and date and sign it. A wound chart at the bedside, with dimensions, tissue percentages and the dressing used, lets anyone see the trend over time.

Clinical photographs are valuable for following healing and for communication with consultants, but they are confidential medical records:

- Obtain and record consent before photographing, and avoid identifiable features unless needed.
- Use the same position, distance and lighting each time, and include a ruler and a label with the date and hospital number in the frame.
- Store images within the hospital's approved system, not loose on a personal phone, and do not share them on social media or open messaging groups.
- Photographs supplement written measurements; they do not replace them.`,
        },
        {
          title: 'Investigations that change management',
          content: `Most acute wounds need no investigation beyond a careful clinical assessment. Tests are chosen to answer a specific question: is the wound infected and with what organism, can this patient heal, is there deeper involvement, or is this something other than an ordinary wound?

| Investigation | When to request | Interpretation and caveats |
| --- | --- | --- |
| Wound swab (Levine technique) | Clinical signs of infection, especially before starting or changing antibiotics | Clean with saline first, then rotate the swab over 1 cm² of viable tissue with enough pressure to express fluid. Swabbing slough or a dry, uninfected wound grows colonisers and misleads |
| Pus aspirate or tissue specimen | Abscess, deep infection, debridement in theatre | Tissue or pus is more reliable than a surface swab; send for culture and sensitivity |
| Full blood count, CRP | Suspected spreading or systemic infection | Leucocytosis and a rising CRP support infection; a falling CRP helps judge response. Normal values do not exclude local infection |
| Blood glucose, HbA1c | Every non-healing wound, every diabetic, every unexplained infection | Poor glycaemic control impairs healing and immunity; new diabetes is often found this way |
| Serum albumin, haemoglobin | Malnourished or chronically ill patients | Albumin falls in inflammation and is a marker of illness severity more than nutrition; use a proper nutritional assessment |
| Urea, electrolytes, creatinine | Sepsis, before nephrotoxic antibiotics, diabetes | Guides antibiotic choice and dosing |
| HIV test (with counselling), haemoglobin genotype | Unusual, recurrent or non-healing wounds where relevant | Changes management and prognosis |
| Plain X-ray | Foreign body (glass, metal, gravel), suspected fracture, gas in tissues, osteomyelitis | Wood and plastic may not show; ultrasound can help |
| Ultrasound | Collections, abscess, foreign body, seroma | Bedside and cheap; can guide aspiration |
| Ankle–brachial pressure index, Doppler | Lower limb wounds, before compression | Normal is about 0.9–1.3; under about 0.8 suggests significant arterial disease and full compression is avoided; under about 0.5 indicates severe ischaemia needing vascular referral; calcified vessels in diabetes falsely raise it |
| Biopsy for histology | Raised or rolled irregular edges, non-healing after about 3 months, a wound in an old scar or burn | Excludes squamous cell carcinoma (Marjolin ulcer) and other malignancy |

Do not send swabs from every wound "routinely". Culturing a clinically clean wound tends to lead to unnecessary antibiotics. Interpret the microbiology report against the clinical picture: coagulase-negative staphylococci and mixed skin flora are often contaminants.`,
        },
      ],
    },
    {
      title: 'The Acute Traumatic Wound in the Emergency Room',
      content: `Most house officers learn wound care first on traumatic wounds in the emergency room. The approach below applies to any acute wound once life-threatening injuries have been excluded.`,
      subsections: [
        {
          title: 'Primary survey and haemostasis first',
          content: `A dramatic scalp or limb wound can distract from an obstructed airway or a tension pneumothorax. Follow ATLS priorities: airway with cervical spine protection, breathing, circulation with haemorrhage control, disability and exposure.

For bleeding wounds:

- Apply firm direct pressure with a pad for at least 5–10 minutes, and elevate the limb.
- For life-threatening limb haemorrhage not controlled by pressure, apply a tourniquet proximal to the wound and record the time of application.
- Never clamp blindly in the depths of a wound; you may crush a nerve or a repairable artery. Identify the vessel under direct vision before ligating it.
- Scalp wounds bleed briskly and can cause shock in children; a few full-thickness sutures often control them faster than pressure.

Then complete a distal neurovascular examination before any local anaesthetic is given, and record it. A nerve injury discovered after anaesthesia cannot be documented as pre-existing.`,
        },
        {
          title: 'Anaesthesia and safe doses',
          content: `Good analgesia and anaesthesia allow proper cleaning; a wound that is not cleaned because it hurts too much is a wound that will become infected.

| Agent | Maximum dose (healthy adult) | Notes |
| --- | --- | --- |
| Lidocaine 1% plain | 3 mg/kg (about 200 mg in an adult) | 1% contains 10 mg/mL, so 20 mL in a 70 kg adult |
| Lidocaine with adrenaline 1:200,000 | 7 mg/kg (about 500 mg) | Adrenaline reduces bleeding and prolongs action |
| Bupivacaine 0.25–0.5% plain | 2 mg/kg (about 150 mg) | Slower onset, longer action; more cardiotoxic |

Practical points:

- The figures in the table are the conservative limits used in the BNF and most UK teaching; some references quote up to 4.5 mg/kg for plain lidocaine. Use the limit in your hospital's protocol, and remember that the doses of different local anaesthetics given to the same patient are additive.
- Calculate the maximum dose before you start, especially in children and with large wounds. Reduce doses in the frail and elderly.
- Inject slowly through the wound edges with a fine needle, aspirating first, and warm or buffer the solution if available to reduce pain.
- Adrenaline-containing solutions have traditionally been avoided in digits, the penis, the nose and the ears. Evidence suggests that dilute adrenaline is safe in healthy digits, but practice varies and local guidance should be followed; avoid it where circulation is already doubtful.
- Digital and other regional nerve blocks are useful for fingers and for large wounds where the field block dose would be excessive.
- Know the early signs of local anaesthetic toxicity (perioral tingling, tinnitus, light-headedness, confusion, then seizures and arrhythmias), and know where the resuscitation equipment and lipid emulsion are kept.`,
        },
        {
          title: 'Cleaning, irrigation and debridement',
          content: `**Irrigation** is the single most effective step in preventing infection in a traumatic wound. Dilution is the solution to pollution.

1. Remove gross contamination, rings and constricting jewellery from injured limbs.
2. Clip hair if needed for access; do not shave, and never shave eyebrows because they may not regrow evenly and are needed for alignment.
3. Irrigate with generous volumes of saline or clean drinking-quality water. A practical guide is at least 50–100 mL per centimetre of wound length, and more for contaminated wounds. Moderate pressure can be generated with a 20 mL or 50 mL syringe and a 19 G cannula, or by puncturing the bag of saline and squeezing.
4. Avoid filling wounds with strong antiseptics such as hydrogen peroxide or concentrated povidone-iodine; they are cytotoxic to the cells needed for healing. Antiseptics are for intact skin around the wound.
5. Explore the wound under good light and a bloodless field, looking for foreign bodies, tendon, nerve, vessel and joint involvement, and fractures.
6. Debride devitalised tissue back to bleeding, viable tissue. Excise ragged contaminated edges sparingly where skin is precious (face, hand), and more radically elsewhere.

Evidence from systematic reviews indicates that clean drinking-quality tap water is as effective as sterile saline for cleaning acute wounds in adults, which is useful where sterile fluids are scarce.`,
        },
        {
          title: 'Deciding whether to close',
          content: `The key decision is whether the wound can be safely closed now. Factors favouring **primary closure** are a tidy wound, minimal contamination, good blood supply, early presentation and a well area such as the face and scalp. Factors favouring **delayed primary closure or healing by secondary intention** are:

- Heavy contamination with soil, faeces or vegetable matter that cannot be cleaned completely.
- Crush or blast injury with doubtful tissue viability.
- Bites, other than cleaned facial bites (see below).
- Late presentation. There is no absolute time limit; the old "golden period" of 6 hours is not supported as a fixed rule. Clean, well-vascularised wounds, especially on the face and scalp, can often be closed up to about 12–24 hours, while contaminated limb wounds are safer left open after debridement even when they present early.
- Established infection, or a patient whose general condition makes infection very likely.
- High-velocity missile and machete wounds with tissue destruction.

When in doubt, clean, debride, pack lightly and review in theatre or the dressing room after about 48–72 hours. A wound left open unnecessarily heals with a wider scar; a contaminated wound closed under tension can become a spreading infection or gas gangrene. The second error is far more dangerous.`,
        },
        {
          title: 'Tetanus prophylaxis',
          content: `Tetanus remains a real risk in Nigeria and other countries where immunisation coverage, especially of adults, is incomplete. Every wound demands a decision on tetanus prophylaxis.

**Tetanus-prone wounds** include wounds or burns needing surgery that is delayed beyond about 6 hours, wounds with a significant amount of devitalised tissue, puncture wounds, wounds contaminated with soil or manure, compound fractures, and wounds in patients with systemic sepsis.

The table follows the WHO and CDC approach, which is based on the number of previous doses and the time since the last one:

| Immunisation history | Clean, minor wound | Tetanus-prone wound |
| --- | --- | --- |
| Three or more doses, last dose within 5 years | No vaccine needed | No vaccine needed |
| Three or more doses, last dose 5–10 years ago | No vaccine needed | Booster dose of tetanus-containing vaccine |
| Three or more doses, last dose more than 10 years ago | Booster dose | Booster dose |
| Fewer than three doses, unknown or never immunised | Vaccine dose now, then complete the primary course | Vaccine dose now and human tetanus immunoglobulin, then complete the primary course |

Guidelines differ in the detail. The UK Green Book counts a total of five doses as lifelong protection and recommends immunoglobulin for high-risk tetanus-prone wounds (heavy soil or manure contamination, extensive devitalised tissue) even in some immunised patients, whereas WHO and CDC reserve immunoglobulin for patients with fewer than three doses or an unknown history. Follow the current Nigerian or local protocol.

Human tetanus immunoglobulin is given intramuscularly at a different site from the vaccine; a dose of 250 IU is standard, increased to 500 IU for heavily contaminated wounds or delayed presentation in several national guidelines. Where human immunoglobulin is unavailable, equine antitetanus serum is still used in some Nigerian hospitals; it carries a real risk of anaphylaxis and serum sickness, so give it only according to local protocol with resuscitation equipment ready. Thorough wound debridement is as important as immunoglobulin, because spores in devitalised tissue are the source of toxin.`,
        },
        {
          title: 'Antibiotics and bites',
          content: `Most clean, simple lacerations do not need antibiotics. Antibiotics are indicated for heavily contaminated wounds, open fractures, wounds involving joints or tendons, wounds in immunocompromised or diabetic patients, delayed presentation with established infection, and most bites.

**Bites** are a special case:

- **Dog bites:** irrigate thoroughly, debride, and usually leave limb wounds open or loosely approximated; facial dog bites, after meticulous cleaning, are generally closed for cosmetic reasons because the face has an excellent blood supply. Rabies post-exposure prophylaxis must be considered for every animal bite in Nigeria, following the WHO exposure categories, with immediate thorough washing of the wound with soap and water for about 15 minutes.
- **Human bites,** including the clenched-fist injury over the metacarpophalangeal joint, carry a high infection risk from oral flora including Eikenella corrodens. Fist wounds should be explored, often in theatre, with the hand in the clenched position to find a tendon or joint injury, and left open.
- Prophylactic antibiotic for bites is commonly co-amoxiclav (amoxicillin with clavulanic acid) orally, for example 625 mg three times daily for an adult for 3–5 days; local antibiograms and allergy determine the choice.
- Consider HIV, hepatitis B and tetanus prophylaxis after human bites.`,
        },
      ],
    },
    {
      title: 'Wound Closure and the Reconstructive Ladder',
      content: `Closing a wound well is a technical skill built on simple principles: clean, viable edges; no dead space; minimal tension; accurate apposition of each layer; gentle tissue handling; and the smallest suture that will do the job. Sutures and needles are covered in a separate library article; here we focus on the decisions.`,
      subsections: [
        {
          title: 'Principles of primary closure',
          content: `- **Layered closure:** close deep fascia where needed for strength, approximate subcutaneous fat only where dead space would otherwise remain, and close dermis and epidermis accurately. Excess buried sutures in fat act as foreign bodies and increase infection.
- **Tension:** a wound closed under tension has reduced blood supply at the edges and tends to necrose, dehisce or stretch. Undermining the edges, using local flaps, or leaving the wound to heal secondarily may be better.
- **Eversion:** slight eversion of the skin edges (achieved with vertical mattress sutures or careful simple interrupted sutures) gives a flatter final scar; inverted edges give a depressed scar.
- **Haemostasis:** a dry wound before closure avoids haematoma, which is an excellent culture medium.
- **Alternatives to sutures:** adhesive skin closure strips for small, low-tension wounds; tissue adhesive (cyanoacrylate) for small, clean, low-tension lacerations, especially in children; skin staples for scalp and long straight incisions.
- **Drains:** use only for a clear indication (large dead space, expected significant exudate); drains are not a substitute for haemostasis and do not prevent infection.`,
        },
        {
          title: 'Timing of suture and staple removal',
          content: `Removal times balance scar quality (early removal avoids suture marks) against wound strength (late removal avoids dehiscence). Typical times for adults are:

| Site | Approximate time to removal |
| --- | --- |
| Face and eyelids | 3–5 days |
| Scalp | 7–10 days |
| Neck | 5–7 days |
| Chest and upper limb | 7–10 days |
| Back | 10–14 days |
| Abdomen (transverse or midline skin) | 7–10 days |
| Lower limb | 10–14 days |
| Over joints (extensor surfaces) and the sole | 14 days |

Extend these times when healing is impaired: steroids, malnutrition, diabetes, infection, previous radiotherapy or wounds under tension. Adhesive strips can be applied after removal of facial sutures to support the wound. Absorbable subcuticular sutures avoid the problem altogether in many elective incisions.`,
        },
        {
          title: 'The reconstructive ladder',
          content: `When a wound cannot be closed directly, think in terms of the reconstructive ladder, from simplest to most complex. Modern practice sometimes "jumps" rungs (the reconstructive elevator) when a more complex option gives a better result, but the ladder remains the best teaching framework.

1. Healing by secondary intention.
2. Delayed primary closure or primary closure after undermining.
3. Negative pressure wound therapy as a bridge or adjunct.
4. Split-thickness skin graft (epidermis and part of the dermis), for a well-granulated or clean vascular bed.
5. Full-thickness skin graft, for small defects where colour and contour matter, such as the face and the palm.
6. Local flaps (advancement, rotation, transposition), which bring their own blood supply.
7. Regional and pedicled flaps.
8. Free tissue transfer with microvascular anastomosis.

**Skin grafts need a vascular bed.** They take on granulation tissue, muscle, fascia, periosteum and paratenon, but not on bare bone without periosteum, bare tendon without paratenon, cartilage without perichondrium, or exposed implants. These require a flap. A graft also fails if the bed is infected (beta-haemolytic streptococci are a classic cause of graft loss), if a haematoma or seroma lifts it, or if it is sheared by movement. The plastic surgery article in the library covers grafts and flaps in more detail.`,
        },
      ],
    },
    {
      title: 'Wound Bed Preparation: TIME and Debridement',
      content: `For open and hard-to-heal wounds, wound bed preparation is the systematic removal of barriers to healing. The **TIME framework**, described by Schultz and colleagues in 2003 and widely adopted internationally, organises this into four components, and later versions have added attention to the whole patient and the surrounding skin.

| Letter | Problem | Clinical signs | Interventions |
| --- | --- | --- | --- |
| T: Tissue | Non-viable or deficient tissue | Necrosis, slough, eschar | Debridement: surgical, sharp, autolytic, mechanical, enzymatic, larval |
| I: Infection or inflammation | High bacterial burden, biofilm, prolonged inflammation | Signs of local or spreading infection, stalled healing | Cleansing, debridement, topical antiseptics, systemic antibiotics for spreading infection |
| M: Moisture imbalance | Too wet or too dry | Maceration of edges, or desiccation and crusting | Absorbent dressings or NPWT for heavy exudate; hydrogels to rehydrate dry wounds; treat the cause of oedema |
| E: Edge of wound | Edge not advancing or undermined | Rolled edges, undermining, no epithelial advance | Re-debride edges, reassess cause, biopsy, consider grafting or advanced therapies |

**Biofilm** deserves a word. Most chronic wounds contain bacterial communities embedded in a protective matrix that resists antibiotics and host defences. Biofilm cannot be seen reliably with the naked eye, but should be suspected in any wound that is stalled despite good care. Regular cleansing and repeated debridement disrupt biofilm, and antiseptic dressings are used to delay its re-formation; antibiotics alone do not clear it.`,
      subsections: [
        {
          title: 'Methods of debridement',
          content: `| Method | How it works | Best used for | Cautions |
| --- | --- | --- | --- |
| Surgical (in theatre) | Excision of all dead and infected tissue back to bleeding tissue under anaesthesia | Extensive necrosis, necrotising infection, infected diabetic foot, wounds with exposed deep structures | Needs theatre and anaesthesia; may need to be repeated |
| Conservative sharp | Scalpel, scissors or curette at the bedside, removing loose dead tissue only | Slough and loose necrosis in chronic wounds | Requires training; stop at viable tissue; avoid in ischaemic limbs and bleeding disorders |
| Autolytic | Moist dressings (hydrogels, hydrocolloids, films) let the body's own enzymes liquefy slough | Small amounts of slough in non-infected wounds | Slow; can macerate edges; avoid in infected or ischaemic wounds |
| Mechanical | Wet-to-dry gauze, irrigation, monofilament debridement pads | Loose debris | Wet-to-dry gauze is painful and removes healthy tissue as well; largely abandoned in modern practice |
| Enzymatic | Applied proteolytic enzymes such as collagenase | Selected wounds where sharp debridement is not possible | Cost, availability, slow |
| Biological (larval) | Sterile medical-grade larvae digest dead tissue | Sloughy chronic wounds | Limited availability, patient acceptance |

**Stable dry eschar on an ischaemic foot or heel** should generally be left intact and kept dry until the blood supply has been assessed, because removing it creates an open wound that cannot heal. In contrast, eschar with surrounding infection, fluctuance or discharge must be removed.

In most Nigerian hospitals the practical options are surgical debridement in theatre and conservative sharp debridement at the bedside, supported by thorough cleansing. They are also the most effective.`,
        },
        {
          title: 'Topical antiseptics and antimicrobials',
          content: `Topical agents are used to reduce bacterial burden in wounds that are critically colonised or locally infected, and to suppress biofilm re-formation. Choose agents with acceptable tissue toxicity:

- **Povidone-iodine and cadexomer iodine:** broad spectrum, inexpensive and widely available. Use for limited periods; avoid large areas in pregnancy, breastfeeding, neonates and thyroid disease because of iodine absorption.
- **Silver dressings:** broad spectrum; reserve for infected wounds or those at high risk, and stop after about 2 weeks if there is no improvement.
- **Medical-grade honey:** antibacterial through osmotic effect, hydrogen peroxide and other factors, and debriding. Cochrane reviews suggest benefit in some wound types, particularly partial-thickness burns, with uncertain evidence for others. Use sterile medical-grade products where possible.
- **Polyhexanide (PHMB) and octenidine solutions and gels:** low toxicity, used for cleansing and biofilm management where available.
- **Dilute hypochlorite solutions:** used in some protocols; strong preparations (such as household bleach concentrations) damage tissue.
- **Topical antibiotics** (for example gentamicin, mupirocin or fusidic acid creams on open wounds) are generally discouraged for routine use because of resistance and sensitisation.

Spreading or systemic infection requires systemic antibiotics, guided by culture and the local antibiogram, together with source control.`,
        },
      ],
    },
    {
      title: 'Dressings: Principles and Selection',
      content: `A dressing is a tool, not a treatment in itself. Its jobs are to protect the wound, manage exudate, maintain a moist (not wet) environment, reduce bacterial burden where needed, avoid trauma on removal, and be acceptable to the patient. Winter's classic experiment in pigs (Nature, 1962) showed that superficial wounds kept moist under a film epithelialised faster than wounds left to form a dry scab, and moist wound healing has been the basis of modern dressing design since.

**The ideal dressing:**

- Maintains a moist interface without macerating the surrounding skin.
- Removes excess exudate and toxic components.
- Allows gaseous exchange and provides thermal insulation.
- Is impermeable to bacteria and free of particles and toxic contaminants.
- Can be removed without pain or damage to new tissue.
- Is affordable, available and needs changing as infrequently as safely possible.

No single dressing does all of this for every wound. The best dressing is the cheapest one that meets the wound's current needs, and the choice should change as the wound changes. Cochrane reviews of dressings for surgical wounds healing by primary intention have found no clear evidence that any particular dressing type reduces SSI compared with a simple dry dressing, so expensive products for closed incisions are rarely justified.`,
      subsections: [
        {
          title: 'Main dressing groups compared',
          content: `| Dressing type | Properties | Typical uses | Avoid or take care |
| --- | --- | --- | --- |
| Simple gauze and absorbent pads | Cheap, absorbent; adheres when dry | Secondary dressing, packing cavities (moistened), closed incisions | Dry gauze on an open wound sticks and causes pain and bleeding on removal |
| Low-adherent contact layers (paraffin gauze, silicone mesh) | Prevent sticking, allow exudate through | Grafts, superficial wounds, epithelialising wounds | Paraffin gauze can still adhere if left too long |
| Semipermeable films | Transparent, waterproof, bacteria-proof, allow vapour exchange | Closed incisions, cannula sites, secondary cover | Not for exudating wounds; can strip fragile skin |
| Hydrocolloids | Form a gel, promote autolysis, waterproof | Light to moderate exudate, sloughy or granulating wounds, pressure areas | Not for infected wounds; odour on removal is normal |
| Hydrogels | Donate moisture, rehydrate eschar and slough | Dry, sloughy or necrotic wounds | Macerate the periwound in wet wounds |
| Alginates | Derived from seaweed; absorb exudate forming a gel; some haemostatic effect | Moderate to heavy exudate, cavities, bleeding wounds | Dry wounds; must be irrigated out of cavities |
| Hydrofibres | Highly absorbent gelling fibres, lock in exudate | Heavy exudate, cavities | Dry wounds |
| Foams | Absorbent, cushioning, low-adherent | Moderate to heavy exudate, around drains, under compression | Dry wounds |
| Antimicrobial (iodine, silver, honey, PHMB) | Reduce bacterial burden | Locally infected or high-risk wounds, for limited periods | Prolonged routine use; iodine in pregnancy, neonates and thyroid disease |

Combine a **primary dressing** (in contact with the wound) with a **secondary dressing** to hold it and absorb excess exudate.`,
        },
        {
          title: 'Choosing a dressing step by step',
          content: `1. Treat the cause first: drain the abscess, debride the necrosis, revascularise the ischaemic limb, offload the pressure area, control oedema and blood sugar.
2. Describe the wound bed (black, yellow, red, pink) and its depth: a cavity needs a filler, a flat wound a contact layer.
3. Assess exudate: dry wounds need moisture (hydrogel, film); wet wounds need absorption (alginate, hydrofibre, foam, or NPWT).
4. Look for infection: if present, add an antimicrobial dressing and decide about systemic antibiotics.
5. Protect the periwound skin with a barrier film or cream if maceration or excoriation is present.
6. Choose the change frequency by the exudate and the dressing's capacity, not by routine; unnecessary changes cool the wound and disturb new tissue.
7. Reassess at every change and formally at least every 1–2 weeks; if the wound is not reducing in size, rethink the diagnosis and the plan rather than changing to yet another dressing.

**Cavity wounds** (for example after drainage of an abscess) are filled loosely, never packed tightly, with a moist ribbon gauze, alginate or hydrofibre, so that the wound heals from the base up and the skin does not bridge over a residual cavity.`,
        },
      ],
    },
    {
      title: 'Negative Pressure Wound Therapy',
      content: `Negative pressure wound therapy (NPWT) applies controlled subatmospheric pressure to a wound through a foam or gauze filler sealed under an adhesive film and connected to a vacuum source. It was popularised as vacuum-assisted closure by Argenta and Morykwas in 1997.

**Proposed mechanisms:**

- Removal of exudate and oedema fluid, reducing tissue pressure and improving local perfusion.
- Macrodeformation: drawing the wound edges together, reducing wound size.
- Microdeformation: mechanical strain on cells stimulating proliferation and granulation tissue formation.
- A sealed, moist, protected environment, and fewer dressing changes.

**Indications** include large open wounds after debridement, dehisced surgical wounds, open fractures as a bridge to definitive cover (after debridement), fasciotomy wounds, diabetic foot wounds after debridement, pressure injuries, fixation of skin grafts on irregular surfaces, and the open abdomen with specially designed systems. **Prophylactic closed-incision NPWT** on high-risk closed incisions (such as obese patients undergoing laparotomy or caesarean section) has been the subject of many trials, and WHO gives a conditional recommendation for its use in high-risk incisions where resources permit.

**Contraindications and cautions:**

- Untreated osteomyelitis, untreated infection or unexplored fistulae.
- Necrotic tissue with eschar that has not been debrided.
- Malignancy in the wound.
- Exposed blood vessels, anastomoses or organs, unless protected by an appropriate barrier layer, and active bleeding or a patient on anticoagulants without close supervision.
- Ischaemic wounds where perfusion is inadequate.

Cochrane reviews have found evidence for some outcomes in some wound types (for example graft take and certain surgical wounds) but the overall evidence remains of low to moderate certainty, and NPWT should never replace adequate debridement.`,
      subsections: [
        {
          title: 'Practical application and settings',
          content: `1. Debride the wound thoroughly and achieve haemostasis.
2. Protect any exposed vessels, tendon or bowel with a non-adherent contact layer.
3. Cut the foam (or moistened gauze) to fit the wound without overlapping onto the skin, and protect the periwound skin with a barrier film or film strips.
4. Seal with adhesive film extending 3–5 cm onto intact, dry skin, then make a small opening and attach the suction port or tubing.
5. Apply suction. A continuous negative pressure of about 125 mmHg below atmospheric is the conventional setting for foam, with lower pressures (about 50–80 mmHg) for gauze, painful wounds, grafts or fragile tissue. Manufacturers' and local protocols differ.
6. Check that the foam collapses and stays collapsed. A hissing sound or a re-expanding foam means a leak, which must be sealed.
7. Change the dressing every 48–72 hours, sooner if infected; never leave the dressing in place if the suction has been off for more than about 2 hours, because a sealed wound without suction becomes an occluded, undrained wound.
8. Monitor the canister for volume and bleeding; fresh blood in the tubing means stop and assess at once.`,
        },
        {
          title: 'Improvised NPWT in limited-resource settings',
          content: `Commercial NPWT units and consumables are expensive and often unavailable in Nigerian public hospitals. Improvised systems have been described in many low- and middle-income settings, including Nigeria, and are widely used:

- A wound filler of sterile gauze moistened with saline, or sterile foam where available.
- A perforated nasogastric tube or suction drain laid within the gauze and brought out through a sealed exit.
- An occlusive cover of adhesive film or, where film is unavailable, other adhesive drapes.
- Connection to wall suction or a portable suction machine at low, controlled pressure, sometimes intermittently when continuous suction is not possible.

These systems demand close nursing supervision, regular checks for leaks and loss of suction, and a clear plan for what to do if the power or suction fails. Pressure settings on wall suction can be imprecise, and excessive suction can cause pain, bleeding and tissue damage. Improvised NPWT is a valuable bridge to grafting or delayed closure when used by a team that understands its principles; it is not a substitute for debridement.`,
        },
      ],
    },
    {
      title: 'Preventing Surgical Site Infection',
      content: `Most SSIs are acquired in theatre from the patient's own skin or opened viscera, and most are preventable. Guidelines from WHO (2016, updated 2018), the CDC (2017) and NICE (NG125, 2019) agree on most measures. Prevention works best as a **bundle** applied to every patient by every member of the team, supported by surveillance and feedback of SSI rates.`,
      subsections: [
        {
          title: 'Before the operation',
          content: `- **Optimise the patient:** treat remote infections (urinary, chest, skin) before elective surgery; improve glycaemic control; correct malnutrition and anaemia where time allows; encourage stopping smoking.
- **Preoperative bathing:** patients should bathe or shower before surgery; plain soap is acceptable according to WHO, and some guidelines accept chlorhexidine soap.
- **Hair removal:** do not remove hair routinely. If it must be removed, use electric clippers on the day of surgery. **Never shave with a razor**, which causes micro-abrasions that become colonised and increases SSI.
- **Nasal decolonisation:** for known Staphylococcus aureus carriers undergoing cardiothoracic and orthopaedic surgery, nasal mupirocin with or without chlorhexidine body wash is recommended.
- **Mechanical bowel preparation:** for elective colorectal surgery, WHO recommends oral antibiotics combined with mechanical bowel preparation; mechanical preparation alone without oral antibiotics is not recommended. Practice and guidance vary between countries.
- **Do not stop necessary immunosuppressive drugs** solely to prevent SSI, but plan their perioperative management.
- **Keep hospital stay before surgery short,** because colonisation with hospital organisms rises with each day.`,
        },
        {
          title: 'Antibiotic prophylaxis: right drug, right time',
          content: `Prophylaxis is indicated for clean-contaminated and contaminated operations, and for clean operations that involve an implant or where infection would be catastrophic (for example joint replacement, vascular grafts, cardiac surgery). Dirty wounds need **treatment**, not prophylaxis. Prophylaxis does not replace good technique.

**Principles:**

- **Timing:** give the intravenous dose within 60 minutes before the skin incision (WHO advises within 120 minutes, taking the drug's half-life into account; vancomycin and fluoroquinolones need longer infusions and are started 60–120 minutes before). A dose given after the incision, or the night before, is far less effective.
- **Choice:** a narrow-spectrum agent that covers the expected organisms. Cefazolin is the standard first choice for most clean and clean-contaminated procedures, with metronidazole added when anaerobes are expected (colorectal surgery, appendicectomy, gynaecological surgery).
- **Dose:** cefazolin 2 g IV for adults (3 g for patients weighing 120 kg or more, as advised by the ASHP, IDSA, SIS and SHEA guideline); metronidazole 500 mg IV. Where cefazolin is unavailable, local alternatives such as cefuroxime 1.5 g IV are often used; follow the hospital policy and antibiogram.
- **Redosing:** repeat the dose if the operation lasts longer than about two half-lives of the drug (about 4 hours for cefazolin) or after major blood loss (more than about 1,500 mL in an adult).
- **Duration:** a single preoperative dose is sufficient for most procedures. WHO and CDC recommend **against** continuing prophylaxis after the end of the operation to prevent SSI, including in the presence of drains. Prolonged "prophylaxis" for 5–7 days increases cost, Clostridioides difficile infection and antimicrobial resistance without reducing SSI.
- **Penicillin allergy:** clarify the history, because many reported "allergies" are side effects such as nausea. Cefazolin can usually be given when the previous reaction was mild and not of the immediate type; for true immediate-type allergy (anaphylaxis, urticaria, bronchospasm) or severe delayed reactions, alternatives such as clindamycin or vancomycin (with gentamicin or another agent for Gram-negative cover where needed) are used, according to local policy.

In caesarean section, the prophylactic antibiotic is given before the skin incision rather than after cord clamping, as recommended by WHO and NICE, because it reduces maternal infection without harming the baby.`,
        },
        {
          title: 'In theatre',
          content: `- **Surgical hand preparation** with an antimicrobial soap or alcohol-based hand rub, following the recommended technique and contact time.
- **Skin preparation:** alcohol-based chlorhexidine solution is recommended by WHO and NICE in preference to aqueous povidone-iodine for most clean operations, provided it is allowed to dry fully to avoid fire risk with diathermy. Aqueous solutions are used on mucous membranes and near the eyes.
- **Asepsis and theatre discipline:** limit the number of people and door openings; maintain sterile fields; handle tissues gently; remove dead tissue; obliterate dead space without excess suture; achieve haemostasis.
- **Normothermia:** keep the patient warm, because hypothermia impairs neutrophil function and vasoconstriction reduces wound oxygen delivery.
- **Oxygenation:** WHO recommends a high inspired oxygen fraction (80%) during and after surgery under general anaesthesia with intubation; this recommendation is conditional and other guidelines and anaesthetists disagree, so practice varies.
- **Glycaemic control:** keep perioperative blood glucose under control in both diabetic and non-diabetic patients, avoiding hypoglycaemia.
- **Wound protection and closure:** wound edge protectors may reduce SSI in abdominal surgery. Triclosan-coated sutures are recommended by WHO and NICE to reduce SSI where available. Change gloves and instruments before closure after contaminated procedures. Irrigation of the incision with dilute povidone-iodine before closure is considered by WHO for clean and clean-contaminated wounds.
- **Leave contaminated and dirty skin wounds open** for delayed primary closure where appropriate.`,
        },
        {
          title: 'After the operation',
          content: `- Cover the closed incision with a simple sterile dressing. Leave it undisturbed for about 48 hours unless it is soaked, leaking or there are signs of infection.
- Use aseptic technique (or clean technique with sterile items, according to local policy) for all dressing changes, and wash hands before and after every contact.
- Patients may usually shower about 48 hours after surgery.
- Do not apply topical antimicrobial agents to wounds healing by primary intention to prevent SSI.
- Remove drains as soon as they have served their purpose.
- Educate patients and families on the signs of infection and whom to contact, especially after day-case surgery and early discharge, since many SSIs present after discharge.
- Conduct **SSI surveillance** with feedback to surgical teams; teams that measure their infection rates reduce them.`,
        },
      ],
    },
    {
      title: 'Recognising and Treating Surgical Site Infection',
      content: `SSI usually presents between the fourth and seventh postoperative days, although streptococcal and clostridial infections can present within 24–48 hours and implant infections may appear weeks or months later. Fever in the first 48 hours is rarely due to wound infection; when a wound is red, painful and discharging within a day of surgery, think of invasive group A streptococcal or clostridial infection and examine urgently.

**Typical presentation:** increasing wound pain, erythema and induration around the incision, warmth, swelling, serous then purulent discharge, fever and tachycardia. A swinging fever, prolonged ileus or a patient who "is not right" after abdominal surgery suggests an organ/space infection or anastomotic leak, not merely a wound infection.`,
      subsections: [
        {
          title: 'Management algorithm for SSI',
          content: `1. Assess the patient for sepsis (temperature, pulse, blood pressure, respiratory rate, mental state, urine output) and resuscitate if needed.
2. Inspect the whole wound after removing the dressing; mark the margin of any erythema.
3. If there is fluctuance or discharge, remove some or all of the skin sutures or staples over the affected area to allow drainage, and obtain pus or tissue for culture before antibiotics where possible.
4. Probe gently to check whether the fascia is intact. A defect in the fascia or a gush of serosanguinous fluid after laparotomy suggests deep infection or impending dehiscence and needs senior review.
5. Irrigate the opened wound, debride any dead tissue, and dress it with a loose moist filler; consider NPWT once it is clean.
6. Give systemic antibiotics if there is cellulitis spreading beyond the wound edge, systemic features, immunosuppression, diabetes, or an implant. Choose empirically by the operation and local resistance pattern, then adjust to culture results.
7. Look for and treat a deeper cause: image the abdomen or pelvis (ultrasound or CT) when organ/space infection is suspected, and drain it.
8. Once the wound is clean and granulating, consider secondary closure or allow healing by secondary intention.

Opening and draining the wound is the essential treatment of a superficial incisional SSI. Antibiotics alone, without drainage, rarely cure an established wound abscess.`,
        },
        {
          title: 'Necrotising soft tissue infection',
          content: `Necrotising fasciitis and related infections (including Fournier's gangrene of the perineum, which is seen regularly on Nigerian surgical wards) spread along fascial planes, cause vascular thrombosis and tissue death, and are rapidly fatal without surgery.

- Suspect it in any patient with pain out of proportion to the signs, systemic toxicity, skin changes (dusky, purple, blistered, anaesthetic) and crepitus, particularly with diabetes, HIV, alcohol misuse or recent surgery or injury.
- The LRINEC laboratory score has been proposed to support diagnosis but has poor sensitivity; a low score must never delay surgery when clinical suspicion is high.
- Imaging may show gas in tissues, but its absence does not exclude the diagnosis.

**Treatment:** urgent resuscitation, broad-spectrum intravenous antibiotics covering streptococci, staphylococci, Gram-negative organisms and anaerobes (commonly including clindamycin for its antitoxin effect), and immediate radical surgical debridement of all necrotic tissue, with planned re-look in theatre within 24–48 hours. Reconstruction follows once the infection is controlled. The only reliable way to confirm or exclude the diagnosis is surgical exploration: if you are worried, the patient should be in theatre.`,
        },
      ],
    },
    {
      title: 'Other Postoperative Wound Complications',
      content: `| Complication | Usual timing | Features | Management |
| --- | --- | --- | --- |
| Haematoma | First 24–48 hours | Swelling, pain, bruising, blood oozing from the wound | Small: observe; large or expanding: evacuate in theatre and secure haemostasis; neck haematoma after thyroid surgery is an airway emergency |
| Seroma | Days to weeks | Fluctuant painless swelling with clear straw-coloured fluid, common after mastectomy, axillary dissection and hernia repair | Aspirate under aseptic technique if symptomatic; recurrent seromas may need repeated aspiration or drainage |
| Superficial dehiscence | About days 5–10 | Skin edges part, fascia intact | Usually managed with dressings, healing by secondary intention or secondary suture |
| Fascial dehiscence (burst abdomen) | Classically about days 7–10 | Serosanguinous ("pink fluid") discharge, then bowel or omentum visible in the wound | Emergency: see below |
| Stitch sinus or granuloma | Weeks to months | Persistent discharging sinus, often with a visible suture | Remove the suture, often by exploration |
| Incisional hernia | Months to years | Bulge at the scar on coughing | Elective repair when the patient is optimised |
| Hypertrophic scar | Weeks to months | Raised, red scar confined to the original wound | Pressure, silicone, steroid injection; often improves with time |
| Keloid | Months | Scar extending beyond the original wound, commoner in people of African descent | Steroid injection, silicone, pressure; excision alone has a high recurrence rate |
| Marjolin ulcer | Years | Squamous cell carcinoma in a chronic scar or wound | Biopsy, wide excision |`,
      subsections: [
        {
          title: 'Managing a burst abdomen',
          content: `Fascial dehiscence after laparotomy is frightening for the patient and for the house officer who is called to see it. Risk factors are emergency surgery, malnutrition and hypoalbuminaemia, malignancy, jaundice, uraemia, steroids, obesity, chronic cough, abdominal distension, wound infection and poor closure technique (a suture length to wound length ratio below about 4:1, or sutures placed too close to the fascial edge).

**Immediate steps:**

1. Reassure the patient, lay them flat and give analgesia.
2. Cover the exposed bowel with large sterile swabs or towels soaked in warm saline; do not try to push the bowel back on the ward.
3. Insert or check an intravenous line, start fluids, and pass a nasogastric tube if there is distension or vomiting.
4. Inform the senior surgeon and the anaesthetist; the patient usually needs to return to theatre for resuturing of the abdominal wall with a mass closure technique, sometimes with tension sutures or temporary abdominal closure if the abdomen cannot be closed safely.
5. Look for and treat the underlying cause: intra-abdominal sepsis, anastomotic leak, distension, cough, malnutrition.

Prevention is better: careful mass closure with a slowly absorbable or non-absorbable monofilament suture, a suture length at least four times the wound length, small bites placed about 5–8 mm from the edge and about 5 mm apart in elective midline closure (the evidence for the small-bite technique comes mainly from the STITCH trial), and attention to nutrition and cough.`,
        },
      ],
    },
    {
      title: 'Special Groups and Patient Factors',
      content: `Some patients heal poorly, become infected more easily or need adjustments to standard care.`,
      subsections: [
        {
          title: 'Children',
          content: `- Children's wounds generally heal faster and with less infection, but they hypertrophy readily and are prone to keloids.
- Local anaesthetic doses must be calculated by weight; a toddler can be poisoned by the same volume that is safe in an adult.
- Distraction, topical anaesthetic gels (for example lidocaine, adrenaline and tetracaine preparations where available), tissue adhesive and absorbable sutures avoid many painful procedures and suture removals.
- Procedural sedation should be given only by someone trained in paediatric airway management with monitoring available.
- Always consider non-accidental injury when the history does not match the injury, the presentation is delayed or there are injuries of different ages.
- Check immunisation records for tetanus status.`,
        },
        {
          title: 'Older adults',
          content: `- Thin, fragile skin tears easily (skin tears), particularly on the shins and forearms and in patients on long-term steroids. Realign skin flaps with adhesive strips rather than sutures, and use silicone-based, low-adherent dressings.
- Slower healing, comorbidity, polypharmacy (anticoagulants, antiplatelets, steroids), poor nutrition and immobility increase complications.
- Pressure injury prevention (risk assessment, repositioning, pressure-redistributing surfaces, nutrition and continence care) is part of every surgical admission.
- Delirium may mask the symptoms of wound infection, so inspect the wound when an older patient becomes confused.`,
        },
        {
          title: 'Pregnancy and the caesarean wound',
          content: `- Caesarean section is one of the commonest operations in Nigeria, and caesarean wound infection is a frequent reason for readmission and prolonged stay.
- Risk factors include obesity, prolonged labour and ruptured membranes, chorioamnionitis, emergency surgery, anaemia, diabetes and poor aseptic practice.
- Prophylactic antibiotic is given before the skin incision. Chlorhexidine-alcohol skin preparation and subcuticular skin closure are reasonable choices, and prophylactic NPWT may be considered for high-risk obese women where available.
- In pregnancy and breastfeeding, avoid prolonged povidone-iodine on large wounds and choose antibiotics that are safe for the fetus and baby (penicillins and cephalosporins are generally safe; tetracyclines are avoided).
- Diagnostic imaging should prefer ultrasound.`,
        },
        {
          title: 'Diabetes, HIV and other medical conditions',
          content: `| Condition | Effect on wounds | Practical response |
| --- | --- | --- |
| Diabetes mellitus | Impaired neutrophil function, neuropathy, microvascular and macrovascular disease, infection, delayed healing | Tight but safe glycaemic control, foot examination, early debridement of infection, offloading, vascular assessment |
| HIV infection | Higher infection rates in advanced disease, delayed healing with low CD4 count | Test where indicated, coordinate antiretroviral therapy, optimise nutrition; most patients on effective treatment heal normally |
| Sickle cell disease | Chronic leg ulcers around the ankles, poor healing, painful crises | Avoid hypoxia, hypothermia and dehydration perioperatively; treat leg ulcers with careful wound care and compression where appropriate |
| Malnutrition | Reduced collagen synthesis, immune dysfunction, dehiscence | Screen, involve dietitians, enteral nutrition when possible, correct micronutrient deficits |
| Corticosteroids | Impaired inflammation and collagen synthesis | Do not stop abruptly; longer suture times; vitamin A has been used to counter steroid effects though evidence is limited |
| Smoking | Vasoconstriction, hypoxia, flap and wound necrosis | Advise cessation, ideally at least 4 weeks before elective surgery |
| Previous radiotherapy | Fibrosis, poor vascularity, breakdown | Expect poor healing; consider bringing in healthy tissue with a flap |
| Obesity | Dead space, poor perfusion of fat, moisture in skin folds | Careful closure, skin fold care, consider prophylactic NPWT in high-risk incisions |`,
        },
        {
          title: 'The wound that will not heal: think of the cause',
          content: `A house officer is often asked to "dress" a leg or foot ulcer that has been present for months. Before choosing a dressing, decide what kind of ulcer it is, because the cause, not the dressing, determines whether it heals.

| Type of ulcer | Typical site | Clinical clues | Key step in management |
| --- | --- | --- | --- |
| Venous | Gaiter area, above the medial malleolus | Shallow, moist, irregular edge; oedema, haemosiderin staining, varicose veins, lipodermatosclerosis | Exclude arterial disease, then graduated compression and elevation |
| Arterial (ischaemic) | Toes, heel, pressure points, lateral leg | Punched out, pale or necrotic base, painful at night, absent pulses, cold foot | Vascular assessment and revascularisation; keep dry eschar intact meanwhile |
| Neuropathic (diabetic) | Plantar surface under metatarsal heads, heel | Painless, callus rim, warm foot with bounding pulses unless there is also ischaemia | Offloading, debridement of callus, glycaemic control, treat infection and osteomyelitis |
| Pressure injury | Sacrum, heels, hips, occiput | Immobile patient, over a bony prominence | Repositioning, pressure-redistributing surface, nutrition, continence care |
| Sickle cell leg ulcer | Around the malleoli | Patient with sickle cell disease, very painful, slow to heal and prone to recur | Wound care, rest and elevation, haematology input, treat anaemia |
| Buruli ulcer | Limbs, often in children in endemic areas | Painless nodule or plaque becoming a large ulcer with deeply undermined edges | Confirm the diagnosis, combination antimycobacterial therapy under the national programme, surgery for selected cases |
| Malignant (including Marjolin ulcer) | Any site, often in an old scar or burn | Raised, rolled or everted edges, contact bleeding, enlarging despite good care | Biopsy the edge, then excision |

Mixed causes are common, particularly arterial and venous disease together, or neuropathy with ischaemia in a diabetic foot. Always feel the pulses and, where possible, measure the ankle–brachial pressure index before applying compression.`,
        },
      ],
    },
    {
      title: 'Wound Care Where Resources Are Limited',
      content: `Many hospitals in Nigeria and West Africa lack commercial dressings, NPWT machines, reliable sterile supplies and microbiology services. Wound care that follows principles, not products, still achieves good results.

**What matters most and costs least:**

- **Hand hygiene** with soap and water or alcohol-based rub before and after every wound contact. Locally produced alcohol-based hand rub (the WHO formulation) is cheap and effective.
- **Thorough cleaning and debridement** in theatre or at the bedside; this is more important than any dressing.
- **Clean drinking-quality water** for wound cleansing when sterile saline is short, and boiled-and-cooled water where tap water quality is uncertain.
- **Sterile gauze** moistened with saline, with paraffin gauze as a contact layer, can manage most wounds when changed appropriately.
- **Honey and sugar** have a long tradition in wound care in Africa; medical-grade honey is preferred, and unprocessed honey carries a theoretical risk of contamination including clostridial spores.
- **Improvised NPWT** (see above) can be used safely with good supervision.
- **Rational antibiotic use:** a single correctly timed prophylactic dose, culture-guided treatment of genuine infection, and avoidance of prolonged postoperative courses protect both patient and community from resistance.
- **Patient and family education** on keeping the wound clean, recognising infection, nutrition and the dangers of applying unsterile substances, which remain a common cause of wound contamination and tetanus.
- **Early skin grafting** of clean granulating wounds shortens admission and cost dramatically.
- **Organised dressing clinics** and clear wound charts allow continuity when doctors rotate.

**Safety in improvisation:** reused instruments must be properly decontaminated and sterilised; dressing packs must not be shared between patients; and staff must be protected against blood-borne viruses with gloves, safe sharps disposal and access to post-exposure prophylaxis.

**Prognosis.** Most acute surgical wounds heal without trouble. The outlook worsens with infection, poor nutrition, uncontrolled diabetes, ischaemia and delayed presentation. Chronic wounds have a high recurrence rate unless the underlying cause (venous hypertension, pressure, neuropathy, ischaemia) is corrected, and any chronic wound that changes character or fails to heal for months should be biopsied.`,
    },
  ],
  keyPoints: [
    'A wound heals when the patient is fit to heal it and the wound bed is clean, perfused and in moisture balance; dressings support healing but never replace debridement, drainage and correction of the patient\'s condition.',
    'Primary intention suits clean, tidy wounds; delayed primary closure after 3–5 days suits contaminated wounds; secondary intention suits infected, tissue-deficient and abscess wounds.',
    'The CDC wound classes (clean, clean-contaminated, contaminated, dirty) predict SSI risk and guide prophylaxis; dirty wounds need treatment, not prophylaxis.',
    'SSI is defined by depth (superficial incisional, deep incisional, organ/space) and occurs within 30 days of surgery, or 90 days for certain operations with implants.',
    'Assess every wound in the same structured way: site, size, depth, undermining, tissue percentages, exudate, odour, edges, periwound skin and signs of infection, with dated documentation.',
    'Irrigation with generous volumes of saline or clean drinking water, and removal of dead tissue and foreign bodies, are the most important steps in preventing infection of a traumatic wound.',
    'There is no fixed golden period for closure; the decision depends on contamination, tissue viability, site and delay, and when in doubt the wound is left open and reviewed.',
    'Every wound requires a documented decision on tetanus prophylaxis, and every animal bite requires a rabies risk assessment.',
    'The TIME framework (tissue, infection or inflammation, moisture, edge) organises wound bed preparation; stable dry eschar on an ischaemic limb is left alone until the blood supply is assessed.',
    'Give antibiotic prophylaxis within 60 minutes before incision, as a single dose for most operations, redosed for long operations or major blood loss, and not continued after the operation.',
    'Do not shave the operative site; if hair must be removed, clip it on the day of surgery. Use alcohol-based chlorhexidine skin preparation for most clean operations and let it dry.',
    'A superficial incisional SSI is treated by opening and draining the wound; antibiotics are added for spreading cellulitis, systemic features or high-risk patients.',
    'Pain out of proportion, dusky skin, crepitus and systemic toxicity suggest necrotising infection, which needs resuscitation, antibiotics and immediate radical debridement.',
  ],
  examTips: [
    'Be able to define and give examples of each CDC surgical wound class, and know the approximate traditionally quoted infection rates; examiners often ask you to classify a described operation.',
    'Learn the three intentions of healing and be able to justify choosing delayed primary closure for a specific wound, such as a contaminated machete wound presenting late.',
    'Know the maximum safe doses of lidocaine (3 mg/kg plain, 7 mg/kg with adrenaline) and bupivacaine (2 mg/kg), and be able to convert a percentage solution into milligrams per millilitre.',
    'Be able to list the evidence-based SSI prevention measures in preoperative, intraoperative and postoperative groups; this is a common short-answer question.',
    'In the viva, describe the immediate ward management of a burst abdomen in order, and list its risk factors under patient factors and technical factors.',
    'Know the tetanus prophylaxis table by immunisation status and wound type, and the definition of a tetanus-prone wound.',
    'Be ready to explain why skin grafts will not take on bare bone or tendon without periosteum or paratenon, and what is used instead.',
  ],
  clinicalPearls: [
    'New or increasing pain in a wound that had been settling is often the earliest sign of infection, before redness or discharge appear.',
    'Serosanguinous "pink fluid" soaking a laparotomy dressing around the end of the first week is a burst abdomen until proven otherwise; examine the fascia.',
    'If a wound is red and angry within 24 hours of surgery, think of group A streptococcal or clostridial infection, not ordinary SSI, and act urgently.',
    'Mark the edge of cellulitis with a pen and the time; the next doctor can then see within hours whether the antibiotic is working.',
    'A wound swab from an unclean, clinically uninfected wound grows colonisers; clean first, swab viable tissue, and swab only when the clinical picture suggests infection.',
    'Examine and document nerve and tendon function before injecting local anaesthetic; afterwards it cannot be done.',
    'A chronic wound with raised, rolled or irregular edges, or one arising in an old burn scar, should be biopsied to exclude squamous cell carcinoma.',
    'When a wound is not shrinking after 2 weeks of good care, change your thinking (diagnosis, perfusion, infection, offloading, nutrition), not just the dressing.',
  ],
  commonMistakes: [
    'Continuing "prophylactic" antibiotics for 5–7 days after a clean or clean-contaminated operation, which increases resistance and side effects without reducing SSI.',
    'Shaving the operative site the evening before surgery, which increases SSI; hair should be left or clipped on the day of surgery.',
    'Closing a heavily contaminated, crushed or late-presenting traumatic wound primarily under tension, inviting abscess, spreading infection or gas gangrene.',
    'Treating a fluctuant infected wound with antibiotics alone instead of removing sutures and draining the pus.',
    'Pouring hydrogen peroxide or strong antiseptics into open wounds, damaging the cells needed for healing.',
    'Packing cavity wounds tightly with dry gauze, which is painful, damages new tissue and blocks drainage.',
    'Forgetting tetanus prophylaxis or rabies risk assessment after a wound or animal bite.',
    'Debriding stable dry eschar on an ischaemic heel without first assessing the blood supply, creating an unhealable open wound.',
  ],
  references: [
    'World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: WHO; 2018.',
    'Berríos-Torres SI, Umscheid CA, Bratzler DW, et al. Centers for Disease Control and Prevention guideline for the prevention of surgical site infection, 2017. JAMA Surg. 2017;152(8):784–791.',
    'National Institute for Health and Care Excellence. Surgical site infections: prevention and treatment. NICE guideline NG125. London: NICE; 2019 (updated 2020).',
    'Bratzler DW, Dellinger EP, Olsen KM, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195–283.',
    'Allegranzi B, Bagheri Nejad S, Combescure C, et al. Burden of endemic health-care-associated infection in developing countries: systematic review and meta-analysis. Lancet. 2011;377(9761):228–241.',
    'GlobalSurg Collaborative. Surgical site infection after gastrointestinal surgery in high-income, middle-income, and low-income countries: a prospective, international, multicentre cohort study. Lancet Infect Dis. 2018;18(5):516–525.',
    'Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11(Suppl 1):S1–S28.',
    'Winter GD. Formation of the scab and the rate of epithelization of superficial wounds in the skin of the young domestic pig. Nature. 1962;193:293–294.',
    'Argenta LC, Morykwas MJ. Vacuum-assisted closure: a new method for wound control and treatment: clinical experience. Ann Plast Surg. 1997;38(6):563–576.',
    'Mangram AJ, Horan TC, Pearson ML, Silver LC, Jarvis WR. Guideline for prevention of surgical site infection, 1999. Infect Control Hosp Epidemiol. 1999;20(4):250–278.',
    'Fernandez R, Griffiths R. Water for wound cleansing. Cochrane Database Syst Rev. 2012;(2):CD003861.',
    'International Wound Infection Institute. Wound infection in clinical practice: principles of best practice. London: Wounds International; 2022.',
    'Deerenberg EB, Harlaar JJ, Steyerberg EW, et al. Small bites versus large bites for closure of abdominal midline incisions (STITCH): a double-blind, multicentre, randomised controlled trial. Lancet. 2015;386(10000):1254–1260.',
    'Williams NS, O’Connell PR, McCaskie AW, editors. Bailey and Love’s Short Practice of Surgery. 27th ed. Boca Raton: CRC Press; 2018.',
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: 'A 35-year-old man undergoes an elective open cholecystectomy for symptomatic gallstones. The gallbladder is removed intact without bile spillage. How should this wound be classified?',
      options: ['Clean', 'Contaminated', 'Clean-contaminated', 'Dirty-infected', 'Clean with implant'],
      correctAnswer: 2,
      explanation: 'Entering the biliary tract, a part of the alimentary tract, under controlled conditions without unusual contamination makes the wound clean-contaminated. Clean wounds do not enter the respiratory, alimentary, genital or urinary tracts. Contaminated would apply if there were gross spillage of infected bile or a major break in sterile technique. Dirty-infected requires established infection such as an empyema of the gallbladder with pus. No implant is involved, so "clean with implant" is not relevant.',
    },
    {
      id: 'q2',
      question: 'A 28-year-old farmer presents 14 hours after a machete injury to the forearm sustained in a field. The 8 cm wound has crushed, contused edges and is contaminated with soil. After irrigation and debridement in theatre, what is the most appropriate management of the wound?',
      options: ['Leave open with a moist dressing and plan delayed primary closure after review in 3–5 days', 'Close primarily with interrupted nylon sutures and give oral antibiotics', 'Close primarily over a suction drain', 'Apply a split-thickness skin graft immediately', 'Close with tissue adhesive and adhesive strips'],
      correctAnswer: 0,
      explanation: 'A late, soil-contaminated wound with crushed edges has a high infection risk. After debridement it should be left open and reviewed, with delayed primary closure once clean, usually after about 3–5 days. Primary closure, with or without a drain, traps bacteria in a closed space and risks abscess or gas gangrene; antibiotics do not make this safe. Immediate grafting is inappropriate on a contaminated, non-granulating bed. Tissue adhesive is only for small, clean, low-tension wounds.',
    },
    {
      id: 'q3',
      question: 'A house officer is about to repair a long scalp and forehead laceration in a 60 kg adult using 1% lidocaine with adrenaline 1:200,000. What is the maximum volume of this solution that may safely be given?',
      options: ['12 mL', '18 mL', '30 mL', '42 mL', '70 mL'],
      correctAnswer: 3,
      explanation: 'The maximum dose of lidocaine with adrenaline is 7 mg/kg, which is 420 mg for a 60 kg adult. A 1% solution contains 10 mg/mL, so 420 mg equals 42 mL. The figure of 18 mL corresponds to 3 mg/kg, the limit for plain lidocaine. Seventy millilitres would deliver 700 mg, well above the toxic threshold. Twelve and 30 mL are safe but are not the maximum. Doses should be reduced in frail or elderly patients.',
    },
    {
      id: 'q4',
      question: 'A 55-year-old woman is on the ninth day after an emergency midline laparotomy for perforated peptic ulcer. The nurse reports that her dressing has become soaked with copious pink, watery fluid over the last few hours. She is comfortable and her vital signs are normal. What is the most likely diagnosis?',
      options: ['Superficial incisional SSI', 'Impending or actual fascial dehiscence', 'Seroma', 'Leak from the ulcer repair with an enterocutaneous fistula', 'Reactionary haemorrhage'],
      correctAnswer: 1,
      explanation: 'A sudden discharge of serosanguinous ("pink") fluid from a laparotomy wound around the seventh to tenth day is the classic warning sign of fascial dehiscence (burst abdomen). The fascia should be examined and senior help called. Superficial SSI usually causes pain, erythema and pus. A seroma gives a contained, fluctuant swelling of clear fluid. A fistula discharges bowel content, not pink fluid. Reactionary haemorrhage occurs within 24 hours of surgery and produces frank blood.',
    },
    {
      id: 'q5',
      question: 'A 45-year-old man is booked for elective inguinal hernia repair with mesh. Which preoperative measure is most likely to reduce his risk of surgical site infection?',
      options: ['Shaving the groin with a razor the evening before surgery', 'Oral amoxicillin for 5 days before surgery', 'Admission 3 days before surgery for observation', 'Applying topical antibiotic ointment to the groin skin each night before surgery', 'Leaving the hair, or clipping it on the day of surgery if it must be removed'],
      correctAnswer: 4,
      explanation: 'Hair should not be removed routinely; when removal is needed, clipping on the day of surgery is recommended by WHO, CDC and NICE. Razor shaving, especially the night before, creates micro-abrasions that become colonised and increases SSI. Preoperative courses of oral antibiotics do not replace a correctly timed intravenous prophylactic dose. Longer preoperative hospital stay increases colonisation with hospital organisms. Topical antibiotics on intact skin are not part of SSI prevention.',
    },
    {
      id: 'q6',
      question: 'A 40-year-old woman is having an elective laparoscopic-converted-to-open right hemicolectomy. Cefazolin 2 g and metronidazole 500 mg were given intravenously 30 minutes before incision. The operation is now in its fifth hour, with an estimated blood loss of 600 mL. What is the correct action regarding prophylaxis?',
      options: ['No further dose is needed until the end of the operation', 'Give a repeat dose of cefazolin now', 'Switch to intravenous meropenem', 'Give a repeat dose only if blood loss exceeds 3 litres', 'Continue cefazolin 8-hourly for 5 days after surgery'],
      correctAnswer: 1,
      explanation: 'Cefazolin should be redosed when the operation lasts longer than about two half-lives of the drug, roughly 4 hours, or after major blood loss over about 1,500 mL. At five hours, a repeat dose is due. Waiting for blood loss of 3 litres misreads the threshold. Meropenem is an unnecessarily broad treatment agent, not a prophylactic choice. Continuing prophylaxis for 5 days after surgery does not reduce SSI and promotes resistance and Clostridioides difficile infection.',
    },
    {
      id: 'q7',
      question: 'A 30-year-old man has a 4 cm clean laceration on the palm from broken glass sustained 2 hours ago. He cannot flex the distal interphalangeal joint of his ring finger. Which step should be performed first, before infiltrating local anaesthetic?',
      options: ['Irrigation with 500 mL saline', 'Plain X-ray of the hand', 'Prophylactic oral antibiotics', 'Documentation of distal sensation, circulation and tendon function', 'Application of a tourniquet'],
      correctAnswer: 3,
      explanation: 'A full distal neurovascular and tendon examination must be documented before local anaesthetic is given, because anaesthesia abolishes sensation and makes a nerve injury impossible to assess or prove pre-existing. The loss of DIP flexion suggests flexor digitorum profundus injury, needing specialist repair. Irrigation is essential but follows assessment and anaesthesia. An X-ray may help exclude retained glass but is not the first step. Antibiotics are not routinely needed for clean lacerations, and a tourniquet is used during exploration.',
    },
    {
      id: 'q8',
      question: 'A 60-year-old man with diabetes has a 3 cm plantar ulcer under the first metatarsal head. A sterile probe passed into the ulcer touches hard, gritty bone. His foot pulses are palpable. What does this finding most strongly suggest?',
      options: ['Underlying osteomyelitis', 'Critical limb ischaemia', 'Charcot neuroarthropathy without infection', 'Superficial colonisation only', 'A retained foreign body'],
      correctAnswer: 0,
      explanation: 'A positive probe-to-bone test in a diabetic foot ulcer strongly suggests osteomyelitis and should prompt X-ray, bone sampling where possible, and surgical review. Palpable pulses make critical ischaemia unlikely. Charcot neuroarthropathy causes deformity and swelling of the midfoot rather than bone exposed in an ulcer. Superficial colonisation does not involve bone. A retained foreign body may be palpable, but hard gritty bone in the base of a neuropathic plantar ulcer is classic for osteomyelitis.',
    },
    {
      id: 'q9',
      question: 'A 25-year-old woman presents 4 hours after a dog bite to the cheek. The 2 cm wound is clean after thorough irrigation. The dog is a stray and cannot be observed. Apart from rabies post-exposure prophylaxis, what is the most appropriate management?',
      options: ['Leave the wound open to heal by secondary intention', 'Apply a split-thickness skin graft', 'Cauterise the wound with silver nitrate', 'Close the wound with tissue adhesive only, without irrigation', 'Close the wound primarily after meticulous cleaning, with antibiotic prophylaxis'],
      correctAnswer: 4,
      explanation: 'Facial dog bites have an excellent blood supply and a low infection rate after meticulous irrigation and debridement, so they are generally closed primarily for a better cosmetic result, with antibiotic prophylaxis such as co-amoxiclav. Limb dog bites are more often left open. Secondary intention on the face gives an unacceptable scar. Grafting is unnecessary for a closable wound. Cautery has no role. Closure without irrigation ignores the most important step in preventing infection.',
    },
    {
      id: 'q10',
      question: 'A 50-year-old woman develops a painful, red, swollen laparotomy wound on the sixth postoperative day. There is fluctuance at the lower end with a bead of pus between staples. She has a temperature of 37.9 °C and is otherwise well. What is the most important element of treatment?',
      options: ['Intravenous antibiotics for 7 days with staples left in place', 'Application of a silver dressing over the intact closure', 'Removal of staples over the area to drain the pus, with irrigation and dressing', 'CT scan of the abdomen before any intervention', 'Return to theatre for full wound reopening under general anaesthesia'],
      correctAnswer: 2,
      explanation: 'A superficial incisional SSI with a collection is treated by opening the wound over the affected area to drain pus, sending pus for culture, irrigating and dressing it. Antibiotics alone, with the closure left intact, rarely cure a wound abscess. A silver dressing over an undrained collection does nothing useful. CT is reserved for suspected organ/space infection, such as a prolonged ileus or swinging fever. Bedside drainage usually suffices; theatre is needed only for deep or extensive infection.',
    },
    {
      id: 'q11',
      question: 'Ten hours after an inguinal hernia repair, a 38-year-old man has severe pain in the wound, a temperature of 39.2 °C, a pulse of 125/min, and dusky, blistering skin around the incision extending onto the abdominal wall. What is the most appropriate next step?',
      options: ['Resuscitation, broad-spectrum intravenous antibiotics including clindamycin and urgent surgical exploration and debridement', 'Oral flucloxacillin and review in 24 hours', 'Ultrasound scan of the groin and observe', 'Remove two skin sutures and apply a moist dressing', 'Calculate the LRINEC score and operate only if it is 6 or more'],
      correctAnswer: 0,
      explanation: 'Very early, severe wound pain with high fever, tachycardia and dusky, blistering skin suggests necrotising soft tissue infection, often streptococcal or clostridial. This needs immediate resuscitation, broad-spectrum antibiotics with clindamycin for toxin suppression, and urgent radical debridement. Oral antibiotics and delayed review risk death. Imaging must not delay surgery. Removing a few sutures is inadequate. The LRINEC score has poor sensitivity, and a low score must never override strong clinical suspicion.',
    },
    {
      id: 'q12',
      question: 'A 42-year-old trader has a 6 cm laceration on the shin from a rusty metal sheet, sustained 10 hours ago, with soil in the wound. He grew up in a remote village, has no immunisation records and believes he has never received a tetanus vaccine. Besides thorough debridement, what tetanus prophylaxis is most appropriate?',
      options: ['No tetanus prophylaxis is needed', 'Human tetanus immunoglobulin only', 'Oral metronidazole only', 'A single dose of tetanus-containing vaccine only', 'Tetanus-containing vaccine now, human tetanus immunoglobulin at a different site, and completion of the primary course'],
      correctAnswer: 4,
      explanation: 'This is a tetanus-prone wound (delayed presentation, soil contamination, devitalised tissue) in a man with no reliable history of immunisation. He needs active immunisation now, passive protection with human tetanus immunoglobulin injected at a different site, and completion of the primary course. Giving nothing is unsafe. Immunoglobulin alone gives only temporary protection. Antibiotics do not replace immunisation and debridement. A single vaccine dose cannot produce protective immunity in time in a never-immunised patient.',
    },
    {
      id: 'q13',
      question: 'A 70-year-old man with peripheral arterial disease has a dry, black, stable eschar on his heel, with no surrounding erythema, fluctuance or discharge. His ankle–brachial pressure index is 0.4. What is the most appropriate immediate management of the eschar?',
      options: ['Sharp debridement of the eschar at the bedside', 'Apply a hydrogel to soften and remove the eschar', 'Keep the eschar dry and intact, offload the heel, and refer for vascular assessment', 'Apply negative pressure wound therapy', 'Surgical excision of the heel and skin grafting'],
      correctAnswer: 2,
      explanation: 'Stable dry eschar on an ischaemic heel acts as a natural cover and should be kept dry and intact, with pressure offloading, until the blood supply has been assessed and, if possible, improved. An index of 0.4 indicates severe ischaemia. Debriding it, sharply or with hydrogel, creates an open wound that cannot heal. NPWT is contraindicated in inadequately perfused wounds and on undebrided eschar. Grafting will fail on an ischaemic bed.',
    },
    {
      id: 'q14',
      question: 'A 48-year-old woman has a deep pressure injury over the sacrum after debridement. The wound is 8 × 6 cm, 3 cm deep, with clean granulation tissue and heavy exudate soaking dressings twice daily. Which primary dressing approach is most suitable?',
      options: ['Hydrogel applied twice daily', 'Transparent semipermeable film', 'Dry gauze packed tightly into the cavity', 'An absorbent cavity filler such as alginate or hydrofibre with a secondary pad, or NPWT if available', 'Hydrocolloid wafer changed weekly'],
      correctAnswer: 3,
      explanation: 'A deep, heavily exuding, clean granulating cavity needs a filler that absorbs exudate and keeps the bed moist, such as alginate or hydrofibre loosely filled with a secondary absorbent dressing; NPWT is an excellent option where available. Hydrogel donates moisture and would worsen maceration. A film cannot handle heavy exudate or fill a cavity. Tight dry gauze packing is painful and damages new tissue. Hydrocolloids suit light to moderate exudate on shallow wounds.',
    },
    {
      id: 'q15',
      question: 'A 33-year-old woman is having an elective caesarean section. According to WHO and NICE recommendations, when should the prophylactic antibiotic be given?',
      options: ['After clamping of the umbilical cord', 'Before the skin incision', 'At the end of the operation, before skin closure', 'For 5 days postoperatively, starting on return to the ward', 'Only if labour had begun before surgery'],
      correctAnswer: 1,
      explanation: 'WHO and NICE recommend giving prophylactic antibiotic before the skin incision for caesarean section, because this reduces maternal infection compared with giving it after cord clamping and has not been shown to harm the baby. Giving it after cord clamping was older practice. A dose at the end of the operation misses the moment of contamination. Postoperative courses do not reduce SSI further. Prophylaxis is recommended for all caesarean sections, whether elective or in labour.',
    },
    {
      id: 'q16',
      question: 'A 20-year-old student has a 3 cm clean laceration of the forehead from a fall 3 hours ago. After cleaning and repair with 6/0 non-absorbable sutures, when should the sutures be removed?',
      options: ['After 14 days', 'After 10–12 days', 'After 7–10 days', 'After 3–5 days', 'They should be left to dissolve'],
      correctAnswer: 3,
      explanation: 'The face has an excellent blood supply and heals quickly, so facial sutures are removed at about 3–5 days to avoid permanent suture marks; adhesive strips can support the wound afterwards. Seven to ten days suits the scalp, chest and upper limb, while 10–14 days suits the lower limb and areas over joints. Leaving non-absorbable sutures in place causes track marks and reactions; only absorbable sutures are left to dissolve.',
    },
    {
      id: 'q17',
      question: 'A 52-year-old man has a long-standing ulcer within an old burn scar on his leg. Over the past 3 months the ulcer has enlarged, bleeds easily and has developed raised, everted edges. What is the most important next investigation?',
      options: ['Wound swab for culture', 'Biopsy of the ulcer edge for histology', 'Ankle–brachial pressure index', 'Plain X-ray of the leg', 'Serum albumin'],
      correctAnswer: 1,
      explanation: 'A changing ulcer in an old burn scar with raised, everted edges and contact bleeding suggests a Marjolin ulcer, a squamous cell carcinoma arising in chronic scar. Biopsy of the edge, including the transition to normal skin, is essential before treatment. A swab only identifies colonising organisms and is not diagnostic. The ankle–brachial index assesses arterial supply, and X-ray may later look for bone involvement, but neither establishes the diagnosis. Albumin does not help here.',
    },
    {
      id: 'q18',
      question: 'A 65-year-old man has improvised negative pressure wound therapy on a debrided thigh wound, using saline-moistened gauze, a perforated nasogastric tube and adhesive film connected to wall suction. At the evening ward round the nurse reports that the suction unit was switched off during a power outage 4 hours ago and the gauze has re-expanded. What should be done?',
      options: ['Leave the dressing in place and restart suction when power returns', 'Increase the suction to the maximum setting to compensate', 'Instil povidone-iodine through the tubing and clamp it', 'Add another layer of film over the dressing', 'Remove the dressing, inspect and clean the wound, and apply a conventional moist dressing until suction is reliable'],
      correctAnswer: 4,
      explanation: 'A sealed NPWT dressing without functioning suction for more than about 2 hours becomes an occlusive, undrained dressing in which exudate and bacteria accumulate. It should be removed, the wound inspected and cleaned, and a conventional dressing applied until reliable suction can be restored. Simply restarting later leaves an undrained wound. Maximum suction risks pain, bleeding and tissue damage. Instilling antiseptic and clamping is not a recognised technique. Extra film does nothing to restore drainage.',
    },
    {
      id: 'q19',
      question: 'A house officer prepares the abdominal skin for an elective open umbilical hernia repair with mesh using alcohol-based chlorhexidine. What is the most important safety precaution before diathermy is used?',
      options: ['Allow the solution to dry completely and avoid pooling under the patient', 'Wipe the solution off with sterile water after 30 seconds', 'Apply a second coat immediately before incision', 'Cover the prepared skin with a dry towel to absorb excess', 'Use aqueous povidone-iodine instead whenever diathermy is planned'],
      correctAnswer: 0,
      explanation: 'Alcohol-based skin preparations are flammable. The solution must be allowed to dry completely and must not pool in the umbilicus, skin folds or under the patient before diathermy is used, to avoid theatre fires. Wiping it off removes the antiseptic effect. Applying another wet coat just before incision increases fire risk. A towel does not ensure drying under drapes. Alcohol-based chlorhexidine is preferred to aqueous povidone-iodine for most clean operations when used safely.',
    },
    {
      id: 'q20',
      question: 'A 58-year-old woman has an open wound on the leg with 60% yellow slough, little exudate, no signs of infection and a normal ankle–brachial pressure index. Sharp debridement is not available. Which approach is most likely to remove the slough?',
      options: ['Dry gauze changed four times daily', 'Silver dressing for 6 weeks', 'Autolytic debridement using a hydrogel under a film or secondary dressing', 'Systemic antibiotics for 2 weeks', 'Compression bandaging alone'],
      correctAnswer: 2,
      explanation: 'In a non-infected, well-perfused wound with slough and little exudate, a hydrogel under a film or suitable secondary dressing creates a moist environment in which the body\'s enzymes liquefy slough (autolytic debridement). Dry gauze is painful and non-selective. Silver dressings are for infected or high-risk wounds and should be reviewed after about 2 weeks. Antibiotics are not indicated without infection. Compression treats venous disease but does not by itself remove slough.',
    },
    {
      id: 'q21',
      question: 'A 35-year-old man with a 10 × 8 cm traumatic wound on the lower leg has exposed tibial bone stripped of periosteum in the centre of the defect, surrounded by healthy granulation tissue. What is the most appropriate method of definitive cover over the exposed bone?',
      options: ['Split-thickness skin graft directly over the bone', 'Full-thickness skin graft directly over the bone', 'Healing by secondary intention with paraffin gauze only', 'Allowing the wound to dry and form a scab', 'A local or regional flap to cover the bone'],
      correctAnswer: 4,
      explanation: 'Skin grafts need a vascular bed and will not take on bare cortical bone without periosteum. Exposed bone requires vascularised tissue, so a local or regional flap (or free flap where available) is needed, often with grafting of the surrounding granulating areas. Split- and full-thickness grafts will fail over bare bone. Prolonged secondary healing risks desiccation, infection and osteomyelitis of exposed bone. Allowing the wound to dry is contrary to moist wound healing.',
    },
    {
      id: 'q22',
      question: 'In a district hospital with no sterile saline available, a house officer needs to irrigate a fresh, minimally contaminated hand laceration in an adult. According to systematic review evidence, which irrigation fluid is acceptable?',
      options: ['Dilute household bleach', 'Hydrogen peroxide 3%', 'Clean drinking-quality tap water', 'Undiluted povidone-iodine 10%', 'Methylated spirit'],
      correctAnswer: 2,
      explanation: 'A Cochrane review found no evidence that cleaning acute wounds with drinking-quality tap water increases infection compared with sterile saline, so it is acceptable when saline is unavailable; boiled and cooled water can be used if tap water quality is doubtful. Hydrogen peroxide, strong povidone-iodine and household bleach are cytotoxic and harm healing tissue. Methylated spirit is painful and damages tissue. Antiseptics belong on intact surrounding skin, not poured into wounds.',
    },
    {
      id: 'q23',
      question: 'A 45-year-old woman, four days after an open hysterectomy, has a red, tender abdominal wound with erythema extending 5 cm from the incision, and a temperature of 38.4 °C. There is no fluctuance and no discharge. What is the most appropriate management?',
      options: ['Reassurance and review in one week', 'Systemic antibiotics, marking the margin of erythema, and close review for a collection', 'Immediate return to theatre for full wound reopening', 'Topical antibiotic cream to the wound', 'Removal of all skin sutures and packing of the wound'],
      correctAnswer: 1,
      explanation: 'Spreading cellulitis beyond 2 cm from the wound edge with fever indicates spreading infection, which needs systemic antibiotics, marking of the erythema margin to monitor response, and close review for a developing collection. Reassurance risks progression. Without fluctuance or discharge there is no pus to drain, so routine wound reopening is not yet needed. Topical antibiotics do not treat spreading cellulitis and promote resistance. Theatre is reserved for deep infection or suspected necrotising infection.',
    },
    {
      id: 'q24',
      question: 'A 62-year-old malnourished man with a chronic cough has a midline laparotomy for obstructing colon cancer. Which technical factor in abdominal wall closure most reduces his risk of fascial dehiscence?',
      options: ['Continuous mass closure with a suture length at least four times the wound length', 'Closing the fascia with interrupted catgut sutures', 'Closing the subcutaneous fat with multiple absorbable sutures', 'Placing fascial bites as far as possible from the wound edge', 'Inserting a subcutaneous drain'],
      correctAnswer: 0,
      explanation: 'Continuous mass closure with a slowly absorbable or non-absorbable monofilament suture, using a suture length to wound length ratio of at least 4:1, reduces dehiscence and incisional hernia; small bites close to the edge are supported by the STITCH trial. Catgut loses strength too quickly. Multiple sutures in fat add foreign material without adding strength. Very wide bites tend to cut through and cause tissue necrosis. Drains do not prevent fascial dehiscence.',
    },
    {
      id: 'q25',
      question: 'A 68-year-old woman has a skin tear on the forearm after bumping into a bed rail. A 4 cm viable flap of thin skin has been lifted. She takes long-term prednisolone. What is the best initial management?',
      options: ['Excise the flap and allow the wound to heal by secondary intention', 'Suture the flap with interrupted 3/0 nylon', 'Apply a hydrocolloid wafer and remove it the next day', 'Realign the flap over the wound and secure it with adhesive strips and a silicone low-adherent dressing', 'Apply an adhesive film directly over the flap'],
      correctAnswer: 3,
      explanation: 'Skin tears in fragile, steroid-thinned skin are best managed by cleaning, gently realigning the viable flap and securing it with adhesive strips, then covering with a silicone or other low-adherent dressing that can be removed without damage. Excising viable skin enlarges the defect. Sutures tear through fragile skin. Strongly adhesive hydrocolloids and films can strip the flap and surrounding skin on removal, causing further tears, and should be avoided on this type of wound.',
    },
  ],
};

export default article;
