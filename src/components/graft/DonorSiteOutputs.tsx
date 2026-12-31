/**
 * Donor site Phase 5 outputs, on the donor site itself: the one-page case
 * note, the referral letter to dermatology (timeline + chosen photographs,
 * editable, printed or handed to WhatsApp by the doctor), and the biopsy
 * request with its specimen checklist. The patient handout (English, Igbo,
 * Pidgin) prints from the donor site review.
 */
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { FileText, Loader2, Mail, Microscope } from 'lucide-react';
import type { GraftEpisode, GraftSite } from '../../services/skinGraftService';
import { donorCaseNote, donorDermatologyLetter, letterPhotos, LETTER_PHOTO_MAX, patientOf } from '../../clinical/donorSite/outputs';
import { SELECT_TESTS } from '../../clinical/templates/fieldRequests';
import { createReviewRequests, printReviewRequestForm, type ReviewRequest } from '../../services/reviewRequestService';
import { whatsAppLetterLink } from '../clinical/conditions/letterPrint';
import { loadPdfLibrary } from '../../utils/pdfUtils';
import { useAuthStore } from '../../store/authStore';

/** The source note on the order: must start "Donor site review" so its result raises the donor-site alert. */
export const DONOR_BIOPSY_SOURCE = 'Donor site review — requested from the donor site monitor';

const BTN = 'inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border px-3 text-sm font-medium disabled:opacity-50';

