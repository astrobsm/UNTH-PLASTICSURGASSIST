import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Suturing Techniques and Suture Removal: Principles and Practice of Wound Closure`,

  overview: `Closing a wound is one of the first procedures a medical student is allowed to perform and one of the last that a surgeon stops thinking about. Every house officer in a Nigerian teaching hospital will close lacerations in the emergency room, repair episiotomies and close the skin of laparotomy and hernia wounds, often at night and often without a senior standing beside them. The scar that results is the only part of the operation the patient will ever see, and patients, families and colleagues judge the surgeon by it. A wound that is closed badly may become infected, may open, may leave a cross-hatched "railroad track" scar, or, in the abdomen, may give way completely as a burst abdomen or slowly as an incisional hernia years later.

Good wound closure is not about one clever stitch. It rests on a short list of principles that apply from the face to the abdominal wall: assess the wound and the patient before you pick up a needle; decide whether the wound should be closed at all; clean and debride it; achieve haemostasis; close dead space without strangling tissue; bring the edges together accurately and slightly everted, without tension; choose the smallest suitable suture and needle; tie a secure knot without crushing the skin; protect the wound afterwards; and remove the sutures at the right time and in the right way. Each of these steps has a scientific basis in skin anatomy, the biology of wound healing and the mechanics of sutures and knots, and each has typical errors that produce typical complications.

This lecture builds the subject in that order. It begins with definitions and the ways wounds heal, revises the anatomy of skin and the biology that determines when sutures can safely come out, and summarises the properties of suture materials and needles insofar as they govern technique. It then covers instruments and handling, knot tying, wound preparation and local anaesthesia, and the individual suture techniques (interrupted, mattress, buried dermal, continuous and subcuticular), followed by closure of the abdominal wall, closure at special sites, and the alternatives to sutures (staples, tissue adhesive and adhesive strips). Postoperative wound care and suture removal are treated in detail because they are poorly taught and commonly done wrong. The lecture ends with complications, special groups (children, the elderly, pregnant women and keloid-prone patients) and the realities of wound closure in a resource-limited setting.

