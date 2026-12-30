/**
 * Printing and sharing a consult letter — kept light (no template engine) so
 * the Consults module can use it too. jsPDF loads only when a letter is printed.
 */
import toast from 'react-hot-toast';
import { loadPdfLibrary } from '../../../utils/pdfUtils';

export type LetterUrgency = 'emergency' | 'urgent' | 'routine';

/** wa.me link with the letter (no number: the doctor picks the chat and sends it). */
export const whatsAppLetterLink = (letter: string) => `https://wa.me/?text=${encodeURIComponent(letter.slice(0, 3500))}`;

export async function printLetter(unit: string, letter: string, urgency: LetterUrgency, meta: { patientName: string; hospitalNumber?: string }, draft: boolean) {
  try { await loadPdfLibrary(); } catch { toast.error('Could not download the PDF tool. Check the connection and try again.'); return; }
  const { generateLetterPdf } = await import('../../../services/tumorBoardPdfService');
  generateLetterPdf({
    title: `${draft ? 'DRAFT — ' : ''}Referral — ${unit}`,
    body: letter,
    urgencyLabel: urgency === 'routine' ? null : urgency.toUpperCase(),
    fileName: `referral-${unit.replace(/[^A-Za-z0-9]+/g, '_')}-${meta.hospitalNumber || 'patient'}.pdf`,
  }, { patientName: meta.patientName, hospitalNumber: meta.hospitalNumber });
}
