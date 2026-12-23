/**
 * Fills BriefingData for one patient from the app's existing services and
 * endpoints. Every source is read independently: one that fails is left out
 * (and named in `missing`) rather than failing the whole deck.
 *
 * Photographs are resolved to URLs here, on the signed-in staff device only.
 * Resolved URLs are kept for the session so the live rebuild does not pull
 * the same image again on every refresh.
 */
import { apiClient } from '../apiClient';
import { patientService } from '../patientService';
import { clinicalEncounterService } from '../clinicalEncounterService';
import { scribePlanService } from '../scribe/scribePlanService';
import type { ScribePlan, PlanLine } from '../scribe/scribePlan';
import { treatmentPlanningService } from '../treatmentPlanningService';
import { labService } from '../labService';
import { skinGraftService } from '../skinGraftService';
import { bloodTransfusionService } from '../bloodTransfusionService';
import { wardRoundsService } from '../wardRoundsService';
import { medicalTeamService } from '../medicalTeamService';
import { nutritionService } from '../nutritionService';
import { listWounds, getWoundTimeline } from '../woundMonitorService';
import { resolveWoundImageUrl } from '../woundImageSync';
import { listClinicalPhotos, photoUrl } from '../clinicalPhotoService';
import { refFromStoredUrl } from '../../components/wound/StoredWoundImage';
import { drugFacts, woundHealing } from './sources';
import type {
  BAdmission, BPatient, BProgressNote, BScribePlan, BWoundAssessment, BriefingData, BPhoto, BNutrition,
} from './data';

/** Pull the first array out of an API envelope ({ entries: [...] }, { notes: [...] }...). */
export function rowsOf<T = any>(data: unknown): T[] {
  if (Array.isArray(data)) return data as T[];
  if (data && typeof data === 'object') {
    for (const v of Object.values(data as Record<string, unknown>)) if (Array.isArray(v)) return v as T[];
  }
  return [];
}

const ACTIVE_ADMISSION = /^(active|admitted|current|in[_ ]?patient)$/i;

/** The admission the patient is in now (none for a clinic patient). */
export function currentAdmission(rows: BAdmission[]): BAdmission | null {
  const open = rows.filter((a) => ACTIVE_ADMISSION.test(String(a.status ?? '')) && !a.discharge_date);
  if (!open.length) return null;
  return [...open].sort((a, b) => String(b.admission_date || b.created_at || '').localeCompare(String(a.admission_date || a.created_at || '')))[0];
}

/** SOAP is stored as JSON text (sometimes twice encoded). */
export function parseSoap(raw: unknown): BProgressNote['soap'] {
  let s: any = raw;
  for (let i = 0; i < 2 && typeof s === 'string'; i++) { try { s = JSON.parse(s); } catch { break; } }
  if (typeof s === 'string') return s.trim() ? { note: s } : null;
  return s && typeof s === 'object' ? s : null;
}

const lines = (xs: PlanLine[] | undefined) => (xs ?? []).map((l) => l?.text).filter(Boolean).join('; ');

/**
 * An approved scribe plan as text: its own words, laid out by heading. The
 * reasons ("why") are left out; nothing is added.
 */
export function scribePlanText(p: ScribePlan | string | null | undefined): string {
  if (!p) return '';
  if (typeof p === 'string') return p;
  const out: string[] = [];
  for (const pr of p.problems ?? []) {
    const parts = ([['Goals', pr.goals], ['Investigations', pr.investigations], ['Treatment', pr.treatment], ['Monitoring', pr.monitoring], ['Referrals', pr.referrals]] as const)
      .map(([h, xs]) => { const t = lines(xs as PlanLine[]); return t ? `${h}: ${t}.` : ''; }).filter(Boolean);
    if (pr.problem) out.push(`${pr.problem}. ${parts.join(' ')}`.trim());
  }
  for (const c of p.comorbidities ?? []) { const t = lines(c.actions); if (t) out.push(`${c.condition}: ${t}.`); }
  for (const g of p.general ?? []) { const t = lines(g.items); if (t) out.push(`${g.heading}: ${t}.`); }
  if (p.carriedOver?.length) out.push(`Carried over: ${lines(p.carriedOver)}.`);
  if (p.dischargeCriteria?.length) out.push(`Discharge criteria: ${p.dischargeCriteria.join('; ')}.`);
  if (p.followUp?.length) out.push(`Follow-up: ${p.followUp.join('; ')}.`);
  if (p.cautions?.length) out.push(`Cautions: ${p.cautions.join('; ')}.`);
  return out.join('\n');
}

