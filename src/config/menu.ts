/**
 * The menu (owner's design, 18 Dec 2026): five groups in the sidebar —
 * Today, Patients, Ward Rounds, Clinic, Training & Presentations — and every
 * other screen inside the group where the work happens, in the order a busy
 * plastic surgery unit does it:
 *   Clinic: see the patient -> assess risk before booking surgery or
 *           admitting -> keep plans, investigations and follow-up on track.
 *   Ward:   round -> wounds and grafts -> inpatient safety (results,
 *           nutrition, critical care) -> work toward a safe discharge.
 * A screen may sit in more than one group when two kinds of work need it.
 *
 * The sidebar (components/Layout.tsx), the group pages (pages/MenuHubPage.tsx)
 * and the strips on Today and Patients (components/MenuHub.tsx) all read this
 * file. What a role sees is filtered by config/routeAccess — the table the
 * router gates on — so nothing is offered that would bounce the user back.
 */
import type { LucideIcon } from 'lucide-react';
import {
  Activity, Apple, Armchair, BarChart3, BedDouble, Bell, BookOpen, Brain, Bug, Calculator, CalendarCheck,
  ClipboardCheck, ClipboardList, Droplet, FileText, FlaskConical, Flame, FolderOpen, Footprints, GraduationCap,
  HeartPulse, ListChecks, Megaphone, MessageSquare, PhoneCall, Pill, Presentation, Scissors, ScrollText, Settings,
  Shield, ShieldCheck, ShoppingCart, Stethoscope, Syringe, UserCog, UserPlus, Users, Video, Waves, Wine, BookOpenCheck,
  CalendarClock, Camera, Layers, Clock, ShieldAlert,
} from 'lucide-react';
import { canAccess } from './routeAccess';

export type HubId = 'today' | 'patients' | 'ward' | 'clinic' | 'training';

export interface MenuItem {
  name: string;
  subtitle?: string;
  href: string;
  icon: LucideIcon;
  /** One line: what a doctor does there. */
  description: string;
}
export interface MenuSection { title: string; hint?: string; items: MenuItem[] }
export interface MenuHub {
  id: HubId;
  name: string;
  /** The group's own page. */
  href: string;
  icon: LucideIcon;
  purpose: string;
  sections: MenuSection[];
}

