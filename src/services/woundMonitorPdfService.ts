/**
 * Wound Monitor PDFs (A4, the app's clinical PDF standard via pdfUtils):
 *  - Wound assessment: patient, wound, latest measurements and tissue %, the
 *    annotated photograph, the area trend and the healing analytics.
 *  - Dressing protocol: from the wound phase, exudate, infection signs and
 *    malodour (rules in woundDressingProtocol.ts).
 */
import {
  addBodyText, addBulletList, addFooter, addPDFHeader, addSectionHeader, addSimpleTable, addWarningBox,
  createPDF, formatDateForPDF, formatDateTimeForPDF, PDF_COLORS, PDF_MARGINS, needsNewPage, addNewPage, loadPdfLibrary,
} from '../utils/pdfUtils';
import { computeHealingAnalytics, healingAlerts, HEALING_STATUS_META, type Wound, type WoundAssessment } from './woundMonitorService';
import { dressingProtocol } from './woundDressingProtocol';
import { resolveWoundImageUrl } from './woundImageSync';
import { refFromStoredUrl } from '../components/wound/StoredWoundImage';

interface PatientInfo { first_name?: string; last_name?: string; hospital_number?: string }

const nameOf = (p: PatientInfo) => [p.first_name, p.last_name].filter(Boolean).join(' ') || 'Patient';
const num = (v: unknown, d = 2) => (v == null || v === '' || !Number.isFinite(Number(v)) ? '—' : Number(v).toFixed(d));
const byDate = (list: WoundAssessment[]) => [...list].sort((a, b) => new Date(a.assessed_at || 0).getTime() - new Date(b.assessed_at || 0).getTime());

/** A stored photograph as a JPEG data URL (null if it cannot be loaded here). */
export async function photoDataUrl(stored?: string | null): Promise<{ data: string; w: number; h: number } | null> {
  if (!stored) return null;
  try {
    const ref = refFromStoredUrl(stored);
    const url = ref ? await resolveWoundImageUrl(ref) : stored;
    if (!url) return null;
    const img = await new Promise<HTMLImageElement>((res, rej) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = rej; i.src = url; });
    const k = Math.min(1, 1400 / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas'); c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext('2d')!.drawImage(img, 0, 0, c.width, c.height);
    return { data: c.toDataURL('image/jpeg', 0.85), w: c.width, h: c.height };
  } catch { return null; }
}

function header(pdf: ReturnType<typeof createPDF>, title: string, patient: PatientInfo, wound: Wound): number {
  let y = addPDFHeader(pdf, title, `${nameOf(patient)}${patient.hospital_number ? ` · ${patient.hospital_number}` : ''}`);
  y = addSimpleTable(pdf, ['Wound', 'Site', 'Aetiology', 'First seen'], [[
    wound.label || wound.wound_type || 'Wound',
    [wound.anatomical_location, wound.body_side].filter(Boolean).join(', ') || '—',
    wound.etiology || wound.wound_type || '—',
    wound.date_first_seen ? formatDateForPDF(wound.date_first_seen) : '—',
  ]], y + 2);
  return y + 4;
}

/** Area-over-time line chart drawn directly in the PDF. */
function trendChart(pdf: ReturnType<typeof createPDF>, list: WoundAssessment[], y: number): number {
  const pts = byDate(list).filter(a => a.area_cm2 != null && a.assessed_at)
    .map(a => ({ t: new Date(a.assessed_at!).getTime(), v: Number(a.area_cm2) })).filter(p => Number.isFinite(p.v));
  if (pts.length < 2) return addBodyText(pdf, 'Trend: at least two measured assessments are needed.', y);
  const x0 = PDF_MARGINS.left + 12, w = 170, h = 50, top = y + 2;
  const tMin = pts[0].t, tMax = pts[pts.length - 1].t || tMin + 1;
  const vMax = Math.max(...pts.map(p => p.v)) * 1.1 || 1;
  const X = (t: number) => x0 + ((t - tMin) / (tMax - tMin || 1)) * w;
  const Y = (v: number) => top + h - (v / vMax) * h;
  pdf.setDrawColor(150, 150, 150); pdf.setLineWidth(0.2);
  pdf.line(x0, top, x0, top + h); pdf.line(x0, top + h, x0 + w, top + h);
  pdf.setFontSize(9); pdf.setTextColor(0, 0, 0);
  pdf.text(`${vMax.toFixed(1)} cm²`, x0 - 2, top + 3, { align: 'right' });
  pdf.text('0', x0 - 2, top + h, { align: 'right' });
  pdf.text(formatDateForPDF(new Date(tMin)), x0, top + h + 5);
  pdf.text(formatDateForPDF(new Date(tMax)), x0 + w, top + h + 5, { align: 'right' });
  pdf.setDrawColor(PDF_COLORS.primary.r, PDF_COLORS.primary.g, PDF_COLORS.primary.b); pdf.setLineWidth(0.6);
  for (let i = 1; i < pts.length; i++) pdf.line(X(pts[i - 1].t), Y(pts[i - 1].v), X(pts[i].t), Y(pts[i].v));
  pdf.setFillColor(PDF_COLORS.primary.r, PDF_COLORS.primary.g, PDF_COLORS.primary.b);
  for (const p of pts) pdf.circle(X(p.t), Y(p.v), 0.9, 'F');
  return top + h + 10;
}

