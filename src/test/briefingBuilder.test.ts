/**
 * Patient briefing deck builder (phase 1). Fictional patient only.
 */
import 'fake-indexeddb/auto';
import { describe, it, expect } from 'vitest';
import { buildBriefing, courseEntries } from '../services/briefing/buildBriefing';
import { withoutPhotos, withoutSensitive } from '../services/briefing/filters';
import { drugFacts, findDrug, woundHealing } from '../services/briefing/sources';
import { MAX_POINTS, PER_SLIDE, ROWS_PER_SLIDE, quoteChunks } from '../services/briefing/paging';
import type { BriefingData } from '../services/briefing/data';
import type { Briefing, Slide } from '../services/briefing/types';

const NOW = new Date('2026-12-20T09:00:00');
const ROUND_NOTE = 'Wound edges pink, no pus. Patient mobilising with a frame.';
const HIV_DX = 'Retroviral disease (HIV) on treatment';

function record(over: Partial<BriefingData> = {}): BriefingData {
  return {
    patient: {
      id: 7, hospital_number: 'TST/0007', first_name: 'Ada', last_name: 'Testcase', dob: '1990-03-15', gender: 'Female',
      blood_group: 'O+', genotype: 'AA', allergies: ['Penicillin'], comorbidities: 'Type 2 diabetes, ' + HIV_DX,
      primary_diagnosis: 'Burn wound, left thigh',
    },
    admission: {
      id: 31, admission_date: '2026-12-10', admission_time: '14:30', ward_location: 'Ward 2', bed_number: 'W2-4',
      reasons_for_admission: 'Deep partial thickness burn needing excision and grafting',
      provisional_diagnosis: '12% TBSA flame burn', admitting_doctor: 'Dr Test House', admitting_consultant: 'Dr Test Consultant',
      assigned_unit: 'PS-UNIT-1', initial_management_plan: 'Dressings, analgesia, theatre on Monday', status: 'active',
    },
    mdt: { consulting_unit: 'Burns, Plastic and Reconstructive Surgery', specialties: ['Physiotherapy', 'Dietetics and Nutrition'] },
    team: [{ name: 'Dr Test Consultant', roleLabel: 'Consultant' }, { name: 'Dr Test Registrar', roleLabel: 'Registrar' }],
    problems: [
      { id: 1, label: 'Left thigh burn', status: 'active', created_at: '2026-12-10', last_review: { note: 'Granulating well', at: '2026-12-18', by: 'Dr Test Registrar' } },
      { id: 2, label: 'Hyperglycaemia', status: 'active', dangerous: true, created_at: '2026-12-11' },
    ],
    planItems: [{ id: 1, kind: 'investigation', text: 'Repeat FBC', priority: 'urgent', status: 'open' }],
    treatmentPlans: [{ id: 5, title: 'Burn excision and grafting', status: 'active', created_at: '2026-12-11', created_by_name: 'Dr Test Registrar',
      objectives: ['Wound closure within 3 weeks', 'Prevent infection'], planned_procedures: [{ name: 'Tangential excision and STSG', date: '2026-12-14', status: 'done' }] }],
    prescriptions: [
      { id: 1, medication_name: 'Ceftriaxone 1g', dosage: '1 g', route: 'IV', frequency: 'daily', status: 'active', prescribed_by: 'Dr Test House', prescribed_at: '2026-12-10T15:00:00' },
      { id: 2, prescribed_by: 'Dr Test House', prescribed_at: '2026-12-11T10:00:00', status: 'active', prescriptions: [{ medication_name: 'Paracetamol', dosage: '1 g', route: 'oral', frequency: '8 hourly' }, { medication_name: 'Tenofovir/Lamivudine/Dolutegravir', dosage: '1 tab', route: 'oral', frequency: 'daily' }] },
      { id: 3, medication_name: 'Metronidazole', dosage: '500 mg', status: 'discontinued', prescribed_at: '2026-12-10T15:00:00' },
    ],
    drugFacts,
    vitals: Array.from({ length: 80 }, (_, i) => ({ date: new Date(Date.parse('2026-12-10T16:00:00') + i * 3 * 3600_000).toISOString(), temperature: 36.5 + (i % 5) * 0.2, pulse: 80 + (i % 7), bp_systolic: 120, bp_diastolic: 75, respiratory_rate: 16, spo2: 98, recorded_by: 'Nurse Test' })),
    labOrders: [{ id: 1, test_name: 'FBC', priority: 'urgent', status: 'pending', ordered_by_name: 'Dr Test House', ordered_at: '2026-12-19T08:00:00' }],
    labResults: [
      { id: 'r1', test_name: 'Haemoglobin', result_value: '9.1', unit: 'g/dL', reference_range: '12-16', abnormal_flag: 'low', result_date: '2026-12-12' },
      { id: 'r2', test_name: 'Haemoglobin', result_value: '10.2', unit: 'g/dL', reference_range: '12-16', abnormal_flag: 'low', result_date: '2026-12-16' },
      { id: 'r3', test_name: 'HIV viral load', result_value: '40', unit: 'copies/mL', result_date: '2026-12-12' },
    ],
    surgeries: [
      { id: 1, procedure_name: 'Tangential excision and STSG', scheduled_date: '2026-12-14', actual_end_time: '2026-12-14T13:00:00', status: 'completed', primary_surgeon: 'Dr Test Consultant', post_op_notes: 'Graft secured with staples' },
      { id: 2, procedure_name: 'Graft check and redressing', scheduled_date: '2026-12-22', status: 'scheduled', primary_surgeon: 'Dr Test Registrar' },
    ],
    wounds: [{ id: 'w1', label: 'Left thigh burn', wound_type: 'burn', anatomical_location: 'thigh', body_side: 'left', status: 'active', date_first_seen: '2026-12-10' }],
    woundAssessments: [
      { id: 'a1', wound_id: 'w1', assessed_at: '2026-12-10T17:00:00', area_cm2: '120', granulation_pct: 20, slough_pct: 50, necrotic_pct: 30, dressing_type: 'Silver sulfadiazine', dressing_frequency: 'daily', assessed_by: 'Dr Test House', photoSrc: 'data:image/jpeg;base64,AAA', clinical_description: 'Mixed depth burn' },
      { id: 'a2', wound_id: 'w1', assessed_at: '2026-12-18T10:00:00', area_cm2: 80, granulation_pct: 80, epithelial_pct: 20, signs_of_infection: ['none'], dressing_type: 'Paraffin gauze', dressing_frequency: 'every 3 days', assessed_by: 'Dr Test Registrar', photoSrc: 'data:image/jpeg;base64,BBB' },
    ],
    woundHealing,
    photos: [{ ref: 'p1', src: 'data:image/jpeg;base64,CCC', caption: 'Donor site day 4', takenBy: 'Dr Test House', capturedAt: '2026-12-18T11:00:00' }],
    wardRounds: [{ id: 9, round_date: '2026-12-19', round_time: '08:30', round_type: 'consultant_round', reviewing_doctor: 'Dr Test Consultant', clinical_notes: ROUND_NOTE, follow_up_plan: 'Continue dressings', next_review_date: '2026-12-21' }],
    mdtDocs: [{ id: 3, team_name: 'Physiotherapy', documenter_name: 'Physio Test', content: 'Range of movement exercises twice daily', created_at: '2026-12-17T12:00:00' }],
    risks: [{ id: 1, assessment_type: 'dvt', total_score: 5, risk_level: 'high', assessed_at: '2026-12-10T18:00:00', assessed_by: 'Dr Test House' }],
    ...over,
  };
}

