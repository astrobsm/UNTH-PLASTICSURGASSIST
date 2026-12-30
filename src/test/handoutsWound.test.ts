/** Patient handouts for the wound / skin condition reviews. Synthetic data only. */
import { describe, expect, it } from 'vitest';
import { ageProfile } from '../clinical/templates/paediatric';
import type { ConditionHandout } from '../clinical/conditions/types';
import { DFU_DEF, dfuHandout } from '../clinical/conditions/dfu';
import { PRESSURE_DEF, pressureHandout } from '../clinical/conditions/pressure';
import { BURNS_DEF, burnsHandout } from '../clinical/conditions/burns';
import { CELLULITIS_DEF, cellulitisHandout } from '../clinical/conditions/cellulitis';
import { LYMPHOEDEMA_DEF, lymphoedemaHandout } from '../clinical/conditions/lymphoedema';
import { KELOID_DEF, keloidHandout } from '../clinical/conditions/keloidScar';
import { HS_DEF, hsHandout } from '../clinical/conditions/hidradenitis';
import { ABDO_DEF, abdominalWoundHandout } from '../clinical/conditions/abdominalWound';
import { FOURNIER_DEF, fournierHandout } from '../clinical/conditions/fournier';
import { HAND_INFECTION_DEF, handInfectionHandout } from '../clinical/conditions/handInfection';

const adult = ageProfile(45);
const child = ageProfile(8);
const text = (h: ConditionHandout | null) => h!.sections.flatMap(s => s.lines).join('\n');
const last = (h: ConditionHandout | null) => h!.sections[h!.sections.length - 1];
/** Every handout ends with the same-day danger signs, with at least one line. */
const endsWithDangerSigns = (h: ConditionHandout | null) => {
  expect(h).not.toBeNull();
  expect(last(h).title).toBe('Come back the same day if');
  expect(last(h).lines.length).toBeGreaterThan(0);
};

describe('every wound review is wired to its handout', () => {
  it('each def has a handout function', () => {
    for (const d of [DFU_DEF, PRESSURE_DEF, BURNS_DEF, CELLULITIS_DEF, LYMPHOEDEMA_DEF, KELOID_DEF, HS_DEF, ABDO_DEF, FOURNIER_DEF, HAND_INFECTION_DEF]) {
      expect(typeof d.handout, d.id).toBe('function');
      expect(d.handout!({}, adult), d.id).toBeNull();
    }
  });
});

describe('the diabetic foot ulcer handout', () => {
  it('nothing until the site is recorded', () => {
    expect(dfuHandout({})).toBeNull();
    expect(dfuHandout({ dfu_ulcer: { cause: 'Neuropathic' } })).toBeNull();
  });
  it('plantar neuropathic ulcer in a total contact cast: cast stays on, daily foot checks, sugar', () => {
    const h = dfuHandout({
      dfu_ulcer: { site: 'Forefoot — plantar (metatarsal heads)', side: 'Right', cause: 'Neuropathic' },
      dfu_dm: { dm_type: 'Type 2', smoking: 'Current smoker' },
      dfu_off: { offload: 'Total contact cast / non-removable device' },
      manage: { primary: ['Foam'], frequency: 'Twice weekly' },
    });
    const all = text(h);
    expect(all).toMatch(/Your cast stays on/);
    expect(all).toMatch(/Never walk barefoot/);
    expect(all).toMatch(/Test bath water with your elbow/);
    expect(all).toMatch(/diabetes medicines/);
    expect(all).toMatch(/Stop smoking/);
    expect(all).toMatch(/Foam, changed twice weekly/);
    endsWithDangerSigns(h);
    expect(last(h).lines.join(' ')).toMatch(/black|cold/);
  });
  it('infected plantar ulcer: walker boot at all times, finish the antibiotics; heel: keep it off the mattress', () => {
    const infected = text(dfuHandout({
      dfu_ulcer: { site: 'Forefoot — plantar (metatarsal heads)' },
      dfu_inf: { local: ['Local warmth', 'Purulent discharge'] },
    }));
    expect(infected).toMatch(/walker boot all the time/);
    expect(infected).toMatch(/all of your antibiotics/);
    expect(text(dfuHandout({ dfu_ulcer: { site: 'Heel / hindfoot' } }))).toMatch(/keep your heel off the mattress/);
  });
});

