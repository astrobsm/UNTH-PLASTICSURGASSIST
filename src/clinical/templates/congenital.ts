/**
 * Congenital anomaly procedure modules: congenital hand and upper-limb
 * differences, and congenital anomalies of the head, ear, neck and skin.
 * (Cleft lip, cleft palate and hypospadias live with the cleft and
 * craniofacial modules in procedures.ts.)
 *
 * Most of these operations are on infants and children, so each pre-op
 * starts with the same paediatric block: age, weight and growth, recent
 * respiratory infection, other anomalies and syndromes, and who gives
 * consent. Classifications follow the Oberg–Manske–Tonkin (OMT) scheme
 * adopted by the IFSSH for the hand, and ISSVA for vascular anomalies.
 *
 * Clinical content to be confirmed by the unit's consultants before use.
 */
import { has, multi, num, sel, text } from './common';
import type { FlagRule, TemplateQuestion } from './types';
import type { ProcedureSpec } from './procedures';

const P = 'procedure', M = 'monitor';
const SIDE = ['Left', 'Right', 'Bilateral'];
const HAND = 'Congenital hand and limb';
const HEAD = 'Congenital anomalies (head, ear, neck and skin)';

// ── Shared blocks ─────────────────────────────────────────────────────────

/** Every congenital pre-op: the child, their growth, and fitness for anaesthesia. */
const paeds = (otherAnomalies: string[]): TemplateQuestion[] => [
  num('age_mo', 'Age', 'months', { required: true }),
  num('weight_kg', 'Weight', 'kg', { required: true }),
  sel('growth', 'Feeding and growth', ['Thriving (weight on centile)', 'Faltering growth'], { redFlags: ['Faltering growth'] }),
  sel('urti', 'Respiratory infection in the last 2 weeks', ['No', 'Yes — consider postponing'], { required: true, redFlags: ['Yes — consider postponing'] }),
  multi('assoc', 'Other anomalies / syndrome', ['None known', ...otherAnomalies, 'Cardiac anomaly', 'Syndromic features — genetics review'], { required: true }),
  sel('consent_by', 'Consent given by', ['Parent', 'Legal guardian', 'Patient (adult / competent young person)'], { required: true }),
];

/** Post-op check for a child's hand or limb in a bulky dressing or cast. */
const limbDressing = (): TemplateQuestion[] => [
  sel('dressing', 'Dressing / cast', ['Intact and well placed', 'Slipped / loose', 'Soaked / soiled'], { required: true, redFlags: ['Slipped / loose', 'Soaked / soiled'] }),
  sel('tips', 'Exposed fingertips', ['Pink, CRT < 2 s', 'Pale / dusky / cold'], { required: true, redFlags: ['Pale / dusky / cold'] }),
  sel('child', 'Child', ['Settled, pain controlled', 'Inconsolable / fever / odour from dressing'], { required: true, redFlags: ['Inconsolable / fever / odour from dressing'] }),
  sel('elevation', 'Limb elevated', ['Yes', 'No']),
];

const limbFlags: FlagRule[] = [
  { severity: 'urgent', text: 'Fingertip perfusion compromised — loosen or split the dressing now and inform the surgeon', when: (a) => has(a, M, 'tips', 'Pale / dusky / cold') },
  { severity: 'warning', text: 'Inconsolable child, fever or odour under the dressing — take the dressing down to inspect', when: (a) => has(a, M, 'child', 'Inconsolable / fever / odour from dressing') },
];

const childFunction = (): TemplateQuestion[] => [
  sel('use', 'Uses the hand in play / daily activities', ['Normal use', 'Uses with adaptation', 'Avoids using it']),
  sel('parent_sat', 'Parent / patient satisfaction', ['Satisfied', 'Partly satisfied', 'Dissatisfied']),
];

const growthFollowUp = { domain: 'Follow-up and safety-netting' as const, text: 'Review yearly through growth until skeletal maturity: deformity can recur or appear as the hand grows' };

// ── Congenital hand and upper limb ────────────────────────────────────────

