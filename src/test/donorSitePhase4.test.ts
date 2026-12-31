/**
 * Donor site Phase 4 (owner's brief, section 8): photographs. Same-body-site
 * photos first, build-the-history order, side by side at one scale, no area
 * without a scale, and no photo thumbnails on unit-wide lists.
 * Fictional data only.
 */
import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { bodySiteWords, sameBodySite, orderForBodySite, oldestFirst } from '../services/patientPhotos';
import { sameScaleWidths } from '../components/graft/PhotoSideBySide';
import { areaFieldsFor } from '../utils/graftAreaFields';

const ph = (ref: string, bodySite: string | null, caption = '') => ({ ref, bodySite, caption });

describe('the patient photo list for a donor site', () => {
  it('reads the body part out of a site label', () => {
    expect(bodySiteWords('Left thigh donor site')).toEqual(['thigh']);
    expect(bodySiteWords('Thigh — anterior / lateral')).toEqual(['thigh']);
    expect(bodySiteWords('Right buttock')).toEqual(['buttock']);
    expect(bodySiteWords(null)).toEqual([]);
  });

  it('lists photos of the same body part first, and keeps every other photo visible in its order', () => {
    const photos = [ph('a', 'Right forearm'), ph('b', 'Left thigh'), ph('c', null, 'Thigh donor dressing day 10'), ph('d', 'Sacrum')];
    expect(orderForBodySite(photos, 'Left thigh donor site').map((p) => p.ref)).toEqual(['b', 'c', 'a', 'd']);
    expect(sameBodySite(photos[2], 'thighs')).toBe(true);
    // No body part known: unchanged.
    expect(orderForBodySite(photos, 'Donor site').map((p) => p.ref)).toEqual(['a', 'b', 'c', 'd']);
  });

  it('measures the history oldest first, undated photographs last', () => {
    const out = oldestFirst([
      { capturedAt: '2026-10-01T00:00:00Z', dateKnown: true, ref: 'oct' },
      { capturedAt: '2026-12-31T00:00:00Z', dateKnown: false, ref: 'nodate' },
      { capturedAt: '2026-07-01T00:00:00Z', dateKnown: true, ref: 'jul' },
    ]);
    expect(out.map((p) => p.ref)).toEqual(['jul', 'oct', 'nodate']);
  });
});

describe('side by side at the same scale', () => {
  it('draws 1 cm the same length in both photographs', () => {
    // A: 1000 px at 50 px/cm = 20 cm wide; B: 2000 px at 200 px/cm = 10 cm wide.
    const r = sameScaleWidths({ naturalWidth: 1000, pixelsPerCm: 50 }, { naturalWidth: 2000, pixelsPerCm: 200 }, 300)!;
    expect(r.pxPerCm).toBe(15);
    expect(r.widths).toEqual([300, 150]);
    // On screen, cm per pixel is the same: width / cm-wide.
    expect(r.widths[0] / 20).toBe(r.widths[1] / 10);
  });

  it('refuses when either photograph has no scale', () => {
    expect(sameScaleWidths({ naturalWidth: 1000, pixelsPerCm: 0 }, { naturalWidth: 1000, pixelsPerCm: 50 }, 300)).toBeNull();
  });
});

describe('no scale means no area', () => {
  const m = { areaCm2: 0, perimeterCm: 0, lengthCm: 0, widthCm: 0, scaleReliable: false, pixelsPerCm: 0 };

  it('saves an uncalibrated photograph as a visual record with no area (an uncalibrated 0 cm² read as healed)', () => {
    const f = areaFieldsFor(m, null);
    expect(f.visualOnly).toBe(true);
    expect(f.area_cm2).toBeUndefined();
    expect(f.pixels_per_cm).toBeUndefined();
  });

  it('keeps the area and the scale when calibrated, or when the clinician traced against a scale', () => {
    expect(areaFieldsFor({ ...m, areaCm2: 12.5, scaleReliable: true, pixelsPerCm: 40 }, null)).toMatchObject({ visualOnly: false, area_cm2: 12.5, pixels_per_cm: 40 });
    expect(areaFieldsFor({ ...m, areaCm2: 3 }, { pixelsPerCm: 55 })).toMatchObject({ visualOnly: false, area_cm2: 3, pixels_per_cm: 55 });
  });
});

describe('wiring (source checks)', () => {
  const flow = readFileSync('src/components/graft/GraftCaptureFlow.tsx', 'utf8');
  const link = readFileSync('src/components/clinical/templates/DonorSiteLink.tsx', 'utf8');
  const monitor = readFileSync('src/pages/WoundProgressMonitorPage.tsx', 'utf8');
  const api = readFileSync('api/skin-grafts.js', 'utf8');

  it('offers Take photo, Upload and the patient\'s photos as three equal choices, with Build the history', () => {
    expect(flow).toMatch(/data-testid="choice-take"/);
    expect(flow).toMatch(/data-testid="choice-upload"/);
    expect(flow).toMatch(/testId="choice-patient-photo"/);
    expect(flow).toMatch(/testId="choice-build-history"/);
    // Upload has no capture attribute, so a phone opens the gallery.
    expect(flow).toMatch(/<label className=\{`\$\{TILE\} cursor-pointer`\} data-testid="choice-upload">\s*<Upload[^]*?<input\s+type="file" accept="image\/\*" className="sr-only"/);
    expect(link).toMatch(/data-testid="donor-take-photo"/);
    expect(link).toMatch(/testId="donor-patient-photo"/);
    expect(link).toMatch(/lazy\(\(\) => import\('..\/..\/graft\/GraftCaptureFlow'\)\)/);
    expect(monitor).toMatch(/preferBodySite=\{wound\.anatomical_location/);
  });

  it('stores and returns each photograph\'s scale for side-by-side', () => {
    expect(flow).toMatch(/areaFieldsFor\(measurement, trace\)/);
    expect(api).toMatch(/a\.pixels_per_cm/);
    expect(api).toMatch(/pixelsPerCm: num\(r\.pixels_per_cm\)/);
  });

  it('shows no photo thumbnails on unit-wide lists (intimate donor sites such as thigh and buttock)', () => {
    for (const f of ['src/pages/WoundTrackerPage.tsx', 'src/pages/FollowUpTrackerPage.tsx', 'src/pages/OutcomeAuditPage.tsx', 'src/pages/SkinGraftPage.tsx']) {
      let src = '';
      try { src = readFileSync(f, 'utf8'); } catch { continue; }
      expect(src, f).not.toMatch(/StoredWoundImage|<img\b|PhotoSideBySide/);
    }
  });
});
