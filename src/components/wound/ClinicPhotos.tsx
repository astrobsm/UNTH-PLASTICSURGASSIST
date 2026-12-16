/**
 * Busy-clinic wound photography, for a clinician working alone:
 *
 *   ClinicCamera      — a live camera that stays open. Press the shutter for
 *                       each wound; "Next wound" and "Next patient" number the
 *                       photos (Patient 3 · Wound 2). A photo of the folder or
 *                       card, or a typed note, identifies the patient later.
 *                       Nothing is asked for at the bedside.
 *   ClinicPhotosInbox — back in the consulting room: each patient's photos,
 *                       identify the patient, choose or register each wound,
 *                       then measure it on the usual screen with the photo
 *                       already loaded.
 *
 * The photos wait on this device (services/clinicPhotoQueue.ts).
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Camera, ChevronRight, Contact, Image as ImageIcon, Loader2, Plus, Trash2, UserCheck, Users, X } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  addClinicPhoto, assignGroupPatient, clearFinishedGroups, discardPhoto, groupClinicPhotos, listWaitingPhotos,
  newSessionId, setGroupNote, setPhotoWound, type ClinicGroup, type ClinicPhoto,
} from '../../services/clinicPhotoQueue';
import { PatientQuickPicker, displayName, type PickedPatient } from '../patients/PatientQuickPicker';
import { listWounds, type Wound } from '../../services/woundMonitorService';

// ── Where the clinic has got to, kept so a reload (Android closes the browser
//    behind the camera) resumes at the same patient and wound. ──────────────
const STATE_KEY = 'woundClinicCamera.v1';
interface ClinicState { session_id: string; group_no: number; wound_no: number; note: string; updated_at: number }
const RESUME_MS = 12 * 3600_000;

export function loadClinicState(now = Date.now()): ClinicState | null {
  try {
    const s = JSON.parse(localStorage.getItem(STATE_KEY) || 'null');
    return s && now - Number(s.updated_at) < RESUME_MS ? s : null;
  } catch { return null; }
}
function saveClinicState(s: Omit<ClinicState, 'updated_at'>) {
  try { localStorage.setItem(STATE_KEY, JSON.stringify({ ...s, updated_at: Date.now() })); } catch { /* private mode */ }
}
export function endClinicState() { try { localStorage.removeItem(STATE_KEY); } catch { /* ignore */ } }

/** Decoded size of a photo, best effort. */
async function sizeOf(blob: Blob): Promise<{ w: number; h: number }> {
  try { const b = await createImageBitmap(blob); const r = { w: b.width, h: b.height }; b.close(); return r; } catch { return { w: 0, h: 0 }; }
}

function useObjectUrl(blob: Blob | null | undefined) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!blob) { setUrl(null); return; }
    const u = URL.createObjectURL(blob); setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [blob]);
  return url;
}

const Thumb: React.FC<{ photo: ClinicPhoto; className?: string }> = ({ photo, className = 'w-16 h-16' }) => {
  const url = useObjectUrl(photo.blob);
  return url ? <img src={url} alt={photo.is_id_photo ? 'Identification photo' : `Wound ${photo.wound_no}`} className={`${className} object-cover rounded border`} />
    : <div className={`${className} rounded border bg-gray-100`} />;
};

// ── The clinic camera ────────────────────────────────────────────────────────