describe('the pressure sore handout', () => {
  it('nothing until the stage is recorded', () => {
    expect(pressureHandout({ pi_ulcer: { site: 'Sacrum / coccyx' } })).toBeNull();
  });
  it('stage 3 sacral sore on an ordinary mattress: 2-hourly turning, air mattress, sitting limits', () => {
    const h = pressureHandout({
      pi_ulcer: { stage: 'Stage 3 — full-thickness skin loss (fat visible; no fascia, muscle or bone)', site: 'Sacrum / coccyx' },
      pi_risk: { surface: 'Ordinary hospital / home mattress', cushion: 'Sits on an ordinary cushion' },
      pi_pt: { urine: 'Incontinent', immobility: ['Spinal cord injury — paraplegia'] },
    });
    const all = text(h);
    expect(all).toMatch(/every 2 hours/);
    expect(all).toMatch(/air mattress/);
    expect(all).toMatch(/no more than 1 hour at a time/);
    expect(all).toMatch(/Change wet pads/);
    endsWithDangerSigns(h);
    expect(last(h).lines.join(' ')).toMatch(/pounding headache/);
  });
  it('stage 1 on the heel: no massage, heels off the bed, no spinal-injury line', () => {
    const h = pressureHandout({ pi_ulcer: { stage: 'Stage 1 — intact skin, non-blanchable redness', site: 'Heel' } });
    expect(text(h)).toMatch(/Do not rub or massage/);
    expect(text(h)).toMatch(/heels off the bed/);
    expect(text(h)).not.toMatch(/pounding headache/);
  });
});

