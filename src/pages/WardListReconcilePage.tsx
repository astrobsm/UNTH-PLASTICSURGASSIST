/**
 * Ward round list → the app's admitted patients.
 *
 * Paste the list the units keep. For every name, tick the patient it is (or
 * register them as new); every other admitted patient is listed with a
 * suggested decision — discharge, or keep (admitted under a consult, or
 * admitted since the cut-off date). Nothing changes until Apply.
 */
import React from 'react';
import { ClipboardList, Search, Check, AlertTriangle, Users, ArrowLeftRight } from 'lucide-react';
import { apiClient } from '../services/apiClient';
import { parseWardList, shareUnits, type WardListEntry } from '../utils/wardListParser';

interface Candidate { patientId: number | string; name: string; hospitalNumber: string; score: number; admitted: boolean; admissionId: number | null; ward: string; bed: string; unit: 1 | 2 | null; admittedOn: string | null }
interface Admitted { admissionId: number; patientId: number | string; name: string; hospitalNumber: string; ward: string; bed: string; unit: 1 | 2 | null; admittedOn: string; consult: boolean }
type Action = 'match' | 'new' | 'skip' | null;
interface Row extends WardListEntry { action: Action; patientId: number | string | null; candidates: Candidate[]; unitChosen: 1 | 2 | null; unitShared: boolean }

const fmt = (d?: string | null) => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '—');

function defaultDecision(e: WardListEntry, c: Candidate[]): { action: Action; patientId: number | string | null } {
  if (e.status === 'name_unknown') return { action: 'skip', patientId: null };
  const exact = c.filter((x) => x.score === 100);
  if (e.status !== 'admitted') {
    const adm = exact.filter((x) => x.admitted);
    return adm.length === 1 ? { action: 'match', patientId: adm[0].patientId } : { action: 'skip', patientId: null };
  }
  if (exact.length === 1) return { action: 'match', patientId: exact[0].patientId };
  if (!c.length) return { action: 'new', patientId: null };
  return { action: null, patientId: null }; // similar names: the user decides
}