The core is pitched at the level expected in the MBBS final examination, where candidates are asked to describe and demonstrate common sutures, explain how to remove them and state when. The extra depth on suture mechanics, abdominal wall closure and the evidence behind modern practice is what a junior resident needs for the Part I (membership) examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria, where viva and OSCE stations on sutures, needles and knots are standard.`,

  learningObjectives: [
    `Define healing by primary, delayed primary and secondary intention, and decide which a given wound should be allowed.`,
    `Explain how skin anatomy, relaxed skin tension lines and the phases of wound healing determine closure technique and the timing of suture removal.`,
    `Classify suture materials and needles, and select an appropriate suture size, material and needle for wounds at different sites.`,
    `Describe and demonstrate the simple interrupted, vertical and horizontal mattress, buried dermal, simple continuous and subcuticular sutures, and state the indications for each.`,
    `Tie secure square and surgeon's knots by hand and with instruments, and state the number of throws needed for common materials.`,
    `Prepare a wound for closure safely, including irrigation, debridement, haemostasis, tetanus prophylaxis and safe doses of local anaesthetic.`,
    `Close a midline laparotomy wound using the small-bites technique and explain the suture length to wound length ratio.`,
    `Remove sutures, staples and subcuticular sutures correctly, state the usual timing by body site and recognise when removal should be delayed.`,
    `Recognise and manage the complications of wound closure, including infection, dehiscence, suture marks, stitch sinus and abnormal scarring.`,
  ],

  sections: [
    {
      title: `Definitions and the Ways Wounds Heal`,
      content: `A **wound** is a breach in the continuity of skin or other tissue. **Wound closure** is any procedure that brings the edges of a wound together so that it can heal. A **suture** (as a noun) is a strand of material used to hold tissue together; as a verb it means the act of stitching. A **ligature** is a strand tied around a vessel or duct to occlude it, and a **suture ligature** (transfixion stitch) is a ligature anchored by passing the needle through the tissue first so that it cannot slip off. **Approximation** means bringing tissue edges together; **apposition** means bringing like layers to like layers (dermis to dermis, fascia to fascia).

Closure is never an end in itself. The goal is a healed wound that is strong, free of infection and as inconspicuous as the site allows, achieved at the lowest risk to the patient. Sometimes the right decision is not to close at all.`,
      subsections: [
        {
          title: `Primary, delayed primary and secondary intention`,
          content: `| Type of healing | What happens | Typical wounds |
| --- | --- | --- |
| Primary intention | Edges are apposed at the time of injury or operation; minimal granulation; fine linear scar | Clean surgical incisions; clean, fresh lacerations |
| Delayed primary closure (tertiary intention) | Wound is cleaned and left open, then closed after a few days once contamination is controlled | Contaminated traumatic wounds, many bite wounds, dirty abdominal skin after faecal peritonitis |
| Secondary intention | Wound is left open and heals by granulation, contraction and epithelialisation | Abscess cavities, pilonidal wounds left open, wounds with tissue loss, heavily infected wounds |
| Secondary closure | A wound that has broken down or granulated is closed or grafted later | Dehisced infected wounds, large granulating defects |

Delayed primary closure is traditionally performed on about the fourth or fifth day, when the wound has passed through the early inflammatory phase, bacterial counts have fallen and the base is clean and red. Wounds that heal by secondary intention take longer, contract more and leave wider scars, but they are far less likely to form an abscess under a closed skin.`,
        },
        {
          title: `Which wounds should not be closed primarily`,
          content: `- Wounds with gross contamination that cannot be cleaned (soil, faeces, farm injuries), especially if old.
- Most bite wounds of the hand, and human bites anywhere except the face.
- Puncture wounds, where the track cannot be irrigated.
- High-velocity gunshot and blast wounds, which need debridement and delayed closure.
- Wounds with established infection or abscess formation.
- Crush and degloving injuries where viability of the skin is uncertain.
- Wounds that can only be closed under tension, which need a flap, a graft or delayed closure instead.

The facial exception is important: the face has an excellent blood supply, infections are uncommon and scars matter greatly, so most facial lacerations, including dog bites, are closed primarily after meticulous irrigation and debridement.`,
        },
        {
          title: `Classification of surgical wounds by contamination`,
          content: `The traditional classification of operative wounds (used by the CDC and in Bailey and Love) predicts the risk of surgical site infection and guides both antibiotic prophylaxis and the decision to close the skin.

| Class | Definition | Examples | Traditionally quoted infection risk |
| --- | --- | --- | --- |
| I Clean | No inflammation; respiratory, alimentary, genital and urinary tracts not entered | Hernia repair, thyroidectomy, excision of a lump | About 1–2% |
| II Clean-contaminated | A hollow viscus entered under controlled conditions without unusual spillage | Elective cholecystectomy, elective bowel resection, caesarean section | Below about 10% |
| III Contaminated | Open, fresh traumatic wounds; gross spillage from the gut; major break in asepsis; acute non-purulent inflammation | Fresh laceration with soil, appendicectomy for inflamed appendix | About 15–20% |
| IV Dirty | Old traumatic wounds with devitalised tissue; existing clinical infection or perforated viscus | Faecal peritonitis, typhoid perforation, drained abscess | About 30–40% or more |

The figures are old, approximate and vary with the series; modern prophylaxis lowers them. The practical lesson is that class I and II wounds are closed primarily, while for many class IV wounds the fascia is closed and the skin and subcutaneous tissue are left open for delayed primary closure.`,
        },
        {
          title: `How common is the problem`,
          content: `Lacerations are among the commonest reasons for attendance at any emergency department, and in Nigerian hospitals road traffic injuries, assaults, falls and domestic and farm injuries supply a steady stream of wounds needing closure. Surgical site infection is the commonest health care-associated infection in low- and middle-income countries according to the World Health Organization, which reports that it affects a substantial proportion of operated patients in some surveys, far more than in high-income settings. Incisional hernia is commonly reported in roughly 10–20% or more of patients followed up for several years after a midline laparotomy, and burst abdomen, although much less frequent, still carries a substantial mortality. Precise local figures vary widely between hospitals and should be taken from your own unit's audit rather than assumed.`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Biology of Wound Closure`,
      content: `Every suture technique is an answer to a question about anatomy or biology. Why do skin edges invert? Why do some scars stretch? Why can facial sutures come out on the fourth day but back sutures need two weeks? The answers lie in the structure of skin, its tension lines and the time course of wound healing.`,
      subsections: [
        {
          title: `Structure of the skin and subcutaneous tissue`,
          content: `The **epidermis** is a stratified squamous epithelium without blood vessels; it regenerates quickly and seals a well-apposed incision within about 24–48 hours. The **dermis** is the strength layer: a dense network of type I collagen with blood vessels, nerves and skin appendages. It is the dermis, not the epidermis, that holds a suture, and accurate dermal apposition is what produces a fine scar. Beneath it lies the **subcutaneous fat**, which has little strength and holds sutures poorly; sutures in fat mainly obliterate dead space and add little to wound strength. Deeper still lie the **superficial fascia** (Scarpa's fascia on the abdomen, the galea on the scalp, the platysma in the neck) and the **deep fascia**, which in the abdomen and limbs is the layer that carries load.

Skin thickness varies enormously. Eyelid skin is less than 1 mm thick, facial skin is thin and richly vascular, while the skin of the back, palm and sole is thick with a deep dermis. Skin over the shin in the elderly can be as thin as tissue paper. Suture size, bite size and timing of removal all follow from these differences.`,
        },
        {
          title: `Relaxed skin tension lines`,
          content: `**Langer's lines** were described from the shape of puncture wounds in cadavers. In living patients, the more useful guide is the **relaxed skin tension lines** (RSTL), which run perpendicular to the pull of the underlying muscles and usually lie in the natural skin creases (forehead lines, nasolabial fold, neck creases, flexion creases of joints). Incisions and lacerations that run parallel to the RSTL are under little tension and heal with narrow scars. Wounds that cross them gape, are under tension and are more likely to stretch or become hypertrophic.

Practical consequences: plan elective incisions along the RSTL; when excising a skin lesion, orient the long axis of the ellipse (about three times as long as it is wide, with apical angles of about 30 degrees) along the lines; and expect wounds that cross joints at right angles, or cross the presternal and deltoid areas, to give poorer scars.`,
        },
        {
          title: `Wound healing and tensile strength`,
          content: `Wound healing passes through overlapping phases. The **haemostasis and inflammatory phase** (the first few days) brings platelets, neutrophils and macrophages; the wound has almost no intrinsic strength and is held entirely by sutures and fibrin. In the **proliferative phase** (roughly the first to the third week) fibroblasts lay down collagen, new capillaries form and epithelium bridges the surface; strength rises steeply. The **remodelling phase** lasts many months, during which type III collagen is replaced by type I and cross-linking increases.

Wound strength is commonly quoted as only a few per cent of normal skin at the end of the first week, about a fifth at three weeks, and reaching a maximum of roughly 80% of uninjured skin after several months; a scar never regains full strength. This explains three clinical rules. First, skin sutures are removed before the wound has full strength, so the wound must be supported by deeper sutures or adhesive strips where tension is high. Second, sites with a rich blood supply (face, scalp) heal faster and allow earlier removal. Third, fascial closure of the abdomen must rely on suture material that keeps its strength for many weeks, because the fascia takes far longer than skin to regain strength.`,
        },
        {
          title: `Factors that impair healing`,
          content: `| Category | Factors |
| --- | --- |
| Local | Infection, foreign body, necrotic tissue, haematoma or seroma, tension, poor blood supply, previous radiotherapy, repeated movement over a joint |
| Systemic | Diabetes mellitus, malnutrition and hypoalbuminaemia, anaemia, jaundice, uraemia, advanced malignancy, old age |
| Drugs | Corticosteroids, cytotoxic chemotherapy, some biological agents |
| Social | Smoking, poor hygiene, inability to keep the wound clean and dry |
| Infection-related | Uncontrolled HIV infection, sepsis elsewhere |

When several of these are present, the surgeon should expect slow healing, choose techniques that tolerate it (interrupted rather than continuous skin sutures, slowly absorbable fascial sutures) and leave skin sutures in longer.`,
        },
      ],
    },
    {
      title: `Suture Materials and Needles for Technique Choice`,
      content: `The detailed chemistry of suture materials belongs elsewhere in the library; what matters here is how the properties of a suture and needle change the way it is used. The ideal suture would be strong for exactly as long as the wound needs it, handle easily, hold a knot securely, provoke no tissue reaction, resist infection and be cheap. No suture achieves all of these, so the choice is always a compromise.`,
      subsections: [
        {
          title: `Classification of sutures`,
          content: `| Property | Options | Clinical meaning |
| --- | --- | --- |
| Fate in tissue | Absorbable or non-absorbable | Absorbable for buried layers and where removal is impractical; non-absorbable for skin (removed) and where permanent strength is needed |
| Origin | Natural (catgut, silk) or synthetic (polyglactin, polydioxanone, poliglecaprone, nylon, polypropylene) | Natural materials provoke more inflammation and are absorbed less predictably |
| Structure | Monofilament or multifilament (braided) | Monofilament passes smoothly and harbours fewer bacteria but has more memory and needs more throws; braided handles and knots well but can wick bacteria |
| Coating | Coated or uncoated, some antibacterial-coated | Coating reduces drag; antibacterial coating may reduce surgical site infection |

| Suture | Type | Approximate strength profile | Common uses |
| --- | --- | --- | --- |
| Plain catgut | Natural, absorbable | Strength lost within about 7–10 days | Mucosa, now largely replaced |
| Chromic catgut | Natural, absorbable | Strength lost within about 2–3 weeks | Mucosa, perineum in many Nigerian units |
| Polyglactin 910 (Vicryl) | Synthetic braided, absorbable | About half of strength left at 3 weeks; absorbed by about 2–3 months | Subcutaneous and dermal sutures, ligatures, bowel |
| Rapidly absorbed polyglactin (Vicryl Rapide) | Synthetic braided, absorbable | Strength largely gone within about 10–14 days | Perineal skin, scalp and skin in children, oral mucosa |
| Poliglecaprone 25 (Monocryl) | Synthetic monofilament, absorbable | Strength largely gone by 3 weeks | Subcuticular skin closure, dermal sutures |
| Polydioxanone (PDS) | Synthetic monofilament, slowly absorbable | Retains useful strength for about 6 weeks | Abdominal fascia, paediatric deep closure |
| Nylon (polyamide) | Synthetic monofilament, non-absorbable | Gradual loss over years in tissue | Skin sutures, mass closure (loop nylon) |
| Polypropylene (Prolene) | Synthetic monofilament, non-absorbable | Permanent | Skin, subcuticular removable sutures, hernia repair, vascular anastomosis |
| Silk | Natural braided, non-absorbable in practice | Slowly degrades | Ligatures, securing drains; poor choice for skin because of reaction and sinus formation |

These figures are approximate and vary with size and manufacturer; always check the packet.`,
        },
        {
          title: `Suture size`,
          content: `Size is expressed in the United States Pharmacopeia (USP) system: the more zeros, the thinner the thread. Size 1 and 0 are used for fascia; 2/0 and 3/0 for ligatures, subcutaneous tissue and skin of the trunk; 4/0 for skin of the limbs and hands; 5/0 for the hand and face; 6/0 for the face and eyelids; and finer sizes for microsurgery. The European (metric) system gives the diameter in tenths of a millimetre. The principle is simple: use the finest suture that will hold the tissue securely, because a thicker suture leaves more foreign material, causes more reaction and leaves more visible marks without making the wound any stronger.`,
        },
        {
          title: `Needles`,
          content: `A surgical needle has three parts: the **point**, the **body** and the **swage** (where the suture is attached; almost all modern needles are atraumatic and swaged, so the needle and thread have nearly the same diameter). Needles vary in curvature, length and cross-section.

| Needle type | Cross-section and features | Uses |
| --- | --- | --- |
| Conventional cutting | Triangular; cutting edge on the inner (concave) curve | Skin; tends to cut towards the wound edge |
| Reverse cutting | Triangular; cutting edge on the outer (convex) curve | Skin, fascia, tough tissue; less likely to cut out through the edge |
| Round-bodied (taper point) | Round; pierces and spreads tissue without cutting | Bowel, peritoneum, vessels, muscle, fat |
| Taper-cut | Cutting tip that becomes round-bodied | Tough fibrous tissue, calcified vessels, tendon |
| Blunt point | Rounded tip that pushes through soft tissue | Liver, kidney, fascia closure to reduce needlestick injury |

Curvature is described as a fraction of a circle. A 3/8 circle needle suits skin, where the surgeon can rotate the wrist freely; a 1/2 circle needle suits deeper and more confined spaces such as the pelvis and the abdominal wall; straight needles are used by hand for some skin and subcuticular closures but increase the risk of needlestick injury. In an OSCE, the candidate should be able to identify a cutting from a round-bodied needle by looking at the point and the cross-section.`,
        },
      ],
    },
    {
      title: `Instruments, Handling and Sharps Safety`,
      content: `Atraumatic technique is the habit of handling tissue as little and as gently as possible. Crushed skin edges die, dead tissue becomes infected, and infection ruins the scar. The instruments are designed to make gentle handling possible, but only if they are used correctly.`,
      subsections: [
        {
          title: `The needle holder`,
          content: `Choose a needle holder whose size matches the needle: fine holders for fine needles, heavier ones for large needles. Grasp the needle with the tip of the jaws at about the junction of its middle and posterior (swaged) thirds, with the needle at right angles to the jaws. Grasping at the swage weakens the needle and may break it; grasping near the point blunts it and reduces the arc available for the bite.

Two grips are taught. In the **ring (thumb and ring finger) grip** the thumb and ring finger sit in the rings and the index finger steadies the shaft; this gives precise control and allows the ratchet to be released easily. In the **palmed grip** the holder rests in the palm and the ratchet is released by pressure of the thenar eminence; it is quicker and gives a smoother rotation but needs practice. Whichever grip is used, the needle is driven by **pronation and supination of the forearm**, following the curve of the needle, not by pushing straight forward, which bends the needle and tears the tissue.`,
        },
        {
          title: `Forceps, scissors and skin hooks`,
          content: `**Toothed (Adson or fine-toothed) forceps** are used on skin because the teeth hold the tissue with a small point of contact; flat non-toothed forceps must be squeezed harder to grip skin and crush it. **Non-toothed forceps** are used on bowel and vessels. The skin edge should be held by the dermis or lifted from beneath, never pinched across the epidermis. In delicate facial skin a **skin hook** is gentler still.

Suture scissors cut threads; dissecting scissors (Metzenbaum, McIndoe) are kept for tissue and should not be blunted on sutures. When cutting sutures, steady the scissors on the other hand, slide the blades down the ends and rotate slightly so the tips can be seen, leaving the planned length of tail.`,
        },
        {
          title: `Sharps safety`,
          content: `Needlestick injury is a real occupational hazard for surgeons and house officers, and HIV, hepatitis B and hepatitis C are all encountered in Nigerian practice. Basic rules:

- Never handle a needle with the fingers; load, reposition and remove it with instruments.
- Do not hold tissue with the fingers while passing a needle towards them; use forceps or a skin hook.
- Pass needle holders and sharps through a **neutral zone** (a kidney dish or marked area) rather than hand to hand.
- Never recap a needle by hand; dispose of sharps immediately into a puncture-resistant container.
- Consider double gloving in long procedures and in patients known to carry blood-borne viruses.
- Know your hospital's post-exposure prophylaxis pathway and use it promptly after any injury.
- Be immunised against hepatitis B.`,
        },
      ],
    },
    {
      title: `Knot Tying`,
      content: `A suture is only as strong as its knot. Most slipped ligatures and most failed closures can be traced to a poorly tied knot rather than a broken thread. Knot tying should be practised until it is automatic, first on a board, then with real sutures of different materials, because each material behaves differently.`,
      subsections: [
        {
          title: `Types of knot`,
          content: `| Knot | Construction | Security and use |
| --- | --- | --- |
| Square (reef) knot | Two throws in opposite directions, laid flat | Secure; the standard surgical knot |
| Granny knot | Two throws in the same direction | Slips; must be avoided |
| Surgeon's knot | First throw is a double throw, followed by a single throw in the opposite direction | Friction of the double throw holds the first throw while the second is laid; useful under tension |
| Slip knot (half hitches) | Throws pulled unevenly so one strand stays straight | Can be slid down to tighten, then must be converted to a square knot with further opposed throws |
| Locking knots (Aberdeen, Roeder and others) | Special constructions | Used to end continuous sutures and in laparoscopic surgery |

A square knot is laid flat by moving the hands in opposite directions across the knot on each throw and pulling the strands in the plane of the knot. If the hands do not cross over between throws, the knot becomes a granny knot. Tension should be applied gently and horizontally; pulling upwards lifts and tears tissue.`,
        },
        {
          title: `Hand ties and instrument ties`,
          content: `**Two-handed ties** are the most secure and give the best control over tension; they are used for ligatures in deep spaces and for important knots. **One-handed ties** are faster and allow the other hand to hold the instrument, but are more prone to forming slip knots. **Instrument ties** with the needle holder are used for most skin sutures; they economise on suture, are quick, and are the technique most junior doctors use most often.

For an instrument tie: hold the long (needle) end in the non-dominant hand, lay the needle holder over it, wrap the suture once (or twice for a surgeon's knot) around the jaws, grasp the short end, and pull the ends in opposite directions so that the knot lies flat. For the second throw, wrap in the opposite direction and pull the short end back across. Repeat for the required number of throws.`,
        },
        {
          title: `Number of throws and length of ends`,
          content: `The number of throws needed depends on the material:

| Material | Typical number of throws |
| --- | --- |
| Silk and other braided non-absorbable | 3 |
| Braided absorbable (polyglactin) | 3–4 |
| Nylon monofilament | 4–5 |
| Polydioxanone and poliglecaprone | 4–5 |
| Polypropylene | 5–6 |

Monofilaments have more "memory" and lower friction, so they need more throws. Ends of buried knots are cut short (about 3 mm for braided material, a little longer for monofilaments to prevent unravelling). Ends of skin sutures are left long enough to grasp at removal (about 5 mm, or longer in hair-bearing areas, where a different colour of suture also helps). The knot of an interrupted skin suture is placed to one side of the wound, not on the wound line, so that it does not irritate the healing edge and can be found and lifted easily.`,
        },
      ],
    },
    {
      title: `Preparing the Wound and the Patient`,
      content: `Most failures of wound closure are decided before the first stitch. A systematic approach prevents missed injuries, unnecessary infection and avoidable medicolegal problems.`,
      subsections: [
        {
          title: `History and examination of the wound`,
          content: `Establish the mechanism (sharp, blunt, crush, bite, burn, gunshot), the time since injury, the environment (clean kitchen knife or farm soil), the possibility of a foreign body (glass, wood, metal), tetanus immunisation status, hand dominance and occupation, and comorbidities and drugs that impair healing. Ask about allergies, including to local anaesthetics and latex.

Examine before anaesthetising: check **distal circulation, sensation and motor function** and document them, because local anaesthesia makes later nerve assessment impossible. Look for tendon injury by testing each tendon against resistance; a lacerated tendon may still move the joint weakly. Explore the wound in a good light and a bloodless field. X-ray wounds that may contain glass or metal; ultrasound can detect wood and plastic, which are radiolucent. Wounds that involve tendons, major nerves, vessels, joints, the lacrimal apparatus, the parotid duct or the eyelid margin should be referred to the appropriate specialist rather than simply closed.`,
        },
        {
          title: `Timing of closure`,
          content: `The traditional "golden period" of six hours has little evidence to support it. The risk of infection rises with time, contamination and poor blood supply, but many clean wounds can be closed safely up to about 12–24 hours after injury, and facial and scalp wounds often later still. The decision is individual: an old, dirty wound on the leg of a diabetic is better left open for delayed primary closure, while a clean facial wound of the same age can usually be closed after thorough irrigation.`,
        },
        {
          title: `Tetanus prophylaxis`,
          content: `Every wound is an opportunity for tetanus, which remains a cause of death in Nigeria. Give a tetanus toxoid-containing vaccine to anyone whose immunisation is incomplete, unknown or not recently boosted, according to the national schedule. For tetanus-prone wounds (heavily contaminated, puncture, crush, devitalised tissue, wounds more than a few hours old) in patients who are not fully immunised, also give human tetanus immunoglobulin, typically 250 IU intramuscularly at a different site (higher doses are recommended for heavily contaminated or old wounds). National guidelines differ in detail (some advise immunoglobulin for high-risk wounds even in the fully immunised), so follow the schedule used in your hospital. Tetanus prophylaxis does not replace thorough wound cleaning and debridement, which remove the spores.`,
        },
        {
          title: `Local anaesthesia`,
          content: `Lidocaine (lignocaine) is the usual agent. A 1% solution contains 10 mg/mL. The commonly taught maximum doses are:

| Preparation | Commonly quoted maximum dose |
| --- | --- |
| Lidocaine plain | 3 mg/kg (maximum about 200 mg); some sources allow up to 4.5 mg/kg |
| Lidocaine with adrenaline | 7 mg/kg (maximum about 500 mg) |
| Bupivacaine plain | 2 mg/kg (maximum about 150 mg) |

Sources differ slightly; know the figures used in your hospital and always calculate the dose in milligrams before drawing up, especially in children. Pain of injection is reduced by using a fine needle (25–27 gauge), injecting slowly, injecting through the wound edge rather than intact skin, warming the solution, and buffering it with sodium bicarbonate (commonly 1 mL of 8.4% bicarbonate to 10 mL of lidocaine, mixed just before use). Aspirate before injecting to avoid intravascular injection.

Adrenaline prolongs the block and reduces bleeding. Traditional teaching forbade it in fingers, toes, the nose, the ear and the penis; more recent evidence suggests that dilute adrenaline is safe in healthy digits, but practice and guidelines differ and it should be avoided where circulation is already compromised. Digital ring blocks and field blocks reduce the volume needed for large wounds. Recognise the signs of local anaesthetic systemic toxicity (perioral tingling, tinnitus, light-headedness, confusion, seizures, arrhythmias and cardiovascular collapse). Stop injecting, call for help, secure the airway with 100% oxygen, control seizures with a benzodiazepine and start cardiopulmonary resuscitation if needed. Give 20% lipid emulsion: the AAGBI (now Association of Anaesthetists) guidance is an intravenous bolus of 1.5 mL/kg over about one minute followed by an infusion of 15 mL/kg/hour, with repeat boluses if needed. Know where lipid emulsion is kept before you start a large infiltration.`,
        },
        {
          title: `Irrigation, debridement and haemostasis`,
          content: `**Irrigation** is the most important step in preventing infection. Use generous volumes of sterile saline, or clean drinking-quality tap water, which performs as well for simple lacerations. Moderate pressure, such as that from a 20–30 mL syringe through an 18 or 19 gauge cannula, removes bacteria and debris more effectively than pouring. Antiseptics such as povidone-iodine are used on the surrounding skin; strong antiseptics inside the wound damage tissue.

**Debridement** removes devitalised and grossly contaminated tissue and foreign bodies. Jagged, contused edges may be trimmed to clean, vertical edges that can be apposed accurately, but on the face trimming must be minimal because tissue is precious and survives remarkably well.

**Haemostasis** is achieved by pressure, elevation, ligation or diathermy of bleeding vessels. A haematoma under a closed wound separates the edges, provides a medium for bacteria and is a common cause of wound breakdown. Blind clamping in a bleeding wound risks injuring nerves; apply pressure, get light and exposure, and identify the vessel. Shaving of hair is unnecessary for most wounds; if hair is in the way, clip it, and never shave the eyebrow, which may not regrow normally.`,
        },
        {
          title: `Consent, positioning and asepsis`,
          content: `Explain the procedure, the expected scar, the risks (infection, dehiscence, poor scarring, keloid) and the plan for removal, and obtain consent. Position the patient lying down, because vasovagal fainting during wound repair is common, and position yourself comfortably with the wound at a convenient height and good light. Prepare and drape the area, wear sterile gloves and use sterile instruments. Ensure all instruments, sutures and dressings are ready before starting.`,
        },
      ],
    },
    {
      title: `Interrupted Suture Techniques`,
      content: `Interrupted sutures are tied individually. If one cuts out or one part of the wound becomes infected, the rest of the closure holds, and individual sutures can be removed to drain a collection. Interrupted sutures also allow fine adjustment of each segment of the wound. They take longer to place than continuous sutures.`,
      subsections: [
        {
          title: `General principles of placement`,
          content: `- Enter the skin with the needle at right angles (90 degrees) to the surface, so that the bite takes more tissue deep than superficially.
- Follow the curve of the needle by rotating the wrist.
- The bite should be **wider at the base than at the surface** (flask-shaped), which everts the edges; a bite that is narrower at the base inverts them.
- Take the same depth and distance from the edge on both sides, so that the edges lie at the same level without a step.
- The distance from the edge is roughly equal to the thickness of the skin: about 1–2 mm on the face, and about 3–5 mm on the trunk and limbs.
- Space sutures roughly as far apart as each bite is from the edge, so that the gap between sutures equals the bite width; they are therefore closer on the face and further apart on the back.
- Tie just tightly enough to appose the edges. Wound oedema develops in the first 24 hours, and a suture tied tightly at the start will strangle the skin.
- Aim for slight eversion, because a scar contracts and flattens as it matures; an inverted wound heals with a depressed scar.

A useful method is to "halve" a long wound: place the first suture in the middle, then halve each remaining segment, which prevents a dog ear at one end.`,
        },
        {
          title: `Simple interrupted suture`,
          content: `This is the workhorse of skin closure. The needle enters on one side, passes through the dermis, crosses the wound at the same depth and exits on the other side at an equal distance from the edge, and the knot is tied and laid to one side. In deep wounds it may be done in two stages (passing the needle out in the middle of the wound) to keep the bites symmetrical.

**Indications:** most lacerations and surgical incisions, irregular wounds, and wounds at risk of infection. **Advantages:** simple, versatile, adjustable, and failure of one suture does not open the whole wound. **Disadvantages:** slower than continuous sutures, and leaves suture marks if tied tightly or left too long.`,
        },
        {
          title: `Vertical mattress suture`,
          content: `The vertical mattress is described as **"far-far, near-near"**. A deep, wide bite is taken first, entering about 4–8 mm from the edge and exiting at the same distance on the other side. The needle is then reversed and a shallow, narrow bite is taken back across the wound about 1–2 mm from each edge, emerging on the side where the suture started, and the knot is tied there.

**Indications:** wounds whose edges tend to invert, such as those in lax skin (the neck, the back of the hand, the elderly) or in concave areas; deep wounds where a single suture can close the deep and superficial layers together. **Advantages:** excellent eversion, closes dead space, and holds under moderate tension. **Disadvantages:** slower; four puncture marks per suture, with a higher risk of cross-hatched suture marks; the loop can strangle the skin if tied tightly.`,
        },
        {
          title: `Horizontal mattress suture`,
          content: `The needle passes across the wound as for a simple suture, then re-enters the skin on the side where it has just emerged, 5–10 mm along the wound, and passes back across at the same depth, so that the suture forms a horizontal rectangle and the knot is tied on the side where it started.

**Indications:** wounds under tension, because the suture spreads the load over a larger area of skin; thick skin such as the palm and sole; friable skin; and oozing edges, because it has a haemostatic effect. It is also used to hold fascia and to approximate edges temporarily. **Disadvantages:** it can cause **ischaemia of the enclosed skin** if tied tightly, and may produce marked suture lines. It everts edges well, sometimes excessively.

The **half-buried horizontal mattress (corner or tip stitch)** is a variant in which the dermal part of the stitch passes horizontally through the dermis of a flap tip without emerging through its surface. It secures the tip of a V-shaped or stellate flap with minimal strangulation of its delicate blood supply.`,
        },
        {
          title: `Buried dermal (deep) sutures`,
          content: `A buried dermal suture places the knot deep, away from the skin surface, so that the knot does not interfere with epidermal healing and is not felt or extruded. The needle enters **deep** on the first side and emerges **superficially** in the dermis; on the opposite side it enters **superficially** and exits **deep**, so that both ends emerge at the base of the wound and the knot can be tied and buried. Absorbable material (polyglactin or poliglecaprone, commonly 3/0 to 5/0) is used.

**Indications:** to take tension off the skin in wounds of the trunk and limbs; to close dead space; and as the first layer of a layered closure, after which the epidermis is apposed with fine sutures, strips or adhesive. Buried sutures remain after skin sutures are removed, so they support the wound during the weeks in which its own strength is low. **Cautions:** too many buried sutures leave excessive foreign material and increase infection risk; avoid them in contaminated wounds; place knots deep so they do not "spit" through the scar.`,
        },
        {
          title: `Comparison of interrupted techniques`,
          content: `| Technique | Best for | Main advantage | Main drawback |
| --- | --- | --- | --- |
| Simple interrupted | Most wounds | Simple, adjustable, partial removal possible | Slower than continuous |
| Vertical mattress | Inverting edges, lax skin, deep wounds | Eversion and closure of dead space | Four marks per suture; strangulation |
| Horizontal mattress | Tension, thick skin, oozing edges | Spreads tension, haemostatic | Skin ischaemia if tight |
| Half-buried horizontal mattress | Flap tips and corners | Preserves the tip's blood supply | Technically demanding |
| Buried dermal | Tension relief, layered closure | Support after skin sutures are removed | Foreign material; spitting knots |`,
        },
      ],
    },
    {
      title: `Continuous and Subcuticular Techniques`,
      content: `Continuous (running) sutures use one length of thread with a knot at each end. They are quick, distribute tension evenly along the wound and use less material, which matters where sutures are scarce. Their weakness is that a break or a cut anywhere loosens the whole line, and an infected segment cannot be opened without undoing the closure.`,
      subsections: [
        {
          title: `Simple continuous suture`,
          content: `The first bite is tied as a simple interrupted suture, but the long end is not cut. Successive bites are then taken at equal intervals, each crossing the wound at right angles beneath the skin and diagonally on the surface, and the last loop is tied to the free end. Tension should be even; pulling each loop too tight creates a "purse-string" effect and puckers the wound.

**Uses:** long, straight, clean wounds with little tension; scalp wounds (where it is also haemostatic); and deep layers such as the peritoneum and the abdominal fascia (see the next section).`,
        },
        {
          title: `Continuous locking (blanket) suture`,
          content: `Each loop is passed through the preceding loop before the next bite, so that the suture locks at each step. Locking gives good haemostasis and prevents the line from pulling into a purse-string. It is used for scalp wounds and some mucosal repairs, but it can strangle tissue and is less suitable where the cosmetic result matters. In perineal repair after childbirth, randomised evidence summarised in a Cochrane review favours a continuous **non-locking** technique for the vagina and perineal muscles, which causes less short-term pain than interrupted sutures.`,
        },
        {
          title: `Subcuticular (intradermal) suture`,
          content: `The subcuticular suture runs entirely within the dermis, parallel to the skin surface, in horizontal bites taken alternately from each side of the wound. Each bite enters the dermis directly opposite, or slightly behind, the exit point of the previous bite on the other side, so that the edges are drawn together without overlapping. No suture crosses the skin surface, so there are no suture marks.

- With **absorbable** monofilament (poliglecaprone 3/0 or 4/0 is popular), the ends are buried with knots and nothing is removed.
- With **non-absorbable** monofilament (polypropylene or nylon), the ends emerge beyond each end of the wound and are secured with knots, beads or adhesive strips; the suture is withdrawn at removal.
- For long wounds, the suture can be brought out to the surface every 8–10 cm as a loop, so that removal can be done in segments.

**Indications:** clean, straight incisions under little tension where the cosmetic result matters: the neck (thyroidectomy), the groin (hernia), the lower abdomen (caesarean section, appendicectomy), breast and many paediatric incisions. **Limitations:** it does not close dead space or hold under tension, so a deep dermal or subcutaneous layer is often placed first; it is difficult in thin or irregular skin; and if the wound becomes infected, the whole suture may have to be removed.`,
        },
        {
          title: `Continuous versus interrupted`,
          content: `| Feature | Continuous | Interrupted |
| --- | --- | --- |
| Speed | Faster | Slower |
| Suture used | Less | More |
| Tension distribution | Even along the wound | Concentrated at each suture |
| Effect of one break | Whole line may loosen | Only one segment affected |
| Drainage of local infection | Difficult without opening the line | Remove one or two sutures |
| Adjustment of irregular wounds | Limited | Easy |
| Best use | Long, straight, clean wounds; fascia | Irregular, contaminated or high-risk wounds |`,
        },
      ],
    },
    {
      title: `Closure of the Abdominal Wall`,
      content: `Closure of a laparotomy wound is one of the commonest procedures a surgical trainee performs and one of the most consequential. Early failure produces a **burst abdomen** (complete fascial dehiscence with evisceration), which carries a substantial mortality, and late failure produces an **incisional hernia**, which may affect a large proportion of midline laparotomies on long follow-up. Both are strongly influenced by technique.`,
      subsections: [
        {
          title: `Mass closure and the suture length ratio`,
          content: `Modern closure of the midline is a **single-layer continuous mass closure** of the linea alba (and, in some techniques, the adjacent rectus sheath), not a layered repair of peritoneum, muscle and fascia. The peritoneum does not need to be closed separately.

In 1976 Jenkins analysed burst abdomens mechanically and showed that a wound lengthens by up to about 30% when the abdomen distends. A continuous suture must therefore contain enough slack to accommodate this without cutting through. He proposed that the **suture length should be at least four times the wound length** (SL:WL ratio of at least 4 to 1). To check it, measure the wound before closing and the suture left over afterwards. Ratios below 4 to 1 are associated with more incisional hernias; ratios that are very high, achieved by taking huge bites, are also harmful.`,
        },
        {
          title: `Small bites versus large bites`,
          content: `Traditional teaching was "large bites": about 1 cm from the edge and 1 cm apart, with a heavy suture. Work from Sweden by Israelsson, Millbourn and colleagues showed that large bites include muscle and fat, which become necrotic and allow the suture to loosen, and that **small bites** taken only through the aponeurosis, about 5–8 mm from the edge and about 4–5 mm apart, gave fewer wound infections and fewer incisional hernias.

The multicentre **STITCH trial** (Deerenberg and colleagues, Lancet 2015) randomised patients undergoing elective midline laparotomy to small bites (5 mm from the edge and 5 mm apart, with 2/0 polydioxanone on a small needle) or large bites (1 cm and 1 cm, with size 1 polydioxanone). The small-bites group had significantly fewer incisional hernias at one year, with no increase in harm. The **European Hernia Society guidelines** (2015) recommend a continuous technique with a slowly absorbable suture and an SL:WL ratio of at least 4 to 1 for elective midline incisions, and suggest the small-bites technique (a weaker recommendation at the time, because the evidence came mainly from a few trials). The same guidelines advise against routine separate closure of the peritoneum and against rapidly absorbable sutures for the fascia. Evidence for small bites in emergency laparotomy is less mature, although many surgeons now use it there too.`,
        },
        {
          title: `Practical steps of small-bites closure`,
          content: `1. Check that packs, instruments and needles are correct before starting the closure.
2. Measure the length of the wound.
3. Use a slowly absorbable monofilament (for example 2/0 polydioxanone on a small 1/2 circle needle for the small-bites technique); loop sutures of size 1 polydioxanone or nylon are widely used for traditional mass closure.
4. Begin at each end with a secure knot, protecting the bowel with a malleable retractor or the assistant's hand.
5. Take bites through the aponeurosis only, about 5–8 mm from the edge, at intervals of about 4–5 mm, avoiding fat and muscle.
6. Keep tension firm but not strangulating; the edges should be apposed, not crushed.
7. Tie the two ends together in the middle, or use a secure loop-to-end knot, and bury the knot.
8. Measure the remaining suture and calculate the SL:WL ratio; it should be at least 4 to 1.
9. Close the skin with interrupted sutures, staples or a subcuticular suture, according to contamination.

In heavily contaminated wounds (for example faecal peritonitis or typhoid perforation, both common in our setting), the fascia is closed as above but the skin is often left open for delayed primary closure, which reduces superficial surgical site infection.`,
        },
        {
          title: `Burst abdomen and tension sutures`,
          content: `A burst abdomen classically presents around the seventh to tenth postoperative day, often heralded by a **serosanguinous ("pink") discharge** from an apparently intact wound, sometimes after coughing or straining. Risk factors include emergency surgery, sepsis, malnutrition, hypoalbuminaemia, anaemia, jaundice, uraemia, malignancy, chest infection with coughing, obesity, steroid therapy and poor technique (suture cutting out, knot slipping, inadequate SL:WL ratio).

Management: reassure the patient, cover the bowel with sterile saline-soaked packs, give analgesia and resuscitate, then return to theatre for closure, usually with a mass closure technique, sometimes with retention sutures, or with a temporary abdominal closure if the bowel is oedematous and closure would cause intra-abdominal hypertension.

**Tension (retention) sutures** are heavy non-absorbable sutures placed through all layers of the abdominal wall, far from the edges, often over bolsters. They were once widely used to prevent dehiscence, but evidence that they help is limited and they cause pain and skin damage; they are now reserved for selected high-risk or re-closure situations.`,
        },
      ],
    },
    {
      title: `Closure at Special Sites`,
      content: `General principles apply everywhere, but each region has anatomical features that change the technique. The table summarises usual choices for skin closure in adults; children and special situations are discussed later.

| Site | Usual skin suture | Notes |
| --- | --- | --- |
| Face | 5/0 or 6/0 nylon or polypropylene, interrupted | Minimal debridement; precise alignment of landmarks |
| Eyelid | 6/0 or finer | Lid margin and canalicular injuries go to the eye surgeon |
| Lip | 5/0 or 6/0 skin; absorbable for mucosa and muscle | First key suture at the vermilion border |
| Oral mucosa and tongue | 4/0 rapidly absorbable | Many small intra-oral wounds heal without sutures |
| Scalp | 3/0 nylon, staples, or continuous suture | Repair the galea; haemostatic closure |
| Neck | 4/0 or 5/0, or subcuticular | Repair platysma; good scars along skin creases |
| Trunk and back | 3/0 or 4/0 with buried dermal layer | High tension; prone to stretched and keloid scars |
| Limbs | 4/0 nylon | Assess tendons, nerves and vessels first |
| Hand and fingers | 4/0 or 5/0 nylon, interrupted | Never miss a tendon or digital nerve injury |
| Palm and sole | 3/0 or 4/0, horizontal mattress useful | Thick skin; slow healing |`,
      subsections: [
        {
          title: `The face`,
          content: `Facial wounds heal quickly and resist infection because of the blood supply, but the scar is on display. Debride sparingly, irrigate thoroughly, close in layers where needed (muscle with absorbable sutures, then fine dermal and skin sutures) and align landmarks exactly. The **eyebrow** is never shaved, and its margins act as landmarks. Through-and-through cheek wounds need repair of the mucosa, muscle and skin, and assessment of the **facial nerve** and **parotid duct** (a line from the tragus to the midpoint of the upper lip marks the duct). Wounds of the nose and ear involving cartilage need the cartilage covered and the perichondrium preserved; an untreated haematoma of the ear leads to "cauliflower ear".`,
        },
        {
          title: `The lip`,
          content: `A lip laceration that crosses the **vermilion border** (the junction of the red lip with the skin) must be aligned exactly, because a misalignment of even 1 mm produces a visible step. The first key suture is placed precisely at the vermilion border to restore this line; the orbicularis oris muscle is then repaired with absorbable sutures, followed by the mucosa and the remaining skin. Marking the border with ink before injecting local anaesthetic helps, because the infiltration blanches and distorts it.`,
        },
        {
          title: `The scalp`,
          content: `The scalp bleeds freely because its vessels are held open by the dense connective tissue in which they run. The layers are skin, connective tissue, aponeurosis (galea), loose areolar tissue and pericranium (the SCALP mnemonic). Palpate the skull through the wound for a fracture. A significant laceration of the galea should be repaired with absorbable sutures, because it maintains the contour and prevents haematoma spreading in the loose layer. The skin is then closed with nylon, staples or a continuous locking suture, which also achieves haemostasis. In children and for simple lacerations, the **hair apposition technique** (twisting strands of hair from each side together and securing them with tissue adhesive) is a described alternative that avoids sutures and removal. Remember that metal staples cause artefact on CT scans of the head.`,
        },
        {
          title: `The hand`,
          content: `The hand is where missed injuries cause the most disability. Before closure, examine and record the function of every flexor and extensor tendon and the sensation on both sides of each digit (two-point discrimination where possible). Explore in a bloodless field with a tourniquet. Lacerations over the knuckles from a punch ("fight bite") are human bites until proved otherwise and must not be closed. Close skin with fine interrupted non-absorbable sutures, avoiding excessive tension, which compromises the circulation of the digit. Nail bed injuries are repaired with fine absorbable sutures, and the nail or a substitute is replaced to splint the nail fold.`,
        },
        {
          title: `Perineum and mucosal surfaces`,
          content: `Mucosal surfaces (mouth, vagina, anal canal) are closed with absorbable sutures so that removal is unnecessary. Rapidly absorbable polyglactin is now preferred to chromic catgut for perineal repair because it causes less pain and needs less suture removal, although catgut is still widely used in Nigeria because of cost. Obstetric anal sphincter injuries need recognition and repair by an experienced operator.`,
        },
      ],
    },
    {
      title: `Alternatives to Sutures`,
      content: `Sutures are not the only way to close skin. Staples, tissue adhesives and adhesive strips each have a place, and choosing well saves time, pain and cost.

| Method | Best for | Avoid in | Advantages | Disadvantages |
| --- | --- | --- | --- | --- |
| Sutures | Almost any wound, especially irregular, deep or tense | None absolutely | Versatile; precise; strong | Slower; need removal; needle injection pain and needlestick risk |
| Staples | Scalp, trunk, limbs, long straight surgical incisions | Face, hands, wounds needing precise alignment; head wounds needing CT | Very fast; low reaction; low infection rate | Less precise; may leave marks; need a remover |
| Tissue adhesive | Small, clean, straight, low-tension wounds, especially in children | Mucosa, hair, joints, high-tension, infected or bite wounds; near the eye without care | Painless; no removal; acts as a dressing | Not strong; slightly higher dehiscence than sutures |
| Adhesive strips | Superficial, low-tension wounds; support after suture removal; fragile skin | Moist, hairy or mobile areas | Cheap; non-invasive; no removal | Fall off; poor in moist areas; no deep closure |`,
      subsections: [
        {
          title: `Skin staples`,
          content: `Stainless steel staples are applied with a disposable stapler while an assistant everts the edges with toothed forceps. The staple should sit with its crossbar slightly above the skin, not pressed into it, to allow for swelling. Staples are quick, cause little tissue reaction and are well suited to long incisions and scalp wounds. They are removed with a dedicated staple remover. In our setting the cost of disposable staplers often makes sutures the more practical choice.`,
        },
        {
          title: `Tissue adhesives`,
          content: `Cyanoacrylate adhesives (2-octyl cyanoacrylate and butyl cyanoacrylate) polymerise on contact with moisture to form a strong film that holds the apposed edges together. A Cochrane review found cosmetic outcomes similar to sutures for simple lacerations, with faster and less painful application, but a small increase in dehiscence. The technique matters: the wound is cleaned and dried, haemostasis achieved, the edges held together (deep sutures can be placed first), and the adhesive painted in several thin layers **on the surface only**, never inside the wound, which causes a foreign body reaction and prevents healing. Protect the eye with gauze and position the patient so that adhesive cannot run into it. The adhesive sloughs off by itself in about 5–10 days; patients should avoid picking at it and should not apply ointments, which dissolve it.`,
        },
        {
          title: `Adhesive strips`,
          content: `Adhesive skin closure strips are applied across the wound at intervals of a few millimetres after the skin has been cleaned and dried; tincture of benzoin on the surrounding skin improves adhesion. They are ideal for superficial wounds under little tension, for the fragile skin of the elderly (especially pretibial flaps) and for supporting a wound after suture removal. They should not be wrapped circumferentially around a digit, where swelling can make them act as a tourniquet.`,
        },
      ],
    },
    {
      title: `Wound Care and Suture Removal`,
      content: `Suture removal is often delegated to the most junior person on the ward or to a nurse without guidance, yet removing sutures too early risks dehiscence, and removing them too late leaves permanent suture marks and increases the risk of stitch sinuses. Timing and technique deserve the same care as placement.`,
      subsections: [
        {
          title: `Postoperative wound care`,
          content: `- Cover a closed wound with a simple sterile dressing for the first 48 hours, during which the epidermis seals the surface.
- After about 48 hours, gentle washing or showering is generally permitted; patients should pat the wound dry and avoid soaking it.
- Elevate injured limbs to reduce oedema, which strains sutures.
- Splint wounds over joints when movement would open them.
- Give the patient clear written instructions on signs of infection (increasing pain, redness, swelling, discharge, fever) and when and where to have sutures removed.
- Antibiotics are not routinely needed for clean, simple lacerations; they are considered for bites, heavily contaminated wounds, open fractures, and immunocompromised patients.`,
        },
        {
          title: `When to remove sutures`,
          content: `Timing depends mainly on the site (blood supply and tension) and the patient's healing capacity. The figures are guides, not rules.

| Site | Usual time of removal in adults |
| --- | --- |
| Eyelid | 3–5 days |
| Face | 3–5 days |
| Neck | 4–7 days |
| Scalp | 7–10 days |
| Chest and abdomen | 7–14 days |
| Back | 10–14 days |
| Upper limb | 7–10 days |
| Lower limb | 10–14 days |
| Over joints (extensor surfaces) | 10–14 days |
| Hand and fingers | 7–10 days (10–14 days over a joint) |
| Palm and sole | 14–21 days |

Children heal faster, and sutures can often be removed a little earlier. Sutures should be left longer in patients with impaired healing: those on steroids, the malnourished, diabetics with poor control, those with jaundice, uraemia, advanced cancer or HIV infection with low CD4 counts, the elderly and those with wounds under tension or in irradiated skin. In such patients a useful approach is to remove **alternate sutures** first, inspect the wound, and remove the rest a few days later, supporting the wound with adhesive strips.

The reason facial sutures come out early is cosmetic: suture marks form when epithelium grows down the suture tracks, and this is visible within about a week. The face has enough blood supply and so little tension that early removal is safe, especially if the wound is supported by strips and buried dermal sutures.`,
        },
        {
          title: `How to remove interrupted sutures`,
          content: `1. Explain the procedure, wash your hands and put on gloves; use a clean (usually aseptic non-touch) technique.
2. Inspect the wound: the edges should be sealed, without gaping, redness or discharge.
3. Clean the wound with saline to remove crusts, which hide the knots.
4. Grasp the knot with forceps and lift it gently away from the skin, so that a little of the suture that lay beneath the skin is drawn out.
5. Cut one limb of the suture close to the skin, just below the knot, through the part that was previously buried.
6. Pull the suture out by the knot, towards the wound line (or across it towards the side of the cut), so that the pull closes rather than opens the wound.
7. This ensures that no part of the suture that lay on the contaminated skin surface is drawn through the deep tissues.
8. Remove alternate sutures first in a long or doubtful wound, and stop if the wound begins to gape.
9. Apply adhesive strips if needed and a light dressing, and document the number of sutures removed and the state of the wound.

If a wound gapes after partial removal, leave the remaining sutures, support the wound with strips and reassess in a few days. A wound that is infected may need some sutures removed early to drain it.`,
        },
        {
          title: `Removing mattress, subcuticular and staples`,
          content: `**Mattress sutures**: identify the loop and the knot; cut the suture where it emerges on the side opposite the knot, or at both visible limbs if needed, and draw it out by the knot so that no exposed segment passes through the tissue.

**Non-absorbable subcuticular sutures**: release the fixation (knot, bead or strip) at one end, cut that end flush with the skin, and withdraw the suture from the other end with slow, steady traction along the line of the wound, while supporting the wound with a finger or swab. If the suture resists, do not pull hard, because it may snap and leave a fragment; for long wounds closed with intermediate loops, cut and remove one segment at a time.

**Staples**: insert the lower jaw of a staple remover beneath the crossbar of the staple, squeeze the handles fully so that the crossbar is bent and the two legs lift out of the skin, and lift the staple away vertically. Do not twist or pull while the legs are still in the skin. As with sutures, alternate staples can be removed first.

**Tissue adhesive and absorbable sutures**: nothing to remove; occasionally a knot or tail of an absorbable suture persists and can be trimmed.`,
        },
      ],
    },
    {
      title: `Complications of Wound Closure`,
      content: `Most complications of wound closure are predictable from the technique used. Recognising the cause allows both correction and prevention.

| Complication | Common causes | Management and prevention |
| --- | --- | --- |
| Surgical site infection | Contamination, inadequate irrigation, haematoma, dead space, excess buried suture, impaired host | Open the wound (remove sutures), drain, culture, antibiotics if cellulitis; leave contaminated skin open |
| Wound dehiscence | Infection, tension, early removal, poor nutrition, steroids, weak knot or cut-through | Superficial: dressings, strips, healing by secondary intention or resuture; fascial: return to theatre |
| Suture marks (railroad tracks) | Sutures tied too tight, bites too far from edge, sutures left too long | Remove facial sutures early; avoid strangulation; use buried or subcuticular sutures |
| Stitch abscess and sinus | Braided non-absorbable or buried knots acting as foreign bodies | Explore and remove the offending suture; antibiotics alone fail |
| Spitting sutures | Superficial buried absorbable knots extruding | Trim or remove; place knots deeper |
| Inverted, depressed scar | Bites narrower at the base, poor eversion | Evert edges; mattress sutures where skin inverts |
| Step deformity | Unequal depth on the two sides; misaligned landmarks | Equal bites; key alignment sutures first |
| Dog ear | Unequal wound lengths; ellipse too short | Halve the wound; excise the cone of excess skin |
| Edge necrosis | Tension, strangulating sutures, crushed edges | Avoid tension; gentle handling; debride and allow healing |
| Stretched scar | Tension, wounds across RSTL, early loss of support | Buried dermal sutures; supporting strips; incision planning |
| Hypertrophic scar and keloid | Genetic predisposition, tension, infection, site (presternal, deltoid, earlobe) | Tension-free closure; pressure, silicone, intralesional steroid for established lesions |`,
      subsections: [
        {
          title: `Infection after closure`,
          content: `A closed wound that becomes red, swollen, increasingly painful or discharging after a few days is infected until proved otherwise. Pus must be released: remove one or more sutures, open the wound, irrigate and allow it to drain and heal by secondary intention or close it later. Cellulitis spreading beyond the wound, systemic features or an immunocompromised host need antibiotics chosen according to the likely organisms (Staphylococcus aureus and streptococci for most skin wounds, broader cover for bites and perineal wounds) and local resistance patterns. Antibiotics alone do not cure an abscess under a closed wound.`,
        },
        {
          title: `Evidence-based measures against SSI`,
          content: `The WHO global guidelines on prevention of surgical site infection (2018) contain several recommendations that bear directly on how a wound is prepared and closed:

- Do not remove hair routinely; if it must be removed, use clippers, never a razor.
- Prepare the skin with an alcohol-based antiseptic, preferably chlorhexidine in alcohol.
- Give prophylactic antibiotics, when indicated, within the 120 minutes before incision, and do not continue them after the operation simply to prevent infection.
- Consider triclosan-coated sutures, which WHO suggests (a conditional recommendation based on moderate-quality evidence) regardless of the type of surgery.
- Consider prophylactic negative-pressure wound therapy on closed high-risk incisions where it is available.
- Do not use advanced dressings in place of a standard sterile dressing for the purpose of preventing infection.

These measures add to, and never replace, the basic surgical principles of gentle handling, haemostasis, removal of dead tissue and leaving contaminated skin open.`,
        },
        {
          title: `Hypertrophic scars and keloids`,
          content: `Both are excessive scar formation. **Hypertrophic scars** stay within the boundaries of the original wound, usually appear within weeks, and often improve over months. **Keloids** extend beyond the original wound margins, may appear months later, rarely regress, and frequently recur after simple excision. Keloids are considerably more common in people of African and Asian descent and are a common clinical problem in Nigeria, particularly on the earlobe (after piercing), the presternal area, the shoulders and the upper back.

In a patient with a personal or family history of keloids, avoid unnecessary incisions in high-risk sites, close with minimal tension using buried dermal sutures, avoid infection, remove sutures on time and arrange early review so that any early overgrowth can be treated with pressure, silicone and intralesional corticosteroid. The management of established keloids is covered in its own library article.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `Wound closure must be adapted to the patient and to the setting. Children, the elderly and pregnant women each present particular problems, and practice in a resource-limited hospital requires judgement about what is truly necessary.`,
      subsections: [
        {
          title: `Children`,
          content: `Children heal quickly and scar well in the short term, but the experience of wound repair can be frightening. Topical anaesthetic gels (such as lidocaine, adrenaline and tetracaine combinations) applied to the wound, distraction, the presence of a parent and, where needed, procedural sedation make repair possible without restraint. Tissue adhesive is ideal for small, clean, low-tension wounds of the face and scalp. Rapidly absorbable sutures avoid a distressing removal visit and are particularly useful in the face and in children whose families may not return. Calculate local anaesthetic doses by weight in milligrams every time, because toxic doses are easily reached in small children. Consider non-accidental injury when the mechanism does not fit the wound.`,
        },
        {
          title: `The elderly`,
          content: `Elderly skin is thin, with a fragile dermis, poor elasticity and reduced blood supply, especially in those on long-term steroids. **Pretibial lacerations** with a thin skin flap are typical. Sutures tear through this skin and strangle the flap. The usual approach is to clean the wound, evacuate any haematoma, lay the flap back in position without tension, secure it with adhesive strips (or a few very loose sutures with strips beneath), apply a non-adherent dressing and light compression, and elevate the leg; large defects or necrotic flaps may need excision and skin grafting. Healing is slow, so sutures in the elderly are left longer and removed in stages.`,
        },
        {
          title: `Pregnancy`,
          content: `Wound repair in pregnancy follows normal principles. Lidocaine is considered safe at standard doses. Tetanus toxoid is safe and recommended in pregnancy if immunisation is incomplete, and it also protects the newborn. After about 20 weeks, avoid prolonged supine positioning, which compresses the inferior vena cava; use a left lateral tilt. Choose antibiotics, when they are needed, that are safe in pregnancy, avoiding tetracyclines.`,
        },
        {
          title: `Patients with impaired healing`,
          content: `Diabetics, malnourished patients, those with advanced cancer, jaundice, uraemia or uncontrolled HIV infection and those on steroids or chemotherapy all heal slowly and are prone to infection and dehiscence. In these patients, correct what can be corrected (glucose control, nutrition, anaemia), prefer interrupted skin sutures, avoid tension, consider delayed primary closure in contaminated wounds, use slowly absorbable or non-absorbable fascial sutures, and remove skin sutures late and in stages.`,
        },
        {
          title: `Wound closure in resource-limited settings`,
          content: `In many Nigerian and West African hospitals, the patient or family buys the sutures, staplers and adhesives are unaffordable, and patients travel far for follow-up. Good practice adapts without abandoning principles:

- **Irrigation** with clean drinking-quality water in large volume is effective and cheap; it is better to irrigate well with water than poorly with a small bag of saline.
- **Choice of suture**: nylon is inexpensive, strong and suitable for most skin closure; polyglactin covers most buried needs; chromic catgut remains acceptable for mucosa where polyglactin is unavailable. Avoid silk for skin closure because of reaction and sinus formation.
- **Economy**: plan the closure so that one packet covers the deep and superficial layers where appropriate, but never reuse a single-use suture or needle between patients.
- **Instruments**: reusable instruments must be properly cleaned and sterilised; blunt needle holders and forceps without teeth crush tissue and should be replaced.
- **Contaminated wounds**: when in doubt, leave the skin open and close it a few days later; this costs little and prevents many infected wounds.
- **Follow-up**: where the patient may not return, consider absorbable skin sutures, subcuticular absorbable closure or tissue adhesive, and teach the patient or a local health worker how and when to remove sutures.
- **Tetanus**: always ask and always act, because tetanus remains preventable but lethal.
- **Late presentation**: many patients present days after injury, often after traditional treatments have been applied to the wound; these wounds are usually best debrided and left open.

These adaptations reflect World Health Organization guidance on surgical care at the district hospital, which stresses debridement, irrigation and delayed closure for contaminated wounds as safe, low-cost practices.`,
        },
      ],
    },
  ],

  keyPoints: [
    `The decision to close is as important as the method: contaminated, old, crushed, bite and puncture wounds are often best left open for delayed primary closure on about the fourth or fifth day.`,
    `The dermis holds the suture; accurate dermal apposition with slight eversion produces the best scar.`,
    `Needle entry at right angles and a flask-shaped bite (wider at the base) evert the edges; a bite narrower at the base inverts them.`,
    `Tie skin sutures only tight enough to appose the edges, because postoperative oedema will tighten them further.`,
    `A square knot needs throws in opposite directions laid flat; monofilaments such as nylon and polypropylene need more throws than braided sutures.`,
    `Vertical mattress sutures evert edges and close dead space; horizontal mattress sutures spread tension and control oozing but can make the skin ischaemic.`,
    `Buried dermal absorbable sutures support the wound after skin sutures are removed and reduce tension on the scar.`,
    `Close a midline laparotomy with a continuous small-bites technique through the aponeurosis using a slowly absorbable monofilament, with a suture length to wound length ratio of at least 4 to 1.`,
    `Facial sutures are removed at 3–5 days, scalp at 7–10 days, trunk and limbs at 7–14 days, and palm and sole at 14–21 days; leave them longer when healing is impaired.`,
    `To remove an interrupted suture, lift the knot, cut the limb just below it close to the skin, and pull towards the wound so that no contaminated surface suture passes through the tissue.`,
    `Document neurovascular and tendon function before injecting local anaesthetic, and calculate the anaesthetic dose in milligrams per kilogram.`,
    `Every wound needs a tetanus decision: toxoid for incomplete immunisation, plus immunoglobulin for tetanus-prone wounds in the non-immune.`,
    `A stitch sinus is cured only by removing the offending suture, not by repeated antibiotics.`,
  ],

  examTips: [
    `In an OSCE on suturing, examiners watch for a safe no-touch technique: never pick up the needle with your fingers, use toothed forceps on skin, and announce how you will dispose of the sharp.`,
    `Be ready to describe the vertical mattress as "far-far, near-near" and to explain why it everts the edges.`,
    `When asked how to remove sutures, state the timing by site, then describe lifting the knot, cutting below it close to the skin and pulling towards the wound; explain why this avoids drawing contaminated suture through the tissue.`,
    `For abdominal closure questions, quote Jenkins's rule (SL:WL at least 4 to 1), the small-bites technique and the STITCH trial; examiners value candidates who know the evidence behind current practice.`,
    `Know how to identify needles by their cross-section (cutting, reverse cutting, round-bodied) and state a use for each; this is a favourite viva and spot-diagnosis station.`,
    `When describing management of a laceration, start with assessment (mechanism, time, contamination, neurovascular status, tetanus) before you mention sutures; jumping straight to the stitch loses marks.`,
    `Distinguish hypertrophic scar from keloid by whether it extends beyond the original wound margin, a common short-answer question in Nigeria.`,
  ],

  clinicalPearls: [
    `If you cannot close a wound without tension, it should not be closed as it is: undermine, use a flap or graft, or leave it for delayed closure.`,
    `Halve the wound: place the first suture in the middle and keep halving, and you will rarely create a dog ear.`,
    `A suture that blanches the skin when tied is too tight; it will become tighter as the wound swells.`,
    `Mark the vermilion border or the eyebrow margin before injecting local anaesthetic, because infiltration hides the landmarks.`,
    `A pink, serosanguinous discharge from a laparotomy wound around the seventh to tenth day is a burst abdomen announcing itself; examine the wound and prepare for theatre.`,
    `Irrigation is the cheapest antibiotic: large volumes of clean water under moderate pressure prevent more infections than any drug.`,
    `In paper-thin pretibial skin, adhesive strips are kinder than sutures; the needle tears what it is meant to hold.`,
    `A chronic discharging sinus over an old hernia or laparotomy scar is usually a silk or braided suture; find it and remove it.`,
  ],

  commonMistakes: [
    `Closing a contaminated or old bite wound primarily, especially on the hand, instead of debriding, irrigating and leaving it open.`,
    `Failing to test and document tendon and nerve function before injecting local anaesthetic, so that a divided tendon or digital nerve is sutured over and missed.`,
    `Tying skin sutures too tightly and leaving them in too long, producing permanent cross-hatched suture marks.`,
    `Taking bites narrower at the base than at the surface, which inverts the edges and produces a depressed scar.`,
    `Tying granny knots, or too few throws with monofilament sutures, so that the knot slips.`,
    `Closing the abdominal fascia with large bites under tension or with too little suture (SL:WL below 4 to 1), predisposing to burst abdomen and incisional hernia.`,
    `Pulling a cut suture out away from the wound or cutting above the knot, which drags contaminated surface suture through the track and may open the wound.`,
    `Removing all sutures at the standard time in a patient with impaired healing, instead of removing alternate sutures and supporting the wound.`,
    `Exceeding the maximum safe dose of local anaesthetic in a child or in a large wound because the dose was not calculated in milligrams.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW (eds). Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Trott AT. Wounds and Lacerations: Emergency Care and Closure. 4th ed. Philadelphia: Elsevier Saunders; 2012.`,
    `Singer AJ, Hollander JE, Quinn JV. Evaluation and management of traumatic lacerations. N Engl J Med. 1997;337(16):1142–1148.`,
    `Hollander JE, Singer AJ. Laceration management. Ann Emerg Med. 1999;34(3):356–367.`,
    `Kudur MH, Pai SB, Sripathi H, Prabhu S. Sutures and suturing techniques in skin closure. Indian J Dermatol Venereol Leprol. 2009;75(4):425–434.`,
    `Jenkins TP. The burst abdominal wound: a mechanical approach. Br J Surg. 1976;63(11):873–876.`,
    `Millbourn D, Cengiz Y, Israelsson LA. Effect of stitch length on wound complications after closure of midline incisions: a randomized controlled trial. Arch Surg. 2009;144(11):1056–1059.`,
    `Deerenberg EB, Harlaar JJ, Steyerberg EW, et al. Small bites versus large bites for closure of abdominal midline incisions (STITCH): a double-blind, multicentre, randomised controlled trial. Lancet. 2015;386(10000):1254–1260.`,
    `Muysoms FE, Antoniou SA, Bury K, et al. European Hernia Society guidelines on the closure of abdominal wall incisions. Hernia. 2015;19(1):1–24.`,
    `Farion K, Osmond MH, Hartling L, et al. Tissue adhesives for traumatic lacerations in children and adults. Cochrane Database Syst Rev. 2002;(3):CD003326.`,
    `World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. 2nd ed. Geneva: WHO; 2018.`,
    `World Health Organization. Surgical Care at the District Hospital. Geneva: WHO; 2003.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `An 8-year-old boy is brought to the emergency room two hours after falling against a table edge. He has a clean, straight 2 cm laceration of the forehead along a skin crease, with edges that come together easily. He is very anxious. What is the most appropriate method of closure?`,
      options: [
        `Interrupted 5/0 nylon sutures under local infiltration`,
        `Tissue adhesive applied to the surface of the apposed edges`,
        `Skin staples`,
        `Leaving the wound open to heal by secondary intention`,
        `Vertical mattress sutures of 4/0 nylon`,
      ],
      correctAnswer: 1,
      explanation: `A small, clean, straight, low-tension facial wound in an anxious child is ideal for tissue adhesive, which is painless, needs no removal and gives cosmetic results similar to sutures. Fine interrupted nylon would also work but requires injection and a removal visit, which is worse for this child. Staples are unsuitable on the face. Secondary intention gives a wider scar unnecessarily. Vertical mattress sutures are for inverting edges or deep wounds, not a simple forehead laceration.`,
    },
    {
      id: 'q2',
      question: `A senior resident is closing an elective midline laparotomy wound in a 55-year-old man and asks you which technique gives the lowest risk of incisional hernia according to current evidence. Which technique do you recommend?`,
      options: [
        `Interrupted figure-of-eight nylon sutures 1 cm apart`,
        `Continuous large bites 1 cm from the edge and 1 cm apart with loop nylon`,
        `Layered closure of peritoneum, muscle and fascia with chromic catgut`,
        `Continuous small bites through the aponeurosis with slowly absorbable monofilament and a suture to wound length ratio of at least 4 to 1`,
        `Interrupted rapidly absorbable polyglactin sutures to the linea alba`,
      ],
      correctAnswer: 3,
      explanation: `The STITCH trial showed fewer incisional hernias with continuous small bites (about 5 mm from the edge and 5 mm apart) using slowly absorbable monofilament, and European Hernia Society guidelines recommend this technique with a ratio of at least 4 to 1. Large bites include muscle and fat that necrose, allowing the suture to loosen. Layered catgut closure loses strength far too early. Rapidly absorbable polyglactin is gone within about two weeks, long before fascia has regained strength.`,
    },
    {
      id: 'q3',
      question: `A 68-year-old woman has a 4 cm laceration on the back of her neck. The skin is lax, and with simple interrupted sutures the edges keep rolling inwards. Which suture technique best corrects this?`,
      options: [
        `Vertical mattress sutures`,
        `Simple continuous suture`,
        `Subcuticular continuous suture`,
        `Horizontal mattress sutures`,
        `Simple interrupted sutures with wider bites at the surface`,
      ],
      correctAnswer: 0,
      explanation: `The vertical mattress (far-far, near-near) is the classic technique for everting edges in lax skin that tends to invert, and it also closes dead space. Horizontal mattress sutures evert too but are chosen mainly to spread tension or control oozing and risk skin ischaemia. A simple continuous or subcuticular suture does not correct inversion in lax skin. Taking bites wider at the surface than at the base actually worsens inversion; the bite should be wider at the base.`,
    },
    {
      id: 'q4',
      question: `A 25-year-old man had a clean cheek laceration closed with interrupted 6/0 nylon in the emergency room. He is healthy and the wound is not under tension. When should the sutures be removed to give the best cosmetic result?`,
      options: [
        `At 10–14 days`,
        `At 7–10 days`,
        `At 14–21 days`,
        `At 24–48 hours`,
        `At 3–5 days`,
      ],
      correctAnswer: 4,
      explanation: `Facial sutures are removed at about 3–5 days. The rich blood supply allows rapid healing, and leaving sutures beyond about a week lets epithelium grow down the tracks and form permanent suture marks. Removal at 7–10 days suits the scalp and upper limb; 10–14 days suits the back and lower limb; 14–21 days suits the palm and sole. Removal at 24–48 hours is too early, before the wound has any useful strength, and risks dehiscence.`,
    },
    {
      id: 'q5',
      question: `A nurse asks you to demonstrate removal of simple interrupted skin sutures from a healed appendicectomy wound. Which technique is correct?`,
      options: [
        `Cut the suture above the knot and pull it out by the free end away from the wound`,
        `Cut both sides of the suture at skin level and pick out the pieces`,
        `Lift the knot, cut one limb just below it close to the skin, and pull the suture out towards the wound`,
        `Lift the knot, cut one limb just below it close to the skin, and pull the suture out away from the wound line`,
        `Pull on the knot until the suture breaks, without cutting`,
      ],
      correctAnswer: 2,
      explanation: `Lifting the knot draws out a short length of suture that lay beneath the skin; cutting there and pulling towards the wound means that no suture that lay on the contaminated surface is drawn through the track, and the pull closes rather than opens the wound. Cutting above the knot leaves no handle and draws the surface loop through the track. Cutting correctly but pulling away from the wound line drags the edges apart and may open a young scar. Cutting both sides leaves the buried segment behind. Pulling without cutting is painful and tears the skin.`,
    },
    {
      id: 'q6',
      question: `A 30-year-old motorcyclist has a 6 cm scalp laceration that is bleeding briskly. On exploration the galea is torn and there is no palpable fracture. CT of the head is normal. What is the best management of the wound?`,
      options: [
        `Repair the galea with absorbable sutures, then close the skin with staples or nylon`,
        `Apply a pressure bandage and allow healing by secondary intention`,
        `Close with tissue adhesive alone`,
        `Close the skin only with an absorbable subcuticular suture`,
        `Shave the scalp widely and close the skin with silk`,
      ],
      correctAnswer: 0,
      explanation: `A significant galeal tear should be repaired to restore contour and prevent haematoma spreading in the loose areolar layer; the skin is then closed with staples, nylon or a continuous locking suture, which also controls bleeding. A pressure bandage alone leaves a gaping, bleeding wound. Tissue adhesive is unsuitable for a long, bleeding, hair-bearing wound. A subcuticular skin-only closure ignores the galea and does not control scalp bleeding. Wide shaving is unnecessary and silk provokes reaction.`,
    },
    {
      id: 'q7',
      question: `A 40-year-old woman presents ten hours after being bitten by a neighbour's dog on the dorsum of her right hand. There are several 1–2 cm puncture lacerations. Tendon function and sensation are normal. What is the most appropriate management of the wounds?`,
      options: [
        `Primary closure with interrupted nylon sutures`,
        `Primary closure with tissue adhesive`,
        `Irrigate and debride, leave the wounds open, give antibiotics and review for delayed closure`,
        `Primary closure with interrupted sutures and oral antibiotics`,
        `Close with adhesive strips and a dressing`,
      ],
      correctAnswer: 2,
      explanation: `Bite wounds of the hand have a high infection risk, especially when several hours old and puncture-like. They should be irrigated copiously, debrided, left open, treated with antibiotics such as co-amoxiclav, and reviewed for delayed closure. Primary closure, with or without antibiotics, traps bacteria in the closed space. Tissue adhesive and adhesive strips also seal the wound and are inappropriate. Rabies and tetanus prophylaxis must also be considered in this patient.`,
    },
    {
      id: 'q8',
      question: `A man returns to clinic with prominent cross-hatched marks along a healed back incision. His sutures were removed at three weeks because he missed his earlier appointment. What best explains these marks?`,
      options: [
        `An allergic reaction to nylon`,
        `Use of a monofilament rather than a braided suture`,
        `Closure with a subcuticular technique`,
        `Removal of the sutures too early`,
        `Sutures tied too tightly and left in for too long`,
      ],
      correctAnswer: 4,
      explanation: `Railroad-track marks form when epithelium grows down the suture tracks, which happens when sutures are tight (and become tighter with oedema) and are left in place too long. Early removal reduces rather than causes them. A subcuticular technique leaves no surface sutures and therefore no cross-hatching. Nylon is minimally reactive and true allergy is rare. Monofilaments cause less reaction than braided sutures, so choosing one does not explain the marks.`,
    },
    {
      id: 'q9',
      question: `A 60 kg man needs repair of a long thigh laceration. You plan to infiltrate 1% lidocaine with adrenaline. Using the commonly quoted maximum dose, what is the largest volume you may safely use?`,
      options: [
        `About 20 mL`,
        `About 42 mL`,
        `About 12 mL`,
        `About 60 mL`,
        `About 30 mL`,
      ],
      correctAnswer: 1,
      explanation: `The commonly quoted maximum for lidocaine with adrenaline is 7 mg/kg, which is 420 mg for 60 kg. A 1% solution contains 10 mg/mL, so the maximum volume is about 42 mL. About 18–20 mL corresponds to the plain lidocaine limit of 3 mg/kg, which is too conservative when adrenaline is used. About 60 mL exceeds the safe limit and risks toxicity. Sources differ slightly, so always calculate in milligrams and follow local guidance.`,
    },
    {
      id: 'q10',
      question: `During a hernia repair with polypropylene, the senior surgeon notices that your knots keep loosening. Which change is most likely to make the knots secure?`,
      options: [
        `Tie three throws all in the same direction`,
        `Use a single surgeon's throw followed by one half hitch`,
        `Pull the strands upwards rather than horizontally`,
        `Tie square throws laid flat in opposite directions, using at least five or six throws`,
        `Cut the ends flush with the knot`,
      ],
      correctAnswer: 3,
      explanation: `Polypropylene has high memory and low friction, so it needs square throws, laid flat in alternate directions, with about five or six throws in total. Throws in the same direction make a granny or slip knot. A surgeon's throw plus one half hitch is too few for polypropylene. Pulling upwards lifts tissue and prevents the knot lying flat. Cutting ends flush encourages unravelling; monofilament ends should be left slightly longer.`,
    },
    {
      id: 'q11',
      question: `On the eighth day after an emergency laparotomy for typhoid perforation, a malnourished 22-year-old man has a sudden pink, serosanguinous discharge soaking his dressing after coughing. The skin sutures are intact. What is the most appropriate next step?`,
      options: [
        `Remove alternate skin sutures to let the wound drain`,
        `Start oral antibiotics and review in two days`,
        `Apply adhesive strips across the wound`,
        `Send a wound swab and await the culture result`,
        `Examine the wound, cover it with saline-soaked packs, resuscitate and arrange return to theatre`,
      ],
      correctAnswer: 4,
      explanation: `A serosanguinous discharge around the seventh to tenth day, in a patient with risk factors such as emergency surgery, sepsis and malnutrition, heralds fascial dehiscence. The bowel should be covered with moist sterile packs, the patient resuscitated, and the wound re-closed in theatre. Removing sutures risks evisceration. Antibiotics, strips or waiting for culture all delay definitive treatment of a mechanical failure of the abdominal wall.`,
    },
    {
      id: 'q12',
      question: `A 19-year-old woman with a strong family history of keloids needs excision of a 3 cm lipoma on her upper back. Which plan best reduces her risk of an abnormal scar?`,
      options: [
        `Tension-free layered closure with buried absorbable dermal sutures, fine skin sutures removed on time, and early review for preventive measures`,
        `Closure with large silk sutures tied firmly to prevent widening`,
        `Skin staples left in place for three weeks`,
        `Leaving the wound open to heal by secondary intention`,
        `Tissue adhesive alone without deep sutures`,
      ],
      correctAnswer: 0,
      explanation: `Tension, infection and inflammation promote abnormal scarring. A layered, tension-free closure with buried dermal sutures, fine skin sutures removed on time and early review (so that pressure, silicone or intralesional steroid can be used promptly) gives the best chance. Tight silk sutures cause reaction and tension. Long-retained staples cause marks and inflammation. Secondary intention produces a wide scar with prolonged inflammation. Adhesive alone cannot hold a back wound under tension.`,
    },
    {
      id: 'q13',
      question: `A woman has a 12 cm lower abdominal incision closed with a non-absorbable polypropylene subcuticular suture secured with beads at each end. It is now time for removal. How should it be removed?`,
      options: [
        `Cut the suture at several points along the wound and remove the pieces`,
        `Pull firmly on one bead until the suture comes out, without cutting`,
        `Leave it in place to be absorbed`,
        `Release one end, cut it flush with the skin and withdraw the suture from the other end with slow, steady traction`,
        `Reopen the wound under anaesthesia to remove it`,
      ],
      correctAnswer: 3,
      explanation: `A non-absorbable subcuticular suture is removed by releasing and cutting one end flush with the skin, then withdrawing it from the other end with slow, steady traction along the wound while supporting the skin. Cutting it into pieces leaves fragments buried in the dermis. Pulling without first cutting one end drags the bead and knot through the track. Polypropylene is not absorbed. Reopening the wound is never necessary for a routine removal.`,
    },
    {
      id: 'q14',
      question: `A 26-year-old woman has a full-thickness laceration of the upper lip that crosses the vermilion border. Which step is most important to avoid a visible step deformity?`,
      options: [
        `Starting the repair at the mucosal surface`,
        `Placing an accurate first key suture at the vermilion border`,
        `Using staples on the skin component`,
        `Closing the skin with a continuous subcuticular suture`,
        `Trimming the wound edges generously before closure`,
      ],
      correctAnswer: 1,
      explanation: `Misalignment of the vermilion border by even 1 mm is visible, so the first key suture is placed precisely at the border, ideally marked before local anaesthetic distorts it; muscle, mucosa and remaining skin are then repaired. Starting at the mucosa does not guarantee alignment of the border. Staples cannot achieve the precision needed. A subcuticular suture is unsuitable for this short, curved, multilayer wound. Generous trimming of facial tissue is avoided.`,
    },
    {
      id: 'q15',
      question: `You are assisting at a small-bowel resection and are asked to select the needle for the hand-sewn anastomosis. Which needle is most appropriate?`,
      options: [
        `Conventional cutting needle`,
        `Reverse cutting needle`,
        `Round-bodied (taper point) needle`,
        `Blunt-point needle`,
        `Taper-cut needle`,
      ],
      correctAnswer: 2,
      explanation: `Bowel is soft and easily torn, so a round-bodied taper-point needle that spreads rather than cuts tissue is used, leaving a hole that the suture fills and reducing leakage. Cutting and reverse cutting needles are designed for skin and tough tissue and would slice the bowel wall. A taper-cut needle is for tough fibrous or calcified tissue. A blunt-point needle is used for friable organs such as the liver and for fascia, not bowel anastomosis.`,
    },
    {
      id: 'q16',
      question: `An 82-year-old woman on long-term prednisolone knocks her shin on a bed frame, raising a thin, viable distally based skin flap over a 5 cm wound. What is the best initial management?`,
      options: [
        `Suture the flap down with interrupted 3/0 nylon mattress sutures`,
        `Excise the flap and apply a split-skin graft immediately`,
        `Clean the wound, lay the flap back, secure it with adhesive strips, apply a non-adherent dressing and elevate the leg`,
        `Fill the wound with tissue adhesive and press the flap onto it`,
        `Close the flap with skin staples`,
      ],
      correctAnswer: 2,
      explanation: `Elderly, steroid-treated pretibial skin is too fragile to hold sutures or staples, which tear through it and strangle the flap. The flap is cleaned, haematoma removed, laid back without tension, held with adhesive strips, dressed with a non-adherent dressing and elevated. Excision and grafting are reserved for necrotic flaps or large defects. Tissue adhesive must never be placed inside a wound because it prevents healing and acts as a foreign body.`,
    },
    {
      id: 'q17',
      question: `A healthy 35-year-old man presents 22 hours after a clean knife cut to his cheek. The wound is 3 cm long, not infected and has no tissue loss. What is the most appropriate management?`,
      options: [
        `Leave the wound to heal by secondary intention because it is older than six hours`,
        `Delayed primary closure on the fourth day`,
        `Excision of the wound and a full-thickness skin graft`,
        `Antibiotics for one week before any closure`,
        `Thorough irrigation and primary closure`,
      ],
      correctAnswer: 4,
      explanation: `The six-hour golden period is not supported by good evidence. Facial wounds have an excellent blood supply and low infection risk, so a clean, uninfected facial laceration can usually be irrigated and closed primarily even a day after injury, giving the best scar. Secondary intention or delayed closure would produce a worse scar without reducing risk meaningfully. Grafting is unnecessary without tissue loss. Delaying closure for antibiotics has no benefit.`,
    },
    {
      id: 'q18',
      question: `You are placing a buried absorbable dermal suture as the first layer of closure of a back wound. Which sequence of needle passage correctly buries the knot?`,
      options: [
        `Enter deep and exit superficially on the first side, then enter superficially and exit deep on the opposite side`,
        `Enter superficially and exit deep on the first side, then enter deep and exit superficially on the opposite side`,
        `Enter through the epidermis on both sides and tie on the surface`,
        `Enter deep on both sides and exit superficially on both sides`,
        `Pass horizontally through the fat on both sides and tie in the fat`,
      ],
      correctAnswer: 0,
      explanation: `For a buried dermal suture the needle enters deep and exits in the superficial dermis on the first side, then enters superficial dermis and exits deep on the other, so both ends lie at the base and the knot sits deep. The reverse sequence places the knot superficially, where it irritates and spits. Passing through the epidermis creates a surface suture. Tying in fat gives no strength because fat holds sutures poorly.`,
    },
    {
      id: 'q19',
      question: `Skin staples are available in your emergency room. For which of the following wounds would staples be least appropriate?`,
      options: [
        `A 7 cm linear scalp laceration in an adult`,
        `The skin of a midline laparotomy incision`,
        `A 10 cm straight laceration of the thigh`,
        `A 3 cm laceration of the lower eyelid region`,
        `A long straight incision on the trunk`,
      ],
      correctAnswer: 3,
      explanation: `Staples are quick and well suited to long, straight wounds of the scalp, trunk and limbs, but they cannot provide the precise alignment needed on the face, and around the eyelid they risk injury and poor scarring; fine sutures (or adhesive for very small wounds) are used instead. The scalp, laparotomy skin, thigh and trunk incisions are all classic indications for staples, although head staples cause artefact on CT.`,
    },
    {
      id: 'q20',
      question: `A 30-year-old carpenter has a clean 2 cm laceration on the volar aspect of his index finger. Flexor tendon function and digital sensation are normal. Which closure is most appropriate?`,
      options: [
        `Interrupted 2/0 silk sutures`,
        `Interrupted 4/0 or 5/0 nylon sutures`,
        `Continuous 3/0 chromic catgut`,
        `Tissue adhesive across the flexion crease`,
        `Subcuticular 3/0 polydioxanone`,
      ],
      correctAnswer: 1,
      explanation: `Finger lacerations are closed with fine interrupted non-absorbable sutures such as 4/0 or 5/0 nylon, which give precise apposition with little reaction and are usually removed at about 7–10 days, later over a joint. Silk 2/0 is too thick and reactive. Chromic catgut is unpredictable and reactive on skin. Tissue adhesive across a mobile flexion crease is likely to fail. A subcuticular suture is impractical in the thin, mobile skin of a finger.`,
    },
    {
      id: 'q21',
      question: `A 45-year-old farmer has a 4 cm laceration of the sole of his foot. The skin is thick, the edges are under some tension and they ooze persistently after cleaning. Which suture technique is best?`,
      options: [
        `Simple continuous suture`,
        `Subcuticular continuous suture`,
        `Tissue adhesive`,
        `Horizontal mattress sutures`,
        `Simple interrupted 6/0 sutures`,
      ],
      correctAnswer: 3,
      explanation: `Horizontal mattress sutures spread tension over a larger area, hold well in thick skin and have a haemostatic effect on oozing edges, making them ideal for the sole and palm. A simple continuous suture concentrates failure risk on one thread. Subcuticular sutures and tissue adhesive do not hold under tension in thick plantar skin. Fine 6/0 sutures will cut through and are meant for facial skin. Sole sutures stay in for about 14–21 days.`,
    },
    {
      id: 'q22',
      question: `A 64-year-old man with poorly controlled diabetes, taking prednisolone for chronic lung disease, had a laparotomy wound closed with interrupted nylon skin sutures. On the tenth day the wound looks sealed but the edges appear thin. What is the best plan for suture removal?`,
      options: [
        `Remove all sutures today, as is standard for an abdominal wound`,
        `Remove alternate sutures, inspect the wound, and remove the rest a few days later with adhesive strip support`,
        `Remove all sutures at a fixed later date without inspecting the wound first`,
        `Leave all sutures in place for six weeks`,
        `Remove all sutures and apply tissue adhesive to the wound`,
      ],
      correctAnswer: 1,
      explanation: `Diabetes and steroids slow healing, so sutures should be removed in stages: alternate sutures first, then the rest a few days later if the wound holds, with adhesive strip support. Removing all at the standard time risks dehiscence. Leaving them for six weeks causes suture marks, sinus formation and infection. Fixed timing ignores the wound's actual condition. Tissue adhesive cannot replace sutures over a wound at risk of separation.`,
    },
    {
      id: 'q23',
      question: `While watching a house officer close a wound in a patient with known HIV infection, you notice that he repeatedly adjusts the needle with his fingers and passes the loaded needle holder hand to hand. Which practice most effectively reduces his risk of needlestick injury?`,
      options: [
        `Wearing a single pair of thicker gloves`,
        `Recapping the needle between bites`,
        `Asking the scrub nurse to hold the skin edge with her fingers`,
        `Starting post-exposure prophylaxis before the procedure`,
        `Handling the needle only with instruments and passing sharps through a neutral zone`,
      ],
      correctAnswer: 4,
      explanation: `The most effective prevention is a no-touch technique: load and adjust the needle only with instruments, hold tissue with forceps rather than fingers, and pass sharps through a neutral zone instead of hand to hand. Thicker or double gloves reduce but do not prevent puncture. Recapping is itself a common cause of injury. Holding skin with fingers places them in the needle path. Post-exposure prophylaxis is given after an exposure, not instead of safe technique.`,
    },
    {
      id: 'q24',
      question: `A 50-year-old man presents eight months after an open inguinal hernia repair with a small, persistently discharging sinus in the scar. Two courses of antibiotics have not helped. The operation note records silk sutures for the deep layers. What is the most appropriate management?`,
      options: [
        `Explore the sinus and remove the infected suture material`,
        `A further prolonged course of oral antibiotics`,
        `Incision and drainage alone without exploration`,
        `Daily dressing until the sinus closes`,
        `Injection of the sinus with sclerosant`,
      ],
      correctAnswer: 0,
      explanation: `A chronic sinus months after surgery with braided non-absorbable suture such as silk is almost always caused by an infected suture acting as a foreign body. It heals only when the offending material is found and removed. Antibiotics suppress symptoms but cannot sterilise the braid. Drainage alone or prolonged dressings leave the foreign body behind. Sclerosant injection has no role. Prevention lies in avoiding silk and buried braided sutures in contaminated or high-risk wounds.`,
    },
    {
      id: 'q25',
      question: `You close a 20 cm midline laparotomy incision with a continuous slowly absorbable monofilament suture. To satisfy Jenkins's rule, what is the minimum length of suture that should have been used in the closure?`,
      options: [
        `20 cm`,
        `40 cm`,
        `80 cm`,
        `60 cm`,
        `30 cm`,
      ],
      correctAnswer: 2,
      explanation: `Jenkins showed that a wound lengthens considerably when the abdomen distends, so a continuous suture needs slack; the suture length should be at least four times the wound length. For a 20 cm wound that is 80 cm of suture in the wound (measured as the length used, excluding leftover). Lengths of 20–60 cm give ratios below 4 to 1, which are associated with more incisional hernias and dehiscence. Small, close bites naturally achieve the required ratio.`,
    },
  ],
};

export default article;
