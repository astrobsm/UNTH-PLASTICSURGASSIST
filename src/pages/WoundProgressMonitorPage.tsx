/**
 * WoundProgress Monitor — longitudinal wound tracking & healing analytics.
 *
 * This is a CONSOLIDATING module, not a re-implementation. It adds the one thing
 * the existing wound suite lacked — a first-class wound identity followed over
 * time — and reuses everything already built:
 *   - aiWoundMeasurement (on-device CV + GPT-4o Vision) for photo measurement
 *   - WoundHealingMap for the serial spatial overlay
 *   - WoundProgressChart + aiWoundMeasurement.generateProgressReport for trends
 *   - the shared apiClient + sync layer for offline-first cross-device storage
 *
 * Views:
 *   dashboard  → aggregate across all monitored wounds, worsening surfaced first
 *   patient    → a patient's wounds; register a new wound
 *   wound      → three-panel detail: map | timeline+capture | analytics
 */

import React, { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity, AlertTriangle, ArrowLeft, Camera, ChevronRight, LineChart, Plus,
  RefreshCw, Ruler, Search, TrendingDown, TrendingUp, Minus, Loader2, X, Upload, Pencil, Image as ImageIcon,
  FileText, Printer, ClipboardList, Download,
} from 'lucide-react';
import { apiClient } from '../services/apiClient';
import { aiWoundMeasurement, type WoundProgressEntry } from '../services/aiWoundMeasurement';
import type { ImageQualityReport } from '../services/woundImageQuality';
import { putLocalImage } from '../services/woundImageStore';
import { refFromImageUrl } from '../services/woundImageSync';
import { assessmentDateFor, todayInputValue } from '../utils/photoAssessmentDate';
import { submitCapture } from '../services/captureQueue';
import { CAPTURE_WAITING_MESSAGE, PendingCapturesBanner } from '../components/captures/PendingCapturesBanner';
import toast from 'react-hot-toast';
import { renderContourOverlay } from '../services/woundOverlayRenderer';
import { correctionMagnitude } from '../services/woundContourGeometry';
import type { TraceOutput } from '../components/wound/WoundTracer';
import { PatientQuickPicker } from '../components/patients/PatientQuickPicker';
import { PatientPhotoPicker, type PickedPhoto } from '../components/wound/PatientPhotoPicker';
import CalibrationEvidenceBadge from '../components/wound/CalibrationEvidenceBadge';
import type { CalibrationEvidence } from '../services/aiWoundMeasurement';
import { TaxonomySelect } from '../components/wound/TaxonomySelect';
import { WoundClassificationSelect } from '../components/wound/WoundClassificationSelect';
import { BedsideAssessmentFields } from '../components/wound/BedsideAssessmentFields';
import type { TraceApplied } from '../components/wound/TraceCapture';
import { compositionOf, tissueTotalExceeds100, tracedFindings, type SavedTrace } from '../services/woundPatchTrace';
import type { WoundPhotoMeta } from '../services/woundMonitorService';
import {
  ANATOMICAL_SITES, BODY_SIDES, etiologiesFor, chronicityOf, etiologyStillApplies,
} from '../data/woundTaxonomy';

/**
 * Stamped onto every assessment this page writes.
 *
 * Bump it whenever the measurement or preprocessing logic changes, so a
 * historical result stays attributable to the code that produced it rather than
 * being silently reinterpreted by whatever the pipeline does later.
 */
const PIPELINE_VERSION = '2026.08-cv1';
import {
  listWounds, getWoundTimeline, getMonitorDashboard, createWound,
  computeHealingAnalytics, healingAlerts, HEALING_STATUS_META,
  type Wound, type WoundAssessment, type HealingStatus,
} from '../services/woundMonitorService';

const WoundHealingMap = lazy(() => import('../components/WoundHealingMap'));
const WoundCalibrationPicker = lazy(() => import('../components/WoundCalibrationPicker'));
const WoundTracer = lazy(() => import('../components/wound/WoundTracer'));
const TraceCapture = lazy(() => import('../components/wound/TraceCapture'));
const AssessmentTraceView = lazy(() => import('../components/wound/AssessmentTraceView'));
import { StoredWoundImage } from '../components/wound/StoredWoundImage';
import { ClaudeWoundReviewButton } from '../components/wound/ClaudeWoundReview';
import { WoundCarePlan } from '../components/wound/WoundCarePlan';
import { ClinicCamera, ClinicPhotosInbox, loadClinicState } from '../components/wound/ClinicPhotos';
import { countWaitingPhotos, finishPhoto, photoFile, type ClinicPhoto } from '../services/clinicPhotoQueue';
import type { PickedPatient } from '../components/patients/PatientQuickPicker';
import { foreignBodyOf } from '../services/woundDressingProtocol';
import { useAuthStore } from '../store/authStore';
import { previewLegacyImport, runLegacyImport, type LegacyImportSummary } from '../services/woundMonitorService';
const WoundProgressChart = lazy(() => import('../components/WoundProgressChart'));
const WoundPhotoHistory = lazy(() => import('../components/wound/WoundPhotoHistory'));



type View =
  | { kind: 'dashboard' }
  | { kind: 'patient'; patient: any }
  | { kind: 'wound'; patient: any; wound: Wound };

// ── assessment → chart entry (reuse existing viz) ───────────────────────────
function toProgressEntries(assessments: WoundAssessment[]): WoundProgressEntry[] {
  return assessments
    .filter(a => a.assessed_at)
    .slice()
    .sort((a, b) => new Date(a.assessed_at!).getTime() - new Date(b.assessed_at!).getTime())
    .map(a => ({
      date: a.assessed_at!,
      length: Number(a.length_cm) || 0,
      width: Number(a.width_cm) || 0,
      area: Number(a.area_cm2) || 0,
      perimeter: Number(a.perimeter_cm) || undefined,
      granulation_percentage: Number(a.granulation_pct) || undefined,
      healing_phase: a.healing_stage,
      contourCm: Array.isArray(a.contour_cm) && a.contour_cm.length ? a.contour_cm : undefined,
      tissue: (a.granulation_pct != null || a.slough_pct != null) ? {
        granulation: Number(a.granulation_pct) || 0,
        slough: Number(a.slough_pct) || 0,
        necrotic: Number(a.necrotic_pct) || 0,
        epithelial: Number(a.epithelial_pct) || 0,
      } : undefined,
    }));
}

const fmtArea = (v: number | null | undefined) =>
  v == null || !Number.isFinite(v) ? '—' : `${Number(v).toFixed(1)} cm²`;

// ════════════════════════════════════════════════════════════════════════════

const WoundProgressMonitorPage: React.FC = () => {
  const [view, setView] = useState<View>({ kind: 'dashboard' });
  // Clinic photos: camera, inbox, the photo being measured, a wound being registered.
  const [clinicCamera, setClinicCamera] = useState(false);
  const [clinicInbox, setClinicInbox] = useState(false);
  const [waitingPhotos, setWaitingPhotos] = useState(0);
  const [inboxKey, setInboxKey] = useState(0);
  const [measuring, setMeasuring] = useState<{ photo: ClinicPhoto; wound: Wound } | null>(null);
  const [newWoundFor, setNewWoundFor] = useState<{ patient: PickedPatient; resolve: (w: Wound | null) => void } | null>(null);
  const recount = useCallback(() => { countWaitingPhotos().then(setWaitingPhotos); }, []);
  useEffect(() => { recount(); }, [recount, clinicCamera, clinicInbox, inboxKey]);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto p-4 md:p-6">
        <header className="mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-sm">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">WoundProgress Monitor</h1>
              <p className="text-sm text-gray-500">AI wound assessment & longitudinal healing analytics</p>
            </div>
          </div>
        </header>

        {view.kind === 'dashboard' && (
          <DashboardView
            onOpenWound={(patient, wound) => setView({ kind: 'wound', patient, wound })}
            onPickPatient={patient => setView({ kind: 'patient', patient })}
            onClinicCamera={() => setClinicCamera(true)}
            onClinicInbox={() => setClinicInbox(true)}
            waitingPhotos={waitingPhotos}
          />
        )}
        {clinicCamera && <ClinicCamera onClose={() => setClinicCamera(false)} />}
        {clinicInbox && (
          <ClinicPhotosInbox
            refreshKey={inboxKey}
            onClose={() => setClinicInbox(false)}
            onMeasure={(photo, _patient, wound) => setMeasuring({ photo, wound })}
            onNewWound={patient => new Promise(resolve => setNewWoundFor({ patient, resolve }))}
          />
        )}
        {newWoundFor && (
          <div className="relative z-[60]">
            <NewWoundModal
              patient={newWoundFor.patient}
              onClose={() => { newWoundFor.resolve(null); setNewWoundFor(null); }}
              onCreated={w => { newWoundFor.resolve(w); setNewWoundFor(null); }}
            />
          </div>
        )}
        {measuring && (
          <div className="relative z-[60]">
            <CaptureAssessmentModal
              wound={measuring.wound}
              initialPhoto={{ file: photoFile(measuring.photo), capturedAt: measuring.photo.captured_at }}
              onClose={() => setMeasuring(null)}
              onSaved={async () => {
                // The assessment keeps its own copy of the photograph.
                await finishPhoto(measuring.photo.id);
                setMeasuring(null);
                setInboxKey(k => k + 1);
                toast.success('Measured and saved to the wound record');
              }}
            />
          </div>
        )}
        {view.kind === 'patient' && (
          <PatientView
            patient={view.patient}
            onBack={() => setView({ kind: 'dashboard' })}
            onOpenWound={wound => setView({ kind: 'wound', patient: view.patient, wound })}
          />
        )}
        {view.kind === 'wound' && (
          <WoundDetailView
            patient={view.patient}
            wound={view.wound}
            onBack={() => setView({ kind: 'patient', patient: view.patient })}
          />
        )}
      </div>
    </div>
  );
};

// ── Dashboard ───────────────────────────────────────────────────────────────

