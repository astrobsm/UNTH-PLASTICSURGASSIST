/**
 * Every patient photograph carries when it was taken and where: the body site,
 * the place (ward/clinic/theatre) and the phone's GPS position when allowed.
 * And wherever a photograph is asked for, one of the patient's own can be
 * chosen instead. Fictional data only.
 */
import 'fake-indexeddb/auto';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';

const remote = vi.hoisted(() => ({ list: vi.fn(), resolve: vi.fn(), post: vi.fn(), saveOrQueue: vi.fn(), pending: null as null | (() => Promise<any[]>) }));
// fake-indexeddb does not hand Blobs back as Blobs: the upload test feeds its pending row directly.
vi.mock('../services/woundImageStore', async (orig) => {
  const real = await orig<any>();
  return { ...real, listPendingUploads: (n?: number) => (remote.pending ? remote.pending() : real.listPendingUploads(n)) };
});
vi.mock('../services/woundImageSync', async (orig) => ({
  ...(await orig<object>()),
  listRemoteImages: remote.list,
  resolveWoundImageUrl: remote.resolve,
}));
vi.mock('../services/apiClient', async (orig) => {
  const real = await orig<any>();
  return { ...real, apiClient: { ...real.apiClient, post: remote.post, saveOrQueue: remote.saveOrQueue } };
});

import { db } from '../db/database';
import { putLocalImage } from '../services/woundImageStore';
import { listPatientPhotos, setPhotoLocation } from '../services/patientPhotos';
import {
  capturedAtOf, formatLocation, locationStamp, rememberPlace, rememberedPlace, setGpsEnabled,
} from '../services/photoLocation';
import { PatientPhotoPicker } from '../components/wound/PatientPhotoPicker';
import { ChoosePatientPhoto } from '../components/photos/ChoosePatientPhoto';

const blob = () => new Blob([new Uint8Array(16)], { type: 'image/jpeg' });
const meta = (over: Record<string, unknown>) => ({
  ref: 'r', kind: 'clinical', mime_type: 'image/jpeg', width: 640, height: 480, captured_at: null,
  assessment_id: null, wound_id: null, patient_id: 7, remote_path: '/wound-images?ref=r', caption: null, taken_by_name: null, ...over,
});

let gpsCalls = 0;
function fakeGps(ok: boolean) {
  gpsCalls = 0;
  vi.stubGlobal('navigator', {
    ...navigator,
    onLine: true,
    geolocation: {
      getCurrentPosition: (yes: PositionCallback, no: PositionErrorCallback) => {
        gpsCalls++;
        if (ok) yes({ coords: { latitude: 6.4281, longitude: 7.5052, accuracy: 18.4 } } as GeolocationPosition);
        else no({ code: 1 } as GeolocationPositionError);
      },
    },
  });
}

beforeEach(async () => {
  await db.table('wound_images').clear();
  localStorage.clear();
  remote.list.mockReset(); remote.resolve.mockReset(); remote.post.mockReset(); remote.saveOrQueue.mockReset();
  remote.resolve.mockResolvedValue('data:image/jpeg;base64,AAAA');
  vi.stubGlobal('fetch', vi.fn(async () => ({ blob: async () => blob() })));
});
afterEach(() => { vi.unstubAllGlobals(); });

describe('locationStamp', () => {
  it('stamps the remembered place and the GPS position for a photograph taken now', async () => {
    fakeGps(true);
    rememberPlace('Ward 6A');
    expect(rememberedPlace()).toBe('Ward 6A');
    const l = await locationStamp({ bodySite: ' Left heel ' });
    expect(l).toMatchObject({ bodySite: 'Left heel', place: 'Ward 6A', latitude: 6.4281, longitude: 7.5052, accuracyM: 18 });
    expect(formatLocation(l)).toBe('Left heel · Ward 6A · GPS 6.42810, 7.50520 (±18 m)');
  });

  it('gives an old gallery photograph no GPS: where the phone is now says nothing about then', async () => {
    fakeGps(true);
    const l = await locationStamp({ capturedAt: '2026-01-02T10:00:00Z' });
    expect(l.latitude).toBeNull();
  });

  it('keeps a position or place passed in (a picked photo keeps its own), and respects GPS off or refused', async () => {
    fakeGps(true);
    rememberPlace('Ward 6A');
    // A picked photo with no recorded place or GPS: stays without, never borrows today's.
    expect(await locationStamp({ place: null, latitude: null, longitude: null })).toMatchObject({ place: null, latitude: null });
    expect(gpsCalls).toBe(0);
    setGpsEnabled(false);
    expect((await locationStamp({})).latitude).toBeNull();
    setGpsEnabled(true);
    fakeGps(false);
    expect((await locationStamp({})).latitude).toBeNull();
    expect(formatLocation({})).toBe('Site not recorded · Place not recorded');
  });

  it("takes a file's own time; an implausible one is now", () => {
    const old = new File([blob()], 'a.jpg', { lastModified: Date.parse('2026-11-30T07:15:00Z') });
    expect(capturedAtOf(old)).toBe('2026-11-30T07:15:00.000Z');
    const bogus = new File([blob()], 'b.jpg', { lastModified: 0 });
    expect(Math.abs(Date.parse(capturedAtOf(bogus)) - Date.now())).toBeLessThan(5000);
  });
});