// ── Screens, defined once and placed in one or more groups ───────────────
const S = {
  consults: { name: 'Consults', href: '/consults', icon: Stethoscope, description: 'Referrals from other units: acknowledge, review, chase the team, export lists for review' },
  callDuty: { name: 'Call Duty Roster', href: '/call-duty', icon: PhoneCall, description: 'Who is on call, shift distribution and handover notes' },
  noticeBoard: { name: 'Notice Board', href: '/notice-board', icon: Megaphone, description: 'Unit notices and announcements' },
  chat: { name: 'Chat', href: '/chat', icon: MessageSquare, description: 'Staff messaging rooms, with video calls' },
  conference: { name: 'Video Conference', href: '/conference', icon: Video, description: "The unit's standing video meeting room" },
  notifications: { name: 'Notifications', href: '/notifications', icon: Bell, description: 'Phone alerts on this device and reminder settings' },
  approvals: { name: 'Approvals', href: '/approvals', icon: ShieldCheck, description: 'Everything waiting for your approval: reviews, nutrition, scribe plans, discharge summaries' },

  register: { name: 'Register a patient', href: '/patients?register=1', icon: UserPlus, description: 'New patient with admission risk screening: Caprini VTE, Braden pressure-injury and MUST nutrition' },
  bulkAdmit: { name: 'Bulk Register / Admit', href: '/bulk-admit', icon: UserPlus, description: 'Register and admit many patients at once' },
  admitDischarge: { name: 'Admission & Discharge', href: '/admission-discharge', icon: BedDouble, description: 'Admit; discharge with the WHO discharge assessment and summary; active list' },
  plans: { name: 'Treatment Plans', href: '/treatment-plan-manager', icon: ListChecks, description: 'Each plan, compliance, and the discharge-readiness checklist' },
  planTimeline: { name: 'Plan Timeline', href: '/treatment-planning', icon: CalendarClock, description: 'Overdue reviews, procedures, medicines and lab work across active plans' },
  labs: { name: 'Labs & Investigations', href: '/labs', icon: FlaskConical, description: 'Requests, results and trends (eGFR); follow up what is pending' },
  pendingResults: { name: 'Pending Results', href: '/labs?tab=chase', icon: Clock, description: 'Every investigation still waiting for a result, overdue first, with ward and bed: chase them before discharge' },
  preopScores: { name: 'Airway, OSA & Frailty', subtitle: 'STOP-BANG, airway, CFS', href: '/risk-scores?set=preop', icon: ShieldAlert, description: 'Sleep apnoea, difficult-airway red flags (incl. burn contracture, microstomia) and frailty, for the anaesthetist' },
  admissionScores: { name: 'Falls & Pressure Risk', subtitle: 'Morse, Waterlow, CFS', href: '/risk-scores?set=admission', icon: ShieldAlert, description: 'Falls, pressure injury and frailty on admission; reassess after surgery or a change' },
  prescriptions: { name: 'Prescriptions', href: '/prescriptions', icon: Pill, description: 'WHO/BNF-checked prescribing with renal dosing' },
  summaries: { name: 'Patient Summaries', href: '/patient-summaries', icon: FileText, description: "One patient's full care timeline, registration to today" },
  paperwork: { name: 'Paperwork', href: '/paperwork', icon: FolderOpen, description: 'Consult requests, discharge summaries and medical reports' },
  mdt: { name: 'MDT', href: '/mdt', icon: UserCog, description: 'Patients shared with other specialties: referrals, reviews, meetings' },

  woundCare: { name: 'Wound Care', href: '/wound-care', icon: HeartPulse, description: 'Wound assessment and treatment protocols' },
  burnCare: { name: 'Burn Care', href: '/burn-care', icon: Flame, description: 'Burn patients (ICU and ward) and the burn protocol' },
  limbSalvage: { name: 'Limb Salvage', href: '/limb-salvage', icon: Footprints, description: 'Diabetic and non-diabetic limb risk assessment and decision' },
  pressureSore: { name: 'Pressure Sore', href: '/pressure-sore', icon: Armchair, description: 'Staging, Braden, TIME framework and surgical options' },
  softTissue: { name: 'Soft Tissue Infection', href: '/soft-tissue-infection', icon: Bug, description: 'Cellulitis to necrotising soft-tissue infection protocol' },
  sickleUlcer: { name: 'Sickle Cell Ulcer', href: '/sickle-cell-ulcer', icon: HeartPulse, description: 'Leg-ulcer assessment, nutrition and hydration protocol' },
  keloidCare: { name: 'Keloid Care', href: '/keloid-care', icon: Syringe, description: 'Multi-modality keloid treatment plans' },
  sjs: { name: 'SJS / TEN', href: '/sjs-management', icon: Layers, description: 'SCORTEN, management and counselling' },
  lymphedema: { name: 'Lymphoedema', href: '/lymphedema', icon: Waves, description: 'Limb volume, care plan and education' },
  detox: { name: 'Substance Detox', href: '/substance-detox', icon: Wine, description: 'Substance-use assessment and detox decision support' },

  wardRounds: { name: 'Ward Round Notes', href: '/ward-rounds', icon: ClipboardList, description: "Document today's reviews; each patient's rounds by date" },
  scribe: { name: 'AI Medical Scribe', href: '/ai-scribe', icon: Brain, description: 'Dictate the round or review; the notes are structured for you' },
  wardCensus: { name: 'Ward Census', href: '/ward-census', icon: ClipboardCheck, description: 'Send a census link to the ward doctors; review flagged beds' },
  wardList: { name: 'Ward Round List', href: '/ward-list', icon: ClipboardCheck, description: "Paste the unit's ward list; match it to admitted patients" },
  woundTracker: { name: 'Wound Healing Tracker', href: '/wound-tracker', icon: Activity, description: 'Every active wound, worst first: area over time, 4-week and 12-week checks, growth and overdue measurements' },
  woundMonitor: { name: 'WoundProgress Monitor', href: '/wound-monitor', icon: Activity, description: 'Each wound over time: photo measurement, healing trend, care plan' },
  skinGrafts: { name: 'Skin Graft Monitoring', href: '/skin-grafts', icon: Activity, description: 'Graft take and donor site by photograph' },
  scarMonitor: { name: 'Scar & Keloid Monitor', href: '/scar-monitor', icon: Activity, description: 'Keloids and scars, worst first, with photo follow-up' },
  nutrition: { name: 'Clinical Nutrition', href: '/nutrition', icon: Apple, description: 'Highest nutritional risk first: approval, reassessment, refeeding' },
  criticalCare: { name: 'Critical Care Review', href: '/critical-care', icon: HeartPulse, description: 'ICU decision support for a deteriorating patient' },
  transfusion: { name: 'Blood Transfusion', href: '/blood-transfusion', icon: Droplet, description: 'Planned, running and completed transfusions' },
  assistant: { name: 'Clinician Assistant', href: '/clinician-assistant', icon: Calculator, description: "Calculators (Caprini, Braden, MUST) and a patient's results interpreted" },
  education: { name: 'Patient Education', href: '/patient-education', icon: BookOpenCheck, description: 'Leaflets to print or send to the patient' },

  appointments: { name: 'Clinic Appointments', subtitle: 'Surgery Booking', href: '/clinic-appointments', icon: CalendarCheck, description: 'Book clinic appointments; the surgery booking register' },
  clinicDuties: { name: 'Clinic Duties', href: '/clinic-duties', icon: Shield, description: 'Clinic-day duty board and weekly report' },
  clinicLog: { name: 'Clinic Day Log', href: '/clinic-day-log', icon: ClipboardCheck, description: "Log today's clinic duties" },
  clinicCamera: { name: 'Clinic camera', href: '/wound-monitor', icon: Camera, description: 'Photograph wounds of several patients now; identify and measure after clinic' },
  preopRisk: { name: 'Pre-op Risk Assessment', href: '/clinic-appointments?tab=surgery', icon: ShieldCheck, description: 'When booking surgery: Caprini VTE, bleeding, RCRI cardiac risk, Braden and consent' },
  preopWorkup: { name: 'Pre-Op Workup', href: '/preoperative-workup', icon: ClipboardCheck, description: 'Fit for theatre? Outstanding and stale (>7 days) labs, medicines, nutrition, images' },
  preSurgical: { name: 'Pre-Surgical Conference', href: '/pre-surgical-conference', icon: Presentation, description: "Present the patient's case before surgery" },
  procedures: { name: 'Procedures', href: '/procedures', icon: Scissors, description: 'Schedule and document operations: ASA, Caprini, operative notes' },
  followUps: { name: 'Follow-up Tracker', href: '/follow-ups', icon: CalendarClock, description: 'Follow-ups missed, due today and this week; one-tap WhatsApp reminder you send yourself' },
  consumablesCost: { name: 'Consumables Cost', href: '/consumables-cost', icon: ShoppingCart, description: "Suggested bill lines from a patient's theatre and prescription records; you price and check every line" },
  shopping: { name: 'Shopping List', href: '/shopping-list', icon: ShoppingCart, description: "Surgical consumables for a patient's operation: print or send" },
  tumourBoard: { name: 'Tumour Board', href: '/tumor-board', icon: Stethoscope, description: 'Skin cancer and sarcoma MDT: AJCC staging, plan, surveillance' },

  deptMeetings: { name: 'Dept. Meetings', href: '/departmental-meetings', icon: Presentation, description: 'Clinical conference, mortality review and VTE (Caprini) audit' },
  academic: { name: 'Academic Meeting', href: '/academic-meetings', icon: GraduationCap, description: 'Thursday rota: topics, presenters and moderators (WACS curriculum)' },
  training: { name: 'Training', href: '/training', icon: BookOpen, description: 'CBT tests, CME reading and your participation' },
  trainingAdmin: { name: 'Training Admin', href: '/training-admin', icon: GraduationCap, description: 'Trainee scores, warnings and sign-out approval' },
  hoTracking: { name: 'HO Tracking', href: '/ho-tracking', icon: ClipboardCheck, description: 'House officers: documentation, CBT, CME, duties and sign-out' },
  topics: { name: 'Topic Management', href: '/topic-management', icon: ScrollText, description: 'Upload and schedule training topics' },
  research: { name: 'Research & Analytics', href: '/research', icon: FlaskConical, description: 'De-identified consult data: analyses, statistics, paper drafting' },
  referralReports: { name: 'Referral Reports', href: '/reports/referrals', icon: BarChart3, description: 'Referral volumes, priorities and response times' },
  outcomeAudit: { name: 'Outcome Audit', href: '/outcome-audit', icon: BarChart3, description: 'Monthly activity, wound outcomes and complications; PDF and Excel, hospital numbers only' },
  governance: { name: 'Clinical Governance', href: '/clinical-governance', icon: Shield, description: 'Unit decisions and post-operative monitoring protocols' },
  auditLogs: { name: 'Audit Logs', href: '/audit-logs', icon: FileText, description: 'Who changed what, when' },
} satisfies Record<string, MenuItem>;