const DashboardView: React.FC<{
  onOpenWound: (patient: any, wound: Wound) => void;
  onPickPatient: (patient: any) => void;
  onClinicCamera: () => void;
  onClinicInbox: () => void;
  /** Clinic photos waiting on this device. */
  waitingPhotos: number;
}> = ({ onOpenWound, onPickPatient, onClinicCamera, onClinicInbox, waitingPhotos }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [data, setData] = useState<Awaited<ReturnType<typeof getMonitorDashboard>> | null>(null);
  const [showPicker, setShowPicker] = useState(false);
  const [showImport, setShowImport] = useState(false);
  const isAdmin = ['admin', 'super_admin'].includes(useAuthStore(st => st.user?.role) || '');

  const load = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      setData(await getMonitorDashboard());
    } catch (e: any) {
      setError(e?.message || 'Could not load the monitor dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const stats = [
    { label: 'Active wounds', value: data?.totalActive ?? 0, tone: 'text-gray-900', Icon: Ruler },
    { label: 'Improving', value: data?.improving ?? 0, tone: 'text-green-600', Icon: TrendingDown },
    { label: 'Stalled', value: data?.stagnant ?? 0, tone: 'text-amber-600', Icon: Minus },
    { label: 'Worsening', value: data?.worsening ?? 0, tone: 'text-red-600', Icon: TrendingUp },
  ];

  const resume = loadClinicState();
  return (
    <div className="space-y-6">
      {/* Busy clinic: photograph now, identify and measure later. */}
      <div className="bg-white rounded-xl border p-3 flex flex-wrap items-center gap-2" data-testid="clinic-bar">
        <button onClick={onClinicCamera}
          className="flex items-center gap-2 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-sm font-semibold">
          <Camera className="w-4 h-4" /> {resume ? `Continue clinic — patient ${resume.group_no}` : 'Clinic camera'}
        </button>
        <button onClick={onClinicInbox}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border ${waitingPhotos ? 'bg-amber-50 border-amber-300 text-amber-900' : 'text-gray-600'}`}>
          Photos to identify and measure{waitingPhotos ? ` (${waitingPhotos})` : ''}
        </button>
        <span className="text-xs text-gray-500 basis-full sm:basis-auto">Photograph several wounds and patients quickly; identify and measure them later.</span>
      </div>

      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-gray-800">Monitored wounds</h2>
        <div className="flex items-center gap-2">
          <button onClick={load} className="p-2 rounded-lg hover:bg-gray-100 text-gray-500" title="Refresh">
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>
          {isAdmin && (
            <button onClick={() => setShowImport(true)} className="flex items-center gap-2 px-3 py-2 border rounded-lg text-sm text-gray-700 hover:bg-gray-50" title="Bring old Wound Care records into the monitor">
              <Download className="w-4 h-4" /> Import old wound records
            </button>
          )}
          <button
            onClick={() => setShowPicker(true)}
            className="flex items-center gap-2 px-3 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-sm font-medium transition-colors"
          >
            <Plus className="w-4 h-4" /> New wound
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map(({ label, value, tone, Icon }) => (
          <div key={label} className="bg-white rounded-xl border p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500">{label}</span>
              <Icon className={`w-4 h-4 ${tone}`} />
            </div>
            <div className={`text-2xl font-bold mt-1 tabular-nums ${tone}`}>{value}</div>
          </div>
        ))}
      </div>

      {data?.avgVelocityCm2PerWeek != null && (
        <div className="bg-white rounded-xl border p-4 text-sm text-gray-600">
          Mean healing velocity across active wounds:{' '}
          <strong className={data.avgVelocityCm2PerWeek < 0 ? 'text-green-600' : 'text-red-600'}>
            {data.avgVelocityCm2PerWeek < 0 ? '' : '+'}{data.avgVelocityCm2PerWeek.toFixed(2)} cm²/week
          </strong>{' '}
          {data.avgVelocityCm2PerWeek < 0 ? '(shrinking — healing)' : '(growing — review)'}
        </div>
      )}

      {loading ? (
        <div className="space-y-2">{[0, 1, 2].map(i => <div key={i} className="h-16 rounded-xl bg-gray-100 animate-pulse" />)}</div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-sm flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 flex-shrink-0" /> {error}
          <button onClick={load} className="ml-auto underline">Retry</button>
        </div>
      ) : !data?.wounds.length ? (
        <div className="bg-white rounded-xl border p-10 text-center text-gray-500">
          <Ruler className="w-10 h-10 mx-auto mb-3 text-gray-300" />
          No wounds are currently being monitored. Register a wound to begin tracking healing.
        </div>
      ) : (
        <ul className="space-y-2">
          {data.wounds.map(w => (
            <WoundRow
              key={String(w.id)}
              wound={w}
              onClick={() => onOpenWound(
                { id: w.patient_id, first_name: (w as any).first_name, last_name: (w as any).last_name, hospital_number: (w as any).patient_hospital_number || w.hospital_number },
                w,
              )}
            />
          ))}
        </ul>
      )}

      {showImport && <LegacyImportModal onClose={() => setShowImport(false)} onDone={() => { setShowImport(false); load(); }} />}
      {showPicker && (
        <PatientQuickPicker
          onClose={() => setShowPicker(false)}
          onPick={patient => { setShowPicker(false); onPickPatient(patient); }}
        />
      )}
    </div>
  );
};

const LegacyImportModal: React.FC<{ onClose: () => void; onDone: () => void }> = ({ onClose, onDone }) => {
  const [preview, setPreview] = useState<LegacyImportSummary | null>(null);
  const [result, setResult] = useState<LegacyImportSummary | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  useEffect(() => { previewLegacyImport().then(setPreview).catch((e: any) => setError(e?.message || 'Could not check the old records')); }, []);
  const run = async () => {
    setBusy(true); setError('');
    try { setResult(await runLegacyImport()); } catch (e: any) { setError(e?.message || 'The import failed'); } finally { setBusy(false); }
  };
  return (
    <Modal title="Import old wound records" onClose={result ? onDone : onClose}>
      <div className="space-y-3 text-sm">
        <p className="text-gray-600">Old Wound Care records with the same patient, site and wound type become one monitored wound with a timeline. The original records are not changed, and running the import again adds only records not yet imported.</p>
        <p className="text-xs text-gray-500">Old records stored their size as free text, so imported assessments keep length × width only where it was written that way, and no area is estimated — they appear on the timeline but do not count towards healing analytics.</p>
        {!preview && !error && <Loader2 className="w-5 h-5 animate-spin text-teal-600" />}
        {preview && !result && (
          <ul className="bg-gray-50 rounded-lg p-3 space-y-0.5">
            <li>Old records found: <b>{preview.records}</b></li>
            <li>Already imported: <b>{preview.already_imported}</b></li>
            <li>Wounds to create: <b>{preview.wounds_to_create}</b></li>
            <li>Assessments to create: <b>{preview.assessments_to_create}</b></li>
            {preview.note && <li className="text-gray-500">{preview.note}</li>}
          </ul>
        )}
        {result && <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-green-900">Imported {result.wounds_created ?? 0} wounds and {result.assessments_created ?? 0} assessments.</div>}
        {error && <p className="text-red-600">{error}</p>}
        <div className="flex gap-2">
          {result ? <button onClick={onDone} className="flex-1 py-2 bg-teal-600 text-white rounded-lg">Done</button> : (<>
            <button onClick={onClose} className="flex-1 py-2 bg-gray-100 rounded-lg">Cancel</button>
            <button onClick={run} disabled={busy || !preview || !preview.assessments_to_create} className="flex-1 py-2 bg-teal-600 text-white rounded-lg disabled:opacity-50 flex items-center justify-center gap-2">
              {busy && <Loader2 className="w-4 h-4 animate-spin" />} Import
            </button>
          </>)}
        </div>
      </div>
    </Modal>
  );
};

const StatusBadge: React.FC<{ status?: HealingStatus }> = ({ status }) => {
  const meta = HEALING_STATUS_META[status || 'insufficient_data'];
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-medium border ${meta.color}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${meta.dot}`} /> {meta.label}
    </span>
  );
};

/** "−42% from baseline", for the dashboard row. */
function changeFromBaseline(w: any): string {
  const b = Number(w.baseline_area_cm2), l = Number(w.latest_area_cm2);
  if (!(b > 0) || !Number.isFinite(l) || (w.assessment_count || 0) < 2) return `${w.assessment_count || 0} assessment${(w.assessment_count || 0) === 1 ? '' : 's'}`;
  const pct = ((l - b) / b) * 100;
  return `${pct > 0 ? '+' : pct < 0 ? '−' : '±'}${Math.abs(pct).toFixed(0)}% from baseline`;
}
function changeTone(w: any): string {
  const b = Number(w.baseline_area_cm2), l = Number(w.latest_area_cm2);
  if (!(b > 0) || !Number.isFinite(l) || (w.assessment_count || 0) < 2) return 'text-gray-400';
  return l < b ? 'text-green-600' : l > b ? 'text-red-600' : 'text-gray-500';
}

const WoundRow: React.FC<{ wound: Wound & any; onClick: () => void }> = ({ wound, onClick }) => {
  const name = [wound.first_name, wound.last_name].filter(Boolean).join(' ') || 'Patient';
  return (
    <li>
      <button
        onClick={onClick}
        className="w-full flex items-center gap-4 bg-white rounded-xl border p-4 hover:border-teal-300 hover:shadow-sm transition text-left"
      >
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium text-gray-900 truncate">{wound.label || wound.wound_type || 'Wound'}</span>
            <StatusBadge status={wound.healing_status} />
          </div>
          <div className="text-xs text-gray-500 mt-0.5 truncate">
            {name}{wound.patient_hospital_number ? ` • ${wound.patient_hospital_number}` : ''}
            {wound.anatomical_location ? ` • ${wound.anatomical_location}` : ''}
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-sm font-semibold text-gray-900 tabular-nums">{fmtArea(wound.latest_area_cm2)}</div>
          <div className={`text-xs tabular-nums ${changeTone(wound)}`}>{changeFromBaseline(wound)}</div>
          <div className="text-[11px] text-gray-400 tabular-nums">
            {wound.latest_assessment_at ? `Last ${new Date(wound.latest_assessment_at).toLocaleDateString()}` : 'Not yet assessed'}
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-gray-300 shrink-0" />
      </button>
    </li>
  );
};

