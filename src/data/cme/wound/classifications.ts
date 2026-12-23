/**
 * CME: Wound classifications. Ranges use an en dash (see principles.ts).
 */
import type { CMEArticle } from '../../../services/medicalTrainingService';

export const WOUND_CLASSIFICATIONS: CMEArticle = {
  title: 'Wound Classifications',
  overview: `No single classification describes a wound completely. Each system answers a different question: how long has it been there (duration), how was it caused (mechanism), how dirty is it (contamination), how deep is it (depth), what does the bed look like (colour), and how bad is a wound of one particular cause (aetiology-specific systems such as pressure injury staging, Wagner, University of Texas, CEAP and Gustilo-Anderson). A complete wound description combines several of these. This article covers each system, its use, and the decision it supports.`,
  learningObjectives: [
    'Classify a wound by duration, mechanism, contamination, depth and mode of healing',
    'Describe a wound bed using the colour classification',
    'Stage pressure injuries using the NPIAP 2016 system',
    'Grade diabetic foot ulcers by Wagner, University of Texas, SINBAD and WIfI',
    'Use the CEAP classification for venous disease and Gustilo-Anderson for open fractures',
    'Combine systems into a complete wound description',
  ],
  sections: [
    {
      title: 'By duration: acute and chronic',
      content: `- **Acute wound:** progresses through haemostasis, inflammation, proliferation and remodelling in an orderly and timely way. Examples: surgical incisions, clean lacerations, most burns.
- **Chronic (hard-to-heal) wound:** fails to progress through the orderly sequence of repair in a timely manner, usually stuck in the inflammatory phase. In practice a wound not healed after **4–6 weeks** of appropriate care; many research definitions use 3 months.

The time threshold is a trigger to look for the cause, not a diagnosis. Common causes of chronicity: ischaemia, venous hypertension, pressure, neuropathy, infection and biofilm, malnutrition, diabetes, malignancy, and repeated trauma.`,
    },
    {
      title: 'By mechanism of injury',
      content: `| Type | Description | Key management point |
|---|---|---|
| Abrasion | Friction removes epidermis and part of the dermis | Remove embedded dirt early to prevent traumatic tattooing |
| Contusion | Bleeding into tissue without a break in skin | Watch for compartment syndrome and haematoma |
| Laceration | Tear from blunt force; ragged, bruised edges with tissue bridges | Debride devitalised edges before closure |
| Incised | Sharp object; clean, straight edges, bleeds freely | Primary closure; check deep structures (tendon, nerve) |
| Puncture / stab | Depth greater than length | Explore; deep structure and body cavity injury |
| Avulsion / degloving | Skin and subcutaneous tissue torn off the deep fascia | Assess flap viability; often needs defatting and grafting |
| Crush | Compression of tissue | Extensive hidden necrosis; rhabdomyolysis; compartment syndrome |
| Bite | Human or animal | Contaminated; usually leave open or delayed closure; antibiotics |
| Gunshot / blast | Low or high energy | Cavitation and contamination; serial debridement |
| Burns | Thermal, chemical, electrical, radiation | Depth and TBSA guide management |`,
    },
    {
      title: 'By contamination (surgical wound class)',
      content: `The CDC surgical wound classification predicts the risk of surgical site infection and guides antibiotic prophylaxis.

| Class | Definition | Example | Approximate SSI risk |
|---|---|---|---|
| I Clean | Non-inflamed; respiratory, GI, genital and urinary tracts not entered | Hernia repair, breast surgery | 1–2% |
| II Clean-contaminated | Tract entered under controlled conditions, no unusual contamination | Elective cholecystectomy | 5–10% |
| III Contaminated | Open fresh accidental wounds; major break in sterile technique; gross spillage from the gut | Fresh traumatic laceration, enterotomy with spillage | 15–20% |
| IV Dirty-infected | Old traumatic wounds with devitalised tissue; existing clinical infection or perforated viscus | Abscess drainage, faecal peritonitis | 30–40% |

Classes I and II are closed primarily. Class III and IV wounds are usually left open or closed by delayed primary closure.`,
    },
    {
      title: 'By depth',
      content: `- **Superficial:** epidermis only (abrasion, superficial burn). Heals by regeneration without scar.
- **Partial thickness:** epidermis and part of the dermis. Heals from the skin appendages (hair follicles, sweat glands) as well as the edges.
- **Full thickness:** through the whole dermis into the subcutaneous fat. No appendages left, so it heals only from the edges by contraction and epithelialisation, or needs a graft or flap.
- **Complex / deep:** involves fascia, muscle, tendon, bone, joint or a body cavity.`,
    },
    {
      title: 'By mode of healing',
      content: `- **Primary intention:** edges brought together (sutures, staples, glue) soon after injury. Minimal granulation, fine scar.
- **Secondary intention:** left open to heal by granulation, contraction and epithelialisation. Used for infected, heavily contaminated or tissue-loss wounds. Slower, larger scar.
- **Tertiary intention (delayed primary closure):** left open for about 3–5 days to clean up, then closed once clean.`,
    },
    {
      title: 'By the colour of the wound bed',
      content: `| Colour | Tissue | Meaning | Aim |
|---|---|---|---|
| Black | Necrosis or eschar | Dead tissue | Debride (unless dry and ischaemic) |
| Yellow | Slough (fibrin, dead cells, bacteria) | Not ready to heal | Debride, absorb exudate |
| Green | Infected | Pus, often Pseudomonas when green-blue | Treat infection |
| Red | Healthy granulation | Healing | Protect, keep moist |
| Pink | New epithelium | Final stage | Protect |

Record each tissue as a percentage of the wound area (for example 60% red, 30% yellow, 10% black). **Hypergranulation** (red tissue raised above the skin) stops epithelial migration and may need a foam dressing, a steroid cream or silver nitrate.`,
    },
    {
      title: 'Pressure injury staging (NPIAP 2016)',
      content: `| Stage | Description |
|---|---|
| Stage 1 | Intact skin with non-blanchable erythema |
| Stage 2 | Partial-thickness loss with exposed dermis; pink moist bed or intact serum blister; no slough |
| Stage 3 | Full-thickness skin loss; fat visible; slough or eschar may be present; no fascia, muscle or bone |
| Stage 4 | Full-thickness skin and tissue loss with exposed fascia, muscle, tendon, ligament, cartilage or bone |
| Unstageable | Full-thickness loss hidden by slough or eschar |
| Deep tissue pressure injury | Persistent non-blanchable deep red, maroon or purple discolouration, or a blood-filled blister |

Also recognised: medical device related pressure injury and mucosal membrane pressure injury. In dark skin, stage 1 may show only as a change in warmth, firmness, pain or a darker area rather than redness.`,
    },
    {
      title: 'Diabetic foot ulcer classifications',
      content: `A diabetic foot ulcer is graded by depth, infection and ischaemia. Several systems are in use.`,
      subsections: [
        {
          title: 'Wagner (Meggitt-Wagner) grades',
          content: `| Grade | Description |
|---|---|
| 0 | Intact skin, high-risk foot (deformity, callus) |
| 1 | Superficial ulcer |
| 2 | Deep ulcer to tendon, capsule or bone, without abscess or osteomyelitis |
| 3 | Deep ulcer with abscess, osteomyelitis or septic arthritis |
| 4 | Localised gangrene (toes or forefoot) |
| 5 | Gangrene of the whole foot |

Simple and widely known, but it does not record ischaemia separately from infection.`,
        },
        {
          title: 'University of Texas classification',
          content: `Grades by depth and stages by infection and ischaemia, giving a matrix that predicts amputation.

- **Grade 0:** pre- or post-ulcerative lesion, fully epithelialised
- **Grade 1:** superficial wound, not involving tendon, capsule or bone
- **Grade 2:** wound penetrating to tendon or capsule
- **Grade 3:** wound penetrating to bone or joint

- **Stage A:** clean
- **Stage B:** infected
- **Stage C:** ischaemic
- **Stage D:** infected and ischaemic

Risk of amputation rises with both grade and stage; stage D carries the highest risk.`,
        },
        {
          title: 'SINBAD and WIfI',
          content: `- **SINBAD** scores Site (forefoot 0, mid or hindfoot 1), Ischaemia, Neuropathy, Bacterial infection, Area (1 cm² or more) and Depth, each 0 or 1, total 0–6. Recommended by IWGDF for communication between units and audit. A score of 3 or more predicts poorer healing.
- **WIfI** (Society for Vascular Surgery) grades Wound, Ischaemia and foot Infection each 0–3 to estimate amputation risk and benefit from revascularisation.`,
        },
      ],
    },
    {
      title: 'Venous disease: CEAP',
      content: `CEAP describes Clinical class, Etiology, Anatomy and Pathophysiology. The clinical classes:

| Class | Clinical sign |
|---|---|
| C0 | No visible signs |
| C1 | Telangiectasia or reticular veins |
| C2 | Varicose veins |
| C3 | Oedema |
| C4 | Skin changes: pigmentation, eczema (C4a); lipodermatosclerosis, atrophie blanche (C4b); corona phlebectatica (C4c) |
| C5 | Healed venous ulcer |
| C6 | Active venous ulcer (C6r recurrent) |`,
    },
    {
      title: 'Open fractures: Gustilo-Anderson',
      content: `| Type | Description |
|---|---|
| I | Wound under 1 cm, clean, simple fracture |
| II | Wound 1–10 cm, moderate soft tissue damage |
| IIIA | High energy or wound over 10 cm, but adequate soft tissue cover of bone |
| IIIB | Extensive soft tissue loss with periosteal stripping; needs a flap |
| IIIC | Arterial injury requiring repair |

The final type is assigned after debridement in theatre, not in the emergency room. Type IIIB is the plastic surgeon's fracture: aim for definitive soft tissue cover within 72 hours (BOAST guidance).`,
    },
    {
      title: 'Skin tears (ISTAP)',
      content: `- **Type 1:** no skin loss; the flap can be laid back to cover the bed
- **Type 2:** partial flap loss
- **Type 3:** total flap loss; the whole bed is exposed

Common in the elderly and in patients on long-term steroids. Use silicone dressings and avoid adhesive tape.`,
    },
    {
      title: 'Putting it together',
      content: `A complete description uses several systems at once. For example:

"A 6-week chronic, full-thickness, traumatic wound over the anterior tibia, 5 x 3 cm, 70% red and 30% yellow, moderate serous exudate, sloping edge with a pink advancing margin, no cellulitis; ABPI 1.0."

That one sentence tells the next doctor the duration, depth, cause, size, bed, exudate, phase and whether compression is safe.`,
    },
  ],
  keyPoints: [
    'Chronic = failure to heal in an orderly and timely manner; in practice not healed after 4–6 weeks',
    'CDC wound classes: clean, clean-contaminated, contaminated, dirty-infected',
    'Full-thickness wounds have no appendages left and heal only from the edges',
    'Colour: black necrosis, yellow slough, green infection, red granulation, pink epithelium',
    'NPIAP: stages 1–4, unstageable and deep tissue pressure injury',
    'University of Texas adds infection and ischaemia stages to depth grades',
    'Gustilo IIIB needs a flap; the final type is decided after debridement',
  ],
  examTips: [
    'Draw the University of Texas matrix (grades 0–3 by stages A–D) from memory',
    'Know why Wagner is criticised: it mixes depth, infection and ischaemia',
    'Explain why a partial-thickness wound heals faster than a full-thickness one',
    'Give the CDC class and an example for each',
  ],
  clinicalPearls: [
    'Stage 1 pressure injury is easily missed in dark skin; feel for warmth and firmness',
    'Unstageable is not a stage of severity; it means the floor cannot be seen yet',
    'A pressure injury is never "reverse staged": a healing stage 4 is a healing stage 4, not a stage 2',
    'Classify a diabetic foot ulcer only after it has been probed and debrided',
  ],
  commonMistakes: [
    'Calling every leg ulcer "chronic" without stating the cause',
    'Recording only "dressed" in the notes without size or bed description',
    'Assigning the Gustilo type in the emergency room before debridement',
    'Using Wagner alone and missing ischaemia',
  ],
  references: [
    'Mangram AJ, Horan TC, Pearson ML, et al. Guideline for prevention of surgical site infection, 1999. Infect Control Hosp Epidemiol. 1999;20(4):250–278.',
    'Edsberg LE, Black JM, Goldberg M, et al. Revised National Pressure Ulcer Advisory Panel pressure injury staging system. J Wound Ostomy Continence Nurs. 2016;43(6):585–597.',
    'Wagner FW Jr. The dysvascular foot: a system for diagnosis and treatment. Foot Ankle. 1981;2(2):64–122.',
    'Armstrong DG, Lavery LA, Harkless LB. Validation of a diabetic wound classification system: the contribution of depth, infection, and ischemia to risk of amputation. Diabetes Care. 1998;21(5):855–859.',
    'Mills JL Sr, Conte MS, Armstrong DG, et al. The Society for Vascular Surgery Lower Extremity Threatened Limb Classification System: risk stratification based on Wound, Ischemia, and foot Infection (WIfI). J Vasc Surg. 2014;59(1):220–234.',
    'Lurie F, Passman M, Meisner M, et al. The 2020 update of the CEAP classification system and reporting standards. J Vasc Surg Venous Lymphat Disord. 2020;8(3):342–352.',
    'Gustilo RB, Anderson JT. Prevention of infection in the treatment of one thousand and twenty-five open fractures of long bones. J Bone Joint Surg Am. 1976;58(4):453–458.',
    'LeBlanc K, Baranoski S, et al. International Skin Tear Advisory Panel: a tool kit to aid in the prevention, assessment, and treatment of skin tears. Adv Skin Wound Care. 2013;26(10):459–476.',
  ],
  selfAssessment: [
    {
      id: 'wc-2-q1',
      question: 'An elective cholecystectomy without spillage is which CDC wound class?',
      options: ['Clean', 'Clean-contaminated', 'Contaminated', 'Dirty-infected'],
      correctAnswer: 1,
      explanation: 'The biliary tract is entered under controlled conditions without unusual contamination: clean-contaminated (class II).',
    },
    {
      id: 'wc-2-q2',
      question: 'A sacral wound shows full-thickness loss with fat visible but the floor is completely covered by yellow slough. How is it staged?',
      options: ['Stage 2', 'Stage 3', 'Stage 4', 'Unstageable'],
      correctAnswer: 3,
      explanation: 'When slough or eschar hides the floor so the depth cannot be confirmed, the injury is unstageable until debridement reveals the base.',
    },
    {
      id: 'wc-2-q3',
      question: 'A diabetic foot ulcer penetrates to the joint capsule and is infected, with normal pulses. What is its University of Texas classification?',
      options: ['Grade 1 Stage B', 'Grade 2 Stage B', 'Grade 3 Stage B', 'Grade 2 Stage D'],
      correctAnswer: 1,
      explanation: 'Grade 2 = penetrating to tendon or capsule. Stage B = infected without ischaemia. Grade 3 would require penetration to bone or joint.',
    },
    {
      id: 'wc-2-q4',
      question: 'An open tibial fracture after debridement has extensive soft tissue loss with exposed, stripped bone and no vascular injury. What is the Gustilo-Anderson type?',
      options: ['II', 'IIIA', 'IIIB', 'IIIC'],
      correctAnswer: 2,
      explanation: 'IIIB = extensive soft tissue loss with periosteal stripping, needing flap cover. IIIC requires an arterial injury needing repair.',
    },
    {
      id: 'wc-2-q5',
      question: 'Why does a partial-thickness wound heal faster than a full-thickness wound of the same area?',
      options: [
        'It has less exudate',
        'Epithelium regenerates from surviving skin appendages within the wound',
        'It contracts more',
        'It is less likely to be colonised',
      ],
      correctAnswer: 1,
      explanation: 'Hair follicles and sweat glands survive in the deep dermis and act as islands of epithelial regrowth across the whole wound. A full-thickness wound can only heal from its edges.',
    },
  ],
};
