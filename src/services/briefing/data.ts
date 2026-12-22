/**
 * What the briefing builder reads. The loader (phase 2) fills this from the
 * app's existing services; the builder never fetches anything itself.
 *
 * Field names follow the API rows / service types they come from (see the
 * comment on each). Every field is optional because older records lack many
 * of them; the builder leaves out whatever is missing.
 */

type Str = string | null | undefined;
type Num = number | string | null | undefined;

/** patientService.getPatient (db Patient). */
export interface BPatient {
  id: string | number;
  hospital_number?: Str;
  first_name?: Str; last_name?: Str; full_name?: Str;
  dob?: Str; date_of_birth?: Str;
  sex?: Str; gender?: Str;
  blood_group?: Str; genotype?: Str;
  allergies?: string[] | Str;
  comorbidities?: string[] | Str;
  primary_diagnosis?: Str;
  secondary_diagnoses?: string[] | Str;
  consultant_in_charge?: Str;
  ward?: Str; bed_number?: Str;
}

/** GET /mdt/patient-info/:id */
export interface BMdtInfo { patient_type?: Str; consulting_unit?: Str; referring_hospital?: Str; specialties?: string[] }

/** GET /admissions?patientId= (the current one first). */
export interface BAdmission {
  id: string | number;
  admission_date?: Str; admission_time?: Str;
  ward_location?: Str; bed_number?: Str;
  route_of_admission?: Str; referring_specialty?: Str; referring_doctor?: Str;
  reasons_for_admission?: Str; presenting_complaint?: Str; provisional_diagnosis?: Str;
  examination_findings?: Str; initial_management_plan?: Str;
  admitting_doctor?: Str; admitting_consultant?: Str; team_consultant_name?: Str;
  assigned_unit?: Str; assigned_house_officer?: Str;
  status?: Str; discharge_date?: Str; created_at?: Str;
}

/** clinicalEncounterService.list → problems */
export interface BProblem {
  id: string | number; label: string; status?: Str; dangerous?: boolean | null;
  reasons?: string[] | null; created_at?: Str;
  last_review?: { status?: Str; note?: Str; at?: Str; by?: Str } | null;
}
/** clinicalEncounterService.list → plan_items */
export interface BPlanItem {
  id: string | number; kind?: Str; text: string; reason?: Str; priority?: Str; status?: Str; created_at?: Str;
  last_review?: { status?: Str; note?: Str; at?: Str; by?: Str } | null;
}
/** clinicalEncounterService.list → encounters */
export interface BEncounter {
  id: string | number; encounter_type?: Str; status?: Str;
  summary?: Str; narrative?: Str;
  created_by_name?: Str; created_by_role?: Str; created_at?: Str;
  signed_by_name?: Str; signed_at?: Str;
}

/** GET /treatment-plans (merged with local fields). */
export interface BTreatmentPlan {
  id: string | number; title?: Str; diagnosis?: Str; treatment_type?: Str; description?: Str; notes?: Str;
  status?: Str; created_by_name?: Str; created_by?: Str; created_at?: Str;
  objectives?: unknown; planned_procedures?: unknown; procedures?: unknown;
  planned_investigations?: unknown; investigations?: unknown;
  planned_reviews?: unknown; reviews?: unknown; follow_up_schedule?: unknown;
}
/** scribePlanService.forPatient → plans (approved ones are record text). */
export interface BScribePlan { id: string | number; status?: Str; approved_plan?: Str; plan?: Str; reviewed_by_name?: Str; reviewed_at?: Str }

/** GET /prescriptions (rows may hold a nested prescriptions[] batch). */
export interface BPrescription {
  id: string | number; medication_name?: Str; dosage?: Str; frequency?: Str; duration?: Str; route?: Str;
  instructions?: Str; status?: Str; prescribed_by?: Str; prescribed_at?: Str;
  prescriptions?: { medication?: Str; medication_name?: Str; name?: Str; dosage?: Str; dose?: Str; route?: Str; frequency?: Str }[] | null;
}

