import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Laceration Repair and Soft Tissue Injuries: Assessment, Closure and Aftercare`,

  overview: `A laceration is a break in the skin and underlying soft tissue produced by mechanical force. It is one of the commonest reasons anybody attends an emergency department, and it is very often the first procedure a house officer performs alone. Lacerations account for several million emergency visits each year in high-income countries, and in Nigerian hospitals the emergency room sees a steady stream of them from road traffic crashes (especially motorcycle and tricycle crashes), falls, domestic and industrial accidents, assault with machetes, broken bottles and knives, and animal and human bites. Because they look simple, they are frequently delegated to the least experienced doctor on duty, and because they are visible, the results are judged by the patient every time they look in a mirror.

The goal of laceration care is not merely to make a wound stop bleeding and close. It is to find and treat the injury underneath the skin (the divided tendon, the cut digital nerve, the parotid duct, the open fracture, the foreign body), to prevent infection and tetanus, to restore function, and to leave the best scar that the wound allows. A neat line of sutures over a divided flexor tendon is a failure. So is a tight closure over a contaminated machete wound that becomes necrotising infection two days later, or a beautifully sutured dog bite in a patient who was never offered rabies prophylaxis.

This lecture is written for house officers working in a Nigerian teaching hospital, where you may be the only doctor in the emergency room at night, where consumables such as fine sutures and tissue glue may be in short supply, and where many patients arrive late after first visiting a chemist or a traditional healer. It covers the biology of wound healing as it applies to repair, the classification of soft tissue wounds, a systematic history and examination with particular attention to deep structures, investigations, local anaesthesia (including safe doses and the management of toxicity), wound preparation, the decision about when and how to close, suture materials and techniques, region-specific repairs of the face, scalp, ear, lip, eyelid, hand and the fragile pretibial skin of the elderly, special wounds such as bites, crush, degloving and high-pressure injection injuries, tetanus, rabies and antibiotic prophylaxis, aftercare and suture removal, complications and scar management, and practice in special groups and resource-limited settings.

Where a wound cannot be closed primarily (because of contamination, delay, tissue loss or infection) it becomes an open wound to be prepared for later closure, and the TIME framework of modern wound care (Tissue management, Infection and inflammation control, Moisture balance and Edge or epithelial advancement) gives a disciplined way to manage it until it is ready for delayed closure, a graft or a flap. That framework is taught in detail in this lecture because it is the bridge between emergency laceration care and reconstructive surgery.`,

  learningObjectives: [
    `Describe the phases of wound healing and explain how they determine the timing of closure, the choice of suture and the timing of suture removal`,
    `Classify soft tissue wounds by mechanism, contamination, tidiness and tetanus risk, and use the classification to choose a management plan`,
    `Take a focused history and perform a systematic examination that detects injury to tendons, nerves, vessels, ducts, bone and joints, and identify wounds that need specialist referral`,
    `Administer local and regional anaesthesia safely, calculate maximum doses, and recognise and treat local anaesthetic systemic toxicity`,
    `Prepare a wound correctly by irrigation, debridement, haemostasis and foreign body removal, and choose between primary, delayed primary and secondary closure`,
    `Select appropriate suture materials and perform simple interrupted, vertical mattress, horizontal mattress, buried dermal and continuous subcuticular sutures, as well as tissue adhesive and adhesive strip closure`,
    `Apply the TIME principles (Tissue management, Infection control, Moisture balance, Edge advancement) to wounds left open after trauma`,
    `Give correct tetanus, rabies and antibiotic prophylaxis, plan suture removal and aftercare, and manage early and late complications including hypertrophic scars and keloids`
  ],

  sections: [
    {
      title: `Definitions, Scope and Epidemiology`,
      content: `Soft tissue injury describes damage to skin, subcutaneous fat, fascia, muscle and the structures that run through them, short of bone. Several terms are used loosely in practice, and it is worth using them precisely in notes and in medicolegal reports, because the type of wound tells the reader about the mechanism and sometimes about the weapon.

| Term | Definition | Typical cause |
|---|---|---|
| Incised wound | Clean division of tissue by a sharp edge; length greater than depth; edges straight and not bruised | Knife, glass, scalpel, machete |
| Stab wound | Penetrating sharp wound whose depth is greater than its length | Knife, screwdriver, broken bottle |
| Laceration (strict sense) | Tearing or splitting of skin by blunt force; edges ragged, bruised and often undermined; tissue bridges in the depths | Fall onto a hard edge, blow with a blunt object, road crash |
| Abrasion | Loss of the epidermis (and sometimes superficial dermis) by friction | Road rash from sliding on tarmac |
| Contusion | Bleeding into tissue under intact skin | Blunt impact |
| Avulsion | Tissue torn away, partly (flap) or completely | Machinery, animal bite, motorcycle crash |
| Degloving | Skin and subcutaneous tissue sheared off the deep fascia, open or closed | Limb run over by a wheel, roller injuries |
| Puncture | Narrow, deep wound with a small entry | Nail, thorn, tooth, needle |
| Crush injury | Compression causing tissue death out of proportion to the skin wound | Heavy object, machinery, building collapse |

In everyday clinical language "laceration" is used for any open skin wound needing repair, and that is how the word is used in most of this lecture. Forensic practice, however, keeps the strict distinction between incised wounds and lacerations, and a house officer asked to write a police report should describe what was seen rather than guess the weapon.

The global burden of injury is large and falls disproportionately on low- and middle-income countries. The World Health Organization estimates that road traffic injuries alone kill well over a million people each year, and most of the survivors have soft tissue wounds. In Nigeria and across West Africa the common sources of lacerations seen in teaching hospitals include motorcycle and tricycle crashes, falls from height (including from trees and roofs), interpersonal violence with machetes, cutlasses and broken bottles, farming and workshop injuries, domestic glass injuries, and dog bites. Children are injured mainly by falls and play, while young men dominate assault and road traffic injury. Published Nigerian hospital series consistently describe late presentation, prior treatment with unsterile substances, and low tetanus immunisation coverage in adults, all of which change management. Precise local incidence figures vary by centre and are not reliably available nationally, so you should learn the pattern in your own emergency room rather than quote a national figure.`,
      subsections: [
        {
          title: `Why laceration care matters`,
          content: `- Missed deep injury is the commonest serious error: divided flexor tendons, digital nerves, the facial nerve and parotid duct, and open joints are regularly found days later when the chance of primary repair has been lost.
- Infection of a closed traumatic wound can progress to cellulitis, abscess or necrotising soft tissue infection, particularly in diabetics and in contaminated wounds closed too early.
- Tetanus remains a real threat in Nigeria, where many adults have never completed a primary course or received boosters.
- Rabies after dog bites is almost always fatal once symptoms begin, and is entirely preventable by correct wound washing, vaccine and immunoglobulin.
- The scar is permanent. Good technique, correct suture choice and timely suture removal make the difference between an inconspicuous line and a wide, cross-hatched or keloid scar, especially in pigmented skin where keloids are common.
- Lacerations from assault and road crashes generate medicolegal reports. Accurate documentation protects the patient and the doctor.`
        },
        {
          title: `The scope of the house officer`,
          content: `The house officer should be able to assess any wound, recognise what is beyond their competence, and independently repair simple, clean lacerations of the scalp, trunk and limbs and many uncomplicated facial lacerations. Wounds involving tendons, nerves, vessels, ducts, joints, the eyelid margin, the lacrimal apparatus, the vermilion border with significant tissue loss, extensive avulsion or degloving, high-pressure injection, or tissue loss requiring a graft or flap should be discussed with the plastic surgery, orthopaedic, maxillofacial or ophthalmology teams. Asking early is a sign of good judgement, not weakness, and in most units the registrar would rather see a wound before it is closed than after.`
        }
      ]
    },
    {
      title: `Wound Healing Biology for the Repairer`,
      content: `Every decision in laceration repair (when to close, what suture to use, how long to leave it, how tight to tie it) follows from the biology of healing. Healing of a sutured skin wound proceeds through four overlapping phases.

| Phase | Approximate timing | Main events | Clinical relevance |
|---|---|---|---|
| Haemostasis | Minutes | Vasoconstriction, platelet plug, fibrin clot; platelets release growth factors (PDGF, TGF-beta) | Meticulous haemostasis prevents haematoma, which is a culture medium and pulls the wound apart |
| Inflammation | First 1–4 days | Neutrophils clear bacteria and debris; macrophages arrive by 48–72 hours and orchestrate repair | Redness and mild swelling at the edges are normal; spreading erythema, increasing pain and pus are not |
| Proliferation | About day 4 to week 3 | Fibroblasts lay down type III collagen; angiogenesis; granulation tissue; epithelial cells migrate across a sutured wound within 24–48 hours | Epithelial tracts form along sutures left in too long, causing permanent cross-hatch marks |
| Remodelling (maturation) | Week 3 to 12–18 months | Type III collagen replaced by type I; cross-linking; scar becomes paler, flatter and softer | Scar appearance cannot be judged for at least a year; avoid tension and sun on the scar during this time |

Tensile strength rises slowly. A healed wound has only a small fraction of the strength of normal skin at the time sutures are usually removed, reaches roughly a fifth of normal at about three weeks, and never regains more than about eighty per cent of the strength of uninjured skin. This is why adhesive strips are often applied after early suture removal from the face, and why patients with wounds over joints or on the back must avoid stretching them for several weeks.`,
      subsections: [
        {
          title: `Healing by first, second and third intention`,
          content: `- **Primary intention:** the edges are brought together soon after injury by sutures, staples, adhesive or tape. Minimal granulation tissue forms, and the scar is narrow.
- **Secondary intention:** the wound is left open to heal by granulation, contraction and epithelialisation from the edges. Contraction is driven by myofibroblasts and can shrink a wound substantially, which is helpful on the trunk but harmful across joints, around the eyelids and the mouth, where it causes contracture and ectropion.
- **Tertiary intention (delayed primary closure):** the wound is cleaned, debrided and left open for a few days, usually three to five, then closed once it is clean and there is no infection. This is the standard approach for contaminated wounds, late presentations and many bites outside the face.`
        },
        {
          title: `Factors that impair healing`,
          content: `| Local factors | Systemic factors |
|---|---|
| Contamination and infection | Diabetes mellitus, especially poorly controlled |
| Foreign bodies and devitalised tissue | Malnutrition, hypoalbuminaemia, deficiency of vitamin C or zinc |
| Poor blood supply, crush, previous radiotherapy | Corticosteroids, cytotoxic and immunosuppressive drugs |
| Tension across the wound | Smoking |
| Haematoma and dead space | Advanced age |
| Excessive movement | HIV infection with low CD4 count, chronic kidney and liver disease |
| Oedema | Anaemia and hypovolaemia |

The richer the blood supply, the better the wound tolerates delay and contamination. That is why the face and scalp heal quickly and resist infection, whereas the lower leg and foot of an older diabetic heal slowly and are prone to infection and breakdown.`
        },
        {
          title: `Skin tension lines and scar quality`,
          content: `Relaxed skin tension lines (RSTLs) run perpendicular to the pull of the underlying muscles and correspond to the wrinkles that deepen with age. Lacerations lying along these lines gape little and heal with fine scars; those crossing them gape widely and tend to widen. Langer's lines, described from cadaver studies, are related but not identical, and for clinical purposes the RSTLs are the more useful guide. You cannot change the direction of a traumatic wound at the first repair, but understanding the lines helps you predict the scar, counsel the patient and decide whether a later scar revision (for example by Z-plasty) may be needed.

In people with darkly pigmented skin, hypertrophic scars and keloids are more common. Keloids grow beyond the original wound margins, persist and recur after simple excision, and favour the earlobe, the presternal area, the shoulders and the upper back. Patients with a personal or family history of keloids should be warned before any repair, and closure must be tension-free.`
        }
      ]
    },
    {
      title: `Classification of Soft Tissue Wounds`,
      content: `Classification is not an academic exercise. Each system below answers a practical question: can this wound be closed now, what is the risk of infection, does it need tetanus immunoglobulin, and does it need a specialist?

| Classification | Categories | Practical question answered |
|---|---|---|
| By mechanism | Incised, laceration, abrasion, avulsion, degloving, puncture, crush, bite, missile | What tissue damage to expect beyond the skin edge |
| Tidy versus untidy (plastic surgery usage) | Tidy: clean, sharp, little tissue loss; untidy: ragged, crushed, contaminated, devitalised tissue | Tidy wounds are usually repaired primarily, including deep structures; untidy wounds are debrided and often repaired in stages |
| Contamination | Clean, contaminated, heavily contaminated, infected | Whether primary closure is safe |
| Tetanus risk | Clean minor versus tetanus-prone versus high-risk tetanus-prone | Whether vaccine alone or vaccine plus immunoglobulin is needed |
| Depth and structures | Superficial (epidermis/dermis), deep (fat, fascia, muscle), complex (tendon, nerve, vessel, duct, bone, joint) | Who should repair it and where |
| Tissue loss | No loss, loss allowing direct closure, loss needing graft or flap | Which rung of the reconstructive ladder is needed |

