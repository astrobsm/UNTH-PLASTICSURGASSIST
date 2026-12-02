/**
 * Every section of the encounter record must reach the server, so it can be
 * seen on any device. These guard the places that once kept a record on the
 * device that made it and nowhere else.
 */
import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(__dirname, '../..');
const read = (p: string) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const profile = read('src/pages/PatientProfile.tsx');
const photos = read('src/components/ClinicalPhotosTab.tsx');
const photoService = read('src/services/clinicalPhotoService.ts');
const transfusions = read('src/services/bloodTransfusionService.ts');
const api = read('src/services/apiClient.ts');

describe('nothing in the encounter record lives on one device only', () => {
  it('clinical photographs go to the server, not localStorage', () => {
    expect(photos + profile).not.toMatch(/localStorage\.setItem\(`clinical_photos_/);
    expect(photoService).toContain("kind: 'clinical'");
    expect(photoService).toContain('syncPendingWoundImages');
    expect(photoService).toContain('listRemoteImages');
  });

  it('photographs saved the old way are moved into the upload queue, keeping their ids', () => {
    expect(photoService).toContain('export async function migrateLegacyPhotos');
    expect(photoService).toContain('ref: p.id');
  });

  it('a save the server fails is queued for retry, not kept on the device', () => {
    expect(api).toContain('async saveOrQueue');
    expect(profile).toContain("apiClient.saveOrQueue('/vital-signs'");
    expect(profile).toContain("apiClient.saveOrQueue<{ upload: any }>('/investigation-uploads'");
    expect(profile).toContain("apiClient.saveOrQueue('/treatment-plans'");
    // The scanned-plan fallback wrote a copy nothing ever read.
    expect(profile).not.toMatch(/localStorage\.setItem\(`treatment_plans_/);
  });

  it("a patient's first offline vital signs are sent too", () => {
    // The retry used to run only when the server already had readings.
    expect(profile).not.toContain('if (stored && data.length > 0)');
  });

  it('a transfusion is sent whether or not the device was online when it was saved', () => {
    expect(transfusions).not.toMatch(/if \(navigator\.onLine\) \{\s*pushTransfusionToServer/);
    expect(transfusions).toContain('synced: false');
    expect(transfusions).toContain('unsyncedFor(patientId)');
  });

  it('a photograph only queued is not shown as shared', () => {
    expect(read('src/services/woundImageSync.ts')).toContain('(saved as any)?._queued');
  });
});
