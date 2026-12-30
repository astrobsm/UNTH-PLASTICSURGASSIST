/**
 * Patient handouts for the tendon, open fracture, SJS / TEN, drug reaction,
 * cleft, congenital hand, spina bifida, vaginal atresia, scalp tumour and
 * albinism skin cancer reviews. Synthetic data only.
 */
import 'fake-indexeddb/auto';
import { describe, expect, it } from 'vitest';
import { ageProfile } from '../clinical/templates/paediatric';
import type { ConditionHandout } from '../clinical/conditions/types';
import { TENDON_LL_DEF, TENDON_UL_DEF, tendonLlHandout, tendonUlHandout } from '../clinical/conditions/tendon';
import { OPEN_FRACTURE_DEF, openFractureHandout } from '../clinical/conditions/openFracture';
import { SJS_DEF, sjsHandout } from '../clinical/conditions/sjs';
import { DRUG_REACTION_DEF, drugReactionHandout } from '../clinical/conditions/drugReaction';
import { CLEFT_DEF, cleftHandout } from '../clinical/conditions/cleft';
import { CHAND_DEF, congenitalHandHandout } from '../clinical/conditions/congenitalHand';
import { SB_DEF, spinaBifidaHandout } from '../clinical/conditions/spinaBifida';
import { VA_DEF, vaginalAtresiaHandout } from '../clinical/conditions/vaginalAtresia';
import { SCALP_DEF, scalpTumourHandout } from '../clinical/conditions/scalpTumour';
import { ALB_DEF, albinismHandout } from '../clinical/conditions/albinismSkinCancer';

const adult = ageProfile(35);
const child = ageProfile(8);
const baby = ageProfile(0);
const all = (h: ConditionHandout | null) => h!.sections.flatMap(s => s.lines).join('\n');
const last = (h: ConditionHandout | null) => h!.sections[h!.sections.length - 1];
const endsWithDangerSigns = (h: ConditionHandout | null) => {
  expect(h).not.toBeNull();
  expect(last(h).title).toBe('Come back the same day if');
  expect(last(h).lines.length).toBeGreaterThan(0);
};

describe('every listed review offers a handout', () => {
  it('is wired into each definition', () => {
    for (const d of [TENDON_UL_DEF, TENDON_LL_DEF, OPEN_FRACTURE_DEF, SJS_DEF, DRUG_REACTION_DEF, CLEFT_DEF, CHAND_DEF, SB_DEF, VA_DEF, SCALP_DEF, ALB_DEF]) {
      expect(typeof d.handout).toBe('function');
      expect(d.handout!({}, adult)).toBeNull();
    }
  });
});

