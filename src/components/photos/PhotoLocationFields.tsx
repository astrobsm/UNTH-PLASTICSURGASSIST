/**
 * "Body site" and "Taken at" for photographs about to be taken or uploaded,
 * plus the per-device GPS switch. The place is remembered on this device, so a
 * ward round sets it once. See services/photoLocation.ts.
 */
import { useEffect, useId, useState } from 'react';
import { BODY_SITES, PHOTO_PLACES, gpsEnabled, rememberPlace, rememberedPlace, setGpsEnabled, warmLocation } from '../../services/photoLocation';

export interface LocationDraft { bodySite: string; place: string }

/** Start a draft: the body site given (e.g. the wound's), the place remembered on this device. */
export const initialLocation = (bodySite?: string | null): LocationDraft => ({ bodySite: bodySite || '', place: rememberedPlace() || '' });

export function PhotoLocationFields({ value, onChange, className = '', hideGps }: {
  value: LocationDraft;
  onChange: (v: LocationDraft) => void;
  className?: string;
  hideGps?: boolean;
}) {
  const id = useId();
  const [gps, setGps] = useState(gpsEnabled());
  // Find the position while the clinician frames the photograph.
  useEffect(() => { if (gps) warmLocation(); }, [gps]);
  return (
    <div className={`grid gap-2 sm:grid-cols-2 ${className}`} data-testid="photo-location-fields">
      <label className="text-xs text-gray-700">
        <span className="mb-0.5 block font-medium">Body site</span>
        <input list={`${id}-sites`} value={value.bodySite} placeholder="e.g. Left heel" maxLength={160}
          onChange={(e) => onChange({ ...value, bodySite: e.target.value })}
          className="w-full rounded-lg border border-gray-300 px-2 py-1.5 text-sm" aria-label="Body site of the photograph" />
        <datalist id={`${id}-sites`}>{BODY_SITES.map((s) => <option key={s} value={s} />)}</datalist>
      </label>
      <label className="text-xs text-gray-700">
        <span className="mb-0.5 block font-medium">Taken at</span>
        <input list={`${id}-places`} value={value.place} placeholder="Ward, clinic or theatre" maxLength={160}
          onChange={(e) => { onChange({ ...value, place: e.target.value }); rememberPlace(e.target.value); }}
          className="w-full rounded-lg border border-gray-300 px-2 py-1.5 text-sm" aria-label="Where the photograph is taken" />
        <datalist id={`${id}-places`}>{PHOTO_PLACES.map((s) => <option key={s} value={s} />)}</datalist>
      </label>
      {!hideGps && (
        <label className="flex items-center gap-2 text-[11px] text-gray-600 sm:col-span-2">
          <input type="checkbox" checked={gps} onChange={(e) => { setGps(e.target.checked); setGpsEnabled(e.target.checked); }} />
          Record the phone&apos;s GPS position with photographs taken now (this device)
        </label>
      )}
    </div>
  );
}
