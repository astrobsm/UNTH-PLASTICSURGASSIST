/**
 * CME: The TIME framework of wound bed preparation (Tissue management,
 * Infection control, Moisture balance, Edge/epithelial advancement).
 * Base version; the lecture-depth version is deep/articles/wc-6.ts.
 * Ranges use an en dash (see principles.ts).
 */
import type { CMEArticle } from '../../../services/medicalTrainingService';

export const TIME_FRAMEWORK: CMEArticle = {
  title: 'The TIME Framework: Principles of Modern Wound Care',
  overview: `TIME is the organising principle of modern wound care. It was set out by an international advisory board (Schultz and colleagues, 2003) as a practical way of applying wound bed preparation: remove whatever stops a wound from healing, one barrier at a time. The four letters stand for **T – Tissue management**, **I – Infection (and inflammation) control**, **M – Moisture balance** and **E – Epithelial (edge) advancement**. Each letter names a problem seen at the bedside, the biology behind it, the clinical action that corrects it, and the outcome that shows it has been corrected. TIME is applied in a cycle at every review, after the cause of the wound and the patient's general condition have been addressed. It has since been extended (TIMERS adds Regeneration and Social factors) but the four core principles are unchanged.`,
  learningObjectives: [
    'State what each letter of TIME stands for and the problem it addresses',
    'Explain the biology behind each TIME barrier to healing',
    'Choose the right intervention for each barrier: debridement, antimicrobials, dressings, edge management',
    'Recognise the clinical signs that each barrier has been corrected',
    'Apply TIME as a repeating cycle within holistic wound assessment',
    'Relate TIME to its extensions (TIMERS, DIME, wound hygiene)',
  ],
  sections: [
    {
      title: 'Wound bed preparation and the place of TIME',
      content: `**Wound bed preparation** is the management of a wound to speed endogenous healing or to make other treatments (grafts, flaps, advanced therapies) work. A chronic wound is held in a prolonged inflammatory state: dead tissue, bacterial burden and biofilm, excess or deficient moisture, high protease activity and senescent cells at the edge.

TIME turns that biology into four bedside questions:

| Letter | Principle | Bedside question |
|---|---|---|
| T | Tissue management | Is the wound bed viable, or is there dead or deficient tissue? |
| I | Infection / inflammation control | Is bacterial burden or inflammation stopping healing? |
| M | Moisture balance | Is the wound too dry or too wet? |
| E | Epithelial / edge advancement | Is the edge advancing, or is it static, rolled or undermined? |

TIME sits inside a wider assessment. The cause of the wound (pressure, ischaemia, venous hypertension, neuropathy) and the patient (nutrition, diabetes control, anaemia, smoking, drugs) must be treated first, or no TIME intervention will succeed.`,
    },
    {
      title: 'T – Tissue management',
      content: `**Problem:** non-viable tissue (necrosis, eschar, slough) or deficient tissue in the wound bed.

**Why it matters:** dead tissue is a physical barrier to granulation and epithelial migration, a medium for bacteria and biofilm, and a source of inflammatory mediators and proteases. It also hides the true depth of the wound and makes assessment impossible.

**Action:** debridement, chosen by the wound and the patient:
- **Sharp / surgical:** fastest and most selective; to bleeding viable tissue
- **Autolytic:** moist dressings (hydrogel, hydrocolloid) let the body's enzymes soften slough; slow, painless
- **Enzymatic:** collagenase or papain preparations
- **Mechanical:** irrigation, monofilament pads; wet-to-dry gauze is non-selective and painful
- **Biological:** sterile larvae
- **Hydrosurgical / ultrasonic** where available

**Do not debride:** a dry, stable eschar on an ischaemic limb (until perfusion is assessed), pyoderma gangrenosum, or a suspected malignancy before biopsy.

**Outcome:** a viable, well-vascularised, red granulating wound bed.`,
    },
    {
      title: 'I – Infection and inflammation control',
      content: `**Problem:** high bacterial burden, biofilm or prolonged inflammation.

**Why it matters:** bacteria and biofilm keep neutrophils and macrophages active, raise protease levels (MMPs and elastase) that destroy growth factors and new matrix, and consume oxygen and nutrients. The result is a wound that stalls, enlarges or breaks down.

**The continuum:** contamination → colonisation → local infection → spreading infection → systemic infection.

**Recognise it:**
- Local infection (NERDS): Non-healing, Exudate increased, Red friable granulation, Debris, Smell
- Deep or spreading infection (STONEES): Size bigger, Temperature raised, Os (probe to bone), New breakdown, Exudate, Erythema/Edema, Smell

**Action:**
- Cleanse and debride at every dressing change (biofilm re-forms within days)
- Topical antimicrobials for local infection: iodine, silver, medical-grade honey, PHMB, for a 2-week trial then review
- Systemic antibiotics for spreading or systemic infection, guided by tissue culture
- Treat non-infective inflammation (for example vasculitis, pyoderma gangrenosum) with the appropriate medical therapy

**Outcome:** bacterial balance and a reduced inflammatory state.`,
    },
    {
      title: 'M – Moisture balance',
      content: `**Problem:** a wound that is too dry (desiccation) or too wet (maceration, chronic exudate).

**Why it matters:** epithelial cells migrate across a moist surface, not under a dry scab, so desiccation slows healing. Excess exudate macerates the edge and periwound skin, and chronic wound fluid itself is harmful: it is rich in proteases that degrade matrix and growth factors.

**Action:**
- **Dry wound:** add moisture (hydrogel, hydrocolloid, film)
- **Wet wound:** absorb or remove fluid (alginate, hydrofibre, foam, superabsorbent dressings, negative pressure wound therapy) and treat the cause of the exudate (compression for venous oedema, elevation, treat infection or heart failure)
- Protect periwound skin with barrier films or creams

**Outcome:** a moist, not wet, wound bed and healthy periwound skin.`,
    },
    {
      title: 'E – Epithelial (edge) advancement',
      content: `**Problem:** an edge that is not advancing: static, rolled (epibole), thickened, callused or undermined.

**Why it matters:** healing ends with keratinocytes migrating in from the edge. In chronic wounds the edge cells may be senescent or non-migratory, the edge may roll over and stop, and the surrounding matrix may be abnormal.

**Action:**
- Reassess the whole cycle first: has the cause been treated, and are T, I and M corrected?
- Refresh the edge: excise rolled or callused margins and debride undermined edges
- Consider biopsy of any edge that is static after about 12 weeks, rolled, raised or everted, to exclude malignancy
- Advanced and adjunctive therapies: skin grafts, skin substitutes, growth factors, negative pressure wound therapy, electrical stimulation, hyperbaric oxygen in selected cases

**Measure it:** a reduction in area of less than about 40–50% after 4 weeks of good care predicts failure to heal and calls for a change of plan.

**Outcome:** an advancing epithelial edge and a shrinking wound.`,
    },
    {
      title: 'TIME in practice',
      content: `TIME is a cycle, not a checklist done once. At every review:

1. Assess the patient and treat the cause.
2. Work through T, I, M and E and record the main barrier.
3. Choose one plan for that barrier and give it a fair trial (usually about 2 weeks).
4. Measure the wound and reassess.

**Extensions of TIME**
- **TIMERS** (2019) adds R (Regeneration and repair of tissue) and S (Social and patient-related factors).
- **DIME** (Sibbald 2011) replaces T with D for Debridement and asks first whether the wound is healable, maintainable or non-healable.
- **Wound hygiene** (2020) emphasises cleansing, debridement, refashioning the edge and dressing at every change, to disrupt biofilm.`,
    },
  ],
  keyPoints: [
    'TIME = Tissue management, Infection/inflammation control, Moisture balance, Epithelial/edge advancement',
    'Treat the cause and the patient before applying TIME',
    'T: debride non-viable tissue, except dry eschar on an ischaemic limb',
    'I: NERDS treat topically; STONEES add systemic antibiotics',
    'M: hydrate the dry wound, absorb the wet one, protect the periwound skin',
    'E: a static or rolled edge needs reassessment, refreshing, and biopsy if persistent',
    'Under 40–50% area reduction at 4 weeks means change the plan',
  ],
  examTips: [
    'Give the problem, the biology, the action and the expected outcome for each letter',
    'Name the extensions TIMERS and DIME and what they add',
    'Explain why chronic wound fluid is harmful to healing',
  ],
  clinicalPearls: [
    'If a wound is not improving, go back to T: there is usually dead tissue or biofilm left behind',
    'A rolled edge (epibole) will not advance until it is cut back',
    'Moist, not wet: maceration of the edge is a sign the dressing is not coping',
  ],
  commonMistakes: [
    'Treating the letters and ignoring the cause (compression, offloading, revascularisation)',
    'Changing dressings every few days without giving one plan a fair trial',
    'Using systemic antibiotics for colonisation',
  ],
  references: [
    'Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11 Suppl 1:S1–28.',
    'Leaper DJ, Schultz G, Carville K, Fletcher J, Swanson T, Drake R. Extending the TIME concept: what have we learned in the past 10 years? Int Wound J. 2012;9 Suppl 2:1–19.',
    'Atkin L, Bućko Z, Conde Montero E, et al. Implementing TIMERS: the race against hard-to-heal wounds. J Wound Care. 2019;28(3 Suppl 3):S1–S50.',
    'Sibbald RG, Goodman L, Woo KY, et al. Special considerations in wound bed preparation 2011: an update. Adv Skin Wound Care. 2011;24(9):415–436.',
    'Murphy C, Atkin L, Swanson T, et al. Defying hard-to-heal wounds with an early antibiofilm intervention strategy: wound hygiene. J Wound Care. 2020;29(Suppl 3b):S1–S28.',
  ],
  selfAssessment: [
    {
      id: 'wc-6-q1',
      question: 'In the TIME framework, what does the letter "M" stand for?',
      options: ['Malnutrition', 'Moisture balance', 'Maceration only', 'Measurement'],
      correctAnswer: 1,
      explanation: 'M is moisture balance: a moist, not wet, wound bed. Too dry stops epithelial migration; too wet macerates the edge and bathes the wound in protease-rich fluid.',
    },
    {
      id: 'wc-6-q2',
      question: 'A sloughy venous ulcer is covered in yellow slough. Which TIME principle is the first priority?',
      options: ['Tissue management', 'Moisture balance', 'Epithelial advancement', 'None until the ulcer is grafted'],
      correctAnswer: 0,
      explanation: 'Slough is non-viable tissue. Tissue management (debridement) comes first: it removes a barrier to healing and a home for bacteria and biofilm.',
    },
    {
      id: 'wc-6-q3',
      question: 'Why is chronic wound fluid harmful when it remains on the wound and periwound skin?',
      options: [
        'It is acidic and burns the skin',
        'It contains high levels of proteases that degrade matrix and growth factors',
        'It lacks water',
        'It contains no white cells',
      ],
      correctAnswer: 1,
      explanation: 'Chronic wound fluid is rich in matrix metalloproteinases and elastase, which break down new matrix and growth factors and macerate the periwound skin.',
    },
    {
      id: 'wc-6-q4',
      question: 'An ulcer edge is thickened and rolled under, and the wound has not shrunk in 12 weeks despite good care. What is the most appropriate action?',
      options: [
        'Change to a silver dressing',
        'Refresh the edge and take a biopsy',
        'Start oral antibiotics',
        'Apply hydrogel',
      ],
      correctAnswer: 1,
      explanation: 'A rolled edge (epibole) will not advance until cut back, and a static wound after 12 weeks needs a biopsy to exclude malignancy. This is the E of TIME.',
    },
    {
      id: 'wc-6-q5',
      question: 'Which extension of TIME adds Regeneration and Social factors?',
      options: ['DIME', 'TIMERS', 'NERDS', 'STONEES'],
      correctAnswer: 1,
      explanation: 'TIMERS (Atkin 2019) adds R for regeneration and repair of tissue and S for social and patient-related factors. DIME replaces T with D for debridement.',
    },
  ],
};
