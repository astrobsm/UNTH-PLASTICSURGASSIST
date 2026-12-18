/**
 * /risk-scores — the bedside risk scores for one patient, in the order the
 * clinic and the ward use them:
 *   ?set=preop      before surgery: STOP-BANG, airway, frailty
 *   ?set=admission  on admission and on the ward: falls, Waterlow, frailty
 *   (none)          all five
 * Caprini, Braden, MUST, bleeding and RCRI stay where they already are
 * (registration and the pre-op form); this page links to them.
 */
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ShieldAlert, Search } from 'lucide-react';
import { patientService } from '../services/patientService';
import { useOnSelectedPatient } from '../hooks/useSelectedPatient';
import RiskScoresPanel from '../components/riskScores/RiskScoresPanel';
import type { ScoreType } from '../services/clinicalScores';

const SETS: Record<string, { title: string; types: ScoreType[]; also: { label: string; href: string } }> = {
  preop: {
    title: 'Before surgery',
    types: ['stop_bang', 'airway', 'frailty_cfs'],
    also: { label: 'Caprini, bleeding, RCRI, Braden and consent: the pre-op form on the surgery booking', href: '/clinic-appointments?tab=surgery' },
  },
  admission: {
    title: 'On admission and on the ward',
    types: ['morse_falls', 'waterlow', 'frailty_cfs'],
    also: { label: 'Caprini, Braden and MUST are taken at registration', href: '/patients?register=1' },
  },
};
const ALL: ScoreType[] = ['stop_bang', 'airway', 'frailty_cfs', 'morse_falls', 'waterlow'];

export default function RiskScoresPage() {
  const [params, setParams] = useSearchParams();
  const set = SETS[params.get('set') || ''];
  const [patients, setPatients] = useState<any[]>([]);
  const [query, setQuery] = useState('');
  const [patient, setPatient] = useState<any>(null);

  useOnSelectedPatient((p) => setPatient(p));
  useEffect(() => {
    patientService.getAllPatients().then((list: any[]) => {
      setPatients(list || []);
      const want = params.get('patient');
      if (want) {
        const p = (list || []).find((x: any) => String(x.id) === want);
        if (p) setPatient(p);
      }
    }).catch(() => setPatients([]));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return patients.filter(p =>
      `${p.first_name || ''} ${p.last_name || ''} ${p.hospital_number || ''}`.toLowerCase().includes(q)).slice(0, 8);
  }, [query, patients]);

  const pick = (p: any) => {
    setPatient(p);
    setQuery('');
    const next = new URLSearchParams(params);
    next.set('patient', String(p.id));
    setParams(next, { replace: true });
  };

  return (
    <div className="space-y-4 max-w-3xl" data-testid="risk-scores-page">
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-6 w-6 text-red-600" />
          <h1 className="text-xl font-bold text-gray-900">Risk scores{set ? `: ${set.title.toLowerCase()}` : ''}</h1>
        </div>
        <div className="flex flex-wrap gap-2 mt-3">
          {[['', 'All'], ['preop', 'Before surgery'], ['admission', 'Admission & ward']].map(([k, label]) => (
            <button key={k} type="button"
              onClick={() => { const n = new URLSearchParams(params); if (k) n.set('set', k); else n.delete('set'); setParams(n, { replace: true }); }}
              className={`text-sm px-3 py-1.5 rounded-full border ${(params.get('set') || '') === k ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-gray-700 border-gray-300'}`}>
              {label}
            </button>
          ))}
        </div>
        <div className="relative mt-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder={patient ? 'Change patient: name or hospital number' : 'Find the patient: name or hospital number'}
            className="form-input pl-9 w-full"
            aria-label="Find patient"
          />
          {matches.length > 0 && (
            <ul className="absolute z-10 mt-1 w-full bg-white border rounded-lg shadow max-h-72 overflow-auto">
              {matches.map(p => (
                <li key={p.id}>
                  <button type="button" onClick={() => pick(p)} className="w-full text-left px-3 py-2 hover:bg-gray-50 text-sm">
                    {p.first_name} {p.last_name} <span className="text-gray-500">({p.hospital_number})</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        {patient && (
          <p className="mt-3 text-sm text-gray-700">
            <span className="font-semibold">{patient.first_name} {patient.last_name}</span> · {patient.hospital_number}
          </p>
        )}
        {set && (
          <p className="mt-2 text-xs text-gray-600">Also: <Link className="text-blue-700 underline" to={set.also.href}>{set.also.label}</Link></p>
        )}
      </div>

      {patient ? (
        <RiskScoresPanel key={patient.id} patient={patient} types={set ? set.types : ALL} startOpen={false} />
      ) : (
        <p className="text-sm text-gray-500">Choose a patient to see and record their scores.</p>
      )}
    </div>
  );
}
