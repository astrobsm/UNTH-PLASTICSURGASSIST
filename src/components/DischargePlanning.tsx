import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { DischargeDetails } from '../services/unthPatientService';
import { userManagementService, ApprovedUser } from '../services/userManagementService';
import { loadDischargeDraft } from '../services/dischargeDraftService';
import { localDraft } from '../services/clinicalEncounterService';
import type { DischargeDraft, DraftMedication, DraftFollowUp } from '../clinical/discharge/dischargeDraft';
import { DISCHARGE_ADVICE_DRAFT } from '../clinical/discharge/dischargeDraft';
import PendingDischargeApproval from './PendingDischargeApproval';

interface DischargePlanningProps {
  patientId: string;
  /** The patient record (name, diagnosis, comorbidities) the draft starts from. */
  patient?: any;
  /** Signed-in user's name: the default "Prepared by". */
  userName?: string;
  /** Consultant / super admin: may approve the summary as they save it. */
  canApprove?: boolean;
  onDischargeComplete?: (dischargeId: string) => void;
  /** Record the discharge and close the admission (see dischargeCompletionService). */
  onComplete?: (plan: Partial<DischargeDetails>, opts: { approve: boolean }) => Promise<void>;
}

type Plan = Partial<DischargeDetails>;
interface Saved { plan: Plan; meds: DraftMedication[]; sources: string[]; builtAt: string; savedAt?: string }

const DRAFT_KEY = 'discharge-plan';
const input = 'w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500 text-sm';

const emptyPlan = (patientId: string, userName?: string): Plan => ({
  patient_id: patientId,
  discharge_type: 'home',
  final_diagnosis: [],
  procedures_performed: [],
  medications_on_discharge: [],
  follow_up_instructions: [],
  activity_restrictions: [],
  warning_signs: [],
  certificates_issued: [],
  patient_counseled: false,
  relative_counseled: false,
  prepared_by: userName || '',
});

function planFromDraft(d: DischargeDraft, keep: Plan): Plan {
  return {
    ...keep,
    final_diagnosis: d.final_diagnosis,
    procedures_performed: d.procedures_performed,
    discharge_summary: d.discharge_summary,
    hospital_course: d.hospital_course,
    condition_on_discharge: d.condition_on_discharge,
    follow_up_instructions: d.follow_up,
    activity_restrictions: d.activity_restrictions,
    warning_signs: d.warning_signs,
    wound_care_instructions: d.wound_care_instructions,
    dietary_advice: d.dietary_advice,
  };
}

