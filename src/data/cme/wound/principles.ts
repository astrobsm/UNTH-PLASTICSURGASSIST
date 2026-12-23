/**
 * CME: Principles of modern wound care.
 *
 * Written for the unit's practice: what to assess, how to prepare the wound
 * bed, how to read infection, and what to put on the wound when the advanced
 * dressings are not on the shelf. Markdown is rendered by the CME slide reader
 * (slides/markdown.tsx), so ranges use an en dash: a spaced hyphen before a
 * capital or a digit is read as a new bullet.
 */
import type { CMEArticle } from '../../../services/medicalTrainingService';

export const WOUND_CARE_PRINCIPLES: CMEArticle = {
  title: 'Principles of Modern Wound Care',
  overview: `Every wound heals by the same biology, but each wound stalls for its own reason. Modern wound care is therefore a disciplined sequence: find and treat the cause, assess the wound systematically, prepare the wound bed (TIME/TIMERS), choose a dressing for what the wound needs today, and close the wound by the simplest reliable method on the reconstructive ladder. This article sets out that sequence as a wound care specialist would apply it on a busy plastic surgery ward, including the options when advanced dressings are not available.`,
  learningObjectives: [
    'Take a wound-focused history and examine a wound systematically',
    'Apply the TIME and TIMERS frameworks of wound bed preparation',
    'Choose the right method of debridement and know when NOT to debride',
    'Separate local from spreading infection using NERDS and STONEES',
    'Match a dressing to the wound bed and exudate level',
    'Treat the cause: offloading, compression, revascularisation, nutrition and glycaemic control',
    'Know the indications and contraindications of negative pressure wound therapy',
  ],
  sections: [
    {
      title: 'Treat the patient, then the wound',
      content: `A wound is a symptom. A dressing applied to an ulcer whose cause is untreated will be changed for months. Before choosing any dressing, answer three questions:

1. Why did this wound occur?
2. Why has it not healed?
3. What does the patient need from treatment (healing, symptom control, or limb and life preservation)?`,
      subsections: [
        {
          title: 'Wound-focused history',
          content: `- **Onset and cause:** trauma, burn, pressure, spontaneous breakdown, insect bite, injection, traditional medicine or caustic herbal application
- **Duration and course:** enlarging, static or healing; previous treatment and response
- **Symptoms:** pain (ischaemic rest pain, claudication, pain on elevation or dependency), itching, bleeding, smell, discharge
- **Comorbidities:** diabetes, peripheral arterial disease, venous disease or previous DVT, sickle cell disease, HIV, renal and liver disease, malignancy, rheumatoid disease, leprosy
- **Drugs:** steroids, cytotoxics, hydroxyurea, immunosuppressants, anticoagulants
- **Social:** smoking, alcohol, nutrition, occupation (prolonged standing), footwear, mobility, cost of care and who will do the dressings at home`,
        },
        {
          title: 'Wound examination',
          content: `- **Site** and relation to pressure points, joints and the gaiter area
- **Size:** length x width x depth in cm, plus tracing or a calibrated photograph; measure the same way each time
- **Wound bed:** percentage of necrotic (black), slough (yellow), granulation (red) and epithelial (pink) tissue; exposed bone, tendon or hardware
- **Exudate:** amount (none, low, moderate, heavy) and type (serous, haemoserous, purulent, green)
- **Edge:** sloping, punched out, undermined, rolled or everted; any tunnelling
- **Periwound skin:** maceration, erythema, induration, eczema, callus, lipodermatosclerosis
- **Odour, pain score**, regional lymph nodes, pulses, sensation (10 g monofilament)`,
        },
        {
          title: 'Baseline investigations',
          content: `- Full blood count, random glucose and HbA1c, urea and electrolytes, albumin, haemoglobin genotype where relevant, HIV screening with consent
- **Ankle brachial pressure index (ABPI)** for every lower limb ulcer before compression; toe pressures if the arteries are calcified (diabetes, renal failure)
- **Swab** using the Levine technique (rotate on clean viable tissue after cleansing, enough pressure to express fluid) or tissue culture after debridement. Do not swab dry slough.
- **Plain X-ray** or MRI when bone is exposed or probe-to-bone is positive
- **Biopsy** of the edge and the floor for any atypical ulcer or one not healing after 12 weeks of good care`,
        },
      ],
    },
    {
      title: 'Wound bed preparation: TIME and TIMERS',
      content: `Wound bed preparation removes the barriers that hold a wound in the inflammatory phase. TIME (Schultz 2003) was extended to TIMERS (Atkin 2019) by adding Regeneration and Social factors.

| Letter | Problem | Action |
|---|---|---|
| T | Tissue: non-viable or deficient | Debride; restore a viable base |
| I | Infection or inflammation | Cleanse, antiseptics, systemic antibiotics if spreading; manage biofilm |
| M | Moisture imbalance | Hydrate a dry bed; absorb or remove excess exudate |
| E | Edge not advancing or undermined | Reassess cause, refresh the edge, consider biopsy |
| R | Regeneration and repair | Grafts, flaps, NPWT, cellular and tissue products |
| S | Social and patient factors | Adherence, cost, home care, education, nutrition |`,
      subsections: [
        {
          title: 'Note on the word TIME',
          content: `TIME is an acronym, not a statement about duration. Examiners like to ask what the letters stand for. Time as duration (how long healing should take) is covered in the article on time concepts.`,
        },
      ],
    },
    {
      title: 'Debridement',
      content: `Debridement converts a chronic wound bed back into an acute one: it removes necrotic tissue, slough, biofilm and senescent cells, and reduces bacterial load.`,
      subsections: [
        {
          title: 'Methods',
          content: `- **Surgical / sharp:** fastest and most selective; in theatre for large or deep wounds, at the bedside (conservative sharp) for loose slough. Debride to bleeding, viable tissue.
- **Autolytic:** the body's own enzymes under a moist dressing (hydrogel, hydrocolloid). Painless, cheap, slow; avoid in infected wounds.
- **Enzymatic:** collagenase or papain preparations; useful when surgery is not possible.
- **Mechanical:** wet-to-dry gauze, irrigation, monofilament pads. Wet-to-dry is non-selective and painful and removes healthy tissue with the slough.
- **Biological:** sterile larvae (maggot therapy) for sloughy wounds when surgery is unsuitable.
- **Hydrosurgical or ultrasonic:** precise, but needs equipment.`,
        },
        {
          title: 'When not to debride',
          content: `- **Dry, stable black eschar on an ischaemic foot or heel:** keep it dry and protected. Debriding exposes a wound that cannot heal. Assess for revascularisation first.
- **Pyoderma gangrenosum:** surgery provokes extension (pathergy).
- **Suspected malignancy:** biopsy first, do not debride away the diagnosis.
- **Patients on full anticoagulation** or with a bleeding disorder: only with preparation.`,
        },
      ],
    },
    {
      title: 'Infection: from contamination to sepsis',
      content: `All open wounds carry bacteria. What matters is the balance between bacterial load and host resistance. The infection continuum runs:

1. **Contamination:** bacteria present, not multiplying
2. **Colonisation:** bacteria multiplying, no host damage
3. **Local infection** (formerly critical colonisation): delayed healing and subtle signs
4. **Spreading infection:** cellulitis, lymphangitis, crepitus
5. **Systemic infection:** sepsis

Biofilm (bacteria in a self-secreted matrix) is present in most chronic wounds, resists antibiotics, and is best managed by repeated debridement plus topical antiseptics.`,
      subsections: [
        {
          title: 'NERDS and STONEES (Sibbald 2006)',
          content: `**NERDS** (superficial, local infection: treat topically)
- Non-healing wound
- Exudate increased
- Red, friable, bleeding granulation
- Debris (slough, dead tissue)
- Smell

**STONEES** (deep or surrounding infection: add systemic antibiotics)
- Size bigger
- Temperature raised (periwound difference more than 3°C)
- Os: probes to or exposes bone
- New areas of breakdown
- Exudate, Erythema or Edema (oedema)
- Smell

Three or more signs in either list suggests infection at that level.`,
        },
        {
          title: 'Topical antimicrobials',
          content: `- **Povidone-iodine and cadexomer iodine:** broad spectrum, cheap; avoid large areas in thyroid disease, pregnancy and renal failure
- **Silver dressings:** broad spectrum; use for 2 weeks then review (the "2-week challenge")
- **Medical-grade honey:** antibacterial, debriding and deodorising; widely available locally (use sterile medical-grade honey, not table honey, on open wounds)
- **Polyhexanide (PHMB)** and hypochlorous solutions for cleansing biofilm
- Cytotoxic agents (hydrogen peroxide, strong hypochlorite, Eusol) damage granulation tissue; do not use them for routine daily care`,
        },
      ],
    },
    {
      title: 'Cleansing and moisture balance',
      content: `**Cleansing:** warm sterile saline or clean potable water is adequate for most wounds. Irrigation at 4–15 psi removes debris without driving bacteria into tissue; a 35 mL syringe with a 19 G needle gives about 8 psi.

**Moisture:** epithelial cells migrate across a moist surface, not under a dry scab. Too dry stops migration; too wet macerates the edge. The dressing must match the exudate.`,
      subsections: [
        {
          title: 'Choosing a dressing',
          content: `| Wound bed | Exudate | Suitable dressing |
|---|---|---|
| Dry necrotic or sloughy | Low | Hydrogel under a film or gauze |
| Sloughy | Moderate | Hydrocolloid, hydrofibre, honey |
| Any bed | Heavy | Alginate, hydrofibre, foam, NPWT |
| Infected | Any | Iodine, silver, honey, PHMB |
| Clean granulating | Low to moderate | Foam, non-adherent contact layer, hydrocolloid |
| Cavity or sinus | Any | Loose packing with alginate or hydrofibre ribbon |
| Epithelialising | Low | Film, thin hydrocolloid, paraffin gauze |
| Fragile skin | Any | Silicone contact layer, no adhesive tape |`,
        },
        {
          title: 'When advanced dressings are not available',
          content: `- Saline-moistened gauze changed before it dries (it must never be allowed to dry and stick)
- Medical-grade honey for sloughy and infected wounds
- Povidone-iodine soaked gauze for short courses in infected wounds
- Paraffin gauze (tulle) as a non-adherent layer over grafts and clean wounds
- Pack cavities loosely: tight packing causes ischaemia and pain`,
        },
      ],
    },
    {
      title: 'Treat the cause',
      content: `- **Venous ulcer:** graduated compression (40 mmHg at the ankle with multilayer bandaging) once ABPI is 0.8 or above; leg elevation; refer for venous surgery or ablation to reduce recurrence
- **Arterial ulcer:** vascular assessment; revascularisation; no compression when ABPI is below 0.5
- **Diabetic foot ulcer:** offloading (total contact cast is the gold standard, or a removable walker), glycaemic control, treat infection and ischaemia
- **Pressure ulcer:** repositioning schedule, pressure-redistributing mattress, manage continence and moisture
- **Sickle cell ulcer:** rest, elevation, compression where tolerated, treat anaemia, haematology input
- **Nutrition:** energy 30–35 kcal/kg/day and protein 1.25–1.5 g/kg/day in adults with pressure ulcers (NPIAP/EPUAP 2019); correct zinc, vitamin C and iron deficiency if present
- **Stop smoking:** nicotine constricts vessels and carbon monoxide reduces oxygen delivery`,
    },
    {
      title: 'Negative pressure wound therapy',
      content: `NPWT applies sub-atmospheric pressure (usually continuous at −125 mmHg) through foam or gauze under an airtight film. It removes exudate and oedema, draws the wound edges together, increases granulation tissue, and reduces dressing changes. Dressings are usually changed every 48–72 hours.`,
      subsections: [
        {
          title: 'Indications',
          content: `- Large or deep acute and chronic wounds, dehisced surgical wounds, open abdomen
- Bolster over a skin graft on an irregular or mobile bed
- Diabetic foot wounds after debridement or amputation
- Open fractures as a bridge to definitive cover (it does not replace a flap)`,
        },
        {
          title: 'Contraindications and cautions',
          content: `- Malignancy in the wound
- Untreated osteomyelitis
- Necrotic tissue with eschar that has not been debrided
- Non-enteric or unexplored fistulae
- Exposed blood vessels, anastomoses, nerves or organs (protect with a contact layer, or do not use)
- Bleeding risk or anticoagulation: caution`,
        },
      ],
    },
    {
      title: 'The reconstructive ladder',
      content: `Close the wound by the simplest method that gives a durable, functional result:

1. Healing by secondary intention
2. Direct (primary) closure or delayed primary closure
3. Split-thickness or full-thickness skin graft
4. Local flap
5. Regional or pedicled flap
6. Free tissue transfer

The modern "reconstructive elevator" allows going straight to the more complex option when it gives a better result (for example a flap over exposed bone, tendon without paratenon, or a joint).`,
    },
  ],
  keyPoints: [
    'Treat the cause first; the dressing is the last decision, not the first',
    'TIME/TIMERS: Tissue, Infection/inflammation, Moisture, Edge, Regeneration, Social factors',
    'Do not debride a dry, stable eschar on an ischaemic limb',
    'NERDS = local infection (topical treatment); STONEES = deep infection (systemic antibiotics)',
    'Check ABPI before any compression; no compression if ABPI is below 0.5',
    'Match the dressing to the exudate: hydrate the dry wound, absorb the wet one',
    'Biopsy any ulcer that is atypical or not healing after 12 weeks of good care',
  ],
  examTips: [
    'List the letters of TIME and TIMERS and give one action for each',
    'Be ready to name the contraindications to NPWT',
    'Know the classic examination question: when is debridement contraindicated?',
    'Quote the infection continuum from contamination to systemic infection',
  ],
  clinicalPearls: [
    'A wound that is getting bigger despite good care is either infected, ischaemic, under pressure or malignant until proven otherwise',
    'Pain that rises in a previously painless neuropathic ulcer is a sign of deep infection',
    'Measure every wound the same way at every visit: without measurement there is no progress, only opinion',
    'A heel eschar that is dry and stable is a biological dressing; leave it alone until the circulation is known',
  ],
  commonMistakes: [
    'Swabbing pus or dry slough and treating the colonisers that grow',
    'Applying compression without measuring ABPI',
    'Wet-to-dry gauze as routine care: it strips new epithelium',
    'Routine use of hydrogen peroxide or strong hypochlorite on granulating wounds',
    'Changing the dressing type every few days instead of giving one plan two weeks to work',
  ],
  references: [
    'Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11 Suppl 1:S1–28.',
    'Atkin L, Bućko Z, Conde Montero E, et al. Implementing TIMERS: the race against hard-to-heal wounds. J Wound Care. 2019;28(3 Suppl 3):S1–S50.',
    'Sibbald RG, Woo K, Ayello EA. Increased bacterial burden and infection: the story of NERDS and STONES. Adv Skin Wound Care. 2006;19(8):447–461.',
    'European Pressure Ulcer Advisory Panel, National Pressure Injury Advisory Panel, Pan Pacific Pressure Injury Alliance. Prevention and Treatment of Pressure Ulcers/Injuries: Clinical Practice Guideline. 2019.',
    'Bailey & Love\'s Short Practice of Surgery. 28th ed. CRC Press; 2023.',
  ],
  selfAssessment: [
    {
      id: 'wc-1-q1',
      question: 'In the TIMERS framework of wound bed preparation, what does the letter "E" stand for?',
      options: ['Exudate', 'Edge of the wound', 'Erythema', 'Eschar'],
      correctAnswer: 1,
      explanation: 'TIMERS = Tissue, Infection/inflammation, Moisture, Edge, Regeneration, Social factors. A non-advancing or undermined edge needs reassessment of the cause, refreshing of the edge or biopsy.',
    },
    {
      id: 'wc-1-q2',
      question: 'A 68-year-old diabetic has a dry, stable black eschar on the heel. The foot pulses are absent. What is the most appropriate first step?',
      options: [
        'Sharp debridement of the eschar at the bedside',
        'Hydrogel to soften the eschar',
        'Keep the eschar dry and protected, and arrange vascular assessment',
        'Negative pressure wound therapy',
      ],
      correctAnswer: 2,
      explanation: 'A dry, stable eschar on an ischaemic limb should not be debrided until the circulation is assessed. Debridement exposes a wound that cannot heal and may lead to limb loss.',
    },
    {
      id: 'wc-1-q3',
      question: 'Which sign belongs to STONEES and therefore suggests deep infection needing systemic antibiotics?',
      options: ['Friable granulation', 'Debris in the wound bed', 'Wound probes to bone', 'Non-healing'],
      correctAnswer: 2,
      explanation: 'STONEES: Size bigger, Temperature raised, Os (probes to bone), New breakdown, Exudate, Erythema/Edema, Smell. Friable granulation, debris and non-healing are NERDS signs of superficial infection.',
    },
    {
      id: 'wc-1-q4',
      question: 'Which is a contraindication to negative pressure wound therapy?',
      options: [
        'Dehisced laparotomy wound',
        'Malignancy in the wound',
        'Skin graft on an irregular bed',
        'Debrided diabetic foot wound',
      ],
      correctAnswer: 1,
      explanation: 'NPWT is contraindicated over malignancy, untreated osteomyelitis, undebrided necrotic eschar, unexplored non-enteric fistulae and exposed vessels or organs.',
    },
    {
      id: 'wc-1-q5',
      question: 'A heavily exuding sloughy venous ulcer has an ABPI of 0.9. Which plan is most appropriate?',
      options: [
        'Hydrogel and no compression',
        'Dry gauze changed weekly',
        'Alginate or hydrofibre dressing with multilayer compression',
        'Wet-to-dry gauze twice daily',
      ],
      correctAnswer: 2,
      explanation: 'Heavy exudate needs an absorbent dressing (alginate, hydrofibre or foam). An ABPI of 0.8 or above allows full compression, which treats the cause of a venous ulcer.',
    },
  ],
};