// Session cache of resolved image URLs (blob URLs stay valid while the tab lives).
const imageUrls = new Map<string, Promise<string | null>>();
function cachedUrl(key: string, resolve: () => Promise<string | null>): Promise<string | null> {
  let p = imageUrls.get(key);
  if (!p) {
    p = resolve().catch(() => null);
    imageUrls.set(key, p);
    // A miss (offline) is tried again next time.
    p.then((u) => { if (!u) imageUrls.delete(key); });
  }
  return p;
}

async function woundPhotoSrc(stored: string | null | undefined): Promise<string | null> {
  if (!stored) return null;
  const ref = refFromStoredUrl(stored);
  if (!ref) return /^(blob:|data:|https?:)/.test(stored) ? stored : null;
  return cachedUrl(ref, () => resolveWoundImageUrl(ref));
}

/** mdt_patient_teams.specialties is JSON text on some rows. */
function specialtyList(v: unknown): string[] {
  let x: any = v;
  if (typeof x === 'string') { try { x = JSON.parse(x); } catch { x = x.split(/\s*,\s*/); } }
  return Array.isArray(x) ? x.map(String).filter(Boolean) : [];
}

export interface LoadedBriefing { data: BriefingData; missing: string[] }

/**
 * Everything the briefing needs for one patient. Throws only when the
 * patient cannot be found; every other source fails soft.
 */
