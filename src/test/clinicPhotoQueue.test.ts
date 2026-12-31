/**
 * Clinic photos wait on the device, grouped by patient and wound, until they
 * are identified and measured.
 */
import 'fake-indexeddb/auto';
import fs from 'fs';
import { describe, it, expect, beforeEach } from 'vitest';
import { db } from '../db/database';
import {
  addClinicPhoto, listWaitingPhotos, groupClinicPhotos, assignGroupPatient, setPhotoWound, finishPhoto,
  purgeDonePhotos, countWaitingPhotos, clearFinishedGroups, photoFile, KEEP_DONE_DAYS,
} from '../services/clinicPhotoQueue';

const blob = () => new Blob([new Uint8Array(2000)], { type: 'image/jpeg' });
const add = (o: any) => addClinicPhoto({ session_id: 's1', group_no: 1, wound_no: 1, blob: blob(), width: 10, height: 10, ...o });

beforeEach(async () => { await db.table('clinic_photos').clear(); });

describe('clinic photo queue', () => {
  it('groups by patient, ID photos apart, wounds in order, oldest clinic first', async () => {
    await add({ group_no: 1, is_id_photo: true, note: 'Bed 4', captured_at: '2026-12-16T09:00:00Z' });
    await add({ group_no: 1, wound_no: 2, captured_at: '2026-12-16T09:02:00Z' });
    await add({ group_no: 1, wound_no: 1, captured_at: '2026-12-16T09:01:00Z' });
    await add({ group_no: 2, wound_no: 1, captured_at: '2026-12-16T09:10:00Z' });
    const g = groupClinicPhotos(await listWaitingPhotos());
    expect(g.map(x => x.group_no)).toEqual([1, 2]);
    expect(g[0].note).toBe('Bed 4');
    expect(g[0].idPhotos).toHaveLength(1);
    expect(g[0].idPhotos[0].wound_no).toBe(0);
    expect(g[0].woundPhotos.map(p => p.wound_no)).toEqual([1, 2]);
    expect(await countWaitingPhotos()).toBe(4);
  });

  it('identifying the patient labels every photo of the group; a different patient clears the chosen wounds', async () => {
    const a = await add({ wound_no: 1 });
    await add({ is_id_photo: true });
    let [g] = groupClinicPhotos(await listWaitingPhotos());
    await assignGroupPatient(g, 501, 'Test Patient (PT-501)', 'PT-501');
    await setPhotoWound(a.id, 91);
    [g] = groupClinicPhotos(await listWaitingPhotos());
    expect(g.patient_id).toBe(501);
    expect(g.patient_hospital_number).toBe('PT-501');
    expect(g.woundPhotos[0].wound_id).toBe(91);
    await assignGroupPatient(g, 502, 'Other Test (PT-502)', 'PT-502');
    [g] = groupClinicPhotos(await listWaitingPhotos());
    expect(g.woundPhotos[0].wound_id).toBeNull();
  });

  it('measured photos leave the list but stay on the device for the keep period', async () => {
    const a = await add({});
    await finishPhoto(a.id);
    expect(await countWaitingPhotos()).toBe(0);
    expect(await db.table('clinic_photos').count()).toBe(1);
    expect(await purgeDonePhotos(Date.now() + (KEEP_DONE_DAYS - 1) * 86400_000)).toBe(0);
    expect(await purgeDonePhotos(Date.now() + (KEEP_DONE_DAYS + 1) * 86400_000)).toBe(1);
    expect(await db.table('clinic_photos').count()).toBe(0);
  });

  it('an identified patient with every wound measured: the ID photo goes too', async () => {
    const w = await add({});
    await add({ is_id_photo: true });
    const [g] = groupClinicPhotos(await listWaitingPhotos());
    await assignGroupPatient(g, 501, 'Test', null);
    await finishPhoto(w.id);
    await clearFinishedGroups();
    expect(await countWaitingPhotos()).toBe(0);
  });

  it('an unidentified ID photo is never cleared on its own', async () => {
    await add({ is_id_photo: true });
    await clearFinishedGroups();
    expect(await countWaitingPhotos()).toBe(1);
  });

  it('the photo opens as a file dated when it was taken', async () => {
    const a = await add({ captured_at: '2026-12-16T09:00:00Z' });
    const f = photoFile(a);
    expect(f.lastModified).toBe(Date.parse('2026-12-16T09:00:00Z'));
    expect(f.type).toBe('image/jpeg');
  });
});

describe('the monitor wiring', () => {
  const page = fs.readFileSync('src/pages/WoundProgressMonitorPage.tsx', 'utf8');
  it('the assessment keeps the clinic photo\'s time, and the photo opens in the tracer', () => {
    // A clinic photo wins over a photo picked from the patient's photos.
    expect(page).toMatch(/const photo = initialPhoto \?\?/);
    // The clinic photo's own time is kept; with no recorded time the clinician
    // must enter the date (never today's date by assumption, owner 31 Dec 2026).
    expect(page).toMatch(/capturedAt: initialPhoto\.capturedAt \|\| null, dateKnown: !!initialPhoto\.capturedAt/);
    expect(page).toMatch(/assessmentDateFor\(photoDated, takenOn\)/);
    expect(page).toMatch(/assessed_at: when\.iso/);
    expect(page).not.toMatch(/assessed_at: photo\?\.capturedAt \|\| new Date\(\)/);
    expect(page).toMatch(/initialFile=\{photo\?\.file \?\? null\}/);
    expect(page).toMatch(/await finishPhoto\(measuring\.photo\.id\)/);
  });
  it('clinic photos never go through the auto-uploading wound image store', () => {
    const q = fs.readFileSync('src/services/clinicPhotoQueue.ts', 'utf8');
    expect(q).not.toMatch(/putLocalImage|woundImageStore|apiClient/);
  });
});
