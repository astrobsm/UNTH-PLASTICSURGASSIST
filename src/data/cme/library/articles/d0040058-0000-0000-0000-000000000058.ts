import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Surgical Wound Management: Healing, Closure and Complications`,

  overview: `Every operation and every injury ends with a wound, and the way that wound is assessed, closed, dressed and followed up decides much of what the patient remembers about the surgeon. A perfectly performed bowel anastomosis is forgotten if the laparotomy wound becomes infected, bursts on the eighth day or leaves a painful incisional hernia. A well-reduced fracture is a failure if the overlying laceration was closed over dead muscle and turns into gas gangrene. Wound management is therefore not a minor skill to be delegated to the most junior member of the team; it is applied biology, and it is examined at every level from the MBBS finals to the fellowship examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria.

This lecture deals with the surgical wound in its broad sense: the incision made in theatre, and the acute traumatic wound that the surgeon explores, debrides and closes. It begins with the biology of healing, because every practical decision (when to close, what suture to use, when to remove it, which dressing to apply, why a diabetic or a malnourished patient heals poorly) follows from the phases of haemostasis, inflammation, proliferation and remodelling. It then covers the classification of surgical wounds by contamination, the choice between primary, delayed primary and secondary closure, suture materials and techniques, the closure of the abdominal wall, dressings and negative pressure wound therapy, the prevention and treatment of surgical site infection, and the recognition and management of the major wound complications: haematoma, seroma, infection, dehiscence, burst abdomen, incisional hernia, and hypertrophic and keloid scars.

Nigerian practice brings particular emphases. Surgical site infection rates in low- and middle-income countries are substantially higher than in high-income settings, as the GlobalSurg collaborative showed for gastrointestinal surgery. Many patients present late, with contaminated or dirty wounds, anaemia, hypoalbuminaemia or uncontrolled diabetes. Tetanus remains a real risk in the unimmunised. Keloids are far commoner in people of African ancestry than in white populations and are a frequent reason for consultation. Negative pressure devices, modern dressings and biological products are often unavailable or paid for out of pocket. The principles taught here are therefore paired, throughout, with what can be done reliably with simple means: good debridement, sound judgement about when not to close, saline gauze used correctly, improvised negative pressure, and careful follow-up.

Neighbouring library articles deal in detail with chronic leg ulcers, burns, skin grafts and flaps, and surgical site infection as a topic in its own right; this lecture stays with the acute surgical wound and its management from incision to mature scar.`,

  learningObjectives: [
    `Describe the four phases of wound healing, the cells and mediators that drive each, and the time course of wound tensile strength`,
    `Classify surgical wounds by degree of contamination and use the classification to predict infection risk and to choose between primary, delayed primary and secondary closure`,
    `Select appropriate suture materials, needles and techniques for skin, fascia and deeper layers, and state the usual times for suture removal at different body sites`,
    `Apply evidence-based measures for the prevention of surgical site infection before, during and after operation, including antibiotic prophylaxis`,
    `Recognise and manage the early and late complications of surgical wounds, including haematoma, seroma, infection, dehiscence, burst abdomen and incisional hernia`,
    `Explain the principles of wound dressings and negative pressure wound therapy, and adapt them to resource-limited settings`,
    `Identify the local and systemic factors that impair healing and correct them before and after operation`,
    `Distinguish hypertrophic scars from keloids and plan their prevention and treatment, with particular attention to patients of African ancestry`,
  ],

  sections: [
    {
      title: `Definitions and burden of wound problems`,
      content: `A **wound** is a disruption of the normal anatomical structure and function of skin or other tissue. A **surgical wound** is one created deliberately by the surgeon, usually under aseptic conditions, while a **traumatic wound** is created by injury and is contaminated from the outset. Wounds are also described by their duration: an **acute wound** progresses through the normal sequence of healing in a predictable time, whereas a **chronic wound** fails to progress through that sequence, conventionally when it has not healed within about 6 weeks, and is usually held in a prolonged inflammatory state by an underlying cause such as ischaemia, venous hypertension, pressure, infection or malignancy.

- **Healing by primary intention**: the wound edges are brought together soon after injury or incision, so that only a thin line of granulation tissue is needed and the scar is narrow.
- **Healing by secondary intention**: the wound is left open and heals by granulation, contraction and epithelialisation from the edges.
- **Healing by tertiary intention (delayed primary closure)**: the wound is left open for several days to allow contamination and oedema to settle, then closed surgically.
- **Dehiscence**: partial or complete separation of the layers of a closed wound.
- **Surgical site infection (SSI)**: infection of the incision or of the organ or space operated on, within 30 days of operation; current CDC/NHSN surveillance definitions extend follow-up to 90 days for a defined list of procedures, most of which involve implants (for example joint prostheses, breast and cardiac surgery, hernia repair).`,
      subsections: [
        {
          title: `Why wound complications matter`,
          content: `Wound complications are the commonest complications of surgery. Surgical site infection is the most frequent healthcare-associated infection in low- and middle-income countries, and in the GlobalSurg prospective cohort of gastrointestinal surgery the incidence of SSI rose steeply from high-income to low-income countries, with a disproportionate share of resistant organisms in the poorer settings. Wound complications prolong admission, multiply costs, delay adjuvant chemotherapy, cause incisional hernias that need further operations, and occasionally kill through necrotising infection or sepsis.

