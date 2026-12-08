/**
 * Limb salvage, lymphoedema, tumour board and shopping lists as sections of a
 * patient's encounter record.
 *
 * Each module keeps its own full page; a section shows this patient's records
 * from it and opens the module with the patient already chosen
 * (`?patientId=`, read by useSelectedPatient). Records are matched on the
 * patient's id or hospital number, because the modules were written at
 * different times and do not all store the same id.
 */
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, ExternalLink, Loader2 } from 'lucide-react';
import { db } from '../../db/database';
import { diabeticFootService } from '../../services/diabeticFootService';
import { getBoard, type TumorBoardCase } from '../../services/tumorBoardService';
import { format } from 'date-fns';

export interface ModulePatientRef {
  /** The id in the patient-profile URL. */
  id: string;
  /** Any other id the patient is known by (server id). */
  altIds?: Array<string | number | null | undefined>;
  hospitalNumber?: string | null;
}

/** Whether a record belongs to this patient: any known id, or the hospital number. */
export function belongsTo(
  rec: { patient_id?: unknown; patientId?: unknown; hospital_number?: unknown; patient_hospital_number?: unknown },
  p: ModulePatientRef,
): boolean {
  const ids = new Set([p.id, ...(p.altIds || [])].filter(v => v != null && v !== '').map(String));
  const rid = rec.patient_id ?? rec.patientId;
  if (rid != null && rid !== '' && ids.has(String(rid))) return true;
  const hn = String(p.hospitalNumber || '').trim().toLowerCase();
  const rhn = String(rec.hospital_number ?? rec.patient_hospital_number ?? '').trim().toLowerCase();
  return !!hn && hn === rhn;
}

const when = (d: unknown) => {
  if (!d) return '—';
  const t = new Date(d as any);
  return Number.isNaN(t.getTime()) ? '—' : format(t, 'dd MMM yyyy');
};