// ── Patient view ────────────────────────────────────────────────────────────

const PatientView: React.FC<{
  patient: any;
  /** Omitted when embedded in the patient record, where there is no dashboard
   *  to go back to and the button would be a dead end. */
  onBack?: () => void;
  onOpenWound: (wound: Wound) => void;
}> = ({ patient, onBack, onOpenWound }) => {
  const [wounds, setWounds] = useState<Wound[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setWounds(await listWounds(patient.id));
    setLoading(false);
  }, [patient.id]);

  useEffect(() => { load(); }, [load]);

  const name = [patient.first_name, patient.last_name].filter(Boolean).join(' ') || 'Patient';

  return (
    <div className="space-y-4">
      {onBack && (
        <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700">
          <ArrowLeft className="w-4 h-4" /> Monitor dashboard
        </button>
      )}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{name}</h2>
          {patient.hospital_number && <p className="text-sm text-gray-500">{patient.hospital_number}</p>}
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 px-3 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-sm font-medium"
        >
          <Plus className="w-4 h-4" /> Register wound
        </button>
      </div>

      {loading ? (
        <div className="h-24 rounded-xl bg-gray-100 animate-pulse" />
      ) : !wounds.length ? (
        <div className="bg-white rounded-xl border p-8 text-center text-gray-500">
          No wounds recorded for this patient yet.
        </div>
      ) : (
        <ul className="space-y-2">
          {wounds.map(w => <WoundRow key={String(w.id)} wound={w} onClick={() => onOpenWound(w)} />)}
        </ul>
      )}

      {showForm && (
        <NewWoundModal
          patient={patient}
          onClose={() => setShowForm(false)}
          onCreated={w => { setShowForm(false); load(); onOpenWound(w); }}
        />
      )}
    </div>
  );
};

// ── Wound detail: three panels + trend ──────────────────────────────────────

