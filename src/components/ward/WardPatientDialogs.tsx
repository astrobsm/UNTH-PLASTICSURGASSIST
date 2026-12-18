/**
 * Dialogs opened from a patient on the Ward Rounds list: change ward, and
 * express discharge (patient already gone, discharge never done in the app).
 */
import React, { useState } from 'react';
import toast from 'react-hot-toast';
import { Sheet } from '../motion';
import WardSelect from '../WardSelect';
import { bedsFor, canonicalWard } from '../../config/wards';
import {
  EXPRESS_REASONS, dischargeDateProblem, expressDischarge, moveWard,
  type ExpressReasonKey, type WardMoveAdmission,
} from '../../services/wardMoves';

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const btn = 'px-4 py-2 rounded-lg text-sm font-medium disabled:opacity-50';

export function ChangeWardDialog({ admission, by, onClose, onDone }: {
  admission: WardMoveAdmission; by: string; onClose: () => void; onDone: (ward: string, bed: string | null) => void;
}) {
  const current = canonicalWard(admission.ward_location) || admission.ward_location || '';
  const [ward, setWard] = useState('');
  const [bed, setBed] = useState('');
  const [reason, setReason] = useState('');
  const [saving, setSaving] = useState(false);
  const beds = bedsFor(ward);
  const same = !!ward && ward === current && (bed || '') === (admission.bed_number || '');

  const save = async (close: () => void) => {
    if (!ward || same) return;
    setSaving(true);
    try {
      const r = await moveWard(admission, { ward, bed, reason }, by);
      toast.success(r.queued
        ? `Saved on this device: ${admission.patient_name} to ${ward}. It will be sent when the connection returns.`
        : `${admission.patient_name} moved to ${ward}${bed ? `, bed ${bed}` : ''}`);
      onDone(ward, bed || null);
      close();
    } catch (e: any) {
      toast.error(e?.message || 'The ward could not be changed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Sheet open onClose={onClose} title={`Change ward: ${admission.patient_name || 'patient'}`} size="md">
      {(close) => (
        <div className="p-4 space-y-4" data-testid="change-ward-dialog">
          <p className="text-sm text-gray-600">
            Now on <strong>{current || 'no ward recorded'}</strong>{admission.bed_number ? `, bed ${admission.bed_number}` : ''}.
          </p>
          <label className="block text-sm font-medium text-gray-700">New ward *
            <WardSelect value={ward} onChange={(w) => { setWard(w); setBed(''); }} required aria-label="New ward" className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white" />
          </label>
          <label className="block text-sm font-medium text-gray-700">Bed
            <select value={bed} onChange={(e) => setBed(e.target.value)} disabled={!ward} aria-label="New bed"
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md text-sm bg-white">
              <option value="">Bed not known</option>
              {beds.map((b) => <option key={b} value={b}>{b}</option>)}
            </select>
          </label>
          <label className="block text-sm font-medium text-gray-700">Reason (optional)
            <input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. moved for barrier nursing"
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md text-sm" />
          </label>
          {same && <p className="text-xs text-amber-700">That is the ward and bed the patient is already on.</p>}
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={close} className={`${btn} text-gray-700 bg-gray-100`}>Cancel</button>
            <button type="button" onClick={() => void save(close)} disabled={!ward || same || saving} className={`${btn} text-white bg-green-600 hover:bg-green-700`}>
              {saving ? 'Saving…' : 'Change ward'}
            </button>
          </div>
        </div>
      )}
    </Sheet>
  );
}

export function ExpressDischargeDialog({ admission, by, onClose, onDone }: {
  admission: WardMoveAdmission; by: string; onClose: () => void; onDone: () => void;
}) {
  const [date, setDate] = useState(today());
  const [reason, setReason] = useState<ExpressReasonKey | ''>('');
  const [note, setNote] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [saving, setSaving] = useState(false);
  const problem = dischargeDateProblem(date, admission.admission_date);
  const ready = !problem && !!reason && confirmed && !saving;

  const save = async (close: () => void) => {
    if (!ready || !reason) return;
    setSaving(true);
    try {
      const r = await expressDischarge(admission, { date, reason, note }, by);
      toast.success(r.queued
        ? `Saved on this device: ${admission.patient_name} discharged. It will be sent when the connection returns.`
        : `${admission.patient_name} discharged (express)`);
      onDone();
      close();
    } catch (e: any) {
      toast.error(e?.message || 'The discharge could not be saved', { duration: 8000 });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Sheet open onClose={onClose} title={`Express discharge: ${admission.patient_name || 'patient'}`} size="md">
      {(close) => (
        <div className="p-4 space-y-4" data-testid="express-discharge-dialog">
          <p className="text-sm text-gray-600">
            For a patient who is <strong>no longer on the ward</strong> and whose discharge was not done in the app.
            The admission is closed and the discharge is recorded with the reason below. No discharge summary is written;
            use the full Discharge for a patient still on the ward.
          </p>
          <label className="block text-sm font-medium text-gray-700">Date the patient left *
            <input type="date" value={date} max={today()} onChange={(e) => setDate(e.target.value)} aria-label="Date the patient left"
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md text-sm" />
          </label>
          {problem && date && <p className="text-xs text-red-700 -mt-2">{problem}</p>}
          <fieldset>
            <legend className="text-sm font-medium text-gray-700 mb-1">Why did the patient leave? *</legend>
            <div className="space-y-1">
              {EXPRESS_REASONS.map((r) => (
                <label key={r.key} className="flex items-center gap-2 text-sm">
                  <input type="radio" name="express-reason" value={r.key} checked={reason === r.key} onChange={() => setReason(r.key)} />
                  {r.label}
                </label>
              ))}
            </div>
          </fieldset>
          <label className="block text-sm font-medium text-gray-700">Note (optional)
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={2} placeholder="e.g. transferred to Federal Medical Centre; follow-up in clinic"
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md text-sm" />
          </label>
          <label className="flex items-start gap-2 text-sm text-gray-800 bg-amber-50 border border-amber-200 rounded-lg p-2">
            <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} className="mt-0.5" />
            I confirm {admission.patient_name || 'this patient'} ({admission.hospital_number || 'no hospital number'}) is no longer on the ward.
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={close} className={`${btn} text-gray-700 bg-gray-100`}>Cancel</button>
            <button type="button" onClick={() => void save(close)} disabled={!ready} className={`${btn} text-white bg-amber-600 hover:bg-amber-700`}>
              {saving ? 'Saving…' : 'Discharge'}
            </button>
          </div>
        </div>
      )}
    </Sheet>
  );
}
