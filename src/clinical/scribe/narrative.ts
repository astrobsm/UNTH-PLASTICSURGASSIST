/**
 * Reading the clinician's own words: which complaints are present (and which
 * were explicitly denied), and which signs need acting on now.
 *
 * Complaints are matched against the clerking catalogue's own labels and
 * synonyms — the same vocabulary the structured clerking uses — so nothing
 * here is a second, drifting symptom dictionary. The sign patterns below are
 * the small set of bedside findings that change what must happen in the next
 * hour; they are the scribe's own, and each says what to do.
 */
import { COMPLAINTS, normaliseTerm } from '../clerking/complaints';
import type { ScribeSign, ScribeSymptom, Urgency } from './types';

/** Words that deny what follows, within the same clause. */
const NEGATORS = ['no', 'not', 'denies', 'denied', 'without', 'nil', 'negative for', 'absence of', 'free of', 'never'];

/** Split into clauses: a negation does not reach past a full stop, semicolon or "but". */
export function clauses(text: string): string[] {
  return text
    .split(/[.;\n]|\bbut\b|\bhowever\b|\bthough\b/i)
    .map((c) => normaliseTerm(c))
    .filter(Boolean);
}

function hasPhrase(clause: string, phrase: string): number {
  if (!phrase) return -1;
  const re = new RegExp(`(^| )${phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}( |$)`);
  const m = re.exec(clause);
  return m ? m.index + (m[1] ? 1 : 0) : -1;
}

/** Negated when a negator sits before the phrase in the same clause, within six words. */
export function isNegated(clause: string, at: number): boolean {
  const before = clause.slice(0, at).trim().split(' ').slice(-6).join(' ');
  return NEGATORS.some((n) => hasPhrase(before, n) >= 0);
}

const MIN_TERM = 3;

/** Complaints named in the narrative, present or explicitly denied. */
export function matchComplaints(text: string): Array<ScribeSymptom & { complaintId: string }> {
  const out = new Map<string, ScribeSymptom & { complaintId: string }>();
  for (const clause of clauses(text)) {
    for (const c of COMPLAINTS) {
      for (const term of [c.label, ...(c.synonyms || [])]) {
        const t = normaliseTerm(term.replace(/\(.*?\)/g, ''));
        if (t.length < MIN_TERM) continue;
        const at = hasPhrase(clause, t);
        if (at < 0) continue;
        const present = !isNegated(clause, at);
        const prev = out.get(c.id);
        // A complaint named as present anywhere wins over a denial elsewhere.
        if (!prev || (present && !prev.present)) out.set(c.id, { complaintId: c.id, label: c.label, present, matched: term });
        break;
      }
    }
  }
  return [...out.values()];
}

export interface SignPattern {
  sign: string;
  phrases: string[];
  interpretation: string;
  urgency: Urgency;
  action: string;
  /** Diagnoses this sign supports: matched against the differential by pattern, added if absent. */
  suggests: Array<{ label: string; match: RegExp }>;
}

const NSTI = { label: 'Necrotising soft-tissue infection (necrotising fasciitis)', match: /necrotising|gas gangrene/i };
const SEPSIS = { label: 'Sepsis', match: /sepsis/i };

/**
 * Bedside signs that change what happens in the next hour. Ordered by how much
 * harm a delay does.
 */