export function DonorSiteOutputs({ site, episode, openAlerts = [] }: { site: GraftSite; episode: GraftEpisode; openAlerts?: string[] }) {
  const user = useAuthStore((s) => s.user) as { name?: string; full_name?: string } | null;
  const author = user?.name || user?.full_name || '____________________';
  const patient = patientOf(episode);
  const [busy, setBusy] = useState<string | null>(null);
  const [letterOpen, setLetterOpen] = useState(false);
  const offered = useMemo(() => letterPhotos(site.series), [site.series]);
  const [chosen, setChosen] = useState<number[]>(() => offered.slice(0, 2).map((p) => p.assessmentId));
  const [urgent, setUrgent] = useState(false);
  const photos = offered.filter((p) => chosen.includes(p.assessmentId)).sort((a, b) => String(a.capturedAt).localeCompare(String(b.capturedAt)));
  const drafted = donorDermatologyLetter({ patient, episode, site, photos, author, urgent });
  const [letter, setLetter] = useState(drafted);
  const [edited, setEdited] = useState(false);
  useEffect(() => { if (!edited) setLetter(drafted); }, [drafted, edited]);
  const [confirmBiopsy, setConfirmBiopsy] = useState(false);

  const pdf = async (kind: 'note' | 'letter') => {
    setBusy(kind);
    try {
      await loadPdfLibrary();
      const m = await import('../../services/donorSitePdf');
      if (kind === 'note') await m.downloadDonorCaseNotePdf(donorCaseNote({ patient, episode, site, openAlerts }), patient, site);
      else await m.downloadDonorLetterPdf(letter, patient, photos, urgent);
    } catch {
      toast.error('Could not make the PDF. Check the connection and try again.');
    } finally { setBusy(null); }
  };

  const biopsy = async () => {
    const t = SELECT_TESTS['biopsy|Donor site biopsy (3 specimens)'];
    const req: ReviewRequest = { test: t.test, category: t.category, type: 'lab', priority: urgent ? 'urgent' : 'routine', fields: [`Donor site: ${site.site_label || site.anatomical_location || site.id}`], checklist: t.checklist };
    setBusy('biopsy');
    try {
      const { orders, failed } = await createReviewRequests(String(episode.patient_id), [req], DONOR_BIOPSY_SOURCE);
      if (failed.length) toast.error(`The lab request was not created: ${failed[0].error}`);
      else toast.success(orders[req.test] === 'queued' ? 'Biopsy request saved on this device; it is sent when the signal returns' : 'Biopsy request sent to the lab');
      await printReviewRequestForm({ patientName: patient.name, hospitalNumber: patient.hospitalNumber || undefined, diagnosis: 'Donor site: non-healing or recurrent breakdown' }, [req], { requestedBy: author });
    } catch {
      toast.error('Could not make the request form. Check the connection and try again.');
    } finally { setBusy(null); setConfirmBiopsy(false); }
  };

  return (
    <div className="rounded-xl border border-gray-200 p-3 space-y-2" data-testid="donor-outputs">
      <p className="text-sm font-semibold text-gray-800">Outputs</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => void pdf('note')} disabled={!!busy} className={`${BTN} border-teal-300 text-teal-800`} data-testid="donor-case-note">
          {busy === 'note' ? <Loader2 className="w-4 h-4 animate-spin" /> : <FileText className="w-4 h-4" />} Case note (1-page PDF)
        </button>
        <button type="button" onClick={() => setLetterOpen((v) => !v)} aria-expanded={letterOpen} className={`${BTN} border-indigo-300 text-indigo-800`} data-testid="donor-letter-toggle">
          <Mail className="w-4 h-4" /> Letter to dermatology
        </button>
        {!confirmBiopsy ? (
          <button type="button" onClick={() => setConfirmBiopsy(true)} disabled={!!busy} className={`${BTN} border-amber-300 text-amber-900`} data-testid="donor-biopsy">
            <Microscope className="w-4 h-4" /> Biopsy request (3 specimens)
          </button>
        ) : (
          <span className="inline-flex flex-wrap items-center gap-2 text-xs text-amber-900" data-testid="donor-biopsy-confirm">
            Send a {urgent ? 'URGENT ' : ''}biopsy request to the lab and print the form?
            <button type="button" onClick={() => void biopsy()} disabled={!!busy} className={`${BTN} bg-amber-600 text-white border-amber-600`}>
              {busy === 'biopsy' && <Loader2 className="w-4 h-4 animate-spin" />} Yes, request it
            </button>
            <button type="button" onClick={() => setConfirmBiopsy(false)} className="underline">Cancel</button>
          </span>
        )}
      </div>
      <label className="flex items-center gap-2 text-xs text-gray-700">
        <input type="checkbox" checked={urgent} onChange={(e) => setUrgent(e.target.checked)} /> Urgent (letter and biopsy request)
      </label>

      {letterOpen && (
        <div className="space-y-2 rounded-lg bg-indigo-50/50 border border-indigo-200 p-2" data-testid="donor-letter">
          {offered.length > 0 && (
            <fieldset className="text-xs">
              <legend className="font-medium text-indigo-900">Photographs to enclose (up to {LETTER_PHOTO_MAX})</legend>
              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1">
                {offered.map((p) => {
                  const on = chosen.includes(p.assessmentId);
                  return (
                    <label key={p.assessmentId} className="inline-flex items-center gap-1">
                      <input type="checkbox" checked={on} disabled={!on && chosen.length >= LETTER_PHOTO_MAX}
                        onChange={() => setChosen((c) => (on ? c.filter((x) => x !== p.assessmentId) : [...c, p.assessmentId]))} />
                      {String(p.capturedAt).slice(0, 10)}{p.day != null ? ` (day ${p.day})` : ''}
                    </label>
                  );
                })}
              </div>
            </fieldset>
          )}
          <textarea value={letter} onChange={(e) => { setLetter(e.target.value); setEdited(true); }} rows={14}
            className="w-full rounded border border-indigo-200 p-2 font-mono text-[11px] leading-4" aria-label="Letter to dermatology" />
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => void pdf('letter')} disabled={!!busy} className={`${BTN} bg-indigo-600 text-white border-indigo-600`} data-testid="donor-letter-pdf">
              {busy === 'letter' && <Loader2 className="w-4 h-4 animate-spin" />} Print letter + photographs (PDF)
            </button>
            <a href={whatsAppLetterLink(letter)} target="_blank" rel="noopener noreferrer" className="text-xs text-green-700 underline">Send by WhatsApp (text only; you choose the chat)</a>
            {edited && <button type="button" onClick={() => setEdited(false)} className="text-xs underline text-gray-600">Undo my edits</button>}
          </div>
          <p className="text-[11px] text-indigo-900">Draft: check and edit before sending. Photographs travel only in the PDF.</p>
        </div>
      )}
      <p className="text-[11px] text-gray-600">The patient handout (English, Igbo, Pidgin; translations awaiting a native-speaker check) prints from the donor site review.</p>
    </div>
  );
}

export default DonorSiteOutputs;
