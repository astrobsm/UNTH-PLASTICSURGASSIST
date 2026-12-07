/**
 * Registrar duties: read and acknowledged at the registrar's next sign-in
 * (the gate in App.tsx), and the first thing on their dashboard after that.
 */
import { useState } from 'react';
import { ClipboardList, CheckCircle2 } from 'lucide-react';
import HOResponsibilitiesGuide from './HOResponsibilitiesGuide';
import { REGISTRAR_GUIDE, REGISTRAR_DUTIES_VERSION, REGISTRAR_SECTIONS } from '../data/registrarDuties';

const authHeader = () => ({ Authorization: `Bearer ${localStorage.getItem('auth_token') || ''}` });
export const registrarAckKey = (userId: string | number) => `reg_ack_${userId}_${REGISTRAR_DUTIES_VERSION}`;

/** Has this registrar acknowledged the current duties? Server first, then this device. */
export async function registrarDutiesAcknowledged(userId: string | number): Promise<boolean> {
  try {
    const r = await fetch(`/api/users/ho-acknowledgment?kind=registrar&version=${REGISTRAR_DUTIES_VERSION}`, { headers: authHeader() });
    if (r.ok) {
      const d = await r.json();
      if (d.acknowledged) localStorage.setItem(registrarAckKey(userId), 'true');
      return !!d.acknowledged;
    }
  } catch { /* offline: fall back to this device */ }
  return localStorage.getItem(registrarAckKey(userId)) === 'true';
}

export async function acknowledgeRegistrarDuties(userId: string | number): Promise<void> {
  localStorage.setItem(registrarAckKey(userId), 'true');
  try {
    await fetch('/api/users/ho-acknowledgment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...authHeader() },
      body: JSON.stringify({ kind: 'registrar', version: REGISTRAR_DUTIES_VERSION }),
    });
  } catch { /* recorded on this device; the server copy is retried at the next sign-in */ }
}

/** Full-screen: must scroll to the end and tick before the app opens. */
export function RegistrarDutiesGate({ onAcknowledge }: { onAcknowledge: () => void }) {
  return <HOResponsibilitiesGuide mode="acknowledgment" content={REGISTRAR_GUIDE} onAcknowledge={onAcknowledge} />;
}

/**
 * First on a registrar's dashboard: the duties at a glance, and the full guide.
 * `supervisor`: the same card on a consultant's or administrator's dashboard.
 */
export function RegistrarDutiesCard({ supervisor = false }: { supervisor?: boolean } = {}) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <section data-testid="registrar-duties-card" className="card border-l-4 border-indigo-500 p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <div className="shrink-0 rounded-lg bg-indigo-100 p-2"><ClipboardList className="h-5 w-5 text-indigo-600" aria-hidden /></div>
            <div className="min-w-0">
              <h2 className="text-sm font-semibold text-gray-900 sm:text-base">{supervisor ? 'Registrar Duties & App Guide' : 'Your duties as a Registrar'}</h2>
              <ul className="mt-1 grid gap-x-4 gap-y-0.5 text-xs text-gray-700 sm:grid-cols-2">
                {REGISTRAR_SECTIONS.map((s) => (
                  <li key={s.title} className="flex items-start gap-1.5">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-500" aria-hidden />
                    <span>{s.title.replace(/^\d+\.\s*/, '')}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <button type="button" onClick={() => setOpen(true)} className="shrink-0 rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white hover:bg-indigo-700 sm:text-sm">
            Read duties
          </button>
        </div>
      </section>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60 p-0 sm:p-4">
          <HOResponsibilitiesGuide mode="reference" content={REGISTRAR_GUIDE} onClose={() => setOpen(false)} />
        </div>
      )}
    </>
  );
}
