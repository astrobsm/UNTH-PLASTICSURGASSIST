/**
 * Igbo and Pidgin handouts (leg ulcer, diabetic foot ulcer, burns, cellulitis):
 * same sections and lines as the English for the same answers, no English line
 * leaking through, the draft notice on top, and every same-day warning kept.
 * Synthetic data only.
 */
import { describe, expect, it } from 'vitest';
import { ageProfile } from '../clinical/templates/paediatric';
import type { Answers } from '../clinical/templates/types';
import type { ConditionHandout, HandoutLang } from '../clinical/conditions/types';
import { LEG_ULCER_DEF, legUlcerHandout } from '../clinical/conditions/legUlcer';
import { DFU_DEF, dfuHandout } from '../clinical/conditions/dfu';
import { BURNS_DEF, burnsHandout } from '../clinical/conditions/burns';
import { CELLULITIS_DEF, cellulitisHandout } from '../clinical/conditions/cellulitis';
import { HANDOUT_DRAFT_NOTICE, HANDOUT_DRAFT_NOTICE_EN, HANDOUT_LANGS } from '../clinical/conditions/handoutLanguages';

const adult = ageProfile(45);
const child = ageProfile(8);
const SAME_DAY = 'Come back the same day if';

type Build = (a: Answers, lang?: HandoutLang) => ConditionHandout | null;

/** Lines that may stay identical (none today: numbers / proper nouns only). */
const ALLOWED_SAME = new Set<string>();

function compare(name: string, build: Build, a: Answers) {
  const en = build(a, 'en');
  expect(en, name).not.toBeNull();
  expect(en!.draftNotice, name).toBeUndefined();
  for (const lang of ['ig', 'pcm'] as const) {
    const tr = build(a, lang)!;
    const where = `${name} [${lang}]`;
    expect(tr.lang, where).toBe(lang);
    expect(tr.draftNotice, where).toEqual([HANDOUT_DRAFT_NOTICE_EN, HANDOUT_DRAFT_NOTICE[lang]]);
    expect(tr.title, where).not.toBe(en!.title);
    expect(tr.sections.length, where).toBe(en!.sections.length);
    en!.sections.forEach((s, i) => {
      const t = tr.sections[i];
      expect(t.title, `${where} section ${i}`).not.toBe(s.title);
      expect(t.lines.length, `${where} "${s.title}"`).toBe(s.lines.length);
      s.lines.forEach((line, j) => {
        expect(t.lines[j].trim().length, `${where} "${line}"`).toBeGreaterThan(0);
        if (!ALLOWED_SAME.has(line)) expect(t.lines[j], `${where}: untranslated line`).not.toBe(line);
      });
    });
    // The same-day warnings: same section, last, every sign kept.
    const enBack = en!.sections[en!.sections.length - 1];
    const trBack = tr.sections[tr.sections.length - 1];
    expect(enBack.title).toBe(SAME_DAY);
    expect(trBack.lines.length, where).toBe(enBack.lines.length);
    if (lang === 'ig') expect(JSON.stringify(tr), where).toMatch(/[ịọụṅ]/);
  }
}

describe('the four defs offer English, Igbo and Pidgin', () => {
  it('handoutLangs and the def wiring pass the language through', () => {
    for (const d of [LEG_ULCER_DEF, DFU_DEF, BURNS_DEF, CELLULITIS_DEF]) {
      expect(d.handoutLangs, d.id).toEqual(HANDOUT_LANGS);
      expect(d.handout!({}, adult, 'ig'), d.id).toBeNull();
    }
    const ig = LEG_ULCER_DEF.handout!({ lu_ulcer: { cause: 'Venous' }, lu_vasc: { abpi: 1 } }, adult, 'ig')!;
    expect(ig.lang).toBe('ig');
    expect(LEG_ULCER_DEF.handout!({ lu_ulcer: { cause: 'Venous' }, lu_vasc: { abpi: 1 } }, adult)!.lang).toBeUndefined();
  });
  it('English stays exactly as before (no notice, no lang)', () => {
    const h = legUlcerHandout({ lu_ulcer: { cause: 'Venous' }, lu_vasc: { abpi: 0.95 }, manage: { primary: ['Foam'], frequency: 'Twice weekly' } })!;
    expect(h.title).toBe('Looking after your leg ulcer');
    expect(h.sections.flatMap(s => s.lines).join('\n')).toMatch(/Your dressing: Foam, changed twice weekly\./);
    expect(h.draftNotice).toBeUndefined();
  });
});

