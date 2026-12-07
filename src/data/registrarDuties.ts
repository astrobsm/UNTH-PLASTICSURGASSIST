/**
 * Duties of the registrars in the Plastic Surgery unit (roles registrar and
 * junior_registrar). Shown full-screen at a registrar's next sign-in, to read
 * and acknowledge, and first on their dashboard afterwards.
 *
 * Wound care, on-call and emergencies, consumables, operative notes and
 * processing admissions moved here from the house officers' list (Dec 2026).
 *
 * Change REGISTRAR_DUTIES_VERSION whenever the text changes in substance:
 * every registrar is then asked to read and acknowledge it again.
 */
import {
  Users, HeartPulse, Calendar, Stethoscope, ShoppingCart, Brain, ClipboardList, MessageSquare,
} from 'lucide-react';
import type { GuideContent, DutySection } from '../components/HOResponsibilitiesGuide';

export const REGISTRAR_DUTIES_VERSION = '2026-12-07';
export const REGISTRAR_ROLES = ['registrar', 'junior_registrar'];

export const REGISTRAR_SECTIONS: DutySection[] = [
  {
    title: '1. Ward Care & Supervision of House Officers',
    icon: ClipboardList,
    color: 'text-blue-600 bg-blue-50',
    responsibilities: [
      'Review every patient in your unit daily, before the consultant or senior registrar round.',
      'Supervise the house officers: check their clerking, daily notes, investigations and prescriptions.',
      'See that ward round decisions are carried out the same day, and follow up what is outstanding.',
      'Escalate any deteriorating patient to the senior registrar and consultant without delay.',
    ],
    appUsage: [
      'Use **Ward Rounds** to document the round and the plan for each patient.',
      'Check **HO Tracking** to see what your house officers have documented.',
      'Keep **Treatment Planning** current with the consultant\'s directives.',
    ],
  },
  {
    title: '2. Admissions & Bed Management',
    icon: Users,
    color: 'text-teal-600 bg-teal-50',
    responsibilities: [
      'Process all new admissions and ensure bed allocation.',
      'Review every new admission personally and confirm the working diagnosis and initial plan.',
      'Keep the unit\'s ward list accurate — ward, bed and unit for every patient.',
      'Check discharge summaries, medications and follow-up before a patient goes home.',
    ],
    appUsage: [
      'Use **Admission & Discharge** to admit, move and discharge patients.',
      'Use **Ward Census** to confirm who is on the ward.',
      'Generate discharge documents in **Patient Summaries**; book follow-up in **Clinic Appointments**.',
    ],
  },
  {
    title: '3. Wound Care & Dressings',
    icon: HeartPulse,
    color: 'text-red-600 bg-red-50',
    responsibilities: [
      'Perform daily wound assessments and dressing changes, and teach the house officers to do them.',
      'Document wound dimensions, type, and healing phase.',
      'Follow wound care protocols specific to wound type (burns, keloid, pressure sores, etc.).',
      'Report any wound deterioration to the senior registrar.',
    ],
    appUsage: [
      'Document wounds in **Patient Profile → Wounds** tab.',
      'Use **Wound Care**, **Burn Care**, **Keloid Care**, or **Pressure Sore** specialized pages.',
      'Capture wound photos for progress comparison over time.',
      'Record dressing materials used for consumables tracking.',
    ],
  },
  {
    title: '4. Theatre & Operative Duties',
    icon: Calendar,
    color: 'text-indigo-600 bg-indigo-50',
    responsibilities: [
      'Prepare the theatre list with the senior registrar; confirm consent, pre-operative workup, blood and anaesthetic review.',
      'Assist at, or perform under supervision, the procedures assigned to you.',
      'Write operative notes immediately after procedures.',
      'Write the post-operative orders and review your patients on the evening of surgery.',
    ],
    appUsage: [
      'Check **Surgery Booking** for the coming lists.',
      'Present patients at the **Pre-Surgical Conference** and complete **Pre-Op Workup**.',
      'Book emergency cases via **Dashboard → Emergency Surgery** button.',
      'Document the operation in the patient\'s record the same day.',
    ],
  },
  {
    title: '5. On-Call & Emergency Duties',
    icon: Stethoscope,
    color: 'text-amber-600 bg-amber-50',
    responsibilities: [
      'Respond to all calls promptly — attend emergencies without delay.',
      'Triage and stabilize emergency patients before escalating.',
      'Document all after-hours activities in the patient record.',
      'Hand over all overnight events to the morning team.',
    ],
    appUsage: [
      'Check **Call Duty Roster** for your on-call schedule.',
      'Use **Chat** to reach the senior registrar and consultant on call.',
      'Document emergency encounters immediately in the patient profile.',
    ],
  },
  {
    title: '6. Consults from Other Departments',
    icon: MessageSquare,
    color: 'text-purple-600 bg-purple-50',
    responsibilities: [
      'See consults from other departments promptly — emergencies at once, routine consults the same day.',
      'Document your assessment and recommendations, and discuss them with the senior registrar.',
      'Follow up the patients you have seen until they are discharged from our care or taken over.',
    ],
    appUsage: [
      'Receive, accept and answer consults in **Consults**.',
      'Patients admitted from a consult appear in your unit\'s list on the **Dashboard**.',
    ],
  },
  {
    title: '7. Consumables & Inventory',
    icon: ShoppingCart,
    color: 'text-cyan-600 bg-cyan-50',
    responsibilities: [
      'Ensure adequate supplies for dressings, medications, and procedures.',
      'Report shortages to the appropriate channels.',
      'Use consumables judiciously and avoid wastage.',
      'Document all items used per patient for auditing.',
    ],
    appUsage: [
      'Use **Shopping List** to request and track consumables.',
      'Record materials used during wound dressings in patient notes.',
    ],
  },
  {
    title: '8. Teaching, Academics & Training',
    icon: Brain,
    color: 'text-pink-600 bg-pink-50',
    responsibilities: [
      'Present at the Plastic Surgery Academic Meeting when scheduled (Thursdays, 8–9pm, Google Meet), and attend every week.',
      'Teach house officers and medical students on the ward, in clinic and in theatre.',
      'Keep your logbook of procedures up to date for your WACS training record.',
      'Attend departmental meetings, MDTs and the tumour board when your patients are discussed.',
    ],
    appUsage: [
      'See your presentation dates in **Academic Meeting**; share the reminder to the team WhatsApp from the dashboard.',
      'Use **Training** for modules and assessments.',
      'View **Dept. Meetings** for schedules and agendas.',
    ],
  },
];

export const REGISTRAR_GUIDE: GuideContent = {
  sections: REGISTRAR_SECTIONS,
  criteria: null,
  ackHeading: 'Registrar Duties',
  refHeading: 'Registrar Duties & App Guide',
  introHeading: 'Your duties as a Registrar in Plastic Surgery',
  intro: 'As a Registrar you run the day-to-day care of your unit\'s patients, supervise the house officers, and answer to the senior registrar and consultant. Please read these duties carefully — they set out what the unit expects of you and how to use this application to do it.',
  ackText: 'I have read and understood my duties as a Registrar in the Plastic Surgery Department, and I will carry them out throughout my posting.',
  footnote: 'Questions about these duties? Speak to your senior registrar or consultant.',
};