const allText = (b: Briefing) => JSON.stringify(b.slides);
const ids = (b: Briefing) => b.slides.map((s) => s.id);

describe('buildBriefing', () => {
  it('is deterministic: the same record gives the same deck', () => {
    expect(JSON.stringify(buildBriefing(record(), NOW))).toBe(JSON.stringify(buildBriefing(record(), NOW)));
  });

  it('gives every slide a unique id', () => {
    const b = buildBriefing(record(), NOW);
    expect(new Set(ids(b)).size).toBe(b.slides.length);
  });

  it('keeps slide ids stable when a new entry arrives', () => {
    const before = ids(buildBriefing(record(), NOW));
    const more = record();
    more.vitals = [...more.vitals!, { date: '2026-12-20T08:00:00', temperature: 37, pulse: 88 }];
    const after = new Set(ids(buildBriefing(more, NOW)));
    for (const id of before) expect(after.has(id)).toBe(true);
  });

  it('puts the sections in the briefing order, starting with the title and ending with the summary', () => {
    const order = buildBriefing(record(), NOW).slides.map((s) => s.section);
    expect(order[0]).toBe('title');
    expect(order[order.length - 1]).toBe('summary');
    const first = (s: string) => order.indexOf(s as any);
    expect(first('glance')).toBeLessThan(first('safety'));
    expect(first('safety')).toBeLessThan(first('medicines'));
    expect(first('medicines')).toBeLessThan(first('labs'));
    expect(first('wounds')).toBeLessThan(first('wound_monitor'));
    expect(first('reviews')).toBeLessThan(first('course'));
  });

  it('never overflows a slide: bullets, table rows and chart points are capped', () => {
    const many = record({
      problems: Array.from({ length: 20 }, (_, i) => ({ id: i, label: `Problem ${i}`, status: 'active' })),
      labResults: Array.from({ length: 30 }, (_, i) => ({ id: i, test_name: `Test ${i}`, result_value: i, result_date: '2026-12-15' })),
    });
    const b = buildBriefing(many, NOW);
    for (const s of b.slides) {
      for (const x of s.blocks) {
        if (x.kind === 'bullets' || x.kind === 'steps') expect(x.items.length).toBeLessThanOrEqual(PER_SLIDE);
        if (x.kind === 'table') expect(x.rows.length).toBeLessThanOrEqual(ROWS_PER_SLIDE);
        if (x.kind === 'kv') expect(x.rows.length).toBeLessThanOrEqual(ROWS_PER_SLIDE);
        if (x.kind === 'chart') for (const ser of x.series) expect(ser.points.length).toBeLessThanOrEqual(MAX_POINTS);
      }
    }
    expect(ids(b)).toContain('problems-2');
    expect(b.slides.find((s) => s.id === 'problems-2')!.title).toMatch(/Problems \(2 of 3\)/);
  });

  it('quotes the doctors exactly, on the review slide and in the course', () => {
    const b = buildBriefing(record(), NOW);
    const round = b.slides.find((s) => s.id === 'ward-round-9')!;
    expect(JSON.stringify(round.blocks)).toContain(`“${ROUND_NOTE}”`);
    expect(b.slides.filter((s) => s.section === 'course').some((s) => JSON.stringify(s.blocks).includes(ROUND_NOTE))).toBe(true);
  });

  it('long quotes are split without changing a word', () => {
    const long = Array.from({ length: 60 }, (_, i) => `Sentence number ${i} about the wound.`).join(' ');
    expect(quoteChunks(long, 450).join(' ')).toBe(long);
  });

  it('builds the course in date order, day by day from admission', () => {
    const d = record();
    const entries = courseEntries(d);
    for (let i = 1; i < entries.length; i++) expect(entries[i].at).toBeGreaterThanOrEqual(entries[i - 1].at);
    const course = buildBriefing(d, NOW).slides.filter((s) => s.section === 'course');
    expect(course[0].subtitle).toMatch(/^Day 0 · 10 Dec 2026/);
    expect(JSON.stringify(course[0].blocks)).toMatch(/Admitted \(Dr Test House\)/);
    const days = course.map((s) => s.id.replace(/^course-(\d{8}).*$/, '$1'));
    expect([...days]).toEqual([...days].sort());
    // Everything is in it: operation, wound assessment, photograph, MDT, lab result, prescription.
    const text = JSON.stringify(course);
    for (const k of ['Operation', 'Wound assessment', 'Clinical photograph', 'MDT: Physiotherapy', 'Lab result', 'Prescribed']) expect(text).toContain(k);
  });

  it('keeps future bookings out of the course, and shows no made-up time on date-only entries', () => {
    const course = JSON.stringify(buildBriefing(record(), NOW).slides.filter((s) => s.section === 'course'));
    expect(course).not.toContain('Graft check and redressing');
    expect(course).toContain('Lab result: Haemoglobin: 9.1 g/dL');
    expect(course).not.toMatch(/01:00 · Lab result/);
  });

  it('shows allergies, high risk scores and dangerous problems as safety alerts', () => {
    const s = buildBriefing(record(), NOW).slides.find((x) => x.id === 'safety')!;
    const text = JSON.stringify(s.blocks);
    expect(text).toContain('Allergies: Penicillin');
    expect(text).toContain('DVT risk (Caprini): 5');
    expect(text).toContain('Dangerous problem: Hyperglycaemia');
  });

  it('lists active medicines only, spreading batch prescriptions, with stopped ones apart', () => {
    const b = buildBriefing(record(), NOW);
    const meds = b.slides.find((s) => s.id === 'medicines')!.blocks[0] as any;
    expect(meds.rows.map((r: string[]) => r[0])).toEqual(['Ceftriaxone 1g', 'Paracetamol', 'Tenofovir/Lamivudine/Dolutegravir']);
    expect(JSON.stringify(b.slides.find((s) => s.id === 'medicines-stopped'))).toContain('Metronidazole');
  });

  it('takes drug information from the drug database only', () => {
    expect(findDrug('Ceftriaxone 1g')?.id).toBe('ceftriaxone');
    expect(findDrug('Made-up-mab 5mg')).toBeNull();
    const info = buildBriefing(record(), NOW).slides.filter((s) => s.section === 'drug_info');
    expect(info.length).toBeGreaterThan(0);
    const facts = drugFacts('Ceftriaxone')!;
    expect(JSON.stringify(info)).toContain(facts.commonSideEffects[0]);
  });

  it('wound monitoring uses the monitor’s own healing figures and shows the first and latest photographs', () => {
    const b = buildBriefing(record(), NOW);
    const mon = b.slides.find((s) => s.id === 'wound-monitor-w1')!;
    expect(JSON.stringify(mon.blocks)).toContain(woundHealing(record().woundAssessments!)!.status === 'improving' ? 'Improving' : '');
    expect(mon.blocks.some((x) => x.kind === 'chart')).toBe(true);
    const ph = b.slides.find((s) => s.id === 'wound-photos-w1')!.blocks[0] as any;
    expect(ph.photos.map((p: any) => p.src)).toEqual(['data:image/jpeg;base64,AAA', 'data:image/jpeg;base64,BBB']);
    expect(ph.photos[0].caption).toMatch(/^First/);
  });

  it('notes fasting, consent and blood on planned procedures, and post-op day on the glance', () => {
    const b = buildBriefing(record(), NOW);
    expect(b.slides.find((s) => s.id === 'procedures-planned')!.notes.join(' ')).toMatch(/fasting, consent and blood/);
    expect(JSON.stringify(b.slides.filter((s) => s.section === 'glance'))).toContain('post-op day 5');
  });

  it('leaves out sections with no data', () => {
    const b = buildBriefing({ patient: { id: 1, first_name: 'Bo', last_name: 'Testperson', hospital_number: 'TST/0001' } }, NOW);
    expect(b.outpatient).toBe(true);
    expect(b.where).toBe('Clinic');
    const sections = new Set(b.slides.map((s) => s.section));
    for (const s of ['medicines', 'labs', 'vitals', 'wounds', 'course', 'problems', 'photos', 'reviews']) expect(sections.has(s as any)).toBe(false);
    expect(sections.has('title')).toBe(true);
    expect(sections.has('safety')).toBe(true);
  });
});

