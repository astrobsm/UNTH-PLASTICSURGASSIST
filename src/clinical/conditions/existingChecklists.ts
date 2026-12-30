/**
 * Differentials and treatment checklists for the first five condition reviews
 * (diabetic foot, pressure injury, tendons, hand infection), added 28 Dec 2026
 * when the owner asked that every review leave no diagnosis or treatment
 * missed. Drafted from the same guidelines as each review (IWGDF/IDSA 2023,
 * EPUAP/NPIAP 2019, BSSH, BOAST) — content confirmed by the owner 30 Dec 2026.
 */
import { has } from '../templates/common';
import type { BundleItem, Differential } from './types';
import { refer, UNIT } from './referralUnits';

type Extra = { differentials: Differential[]; bundle: BundleItem[] };

const marjolin: Differential = { id: 'marjolin', label: 'Malignant change (Marjolin ulcer / SCC)', clue: 'long-standing wound, raised or rolled edge, contact bleeding, exuberant tissue, growth despite care', test: 'Edge biopsy (wedge, at the edge)' };
const pyoderma: Differential = { id: 'pyoderma', label: 'Pyoderma gangrenosum', clue: 'violaceous undermined edge, very painful, worse after debridement (pathergy), inflammatory bowel or joint disease', test: 'Clinical criteria; biopsy of the edge to exclude infection and malignancy — do not debride aggressively' };
const tetanus: BundleItem = { id: 'tetanus', label: 'Tetanus status checked; toxoid ± immunoglobulin given', why: 'open wound' };
const photo: BundleItem = { id: 'photo', label: 'Wound photographed and measured (baseline for healing)', why: 'tracks the trajectory' };

