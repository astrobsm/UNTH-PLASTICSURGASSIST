/**
 * CME: Time concepts in wound healing. Ranges use an en dash (see
 * principles.ts).
 */
import type { CMEArticle } from '../../../services/medicalTrainingService';

export const WOUND_TIME_CONCEPTS: CMEArticle = {
  title: 'Time Concepts in Wound Healing',
  overview: `Almost every decision in wound care has a clock attached: how long a wound can safely wait before closure, when sutures come out, when a graft is first inspected, when a burn that has not healed should be grafted, when a chronic wound needs a change of plan or a biopsy, and when a scar is mature enough to revise. These time points come from the biology of healing. This article sets out the timeline of normal healing and the practical time rules that follow from it, so that a trainee knows not only what to do but when.`,
  learningObjectives: [
    'Describe the timing of each phase of wound healing and the dominant cell at each stage',
    'State the gain in wound tensile strength over time',
    'Apply the "golden period" and the timing of delayed primary closure',
    'Know the usual times for suture removal by site',
    'Describe the timeline of skin graft take and flap monitoring',
    'Use time thresholds to define chronicity, predict healing and decide when to biopsy',
    'Know the timing of burn healing, scar maturation and scar revision',
  ],
  sections: [
    {
      title: 'The timeline of normal healing',
      content: `| Phase | Time after injury | Main events |
|---|---|---|
| Haemostasis | Seconds to hours | Vasoconstriction (5–10 minutes), platelet plug, fibrin clot, release of PDGF and TGF-beta |
| Inflammation | Day 0 to about day 4–6 | Neutrophils peak at 24–48 hours; macrophages dominate from 48–72 hours |
| Proliferation | About day 3 to week 3 | Fibroblasts, collagen synthesis, angiogenesis, granulation, epithelialisation, contraction |
| Remodelling (maturation) | About week 3 to 1–2 years | Collagen reorganisation and cross-linking; type III replaced by type I |

The phases overlap rather than follow each other in strict order.`,
      subsections: [
        {
          title: 'Key cells and when they arrive',
          content: `- **Platelets:** immediately; release growth factors that start the cascade
- **Neutrophils:** within hours, peak at 24–48 hours; clear bacteria and debris; not essential for healing of a clean wound
- **Macrophages:** from 48–72 hours; the **essential** cell of healing (removes debris and orchestrates repair through growth factors); without them wounds heal poorly
- **Lymphocytes:** from about day 5–7
- **Fibroblasts:** from about day 3; collagen production peaks around 2–3 weeks
- **Myofibroblasts:** appear from about day 4–5 and are most active around week 2; they contract the wound
- **Keratinocytes:** begin migrating within 24 hours from the edges and appendages`,
        },
        {
          title: 'Epithelialisation and contraction',
          content: `- A clean, sutured incision is **sealed by epithelium in 24–48 hours**; this is why most closed surgical wounds can be gently showered after 48 hours
- An open wound epithelialises at roughly 1 mm a day from its edges, only once a healthy granulating bed exists
- **Contraction** begins around day 4–5 and is greatest in the second week; it can reduce an open wound's area substantially, but across a joint it causes contracture`,
        },
      ],
    },
    {
      title: 'Tensile strength over time',
      content: `| Time after injury | Approximate strength (% of unwounded skin) |
|---|---|
| First 3–5 days (lag phase) | Very low: the wound depends on the sutures |
| 1 week | About 3–5% |
| 3 weeks | About 20% |
| 3 months | About 80% |
| Maximum | About 80%: a scar never regains full strength |

**Practical consequences:**
- Sutures carry the load in the first week; early removal risks dehiscence on tension areas
- Abdominal and other high-tension wounds rely on slowly absorbable or non-absorbable fascial sutures
- Advise against heavy lifting and strenuous use for about 6 weeks after major closure
- A healed wound remains weaker than normal skin for life`,
    },
    {
      title: 'The golden period and the timing of closure',
      content: `Bacteria in a contaminated wound multiply with time. Infection becomes likely once the count exceeds about 10^5 organisms per gram of tissue (beta-haemolytic streptococci can cause infection at lower counts).

- **Classical golden period:** about 6 hours from injury for primary closure
- **Modern view:** time matters less than contamination, the blood supply and the quality of debridement. Clean wounds on most sites can be closed after thorough cleaning and debridement up to about 12–24 hours; the face and scalp, which have an excellent blood supply, can be closed even later.
- **Heavily contaminated, crushed or bite wounds, or late presentations:** debride, leave open and perform **delayed primary closure at about 3–5 days**, once the wound is clean
- **Secondary closure:** suturing a granulating wound after more than about 7–10 days, usually after the granulation has been trimmed`,
    },
    {
      title: 'Suture removal times',
      content: `| Site | Usual time to removal |
|---|---|
| Face and eyelids | 3–5 days |
| Neck | 5–7 days |
| Scalp | 7–10 days |
| Trunk and abdomen | 10–14 days |
| Upper limb | 10–14 days |
| Lower limb | 14 days |
| Over joints, palms and soles | 14–21 days |

Extend these times in patients on steroids, the malnourished, diabetics, smokers, wounds under tension and after irradiation. Leaving sutures too long causes "railroad track" marks; removing them too early causes dehiscence. Taped support after removal protects the young scar.`,
    },
    {
      title: 'Skin grafts and flaps: timing',
      content: `A skin graft has no blood supply of its own and survives on the bed.`,
      subsections: [
        {
          title: 'Phases of graft take',
          content: `| Phase | Time | What happens |
|---|---|---|
| Adherence | Immediate, fibrin by 72 hours | Fibrin glues graft to bed; fibrous fixation follows |
| Plasmatic imbibition | 0–48 hours | Graft absorbs plasma from the bed; it swells and survives by diffusion |
| Inosculation | 48–72 hours | Graft and bed capillaries link up end to end |
| Revascularisation | From day 3–5 | New vessels grow into the graft; circulation restored |
| Reinnervation | From about 2–4 weeks, over months | Sensation returns slowly and often incompletely |

- First graft inspection is usually at **day 3–5** (earlier if infection, haematoma or seroma is suspected). Anything that separates the graft from its bed in the first 3–5 days (haematoma, seroma, shear, infection) causes graft loss.
- **Split-thickness donor sites** heal in about **7–14 days** (thicker grafts take longer)
- **Graft contraction:** primary contraction (immediate recoil) is greatest in full-thickness grafts; secondary contraction during healing is greatest in thin split-thickness grafts`,
        },
        {
          title: 'Flap timing',
          content: `- Most flap vascular failures occur in the **first 48–72 hours**, so flaps are monitored closely (colour, capillary refill, temperature, turgor, Doppler), commonly hourly for the first 24 hours, then less often
- A venous problem shows as a congested, purple flap with brisk capillary refill; an arterial problem as a pale, cool flap with absent refill. Return to theatre quickly: salvage rates fall with every hour of delay
- **Pedicled flaps** that need division (for example cross-leg or groin flaps) are divided at about **2–3 weeks**, once the flap has picked up blood supply from its new bed`,
        },
      ],
    },
    {
      title: 'Burns: the 3-week rule',
      content: `| Depth | Usual healing time | Scar |
|---|---|---|
| Superficial (epidermal) | 3–7 days | None |
| Superficial partial thickness | Within about 14 days | Minimal; pigment change |
| Deep partial thickness | More than 21 days | Hypertrophic scarring likely |
| Full thickness | Does not heal except from the edges | Needs grafting |

**Rule:** a burn that will not heal within about 2–3 weeks should be excised and grafted. The risk of hypertrophic scarring rises sharply with healing time: about one-third of burns that take 2–3 weeks to heal develop hypertrophic scars, and about three-quarters of those taking longer than 3 weeks (Deitch 1983).

**Early excision and grafting**, usually within the first 5 days in suitable patients, reduces infection, blood loss, length of stay and scarring compared with waiting for slough to separate.`,
    },
    {
      title: 'Chronic wounds: time as a decision tool',
      content: `- **Definition:** a wound not healed after **4–6 weeks** of appropriate care is chronic (hard-to-heal); research definitions often use 3 months
- **The 4-week test:** measure the area at baseline and at 4 weeks
  - Venous leg ulcers that shrink by less than about **40%** in 4 weeks are unlikely to heal by 24 weeks (Kantor and Margolis 2000)
  - Diabetic foot ulcers that shrink by less than about **50%** in 4 weeks are unlikely to heal by 12 weeks (Sheehan 2003)
  - If the target is missed, reassess the diagnosis, cause, infection and adherence, and change the plan
- **The 12-week rule:** biopsy any ulcer that has not healed after 12 weeks of appropriate treatment
- **The 2-week challenge:** give an antimicrobial dressing 2 weeks, then review; stop it if there is no response or once infection has resolved`,
    },
    {
      title: 'Scars: maturation and revision',
      content: `- A scar is **immature** (red, raised, firm, itchy) for the first months and matures over **12–18 months** (longer in children and in dark skin), becoming pale, flat and soft
- **Hypertrophic scars** usually appear within 1–3 months of healing, stay within the original wound, and tend to regress over time
- **Keloids** may appear months to years after injury, grow beyond the original wound, and do not regress; they are common in people of African descent
- **Scar revision** is usually deferred until the scar has matured (about 12 months), because many scars improve by themselves. The exception is a contracture that limits function (eyelid, neck, hand, joints), which is released early
- **Silicone gel or sheets:** start once the wound has fully epithelialised; wear for at least 12 hours a day (ideally longer) for at least 2–3 months
- **Pressure garments:** worn about 23 hours a day until the scar is mature, often 6–12 months or more after burns`,
    },
    {
      title: 'Other useful time points',
      content: `- **Surgical site infection:** defined as infection within **30 days** of surgery (90 days if an implant was placed). Most staphylococcal wound infections declare themselves around days 4–7; streptococcal and clostridial infections can appear within 24–48 hours and progress fast
- **Antibiotic prophylaxis:** give within **60 minutes before incision** (120 minutes for vancomycin and fluoroquinolones); redose cefazolin every 4 hours in long operations or after major blood loss
- **Tetanus:** give immunisation and immunoglobulin according to the immunisation history and how tetanus-prone the wound is; a delay of more than 6 hours before surgical care makes a wound tetanus-prone
- **Dressings:** leave a clean surgical dressing undisturbed for about 48 hours unless it is soaked or the wound is suspected to be infected
- **Negative pressure wound therapy:** dressing changes every 48–72 hours
- **Marjolin's ulcer:** average latency about 30 years after the original injury, so a burn scar ulcer must be watched for life`,
    },
  ],
  keyPoints: [
    'Inflammation day 0–4/6, proliferation day 3 to week 3, remodelling week 3 to 1–2 years',
    'The macrophage is the essential cell; neutrophils peak at 24–48 hours',
    'Strength: about 20% at 3 weeks and about 80% at 3 months, never more',
    'Contaminated wounds: debride, leave open and close at about 3–5 days',
    'Graft take: imbibition 0–48 hours, inosculation 48–72 hours, inspect at day 3–5',
    'A burn not healed by 2–3 weeks should be grafted',
    'Chronic wound: under 40–50% area reduction by 4 weeks means change the plan; biopsy at 12 weeks',
    'Defer scar revision until maturity (about 12 months) unless a contracture limits function',
  ],
  examTips: [
    'Draw the timeline of healing with the cell that dominates each phase',
    'Quote the strength figures at 1 week, 3 weeks and 3 months',
    'Explain why the golden period is no longer a rigid 6 hours',
    'Describe the phases of graft take with timings',
    'Explain the link between burn healing time and hypertrophic scarring',
  ],
  clinicalPearls: [
    'If a wound has not changed in 2 weeks, the plan has not worked: change the plan, not just the dressing',
    'A graft that is pink and adherent at day 5 will usually take; a haematoma under it needs evacuating that day',
    'Face sutures out at day 5, palm and sole sutures not before day 14',
    'Tell the patient a scar takes a year to settle before anyone judges the result',
  ],
  commonMistakes: [
    'Closing a heavily contaminated wound primarily because it arrived "within 6 hours"',
    'Removing lower-limb sutures at day 5 and getting a dehiscence',
    'Waiting for a deep partial-thickness burn to heal by itself for 6 weeks',
    'Revising an immature scar at 3 months',
    'Continuing the same chronic wound treatment for months without measuring progress',
  ],
  references: [
    'Gurtner GC, Werner S, Barrandon Y, Longaker MT. Wound repair and regeneration. Nature. 2008;453(7193):314–321.',
    'Eming SA, Martin P, Tomic-Canic M. Wound repair and regeneration: mechanisms, signaling, and translation. Sci Transl Med. 2014;6(265):265sr6.',
    'Levenson SM, Geever EF, Crowley LV, et al. The healing of rat skin wounds. Ann Surg. 1965;161:293–308.',
    'Deitch EA, Wheelahan TM, Rose MP, Clothier J, Cotter J. Hypertrophic burn scars: analysis of variables. J Trauma. 1983;23(10):895–898.',
    'Kantor J, Margolis DJ. A multicentre study of percentage change in venous leg ulcer area as a prognostic index of healing at 24 weeks. Br J Dermatol. 2000;142(5):960–964.',
    'Sheehan P, Jones P, Caselli A, Giurini JM, Veves A. Percent change in wound area of diabetic foot ulcers over a 4-week period is a robust predictor of complete healing in a 12-week prospective trial. Diabetes Care. 2003;26(6):1879–1882.',
    'Bratzler DW, Dellinger EP, Olsen KM, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. Am J Health Syst Pharm. 2013;70(3):195–283.',
    'Thorne CH, ed. Grabb and Smith\'s Plastic Surgery. 8th ed. Wolters Kluwer.',
  ],
  selfAssessment: [
    {
      id: 'wc-5-q1',
      question: 'Which cell is considered essential for normal wound healing?',
      options: ['Neutrophil', 'Macrophage', 'Lymphocyte', 'Mast cell'],
      correctAnswer: 1,
      explanation: 'Macrophages, dominant from 48–72 hours, remove debris and release the growth factors that drive fibroblast proliferation and angiogenesis. A clean wound heals without neutrophils, but not without macrophages.',
    },
    {
      id: 'wc-5-q2',
      question: 'Approximately what percentage of the strength of unwounded skin does a wound have at 3 weeks?',
      options: ['5%', '20%', '50%', '80%'],
      correctAnswer: 1,
      explanation: 'About 20% at 3 weeks, rising to about 80% at 3 months, which is close to the maximum a scar ever reaches.',
    },
    {
      id: 'wc-5-q3',
      question: 'During which period does a skin graft survive mainly by plasmatic imbibition?',
      options: ['0–48 hours', 'Days 3–5', 'Days 7–10', 'Weeks 2–4'],
      correctAnswer: 0,
      explanation: 'Plasmatic imbibition sustains the graft for the first 48 hours, followed by inosculation at 48–72 hours and revascularisation from day 3–5.',
    },
    {
      id: 'wc-5-q4',
      question: 'A venous leg ulcer has shrunk by 15% after 4 weeks of compression. What is the best interpretation?',
      options: [
        'Healing is on track; continue unchanged',
        'Healing is unlikely by 24 weeks; reassess the diagnosis and the plan',
        'Stop compression',
        'Graft immediately without further assessment',
      ],
      correctAnswer: 1,
      explanation: 'A reduction of less than about 40% in 4 weeks predicts failure to heal by 24 weeks. Reassess the cause, infection, adherence and diagnosis, and consider biopsy if atypical.',
    },
    {
      id: 'wc-5-q5',
      question: 'A deep partial-thickness burn is not expected to heal by 3 weeks. Why is grafting recommended?',
      options: [
        'Grafts heal without any scar',
        'Healing beyond 3 weeks carries a high risk of hypertrophic scarring',
        'The burn will become full thickness',
        'Antibiotics cannot be given after 3 weeks',
      ],
      correctAnswer: 1,
      explanation: 'About three-quarters of burns taking longer than 3 weeks to heal develop hypertrophic scars, compared with about one-third at 2–3 weeks. Excision and grafting shortens healing and reduces scarring.',
    },
  ],
};
