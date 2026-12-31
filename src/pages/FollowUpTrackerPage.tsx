/**
 * Follow-up tracker (/follow-ups): visits missed, due today and due this week,
 * from review intervals, discharge follow-up dates and booked clinic
 * appointments (src/clinical/trackers/followUpTracker). Each row has a
 * WhatsApp reminder link the staff member taps: WhatsApp opens with the
 * message filled in and nothing is sent until they press Send there.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarClock, Copy, Loader2, MessageCircle, RefreshCw } from 'lucide-react';
import toast from 'react-hot-toast';
import { loadFollowUps, type FollowUpPatient } from '../services/trackersService';
import {
  GROUP_LABEL, dueText, followUpMessage, whatsAppLink, type FollowUpGroup, type FollowUpItem,
} from '../clinical/trackers/followUpTracker';
import { normalizeForWhatsApp } from '../components/PhoneActions';
import { ThresholdNotice } from '../components/trackers/TrackerBits';

const GROUPS: FollowUpGroup[] = ['missed', 'today', 'week'];
const TONE: Record<FollowUpGroup, string> = { missed: 'border-red-300 bg-red-50', today: 'border-amber-300 bg-amber-50', week: 'border-gray-200 bg-white' };
const SOURCE_LABEL = { review: 'Review', discharge: 'Discharge', appointment: 'Clinic' } as const;

function Row({ it, p }: { it: FollowUpItem; p?: FollowUpPatient }) {
  const message = followUpMessage({ firstName: p?.firstName, item: it });
  const link = p?.phone ? whatsAppLink(normalizeForWhatsApp(p.phone), message) : null;
  const patientHref = /^\d+$/.test(it.patientId) ? `/patients/${it.patientId}` : null;
  return (
    <li className="bg-white rounded border p-3 flex flex-wrap gap-3 items-start justify-between" data-testid="follow-up-row">
      <div className="text-sm min-w-0">
        {patientHref
          ? <Link to={patientHref} className="font-medium text-blue-700 hover:underline">{p?.name || 'Patient'}</Link>
          : <span className="font-medium">{p?.name || 'Patient'}</span>}
        <span className="text-gray-500"> · {p?.hospitalNumber || 'no hospital number'}</span>
        <div className="text-gray-800">{it.what}</div>
        <div className="text-xs text-gray-600">
          <span className="inline-block px-1.5 rounded bg-gray-100 mr-1">{SOURCE_LABEL[it.source]}</span>
          Due {new Date(`${it.due}T00:00:00`).toLocaleDateString()} — {dueText(it)}
          {it.intervalFromPlan ? ' · interval from the review plan (draft)' : ''}
        </div>
      </div>
      <div className="flex gap-2 shrink-0">
        {link ? (
          <a href={link} target="_blank" rel="noopener noreferrer" data-testid="whatsapp-link"
            className="px-3 py-1.5 rounded bg-green-600 text-white text-sm flex items-center gap-1 hover:bg-green-700">
            <MessageCircle className="w-4 h-4" /> WhatsApp reminder
          </a>
        ) : <span className="text-xs text-gray-500 self-center">No phone number recorded</span>}
        <button type="button" title="Copy the message"
          onClick={() => { void navigator.clipboard?.writeText(message).then(() => toast.success('Message copied'), () => toast.error('Could not copy')); }}
          className="px-2 py-1.5 rounded border text-sm"><Copy className="w-4 h-4" /></button>
      </div>
    </li>
  );
}

export default function FollowUpTrackerPage() {
  const [items, setItems] = useState<FollowUpItem[]>([]);
  const [patients, setPatients] = useState<Record<string, FollowUpPatient>>({});
  const [unavailable, setUnavailable] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true); setError(null);
    try {
      const r = await loadFollowUps();
      setItems(r.items); setPatients(r.patients); setUnavailable(r.unavailable);
    } catch (e: any) {
      setError(e?.message || 'Could not load the follow-ups. Check the connection and try again.');
    } finally { setLoading(false); }
  }, []);
  useEffect(() => { void load(); }, [load]);

  const grouped = useMemo(() => Object.fromEntries(GROUPS.map(g => [g, items.filter(i => i.group === g)])) as Record<FollowUpGroup, FollowUpItem[]>, [items]);

  return (
    <div className="max-w-5xl mx-auto p-4 space-y-4" data-testid="follow-up-tracker-page">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div>
          <h1 className="text-xl font-semibold text-clinical-dark flex items-center gap-2"><CalendarClock className="w-6 h-6 text-blue-600" /> Follow-up tracker</h1>
          <p className="text-xs text-gray-500">From review intervals, discharge follow-up dates and booked clinic appointments. Patients on the ward are left out.</p>
        </div>
        <button type="button" onClick={() => void load()} disabled={loading} className="px-3 py-1.5 rounded border text-sm flex items-center gap-1 disabled:opacity-50">
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />} Refresh
        </button>
      </div>
      <ThresholdNotice extra="Missed = more than 3 days past the due day with no visit of any kind since. The reminder opens WhatsApp with the message ready; you press Send. Message wording is a draft." />
      {error && <p className="text-sm text-red-700">{error}</p>}
      {unavailable.length > 0 && <p className="text-xs text-gray-500">Could not read: {unavailable.join(', ')}.</p>}
      {GROUPS.map(g => (
        <section key={g} className={`rounded border p-3 ${TONE[g]}`}>
          <h2 className="text-sm font-semibold mb-2">{GROUP_LABEL[g]} ({grouped[g].length})</h2>
          {grouped[g].length === 0
            ? <p className="text-xs text-gray-500">None.</p>
            : <ul className="space-y-2">{grouped[g].map(it => <Row key={it.key} it={it} p={patients[it.patientId]} />)}</ul>}
        </section>
      ))}
    </div>
  );
}