/** GET /vital-signs (oldest first). */
export interface BVital {
  date?: Str; created_at?: Str;
  temperature?: Num; pulse?: Num; bp_systolic?: Num; bp_diastolic?: Num; respiratory_rate?: Num; spo2?: Num;
  weight?: Num; recorded_by?: Str;
}
/** GET /blood-glucose */
export interface BGlucose { reading_date?: Str; reading_time?: Str; fbg_mmol?: Num; rbg_mmol?: Num; notes?: Str; recorded_by?: Str }
/** GET /fluid-balance */
export interface BFluid { chart_date?: Str; recorded_at?: Str; entry_type?: Str; fluid_type?: Str; volume_ml?: Num }

/** GET /lab-orders */
export interface BLabOrder {
  id: string | number; test_name?: Str; test_type?: Str; priority?: Str; clinical_notes?: Str; status?: Str;
  ordered_by_name?: Str; ordered_at?: Str; completed_at?: Str;
}
/** labService.getLabResults */
export interface BLabResult {
  id: string | number; test_name?: Str; result_value?: Num; unit?: Str; reference_range?: Str;
  abnormal_flag?: Str; result_date?: Str; comments?: Str; verified_by?: Str;
}
/** GET /investigation-uploads (no file data). */
export interface BUpload { id: string | number; upload_type?: Str; test_name?: Str; file_name?: Str; results?: Str; ocr_text?: Str; uploaded_by?: Str; created_at?: Str }

/** GET /surgeries */
export interface BSurgery {
  id: string | number; procedure_name?: Str; scheduled_date?: Str; actual_end_time?: Str; status?: Str;
  primary_surgeon?: Str; anesthesia_type?: Str; diagnosis?: Str; pre_op_notes?: Str; post_op_notes?: Str; is_emergency?: boolean | null;
}
/** skinGraftService.episodesFor */
export interface BGraft { id: string | number; graft_type?: Str; operation_date?: Str; status?: Str; notes?: Str; open_alerts?: Num }
/** bloodTransfusionService.getPatientTransfusions */
export interface BTransfusion {
  id: string | number; transfusion_date?: Str; indication?: Str; total_units?: Num; baseline_hb?: Num; post_transfusion_hb?: Num;
  complications?: Str; status?: Str; administered_by?: Str; notes?: Str;
}

/** woundMonitorService.listWounds */
export interface BWound {
  id: string | number; label?: Str; wound_type?: Str; anatomical_location?: Str; body_side?: Str; etiology?: Str;
  stage?: Str; status?: Str; date_first_seen?: Str;
}
/** woundMonitorService.getWoundTimeline — `photoSrc` is resolved by the loader (staff device only). */
export interface BWoundAssessment {
  id: string | number; wound_id: string | number; assessed_at?: Str;
  length_cm?: Num; width_cm?: Num; depth_cm?: Num; area_cm2?: Num;
  granulation_pct?: Num; slough_pct?: Num; necrotic_pct?: Num; epithelial_pct?: Num;
  exudate_amount?: Str; exudate_type?: Str; signs_of_infection?: string[] | null; pain_score?: Num;
  clinical_description?: Str; notes?: Str; dressing_type?: Str; dressing_frequency?: Str;
  scale_reliable?: boolean | null; assessed_by?: Str;
  photoSrc?: string | null;
}
/** Healing figures the wound monitor already computes (computeHealingAnalytics). */
export interface BWoundHealing {
  status: string; percentAreaReduction?: number | null; velocityCm2PerWeek?: number | null; projectedDaysToClosure?: number | null;
}

/** listClinicalPhotos — `src` resolved by the loader. */
export interface BPhoto { ref: string; src: string; caption?: Str; takenBy?: Str; capturedAt?: Str }

/** nutritionService.patient */
export interface BNutrition {
  measurements?: { created_at?: Str; summary?: Str; status?: Str; created_by_name?: Str }[];
  assessments?: { created_at?: Str; summary?: Str; status?: Str; created_by_name?: Str }[];
  meal_plans?: { created_at?: Str; summary?: Str; status?: Str; created_by_name?: Str; approved_by_name?: Str }[];
}