export const MENU_HUBS: MenuHub[] = [
  {
    id: 'today', name: 'Today', href: '/', icon: ClipboardList,
    purpose: 'Your patients, consults and duties for today.',
    sections: [
      { title: 'On call', items: [S.consults, S.callDuty, S.noticeBoard] },
      { title: 'Team', items: [S.chat, S.conference, S.notifications] },
      { title: 'Approvals', hint: 'Reviews and plans your team submitted for approval', items: [S.approvals] },
    ],
  },
  {
    id: 'patients', name: 'Patients', href: '/patients', icon: Users,
    purpose: 'Find, register and admit patients; follow their plans, investigations and care pathways.',
    sections: [
      { title: 'Register & admit', hint: 'Admission risk screening (Caprini, Braden, MUST) is part of registration', items: [S.register, S.bulkAdmit, S.admitDischarge] },
      { title: 'Plans, investigations & medicines', items: [S.plans, S.planTimeline, S.labs, S.pendingResults, S.prescriptions, S.summaries, S.paperwork, S.mdt] },
      { title: 'Care pathways', items: [S.woundCare, S.burnCare, S.limbSalvage, S.pressureSore, S.softTissue, S.sickleUlcer, S.keloidCare, S.sjs, S.lymphedema, S.detox] },
    ],
  },
  {
    id: 'ward', name: 'Ward Rounds', href: '/ward', icon: BedDouble,
    purpose: 'The inpatient day in order: round the ward, act on wounds and results, keep every patient safe, and work toward discharge.',
    sections: [
      { title: 'The round', items: [S.wardRounds, S.scribe, S.consults, S.wardCensus, S.wardList] },
      { title: 'Wounds, grafts & scars', items: [S.woundMonitor, S.woundTracker, S.skinGrafts, S.scarMonitor] },
      { title: 'Inpatient care & safety', hint: 'Results, nutrition, the deteriorating patient', items: [S.labs, S.admissionScores, S.nutrition, S.criticalCare, S.transfusion, S.prescriptions, S.mdt, S.assistant] },
      { title: 'Toward discharge', hint: 'Plans, readiness checklist, the discharge itself and its documents', items: [S.pendingResults, S.plans, S.planTimeline, S.admitDischarge, S.paperwork, S.education] },
    ],
  },
  {
    id: 'clinic', name: 'Clinic', href: '/clinic', icon: Stethoscope,
    purpose: 'A busy clinic in order: see the patient, assess risk before booking surgery or admitting, and keep every plan and follow-up on track.',
    sections: [
      { title: 'Clinic day', items: [S.appointments, S.clinicCamera, S.scribe, S.clinicDuties, S.clinicLog] },
      { title: 'Before surgery: risk assessment', hint: 'Every patient booked for theatre', items: [S.preopRisk, S.preopScores, S.preopWorkup, S.preSurgical, S.procedures, S.shopping, S.consumablesCost] },
      { title: 'Before admission: risk assessment', hint: 'Caprini, Braden and MUST at registration; falls and pressure risk on admission', items: [S.register, S.admissionScores, S.admitDischarge] },
      { title: 'Plans & follow-up', items: [S.followUps, S.woundTracker, S.plans, S.planTimeline, S.labs, S.pendingResults, S.prescriptions, S.tumourBoard, S.education, S.assistant] },
    ],
  },
  {
    id: 'training', name: 'Training & Presentations', href: '/training-presentations', icon: GraduationCap,
    purpose: 'Department meetings, teaching, trainee supervision, research and quality.',
    sections: [
      { title: 'Department meetings', items: [S.deptMeetings, S.academic, S.tumourBoard, S.preSurgical, S.conference] },
      { title: 'Training', items: [S.training, S.trainingAdmin, S.hoTracking, S.topics] },
      { title: 'Research & quality', items: [S.research, S.outcomeAudit, S.referralReports, S.governance, S.auditLogs] },
    ],
  },
];