export default function WardListReconcilePage() {
  const [text, setText] = React.useState('');
  const [cutoff, setCutoff] = React.useState('2026-11-06');
  const [rows, setRows] = React.useState<Row[]>([]);
  const [admitted, setAdmitted] = React.useState<Admitted[]>([]);
  const [discharge, setDischarge] = React.useState<Record<number, boolean>>({});
  const [busy, setBusy] = React.useState(false);
  const [error, setError] = React.useState('');
  const [report, setReport] = React.useState<any>(null);

  const read = async () => {
    setError(''); setReport(null);
    const entries = parseWardList(text);
    if (!entries.length) { setError('No patients found. Paste the list with one numbered patient per line under each ward heading.'); return; }
    setBusy(true);
    try {
      const res: any = await apiClient.request('/ward-list?action=preview', { method: 'POST', body: JSON.stringify({ entries }), timeout: 30000 } as any);
      const cands: Candidate[][] = entries.map((_, i) => res.entries[i]?.candidates || []);
      const decided = entries.map((e, i) => defaultDecision(e, cands[i]));
      // A pre-ticked patient already in a unit stays there where the equal share allows.
      const current = decided.map((d, i) => (d.action === 'match' ? cands[i].find((c) => String(c.patientId) === String(d.patientId))?.unit ?? null : null));
      const units = shareUnits(entries, current);
      const next: Row[] = entries.map((e, i) => ({
        ...e, candidates: cands[i], ...decided[i], unitChosen: units[i], unitShared: !e.unit && units[i] !== null,
      }));
      setRows(next);
      setAdmitted(res.admitted || []);
      setDischarge({});
    } catch (e: any) {
      setError(e?.message || 'Could not read the admitted patients.');
    } finally {
      setBusy(false);
    }
  };

  const set = (i: number, patch: Partial<Row>) => setRows((rs) => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  // Every other admitted patient, with the suggested decision (user may override).
  const kept = new Set(rows.filter((r) => r.action === 'match' && r.patientId != null).map((r) => String(r.patientId)));
  const others = admitted.filter((a) => !kept.has(String(a.patientId)));
  const reasonKeep = (a: Admitted) => (a.consult ? 'Admitted under a consult' : new Date(a.admittedOn) >= new Date(cutoff) ? `Admitted since ${fmt(cutoff)}` : '');
  const willDischarge = (a: Admitted) => (discharge[a.admissionId] ?? !reasonKeep(a));

  const undecided = rows.filter((r) => r.action === null).length;
  const dupes = (() => {
    const seen = new Map<string, number>();
    for (const r of rows) if (r.action === 'match' && r.patientId != null) seen.set(String(r.patientId), (seen.get(String(r.patientId)) || 0) + 1);
    return [...seen].filter(([, n]) => n > 1).map(([id]) => id);
  })();
  const toRegister = rows.filter((r) => r.action === 'new' && r.status === 'admitted').length;
  const toKeep = rows.filter((r) => r.action === 'match' && r.status === 'admitted').length;
  const toDischarge = others.filter(willDischarge).length + rows.filter((r) => r.action === 'match' && r.status !== 'admitted').length;
  const noUnit = rows.filter((r) => r.status === 'admitted' && r.action !== 'skip' && !r.unitChosen).length;

  const apply = async () => {
    if (undecided || dupes.length || noUnit) return;
    if (!window.confirm(`Apply the ward round list?\n\n• Register and admit ${toRegister} new patient(s)\n• Keep ${toKeep} admitted (ward, bed and unit updated; consultant from the unit)\n• Discharge ${toDischarge} patient(s)\n\nThis changes the record on every device.`)) return;
    setBusy(true); setError('');
    try {
      const res: any = await apiClient.request('/ward-list?action=apply', {
        method: 'POST', timeout: 120000,
        body: JSON.stringify({
          cutoff,
          entries: rows.map((r) => ({ index: r.index, action: r.action, patientId: r.patientId, surname: r.surname, firstName: r.firstName, title: r.title, ward: r.ward, bed: r.bed, unit: r.unitChosen, status: r.status, notes: r.notes })),
          discharge: others.filter(willDischarge).map((a) => a.admissionId),
        }),
      } as any);
      setReport(res.report);
    } catch (e: any) {
      setError(e?.message || 'The list was not applied.');
    } finally {
      setBusy(false);
    }
  };

  if (report) {
    return (
      <div className="max-w-4xl mx-auto space-y-4">
        <h1 className="text-xl font-bold text-gray-900">Ward round list applied</h1>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center">
          {[['Registered', report.registered], ['Admitted', report.admitted], ['Kept / updated', report.updated], ['Discharged', report.discharged], ['Skipped', report.skipped]].map(([k, v]) => (
            <div key={k} className="rounded-lg bg-white border p-3"><div className="text-2xl font-bold">{v}</div><div className="text-xs text-gray-600">{k}</div></div>
          ))}
        </div>
        {report.errors?.length > 0 && (
          <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
            <p className="font-semibold">{report.errors.length} could not be applied:</p>
            <ul className="list-disc pl-5">{report.errors.map((e: any, i: number) => <li key={i}>{e.name || `Admission ${e.admissionId}`}: {e.error}</li>)}</ul>
          </div>
        )}
        <ul className="divide-y rounded-lg border bg-white text-sm">
          {report.rows.map((r: any, i: number) => <li key={i} className="px-3 py-2 flex justify-between gap-2"><span>{r.name}</span><span className="text-gray-600">{r.result}{r.unit ? ` · Unit ${r.unit}` : ''}{r.hospitalNumber && r.result === 'registered and admitted' ? ` · ${r.hospitalNumber} (update the number)` : ''}</span></li>)}
        </ul>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-4">
      <div>
        <h1 className="flex items-center gap-2 text-xl font-bold text-gray-900"><ClipboardList className="h-6 w-6 text-green-700" /> Ward round list → admitted patients</h1>
        <p className="text-sm text-gray-600 mt-1">
          Paste the ward round list. You tick which patient each name is; patients with no unit on the list are shared equally between the two units;
          every other admitted patient is offered for discharge, except those admitted under a consult or since the date below. Nothing changes until you apply.
        </p>
      </div>

      <div className="rounded-xl border bg-white p-4 space-y-3">
        <textarea aria-label="Ward round list" value={text} onChange={(e) => setText(e.target.value)} rows={8}
          placeholder={'*WARD 9*\n1. Eze Chinenye – B5\n2. Madu Blessing – B17- Unit 2'} className="w-full rounded-lg border p-3 font-mono text-sm" />
        <div className="flex flex-wrap items-end gap-3">
          <label className="text-sm">
            <span className="block text-gray-700">Keep everyone admitted on or after</span>
            <input type="date" value={cutoff} onChange={(e) => setCutoff(e.target.value)} className="mt-1 rounded-lg border px-3 py-2 text-sm" aria-label="Keep admitted since" />
          </label>
          <button type="button" onClick={read} disabled={busy || !text.trim()} className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50">
            <Search className="h-4 w-4" /> {busy && !rows.length ? 'Reading…' : 'Read the list and find the patients'}
          </button>
        </div>
        {error && <p className="text-sm text-red-700">{error}</p>}
      </div>

      {rows.length > 0 && (
        <>
          <section className="rounded-xl border bg-white">
            <header className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3">
              <h2 className="font-semibold text-gray-900">On the list ({rows.length})</h2>
              {undecided > 0 && <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-medium text-amber-900">{undecided} to decide — tick the patient, or register as new</span>}
            </header>
            <ul className="divide-y">
              {rows.map((r, i) => (
                <li key={i} data-testid="list-row" className={`px-4 py-3 ${r.action === null ? 'bg-amber-50/60' : ''}`}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900">
                        {r.title && <span className="text-gray-500">{r.title} </span>}{r.name}
                        {r.status === 'discharged' && <span className="ml-2 rounded bg-gray-200 px-1.5 text-xs">discharged on the list</span>}
                        {r.status === 'dama' && <span className="ml-2 rounded bg-gray-200 px-1.5 text-xs">DAMA on the list</span>}
                        {r.status === 'name_unknown' && <span className="ml-2 rounded bg-red-100 px-1.5 text-xs text-red-800">name not recalled — cannot register</span>}
                      </p>
                      <p className="text-xs text-gray-500">{r.ward}{r.bed ? ` · Bed ${r.bed}` : ''}{r.notes.length ? ` · ${r.notes.join('; ')}` : ''}</p>
                    </div>
                    {r.status === 'admitted' && r.action !== 'skip' && (
                      <label className="text-xs text-gray-700">
                        Unit{' '}
                        <select aria-label={`Unit for ${r.name}`} value={r.unitChosen ?? ''} onChange={(e) => set(i, { unitChosen: (Number(e.target.value) || null) as 1 | 2 | null, unitShared: false })} className="rounded border px-2 py-1 text-sm">
                          <option value="">—</option><option value="1">Unit 1</option><option value="2">Unit 2</option>
                        </select>
                        <span className="ml-1 text-gray-400">{r.unit ? 'from the list' : r.unitShared ? 'shared equally' : ''}</span>
                      </label>
                    )}
                  </div>

                  {r.status !== 'name_unknown' && (
                    <div className="mt-2 space-y-1" role="radiogroup" aria-label={`Who is ${r.name}?`}>
                      {r.candidates.map((c) => (
                        <label key={String(c.patientId)} className="flex items-start gap-2 text-sm">
                          <input type="radio" name={`row-${i}`} className="mt-1" checked={r.action === 'match' && String(r.patientId) === String(c.patientId)} onChange={() => set(i, { action: 'match', patientId: c.patientId })} />
                          <span>
                            <span className="font-medium">{c.name}</span> <span className="text-gray-500">· {c.hospitalNumber}</span>
                            <span className={`ml-1.5 rounded px-1.5 text-[11px] ${c.score === 100 ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-900'}`}>{c.score === 100 ? 'same name' : c.score >= 90 ? 'name contains it' : 'similar name'}</span>
                            <span className="block text-xs text-gray-500">{c.admitted ? `Admitted ${fmt(c.admittedOn)} · ${c.ward || 'ward not recorded'}${c.unit ? ` · Unit ${c.unit}` : ''}` : 'Not currently admitted'}</span>
                          </span>
                        </label>
                      ))}
                      {r.status === 'admitted' && (
                        <label className="flex items-center gap-2 text-sm">
                          <input type="radio" name={`row-${i}`} checked={r.action === 'new'} onChange={() => set(i, { action: 'new', patientId: null })} />
                          Register as a new patient
                        </label>
                      )}
                      {r.action === 'new' && (
                        <div className="ml-6 flex flex-wrap items-center gap-2 text-sm">
                          <input aria-label="Surname" value={r.surname} onChange={(e) => set(i, { surname: e.target.value })} className="w-40 rounded border px-2 py-1" placeholder="Surname" />
                          <button type="button" title="Swap surname and first name" onClick={() => set(i, { surname: r.firstName, firstName: r.surname })} className="rounded border p-1"><ArrowLeftRight className="h-4 w-4" /></button>
                          <input aria-label="First name" value={r.firstName} onChange={(e) => set(i, { firstName: e.target.value })} className="w-40 rounded border px-2 py-1" placeholder="First name" />
                          <span className="text-xs text-gray-500">A temporary hospital number is given — update it from the record.</span>
                        </div>
                      )}
                      <label className="flex items-center gap-2 text-sm text-gray-600">
                        <input type="radio" name={`row-${i}`} checked={r.action === 'skip'} onChange={() => set(i, { action: 'skip', patientId: null })} />
                        Skip
                      </label>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-xl border bg-white">
            <header className="border-b px-4 py-3">
              <h2 className="flex items-center gap-2 font-semibold text-gray-900"><Users className="h-5 w-5" /> Other admitted patients ({others.length})</h2>
              <p className="text-xs text-gray-600">Ticked = discharge. Patients admitted under a consult, or since {fmt(cutoff)}, are kept unless you tick them.</p>
            </header>
            <ul className="divide-y">
              {others.map((a) => {
                const why = reasonKeep(a);
                return (
                  <li key={a.admissionId} data-testid="other-row" className="flex items-center gap-3 px-4 py-2 text-sm">
                    <input type="checkbox" aria-label={`Discharge ${a.name}`} checked={willDischarge(a)} onChange={(e) => setDischarge((d) => ({ ...d, [a.admissionId]: e.target.checked }))} />
                    <span className="min-w-0 flex-1">
                      <span className="font-medium">{a.name || 'Unnamed'}</span> <span className="text-gray-500">· {a.hospitalNumber} · {a.ward || 'ward not recorded'}{a.unit ? ` · Unit ${a.unit}` : ''} · admitted {fmt(a.admittedOn)}</span>
                    </span>
                    {why ? <span className="rounded bg-blue-50 px-2 py-0.5 text-xs text-blue-800">{why} — kept</span> : <span className="rounded bg-gray-100 px-2 py-0.5 text-xs text-gray-700">not on the list</span>}
                  </li>
                );
              })}
            </ul>
          </section>

          <div className="sticky bottom-0 flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-white p-4 shadow">
            <p className="text-sm text-gray-700">
              Register <b>{toRegister}</b> · keep <b>{toKeep}</b> · discharge <b>{toDischarge}</b>
              {undecided > 0 && <span className="ml-2 text-amber-800"><AlertTriangle className="inline h-4 w-4" /> {undecided} still to decide</span>}
              {dupes.length > 0 && <span className="ml-2 text-red-700">The same patient is ticked for two names.</span>}
              {noUnit > 0 && <span className="ml-2 text-amber-800">{noUnit} without a unit.</span>}
            </p>
            <button type="button" onClick={apply} disabled={busy || undecided > 0 || dupes.length > 0 || noUnit > 0}
              className="flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50">
              <Check className="h-4 w-4" /> {busy ? 'Applying…' : 'Apply the ward round list'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