export async function downloadWoundAssessmentPdf(patient: PatientInfo, wound: Wound, assessments: WoundAssessment[]) {
  await loadPdfLibrary();
  const pdf = createPDF();
  const sorted = byDate(assessments);
  const latest = sorted[sorted.length - 1];
  const analytics = computeHealingAnalytics(assessments);
  let y = header(pdf, 'Wound Assessment', patient, wound);
  const page = (need: number) => { if (needsNewPage(pdf, y, need)) y = addNewPage(pdf); };

  y = addSectionHeader(pdf, `Latest assessment${latest?.assessed_at ? ` — ${formatDateTimeForPDF(latest.assessed_at)}` : ''}`, y);
  if (!latest) {
    y = addBodyText(pdf, 'No assessments recorded yet.', y);
  } else {
    y = addSimpleTable(pdf, ['Area cm²', 'Length cm', 'Width cm', 'Depth cm', 'Perimeter cm'],
      [[num(latest.area_cm2), num(latest.length_cm), num(latest.width_cm), num(latest.depth_cm), num(latest.perimeter_cm)]], y);
    y = addSimpleTable(pdf, ['Granulation %', 'Slough %', 'Eschar %', 'Epithelial %', 'Bone %', 'Foreign body %'],
      [[num(latest.granulation_pct, 1), num(latest.slough_pct, 1), num(latest.necrotic_pct, 1), num(latest.epithelial_pct, 1),
        num(latest.bone_pct, 1), num(latest.foreign_body_pct, 1)]], y + 2);
    const bedside = [
      latest.exudate_amount && `Exudate: ${latest.exudate_amount}${latest.exudate_type ? ` (${latest.exudate_type})` : ''}`,
      latest.malodour != null && `Malodour: ${latest.malodour ? 'yes' : 'no'}`,
      latest.pain_score != null && `Pain: ${latest.pain_score}/10`,
      latest.periwound_skin && `Periwound: ${latest.periwound_skin}`,
      Array.isArray(latest.signs_of_infection) && latest.signs_of_infection.length && `Infection signs: ${latest.signs_of_infection.join(', ')}`,
      latest.dressing_type && `Dressing: ${latest.dressing_type}${latest.dressing_frequency ? `, ${latest.dressing_frequency}` : ''}`,
      latest.healing_stage && `Healing stage: ${latest.healing_stage}`,
      `Scale: ${latest.scale_reliable ? `calibrated (${latest.calibration_type || 'marker'})` : 'not reliably calibrated — sizes approximate'}`,
    ].filter(Boolean) as string[];
    y = addBulletList(pdf, bedside, y + 3);
    if (latest.clinical_description) y = addBodyText(pdf, `Description: ${latest.clinical_description}`, y + 1);

    const photo = await photoDataUrl(latest.overlay_url || latest.image_url);
    if (photo) {
      const maxW = 120, maxH = 90;
      const k = Math.min(maxW / photo.w, maxH / photo.h);
      page(maxH * 0.6 + 10);
      pdf.addImage(photo.data, 'JPEG', PDF_MARGINS.left, y + 2, photo.w * k, photo.h * k);
      y += photo.h * k + 4;
      y = addBodyText(pdf, latest.overlay_url ? 'Annotated photograph: calibration line, wound margin and traced tissue.' : 'Photograph.', y, { fontSize: 10 });
    }
  }

  page(80);
  y = addSectionHeader(pdf, 'Healing analytics', y + 2);
  y = addSimpleTable(pdf, ['Status', 'Area reduction', 'Velocity', 'Projected closure', 'Assessments'], [[
    HEALING_STATUS_META[analytics.status].label,
    `${analytics.percentAreaReduction.toFixed(0)}%`,
    `${analytics.velocityCm2PerWeek.toFixed(2)} cm²/week`,
    analytics.projectedDaysToClosure != null ? `${analytics.projectedDaysToClosure} days` : '—',
    String(analytics.assessmentCount),
  ]], y);
  const alerts = healingAlerts(analytics);
  if (alerts.length) y = addWarningBox(pdf, 'Alerts', alerts, y + 3);
  page(70);
  y = addSectionHeader(pdf, 'Area trend', y + 2);
  y = trendChart(pdf, assessments, y);

  page(40);
  y = addSectionHeader(pdf, 'Assessment history', y);
  addSimpleTable(pdf, ['Date', 'Area cm²', 'L × W cm', 'Gran / Slough / Eschar / Epi / Bone / FB %'],
    [...sorted].reverse().slice(0, 25).map(a => [
      a.assessed_at ? formatDateForPDF(a.assessed_at) : '—', num(a.area_cm2),
      `${num(a.length_cm, 1)} × ${num(a.width_cm, 1)}`,
      [a.granulation_pct, a.slough_pct, a.necrotic_pct, a.epithelial_pct, a.bone_pct, a.foreign_body_pct].map(v => num(v, 0)).join(' / '),
    ]), y);
  addFooter(pdf);
  pdf.save(`Wound_Assessment_${(wound.label || 'wound').replace(/[^\w]+/g, '_')}_${new Date().toISOString().slice(0, 10)}.pdf`);
}