function useRecords<T>(load: () => Promise<T[]>, deps: unknown[]): { rows: T[]; loading: boolean } {
  const [rows, setRows] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let off = false;
    setLoading(true);
    load().then(r => { if (!off) setRows(r); }).catch(() => { if (!off) setRows([]); })
      .finally(() => { if (!off) setLoading(false); });
    return () => { off = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return { rows, loading };
}

const Shell: React.FC<{
  testId: string; loading: boolean; count: number; empty: string;
  newLabel: string; onNew: () => void; onOpen: () => void; children: React.ReactNode;
}> = ({ testId, loading, count, empty, newLabel, onNew, onOpen, children }) => (
  <div data-testid={testId} className="space-y-3">
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={onNew}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-primary-600 text-white text-sm font-medium hover:bg-primary-700">
        <Plus className="w-4 h-4" /> {newLabel}
      </button>
      <button type="button" onClick={onOpen}
        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-gray-300 text-sm text-gray-700 hover:bg-gray-50">
        <ExternalLink className="w-4 h-4" /> Open module
      </button>
    </div>
    {loading ? (
      <p className="text-sm text-gray-500 flex items-center gap-2"><Loader2 className="w-4 h-4 animate-spin" /> Loading…</p>
    ) : count === 0 ? (
      <p className="text-sm text-gray-500">{empty}</p>
    ) : (
      <ul className="divide-y divide-gray-100 rounded-lg border border-gray-100">{children}</ul>
    )}
  </div>
);

const Row: React.FC<{ title: string; detail?: string; date: string; onClick?: () => void }> = ({ title, detail, date, onClick }) => (
  <li>
    <button type="button" onClick={onClick} disabled={!onClick}
      className="w-full text-left px-3 py-2 flex items-start justify-between gap-3 hover:bg-gray-50 disabled:hover:bg-transparent">
      <span className="min-w-0">
        <span className="block text-sm font-medium text-gray-800">{title}</span>
        {detail && <span className="block text-xs text-gray-500">{detail}</span>}
      </span>
      <span className="text-xs text-gray-500 whitespace-nowrap">{date}</span>
    </button>
  </li>
);

const q = (p: ModulePatientRef) => `?patientId=${encodeURIComponent(p.id)}`;

export const LimbSalvageSection: React.FC<{ patient: ModulePatientRef }> = ({ patient }) => {
  const navigate = useNavigate();
  const { rows, loading } = useRecords(async () => {
    const all = await diabeticFootService.getAllAssessments();
    return all.filter(a => belongsTo(a as any, patient))
      .sort((a, b) => new Date(b.assessmentDate as any).getTime() - new Date(a.assessmentDate as any).getTime());
  }, [patient.id, patient.hospitalNumber]);
  return (
    <Shell testId="section-limb-salvage" loading={loading} count={rows.length}
      empty="No limb salvage assessment for this patient."
      newLabel="New limb salvage assessment"
      onNew={() => navigate(`/limb-salvage${q(patient)}`)} onOpen={() => navigate('/limb-salvage')}>
      {rows.map(a => {
        const risk = a.riskCategory ? diabeticFootService.getRiskCategoryDisplay(a.riskCategory) : null;
        return <Row key={a.id} title={risk ? `${risk.icon} ${risk.label}` : 'Assessment'}
          detail={`Score ${a.totalScore ?? '—'} · ${a.status}`} date={when(a.assessmentDate)} />;
      })}
    </Shell>
  );
};

export const LymphedemaSection: React.FC<{ patient: ModulePatientRef }> = ({ patient }) => {
  const navigate = useNavigate();
  const { rows, loading } = useRecords(async () => {
    const all: any[] = await db.lymphedema_assessments.toArray();
    return all.filter(a => belongsTo(a, patient))
      .sort((a, b) => new Date(b.assessment_date).getTime() - new Date(a.assessment_date).getTime());
  }, [patient.id, patient.hospitalNumber]);
  return (
    <Shell testId="section-lymphedema" loading={loading} count={rows.length}
      empty="No lymphoedema assessment for this patient."
      newLabel="New lymphoedema assessment"
      onNew={() => navigate(`/lymphedema${q(patient)}`)} onOpen={() => navigate('/lymphedema')}>
      {rows.map(a => (
        <Row key={a.id} title={`${String(a.affected_limb || 'Limb').replace(/_/g, ' ')} · ISL stage ${a.isl_stage ?? '—'}`}
          detail={[a.volume_difference_pct != null ? `Volume difference ${Math.round(a.volume_difference_pct)}%` : null, a.status].filter(Boolean).join(' · ')}
          date={when(a.assessment_date)} />
      ))}
    </Shell>
  );
};

export const TumorBoardSection: React.FC<{ patient: ModulePatientRef }> = ({ patient }) => {
  const navigate = useNavigate();
  const { rows, loading } = useRecords(async () => {
    const { cases } = await getBoard();
    return cases.filter((c: TumorBoardCase) => belongsTo(c as any, patient));
  }, [patient.id, patient.hospitalNumber]);
  return (
    <Shell testId="section-tumor-board" loading={loading} count={rows.length}
      empty="This patient has no tumour board case."
      newLabel="New tumour board case"
      onNew={() => navigate(`/tumor-board${q(patient)}`)} onOpen={() => navigate('/tumor-board')}>
      {rows.map(c => (
        <Row key={c.id} title={c.diagnosis || 'Case'}
          detail={[c.current_stage_formatted || c.current_stage_group, c.status?.replace(/_/g, ' ')].filter(Boolean).join(' · ')}
          date={when(c.date_of_diagnosis)} onClick={() => navigate(`/tumor-board?case=${encodeURIComponent(String(c.id))}`)} />
      ))}
    </Shell>
  );
};

const LIST_CATEGORY: Record<string, string> = {
  surgery: 'Surgery', wound_dressing: 'Wound dressing', bedside_debridement: 'Bedside debridement',
};

export const ShoppingListSection: React.FC<{ patient: ModulePatientRef }> = ({ patient }) => {
  const navigate = useNavigate();
  const { rows, loading } = useRecords(async () => {
    const all: any[] = await db.table('shopping_lists').toArray();
    return all.filter(l => belongsTo(l, patient))
      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
  }, [patient.id, patient.hospitalNumber]);
  return (
    <Shell testId="section-shopping-list" loading={loading} count={rows.length}
      empty="No shopping list saved for this patient."
      newLabel="New shopping list"
      onNew={() => navigate(`/shopping-list${q(patient)}`)} onOpen={() => navigate('/shopping-list')}>
      {rows.map(l => (
        <Row key={l.id} title={`${LIST_CATEGORY[l.category] || l.category || 'List'} · ${l.total_items ?? (l.items?.length || 0)} items`}
          detail={(l.items || []).slice(0, 4).map((i: any) => `${i.name} ×${i.quantity}`).join(', ') + ((l.items?.length || 0) > 4 ? '…' : '')}
          date={when(l.created_at)} />
      ))}
    </Shell>
  );
};
