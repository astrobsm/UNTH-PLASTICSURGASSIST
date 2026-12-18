/**
 * One ward list everywhere; change a patient's ward; express-discharge a
 * patient who has already left.
 */
import 'fake-indexeddb/auto';
import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { db } from '../db/database';
import { apiClient } from '../services/apiClient';
import { canonicalWard, bedsFor, WARD_NAMES } from '../config/wards';
import WardSelect from '../components/WardSelect';
import { moveWard, expressDischarge, dischargeDateProblem, expressNote } from '../services/wardMoves';

describe('the ward list', () => {
  it('recognises a ward typed or stored differently, including old registration ids', () => {
    expect(canonicalWard('ward 2 ')).toBe('Ward 2');
    expect(canonicalWard('WARD 6a')).toBe('Ward 6A');
    expect(canonicalWard('ward_2')).toBe('Ward 2');
    expect(canonicalWard('private_suite_pink')).toBe('Private Suite - Pink Room');
    expect(canonicalWard('Plastic Surgery Ward')).toBeNull();
    expect(canonicalWard('')).toBeNull();
  });
  it('gives the beds of a ward', () => {
    expect(bedsFor('Ward 2').slice(0, 2)).toEqual(['W2-1', 'W2-2']);
    expect(bedsFor('ward 2')).toHaveLength(20);
    expect(bedsFor('Somewhere')).toEqual([]);
  });
});

describe('WardSelect', () => {
  it('offers only the list, and shows a canonical match selected', () => {
    const onChange = vi.fn();
    render(<WardSelect value="ward 2" onChange={onChange} />);
    const sel = screen.getByLabelText('Ward') as HTMLSelectElement;
    expect(sel.value).toBe('Ward 2');
    expect(sel.options).toHaveLength(WARD_NAMES.length + 1);
    fireEvent.change(sel, { target: { value: 'ICU' } });
    expect(onChange).toHaveBeenCalledWith('ICU');
  });
  it('keeps an old value not on the list visible, marked for correcting', () => {
    render(<WardSelect value="Burns Ward" onChange={() => {}} />);
    expect(screen.getByRole('option', { name: 'Burns Ward (as recorded; choose from the list)' })).toBeInTheDocument();
    expect((screen.getByLabelText('Ward') as HTMLSelectElement).value).toBe('Burns Ward');
  });
});

describe('ward moves and express discharge', () => {
  let calls: { url: string; body: any; method: string }[];
  beforeEach(async () => {
    calls = [];
    await db.admissions.clear();
    vi.spyOn(apiClient, 'saveOrQueue').mockImplementation(async (url: string, body: any, method: any = 'POST') => {
      calls.push({ url, body, method });
      return {} as any;
    });
  });
  afterEach(() => { vi.restoreAllMocks(); });

  const adm = { id: 7, patient_id: 12, patient_name: 'Test Patient', hospital_number: 'TST/1', ward_location: 'Ward 2', bed_number: 'W2-3', admission_date: '2026-12-01T09:00:00', provisional_diagnosis: 'Burn' };

  it('change ward: the admission, the patient record and the transfer log', async () => {
    await db.admissions.put({ ...adm, status: 'active' } as any);
    const r = await moveWard(adm, { ward: 'Ward 9', bed: 'W9-4', reason: 'barrier nursing' }, 'Dr Test');
    expect(r.queued).toBe(false);
    expect(calls[0]).toEqual({ url: '/admissions/7', body: { ward: 'Ward 9', bed_number: 'W9-4' }, method: 'PUT' });
    expect(calls[1]).toEqual({ url: '/patients/12', body: { ward: 'Ward 9', bed_number: 'W9-4' }, method: 'PUT' });
    expect(calls[2].url).toBe('/patient-transfers');
    expect(calls[2].body).toMatchObject({ patient_id: '12', from_ward: 'Ward 2', to_ward: 'Ward 9', from_bed: 'W2-3', to_bed: 'W9-4', transfer_type: 'ward_move', reason: 'barrier nursing', authorized_by: 'Dr Test' });
    expect(((await db.admissions.get(7)) as any).ward_location).toBe('Ward 9');
  });

  it('express discharge: closes the admission and files a discharge record with the reason', async () => {
    await db.admissions.put({ ...adm, status: 'active' } as any);
    await expressDischarge(adm, { date: '2026-12-10', reason: 'absconded', note: 'not seen since Tuesday' }, 'Dr Test');
    expect(calls[0]).toEqual({ url: '/admissions/7', body: { status: 'discharged', discharge_date: '2026-12-10' }, method: 'PUT' });
    expect(calls[1].url).toBe('/discharge-summaries');
    expect(calls[1].body).toMatchObject({
      patient_id: '12', admission_id: '7', discharge_date: '2026-12-10', admission_date: '2026-12-01',
      primary_diagnosis: 'Burn', discharge_type: 'against_medical_advice', status: 'express', discharging_doctor: 'Dr Test',
    });
    expect(calls[1].body.notes).toContain('Express discharge: Absconded.');
    expect(calls[1].body.notes).toContain('not seen since Tuesday');
    expect(calls[1].body.notes).toContain('No discharge summary was written');
    expect(((await db.admissions.get(7)) as any).status).toBe('discharged');
  });

  it('a discharge record that already exists is left alone; other failures are reported', async () => {
    (apiClient.saveOrQueue as any).mockImplementation(async (url: string) => {
      if (url === '/discharge-summaries') throw Object.assign(new Error('exists'), { status: 400 });
      return {};
    });
    await expect(expressDischarge(adm, { date: '2026-12-10', reason: 'went_home', note: '' }, 'Dr Test')).resolves.toBeTruthy();
    (apiClient.saveOrQueue as any).mockImplementation(async (url: string) => {
      if (url === '/discharge-summaries') throw Object.assign(new Error('boom'), { status: 500 });
      return {};
    });
    await expect(expressDischarge(adm, { date: '2026-12-10', reason: 'went_home', note: '' }, 'Dr Test')).rejects.toThrow(/admission is closed/);
  });

  it('refuses a date in the future or before admission, before sending anything', async () => {
    expect(dischargeDateProblem('2026-12-19', adm.admission_date, new Date('2026-12-18T12:00:00'))).toMatch(/future/);
    expect(dischargeDateProblem('2026-11-30', adm.admission_date, new Date('2026-12-18T12:00:00'))).toMatch(/before the admission/);
    expect(dischargeDateProblem('2026-12-01', adm.admission_date, new Date('2026-12-18T12:00:00'))).toBeNull();
    await expect(expressDischarge(adm, { date: '2026-11-01', reason: 'died', note: '' }, 'Dr Test')).rejects.toThrow(/before the admission/);
    expect(calls).toHaveLength(0);
  });

  it('the note says who recorded it and that no summary exists', () => {
    const n = expressNote('Died', '', 'Dr Test', new Date('2026-12-18T10:00:00'));
    expect(n.startsWith('Express discharge: Died.')).toBe(true);
    expect(n).toContain('Recorded by Dr Test');
  });
});
