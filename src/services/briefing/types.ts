/**
 * The patient briefing deck: slides built from the patient's record only
 * (quoted, never summarised) plus slide titles and presenter notes. The same
 * slides drive the live slideshow and (later) the PowerPoint download and the
 * shared copies. Built by buildBriefing(); no AI writes any of it.
 */

export type CalloutTone = 'danger' | 'warn' | 'info' | 'ok';

export type SlideBlock =
  | { kind: 'bullets'; heading?: string; items: string[] }
  | { kind: 'steps'; heading?: string; items: string[] }
  | { kind: 'kv'; heading?: string; rows: [string, string][] }
  | { kind: 'table'; heading?: string; head: string[]; rows: string[][] }
  | { kind: 'callout'; tone: CalloutTone; text: string }
  /** A line graph over time (vital signs, wound area, lab trends). */
  | { kind: 'chart'; heading?: string; unit: string; series: ChartSeries[]; band?: { low?: number; high?: number } }
  /** Photographs: signed-in staff only (withoutPhotos removes them from any shared copy). */
  | { kind: 'photos'; heading?: string; photos: SlidePhoto[] };

export interface ChartSeries {
  name: string;
  /** t: epoch milliseconds; v: the value. Oldest first. */
  points: { t: number; v: number }[];
}

export interface SlidePhoto {
  /** A URL or data URL the signed-in device can show. */
  src: string;
  caption: string;
}

export type BriefingSection =
  | 'title' | 'glance' | 'safety' | 'diagnosis' | 'problems' | 'aims' | 'team'
  | 'medicines' | 'drug_info' | 'investigations' | 'labs' | 'vitals' | 'monitoring'
  | 'wounds' | 'wound_monitor' | 'photos' | 'feeding' | 'procedures' | 'reviews'
  | 'course' | 'escalation' | 'summary';

export interface Slide {
  /** Stable across rebuilds, so the viewer stays on the same slide when the record changes. */
  id: string;
  section: BriefingSection;
  title: string;
  subtitle?: string;
  blocks: SlideBlock[];
  /** Points for whoever presents: what to check with the team, never clinical advice. */
  notes: string[];
  /** Wording still awaiting the consultant's sign-off. */
  draft?: boolean;
}

export interface Briefing {
  setting: 'ward';
  /** A clinic patient who is not admitted. */
  outpatient?: boolean;
  /** Set on the copy shared with the family. */
  audience?: 'family';
  patientName: string;
  /** Hospital number (or record id): names the downloaded file, never the patient's name. */
  ref?: string;
  /** "Ward 2, bed 4" or "Clinic". */
  where: string;
  builtAt: Date;
  slides: Slide[];
}

export const briefingKind = (b: Pick<Briefing, 'outpatient'>) =>
  b.outpatient ? 'Clinic team briefing' : 'Ward team briefing';

export const SECTION_LABEL: Record<BriefingSection, string> = {
  title: 'Title', glance: 'At a glance', safety: 'Safety alerts', diagnosis: 'Diagnosis', problems: 'Problems',
  aims: 'Aims of treatment', team: 'The team', medicines: 'Medicines', drug_info: 'Drug information',
  investigations: 'Investigations', labs: 'Laboratory results', vitals: 'Vital signs',
  monitoring: 'Monitoring and review', wounds: 'Wound care', wound_monitor: 'Wound monitoring',
  photos: 'Clinical photographs', feeding: 'Feeding and nutrition', procedures: 'Procedures',
  reviews: "Doctors' reviews", course: 'Course in hospital', escalation: 'When to call for help', summary: 'Summary',
};