/** Below the groups: settings for everyone, administration for administrators. */
export const MENU_FOOTER: MenuItem[] = [
  { name: 'Settings', href: '/settings', icon: Settings, description: 'Your account and app settings' },
  { name: 'Admin', href: '/admin', icon: Shield, description: 'Users and system administration' },
];

/** The route part of an href (query dropped) — what routeAccess gates. */
export const routeOf = (href: string) => href.split('?')[0];

export function hubById(id: HubId): MenuHub {
  const hub = MENU_HUBS.find((h) => h.id === id);
  if (!hub) throw new Error(`No menu group ${id}`);
  return hub;
}

/** A group's sections with only the screens this role may open; empty sections dropped. */
export function visibleSections(hub: MenuHub, role: string | null | undefined): MenuSection[] {
  return hub.sections
    .map((s) => ({ ...s, items: s.items.filter((i) => canAccess(routeOf(i.href), role)) }))
    .filter((s) => s.items.length > 0);
}

export interface VisibleHub { hub: MenuHub; sections: MenuSection[] }
export function visibleHubs(role: string | null | undefined): VisibleHub[] {
  return MENU_HUBS.map((hub) => ({ hub, sections: visibleSections(hub, role) }));
}

const at = (href: string, pathname: string) => {
  const route = routeOf(href);
  return pathname === route || (route !== '/' && pathname.startsWith(`${route}/`));
};

/**
 * The group a page belongs to: its own group page; else the group last opened,
 * if it holds the page (a screen in two groups keeps the group you came from);
 * else the first group that holds it.
 */
export function hubForPath(pathname: string, lastHub: HubId | null, role?: string | null): HubId | null {
  const own = MENU_HUBS.find((h) => h.href === pathname);
  if (own) return own.id;
  const holds = (h: MenuHub) => visibleSections(h, role).some((s) => s.items.some((i) => at(i.href, pathname)));
  const last = lastHub ? MENU_HUBS.find((h) => h.id === lastHub) : undefined;
  if (last && holds(last)) return last.id;
  // Pages under a group's own address (a patient's record under /patients).
  const under = MENU_HUBS.find((h) => h.href !== '/' && pathname.startsWith(`${h.href}/`));
  if (under) return under.id;
  return MENU_HUBS.find(holds)?.id ?? null;
}
