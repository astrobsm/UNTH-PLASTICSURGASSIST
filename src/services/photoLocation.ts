/**
 * Where a photograph was taken, stamped on every patient photograph.
 *
 * Owner's choice (28 Dec): "location" means BOTH
 *   - the body site (e.g. "Left heel"), entered on the capturing screen or
 *     known from the wound/graft being photographed, and
 *   - the place it was taken: a ward, clinic or theatre (remembered on this
 *     device, so a clinician on a ward round chooses it once), plus the phone's
 *     GPS position when the browser allows it.
 * The date and time stamp is captured_at, already kept for every photograph.
 *
 * GPS never blocks a capture: a recent fix is reused, otherwise the capture
 * waits at most a moment and saves without one. A photograph picked from the
 * gallery that was taken long ago gets no GPS (where the phone is now says
 * nothing about where it was then). Turned off per device with setGpsEnabled.
 */
import { UNTH_WARDS } from '../config/wards';

export interface PhotoLocation {
  bodySite?: string | null;
  place?: string | null;
  latitude?: number | null;
  longitude?: number | null;
  accuracyM?: number | null;
}

/** Places offered in the "Taken at" list (free text is accepted too). */
export const PHOTO_PLACES: readonly string[] = [
  'Plastic surgery clinic', 'Dressing clinic', 'Outpatient clinic', 'Theatre', 'Surgical Emergency',
  'Home visit', ...UNTH_WARDS.map((w) => w.name).filter((n) => n !== 'Surgical Emergency'),
];

/** Common body sites, offered as suggestions (free text is accepted). */
export const BODY_SITES: readonly string[] = [
  'Scalp', 'Face', 'Forehead', 'Nose', 'Lip', 'Ear', 'Neck', 'Anterior chest', 'Breast', 'Back', 'Abdomen', 'Sacrum', 'Buttock',
  'Perineum', 'Groin', 'Shoulder', 'Axilla', 'Arm', 'Elbow', 'Forearm', 'Wrist', 'Hand (dorsum)', 'Palm', 'Finger', 'Thumb',
  'Hip', 'Thigh', 'Knee', 'Leg', 'Shin', 'Calf', 'Ankle', 'Malleolus', 'Heel', 'Foot (dorsum)', 'Sole', 'Toe', 'Big toe', 'Trochanter',
];

const PLACE_KEY = 'psa.photo.place';
const GPS_KEY = 'psa.photo.gps';
/** A gallery photo older than this was not taken where the phone is now. */
const GPS_FRESH_CAPTURE_MS = 30 * 60 * 1000;
/** Reuse a fix this recent instead of asking the GPS again. */
const FIX_MAX_AGE_MS = 10 * 60 * 1000;

const store = (): Storage | null => { try { return typeof localStorage !== 'undefined' ? localStorage : null; } catch { return null; } };

export function rememberedPlace(): string | null {
  return store()?.getItem(PLACE_KEY) || null;
}
export function rememberPlace(place: string | null | undefined): void {
  const s = store(); if (!s) return;
  const p = (place || '').trim();
  if (p) s.setItem(PLACE_KEY, p.slice(0, 160)); else s.removeItem(PLACE_KEY);
}

export function gpsEnabled(): boolean { return store()?.getItem(GPS_KEY) !== 'off'; }
/** Turning GPS off also forgets the last position held in memory. */
export function setGpsEnabled(on: boolean): void { store()?.setItem(GPS_KEY, on ? 'on' : 'off'); if (!on) lastFix = null; }

interface Fix { latitude: number; longitude: number; accuracyM: number | null; at: number }
let lastFix: Fix | null = null;
let inflight: Promise<Fix | null> | null = null;

function askGps(timeoutMs: number): Promise<Fix | null> {
  const geo = typeof navigator !== 'undefined' ? navigator.geolocation : undefined;
  if (!geo?.getCurrentPosition) return Promise.resolve(null);
  return new Promise((resolve) => {
    try {
      geo.getCurrentPosition(
        (p) => {
          lastFix = { latitude: p.coords.latitude, longitude: p.coords.longitude, accuracyM: Number.isFinite(p.coords.accuracy) ? Math.round(p.coords.accuracy) : null, at: Date.now() };
          resolve(lastFix);
        },
        () => resolve(null),
        { enableHighAccuracy: false, maximumAge: FIX_MAX_AGE_MS, timeout: timeoutMs },
      );
    } catch { resolve(null); }
  });
}

/** The phone's position: a recent one at once, else wait at most `maxWaitMs`. Null when unavailable, refused or off. */
export async function quickFix(maxWaitMs = 2500): Promise<Fix | null> {
  if (!gpsEnabled()) return null;
  if (lastFix && Date.now() - lastFix.at < FIX_MAX_AGE_MS) return lastFix;
  inflight ??= askGps(15000).finally(() => { inflight = null; });
  return Promise.race([inflight, new Promise<null>((r) => setTimeout(() => r(null), maxWaitMs))]);
}

/** Start finding the position early (e.g. when a camera screen opens), so the capture does not wait. */
export function warmLocation(): void { void quickFix(0); }

/**
 * The location to save with a photograph. Fields passed in win; the place
 * falls back to the one remembered on this device; GPS is added only for a
 * photograph taken now (not an old gallery photo).
 */
export async function locationStamp(given: PhotoLocation & { capturedAt?: string | null }): Promise<PhotoLocation> {
  const out: PhotoLocation = {
    bodySite: given.bodySite?.trim() || null,
    place: given.place !== undefined ? (given.place?.trim() || null) : rememberedPlace(),
    latitude: given.latitude ?? null,
    longitude: given.longitude ?? null,
    accuracyM: given.accuracyM ?? null,
  };
  if (out.latitude == null && given.latitude === undefined) {
    const t = given.capturedAt ? new Date(given.capturedAt).getTime() : Date.now();
    if (Number.isFinite(t) && Math.abs(Date.now() - t) <= GPS_FRESH_CAPTURE_MS) {
      const fix = await quickFix();
      if (fix) { out.latitude = fix.latitude; out.longitude = fix.longitude; out.accuracyM = fix.accuracyM; }
    }
  }
  return out;
}

/**
 * When a picked file was taken. A gallery file's lastModified is when the
 * camera wrote it; a fresh capture's is now. Implausible values give now.
 */
export function capturedAtOf(file: File | Blob): string {
  const t = (file as File).lastModified;
  if (typeof t === 'number' && t > Date.UTC(2000, 0, 1) && t <= Date.now() + 60_000) return new Date(t).toISOString();
  return new Date().toISOString();
}

export const formatWhen = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleString([], { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : 'Date not recorded';

export const formatGps = (lat?: number | null, lng?: number | null, acc?: number | null) =>
  lat == null || lng == null ? '' : `GPS ${lat.toFixed(5)}, ${lng.toFixed(5)}${acc != null ? ` (±${Math.round(acc)} m)` : ''}`;

/** A map link for the GPS position (opened only when the clinician taps it). */
export const mapLink = (lat: number, lng: number) => `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=18/${lat}/${lng}`;

/** One line: "Left heel · Ward 6A · GPS 6.43210, 7.50120 (±20 m)". */
export function formatLocation(l: PhotoLocation): string {
  return [l.bodySite || 'Site not recorded', l.place || 'Place not recorded', formatGps(l.latitude, l.longitude, l.accuracyM)].filter(Boolean).join(' · ');
}
