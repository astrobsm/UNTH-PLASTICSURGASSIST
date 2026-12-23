/**
 * CME: Clinical phases of an ulcer (extension, transition, repair, indolent)
 * and the bedside examination of an ulcer. Ranges use an en dash (see
 * principles.ts).
 */
import type { CMEArticle } from '../../../services/medicalTrainingService';

export const ULCER_PHASES: CMEArticle = {
  title: 'Clinical Phases of an Ulcer: Extension, Transition, Repair and Indolence',
  overview: `An ulcer is not a fixed lesion. At any moment it is spreading, cleaning up, healing or stuck, and what you see on its floor, edge, discharge and surrounding skin tells you which. The classical clinical description recognises four phases: the phase of extension (spreading), the phase of transition, the phase of repair (healing), and the indolent (callous, chronic) phase. Recognising the phase at each dressing tells you whether treatment is working and what to do next. The phases map closely onto the modern biology of wound healing and the TIME framework.`,
  learningObjectives: [
    'Describe the parts of an ulcer: margin, edge, floor, base, discharge and surrounding skin',
    'Describe the characteristic features of the extension, transition, repair and indolent phases',
    'Recognise the three zones of a healing edge',
    'Explain why an ulcer becomes indolent and how to restart healing',
    'Relate the clinical phases to the biological phases of wound healing',
    'Examine an ulcer systematically and describe the edge types and their causes',
  ],
  sections: [
    {
      title: 'Anatomy of an ulcer',
      content: `- **Margin:** the line where normal skin ends and the ulcer begins
- **Edge:** the zone between the margin and the floor; its shape is the most useful diagnostic sign
- **Floor:** the exposed surface you see (slough, granulation, necrosis)
- **Base:** what the ulcer rests on; felt, not seen (soft, indurated, fixed to bone)
- **Discharge:** amount, type and smell
- **Surrounding skin:** colour, warmth, oedema, induration, pigmentation, scarring, sensation`,
    },
    {
      title: 'Phase 1: Extension (spreading) phase',
      content: `The ulcer is actively enlarging. Tissue breakdown outpaces repair, usually because of infection, continuing ischaemia, pressure or trauma.

- **Floor:** covered by yellow slough, debris and sometimes black necrotic tissue; no healthy granulation
- **Discharge:** copious, purulent, often foul-smelling; may be blood-stained
- **Edge:** inflamed, red, oedematous and irregular; may be undermined
- **Surrounding skin:** red, hot, swollen and tender (cellulitis); the zone of redness may advance
- **Base:** indurated from inflammation
- **Size:** increasing between visits
- **Symptoms:** painful; regional lymph nodes may be enlarged and tender; there may be lymphangitis and fever

**Biological correlate:** a prolonged, uncontrolled inflammatory phase with a high bacterial load (spreading infection on the infection continuum).

**Management:** swab or tissue culture, systemic antibiotics when infection is spreading, surgical debridement of necrotic tissue and slough, drainage of pus, rest and elevation, treatment of the underlying cause, and close monitoring.`,
    },
    {
      title: 'Phase 2: Transition phase',
      content: `The ulcer has stopped spreading and is beginning to clean itself. Destruction and repair are roughly in balance.

- **Floor:** slough separating and lifting off; patches of red granulation tissue appearing between areas of slough
- **Discharge:** decreasing and becoming serous or seropurulent; less smell
- **Edge:** inflammation subsiding; the edge is becoming defined
- **Surrounding skin:** redness and swelling resolving; less tender
- **Size:** static
- **Symptoms:** pain easing

**Biological correlate:** the end of the inflammatory phase and the start of the proliferative phase; the wound bed is being prepared.

**Management:** continue cleansing and debridement of remaining slough, choose a dressing for the exudate, consider stopping systemic antibiotics once spreading infection has resolved, and keep treating the cause.`,
    },
    {
      title: 'Phase 3: Repair (healing) phase',
      content: `The ulcer is actively healing by granulation, contraction and epithelialisation.

- **Floor:** healthy granulation tissue: bright red, moist, granular (like velvet), bleeds easily on touch
- **Discharge:** scanty and serous
- **Edge:** sloping, with three visible zones of growing epithelium
- **Surrounding skin:** normal; no inflammation or tenderness
- **Size:** decreasing at each measurement
- **Symptoms:** little pain`,
      subsections: [
        {
          title: 'The three zones of a healing edge',
          content: `| Zone | Position | Colour | What it is |
|---|---|---|---|
| Outer | Next to normal skin | White | Fibrosis and mature epithelium (early scar) |
| Middle | Between the two | Blue (bluish-purple) | Thin, translucent new epithelium growing in |
| Inner | Next to the floor | Red | Healthy granulation tissue |

These zones are the clinical proof that epithelium is advancing across the wound.`,
        },
        {
          title: 'Biological correlate and management',
          content: `**Biology:** the proliferative phase: fibroblasts lay down collagen, new capillaries form granulation tissue, myofibroblasts contract the wound, and keratinocytes migrate across from the edge.

**Management:** protect the granulation and new epithelium, keep the bed moist with non-adherent dressings, avoid cytotoxic antiseptics, maintain compression or offloading, and close large ulcers with a split skin graft once the bed is healthy rather than waiting months for secondary healing.`,
        },
      ],
    },
    {
      title: 'Phase 4: Indolent (callous, chronic) phase',
      content: `The ulcer is stuck: it shows no tendency to heal or to spread, often for months or years.

- **Floor:** pale, flat, smooth and glassy granulation, or no granulation at all; pale fibrous tissue, sometimes a thin layer of slough
- **Discharge:** scanty, serous or none
- **Edge:** thick, raised, hard (callous) and indurated; heaped-up fibrous tissue that the epithelium cannot cross
- **Base:** indurated, may be fixed to underlying structures such as the periosteum of the tibia (periostitis)
- **Surrounding skin:** fibrotic, thickened, pigmented, scaly, sometimes with lipodermatosclerosis
- **Size:** static over weeks or months
- **Symptoms:** usually painless`,
      subsections: [
        {
          title: 'Why an ulcer becomes indolent',
          content: `- The cause has not been treated: venous hypertension, ischaemia, pressure, neuropathy
- Repeated trauma or friction
- Persistent infection or biofilm
- A poorly vascularised, fibrotic base (scar tissue)
- Malnutrition, anaemia, diabetes, sickle cell disease, steroids
- Inappropriate dressings (allowed to dry out, cytotoxic agents)
- **Malignant change** (Marjolin's ulcer)`,
        },
        {
          title: 'Restarting healing',
          content: `1. Biopsy the ulcer to exclude malignancy, especially if it is long-standing or in a scar.
2. Treat the cause (compression, revascularisation, offloading, nutrition, glycaemic control).
3. Excise the callous edge and the fibrotic base to bleeding tissue: this converts the chronic wound back into an acute one.
4. Cover with a split skin graft (often meshed) or a flap if bone, tendon or vessels are exposed; NPWT can prepare the bed or secure the graft.
5. Prevent recurrence: compression hosiery, footwear, skin care and follow-up.

**Biological correlate:** the wound is held in a chronic inflammatory state with senescent fibroblasts, excess proteases (matrix metalloproteinases) that destroy growth factors, and biofilm. On the TIME framework, the "E" (edge not advancing) and "T" (non-viable tissue) problems dominate.`,
        },
      ],
    },
    {
      title: 'The four phases compared',
      content: `| Feature | Extension | Transition | Repair | Indolent |
|---|---|---|---|---|
| Floor | Slough, necrosis | Slough separating, granulation patches | Red, healthy granulation | Pale, glassy or fibrous |
| Discharge | Copious, purulent, foul | Decreasing, seropurulent | Scanty, serous | Scanty or none |
| Edge | Inflamed, oedematous, irregular | Settling | Sloping, three zones | Thick, raised, callous |
| Surrounding skin | Red, hot, tender | Inflammation resolving | Normal | Fibrotic, pigmented |
| Size trend | Increasing | Static | Decreasing | Static for months |
| Pain | Painful | Easing | Minimal | Usually painless |
| Healing biology | Uncontrolled inflammation | Inflammation ending | Proliferation | Stalled, chronic inflammation |

The phases are not one-way. Infection or trauma can push a healing ulcer back into extension, and different parts of a large ulcer can be in different phases at the same time. Document the phase at each dressing.`,
    },
    {
      title: 'Examining an ulcer',
      content: `**Inspection:** number, site, size (measure), shape, edge, floor, discharge, surrounding skin.

**Palpation:** tenderness, temperature, the edge (induration), the base (induration, mobility, fixity to deep structures), bleeding on touch, depth on probing (probe to bone).

**Then:** regional lymph nodes, arterial pulses and ABPI, venous system, sensation (monofilament), nearby joints for mobility and contracture, and a general examination.`,
      subsections: [
        {
          title: 'Types of edge',
          content: `| Edge | Appearance | Typical causes |
|---|---|---|
| Sloping | Gently inclined, often with blue-white advancing epithelium | Healing ulcers, venous and traumatic ulcers |
| Punched out | Vertical, sharply cut | Syphilitic gumma, arterial and neuropathic (trophic) ulcers, leprosy |
| Undermined | Overhangs the floor; the probe passes under the skin | Tuberculous, Buruli and pressure ulcers; pyoderma gangrenosum |
| Raised and rolled (beaded) | Smooth, pearly, rolled | Basal cell carcinoma |
| Raised and everted | Heaped up, turned outward | Squamous cell carcinoma, Marjolin's ulcer, malignant ulcers |
| Thick and callous | Hard, heaped fibrous rim | Indolent ulcers, chronic tropical and neuropathic ulcers |`,
        },
        {
          title: 'Floor and discharge clues',
          content: `**Floor:**
- Healthy red granulation that bleeds on touch: healing
- Pale, flat, glassy granulation: indolent or ischaemic
- Wash-leather slough: syphilitic gumma
- Cotton-wool white necrotic slough: Buruli ulcer
- Caseous material: tuberculosis
- Grains: mycetoma
- Black eschar: ischaemia or full-thickness necrosis
- Exposed bone, tendon or joint: deep ulcer, check for osteomyelitis
- Cauliflower, friable tissue: malignancy

**Discharge:**
- Serous: healing
- Purulent: pyogenic infection
- Green-blue with a sweet smell: Pseudomonas
- Thin, watery or caseous: tuberculosis
- Blood-stained and foul: malignancy, or a mixed anaerobic infection`,
        },
      ],
    },
  ],
  keyPoints: [
    'Four clinical phases: extension, transition, repair and indolent',
    'Extension: slough, copious pus, inflamed edge, cellulitis, enlarging, painful',
    'Transition: slough separating, granulation appearing, discharge falling',
    'Repair: red granulation, scanty serous discharge, sloping edge with white, blue and red zones',
    'Indolent: pale glassy floor, callous edge, static size, painless; biopsy to exclude malignancy',
    'Phases can reverse and can coexist in one ulcer; record the phase at each visit',
  ],
  examTips: [
    'Describe the three zones of a healing edge in order from outside in: white, blue, red',
    'Tabulate the four phases by floor, discharge, edge and surrounding skin',
    'Link each clinical phase to its biological phase of wound healing',
    'Name the causes of an undermined edge and a punched-out edge',
  ],
  clinicalPearls: [
    'Granulation that does not bleed when touched is not healthy granulation',
    'An indolent ulcer will not heal under any dressing until the callous edge and fibrous base are excised',
    'A healing ulcer that suddenly becomes painful and wet has slipped back into extension; look for infection',
    'Always measure: the size trend is the most objective marker of the phase',
  ],
  commonMistakes: [
    'Describing an ulcer as "clean" without stating floor, edge, discharge and surrounding skin',
    'Grafting onto a pale, glassy, indolent floor without excising it',
    'Continuing systemic antibiotics in the repair phase when there is no infection',
    'Missing malignant change in a long-standing indolent ulcer',
  ],
  references: [
    'Bailey & Love\'s Short Practice of Surgery. 28th ed. CRC Press; 2023.',
    'Das S. A Manual on Clinical Surgery. Kolkata: S. Das.',
    'Badoe EA, Archampong EQ, da Rocha-Afodu JT, eds. Principles and Practice of Surgery including Pathology in the Tropics. 4th ed. Ghana Publishing Corporation.',
    'Schultz GS, Sibbald RG, Falanga V, et al. Wound bed preparation: a systematic approach to wound management. Wound Repair Regen. 2003;11 Suppl 1:S1–28.',
    'Eming SA, Martin P, Tomic-Canic M. Wound repair and regeneration: mechanisms, signaling, and translation. Sci Transl Med. 2014;6(265):265sr6.',
  ],
  selfAssessment: [
    {
      id: 'wc-4-q1',
      question: 'An ulcer has a bright red, granular floor that bleeds on touch, scanty serous discharge and a sloping edge. Which phase is it in?',
      options: ['Extension', 'Transition', 'Repair', 'Indolent'],
      correctAnswer: 2,
      explanation: 'Healthy bleeding granulation, scanty serous discharge and a sloping edge with advancing epithelium are the features of the repair (healing) phase.',
    },
    {
      id: 'wc-4-q2',
      question: 'From outside in, what are the three zones of a healing ulcer edge?',
      options: ['Red, blue, white', 'White, blue, red', 'Blue, white, red', 'White, red, blue'],
      correctAnswer: 1,
      explanation: 'Outer white zone (fibrosis and mature epithelium), middle blue zone (thin new epithelium) and inner red zone (granulation tissue).',
    },
    {
      id: 'wc-4-q3',
      question: 'An ulcer present for two years has a pale, glassy floor, a thick hard raised edge and no change in size. Which step is most important before attempting closure?',
      options: [
        'Hydrogel dressing',
        'A course of oral antibiotics',
        'Biopsy, then excision of the callous edge and base',
        'Silver dressing for two weeks',
      ],
      correctAnswer: 2,
      explanation: 'This is an indolent ulcer. Biopsy excludes Marjolin\'s ulcer; excising the callous edge and fibrous base converts it to an acute wound that can take a graft.',
    },
    {
      id: 'wc-4-q4',
      question: 'Which finding is characteristic of the extension phase?',
      options: [
        'Scanty serous discharge',
        'Surrounding cellulitis with a sloughy floor and copious pus',
        'A blue zone at the edge',
        'Painless static ulcer',
      ],
      correctAnswer: 1,
      explanation: 'The extension (spreading) phase has slough and necrosis on the floor, copious purulent discharge, an inflamed edge and surrounding cellulitis, and the ulcer is enlarging.',
    },
    {
      id: 'wc-4-q5',
      question: 'An undermined edge is classically seen in which ulcer?',
      options: ['Basal cell carcinoma', 'Syphilitic gumma', 'Tuberculous ulcer', 'Venous ulcer'],
      correctAnswer: 2,
      explanation: 'Undermined edges are seen in tuberculous, Buruli and pressure ulcers and in pyoderma gangrenosum. BCC is rolled, a gumma is punched out, and a venous ulcer is sloping.',
    },
  ],
};
