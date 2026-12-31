/**
 * "From the patient's photos": the option, wherever the app asks for a
 * photograph of the patient, to use one already on the record instead of
 * taking or uploading a new one. Every photograph in the list shows when it
 * was taken, the body site and the place (PhotoStamp).
 *
 * Put it beside the screen's own Take / Upload buttons and feed `onPick`'s
 * file to the same handler they use. The picked photo keeps its own time and
 * location (PickedPhoto) — pass them on if the screen stores a copy.
 */
import { useEffect, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { Image as ImageIcon } from 'lucide-react';
import { PatientPhotoPicker, type PickedPhoto } from '../wound/PatientPhotoPicker';
import { db } from '../../db/database';

export type { PickedPhoto };

export function ChoosePatientPhoto({ patientId: givenId, hospitalNumber, onPick, label = "From the patient's photos", className, woundId, measuredRefs, disabled, preferBodySite, multiple, onPickMany, testId = 'choose-patient-photo', children }: {
  patientId?: number | string | null;
  /** When the screen knows only the hospital number: the patient is looked up on this device. */
  hospitalNumber?: string | null;
  onPick: (p: PickedPhoto) => void | Promise<void>;
  label?: string;
  className?: string;
  woundId?: number | null;
  measuredRefs?: string[];
  disabled?: boolean;
  /** Photos labelled with this body part are listed first. */
  preferBodySite?: string | null;
  /** "Build the history": several photos, measured one after another. */
  multiple?: boolean;
  onPickMany?: (p: PickedPhoto[]) => void | Promise<void>;
  testId?: string;
  /** Replaces the default icon + label inside the button. */
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [foundId, setFoundId] = useState<number | null>(null);
  useEffect(() => {
    const hn = hospitalNumber?.trim();
    if (givenId != null && givenId !== '') return;
    if (!hn) { setFoundId(null); return; }
    let live = true;
    db.patients.where('hospital_number').equals(hn).first()
      .then((p: any) => { if (live) setFoundId(p?.id != null && Number.isFinite(Number(p.id)) ? Number(p.id) : null); })
      .catch(() => { if (live) setFoundId(null); });
    return () => { live = false; };
  }, [givenId, hospitalNumber]);
  const patientId = givenId != null && givenId !== '' ? givenId : foundId;
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);
  // No patient yet (e.g. a form before the patient is chosen): nothing to choose from.
  if (patientId == null || patientId === '' || !Number.isFinite(Number(patientId))) return null;

  return (
    <>
      <button type="button" disabled={disabled} onClick={() => setOpen(true)} data-testid={testId}
        className={className || 'inline-flex items-center gap-1.5 rounded-lg border border-teal-300 bg-white px-3 py-2 text-sm font-medium text-teal-800 hover:bg-teal-50 disabled:opacity-50'}>
        {children ?? <><ImageIcon className="h-4 w-4" /> {label}</>}
      </button>
      {open && createPortal(
        <div className="fixed inset-0 z-[1000] flex items-end justify-center bg-black/40 p-2 sm:items-center" role="dialog" aria-modal="true" aria-label="The patient's photographs"
          onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-2 shadow-xl">
            <PatientPhotoPicker patientId={patientId} woundId={woundId ?? null} measuredRefs={measuredRefs}
              preferBodySite={preferBodySite} multiple={multiple}
              onPickMany={async (ps) => { setOpen(false); if (onPickMany) await onPickMany(ps); }}
              onClose={() => setOpen(false)}
              onPick={async (p) => { setOpen(false); await onPick(p); }} />
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}

export default ChoosePatientPhoto;