The surgical wound classes used for operative wounds (clean, clean-contaminated, contaminated, dirty) are sometimes applied to traumatic wounds, but almost every traumatic wound is at least contaminated by definition. For trauma it is more useful to think about the dose of bacteria, the presence of soil, faeces, saliva or organic matter, and the amount of dead tissue, since these together predict infection.`,
      subsections: [
        {
          title: `Tetanus-prone wounds`,
          content: `A wound is tetanus-prone if it has any of the following features:

- It required surgical intervention that was delayed for more than six hours.
- It contains a significant amount of devitalised tissue, or is a puncture wound, particularly one that has been in contact with soil or manure.
- It is contaminated with foreign bodies.
- It is a compound fracture.
- It occurs in a patient with systemic sepsis.
- It is a burn requiring surgical intervention.

High-risk tetanus-prone wounds are those heavily contaminated with material likely to contain tetanus spores (soil, manure) and wounds or burns with extensive devitalised tissue. In practice in Nigeria, farm injuries, road rash with embedded soil, machete wounds that have been packed with herbs or ash, and wounds presenting days after injury should all be treated as at least tetanus-prone.`
        },
        {
          title: `Features of an untidy wound`,
          content: `- Ragged, bruised or crushed edges, often undermined
- Skin flaps, especially distally based flaps on the lower leg, whose survival is uncertain
- Embedded dirt, grit, glass, wood or vegetable matter
- Muscle that is dark, does not bleed, does not contract when pinched and has a soft, mushy consistency (the four Cs of muscle viability are colour, consistency, contractility and capacity to bleed)
- Associated fractures or joint injury
- Delayed presentation, prior application of herbal or other substances

Untidy wounds need formal debridement, often in theatre under regional or general anaesthesia, and are usually managed in stages. Never try to make an untidy wound tidy by closing it tightly in the emergency room.`
        }
      ]
    },
    {
      title: `History and Systematic Examination`,
      content: `Before you think about sutures, take a focused history and examine the whole patient. A dramatic scalp laceration in a motorcyclist must not distract you from the airway, the chest, a falling Glasgow Coma Scale or a cervical spine injury. Apply the primary survey to any trauma patient first; laceration repair belongs to the secondary survey and definitive care. Bleeding from the scalp can be heavy enough to cause shock in a child and should be controlled with direct pressure, a few rapid haemostatic sutures or skin clips while resuscitation continues.

The history should cover the following points.

- **Mechanism:** sharp or blunt, crush, bite (animal or human), glass, high-pressure injection, missile. Clenched-fist injuries are often concealed by the patient as a fall.
- **Time of injury:** the interval to treatment affects infection risk and the closure decision.
- **Environment:** farm, road, workshop, water, sewage, abattoir.
- **Possible foreign body:** glass, wood, metal, teeth. Ask whether something broke.
- **First aid and prior treatment:** what has been applied (herbs, toothpaste, engine oil, ash), and whether anybody has sutured it already.
- **Hand dominance, occupation and hobbies:** these determine the functional cost of the injury.
- **Medical history:** diabetes, immunosuppression, HIV, sickle cell disease, bleeding disorders, anticoagulants and antiplatelets, keloid tendency, previous reactions to local anaesthetic or latex.
- **Tetanus immunisation status:** often unknown in adults; treat as unknown unless documented.
- **Rabies exposure:** the animal, its behaviour, whether it was provoked, whether it can be observed, and whether it was vaccinated.
- **Safeguarding:** an inconsistent story in a child, an older adult or a woman with repeated injuries should prompt careful documentation and involvement of the appropriate senior or social services.

Examine the wound in good light, with the patient lying down (vasovagal syncope is common) and with bleeding controlled. Record site, length in centimetres, shape, depth, edges, contamination, tissue loss, and the condition of surrounding skin. A labelled diagram or a photograph (with consent) is invaluable.`,
      subsections: [
        {
          title: `Examine function before anaesthesia`,
          content: `Motor and sensory testing must be done before any local anaesthetic is injected, because a block abolishes the very signs you need. Distal to the wound, document:

- Perfusion: colour, temperature, capillary refill, pulses, and bleeding pattern (pulsatile bright red bleeding suggests arterial injury)
- Sensation: light touch and, in the hand, two-point discrimination on each side of the pulp (normal is less than about 6 mm at the fingertip); sweating and the tactile adherence test on the pulp are useful in children
- Motor function: each tendon tested individually against resistance, with pain on resisted movement suggesting a partial tendon division
- Posture: in the hand, loss of the normal flexion cascade at rest means a flexor tendon is cut until proven otherwise

In young children who cannot cooperate, look at the resting posture of the hand, use the tenodesis effect (passive wrist extension normally flexes the fingers), and use the immersion wrinkle test (denervated skin does not wrinkle after soaking in warm water for several minutes).`
        },
        {
          title: `Exploration of the wound`,
          content: `After anaesthesia, and with a bloodless field (a tourniquet for limb wounds, applied only for as long as needed), the wound must be explored through its whole depth. Look directly at the base of the wound with the part moved through its range of motion, because a tendon cut with the finger flexed retracts away from the skin wound when the finger is extended. Look for:

- Tendon ends, partial tendon lacerations and exposed tendon sheath
- Nerve ends (pale, with visible fascicles) and arteries
- Joint capsule breach, especially over the metacarpophalangeal joints and the knee
- Bone exposure or fracture
- Foreign bodies
- Communication with a duct (parotid duct, lacrimal canaliculus)

If the base of the wound cannot be seen, or the wound is too painful, too large or too contaminated to explore adequately in the emergency room, the exploration should be done in theatre. A wound that has not been explored has not been assessed.`
        },
        {
          title: `Red flags that need specialist input`,
          content: `| Red flag | Concern | Refer to |
