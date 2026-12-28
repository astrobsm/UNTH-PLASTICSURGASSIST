/**
 * "Use one of the patient's photos": every photograph already on the record
 * (clinical photos, and photos from the Wound Monitor, Wound Care, graft and
 * scar screens), newest first, to measure instead of taking a new one.
 *
 * A photo already measured for THIS wound is shown but cannot be picked: it is
 * already a visit on the timeline. Shown 12 at a time, because each thumbnail
 * is the full photograph.
 */
import { useEffect, useMemo, useState } from 'react';
import { Image as ImageIcon, Loader2, X } from 'lucide-react';
import { StoredWoundImage } from './StoredWoundImage';
import { listPatientPhotos, measuredForWound, patientPhotoFile, photoSource, type PatientPhoto } from '../../services/patientPhotos';
import { formatGps, formatWhen } from '../../services/photoLocation';
import { PhotoStamp } from '../photos/PhotoStamp';

const PAGE = 12;
type Filter = 'all' | 'clinical' | 'wound';
const when = formatWhen;

/** A photograph picked from the record: the file, and its own time and location (kept on anything made from it). */
export interface PickedPhoto {
  file: File; capturedAt: string; ref: string; dateKnown: boolean;
  kind: PatientPhoto['kind'];
  bodySite: string | null; place: string | null;
  latitude: number | null; longitude: number | null; accuracyM: number | null;
}

export function PatientPhotoPicker({ patientId, woundId = null, measuredRefs = [], onPick, onClose, title }: {
  patientId: number | string;
  /** The wound being measured (Wound Monitor): its own measured photos are shown but not offered. */
  woundId?: number | null;
  title?: string;
  /** Photographs this wound's assessments already use (older rows may not carry a wound id). */
  measuredRefs?: string[];
  onPick: (p: PickedPhoto) => void;
  onClose: () => void;
}) {
  const [photos, setPhotos] = useState<PatientPhoto[] | null>(null);
  const [remoteOk, setRemoteOk] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [shown, setShown] = useState(PAGE);
  const [loadingRef, setLoadingRef] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    listPatientPhotos(patientId)
      .then((r) => { if (live) { setPhotos(r.photos); setRemoteOk(r.remoteOk); } })
      .catch(() => { if (live) { setPhotos([]); setError('The photographs could not be listed.'); } });
    return () => { live = false; };
  }, [patientId]);

  const list = useMemo(() => (photos ?? []).filter((p) => filter === 'all' || (filter === 'clinical' ? p.kind === 'clinical' : p.kind === 'original')), [photos, filter]);

  const pick = async (p: PatientPhoto) => {
    setLoadingRef(p.ref); setError('');
    try {
      const file = await patientPhotoFile(p);
      onPick({
        file, ref: p.ref, capturedAt: p.capturedAt || new Date().toISOString(), dateKnown: !!p.capturedAt, kind: p.kind,
        bodySite: p.bodySite, place: p.place, latitude: p.latitude, longitude: p.longitude, accuracyM: p.accuracyM,
      });
    } catch (e: any) {
      setError(e?.message || 'This photograph could not be loaded.');
    } finally { setLoadingRef(null); }
  };

  return (
    <div className="mb-4 rounded-xl border border-teal-200 bg-teal-50/40 p-3" data-testid="patient-photo-picker">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h4 className="flex items-center gap-2 text-sm font-semibold text-gray-800"><ImageIcon className="h-4 w-4 text-teal-700" />{title || <>The patient&apos;s photographs</>}</h4>
        <button type="button" onClick={onClose} className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100" aria-label="Close the photographs">
          <X className="h-5 w-5" />
        </button>
      </div>
      <div className="mb-3 flex flex-wrap gap-2" role="tablist">
        {([['all', 'All'], ['wound', 'Wound photos'], ['clinical', 'Clinical photos']] as const).map(([k, label]) => (
          <button key={k} type="button" role="tab" aria-selected={filter === k} onClick={() => { setFilter(k); setShown(PAGE); }}
            className={`min-h-[36px] rounded-lg px-3 text-xs font-medium ${filter === k ? 'bg-teal-600 text-white' : 'bg-white text-gray-600 border'}`}>{label}</button>
        ))}
      </div>
      {!remoteOk && <p className="mb-2 text-xs text-amber-700">Offline: showing only the photographs on this device.</p>}
      {error && <p className="mb-2 rounded bg-red-50 p-2 text-xs text-red-700" role="alert">{error}</p>}
      {photos === null ? (
        <p className="flex items-center gap-2 text-sm text-gray-500"><Loader2 className="h-4 w-4 animate-spin" />Finding the patient&apos;s photographs…</p>
      ) : list.length === 0 ? (
        <p className="text-sm text-gray-500" data-testid="patient-photo-empty">
          {photos.length ? 'No photographs of this type.' : 'This patient has no photographs on record yet. Take or upload one below.'}
        </p>
      ) : (
        <>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {list.slice(0, shown).map((p) => {
              const done = measuredForWound(p, woundId) || measuredRefs.includes(p.ref);
              return (
                <li key={p.ref}>
                  <button type="button" disabled={done || loadingRef != null} onClick={() => pick(p)} data-testid="patient-photo"
                    aria-label={`${photoSource(p, woundId)}, ${when(p.capturedAt)}${p.bodySite ? `, ${p.bodySite}` : ''}${p.place ? `, ${p.place}` : ''}${formatGps(p.latitude, p.longitude) ? ', GPS recorded' : ''}${p.caption ? `, ${p.caption}` : ''}`}
                    className="relative block w-full overflow-hidden rounded-lg border bg-white text-left disabled:opacity-50 enabled:hover:ring-2 enabled:hover:ring-teal-500">
                    <div className="aspect-[4/3] w-full bg-gray-100">
                      <StoredWoundImage src={`/wound-images?ref=${p.ref}`} alt={p.caption || 'Patient photograph'} className="h-full w-full object-cover" />
                    </div>
                    {loadingRef === p.ref && <div className="absolute inset-0 flex items-center justify-center bg-white/60"><Loader2 className="h-6 w-6 animate-spin text-teal-700" /></div>}
                    <div className="p-1.5 text-[11px] leading-tight">
                      <PhotoStamp p={p} compact />
                      <div className={done ? 'text-gray-500' : 'text-teal-700'}>{done ? 'Already measured for this wound' : photoSource(p, woundId)}</div>
                      {p.caption && <div className="truncate text-gray-500">{p.caption}</div>}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
          {list.length > shown && (
            <button type="button" onClick={() => setShown((n) => n + PAGE)} className="mt-2 min-h-[44px] w-full rounded-lg border bg-white text-sm font-medium text-teal-700">
              Show more ({list.length - shown} more)
            </button>
          )}
        </>
      )}
    </div>
  );
}
