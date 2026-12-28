/**
 * Wound Monitor: measure one of the patient's existing photographs.
 * Fictional data only.
 */
import 'fake-indexeddb/auto';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

const remote = vi.hoisted(() => ({ list: vi.fn(), resolve: vi.fn() }));
vi.mock('../services/woundImageSync', async (orig) => ({
  ...(await orig<object>()),
  listRemoteImages: remote.list,
  resolveWoundImageUrl: remote.resolve,
}));

import { db } from '../db/database';
import { putLocalImage } from '../services/woundImageStore';
import { listPatientPhotos, measuredForWound, photoSource, patientPhotoFile } from '../services/patientPhotos';
import { PatientPhotoPicker } from '../components/wound/PatientPhotoPicker';

const blob = () => new Blob([new Uint8Array(16)], { type: 'image/jpeg' });
const meta = (over: Record<string, unknown>) => ({
  ref: 'r', kind: 'original', mime_type: 'image/jpeg', width: 640, height: 480, captured_at: null,
  assessment_id: null, wound_id: null, patient_id: 7, remote_path: '/wound-images?ref=r', caption: null, taken_by_name: null, ...over,
});

beforeEach(async () => {
  await db.table('wound_images').clear();
  remote.list.mockReset(); remote.resolve.mockReset();
  remote.resolve.mockResolvedValue('data:image/jpeg;base64,AAAA');
  vi.stubGlobal('fetch', vi.fn(async () => ({ blob: async () => blob() })));
});

describe('listPatientPhotos', () => {
  it('merges this device and the server, keeps originals and clinical photos only, newest first', async () => {
    await putLocalImage({ blob: blob(), kind: 'original', width: 1, height: 1, woundId: 3, patientId: 7, capturedAt: '2026-12-18T10:00:00Z', ref: 'local-wound' } as any);
    await putLocalImage({ blob: blob(), kind: 'overlay', width: 1, height: 1, woundId: 3, patientId: 7, ref: 'local-overlay' } as any);
    await putLocalImage({ blob: blob(), kind: 'clinical', width: 1, height: 1, patientId: 7, capturedAt: '2026-12-20T08:00:00Z', caption: 'Left leg on admission', ref: 'local-clinical' } as any);
    await putLocalImage({ blob: blob(), kind: 'original', width: 1, height: 1, patientId: 8, capturedAt: '2026-12-21T08:00:00Z', ref: 'other-patient' } as any);
    remote.list.mockResolvedValue([
      meta({ ref: 'local-wound', assessment_id: 44, wound_id: 3 }),
      meta({ ref: 'server-graft', captured_at: '2026-12-19T09:00:00Z', wound_id: 9 }),
      meta({ ref: 'server-overlay', kind: 'overlay', captured_at: '2026-12-22T09:00:00Z' }),
      meta({ ref: 'server-undated' }),
    ]);
    const { photos, remoteOk } = await listPatientPhotos(7);
    expect(remoteOk).toBe(true);
    expect(remote.list).toHaveBeenCalledWith({ patientId: 7, fresh: true });
    expect(photos.map((p) => p.ref)).toEqual(['local-clinical', 'server-graft', 'local-wound', 'server-undated']);
    expect(photos.find((p) => p.ref === 'local-wound')).toMatchObject({ assessmentId: 44, local: true });
    expect(photos.find((p) => p.ref === 'server-graft')).toMatchObject({ local: false, woundId: 9 });
    expect(photos[0].caption).toBe('Left leg on admission');
  });

  it('offline: shows this device\'s photographs and says so', async () => {
    await putLocalImage({ blob: blob(), kind: 'clinical', width: 1, height: 1, patientId: 7, ref: 'only-here' } as any);
    remote.list.mockRejectedValue(new Error('offline'));
    const { photos, remoteOk } = await listPatientPhotos(7);
    expect(remoteOk).toBe(false);
    expect(photos.map((p) => p.ref)).toEqual(['only-here']);
  });

  it('labels where each photograph came from, and which are already measured for this wound', () => {
    const base = { ref: 'x', capturedAt: null, caption: '', takenBy: '', local: true, bodySite: null, place: null, latitude: null, longitude: null, accuracyM: null };
    expect(photoSource({ ...base, kind: 'clinical', woundId: null, assessmentId: null }, 3)).toBe('Clinical photo');
    expect(photoSource({ ...base, kind: 'original', woundId: 3, assessmentId: 1 }, 3)).toBe('Already measured for this wound');
    expect(photoSource({ ...base, kind: 'original', woundId: 3, assessmentId: null }, 3)).toBe('This wound');
    expect(photoSource({ ...base, kind: 'original', woundId: 9, assessmentId: 2 }, 3)).toBe('Another wound');
    expect(measuredForWound({ ...base, kind: 'original', woundId: 3, assessmentId: 1 }, 3)).toBe(true);
    expect(measuredForWound({ ...base, kind: 'original', woundId: 9, assessmentId: 1 }, 3)).toBe(false);
  });

  it('turns a picked photograph into a file, dated when it was taken', async () => {
    const f = await patientPhotoFile({ ref: 'abc', kind: 'clinical', capturedAt: '2026-12-20T08:00:00Z', caption: '', takenBy: '', woundId: null, assessmentId: null, local: false, bodySite: null, place: null, latitude: null, longitude: null, accuracyM: null });
    expect(f).toBeInstanceOf(File);
    expect(f.type).toBe('image/jpeg');
    expect(f.lastModified).toBe(Date.parse('2026-12-20T08:00:00Z'));
    remote.resolve.mockResolvedValueOnce(null);
    await expect(patientPhotoFile({ ref: 'gone', kind: 'original', capturedAt: null, caption: '', takenBy: '', woundId: null, assessmentId: null, local: false, bodySite: null, place: null, latitude: null, longitude: null, accuracyM: null }))
      .rejects.toThrow(/could not be loaded/);
  });
});