export const ClinicCamera: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [state, setState] = useState<Omit<ClinicState, 'updated_at'>>(() => {
    const s = loadClinicState();
    return s ? { session_id: s.session_id, group_no: s.group_no, wound_no: s.wound_no, note: s.note }
      : { session_id: newSessionId(), group_no: 1, wound_no: 1, note: '' };
  });
  useEffect(() => { saveClinicState(state); }, [state]);
  const [taken, setTaken] = useState<ClinicPhoto[]>([]);
  const [busy, setBusy] = useState(false);
  const [liveError, setLiveError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);
  const nextIsId = useRef(false);
  const [flash, setFlash] = useState(false);

  // This patient's photos so far (also after a reload).
  const refreshTaken = useCallback(async () => {
    const all = await listWaitingPhotos();
    setTaken(all.filter(p => p.session_id === state.session_id && p.group_no === state.group_no));
  }, [state.session_id, state.group_no]);
  useEffect(() => { refreshTaken(); }, [refreshTaken]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) throw new Error('No live camera in this browser');
        const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 2560 }, height: { ideal: 1920 } } });
        if (cancelled) { stream.getTracks().forEach(t => t.stop()); return; }
        streamRef.current = stream;
        if (videoRef.current) { videoRef.current.srcObject = stream; videoRef.current.play().catch(() => {}); }
      } catch (e: any) {
        setLiveError(e?.name === 'NotAllowedError' ? 'Camera permission was refused.' : 'The live camera is not available.');
      }
    })();
    return () => { cancelled = true; streamRef.current?.getTracks().forEach(t => t.stop()); streamRef.current = null; };
  }, []);

  const store = async (blob: Blob, isId: boolean) => {
    const { w, h } = await sizeOf(blob);
    await addClinicPhoto({ session_id: state.session_id, group_no: state.group_no, wound_no: state.wound_no,
      is_id_photo: isId, blob, width: w, height: h, note: state.note });
    toast.success(isId ? `Patient ${state.group_no}: ID photo saved` : `Patient ${state.group_no} · Wound ${state.wound_no} saved`, { duration: 1500 });
    await refreshTaken();
  };

  const shoot = async (isId = false) => {
    const v = videoRef.current;
    if (!streamRef.current || !v || !v.videoWidth) { nextIsId.current = isId; fileRef.current?.click(); return; }
    setBusy(true); setFlash(true); setTimeout(() => setFlash(false), 120);
    try {
      const c = document.createElement('canvas');
      c.width = v.videoWidth; c.height = v.videoHeight;
      c.getContext('2d')!.drawImage(v, 0, 0);
      const blob: Blob | null = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.92));
      if (!blob) throw new Error('The photo could not be taken');
      await store(blob, isId);
    } catch (e: any) { toast.error(e?.message || 'The photo was not saved'); }
    finally { setBusy(false); }
  };

  const fromFile = async (f: File | undefined) => {
    if (!f) return;
    setBusy(true);
    try { await store(f, nextIsId.current); } catch { toast.error('The photo was not saved'); }
    finally { nextIsId.current = false; setBusy(false); }
  };

  const nextWound = () => setState(s => ({ ...s, wound_no: s.wound_no + 1 }));
  const nextPatient = () => setState(s => ({ ...s, group_no: s.group_no + 1, wound_no: 1, note: '' }));
  const finish = () => { endClinicState(); onClose(); };
  const woundCount = taken.filter(p => !p.is_id_photo && p.wound_no === state.wound_no).length;

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col" data-testid="clinic-camera">
      <div className="flex items-center gap-2 px-3 py-2 text-white">
        <div className="flex-1">
          <div className="text-lg font-bold" data-testid="clinic-position">Patient {state.group_no} · Wound {state.wound_no}</div>
          <div className="text-[11px] text-gray-300">Keep the ruler or marker beside the wound so it can be measured later.</div>
        </div>
        <button onClick={onClose} className="p-2 text-gray-300" aria-label="Close (the clinic continues)"><X className="w-6 h-6" /></button>
      </div>

      <div className="relative flex-1 min-h-0 bg-black">
        {!liveError ? (
          <video ref={videoRef} playsInline muted className="absolute inset-0 w-full h-full object-contain" />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-gray-300 text-sm px-6 text-center">
            <p>{liveError} Use the phone camera instead — each photo is saved as soon as you accept it.</p>
          </div>
        )}
        {flash && <div className="absolute inset-0 bg-white/70" />}
      </div>

      <div className="bg-gray-900 text-white px-3 pt-2 pb-4 space-y-2">
        <input value={state.note} onChange={e => setState(s => ({ ...s, note: e.target.value }))}
          placeholder="Optional: name, bed or folder number for this patient"
          className="w-full rounded bg-gray-800 border border-gray-700 px-3 py-2 text-sm text-white placeholder-gray-400" />
        {taken.length > 0 && (
          <div className="flex gap-1.5 overflow-x-auto">
            {taken.map(p => <div key={p.id} className="relative shrink-0"><Thumb photo={p} className="w-12 h-12" />
              <span className="absolute bottom-0 left-0 right-0 text-[9px] bg-black/60 text-center">{p.is_id_photo ? 'ID' : `W${p.wound_no}`}</span></div>)}
          </div>
        )}
        <div className="grid grid-cols-4 gap-2 items-center">
          <button onClick={() => shoot(true)} disabled={busy} className="flex flex-col items-center text-[11px] text-gray-200 py-1">
            <Contact className="w-6 h-6" /> ID photo
          </button>
          <button onClick={() => shoot(false)} disabled={busy} aria-label={`Photograph wound ${state.wound_no}`}
            className="col-span-2 mx-auto w-20 h-20 rounded-full border-4 border-white bg-teal-500 flex items-center justify-center disabled:opacity-60">
            {busy ? <Loader2 className="w-8 h-8 animate-spin" /> : <Camera className="w-8 h-8" />}
          </button>
          <button onClick={() => { nextIsId.current = false; galleryRef.current?.click(); }} disabled={busy} className="flex flex-col items-center text-[11px] text-gray-200 py-1">
            <ImageIcon className="w-6 h-6" /> Gallery
          </button>
        </div>
        <div className="text-center text-[11px] text-gray-400">{woundCount ? `${woundCount} photo${woundCount === 1 ? '' : 's'} of wound ${state.wound_no}` : `No photo of wound ${state.wound_no} yet`}</div>
        <div className="grid grid-cols-3 gap-2">
          <button onClick={nextWound} className="py-2.5 rounded-lg bg-gray-700 text-sm font-medium">Next wound</button>
          <button onClick={nextPatient} className="py-2.5 rounded-lg bg-teal-700 text-sm font-medium flex items-center justify-center gap-1"><Users className="w-4 h-4" /> Next patient</button>
          <button onClick={finish} className="py-2.5 rounded-lg bg-gray-700 text-sm font-medium">End clinic</button>
        </div>
      </div>

      <input ref={fileRef} type="file" accept="image/*" capture="environment" className="hidden"
        onChange={e => { fromFile(e.target.files?.[0]); e.target.value = ''; }} />
      <input ref={galleryRef} type="file" accept="image/*" multiple className="hidden"
        onChange={async e => { const fs = [...(e.target.files || [])]; e.target.value = ''; for (const f of fs) await fromFile(f); }} />
    </div>
  );
};