export const EXISTING_CHECKLISTS: Record<string, Extra> = {
  dfu: {
    differentials: [
      { id: 'nsti', label: 'Necrotising soft-tissue infection', clue: 'pain out of proportion, crepitus, rapidly spreading erythema or necrosis, systemic toxicity', test: 'Urgent surgical exploration (finger test); LRINEC supports but never excludes', mustExclude: true },
      { id: 'charcot', label: 'Active Charcot neuro-osteoarthropathy', clue: 'warm, swollen, red foot in a neuropathic patient, often with intact skin; temperature > 2 °C above the other foot', test: 'Foot X-ray, then MRI if X-ray normal; total-contact cast until settled' },
      { id: 'osteo', label: 'Osteomyelitis', clue: 'probe-to-bone positive, sausage toe, ulcer over bone > 2 weeks, raised ESR', test: 'Probe-to-bone, X-ray (repeat at 2–3 weeks), MRI; bone biopsy for culture' },
      { referrals: refer(UNIT.vascular), id: 'cli', label: 'Chronic limb-threatening ischaemia', clue: 'absent pulses, rest pain, pallor on elevation, ABPI < 0.5 or non-compressible vessels', test: 'ABPI and toe pressures / TcPO2, arterial duplex; vascular referral', mustExclude: true },
      { id: 'gout', label: 'Gout or pseudogout mimicking infection', clue: 'acute hot red joint (1st MTP), previous attacks, raised urate', test: 'Joint aspiration for crystals; serum urate' },
      marjolin,
    ],
    bundle: [
      { id: 'offload', label: 'Off-loading started (total-contact cast, removable walker or therapeutic shoe)', why: 'IWGDF 2023 — the ulcer will not heal on load' },
      { id: 'pulses', label: 'Foot pulses and ABPI / toe pressure documented', why: 'ischaemia changes every decision' },
      { id: 'other_foot', label: 'The other foot examined (ulcer, neuropathy, deformity)' },
      { id: 'glucose', label: 'Glucose plan agreed (target, insulin if infected or high HbA1c)' },
      tetanus,
      { id: 'team', label: 'Multidisciplinary foot team / podiatry referral' },
      { id: 'screen', label: 'Diabetes complications screened (eyes, kidneys — urine ACR, cardiovascular risk)' },
      { id: 'footwear', label: 'Footwear and daily foot-check education given' },
      photo,
    ],
  },
  pressure_injury: {
    differentials: [
      { id: 'masd', label: 'Moisture-associated skin damage (not a pressure injury)', clue: 'diffuse, irregular, shallow, in skin folds or the perineum, not over a bony prominence, with incontinence', test: 'Clinical: distribution and shape; treat the moisture and recheck in 48 h' },
      { id: 'arterial', label: 'Arterial ulcer (heel or foot)', clue: 'absent pulses, punched-out ulcer, rest pain', test: 'Foot pulses and ABPI before treating a heel injury' },
      { id: 'abscess', label: 'Underlying abscess, sinus or fistula (pilonidal, perianal, hip joint)', clue: 'deep tunnel, pus, track towards the rectum or a joint', test: 'Probe the tracks; ultrasound or MRI; examine the rectum' },
      pyoderma,
      marjolin,
    ],
    bundle: [
      { id: 'reposition', label: 'Repositioning chart started (2-hourly)', why: 'EPUAP/NPIAP 2019' },
      { id: 'surface', label: 'Pressure-redistributing mattress ordered or in use' },
      { id: 'heels', label: 'Heels off-loaded' },
      { id: 'every_site', label: 'Every bony prominence checked for other injuries' },
      { id: 'continence', label: 'Continence plan (bladder and bowel) in place' },
      { id: 'dietitian', label: 'Nutrition screen and dietitian referral for stage 2 or worse' },
      { id: 'incident', label: 'Incident report completed', when: (a) => has(a, 'pi_pt', 'acquired', 'In this hospital') },
      photo,
    ],
  },
  tendon_ul: {
    differentials: [
      { id: 'nerve', label: 'Associated nerve injury (digital / median / ulnar)', clue: 'laceration near a nerve, numbness, sweating lost in a fingertip', test: 'Two-point discrimination and sweat test before any anaesthetic', mustExclude: true },
      { id: 'vessel', label: 'Vascular injury', clue: 'pale or dusky finger, slow capillary refill, pulsatile bleeding', test: 'Capillary refill, Allen test, Doppler; urgent repair if devascularised', mustExclude: true },
      { id: 'fb', label: 'Retained foreign body (glass)', clue: 'glass or metal mechanism, pain on pressure', test: 'X-ray (and ultrasound for wood)' },
      { id: 'fracture', label: 'Fracture or joint injury', clue: 'deformity, bony tenderness, crush mechanism', test: 'X-ray of the hand' },
      { id: 'closed', label: 'Closed rupture (rheumatoid attrition, mallet, jersey finger)', clue: 'no laceration, sudden loss of movement', test: 'Clinical tests of FDS/FDP/extensors; X-ray for bony avulsion' },
    ],
    bundle: [
      tetanus,
      { id: 'abx', label: 'Antibiotics given for a contaminated wound or bite' },
      { id: 'splint', label: 'Splinted in the safe position, elevated' },
      { id: 'timing', label: 'Repair scheduled (flexor tendons ideally within days; not beyond 3 weeks)', why: 'BSSH' },
      { id: 'therapy', label: 'Hand therapy referral for early active motion' },
    ],
  },
  tendon_ll: {
    differentials: [
      { id: 'dvt', label: 'Deep vein thrombosis (calf pain and swelling)', clue: 'calf swelling, tenderness, recent immobilisation', test: 'Venous duplex ultrasound', mustExclude: true },
      { id: 'partial', label: 'Partial rupture / gastrocnemius (tennis leg) or plantaris tear', clue: 'Thompson test equivocal, tenderness higher in the calf', test: 'Ultrasound of the tendon' },
      { id: 'avulsion', label: 'Calcaneal (bony) avulsion', clue: 'tenderness at the insertion, older patient', test: 'Lateral ankle X-ray' },
      { id: 'nerve', label: 'Associated nerve injury (sural / tibial / peroneal)', clue: 'laceration, numbness of the foot', test: 'Sensory examination of the foot before anaesthetic' },
    ],
    bundle: [
      { id: 'thompson', label: 'Thompson (Simmonds) test and gap documented' },
      tetanus,
      { id: 'equinus', label: 'Equinus cast / boot applied' },
      { id: 'physio', label: 'Physiotherapy and a functional rehabilitation plan' },
    ],
  },
  hand_infection: {
    differentials: [
      { id: 'nsti', label: 'Necrotising fasciitis', clue: 'pain out of proportion, dusky skin, bullae, crepitus, toxic patient', test: 'Urgent surgical exploration; LRINEC supports but never excludes', mustExclude: true },
      { id: 'septic_joint', label: 'Septic arthritis (fight bite over a knuckle)', clue: 'wound over the MCP joint, pain on axial loading', test: 'X-ray, surgical exploration and washout of the joint', mustExclude: true },
      { id: 'tenosynovitis', label: 'Flexor sheath infection', clue: 'Kanavel signs (fusiform swelling, flexed posture, sheath tenderness, pain on passive extension)', test: 'Clinical Kanavel signs; urgent sheath washout' },
      { id: 'herpetic', label: 'Herpetic whitlow (do not incise)', clue: 'vesicles, healthcare or oral contact, pain before swelling', test: 'Clinical; viral swab' },
      { id: 'gout', label: 'Gout or pseudogout', clue: 'previous attacks, tophi, no wound', test: 'Aspiration for crystals; urate' },
      { id: 'fb', label: 'Retained foreign body', clue: 'puncture, thorn, wood, recurrent infection', test: 'X-ray and ultrasound' },
      { id: 'chronic', label: 'Atypical mycobacteria, TB or fungal infection', clue: 'chronic, indolent, failed antibiotics, water or soil exposure', test: 'Tissue biopsy for histology, AFB and fungal culture' },
    ],
    bundle: [
      tetanus,
      { id: 'mark', label: 'Erythema margin marked with time' },
      { id: 'elevate', label: 'Hand elevated and splinted' },
      { id: 'culture', label: 'Pus / tissue culture sent before antibiotics' },
      { id: 'glucose', label: 'Blood glucose checked (undiagnosed diabetes)' },
      { id: 'xray', label: 'X-ray (foreign body, gas, osteomyelitis, fight-bite fracture)' },
      { id: 'therapy', label: 'Hand therapy once infection is controlled' },
    ],
  },
};