describe('tendon handouts', () => {
  const flexor = {
    tendon_pt: { demand: 'Heavy manual work', smoking: 'Current smoker', conditions: ['None'] },
    tendon_wound: { side: 'Right', open: 'Open wound', mechanism: 'Glass', days: 0.5 },
    tu_tendon: { system: 'Flexor', digits: ['Index'], flexor_zone: 'Zone II — A1 pulley to the FDS insertion', extent: 'Complete' },
    tu_nv: { sensation: ['Normal'], motor: ['Normal'] },
    tu_plan: { timing: 'Next trauma list (within 24–72 h)', therapy: 'Referred' },
  };
  it('upper limb: nothing until the side and the injury are recorded', () => {
    expect(tendonUlHandout({}, adult)).toBeNull();
    expect(tendonUlHandout({ tendon_wound: { side: 'Right' } }, adult)).toBeNull();
  });
  it('upper limb flexor repair: splint 6 weeks, early exercises, return to work, danger signs', () => {
    const h = tendonUlHandout(flexor, adult);
    const txt = all(h);
    expect(txt).toMatch(/splint on the back of the hand and wrist for 6 weeks/);
    expect(txt).toMatch(/3 to 5 days after the operation/);
    expect(txt).toMatch(/No heavy gripping or lifting until 12 weeks/);
    expect(txt).toMatch(/plan the time off with your employer/);
    expect(txt).toMatch(/Stop smoking/);
    endsWithDangerSigns(h);
    expect(last(h).lines.join(' ')).toMatch(/suddenly cannot bend or straighten/);
  });
  it('upper limb: a young child gets the cast and parent wording; a mallet finger gets the 6-week splint', () => {
    const kid = tendonUlHandout(flexor, child);
    expect(h0(kid)).toMatch(/child/);
    expect(all(kid)).toMatch(/cast for about 4 weeks/);
    expect(all(kid)).not.toMatch(/back of the hand and wrist/);
    const mallet = tendonUlHandout({ tendon_wound: { side: 'Left', open: 'Closed injury', closed_type: 'Mallet finger — tendon only', xray: 'Normal' }, tu_tendon: { system: 'Extensor', digits: ['Ring'] } }, adult);
    expect(all(mallet)).toMatch(/day and night for 6 weeks/);
    expect(all(mallet)).toMatch(/night only for 2 more weeks/);
    endsWithDangerSigns(mallet);
  });
  it('lower limb Achilles in a boot: wedges, no calf stretch, clot prevention, no driving on the right', () => {
    expect(tendonLlHandout({ tendon_wound: { side: 'Right' } }, adult)).toBeNull();
    const a = {
      tendon_pt: { conditions: ['Fluoroquinolone (e.g. ciprofloxacin) in the last 6 months'], anticoag: 'None' },
      tendon_wound: { side: 'Right', open: 'Closed injury', closed_type: 'Achilles tendon rupture', days: 2 },
      tl_tendon: { tendons: ['Achilles'], extent: 'Complete' },
      tl_plan: { management: 'Non-operative — functional rehabilitation in a boot', immobilised: 'Boot with heel wedges (equinus)', wb: 'Full / as tolerated in the device' },
    };
    const h = tendonLlHandout(a, adult);
    const txt = all(h);
    expect(txt).toMatch(/heel wedges/);
    expect(txt).toMatch(/Do not stretch the calf for 12 weeks/);
    expect(txt).toMatch(/daily injection to prevent clots/);
    expect(txt).toMatch(/Do not drive/);
    expect(txt).toMatch(/ciprofloxacin/);
    expect(txt).toMatch(/6 to 9 months/);
    endsWithDangerSigns(h);
    expect(last(h).lines.join(' ')).toMatch(/calf swells/);
    const kid = tendonLlHandout(a, child);
    expect(all(kid)).toMatch(/Your child wears a boot/);
    expect(all(kid)).not.toMatch(/injection|Do not drive/);
  });
});

const h0 = (h: ConditionHandout | null) => `${h!.title} ${h!.sections[0].title} ${h!.sections[0].lines.join(' ')}`;

describe('open fracture handout', () => {
  const a = {
    of_pt: { conditions: ['Smoker'] },
    of_inj: { bone: ['Tibia / fibula'], side: 'Left', wound_cm: 4 },
    of_plan: { fixation: 'Temporary external fixator', cover_plan: 'Local flap' },
  };
  it('nothing until the bone is recorded', () => {
    expect(openFractureHandout({ of_inj: { side: 'Left' } }, adult)).toBeNull();
  });
  it('frame and pin-site care, antibiotics finished, no weight until told, clot danger sign', () => {
    const h = openFractureHandout(a, adult);
    const txt = all(h);
    expect(txt).toMatch(/tibia \/ fibula/);
    expect(txt).toMatch(/pins clean/);
    expect(txt).toMatch(/stopped about 3 days after the injury/);
    expect(txt).toMatch(/Do not put weight on the leg until the bone doctors tell you/);
    expect(txt).toMatch(/flap/);
    expect(txt).toMatch(/Stop smoking/);
    endsWithDangerSigns(h);
    expect(last(h).lines.join(' ')).toMatch(/blood clot/);
  });
  it('a child: parent wording and no smoking advice', () => {
    const txt = all(openFractureHandout(a, child));
    expect(txt).toMatch(/your child may/);
    expect(txt).not.toMatch(/Stop smoking/);
  });
});