// ── Back in the consulting room ─────────────────────────────────────────────

export const ClinicPhotosInbox: React.FC<{
  onClose: () => void;
  /** Measure this photo against this wound (the page opens the assessment screen). */
  onMeasure: (photo: ClinicPhoto, patient: PickedPatient, wound: Wound) => void;
  /** Register a new wound for this patient; resolves with it, or null if cancelled. */
  onNewWound: (patient: PickedPatient) => Promise<Wound | null>;
  /** Bumped by the page after a measurement is saved, to reload. */
  refreshKey?: number;
}> = ({ onClose, onMeasure, onNewWound, refreshKey = 0 }) => {
  const [photos, setPhotos] = useState<ClinicPhoto[] | null>(null);
  const [openKey, setOpenKey] = useState<string | null>(null);
  const [picking, setPicking] = useState<ClinicGroup | null>(null);
  const [wounds, setWounds] = useState<Record<string, Wound[]>>({});

  const load = useCallback(async () => {
    await clearFinishedGroups();
    setPhotos(await listWaitingPhotos());
  }, []);
  useEffect(() => { load(); }, [load, refreshKey]);

  const groups = useMemo(() => groupClinicPhotos(photos || []), [photos]);
  const open = groups.find(g => g.key === openKey) || null;

  const loadWounds = useCallback(async (patientId: number | string) => {
    const w = await listWounds(patientId).catch(() => [] as Wound[]);
    setWounds(m => ({ ...m, [String(patientId)]: w }));
  }, []);
  useEffect(() => { if (open?.patient_id != null && !wounds[String(open.patient_id)]) loadWounds(open.patient_id); }, [open, wounds, loadWounds]);

  const patientOf = (g: ClinicGroup): PickedPatient | null =>
    g.patient_id == null ? null : { id: g.patient_id, full_name: g.patient_label || undefined, hospital_number: g.patient_hospital_number || undefined };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-end sm:items-center justify-center" data-testid="clinic-inbox">
      <div className="bg-white w-full sm:max-w-3xl max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl p-4 space-y-3">
        <div className="flex items-center gap-2">
          {open && <button onClick={() => setOpenKey(null)} className="text-sm text-teal-700">← All patients</button>}
          <h3 className="font-semibold text-gray-900 flex-1">{open ? `Patient ${open.group_no} — ${new Date(open.started_at).toLocaleString()}` : 'Clinic photos to identify and measure'}</h3>
          <button onClick={onClose} className="p-1 text-gray-400"><X className="w-5 h-5" /></button>
        </div>

        {photos === null ? <Loader2 className="w-5 h-5 animate-spin text-teal-600" /> : !open ? (
          groups.length === 0 ? <p className="text-sm text-gray-500">No clinic photos are waiting on this device.</p> : (
            <ul className="divide-y border rounded-lg" data-testid="clinic-groups">
              {groups.map(g => {
                const woundNos = [...new Set(g.woundPhotos.map(p => p.wound_no))];
                return (
                  <li key={g.key}>
                    <button onClick={() => setOpenKey(g.key)} className="w-full flex items-center gap-3 p-2 text-left hover:bg-gray-50">
                      {(g.idPhotos[0] || g.woundPhotos[0]) && <Thumb photo={g.idPhotos[0] || g.woundPhotos[0]} className="w-14 h-14" />}
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium text-gray-900">
                          Patient {g.group_no}{g.patient_label ? ` — ${g.patient_label}` : g.note ? ` — “${g.note}”` : ''}
                        </div>
                        <div className="text-xs text-gray-500">
                          {new Date(g.started_at).toLocaleString()} · {woundNos.length} wound{woundNos.length === 1 ? '' : 's'}, {g.woundPhotos.length} photo{g.woundPhotos.length === 1 ? '' : 's'}{g.idPhotos.length ? ' · ID photo' : ''}
                        </div>
                        {g.patient_id == null && <div className="text-xs text-amber-700">Not identified yet</div>}
                      </div>
                      <ChevronRight className="w-4 h-4 text-gray-300" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )
        ) : (
          <div className="space-y-3">
            {open.idPhotos.length > 0 && (
              <div className="flex gap-2 overflow-x-auto">{open.idPhotos.map(p => <Thumb key={p.id} photo={p} className="h-40 w-auto max-w-full" />)}</div>
            )}
            <div className="flex items-center gap-2 flex-wrap">
              {open.patient_id != null ? (
                <span className="text-sm text-green-800 flex items-center gap-1"><UserCheck className="w-4 h-4" /> {open.patient_label || 'Patient identified'}</span>
              ) : <span className="text-sm text-amber-700">Who is this?</span>}
              <button onClick={() => setPicking(open)} className="px-3 py-1.5 rounded-lg bg-teal-600 text-white text-sm">{open.patient_id != null ? 'Change patient' : 'Identify patient'}</button>
              <input defaultValue={open.note || ''} onBlur={e => setGroupNote(open, e.target.value).then(load)} placeholder="Note"
                className="flex-1 min-w-[8rem] border rounded px-2 py-1.5 text-sm" />
            </div>

            <ul className="space-y-2">
              {open.woundPhotos.map(p => {
                const patient = patientOf(open);
                const list = patient ? wounds[String(patient.id)] || [] : [];
                const chosen = list.find(w => String(w.id) === String(p.wound_id));
                return (
                  <li key={p.id} className="border rounded-lg p-2 flex gap-3" data-testid="clinic-photo">
                    <Thumb photo={p} className="w-24 h-24" />
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="text-sm font-medium">Wound {p.wound_no} <span className="text-xs text-gray-400 font-normal">{new Date(p.captured_at).toLocaleTimeString()}</span></div>
                      {!patient ? <p className="text-xs text-gray-500">Identify the patient first.</p> : (
                        <>
                          <select value={p.wound_id != null ? String(p.wound_id) : ''} aria-label={`Which wound is wound ${p.wound_no}`}
                            onChange={async e => {
                              if (e.target.value === '__new') {
                                const w = await onNewWound(patient);
                                if (w) { await loadWounds(patient.id); await setPhotoWound(p.id, w.id!); }
                              } else await setPhotoWound(p.id, e.target.value || null);
                              await load();
                            }}
                            className="w-full border rounded px-2 py-1.5 text-sm">
                            <option value="">Which wound is this?</option>
                            {list.map(w => <option key={String(w.id)} value={String(w.id)}>{w.label || [w.body_side, w.anatomical_location, w.wound_type].filter(Boolean).join(' ')}</option>)}
                            <option value="__new">+ Register a new wound…</option>
                          </select>
                          <div className="flex gap-2">
                            <button disabled={!chosen} onClick={() => chosen && onMeasure(p, patient, chosen)}
                              className="px-3 py-1.5 rounded-lg bg-teal-600 text-white text-sm disabled:opacity-40">Measure</button>
                          </div>
                        </>
                      )}
                    </div>
                    <button onClick={async () => { if (confirm('Throw this photo away?')) { await discardPhoto(p.id); await load(); } }}
                      className="self-start p-1 text-gray-400 hover:text-red-600" title="Throw away"><Trash2 className="w-4 h-4" /></button>
                  </li>
                );
              })}
            </ul>
            {open.woundPhotos.length === 0 && <p className="text-sm text-gray-500">All wounds for this patient are measured.</p>}
          </div>
        )}
        <p className="text-[11px] text-gray-400 flex items-center gap-1"><Plus className="w-3 h-3" /> Photos stay on this device until they are measured. A measured photo is kept with its assessment, and the clinic copy is removed from this device after 14 days.</p>
      </div>

      {picking && (
        <PatientQuickPicker title={`Who is patient ${picking.group_no}?`} onClose={() => setPicking(null)}
          onPick={async pt => {
            const label = `${displayName(pt)}${pt.hospital_number ? ` (${pt.hospital_number})` : ''}`;
            await assignGroupPatient(picking, pt.id, label, pt.hospital_number || null);
            setPicking(null);
            await loadWounds(pt.id);
            await load();
          }} />
      )}
    </div>
  );
};