export function downloadDressingProtocolPdf(patient: PatientInfo, wound: Wound, assessments: WoundAssessment[]) {
  const sorted = byDate(assessments);
  const latest = sorted[sorted.length - 1] || {};
  const p = dressingProtocol(latest);
  const pdf = createPDF();
  let y = header(pdf, 'Dressing Protocol', patient, wound);
  y = addSectionHeader(pdf, `Wound phase: ${p.phaseLabel}`, y);
  y = addBodyText(pdf, `Aim: ${p.aim}`, y);
  y = addBodyText(pdf, `Based on the assessment of ${(latest as WoundAssessment).assessed_at ? formatDateForPDF((latest as WoundAssessment).assessed_at!) : '—'}: exudate ${(latest as WoundAssessment).exudate_amount || 'not recorded'}, malodour ${(latest as WoundAssessment).malodour ? 'present' : 'not recorded/absent'}.`, y + 1, { fontSize: 10 });
  y = addSectionHeader(pdf, 'Procedure', y + 3);
  y = addBulletList(pdf, [
    `Cleansing: ${p.cleansing}`,
    `Primary dressing: ${p.primary.join('; or ')}`,
    `Secondary dressing: ${p.secondary}`,
    `Change: ${p.frequency}`,
  ], y);
  if (p.exposedBone.present) {
    y = addWarningBox(pdf, `Exposed bone${p.exposedBone.pct != null ? ` (${p.exposedBone.pct.toFixed(0)}% of the wound bed)` : ''}`,
      [...p.exposedBone.dressing.slice(1, 2), ...p.exposedBone.actions], y + 3);
  }
  if (p.foreignBody.present) {
    y = addWarningBox(pdf, `Foreign body${p.foreignBody.pct != null ? ` (${p.foreignBody.pct.toFixed(0)}% of the wound bed)` : ''}`,
      [...p.foreignBody.dressing.slice(1), ...p.foreignBody.actions], y + 3);
  }
  if (p.infection.suspected) y = addWarningBox(pdf, `Infection suspected (${p.infection.signs.join(', ') || 'purulent exudate'})`, p.infection.actions, y + 3);
  if (p.odour.length) { y = addSectionHeader(pdf, 'Malodour', y + 3); y = addBulletList(pdf, p.odour, y); }
  if (p.cautions.length) y = addWarningBox(pdf, 'Cautions', p.cautions, y + 3);
  y = addBodyText(pdf, 'Suggested from the recorded assessment. Confirm against the patient, local formulary and senior advice before use.', y + 4, { fontSize: 10 });
  addFooter(pdf);
  pdf.save(`Dressing_Protocol_${(wound.label || 'wound').replace(/[^\w]+/g, '_')}_${new Date().toISOString().slice(0, 10)}.pdf`);
}