describe('SJS / TEN handout', () => {
  const a = {
    sjs_drug: { culprit: ['Co-trimoxazole / sulfonamide'], conditions: ['HIV'] },
    sjs_skin: { bsa: 12, mucosa: ['Eyes', 'Mouth / lips'] },
  };
  it('nothing until the detached area is recorded', () => {
    expect(sjsHandout({ sjs_drug: { culprit: ['Allopurinol'] } }, adult)).toBeNull();
  });
  it('names the culprit to avoid for life, the allergy card, eye and mouth care', () => {
    const h = sjsHandout(a, adult);
    const txt = all(h);
    expect(txt).toMatch(/Co-trimoxazole \/ sulfonamide/);
    expect(txt).toMatch(/NEVER take it again/);
    expect(txt).toMatch(/"sulfa" medicines/);
    expect(txt).toMatch(/allergy card/);
    expect(txt).toMatch(/pharmacist/);
    expect(txt).toMatch(/HIV clinic will choose a safe replacement/);
    expect(h!.sections.map(s => s.title)).toEqual(expect.arrayContaining(['Eye care', 'Mouth care']));
    endsWithDangerSigns(h);
  });
  it('a child: parent wording; no culprit yet → do not restart stopped medicines', () => {
    const h = sjsHandout({ sjs_drug: { culprit: ['Not identified yet'] }, sjs_skin: { bsa: 5, mucosa: ['None'] } }, child);
    expect(all(h)).toMatch(/Your child had/);
    expect(all(h)).toMatch(/Do not restart/);
    expect(h!.sections.map(s => s.title)).not.toContain('Eye care');
  });
});

describe('drug reaction handout', () => {
  it('nothing until the type is recorded', () => {
    expect(drugReactionHandout({ dr_drug: { culprit: ['Allopurinol'] } }, adult)).toBeNull();
  });
  it('mild rash: culprit avoided, allergy card, cream not on the face, review in 2 to 3 days', () => {
    const h = drugReactionHandout({ dr_drug: { culprit: ['Penicillin / amoxicillin'], stopped: 'Yes' }, dr_rx: { type: 'Morbilliform (maculopapular) exanthem', features: ['Itch'] } }, adult);
    const txt = all(h);
    expect(txt).toMatch(/Penicillin \/ amoxicillin/);
    expect(txt).toMatch(/Do not take it again/);
    expect(txt).toMatch(/allergy card/);
    expect(txt).toMatch(/not on the face/);
    expect(txt).toMatch(/2 to 3 days/);
    expect(txt).toMatch(/allergy clinic/);
    endsWithDangerSigns(h);
    expect(last(h).lines.join(' ')).toMatch(/Difficulty breathing/);
  });
  it('DRESS in a child: never re-tried, steroids tapered without a dose, parent wording', () => {
    const h = drugReactionHandout({ dr_drug: { culprit: ['Carbamazepine'], stopped: 'Yes' }, dr_rx: { type: 'DRESS (drug reaction with eosinophilia)' } }, child);
    const txt = all(h);
    expect(txt).toMatch(/Your child must not take it again/);
    expect(txt).toMatch(/never be tried again/);
    expect(txt).toMatch(/Never stop them suddenly/);
    expect(txt).not.toMatch(/mg/);
  });
});