Nigerian hospital series consistently report SSI as a leading postoperative complication, especially after emergency laparotomy for typhoid perforation, peritonitis and trauma, where the wound is contaminated or dirty from the start. Exact rates vary widely between units and definitions, so local surveillance data are more useful than quoted national figures, and every surgical department should audit its own wound infection rate.`,
        },
        {
          title: `The surgeon's responsibilities`,
          content: `The surgeon is responsible for the wound from the decision to operate until the scar has matured. That responsibility includes:

- Optimising the patient before elective operation (glucose, nutrition, anaemia, smoking, skin conditions).
- Choosing the incision with anatomy, function and cosmesis in mind.
- Handling tissue gently, securing haemostasis and avoiding dead space.
- Choosing the correct type of closure for the degree of contamination.
- Prescribing the right dressing and giving clear instructions for wound care and suture removal.
- Recognising complications early and treating them decisively.
- Counselling the patient about scarring, keloid risk and return to activity.`,
        },
      ],
    },
    {
      title: `Skin anatomy and the biology of healing`,
      content: `Wound healing is an orderly, overlapping sequence of cellular events. Understanding it explains why wounds behave as they do and when surgeons should intervene. The four classic phases are haemostasis, inflammation, proliferation and remodelling (maturation); some texts merge haemostasis into inflammation and describe three phases.

| Phase | Approximate timing | Key cells | Main events |
|---|---|---|---|
| Haemostasis | Minutes to hours | Platelets | Vasoconstriction, platelet plug, fibrin clot; release of PDGF and TGF-beta |
| Inflammation | Day 1 to about day 4–6 | Neutrophils, then macrophages | Vasodilatation, oedema, neutrophil killing of bacteria, macrophage debridement and growth factor release |
| Proliferation | About day 4 to week 3 | Fibroblasts, endothelial cells, keratinocytes | Granulation tissue, angiogenesis, type III collagen deposition, epithelialisation, contraction |
| Remodelling | Week 3 to 1–2 years | Fibroblasts, myofibroblasts | Type III replaced by type I collagen, cross-linking, scar flattens and pales, gains strength |

The timings are approximate and the phases overlap; a wound in an elderly, diabetic or malnourished patient will run more slowly.`,
      subsections: [
        {
          title: `Relevant skin anatomy`,
          content: `The skin has an outer epidermis of stratified squamous epithelium and a deeper dermis of collagen and elastin containing vessels, nerves and skin appendages (hair follicles, sweat and sebaceous glands). Beneath lies the subcutaneous fat and then the deep fascia.

- The **dermis** provides the strength of the skin and of a skin closure; sutures that do not grip the dermis hold poorly.
- **Skin appendages** contain epithelial cells that can resurface a partial-thickness wound, which is why superficial wounds and split-skin graft donor sites heal by epithelialisation without scarring of the full thickness.
- **Langer's lines** (lines of cleavage) and **relaxed skin tension lines** run perpendicular to the pull of underlying muscles. Incisions placed along them heal with narrower, less conspicuous scars.
- The **subcutaneous fat** has a poor blood supply and holds sutures badly; it is the layer in which seromas and wound infections usually develop.`,
        },
        {
          title: `Haemostasis and inflammation`,
          content: `Injury exposes subendothelial collagen. Platelets adhere, aggregate and degranulate, releasing platelet-derived growth factor (PDGF), transforming growth factor beta (TGF-beta) and other mediators. The coagulation cascade forms a fibrin mesh that seals the wound and acts as a scaffold for incoming cells.

Within hours, neutrophils migrate into the wound and kill bacteria by phagocytosis and oxidative burst. Their numbers peak at 24–48 hours. Macrophages arrive next and are the conductor of healing: they debride dead tissue, kill organisms, and secrete growth factors that recruit fibroblasts and stimulate angiogenesis. Experimental wounds can heal without neutrophils if they are not infected, but they heal poorly without macrophages. This is why corticosteroids, which blunt macrophage function, impair healing so markedly.

Clinically, the inflammatory phase is the period of redness, warmth, swelling and tenderness around a fresh wound. A degree of erythema close to the incision in the first few days is normal; spreading erythema, increasing pain and discharge after the third or fourth postoperative day suggest infection.`,
        },
        {
          title: `Proliferation`,
          content: `Fibroblasts migrate into the wound from about the third day and lay down a provisional matrix of type III collagen, fibronectin and glycosaminoglycans. New capillaries sprout into this matrix (angiogenesis, driven by vascular endothelial growth factor and hypoxia), giving the red, granular, easily bleeding appearance of **granulation tissue**.

- **Collagen synthesis** requires hydroxylation of proline and lysine residues, a step that needs vitamin C, oxygen and iron as cofactors. Scurvy and severe hypoxia therefore halt the formation of stable collagen.
- **Epithelialisation** begins within hours: keratinocytes at the wound edge flatten and migrate across the moist surface. A sutured incision is sealed by epithelium within about 24–48 hours, which is why most clean incisions can be left uncovered or allowed to get wet after 48 hours.
- **Contraction** is the centripetal movement of the wound edges brought about by myofibroblasts. It greatly reduces the area of an open wound but, across joints or around orifices, it can cause disabling contractures.`,
        },
        {
          title: `Remodelling and tensile strength`,
          content: `During remodelling, the disorganised type III collagen is gradually replaced by type I collagen, which is cross-linked and aligned along lines of stress. Matrix metalloproteinases break down excess collagen while new collagen is laid down, so collagen content plateaus while strength continues to rise. Vascularity falls and the scar changes from red and raised to pale and flat over 12–18 months.

The tensile strength of a healing wound follows a predictable curve:

- In the first week the wound depends almost entirely on the sutures; its own strength is minimal.
- By about 3 weeks the wound has roughly 20% of the strength of unwounded skin.
- By about 3 months it has roughly 70–80%, and this is close to the maximum.
- A scar never regains the full strength of normal skin; the commonly quoted maximum is about 80%.

These figures explain why fascia must be closed with a slowly absorbable or non-absorbable suture, why heavy lifting is discouraged for some weeks after laparotomy, and why sutures removed too early leave a wound that can gape.`,
        },
        {
          title: `Factors that impair healing: overview`,
          content: `Most failures of wound healing have an identifiable cause, and most of those causes are correctable. It is useful to separate local factors (in the wound) from systemic factors (in the patient).

| Local factors | Systemic factors |
|---|---|
| Poor blood supply or ischaemia | Diabetes mellitus |
| Infection and high bacterial load | Malnutrition and hypoalbuminaemia |
| Foreign body, dead tissue, haematoma | Anaemia and hypovolaemia |
| Excess tension on the wound edges | Corticosteroids and immunosuppressants |
| Previous irradiation | Cytotoxic chemotherapy |
| Oedema and venous congestion | Smoking |
| Poor surgical technique and dead space | Jaundice, uraemia, advanced cancer |
| Repeated trauma or movement | HIV infection with low CD4 count, old age |`,
        },
        {
          title: `Local factors`,
          content: `**Oxygen and perfusion** are the most important local determinants. Fibroblasts need oxygen to hydroxylate collagen and neutrophils need it for oxidative killing. Wound oxygen is reduced by peripheral arterial disease, hypovolaemia, hypothermia, vasoconstriction from pain or cold, tight dressings and sutures tied too tightly, which strangulate the wound edge.

**Infection** prolongs inflammation, degrades collagen and increases tension within the wound. A bacterial load above roughly 10 to the power 5 organisms per gram of tissue was shown in classic studies to predict failure of closure or graft take, with the notable exception of beta-haemolytic streptococci, which can destroy a graft or wound at much lower counts.

**Foreign bodies and necrotic tissue** (dirt, glass, devitalised muscle, excessive suture material, unnecessary diathermy char) provide a haven for bacteria that the immune system cannot clear. Thorough debridement is the single most effective step in preventing infection of a traumatic wound.

**Tension** across the closure reduces blood flow in the wound edges and widens the scar. It is avoided by undermining, by layered closure, by choosing incision lines that respect skin tension lines, and by reconstructive techniques (grafts and flaps) when tissue is genuinely lacking.

**Irradiated tissue** is fibrotic, hypovascular and hypocellular; incisions through previously irradiated fields heal slowly and break down easily.`,
        },
        {
          title: `Systemic factors`,
          content: `**Diabetes** impairs neutrophil function, microvascular perfusion and collagen synthesis. Hyperglycaemia around the time of surgery is associated with higher SSI rates, so blood glucose should be controlled before and after operation; many guidelines aim for a perioperative glucose below about 10–11 mmol/L.

**Malnutrition** is common in Nigerian surgical patients presenting late with cancer, chronic sepsis or intestinal obstruction. Protein deficiency prolongs inflammation and reduces collagen synthesis; a serum albumin below about 30 g/L is a marker of risk, though it also reflects inflammation. **Vitamin C** is needed for collagen hydroxylation, **zinc** is a cofactor for many enzymes of repair, and **vitamin A** can partly reverse the inhibitory effect of corticosteroids on healing. Routine supplementation in well-nourished patients has not been shown to help, but deficiency should be corrected.

**Corticosteroids** inhibit macrophage function, fibroblast proliferation and wound contraction, especially when started before or around the time of injury. **Cytotoxic chemotherapy** and **antiangiogenic agents** (for example bevacizumab) interfere with cell proliferation and angiogenesis, and elective surgery is usually timed to avoid their peak effect.

**Smoking** causes vasoconstriction through nicotine, reduces oxygen delivery through carbon monoxide and impairs neutrophil function. Stopping smoking at least 4 weeks before elective surgery reduces wound complications.

**Anaemia** matters mainly when it is accompanied by hypovolaemia, which reduces tissue perfusion; a normovolaemic patient tolerates moderate anaemia surprisingly well. **Jaundice** and **uraemia** both impair healing and increase the risk of dehiscence. Older patients heal more slowly but reliably when other factors are corrected.`,
        },
      ],
    },
    {
      title: `Classification of surgical wounds`,
      content: `The traditional classification of surgical wounds by degree of contamination, adopted by the US Centers for Disease Control and Prevention, remains the most widely used way of predicting the risk of SSI and guiding the choice of prophylactic antibiotics and closure.

| Class | Description | Examples | Approximate SSI risk without prophylaxis |
|---|---|---|---|
| I Clean | Non-traumatic, uninfected; no inflammation; respiratory, alimentary, genital and urinary tracts not entered | Hernia repair, thyroidectomy, breast surgery | Under 2% |
| II Clean-contaminated | A hollow viscus entered under controlled conditions without unusual contamination | Elective cholecystectomy, elective colectomy with prepared bowel, hysterectomy | About 5–10% |
| III Contaminated | Open, fresh accidental wounds; major breaks in sterile technique; gross spillage from the gut; acute non-purulent inflammation | Open fracture under 4 hours old, enterotomy with spillage, inflamed appendix | About 10–20% |
| IV Dirty-infected | Old traumatic wounds with devitalised tissue; existing clinical infection or perforated viscera | Perforated appendix with pus, faecal peritonitis, abscess drainage | About 20–40% or more |

Quoted rates vary between studies and settings and should be taken as orders of magnitude, not fixed targets.`,
      subsections: [
        {
          title: `Other measures of SSI risk`,
          content: `Contamination class alone ignores the patient and the length of operation. The **NNIS risk index** (from the US National Nosocomial Infections Surveillance system) adds one point for each of:

- An American Society of Anesthesiologists (ASA) score of 3 or more.
- A contaminated or dirty-infected wound.
- An operation lasting longer than the 75th percentile duration for that procedure.

The score ranges from 0 to 3, and SSI risk rises with each point. It is used mainly in surveillance and audit, so that units performing more complex surgery on sicker patients are compared fairly.`,
        },
        {
          title: `Classifying traumatic wounds`,
          content: `Traumatic wounds are described by mechanism and appearance, because these guide management:

| Type | Mechanism | Features | Management emphasis |
|---|---|---|---|
| Incised wound | Sharp edge | Clean, straight edges; deep structures may be divided | Explore for tendon, nerve and vessel injury; primary closure |
| Laceration | Blunt force tearing tissue | Ragged, bruised edges; tissue bridges in depth | Debride bruised edges; often primary closure |
| Abrasion | Tangential friction | Loss of epidermis, embedded dirt | Scrub out dirt early to prevent traumatic tattooing |
| Puncture wound | Narrow penetrating object | Small entry, unknown depth, high infection risk | Explore if indicated; usually left open; tetanus cover |
| Crush and degloving | High energy, shearing | Devitalised skin and muscle, hidden extent | Serial debridement; delayed closure or reconstruction |
| Bite | Human or animal teeth | Heavily contaminated, puncture plus tearing | Irrigate and debride; usually leave open; antibiotics; rabies and tetanus |
| Gunshot or blast | Projectile energy and cavitation | Damage far beyond the visible track | Debride devitalised tissue; leave open; delayed closure |`,
        },
      ],
    },
    {
      title: `Assessment and initial care of the acute wound`,
      content: `Whether the wound is a fresh laceration in the emergency room or a breaking-down laparotomy wound on the ward, assessment follows the same logic: treat the patient first, then the wound.

1. Resuscitate according to ATLS principles; a dramatic wound must not distract from airway, breathing or circulation problems.
2. Control haemorrhage by direct pressure and elevation; avoid blind clamping in a wound, which damages nerves.
3. Take a history: mechanism, time since injury, contamination, hand dominance and occupation for hand injuries, tetanus immunisation status, comorbidities and drugs.
4. Examine the wound and, crucially, the structures beyond it: distal pulses, capillary refill, sensation and motor function, tendon function against resistance.
5. Decide whether the wound can be managed under local anaesthesia in the emergency room or needs theatre.
6. Image where needed: plain X-ray for glass, metal or underlying fracture; ultrasound for some foreign bodies such as wood.
7. Clean, debride and decide on closure; give tetanus prophylaxis and antibiotics when indicated.`,
      subsections: [
        {
          title: `Local anaesthesia for wound care`,
          content: `Most minor wounds are repaired under local infiltration or regional block.

- **Lidocaine (lignocaine)** is the standard agent. The commonly quoted maximum dose in UK and Nigerian teaching is 3 mg/kg without adrenaline and 7 mg/kg with adrenaline (many North American references allow 4.5 mg/kg plain; use the lower figure and your local formulary). One per cent lidocaine contains 10 mg/mL, so a 70 kg adult may receive up to about 21 mL of plain 1% solution.
- **Bupivacaine** lasts longer; the commonly quoted maximum is 2 mg/kg (with or without adrenaline in many references).
- Adrenaline reduces bleeding and prolongs the block. It has traditionally been avoided in digits and the penis, although evidence now supports its safety in digital blocks in healthy patients; follow local practice.
- Infiltrating slowly through the wound edge (rather than through intact skin), using a fine needle and warmed or buffered solution reduces pain.
- Watch for signs of toxicity: circumoral tingling, tinnitus, confusion, seizures and arrhythmias. Intravenous lipid emulsion is the specific treatment for severe local anaesthetic toxicity.`,
        },
        {
          title: `Cleaning and irrigation`,
          content: `Irrigation reduces bacterial load and removes debris; it is the most important cleaning step.

- Use large volumes of clean fluid. Sterile normal saline is standard, but trials have found **clean drinking-quality tap water** to be as effective as saline for cleaning simple acute lacerations, which is useful where saline is scarce.
- Moderate pressure (for example from a 20–50 mL syringe with a wide-bore cannula) is more effective than simply pouring fluid over the wound.
- Avoid putting strong antiseptics such as concentrated povidone-iodine, hydrogen peroxide or hypochlorite repeatedly into open wounds, because they are toxic to fibroblasts and keratinocytes; they are best used on intact surrounding skin.
- Shaving is unnecessary; if hair interferes, clip it. Eyebrows should never be shaved because they may not regrow and are a vital landmark for alignment.`,
        },
        {
          title: `Debridement`,
          content: `**Debridement** is the removal of dead, devitalised or contaminated tissue and foreign material until healthy, bleeding tissue remains. In traumatic wounds it is more important than antibiotics.

- Skin: excise ragged, crushed edges conservatively, especially on the face and hands where every millimetre matters.
- Fat: excise contaminated or devitalised fat freely; it has little function.
- Muscle: excise muscle that fails the "4 Cs" test of viability: colour, consistency, contractility and capillary bleeding.
- Bone fragments without soft tissue attachment in open fractures are usually removed, except large articular fragments.
- Nerves, major vessels and tendons are preserved and repaired or marked for later repair.

Debridement may need to be repeated every 24–72 hours in crush, blast and high-energy wounds until the wound is clean; this is the principle of the **second look**.`,
        },
        {
          title: `Wounds at special sites`,
          content: `Some sites carry particular functional or cosmetic risks, and the repair must respect their anatomy.

| Site | Key points in repair |
|---|---|
| Lip | Place the first suture exactly at the vermilion border (white roll); a 1 mm step is visible at conversational distance. Repair muscle (orbicularis oris), then mucosa and skin |
| Eyelid | Check for canalicular injury in medial wounds and for globe injury; full-thickness lid lacerations and lid margin injuries need an ophthalmic or plastic surgeon |
| Ear | Cover exposed cartilage; drain a pinna haematoma promptly and apply a bolster to prevent cauliflower ear |
| Scalp | Bleeds briskly; close the galea when it is lacerated to control bleeding; staples or sutures are both acceptable |
| Hand | Test every tendon and digital nerve before anaesthesia; a laceration over a metacarpophalangeal joint is a fight bite until proved otherwise |
| Face generally | Fresh wounds close well even when presented late; debride sparingly; never shave the eyebrow; remove sutures early |
| Pretibial area | Thin, poorly perfused skin over bone; avoid tension; adhesive strips, elevation and early grafting for non-viable flaps |

In all of these, an inexperienced repair that leaves a step, a notch or a contracture is far harder to correct later than it would have been to refer at the start.`,
        },
      ],
    },
    {
      title: `Choosing the method of closure`,
      content: `The choice of closure depends on the contamination of the wound, the time since injury, the blood supply of the tissues, and how much tissue is missing. The aim is the simplest method that will give a reliable, well-healed wound; the **reconstructive ladder** (secondary intention, direct closure, skin graft, local flap, regional flap, free flap) offers progressively more complex options, and many surgeons now prefer to think of a **reconstructive elevator**, choosing directly the rung that gives the best result.

| Closure | When to use | Advantages | Disadvantages |
|---|---|---|---|
| Primary closure | Clean and most clean-contaminated wounds; fresh traumatic wounds that can be fully cleaned | Fastest healing, best scar | Infection trapped under closed skin if contamination underestimated |
| Delayed primary closure | Contaminated and dirty wounds; wounds over 12–24 hours old on the trunk or limbs; bites, gunshot wounds | Lower infection rate; still a linear scar | Requires second procedure; wound care meanwhile |
| Secondary intention | Infected wounds, abscess cavities, pilonidal and perianal wounds, small wounds in concave areas | Simple; no risk of closed-space infection | Slow; wider scar; contraction may deform |
| Skin graft or flap | Tissue loss too large for direct closure; exposed tendon, bone or vessels need flap | Restores cover | Donor site; technical expertise |`,
      subsections: [
        {
          title: `Primary closure and the golden period`,
          content: `A clean wound can be closed primarily at any time during an operation. For traumatic wounds, the old teaching of a fixed "golden period" of 6 hours after which wounds should not be sutured has been relaxed. Wounds of the face and scalp, which have a rich blood supply, can often be closed safely up to 24 hours or more after injury once properly cleaned. Wounds of the limbs and trunk, crush wounds and wounds in diabetics or immunosuppressed patients are less forgiving and, if delayed or heavily contaminated, are better managed by delayed primary closure.

The decision is clinical: a fresh, clean, well-perfused wound with all dead tissue removed can be closed; a wound that is dirty, crushed, old, or in compromised tissue should be left open.`,
        },
        {
          title: `Delayed primary closure`,
          content: `In **delayed primary closure** (tertiary intention) the wound is debrided and irrigated, the deep layers may be closed, and the skin and subcutaneous tissue are left open and packed or covered. The wound is inspected at about 3–5 days. If it is clean, without cellulitis or pus, and the granulation is healthy, the skin is closed with sutures or adhesive strips. If it is not, it is left to heal by secondary intention or closed later.

The rationale is that by the fourth or fifth day the wound has developed its own capillary network and neutrophil defences, so closure no longer traps a growing bacterial inoculum. Delayed primary closure is the standard for contaminated war wounds, gunshot wounds, most dog and human bites of the limbs, and the skin of dirty laparotomy wounds, such as those made for perforated typhoid ileitis or faecal peritonitis. Meta-analyses of contaminated abdominal wounds suggest reduced SSI with delayed closure, although the evidence is not uniform and some surgeons close such wounds loosely with interrupted sutures.`,
        },
        {
          title: `Healing by secondary intention`,
          content: `Leaving a wound to heal from its base is appropriate after drainage of an abscess, for infected wounds that have been opened, after excision of pilonidal sinus by the open technique, for perianal wounds, and for small superficial wounds in concave areas (the medial canthus, the nasolabial fold) where contraction gives good cosmesis.

The wound should be kept clean and moist, dead tissue removed, and infection controlled. Healing time depends on size and site; a large open wound may take many weeks. Wounds that stall should prompt a search for a cause: residual foreign body or suture sinus, ischaemia, malignancy (a Marjolin ulcer in a long-standing scar), osteomyelitis, or a fistula.`,
        },
      ],
    },
    {
      title: `Suture materials, needles and techniques`,
      content: `Sutures hold the wound edges together until the wound has gained enough strength of its own. The ideal suture is strong, handles and knots easily, provokes little tissue reaction, resists infection and is absorbed when no longer needed. No single material meets all these criteria, so the choice depends on the tissue and the purpose.

| Material | Type | Structure | Approximate strength retention and absorption | Typical uses |
|---|---|---|---|---|
| Plain and chromic catgut | Absorbable, natural | Twisted | Rapidly lost; marked inflammatory reaction (no longer used in many countries) | Historically mucosa and ligatures |
| Polyglactin 910 (Vicryl) | Absorbable, synthetic | Braided | About 50% at 3 weeks; absorbed by about 2–3 months | Subcutaneous tissue, bowel, ligatures |
| Rapid polyglactin (Vicryl Rapide) | Absorbable, synthetic | Braided | Lost in about 10–14 days | Skin in children, mucosa |
| Poliglecaprone 25 (Monocryl) | Absorbable, synthetic | Monofilament | Lost in about 3 weeks; absorbed by about 3–4 months | Subcuticular skin closure |
| Polydioxanone (PDS) | Absorbable, synthetic | Monofilament | Retains strength for about 6 weeks; absorbed by about 6 months | Abdominal fascia, paediatric tissue |
| Nylon (Ethilon) | Non-absorbable | Monofilament | Gradual loss over years | Skin, tendon repair core |
| Polypropylene (Prolene) | Non-absorbable | Monofilament | Permanent | Vascular anastomosis, hernia mesh fixation, fascia |
| Silk | Non-absorbable (slowly degraded) | Braided | Loses strength over about a year; high tissue reaction | Securing drains, ties; avoid in infected fields |
| Stainless steel wire | Non-absorbable | Monofilament or twisted | Permanent | Sternotomy closure, bone |

Exact absorption times vary with manufacturer, suture size and tissue, so treat these as guides.`,
      subsections: [
        {
          title: `Monofilament versus braided`,
          content: `Braided sutures handle well and hold knots securely, but their interstices harbour bacteria, which makes them less suitable in contaminated wounds; persistent infection around a braided non-absorbable suture (classically silk) produces a chronic **suture sinus** that heals only when the suture is removed. Monofilament sutures pass smoothly through tissue and resist infection, but have more memory, need more throws per knot and can be damaged by instruments. Triclosan-coated sutures have been shown in meta-analyses to reduce SSI and are recommended by the WHO for all types of surgery where available.

Suture size is described by the USP system: the more zeros, the finer the suture. As a guide, 5/0 or 6/0 is used on the face, 4/0 on the hands and neck, 3/0 on the trunk and limbs. For abdominal fascia, large-bite mass closure traditionally uses looped 1 or 0 polydioxanone, whereas the small bites technique of the STITCH trial used a single-strand 2/0 polydioxanone on a small (about 31 mm) needle.`,
        },
        {
          title: `Needles`,
          content: `- **Cutting needles** have a sharp edge on the inner (concave) curve and are used for skin.
- **Reverse cutting needles** have the cutting edge on the outer curve; they are less likely to cut out through the tissue edge and are favoured for skin and tough tissue.
- **Round-bodied (taper) needles** separate rather than cut tissue and are used for bowel, vessels and other soft tissues where a leak through the needle track must be avoided.
- **Blunt-tipped needles** are used for closing abdominal fascia and liver to reduce needlestick injury to the surgeon.`,
        },
        {
          title: `Skin closure techniques`,
          content: `- **Simple interrupted sutures** are versatile and allow individual sutures to be removed to drain a collection. They should evert the skin edges slightly; inverted edges heal with a depressed scar.
- **Vertical mattress sutures** evert edges reliably and are useful where skin tends to invert, such as lax skin of the elderly or the palm.
- **Horizontal mattress sutures** spread tension and help haemostasis, but can compromise edge perfusion if tied tightly.
- **Continuous subcuticular sutures** with an absorbable monofilament avoid cross-hatch marks and the need for removal; they give the best cosmetic result on the trunk and face when the wound is clean.
- **Skin staples** are fast and resistant to infection; they are useful for long incisions and the scalp, but give a slightly poorer cosmetic result in some sites. A Cochrane review comparing sutures and staples after caesarean section favoured sutures for wound separation.
- **Adhesive strips and tissue adhesives** (cyanoacrylate) suit small, low-tension lacerations, particularly in children, and avoid the need for removal.

The cardinal rule is approximation, not strangulation: sutures should be tied just tight enough to bring the edges together, allowing for postoperative oedema.`,
        },
        {
          title: `Timing of suture removal`,
          content: `Suture removal balances wound strength against the formation of suture marks, which appear when epithelium grows down the suture track. Typical times are:

| Site | Usual removal time |
|---|---|
| Face and eyelids | 3–5 days |
| Scalp | 7–10 days |
| Neck | 4–7 days |
| Trunk and abdomen | 10–14 days |
| Upper limb | 7–10 days |
| Lower limb and over joints | 10–14 days or longer |
| Palms and soles | 14–21 days |

Removal is delayed in patients with impaired healing (steroids, diabetes, malnutrition), over joints and in wounds under tension. When sutures are removed early to avoid marks, adhesive strips can support the wound for a further week.`,
        },
      ],
    },
    {
      title: `Closing the abdominal wall`,
      content: `The midline laparotomy is the commonest major incision in general surgery, and its closure is the source of two of the most serious wound complications: burst abdomen and incisional hernia. The evidence base for abdominal wall closure is stronger than for almost any other aspect of wound technique, and it is a favourite subject of fellowship examiners.

Current best practice for elective midline closure, reflected in the European Hernia Society guidelines, is:

- A **mass closure** of the linea alba (one layer including all layers except skin), not layered closure of the peritoneum.
- A **continuous** suture rather than interrupted sutures.
- A **slowly absorbable monofilament** suture (such as polydioxanone) rather than a rapidly absorbable one.
- A **suture length to wound length ratio of at least 4:1**, as described by Jenkins.
- The **small bites technique**: bites of about 5 mm from the edge of the linea alba, placed about 5 mm apart, taking aponeurosis only.
- Consideration of **prophylactic mesh** reinforcement in high-risk patients, such as those with abdominal aortic aneurysm or severe obesity, where guidelines suggest it reduces incisional hernia.`,
      subsections: [
        {
          title: `Why the 4:1 ratio and small bites work`,
          content: `Jenkins showed that the abdominal wound lengthens by up to about 30% when the abdomen distends after operation. If the suture is too short relative to the wound, it is under high tension, cuts through the fascia and allows the wound to separate. A suture length of at least 4 times the wound length leaves slack to accommodate distension.

Traditionally, bites were placed at least 1 cm from the edge and 1 cm apart ("large bites"). The STITCH trial randomised patients to small bites (5 mm by 5 mm) or large bites, both with a continuous slowly absorbable suture, and found significantly fewer incisional hernias at one year with the small bites technique, without more complications. Small bites hold the aponeurosis without strangulating the muscle and fat, which in large bites become necrotic and allow the suture to loosen.

Measuring both the wound and the remaining suture at the end of closure, and recording the ratio in the operation note, is a simple audit step.`,
        },
        {
          title: `Emergency and contaminated laparotomy`,
          content: `In emergency laparotomy for peritonitis the fascia is still closed with a continuous slowly absorbable monofilament, but several precautions apply:

- Wash the wound edges and change gloves and instruments before closure.
- Consider leaving the skin open for delayed primary closure in dirty wounds.
- Where the bowel is grossly oedematous or there is a high risk of abdominal compartment syndrome, do not force the fascia closed; use a **temporary abdominal closure** (a Bogota bag of sterile intravenous fluid bag, or a vacuum pack) and return when swelling settles.
- Retention (tension) sutures through all layers of the abdominal wall were once used routinely in high-risk patients. They cause pain and skin damage, and evidence that they prevent burst abdomen is weak; many surgeons now reserve them for selected cases.`,
        },
        {
          title: `Drains`,
          content: `Subcutaneous drains have not been shown to reduce SSI in most abdominal operations and are not recommended routinely. Drains are useful when a large dead space with expected fluid production is created, as in mastectomy, axillary or groin dissection and large flap elevation. A drain should be closed (suction), brought out through a separate stab incision, and removed as soon as output falls, because the drain track itself becomes a route for infection.`,
        },
      ],
    },
    {
      title: `Prevention of surgical site infection`,
      content: `Most SSIs are caused by the patient's own flora entering the wound at the time of operation, chiefly **Staphylococcus aureus** in clean surgery and Gram-negative bacilli and anaerobes in gastrointestinal surgery. Prevention therefore concentrates on the patient's skin, the operative technique and the window around incision. The WHO global guidelines (2018), the CDC guideline (2017) and the NICE guideline (NG125) agree on most core measures.

| Phase | Recommended measures |
|---|---|
| Before operation | Treat remote infections; shower or bathe with soap; do not remove hair, or clip it if necessary (never razor); optimise glucose, nutrition and smoking; decolonise known nasal S. aureus carriers for cardiac and orthopaedic surgery |
| In theatre | Alcohol-based chlorhexidine skin preparation unless contraindicated; surgical hand antisepsis; antibiotic prophylaxis within 60 minutes before incision; maintain normothermia; adequate oxygenation; gentle tissue handling and haemostasis; triclosan-coated sutures where available |
| After operation | Sterile dressing for 48 hours; do not continue prophylactic antibiotics after the operation; aseptic technique for dressing changes; surveillance of wounds after discharge |`,
      subsections: [
        {
          title: `Antibiotic prophylaxis`,
          content: `Prophylaxis aims to achieve a bactericidal tissue concentration at the moment of incision and throughout the operation. Key principles:

- It is indicated for clean-contaminated and contaminated operations, and for clean operations where infection would be catastrophic, such as prosthetic implants, vascular grafts and hernia mesh repair in many units.
- Give a single intravenous dose within the **60 minutes before incision** (within 120 minutes for vancomycin and fluoroquinolones, which are infused over longer). The WHO guideline phrases this as within 120 minutes before incision, taking the drug's half-life into account; in practice, giving a short-acting agent such as cefazolin at induction satisfies every guideline.
- **Cefazolin 2 g IV** is the standard agent for most clean and clean-contaminated procedures in adults, with 3 g for patients weighing 120 kg or more. Add **metronidazole 500 mg IV** where anaerobes are expected, as in colorectal and appendix surgery. Co-amoxiclav 1.2 g IV is an alternative used widely in Nigeria and the United Kingdom.
- **Redose** during long operations (for cefazolin about every 4 hours) or after blood loss above about 1,500 mL.
- **Do not continue** prophylaxis after the end of the operation; WHO and CDC guidance is that extended postoperative prophylaxis does not reduce SSI and drives resistance. A 5-day course "to cover the wound" is a widespread and harmful habit.
- Contaminated and dirty operations are different: the patient already has an established infection (for example peritonitis) and needs a **treatment course** of antibiotics, not prophylaxis.`,
        },
        {
          title: `Theatre and technique`,
          content: `Theatre discipline matters: limit traffic through the theatre, keep doors closed, and maintain ventilation. Surgical technique contributes as much as antibiotics:

- Handle tissue gently; avoid crushing the wound edge with toothed forceps.
- Use diathermy precisely; excessive coagulation leaves charred, dead fat.
- Obliterate dead space without strangulating tissue.
- Irrigate contaminated wounds before closure; WHO suggests considering povidone-iodine irrigation of the incision, although the evidence is of low quality.
- Use wound protectors (plastic edge retractors) in abdominal surgery, which WHO suggests may reduce SSI in clean-contaminated, contaminated and dirty procedures.
- Maintain normothermia and adequate perfusion; hypothermia causes vasoconstriction and impairs neutrophil function.`,
        },
        {
          title: `Practices that do not help`,
          content: `Several traditional practices have been shown to be ineffective or harmful and should be abandoned:

- Shaving the operative site with a razor the night before (increases SSI through micro-abrasions).
- Prolonged postoperative antibiotics for clean and clean-contaminated surgery.
- Routine wound swabs of healthy-looking wounds.
- Applying topical antibiotics to surgical incisions closed primarily.
- Frequent unnecessary dressing changes in the first 48 hours, which expose the fresh wound to ward organisms.`,
        },
      ],
    },
    {
      title: `Dressings and negative pressure wound therapy`,
      content: `A dressing protects the wound, absorbs exudate, maintains a moist environment and, for open wounds, helps remove debris. The principle of **moist wound healing**, established by Winter in the 1960s, is that epithelial cells migrate faster across a moist surface than under a dry scab. A dressing should keep the wound moist but not macerate the surrounding skin.

For a **primarily closed surgical incision**, a simple sterile dry dressing for about 48 hours is sufficient. After this the wound is sealed by epithelium, and the patient may shower; no advanced dressing has been shown to reduce SSI in closed incisions consistently.

For **open wounds**, choose a dressing by the wound bed and the amount of exudate:

| Dressing type | Properties | Best used for | Cautions |
|---|---|---|---|
| Saline-moistened gauze | Cheap, available, mild mechanical debridement when changed | Open contaminated wounds, packing cavities | Painful if allowed to dry; frequent changes; dries out granulation |
| Paraffin or non-adherent gauze | Low adherence | Grafts, superficial wounds, donor sites | Little absorption |
| Hydrogels | Donate moisture; autolytic debridement | Dry sloughy or necrotic wounds | Not for heavily exuding wounds |
| Hydrocolloids | Occlusive, form a gel | Light to moderately exuding clean wounds | Not for infected wounds; odour |
| Alginates | Highly absorbent, haemostatic | Moderate to heavy exudate, cavities, bleeding wounds | Need moisture to work; not for dry wounds |
| Foams | Absorbent, cushioning | Moderate exudate, pressure areas | Can macerate edges if saturated |
| Antimicrobial (silver, iodine, honey) | Reduce bacterial load | Wounds with critical colonisation or local infection | Do not replace debridement; iodine caution in thyroid disease and large areas |`,
      subsections: [
        {
          title: `Honey and other low-cost options`,
          content: `Medical-grade honey has antibacterial activity through its high osmolarity, low pH and hydrogen peroxide production, and has been used for wound care in Nigeria and elsewhere for generations. Systematic reviews suggest it may speed healing of some partial-thickness burns and infected postoperative wounds compared with some conventional dressings, although the quality of evidence is variable. Unprocessed honey can carry Clostridium spores, so sterilised medical-grade products are preferred, particularly for deep wounds and in infants.

Dilute acetic acid (around 1–3%) is a cheap and effective topical agent against Pseudomonas aeruginosa colonisation. Eusol and concentrated hypochlorite solutions, once common, damage granulation tissue and are now generally avoided on clean granulating wounds.`,
        },
        {
          title: `Negative pressure wound therapy`,
          content: `**Negative pressure wound therapy (NPWT)** applies controlled subatmospheric pressure (typically about 75–125 mmHg below atmospheric) to an open wound through a foam or gauze filler under an occlusive film. It:

- Removes exudate and reduces oedema.
- Draws the wound edges together (macrodeformation) and stimulates cell proliferation (microdeformation).
- Promotes granulation tissue and may reduce the frequency of dressing changes.
- Secures skin grafts on irregular surfaces, improving take.

Indications include large open abdominal and perineal wounds, dehisced wounds after debridement, open fractures awaiting cover (as a bridge, not a substitute for timely flap cover), fasciotomy wounds, diabetic foot wounds after debridement, and skin graft fixation. **Contraindications** include untreated osteomyelitis, malignancy in the wound, necrotic tissue with eschar, exposed major vessels, organs or anastomoses without protection, and untreated coagulopathy with active bleeding.

**Incisional NPWT** (applied to closed high-risk incisions) is suggested by WHO for high-risk wounds where resources allow, although evidence of benefit varies by operation.`,
        },
        {
          title: `Improvised NPWT in resource-limited units`,
          content: `Commercial NPWT systems are expensive and often unavailable. Many Nigerian and other African units, including teaching hospitals, use **improvised negative pressure** systems with sterile gauze or foam, a perforated nasogastric tube or suction drain laid in the wound, an adhesive transparent film or occlusive drape, and wall or portable suction set to a low continuous pressure. Published series report results comparable to commercial systems for selected wounds at a fraction of the cost.

Safety rules: keep the pressure low and continuous, check the seal and the suction regularly (an unnoticed loss of seal turns the dressing into an occlusive pack of exudate), never apply over an exposed anastomosis or major vessel without a protective non-adherent layer, and change the dressing every 2–3 days, or at once if the patient develops fever or the drain output becomes bloody.`,
        },
      ],
    },
    {
      title: `Haematoma, seroma and wound infection`,
      content: `Early wound complications usually declare themselves in the first two weeks. They share a common clinical approach: look at the wound, feel for fluctuation, open and drain what is collected, send samples for culture when infection is suspected, and treat the patient as well as the wound.

| Complication | Typical timing | Features | Management |
|---|---|---|---|
| Haematoma | First 24–72 hours | Swelling, bruising, pain; may compress airway after neck surgery | Small: observe. Large or expanding: evacuate in theatre and secure haemostasis |
| Seroma | About 7–10 days, often after drain removal | Painless fluctuant swelling with clear yellow fluid | Aspirate under aseptic technique, repeat if needed; compression; rarely sclerotherapy or drainage |
| Superficial incisional SSI | Day 3–10 | Erythema, warmth, tenderness, purulent discharge | Open the wound, drain, wash, leave open; antibiotics only if cellulitis or systemic features |
| Deep incisional SSI | Day 5–14 | Pus deep to fascia, fever, possible dehiscence | Open and drain; examine the fascia; antibiotics guided by culture |
| Organ or space SSI | Day 5–21 | Intra-abdominal abscess, anastomotic leak | Imaging; percutaneous or surgical drainage; source control |
| Necrotising soft tissue infection | Any time, may be early | Pain out of proportion, rapidly spreading, skin necrosis, crepitus, septic shock | Emergency radical debridement, broad-spectrum antibiotics, resuscitation |`,
      subsections: [
        {
          title: `Haematoma`,
          content: `Haematoma results from inadequate haemostasis, anticoagulant or antiplatelet therapy, hypertension on emergence from anaesthesia, or a coagulopathy. Apart from pain and cosmetic swelling, haematoma is an excellent culture medium and raises the risk of infection, and its pressure may compromise flaps and skin grafts.

The single most dangerous haematoma is the **neck haematoma after thyroidectomy**, which can obstruct the airway by venous and lymphatic compression of the larynx. Management is immediate: open the skin and strap muscle sutures at the bedside to release the clot (the SCOOP sequence of skin exposure, cut sutures, open skin, open muscles, pack), call for help, and return to theatre for haemostasis. Delay while waiting for theatre can be fatal.`,
        },
        {
          title: `Seroma`,
          content: `A seroma is a collection of serous fluid (lymph and plasma) in a dead space, typically under skin flaps after mastectomy, axillary or inguinal lymph node dissection, abdominoplasty and large hernia repairs. It is not infected but becomes so if repeatedly aspirated without aseptic technique.

Prevention includes minimising dead space with quilting sutures, closed suction drains in selected cases, and avoiding excessive diathermy dissection. Treatment is aseptic aspiration, repeated if necessary; most resolve within weeks. Persistent seromas that become encapsulated (pseudocyst) may need excision of the capsule. Never incise a seroma openly unless it is infected, because that converts it into a chronic sinus.`,
        },
        {
          title: `Recognising and treating wound infection`,
          content: `The classic signs are increasing pain, redness spreading beyond the wound edge, swelling, warmth, purulent discharge and fever, usually appearing between the third and tenth postoperative days. Fever in the first 48 hours is rarely due to wound infection, except in the dangerous cases of streptococcal or clostridial infection, which present early with severe pain and systemic toxicity.

The essential treatment of a wound abscess is **drainage**, not antibiotics:

1. Remove sutures or staples over the fluctuant area and open the wound fully.
2. Send pus for Gram stain, culture and sensitivity.
3. Explore with a gloved finger or instrument to check the integrity of the fascia.
4. Irrigate, pack lightly with moist gauze, and dress.
5. Give antibiotics only when there is spreading cellulitis, systemic features of sepsis, immunosuppression, or a prosthesis at risk.
6. Allow the wound to heal by secondary intention or by delayed closure once clean.

A wound infection that does not settle after adequate drainage, or recurs, should prompt a search for a deeper cause: an intra-abdominal collection, anastomotic leak, retained foreign body, infected mesh or infected haematoma.

When antibiotics are needed, the choice follows the likely flora and then the culture result. After clean surgery the usual organism is Staphylococcus aureus, so an antistaphylococcal agent such as flucloxacillin, or an alternative for penicillin allergy or suspected MRSA, is appropriate. After gastrointestinal, biliary or gynaecological surgery the infection is usually polymicrobial, and cover against Gram-negative bacilli and anaerobes is needed, for example co-amoxiclav, or a cephalosporin with metronidazole. Local antibiograms matter, because resistant Gram-negative organisms are common in many Nigerian hospitals.

For audit and research, wound infection is recorded with standard definitions rather than impression. The CDC definitions (superficial incisional, deep incisional, organ or space) are used most widely; scoring systems such as the **ASEPSIS** score and the **Southampton wound grading** system grade severity and are used in trials. Post-discharge surveillance, by telephone, a review clinic or a photograph sent by the patient, is essential, because many SSIs appear after the patient has gone home.`,
        },
        {
          title: `Necrotising soft tissue infection`,
          content: `Necrotising fasciitis and clostridial myonecrosis (gas gangrene) are rare but lethal wound complications that every surgeon must recognise. Red flags are pain out of proportion to the visible signs, tense oedema beyond the area of erythema, dusky or blistered skin, crepitus, a thin grey "dishwater" discharge, and systemic toxicity with tachycardia, hypotension and confusion out of keeping with the wound appearance.

Diagnosis is clinical; a high index of suspicion and a finger test at the bedside (fascia that separates easily from the overlying tissue, without bleeding) support it. Imaging must never delay surgery. Management is resuscitation, broad-spectrum intravenous antibiotics covering streptococci, staphylococci, Gram-negative organisms and anaerobes (local regimens differ, often including clindamycin for its effect on toxin production), and urgent, radical debridement of all necrotic tissue, repeated within 24 hours. This topic is covered in its own library article.`,
        },
      ],
    },
    {
      title: `Wound dehiscence and burst abdomen`,
      content: `**Wound dehiscence** is the separation of the layers of a closed wound. **Superficial dehiscence** involves skin and subcutaneous tissue only, often after a superficial infection. **Complete (fascial) dehiscence** of a laparotomy wound, the **burst abdomen**, allows the abdominal contents to appear in or through the wound; when the bowel escapes beyond the skin it is called **evisceration**. Burst abdomen occurs most often between the fifth and eighth postoperative days, and mortality in older series was considerable, largely reflecting the severity of the underlying illness.

| Risk factors in the patient | Risk factors in the operation and after |
|---|---|
| Age over about 65 years | Emergency surgery, especially for peritonitis |
| Malnutrition, hypoalbuminaemia | Midline incision |
| Obesity | Poor technique: short suture length, large bites, knots that slip or are too tight |
| Anaemia, jaundice, uraemia | Wound infection |
| Diabetes and corticosteroid therapy | Raised intra-abdominal pressure from ileus, coughing, vomiting, ascites |
| Malignancy, chronic lung disease | Re-laparotomy through the same incision |`,
      subsections: [
        {
          title: `Clinical presentation`,
          content: `The classic warning sign is a **serosanguinous ("pink") discharge** from an apparently intact abdominal wound, typically around the fifth to eighth day. This fluid is peritoneal fluid leaking through a fascial defect, and it should be taken as evidence of underlying dehiscence until proved otherwise. Other features are a sensation of something giving way on coughing, and, in established cases, bowel or omentum visible in the wound.

Many burst abdomens are preceded by a deep wound infection or by persistent ileus and vomiting that raise intra-abdominal pressure. Most dehiscences are due to the suture cutting through the fascia rather than the suture breaking or the knot slipping, which is why technique (small bites, adequate length) matters more than suture strength.`,
        },
        {
          title: `Immediate management of a burst abdomen`,
          content: `1. Reassure the patient, lie them flat with the knees slightly flexed, and give adequate analgesia.
2. Cover the exposed bowel with sterile towels soaked in warm normal saline; do not try to push eviscerated bowel back on the ward.
3. Insert a nasogastric tube if there is ileus or vomiting, and start intravenous fluids.
4. Resuscitate and correct correctable abnormalities: hypovolaemia, anaemia, electrolyte disturbances, hyperglycaemia.
5. Give broad-spectrum antibiotics if there is infection or contamination.
6. Arrange return to theatre on the next available list, or urgently if there is evisceration, bowel ischaemia or suspected leak.
7. Look for the cause: an intra-abdominal collection, anastomotic leak or obstruction must be dealt with at the same operation.`,
        },
        {
          title: `Operative options`,
          content: `At operation, the abdomen is inspected and washed out, any intra-abdominal cause is corrected, and the wound is debrided back to healthy fascia. Options for closure are:

- **Re-closure** with a continuous slowly absorbable or non-absorbable monofilament, with generous suture length and bites placed in healthy aponeurosis; retention sutures are sometimes added.
- If the fascia cannot be closed without tension, or there is severe contamination or visceral oedema, **temporary abdominal closure** with a Bogota bag or vacuum-assisted closure, followed by delayed fascial closure or planned ventral hernia, is safer than forcing the edges together and causing abdominal compartment syndrome.
- Absorbable mesh may be used as a bridge in contaminated fields; permanent synthetic mesh is generally avoided in heavily contaminated wounds.

After recovery, many patients develop an incisional hernia, which is repaired electively when they are fit.`,
        },
        {
          title: `Prevention`,
          content: `Prevention follows from the risk factors: correct nutrition, anaemia and glucose before elective surgery; close the abdomen with a continuous slowly absorbable monofilament, a suture length at least 4 times the wound length, and small bites; prevent and treat infection; and control coughing, vomiting and distension after operation. Off-midline incisions such as transverse incisions have lower dehiscence and hernia rates and can be used where exposure allows.`,
        },
      ],
    },
    {
      title: `Late complications: incisional hernia and scars`,
      content: `Wound problems do not end when the patient is discharged. The commonest late complications are incisional hernia, suture sinus, painful or adherent scars, and abnormal scarring with hypertrophic scars and keloids. In Nigerian practice keloids deserve particular attention because they are common, distressing and frequently mismanaged.`,
      subsections: [
        {
          title: `Incisional hernia`,
          content: `Incisional hernia follows a substantial proportion of midline laparotomies within a few years, with reported rates varying widely by technique, follow-up and imaging, and higher after wound infection, in obesity and after emergency surgery. Most appear within the first 1–3 years. The hernia usually begins as an unnoticed separation of the fascia in the first weeks after operation, which is why technique at the original closure is the most effective prevention.

Management ranges from observation of small asymptomatic hernias in poor-risk patients, through open or laparoscopic mesh repair, to complex abdominal wall reconstruction with component separation for large defects. Simple suture repair of all but the smallest incisional hernias has high recurrence rates, and mesh repair is preferred. This subject is covered in detail in the library article on abdominal wall hernias.`,
        },
        {
          title: `Suture sinus and stitch abscess`,
          content: `A **suture sinus** is a chronic discharging track leading down to an infected non-absorbable suture, usually braided (silk or braided polyester), sometimes appearing months after operation. It heals only when the offending suture is removed, by exploration under local anaesthesia or, in the abdomen, sometimes by a formal procedure. A **stitch abscess** is a small superficial abscess around an individual skin suture; removing the suture and allowing drainage is usually sufficient.`,
        },
        {
          title: `Hypertrophic scars and keloids`,
          content: `Both are forms of excessive collagen deposition in response to injury, but they differ in behaviour and treatment.

| Feature | Hypertrophic scar | Keloid |
|---|---|---|
| Extent | Confined to the boundary of the original wound | Extends beyond the original wound into normal skin |
| Onset | Within weeks of injury | Months, sometimes years, after injury |
| Natural history | Tends to improve and flatten over 1–2 years | Rarely regresses; often continues to grow |
| Common sites | Across joints, areas of tension, after burns | Earlobes, presternal area, shoulders, upper back, jawline |
| Ethnic and genetic link | Less marked | Much commoner in people of African and Asian ancestry; often familial |
| Recurrence after excision alone | Lower | High, often quoted at 50% or more |
| Histology | Fine, wavy collagen bundles parallel to the surface; nodules rich in alpha-smooth muscle actin myofibroblasts | Thick, hyalinised, disorganised eosinophilic bundles ("keloidal collagen"), mainly type I; few myofibroblasts |

Patients at risk, such as those with a personal or family history of keloids, should be warned before any elective procedure, including ear piercing, and incisions should avoid high-risk areas like the presternal region whenever there is a choice.`,
        },
        {
          title: `Treating abnormal scars`,
          content: `First-line measures for both hypertrophic scars and keloids, as summarised in international scar management recommendations, are:

- **Silicone gel or sheeting** applied for 12 hours or more a day for several months.
- **Pressure therapy** (custom garments, pressure earrings after earlobe keloid excision).
- **Intralesional corticosteroid**, usually triamcinolone acetonide in a concentration of 10–40 mg/mL injected into the dermis of the scar every 4–6 weeks. Side effects are skin atrophy, telangiectasia and hypopigmentation, which is particularly visible in dark skin.

Keloids should not be excised alone, because recurrence is common and often larger. Surgical excision (often intramarginal, leaving a rim of keloid) is combined with adjuvant therapy: postoperative intralesional steroid, pressure, silicone, or, where available, superficial radiotherapy started within about 24–72 hours of excision. Intralesional 5-fluorouracil, cryotherapy and laser therapy are further options. Treatment is prolonged and patients should be counselled that the aim is control rather than cure.`,
        },
      ],
    },
    {
      title: `Special groups, tetanus, bites and low-resource care`,
      content: `General principles apply to all patients, but children, older adults, pregnant women and immunocompromised patients have particular needs. Traumatic wounds add the questions of tetanus and, for bites, rabies, and practice in resource-limited settings shapes what can be offered.`,
      subsections: [
        {
          title: `Children`,
          content: `Children heal quickly and well, and their scars often widen as they grow. Wound repair needs good analgesia and often sedation or general anaesthesia to allow careful closure. Absorbable skin sutures (such as rapidly absorbed polyglactin), tissue adhesive and adhesive strips avoid the distress of suture removal. Doses of local anaesthetic must be calculated by weight, and the possibility of non-accidental injury must be considered when the history does not fit the wound. Tetanus immunisation status should be checked against the national schedule.`,
        },
        {
          title: `Older adults`,
          content: `Older skin is thin, with reduced dermal collagen and blood supply. Skin tears and pretibial lacerations are common and often heal poorly if sutured under tension; they are better managed by careful repositioning of the skin flap with adhesive strips, light compression and elevation, or by early excision and grafting for large flaps that are clearly non-viable. Nutrition, polypharmacy (anticoagulants, steroids) and cognitive impairment all influence wound care, and pressure ulcers must be prevented actively during admission.`,
        },
        {
          title: `Pregnancy and caesarean wounds`,
          content: `Caesarean section is one of the commonest operations in Nigeria, and its wound complications, often in women with obesity, anaemia or prolonged labour, are a major burden. Evidence-based measures include prophylactic antibiotics before skin incision rather than after cord clamping, chlorhexidine-alcohol skin preparation, and closure of the subcutaneous fat when it is deeper than about 2 cm. Wound infections and dehiscence are managed by the same principles of drainage and delayed closure. Lidocaine and the common absorbable sutures are safe in pregnancy; drugs such as tetracyclines should be avoided when treating wound infection.`,
        },
        {
          title: `Immunocompromised patients`,
          content: `Patients with uncontrolled diabetes, advanced HIV infection, cancer on chemotherapy, chronic kidney disease or long-term steroid therapy have higher rates of infection and delayed healing. In these patients, contaminated wounds should be left open more readily, sutures removed later, nutrition actively supported, and infection treated early and aggressively. HIV infection with a well-controlled CD4 count does not appear to increase wound complication rates substantially, and HIV status should never be used as a reason to deny surgery.`,
        },
        {
          title: `Tetanus prophylaxis`,
          content: `Every traumatic wound raises the question of tetanus. Tetanus remains a cause of preventable death in Nigeria, where many adults have never completed a primary immunisation course, and neonatal and post-injury tetanus are still seen in teaching hospitals. Prophylaxis depends on the immunisation history and the type of wound.

| Immunisation history | Clean minor wound | Tetanus-prone wound |
|---|---|---|
| Complete primary course and booster within 10 years | Nothing further | UK guidance: nothing further unless high risk; US (ACIP) guidance: booster if more than 5 years since the last dose |
| Complete primary course, last dose over 10 years ago | Tetanus toxoid booster | Tetanus toxoid booster; consider human tetanus immunoglobulin for high-risk wounds |
| Incomplete, unknown or no immunisation | Start or complete course of tetanus toxoid | Tetanus toxoid course plus human tetanus immunoglobulin |

A tetanus-prone wound is one contaminated with soil or manure, a puncture wound, a wound with devitalised tissue, a burn, a compound fracture, or a wound more than about 6 hours old at the time of surgical treatment. Tetanus toxoid is given as 0.5 mL intramuscularly (often as a combined tetanus-diphtheria vaccine). Human tetanus immunoglobulin is commonly given as 250 IU intramuscularly, or 500 IU for heavily contaminated wounds or delays beyond 24 hours, at a different site from the vaccine; national guidance on details differs. Where human immunoglobulin is unavailable, equine antitetanus serum is still used in some Nigerian units; it carries a real risk of anaphylaxis and serum sickness, so it is given only with resuscitation drugs at hand and according to local protocol. Thorough debridement remains essential, because immunoglobulin does not neutralise toxin produced in a wound full of dead tissue.`,
        },
        {
          title: `Bite wounds`,
          content: `Human and animal bites are heavily contaminated with mixed aerobic and anaerobic flora. The classic dangerous human bite is the **fight bite** over the metacarpophalangeal joint, where a small wound hides penetration of the extensor tendon and joint capsule; these need formal exploration and washout in theatre. General principles for bites are:

- Irrigate copiously and debride devitalised tissue.
- Leave most bite wounds of the hand and limbs open or close them loosely; facial bites, with their rich blood supply, are usually closed primarily after thorough cleaning for cosmetic reasons.
- Give antibiotic prophylaxis for high-risk bites (hand, deep puncture, crush, immunocompromised patient); co-amoxiclav is the usual first choice.
- Provide tetanus prophylaxis, and for dog and other mammal bites in Nigeria assess rabies risk and give post-exposure prophylaxis according to national guidance, which includes thorough washing of the wound with soap and water for about 15 minutes.`,
        },
        {
          title: `Wound care with limited resources`,
          content: `Excellent wound care does not depend on expensive products. The surgeon in a resource-limited setting should concentrate on the measures with the largest effect and lowest cost:

- Thorough debridement and irrigation with clean water or saline in large volumes.
- Sound judgement about when not to close, using delayed primary closure for contaminated wounds.
- Correct use of prophylactic antibiotics: a single preoperative dose, not prolonged postoperative courses.
- Saline gauze, honey, or improvised negative pressure dressings for open wounds.
- Clean, dry primary dressings left undisturbed for 48 hours.
- Nutritional support with locally available foods and correction of anaemia.
- Simple surveillance: every wound inspected and recorded, and SSI rates audited and discussed at departmental meetings.
- Teaching patients and families to recognise warning signs after discharge, because many infections declare themselves at home.

Traditional remedies applied to wounds before presentation, including herbal poultices and burnt materials, are common and can cause contamination, chemical injury and tetanus; they should be removed at debridement and their use addressed sensitively with the family.`,
        },
      ],
    },
    {
      title: `A practical algorithm for the surgical wound`,
      content: `The following sequence brings the lecture together into a bedside approach, from the decision to operate to the mature scar.

1. Before operation, identify and correct risk factors: glucose, nutrition, anaemia, smoking, skin infections, drugs such as steroids and anticoagulants.
2. Plan the incision along skin tension lines where possible, and away from keloid-prone sites in at-risk patients.
3. Prepare the skin with alcohol-based chlorhexidine, clip rather than shave, and give prophylactic antibiotics within 60 minutes before incision when indicated.
4. Operate with gentle tissue handling, precise haemostasis and minimal dead space; keep the patient warm.
5. Classify the wound at the end of the operation as clean, clean-contaminated, contaminated or dirty-infected.
6. Close clean and clean-contaminated wounds primarily; close the abdominal fascia with small bites and a 4:1 suture ratio.
7. Leave the skin of contaminated and dirty wounds open for delayed primary closure at about 3–5 days.
8. Apply a sterile dressing for 48 hours, stop prophylactic antibiotics at the end of the operation, and give a treatment course only for established infection.
9. Inspect the wound daily for signs of haematoma, seroma, infection and dehiscence; act on a pink serous discharge from a laparotomy wound.
10. Drain collections and infections; return to theatre for burst abdomen, necrotising infection or expanding neck haematoma.
11. Remove sutures at the time appropriate to the site and patient, supporting the wound with adhesive strips if removed early.
12. Follow up for incisional hernia, suture sinus and abnormal scarring, and start silicone and pressure early in patients prone to keloids.`,
      subsections: [
        {
          title: `Documenting the wound`,
          content: `Good documentation protects the patient and the surgeon and makes audit possible. The operation note should record the wound class, closure method, suture material and size, the suture length to wound length ratio for laparotomies, drains, and the planned dressing and suture removal date. Ward notes should describe the wound daily in standard terms (dry, erythema with its extent, discharge type and amount, gaping), and photographs taken with consent are increasingly used to track healing and communicate between teams.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Wound healing proceeds through overlapping phases of haemostasis, inflammation, proliferation and remodelling; macrophages are the key regulating cell.`,
    `A healing wound has about 20% of normal strength at 3 weeks and reaches a maximum of about 80% after several months; it never regains full strength.`,
    `Vitamin C, oxygen and iron are cofactors for collagen hydroxylation; hypoxia, smoking, steroids, diabetes and malnutrition all impair healing.`,
    `Surgical wounds are classified as clean, clean-contaminated, contaminated or dirty-infected, and SSI risk rises with each class.`,
    `Clean wounds are closed primarily; contaminated and dirty wounds, old traumatic wounds and most bites are better managed by delayed primary closure at about 3–5 days.`,
    `Debridement of dead tissue and foreign material is more important than antibiotics in preventing infection of traumatic wounds.`,
    `Antibiotic prophylaxis is a single dose given within 60 minutes before incision and repeated only for long operations or heavy blood loss; it is not continued after operation.`,
    `Abdominal fascia should be closed with a continuous slowly absorbable monofilament, a suture length at least 4 times the wound length, and small bites of about 5 mm.`,
    `A pink serous discharge from a laparotomy wound around the fifth to eighth day signals fascial dehiscence until proved otherwise.`,
    `The treatment of a wound abscess is drainage; antibiotics are added only for spreading cellulitis, systemic sepsis or immunosuppression.`,
    `Keloids extend beyond the original wound, rarely regress and recur after excision alone; excision must be combined with adjuvant steroid, pressure, silicone or radiotherapy.`,
    `Every traumatic wound requires an assessment of tetanus immunisation status, with toxoid and human tetanus immunoglobulin given for tetanus-prone wounds in the unimmunised.`,
  ],

  examTips: [
    `When asked about the phases of healing, name the dominant cell and the main event of each phase, and link them to clinical decisions such as timing of closure and suture removal.`,
    `For a question on a contaminated laparotomy wound, state the wound class, the need for a treatment course of antibiotics, mass closure of the fascia and delayed primary closure of the skin.`,
    `In a burst abdomen viva, describe the pink discharge, the immediate ward management with saline-soaked towels, the search for an intra-abdominal cause, and the principles of re-closure.`,
    `Quote the evidence for abdominal closure accurately: Jenkins' 4:1 suture length rule and the STITCH trial of small bites; examiners reward precise references.`,
    `When comparing hypertrophic scars and keloids, use a table structure in your answer: extent, onset, natural history, sites, ethnicity and response to excision.`,
    `Always mention tetanus prophylaxis and the immunisation history in any question about a traumatic wound; omitting it loses marks.`,
  ],

  clinicalPearls: [
    `A wound that is unexpectedly painful within 24–48 hours of surgery, with systemic toxicity, is streptococcal or clostridial infection until proved otherwise; open it and look.`,
    `Treat the neck swelling after thyroidectomy with stridor at the bedside: open the skin and strap muscles immediately before the patient loses the airway.`,
    `Most burst abdomens are due to the suture cutting through fascia, not to the suture breaking, so technique and bite size matter more than suture calibre.`,
    `If a primarily closed wound becomes infected, remove enough sutures to drain it fully; removing one stitch and hoping it drains usually fails.`,
    `A chronic discharging sinus in an old scar usually leads to a braided non-absorbable suture; it will not heal until the suture is removed.`,
    `Clean tap water is as good as saline for irrigating simple lacerations; volume and pressure matter more than the fluid.`,
    `Never shave eyebrows before repairing a laceration, and align the vermilion border of the lip before any other suture.`,
    `Ask every patient about keloids, personal or familial, before elective surgery, and choose the incision and aftercare accordingly.`,
  ],

  commonMistakes: [
    `Continuing prophylactic antibiotics for several days after a clean or clean-contaminated operation, which does not reduce infection and promotes resistance.`,
    `Closing the skin of a dirty or heavily contaminated wound primarily, trapping bacteria and causing an abscess or necrotising infection.`,
    `Treating a fluctuant wound abscess with antibiotics alone instead of opening and draining it.`,
    `Dismissing a pink serous discharge from a laparotomy wound as a "minor wound leak" and missing a fascial dehiscence.`,
    `Excising a keloid without adjuvant therapy, producing a larger recurrence.`,
    `Shaving the operative site with a razor the night before surgery, which increases SSI.`,
    `Tying skin sutures too tightly, which strangulates the wound edges and leaves cross-hatched scars.`,
    `Forgetting tetanus prophylaxis, or giving immunoglobulin without debriding the dead tissue that produces toxin.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. 2nd ed. Geneva: WHO; 2018.`,
    `Berríos-Torres SI, Umscheid CA, Bratzler DW, et al. Centers for Disease Control and Prevention guideline for the prevention of surgical site infection, 2017. JAMA Surg. 2017;152(8):784–791.`,
    `National Institute for Health and Care Excellence. Surgical site infections: prevention and treatment. NICE guideline NG125. London: NICE; 2019.`,
    `Mangram AJ, Horan TC, Pearson ML, Silver LC, Jarvis WR. Guideline for prevention of surgical site infection, 1999. Infect Control Hosp Epidemiol. 1999;20(4):250–278.`,
    `GlobalSurg Collaborative. Surgical site infection after gastrointestinal surgery in high-income, middle-income, and low-income countries: a prospective, international, multicentre cohort study. Lancet Infect Dis. 2018;18(5):516–525.`,
    `Deerenberg EB, Harlaar JJ, Steyerberg EW, et al. Small bites versus large bites for closure of abdominal midline incisions (STITCH): a double-blind, multicentre, randomised controlled trial. Lancet. 2015;386(10000):1254–1260.`,
    `Muysoms FE, Antoniou SA, Bury K, et al. European Hernia Society guidelines on the closure of abdominal wall incisions. Hernia. 2015;19(1):1–24.`,
    `Jenkins TP. The burst abdominal wound: a mechanical approach. Br J Surg. 1976;63(11):873–876.`,
    `Gurtner GC, Werner S, Barrandon Y, Longaker MT. Wound repair and regeneration. Nature. 2008;453(7193):314–321.`,
    `Gold MH, Berman B, Clementoni MT, et al. Updated international clinical recommendations on scar management: part 1. Dermatol Surg. 2014;40(8):817–824.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old woman had an elective open cholecystectomy 10 days ago. She asks why she has been told to avoid lifting heavy objects for several weeks. Which statement best describes the strength of her wound?`,
      options: [
        `It has regained full strength once the skin sutures are removed`,
        `It reaches about 50% of normal strength by the end of the first week`,
        `It has roughly 20% of normal strength at 3 weeks and reaches about 80% after several months`,
        `It reaches 100% of normal strength by about 6 months`,
        `Its strength depends mainly on type III collagen throughout remodelling`,
      ],
      correctAnswer: 2,
      explanation: `Wound strength rises slowly: about 20% of unwounded skin at 3 weeks and a plateau near 80% after several months, never reaching full strength. In the first week the wound depends almost entirely on sutures, so 50% at one week is wrong. Removing skin sutures does not mean the wound is strong, and a scar never reaches 100%. During remodelling, type III collagen is replaced by cross-linked type I collagen, which provides the increasing strength.`,
    },
    {
      id: 'q2',
      question: `A 62-year-old man has a laparotomy for a perforated sigmoid diverticulum with faecal peritonitis. After a Hartmann's procedure and thorough peritoneal lavage, how should the wound best be managed?`,
      options: [
        `Close the fascia with a continuous slowly absorbable suture and leave the skin open for delayed primary closure`,
        `Close the fascia and skin primarily with interrupted silk sutures`,
        `Leave both fascia and skin open to heal by secondary intention`,
        `Close the fascia with interrupted catgut and the skin with staples`,
        `Close all layers with deep tension sutures only`,
      ],
      correctAnswer: 0,
      explanation: `This is a dirty-infected wound. The fascia should be closed with a continuous slowly absorbable monofilament to prevent burst abdomen and hernia, while the skin and fat are left open for delayed primary closure at 3–5 days, reducing SSI. Silk is braided and harbours bacteria, and primary skin closure risks abscess. Leaving the fascia open without temporary closure invites evisceration. Catgut loses strength too rapidly, and tension sutures alone are not a substitute for fascial closure.`,
    },
    {
      id: 'q3',
      question: `A 30-year-old man had an elective inguinal hernia mesh repair. Prophylactic cefazolin 2 g IV was given 30 minutes before incision, and the operation lasted 50 minutes. On the ward, the house officer asks how long to continue antibiotics. What is the most appropriate instruction?`,
      options: [
        `Continue intravenous cefazolin for 24 hours`,
        `Switch to oral cefuroxime for 5 days`,
        `Continue antibiotics until the skin sutures are removed`,
        `Give a further dose at 4 hours and then stop`,
        `No further antibiotic doses are needed`,
      ],
      correctAnswer: 4,
      explanation: `Prophylaxis is a single preoperative dose timed so that tissue levels are adequate at incision; WHO and CDC guidance is not to continue it after the operation. Redosing at 4 hours applies only when the operation itself lasts longer than that interval, which this 50-minute repair did not. Continuing for 24 hours, a 5-day oral course or until suture removal adds no protection against SSI, increases adverse effects and Clostridioides difficile infection, and drives antimicrobial resistance.`,
    },
    {
      id: 'q4',
      question: `A 58-year-old woman is on the seventh day after an emergency midline laparotomy for small bowel obstruction. She has been coughing a lot, and the nurse notices a large amount of pink serous fluid soaking the dressing. The wound edges appear intact. What is the most likely diagnosis?`,
      options: [
        `Superficial wound seroma`,
        `Fascial dehiscence`,
        `Anastomotic leak with an enterocutaneous fistula`,
        `Superficial incisional surgical site infection`,
        `Wound haematoma`,
      ],
      correctAnswer: 1,
      explanation: `A serosanguinous (pink) discharge around the fifth to eighth day after laparotomy, particularly after coughing, is the classic warning sign of fascial dehiscence, as peritoneal fluid escapes through the defect. It must be treated as a burst abdomen until proved otherwise. A seroma produces clear yellow fluid, usually without peritoneal volume. An enterocutaneous fistula discharges bowel contents. Superficial SSI presents with erythema and pus, and a haematoma presents earlier with bruising and swelling.`,
    },
    {
      id: 'q5',
      question: `On the ward round, a patient's laparotomy wound has burst on the eighth day and loops of small bowel are lying outside the wound on the bed sheet. The patient is alert, pulse 96/min, BP 128/78 mmHg. What is the most appropriate immediate action?`,
      options: [
        `Push the bowel back gently and apply an abdominal binder`,
        `Resuture the skin at the bedside under local anaesthesia`,
        `Request an urgent CT scan of the abdomen before any other step`,
        `Cover the bowel with warm saline-soaked sterile towels, give analgesia and prepare for theatre`,
        `Apply a dry gauze dressing and review on the next ward round`,
      ],
      correctAnswer: 3,
      explanation: `Evisceration is a surgical emergency. The bowel is covered with sterile towels soaked in warm saline to prevent drying and contamination, the patient is laid flat with analgesia, resuscitated, and taken to theatre. Pushing bowel back on the ward risks injury and contamination. Bedside skin closure leaves the fascial defect unrepaired. CT should not delay theatre in an obvious burst abdomen, and a dry dressing with delayed review allows the bowel to desiccate and become ischaemic.`,
    },
    {
      id: 'q6',
      question: `Which suture is most appropriate for closing the linea alba after an elective midline laparotomy?`,
      options: [
        `Continuous polydioxanone (PDS) loop, small bites, suture length at least 4 times the wound length`,
        `Interrupted chromic catgut, bites 2 cm from the edge`,
        `Continuous polyglactin 910 (Vicryl), large bites 1 cm apart`,
        `Interrupted silk sutures through all layers`,
        `Continuous poliglecaprone (Monocryl) 3/0`,
      ],
      correctAnswer: 0,
      explanation: `European Hernia Society guidelines recommend a continuous slowly absorbable monofilament such as PDS, with a suture to wound length ratio of at least 4:1, using small bites (about 5 mm) as tested in the STITCH trial. Catgut and polyglactin lose strength within weeks, before the fascia has healed. Silk is braided, causes sinuses and is not recommended. Monocryl 3/0 is too weak and too rapidly absorbed for fascia; it is a subcuticular skin suture.`,
    },
    {
      id: 'q7',
      question: `A 24-year-old man presents 18 hours after being bitten on the forearm by a dog. The wound is a 3 cm ragged laceration with puncture marks. He is otherwise well. After irrigation and debridement, what is the best management of the wound?`,
      options: [
        `Primary closure with interrupted nylon sutures`,
        `Primary closure with a subcuticular absorbable suture`,
        `Leave open, give co-amoxiclav, tetanus and rabies prophylaxis, and consider delayed closure`,
        `Excise the wound and close with a local flap`,
        `Apply tissue adhesive and discharge`,
      ],
      correctAnswer: 2,
      explanation: `Dog bites are heavily contaminated, and limb bites presenting late carry a high infection risk. They should be irrigated, debrided and usually left open or loosely approximated, with co-amoxiclav prophylaxis, tetanus prophylaxis and rabies post-exposure prophylaxis according to national guidance. Primary closure of a late, contaminated limb bite, with nylon, subcuticular sutures or adhesive, traps bacteria. Flap closure is unnecessary for a small wound and closure would still be inappropriate.`,
    },
    {
      id: 'q8',
      question: `A 26-year-old woman has a 4 cm raised, firm, itchy scar on her presternal area that has extended well beyond the site of an acne lesion over 2 years. Her mother has similar lesions. What is the most appropriate first-line treatment?`,
      options: [
        `Surgical excision with primary closure alone`,
        `Observation, as it will regress spontaneously`,
        `Topical antibiotic cream twice daily`,
        `Excision followed by a skin graft`,
        `Intralesional triamcinolone injections with silicone gel`,
      ],
      correctAnswer: 4,
      explanation: `This is a keloid: it extends beyond the original wound, is on a high-risk site, appeared over time and runs in the family. First-line treatment is intralesional corticosteroid (triamcinolone 10–40 mg/mL every 4–6 weeks) combined with silicone. Excision alone, with or without a graft, has a high recurrence rate and often produces a larger keloid. Keloids rarely regress, unlike hypertrophic scars, and antibiotics have no role.`,
    },
    {
      id: 'q9',
      question: `A thyroidectomy patient develops a rapidly enlarging neck swelling and stridor 3 hours after operation. Oxygen saturation is falling. What is the most appropriate immediate step?`,
      options: [
        `Arrange an urgent ultrasound scan of the neck`,
        `Open the skin and strap muscle sutures at the bedside to evacuate the haematoma`,
        `Give intravenous dexamethasone and nebulised adrenaline and observe`,
        `Aspirate the swelling with a wide-bore needle`,
        `Perform an immediate tracheostomy through the swelling`,
      ],
      correctAnswer: 1,
      explanation: `An expanding neck haematoma after thyroidectomy causes airway obstruction through venous and lymphatic congestion of the larynx. The immediate treatment is to open the skin and strap muscle closure at the bedside and evacuate the clot, then call for help and return to theatre. Imaging delays life-saving treatment. Steroids and adrenaline do not relieve compression. Needle aspiration fails because the blood is clotted, and tracheostomy through a haematoma is difficult and dangerous.`,
    },
    {
      id: 'q10',
      question: `Which of the following best explains why vitamin C deficiency impairs wound healing?`,
      options: [
        `It prevents platelet aggregation in the haemostatic phase`,
        `It inhibits neutrophil migration into the wound`,
        `It blocks keratinocyte migration across the wound surface`,
        `It prevents hydroxylation of proline and lysine needed for stable collagen`,
        `It increases matrix metalloproteinase activity during remodelling`,
      ],
      correctAnswer: 3,
      explanation: `Vitamin C is a cofactor for prolyl and lysyl hydroxylases, along with oxygen and iron. Without hydroxylation, collagen cannot form stable triple helices and cross-links, so wounds fail to gain strength and old scars may break down, as in scurvy. Vitamin C does not primarily affect platelet aggregation, neutrophil migration or keratinocyte migration. Increased metalloproteinase activity is not the main mechanism of the defect.`,
    },
    {
      id: 'q11',
      question: `A 35-year-old woman had a modified radical mastectomy with axillary clearance. Ten days later, after drain removal, she has a painless, fluctuant swelling under the chest wall flap. She is afebrile and the skin is normal. What is the most appropriate management?`,
      options: [
        `Incision and open drainage under general anaesthesia`,
        `Aseptic needle aspiration, repeated if necessary, with compression`,
        `Intravenous antibiotics for 5 days`,
        `Re-insertion of a drain through the original wound`,
        `Ultrasound-guided biopsy to exclude recurrence`,
      ],
      correctAnswer: 1,
      explanation: `This is a seroma, common after mastectomy and axillary dissection. It is managed by aseptic needle aspiration, repeated as needed, with compression; most resolve over weeks. Open drainage converts a sterile collection into a chronic sinus and risks infection. Antibiotics are not indicated without infection. Re-inserting a drain through the wound introduces bacteria, and recurrence is implausible at 10 days and would present as a solid lump, not a fluctuant collection.`,
    },
    {
      id: 'q12',
      question: `A 40-year-old farmer sustained a deep laceration from a hoe while working in his field 8 hours ago. He cannot recall any tetanus vaccination. After debridement, what tetanus prophylaxis is needed?`,
      options: [
        `No prophylaxis because the wound has been debrided`,
        `A single dose of tetanus toxoid only`,
        `Human tetanus immunoglobulin only`,
        `Oral metronidazole for 7 days in place of immunisation`,
        `Tetanus toxoid course plus human tetanus immunoglobulin at a separate site`,
      ],
      correctAnswer: 4,
      explanation: `A soil-contaminated wound more than 6 hours old is tetanus-prone, and the patient has no reliable immunisation history. He needs human tetanus immunoglobulin for immediate passive protection and a full course of tetanus toxoid for active immunity, given at different sites. Toxoid alone takes weeks to induce antibodies. Immunoglobulin alone leaves him unprotected in future. Debridement is essential but not sufficient, and antibiotics do not replace immunisation.`,
    },
    {
      id: 'q13',
      question: `Which skin preparation is recommended by the WHO for surgical site preparation in most patients?`,
      options: [
        `Alcohol-based chlorhexidine gluconate solution`,
        `Aqueous povidone-iodine alone`,
        `Hydrogen peroxide followed by saline`,
        `Plain soap and water`,
        `Cetrimide solution`,
      ],
      correctAnswer: 0,
      explanation: `WHO, CDC and NICE recommend alcohol-based antiseptic solutions, with alcohol-based chlorhexidine gluconate favoured on the evidence, for preparing intact skin, unless contraindicated (for example, mucous membranes, the eye or chlorhexidine allergy); the alcohol must be allowed to dry before diathermy to avoid fire. Aqueous povidone-iodine is less effective than alcohol-based solutions. Hydrogen peroxide is not a skin preparation agent and damages tissue. Soap is used for preoperative bathing, not for operative skin preparation. Cetrimide is not recommended.`,
    },
    {
      id: 'q14',
      question: `A 30-year-old woman develops fever and a red, painful, fluctuant swelling in her caesarean section wound on the sixth postoperative day. What is the most important step in management?`,
      options: [
        `Start oral co-amoxiclav and review in 1 week`,
        `Apply a hydrocolloid dressing`,
        `Order an ultrasound of the pelvis`,
        `Open the wound, drain the pus and send it for culture`,
        `Apply hot compresses and topical antibiotic ointment`,
      ],
      correctAnswer: 3,
      explanation: `A fluctuant wound infection is an abscess, and the essential treatment is drainage: remove sutures over the area, open fully, send pus for culture, check the fascia, and pack. Antibiotics are added only for spreading cellulitis or systemic features, and alone they will not resolve the collection. Hydrocolloids are unsuitable for infected wounds. Pelvic ultrasound may be helpful later if a deep collection is suspected. Compresses and topical antibiotics do not drain pus.`,
    },
    {
      id: 'q15',
      question: `A 32-year-old man has a clean 3 cm laceration on his cheek from broken glass sustained 2 hours ago. After exploration and irrigation, which closure is most appropriate?`,
      options: [
        `3/0 silk interrupted sutures, removed at 14 days`,
        `Leave open to heal by secondary intention`,
        `6/0 nylon interrupted sutures, removed at about 5 days`,
        `Delayed primary closure after 4 days`,
        `Skin staples, removed at 10 days`,
      ],
      correctAnswer: 2,
      explanation: `A fresh, clean facial wound should be closed primarily for the best cosmetic result, using fine monofilament such as 5/0 or 6/0 nylon, with sutures removed at about 3–5 days to prevent suture marks. Silk is braided and reactive, and 14 days on the face would leave cross-hatching. Secondary intention and delayed closure would produce a worse scar without benefit. Staples are not suitable on the face.`,
    },
    {
      id: 'q16',
      question: `A 68-year-old diabetic man develops severe pain in his laparotomy wound 36 hours after surgery for a perforated appendix. The skin around the wound is dusky with blisters, and he is hypotensive and confused. What is the most appropriate management?`,
      options: [
        `Remove two skin sutures and send a wound swab`,
        `Increase his intravenous antibiotics and observe for 24 hours`,
        `Request an MRI of the abdominal wall`,
        `Apply a negative pressure dressing over the wound`,
        `Resuscitate, give broad-spectrum antibiotics and perform urgent radical debridement`,
      ],
      correctAnswer: 4,
      explanation: `Early severe pain, dusky blistering skin and septic shock suggest necrotising soft tissue infection. Management is resuscitation, broad-spectrum intravenous antibiotics, and urgent radical surgical debridement, with a planned second look. Limited suture removal and swabs fail to remove necrotic tissue. Antibiotics alone cannot penetrate dead tissue. Imaging should never delay surgery. Negative pressure is contraindicated over necrotic, infected tissue that has not been debrided.`,
    },
    {
      id: 'q17',
      question: `Which suture characteristic makes silk a poor choice for use in a contaminated wound?`,
      options: [
        `Its high tensile strength`,
        `Its braided structure, which harbours bacteria in its interstices`,
        `Its rapid absorption by hydrolysis`,
        `Its high memory, which makes knots slip`,
        `Its smooth monofilament surface`,
      ],
      correctAnswer: 1,
      explanation: `Silk is a braided, multifilament suture. Bacteria lodge in the spaces between the filaments where they are protected from host defences, which predisposes to persistent infection and suture sinus. Silk is not rapidly absorbed; it is slowly degraded over about a year. High memory and knot slippage are problems of monofilaments such as nylon and polypropylene, not silk, which has good handling. Silk is not a monofilament, and tensile strength is not the problem.`,
    },
    {
      id: 'q18',
      question: `In the STITCH trial comparing techniques of midline abdominal closure, what was the main finding?`,
      options: [
        `Small bites of about 5 mm reduced incisional hernia compared with large bites of 1 cm`,
        `Interrupted closure was superior to continuous closure`,
        `Polypropylene was superior to polydioxanone for preventing hernia`,
        `Prophylactic mesh reduced wound infection`,
        `Layered closure of peritoneum and fascia reduced burst abdomen`,
      ],
      correctAnswer: 0,
      explanation: `The STITCH trial randomised patients undergoing elective midline laparotomy to small bites (5 mm from the edge, 5 mm apart) or large bites (1 cm by 1 cm), both with continuous slowly absorbable suture, and found significantly fewer incisional hernias at one year with small bites. It did not compare interrupted with continuous closure, different suture materials, mesh or layered closure; those questions are addressed by other studies and guidelines.`,
    },
    {
      id: 'q19',
      question: `A 34-year-old man presents 12 hours after a road traffic crash with an open tibial fracture. The wound contains soil and crushed muscle that is dark, does not bleed and does not contract when pinched. What is the most important step in preventing infection?`,
      options: [
        `Intravenous antibiotics continued for 2 weeks`,
        `Primary closure of the wound after irrigation`,
        `Thorough surgical debridement of all devitalised tissue and foreign material`,
        `Application of povidone-iodine soaked gauze into the wound`,
        `Human tetanus immunoglobulin`,
      ],
      correctAnswer: 2,
      explanation: `In contaminated traumatic wounds, debridement of dead tissue and foreign material is the most important measure for preventing infection; antibiotics cannot reach dead tissue. The muscle described fails the colour, consistency, contractility and capillary bleeding tests and must be excised. Primary closure of such a wound is dangerous. Concentrated antiseptic in the wound damages healthy tissue. Tetanus prophylaxis is necessary but does not prevent bacterial wound infection.`,
    },
    {
      id: 'q20',
      question: `Which cell is considered essential to normal wound healing, such that its depletion severely impairs repair?`,
      options: [
        `Neutrophil`,
        `Mast cell`,
        `Lymphocyte`,
        `Macrophage`,
        `Eosinophil`,
      ],
      correctAnswer: 3,
      explanation: `Macrophages coordinate healing by debriding dead tissue, killing organisms and releasing growth factors that recruit fibroblasts and drive angiogenesis. Experimental wounds heal poorly without macrophages. Neutrophils clear bacteria early, but clean wounds can heal without them. Mast cells, lymphocytes and eosinophils play supporting or modulating roles but are not essential. This explains why corticosteroids, which suppress macrophage function, impair healing so markedly.`,
    },
    {
      id: 'q21',
      question: `A 68-year-old man with a body mass index of 38 kg/m² is to undergo open repair of an abdominal aortic aneurysm through a midline laparotomy. Which measure has guideline support to reduce her risk of incisional hernia?`,
      options: [
        `Prophylactic mesh reinforcement of the fascial closure`,
        `Layered closure of peritoneum and fascia`,
        `Interrupted fascial closure with polyglactin`,
        `Routine subcutaneous drain`,
        `Retention sutures through all layers in every case`,
      ],
      correctAnswer: 0,
      explanation: `Patients with abdominal aortic aneurysm and obesity are at high risk of incisional hernia, and guidelines suggest that prophylactic mesh reinforcement reduces this risk. Layered closure has no advantage over mass closure. Interrupted closure with a rapidly absorbable suture is inferior to continuous slowly absorbable closure. Subcutaneous drains do not reduce hernia or SSI. Routine retention sutures cause pain and skin damage and have weak evidence for benefit.`,
    },
    {
      id: 'q22',
      question: `What is the main mechanism by which delayed primary closure reduces infection in contaminated wounds?`,
      options: [
        `It allows antibiotic levels in the wound to reach their peak`,
        `It ensures the wound has completed remodelling before closure`,
        `It allows type I collagen to replace type III before closure`,
        `It allows the wound to contract to a smaller size`,
        `It avoids trapping bacteria until local defences and capillaries are established`,
      ],
      correctAnswer: 4,
      explanation: `Leaving the skin open for about 3–5 days allows exudate to drain and the wound to develop its own capillary network and neutrophil defences. Closure then no longer traps an expanding bacterial inoculum in a closed space. Antibiotic levels are not the mechanism. Remodelling and replacement of type III by type I collagen take weeks to months, far longer than 3–5 days. Contraction does occur but is not the reason for delayed closure.`,
    },
    {
      id: 'q23',
      question: `A 55-year-old woman has a chronic discharging sinus in her right paramedian laparotomy scar 9 months after surgery. A probe passes to the fascia. What is the most likely cause?`,
      options: [
        `Marjolin ulcer`,
        `Enterocutaneous fistula`,
        `Infected braided non-absorbable suture`,
        `Tuberculous lymphadenitis`,
        `Retained absorbable suture`,
      ],
      correctAnswer: 2,
      explanation: `A chronic discharging sinus leading to the fascial layer months after surgery is classically a suture sinus caused by an infected braided non-absorbable suture such as silk. It heals only when the suture is removed. A Marjolin ulcer is malignancy in a long-standing scar, usually after many years. An enterocutaneous fistula discharges bowel content. Tuberculous lymphadenitis is not related to a scar, and absorbable sutures would have been absorbed by this time.`,
    },
    {
      id: 'q24',
      question: `In a busy Nigerian district hospital without commercial negative pressure devices, a 40-year-old man has a large clean granulating wound after debridement of a thigh abscess. Which approach is most appropriate?`,
      options: [
        `Daily dressing with eusol and hypochlorite solution`,
        `Improvised negative pressure with gauze, a perforated drain, occlusive film and low wall suction`,
        `Daily irrigation with hydrogen peroxide`,
        `Leaving the wound exposed without a dressing`,
        `Immediate referral for free flap reconstruction`,
      ],
      correctAnswer: 1,
      explanation: `Improvised negative pressure using gauze, a perforated drain, occlusive film and low wall suction has been used successfully in resource-limited settings to reduce exudate, promote granulation and prepare wounds for grafting or closure. Eusol, hypochlorite and hydrogen peroxide damage granulation tissue. Leaving the wound exposed promotes drying and contamination. A clean granulating thigh wound can usually be closed or grafted locally and does not need a free flap.`,
    },
    {
      id: 'q25',
      question: `A 68-year-old woman on long-term prednisolone for rheumatoid arthritis is to undergo elective abdominal surgery. Which statement about her wound healing is most accurate?`,
      options: [
        `Steroids increase wound tensile strength by stimulating fibroblasts`,
        `Her sutures should be removed earlier than usual to reduce infection`,
        `Steroids impair healing only when started after the operation`,
        `Steroids impair macrophage function and collagen synthesis; vitamin A may partly reverse the effect`,
        `Abrupt withdrawal of steroids before operation is recommended to improve healing`,
      ],
      correctAnswer: 3,
      explanation: `Corticosteroids suppress macrophage function, fibroblast proliferation, collagen synthesis and contraction, and the effect is greatest when they are present at the time of wounding. Vitamin A may partly reverse their inhibitory effect on healing. Steroids do not increase tensile strength. Sutures should be removed later, not earlier, in patients on steroids. Abrupt withdrawal risks adrenal crisis, and these patients may need perioperative steroid cover instead.`,
    },
  ],
};

export default article;