|---|---|---|
| Abnormal finger posture, weak or absent flexion of a joint | Flexor tendon division | Plastic or hand surgery |
| Numbness distal to a finger or palm wound | Digital or common digital nerve injury | Plastic or hand surgery |
| Pulsatile bleeding, expanding haematoma, cold pale limb | Arterial injury | Vascular or plastic surgery urgently |
| Wound over a knuckle in a puncher | Fight bite with joint penetration | Plastic or hand surgery |
| Tiny entry wound after use of a paint, grease or hydraulic gun | High-pressure injection injury | Plastic or hand surgery as an emergency |
| Cheek laceration with clear fluid or facial weakness | Parotid duct or facial nerve injury | Plastic or maxillofacial surgery |
| Medial eyelid laceration, eyelid margin, any globe injury | Canalicular or globe injury | Ophthalmology |
| Wound over a fracture | Open fracture | Orthopaedics (with plastic surgery for cover) |
| Extensive tissue loss, avulsion, degloving | Need for graft or flap | Plastic surgery |
| Wound with gas, crepitus, disproportionate pain, systemic toxicity | Necrotising soft tissue infection | Surgical team immediately |`
        }
      ]
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Most simple lacerations need no investigations at all. Tests are requested to answer specific questions: is there a foreign body, a fracture, a vascular injury, a joint penetration or an infection, and is the patient fit for anaesthesia?

| Investigation | Indication | Interpretation and limits |
|---|---|---|
| Plain radiograph | Possible glass or metal foreign body; wound over bone or joint; fight bite; crush | Glass fragments of about 2 mm or more are usually visible regardless of lead content; wood, thorns and plastic are often invisible; air in a joint suggests penetration |
| Ultrasound | Radiolucent foreign bodies (wood, thorn, plastic); tendon continuity; collections | Highly operator dependent; useful in experienced hands |
| Doppler and ankle- or wrist-brachial index | Suspected arterial injury with palpable but reduced pulse | An index below about 0.9 after limb trauma suggests arterial injury and warrants imaging or surgical exploration |
| CT angiography | Penetrating limb or neck injury with soft signs of vascular injury | Hard signs (pulsatile bleeding, expanding haematoma, absent pulses, bruit or thrill) need surgery rather than imaging |
| Full blood count, grouping and crossmatch | Major blood loss, large wounds for theatre | Haemoglobin falls late after acute bleeding |
| Blood glucose | All infected wounds; suspected undiagnosed diabetes | Unexpected hyperglycaemia is common in patients with infected wounds |
| Wound swab or tissue culture | Clinically infected wounds only | Swabs of fresh wounds grow colonising organisms and should not guide prophylaxis |
| Creatine kinase, urea, electrolytes, urine for myoglobin | Crush injury, prolonged entrapment | Rising potassium and creatine kinase warn of crush syndrome and acute kidney injury |

Do not delay closure or referral waiting for tests that will not change management. On the other hand, never close a wound that might contain glass without either seeing the whole base or obtaining an X-ray, because retained glass is a common cause of litigation after laceration repair.`,
      subsections: [
        {
          title: `HIV and hepatitis after injury`,
          content: `Patients injured by needles, by human bites that draw blood, or in assaults where blood exposure was possible may need assessment for HIV post-exposure prophylaxis and hepatitis B immunisation or immunoglobulin, according to the national and hospital guidelines. Post-exposure prophylaxis for HIV should start as soon as possible, ideally within hours and certainly within 72 hours. This is also relevant to staff: suturing in a busy emergency room carries a real risk of needlestick injury, so use instruments rather than fingers to handle needles, never recap by hand, and report every exposure.`
        }
      ]
    },
    {
      title: `Local Anaesthesia, Regional Blocks and Toxicity`,
      content: `Good anaesthesia makes careful repair possible. A patient in pain moves, and a doctor who is rushing because of the patient's distress cleans less thoroughly, explores less completely and sutures less carefully.

| Agent | Onset | Duration | Maximum dose (plain) | Maximum dose (with adrenaline) |
|---|---|---|---|---|
| Lidocaine (lignocaine) | 2–5 minutes | About 30–120 minutes plain, roughly two to three times longer with adrenaline | 3 mg/kg (adult ceiling usually quoted as 200 mg) | 7 mg/kg (adult ceiling usually quoted as 500 mg) |
| Bupivacaine | 5–10 minutes | About 4–8 hours | 2 mg/kg (UK ceiling usually 150 mg) | Similar; adrenaline adds little to the ceiling in many guidelines |
| Levobupivacaine | 5–10 minutes | About 4–8 hours | About 2 mg/kg | Similar |

Quoted ceilings vary slightly between formularies, so check your local formulary and always calculate the dose for the individual patient. Remember the conversion: a 1% solution contains 10 mg in each millilitre and a 2% solution contains 20 mg in each millilitre. A 70 kg adult may therefore receive up to 21 mL of plain 1% lidocaine (210 mg, but cap at the 200 mg ceiling, so 20 mL), or up to 49 mL of 1% lidocaine with adrenaline. A 15 kg child may receive only 45 mg of plain lidocaine, which is 4.5 mL of the 1% solution. Use the lowest concentration and volume that works; 1% is adequate for almost all laceration work.`,
      subsections: [
        {
          title: `Reducing the pain of injection`,
          content: `- Explain what you are doing, and have the patient lie down.
- Use a fine needle (25 or 27 gauge) and inject slowly.
- Inject through the cut wound edge into the dermis and subcutaneous fat, not through intact skin, unless the wound is grossly contaminated (then use a field or nerve block through clean skin).
- Advance the needle into tissue that is already numb.
- Warm the solution towards body temperature.
- Buffer lidocaine with 8.4% sodium bicarbonate in a ratio of about 1 part bicarbonate to 10 parts lidocaine, if your unit uses this, to reduce the sting of the acidic solution.
- In children, apply a topical anaesthetic gel (for example a lidocaine, adrenaline and tetracaine combination where available) to the wound for 20–30 minutes before injection, and use distraction and a parent's presence.`
        },
        {
          title: `Adrenaline in fingers and other sites`,
          content: `Adrenaline (usually 1 in 200,000 in lidocaine) reduces bleeding, prolongs the block and allows a larger dose. The old teaching that adrenaline must never be used in fingers, toes, the nose, the ears or the penis was based on case reports from the era of procaine and impure preparations. Large prospective series, notably the Dalhousie Project led by Lalonde, have shown that commercial low-concentration adrenaline with lidocaine is safe in healthy fingers, and wide-awake local anaesthesia no tourniquet (WALANT) hand surgery is now widely practised. Phentolamine can reverse adrenaline vasoconstriction if a digit remains white.

Caution is still reasonable in patients with peripheral vascular disease, Raynaud phenomenon, scleroderma, a digit that is already poorly perfused or has been crushed, and where your unit's protocols forbid it. For the house officer the safe rule is: plain lidocaine for digital blocks unless your seniors teach and supervise otherwise, and never use adrenaline in a digit whose circulation is already in doubt.`
        },
        {
          title: `Useful regional blocks`,
          content: `| Block | Indication | Technique in brief |
|---|---|---|
| Digital block | Finger and toe lacerations, nail bed repair | Either inject about 1–2 mL at each side of the base of the digit (ring block) or inject a single volar subcutaneous injection at the palmar crease; wait 5–10 minutes |
| Supraorbital and supratrochlear | Forehead and anterior scalp | Inject at the supraorbital notch, palpable at the junction of the medial and middle thirds of the orbital rim, and medially |
| Infraorbital | Upper lip, lateral nose, lower eyelid | Intraoral approach through the upper buccal sulcus towards the infraorbital foramen, which is less painful than the transcutaneous route |
| Mental | Lower lip and chin | Intraoral injection near the apex of the second premolar |
| Ear block | Large ear lacerations | Ring infiltration around the base of the auricle |
| Wrist blocks (median, ulnar, radial) | Large palm or multiple finger wounds | Taught under supervision; document nerve function before the block |

Regional blocks are particularly useful on the lip, where local infiltration distorts the vermilion border and makes accurate alignment difficult.`
        },
        {
          title: `Local anaesthetic systemic toxicity`,
          content: `Local anaesthetic systemic toxicity (LAST) follows an overdose or an inadvertent intravascular injection. Aspirate before each injection and inject slowly.

- **Early features:** circumoral and tongue numbness, a metallic taste, light-headedness, tinnitus, visual disturbance, slurred speech, anxiety and muscle twitching.
- **Severe features:** sudden agitation or loss of consciousness, seizures, bradycardia, conduction block, ventricular arrhythmias and cardiac arrest. Bupivacaine is more cardiotoxic than lidocaine.

Management follows the Association of Anaesthetists guideline. Stop injecting, call for help, maintain the airway with 100% oxygen and support ventilation (avoid hypercapnia and acidosis, which worsen toxicity), treat seizures with a benzodiazepine, start cardiopulmonary resuscitation if needed, and give 20% lipid emulsion: an initial bolus of 1.5 mL/kg over one minute and an infusion of 15 mL/kg per hour, with repeat boluses and a doubled infusion rate if circulation is not restored. Resuscitation may need to be prolonged. Every emergency room where large volumes of local anaesthetic are used should know where its lipid emulsion is kept.`
        }
      ]
    },
    {
      title: `Wound Preparation: Irrigation, Debridement and Haemostasis`,
      content: `The single most important thing you can do to prevent infection in a traumatic wound is to clean it properly. Sutures do not prevent infection; clean wounds do.

The usual sequence is: control bleeding with pressure, perform the neurovascular and motor examination, give anaesthesia, clean the surrounding skin, irrigate the wound, explore it, debride it, achieve haemostasis, then decide on closure.`,
      subsections: [
        {
          title: `Irrigation`,
          content: `- Irrigation removes bacteria and small particles by mechanical action. Volume and adequate pressure matter more than the solution used.
- Sterile normal saline is standard. Systematic reviews, including the Cochrane review of water for wound cleansing, have found no evidence that clean drinkable tap water causes more infection than sterile saline in acute wounds, which is important where saline is scarce.
- A commonly taught guide is about 50–100 mL per centimetre of wound, more for contaminated wounds. Many units simply irrigate until the wound is visibly clean.
- A 20–35 mL syringe with an 18 or 19 gauge cannula generates a useful irrigation pressure for small wounds. A saline bag squeezed or punctured, or a giving set, suits larger wounds. Protect yourself with gloves, apron and eye protection from splashback.
- Very high pressure (pulsatile lavage) can drive bacteria deeper and damage tissue, and is reserved for theatre in selected cases.
- Avoid scrubbing the wound itself with strong antiseptics such as concentrated povidone-iodine, hydrogen peroxide or chlorhexidine in alcohol, which are cytotoxic. Antiseptics are used on the surrounding intact skin.`
        },
        {
          title: `Debridement and traumatic tattooing`,
          content: `Debridement is the removal of dead, devitalised and contaminated tissue and foreign material until healthy, bleeding tissue remains. In the emergency room it is usually conservative: trimming ragged or crushed edges with a scalpel or sharp scissors so that clean edges can be apposed. On the face, where every millimetre matters and the blood supply is excellent, debride very sparingly. On the trunk and limbs, dead fat and muscle must be removed thoroughly, and extensive debridement belongs in theatre.

Embedded grit and road dirt, if left, cause permanent traumatic tattooing that is very difficult to correct later. Remove it early (ideally within the first day, before the epithelium grows over it) with scrubbing using a sterile brush or gauze, the tip of a needle or a fine blade, under adequate anaesthesia, which may mean general anaesthesia for extensive facial road rash in a child.`
        },
        {
          title: `Haemostasis, hair and skin preparation`,
          content: `- Most bleeding stops with five to ten minutes of firm direct pressure and elevation.
- Visible bleeding vessels can be tied with a fine absorbable ligature or cauterised with bipolar diathermy. Never clamp blindly in a wound, especially in the hand, wrist or face, because nerves run with arteries and blind clamping crushes them.
- In limb wounds a pneumatic tourniquet (or a sphygmomanometer cuff inflated above systolic pressure, or a finger tourniquet made from a glove finger) gives a bloodless field for exploration. Record the time, keep it as short as possible, and always remember to remove it.
- Clip hair if it gets in the way, using scissors or clippers. Avoid razors, which cause micro-abrasions and increase infection.
- Never shave or clip the eyebrow: it may not regrow normally, and it is an essential landmark for alignment.
- Clean the surrounding skin with an antiseptic such as povidone-iodine or aqueous chlorhexidine and drape the area.`
        }
      ]
    },
    {
      title: `Deciding How and When to Close`,
      content: `Once a wound is clean and explored, decide how it should be closed. The questions are: is it safe to close (contamination, time, bite, infection), can the edges meet without tension, and are deep structures repaired?

There is no fixed "golden period" after which a wound can never be closed. The old six-hour rule has been relaxed by evidence that well-cleaned wounds can often be closed safely many hours after injury, especially on the face and scalp, where closure up to 24 hours (and occasionally later) is routine. The decision rests on the location, blood supply, contamination, mechanism and the patient's host defences, not on a clock alone.

| Situation | Recommended approach |
|---|---|
| Clean, sharp, recent wound anywhere | Primary closure after irrigation |
| Clean facial or scalp wound presenting up to about 24 hours | Primary closure is usually appropriate |
| Clean limb or trunk wound presenting about 6–12 hours or more | Individual judgement: thorough irrigation then primary closure in many cases; delayed primary closure if contaminated or the host is compromised |
| Heavily contaminated wound, crush, farm or sewage injury | Debride, irrigate, leave open, delayed primary closure at 3–5 days |
| Dog bite to the face | Usually primary closure after meticulous irrigation, with antibiotic prophylaxis |
| Dog or cat bite to the hand, any human bite to the hand | Do not close primarily; irrigate, debride, leave open, elevate, antibiotics |
| Clinically infected wound | Never close; open, drain, debride, culture, antibiotics |
| Tissue loss with exposed tendon, bone, nerve or joint | Specialist reconstruction (graft or flap) |
| Small (under about 2 cm) uncomplicated hand laceration without deep injury | Conservative management with dressing is a reasonable option |

The last point comes from a randomised trial by Quinn and colleagues (BMJ, 2002), which found similar cosmetic and functional outcomes when small uncomplicated hand lacerations were treated without sutures. Many minor wounds can likewise be closed with adhesive strips or tissue glue.`,
      subsections: [
        {
          title: `The reconstructive ladder`,
          content: `When a wound cannot be closed directly, plastic surgeons think in terms of a ladder (or elevator) of options of increasing complexity:

1. Healing by secondary intention
2. Delayed primary closure
3. Primary closure, including undermining to reduce tension
4. Skin graft, split or full thickness
5. Local flap
6. Regional or pedicled distant flap
7. Free tissue transfer (microvascular free flap)

Modern practice does not insist on climbing the ladder one rung at a time. The aim is to choose the option that gives the best functional and aesthetic result with acceptable risk, which may mean going straight to a flap for an exposed tendon or a fracture of the tibia. The house officer's role is to recognise when a wound needs a rung above direct closure and to prepare the wound well for whoever does it.`
        },
        {
          title: `Avoiding tension and dead space`,
          content: `- Tension causes ischaemia of the wound edges, wide scars, suture marks and dehiscence. If edges come together only with tight knots, do not force them.
- Undermining (separating skin from the deeper layer with scissors at the level of the subcutaneous fat or just above the deep fascia) allows the edges to slide together. On the scalp undermine in the subgaleal plane.
- Buried absorbable dermal sutures take the tension away from the skin surface.
- Dead space allows haematoma or seroma to collect. Close it with a few absorbable sutures in the fat (sparingly, as many fat sutures add foreign material) or use a small drain and a pressure dressing.
- A wound that cannot be closed without tension should be left partly open, closed with a graft, or referred.`
        }
      ]
    },
    {
      title: `TIME: Managing the Wound Left Open`,
      content: `Some traumatic wounds cannot or should not be closed at the first visit: heavily contaminated wounds, late presentations, bites to the hand, wounds with tissue loss and wounds that become infected or break down after repair. These open wounds are where the principles of modern wound care apply. The TIME framework, introduced in the early 2000s as part of the concept of wound bed preparation (Schultz and colleagues, 2003) and refined since, is a structured way of looking at any open wound and deciding what is preventing it from healing. Each letter names a barrier to healing and the intervention that removes it.

| Letter | Principle | Problem in the wound | Clinical aim | Typical interventions |
|---|---|---|---|---|
| T | Tissue management | Non-viable or deficient tissue: necrosis, eschar, slough, crushed muscle, foreign material | A clean, viable, well-vascularised wound bed | Surgical or sharp debridement, autolytic debridement with moist dressings, enzymatic or mechanical debridement, removal of foreign bodies |
| I | Infection and inflammation control | High bacterial burden, biofilm, prolonged inflammation, clinical infection | Bacterial balance and an end to persistent inflammation | Cleansing, debridement, topical antiseptics (iodine, silver, honey, polyhexanide), systemic antibiotics for spreading infection, drainage of pus |
| M | Moisture balance | Desiccation (cells die and migration stops) or excess exudate (maceration of the edges) | A moist but not wet wound surface | Dressings matched to exudate: hydrogels for dry wounds, foams and alginates for heavy exudate, negative pressure wound therapy, treating oedema by elevation or compression |
| E | Edge (epithelial) advancement | Edges that are rolled, undermined, non-advancing or callused | Migrating keratinocytes and a shrinking wound | Re-assess T, I and M, refresh the edges, consider biopsy if atypical, then definitive closure: delayed suture, skin graft or flap |

TIME is not a sequence that is completed once. It is a cycle: assess the wound at every dressing change against each letter, correct what is wrong, and move towards closure.`,
      subsections: [
        {
          title: `T: Tissue management in trauma`,
          content: `In a traumatic wound, non-viable tissue includes crushed skin edges, dead fat, muscle that fails the four Cs test, devitalised tendon paratenon, bone fragments without soft tissue attachment, clot and foreign matter. Necrotic tissue is food for bacteria, prolongs inflammation and physically prevents granulation and epithelialisation.

- Sharp surgical debridement in theatre is the gold standard for large or contaminated wounds. It is repeated every 24–72 hours until the wound is clean ("second look").
- At the bedside, loose slough can be removed with forceps and scissors, staying within dead tissue.
- Autolytic debridement uses moist dressings such as hydrogels to let the body's own enzymes soften and lift slough; it is slow but painless and suits small wounds.
- Dry black eschar over an ischaemic foot should not be debrided until the circulation has been assessed, because debridement of an unreconstructable ischaemic limb can create a larger, non-healing wound.`
        },
        {
          title: `I: Infection and inflammation control`,
          content: `All open traumatic wounds are colonised; the goal is to prevent progression to local and then spreading infection. Signs of local infection include increasing pain, erythema, warmth, swelling, purulent discharge, friable bleeding granulation and malodour. Spreading erythema, lymphangitis, fever and systemic upset indicate cellulitis or deeper infection.

- Debridement and cleansing at each change reduce bacterial load and disrupt biofilm.
- Topical antimicrobials (cadexomer or povidone-iodine, silver dressings, medical-grade honey, polyhexanide) are used for limited periods in locally infected wounds, then reviewed after about two weeks.
- Systemic antibiotics are reserved for spreading infection, systemic signs, bites, open fractures and high-risk hosts, and should be guided by culture of tissue or pus, not surface swabs.
- Pus must be drained. Antibiotics cannot sterilise an abscess.`
        },
        {
          title: `M: Moisture balance`,
          content: `Epithelial cells migrate across a moist surface far faster than across a dry scab, which was shown in classic experimental work by Winter in the 1960s. Too much moisture, however, macerates the surrounding skin and enlarges the wound.

| Wound state | Dressing approach |
|---|---|
| Dry, sloughy | Hydrogel with a secondary film or gauze to donate moisture |
| Low exudate, clean | Non-adherent contact layer, film or hydrocolloid |
| Moderate to heavy exudate | Alginate or foam; change frequency adjusted to strike-through |
| Very heavy exudate or large cavity | Negative pressure wound therapy where available, or improvised suction dressings under supervision |
| Exudate from oedema | Elevation, treatment of the cause, compression where arterial supply allows |

In resource-limited settings, saline-moistened gauze changed often enough to stay moist, paraffin gauze as a contact layer, and honey are practical and effective options. Gauze that dries onto the wound and is ripped off at each change damages new tissue and should be avoided.`
        },
        {
          title: `E: Edge advancement and closure`,
          content: `A healthy wound edge is flat, pink and creeping inwards. If the wound is not shrinking by a meaningful amount (many guidelines use a reduction in area of roughly 40–50% over about four weeks as a guide) despite correction of tissue, infection and moisture problems, step back and reassess. Rolled (epibole), undermined or hyperkeratotic edges may need to be refreshed by sharp debridement. A chronic, non-healing, everted or heaped-up edge in a long-standing wound or scar should raise the possibility of malignant change (a Marjolin ulcer) and be biopsied.

For the acute traumatic wound, edge advancement usually means a deliberate decision to close: delayed primary suture once the wound is clean (typically three to five days after injury), a split-thickness skin graft on healthy granulation tissue, or a flap where tendon, bone or joint is exposed. Later extensions of the framework, such as TIMERS (adding Regeneration or repair of tissue, and Social and patient-related factors), emphasise the importance of the patient's nutrition, smoking, diabetes control, mobility and ability to attend for dressings, all of which are highly relevant to Nigerian patients who may live far from the hospital.`
        }
      ]
    },
    {
      title: `Suture Materials, Instruments and Techniques`,
      content: `The ideal suture is strong, easy to handle, holds knots securely, provokes minimal tissue reaction and is gone or removed before it leaves marks.

| Property | Absorbable | Non-absorbable |
|---|---|---|
| Examples | Polyglactin 910 (Vicryl), rapidly absorbed polyglactin (Vicryl Rapide), poliglecaprone (Monocryl), polydioxanone (PDS), catgut where still used | Nylon (polyamide, Ethilon), polypropylene (Prolene), silk |
| Main uses | Buried dermal and deep sutures, mucosa, children's skin (rapid types), subcuticular closure | Skin closure that will be removed, tendon repair, vessels |
| Notes | Braided Vicryl handles well but harbours bacteria; monofilaments are smoother | Silk handles beautifully but is reactive and leaves marks; avoid for skin |

Suture size is described in the USP system, in which more zeros mean a finer thread (6/0 is finer than 4/0). Choose the finest thread that will hold the wound.

| Site | Skin suture | Deep or dermal suture | Usual removal time |
|---|---|---|---|
| Face | 6/0 nylon or polypropylene (5/0 if 6/0 unavailable) | 5/0 absorbable | 5 days (3–5 days on eyelids) |
| Scalp | 3/0 or 4/0 nylon, or staples | 3/0 absorbable to galea if gaping | 7–10 days |
| Trunk | 3/0 or 4/0 nylon | 3/0 absorbable | 10–14 days |
| Arm | 4/0 nylon | 3/0 or 4/0 absorbable | 7–10 days |
| Leg | 4/0 nylon | 3/0 or 4/0 absorbable | 10–14 days |
| Over joints | 4/0 nylon | 4/0 absorbable | About 14 days |
| Hand and fingers | 4/0 or 5/0 nylon | Rarely needed | 10–14 days |
| Palm and sole | 4/0 nylon | Rarely needed | 14–21 days |
| Lip mucosa, tongue, intraoral | Not applicable | 4/0 or 5/0 rapidly absorbable | Not removed |

Removal times are guides; wounds under tension, in the elderly, in steroid users and in diabetics may need longer, and early removal on the face is usually followed by adhesive strips.`,
      subsections: [
        {
          title: `Instruments and tissue handling`,
          content: `- Use toothed (Adson) forceps to hold the dermis or the subcutaneous tissue, never to crush the epidermis. Skin hooks are gentler still.
- Hold the needle holder at its tip, with the needle grasped about two thirds of the way back from the point.
- Follow the curve of the needle as it passes through tissue: rotate the wrist, do not push straight.
- Enter the skin at 90 degrees so that the bite is wider at the base than at the surface; this everts the edges.
- Take bites of equal depth and distance on each side. Mismatched depths produce a step.
- Typical bites are about 2 mm from the edge and 2 mm deep on the face, and about 3–5 mm on the trunk and limbs, with similar spacing between sutures.
- Tie knots just tight enough to appose the edges. Wounds swell after repair, and a knot that blanches the skin will cut through and leave a mark.`
        },
        {
          title: `Core suture techniques`,
          content: `| Technique | How it works | Best uses | Cautions |
|---|---|---|---|
| Simple interrupted | Single loops tied separately | Most lacerations; allows adjustment and removal of individual sutures if infection develops | Time-consuming in long wounds |
| Vertical mattress | Far-far, near-near bites in one plane | Everting edges in lax skin (back of hand, elbow), wounds that tend to invert | Leaves more marks if left in; remove on time |
| Horizontal mattress | Two parallel bites side by side | Tension spreading, thick palm and sole skin, haemostasis on the scalp | Can strangle the edges if tied too tight |
| Buried dermal (deep) | Absorbable stitch with the knot buried deep | Reduces tension, closes dead space, allows earlier skin suture removal | Do not place too superficially, or the knot extrudes |
| Continuous subcuticular | Running intradermal stitch, absorbable or removable | Linear clean wounds under little tension, good cosmetic result, no suture marks | Unsuitable for contaminated or irregular wounds |
| Continuous over and over | Running simple stitch | Long, straight, clean wounds and scalp | One break loosens all; infection cannot be drained selectively |
| Half-buried horizontal mattress (corner stitch) | Intradermal pass through the flap tip | Tips of triangular or stellate flaps | Preserves tip blood supply; superficial sutures across a tip can kill it |`
        },
        {
          title: `Alternatives to sutures`,
          content: `- **Tissue adhesive (2-octyl or n-butyl cyanoacrylate):** fast, painless, no removal needed. A Cochrane review of tissue adhesives for traumatic lacerations found cosmetic results similar to sutures, with a small increase in dehiscence. Use it for short, clean, low-tension wounds with edges that meet easily, especially in children. Hold the edges apposed, apply in thin layers over the surface, never inside the wound, and protect the eyes. Avoid it over joints, on hands under tension, on mucosa, in hairy areas and on contaminated or bite wounds.
- **Adhesive skin closure strips:** excellent for superficial, low-tension wounds, for skin flaps of the fragile elderly pretibial area, and to support wounds after early suture removal. Tincture of benzoin improves adhesion. They fail on moist, hairy or mobile skin.
- **Staples:** fast and strong on the scalp and trunk, with a lower risk of needlestick. They give a less precise closure, are unsuitable for the face, and must be removed with a staple remover.
- **Hair apposition technique:** on the scalp, strands of hair on either side of a short, clean laceration are twisted together and secured with a drop of tissue adhesive. A randomised trial (Hock and colleagues, 2002) found it at least as good as sutures for suitable scalp wounds, and no removal visit is needed.`
        }
      ]
    },
    {
      title: `Region-Specific Repairs`,
      content: `Most errors in laceration repair happen in the regions where anatomy is unforgiving. Each of the areas below has landmarks that must be realigned exactly and hidden structures that must be checked.`,
      subsections: [
        {
          title: `Face: general rules`,
          content: `- The face has an excellent blood supply, so debride minimally, close primarily even after some delay, and expect rapid healing.
- Align landmarks first: the vermilion border, the eyebrow, the eyelid margin, the alar rim, the helical rim and the hairline. One perfectly placed key suture at a landmark is worth ten later sutures.
- Use 6/0 monofilament for skin and remove at about five days, then apply adhesive strips.
- Check facial nerve function (raise eyebrows, close eyes tightly, smile, show teeth, purse lips) before anaesthesia. Branches injured posterior to a vertical line dropped from the lateral canthus are usually large enough to be repaired and need urgent referral; injuries anterior to that line usually recover because of rich branching.
- The parotid duct runs along the middle third of a line from the tragus to the midpoint of the upper lip. A deep cheek laceration on that line, with clear fluid or with facial weakness, needs exploration and duct repair over a stent by a specialist.`
        },
        {
          title: `Lip, eyelid and nose`,
          content: `- **Lip:** a 1 mm step in the vermilion border (the white roll) is visible from across a room. Mark the border with a skin marker or a needle scratch before infiltration distorts it, consider an infraorbital or mental block instead of local infiltration, and place the first suture exactly at the border. Then repair muscle (orbicularis oris) with absorbable sutures, mucosa with rapidly absorbable sutures, and skin with 6/0. Full-thickness lip lacerations with loss of more than a small portion of the lip need specialist repair.
- **Eyelid:** refer lacerations of the lid margin, lacerations medial to the punctum (risk of canalicular injury), lacerations with protruding fat (which indicates penetration of the orbital septum) and any suspicion of globe injury. Check visual acuity in every periorbital wound.
- **Nose:** look inside for a septal haematoma (a boggy, bluish swelling), which must be drained promptly to avoid septal necrosis, abscess and saddle-nose deformity. Align the alar rim carefully; full-thickness nasal lacerations need layered repair of lining, cartilage and skin.`
        },
        {
          title: `Ear and scalp`,
          content: `- **Ear:** the cartilage has no blood supply of its own and depends on the overlying perichondrium and skin. Cover exposed cartilage, align the helical rim first, and suture skin with 6/0, taking only small bites of perichondrium if any. An auricular haematoma must be drained and a bolster or compressive dressing applied to prevent the cauliflower ear deformity caused by cartilage necrosis and fibrosis.
- **Scalp:** the scalp bleeds heavily because its vessels are held open in dense connective tissue. Palpate and look for a skull fracture through the wound with a gloved finger. Repair the galea aponeurotica with absorbable sutures if it is divided and the wound gapes, because unrepaired galea can produce frontalis asymmetry in forehead wounds and allows haematoma. Close the skin with staples, nylon or the hair apposition technique. A subgaleal haematoma can be large in children and should be watched.`
        },
        {
          title: `Hand and fingers`,
          content: `Hand wounds are the commonest place for serious injuries to be missed.

- Know the flexor tendon zones. Zone II (from the distal palmar crease to the insertion of flexor digitorum superficialis, historically called "no man's land") contains both flexor tendons in a tight sheath and needs specialist repair.
- Test flexor digitorum profundus by blocking the middle phalanx and asking the patient to flex the distal interphalangeal joint, and flexor digitorum superficialis by holding the other fingers extended and asking the patient to flex the finger at the proximal interphalangeal joint.
- Test each extensor; an extensor tendon cut over the distal joint gives a mallet finger and over the proximal joint a boutonnière deformity, which can develop over days.
- A wound over a metacarpophalangeal joint in someone who punched another person's mouth (fight bite) is a human bite into the joint until proven otherwise. The tendon and joint wound move away from the skin wound when the fist is opened, so examine with the fist clenched.
- Fingertip injuries with small areas of pulp loss (under about 1 cm square without exposed bone) heal very well by secondary intention with simple dressings, especially in children.
- Nail bed lacerations under a displaced or avulsed nail are repaired with fine absorbable sutures (or tissue adhesive) after nail removal. Replacing the nail plate to splint the nail fold has long been taught, but a UK multicentre randomised trial in children (the NINJA trial, 2020) found no cosmetic benefit from replacing the nail and slightly more infection, so many units now discard it. Follow your unit's practice. A subungual haematoma with an intact nail and nail fold can usually be treated by trephining alone.
- Elevate injured hands in a sling and splint them in the safe position (wrist slightly extended, metacarpophalangeal joints flexed, interphalangeal joints extended) when needed.`
        },
        {
          title: `Pretibial lacerations in the elderly`,
          content: `Older people, especially women and those on long-term steroids or anticoagulants, sustain flap lacerations of thin pretibial skin after minor knocks. The flaps are often distally based, with poor blood supply, and sutures tear straight through the skin.

- Clean the wound and evacuate any clot under the flap, which otherwise kills it.
- Gently unroll the flap and lay it back in position without tension, trimming only obviously dead tissue.
- Secure it with adhesive strips placed with gaps between them for drainage, or with a few sutures through strips if necessary; avoid tight sutures.
- Apply a non-adherent dressing and light support bandage, and elevate the leg.
- Review within a few days. If the flap dies or a large area of skin is lost, refer early for consideration of excision and skin grafting, which often heals faster than waiting.
- Assess why the patient fell and look for anaemia, poor vision, postural hypotension or medication problems.`
        }
      ]
    },
    {
      title: `Special Wounds: Bites, Crush, Degloving and Injection`,
      content: `Some mechanisms carry risks out of proportion to the skin wound and need a different approach from a simple laceration.

| Wound type | Main risk | Key management |
|---|---|---|
| Dog bite | Polymicrobial infection (including Pasteurella and Capnocytophaga), crush, rabies | Copious irrigation and washing, debridement, primary closure on the face, delayed closure elsewhere, antibiotic prophylaxis for higher-risk wounds, rabies post-exposure prophylaxis |
| Cat bite | Deep puncture with high infection rate, tenosynovitis, septic arthritis | Do not close, irrigate, antibiotics for nearly all, review within a day or two |
| Human bite and fight bite | Mixed aerobic and anaerobic flora including Eikenella corrodens; joint infection; blood-borne viruses | Explore (often in theatre), irrigate, do not close, antibiotics, consider HIV and hepatitis B prophylaxis |
| Crush injury | Tissue death, compartment syndrome, rhabdomyolysis | Generous debridement, fasciotomy if compartment syndrome, watch potassium and renal function |
| Degloving | Loss of skin blood supply, often underestimated | Specialist assessment; the avulsed skin may be defatted and replaced as a graft or excised |
| High-pressure injection | Chemical and ischaemic necrosis spreading along tissue planes from a tiny wound | Emergency surgical decompression and debridement; never a ring block with adrenaline; never discharge |
| Machete and cutlass wounds | Deep division of tendons, nerves, vessels and bone with a deceptively clean skin edge | Full exploration; treat as complex until proven otherwise |
| Gunshot wounds | Cavitation, contamination, retained fragments | Trauma assessment, debridement of devitalised tissue, wounds usually left open |`,
      subsections: [
        {
          title: `Bite wound principles`,
          content: `- Wash every animal bite immediately and thoroughly with soap and running water for at least 15 minutes, then apply a virucidal antiseptic such as povidone-iodine. This is the first and one of the most effective steps in rabies prevention.
- Irrigate copiously and debride devitalised tissue.
- Face and scalp dog bites can usually be closed primarily after thorough cleaning, because the blood supply is excellent and the cosmetic cost of open healing is high. Hand bites, puncture wounds, cat bites and human bites should not be closed primarily.
- Antibiotic prophylaxis is recommended for human bites that break the skin and draw blood (and considered when the skin is broken without bleeding in a high-risk site or patient), for cat bites that break the skin, and for animal bites that are deep, involve the hand, foot, face, genitals, a joint, tendon or bone, are puncture wounds, or occur in immunocompromised, diabetic or asplenic patients. Co-amoxiclav is the usual first choice in UK guidance (NICE NG184), commonly given as 625 mg orally three times a day for three days for prophylaxis and for five days for treatment; alternatives exist for penicillin allergy (for example doxycycline with metronidazole in adults). Check local guidance.
- Review in 24–48 hours. Admit those with spreading infection, systemic features, joint or tendon involvement, or bites to the hand that are becoming infected.`
        },
        {
          title: `Rabies post-exposure prophylaxis`,
          content: `Rabies is endemic in Nigeria and dogs cause the great majority of human cases. The WHO position paper (2018) classifies exposures and recommends prophylaxis as follows.

| WHO category | Exposure | Recommended action |
|---|---|---|
| I | Touching or feeding animals, licks on intact skin | Wash exposed skin; no prophylaxis needed |
| II | Nibbling of uncovered skin, minor scratches or abrasions without bleeding | Wound washing and immediate vaccination |
| III | Single or multiple transdermal bites or scratches, licks on broken skin, contamination of mucosa with saliva, exposure to bats | Wound washing, immediate vaccination and rabies immunoglobulin |

- Vaccine schedules recommended by WHO include intradermal regimens (for example two sites on days 0, 3 and 7) and intramuscular regimens (for example one dose on days 0, 3, 7 and a fourth between days 14 and 28). Follow the schedule your hospital stocks and document every dose.
- Rabies immunoglobulin (human, 20 IU/kg; or equine, 40 IU/kg) should be infiltrated into and around the wound as much as is anatomically feasible, ideally with the first vaccine dose and no later than seven days after it.
- Do not wait for the animal's observation result to start prophylaxis in a category II or III exposure. Prophylaxis may be stopped if a dog or cat remains healthy for ten days of observation or is shown to be negative by a reliable laboratory.
- Wound closure should, where possible, be delayed until after immunoglobulin is infiltrated, or sutures placed loosely.`
        },
        {
          title: `Crush, compartment syndrome and degloving`,
          content: `Crush wounds often look small at the skin but hide extensive muscle injury. Watch for compartment syndrome: pain out of proportion to the injury, pain on passive stretch of the muscles in the compartment, a tense swollen compartment, and later paraesthesia. Pulses are usually present until late, so a palpable pulse does not exclude it. Compartment syndrome is a surgical emergency requiring fasciotomy. Remove circumferential dressings and casts, keep the limb at heart level rather than elevated, and call the surgical team. In prolonged entrapment, monitor for crush syndrome with hyperkalaemia, myoglobinuria and acute kidney injury; generous intravenous fluids started early reduce the risk.

Degloving injuries are often underestimated. In open degloving the flap may look pink initially but its blood supply has been torn from below. In closed degloving (the Morel-Lavallée lesion over the greater trochanter, for example) a collection forms under intact skin. Both need specialist assessment.`
        }
      ]
    },
    {
      title: `Tetanus and Antibiotic Prophylaxis`,
      content: `Tetanus is caused by the toxin of Clostridium tetani, whose spores are found in soil, dust and animal faeces and thrive in anaerobic, devitalised tissue. It still causes deaths in Nigerian adults, many of whom received no booster after childhood, and in neonates where maternal immunisation and clean delivery practices are lacking. Every wound is an opportunity to check and complete immunisation.

The national schedules differ, but the principles are the same. The table follows UK Green Book guidance, which is widely used as a reference; adapt it to the Nigerian national schedule and to what vaccines are available (tetanus and diphtheria toxoid, Td, is preferred over tetanus toxoid alone for adolescents and adults).

| Immunisation status | Clean wound | Tetanus-prone wound | High-risk tetanus-prone wound |
|---|---|---|---|
| Fully immunised (five doses at appropriate intervals), or adequately primed with the last dose within 10 years | None required now; complete the schedule later if doses are outstanding | None required now | Vaccine not required; immunoglobulin is not routinely needed |
| Adequately primed but the last dose was more than 10 years ago, or boosters not up to date | None required now; complete the schedule later | Immediate reinforcing dose of vaccine | Immediate reinforcing dose of vaccine plus human tetanus immunoglobulin in a different site |
| Primary course incomplete, never immunised, or status unknown | Immediate dose of vaccine, then complete a primary course | Immediate dose of vaccine, a full primary course, and human tetanus immunoglobulin in a different site | Immediate dose of vaccine, a full primary course, and human tetanus immunoglobulin in a different site |

The single most important practical point in the table is that a patient whose immunisation is incomplete or unknown and who has a tetanus-prone wound needs immunoglobulin as well as vaccine, because vaccine takes weeks to produce protective antibody.

Human tetanus immunoglobulin is given intramuscularly, usually 250 IU, increased to 500 IU when more than 24 hours have passed since injury, when there is heavy contamination or after burns. Thorough debridement remains essential, because neither vaccine nor immunoglobulin protects against toxin produced by a large mass of dead, infected tissue. Many guidelines differ in detail (for example the US CDC uses an interval of more than five years since the last dose for tetanus-prone wounds), so follow your hospital protocol and document what you gave. In some Nigerian hospitals human tetanus immunoglobulin is not stocked and equine antitetanus serum is used instead; it carries a real risk of anaphylaxis and serum sickness, so give it only according to the local protocol, with adrenaline and resuscitation equipment at hand, and observe the patient afterwards.`,
      subsections: [
        {
          title: `When antibiotics help and when they do not`,
          content: `Routine antibiotics do not reduce infection in clean, well-irrigated, uncomplicated lacerations, and they cause side effects and resistance. They are a substitute for neither cleaning nor debridement. Consider prophylaxis for:

- Bites (human and higher-risk animal bites, as above)
- Wounds with exposed tendon, bone or joint, and open fractures (where early intravenous antibiotics are standard and reduce infection)
- Heavily contaminated wounds, especially with soil, faeces or farm material
- Delayed presentation with significant contamination
- Intraoral wounds that communicate with the skin (through-and-through lip lacerations)
- Patients with diabetes, immunosuppression, lymphoedema, asplenia, or prosthetic heart valves where the wound is contaminated
- Crush injuries with devitalised tissue

For contaminated non-bite wounds, an agent active against Staphylococcus aureus and streptococci is usually adequate (for example flucloxacillin, or co-amoxiclav where anaerobes or mixed flora are likely). Courses for prophylaxis are short. Treatment of established cellulitis should follow skin and soft tissue infection guidelines such as those of the Infectious Diseases Society of America and local antibiograms.`
        },
        {
          title: `Recognising necrotising soft tissue infection`,
          content: `Necrotising fasciitis can follow even minor trauma, especially in diabetics, alcohol users and the immunocompromised. Suspect it when pain is severe and out of proportion to the skin signs, when the patient is systemically unwell, when the skin shows dusky discolouration, bullae, anaesthesia or crepitus, and when infection spreads despite antibiotics. A raised white cell count, low sodium and a high C-reactive protein support the diagnosis, but no scoring system excludes it. The treatment is urgent radical surgical debridement plus broad-spectrum intravenous antibiotics and resuscitation. Do not wait for imaging.`
        }
      ]
    },
    {
      title: `Aftercare, Suture Removal and Follow-up`,
      content: `A good repair can be ruined by poor aftercare. Give the patient clear verbal and written instructions in a language they understand.

- Keep the wound clean and dry for the first 24–48 hours, then allow gentle washing with clean water and patting dry. Wounds closed with tissue adhesive may be briefly wetted but should not be soaked or scrubbed, and ointments should not be applied over the glue.
- A simple dressing for the first day or two protects the wound. On the face, a thin layer of petroleum jelly can stop crusts forming.
- Elevate hand and limb wounds to reduce swelling and pain.
- Give simple analgesia: paracetamol with or without an anti-inflammatory if there are no contraindications.
- Explain the warning signs that should bring them back early: increasing pain, spreading redness, swelling, pus, fever, red streaks up the limb, numbness or new loss of movement.
- Arrange suture removal at the right time and place (often a primary health centre nearer home), and write the removal date on the discharge note.
- Advise avoiding stretching wounds over joints and on the back, and heavy lifting, for several weeks.
- Advise sun protection of facial scars for at least six to twelve months, because ultraviolet exposure causes persistent hyperpigmentation, which is particularly troublesome in pigmented skin.`,
      subsections: [
        {
          title: `Removing sutures`,
          content: `- Clean the line, lift each knot gently with forceps, cut the suture close to the skin on one side, and pull it out towards the wound so that the wound is not pulled apart.
- Never pull a contaminated external segment through the wound tract.
- If the wound gapes as sutures come out, stop, remove alternate sutures, apply adhesive strips and review again in a few days.
- Sutures left in too long cause epithelial tracts and permanent cross-hatched marks ("railway track" scars), and act as foci for infection. Sutures removed too early lead to dehiscence and a widened scar. Buried dermal sutures allow earlier skin suture removal on the face.`
        },
        {
          title: `Documentation`,
          content: `A good note protects the patient and the doctor, and is often requested later by the police or the courts. Record:

- Time, mechanism and place of injury, and who brought the patient
- Site (use anatomical terms and distances from landmarks), length, depth, shape and type of wound
- Neurovascular and tendon examination before anaesthesia
- Anaesthetic agent, concentration and volume
- Irrigation, exploration findings (including the deep structures seen to be intact), debridement and foreign bodies removed
- Closure method, suture type and size, and number of sutures
- Tetanus status and what was given, with batch numbers
- Rabies prophylaxis, antibiotics and analgesia given
- Aftercare instructions and the follow-up plan
- Photographs and diagrams where available, with consent`
        }
      ]
    },
    {
      title: `Complications and Scar Management`,
      content: `Complications are best prevented, but must be recognised and handled promptly when they occur.

| Complication | Usual timing | Causes | Management |
|---|---|---|---|
| Haematoma | Hours to days | Poor haemostasis, anticoagulants, dead space | Remove some sutures and evacuate; control bleeding; pressure dressing |
| Wound infection | Day 2–7 typically | Contamination, inadequate cleaning, foreign body, dead tissue, compromised host | Open the wound (remove sutures), drain pus, culture, antibiotics, delayed closure or secondary healing |
| Dehiscence | Usually after suture removal | Tension, infection, early suture removal, poor healing factors | Assess cause; adhesive strips for small gaps; resuture after cleaning if early and clean; otherwise heal secondarily |
| Retained foreign body | Persistent pain, discharge, sinus | Incomplete exploration | Imaging and surgical exploration |
| Missed tendon or nerve injury | Discovered at review | Inadequate examination | Urgent specialist referral; delayed repair or grafting often needed |
| Skin flap necrosis | Days | Distally based or crushed flap, haematoma, tension | Debride and graft or let heal; avoid tight sutures on flaps |
| Suture marks and widened scar | Weeks | Sutures left in too long, tension | Prevention; later scar revision |
| Hypertrophic scar | Weeks to months | Tension, delayed healing, infection, burns | Pressure, silicone gel or sheets, massage; usually improves over a year |
| Keloid | Months | Genetic tendency, pigmented skin, typical sites | Silicone, intralesional steroids, pressure, excision with adjuvant therapy under specialist care |
| Contracture | Weeks to months | Scars across joints or flexion creases | Splinting, physiotherapy, later Z-plasty or grafting |
| Traumatic tattooing | Permanent once healed over | Embedded grit not removed early | Prevention; later dermabrasion or laser |`,
      subsections: [
        {
          title: `Hypertrophic scars versus keloids`,
          content: `| Feature | Hypertrophic scar | Keloid |
|---|---|---|
| Boundaries | Remains within the original wound | Extends beyond the original wound margin |
| Onset | Within weeks of injury | May appear months after injury |
| Natural history | Often regresses over 12–18 months | Rarely regresses; tends to grow |
| Sites | Anywhere, especially across joints and tension areas | Earlobes, presternal area, shoulders, upper back, jaw line |
| Recurrence after excision | Uncommon if tension is corrected | High after excision alone |
| Typical treatment | Pressure, silicone, massage, steroid injection, revision of contracting scars | Intralesional triamcinolone, silicone, pressure (for example earring pressure clips), excision combined with steroids or radiotherapy in specialist units |

Intralesional triamcinolone acetonide is the mainstay of keloid treatment, usually injected every few weeks in courses; side effects include skin atrophy, telangiectasia and hypopigmentation, which is conspicuous in dark skin. The house officer should not excise a keloid alone, because simple excision commonly produces a larger recurrence.`
        },
        {
          title: `Counselling about scars`,
          content: `Every laceration leaves a scar. Tell patients honestly that the scar will look red and raised for some months, will flatten and fade over a year or more, and that the final result cannot be judged before twelve to eighteen months. Advise massage of the healed scar with a simple moisturiser once it is fully epithelialised, silicone gel or sheets if available and affordable, and sun protection. Scars that remain wide, depressed, contracted or disfiguring after maturation can be considered for revision by the plastic surgery team. Patients worry greatly about facial scars, and a few minutes of explanation prevents distress and complaints later.`
        }
      ]
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `Children, older people and pregnant women each change some part of laceration care, as does working where supplies and staff are limited.`,
      subsections: [
        {
          title: `Children`,
          content: `- Calm, honest explanation, a parent at the bedside, distraction and topical anaesthesia transform cooperation.
- Calculate local anaesthetic doses carefully by weight; toxicity happens most easily in small children.
- Use tissue adhesive and adhesive strips wherever suitable, and rapidly absorbable skin sutures (such as Vicryl Rapide or fast-absorbing gut) to avoid the distress of suture removal.
- Procedural sedation (for example intranasal or intramuscular ketamine) must only be given by trained staff with monitoring and resuscitation equipment, according to hospital protocol. Some repairs are better done under general anaesthesia.
- Always consider non-accidental injury when the story does not fit the injury, the presentation is delayed, or there are injuries of different ages.
- Dog bites to the face and scalp are common in young children and can be extensive; check for skull penetration in infants.`
        },
        {
          title: `Older adults`,
          content: `- Thin skin, slow healing and anticoagulants make pretibial and forearm skin tears common; use adhesive strips rather than tight sutures.
- Leave sutures in longer and review healing before removal.
- Look for the cause of the fall and for associated injuries such as a fractured neck of femur or head injury, especially in those on anticoagulants.
- Check tetanus status; older people are among the least likely to be immune.
- Consider nutrition, diabetes, peripheral arterial disease and venous disease in lower limb wounds, which may progress to chronic ulcers if healing stalls.`
        },
        {
          title: `Pregnancy`,
          content: `- Lidocaine is considered safe in pregnancy at usual doses, with or without adrenaline.
- Tetanus and diphtheria vaccine (Td) is safe and recommended in pregnancy, and also protects the newborn against neonatal tetanus.
- Rabies vaccine and immunoglobulin are not contraindicated in pregnancy, because rabies is fatal.
- Many antibiotics, such as penicillins and co-amoxiclav, are generally safe; avoid tetracyclines such as doxycycline. Check a current formulary.
- In significant trauma, remember that the primary survey includes the fetus: left lateral tilt or manual displacement of the uterus after about 20 weeks, and early obstetric involvement.`
        },
        {
          title: `Practice in resource-limited settings`,
          content: `Many Nigerian emergency rooms work with limited consumables, intermittent electricity, no tourniquet and no tissue glue. Good outcomes are still possible.

- Clean drinkable tap water and boiled cooled water are acceptable for irrigation when saline is short. Volume and thoroughness matter more than the fluid.
- A 20 mL syringe and a cannula make an effective irrigation device.
- A glove finger rolled down over a digit makes an emergency finger tourniquet; mark it and remove it.
- Where 6/0 sutures are unavailable for the face, use the finest available, take smaller bites and remove them earlier, supported by adhesive strips.
- Prioritise tetanus immunisation and rabies prophylaxis, which are lifesaving, over cosmetic refinements.
- Patients often arrive late after home or traditional treatment. Do not be judgemental; clean thoroughly, debride the applied substances and devitalised tissue, and use delayed closure liberally.
- Patients may not afford or reach follow-up. Arrange suture removal at a nearby health centre, use absorbable sutures where appropriate, and give clear instructions about danger signs.
- Use the TIME framework with available dressings: sharp debridement, honey or povidone-iodine for bacterial control, moist saline gauze or paraffin gauze for moisture balance, and early referral for grafting once a wound bed is ready, rather than months of dressings.
- Know your referral pathways for hand, facial, eyelid and vascular injuries, and refer with good notes and photographs.`
        }
      ]
    }
  ],

  keyPoints: [
    `Treat the patient first: complete the primary survey before attending to a laceration, and control haemorrhage with direct pressure`,
    `Examine sensation, motor function and perfusion distal to the wound before injecting any local anaesthetic`,
    `Every wound must be explored to its base in a bloodless field; a wound not explored has not been assessed`,
    `Irrigation with an adequate volume of saline or clean tap water is the most effective way to prevent infection`,
    `Lidocaine maximum doses are about 3 mg/kg plain and 7 mg/kg with adrenaline; 1% lidocaine contains 10 mg/mL; know how to treat toxicity with 20% lipid emulsion`,
    `There is no rigid golden period: closure depends on site, contamination, mechanism and host as well as time; the face and scalp tolerate delay best`,
    `Bites to the hand, cat bites, human bites and heavily contaminated wounds should not be closed primarily; infected wounds are never closed`,
    `Wounds left open are managed by the TIME principles: Tissue management, Infection and inflammation control, Moisture balance and Edge (epithelial) advancement, until definitive closure`,
    `Align key landmarks first (vermilion border, eyebrow, eyelid margin, helical rim) and never shave the eyebrow`,
    `Use the finest suitable monofilament for skin, tie without strangulation, and remove sutures on time (face about 5 days, scalp 7–10 days, trunk and limbs about 7–14 days)`,
    `Assess and document tetanus status in every wound; give vaccine and, where indicated, human tetanus immunoglobulin`,
    `Wash every animal bite with soap and water for at least 15 minutes and give rabies post-exposure prophylaxis by WHO category`,
    `Antibiotics are not routine for clean lacerations; they are indicated for bites, open fractures, exposed deep structures, heavy contamination and high-risk hosts`,
    `Refer wounds with tendon, nerve, vessel, duct, joint, eyelid margin or major tissue loss, and treat high-pressure injection injuries as emergencies`
  ],

  examTips: [
    `Be able to calculate maximum local anaesthetic volumes in millilitres from concentration and weight, for both adults and children`,
    `Know the tetanus-prone wound criteria and the table of vaccine versus immunoglobulin by immunisation status`,
    `Know the WHO rabies exposure categories and what each requires, including immunoglobulin infiltration for category III`,
    `Know the surface marking of the parotid duct and the significance of facial nerve injuries posterior to the lateral canthus`,
    `Be able to describe how to test flexor digitorum profundus and superficialis separately, and recognise the fight bite`,
    `Know suture removal times by site and why sutures left too long leave cross-hatch marks`,
    `Be able to define each letter of the TIME framework and give an intervention for each`,
    `Distinguish hypertrophic scar from keloid on clinical grounds and know why simple keloid excision fails`
  ],

  clinicalPearls: [
    `A finger that rests straight when the others are flexed has a divided flexor tendon until proven otherwise, however neat the skin wound looks`,
    `Ask the puncher to make a fist and look again: the hole in the extensor hood and the joint capsule lines up with the skin wound only when the fist is clenched`,
    `Mark the vermilion border before infiltrating, or use a regional block: a 1 mm step on the lip is visible from across the room`,
    `Grit left in a facial abrasion becomes a permanent tattoo once the skin heals over it, so scrub it out on the first day`,
    `In a pretibial flap tear, the clot under the flap kills it; evacuate the clot and use adhesive strips instead of tight sutures`,
    `A tiny puncture wound from a paint or grease gun can lose a finger; the visible wound tells you nothing about the damage`,
    `If the knots blanch the skin, they are too tight: the wound will swell and the sutures will cut through and leave marks`,
    `When an open wound is not healing, go back through TIME letter by letter: dead tissue, bacterial burden, the wrong moisture, or a stalled edge`
  ],

  commonMistakes: [
    `Injecting local anaesthetic before testing sensation and tendon function, so that nerve and tendon injuries are missed`,
    `Closing a wound without seeing its base or obtaining an X-ray when glass may be present`,
    `Closing human bites, cat bites and hand bites primarily, or closing contaminated wounds tightly in the emergency room`,
    `Calculating local anaesthetic doses in millilitres without converting from percentage concentration, and overdosing small children`,
    `Shaving the eyebrow, or failing to align the vermilion border, eyelid margin or helical rim first`,
    `Leaving facial sutures in for ten days, producing permanent cross-hatched suture marks`,
    `Forgetting tetanus immunisation or rabies prophylaxis, or delaying rabies prophylaxis while waiting to see what happens to the dog`,
    `Prescribing antibiotics for every clean laceration instead of irrigating and debriding properly`,
    `Suturing fragile elderly pretibial skin tightly, causing the flap to tear and necrose`,
    `Treating an open traumatic wound with dressings indefinitely without addressing dead tissue, infection, moisture and the edge, or without referring for grafting when the bed is ready`
  ],

  references: [
    `Singer AJ, Hollander JE, Quinn JV. Evaluation and management of traumatic lacerations. New England Journal of Medicine. 1997;337(16):1142–1148.`,
    `Forsch RT. Essentials of skin laceration repair. American Family Physician. 2008;78(8):945–951.`,
    `Quinn J, Cummings S, Callaham M, Sellers K. Suturing versus conservative management of lacerations of the hand: randomised controlled trial. BMJ. 2002;325:299.`,
    `Fernandez R, Griffiths R. Water for wound cleansing. Cochrane Database of Systematic Reviews (Cochrane Library, latest update).`,
    `Farion K, Osmond MH, Hartling L, et al. Tissue adhesives for traumatic lacerations in children and adults. Cochrane Database of Systematic Reviews (Cochrane Library, latest update).`,
    `Lalonde D, Bell M, Benoit P, et al. A multicenter prospective study of 3,110 consecutive cases of elective epinephrine use in the fingers and hand: the Dalhousie Project clinical phase. Journal of Hand Surgery (American). 2005;30(5):1061–1067.`,
    `Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair and Regeneration. 2003;11(Suppl 1):S1–S28.`,
    `Atkin L, Bućko Z, Conde Montero E, et al. Implementing TIMERS: the race against hard-to-heal wounds. Journal of Wound Care. 2019;28(Suppl 3a):S1–S50.`,
    `UK Health Security Agency. Tetanus: the Green Book, chapter 30. Immunisation against infectious disease (current online edition).`,
    `World Health Organization. Rabies vaccines: WHO position paper, April 2018. Weekly Epidemiological Record. 2018;93(16):201–220.`,
    `National Institute for Health and Care Excellence. Human and animal bites: antimicrobial prescribing (NICE guideline NG184). 2020.`,
    `Stevens DL, Bisno AL, Chambers HF, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. Clinical Infectious Diseases. 2014;59(2):e10–e52.`,
    `Association of Anaesthetists. Management of severe local anaesthetic toxicity (safety guideline, current edition).`,
    `Hock MO, Ooi SB, Saw SM, Lim SH. A randomized controlled trial comparing the hair apposition technique with tissue glue to standard suturing in scalp lacerations (HAT study). Annals of Emergency Medicine. 2002;40(1):19–26.`,
    `Thorne CH, Chung KC, Gosain AK, et al (eds). Grabb and Smith's Plastic Surgery, 7th edition. Lippincott Williams and Wilkins; 2014.`,
    `Williams NS, O'Connell PR, McCaskie AW (eds). Bailey and Love's Short Practice of Surgery, 28th edition. CRC Press; 2023.`
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 24-year-old carpenter cut the palmar aspect of his left index finger at the level of the proximal phalanx on a chisel two hours ago. The wound is 1.5 cm long and has stopped bleeding. The emergency room is busy and the nurse has drawn up 1% lidocaine for a digital block. What should be done before the block is given?`,
      options: [
        `Irrigate the wound with 200 mL of saline`,
        `Test sensation on each side of the pulp and test flexor digitorum profundus and superficialis separately`,
        `Obtain a radiograph of the finger to exclude a foreign body`,
        `Give tetanus toxoid and document the batch number`,
        `Apply a finger tourniquet to obtain a bloodless field`
      ],
      correctAnswer: 1,
      explanation: `Sensory and motor testing must precede local anaesthesia, because the block abolishes the signs that reveal digital nerve and flexor tendon injury, which are common with palmar wounds at this level (zone II). Irrigation, tetanus status and a tourniquet are all part of management but can follow the block without loss of information. A radiograph is not routinely needed for a chisel cut without suspicion of a retained fragment; the essential examination is lost forever if it is skipped now.`
    },
    {
      id: 'q2',
      question: `A 60 kg woman needs repair of a long forearm laceration. You plan to use 1% lidocaine with adrenaline 1 in 200,000. Using a maximum dose of 7 mg/kg, what is the largest volume you may inject?`,
      options: [
        `4.2 mL`,
        `7 mL`,
        `18 mL`,
        `42 mL`,
        `60 mL`
      ],
      correctAnswer: 3,
      explanation: `The maximum dose is 7 mg/kg multiplied by 60 kg, which is 420 mg. A 1% solution contains 10 mg in each millilitre, so 420 mg is 42 mL, within the commonly quoted adult ceiling of 500 mg. 18 mL corresponds to the plain lidocaine limit of 3 mg/kg. 4.2 mL results from confusing 1% with 100 mg/mL, a dangerous tenfold error in the other direction, and 60 mL would exceed the safe dose. Always convert percentage to mg/mL before calculating.`
    },
    {
      id: 'q3',
      question: `While infiltrating 2% lidocaine into a large thigh laceration, a 70 kg man complains of numbness around his mouth and ringing in his ears, then becomes agitated and has a generalised seizure. Oxygen has been applied and help has been called. Apart from stopping the injection and controlling the seizure, what specific treatment should be given?`,
      options: [
        `20% lipid emulsion, 1.5 mL/kg intravenous bolus followed by an infusion`,
        `Intravenous naloxone 400 micrograms`,
        `Intravenous calcium gluconate 10 mL of 10%`,
        `Intravenous adrenaline 1 mg immediately`,
        `Intravenous sodium bicarbonate 50 mL of 8.4%`
      ],
      correctAnswer: 0,
      explanation: `Perioral numbness, tinnitus, agitation and seizures indicate local anaesthetic systemic toxicity. Guidelines recommend airway support, seizure control and 20% lipid emulsion as an initial bolus of 1.5 mL/kg followed by 15 mL/kg per hour, repeated if needed. Naloxone reverses opioids, not local anaesthetics. Calcium treats hyperkalaemia or calcium channel blocker overdose. Adrenaline at 1 mg is for cardiac arrest and lower doses are preferred in LAST. Bicarbonate may help acidosis but is not the specific antidote.`
    },
    {
      id: 'q4',
      question: `A 35-year-old man presents 18 hours after a fall onto a broken bottle with a clean 4 cm laceration of the forehead. There is no tissue loss, the wound is not infected and he is otherwise well. What is the most appropriate management?`,
      options: [
        `Leave the wound open to heal by secondary intention because it is outside the six-hour period`,
        `Delayed primary closure after five days of dressings`,
        `Refer for a full-thickness skin graft`,
        `Close with skin staples without irrigation to minimise further delay`,
        `Irrigate, explore for glass, and close primarily with fine monofilament sutures`
      ],
      correctAnswer: 4,
      explanation: `The face has an excellent blood supply and tolerates delay well, so clean facial wounds presenting within about 24 hours are usually closed primarily after thorough irrigation and exploration for glass. Healing by secondary intention or delayed closure would give a worse scar without reducing an already low infection risk. A graft is for tissue loss, not a simple laceration. Staples are unsuitable for the face, and skipping irrigation removes the single most effective infection-prevention step.`
    },
    {
      id: 'q5',
      question: `A 29-year-old man presents with a 6 mm wound over the head of his right third metacarpal. He says he hit it on a wall at a party last night. The finger is swollen and painful to move. What is the most appropriate management?`,
      options: [
        `Clean, close with two simple sutures and discharge with oral flucloxacillin`,
        `Apply tissue adhesive and review in one week`,
        `Treat as a human bite: radiograph, specialist exploration and irrigation, leave open, and start co-amoxiclav`,
        `Apply a dry dressing and reassure him that small hand wounds heal without treatment`,
        `Splint the hand and arrange outpatient physiotherapy`
      ],
      correctAnswer: 2,
      explanation: `A wound over a knuckle in someone who has been fighting is a fight bite until proven otherwise; the story of hitting a wall is common. Teeth carry mixed flora including Eikenella corrodens and frequently penetrate the extensor hood and joint, so the hand needs radiographs, exploration and washout, the wound left open and co-amoxiclav. Suturing or gluing traps bacteria in the joint. Conservative care suits small, uncomplicated non-bite hand lacerations, not this one, and physiotherapy ignores the infection.`
    },
    {
      id: 'q6',
      question: `A 40-year-old farmer was bitten on the calf by a stray dog that ran away. The bite has produced two puncture wounds that bled. He has never had rabies vaccine. After immediate washing with soap and water for 15 minutes, what is the correct rabies prophylaxis?`,
      options: [
        `Rabies vaccine course plus rabies immunoglobulin infiltrated into and around the wounds`,
        `Rabies vaccine course alone, because the wounds are small`,
        `Observe the patient for ten days and vaccinate only if symptoms develop`,
        `Rabies immunoglobulin alone injected into the deltoid`,
        `No prophylaxis unless the dog is found and tests positive`
      ],
      correctAnswer: 0,
      explanation: `Transdermal bites that bleed are WHO category III exposures, needing wound washing, immediate vaccination and rabies immunoglobulin infiltrated into and around the wound as far as anatomically possible. Vaccine alone is the category II response. Waiting for symptoms is fatal, since clinical rabies is almost always lethal. Immunoglobulin alone does not induce active immunity, and giving it into the deltoid wastes its local neutralising effect. Prophylaxis is not withheld because the animal cannot be observed.`
    },
    {
      id: 'q7',
      question: `A 52-year-old man has a deep laceration on his left cheek after a machete attack. The wound crosses a line from the tragus to the midpoint of the upper lip, and clear fluid is seen at the wound base when he is asked to suck a lemon. Facial movements are normal. What is the most appropriate next step?`,
      options: [
        `Close in layers in the emergency room and give oral antibiotics`,
        `Leave the wound open to heal by secondary intention`,
        `Refer for exploration and repair of a parotid duct injury over a stent`,
        `Request an MRI of the parotid gland before deciding management`,
        `Apply a pressure dressing to stop the salivary leak`
      ],
      correctAnswer: 2,
      explanation: `The parotid duct runs along the middle third of the line from the tragus to the midpoint of the upper lip, and saliva in the wound after a sialogogue indicates duct injury. Primary repair over a stent by a specialist prevents sialocele and fistula. Simple layered closure leaves the divided duct to form a sialocele or salivary fistula. Secondary healing of the cheek gives a poor scar and does not solve the duct problem. MRI delays treatment unnecessarily, and pressure alone is used only for some established sialoceles.`
    },
    {
      id: 'q8',
      question: `An 82-year-old woman on warfarin knocked her shin on a car door. She has a distally based flap laceration of pretibial skin, 6 cm by 4 cm, with clot beneath it. The flap is thin but pink. What is the best initial management?`,
      options: [
        `Excise the flap and leave the wound to granulate`,
        `Close the flap with tight vertical mattress sutures of 3/0 nylon`,
        `Close the flap with skin staples and a compression bandage`,
        `Apply tissue adhesive along the flap edges and allow mobilisation immediately`,
        `Evacuate the clot, lay the flap back without tension and secure it with adhesive strips, then dress and elevate`
      ],
      correctAnswer: 4,
      explanation: `Elderly pretibial skin tears are best managed by evacuating the haematoma (which otherwise kills the flap), unrolling the flap into position and securing it with spaced adhesive strips, with a non-adherent dressing, elevation and early review. Tight sutures and staples tear through fragile skin and strangle the flap. Excising a viable flap creates an avoidable larger defect. Tissue adhesive on a large, mobile flap under a dressing is unsuitable and does not deal with the clot.`
    },
    {
      id: 'q9',
      question: `A 30-year-old man presents three days after a motorcycle crash with a 10 cm laceration of the leg packed with soil and herbs by a traditional healer. The wound edges are ragged with dead fat and slough at its base, and there is mild surrounding erythema. Following the TIME framework, what is the most important first step?`,
      options: [
        `Close the wound primarily after a single irrigation`,
        `Sharp debridement of non-viable tissue and foreign material`,
        `Apply a foam dressing to absorb exudate`,
        `Freshen the edges and apply a split-thickness skin graft the same day`,
        `Start a two-week course of oral antibiotics and review`
      ],
      correctAnswer: 1,
      explanation: `T, tissue management, comes first: dead fat, slough, soil and herbs harbour bacteria and block healing, so sharp debridement (usually in theatre) is essential. Primary closure of a contaminated three-day-old wound invites serious infection. A foam addresses moisture but leaves the dead tissue in place. Grafting fails on a contaminated bed with slough; edge advancement and closure come only after the bed is clean. Antibiotics cannot replace debridement and long courses are not indicated for mild local erythema.`
    },
    {
      id: 'q10',
      question: `A 45-year-old woman with a large lower leg wound, debrided five days ago, now has a clean red granulating base. The dressings are soaked through within a few hours and the surrounding skin is white and wrinkled. Which TIME principle is most in need of correction?`,
      options: [
        `Tissue management, by repeat sharp debridement`,
        `Infection control, by starting intravenous antibiotics`,
        `Edge advancement, by excising the wound margins`,
        `Moisture balance, by using a more absorbent dressing or negative pressure and treating the oedema`,
        `Tissue management, by applying a hydrogel`
      ],
      correctAnswer: 3,
      explanation: `White, wrinkled surrounding skin is maceration from excess exudate, a failure of moisture balance. A more absorbent dressing such as an alginate or foam, negative pressure where available, more frequent changes and elevation to reduce oedema correct it. The base is clean and granulating, so repeat debridement is unnecessary. There are no features of infection, so antibiotics are not indicated. Hydrogel donates moisture and would worsen maceration, and excising healthy edges will not help until exudate is controlled.`
    },
    {
      id: 'q11',
      question: `A 26-year-old trader has a clean 3 cm laceration on the forearm from a sheet of glass. He received a full five-dose tetanus course according to his immunisation card, the last dose being nine years ago. Using UK Green Book guidance, what tetanus prophylaxis does he need?`,
      options: [
        `Human tetanus immunoglobulin 250 IU intramuscularly`,
        `A booster dose of tetanus-containing vaccine`,
        `Booster vaccine plus human tetanus immunoglobulin`,
        `A full three-dose primary course`,
        `No tetanus prophylaxis is required`
      ],
      correctAnswer: 4,
      explanation: `Under UK Green Book guidance, a patient who has completed five doses at appropriate intervals needs no further vaccine for a clean wound, and his last dose was also within ten years, so even guidelines that use a ten-year interval give nothing. A booster would be needed only for a clean wound if his primary course were incomplete. Immunoglobulin is reserved for tetanus-prone wounds in patients who are not adequately immunised. A primary course is for the unimmunised or those of unknown status.`
    },
    {
      id: 'q12',
      question: `A 55-year-old man presents 30 hours after stepping on a rusty nail while working on his farm. The puncture wound is dirty. He cannot recall ever having a tetanus vaccine. What is the most appropriate tetanus management in addition to wound cleaning and debridement?`,
      options: [
        `Tetanus-containing vaccine now and a full primary course, plus human tetanus immunoglobulin (500 IU) in a different site`,
        `A single dose of tetanus-containing vaccine only`,
        `Human tetanus immunoglobulin alone, with no vaccination`,
        `Oral metronidazole for five days instead of immunisation`,
        `Tetanus vaccine and immunoglobulin mixed in the same syringe and injected into one deltoid`
      ],
      correctAnswer: 0,
      explanation: `A dirty puncture wound on a farm presenting late in an unimmunised man is a high-risk tetanus-prone wound. He needs vaccine now with completion of a primary course, plus human tetanus immunoglobulin, with the dose increased to 500 IU in many guidelines because more than 24 hours have passed and the wound is contaminated. Vaccine alone gives no immediate protection. Immunoglobulin alone leaves him unprotected long term. Antibiotics do not replace immunisation, and vaccine and immunoglobulin should be given in different sites.`
    },
    {
      id: 'q13',
      question: `A 4-year-old boy has a 2 cm linear laceration on the chin from a fall. It is clean, superficial and the edges come together easily with no tension. His mother is anxious about him having stitches removed. What is the most suitable method of closure?`,
      options: [
        `6/0 nylon interrupted sutures removed at day ten`,
        `Skin staples`,
        `Healing by secondary intention with a dry dressing`,
        `Tissue adhesive applied over the apposed edges`,
        `Delayed primary closure after three days`
      ],
      correctAnswer: 3,
      explanation: `Tissue adhesive suits short, clean, low-tension wounds with easily apposed edges, especially in children; it is painless, needs no removal and gives cosmetic results similar to sutures in Cochrane review. Nylon left for ten days on the face would leave suture marks and require a distressing removal visit. Staples are not used on the face. Secondary healing gives a poorer scar for no benefit, and delayed closure is for contaminated wounds, not a clean chin laceration.`
    },
    {
      id: 'q14',
      question: `A 33-year-old man has a scalp laceration repaired with nylon sutures. When should the sutures usually be removed?`,
      options: [
        `After 2–3 days`,
        `After 5 days`,
        `After 7–10 days`,
        `After 14–21 days`,
        `After 4 weeks`
      ],
      correctAnswer: 2,
      explanation: `Scalp sutures or staples are usually removed after about 7–10 days, reflecting the scalp's good blood supply and the moderate tension across it. Removal at about five days is typical for the face, where early removal reduces suture marks. Two to three days is too early for anything other than the eyelid in some practice. Fourteen to twenty-one days is the range for the palm and sole, where thick skin heals slowly. Four weeks would leave epithelialised suture tracts and a risk of infection.`
    },
    {
      id: 'q15',
      question: `A 19-year-old woman has a laceration of the upper lip that crosses the vermilion border. You are about to infiltrate local anaesthetic directly into the lip. What is the most important step to ensure a good cosmetic outcome?`,
      options: [
        `Use 2% lidocaine with adrenaline for better haemostasis`,
        `Mark the vermilion border before infiltration or use an infraorbital nerve block, and place the first suture at the border`,
        `Close the mucosa first, then the skin, leaving the muscle unrepaired`,
        `Use 3/0 nylon for strength across the lip`,
        `Leave the wound to heal by secondary intention to avoid distortion`
      ],
      correctAnswer: 1,
      explanation: `Infiltration swells the lip and obscures the vermilion border, and even a 1 mm step is very visible. Marking the border first, or using an infraorbital block that does not distort the lip, and placing the first key suture exactly at the border are critical. Adrenaline blanching makes the border harder to see. The orbicularis oris must be repaired to avoid a notch. Coarse 3/0 nylon leaves marks on the face, and secondary healing of a lip laceration produces notching and contracture.`
    },
    {
      id: 'q16',
      question: `A 38-year-old painter presents one hour after accidentally injecting oil-based paint into the pulp of his index finger with a high-pressure spray gun. There is a 2 mm entry wound and the finger is only mildly swollen. He feels well. What is the most appropriate management?`,
      options: [
        `Clean the entry wound, apply a dressing and review in 48 hours`,
        `Digital block with lidocaine and adrenaline, then squeeze the paint out`,
        `Urgent referral to the hand surgery team for surgical decompression and debridement`,
        `Oral antibiotics and elevation with outpatient follow-up`,
        `Close the entry wound with a single suture to keep paint in`
      ],
      correctAnswer: 2,
      explanation: `High-pressure injection injuries look trivial but the injected material tracks along tissue planes, causing chemical inflammation and ischaemic necrosis, and oil-based paint is particularly destructive. Outcomes, including amputation rates, worsen with delay, so these need emergency surgical decompression and debridement. Discharge with review, antibiotics or simple cleaning misses an evolving surgical emergency. Adrenaline adds vasoconstriction to a digit already at risk of ischaemia, and squeezing or closing the wound is harmful.`
    },
    {
      id: 'q17',
      question: `A 6-year-old girl has a road-rash abrasion of the cheek with fine black grit embedded in the dermis after falling from a motorcycle this morning. What is the best management of the grit?`,
      options: [
        `Leave it; it will be extruded as the abrasion heals`,
        `Apply a hydrocolloid and review in one week`,
        `Apply topical antibiotic ointment and plan laser treatment if it persists`,
        `Treat with oral antibiotics and allow healing by secondary intention`,
        `Remove it fully today by scrubbing and picking, under adequate anaesthesia, which may mean general anaesthesia`
      ],
      correctAnswer: 4,
      explanation: `Embedded grit left in place becomes a permanent traumatic tattoo once epithelium grows over it, and later correction by dermabrasion or laser is difficult and incomplete. It should be removed early, ideally on the first day, by scrubbing and picking, and in a young child with facial road rash this often needs general anaesthesia. Grit is not reliably extruded. Dressings and antibiotics do not remove pigment, and planning laser later accepts an avoidable permanent mark.`
    },
    {
      id: 'q18',
      question: `A 27-year-old man has a crush injury to the forearm after a heavy machine part fell on it four hours ago. The skin laceration is small but he has severe pain, worse when his fingers are passively extended, and the forearm is tense. The radial pulse is palpable. What is the most appropriate next step?`,
      options: [
        `Elevate the arm high on pillows and give stronger analgesia`,
        `Urgent surgical referral for fasciotomy for suspected compartment syndrome`,
        `Close the laceration and apply a firm circumferential bandage`,
        `Doppler ultrasound to confirm arterial injury before any decision`,
        `Admit for observation and review in the morning`
      ],
      correctAnswer: 1,
      explanation: `Pain out of proportion and pain on passive stretch in a tense compartment after crush indicate compartment syndrome, a surgical emergency needing fasciotomy. A palpable pulse does not exclude it, as pulses are lost late. High elevation reduces arterial inflow and worsens ischaemia; the limb should be kept at heart level. A circumferential bandage raises compartment pressure. Doppler assesses arterial flow, not compartment pressure, and delaying until morning risks irreversible muscle and nerve necrosis.`
    },
    {
      id: 'q19',
      question: `A 31-year-old woman has a clean 5 cm linear laceration on the volar forearm. You want to minimise surface suture marks, the wound is under little tension and there is no contamination. Which closure technique is most suitable?`,
      options: [
        `Buried absorbable dermal sutures followed by a continuous subcuticular suture`,
        `Interrupted horizontal mattress sutures of 2/0 silk`,
        `Continuous over-and-over suture of 3/0 nylon left for three weeks`,
        `Skin staples removed at day fourteen`,
        `Healing by secondary intention`
      ],
      correctAnswer: 0,
      explanation: `For a clean, linear, low-tension wound where cosmesis matters, buried dermal sutures take tension off the surface and a continuous subcuticular stitch apposes the epidermis without cross-hatch marks. Silk is reactive and coarse 2/0 mattress sutures leave marks. Nylon left for three weeks would produce epithelial tracts. Staples give a less precise closure and leave marks, and secondary intention gives a wider scar for a wound that can be closed easily.`
    },
    {
      id: 'q20',
      question: `A 47-year-old man had a contaminated leg laceration sutured primarily in a private clinic three days ago. He now has increasing pain, spreading erythema, purulent discharge between the sutures and a temperature of 38.4 °C. What is the most appropriate management?`,
      options: [
        `Continue the sutures and add topical antibiotic ointment`,
        `Give oral amoxicillin and review in one week`,
        `Remove every other suture and apply a compression bandage`,
        `Remove the sutures, open and drain the wound, send pus for culture, debride and start systemic antibiotics`,
        `Resuture the wound more tightly after irrigation`
      ],
      correctAnswer: 3,
      explanation: `An infected closed wound with pus must be opened: sutures removed, pus drained and cultured, dead tissue debrided, and systemic antibiotics given because of the spreading erythema and fever. The wound is then left open and managed by TIME principles before delayed closure or secondary healing. Topical ointment and oral antibiotics alone leave pus trapped. Removing only alternate sutures may not drain adequately and compression is inappropriate, and resuturing an infected wound guarantees failure.`
    },
    {
      id: 'q21',
      question: `A 23-year-old man has a deep laceration across the lateral eyebrow from a fall. The eyebrow hair is obscuring the wound edges. How should the eyebrow be managed during repair?`,
      options: [
        `Do not shave or clip the eyebrow; align the eyebrow margins first with a key suture`,
        `Shave the eyebrow completely to allow a clean field`,
        `Excise the eyebrow hairs along the wound to reduce infection risk`,
        `Close the wound with tissue adhesive applied into the wound`,
        `Leave the wound open because hair-bearing wounds should not be closed`
      ],
      correctAnswer: 0,
      explanation: `The eyebrow should never be shaved: it may regrow abnormally, and it provides the landmark needed to avoid a visible step. The first suture should align the brow margins exactly, with hair kept out of the wound by moistening or petroleum jelly. Excising hair-bearing skin causes permanent alopecia. Adhesive must never be placed inside a wound and is unsuitable in hair-bearing areas, and well-cleaned hair-bearing facial wounds close perfectly well primarily.`
    },
    {
      id: 'q22',
      question: `A 34-year-old man has a laceration of the lower eyelid below the lid margin, with protruding yellow fat in the wound and some periorbital swelling. Visual acuity has not yet been checked. What is the most appropriate next step?`,
      options: [
        `Trim the protruding fat and close the skin with 6/0 nylon`,
        `Check visual acuity and examine the globe, then refer to ophthalmology because the orbital septum has been breached`,
        `Close the wound with adhesive strips and review in a week`,
        `Arrange outpatient CT of the facial bones`,
        `Apply a firm pressure patch to the eye and discharge`
      ],
      correctAnswer: 1,
      explanation: `Fat visible in a periorbital wound means the orbital septum has been breached, raising the possibility of injury to the globe, levator or deeper orbit. Visual acuity must be checked in every periorbital wound, and this patient needs ophthalmology assessment. Trimming orbital fat and closing the skin can cause ptosis and miss globe injury. Adhesive strips and outpatient imaging delay assessment, and a pressure patch on a possibly penetrated globe is dangerous.`
    },
    {
      id: 'q23',
      question: `Ten days after a laceration repair on the back, a 21-year-old woman with a strong family history of keloids is worried about her healing wound. Which counselling or preventive measure is most appropriate?`,
      options: [
        `Plan early surgical excision of any raised scar at six weeks`,
        `Reassure her that keloids do not occur on the back`,
        `Advise prolonged courses of oral antibiotics to prevent keloid formation`,
        `Delay suture removal for six weeks to reduce tension`,
        `Explain the risk, keep the scar free of tension, and start silicone gel or sheeting and pressure once healed, with early review if it becomes raised`
      ],
      correctAnswer: 4,
      explanation: `People with a family history of keloids, especially with pigmented skin, are at high risk, and the upper back is a classic site. Honest counselling, minimising tension, silicone and pressure after epithelialisation, and early review for intralesional steroid if it thickens are appropriate. Simple early excision of a keloid often produces a larger recurrence. Antibiotics do not prevent keloids. Leaving sutures for six weeks causes suture marks and tracts and increases infection without benefit.`
    },
    {
      id: 'q24',
      question: `A 28-year-old woman presents 14 hours after a cat bite to the dorsum of her hand. There are two small puncture wounds with mild swelling. Which is the most appropriate management?`,
      options: [
        `Close the punctures with one suture each and give no antibiotics`,
        `Apply tissue adhesive to seal the punctures`,
        `Irrigate and discharge without antibiotics as the wounds are small`,
        `Irrigate, leave the wounds open, elevate, give co-amoxiclav, assess rabies risk and review within 24–48 hours`,
        `Excise both puncture wounds and close the defects primarily`
      ],
      correctAnswer: 3,
      explanation: `Cat bites produce deep punctures with a high rate of infection (often Pasteurella multocida) and can seed tendon sheaths and joints. They should be irrigated, left open, elevated, treated with prophylactic co-amoxiclav and reviewed early, with rabies risk assessed because cats also transmit rabies. Suturing or gluing seals bacteria inside. Small size does not make them low risk, so withholding antibiotics is inappropriate. Excision and primary closure of a contaminated hand bite is not indicated.`
    },
    {
      id: 'q25',
      question: `A 36-year-old woman had a facial laceration repaired with 6/0 nylon. At her review the wound is healing well. When should the sutures be removed and what should follow?`,
      options: [
        `At 10–14 days, with no further support needed`,
        `At 2 days, followed by tissue adhesive over the wound`,
        `At about 5 days, followed by adhesive strips to support the wound`,
        `At 21 days, once full tensile strength has been reached`,
        `They should be left in permanently because 6/0 nylon dissolves`
      ],
      correctAnswer: 2,
      explanation: `Facial sutures are usually removed at about five days to prevent epithelial tracts and cross-hatch marks, and adhesive strips are then applied because tensile strength is still low. Ten to fourteen days on the face would leave permanent suture marks. Two days is too early, and glue over a healing wound is not standard. Skin never regains full tensile strength, reaching only about eighty per cent of normal, and nylon is non-absorbable, so it does not dissolve.`
    }
  ]
};

export default article;