describe('leg ulcer handout in Igbo and Pidgin', () => {
  const build: Build = (a, lang) => legUlcerHandout(a, lang);
  it('venous with a safe ABPI, dressing, diabetes, smoker', () => {
    compare('venous', build, {
      lu_ulcer: { cause: 'Venous' }, lu_vasc: { abpi: 0.95 }, lu_pt: { dm: 'Type 2', smoking: 'Current smoker' },
      manage: { primary: ['Foam'], secondary: ['Crepe bandage'], frequency: 'Twice weekly' },
    });
  });
  it('venous with no ABPI yet', () => compare('venous-no-abpi', build, { lu_ulcer: { cause: 'Venous' }, lu_vasc: {} }));
  it('arterial', () => compare('arterial', build, { lu_ulcer: { cause: 'Arterial' }, lu_vasc: { abpi: 0.4 } }));
  it('every other cause, and every dressing frequency', () => {
    for (const cause of ['Mixed arterial and venous', 'Diabetic / neuropathic', 'Sickle cell', 'Pressure', 'Buruli ulcer (suspected)', 'Tropical ulcer',
      'Vasculitis / pyoderma gangrenosum', 'Malignant (Marjolin / skin cancer suspected)', 'Lymphoedema-related', 'Traumatic — not healing', 'Not clear yet', 'Something new']) {
      compare(cause, build, { lu_ulcer: { cause } });
    }
    for (const frequency of ['Daily', 'Alternate days', 'Twice weekly', 'Weekly', 'NPWT: every 48–72 h']) {
      const a = { lu_ulcer: { cause: 'Sickle cell' }, manage: { primary: ['Alginate'], frequency } };
      compare(frequency, build, a);
      expect(legUlcerHandout(a, 'pcm')!.sections[0].lines.join(' ')).not.toMatch(new RegExp(frequency.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    }
  });
});

describe('diabetic foot ulcer handout in Igbo and Pidgin', () => {
  const build: Build = (a, lang) => dfuHandout(a, lang);
  it('plantar neuropathic in a total contact cast, diabetes, smoker, dressing', () => compare('tcc', build, {
    dfu_ulcer: { site: 'Forefoot — plantar (metatarsal heads)', side: 'Right', cause: 'Neuropathic' },
    dfu_dm: { dm_type: 'Type 2', smoking: 'Current smoker' },
    dfu_off: { offload: 'Total contact cast / non-removable device' },
    manage: { primary: ['Foam'], frequency: 'Twice weekly' },
  }));
  it('infected plantar ulcer: walker boot, antibiotics', () => compare('walker', build, {
    dfu_ulcer: { site: 'Forefoot — plantar (metatarsal heads)', cause: 'Ischaemic' },
    dfu_inf: { local: ['Local warmth', 'Purulent discharge'] },
  }));
  it('heel, toe, Charcot, severe ischaemia, and every cause', () => {
    compare('ischaemic', build, { dfu_ulcer: { site: 'Toe(s)', cause: 'Ischaemic' }, dfu_perf: { abi: 0.4 } });
    expect(dfuHandout({ dfu_ulcer: { site: 'Toe(s)' }, dfu_perf: { abi: 0.4 } })!.sections[0].lines.join(' ')).toMatch(/dry black skin/);
    compare('heel', build, { dfu_ulcer: { site: 'Heel / hindfoot', cause: 'Neuro-ischaemic' }, dfu_off: { offload: 'Removable knee-high walker' } });
    compare('toe', build, { dfu_ulcer: { site: 'Toe(s)', cause: 'Not yet clear' }, dfu_off: { offload: 'Offloading shoe / felt' } });
    compare('charcot', build, { dfu_ulcer: { site: 'Midfoot — plantar' }, dfu_red: { emergency: ['Hot, swollen foot (? acute Charcot)'] }, dfu_inf: { xray: 'Charcot changes' } });
  });
});

describe('burns handout in Igbo and Pidgin', () => {
  const build = (age: ReturnType<typeof ageProfile>): Build => (a, lang) => burnsHandout(a, age, lang);
  const scald = {
    bu_burn: { mechanism: 'Scald (hot liquid or steam)', tbsa: 6, depths: ['Superficial partial thickness (blisters, pink, moist, very painful)'], healing_expected: 'Within 2 weeks', special: ['Hands', 'Face'] },
    bu_care: { scar: 'Raised, red, firm or itchy (hypertrophic)', garment: 'Needed but not available or affordable', surgery: 'Split-skin graft' },
    bu_pt: { dm: 'Type 2', history: ['Epilepsy (burned during a fit)'] },
  };
  it('adult and child scald with graft, garment, epilepsy, diabetes', () => {
    compare('adult', build(adult), scald);
    compare('child', build(child), scald);
  });
  it('every healing estimate, flap, contracture, unstable scar, large burn', () => {
    const large = (heal: string, scar: string, surgery: string) => ({
      bu_burn: { mechanism: 'Flame', tbsa: 40, depths: ['Deep partial thickness'], healing_expected: heal, special: ['Over a major joint'] },
      bu_care: { scar, surgery },
    });
    for (const age of [adult, child]) {
      compare('2-3 weeks', build(age), large('In 2–3 weeks', 'Tight across a joint (contracture)', 'Flap cover'));
      compare('not within 3', build(age), large('Not within 3 weeks — deep', 'Breaks down or ulcerates (unstable scar)', ''));
      compare('unknown', build(age), large('', '', ''));
    }
  });
});

describe('cellulitis handout in Igbo and Pidgin', () => {
  const build = (age: ReturnType<typeof ageProfile>): Build => (a, lang) => cellulitisHandout(a, age, lang);
  const leg = {
    cl_red: { eron: 'Class I — well, no fever, no uncontrolled illness' },
    cl_inf: { type: 'Cellulitis (spreading redness, no pus collection)', site: 'Thigh or leg', cause: "Broken skin: athlete's foot (tinea), eczema, scratching",
      recurrence: ['Lymphoedema or chronic leg swelling', 'Cellulitis before in the same place'] },
    cl_pt: { conditions: ['Diabetes'] },
    cl_plan: { management: 'Home on tablets — review in 48 hours' },
  };
  it('leg cellulitis on tablets (adult and child) and admitted on a drip', () => {
    compare('leg', build(adult), leg);
    compare('leg child', build(child), leg);
    compare('admitted', build(adult), { ...leg, cl_plan: { management: 'Admit — IV antibiotics and elevation' } });
  });
  it('abscesses: drained, packed, undrained; bites; the face', () => {
    compare('drained', build(adult), { cl_red: { eron: 'Class I — well, no fever, no uncontrolled illness' },
      cl_inf: { type: 'Abscess (a collection of pus), little redness around it', site: 'Buttock', cause: 'No cause found', drained: 'Drained at the bedside / in clinic', packing: 'Loosely packed — remove in 24–48 h' } });
    compare('undrained', build(adult), { cl_red: { eron: 'Class I — well, no fever, no uncontrolled illness' },
      cl_inf: { type: 'Abscess (a collection of pus), little redness around it', site: 'Buttock' } });
    compare('abscess+cellulitis', build(adult), { cl_inf: { type: 'Abscess with cellulitis around it', site: 'Arm', packing: 'Wick / drain left in' } });
    compare('dog', build(adult), { cl_inf: { type: 'Cellulitis (spreading redness, no pus collection)', site: 'Hand', cause: 'Dog bite' } });
    compare('human', build(adult), { cl_inf: { type: 'Cellulitis (spreading redness, no pus collection)', site: 'Hand', cause: 'Human bite' } });
    compare('face child', build(child), { cl_inf: { type: 'Cellulitis (spreading redness, no pus collection)', site: 'Face' } });
    compare('face adult', build(adult), { cl_inf: { type: 'Cellulitis (spreading redness, no pus collection)', site: 'Around the eye (eyelids)' } });
  });
});

describe('no drug doses in any translated handout', () => {
  it('no mg / mL / units', () => {
    const all = [
      legUlcerHandout({ lu_ulcer: { cause: 'Venous' }, lu_vasc: { abpi: 1 } }, 'ig'),
      dfuHandout({ dfu_ulcer: { site: 'Heel / hindfoot' } }, 'pcm'),
      burnsHandout({ bu_burn: { mechanism: 'Flame', tbsa: 30 } }, child, 'ig'),
      cellulitisHandout({ cl_inf: { type: 'Cellulitis (spreading redness, no pus collection)', site: 'Hand', cause: 'Dog bite' } }, adult, 'pcm'),
    ].map(h => JSON.stringify(h)).join('\n');
    expect(all).not.toMatch(/\d\s*(mg|mcg|mL|ml|units?|IU)\b/);
  });
});
