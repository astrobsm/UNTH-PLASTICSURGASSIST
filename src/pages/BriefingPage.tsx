/**
 * /briefing/:patientId: the team briefing slideshow for one patient. An
 * admitted patient gets a ward briefing, anyone else a clinic briefing. Built
 * from the record only (see services/briefing/buildBriefing).
 */
import { useParams, useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { BriefingDeck, DECK_BUTTON } from '../components/briefing/BriefingDeck';
import { PptxButton } from '../components/briefing/PptxButton';
import { TeamLinkButton } from '../components/briefing/TeamLinkButton';
import { useLiveBriefing } from '../components/briefing/useLiveBriefing';
import { loadBriefingData } from '../services/briefing/load';

export default function BriefingPage() {
  const { patientId } = useParams<{ patientId: string }>();
  const navigate = useNavigate();
  const { briefing, error, missing, refreshing, refresh } = useLiveBriefing(patientId, loadBriefingData);
  const close = () => (window.history.length > 1 ? navigate(-1) : navigate(`/patients/${patientId}`));

  if (!briefing) {
    return (
      <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-slate-900 p-6 text-center text-white" data-testid="briefing-loading">
        {error ? (
          <>
            <p className="max-w-sm">The briefing could not be built: {error}</p>
            <div className="flex gap-3">
              <button type="button" onClick={refresh} className="min-h-[44px] rounded-lg bg-white px-4 font-medium text-slate-900">Try again</button>
              <button type="button" onClick={close} className="min-h-[44px] rounded-lg border border-white/40 px-4">Back</button>
            </div>
          </>
        ) : (
          <>
            <Loader2 className="h-8 w-8 animate-spin" />
            <p>Gathering the record…</p>
          </>
        )}
      </div>
    );
  }

  const warning = [
    error ? `Last refresh failed (${error}); showing the previous version.` : '',
    missing.length ? `Not loaded: ${missing.join(', ')}. Those slides may be missing.` : '',
  ].filter(Boolean).join(' ');

  return <BriefingDeck briefing={briefing} onClose={close} onRefresh={refresh} refreshing={refreshing} warning={warning || undefined}
    actions={<>
      <TeamLinkButton patientId={patientId!} briefing={briefing} className={DECK_BUTTON} />
      <PptxButton briefing={briefing} className={DECK_BUTTON} />
    </>} />;
}