export const SIGN_PATTERNS: SignPattern[] = [
  {
    sign: 'Crepitus / gas in the tissues',
    phrases: ['crepitus', 'crepitations in the skin', 'subcutaneous emphysema', 'gas in the tissue', 'gas in tissues'],
    interpretation: 'Gas-forming necrotising soft-tissue infection (gas gangrene, necrotising fasciitis) until proven otherwise.',
    urgency: 'emergency',
    action: 'Immediate senior surgical review for exploration and debridement; blood cultures; broad-spectrum IV antibiotics with anaerobic cover; resuscitate.',
    suggests: [NSTI, { label: 'Gas gangrene (clostridial myonecrosis)', match: /gas gangrene|myonecrosis/i }],
  },
  {
    sign: 'Pain out of proportion to the visible signs',
    phrases: ['pain out of proportion', 'severe pain out of proportion', 'disproportionate pain', 'pain beyond the redness'],
    interpretation: 'The earliest sign of necrotising fasciitis, and of compartment syndrome in a limb.',
    urgency: 'emergency',
    action: 'Senior surgical review now; measure compartment tension in a limb; LRINEC bloods (FBC, U&E, CRP, glucose, sodium); do not wait for skin changes.',
    suggests: [NSTI, { label: 'Compartment syndrome', match: /compartment/i }],
  },
  {
    sign: 'Bullae, dusky or necrotic skin',
    phrases: ['bullae', 'haemorrhagic bullae', 'hemorrhagic bullae', 'dusky skin', 'violaceous', 'skin necrosis', 'blistering skin', 'grey skin'],
    interpretation: 'Skin ischaemia over a deep infection — a late sign of necrotising soft-tissue infection.',
    urgency: 'emergency',
    action: 'Emergency debridement decision by a senior surgeon; IV antibiotics and resuscitation without delay.',
    suggests: [NSTI],
  },
  {
    sign: 'Rapidly spreading redness',
    phrases: ['rapidly spreading', 'spreading redness', 'spreading erythema', 'ascending cellulitis', 'advancing erythema', 'spreading fast'],
    interpretation: 'Progressive soft-tissue infection; spread over hours raises necrotising infection above simple cellulitis.',
    urgency: 'urgent',
    action: 'Mark and time the margin; IV antibiotics; review within the hour, and escalate to theatre if it advances despite treatment.',
    suggests: [NSTI, { label: 'Cellulitis', match: /cellulitis/i }],
  },
  {
    sign: 'Airway burn signs',
    phrases: ['singed nasal hair', 'singed nasal hairs', 'soot in the mouth', 'carbonaceous sputum', 'hoarse voice', 'hoarseness', 'stridor', 'facial burns'],
    interpretation: 'Inhalation injury: airway oedema can close the airway within hours.',
    urgency: 'emergency',
    action: 'Anaesthetic review now for early intubation; high-flow oxygen; carboxyhaemoglobin if available; do not transfer without a secured airway.',
    suggests: [{ label: 'Inhalation injury', match: /inhalation/i }],
  },
  {
    sign: 'Compartment / limb ischaemia signs',
    phrases: ['pain on passive stretch', 'tense compartment', 'tense compartments', 'pulseless limb', 'pulseless', 'cold pale limb', 'cold pulseless', 'circumferential burn', 'circumferential eschar'],
    interpretation: 'Compartment syndrome or critical limb ischaemia: muscle dies within 4–6 hours.',
    urgency: 'emergency',
    action: 'Release constricting dressings; escharotomy or fasciotomy decision by a senior surgeon now; Doppler pulses; hourly limb checks.',
    suggests: [{ label: 'Compartment syndrome', match: /compartment/i }, { label: 'Acute limb ischaemia', match: /limb ischaemia|ischaemic limb/i }],
  },
  {
    sign: 'Flap or replant compromise',
    phrases: ['flap congested', 'congested flap', 'flap dusky', 'dusky flap', 'pale flap', 'cold flap', 'flap is cold', 'flap blue', 'flap swollen', 'flap compromise', 'replant congested', 'replant pale'],
    interpretation: 'Arterial (pale, cool, slow refill) or venous (congested, blue, brisk refill) compromise; salvage depends on hours.',
    urgency: 'emergency',
    action: 'Senior plastic surgeon now; release tight dressings or sutures; position; return to theatre for exploration if not improving immediately.',
    suggests: [{ label: 'Flap compromise (arterial or venous)', match: /flap/i }],
  },
  {
    sign: 'Active bleeding / expanding haematoma',
    phrases: ['active bleeding', 'soaking dressing', 'soaked dressing', 'expanding haematoma', 'expanding hematoma', 'bleeding through', 'neck haematoma'],
    interpretation: 'Ongoing haemorrhage; an expanding neck haematoma threatens the airway.',
    urgency: 'emergency',
    action: 'Direct pressure; large-bore access, FBC, group and crossmatch, clotting; senior review; theatre if not controlled.',
    suggests: [{ label: 'Haemorrhage / expanding haematoma', match: /haemorrhag|haematoma|bleed/i }],
  },
  {
    sign: 'Altered consciousness',
    phrases: ['confused', 'confusion', 'drowsy', 'drowsiness', 'disoriented', 'agitated', 'unresponsive', 'reduced level of consciousness', 'new confusion'],
    interpretation: 'New confusion is a red flag for sepsis, hypoxia, hypoglycaemia, hyponatraemia or intracranial pathology.',
    urgency: 'urgent',
    action: 'Check capillary glucose and SpO₂ now; full NEWS2; sepsis screen; review sedating medicines.',
    suggests: [SEPSIS],
  },
  {
    sign: 'Chest pain or breathlessness',
    phrases: ['chest pain', 'shortness of breath', 'breathless', 'breathlessness', 'difficulty breathing', 'dyspnoea', 'dyspnea', 'pleuritic pain'],
    interpretation: 'Pulmonary embolism, acute coronary syndrome, pneumonia or fluid overload — all common after surgery and in immobile patients.',
    urgency: 'urgent',
    action: 'ECG, SpO₂, chest examination; consider Wells score and CTPA/D-dimer; troponin if cardiac.',
    suggests: [{ label: 'Pulmonary embolism', match: /pulmonary embol/i }],
  },
  {
    sign: 'Reduced urine output',
    phrases: ['reduced urine output', 'oliguria', 'oliguric', 'anuria', 'anuric', 'not passing urine', 'poor urine output', 'cola coloured urine', 'coca cola urine'],
    interpretation: 'Hypovolaemia or acute kidney injury; cola-coloured urine after burns or crush suggests myoglobinuria.',
    urgency: 'urgent',
    action: 'Hourly urine output; fluid assessment; U&E and creatinine; CK if crush or electrical injury; bladder scan.',
    suggests: [{ label: 'Acute kidney injury', match: /kidney injury|\baki\b/i }],
  },
  {
    sign: 'Rigors',
    phrases: ['rigors', 'rigor', 'shaking chills', 'chills and shivering'],
    interpretation: 'Bacteraemia — a source (wound, line, urine, chest) must be found.',
    urgency: 'urgent',
    action: 'Blood cultures before antibiotics; sepsis screen; inspect wounds and lines.',
    suggests: [SEPSIS],
  },
  {
    sign: 'Calf pain or swelling',
    phrases: ['calf pain', 'calf swelling', 'swollen calf', 'calf tenderness'],
    interpretation: 'Deep-vein thrombosis, especially after surgery, burns or immobility.',
    urgency: 'urgent',
    action: 'Wells score; compression Doppler ultrasound; check thromboprophylaxis.',
    suggests: [{ label: 'Deep vein thrombosis', match: /deep vein|\bdvt\b/i }],
  },
  {
    sign: 'Lockjaw / muscle spasm',
    phrases: ['trismus', 'lockjaw', 'risus sardonicus', 'opisthotonus', 'neck stiffness'],
    interpretation: 'Tetanus (especially with a contaminated wound and no booster), or meningism.',
    urgency: 'emergency',
    action: 'Senior review; human tetanus immunoglobulin, wound debridement, metronidazole; quiet room; airway plan.',
    suggests: [{ label: 'Tetanus', match: /tetanus/i }],
  },
  {
    sign: 'Purulent or foul-smelling wound',
    phrases: ['pus', 'purulent', 'foul smell', 'foul smelling', 'offensive smell', 'malodorous', 'smelling wound', 'discharging pus'],
    interpretation: 'Established wound infection; foul smell suggests anaerobes or necrotic tissue.',
    urgency: 'soon',
    action: 'Wound swab (or tissue culture after debridement); debride slough; review antibiotics against culture.',
    suggests: [{ label: 'Wound infection', match: /wound infection|infected wound|surgical site infection/i }],
  },
  {
    sign: 'Wound breakdown',
    phrases: ['wound dehiscence', 'dehisced', 'wound gaping', 'burst abdomen', 'stitches came out', 'wound opened'],
    interpretation: 'Dehiscence — infection, tension, haematoma or poor healing; a burst abdomen is a surgical emergency.',
    urgency: 'urgent',
    action: 'Cover with moist sterile dressing; senior review; look for infection and collection; nutrition and glucose review.',
    suggests: [{ label: 'Wound dehiscence', match: /dehiscence/i }],
  },
];

/** Signs named (and not denied) in the narrative, most dangerous first. */
export function matchSigns(text: string): ScribeSign[] {
  const found: ScribeSign[] = [];
  const cls = clauses(text);
  for (const p of SIGN_PATTERNS) {
    let hit = false;
    for (const clause of cls) {
      for (const phrase of p.phrases) {
        const at = hasPhrase(clause, normaliseTerm(phrase));
        if (at >= 0 && !isNegated(clause, at)) { hit = true; break; }
      }
      if (hit) break;
    }
    if (hit) found.push({ sign: p.sign, interpretation: p.interpretation, urgency: p.urgency, action: p.action });
  }
  const rank: Record<Urgency, number> = { emergency: 3, urgent: 2, soon: 1, routine: 0 };
  return found.sort((a, b) => rank[b.urgency] - rank[a.urgency]);
}