describe('the photograph store keeps the location', () => {
  it('saves it with the photograph, but not with a scanned document page', async () => {
    fakeGps(true);
    rememberPlace('Plastic surgery clinic');
    await putLocalImage({ blob: blob(), kind: 'clinical', width: 1, height: 1, patientId: 7, ref: 'p1', bodySite: 'Sacrum' });
    await putLocalImage({ blob: blob(), kind: 'scan', width: 1, height: 1, ref: 's1' } as any);
    const p1 = await db.table('wound_images').where('ref').equals('p1').first();
    expect(p1).toMatchObject({ body_site: 'Sacrum', place: 'Plastic surgery clinic', latitude: 6.4281, longitude: 7.5052, location_accuracy_m: 18 });
    const s1 = await db.table('wound_images').where('ref').equals('s1').first();
    expect(s1.place ?? null).toBeNull();
    expect(s1.latitude ?? null).toBeNull();
  });

  it('uploads it with the photograph', async () => {
    fakeGps(true);
    await putLocalImage({ blob: blob(), kind: 'clinical', width: 1, height: 1, patientId: 7, ref: 'up1', bodySite: 'Left heel', place: 'Ward 2' });
    remote.post.mockResolvedValue({ ref: 'up1', remote_path: '/wound-images?ref=up1' });
    const row = await db.table('wound_images').where('ref').equals('up1').first();
    remote.pending = async () => [{ ...row, blob: blob() }];
    const { syncPendingWoundImages } = await import('../services/woundImageSync');
    const res = await syncPendingWoundImages();
    expect(remote.post).toHaveBeenCalledWith('/wound-images', expect.objectContaining({
      ref: 'up1', body_site: 'Left heel', place: 'Ward 2', latitude: 6.4281, longitude: 7.5052, location_accuracy_m: 18,
    }));
    remote.pending = null;
  });

  it('lists it, takes a correction made on another device, and corrects it here (server too once uploaded)', async () => {
    fakeGps(false);
    await putLocalImage({ blob: blob(), kind: 'clinical', width: 1, height: 1, patientId: 7, ref: 'c1', bodySite: 'Leg', place: 'Ward 1', capturedAt: '2026-12-20T08:00:00Z' });
    remote.list.mockResolvedValue([
      meta({ ref: 'c1', body_site: 'Right shin', place: 'Ward 1' }),
      meta({ ref: 'srv', captured_at: '2026-12-21T08:00:00Z', body_site: 'Sacrum', place: 'ICU', latitude: 6.4, longitude: 7.5, location_accuracy_m: 30 }),
    ]);
    const { photos } = await listPatientPhotos(7);
    expect(photos.find((p) => p.ref === 'c1')).toMatchObject({ bodySite: 'Right shin', place: 'Ward 1' });
    expect(photos.find((p) => p.ref === 'srv')).toMatchObject({ bodySite: 'Sacrum', place: 'ICU', latitude: 6.4, accuracyM: 30 });

    // Not yet uploaded: changed here only (it travels with the upload).
    await setPhotoLocation('c1', { bodySite: 'Right shin, anterior' });
    expect((await db.table('wound_images').where('ref').equals('c1').first()).body_site).toBe('Right shin, anterior');
    expect(remote.saveOrQueue).not.toHaveBeenCalled();
    // Only on the server: corrected there.
    await setPhotoLocation('srv', { place: 'Theatre' });
    expect(remote.saveOrQueue).toHaveBeenCalledWith('/wound-images?ref=srv', { place: 'Theatre' }, 'PATCH');
  });
});

describe('choosing one of the patient\'s photographs', () => {
  it('shows each photograph\'s time, site and place, and hands back its location with the file', async () => {
    remote.list.mockResolvedValue([
      meta({ ref: 'clin', captured_at: '2026-12-20T08:00:00Z', caption: 'Sacral area', body_site: 'Sacrum', place: 'Ward 6A', latitude: 6.43, longitude: 7.5, location_accuracy_m: 12 }),
      meta({ ref: 'bare', captured_at: '2026-12-19T08:00:00Z' }),
    ]);
    const onPick = vi.fn();
    render(<PatientPhotoPicker patientId={7} onPick={onPick} onClose={() => undefined} />);
    await waitFor(() => expect(screen.getAllByTestId('patient-photo')).toHaveLength(2));
    const [clin, bare] = screen.getAllByTestId('patient-photo');
    expect(clin).toHaveTextContent('Sacrum');
    expect(clin).toHaveTextContent('Ward 6A · GPS');
    expect(bare).toHaveTextContent('Site not recorded');
    expect(bare).toHaveTextContent('Place not recorded');
    fireEvent.click(clin);
    await waitFor(() => expect(onPick).toHaveBeenCalled());
    expect(onPick.mock.calls[0][0]).toMatchObject({ ref: 'clin', kind: 'clinical', bodySite: 'Sacrum', place: 'Ward 6A', latitude: 6.43, accuracyM: 12 });
  });

  it('the button opens the photographs in a dialog, and is absent when there is no patient yet', async () => {
    remote.list.mockResolvedValue([meta({ ref: 'clin', captured_at: '2026-12-20T08:00:00Z' })]);
    const onPick = vi.fn();
    const { rerender } = render(<ChoosePatientPhoto patientId={null} onPick={onPick} />);
    expect(screen.queryByTestId('choose-patient-photo')).toBeNull();
    rerender(<ChoosePatientPhoto patientId="7" onPick={onPick} />);
    fireEvent.click(screen.getByTestId('choose-patient-photo'));
    expect(screen.getByRole('dialog', { name: "The patient's photographs" })).toBeInTheDocument();
    fireEvent.click(await screen.findByTestId('patient-photo'));
    await waitFor(() => expect(onPick).toHaveBeenCalled());
    expect(onPick.mock.calls[0][0].file).toBeInstanceOf(File);
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