const WoundDetailView: React.FC<{ patient: any; wound: Wound; onBack: () => void }> = ({ patient, wound, onBack }) => {
  const [assessments, setAssessments] = useState<WoundAssessment[]>([]);
  const [loading, setLoading] = useState(true);
  const [capturing, setCapturing] = useState(false);
  const [viewing, setViewing] = useState<WoundAssessment | null>(null);
  const [pdfBusy, setPdfBusy] = useState<string | null>(null);
  const pdf = async (kind: 'assessment' | 'protocol' | 'markers') => {
    setPdfBusy(kind);
    try {
      if (kind === 'markers') { const { downloadMarkerSheet } = await import('../services/woundMarkerPdfService'); downloadMarkerSheet(); return; }
      const svc = await import('../services/woundMonitorPdfService');
      if (kind === 'assessment') await svc.downloadWoundAssessmentPdf(patient, wound, assessments);
      else svc.downloadDressingProtocolPdf(patient, wound, assessments);
    } catch (e) { console.error('[wound] PDF failed:', e); alert('The PDF could not be created.'); }
    finally { setPdfBusy(null); }
  };

  const load = useCallback(async () => {
    setLoading(true);
    setAssessments(await getWoundTimeline(wound.id!));
    setLoading(false);
  }, [wound.id]);

  useEffect(() => { load(); }, [load]);

  const entries = useMemo(() => toProgressEntries(assessments), [assessments]);
  const analytics = useMemo(() => computeHealingAnalytics(assessments), [assessments]);
  const report = useMemo(
    () => (entries.length >= 2 ? aiWoundMeasurement.generateProgressReport(entries) : null),
    [entries],
  );
  const latest = assessments.find(a => a.assessed_at) || assessments[0];
  const alerts = [
    ...healingAlerts(analytics),
    ...(latest && foreignBodyOf(latest).present
      ? ['A foreign body is recorded in the latest assessment: healing usually stalls until it is removed (see the care plan).'] : []),
  ];
  // What the monitor knows about this wound, sent with the photographs when Claude reviews them.
  const reviewContext = useMemo(() => ({
    wound: [wound.label, wound.wound_type].filter(Boolean).join(' — ') || null,
    location: [wound.body_side, wound.anatomical_location].filter(Boolean).join(' ') || null,
    aetiology: wound.etiology || null, cause: wound.cause || null, stage: wound.stage || null,
    date_of_injury: wound.date_of_injury || null, first_seen: wound.date_first_seen || null,
    assessments: analytics.assessmentCount || null,
    area_change: analytics.assessmentCount >= 2 ? `${analytics.percentAreaReduction.toFixed(0)}% reduction; ${analytics.velocityCm2PerWeek.toFixed(2)} cm²/week` : null,
    healing_status: analytics.assessmentCount >= 2 ? String(analytics.status || '') || null : null,
    latest_area: latest?.area_cm2 != null ? `${Number(latest.area_cm2).toFixed(1)} cm²${latest.scale_reliable === false ? ' (uncalibrated)' : ''}` : null,
    latest_tissue: latest ? tissueLine(latest) : null,
    latest_description: latest?.clinical_description || null,
  }), [wound, analytics, latest]);
  const reviewPhotosFor = (a: WoundAssessment) => {
    const withPhoto = assessments.filter(x => x.image_url);
    const earliest = withPhoto[withPhoto.length - 1];
    return [a, earliest].filter((x, i, arr) => x?.image_url && arr.findIndex(y => y?.id === x.id) === i)
      .map(x => ({ src: x!.image_url as string, captured_at: x!.assessed_at || null, label: x!.area_cm2 != null ? `${Number(x!.area_cm2).toFixed(1)} cm²` : null }));
  };

  return (
    <div className="space-y-4">
      <button onClick={onBack} className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700">
        <ArrowLeft className="w-4 h-4" /> {[patient.first_name, patient.last_name].filter(Boolean).join(' ') || 'Patient'}
      </button>

      <PendingCapturesBanner patientId={wound.patient_id} onSent={load} />

      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-lg font-semibold text-gray-900">{wound.label || wound.wound_type || 'Wound'}</h2>
            <StatusBadge status={analytics.status} />
          </div>
          <p className="text-sm text-gray-500">
            {[wound.wound_type, wound.anatomical_location, wound.body_side].filter(Boolean).join(' • ')}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => pdf('protocol')} disabled={!!pdfBusy || !assessments.length}
            className="flex items-center gap-1.5 px-3 py-2 border rounded-lg text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50">
            {pdfBusy === 'protocol' ? <Loader2 className="w-4 h-4 animate-spin" /> : <ClipboardList className="w-4 h-4" />} Dressing protocol PDF
          </button>
          <button onClick={() => pdf('assessment')} disabled={!!pdfBusy}
            className="flex items-center gap-1.5 px-3 py-2 border rounded-lg text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50">
            {pdfBusy === 'assessment' ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />} Wound assessment PDF
          </button>
          <button onClick={() => pdf('markers')} disabled={!!pdfBusy}
            className="flex items-center gap-1.5 px-3 py-2 border rounded-lg text-sm text-gray-700 hover:bg-gray-50 disabled:opacity-50">
            <Printer className="w-4 h-4" /> Print calibration markers
          </button>
        </div>
      </div>

      {/* Three panels (stacked on phones) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left: serial healing map */}
        <div className="bg-white rounded-xl border p-4">
          <h3 className="text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
            <Ruler className="w-4 h-4 text-teal-600" /> Serial healing map
          </h3>
          {loading ? (
            <div className="h-64 bg-gray-50 rounded animate-pulse" />
          ) : entries.length ? (
            <Suspense fallback={<div className="h-64 bg-gray-50 rounded animate-pulse" />}>
              <WoundHealingMap measurements={entries} height={280} />
            </Suspense>
          ) : (
            <div className="h-64 flex items-center justify-center text-sm text-gray-400 text-center px-4">
              Capture the first assessment to start the healing map.
            </div>
          )}
        </div>

        {/* Centre: timeline */}
        <div className="bg-white rounded-xl border p-4 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h3 className="text-sm font-semibold text-gray-700">Assessments</h3>
            <div className="flex items-center gap-2">
            <ClaudeWoundReviewButton patientId={wound.patient_id} context={reviewContext}
              photos={assessments.filter(x => x.image_url).map(x => ({ src: x.image_url as string, captured_at: x.assessed_at || null, label: x.area_cm2 != null ? `${Number(x.area_cm2).toFixed(1)} cm²` : null }))} />
            <button onClick={() => setCapturing(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-teal-600 hover:bg-teal-700 text-white rounded-lg text-sm font-medium">
              <Camera className="w-4 h-4" /> New assessment
            </button>
            </div>
          </div>
          {loading ? (
            <div className="h-20 bg-gray-50 rounded animate-pulse" />
          ) : !assessments.length ? (
            <p className="text-sm text-gray-400">No assessments yet.</p>
          ) : (
            <ul className="divide-y -mx-1 max-h-[32rem] overflow-y-auto">
              {assessments.map(a => (
                <li key={String(a.id)}>
                  <button onClick={() => setViewing(a)} className="w-full flex items-center gap-3 px-1 py-2 text-left hover:bg-gray-50 rounded">
                    <div className="w-14 h-14 shrink-0 rounded overflow-hidden bg-gray-100">
                      {(a.overlay_url || a.image_url)
                        ? <StoredWoundImage src={a.overlay_url || a.image_url} alt="Wound photograph" className="w-14 h-14 object-cover" />
                        : <div className="w-full h-full flex items-center justify-center text-gray-300"><Camera className="w-5 h-5" /></div>}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-gray-800 tabular-nums">
                        {fmtArea(a.area_cm2)}
                        {a.length_cm != null && a.width_cm != null && <span className="text-xs text-gray-500 font-normal"> · {Number(a.length_cm).toFixed(1)} × {Number(a.width_cm).toFixed(1)} cm</span>}
                      </div>
                      <div className="text-[11px] text-gray-500 truncate">{tissueLine(a)}</div>
                      <div className="text-[11px] text-gray-400 truncate">
                        {a.assessed_at ? new Date(a.assessed_at).toLocaleString() : '—'}
                        {(a as any).assessed_by_name ? ` · ${(a as any).assessed_by_name}` : ''}
                        {a.scale_reliable === false && ' · uncalibrated'}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-300 shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Right: analytics, trend, alerts */}
        <div className="bg-white rounded-xl border p-4 space-y-3">
          <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
            <LineChart className="w-4 h-4 text-teal-600" /> Healing analytics <StatusBadge status={analytics.status} />
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <Metric label="Current area" value={fmtArea(latest?.area_cm2)} />
            <Metric label="Baseline" value={fmtArea(entries[0]?.area)} />
            <Metric
              label="Area reduction"
              value={`${analytics.percentAreaReduction >= 0 ? '' : '+'}${Math.abs(analytics.percentAreaReduction).toFixed(0)}%`}
              tone={analytics.percentAreaReduction > 0 ? 'text-green-600' : analytics.percentAreaReduction < 0 ? 'text-red-600' : undefined}
            />
            <Metric
              label="Healing velocity"
              value={`${analytics.velocityCm2PerWeek < 0 ? '' : '+'}${analytics.velocityCm2PerWeek.toFixed(2)} cm²/wk`}
              tone={analytics.velocityCm2PerWeek < 0 ? 'text-green-600' : analytics.velocityCm2PerWeek > 0 ? 'text-red-600' : undefined}
            />
            <Metric
              label="Projected closure"
              value={analytics.projectedDaysToClosure != null ? `${analytics.projectedDaysToClosure} days` : '—'}
            />
            <Metric label="Assessments" value={String(analytics.assessmentCount)} />
          </div>
          {latest && (latest.granulation_pct != null || latest.slough_pct != null) && (
            <TissueBar latest={latest} />
          )}
          {report && (
            <Suspense fallback={<div className="h-48 bg-gray-50 rounded animate-pulse" />}>
              <WoundProgressChart measurements={entries} report={report} />
            </Suspense>
          )}
          {alerts.length > 0 ? (
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-2 space-y-1">
              {alerts.map((al, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-amber-800">
                  <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" /> <span>{al}</span>
                </div>
              ))}
            </div>
          ) : analytics.assessmentCount >= 2 && <p className="text-xs text-gray-400">No alerts.</p>}
          {latest?.clinical_description && (
            <div className="border-t pt-2">
              <div className="text-xs text-gray-500 mb-0.5">Latest clinical description</div>
              <p className="text-sm text-gray-700 whitespace-pre-wrap">{latest.clinical_description}</p>
            </div>
          )}
        </div>
      </div>

      {/* The plan for the latest assessment — same rules as the protocol PDF. */}
      {latest && <WoundCarePlan latest={latest} />}

      {/* Photographs, kept and reviewable.
          The whole run rather than the latest few: whether a wound is healing
          is a question about the series, so the photographs are grouped by the
          day they were taken, carry the size measured from them, and any two
          can be held against each other. */}
      <div className="bg-white rounded-xl border p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Wound photographs</h3>
        <Suspense fallback={<div className="h-20 bg-gray-50 rounded animate-pulse" />}>
          <WoundPhotoHistory
            reviewContext={reviewContext}
            woundId={wound.id != null ? Number(wound.id) : null}
            patientId={wound.patient_id != null ? Number(wound.patient_id) : null}
            assessments={assessments.map(a => ({
              id: Number(a.id),
              assessed_at: a.assessed_at,
              area_cm2: a.area_cm2 ?? null,
              length_cm: a.length_cm ?? null,
              width_cm: a.width_cm ?? null,
            }))}
          />
        </Suspense>
      </div>

      {viewing && (
        <Suspense fallback={null}>
          <AssessmentTraceView assessment={viewing} onClose={() => setViewing(null)}
            patientId={wound.patient_id} reviewPhotos={reviewPhotosFor(viewing)} reviewContext={reviewContext} />
        </Suspense>
      )}
      {capturing && (
        <CaptureAssessmentModal
          wound={wound}
          measuredRefs={assessments.map(a => refFromImageUrl(a.image_url)).filter((r): r is string => !!r)}
          onClose={() => setCapturing(false)}
          onSaved={() => { setCapturing(false); load(); }}
        />
      )}
    </div>
  );
};

/** Exposed bone %, from its column (or the saved trace, for the few saved before the column). */
const bonePct = (a: WoundAssessment) => a.bone_pct ?? a.trace_px?.composition?.bone ?? null;
const foreignBodyPct = (a: WoundAssessment) => a.foreign_body_pct ?? a.trace_px?.composition?.foreign_body ?? null;

function tissueLine(a: WoundAssessment): string {
  const parts = [
    ['Gran', a.granulation_pct], ['Slough', a.slough_pct], ['Eschar', a.necrotic_pct], ['Epi', a.epithelial_pct],
    ['Bone', bonePct(a)], ['FB', foreignBodyPct(a)],
  ].filter(([, v]) => v != null && Number(v) > 0).map(([k, v]) => `${k} ${Math.round(Number(v))}%`);
  // Ticked without a percentage: still worth showing.
  const chips = ((a.tissue_types || []) as string[]);
  if (chips.includes('exposed bone') && !(Number(bonePct(a)) > 0)) parts.push('Bone exposed');
  if (chips.includes('foreign body') && !(Number(foreignBodyPct(a)) > 0)) parts.push('Foreign body');
  return parts.join(' · ') || 'Tissue not recorded';
}

const Metric: React.FC<{ label: string; value: string; tone?: string }> = ({ label, value, tone }) => (
  <div>
    <div className="text-xs text-gray-500">{label}</div>
    <div className={`text-base font-semibold tabular-nums ${tone || 'text-gray-900'}`}>{value}</div>
  </div>
);

const TissueBar: React.FC<{ latest: WoundAssessment }> = ({ latest }) => {
  const seg = [
    { pct: Number(latest.granulation_pct) || 0, color: 'bg-red-400', label: 'Granulation' },
    { pct: Number(latest.slough_pct) || 0, color: 'bg-yellow-400', label: 'Slough' },
    { pct: Number(latest.necrotic_pct) || 0, color: 'bg-gray-800', label: 'Eschar / necrotic' },
    { pct: Number(latest.epithelial_pct) || 0, color: 'bg-pink-300', label: 'Epithelial' },
    { pct: Number(bonePct(latest)) || 0, color: 'bg-stone-200', label: 'Exposed bone' },
    { pct: Number(foreignBodyPct(latest)) || 0, color: 'bg-violet-500', label: 'Foreign body' },
  ].filter(s => s.pct > 0);
  const total = seg.reduce((s, x) => s + x.pct, 0) || 1;
  return (
    <div>
      <div className="text-xs text-gray-500 mb-1">Wound bed composition</div>
      <div className="flex h-3 rounded-full overflow-hidden bg-gray-100">
        {seg.map((s, i) => <div key={i} className={s.color} style={{ width: `${(s.pct / total) * 100}%` }} title={`${s.label} ${s.pct}%`} />)}
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1.5">
        {seg.map((s, i) => (
          <span key={i} className="inline-flex items-center gap-1 text-[11px] text-gray-500">
            <span className={`w-2 h-2 rounded-full ${s.color}`} /> {s.label} {Math.round(s.pct)}%
          </span>
        ))}
      </div>
    </div>
  );
};


// ── New wound ───────────────────────────────────────────────────────────────

const NewWoundModal: React.FC<{ patient: any; onClose: () => void; onCreated: (w: Wound) => void }> = ({ patient, onClose, onCreated }) => {
  const [form, setForm] = useState<Partial<Wound>>({
    wound_type: '', body_side: 'Left', date_first_seen: new Date().toISOString().slice(0, 10),
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const set = (patch: Partial<Wound>) => setForm(f => ({ ...f, ...patch }));
  // The class is kept as chosen, so the cause list follows it before a type is picked.
  const [woundClass, setWoundClass] = useState(() => chronicityOf(form.wound_type));
  const etiologyGroups = React.useMemo(() => etiologiesFor(woundClass), [woundClass]);

  const submit = async () => {
    if (saving) return;
    if (!form.wound_type?.trim()) { setError('Classify the wound: acute or chronic, then its type.'); return; }
    if (!form.anatomical_location?.trim()) { setError('Anatomical location is required.'); return; }
    setSaving(true);
    setError('');
    try {
      const res: any = await createWound({
        patient_id: patient.id,
        hospital_number: patient.hospital_number,
        label: form.label || `${form.anatomical_location} ${form.wound_type}`.trim(),
        wound_type: form.wound_type,
        anatomical_location: form.anatomical_location,
        body_side: form.body_side,
        etiology: form.etiology,
        stage: form.stage,
        date_first_seen: form.date_first_seen,
        date_of_injury: form.date_of_injury,
        cause: form.cause,
      });
      onCreated(res?.wound || res);
    } catch (e: any) {
      setError(e?.message || 'Could not create the wound.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Modal title="Register wound" onClose={onClose}>
      <div className="space-y-3">
        <Field label="Wound classification *">
          <WoundClassificationSelect
            value={form.wound_type || ''}
            onChange={(v, c) => {
              setWoundClass(c);
              // A cause that does not apply to the new class is cleared, not kept silently.
              const keep = etiologyStillApplies(form.etiology, c);
              set({ wound_type: v, ...(keep ? {} : { etiology: '' }) });
            }}
            required
          />
        </Field>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Anatomical location *">
            <TaxonomySelect
              groups={ANATOMICAL_SITES}
              value={form.anatomical_location || ''}
              onChange={v => set({ anatomical_location: v })}
              placeholder="Select the site…"
              otherPlaceholder="Describe the site"
              required
            />
          </Field>
          <Field label="Body side">
            <select value={form.body_side} onChange={e => set({ body_side: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm">
              {BODY_SIDES.map(s => <option key={s}>{s}</option>)}
            </select>
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Date first seen"><input type="date" value={form.date_first_seen || ''} onChange={e => set({ date_first_seen: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" /></Field>
          <Field label="Date of injury"><input type="date" value={form.date_of_injury || ''} onChange={e => set({ date_of_injury: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" /></Field>
        </div>
        <Field label="Etiology / cause">
          <TaxonomySelect
            groups={etiologyGroups}
            value={form.etiology || ''}
            onChange={v => set({ etiology: v })}
            placeholder="Select the cause…"
            otherPlaceholder="Describe the cause"
          />
        </Field>
        <Field label="Further detail on the cause">
          <input
            value={form.cause || ''}
            onChange={e => set({ cause: e.target.value })}
            placeholder="Optional — circumstances, agent, time since injury"
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
        </Field>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex gap-2 pt-1">
          <button onClick={onClose} className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium">Cancel</button>
          <button onClick={submit} disabled={saving} className="flex-1 py-2 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2">
            {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null} Register
          </button>
        </div>
      </div>
    </Modal>
  );
};

// ── Capture assessment ─────────────────────────────────────────────────────
type CaptureMode = 'trace' | 'auto' | 'guided' | 'manual';
const CAPTURE_MODES: { key: CaptureMode; label: string }[] = [
  { key: 'trace', label: 'Trace the margin' },
  { key: 'auto', label: 'Auto measure' },
  { key: 'guided', label: 'Guided capture' },
  { key: 'manual', label: 'Manual entry' },
];

export const CaptureAssessmentModal: React.FC<{
  wound: Wound; onClose: () => void; onSaved: () => void;
  /** A clinic photo to measure: opened straight away; the assessment keeps its time. */
  initialPhoto?: { file: File; capturedAt: string } | null;
  /** Photographs already measured for this wound (not offered again from the patient's photos). */
  measuredRefs?: string[];
}> = ({ wound, onClose, onSaved, initialPhoto, measuredRefs = [] }) => {
  // Trace the margin is the default and the most accurate.
  const [mode, setMode] = useState<CaptureMode>('trace');
  // One of the patient's existing photographs, picked instead of a new one.
  // Like a clinic photo, the assessment keeps the date the photo was taken.
  const [chosen, setChosen] = useState<PickedPhoto | null>(null);
  const [pickingPhoto, setPickingPhoto] = useState(false);
  const photo = initialPhoto ?? (chosen ? { file: chosen.file, capturedAt: chosen.capturedAt } : null);
  // An existing photograph with no recorded date is never given today's date:
  // the clinician enters it (owner's choice, 31 Dec 2026).
  const photoDated = initialPhoto
    ? { capturedAt: initialPhoto.capturedAt || null, dateKnown: !!initialPhoto.capturedAt }
    : chosen ? { capturedAt: chosen.capturedAt, dateKnown: chosen.dateKnown } : null;
  const photoNoDate = !!photoDated && !photoDated.dateKnown;
  const [takenOn, setTakenOn] = useState('');
  /** From "Trace the margin" / "Guided capture": the trace, its photographs and their scale. */
  const [marginTrace, setMarginTrace] = useState<SavedTrace | null>(null);
  const [tracePhotos, setTracePhotos] = useState<WoundPhotoMeta[]>([]);
  const traceRefs = useRef<{ original: string | null; overlay: string | null }>({ original: null, overlay: null });
  const [analyzing, setAnalyzing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const fileRef = useRef<HTMLInputElement>(null);
  const galleryRef = useRef<HTMLInputElement>(null);
  // The last photo analysed, kept so the scale can be set manually and the
  // measurement recomputed without asking for the picture again.
  // `bitmap` is the decoded photograph: the scale and tracing screens draw from
  // it directly. Re-loading the photo from an object URL failed on Android and
  // left those screens blank.
  const [pending, setPending] = useState<{ bitmap: ImageBitmap; imageData: ImageData; w: number; h: number } | null>(null);
  const [showCalibration, setShowCalibration] = useState(false);
  // Editable measurement fields (auto-filled by AI, clinician confirms).
  const [m, setM] = useState<Partial<WoundAssessment>>({});
  const [scaleReliable, setScaleReliable] = useState(false);
  const [calibrated, setCalibrated] = useState(false);
  const [calibrationEvidence, setCalibrationEvidence] = useState<CalibrationEvidence | undefined>();
  const [calibrationConfidence, setCalibrationConfidence] = useState(0);
  /** The photograph with the traced margin drawn on it, shown and stored. */
  const [overlayUrl, setOverlayUrl] = useState<string | null>(null);
  const overlayRefRef = useRef<string | null>(null);

  // Object URLs are held by the document until revoked. Without this a
  // clinician working through a ward round accumulates every overlay they have
  // looked at for as long as the tab lives.
  useEffect(() => () => { if (overlayUrl) URL.revokeObjectURL(overlayUrl); }, [overlayUrl]);
  const [calibType, setCalibType] = useState('reference-card');
  // Recorded with the assessment so a measurement can be read against the
  // quality of the photograph that produced it.
  const [quality, setQuality] = useState<ImageQualityReport | null>(null);
  const [warnings, setWarnings] = useState<string[]>([]);

  // The clinician's correction, kept apart from the pipeline's outline. Both are
  // saved: the pair is the audit trail and the training data.
  const [showEditor, setShowEditor] = useState(false);
  /** The automatic outline in image pixels, offered as a starting point when tracing. */
  const [aiContourPx, setAiContourPx] = useState<Array<{ x: number; y: number }> | null>(null);
  /** The clinician's tracing, kept so it can be reopened and adjusted. */
  const [trace, setTrace] = useState<TraceOutput | null>(null);
  const [scaleLabel, setScaleLabel] = useState('');
  const [aiContour, setAiContour] = useState<Array<{ x: number; y: number }> | undefined>();
  const [aiCentroidPx, setAiCentroidPx] = useState<{ x: number; y: number } | null>(null);
  const [pxPerCm, setPxPerCm] = useState(0);
  const [correction, setCorrection] = useState<{
    contourCm: Array<{ x: number; y: number }>; reason: string; magnitude: number;
  } | null>(null);
  /** Ref of the stored photograph, linked to the assessment once it is saved. */
  const [imageRef, setImageRef] = useState<string | null>(null);

  /**
   * Re-run the measurement with a scale the clinician set by hand. This is the
   * accurate path when a coin or card was used, since the automatic detector
   * cannot recognise either.
   */
  const applyManualScale = async (pixelsPerCm: number, referenceLabel: string) => {
    if (!pending) return;
    setShowCalibration(false);
    setAnalyzing(true);
    setError('');
    try {
      // The scale is what tracing needs; record it first.
      setPxPerCm(pixelsPerCm);
      setScaleLabel(referenceLabel);
      setScaleReliable(true);
      setCalibType(`manual:${referenceLabel}`);
      // A tracing already done is re-measured against the new scale.
      if (trace) { setTrace(null); setCorrection(null); }
      await aiWoundMeasurement.initialize();
      const calibration = aiWoundMeasurement.createManualCalibration(pixelsPerCm, 1);
      const result = await aiWoundMeasurement.measureWound(pending.imageData, calibration);
      if (result.noWoundDetected) return; // nothing detected: the clinician traces it
      setAiContourPx(result.contourPoints?.length > 2 ? result.contourPoints : null);
      setAiContour(result.contourCm);
      setAiCentroidPx(result.centroid);
      setM(prev => ({
        ...prev,
        length_cm: round(result.length),
        width_cm: round(result.width),
        area_cm2: round(result.area),
        perimeter_cm: round(result.perimeter),
        ai_confidence: result.confidence,
        contour_cm: result.contourCm,
      }));
    } catch (e: any) {
      setError(e?.message || 'Could not apply the scale');
    } finally {
      setAnalyzing(false);
    }
  };

  /** `takenAt`: when an existing or clinic photograph was taken (kept with the stored copy). */
  const analyzePhoto = async (file: File, takenAt?: string) => {
    setAnalyzing(true);
    setError('');
    try {
      const bitmap = await createImageBitmap(file);
      setTrace(null); setCorrection(null); setAiContourPx(null); setPxPerCm(0); setScaleLabel(''); setM({});
      const canvas = document.createElement('canvas');
      canvas.width = bitmap.width; canvas.height = bitmap.height;
      const ctx = canvas.getContext('2d')!;
      ctx.drawImage(bitmap, 0, 0);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

      // Keep the image: if auto-detection cannot find a marker, the clinician
      // sets the scale by hand against it rather than re-taking the photo.
      setPending(prev => { try { prev?.bitmap.close(); } catch { /* already released */ } return { bitmap, imageData, w: canvas.width, h: canvas.height }; });

      // Persist the photograph before anything else touches it. Until now these
      // were held only in memory and lost when the modal closed, which left the
      // corrected outlines with no image attached — and a contour on its own
      // cannot train anything. Local first, so this works with no signal.
      try {
        const ref = await putLocalImage({
          blob: file,
          kind: 'original',
          width: canvas.width,
          height: canvas.height,
          woundId: wound.id != null ? Number(wound.id) : null,
          patientId: wound.patient_id != null ? Number(wound.patient_id) : null,
          // A clinic or existing photograph keeps the time it was taken.
          ...((takenAt ?? (photo && file === photo.file ? photo.capturedAt : undefined)) ? { capturedAt: takenAt ?? photo!.capturedAt } : {}),
          // ...and an existing one keeps where it was taken; the body site is the wound's.
          bodySite: (chosen && file === chosen.file ? chosen.bodySite : null) || wound.anatomical_location || null,
          ...(chosen && file === chosen.file ? { place: chosen.place, latitude: chosen.latitude, longitude: chosen.longitude, accuracyM: chosen.accuracyM } : {}),
        });
        setImageRef(ref);
      } catch (storeErr) {
        // A failure to store must not block the measurement the clinician came
        // for; it costs the training pair, not the assessment.
        console.warn('[wound] could not store photograph locally:', storeErr);
      }

      await aiWoundMeasurement.initialize();
      // Auto-detection only recognises green printed markers, grid paper and
      // ruler tick marks — NOT coins or cards. When it fails, measureFromScale
      // below takes over with an exact, user-supplied scale.
      const result = await aiWoundMeasurement.measureWound(imageData);

      // Quality travels with whatever is saved, so a number can always be read
      // against the photograph it came from.
      setQuality(result.imageQuality);
      setWarnings(result.warnings);

      // The pipeline now refuses unusable photographs and images with no
      // plausible wound, returning zeros. Those zeros must not reach the form —
      // a 0 cm² assessment saved on a healing chart reads as a closed wound.
      if (result.noWoundDetected) {
        // Keep the photograph: the clinician sets the scale and traces the
        // wound themselves rather than being sent to manual entry.
        setError(`${result.warnings.join(' ') || 'The wound outline was not found automatically.'} Set the scale and trace the wound below.`);
        if (result.calibrated && result.scaleReliable) {
          setPxPerCm(result.measurements.calibrationFactor);
          setScaleLabel(result.calibrationMethod || 'detected marker');
          setScaleReliable(true);
          setCalibrated(true);
        }
        return;
      }

      setScaleReliable(Boolean(result.scaleReliable));
      setCalibrated(Boolean(result.calibrated));
      setCalibrationEvidence(result.calibrationEvidence);
      setCalibrationConfidence(result.calibrationConfidence ?? 0);
      setCalibType(result.calibrationMethod || 'reference-card');

      // Draw what was actually traced, over the photograph it was traced from.
      // This is the evidence that the margin was found — and found in the right
      // place — so it is shown to the clinician before they save and kept with
      // the record afterwards. A number whose working cannot be seen is a
      // number that has to be taken on trust.
      try {
        const overlay = await renderContourOverlay(imageData, {
          contour: result.contourPoints,
          pixelsPerCm: result.measurements.calibrationFactor,
          areaCm2: result.area,
          lengthCm: result.length,
          widthCm: result.width,
          calibrated: Boolean(result.calibrated),
          capturedAt: new Date(),
        });
        if (overlay) {
          setOverlayUrl(URL.createObjectURL(overlay));
          const overlayRef = await putLocalImage({
            blob: overlay,
            kind: 'overlay',
            width: canvas.width,
            height: canvas.height,
            woundId: wound.id != null ? Number(wound.id) : null,
            patientId: wound.patient_id != null ? Number(wound.patient_id) : null,
          });
          overlayRefRef.current = overlayRef;
        }
      } catch (overlayErr) {
        // The evidence image is worth having, but not at the cost of the
        // measurement the clinician came for.
        console.warn('[wound] could not render the margin overlay:', overlayErr);
      }

      // Held so the clinician can correct the outline against the photograph.
      setAiContour(result.contourCm);
      setAiCentroidPx(result.centroid);
      setAiContourPx(result.contourPoints?.length > 2 ? result.contourPoints : null);
      // Tracing needs a trustworthy scale: only an automatically detected
      // marker counts; otherwise the clinician sets it from their marker.
      setPxPerCm(result.calibrated && result.scaleReliable ? result.measurements.calibrationFactor : 0);
      if (result.calibrated && result.scaleReliable) setScaleLabel(result.calibrationMethod || 'detected marker');
      setCorrection(null);

      setM({
        length_cm: round(result.length),
        width_cm: round(result.width),
        area_cm2: round(result.area),
        perimeter_cm: round(result.perimeter),
        // Tissue percentages are deliberately not prefilled from the analysis.
        // The colour classifier behind them is unvalidated, so they are the
        // clinician's to enter. See TISSUE_MODEL_VALIDATED.
        ai_confidence: result.confidence,
        contour_cm: result.contourCm,
      });
    } catch (e: any) {
      setError(e?.message || 'Could not analyse the image. Try manual entry.');
      setMode('manual');
    } finally {
      setAnalyzing(false);
    }
  };

  const save = async () => {
    if (saving) return;
    const area = Number(m.area_cm2);
    // Zero is finite, so the old check let a refused measurement through as a
    // 0 cm² assessment — which on a healing chart reads as a closed wound.
    if (!Number.isFinite(area) || area <= 0) {
      setError('A wound area greater than zero is required. If the photograph could not be measured, enter the dimensions manually.');
      return;
    }
    const when = assessmentDateFor(photoDated, takenOn);
    if ('reason' in when) { setError(when.reason); return; }
    setSaving(true);
    setError('');
    try {
      // Tissue percentages here are typed by the clinician, so they are recorded
      // as such. Nothing in this app may write 'model' until a validated model
      // exists — see TISSUE_MODEL_VALIDATED.
      const enteredTissue = [m.granulation_pct, m.slough_pct, m.necrotic_pct, m.epithelial_pct, m.bone_pct, m.foreign_body_pct]
        .some(v => numOrNull(v) != null);

      const assessment = {
        wound_id: wound.id!,
        patient_id: wound.patient_id,
        // Points at the stored photograph. The ref is stable and server-side
        // storage resolves it for every device, so this is written in the form
        // any device can follow — "local:<ref>" could only ever be resolved by
        // the phone that took the photograph, which is why clinicians could not
        // see their own wound images from a second device.
        image_url: (marginTrace ? traceRefs.current.original : imageRef)
          ? `/wound-images?ref=${marginTrace ? traceRefs.current.original : imageRef}` : undefined,
        // The traced-margin overlay was rendered and stored but nothing ever
        // pointed at it, so the evidence for a measurement could not be
        // reopened from the record. Migration 019 repaired the rows already
        // written; this stops new ones losing it.
        overlay_url: (marginTrace ? traceRefs.current.overlay : overlayRefRef.current)
          ? `/wound-images?ref=${marginTrace ? traceRefs.current.overlay : overlayRefRef.current}` : undefined,
        length_cm: numOrNull(m.length_cm),
        width_cm: numOrNull(m.width_cm),
        area_cm2: area,
        perimeter_cm: numOrNull(m.perimeter_cm),
        granulation_pct: numOrNull(m.granulation_pct),
        slough_pct: numOrNull(m.slough_pct),
        necrotic_pct: numOrNull(m.necrotic_pct),
        epithelial_pct: numOrNull(m.epithelial_pct),
        bone_pct: numOrNull(m.bone_pct),
        foreign_body_pct: numOrNull(m.foreign_body_pct),
        tissue_source: enteredTissue ? 'clinician' : 'none',
        clinical_description: m.clinical_description,
        exudate_amount: m.exudate_amount,
        exudate_type: m.exudate_type,
        periwound_skin: m.periwound_skin,
        signs_of_infection: m.signs_of_infection,
        pain_score: m.pain_score,
        healing_stage: m.healing_stage,
        tissue_types: m.tissue_types,
        malodour: m.malodour,
        dressing_type: m.dressing_type,
        dressing_frequency: m.dressing_frequency,
        trace_px: marginTrace,
        pixels_per_cm: marginTrace ? marginTrace.pixelsPerCm : (pxPerCm > 0 ? pxPerCm : null),
        photos: tracePhotos.length ? tracePhotos : null,
        ai_confidence: Number(m.ai_confidence) || 0,
        calibration_type: calibType,
        scale_reliable: scaleReliable,
        // contour_cm carries whichever outline the measurements came from, so
        // existing readers keep working; the pair below is what preserves the
        // history.
        contour_cm: correction?.contourCm ?? m.contour_cm,
        // The automated contour is kept apart from any correction, so a later
        // edit cannot destroy what the pipeline actually produced. Together
        // they record how wrong it was — the material a future model is trained
        // and judged against.
        ai_contour_cm: aiContour ?? m.contour_cm,
        clinician_contour_cm: correction?.contourCm,
        correction_reason: correction?.reason,
        image_quality_score: quality?.score,
        image_quality_flags: quality?.flags,
        model_name: marginTrace ? 'clinician-trace' : 'on-device-cv',
        model_version: PIPELINE_VERSION,
        preprocessing_version: PIPELINE_VERSION,
        assessed_at: when.iso,
      };

      // Kept on the device and sent step by step: the assessment, then the
      // link from its photographs (the original, so the measurement can be
      // re-run, and the traced overlay as the evidence). With no network it
      // waits and completes on its own; the photographs upload with it.
      const refs = marginTrace ? [traceRefs.current.original, traceRefs.current.overlay] : [imageRef, overlayRefRef.current];
      const { sent } = await submitCapture({
        kind: 'wound',
        label: `Wound assessment${wound.anatomical_location ? ` — ${wound.anatomical_location}` : ''}`,
        patientId: wound.patient_id,
        assessment: assessment as Record<string, any>,
        imageRefs: refs,
        woundId: wound.id != null ? Number(wound.id) : null,
      });
      if (!sent) toast(CAPTURE_WAITING_MESSAGE, { icon: '💾', duration: 7000 });

      onSaved();
    } catch (e: any) {
      setError(e?.message || 'Could not save the assessment.');
    } finally {
      setSaving(false);
    }
  };

  /** A finished tracing drives every measurement and the tissue percentages. */
  const applyTrace = async (out: TraceOutput) => {
    setShowEditor(false);
    setTrace(out);
    const magnitude = aiContour && aiContour.length > 2 ? correctionMagnitude(aiContour, out.contourCm) : 0;
    setCorrection({ contourCm: out.contourCm, reason: aiContour ? 'Traced by clinician' : 'Traced by clinician (no automatic outline)', magnitude });
    const traced = (['granulation', 'slough', 'necrotic', 'epithelial', 'bone', 'foreign_body'] as const).some(t => out.regions[t]?.length) || out.remainder !== 'unassigned';
    setM(prev => ({
      ...prev,
      length_cm: out.measurements.length,
      width_cm: out.measurements.width,
      area_cm2: out.measurements.area,
      perimeter_cm: out.measurements.perimeter,
      contour_cm: out.contourCm,
      ...(traced ? {
        granulation_pct: out.tissuePct.granulation,
        slough_pct: out.tissuePct.slough,
        necrotic_pct: out.tissuePct.necrotic,
        epithelial_pct: out.tissuePct.epithelial,
        bone_pct: out.tissuePct.bone,
        foreign_body_pct: out.tissuePct.foreign_body,
      } : {}),
      tissue_types: [...new Set([...((prev.tissue_types || []) as string[]),
        ...(out.regions.bone?.length ? ['exposed bone'] : []),
        ...(out.regions.foreign_body?.length ? ['foreign body'] : [])])] as any,
    }));
    if (out.overlay && pending) {
      setOverlayUrl(URL.createObjectURL(out.overlay));
      try {
        overlayRefRef.current = await putLocalImage({
          blob: out.overlay, kind: 'overlay', width: pending.w, height: pending.h,
          woundId: wound.id != null ? Number(wound.id) : null,
          patientId: wound.patient_id != null ? Number(wound.patient_id) : null,
        });
      } catch (e) { console.warn('[wound] could not store the traced overlay:', e); }
    }
  };

  const applyMarginTrace = (a: TraceApplied) => {
    const { result, trace } = a.out;
    traceRefs.current = { original: a.originalRef, overlay: a.overlayRef };
    setMarginTrace({ ...trace, composition: compositionOf(result) });
    setTracePhotos(a.photos);
    setPxPerCm(trace.pixelsPerCm);
    setScaleReliable(true);
    setCalibrated(true);
    setCalibType(a.calibrationType);
    if (a.overlayUrl) setOverlayUrl(a.overlayUrl);
    const traced = trace.patches.length > 0 || (trace.remainder && trace.remainder !== 'unassigned');
    setM(prev => ({
      ...prev,
      length_cm: result.margin.lengthCm,
      width_cm: result.margin.widthCm,
      area_cm2: result.margin.areaCm2,
      perimeter_cm: result.margin.perimeterCm,
      contour_cm: result.contourCm,
      ...(traced ? {
        granulation_pct: result.tissues.granulation.finalPct,
        slough_pct: result.tissues.slough.finalPct,
        necrotic_pct: result.tissues.necrotic.finalPct,
        epithelial_pct: result.tissues.epithelial.finalPct,
        bone_pct: result.tissues.bone.finalPct,
        foreign_body_pct: result.tissues.foreign_body.finalPct,
      } : {}),
      // Traced bone or a foreign body ticks its chip, so it shows on the record
      // and in the list even though it has no percentage column.
      tissue_types: [...new Set([...((prev.tissue_types || []) as string[]), ...tracedFindings(trace)])] as any,
    }));
    setError('');
  };
  const tissueOver100 = tissueTotalExceeds100([m.granulation_pct, m.slough_pct, m.necrotic_pct, m.epithelial_pct, m.bone_pct, m.foreign_body_pct]);

  const setField = (k: keyof WoundAssessment, v: string) => setM(prev => ({ ...prev, [k]: v === '' ? undefined : Number(v) }));

  return (
    <Modal title={initialPhoto ? `Measure clinic photo — taken ${new Date(initialPhoto.capturedAt).toLocaleString()}`
      : chosen ? `Measure photo${chosen.dateKnown ? ` — taken ${new Date(chosen.capturedAt).toLocaleString()}` : ''}` : 'New assessment'} onClose={onClose} wide>
      <div className="flex flex-wrap gap-2 mb-4" role="tablist">
        {CAPTURE_MODES.map(t => (
          <button key={t.key} role="tab" aria-selected={mode === t.key} onClick={() => setMode(t.key)}
            className={`px-3 py-1.5 rounded-lg text-sm font-medium ${mode === t.key ? 'bg-teal-600 text-white' : 'bg-gray-100 text-gray-600'}`}>
            {t.label}
          </button>
        ))}
      </div>

      {/* The patient's existing photographs: measure one instead of taking a new one. */}
      {!initialPhoto && mode !== 'manual' && wound.patient_id != null && (
        pickingPhoto ? (
          <PatientPhotoPicker patientId={wound.patient_id} woundId={wound.id != null ? Number(wound.id) : null} measuredRefs={measuredRefs}
            preferBodySite={wound.anatomical_location ?? null}
            onClose={() => setPickingPhoto(false)}
            onPick={(p) => {
              setPickingPhoto(false);
              setChosen(p);
              // A new photograph: the previous one's trace no longer applies.
              setMarginTrace(null); setTracePhotos([]); setOverlayUrl(null); setM({});
              if (mode === 'auto') analyzePhoto(p.file, p.capturedAt);
            }} />
        ) : chosen && (
          // Before a photo is chosen, "Use one of the patient's photos" is the
          // third tile beside Take photo and Upload (owner's brief, section 8).
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setPickingPhoto(true)} data-testid="change-patient-photo"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-teal-300 bg-white px-3 text-sm font-medium text-teal-700 hover:bg-teal-50">
              <ImageIcon className="w-4 h-4" /> Choose a different photo
            </button>
            {chosen && (
              <span className="text-xs text-gray-600" data-testid="chosen-photo-note">
                Measuring the photo {chosen.dateKnown ? `taken ${new Date(chosen.capturedAt).toLocaleString()}; the assessment keeps that date` : 'with no recorded date; enter the date it was taken below'}.
                {' '}<button type="button" className="text-teal-700 underline" onClick={() => { setChosen(null); setMarginTrace(null); setTracePhotos([]); setOverlayUrl(null); setM({}); }}>Clear</button>
              </span>
            )}
          </div>
        )
      )}

      {(mode === 'trace' || mode === 'guided') && (
        <Suspense fallback={<Loader2 className="w-5 h-5 animate-spin text-teal-600 mb-3" />}>
          <TraceCapture key={`${mode}:${chosen?.ref ?? ''}`} guided={mode === 'guided'} saved={marginTrace}
            woundId={wound.id != null ? Number(wound.id) : null}
            patientId={wound.patient_id != null ? Number(wound.patient_id) : null}
            onApplied={applyMarginTrace}
            bodySite={wound.anatomical_location ?? null}
            onUsePatientPhoto={!initialPhoto && !chosen && wound.patient_id != null ? () => setPickingPhoto(true) : undefined}
            initialFile={photo?.file ?? null} initialTakenAt={photo?.capturedAt ?? null}
            initialWhere={!initialPhoto && chosen ? chosen : null} />
          {overlayUrl && marginTrace && (
            <figure className="mb-4">
              <img src={overlayUrl} alt="The photograph with the scale line, wound margin and tissue patches drawn on it" className="w-full rounded-lg border border-gray-200" />
              <figcaption className="text-[11px] text-gray-500 mt-1">
                Scale {marginTrace.pixelsPerCm.toFixed(1)} px/cm ({marginTrace.calibration.method === 'two_point' ? `two-point line, ${marginTrace.calibration.cm} cm` : 'detected marker'}).
                This annotated photograph is kept with the assessment.
              </figcaption>
            </figure>
          )}
        </Suspense>
      )}

      {mode === 'auto' && (
        <div className="mb-4">
          {/* Two separate inputs. A single input with capture="environment"
              forces the camera on mobile, so there was no way to pick an
              existing photo from the device. */}
          <input ref={fileRef} type="file" accept="image/*" capture="environment" className="hidden"
            onChange={e => { const f = e.target.files?.[0]; if (f) analyzePhoto(f); e.target.value = ''; }} />
          <input ref={galleryRef} type="file" accept="image/*" className="hidden"
            onChange={e => { const f = e.target.files?.[0]; if (f) analyzePhoto(f); e.target.value = ''; }} />

          {photo && (
            <button onClick={() => analyzePhoto(photo.file)} disabled={analyzing}
              className="w-full mb-2 py-3 rounded-xl bg-teal-600 text-white text-sm font-medium disabled:opacity-60">
              {analyzing ? 'Analysing…' : initialPhoto ? 'Measure the clinic photo' : 'Measure the chosen photo'}
            </button>
          )}
          <div className={`grid ${!initialPhoto && !chosen && wound.patient_id != null ? 'grid-cols-3' : 'grid-cols-2'} gap-2`}>
            <button
              onClick={() => fileRef.current?.click()} disabled={analyzing}
              className="py-6 border-2 border-dashed border-teal-300 rounded-xl text-teal-700 hover:bg-teal-50 flex flex-col items-center gap-2 disabled:opacity-60"
            >
              {analyzing ? <Loader2 className="w-6 h-6 animate-spin" /> : <Camera className="w-6 h-6" />}
              <span className="text-sm font-medium">{analyzing ? 'Analysing…' : 'Take photo'}</span>
              <span className="text-xs text-gray-500">Use the camera</span>
            </button>
            <button
              onClick={() => galleryRef.current?.click()} disabled={analyzing}
              className="py-6 border-2 border-dashed border-teal-300 rounded-xl text-teal-700 hover:bg-teal-50 flex flex-col items-center gap-2 disabled:opacity-60"
            >
              <Upload className="w-6 h-6" />
              <span className="text-sm font-medium">Upload from device</span>
              <span className="text-xs text-gray-500">Choose an existing photo</span>
            </button>
            {!initialPhoto && !chosen && wound.patient_id != null && (
              <button type="button" onClick={() => setPickingPhoto(true)} disabled={analyzing} data-testid="use-patient-photo"
                className="py-6 px-1 border-2 border-dashed border-teal-300 rounded-xl text-teal-700 hover:bg-teal-50 flex flex-col items-center gap-2 text-center disabled:opacity-60">
                <ImageIcon className="w-6 h-6" />
                <span className="text-sm font-medium">Use one of the patient&apos;s photos</span>
                <span className="text-xs text-gray-500">Already on the record</span>
              </button>
            )}
          </div>

          <p className="text-xs text-gray-500 mt-2">
            Place a marker of known size <span className="font-medium">flat beside the wound, on the same
            surface</span>, and shoot square to it. The unit's printed green marker is detected
            automatically; a bank or ID card, coin or ruler works with <span className="font-medium">Set
            scale from marker</span> below.
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-1">
            <button
              type="button"
              onClick={async () => {
                const { downloadMarkerSheet } = await import('../services/woundMarkerPdfService');
                downloadMarkerSheet();
              }}
              className="text-xs text-white bg-teal-600 hover:bg-teal-700 rounded px-2 py-1 inline-flex items-center gap-1"
            >
              <Ruler className="w-3 h-3" /> Download marker sheet (PDF)
            </button>
            <a
              href="/wound-calibration-marker.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-teal-700 underline inline-flex items-center gap-1"
            >
              Step-by-step guide
            </a>
          </div>

          {/* Photograph quality. Shown whether or not a measurement resulted, so
              a clinician whose image was refused sees why, and one whose image
              merely had glare knows the number is softer than it looks. */}
          {!analyzing && warnings.length > 0 && (
            <div className="mt-2 rounded-lg border border-amber-300 bg-amber-50 p-2">
              <p className="text-xs font-medium text-amber-900 mb-1">Photograph quality</p>
              <ul className="list-disc pl-4 text-xs text-amber-900 space-y-0.5">
                {warnings.map((wmsg, i) => <li key={i}>{wmsg}</li>)}
              </ul>
              {quality && (
                <p className="text-[11px] text-amber-800 mt-1">
                  Quality score {quality.score.toFixed(2)} · sharpness {quality.metrics.sharpness} ·
                  mean brightness {quality.metrics.meanLuma}
                </p>
              )}
            </div>
          )}

          {pending && !analyzing && (
            <div className="mt-3 rounded-xl border border-teal-200 bg-teal-50/60 p-3 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="text-sm">
                  <span className="font-semibold">1. Scale</span>{' '}
                  {pxPerCm > 0
                    ? <span className="text-green-700">set — {pxPerCm.toFixed(1)} px/cm{scaleLabel ? ` (${scaleLabel})` : ''}</span>
                    : <span className="text-amber-700">not set — drag across the marker in the photo</span>}
                </div>
                <button type="button" onClick={() => setShowCalibration(true)}
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium ${pxPerCm > 0 ? 'border border-teal-600 text-teal-700' : 'bg-teal-600 text-white'}`}>
                  <Ruler className="w-3.5 h-3.5 inline mr-1" />{pxPerCm > 0 ? 'Reset scale' : 'Set scale'}
                </button>
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="text-sm">
                  <span className="font-semibold">2. Trace</span>{' '}
                  {trace
                    ? <span className="text-green-700">done — {trace.measurements.area} cm²</span>
                    : <span className="text-gray-600">wound margin, then slough, granulation, necrotic and epithelial areas</span>}
                </div>
                <button type="button" disabled={!(pxPerCm > 0)} onClick={() => setShowEditor(true)}
                  title={pxPerCm > 0 ? undefined : 'Set the scale first'}
                  className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium disabled:opacity-40 ${trace ? 'border border-teal-600 text-teal-700' : 'bg-teal-600 text-white'}`}>
                  <Pencil className="w-3.5 h-3.5 inline mr-1" />{trace ? 'Edit tracing' : 'Trace wound & tissues'}
                </button>
              </div>
              <p className="text-[11px] text-gray-500">The app calculates area, length, width, perimeter and the tissue percentages from your tracing; you can still adjust any number below.</p>
            </div>
          )}

          {!analyzing && m.area_cm2 != null && (
            <div className="mt-2 space-y-2">
              {/* What was traced, over the photograph it was traced from.
                  Shown before saving so the clinician can see whether the
                  outline sits on the wound edge — which is the difference
                  between a measurement they can rely on and one they can only
                  accept. */}
              {overlayUrl && (
                <figure>
                  <img
                    src={overlayUrl}
                    alt="The photograph with the detected wound margin drawn on it"
                    className="w-full rounded-lg border border-gray-200"
                  />
                  <figcaption className="text-[11px] text-gray-500 mt-1">
                    The traced margin, drawn on the photograph it was measured from.
                    Check it follows the wound edge before saving. This image is kept
                    with the assessment.
                  </figcaption>
                </figure>
              )}

              <CalibrationEvidenceBadge
                calibrated={calibrated}
                reliable={scaleReliable}
                evidence={calibrationEvidence}
                confidence={calibrationConfidence}
                onSetScale={pending ? () => setShowCalibration(true) : undefined}
              />
              {correction && (
                <p className="mt-2 text-xs text-primary-800">
                  Using your traced outline{aiContour ? ` — ${Math.round(correction.magnitude * 100)}% area change from the detected one. Both are saved.` : '.'}
                </p>
              )}
            </div>
          )}

          {showEditor && pending && pxPerCm > 0 && (
            <Suspense fallback={null}>
              <WoundTracer
                source={pending.bitmap}
                width={pending.w}
                height={pending.h}
                pixelsPerCm={pxPerCm}
                scaleLabel={scaleLabel}
                initialWoundPx={aiContourPx}
                initial={trace ? { woundPx: trace.woundPx, regions: trace.regions, remainder: trace.remainder } : null}
                onCancel={() => setShowEditor(false)}
                onDone={applyTrace}
              />
            </Suspense>
          )}

          {showCalibration && pending && (
            <Suspense fallback={null}>
              <WoundCalibrationPicker
                source={pending.bitmap}
                naturalWidth={pending.w}
                naturalHeight={pending.h}
                onCancel={() => setShowCalibration(false)}
                onCalibrated={({ pixelsPerCm, referenceLabel }) => applyManualScale(pixelsPerCm, referenceLabel)}
              />
            </Suspense>
          )}
        </div>
      )}

      {/* Editable measurements (shared by both modes) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
        <NumField label="Length (cm)" value={m.length_cm} onChange={v => setField('length_cm', v)} />
        <NumField label="Width (cm)" value={m.width_cm} onChange={v => setField('width_cm', v)} />
        <NumField label="Area (cm²) *" value={m.area_cm2} onChange={v => setField('area_cm2', v)} />
        <NumField label="Perimeter (cm)" value={m.perimeter_cm} onChange={v => setField('perimeter_cm', v)} />
        <NumField label="Granulation %" value={m.granulation_pct} onChange={v => setField('granulation_pct', v)} />
        <NumField label="Slough %" value={m.slough_pct} onChange={v => setField('slough_pct', v)} />
        <NumField label="Eschar / necrotic %" value={m.necrotic_pct} onChange={v => setField('necrotic_pct', v)} />
        <NumField label="Epithelial %" value={m.epithelial_pct} onChange={v => setField('epithelial_pct', v)} />
        <NumField label="Exposed bone %" value={m.bone_pct} onChange={v => setField('bone_pct', v)} />
        <NumField label="Foreign body %" value={m.foreign_body_pct} onChange={v => setField('foreign_body_pct', v)} />
      </div>
      {tissueOver100 && (
        <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded p-2 -mt-2 mb-3" role="alert">
          The tissue percentages add up to more than 100%. Please check them.
        </p>
      )}

      <BedsideAssessmentFields value={m} onChange={patch => setM(prev => ({ ...prev, ...patch }))} />

      {photoNoDate && (
        <label className="block mt-3 p-3 rounded-lg bg-amber-50 border border-amber-200 text-sm text-amber-900">
          <span className="font-medium">This photograph has no recorded date.</span> Enter the date it was taken; the healing chart is plotted from it.
          <input type="date" required max={todayInputValue()} value={takenOn} onChange={e => setTakenOn(e.target.value)}
            data-testid="monitor-photo-date" className="mt-2 block w-full sm:w-56 px-3 py-2 rounded-lg border border-amber-300 bg-white" />
        </label>
      )}

      {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
      <div className="flex gap-2 pt-3">
        <button onClick={onClose} className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm font-medium">Cancel</button>
        <button onClick={save} disabled={saving || (photoNoDate && !takenOn)} className="flex-1 py-2 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white rounded-lg text-sm font-medium flex items-center justify-center gap-2">
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : null} Save assessment
        </button>
      </div>
    </Modal>
  );
};

// ── Small shared primitives ─────────────────────────────────────────────────

const Field: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => (
  <label className="block">
    <span className="text-xs font-medium text-gray-600 mb-1 block">{label}</span>
    {children}
  </label>
);

const NumField: React.FC<{ label: string; value: any; onChange: (v: string) => void }> = ({ label, value, onChange }) => (
  <Field label={label}>
    <input type="number" step="0.1" value={value ?? ''} onChange={e => onChange(e.target.value)} className="w-full border rounded-lg px-2 py-1.5 text-sm tabular-nums" />
  </Field>
);

const Modal: React.FC<{ title: string; onClose: () => void; children: React.ReactNode; wide?: boolean }> = ({ title, onClose, children, wide }) => (
  <div className="fixed inset-0 bg-black/50 z-50 flex items-start sm:items-center justify-center p-4 overflow-y-auto" role="dialog" aria-modal="true">
    <div className={`bg-white rounded-2xl w-full ${wide ? 'max-w-2xl' : 'max-w-lg'} shadow-2xl my-4 sm:my-8 max-h-[calc(100vh-2rem)] flex flex-col`}>
      <div className="flex items-center justify-between p-4 border-b">
        <h3 className="font-semibold text-gray-900">{title}</h3>
        <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400"><X className="w-4 h-4" /></button>
      </div>
      <div className="p-4 overflow-y-auto">{children}</div>
    </div>
  </div>
);

function round(v: number): number { return Math.round(v * 10) / 10; }
function numOrNull(v: any): number | null { const n = Number(v); return Number.isFinite(n) ? n : null; }

/**
 * The monitor for a single patient, embeddable in their record.
 *
 * The encounter record used to carry a separate Wound Assessment section that
 * recorded a wound afresh each time, with no identity carried between visits —
 * so a wound could be documented six times and never be recognised as the same
 * wound. This module already solves that, and reusing it here rather than
 * maintaining a second wound form means one place to record a wound and one
 * account of how it is healing.
 *
 * Composes the same two views the full page uses, so the record and the monitor
 * cannot drift apart. No dashboard link: inside a patient's record the patient
 * is already chosen.
 */
export const PatientWoundMonitor: React.FC<{ patient: any }> = ({ patient }) => {
  const [openWound, setOpenWound] = useState<Wound | null>(null);

  return openWound ? (
    <WoundDetailView
      patient={patient}
      wound={openWound}
      onBack={() => setOpenWound(null)}
    />
  ) : (
    <PatientView patient={patient} onOpenWound={setOpenWound} />
  );
};

export default WoundProgressMonitorPage;