export async function loadBriefingData(patientId: string): Promise<LoadedBriefing> {
  const patient = (await patientService.getPatient(patientId)) as unknown as BPatient | null;
  if (!patient) throw new Error('Patient not found');
  const pid = String(patient.id ?? patientId);
  const missing: string[] = [];
  const safe = async <T>(label: string, f: () => Promise<T>, empty: T): Promise<T> => {
    try { return await f(); } catch { missing.push(label); return empty; }
  };
  const get = (url: string) => apiClient.get(url, { freshRead: true });
  const q = encodeURIComponent(pid);

  const [
    admissions, mdt, team, clinical, plans, scribe, prescriptions, vitals, glucose, fluids, labOrders, labResults,
    uploads, surgeries, grafts, transfusions, wounds, photos, nutrition, wardRounds, progress, mdtDocs, risks,
    discharges, transfers,
  ] = await Promise.all([
    safe('admissions', async () => rowsOf<BAdmission>(await apiClient.getAdmissions(undefined, pid)), [] as BAdmission[]),
    safe('MDT details', () => get(`/mdt/patient-info/${q}`), null as any),
    safe('team', async () => (await medicalTeamService.getPatientMedicalTeamFromAPI(pid)).map((m) => ({ name: m.full_name || m.name, roleLabel: m.roleLabel, role: m.role })), [] as BriefingData['team']),
    safe('problems and encounters', () => clinicalEncounterService.list(pid), null as any),
    safe('treatment plans', () => treatmentPlanningService.getPatientTreatmentPlans(pid), [] as any[]),
    safe('approved plans', () => scribePlanService.forPatient(pid), null as any),
    safe('prescriptions', async () => rowsOf(await apiClient.getPrescriptions(pid)), [] as any[]),
    safe('vital signs', async () => rowsOf(await get(`/vital-signs?patientId=${q}`)), [] as any[]),
    safe('blood glucose', async () => rowsOf(await get(`/blood-glucose?patientId=${q}`)), [] as any[]),
    safe('fluid balance', async () => rowsOf(await get(`/fluid-balance?patientId=${q}`)), [] as any[]),
    safe('lab requests', async () => rowsOf(await get(`/lab-orders?patientId=${q}`)), [] as any[]),
    safe('lab results', () => labService.getLabResults(pid), [] as any[]),
    safe('uploaded results', async () => rowsOf(await get(`/investigation-uploads?patientId=${q}`)), [] as any[]),
    safe('operations', async () => rowsOf(await apiClient.getSurgeries(pid)), [] as any[]),
    safe('skin grafts', async () => (await skinGraftService.episodesFor(pid)).episodes ?? [], [] as any[]),
    safe('transfusions', () => bloodTransfusionService.getPatientTransfusions(pid), [] as any[]),
    safe('wounds', () => listWounds(pid), [] as any[]),
    safe('clinical photographs', () => listClinicalPhotos(pid), [] as any[]),
    safe('nutrition', () => nutritionService.patient(pid), null as any),
    safe('ward rounds', () => wardRoundsService.getPatientWardRounds(pid), [] as any[]),
    safe('progress notes', async () => rowsOf(await get(`/progress-notes?patientId=${q}`)), [] as any[]),
    safe('MDT notes', async () => rowsOf(await get(`/mdt-documentation?patientId=${q}`)), [] as any[]),
    safe('risk scores', async () => rowsOf(await apiClient.getRiskAssessments(pid)), [] as any[]),
    safe('discharges', async () => rowsOf(await get(`/discharge-summaries?patientId=${q}`)), [] as any[]),
    safe('ward moves', async () => rowsOf(await apiClient.getPatientTransfers(pid)), [] as any[]),
  ]);

  // Each wound's assessments, with their photographs resolved.
  const woundAssessments: BWoundAssessment[] = (await Promise.all((wounds as any[]).map((w) =>
    safe(`wound ${w.label || w.id} assessments`, async () => {
      const rows: any[] = await getWoundTimeline(w.id);
      return Promise.all(rows.filter((a) => !a.deleted_at).map(async (a) => ({ ...a, wound_id: a.wound_id ?? w.id, photoSrc: await woundPhotoSrc(a.image_url) })));
    }, [] as BWoundAssessment[]),
  ))).flat();

  const photoRows: BPhoto[] = (await Promise.all((photos as any[]).map(async (p) => {
    const src = await cachedUrl(p.ref, () => photoUrl(p.ref));
    return src ? { ref: p.ref, src, caption: p.caption, takenBy: p.takenBy, capturedAt: p.capturedAt } : null;
  }))).filter(Boolean) as BPhoto[];

  const scribePlans: BScribePlan[] = ((scribe?.plans ?? []) as any[]).map((s) => ({
    id: s.id, status: s.status, reviewed_by_name: s.reviewed_by_name, reviewed_at: s.reviewed_at,
    approved_plan: scribePlanText(s.approved_plan), plan: scribePlanText(s.plan),
  }));

  const n = nutrition as any;
  const nutritionData: BNutrition | null = n ? { measurements: n.measurements, assessments: n.assessments, meal_plans: n.meal_plans } : null;

  return {
    missing,
    data: {
      patient,
      admission: currentAdmission(admissions),
      mdt: mdt ? { patient_type: mdt.patient_type, consulting_unit: mdt.consulting_unit, referring_hospital: mdt.referring_hospital, specialties: specialtyList(mdt.mdt_team?.specialties) } : null,
      team: (team ?? []).filter((m) => m?.name),
      problems: clinical?.problems ?? [],
      planItems: clinical?.plan_items ?? [],
      encounters: clinical?.encounters ?? [],
      treatmentPlans: plans as any[],
      scribePlans,
      prescriptions: prescriptions as any[],
      drugFacts,
      vitals: vitals as any[],
      glucose: glucose as any[],
      fluids: fluids as any[],
      labOrders: labOrders as any[],
      labResults: labResults as any[],
      uploads: uploads as any[],
      surgeries: surgeries as any[],
      grafts: grafts as any[],
      transfusions: transfusions as any[],
      wounds: wounds as any[],
      woundAssessments,
      woundHealing,
      photos: photoRows,
      nutrition: nutritionData,
      wardRounds: wardRounds as any[],
      progressNotes: (progress as any[]).map((r) => ({ ...r, soap: parseSoap(r.soap) })),
      mdtDocs: mdtDocs as any[],
      risks: risks as any[],
      discharges: discharges as any[],
      transfers: transfers as any[],
    },
  };
}