export const CONGENITAL_PROCEDURES: ProcedureSpec[] = [
  {
    id: 'syndactyly', label: 'Syndactyly release', group: HAND,
    keywords: ['syndactyly', 'webbed fingers', 'web release', 'apert', 'poland', 'congenital', 'congenital hand'],
    preop: [
      ...paeds(['Poland syndrome', 'Apert syndrome', 'Synpolydactyly', 'Constriction ring syndrome']),
      sel('side', 'Side', SIDE, { required: true }),
      text('webs', 'Web space(s) involved', { required: true, placeholder: 'e.g. right 3rd web (middle–ring)' }),
      sel('extent', 'Extent', ['Incomplete (not to the tip)', 'Complete (to the tip)'], { required: true }),
      sel('type', 'Type', ['Simple (skin / soft tissue only)', 'Complex (bony fusion)', 'Complicated (extra / abnormal bones, syndromic)'], { required: true }),
      sel('nail', 'Nails', ['Separate', 'Shared nail (synonychia)']),
      sel('border', 'Border digits of unequal length (thumb–index or ring–little)', ['Yes — release early (about 6 months) to avoid tethering', 'No']),
      sel('xray', 'Hand X-ray', ['Done', 'Not done'], { required: true, redFlags: ['Not done'] }),
      sel('graft_site', 'Full-thickness skin graft donor site discussed', ['Groin / hypogastric (hair-free part)', 'Antecubital / wrist crease', 'Not yet decided']),
    ],
    workup: ['Hand X-ray (bony fusion, extra phalanges)', 'Hb / group and save per anaesthetic protocol'],
    risks: [
      'Web creep (the web grows back towards the tip), sometimes needing re-release',
      'Partial loss of the skin graft or flap tip',
      'Scar contracture with bending or deviation of the finger',
      'Injury to a digital nerve or artery (shared vessels)',
      'Nail deformity where a nail was shared',
      'Hair growth or darker colour in the grafted skin',
      'More than one operation (one side of a finger released at a time)',
    ],
    alternatives: ['Observation (incomplete, functional webs)', 'Staged release of multiple webs'],
    dayChecks: ['Side and web space marked', 'Graft donor site agreed with parents', 'Above-elbow cast / dressing materials available'],
    postop: [...limbDressing(), sel('graft_donor', 'Graft donor site', ['Clean, dry', 'Bleeding / soaked'], { redFlags: ['Bleeding / soaked'] })],
    followUp: [
      num('graft_take', 'Graft take', '%'),
      sel('web_creep', 'Web position', ['Normal (at the level of the adjacent webs)', 'Mild creep', 'Significant creep — consider re-release'], { required: true, redFlags: ['Significant creep — consider re-release'] }),
      sel('deviation', 'Finger deviation / flexion contracture', ['None', 'Mild', 'Marked'], { redFlags: ['Marked'] }),
      sel('nail_fu', 'Nail fold', ['Normal', 'Deformed', 'Not applicable']),
      ...childFunction(),
    ],
    flags: { postop_review: limbFlags },
    plan: {
      postop_review: [{ domain: 'Surgical / wound management', text: 'Above-elbow dressing / cast for about 2–3 weeks (a child slips a below-elbow one); first dressing change at 2 weeks' }],
      procedure_follow_up: [
        { domain: 'Surgical / wound management', text: 'Scar massage and silicone once healed; night splint if a contracture develops' },
        growthFollowUp,
      ],
    },
    schedule: 'Dressing change at 2 weeks, then 6 weeks, 6 months and yearly.',
    references: [
      'Oberg–Manske–Tonkin (OMT) classification of congenital upper-limb anomalies (IFSSH, 2014; updated 2020)',
      'Flatt AE. The Care of Congenital Hand Anomalies, 2nd ed.',
      'Withey SJ et al. The open finger technique for the release of syndactyly. J Hand Surg Br 2001',
      'Kozin SH. Syndactyly. J Am Soc Surg Hand 2001',
    ],
  },
  {
    id: 'polydactyly', label: 'Polydactyly excision / thumb duplication reconstruction', group: HAND,
    keywords: ['polydactyly', 'extra finger', 'extra digit', 'duplicated thumb', 'thumb duplication', 'wassel', 'postaxial', 'preaxial', 'congenital', 'congenital hand'],
    preop: [
      ...paeds(['Triphalangeal thumb', 'Syndactyly', 'Foot polydactyly']),
      sel('side', 'Side', SIDE, { required: true }),
      sel('poly_type', 'Type', ['Postaxial (little-finger side) — well-formed digit', 'Postaxial — small pedunculated nubbin', 'Preaxial (thumb duplication)', 'Central'], { required: true }),
      sel('wassel', 'Thumb duplication (Wassel)', ['Not applicable', 'I–II (distal phalanx)', 'III–IV (proximal phalanx — commonest)', 'V–VI (metacarpal)', 'VII (triphalangeal component)']),
      sel('dominant', 'Better-formed component to keep', ['Ulnar (usual)', 'Radial', 'Equal — combine (Bilhaut–Cloquet)', 'Not applicable']),
      sel('xray_p', 'Hand X-ray', ['Done', 'Not done', 'Not needed (nubbin)']),
    ],
    workup: ['Hand X-ray (level of duplication, joint shape)'],
    risks: [
      'Residual bump or painful neuroma at the excision site',
      'Joint instability where the collateral ligament is reconstructed',
      'Angulation of the kept digit (zig-zag deformity) as it grows',
      'Stiffness, nail deformity, further surgery',
    ],
    alternatives: ['Suture / clip ligation of a nubbin in the newborn (higher rate of residual bump and neuroma)', 'Observation'],
    dayChecks: ['Side and digit marked', 'K-wire and splint / cast available (thumb reconstruction)'],
    postop: [...limbDressing(), sel('kwire', 'K-wire', ['Not used', 'In place, pin site clean', 'Pin site infected / loose'], { redFlags: ['Pin site infected / loose'] })],
    followUp: [
      sel('alignment', 'Alignment of the kept digit', ['Straight', 'Mild angulation', 'Marked / zig-zag deformity'], { required: true, redFlags: ['Marked / zig-zag deformity'] }),
      sel('stability', 'Joint stability (thumb IP / MCP)', ['Stable', 'Unstable', 'Not applicable'], { redFlags: ['Unstable'] }),
      sel('bump', 'Residual bump / neuroma', ['None', 'Present']),
      ...childFunction(),
    ],
    flags: { postop_review: limbFlags },
    plan: {
      postop_review: [{ domain: 'Surgical / wound management', text: 'Thumb reconstruction: K-wire and above-elbow cast for 4–6 weeks; nubbin excision: simple dressing, review in 1–2 weeks' }],
      procedure_follow_up: [growthFollowUp],
    },
    references: [
      'Wassel HD. The results of surgery for polydactyly of the thumb. Clin Orthop 1969',
      'Oberg–Manske–Tonkin (OMT) classification (IFSSH)',
      'Watt AJ, Chung KC. Duplication. Hand Clin 2009',
    ],
  },
  {
    id: 'macrodactyly', label: 'Macrodactyly debulking / epiphysiodesis / ray amputation', group: HAND,
    keywords: ['macrodactyly', 'enlarged finger', 'gigantism', 'overgrowth', 'pros', 'pik3ca', 'lipofibromatous hamartoma', 'debulking', 'congenital', 'congenital hand'],
    preop: [
      ...paeds(['PIK3CA-related overgrowth (PROS)', 'Neurofibromatosis type 1', 'Vascular malformation (e.g. Klippel–Trenaunay)', 'Foot involvement']),
      sel('side', 'Side', SIDE, { required: true }),
      text('digits_m', 'Digits / nerve territory involved', { required: true, placeholder: 'e.g. right index and middle (median nerve territory)' }),
      sel('growth_pattern', 'Growth pattern', ['Static (grows in proportion)', 'Progressive (outgrowing the other digits)'], { required: true }),
      num('length_ratio', 'Length compared with the opposite digit', '%'),
      sel('stiff', 'Joint stiffness / angulation', ['None', 'Some', 'Marked']),
      sel('cts', 'Carpal tunnel symptoms / median nerve enlargement', ['No', 'Yes'], { redFlags: ['Yes'] }),
      sel('imaging', 'Imaging', ['X-ray done', 'X-ray and MRI done', 'Not done'], { required: true, redFlags: ['Not done'] }),
      sel('genetic', 'Genetic testing (PIK3CA) discussed', ['Done / sent', 'Discussed, not available', 'Not discussed']),
      sel('procedure_m', 'Planned', ['Debulking (one side of the digit at a time)', 'Epiphysiodesis (digit at adult length)', 'Shortening / osteotomy', 'Ray amputation', 'Carpal tunnel release']),
    ],
    workup: ['X-ray both hands', 'MRI (nerve and fat involvement)', 'Hb / group and save'],
    risks: [
      'Regrowth after debulking — further operations are usual',
      'Skin flap necrosis (debulking one side at a time, about 3 months apart, protects the blood supply)',
      'Numbness from digital nerve resection',
      'Stiffness of the digit',
      'Wound breakdown, infection',
      'Amputation may still be the best option later',
    ],
    alternatives: ['Observation (static, functional digit)', 'Ray amputation as the first operation (severe, progressive)'],
    dayChecks: ['Side and digit marked', 'Tourniquet and loupes', 'Plan for which side of the digit is debulked today'],
    postop: [...limbDressing(), sel('flap_edge', 'Skin edges', ['Healthy', 'Dusky / blistering'], { redFlags: ['Dusky / blistering'] })],
    followUp: [
      num('length_ratio_fu', 'Length compared with the opposite digit', '%'),
      sel('regrowth', 'Regrowth', ['None', 'Some', 'Marked — plan next stage'], { required: true }),
      sel('sens', 'Sensation of the digit', ['Normal', 'Reduced', 'Absent']),
      sel('rom', 'Movement', ['Good', 'Reduced', 'Stiff']),
      ...childFunction(),
    ],
    flags: {
      postop_review: [...limbFlags, { severity: 'urgent', text: 'Skin edges dusky after debulking — release tight dressing, inform surgeon', when: (a) => has(a, M, 'flap_edge', 'Dusky / blistering') }],
    },
    plan: {
      preop_review: [{ domain: 'Counselling, education and consent', text: 'Explain that macrodactyly usually needs several operations through growth and that regrowth is expected; agree the long-term plan (debulking, epiphysiodesis, or ray amputation)' }],
      procedure_follow_up: [
        { domain: 'Follow-up and safety-netting', text: 'Measure and photograph the digit at each visit; plan epiphysiodesis when it reaches the length of the same digit of the same-sex parent' },
        growthFollowUp,
      ],
    },
    references: [
      'Oberg–Manske–Tonkin (OMT) classification (IFSSH)',
      'Keppler-Noreuil KM et al. PIK3CA-related overgrowth spectrum (PROS): diagnostic and testing eligibility criteria. Am J Med Genet A 2015',
      'Flatt AE. The Care of Congenital Hand Anomalies — Macrodactyly',
      'Ezaki M. Macrodactyly. In: Green’s Operative Hand Surgery',
    ],
  },
  {
    id: 'constriction_ring', label: 'Constriction ring (amniotic band) release', group: HAND,
    keywords: ['constriction ring', 'constriction band', 'amniotic band', 'streeter', 'acrosyndactyly', 'z-plasty', 'congenital', 'congenital hand'],
    preop: [
      ...paeds(['Club foot', 'Cleft lip / palate', 'Acrosyndactyly']),
      text('rings', 'Site of ring(s)', { required: true, placeholder: 'e.g. left leg above the ankle; right ring finger' }),
      sel('patterson', 'Severity (Patterson)', ['1 — simple ring', '2 — ring with distal deformity / lymphoedema', '3 — ring with distal fusion (acrosyndactyly)', '4 — intrauterine amputation'], { required: true }),
      sel('distal', 'Distal circulation and swelling', ['Normal', 'Lymphoedema', 'Circulation threatened'], { required: true, redFlags: ['Circulation threatened'] }),
      sel('depth', 'Depth', ['Superficial', 'Deep (to fascia / bone)']),
      sel('staging', 'Release', ['Full circumference in one stage', 'Half circumference, second stage later']),
    ],
    workup: ['X-ray of the limb if acrosyndactyly or amputation'],
    risks: ['Recurrence of the groove', 'Compromised circulation distal to a deep ring', 'Persisting swelling / contour deformity', 'Visible zig-zag scar', 'More than one stage'],
    postop: [...limbDressing()],
    followUp: [
      sel('groove', 'Groove', ['Resolved', 'Residual dent', 'Recurrent band']),
      sel('oedema', 'Distal swelling', ['Resolved', 'Improving', 'Persisting']),
      ...childFunction(),
    ],
    flags: {
      preop_review: [{ severity: 'urgent', text: 'Circulation distal to the ring is threatened — urgent release, do not wait for a routine list', when: (a) => has(a, P, 'distal', 'Circulation threatened') }],
      postop_review: limbFlags,
    },
    plan: { procedure_follow_up: [growthFollowUp] },
    references: [
      'Patterson TJ. Congenital ring-constrictions. Br J Plast Surg 1961',
      'Light TR, Ogden JA. Congenital constriction band syndrome: pathophysiology and treatment. Yale J Biol Med 1993',
      'Oberg–Manske–Tonkin (OMT) classification (IFSSH)',
    ],
  },
  {
    id: 'trigger_thumb_child', label: 'Paediatric trigger thumb release', group: HAND,
    keywords: ['trigger thumb', 'paediatric trigger', 'pediatric trigger', 'notta', 'a1 pulley', 'congenital', 'congenital hand'],
    preop: [
      ...paeds([]),
      sel('side', 'Side', SIDE, { required: true }),
      sel('ip', 'Thumb IP joint', ['Clicks / triggers', 'Fixed in flexion'], { required: true }),
      sel('nodule', 'Notta nodule over the A1 pulley', ['Present', 'Absent']),
      num('duration_mo', 'Duration', 'months'),
      sel('splint_trial', 'Observation / splinting tried', ['Yes', 'No']),
    ],
    risks: ['Injury to the radial digital nerve (lies close to the A1 pulley)', 'Recurrence (uncommon)', 'Bowstringing (if the oblique pulley is cut)', 'Wound problems'],
    alternatives: ['Observation — some resolve spontaneously, especially if seen early', 'Extension splinting'],
    postop: [...limbDressing()],
    followUp: [
      sel('ip_fu', 'Thumb IP joint', ['Full extension, no triggering', 'Residual flexion', 'Triggering recurred'], { required: true, redFlags: ['Triggering recurred'] }),
      sel('sens_t', 'Sensation of the thumb (radial side)', ['Normal', 'Reduced'], { redFlags: ['Reduced'] }),
    ],
    flags: { postop_review: limbFlags },
    references: [
      'Baek GH et al. The natural history of pediatric trigger thumb. J Bone Joint Surg Am 2008',
      'Marek DJ et al. Surgical release of the pediatric trigger thumb. J Hand Surg Am 2011',
      'Oberg–Manske–Tonkin (OMT) classification (IFSSH)',
    ],
  },
  {
    id: 'radial_deficiency', label: 'Radial longitudinal deficiency / thumb hypoplasia (centralisation, pollicisation, opponensplasty)', group: HAND,
    keywords: ['radial club hand', 'radial dysplasia', 'radial deficiency', 'thumb hypoplasia', 'absent thumb', 'pollicisation', 'pollicization', 'centralisation', 'blauth', 'vacterl', 'tar', 'fanconi', 'holt-oram', 'congenital', 'congenital hand'],
    preop: [
      ...paeds(['VACTERL association', 'TAR (thrombocytopenia–absent radius)', 'Fanconi anaemia', 'Holt–Oram syndrome']),
      sel('side', 'Side', SIDE, { required: true }),
      sel('bayne', 'Radius (Bayne and Klug)', ['Not affected', '1 — short distal radius', '2 — hypoplastic radius', '3 — partial absence', '4 — total absence']),
      sel('blauth', 'Thumb (Blauth)', ['Normal', 'I — minor hypoplasia', 'II — narrow first web, thenar hypoplasia, unstable MCP', 'IIIA — plus extrinsic tendon anomalies, stable CMC', 'IIIB — unstable CMC (no stable base)', 'IV — floating thumb', 'V — absent thumb'], { required: true }),
      sel('elbow', 'Elbow flexion (enough to reach the mouth after centralisation)', ['Good', 'Limited'], { redFlags: ['Limited'] }),
      sel('echo', 'Echocardiogram (Holt–Oram, VACTERL)', ['Normal', 'Abnormal', 'Not done'], { required: true, redFlags: ['Abnormal', 'Not done'] }),
      sel('fbc', 'Full blood count (TAR: platelets)', ['Normal', 'Low platelets', 'Not done'], { required: true, redFlags: ['Low platelets', 'Not done'] }),
      sel('breakage', 'Chromosome breakage test (Fanconi anaemia)', ['Negative', 'Positive', 'Not available / not done'], { redFlags: ['Positive'] }),
      sel('renal_us', 'Renal ultrasound (VACTERL)', ['Normal', 'Abnormal', 'Not done']),
      sel('spine', 'Spine X-ray (VACTERL)', ['Normal', 'Abnormal', 'Not done']),
      sel('procedure_r', 'Planned', ['Soft-tissue distraction / stretching', 'Centralisation / radialisation', 'Opponensplasty and first-web widening', 'Pollicisation of the index finger', 'Other']),
    ],
    workup: ['Echocardiogram', 'Full blood count (platelets)', 'Chromosome breakage test where available (Fanconi anaemia)', 'Renal ultrasound and spine X-ray (VACTERL)', 'X-ray forearm and hand'],
    risks: [
      'Recurrence of wrist deviation after centralisation',
      'Growth disturbance of the ulna',
      'Stiffness',
      'Pollicisation: loss of the new thumb’s blood supply (rare), poor opposition, need for further tendon surgery',
      'Bleeding (especially with low platelets)',
    ],
    alternatives: ['Therapy and splinting only', 'Leave the hand as is if the child uses it well (e.g. side-to-side pinch)'],
    dayChecks: ['Platelets checked (TAR)', 'Echo reviewed by anaesthetist', 'Side marked'],
    postop: [
      ...limbDressing(),
      sel('new_thumb', 'Pollicised digit colour', ['Not applicable', 'Pink', 'Pale / dusky'], { redFlags: ['Pale / dusky'] }),
    ],
    followUp: [
      sel('wrist_align', 'Wrist alignment', ['Straight', 'Some radial deviation', 'Recurrent deformity'], { redFlags: ['Recurrent deformity'] }),
      sel('pinch', 'Pinch / grasp', ['Tip pinch and grasp', 'Side pinch only', 'Poor']),
      ...childFunction(),
    ],
    flags: {
      preop_review: [
        { severity: 'urgent', text: 'Low platelets — haematology review and platelet plan before surgery (TAR)', when: (a) => has(a, P, 'fbc', 'Low platelets') },
        { severity: 'urgent', text: 'Positive chromosome breakage — Fanconi anaemia: haematology before any surgery', when: (a) => has(a, P, 'breakage', 'Positive') },
        { severity: 'warning', text: 'Echocardiogram not done — needed before anaesthesia (cardiac anomalies are common with radial deficiency)', when: (a) => has(a, P, 'echo', 'Not done') },
      ],
      postop_review: [...limbFlags, { severity: 'urgent', text: 'Pollicised digit pale or dusky — release the dressing and inform the surgeon now', when: (a) => has(a, M, 'new_thumb', 'Pale / dusky') }],
    },
    plan: {
      preop_review: [{ domain: 'Investigations', text: 'Screen for associated conditions before surgery: echocardiogram, FBC, chromosome breakage test, renal ultrasound, spine X-ray', kind: 'investigation' }],
      procedure_follow_up: [{ domain: 'Rehabilitation and function', text: 'Hand therapy and night splinting to hold the correction; review yearly through growth' }],
    },
    references: [
      'Bayne LG, Klug MS. Long-term review of the surgical treatment of radial deficiencies. J Hand Surg Am 1987',
      'Blauth W 1967 classification, modified by Manske and McCarroll (1992)',
      'Oberg–Manske–Tonkin (OMT) classification (IFSSH)',
      'Goldfarb CA et al. Radial longitudinal deficiency: the incidence of associated medical and musculoskeletal conditions. J Hand Surg Am 2006',
    ],
  },

  // ── Head, ear, neck and skin ─────────────────────────────────────────────
  {
    id: 'cmn', label: 'Congenital melanocytic naevus excision (serial excision / tissue expansion)', group: HEAD,
    keywords: ['congenital naevus', 'congenital nevus', 'giant naevus', 'cmn', 'bathing trunk', 'tissue expansion', 'serial excision', 'congenital', 'birthmark'],
    preop: [
      ...paeds([]),
      text('site_cmn', 'Site', { required: true }),
      sel('size', 'Projected adult size (largest diameter)', ['Small (< 1.5 cm)', 'Medium (1.5–20 cm)', 'Large (20–40 cm)', 'Giant (> 40 cm)'], { required: true }),
      sel('satellites', 'Satellite naevi', ['None', '1–20', '> 20'], { required: true }),
      sel('mri', 'MRI brain and spine (neurocutaneous melanosis screening)', ['Normal', 'Abnormal — neurology / neurosurgery', 'Not done'], { redFlags: ['Abnormal — neurology / neurosurgery'] }),
      sel('change', 'Nodule, ulceration or rapid change in the naevus', ['No', 'Yes — biopsy first'], { required: true, redFlags: ['Yes — biopsy first'] }),
      sel('method', 'Planned', ['Single-stage excision', 'Serial excision', 'Tissue expansion (stage 1: insert expander)', 'Expander removal and flap advancement', 'Excision and skin graft']),
    ],
    workup: ['MRI brain and spine when indicated (multiple satellites / large naevus)', 'Photographs'],
    risks: [
      'Scar (often stretched), visible for life',
      'Removing the naevus does not remove all melanoma risk',
      'Incomplete removal / residual pigment',
      'Tissue expander: infection, exposure, deflation, needing removal',
      'Several operations',
    ],
    alternatives: ['Observation with photographs and self-examination', 'Partial excision of the most visible or nodular part'],
    dayChecks: ['Markings and photographs', 'Expander and fill port (if expansion)'],
    postop: [
      sel('wound_c', 'Wound / flap', ['Healthy', 'Tension / dusky edge', 'Haematoma'], { required: true, redFlags: ['Tension / dusky edge', 'Haematoma'] }),
      sel('expander', 'Expander site', ['Not applicable', 'Satisfactory', 'Thin / red skin over the expander', 'Exposed'], { redFlags: ['Thin / red skin over the expander', 'Exposed'] }),
    ],
    followUp: [
      sel('scar_c', 'Scar', ['Fine', 'Stretched', 'Hypertrophic']),
      sel('residual', 'Residual naevus', ['None', 'Residual — next stage planned', 'Not applicable']),
      sel('histo', 'Histology', ['Benign congenital naevus', 'Atypical / proliferative nodule — MDT', 'Melanoma — MDT', 'Awaited'], { required: true, redFlags: ['Atypical / proliferative nodule — MDT', 'Melanoma — MDT'] }),
    ],
    flags: {
      preop_review: [
        { severity: 'warning', text: 'More than 20 satellite naevi or a large / giant naevus — MRI brain and spine for neurocutaneous melanosis', when: (a) => has(a, P, 'satellites', '> 20') || ['Large (20–40 cm)', 'Giant (> 40 cm)'].includes(String(a?.[P]?.size || '')) },
        { severity: 'urgent', text: 'Nodule or change in the naevus — biopsy before any planned reconstruction', when: (a) => has(a, P, 'change', 'Yes — biopsy first') },
      ],
    },
    plan: {
      procedure_follow_up: [{ domain: 'Follow-up and safety-netting', text: 'Teach parents to examine the naevus and scars monthly; return early for a new lump, ulcer or bleeding; long-term skin and neurological follow-up for large naevi' }],
    },
    references: [
      'Krengel S et al. New recommendations for the categorization of cutaneous features of congenital melanocytic nevi. J Am Acad Dermatol 2013',
      'Waelchli R et al. Classification of neurological abnormalities in children with congenital melanocytic naevus syndrome identifies MRI as the best predictor of clinical outcome. Br J Dermatol 2015',
      'Kinsler VA et al. Melanoma in congenital melanocytic naevi. Br J Dermatol 2017',
      'Arneja JS, Gosain AK. Giant congenital melanocytic nevi. Plast Reconstr Surg 2009',
    ],
  },
  {
    id: 'vascular_anomaly', label: 'Vascular anomaly surgery (haemangioma, venous / lymphatic / arteriovenous malformation)', group: HEAD,
    keywords: ['haemangioma', 'hemangioma', 'vascular malformation', 'venous malformation', 'lymphatic malformation', 'cystic hygroma', 'avm', 'arteriovenous', 'port wine', 'issva', 'sclerotherapy', 'congenital', 'birthmark'],
    preop: [
      ...paeds(['PHACE features', 'Multiple cutaneous haemangiomas (≥ 5)', 'Overgrowth syndrome']),
      sel('issva', 'Diagnosis (ISSVA)', ['Infantile haemangioma', 'Congenital haemangioma (RICH / NICH / PICH)', 'Venous malformation', 'Lymphatic malformation', 'Arteriovenous malformation', 'Capillary malformation', 'Combined / uncertain — MDT'], { required: true }),
      text('site_va', 'Site and size', { required: true }),
      multi('complications_va', 'Problems', ['None', 'Ulceration', 'Bleeding', 'Infection', 'Obstructs vision', 'Airway / feeding involvement', 'Pain', 'Disfigurement / mass effect', 'High-output cardiac failure'], { required: true, redFlags: ['Obstructs vision', 'Airway / feeding involvement', 'High-output cardiac failure', 'Bleeding'] }),
      sel('imaging_va', 'Imaging', ['Doppler ultrasound', 'MRI', 'Angiography (AVM)', 'Not done'], { required: true, redFlags: ['Not done'] }),
      sel('propranolol', 'Propranolol (infantile haemangioma)', ['Not applicable', 'Given — residual tissue remains', 'Not tried', 'Contraindicated']),
      sel('coag', 'Coagulation (venous malformation: D-dimer, fibrinogen)', ['Not applicable', 'Normal', 'Raised D-dimer / low fibrinogen'], { redFlags: ['Raised D-dimer / low fibrinogen'] }),
      sel('procedure_va', 'Planned', ['Excision of residual fibrofatty tissue', 'Excision of ulcerated / bleeding lesion', 'Sclerotherapy', 'Laser', 'Debulking', 'Embolisation and excision (AVM)']),
      sel('mdt', 'Discussed at vascular anomalies MDT', ['Yes', 'No']),
    ],
    workup: ['Doppler ultrasound ± MRI', 'FBC, coagulation, D-dimer and fibrinogen (venous malformation)', 'Group and save / cross-match (blood loss can be large)'],
    risks: [
      'Bleeding (can be heavy, especially arteriovenous malformations)',
      'Recurrence or regrowth (malformations are rarely cured by surgery)',
      'Injury to nearby nerves (e.g. facial nerve) or structures',
      'Visible scar, contour deformity',
      'Swelling, skin necrosis or ulceration after sclerotherapy',
      'Clotting problems (venous malformation)',
    ],
    alternatives: ['Propranolol / observation (infantile haemangioma)', 'Sclerotherapy or laser alone', 'Compression garments (venous malformation)'],
    dayChecks: ['Blood products available', 'LMWH plan agreed with haematology if coagulopathy'],
    postop: [
      sel('bleed_va', 'Bleeding / haematoma', ['None', 'Oozing', 'Active bleeding / expanding swelling'], { required: true, redFlags: ['Active bleeding / expanding swelling'] }),
      sel('airway_va', 'Airway (head and neck lesions)', ['Not applicable', 'Normal', 'Noisy / compromised'], { redFlags: ['Noisy / compromised'] }),
      sel('nerve_va', 'Nerve function near the site (e.g. facial nerve)', ['Normal', 'Weakness', 'Not applicable'], { redFlags: ['Weakness'] }),
    ],
    followUp: [
      sel('residual_va', 'Residual / recurrent lesion', ['None', 'Residual', 'Recurrence'], { required: true }),
      sel('function_va', 'Function / appearance', ['Improved', 'Unchanged', 'Worse']),
      sel('histo_va', 'Histology', ['Confirms diagnosis', 'Different from expected — MDT', 'Awaited', 'Not sent']),
    ],
    flags: {
      preop_review: [
        { severity: 'urgent', text: 'Airway, vision or cardiac involvement — urgent vascular anomalies MDT before elective surgery', when: (a) => ['Obstructs vision', 'Airway / feeding involvement', 'High-output cardiac failure'].some((x) => has(a, P, 'complications_va', x)) },
        { severity: 'warning', text: 'Venous malformation with raised D-dimer / low fibrinogen — haematology review and LMWH before surgery or sclerotherapy (bleeding and clotting risk)', when: (a) => has(a, P, 'coag', 'Raised D-dimer / low fibrinogen') },
        { severity: 'warning', text: 'Five or more cutaneous haemangiomas — liver ultrasound; segmental facial haemangioma — screen for PHACE (echo, MRI/MRA, eye examination)', when: (a) => has(a, P, 'assoc', 'Multiple cutaneous haemangiomas (≥ 5)') || has(a, P, 'assoc', 'PHACE features') },
      ],
      postop_review: [{ severity: 'urgent', text: 'Expanding swelling or airway noise after surgery — senior review now', when: (a) => has(a, M, 'bleed_va', 'Active bleeding / expanding swelling') || has(a, M, 'airway_va', 'Noisy / compromised') }],
    },
    plan: {
      preop_review: [{ domain: 'Surgical / wound management', text: 'Confirm the diagnosis and plan at the vascular anomalies MDT; most infantile haemangiomas are treated with propranolol first, and surgery is for residual tissue, ulceration or obstruction' }],
    },
    references: [
      'ISSVA classification for vascular anomalies (International Society for the Study of Vascular Anomalies, 2018)',
      'Krowchuk DP et al. Clinical practice guideline for the management of infantile hemangiomas. Pediatrics 2019 (AAP)',
      'Dompmartin A et al. Association of localized intravascular coagulopathy with venous malformations. Arch Dermatol 2008',
    ],
  },
  {
    id: 'microtia', label: 'Microtia ear reconstruction (costal cartilage, staged)', group: HEAD,
    keywords: ['microtia', 'anotia', 'ear reconstruction', 'auricular reconstruction', 'brent', 'nagata', 'rib cartilage', 'costal cartilage', 'congenital', 'ear'],
    preop: [
      ...paeds(['Hemifacial microsomia / craniofacial microsomia', 'Goldenhar spectrum', 'Treacher Collins']),
      sel('side', 'Side', SIDE, { required: true }),
      sel('grade', 'Grade', ['I — small ear, structures present', 'II — partial ear (rudimentary helix)', 'III — peanut-shaped remnant (classic microtia)', 'Anotia'], { required: true }),
      sel('hearing', 'Hearing assessment', ['Normal contralateral hearing', 'Bilateral loss — hearing aid / bone conduction', 'Not done'], { required: true, redFlags: ['Not done'] }),
      sel('chest', 'Rib cartilage adequate (age ≈ 8–10 years / chest size)', ['Yes', 'Not yet'], { redFlags: ['Not yet'] }),
      sel('stage', 'Stage', ['Stage 1 — cartilage framework', 'Stage 2 — ear elevation / lobule transposition', 'Other revision']),
      sel('atresia', 'Atresia repair planned with ENT', ['Not planned', 'Yes — coordinate order of surgery']),
    ],
    workup: ['Audiology', 'CT temporal bones if atresia surgery considered (ENT)', 'Renal ultrasound if other anomalies'],
    risks: [
      'Pneumothorax during rib harvest',
      'Chest wall scar and deformity',
      'Framework exposure, infection or resorption',
      'Skin flap necrosis',
      'Ear shape differs from the other side; further stages and revisions',
    ],
    alternatives: ['Prosthetic ear (bone-anchored)', 'Porous polyethylene framework', 'No reconstruction'],
    dayChecks: ['Template of the normal ear', 'Side marked', 'Chest X-ray capability post-op'],
    postop: [
      sel('ear_colour', 'Ear skin colour', ['Pink, healthy', 'Pale / dusky / blistered'], { required: true, redFlags: ['Pale / dusky / blistered'] }),
      sel('suction', 'Suction drain holding vacuum', ['Yes', 'Lost vacuum', 'Not applicable'], { redFlags: ['Lost vacuum'] }),
      sel('breathing', 'Breathing / chest (donor side)', ['Normal', 'Short of breath / reduced air entry'], { required: true, redFlags: ['Short of breath / reduced air entry'] }),
    ],
    followUp: [
      sel('framework', 'Framework', ['Well defined', 'Some loss of definition', 'Exposed / infected'], { required: true, redFlags: ['Exposed / infected'] }),
      sel('symmetry', 'Size and position compared with the other ear', ['Good', 'Acceptable', 'Poor']),
      sel('chest_fu', 'Chest donor site', ['Healed', 'Contour deformity', 'Problem']),
    ],
    flags: {
      postop_review: [
        { severity: 'urgent', text: 'Reduced air entry or breathlessness after rib harvest — chest X-ray for pneumothorax', when: (a) => has(a, M, 'breathing', 'Short of breath / reduced air entry') },
        { severity: 'urgent', text: 'Ear skin pale or dusky — check the dressing and drain, inform the surgeon', when: (a) => has(a, M, 'ear_colour', 'Pale / dusky / blistered') },
      ],
    },
    references: [
      'Brent B. Microtia repair with rib cartilage grafts: a review of personal experience with 1000 cases. Clin Plast Surg 2002',
      'Nagata S. A new method of total reconstruction of the auricle for microtia. Plast Reconstr Surg 1993',
      'Marx H 1926 classification (modified)',
    ],
  },
  {
    id: 'otoplasty', label: 'Otoplasty (prominent ears)', group: HEAD,
    keywords: ['otoplasty', 'prominent ears', 'bat ears', 'pinnaplasty', 'ear pinning', 'congenital', 'ear'],
    preop: [
      num('age_y', 'Age', 'years', { required: true, hint: 'Usually from about 5–6 years, when the ear is near adult size and the child can take part in the decision' }),
      sel('consent_by', 'Consent given by', ['Parent', 'Legal guardian', 'Patient (adult / competent young person)'], { required: true }),
      sel('child_wants', 'The child wants the operation (not only the parents)', ['Yes', 'Unsure', 'No'], { redFlags: ['No'] }),
      sel('side', 'Side', SIDE, { required: true }),
      multi('cause', 'Anatomy', ['Unfolded antihelix', 'Deep conchal bowl', 'Prominent lobule'], { required: true }),
      sel('bleeding_hx', 'Bleeding tendency', ['No', 'Yes'], { redFlags: ['Yes'] }),
    ],
    risks: ['Haematoma (pain on one side — urgent)', 'Infection / chondritis', 'Recurrence of prominence', 'Asymmetry, over-correction', 'Suture extrusion or granuloma', 'Keloid or hypertrophic scar behind the ear'],
    alternatives: ['Ear moulding (newborn, first weeks of life)', 'No surgery'],
    postop: [
      sel('pain_ear', 'Pain', ['Controlled', 'Severe or one-sided pain'], { required: true, redFlags: ['Severe or one-sided pain'] }),
      sel('headband', 'Head bandage', ['In place', 'Slipped / too tight'], { redFlags: ['Slipped / too tight'] }),
    ],
    followUp: [
      sel('result', 'Result', ['Good, symmetrical', 'Minor asymmetry', 'Recurrence', 'Over-corrected']),
      sel('scar_o', 'Scar behind the ear', ['Fine', 'Hypertrophic / keloid'], { redFlags: ['Hypertrophic / keloid'] }),
    ],
    flags: { postop_review: [{ severity: 'urgent', text: 'Severe or one-sided ear pain after otoplasty — remove the bandage and check for haematoma now', when: (a) => has(a, M, 'pain_ear', 'Severe or one-sided pain') }] },
    plan: { postop_review: [{ domain: 'Follow-up and safety-netting', text: 'Head bandage 1 week, then a headband at night for about 6 weeks; return the same day for severe or one-sided pain' }] },
    references: [
      'Mustardé JC. The correction of prominent ears using simple mattress sutures. Br J Plast Surg 1963',
      'Furnas DW. Correction of prominent ears by conchamastoid sutures. Plast Reconstr Surg 1968',
      'BAPRAS — Patient information: prominent ear correction (otoplasty)',
    ],
  },
  {
    id: 'congenital_sinus_cyst', label: 'Excision of congenital sinus or cyst (preauricular, branchial cleft, dermoid)', group: HEAD,
    keywords: ['preauricular sinus', 'pre-auricular', 'branchial', 'branchial cleft', 'branchial cyst', 'branchial sinus', 'dermoid', 'external angular dermoid', 'nasal dermoid', 'congenital', 'ear pit'],
    preop: [
      ...paeds(['Branchio-oto-renal features (ear pits, neck sinuses, hearing loss)']),
      sel('lesion', 'Lesion', ['Preauricular sinus', 'Branchial cleft cyst / sinus / fistula', 'External angular dermoid', 'Midline nasal dermoid', 'Other dermoid'], { required: true }),
      sel('side', 'Side', ['Left', 'Right', 'Bilateral', 'Midline']),
      sel('infection', 'Infection', ['Never infected', 'Previously infected, now quiet', 'Currently infected — treat first, operate when quiet'], { required: true, redFlags: ['Currently infected — treat first, operate when quiet'] }),
      sel('imaging_c', 'Imaging', ['Not needed', 'Ultrasound', 'MRI (midline nasal dermoid: intracranial extension)', 'Not done'], { redFlags: ['Not done'] }),
      sel('hearing_c', 'Hearing / renal ultrasound (if branchio-oto-renal features)', ['Not applicable', 'Done', 'Not done']),
    ],
    workup: ['MRI before excising a midline nasal dermoid (intracranial extension)'],
    risks: ['Recurrence if the tract is not removed completely', 'Wound infection', 'Facial nerve injury (first branchial cleft anomalies near the parotid)', 'Visible scar', 'Further surgery'],
    alternatives: ['Observation (never-infected preauricular pit)'],
    postop: [
      sel('wound_s', 'Wound', ['Clean', 'Discharge / collection'], { redFlags: ['Discharge / collection'] }),
      sel('facial_n', 'Facial movement', ['Normal', 'Weakness', 'Not applicable'], { redFlags: ['Weakness'] }),
    ],
    followUp: [
      sel('recurrence_s', 'Recurrence / discharge', ['None', 'Recurrent discharge'], { required: true, redFlags: ['Recurrent discharge'] }),
      sel('histo_s', 'Histology', ['As expected', 'Unexpected — review', 'Awaited']),
    ],
    flags: {
      preop_review: [
        { severity: 'warning', text: 'Midline nasal dermoid — MRI for intracranial extension before excision', when: (a) => has(a, P, 'lesion', 'Midline nasal dermoid') && !has(a, P, 'imaging_c', 'MRI (midline nasal dermoid: intracranial extension)') },
        { severity: 'warning', text: 'Currently infected — treat the infection and operate when it is quiet (lower recurrence)', when: (a) => has(a, P, 'infection', 'Currently infected — treat first, operate when quiet') },
      ],
    },
    references: [
      'Smith RJH. Branchiootorenal spectrum disorder. GeneReviews (NCBI)',
      'Acierno SP, Waldhausen JHT. Congenital cervical cysts, sinuses and fistulae. Otolaryngol Clin North Am 2007',
      'Hanikeri M et al. The management of midline transcranial nasal dermoid sinus cysts. Br J Plast Surg 2005',
    ],
  },
];