/** wardRoundsService.getPatientWardRounds */
export interface BWardRound {
  id: string | number; round_date?: Str; round_time?: Str; round_type?: Str; reviewing_doctor?: Str; doctor_role?: Str;
  chief_complaint?: Str; clinical_notes?: Str; examination_findings?: Str; assessment_notes?: Str; clinical_impression?: Str;
  progress_status?: Str; complications?: Str; wound_notes?: Str; lab_notes?: Str; medication_changes?: Str; new_orders?: Str;
  investigations_ordered?: Str; procedures_planned?: Str; follow_up_plan?: Str; next_review_date?: Str;
  findings?: unknown; plan?: Str; consultant_feedback?: Str; nursing_notes?: Str;
}
/** GET /progress-notes (soap parsed by the loader). */
export interface BProgressNote {
  id: string | number; date?: Str; created_at?: Str; author?: Str; author_role?: Str; type?: Str;
  soap?: { subjective?: Str; objective?: Str; assessment?: Str; plan?: Str; note?: Str } | null;
}
/** GET /mdt-documentation */
export interface BMdtDoc { id: string | number; team_name?: Str; documenter_name?: Str; documenter_role?: Str; documentation_type?: Str; content?: Str; created_at?: Str }

/** GET /risk-assessments */
export interface BRisk { id: string | number; assessment_type?: Str; total_score?: Num; risk_level?: Str; recommendations?: unknown; assessed_by?: Str; assessed_at?: Str; created_at?: Str }

/** GET /discharge-summaries?patientId= */
export interface BDischarge {
  id: string | number; discharge_date?: Str; primary_diagnosis?: Str; final_diagnosis?: Str; discharge_type?: Str;
  hospital_course?: Str; follow_up_instructions?: Str; follow_up_date?: Str; status?: Str; discharging_doctor?: Str; notes?: Str;
}
/** GET /patient-transfers?patientId= */
export interface BTransfer { id: string | number; from_ward?: Str; to_ward?: Str; to_bed?: Str; reason?: Str; transfer_type?: Str; created_at?: Str; transfer_date?: Str; authorized_by?: Str }

/** medicalTeamService */
export interface BTeamMember { name: string; roleLabel?: Str; role?: Str }

/** A drug's facts from the app's drug database (the loader or builder looks them up). */
export interface BDrugFacts { name: string; category?: Str; cautions: string[]; commonSideEffects: string[]; monitoring: string[] }

export interface BriefingData {
  patient: BPatient;
  /** The current (active) admission; absent for a clinic patient. */
  admission?: BAdmission | null;
  mdt?: BMdtInfo | null;
  team?: BTeamMember[];
  problems?: BProblem[];
  planItems?: BPlanItem[];
  encounters?: BEncounter[];
  treatmentPlans?: BTreatmentPlan[];
  scribePlans?: BScribePlan[];
  prescriptions?: BPrescription[];
  drugFacts?: (name: string) => BDrugFacts | null;
  vitals?: BVital[];
  glucose?: BGlucose[];
  fluids?: BFluid[];
  labOrders?: BLabOrder[];
  labResults?: BLabResult[];
  uploads?: BUpload[];
  surgeries?: BSurgery[];
  grafts?: BGraft[];
  transfusions?: BTransfusion[];
  wounds?: BWound[];
  woundAssessments?: BWoundAssessment[];
  woundHealing?: (assessments: BWoundAssessment[]) => BWoundHealing | null;
  photos?: BPhoto[];
  nutrition?: BNutrition | null;
  wardRounds?: BWardRound[];
  progressNotes?: BProgressNote[];
  mdtDocs?: BMdtDoc[];
  risks?: BRisk[];
  discharges?: BDischarge[];
  transfers?: BTransfer[];
  hospitalName?: string;
}