describe('the burns handout', () => {
  const scald = {
    bu_burn: { mechanism: 'Scald (hot liquid or steam)', tbsa: 6, depths: ['Superficial partial thickness (blisters, pink, moist, very painful)'], healing_expected: 'Within 2 weeks', special: ['Hands'] },
    bu_care: { scar: 'Raised, red, firm or itchy (hypertrophic)', garment: 'Needed but not available or affordable' },
  };
  it('nothing until the mechanism and %TBSA are recorded', () => {
    expect(burnsHandout({ bu_burn: { mechanism: 'Flame' } }, adult)).toBeNull();
  });
  it('adult: dressings, sun protection, pressure garment, home safety', () => {
    const h = burnsHandout(scald, adult);
    const all = text(h);
    expect(h!.title).toBe('Looking after your burn');
    expect(all).toMatch(/Keep the dressing clean and dry/);
    expect(all).toMatch(/SPF 50/);
    expect(all).toMatch(/about 23 hours a day/);
    expect(all).toMatch(/sewn locally/);
    expect(all).toMatch(/Wear the splints/);
    expect(all).toMatch(/pot handles inwards/);
    expect(all).toMatch(/toothpaste, palm oil/);
    endsWithDangerSigns(h);
    expect(last(h).lines.join(' ')).not.toMatch(/Your child/);
  });
  it('child: written to the parent, with the drowsy / not drinking sign', () => {
    const h = burnsHandout(scald, child);
    expect(h!.title).toMatch(/your child/);
    expect(text(h)).toMatch(/your child's/i);
    expect(last(h).lines.join(' ')).toMatch(/Your child is drowsy, vomiting or not drinking/);
  });
});

describe('the cellulitis handout', () => {
  it('nothing until cellulitis or abscess is recorded', () => {
    expect(cellulitisHandout({ cl_inf: { site: 'Thigh or leg' } }, adult)).toBeNull();
  });
  it('leg cellulitis on tablets: pen line, finish the antibiotics, raise the leg, treat athlete\'s foot', () => {
    const h = cellulitisHandout({
      cl_red: { eron: 'Class I — well, no fever, no uncontrolled illness' },
      cl_inf: { type: 'Cellulitis (spreading redness, no pus collection)', site: 'Thigh or leg', cause: "Broken skin: athlete's foot (tinea), eczema, scratching", recurrence: ['Lymphoedema or chronic leg swelling'] },
      cl_plan: { management: 'Home on tablets — review in 48 hours' },
    }, adult);
    const all = text(h);
    expect(all).toMatch(/pen/i);
    expect(all).toMatch(/until the course is finished/);
    expect(all).toMatch(/leg above the hip/);
    expect(all).toMatch(/antifungal cream between the toes/);
    expect(all).toMatch(/lymphoedema clinic/);
    endsWithDangerSigns(h);
    expect(last(h).lines.join(' ')).toMatch(/past the pen line/);
  });
  it('drained abscess, well: no antibiotic; face: eye signs; child wording', () => {
    const drained = text(cellulitisHandout({
      cl_red: { eron: 'Class I — well, no fever, no uncontrolled illness' },
      cl_inf: { type: 'Abscess (a collection of pus), little redness around it', site: 'Buttock', cause: 'No cause found', drained: 'Drained at the bedside / in clinic' },
    }, adult));
    expect(drained).toMatch(/No antibiotic is needed/);
    const face = cellulitisHandout({ cl_inf: { type: 'Cellulitis (spreading redness, no pus collection)', site: 'Face' } }, child);
    expect(last(face).lines.join(' ')).toMatch(/eye is pushed forward/);
    expect(last(face).lines.join(' ')).toMatch(/Your child is confused/);
    expect(face!.title).toMatch(/child/);
  });
});

describe('the lymphoedema handout', () => {
  const base = { ly_cause: { cause: 'Lymphatic filariasis', limbs: ['Right leg'], attacks: 3 }, ly_exam: { stage: 'Stage II — does not go down when raised; still pits', abpi: 1.0 } };
  it('nothing until the cause and the swollen part are recorded', () => {
    expect(lymphoedemaHandout({ ly_cause: { cause: 'Lymphatic filariasis' } }, adult)).toBeNull();
  });
  it('filarial leg, safe ABPI, 3 attacks: skin care, bandaging then garment, stand-by antibiotics, prophylaxis', () => {
    const h = lymphoedemaHandout(base, adult);
    const all = text(h);
    expect(all).toMatch(/soap and clean water/);
    expect(all).toMatch(/special bandages every day for 2 to 4 weeks/);
    expect(all).toMatch(/every 6 months/);
    expect(all).toMatch(/Start the stand-by antibiotics at the first sign/);
    expect(all).toMatch(/at least 14 days/);
    expect(all).toMatch(/daily antibiotic for 1 year/);
    expect(all).toMatch(/worms/);
    expect(all).not.toMatch(/phenoxymethylpenicillin|mg/);
    endsWithDangerSigns(h);
  });
  it('no ABPI: no tight wrapping; child: gentle pressure and parent wording', () => {
    const noAbpi = text(lymphoedemaHandout({ ...base, ly_exam: { stage: base.ly_exam.stage } }, adult));
    expect(noAbpi).toMatch(/do not wrap the leg tightly/);
    expect(noAbpi).not.toMatch(/special bandages/);
    const kid = lymphoedemaHandout({ ly_cause: { cause: 'Primary — congenital (from birth or before 2 years)', limbs: ['Left leg'], attacks: 0 }, ly_exam: { stage: 'Stage I — soft, pits, goes down when raised', pulses: 'Both present' } }, child);
    expect(text(kid)).toMatch(/Children need gentle pressure only/);
    expect(text(kid)).toMatch(/Keep your child active/);
    expect(text(kid)).toMatch(/come to the clinic the same day for antibiotics/);
  });
});

describe('the keloid / scar handout', () => {
  it('nothing until the scar type and site are recorded', () => {
    expect(keloidHandout({ kl_scar: { scar_kind: 'Keloid — grows beyond the edges of the original wound' } }, adult)).toBeNull();
  });
  it('earlobe keloid excised with steroid: injection schedule, pressure earring, recurrence', () => {
    const h = keloidHandout({
      kl_scar: { scar_kind: 'Keloid — grows beyond the edges of the original wound', site: 'Earlobe', cause: 'Ear piercing', symptoms: ['Itch'] },
      kl_pt: { sex: 'Female', dm: 'Yes', fitzpatrick: 'VI — never burns (deeply pigmented skin)' },
      kl_hx: { plan: 'Excision + intralesional steroid', recurred: 'No' },
    }, adult);
    const all = text(h);
    expect(all).toMatch(/every 4 to 6 weeks/);
    expect(all).toMatch(/pressure earring or clip for at least 12 hours a day/);
    expect(all).toMatch(/pregnancy test/);
    expect(all).toMatch(/Check your sugar in the days after each injection/);
    expect(all).toMatch(/new firm, itchy lump/);
    expect(all).toMatch(/Avoid new piercings/);
    endsWithDangerSigns(h);
  });
  it('hypertrophic scar in a child: silicone 12 hours, no keloid-prevention section, parent wording', () => {
    const h = keloidHandout({ kl_scar: { scar_kind: 'Hypertrophic scar — raised but within the edges of the wound', site: 'Limb' } }, child);
    const all = text(h);
    expect(all).toMatch(/at least 12 hours a day/);
    expect(h!.sections.map(s => s.title)).not.toContain('Prevent new keloids');
    expect(h!.title).toMatch(/child/);
    expect(all).not.toMatch(/\bmg\b/);
  });
});

describe('the hidradenitis handout', () => {
  it('nothing until the stage (Hurley or IHS4) is recorded', () => {
    expect(hsHandout({ hs_ext: { areas: ['Left armpit'] } }, adult)).toBeNull();
  });
  it('mild: wash, clip not shave, clindamycin lotion, weight and smoking, flare plan', () => {
    const h = hsHandout({
      hs_ext: { areas: ['Left armpit'], hurley: 'I — nodules / abscesses, no tunnels or scarring', nodules: 2, abscesses: 0, tunnels: 0 },
      hs_pt: { weight: 95, height: 165, smoker: 'Yes', sex: 'Female', tb: 'None / screen negative' },
    }, adult);
    const all = text(h);
    expect(all).toMatch(/NOT an infection/);
    expect(all).toMatch(/do not shave/);
    expect(all).toMatch(/loose cotton/);
    expect(all).toMatch(/clindamycin lotion or gel/);
    expect(all).toMatch(/5 to 10 percent/);
    expect(all).toMatch(/Stop smoking/);
    expect(all).toMatch(/warm compress/i);
    expect(all).toMatch(/12 weeks/);
    endsWithDangerSigns(h);
  });
  it('moderate, rifampicin step: orange urine and contraception warning', () => {
    const all = text(hsHandout({
      hs_ext: { areas: ['Left groin'], hurley: 'II — tunnels and scarring, lesions widely separated', nodules: 2, abscesses: 1, tunnels: 1 },
      hs_pt: { sex: 'Female', failed: ['Tetracycline 12 weeks'], tb: 'None / screen negative' },
    }, adult));
    expect(all).toMatch(/turns urine, tears and sweat orange/);
    expect(all).toMatch(/condoms or a coil/);
    expect(all).toMatch(/deroofing/);
  });
});

describe('the abdominal wound handout', () => {
  it('nothing until the depth or a fistula is recorded', () => {
    expect(abdominalWoundHandout({ aw_op: { pod: 6 } })).toBeNull();
  });
  it('superficial dehiscence on NPWT: vacuum dressing, binder, pillow when coughing', () => {
    const h = abdominalWoundHandout({ aw_wound: { depth: 'Skin only — superficial' }, aw_plan: { closure_plan: 'Negative pressure wound therapy', binder: 'Yes' } });
    const all = text(h);
    expect(all).toMatch(/deep muscle layer is still closed/);
    expect(all).toMatch(/vacuum dressing/);
    expect(all).toMatch(/abdominal binder/);
    expect(all).toMatch(/press a pillow/);
    expect(all).toMatch(/do not lift heavy things/);
    expect(all).not.toMatch(/hernia/);
    endsWithDangerSigns(h);
  });
  it('fascial dehiscence with a high-output fistula: bag, hernia warning, fluid limit', () => {
    const all = text(abdominalWoundHandout({ aw_wound: { depth: 'Fascia open — bowel not visible (contained)', fistula: 'Yes — enterocutaneous fistula', output: 800 } }));
    expect(all).toMatch(/A bag over the wound/);
    expect(all).toMatch(/hernia/);
    expect(all).toMatch(/no more than 500 mL/);
  });
});

describe("the Fournier's gangrene handout", () => {
  it('nothing until the areas are recorded', () => {
    expect(fournierHandout({ fg_pt: { sex: 'Male' } })).toBeNull();
  });
  it('after debridement with a colostomy and graft: operations, stoma, sugar, follow-up', () => {
    const h = fournierHandout({
      fg_ext: { areas: ['Scrotum', 'Perineum'] },
      fg_pt: { conditions: ['Diabetes'] },
      fg_plan: { debridement: 'Done — first debridement', stoma: 'Diverting colostomy — done', urinary: 'Suprapubic catheter', wound: 'Packed, dressed twice daily', cover: 'Split-thickness skin graft' },
    });
    const all = text(h);
    expect(all).toMatch(/2 to 4 operations/);
    expect(all).toMatch(/suprapubic catheter/);
    expect(all).toMatch(/colostomy/);
    expect(all).toMatch(/skin graft/);
    expect(all).toMatch(/insulin/);
    expect(all).toMatch(/urology team/);
    expect(all).not.toMatch(/sitz/i);
    endsWithDangerSigns(h);
  });
  it('before the first operation: says it must happen within hours, no going-home section', () => {
    const h = fournierHandout({ fg_ext: { areas: ['Scrotum'] }, fg_plan: { debridement: 'Not yet' } });
    expect(text(h)).toMatch(/within hours/);
    expect(h!.sections.map(s => s.title)).not.toContain('After you go home');
  });
});

describe('the hand infection handout', () => {
  it('nothing until the type is recorded', () => {
    expect(handInfectionHandout({ hi_inf: { side: 'Right' } }, adult)).toBeNull();
  });
  it('flexor sheath infection: operation, sling, splint, exercises at 24–48 h, antibiotics', () => {
    const h = handInfectionHandout({
      hi_inf: { side: 'Right', type: 'Flexor tenosynovitis', cause: 'Minor cut, splinter or thorn' },
      hi_plan: { splint: 'Safe position (wrist extended, MCPs flexed, fingers straight)' },
    }, adult);
    const all = text(h);
    expect(all).toMatch(/tunnel of the tendon/);
    expect(all).toMatch(/high arm sling/);
    expect(all).toMatch(/Wear the splint/);
    expect(all).toMatch(/Start moving the fingers 1 to 2 days/);
    expect(all).toMatch(/until the course is finished/);
    endsWithDangerSigns(h);
    expect(last(h).lines.join(' ')).toMatch(/pen line/);
  });
  it('herpetic whitlow in a child: no cutting, no antibiotic section; dog bite: rabies', () => {
    const h = handInfectionHandout({ hi_inf: { side: 'Left', type: 'Herpetic whitlow' } }, child);
    expect(text(h)).toMatch(/must NOT be cut open/);
    expect(h!.sections.map(s => s.title)).not.toContain('Antibiotics');
    expect(h!.title).toMatch(/child/);
    const bite = text(handInfectionHandout({ hi_inf: { side: 'Left', type: 'Bite wound infection', cause: 'Dog bite' } }, adult));
    expect(bite).toMatch(/Rabies injections/);
  });
});