describe('cleft handout', () => {
  it('nothing until the lip or palate is recorded', () => {
    expect(cleftHandout({ cl_red: { age_mo: 2 } }, baby)).toBeNull();
  });
  it('a baby with lip and palate clefts: feeding, the timeline, after-care, hearing and speech — for the parents', () => {
    const a = {
      cl_red: { age_mo: 2, feeding: 'Special bottle / squeeze bottle', growth: 'On centile / gaining' },
      cl_cleft: { lip: 'Unilateral complete', side: 'Left', palate: 'Hard and soft palate — unilateral' },
      cl_child: { assoc: ['None known'], urti: 'No', family: 'No' },
      cl_plan: { next: 'Lip repair' },
    };
    const h = cleftHandout(a, baby);
    const txt = all(h);
    expect(h!.title).toMatch(/your baby/);
    expect(txt).toMatch(/nobody's fault/);
    expect(txt).toMatch(/squeeze bottle/);
    expect(txt).toMatch(/no more than 30 minutes/);
    expect(txt).toMatch(/3 to 6 months/);
    expect(txt).toMatch(/9 to 12 months/);
    expect(txt).toMatch(/Arm splints/);
    expect(txt).toMatch(/Soft food only for 2 to 3 weeks/);
    expect(txt).toMatch(/Hearing test now and every year/);
    expect(txt).toMatch(/18 months, 3 years and 5 years/);
    expect(txt).not.toMatch(/\bYou have\b/);
    endsWithDangerSigns(h);
    expect(last(h).lines.join(' ')).toMatch(/pauses in breathing/);
  });
  it('an overdue palate is flagged in plain words', () => {
    const h = cleftHandout({ cl_red: { age_mo: 24, feeding: 'Eating normal diet' }, cl_cleft: { lip: 'Repaired', palate: 'Soft palate only' }, cl_child: { assoc: ['None known'] } }, ageProfile(2));
    expect(all(h)).toMatch(/overdue/);
    expect(h!.sections.map(s => s.title)).not.toContain('Feeding');
  });
});

describe('congenital hand handout', () => {
  it('nothing until the diagnosis is recorded', () => {
    expect(congenitalHandHandout({ ch_red: { age_mo: 8 } }, baby)).toBeNull();
  });
  it('syndactyly of border digits: timing, cast after surgery, yearly review, parent wording', () => {
    const h = congenitalHandHandout({ ch_red: { age_mo: 8 }, ch_hand: { dx: 'Syndactyly — simple (skin only)', side: 'Right', digits: 'Border digits (thumb–index or ring–little)' }, ch_body: { assoc: ['None known'], family: 'No' }, ch_plan: { next: 'Book surgery' } }, baby);
    const txt = all(h);
    expect(txt).toMatch(/Your child has fingers joined together/);
    expect(txt).toMatch(/6 to 12 months/);
    expect(txt).toMatch(/long-arm cast/);
    expect(txt).toMatch(/every year while your child grows/);
    endsWithDangerSigns(h);
  });
  it('thumb hypoplasia: therapy at home and the screening tests explained', () => {
    const h = congenitalHandHandout({ ch_red: { age_mo: 3 }, ch_hand: { dx: 'Thumb hypoplasia / radial longitudinal deficiency', side: 'Left' }, ch_body: { assoc: ['None known'] } }, baby);
    expect(h!.sections.map(s => s.title)).toEqual(expect.arrayContaining(['Therapy at home', 'Tests']));
    expect(all(h)).toMatch(/heart scan/);
  });
});

describe('spina bifida handout', () => {
  it('nothing until the type is recorded', () => {
    expect(spinaBifidaHandout({ sb_red: { age_days: 1 } }, baby)).toBeNull();
  });
  it('open defect: protect the sac, back wound, bladder, latex, folic acid, shunt signs — to the parents', () => {
    const a = {
      sb_lesion: { type: 'Myelomeningocele (open, neural placode)', level: 'Lower lumbar (L4–L5)', sac: 'Intact' },
      sb_neuro: { bladder: 'Dribbling / leaking', shunt: 'VP shunt' },
    };
    const h = spinaBifidaHandout(a, baby);
    const txt = all(h);
    expect(h!.title).toMatch(/your baby/);
    expect(txt).toMatch(/Do not touch or press on the back/);
    expect(txt).toMatch(/community walking/);
    expect(txt).toMatch(/catheter/);
    expect(txt).toMatch(/latex-free/);
    expect(txt).toMatch(/folic acid 5 mg/);
    endsWithDangerSigns(h);
    expect(last(h).lines.join(' ')).toMatch(/swelling along the shunt/);
  });
  it('already repaired and voiding: no pre-operative section, no catheter line', () => {
    const h = spinaBifidaHandout({ sb_lesion: { type: 'Repaired', level: 'Sacral' }, sb_neuro: { bladder: 'Voiding normally' } }, ageProfile(3));
    expect(h!.sections.map(s => s.title)).not.toContain('Before the operation');
    expect(all(h)).not.toMatch(/thin tube \(catheter\)/);
    expect(all(h)).toMatch(/has been closed/);
    expect(h!.title).toMatch(/your child/);
  });
});

describe('vaginal atresia handout', () => {
  it('nothing until the cause is recorded', () => {
    expect(vaginalAtresiaHandout({ va_plan: { next: 'Dilator therapy' } }, adult)).toBeNull();
  });
  it('MRKH in an adult: fertility counselling, dilator use, privacy, support', () => {
    const h = vaginalAtresiaHandout({ va_hx: { cause: 'Congenital — MRKH (vaginal and uterine agenesis)', mood: 'Coping' }, va_plan: { next: 'Dilator therapy' } }, ageProfile(19));
    const txt = all(h);
    expect(txt).toMatch(/ovaries work normally/);
    expect(txt).toMatch(/surrogate/);
    expect(txt).toMatch(/15 to 30 minutes/);
    expect(txt).toMatch(/every 1 to 3 months/);
    expect(txt).toMatch(/confidential/);
    endsWithDangerSigns(h);
    expect(last(h).lines.join(' ')).toMatch(/cannot pass urine/);
  });
  it('imperforate hymen in a girl: parent wording, the operation, no dilator schedule', () => {
    const h = vaginalAtresiaHandout({ va_hx: { cause: 'Congenital — imperforate hymen' }, va_plan: { next: 'Drainage / excision of the obstruction' } }, ageProfile(13));
    expect(all(h)).toMatch(/Your daughter has/);
    expect(all(h)).toMatch(/small operation/);
    expect(all(h)).not.toMatch(/15 to 30 minutes/);
  });
});

describe('scalp tumour handout', () => {
  it('nothing until the histology is recorded', () => {
    expect(scalpTumourHandout({ st_tumour: { site: 'Vertex' } }, adult)).toBeNull();
  });
  it('cSCC with involved margins: second operation, sun protection, monthly self-check, follow-up', () => {
    const a = {
      st_hx: { recurrent: 'No', risks: ['None'] },
      st_tumour: { site: 'Vertex', histology: 'Squamous cell carcinoma', size: 1.5, bone: 'Not involved', nodes: 'None palpable', margins: 'Involved' },
      st_recon: { layer: 'Galea', recon: 'Rotation / transposition flap(s)', hair: 'Yes' },
    };
    const h = scalpTumourHandout(a, adult);
    const txt = all(h);
    expect(txt).toMatch(/squamous cell carcinoma/);
    expect(txt).toMatch(/second operation/);
    expect(txt).toMatch(/Wear a hat/);
    expect(txt).toMatch(/sunscreen/);
    expect(txt).toMatch(/Once a month/);
    expect(txt).toMatch(/wig/);
    endsWithDangerSigns(h);
  });
  it('not yet biopsied: come back for the result', () => {
    const txt = all(scalpTumourHandout({ st_tumour: { histology: 'Not yet biopsied' }, st_recon: {} }, child));
    expect(txt).toMatch(/biopsy/);
    expect(txt).toMatch(/your child's/);
  });
});

describe('albinism skin cancer handout', () => {
  const a = {
    al_pt: { sun: ['Wide-brimmed hat'], vision: 'Low vision — no aids', social: ['None'] },
    al_skin: { ak: 'Many (field change)', lip: 'Normal' },
    al_tumour: { site: 'Head and neck', histology: 'Not yet biopsied', nodes: 'None palpable' },
  };
  it('nothing until the histology is recorded', () => {
    expect(albinismHandout({ al_pt: { sun: ['None'] } }, adult)).toBeNull();
  });
  it('sun protection with the gaps, skin checks for life, eyes, biopsy follow-up', () => {
    const h = albinismHandout(a, adult);
    const txt = all(h);
    expect(txt).toMatch(/biopsy/);
    expect(txt).toMatch(/SPF 30 or more/);
    expect(txt).toMatch(/Not yet using: long sleeves and trousers, sunscreen every day/);
    expect(txt).toMatch(/every 3 to 6 months, for life/);
    expect(txt).toMatch(/Once a month/);
    expect(h!.sections.map(s => s.title)).toEqual(expect.arrayContaining(['Eyes and vision', 'Sun-damaged skin']));
    expect(txt).not.toMatch(/twice daily|5%/);
    endsWithDangerSigns(h);
  });
  it('a child: parent wording and school advice; no genetics line under 13', () => {
    const txt = all(albinismHandout(a, child));
    expect(txt).toMatch(/your child's whole skin/);
    expect(txt).toMatch(/school/);
    expect(txt).not.toMatch(/1 in 4/);
  });
});