export const DischargePlanning: React.FC<DischargePlanningProps> = ({
  patientId,
  patient,
  userName,
  canApprove = false,
  onDischargeComplete,
  onComplete,
}) => {
  const [completing, setCompleting] = useState(false);
  const [plan, setPlan] = useState<Plan>(() => emptyPlan(patientId, userName));
  const [meds, setMeds] = useState<DraftMedication[]>([]);
  const [sources, setSources] = useState<string[]>([]);
  const [missing, setMissing] = useState<string[]>([]);
  const [building, setBuilding] = useState(false);
  const [buildError, setBuildError] = useState<string | null>(null);
  const [resumedAt, setResumedAt] = useState<string | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [consultants, setConsultants] = useState<ApprovedUser[]>([]);
  const ready = useRef(false);

  useEffect(() => {
    userManagementService.getAllApprovedUsers()
      .then((all) => setConsultants(all.filter((u) => u.role === 'consultant')))
      .catch((err) => console.error('Failed to load consultants:', err));
  }, []);

  const build = useCallback(async () => {
    setBuilding(true);
    setBuildError(null);
    try {
      const out = await loadDischargeDraft(patientId, patient || {});
      setPlan((prev) => planFromDraft(out.draft, { ...prev, prepared_by: prev.prepared_by || userName || '' }));
      setMeds(out.draft.medications);
      setSources(out.draft.sources);
      setMissing(out.missing);
      setResumedAt(null);
    } catch (e: any) {
      setBuildError(e?.message || 'Could not read the record');
    } finally {
      setBuilding(false);
      ready.current = true;
    }
  }, [patientId, patient, userName]);

  // Open: carry on with this device's draft, or build a fresh one from the record.
  useEffect(() => {
    const saved = localDraft.load<Saved>(patientId, DRAFT_KEY);
    const age = saved?.savedAt ? Date.now() - new Date(saved.savedAt).getTime() : Infinity;
    if (saved?.plan && age < 12 * 3600 * 1000) {
      setPlan({ ...emptyPlan(patientId, userName), ...saved.plan });
      setMeds(saved.meds || []);
      setSources(saved.sources || []);
      setResumedAt(saved.savedAt || saved.builtAt || null);
      ready.current = true;
    } else {
      build();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [patientId]);

  // Every edit is kept on this device until the discharge is saved.
  useEffect(() => {
    if (!ready.current) return;
    localDraft.save(patientId, DRAFT_KEY, { plan, meds, sources, builtAt: new Date().toISOString() } as Saved);
  }, [plan, meds, sources, patientId]);

  const rebuild = () => {
    if (!window.confirm('Rebuild the plan from the latest record? Your edits to this draft will be replaced.')) return;
    build();
  };

  const set = <K extends keyof Plan>(k: K, v: Plan[K]) => setPlan((prev) => ({ ...prev, [k]: v }));
  const setMed = (i: number, patch: Partial<DraftMedication>) => setMeds((xs) => xs.map((m, j) => (j === i ? { ...m, ...patch } : m)));
  const followUps = (plan.follow_up_instructions || []) as DraftFollowUp[];
  const setFollowUp = (i: number, patch: Partial<DraftFollowUp>) => set('follow_up_instructions', followUps.map((f, j) => (j === i ? { ...f, ...patch } : f)));

  const finish = async () => {
    const approve = canApprove;
    const chosen = meds.filter((m) => m.include && m.name.trim());
    const problems: string[] = [];
    if (!(plan.final_diagnosis || []).some((d) => d.trim())) problems.push('No final diagnosis');
    const noDuration = chosen.filter((m) => !m.duration.trim()).map((m) => m.name);
    if (noDuration.length) problems.push(`No duration for: ${noDuration.join(', ')}`);
    if (plan.discharge_type === 'home' && !followUps.some((f) => f.date)) problems.push('No date for the next clinic visit');
    if (approve && !plan.authorized_by) problems.push('"Authorized by" is not chosen');
    const verb = approve ? 'Save and APPROVE this discharge' : 'Save this discharge and send it for consultant approval';
    const msg = `${problems.length ? `Please check:\n• ${problems.join('\n• ')}\n\n` : ''}${verb}? This records the discharge and closes the current admission on every device.`;
    if (!window.confirm(msg)) return;
    const final: Plan = {
      ...plan,
      final_diagnosis: (plan.final_diagnosis || []).filter((x) => x.trim()),
      procedures_performed: (plan.procedures_performed || []).filter((x) => x.trim()),
      activity_restrictions: (plan.activity_restrictions || []).filter((x) => x.trim()),
      warning_signs: (plan.warning_signs || []).filter((x) => x.trim()),
      follow_up_instructions: followUps.filter((f) => f.clinic || f.date || f.instructions),
      medications_on_discharge: chosen.map((m) => ({
        name: m.name.trim(), dosage: m.dosage, route: m.route, frequency: m.frequency, duration: m.duration, instructions: m.instructions,
      })),
    };
    if (!onComplete) { onDischargeComplete?.(final.id || 'new-discharge'); return; }
    setCompleting(true);
    try {
      await onComplete(final, { approve });
      localDraft.clear(patientId, DRAFT_KEY);
      onDischargeComplete?.(final.id || 'discharged');
    } catch {
      /* the caller shows the error; the draft stays on this device */
    } finally {
      setCompleting(false);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Discharge type, diagnosis and course</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Discharge Type *</label>
          <select
            value={plan.discharge_type || 'home'}
            onChange={(e) => set('discharge_type', e.target.value as any)}
            className={input}
            aria-label="Discharge Type"
          >
            <option value="home">Discharge Home</option>
            <option value="transfer">Transfer to Another Facility</option>
            <option value="absconded">Patient Absconded</option>
            <option value="against_medical_advice">Against Medical Advice</option>
            <option value="death">Death</option>
          </select>
        </div>
        {plan.discharge_type === 'transfer' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Destination Facility</label>
            <input type="text" value={plan.discharge_destination || ''} onChange={(e) => set('discharge_destination', e.target.value)}
              className={input} placeholder="Name of receiving facility" />
          </div>
        )}
      </div>

      <Field label="Final Diagnosis *">
        <EditableList items={plan.final_diagnosis || []} onChange={(v) => set('final_diagnosis', v)} placeholder="Add a diagnosis…" testId="dx" />
      </Field>

      <Field label="Procedures Performed">
        <EditableList items={plan.procedures_performed || []} onChange={(v) => set('procedures_performed', v)} placeholder="Add a procedure…" testId="proc" />
      </Field>

      <Field label="Summary">
        <textarea rows={3} value={plan.discharge_summary || ''} onChange={(e) => set('discharge_summary', e.target.value)} className={input} aria-label="Summary" />
      </Field>

      <Field label="Hospital course">
        <textarea rows={7} value={plan.hospital_course || ''} onChange={(e) => set('hospital_course', e.target.value)} className={input} aria-label="Hospital course" />
      </Field>

      <Field label="Condition at discharge" hint="Up to 100 characters">
        <input type="text" maxLength={100} value={plan.condition_on_discharge || ''} onChange={(e) => set('condition_on_discharge', e.target.value)}
          className={input} aria-label="Condition at discharge" />
      </Field>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Medications &amp; Instructions</h3>

      <Field label="Discharge Medications" hint="Ticked lines go on the discharge prescription. Edit any field.">
        <div className="space-y-2" data-testid="discharge-meds">
          {meds.length === 0 && <p className="text-sm text-gray-500">No active prescriptions or review medicines found. Add lines below.</p>}
          {meds.map((m, i) => (
            <div key={i} className={`border rounded-md p-2 ${m.include ? 'border-green-300 bg-green-50/40' : 'border-gray-200 bg-gray-50'}`}>
              <div className="flex items-start gap-2">
                <input type="checkbox" className="mt-2.5 w-4 h-4" checked={m.include} onChange={(e) => setMed(i, { include: e.target.checked })}
                  aria-label={`Include ${m.name || 'medicine'}`} />
                <div className="flex-1 grid grid-cols-2 md:grid-cols-6 gap-2">
                  <input className={`${input} col-span-2`} value={m.name} onChange={(e) => setMed(i, { name: e.target.value })} placeholder="Medicine" aria-label="Medicine" />
                  <input className={input} value={m.dosage} onChange={(e) => setMed(i, { dosage: e.target.value })} placeholder="Dose" aria-label="Dose" />
                  <input className={input} value={m.route} onChange={(e) => setMed(i, { route: e.target.value })} placeholder="Route" aria-label="Route" />
                  <input className={input} value={m.frequency} onChange={(e) => setMed(i, { frequency: e.target.value })} placeholder="Frequency" aria-label="Frequency" />
                  <input className={`${input} ${m.include && !m.duration.trim() ? 'border-amber-400' : ''}`} value={m.duration} onChange={(e) => setMed(i, { duration: e.target.value })} placeholder="Duration" aria-label="Duration" />
                  <input className={`${input} col-span-2 md:col-span-6`} value={m.instructions} onChange={(e) => setMed(i, { instructions: e.target.value })} placeholder="Instructions" aria-label="Instructions" />
                </div>
                <button type="button" onClick={() => setMeds((xs) => xs.filter((_, j) => j !== i))} className="text-red-600 hover:text-red-700 text-sm mt-2">Remove</button>
              </div>
              <p className="text-xs text-gray-500 mt-1 ml-6">
                {m.source}{m.hold ? <span className="text-amber-700"> · {m.hold}</span> : null}
              </p>
            </div>
          ))}
          <button type="button" className="px-3 py-1.5 border border-green-600 text-green-700 rounded-md text-sm hover:bg-green-50"
            onClick={() => setMeds((xs) => [...xs, { name: '', dosage: '', route: 'Oral', frequency: '', duration: '', instructions: '', include: true, source: 'Added at discharge' }])}>
            + Add medicine
          </button>
        </div>
      </Field>

      <Field label="Next visit (follow-up)">
        <div className="space-y-2" data-testid="discharge-followup">
          {followUps.map((f, i) => (
            <div key={i} className="border border-gray-200 rounded-md p-2 grid grid-cols-1 md:grid-cols-3 gap-2">
              <input className={input} value={f.clinic} onChange={(e) => setFollowUp(i, { clinic: e.target.value })} placeholder="Clinic" aria-label="Clinic" />
              <input type="date" className={input} value={f.date} onChange={(e) => setFollowUp(i, { date: e.target.value })} aria-label="Visit date" />
              <input className={input} value={f.doctor} onChange={(e) => setFollowUp(i, { doctor: e.target.value })} placeholder="Doctor" aria-label="Doctor" />
              <textarea rows={2} className={`${input} md:col-span-3`} value={f.instructions} onChange={(e) => setFollowUp(i, { instructions: e.target.value })} placeholder="What the visit is for" aria-label="Visit instructions" />
              <button type="button" onClick={() => set('follow_up_instructions', followUps.filter((_, j) => j !== i))} className="text-red-600 hover:text-red-700 text-sm text-left">Remove visit</button>
            </div>
          ))}
          <button type="button" className="px-3 py-1.5 border border-green-600 text-green-700 rounded-md text-sm hover:bg-green-50"
            onClick={() => set('follow_up_instructions', [...followUps, { clinic: 'Plastic Surgery clinic', date: '', doctor: '', instructions: '' }])}>
            + Add visit
          </button>
        </div>
      </Field>

      <Field label="Activity Restrictions">
        <EditableList items={plan.activity_restrictions || []} onChange={(v) => set('activity_restrictions', v)} placeholder="Enter activity restriction…" testId="restrictions" />
      </Field>

      <Field label="Warning Signs to Watch For">
        <EditableList items={plan.warning_signs || []} onChange={(v) => set('warning_signs', v)} placeholder="Enter warning sign…" testId="warnings" />
      </Field>

      <Field label="Wound care">
        <textarea rows={4} value={plan.wound_care_instructions || ''} onChange={(e) => set('wound_care_instructions', e.target.value)} className={input} aria-label="Wound care" placeholder="Dressing, frequency, where to have it done…" />
      </Field>

      <Field label="Diet">
        <textarea rows={2} value={plan.dietary_advice || ''} onChange={(e) => set('dietary_advice', e.target.value)} className={input} aria-label="Diet" />
      </Field>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <h3 className="text-lg font-semibold text-gray-900">Finalization &amp; Approval</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Authorized By {canApprove ? '*' : ''}</label>
          <select value={plan.authorized_by || ''} onChange={(e) => set('authorized_by', e.target.value)} className={input} aria-label="Authorized By">
            <option value="">Select Authorizing Doctor</option>
            {consultants.map((c) => <option key={c.id} value={c.full_name}>{c.full_name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Prepared By</label>
          <input type="text" value={plan.prepared_by || ''} onChange={(e) => set('prepared_by', e.target.value)} className={input} placeholder="Dr. Name" />
        </div>
      </div>

      <div className="space-y-3">
        <label className="flex items-center gap-3 text-sm font-medium text-gray-700">
          <input type="checkbox" checked={!!plan.patient_counseled} onChange={(e) => set('patient_counseled', e.target.checked)} className="w-4 h-4" />
          Patient has been counseled about discharge instructions
        </label>
        <label className="flex items-center gap-3 text-sm font-medium text-gray-700">
          <input type="checkbox" checked={!!plan.relative_counseled} onChange={(e) => set('relative_counseled', e.target.checked)} className="w-4 h-4" />
          Relative/caregiver has been counseled
        </label>
      </div>

      <Field label="Certificates Issued">
        <CertificatesList
          certificates={plan.certificates_issued || []}
          onAdd={(c) => set('certificates_issued', [...(plan.certificates_issued || []), c])}
          onRemove={(i) => set('certificates_issued', (plan.certificates_issued || []).filter((_, j) => j !== i))}
        />
      </Field>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h4 className="font-medium text-yellow-800 mb-2">Discharge Checklist</h4>
        <div className="space-y-2 text-sm">
          {['All medications reconciled and prescribed', 'Follow-up appointment given to the patient', 'Patient education completed', 'Transportation arranged', 'Emergency contact information verified'].map((t) => (
            <label key={t} className="flex items-center text-yellow-700"><input type="checkbox" className="mr-2" />{t}</label>
          ))}
        </div>
      </div>

      <p className="text-xs text-gray-500">
        {canApprove
          ? 'Saving approves this discharge summary in your name and closes the admission.'
          : 'Saving sends this discharge summary to the consultant for approval and closes the admission.'}
      </p>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto">
      {/* A summary already waiting for approval: read it and approve / request changes here (consultant / super_admin). */}
      <PendingDischargeApproval patientId={patientId}
        patientName={[patient?.first_name, patient?.last_name].filter(Boolean).join(' ') || patient?.full_name || null}
        canApprove={canApprove} />
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-3 sm:px-6 py-3 sm:py-4 border-b border-gray-200">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-semibold text-gray-900">Discharge Planning - UNTH</h2>
            <button type="button" onClick={rebuild} disabled={building} data-testid="discharge-rebuild"
              className="px-3 py-1.5 bg-blue-600 text-white rounded-md text-sm hover:bg-blue-700 disabled:opacity-50">
              {building ? 'Reading the record…' : '↻ Rebuild from latest record'}
            </button>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex space-x-4">
              {[1, 2, 3].map((step) => (
                <button
                  type="button"
                  key={step}
                  onClick={() => setCurrentStep(step)}
                  aria-label={`Step ${step}`}
                  className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${
                    step === currentStep ? 'bg-green-600 text-white' : step < currentStep ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {step}
                </button>
              ))}
            </div>
            <span className="text-sm text-gray-500">Step {currentStep} of 3</span>
          </div>
        </div>

        <div className="px-3 sm:px-6 pt-4 space-y-2">
          {building && <div className="text-sm text-blue-800 bg-blue-50 border border-blue-200 rounded-md p-3">Building the discharge plan from the latest reviews, prescriptions, operations and results…</div>}
          {buildError && <div className="text-sm text-red-800 bg-red-50 border border-red-200 rounded-md p-3">Could not build the plan: {buildError}. You can fill it in by hand or try Rebuild.</div>}
          {!building && (sources.length > 0 || resumedAt) && (
            <div className="text-sm text-green-900 bg-green-50 border border-green-200 rounded-md p-3" data-testid="discharge-sources">
              {resumedAt && <p className="font-medium">Your draft from {new Date(resumedAt).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })} (kept on this device). Use Rebuild to start again from the latest record.</p>}
              {sources.length > 0 && <p>Built from: {sources.join(' · ')}.</p>}
              <p className="text-xs text-green-800 mt-1">Every line is a suggestion — check and edit it before saving.{DISCHARGE_ADVICE_DRAFT ? ' The advice wording (restrictions, warning signs) is a draft awaiting consultant sign-off.' : ' The advice wording was confirmed by the owner.'}</p>
            </div>
          )}
          {!building && missing.length > 0 && (
            <div className="text-sm text-amber-900 bg-amber-50 border border-amber-200 rounded-md p-3">Could not read: {missing.join(', ')}. Those parts are not in the draft — add them by hand.</div>
          )}
        </div>

        <div className="p-3 sm:p-6">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}

          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200">
            <div>
              {currentStep > 1 && (
                <button onClick={() => setCurrentStep(currentStep - 1)} className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
                  Previous
                </button>
              )}
            </div>
            <div>
              {currentStep < 3 ? (
                <button onClick={() => setCurrentStep(currentStep + 1)} className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Next</button>
              ) : (
                <button disabled={completing || building} onClick={finish} data-testid="discharge-finish"
                  className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-60">
                  {completing ? 'Saving…' : canApprove ? 'Save and approve discharge' : 'Save and send for approval'}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper Components
const Field: React.FC<{ label: string; hint?: string; children: React.ReactNode }> = ({ label, hint, children }) => (
  <div>
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    {hint && <p className="text-xs text-gray-500 mb-2">{hint}</p>}
    {children}
  </div>
);

/** A list whose lines can each be edited, removed, or added to. */
const EditableList: React.FC<{ items: string[]; onChange: (items: string[]) => void; placeholder: string; testId: string }> = ({ items, onChange, placeholder, testId }) => {
  const [next, setNext] = useState('');
  const add = () => { if (next.trim()) { onChange([...items, next.trim()]); setNext(''); } };
  return (
    <div className="space-y-2" data-testid={`list-${testId}`}>
      {items.map((x, i) => (
        <div key={i} className="flex gap-2">
          <textarea rows={Math.min(4, Math.max(1, Math.ceil(x.length / 80)))} value={x}
            onChange={(e) => onChange(items.map((y, j) => (j === i ? e.target.value : y)))} className={`${input} flex-1`} aria-label={`${testId} ${i + 1}`} />
          <button type="button" onClick={() => onChange(items.filter((_, j) => j !== i))} className="text-red-600 hover:text-red-700 text-sm">Remove</button>
        </div>
      ))}
      <div className="flex gap-2">
        <input type="text" value={next} onChange={(e) => setNext(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); add(); } }}
          className={`${input} flex-1`} placeholder={placeholder} />
        <button type="button" onClick={add} className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Add</button>
      </div>
    </div>
  );
};

const CertificatesList: React.FC<{ certificates: string[]; onAdd: (certificate: string) => void; onRemove: (index: number) => void }> = ({
  certificates, onAdd, onRemove,
}) => {
  const commonCertificates = [
    'Medical Certificate of Fitness to Work',
    'Medical Certificate for School',
    'Medical Certificate for Travel',
    'Sick Leave Certificate',
    'Medical Report for Insurance',
    'Death Certificate',
  ];
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {commonCertificates.map((cert) => (
          <button key={cert} type="button" onClick={() => onAdd(cert)} className="text-left p-2 text-sm border border-gray-300 rounded hover:bg-gray-50">{cert}</button>
        ))}
      </div>
      {certificates.map((certificate, index) => (
        <div key={index} className="flex items-center justify-between bg-green-50 border border-green-200 p-2 rounded">
          <span className="text-green-800">{certificate}</span>
          <button type="button" onClick={() => onRemove(index)} className="text-red-600 hover:text-red-700">Remove</button>
        </div>
      ))}
    </div>
  );
};