describe('PatientPhotoPicker', () => {
  it('offers the photographs, blocks ones already measured for this wound, and hands back the pick with its date', async () => {
    remote.list.mockResolvedValue([
      meta({ ref: 'done', captured_at: '2026-12-15T09:00:00Z', wound_id: 3, assessment_id: 5 }),
      meta({ ref: 'oldref', captured_at: '2026-12-16T09:00:00Z', wound_id: null }),
      meta({ ref: 'clin', kind: 'clinical', captured_at: '2026-12-20T08:00:00Z', caption: 'Sacral area' }),
    ]);
    const onPick = vi.fn();
    render(<PatientPhotoPicker patientId={7} woundId={3} measuredRefs={['oldref']} onPick={onPick} onClose={() => undefined} />);
    await waitFor(() => expect(screen.getAllByTestId('patient-photo')).toHaveLength(3));
    const [clin, oldref, done] = screen.getAllByTestId('patient-photo');
    expect(clin).toHaveTextContent('Clinical photo');
    expect(clin).toHaveTextContent('Sacral area');
    expect(done).toBeDisabled();
    expect(oldref).toBeDisabled(); // used by this wound's assessment, though the row has no wound id
    expect(oldref).toHaveTextContent('Already measured for this wound');
    fireEvent.click(clin);
    await waitFor(() => expect(onPick).toHaveBeenCalled());
    expect(onPick.mock.calls[0][0]).toMatchObject({ ref: 'clin', capturedAt: '2026-12-20T08:00:00Z', dateKnown: true });
    expect(onPick.mock.calls[0][0].file).toBeInstanceOf(File);
  });

  it('filters by type, shows 12 at a time, and says when there are none', async () => {
    remote.list.mockResolvedValue(Array.from({ length: 15 }, (_, i) => meta({ ref: `w${i}`, captured_at: `2026-12-${String(i + 1).padStart(2, '0')}T09:00:00Z` })));
    const { unmount } = render(<PatientPhotoPicker patientId={7} woundId={3} onPick={() => undefined} onClose={() => undefined} />);
    await waitFor(() => expect(screen.getAllByTestId('patient-photo')).toHaveLength(12));
    fireEvent.click(screen.getByText(/Show more \(3 more\)/));
    expect(screen.getAllByTestId('patient-photo')).toHaveLength(15);
    fireEvent.click(screen.getByRole('tab', { name: 'Clinical photos' }));
    expect(screen.getByTestId('patient-photo-empty')).toHaveTextContent('No photographs of this type.');
    unmount();
    remote.list.mockResolvedValue([]);
    render(<PatientPhotoPicker patientId={7} woundId={3} onPick={() => undefined} onClose={() => undefined} />);
    expect(await screen.findByTestId('patient-photo-empty')).toHaveTextContent('no photographs on record yet');
  });
});
