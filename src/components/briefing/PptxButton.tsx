/**
 * "Download PowerPoint" (signed-in staff only). The PowerPoint library loads
 * only when this is pressed. Spinner while it builds; on failure the button
 * says so and the next press tries again.
 */
import { useState } from 'react';
import { Download, Loader2, AlertTriangle } from 'lucide-react';
import toast from 'react-hot-toast';
import type { Briefing } from '../../services/briefing/types';

export function PptxButton({ briefing, className }: { briefing: Briefing; className: string }) {
  const [state, setState] = useState<'idle' | 'busy' | 'failed'>('idle');
  const [note, setNote] = useState('');

  const run = async () => {
    setState('busy'); setNote('');
    try {
      const { downloadBriefingPptx } = await import('../../services/briefing/pptx');
      const res = await downloadBriefingPptx(briefing);
      setState('idle');
      const msg = res.omittedPhotos ? `${res.omittedPhotos} photograph${res.omittedPhotos === 1 ? '' : 's'} could not be added to the file.` : '';
      setNote(msg);
      if (msg) toast(msg); else toast.success(`Saved ${res.fileName}`);
    } catch (e) {
      console.error('Briefing PowerPoint failed', e);
      setState('failed');
      setNote('The PowerPoint file could not be made. Press again to retry.');
      toast.error('The PowerPoint file could not be made. Press the button again to retry.');
    }
  };

  return (
    <>
      <button type="button" className={className} onClick={run} disabled={state === 'busy'} aria-label={state === 'failed' ? 'Try the PowerPoint download again' : 'Download PowerPoint'} data-testid="deck-download" title={note || 'Download PowerPoint'}>
        {state === 'busy' ? <Loader2 className="h-5 w-5 animate-spin" /> : state === 'failed' ? <AlertTriangle className="h-5 w-5 text-amber-300" /> : <Download className="h-5 w-5" />}
        <span className="hidden md:inline">{state === 'busy' ? 'Making file…' : state === 'failed' ? 'Try again' : 'PowerPoint'}</span>
      </button>
      {note && <span role="status" className="sr-only" data-testid="deck-download-note">{note}</span>}
    </>
  );
}