describe('privacy filters', () => {
  it('withoutPhotos replaces photographs with a count line and keeps everything else', () => {
    const b = buildBriefing(record(), NOW);
    const f = withoutPhotos(b);
    expect(f.slides.some((s) => s.blocks.some((x) => x.kind === 'photos'))).toBe(false);
    expect(JSON.stringify(f.slides.find((s) => s.id === 'wound-photos-w1'))).toContain('2 photographs: shown only to signed-in staff');
    expect(f.slides.length).toBe(b.slides.length);
    expect(allText(f)).not.toContain('base64');
  });

  it('withoutSensitive removes every mention of the sensitive condition and nothing else', () => {
    const b = buildBriefing(record(), NOW);
    expect(allText(b)).toMatch(/HIV|Dolutegravir/);
    const f = withoutSensitive(b);
    const text = allText(f);
    expect(text).not.toMatch(/HIV|Retroviral|Dolutegravir|viral load/i);
    // Unrelated content survives.
    expect(text).toContain('Ceftriaxone 1g');
    expect(text).toContain('Type 2 diabetes');
    expect(text).toContain(ROUND_NOTE);
    expect(f.slides[0].section).toBe('title');
  });

  it('a slide titled with the condition is renamed, and an emptied slide is dropped', () => {
    const b: Briefing = { setting: 'ward', patientName: 'X', where: 'Clinic', builtAt: NOW, slides: [
      { id: 'title', section: 'title', title: 'X', blocks: [], notes: [] },
      { id: 'a', section: 'aims', title: 'HIV care', blocks: [{ kind: 'bullets', items: ['Clinic review', 'HIV clinic letter'] }], notes: [] },
      { id: 'b', section: 'aims', title: 'Other', blocks: [{ kind: 'bullets', items: ['CD4 count due'] }], notes: [] },
    ] as Slide[] };
    const f = withoutSensitive(b);
    expect(f.slides.map((s) => s.id)).toEqual(['title', 'a']);
    expect(f.slides[1].title).toBe('Care plan');
    expect((f.slides[1].blocks[0] as any).items).toEqual(['Clinic review']);
  });
});
