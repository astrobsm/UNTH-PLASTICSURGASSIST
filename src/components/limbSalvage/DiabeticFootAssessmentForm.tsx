import { sanitizePdfDocument } from '../../utils/pdfSafeText';
import React, { useState, useEffect, useRef } from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Save, 
  X,
  User,
  Footprints,
  Heart,
  Droplets,
  Activity,
  Stethoscope,
  Bone,
  FileText,
  CheckCircle,
  Search,
  UserPlus,
  Download,
  ClipboardList,
  MessageSquare,
  Upload,
  FileCheck,
  TestTube,
  Camera as CameraIcon,
} from 'lucide-react';
import type { DiabeticFootAssessment, RecommendedIntervention, RiskCategory } from '../../services/diabeticFootService';
import { useAuthStore } from '../../store/authStore';
import { patientService } from '../../services/patientService';
import { dopplerRequestService, DopplerRequestData } from '../../services/dopplerRequestService';
import { StatusChips } from '../clinical/clerking/fields';
import { LabValueInput } from '../clinical/LabValueInput';
import { LabFillPanel, type LabFill } from '../clinical/templates/LabFillPanel';
import { labSpecFor } from '../../clinical/labUnits';
import { RequestsBlock } from '../requests/RequestsBlock';
import type { RequestItem, RequestableTest } from '../../clinical/templates/fieldRequests';

import { NutritionSummaryCard } from '../nutrition/NutritionSummaryCard';
import { egfrMissingText, estimateEgfr } from '../../clinical/renal/egfr';
interface Patient {
  id: string;
  hospital_number: string;
  first_name: string;
  last_name: string;
  full_name?: string;
  date_of_birth: string;
  gender: string;
  phone?: string;
}

interface Props {
  patientId?: string;
  existingAssessment?: DiabeticFootAssessment;
  onSave: (assessment: DiabeticFootAssessment) => void;
  onCancel: () => void;
}

// Step definitions
const STEPS = [
  { id: 1, name: 'Patient Info', icon: User, description: 'Demographics & history' },
  { id: 2, name: 'Wound Grade', icon: Footprints, description: 'Wagner, Texas, WIfI, SINBAD' },
  { id: 3, name: 'Comorbidities', icon: Heart, description: 'Medical conditions' },
  { id: 4, name: 'Renal Status', icon: Droplets, description: 'Kidney function' },
  { id: 5, name: 'Sepsis', icon: Activity, description: 'Infection assessment' },
  { id: 6, name: 'Vascular', icon: Stethoscope, description: 'Arterial & venous doppler' },
  { id: 7, name: 'Osteomyelitis', icon: Bone, description: 'Bone infection' },
  { id: 8, name: 'Results', icon: FileText, description: 'Score & recommendations' },
];

export const DiabeticFootAssessmentForm: React.FC<Props> = ({
  patientId,
  existingAssessment,
  onSave,
  onCancel
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Patient selection state
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loadingPatients, setLoadingPatients] = useState(false);
  const [patientSearchTerm, setPatientSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [showPatientSelector, setShowPatientSelector] = useState(!patientId);

  // Load patients on mount
  useEffect(() => {
    loadPatients();
  }, []);

  const loadPatients = async () => {
    try {
      setLoadingPatients(true);
      const fetchedPatients = await patientService.getAllPatients();
      setPatients(fetchedPatients);
      
      // If patientId is provided, find and select the patient (auto-prefill age/gender too)
      if (patientId) {
        const patient = fetchedPatients.find((p: Patient) => String(p.id) === String(patientId));
        if (patient) {
          handlePatientSelect(patient);
        }
      }
    } catch (error) {
      console.error('Error loading patients:', error);
    } finally {
      setLoadingPatients(false);
    }
  };

  const filteredPatients = patients.filter(patient => {
    const fullName = patient.full_name || `${patient.first_name} ${patient.last_name}`;
    return fullName.toLowerCase().includes(patientSearchTerm.toLowerCase()) ||
           (patient.hospital_number || '').toLowerCase().includes(patientSearchTerm.toLowerCase());
  });

  const handlePatientSelect = (patient: Patient) => {
    setSelectedPatient(patient);
    setShowPatientSelector(false);
    // Pre-fill gender if patient has it
    if (patient.gender) {
      setFormData(prev => ({ ...prev, gender: patient.gender.toLowerCase() === 'male' ? 'male' : 'female' }));
    }
    // Calculate and set age from date of birth
    if (patient.date_of_birth) {
      const birthDate = new Date(patient.date_of_birth);
      const today = new Date();
      let age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
      }
      setFormData(prev => ({ ...prev, age }));
    }
  };

  // Form state - we'll add more as we build each section
  const [formData, setFormData] = useState({
    // Step 1: Demographics
    age: 0,
    gender: '' as '' | 'male' | 'female',
    weight: 70, // Weight in kg for eGFR calculation
    hasDiabetes: true,
    diabetesType: '' as '' | 'type1' | 'type2',
    diabetesDuration: 0,
    smokingStatus: '' as '' | 'current' | 'former' | 'never',
    ambulatoryStatus: '' as '' | 'ambulatory' | 'limited' | 'non-ambulatory',
    
    // Step 2: Wound Classification
    wagnerGrade: null as 0 | 1 | 2 | 3 | 4 | 5 | null,
    texasGrade: null as 0 | 1 | 2 | 3 | null,
    texasStage: '' as '' | 'A' | 'B' | 'C' | 'D',
    wifiWound: null as 0 | 1 | 2 | 3 | null,
    wifiIschemia: null as 0 | 1 | 2 | 3 | null,
    wifiInfection: null as 0 | 1 | 2 | 3 | null,
    sinbadSite: 0 as 0 | 1,
    sinbadIschemia: 0 as 0 | 1,
    sinbadNeuropathy: 0 as 0 | 1,
    sinbadInfection: 0 as 0 | 1,
    sinbadArea: 0 as 0 | 1,
    sinbadDepth: 0 as 0 | 1,
    
    // Step 3: Comorbidities
    hypertension: false,
    coronaryArteryDisease: false,
    congestiveHeartFailure: false,
    cerebrovascularDisease: false,
    peripheralVascularDisease: false,
    chronicKidneyDisease: false,
    dialysis: false,
    retinopathy: false,
    neuropathy: false,
    previousAmputation: false,
    immunosuppression: false,
    malnutrition: false,
    obesity: false,
    anemia: false,
    malignancy: false,
    // Laboratory results start EMPTY: a blank is "not provided" and scores no points — never a guessed normal value.
    hba1c: null as number | null,
    bloodSugarControl: '' as '' | 'good' | 'moderate' | 'poor',
    
    // Step 4: Renal Status
    creatinine: null as number | null,
    bun: null as number | null,
    egfr: null as number | null,
    dialysisDependent: false,
    dialysisType: '' as '' | 'hemodialysis' | 'peritoneal',
    dialysisVintage: 0,
    
    // Step 5: Sepsis
    temperature: null as number | null,
    heartRate: null as number | null,
    respiratoryRate: null as number | null,
    wbc: null as number | null,
    alteredMentation: false,
    systolicBP: null as number | null,
    crp: null as number | null,
    procalcitonin: null as number | null,
    lactate: null as number | null,
    fever: false,
    chills: false,
    localCellulitis: false,
    lymphangitis: false,
    purulentDischarge: false,
    crepitus: false,
    foulSmell: false,
    
    // Step 6: Vascular
    abiRight: null as number | null,
    abiLeft: null as number | null,
    affectedSide: '' as '' | 'right' | 'left',
    toePressure: null as number | null,
    waveformType: '' as '' | 'triphasic' | 'biphasic' | 'monophasic' | 'absent',
    dorsalisPedis: '' as '' | 'normal' | 'reduced' | 'absent',
    posteriorTibial: '' as '' | 'normal' | 'reduced' | 'absent',
    peroneal: '' as '' | 'normal' | 'reduced' | 'absent',
    stenosisPresent: false,
    stenosisLocation: '',
    stenosisSeverity: '' as '' | 'mild' | 'moderate' | 'severe' | 'occlusion',
    vesselCalcification: false,
    incompressibleVessels: false,
    dvtPresent: false,
    chronicVenousInsufficiency: false,
    venousReflux: false,
    edemaGrade: null as 0 | 1 | 2 | 3 | null,
    
    // Step 7: Osteomyelitis
    probeToBone: false,
    visibleBone: false,
    sausageToe: false,
    xrayFindings: '' as '' | 'normal' | 'suspicious' | 'definite',
    mriPerformed: false,
    mriFinding: '' as '' | 'negative' | 'suspicious' | 'positive',
    boneBiopsyPerformed: false,
    boneBiopsyResult: '' as '' | 'negative' | 'positive',
    esr: null as number | null,
    ulcerDuration: 2,
    previousAntibioticCourses: 0,

    // Results not available / requested at this assessment (see DF_REQUESTS).
    // Lab values entered in another unit than the field's: { unit, entered, source } by field.
    labUnits: {} as Record<string, { unit: string; entered: number; source?: string }>,
    labStatus: {} as Record<string, 'na' | 'requested'>,
    requestPriority: {} as Record<string, 'routine' | 'urgent'>,
    requestOrders: {} as Record<string, string | number>,
    requestNote: '',
  });

  // A result entered (or an imaging answer changed) replaces "Not available" / "Requested" on that field.
  const prevLab = useRef<Record<string, any>>({});
  useEffect(() => {
    const changed = Object.keys(formData.labStatus).filter(f => f in prevLab.current && prevLab.current[f] !== (formData as any)[f] && DF_REQUESTS[f]?.clearsOnChange !== false);
    prevLab.current = Object.fromEntries(Object.keys(DF_REQUESTS).map(f => [f, (formData as any)[f]]));
    if (changed.length) {
      setFormData(prev => {
        const labStatus = { ...prev.labStatus };
        for (const f of changed) delete labStatus[f];
        return { ...prev, labStatus };
      });
    }
  }, [formData]); // eslint-disable-line react-hooks/exhaustive-deps

  const nextStep = () => {
    if (currentStep < STEPS.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const { user } = useAuthStore();
  const handleSubmit = async () => {
    if (!selectedPatient?.id) {
      alert('Choose the patient first (step 1) — the assessment is saved to the patient\'s record.');
      setCurrentStep(1);
      setShowPatientSelector(true);
      return;
    }
    const required = dfRequiredMissing(formData);
    if (required.length) {
      alert(`Before saving, choose: ${required.map(m => `${m.label} (step ${m.step})`).join(', ')}.`);
      setCurrentStep(required[0].step);
      return;
    }
    const pending = dfRequestItems(formData).filter(i => !i.orderId);
    if (pending.length && !window.confirm(`${pending.length} test(s) are marked "Request" but the requests have not been created:\n\n${pending.map(i => `• ${i.test}`).join('\n')}\n\nUse "Create requests and print" on this page first, or press OK to save without creating them (they stay recorded as requested).`)) return;
    setIsSubmitting(true);
    try {
      await onSave(buildDfAssessment(formData, String(selectedPatient.id), user?.full_name || user?.name || 'unknown'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const applyLabFills = (fills: LabFill[]) => {
    setFormData((prev: any) => {
      const next: any = { ...prev, labUnits: { ...(prev.labUnits || {}) } };
      for (const f of fills) {
        const def = DF_LAB_FIELDS.find(d => d.id === f.questionId);
        const spec = def && labSpecFor({ id: def.id, type: 'number', unit: def.unit });
        const opt = spec && spec.options.find(o => o.unit === f.unit);
        if (!spec || !opt) continue;
        const v = Math.round(opt.toField(f.entered) * 10 ** spec.decimals) / 10 ** spec.decimals;
        next[def!.id] = v;
        next.labUnits[def!.id] = { unit: f.unit, entered: f.entered, source: f.source };
      }
      return next;
    });
  };

  const labFillPanel = () => {
    if (!selectedPatient?.id || currentStep < 3 || currentStep > 7) return null;
    const name = selectedPatient.full_name || `${selectedPatient.first_name || ''} ${selectedPatient.last_name || ''}`.trim();
    const fields = DF_LAB_FIELDS.filter(d => d.id !== 'hba1c' || formData.hasDiabetes)
      .map(d => ({ section: 'df', question: { id: d.id, label: d.label, type: 'number', unit: d.unit } }));
    return (
      <div className="mb-4">
        <LabFillPanel patientId={String(selectedPatient.id)} patientLabel={`${name} · ${selectedPatient.hospital_number || ''}`}
          fields={fields} answers={{ df: formData as any }} onFill={applyLabFills} />
      </div>
    );
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <Step1Demographics 
            formData={formData} 
            setFormData={setFormData}
            selectedPatient={selectedPatient}
            onChangePatient={() => setShowPatientSelector(true)}
          />
        );
      case 2:
        return <Step2WoundGrade formData={formData} setFormData={setFormData} />;
      case 3:
        return <Step3Comorbidities formData={formData} setFormData={setFormData} />;
      case 4:
        return <Step4RenalStatus formData={formData} setFormData={setFormData} />;
      case 5:
        return <Step5Sepsis formData={formData} setFormData={setFormData} />;
      case 6:
        return <Step6Vascular formData={formData} setFormData={setFormData} />;
      case 7:
        return <Step7Osteomyelitis formData={formData} setFormData={setFormData} />;
      case 8:
        return (
          <>
            {selectedPatient?.id && <div className="mb-4"><NutritionSummaryCard patientId={selectedPatient.id} context="diabetic foot / limb salvage" /></div>}
            <RequiredNotice formData={formData} />
            <PlaceholderWarning formData={formData} />
            <Step8Results formData={formData} selectedPatient={selectedPatient} />
            <div className="mt-4">
              <RequestsBlock patientId={selectedPatient?.id} source="Diabetic foot / limb salvage assessment" items={dfRequestItems(formData)} note={formData.requestNote}
                patient={{
                  patientName: selectedPatient ? (selectedPatient.full_name || `${selectedPatient.first_name || ''} ${selectedPatient.last_name || ''}`.trim()) : 'Patient',
                  hospitalNumber: selectedPatient?.hospital_number, age: formData.age ? `${formData.age} y` : undefined, gender: formData.gender,
                  diagnosis: formData.hasDiabetes ? 'Diabetic foot' : 'Limb salvage assessment',
                }}
                onNote={note => setFormData(prev => ({ ...prev, requestNote: note }))}
                onRemove={item => setFormData(prev => { const labStatus = { ...prev.labStatus }; for (const k of item.keys) delete labStatus[k]; return { ...prev, labStatus }; })}
                onPriority={(item, p) => setFormData(prev => ({ ...prev, requestPriority: { ...prev.requestPriority, [item.test]: p } }))}
                onOrders={orders => setFormData(prev => ({ ...prev, requestOrders: { ...prev.requestOrders, ...orders } }))} />
            </div>
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-lg">
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">
              Limb Salvage Assessment
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              {formData.hasDiabetes ? 'Diabetic foot pathway' : 'Non-diabetic limb pathway'}
            </p>
          </div>
          <button
            onClick={onCancel}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Step Progress */}
      <div className="px-6 py-4 bg-gray-50 border-b overflow-x-auto">
        <div className="flex space-x-2 min-w-max">
          {STEPS.map((step) => (
            <button
              key={step.id}
              onClick={() => setCurrentStep(step.id)}
              className={`flex items-center px-3 py-2 rounded-lg transition-colors ${
                currentStep === step.id
                  ? 'bg-primary-100 text-primary-700 border border-primary-300'
                  : step.id < currentStep
                  ? 'bg-green-50 text-green-700 border border-green-200'
                  : 'bg-white text-gray-500 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              <step.icon className="w-4 h-4 mr-2" />
              <span className="text-sm font-medium whitespace-nowrap">{step.name}</span>
              {step.id < currentStep && (
                <CheckCircle className="w-4 h-4 ml-2 text-green-500" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Step Content */}
      <div className="p-6 min-h-[400px]">
        {labFillPanel()}
        {renderStepContent()}
      </div>

      {/* Footer Navigation */}
      <div className="border-t border-gray-200 px-6 py-4 flex justify-between">
        <button
          onClick={prevStep}
          disabled={currentStep === 1}
          className={`flex items-center px-4 py-2 rounded-lg ${
            currentStep === 1
              ? 'text-gray-300 cursor-not-allowed'
              : 'text-gray-700 hover:bg-gray-100'
          }`}
        >
          <ChevronLeft className="w-5 h-5 mr-1" />
          Previous
        </button>

        <div className="flex space-x-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            Cancel
          </button>
          
          {currentStep === STEPS.length ? (
            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="flex items-center px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
            >
              <Save className="w-5 h-5 mr-2" />
              {isSubmitting ? 'Saving...' : 'Save Assessment'}
            </button>
          ) : (
            <button
              onClick={nextStep}
              className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
            >
              Next
              <ChevronRight className="w-5 h-5 ml-1" />
            </button>
          )}
        </div>
      </div>

      {/* Patient Selector Modal */}
      {showPatientSelector && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-hidden flex flex-col">
            {/* Header */}
            <div className="bg-primary-600 text-white p-6">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h2 className="text-xl font-bold mb-1">Select Patient</h2>
                  <p className="text-primary-100 text-sm">
                    Choose a patient for the limb salvage assessment
                  </p>
                </div>
                <button
                  onClick={() => {
                    if (selectedPatient) {
                      setShowPatientSelector(false);
                    } else {
                      onCancel();
                    }
                  }}
                  className="text-white hover:text-primary-100"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            {/* Search */}
            <div className="p-4 border-b border-gray-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search by name or hospital number..."
                  value={patientSearchTerm}
                  onChange={(e) => setPatientSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  autoFocus
                />
              </div>
            </div>

            {/* Patient List */}
            <div className="flex-1 overflow-y-auto p-4">
              {loadingPatients ? (
                <div className="text-center py-8 text-gray-500">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500 mx-auto mb-2"></div>
                  Loading patients...
                </div>
              ) : filteredPatients.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  {patientSearchTerm ? 'No patients found matching your search' : 'No patients available'}
                </div>
              ) : (
                <div className="space-y-2">
                  {filteredPatients.map((patient) => (
                    <button
                      key={patient.id}
                      onClick={() => handlePatientSelect(patient)}
                      className="w-full text-left p-4 bg-white border border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-colors"
                    >
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-primary-100 rounded-lg text-primary-600">
                          <User className="w-5 h-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-gray-900">
                            {patient.full_name || `${patient.first_name} ${patient.last_name}`}
                          </div>
                          <div className="text-sm text-gray-600 mt-1">
                            <span className="font-medium">Hospital #:</span> {patient.hospital_number}
                          </div>
                          <div className="flex gap-4 mt-1 text-xs text-gray-500">
                            <span>{patient.gender}</span>
                            {patient.date_of_birth && <span>DOB: {new Date(patient.date_of_birth).toLocaleDateString()}</span>}
                          </div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-gray-50 border-t border-gray-200">
              <p className="text-xs text-gray-600 text-center">
                Select a patient to begin the limb salvage assessment
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Step 1: Demographics
interface Step1Props {
  formData: any;
  setFormData: any;
  selectedPatient: Patient | null;
  onChangePatient: () => void;
}

/**
 * Fields that can be marked "Not available" and / or requested. They start
 * empty; a blank result scores no points and is listed as "not provided" on
 * the Results step (PlaceholderWarning).
 */
const DF_REQUESTS: Record<string, { label: string; test: RequestableTest; na: boolean; clearsOnChange?: boolean }> = {
  hba1c: { label: 'HbA1c', test: { test: 'HbA1c', category: 'endocrinology', type: 'lab' }, na: true },
  creatinine: { label: 'Creatinine', test: { test: 'Urea, electrolytes and creatinine', category: 'kidney_function', type: 'lab' }, na: true },
  bun: { label: 'BUN', test: { test: 'Urea, electrolytes and creatinine', category: 'kidney_function', type: 'lab' }, na: true },
  wbc: { label: 'WBC', test: { test: 'Full blood count (FBC)', category: 'hematology', type: 'lab' }, na: true },
  crp: { label: 'CRP', test: { test: 'C-reactive protein (CRP)', category: 'biochemistry', type: 'lab' }, na: true },
  procalcitonin: { label: 'Procalcitonin', test: { test: 'Procalcitonin', category: 'biochemistry', type: 'lab' }, na: true },
  lactate: { label: 'Lactate', test: { test: 'Serum lactate', category: 'biochemistry', type: 'lab' }, na: true },
  esr: { label: 'ESR', test: { test: 'Erythrocyte sedimentation rate (ESR)', category: 'hematology', type: 'lab' }, na: true },
  xrayFindings: { label: 'X-ray findings', test: { test: 'Foot X-ray', category: 'imaging', type: 'imaging' }, na: false },
  mriPerformed: { label: 'MRI', test: { test: 'MRI of the foot', category: 'imaging', type: 'imaging' }, na: false },
  doppler: { label: 'Arterial Doppler', test: { test: 'Arterial Doppler ultrasound of the lower limb', category: 'imaging', type: 'imaging' }, na: false, clearsOnChange: false },
};

const DfChips: React.FC<{ field: string; formData: any; setFormData: any }> = ({ field, formData, setFormData }) => {
  const def = DF_REQUESTS[field];
  const status = formData.labStatus?.[field];
  const setStatus = (st?: 'na' | 'requested') => setFormData((prev: any) => {
    const labStatus = { ...(prev.labStatus || {}) };
    if (st) labStatus[field] = st; else delete labStatus[field];
    return { ...prev, labStatus };
  });
  return (
    <>
      <StatusChips label={def.label} chips={{ na: def.na, request: def.test.test, status, onStatus: setStatus }} />
      {status && field !== 'doppler' && <p className="text-[11px] text-amber-700 mt-0.5">Not counted in the score until the result is entered.</p>}
    </>
  );
};

/**
 * A lab result with the report's unit picked beside it. The form keeps the
 * value in the unit its scores were written for (creatinine and BUN mg/dL,
 * HbA1c %, …); labUnits keeps what was typed, in the report's unit.
 */
const DfLab: React.FC<{ field: string; unit: string; label: string; formData: any; setFormData: any; className?: string; placeholder?: string }> = ({ field, unit, label, formData, setFormData, className, placeholder }) => {
  const spec = labSpecFor({ id: field, type: 'number', unit });
  if (!spec) return null;
  return (
    <LabValueInput spec={spec} value={formData[field]} entry={formData.labUnits?.[field]} label={label} className={className} placeholder={placeholder}
      onChange={(v, entry) => setFormData((prev: any) => {
        const labUnits = { ...(prev.labUnits || {}) };
        if (entry) labUnits[field] = entry; else delete labUnits[field];
        return { ...prev, [field]: v, labUnits };
      })} />
  );
};

/** The Limb Salvage lab fields "Fill from lab results" and "Scan a lab report" can fill, in the form's units. */
const DF_LAB_FIELDS: { id: string; label: string; unit: string }[] = [
  { id: 'hba1c', label: 'HbA1c', unit: '%' }, { id: 'creatinine', label: 'Serum creatinine', unit: 'mg/dL' },
  { id: 'bun', label: 'BUN', unit: 'mg/dL' }, { id: 'wbc', label: 'WBC', unit: '×10⁹/L' }, { id: 'crp', label: 'CRP', unit: 'mg/L' },
  { id: 'procalcitonin', label: 'Procalcitonin', unit: 'ng/mL' }, { id: 'lactate', label: 'Lactate', unit: 'mmol/L' }, { id: 'esr', label: 'ESR', unit: 'mm/hr' },
];

/** Requested fields → one request per test (creatinine and BUN are one U&E). */
function dfRequestItems(formData: any): RequestItem[] {
  const out = new Map<string, RequestItem>();
  for (const [field, st] of Object.entries(formData.labStatus || {})) {
    if (st !== 'requested' || !DF_REQUESTS[field]) continue;
    const { label, test } = DF_REQUESTS[field];
    const have = out.get(test.test);
    if (have) { have.fields.push(label); have.keys.push(field); continue; }
    out.set(test.test, { ...test, fields: [label], keys: [field], priority: formData.requestPriority?.[test.test] === 'urgent' ? 'urgent' : 'routine', orderId: formData.requestOrders?.[test.test] });
  }
  return [...out.values()];
}

/** Results with no value: they score no points, so the total may understate the risk. */
export function dfMissingResults(formData: any): { field: string; label: string; status?: 'na' | 'requested' }[] {
  return Object.keys(DF_REQUESTS)
    .filter(f => f !== 'doppler' && f !== 'mriPerformed' && !(f === 'hba1c' && !formData.hasDiabetes))
    .filter(f => (f === 'xrayFindings' ? !formData.xrayFindings : !has(formData[f])))
    .map(f => ({ field: f, label: DF_REQUESTS[f].label, status: formData.labStatus?.[f] as 'na' | 'requested' | undefined }))
    .concat(DF_READINGS
      .filter(([f]) => !has(f === 'abi' ? affectedSideAbi(formData) : formData[f]))
      .map(([f, label]) => ({ field: f, label: f === 'abi' ? (formData.affectedSide ? `${label} (${formData.affectedSide})` : `${label} (affected side not chosen)`) : label, status: undefined })))
    .concat(DF_CHOICES
      .filter(([f, , when]) => (!when || formData[when]) && (formData[f] === '' || formData[f] == null))
      .map(([f, label]) => ({ field: f, label: `${label} (not assessed)`, status: undefined })));
}

/** Dropdowns that feed the score; one left on "not assessed" scores nothing. [field, label, only-when flag] */
const DF_CHOICES: [string, string, string?][] = [
  ['smokingStatus', 'Smoking status'], ['wagnerGrade', 'Wagner grade'], ['texasGrade', 'Texas grade'], ['texasStage', 'Texas stage'],
  ['wifiWound', 'WIfI wound'], ['wifiIschemia', 'WIfI ischaemia'], ['wifiInfection', 'WIfI foot infection'], ['affectedSide', 'Affected side'],
  ['waveformType', 'Doppler waveform'], ['mriFinding', 'MRI finding', 'mriPerformed'], ['boneBiopsyResult', 'Bone biopsy result', 'boneBiopsyPerformed'],
];

/** ABI of the affected side, or null when no side is chosen or no ABI entered. */
export const affectedSideAbi = (f: any): number | null =>
  f.affectedSide === 'right' ? (f.abiRight ?? null) : f.affectedSide === 'left' ? (f.abiLeft ?? null) : null;

/** Choices Save Assessment will not go without (owner's rule, 26 Dec 2026). */
export function dfRequiredMissing(formData: any): { field: string; label: string; step: number }[] {
  const out: { field: string; label: string; step: number }[] = [];
  if (!has(formData.wagnerGrade)) out.push({ field: 'wagnerGrade', label: 'Wagner grade', step: 2 });
  if (formData.affectedSide !== 'right' && formData.affectedSide !== 'left') out.push({ field: 'affectedSide', label: 'Affected side', step: 6 });
  return out;
}

const RequiredNotice: React.FC<{ formData: any }> = ({ formData }) => {
  const missing = dfRequiredMissing(formData);
  if (!missing.length) return null;
  return (
    <div className="mb-4 rounded-lg border border-red-300 bg-red-50 p-3 text-sm text-red-800" data-testid="df-required-missing" role="alert">
      <strong>Required before saving:</strong> {missing.map(m => `${m.label} (step ${m.step})`).join(', ')}.
    </div>
  );
};

/** Bedside readings that feed the score; a blank one scores nothing. */
const DF_READINGS: [string, string][] = [
  ['temperature', 'Temperature'], ['heartRate', 'Heart rate'], ['respiratoryRate', 'Respiratory rate'], ['systolicBP', 'Systolic BP'], ['abi', 'ABI'],
];

const PlaceholderWarning: React.FC<{ formData: any }> = ({ formData }) => {
  const missing = dfMissingResults(formData);
  if (!missing.length) return null;
  const tag = (m: ReturnType<typeof dfMissingResults>[number]) => `${m.label}${m.status === 'requested' ? ' (requested)' : m.status === 'na' ? ' (not available)' : ''}`;
  return (
    <div className="mb-4 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900" data-testid="df-placeholder-warning">
      <strong>Not provided: {missing.map(tag).join(', ')}.</strong> These score no points, so the total below may understate the risk. Enter the results when they arrive and save again.
    </div>
  );
};

/** A real number was entered (blank lab fields are null and score nothing). */
const has = (v: any): v is number => typeof v === 'number' && Number.isFinite(v);

/** Input text → number, or null when blank/unreadable (never a made-up normal value). */
const blankOr = (text: string, int: boolean): number | null => {
  if (text.trim() === '') return null;
  const n = int ? parseInt(text, 10) : parseFloat(text);
  return Number.isFinite(n) ? n : null;
};

const Step1Demographics: React.FC<Step1Props> = ({ formData, setFormData, selectedPatient, onChangePatient }) => {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Patient Demographics & History</h3>
      
      {/* Selected Patient Display */}
      {selectedPatient && (
        <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary-100 rounded-lg">
                <User className="w-5 h-5 text-primary-600" />
              </div>
              <div>
                <div className="font-semibold text-gray-900">
                  {selectedPatient.full_name || `${selectedPatient.first_name} ${selectedPatient.last_name}`}
                </div>
                <div className="text-sm text-gray-600">
                  Hospital #: {selectedPatient.hospital_number}
                </div>
              </div>
            </div>
            <button
              onClick={onChangePatient}
              className="text-primary-600 hover:text-primary-700 text-sm font-medium flex items-center gap-1"
            >
              <UserPlus className="w-4 h-4" />
              Change Patient
            </button>
          </div>
        </div>
      )}
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Age (years)</label>
          <input
            type="number"
            value={formData.age}
            onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
          <select
            value={formData.gender ?? ''}
            onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500"
          >
            <option value="">— not recorded —</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>

        {/* Diabetes status — drives which downstream fields are shown */}
        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">Does the patient have diabetes?</label>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setFormData({ ...formData, hasDiabetes: true })}
              className={`flex-1 px-3 py-2 text-sm font-medium rounded-lg border-2 transition-colors ${formData.hasDiabetes ? 'border-primary-500 bg-primary-50 text-primary-700' : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}`}
            >
              Yes — Diabetic
            </button>
            <button
              type="button"
              onClick={() => setFormData({ ...formData, hasDiabetes: false, diabetesDuration: 0, hba1c: null, bloodSugarControl: 'good' })}
              className={`flex-1 px-3 py-2 text-sm font-medium rounded-lg border-2 transition-colors ${!formData.hasDiabetes ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 bg-white text-gray-600 hover:bg-gray-50'}`}
            >
              No — Non-diabetic
            </button>
          </div>
          {!formData.hasDiabetes && (
            <p className="text-[11px] text-blue-700 mt-1">Diabetes-specific fields (type, duration, HbA1c, glycaemic control) will be hidden. Wound grading, vascular, sepsis and osteomyelitis assessment still apply.</p>
          )}
        </div>

        {formData.hasDiabetes && (
          <>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Diabetes Type</label>
              <select
                value={formData.diabetesType ?? ''}
                onChange={(e) => setFormData({ ...formData, diabetesType: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500"
              >
                <option value="">— not recorded —</option>
                <option value="type1">Type 1</option>
                <option value="type2">Type 2</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Diabetes Duration (years)</label>
              <input
                type="number"
                value={formData.diabetesDuration}
                onChange={(e) => setFormData({ ...formData, diabetesDuration: parseInt(e.target.value) || 0 })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </>
        )}
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Smoking Status</label>
          <select
            value={formData.smokingStatus ?? ''}
            onChange={(e) => setFormData({ ...formData, smokingStatus: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500"
          >
            <option value="">— not recorded —</option>
            <option value="never">Never Smoked</option>
            <option value="former">Former Smoker</option>
            <option value="current">Current Smoker</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Ambulatory Status</label>
          <select
            value={formData.ambulatoryStatus ?? ''}
            onChange={(e) => setFormData({ ...formData, ambulatoryStatus: e.target.value })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500"
          >
            <option value="">— not recorded —</option>
            <option value="ambulatory">Fully Ambulatory</option>
            <option value="limited">Limited Mobility</option>
            <option value="non-ambulatory">Non-Ambulatory</option>
          </select>
        </div>
      </div>
    </div>
  );
};

// Step 2: Wound Grade
const Step2WoundGrade: React.FC<{ formData: any; setFormData: any }> = ({ formData, setFormData }) => {
  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Wound Classification</h3>
      
      {/* Wagner Classification */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-3">Wagner Classification <span className="text-red-600 text-sm font-normal">(required)</span></h4>
        <select
          value={formData.wagnerGrade ?? ''}
          onChange={(e) => setFormData({ ...formData, wagnerGrade: e.target.value === '' ? null : parseInt(e.target.value, 10) })}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        >
          <option value="">— not assessed —</option>
          <option value={0}>Grade 0 - Pre-ulcerative lesion, healed ulcer, or bony deformity</option>
          <option value={1}>Grade 1 - Superficial ulcer without subcutaneous tissue involvement</option>
          <option value={2}>Grade 2 - Deep ulcer exposing bone, tendon, or joint</option>
          <option value={3}>Grade 3 - Deep ulcer with abscess or osteomyelitis</option>
          <option value={4}>Grade 4 - Gangrene of forefoot or heel</option>
          <option value={5}>Grade 5 - Gangrene of entire foot</option>
        </select>
      </div>

      {/* University of Texas Classification */}
      <div className="bg-green-50 p-4 rounded-lg">
        <h4 className="font-medium text-green-900 mb-3">University of Texas Classification</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Grade</label>
            <select
              value={formData.texasGrade ?? ''}
              onChange={(e) => setFormData({ ...formData, texasGrade: e.target.value === '' ? null : parseInt(e.target.value, 10) })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="">— not assessed —</option>
              <option value={0}>Grade 0 - Pre/post-ulcerative, epithelialized</option>
              <option value={1}>Grade 1 - Superficial, not to tendon/capsule/bone</option>
              <option value={2}>Grade 2 - Penetrates to tendon or capsule</option>
              <option value={3}>Grade 3 - Penetrates to bone or joint</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Stage</label>
            <select
              value={formData.texasStage ?? ''}
              onChange={(e) => setFormData({ ...formData, texasStage: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="">— not assessed —</option>
              <option value="A">Stage A - No infection or ischemia</option>
              <option value="B">Stage B - Infection present</option>
              <option value="C">Stage C - Ischemia present</option>
              <option value="D">Stage D - Infection AND ischemia</option>
            </select>
          </div>
        </div>
      </div>

      {/* WIfI Classification */}
      <div className="bg-orange-50 p-4 rounded-lg">
        <h4 className="font-medium text-orange-900 mb-3">WIfI Classification (Wound, Ischemia, foot Infection)</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Wound (W)</label>
            <select
              value={formData.wifiWound ?? ''}
              onChange={(e) => setFormData({ ...formData, wifiWound: e.target.value === '' ? null : parseInt(e.target.value, 10) })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="">— not assessed —</option>
              <option value={0}>0 - No ulcer/gangrene</option>
              <option value={1}>1 - Small shallow ulcer</option>
              <option value={2}>2 - Deeper ulcer, exposed bone</option>
              <option value={3}>3 - Extensive deep ulcer</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ischemia (I)</label>
            <select
              value={formData.wifiIschemia ?? ''}
              onChange={(e) => setFormData({ ...formData, wifiIschemia: e.target.value === '' ? null : parseInt(e.target.value, 10) })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="">— not assessed —</option>
              <option value={0}>0 - ABI ≥0.80</option>
              <option value={1}>1 - ABI 0.6-0.79</option>
              <option value={2}>2 - ABI 0.4-0.59</option>
              <option value={3}>3 - ABI &lt;0.4</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">foot Infection (fI)</label>
            <select
              value={formData.wifiInfection ?? ''}
              onChange={(e) => setFormData({ ...formData, wifiInfection: e.target.value === '' ? null : parseInt(e.target.value, 10) })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="">— not assessed —</option>
              <option value={0}>0 - No infection</option>
              <option value={1}>1 - Mild (local, skin only)</option>
              <option value={2}>2 - Moderate (deeper tissue)</option>
              <option value={3}>3 - Severe (SIRS present)</option>
            </select>
          </div>
        </div>
      </div>

      {/* SINBAD Score */}
      <div className="bg-purple-50 p-4 rounded-lg">
        <h4 className="font-medium text-purple-900 mb-3">SINBAD Score</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.sinbadSite === 1}
              onChange={(e) => setFormData({ ...formData, sinbadSite: e.target.checked ? 1 : 0 })}
              className="rounded border-gray-300 text-primary-600"
            />
            <span className="text-sm">Site: Forefoot (1 pt)</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.sinbadIschemia === 1}
              onChange={(e) => setFormData({ ...formData, sinbadIschemia: e.target.checked ? 1 : 0 })}
              className="rounded border-gray-300 text-primary-600"
            />
            <span className="text-sm">Ischemia present (1 pt)</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.sinbadNeuropathy === 1}
              onChange={(e) => setFormData({ ...formData, sinbadNeuropathy: e.target.checked ? 1 : 0 })}
              className="rounded border-gray-300 text-primary-600"
            />
            <span className="text-sm">Neuropathy present (1 pt)</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.sinbadInfection === 1}
              onChange={(e) => setFormData({ ...formData, sinbadInfection: e.target.checked ? 1 : 0 })}
              className="rounded border-gray-300 text-primary-600"
            />
            <span className="text-sm">Bacterial infection (1 pt)</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.sinbadArea === 1}
              onChange={(e) => setFormData({ ...formData, sinbadArea: e.target.checked ? 1 : 0 })}
              className="rounded border-gray-300 text-primary-600"
            />
            <span className="text-sm">Area &gt;1 cm² (1 pt)</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.sinbadDepth === 1}
              onChange={(e) => setFormData({ ...formData, sinbadDepth: e.target.checked ? 1 : 0 })}
              className="rounded border-gray-300 text-primary-600"
            />
            <span className="text-sm">Depth: To tendon/bone (1 pt)</span>
          </label>
        </div>
        <p className="mt-2 text-sm text-purple-700">
          SINBAD Score: {formData.sinbadSite + formData.sinbadIschemia + formData.sinbadNeuropathy + 
            formData.sinbadInfection + formData.sinbadArea + formData.sinbadDepth}/6
        </p>
      </div>
    </div>
  );
};

// Step 3: Comorbidities
const Step3Comorbidities: React.FC<{ formData: any; setFormData: any }> = ({ formData, setFormData }) => {
  const toggleComorbidity = (key: string) => {
    setFormData({ ...formData, [key]: !formData[key] });
  };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Comorbidities Assessment</h3>
      
      {/* Cardiovascular */}
      <div className="bg-red-50 p-4 rounded-lg">
        <h4 className="font-medium text-red-900 mb-3">Cardiovascular</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { key: 'hypertension', label: 'Hypertension' },
            { key: 'coronaryArteryDisease', label: 'Coronary Artery Disease' },
            { key: 'congestiveHeartFailure', label: 'Congestive Heart Failure' },
            { key: 'cerebrovascularDisease', label: 'Cerebrovascular Disease' },
            { key: 'peripheralVascularDisease', label: 'Peripheral Vascular Disease' },
          ].map(item => (
            <label key={item.key} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={formData[item.key]}
                onChange={() => toggleComorbidity(item.key)}
                className="rounded border-gray-300 text-primary-600"
              />
              <span className="text-sm">{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Diabetes-related */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-3">Diabetes-Related Complications</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { key: 'retinopathy', label: 'Diabetic Retinopathy' },
            { key: 'neuropathy', label: 'Diabetic Neuropathy' },
            { key: 'chronicKidneyDisease', label: 'Chronic Kidney Disease' },
            { key: 'dialysis', label: 'On Dialysis' },
            { key: 'previousAmputation', label: 'Previous Amputation' },
          ].map(item => (
            <label key={item.key} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={formData[item.key]}
                onChange={() => toggleComorbidity(item.key)}
                className="rounded border-gray-300 text-primary-600"
              />
              <span className="text-sm">{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Other Conditions */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="font-medium text-gray-900 mb-3">Other Conditions</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {[
            { key: 'immunosuppression', label: 'Immunosuppression' },
            { key: 'malnutrition', label: 'Malnutrition' },
            { key: 'obesity', label: 'Obesity (BMI >30)' },
            { key: 'anemia', label: 'Anemia' },
            { key: 'malignancy', label: 'Active Malignancy' },
          ].map(item => (
            <label key={item.key} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={formData[item.key]}
                onChange={() => toggleComorbidity(item.key)}
                className="rounded border-gray-300 text-primary-600"
              />
              <span className="text-sm">{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Glycemic Control — only relevant for diabetic patients */}
      {formData.hasDiabetes && (
      <div className="bg-yellow-50 p-4 rounded-lg">
        <h4 className="font-medium text-yellow-900 mb-3">Glycemic Control</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">HbA1c</label>
            <DfLab field="hba1c" unit="%" label="HbA1c" formData={formData} setFormData={setFormData} className="w-full border border-gray-300 rounded-lg px-3 py-2" />
            <DfChips field="hba1c" formData={formData} setFormData={setFormData} />
            {(has(formData.hba1c) && formData.hba1c > 9) && (
              <p className="text-xs text-red-600 mt-1">⚠️ Poorly controlled - higher risk</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Recent Blood Sugar Control</label>
            <select
              value={formData.bloodSugarControl ?? ''}
              onChange={(e) => setFormData({ ...formData, bloodSugarControl: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="">— not recorded —</option>
              <option value="good">Good (fasting glucose 4.4–7.2 mmol/L consistently)</option>
              <option value="moderate">Moderate (Variable control)</option>
              <option value="poor">Poor (Frequent hyperglycemia)</option>
            </select>
          </div>
        </div>
      </div>
      )}
    </div>
  );
};

// Step 4: Renal Status
const Step4RenalStatus: React.FC<{ formData: any; setFormData: any }> = ({ formData, setFormData }) => {
  // eGFR from the app's one implementation (clinical/renal/egfr.ts): CKD-EPI 2021
  // from 18, bedside Schwartz under 18 (needs height); this creatinine is in mg/dL.
  // A lab eGFR typed into the box wins (egfrSource 'lab') and is not recalculated.
  const calc = estimateEgfr({ creatinine: formData.creatinine, creatinineUnit: 'mg/dL', ageYears: formData.age > 0 ? formData.age : null, sex: formData.gender, heightCm: formData.height });
  React.useEffect(() => {
    if (formData.egfrSource === 'lab') return;
    const next = calc.value != null ? Math.round(calc.value) : null;
    if (next !== (formData.egfr ?? null)) setFormData((prev: any) => ({ ...prev, egfr: next, egfrSource: next == null ? undefined : 'calculated' }));
  }, [formData.creatinine, formData.age, formData.gender, formData.height, formData.egfrSource]); // eslint-disable-line react-hooks/exhaustive-deps

  // Calculate CKD Stage based on eGFR
  const getCKDStage = (egfr: number | null) => {
    if (!has(egfr)) return { stage: 0, label: 'Not available — no creatinine result', color: 'gray' };
    if (egfr >= 90) return { stage: 1, label: 'Stage 1 - Normal', color: 'green' };
    if (egfr >= 60) return { stage: 2, label: 'Stage 2 - Mild decrease', color: 'yellow' };
    if (egfr >= 45) return { stage: 3, label: 'Stage 3a - Mild to moderate decrease', color: 'orange' };
    if (egfr >= 30) return { stage: 3, label: 'Stage 3b - Moderate to severe decrease', color: 'orange' };
    if (egfr >= 15) return { stage: 4, label: 'Stage 4 - Severe decrease', color: 'red' };
    return { stage: 5, label: 'Stage 5 - Kidney failure', color: 'red' };
  };

  const ckd = getCKDStage(formData.egfr);

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Renal Status Assessment</h3>
      
      {/* Patient Parameters for eGFR Calculation */}
      <div className="bg-indigo-50 p-4 rounded-lg">
        <h4 className="font-medium text-indigo-900 mb-3">Patient Parameters for eGFR Calculation</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Age (years)</label>
            <input
              type="number"
              value={formData.age}
              onChange={(e) => setFormData({ ...formData, age: parseInt(e.target.value) || 0 })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-100"
              readOnly
            />
            <p className="text-xs text-gray-500 mt-1">From Step 1</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Weight (kg)</label>
            <input
              type="number"
              step="0.1"
              value={formData.weight}
              onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) || 0 })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
            <input
              type="text"
              value={formData.gender === 'male' ? 'Male' : 'Female'}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-gray-100"
              readOnly
            />
            <p className="text-xs text-gray-500 mt-1">From Step 1</p>
          </div>
        </div>
      </div>

      {/* Laboratory Values */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-3">Laboratory Values</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Serum Creatinine</label>
            <DfLab field="creatinine" unit="mg/dL" label="Serum creatinine" formData={formData} setFormData={setFormData} className="w-full border border-gray-300 rounded-lg px-3 py-2" placeholder="Enter creatinine" />
            <DfChips field="creatinine" formData={formData} setFormData={setFormData} />
            <p className="text-xs text-gray-500 mt-1">Normal: 0.7-1.3 mg/dL</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">BUN / urea</label>
            <DfLab field="bun" unit="mg/dL" label="BUN" formData={formData} setFormData={setFormData} className="w-full border border-gray-300 rounded-lg px-3 py-2" />
            <DfChips field="bun" formData={formData} setFormData={setFormData} />
            <p className="text-xs text-gray-500 mt-1">Normal: 7-20 mg/dL</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">eGFR (mL/min/1.73m²)</label>
            <div className="relative">
              <input
                type="number"
                aria-label="eGFR"
                value={formData.egfr ?? ''}
                placeholder={formData.egfrSource !== 'lab' && calc.missing.length ? egfrMissingText(calc.missing) : ''}
                onChange={(e) => {
                  const t = e.target.value;
                  setFormData((prev: any) => (t === '' ? { ...prev, egfr: null, egfrSource: undefined } : { ...prev, egfr: Number(t), egfrSource: 'lab' }));
                }}
                className="w-full border border-green-400 rounded-lg px-3 py-2 bg-green-50 font-semibold"
              />
              <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs bg-green-600 text-white px-2 py-0.5 rounded">
                {formData.egfrSource === 'lab' ? 'From lab' : 'Calculated'}
              </span>
            </div>
            {formData.egfrSource === 'lab'
              ? <button type="button" className="text-xs text-blue-600 underline mt-1" onClick={() => setFormData((prev: any) => ({ ...prev, egfrSource: undefined, egfr: null }))}>Use calculated{calc.value != null ? ` (${Math.round(calc.value)})` : ''}</button>
              : <p className="text-xs text-green-600 mt-1">{calc.method ? `✓ Calculated (${calc.method})` : `${egfrMissingText(calc.missing)} to calculate, or type the lab's eGFR`}</p>}
          </div>
        </div>
      </div>

      {/* eGFR Formula Info */}
      <div className="bg-gray-50 p-3 rounded-lg text-sm text-gray-600">
        <p className="font-medium mb-1">eGFR Calculation (CKD-EPI 2021 Equation):</p>
        <p className="text-xs">
          eGFR = 142 × min(Scr/κ, 1)<sup>α</sup> × max(Scr/κ, 1)<sup>-1.200</sup> × 0.9938<sup>age</sup> × (1.012 if female)
        </p>
        <p className="text-xs mt-1 text-gray-500">
          Where: κ = 0.7 (female) or 0.9 (male), α = -0.241 (female) or -0.302 (male)
        </p>
      </div>

      {/* CKD Stage Display */}
      <div className={`p-4 rounded-lg ${
        ckd.color === 'green' ? 'bg-green-100 border border-green-300' :
        ckd.color === 'yellow' ? 'bg-yellow-100 border border-yellow-300' :
        ckd.color === 'orange' ? 'bg-orange-100 border border-orange-300' :
        'bg-red-100 border border-red-300'
      }`}>
        <div className="flex items-center justify-between">
          <span className="font-medium">Calculated CKD Stage:</span>
          <span className="text-lg font-bold">{ckd.label}</span>
        </div>
        <div className="mt-2 text-sm">
          <p className="font-medium">eGFR: {has(formData.egfr) ? `${formData.egfr} mL/min/1.73m²` : 'not available'}</p>
        </div>
        {ckd.stage >= 4 && (
          <p className="text-sm mt-2 text-red-700">
            ⚠️ Advanced CKD significantly impacts wound healing and surgical outcomes
          </p>
        )}
      </div>

      {/* Dialysis Status */}
      <div className="bg-purple-50 p-4 rounded-lg">
        <h4 className="font-medium text-purple-900 mb-3">Dialysis Status</h4>
        <div className="space-y-4">
          <label className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={formData.dialysisDependent}
              onChange={(e) => setFormData({ ...formData, dialysisDependent: e.target.checked })}
              className="rounded border-gray-300 text-primary-600 h-5 w-5"
            />
            <span className="font-medium">Patient is dialysis-dependent</span>
          </label>

          {formData.dialysisDependent && (
            <div className="ml-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Dialysis Type</label>
                <select
                  value={formData.dialysisType ?? ''}
                  onChange={(e) => setFormData({ ...formData, dialysisType: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                  <option value="">— not recorded —</option>
                  <option value="hemodialysis">Hemodialysis</option>
                  <option value="peritoneal">Peritoneal Dialysis</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Dialysis Vintage (months)</label>
                <input
                  type="number"
                  value={formData.dialysisVintage}
                  onChange={(e) => setFormData({ ...formData, dialysisVintage: parseInt(e.target.value) || 0 })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {formData.dialysisDependent && (
        <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
          <p className="text-red-800 font-medium">⚠️ Important Considerations for Dialysis Patients:</p>
          <ul className="text-sm text-red-700 mt-2 list-disc list-inside space-y-1">
            <li>Higher risk of wound healing complications</li>
            <li>Coordinate surgery timing with dialysis schedule</li>
            <li>Monitor for volume overload and electrolyte abnormalities</li>
            <li>Consider vascular access preservation when planning procedures</li>
          </ul>
        </div>
      )}
    </div>
  );
};

// Step 5: Sepsis Assessment
const Step5Sepsis: React.FC<{ formData: any; setFormData: any }> = ({ formData, setFormData }) => {
  // Calculate SIRS Score
  const sirsScore = [
    (has(formData.temperature) && (formData.temperature > 38 || formData.temperature < 36)),
    (has(formData.heartRate) && formData.heartRate > 90),
    (has(formData.respiratoryRate) && formData.respiratoryRate > 20),
    (has(formData.wbc) && (formData.wbc > 12 || formData.wbc < 4))
  ].filter(Boolean).length;

  // Calculate qSOFA Score
  const qsofaScore = [
    formData.alteredMentation,
    (has(formData.systolicBP) && formData.systolicBP < 100),
    (has(formData.respiratoryRate) && formData.respiratoryRate >= 22)
  ].filter(Boolean).length;

  const getSepsisLikelihood = () => {
    if (sirsScore >= 2 && qsofaScore >= 2) return { label: 'Definite Sepsis', color: 'red', urgent: true };
    if (sirsScore >= 2 || qsofaScore >= 2) return { label: 'Probable Sepsis', color: 'orange', urgent: true };
    if (sirsScore === 1 || qsofaScore === 1) return { label: 'Possible Sepsis', color: 'yellow', urgent: false };
    return { label: 'Sepsis Unlikely', color: 'green', urgent: false };
  };

  const sepsis = getSepsisLikelihood();

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Sepsis Assessment</h3>
      
      {/* Vital Signs - SIRS Criteria */}
      <div className="bg-red-50 p-4 rounded-lg">
        <h4 className="font-medium text-red-900 mb-3">SIRS Criteria (Vital Signs)</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Temperature (°C)</label>
            <input
              type="number"
              step="0.1"
              value={formData.temperature ?? ''}
              onChange={(e) => setFormData({ ...formData, temperature: blankOr(e.target.value, false) })}
              className={`w-full border rounded-lg px-3 py-2 ${
                has(formData.temperature) && (formData.temperature > 38 || formData.temperature < 36)
                  ? 'border-red-500 bg-red-50' 
                  : 'border-gray-300'
              }`}
            />
            <p className="text-xs text-gray-500 mt-1">Abnormal: &gt;38°C or &lt;36°C</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Heart Rate (bpm)</label>
            <input
              type="number"
              value={formData.heartRate ?? ''}
              onChange={(e) => setFormData({ ...formData, heartRate: blankOr(e.target.value, true) })}
              className={`w-full border rounded-lg px-3 py-2 ${
                has(formData.heartRate) && formData.heartRate > 90 ? 'border-red-500 bg-red-50' : 'border-gray-300'
              }`}
            />
            <p className="text-xs text-gray-500 mt-1">Abnormal: &gt;90 bpm</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Respiratory Rate (/min)</label>
            <input
              type="number"
              value={formData.respiratoryRate ?? ''}
              onChange={(e) => setFormData({ ...formData, respiratoryRate: blankOr(e.target.value, true) })}
              className={`w-full border rounded-lg px-3 py-2 ${
                has(formData.respiratoryRate) && formData.respiratoryRate > 20 ? 'border-red-500 bg-red-50' : 'border-gray-300'
              }`}
            />
            <p className="text-xs text-gray-500 mt-1">Abnormal: &gt;20/min</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">WBC</label>
            <DfLab field="wbc" unit="×10⁹/L" label="WBC" formData={formData} setFormData={setFormData} className={`w-full border rounded-lg px-3 py-2 ${
                (has(formData.wbc) && (formData.wbc > 12 || formData.wbc < 4)) ? 'border-red-500 bg-red-50' : 'border-gray-300'
              }`} />
            <DfChips field="wbc" formData={formData} setFormData={setFormData} />
            <p className="text-xs text-gray-500 mt-1">Abnormal: &gt;12 or &lt;4</p>
          </div>
        </div>
        <p className="mt-3 font-medium">SIRS Score: {sirsScore}/4 {sirsScore >= 2 && '⚠️'}</p>
      </div>

      {/* qSOFA */}
      <div className="bg-orange-50 p-4 rounded-lg">
        <h4 className="font-medium text-orange-900 mb-3">qSOFA Criteria</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <label className="flex items-center space-x-2 p-2 rounded bg-white">
            <input
              type="checkbox"
              checked={formData.alteredMentation}
              onChange={(e) => setFormData({ ...formData, alteredMentation: e.target.checked })}
              className="rounded border-gray-300 text-primary-600 h-5 w-5"
            />
            <span className="text-sm">Altered Mental Status (GCS &lt;15)</span>
          </label>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Systolic BP (mmHg)</label>
            <input
              type="number"
              value={formData.systolicBP ?? ''}
              onChange={(e) => setFormData({ ...formData, systolicBP: blankOr(e.target.value, true) })}
              className={`w-full border rounded-lg px-3 py-2 ${
                has(formData.systolicBP) && formData.systolicBP < 100 ? 'border-red-500 bg-red-50' : 'border-gray-300'
              }`}
            />
            <p className="text-xs text-gray-500 mt-1">Abnormal: &lt;100 mmHg</p>
          </div>
          <div className="text-sm text-gray-600 p-2">
            <p>RR ≥22 (from above): {!has(formData.respiratoryRate) ? '— not entered' : formData.respiratoryRate >= 22 ? '✓ Yes' : '✗ No'}</p>
          </div>
        </div>
        <p className="mt-3 font-medium">qSOFA Score: {qsofaScore}/3 {qsofaScore >= 2 && '⚠️'}</p>
      </div>

      {/* Laboratory Markers */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-3">Inflammatory Markers</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">CRP</label>
            <DfLab field="crp" unit="mg/L" label="CRP" formData={formData} setFormData={setFormData} className="w-full border border-gray-300 rounded-lg px-3 py-2" />
            <DfChips field="crp" formData={formData} setFormData={setFormData} />
            {(has(formData.crp) && formData.crp > 100) && <p className="text-xs text-red-600 mt-1">⚠️ Significantly elevated</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Procalcitonin</label>
            <DfLab field="procalcitonin" unit="ng/mL" label="Procalcitonin" formData={formData} setFormData={setFormData} className="w-full border border-gray-300 rounded-lg px-3 py-2" />
            <DfChips field="procalcitonin" formData={formData} setFormData={setFormData} />
            {(has(formData.procalcitonin) && formData.procalcitonin > 2) && <p className="text-xs text-red-600 mt-1">⚠️ High - bacterial sepsis likely</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Lactate</label>
            <DfLab field="lactate" unit="mmol/L" label="Lactate" formData={formData} setFormData={setFormData} className="w-full border border-gray-300 rounded-lg px-3 py-2" />
            <DfChips field="lactate" formData={formData} setFormData={setFormData} />
            {(has(formData.lactate) && formData.lactate > 2) && <p className="text-xs text-red-600 mt-1">⚠️ Elevated - tissue hypoperfusion</p>}
          </div>
        </div>
      </div>

      {/* Local Signs of Infection */}
      <div className="bg-purple-50 p-4 rounded-lg">
        <h4 className="font-medium text-purple-900 mb-3">Local Signs of Infection</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { key: 'fever', label: 'Fever/Chills' },
            { key: 'localCellulitis', label: 'Local Cellulitis' },
            { key: 'lymphangitis', label: 'Lymphangitis' },
            { key: 'purulentDischarge', label: 'Purulent Discharge' },
            { key: 'crepitus', label: 'Crepitus (Gas Gangrene!)' },
            { key: 'foulSmell', label: 'Foul Smell' },
          ].map(item => (
            <label key={item.key} className={`flex items-center space-x-2 p-2 rounded ${
              item.key === 'crepitus' && formData[item.key] ? 'bg-red-200' : 'bg-white'
            }`}>
              <input
                type="checkbox"
                checked={formData[item.key]}
                onChange={(e) => setFormData({ ...formData, [item.key]: e.target.checked })}
                className="rounded border-gray-300 text-primary-600"
              />
              <span className={`text-sm ${item.key === 'crepitus' ? 'font-medium text-red-800' : ''}`}>
                {item.label}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Sepsis Summary */}
      <div className={`p-4 rounded-lg border-2 ${
        sepsis.color === 'red' ? 'bg-red-100 border-red-500' :
        sepsis.color === 'orange' ? 'bg-orange-100 border-orange-500' :
        sepsis.color === 'yellow' ? 'bg-yellow-100 border-yellow-500' :
        'bg-green-100 border-green-500'
      }`}>
        <div className="flex items-center justify-between">
          <span className="font-medium text-lg">Sepsis Assessment:</span>
          <span className={`text-lg font-bold ${
            sepsis.color === 'red' || sepsis.color === 'orange' ? 'text-red-700' : ''
          }`}>
            {sepsis.label}
          </span>
        </div>
        {sepsis.urgent && (
          <p className="mt-2 text-red-800 font-medium">
            🚨 URGENT: Consider immediate surgical intervention and IV antibiotics
          </p>
        )}
        {formData.crepitus && (
          <p className="mt-2 text-red-800 font-bold">
            ⚠️ CREPITUS DETECTED - Suspect necrotizing fasciitis/gas gangrene - EMERGENCY SURGICAL DEBRIDEMENT REQUIRED
          </p>
        )}
      </div>
    </div>
  );
};

// Step 6: Vascular Assessment
const Step6Vascular: React.FC<{ formData: any; setFormData: any }> = ({ formData, setFormData }) => {
  const affectedABI = affectedSideAbi(formData);
  
  const getABIInterpretation = (abi: number) => {
    if (abi > 1.3) return { label: 'Non-compressible (calcified vessels)', color: 'orange', note: 'Use toe pressures' };
    if (abi >= 0.9) return { label: 'Normal', color: 'green', note: '' };
    if (abi >= 0.7) return { label: 'Mild PAD', color: 'yellow', note: '' };
    if (abi >= 0.5) return { label: 'Moderate PAD', color: 'orange', note: 'Consider revascularization' };
    return { label: 'Severe PAD / Critical Limb Ischemia', color: 'red', note: 'Urgent vascular consult' };
  };

  const abiResult = has(affectedABI) ? getABIInterpretation(affectedABI) : { label: 'not entered (scores nothing)', color: 'gray', note: '' };

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Vascular Assessment</h3>
      
      {/* Arterial Doppler */}
      <div className="bg-red-50 p-4 rounded-lg">
        <h4 className="font-medium text-red-900 mb-3">Arterial Doppler Findings</h4>
        <div className="-mt-2 mb-3"><DfChips field="doppler" formData={formData} setFormData={setFormData} /></div>
        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ABI - Right</label>
            <input
              type="number"
              step="0.01"
              value={formData.abiRight ?? ''}
              onChange={(e) => setFormData({ ...formData, abiRight: blankOr(e.target.value, false) })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ABI - Left</label>
            <input
              type="number"
              step="0.01"
              value={formData.abiLeft ?? ''}
              onChange={(e) => setFormData({ ...formData, abiLeft: blankOr(e.target.value, false) })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Affected Side <span className="text-red-600 font-normal">(required)</span></label>
            <select
              value={formData.affectedSide ?? ''}
              onChange={(e) => setFormData({ ...formData, affectedSide: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="">— not recorded —</option>
              <option value="right">Right</option>
              <option value="left">Left</option>
            </select>
          </div>
        </div>

        <div className={`p-3 rounded mb-4 ${
          abiResult.color === 'red' ? 'bg-red-200' :
          abiResult.color === 'orange' ? 'bg-orange-200' :
          abiResult.color === 'yellow' ? 'bg-yellow-200' :
          abiResult.color === 'gray' ? 'bg-gray-100' :
          'bg-green-200'
        }`}>
          <p className="font-medium">Affected Side ABI: {has(affectedABI) ? affectedABI.toFixed(2) + ' - ' : ''}{abiResult.label}</p>
          {abiResult.note && <p className="text-sm mt-1">{abiResult.note}</p>}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Toe Pressure (mmHg)</label>
            <input
              type="number"
              value={formData.toePressure ?? ''}
              onChange={(e) => setFormData({ ...formData, toePressure: blankOr(e.target.value, true) })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            />
            {has(formData.toePressure) && formData.toePressure < 30 && (
              <p className="text-xs text-red-600 mt-1">⚠️ Critical ischemia (&lt;30 mmHg)</p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Waveform Type</label>
            <select
              value={formData.waveformType ?? ''}
              onChange={(e) => setFormData({ ...formData, waveformType: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="">— not assessed —</option>
              <option value="triphasic">Triphasic (Normal)</option>
              <option value="biphasic">Biphasic (Mild disease)</option>
              <option value="monophasic">Monophasic (Moderate-severe)</option>
              <option value="absent">Absent (Severe/Occlusion)</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Dorsalis Pedis</label>
            <select
              value={formData.dorsalisPedis ?? ''}
              onChange={(e) => setFormData({ ...formData, dorsalisPedis: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="">— not assessed —</option>
              <option value="normal">Normal</option>
              <option value="reduced">Reduced</option>
              <option value="absent">Absent</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Posterior Tibial</label>
            <select
              value={formData.posteriorTibial ?? ''}
              onChange={(e) => setFormData({ ...formData, posteriorTibial: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="">— not assessed —</option>
              <option value="normal">Normal</option>
              <option value="reduced">Reduced</option>
              <option value="absent">Absent</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Peroneal</label>
            <select
              value={formData.peroneal ?? ''}
              onChange={(e) => setFormData({ ...formData, peroneal: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="">— not assessed —</option>
              <option value="normal">Normal</option>
              <option value="reduced">Reduced</option>
              <option value="absent">Absent</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.stenosisPresent}
              onChange={(e) => setFormData({ ...formData, stenosisPresent: e.target.checked })}
              className="rounded border-gray-300 text-primary-600"
            />
            <span className="text-sm">Stenosis Present</span>
          </label>
          {formData.stenosisPresent && (
            <select
              value={formData.stenosisSeverity ?? ''}
              onChange={(e) => setFormData({ ...formData, stenosisSeverity: e.target.value })}
              className="border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="">— not assessed —</option>
              <option value="mild">Mild (&lt;50%)</option>
              <option value="moderate">Moderate (50-70%)</option>
              <option value="severe">Severe (&gt;70%)</option>
              <option value="occlusion">Complete Occlusion</option>
            </select>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.vesselCalcification}
              onChange={(e) => setFormData({ ...formData, vesselCalcification: e.target.checked })}
              className="rounded border-gray-300 text-primary-600"
            />
            <span className="text-sm">Vessel Calcification</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.incompressibleVessels}
              onChange={(e) => setFormData({ ...formData, incompressibleVessels: e.target.checked })}
              className="rounded border-gray-300 text-primary-600"
            />
            <span className="text-sm">Incompressible Vessels</span>
          </label>
        </div>
      </div>

      {/* Venous Assessment */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-3">Venous Assessment</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.dvtPresent}
              onChange={(e) => setFormData({ ...formData, dvtPresent: e.target.checked })}
              className="rounded border-gray-300 text-primary-600"
            />
            <span className="text-sm">DVT Present</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.chronicVenousInsufficiency}
              onChange={(e) => setFormData({ ...formData, chronicVenousInsufficiency: e.target.checked })}
              className="rounded border-gray-300 text-primary-600"
            />
            <span className="text-sm">Chronic Venous Insufficiency</span>
          </label>
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.venousReflux}
              onChange={(e) => setFormData({ ...formData, venousReflux: e.target.checked })}
              className="rounded border-gray-300 text-primary-600"
            />
            <span className="text-sm">Venous Reflux</span>
          </label>
        </div>
        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Edema Grade</label>
          <select
            value={formData.edemaGrade ?? ''}
            onChange={(e) => setFormData({ ...formData, edemaGrade: e.target.value === '' ? null : parseInt(e.target.value, 10) })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2"
          >
            <option value="">— not assessed —</option>
            <option value={0}>Grade 0 - No edema</option>
            <option value={1}>Grade 1 - Mild, pitting ≤2mm</option>
            <option value={2}>Grade 2 - Moderate, pitting 2-4mm</option>
            <option value={3}>Grade 3 - Severe, pitting &gt;4mm</option>
          </select>
        </div>
      </div>

      {/* Vascular Summary */}
      {((has(affectedABI) && affectedABI < 0.5) || formData.waveformType === 'absent') && (
        <div className="bg-red-100 border-2 border-red-500 p-4 rounded-lg">
          <p className="text-red-800 font-bold">⚠️ Critical Limb Ischemia Detected</p>
          <ul className="text-sm text-red-700 mt-2 list-disc list-inside">
            <li>Urgent vascular surgery consultation required</li>
            <li>Consider angiography for revascularization planning</li>
            <li>Wound healing will be severely compromised without revascularization</li>
          </ul>
        </div>
      )}
      
      {/* Doppler Request PDF Button */}
      <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-3">📋 Generate Doppler Ultrasound Request</h4>
        <p className="text-sm text-blue-700 mb-4">
          Generate a comprehensive Doppler Ultrasound request form for radiology with all required vascular assessment parameters.
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => {
              const requestData: DopplerRequestData = {
                patientName: formData.patientName || '_________________________________',
                hospitalNumber: formData.hospitalNumber || '_______________',
                dateOfBirth: formData.dateOfBirth || '_______________',
                gender: formData.gender || 'not recorded',
                ward: formData.ward || 'Plastic Surgery',
                bedNumber: formData.bedNumber,
                requestingPhysician: formData.assessedBy || '_________________________________',
                designation: 'Plastic Surgery Unit',
                clinicalDiagnosis: `Diabetic Foot - Wagner Grade ${formData.wagnerGrade ?? 'not assessed'}`,
                reasonForRequest: 'Vascular assessment for limb salvage evaluation. Please assess arterial and venous circulation to determine revascularization needs.',
                relevantHistory: `Diabetes Type: ${formData.diabetesType || 'not recorded'}, Duration: ${formData.diabetesDuration || 'N/A'} years. ${formData.peripheralVascularDisease ? 'Known PVD. ' : ''}${formData.smokingStatus === 'current' ? 'Current smoker.' : ''}`,
                examinationType: 'both',
                arterialAssessment: {
                  abiRequired: true,
                  toePressureRequired: true,
                  waveformAnalysisRequired: true,
                  segmentalPressures: true,
                  pulseVolumeRecording: true,
                  specificVessels: {
                    commonFemoralArtery: true,
                    superficialFemoralArtery: true,
                    profundaFemoralArtery: true,
                    poplitealArtery: true,
                    anteriorTibialArtery: true,
                    posteriorTibialArtery: true,
                    peronealArtery: true,
                    dorsalisPedisArtery: true
                  }
                },
                venousAssessment: {
                  dvtScreening: true,
                  chronicVenousInsufficiency: true,
                  varicoseVeinMapping: false,
                  perforatorIncompetence: true,
                  specificVeins: {
                    commonFemoralVein: true,
                    greatSaphenousVein: true,
                    smallSaphenousVein: true,
                    poplitealVein: true,
                    tibialVeins: true,
                    perforators: true
                  }
                },
                urgency: has(affectedABI) && affectedABI < 0.5 ? 'urgent' : 'routine',
                additionalNotes: formData.waveformType === 'absent' ? 'Absent pedal pulses noted. Critical limb ischemia suspected.' : undefined,
                requestDate: new Date()
              };
              dopplerRequestService.downloadDopplerRequest(requestData);
            }}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            Download Filled Request
          </button>
          <button
            type="button"
            onClick={() => dopplerRequestService.downloadBlankDopplerRequest()}
            className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <FileText className="w-4 h-4" />
            Download Blank Form
          </button>
        </div>
      </div>
    </div>
  );
};

// Step 7: Osteomyelitis Assessment
const Step7Osteomyelitis: React.FC<{ formData: any; setFormData: any }> = ({ formData, setFormData }) => {
  // Calculate osteomyelitis likelihood
  const getOsteoLikelihood = () => {
    let score = 0;
    if (formData.probeToBone) score += 3;
    if (formData.visibleBone) score += 4;
    if (formData.sausageToe) score += 2;
    if (formData.xrayFindings === 'definite') score += 3;
    else if (formData.xrayFindings === 'suspicious') score += 1;
    if (formData.mriFinding === 'positive') score += 4;
    else if (formData.mriFinding === 'suspicious') score += 2;
    if (formData.boneBiopsyResult === 'positive') score += 5;
    if ((has(formData.esr) && formData.esr > 70)) score += 2;
    else if ((has(formData.esr) && formData.esr > 40)) score += 1;
    if (formData.ulcerDuration > 6) score += 2;
    
    if (formData.boneBiopsyResult === 'positive') return { label: 'Confirmed', color: 'red' };
    if (score >= 8) return { label: 'Probable', color: 'red' };
    if (score >= 4) return { label: 'Possible', color: 'orange' };
    return { label: 'Unlikely', color: 'green' };
  };

  const osteo = getOsteoLikelihood();

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Osteomyelitis Assessment</h3>
      
      {/* Clinical Findings */}
      <div className="bg-red-50 p-4 rounded-lg">
        <h4 className="font-medium text-red-900 mb-3">Clinical Findings</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <label className="flex items-center space-x-2 p-3 bg-white rounded border">
            <input
              type="checkbox"
              checked={formData.probeToBone}
              onChange={(e) => setFormData({ ...formData, probeToBone: e.target.checked })}
              className="rounded border-gray-300 text-primary-600 h-5 w-5"
            />
            <div>
              <span className="text-sm font-medium">Probe-to-Bone Positive</span>
              <p className="text-xs text-gray-500">Sterile probe touches bone</p>
            </div>
          </label>
          <label className="flex items-center space-x-2 p-3 bg-white rounded border">
            <input
              type="checkbox"
              checked={formData.visibleBone}
              onChange={(e) => setFormData({ ...formData, visibleBone: e.target.checked })}
              className="rounded border-gray-300 text-primary-600 h-5 w-5"
            />
            <div>
              <span className="text-sm font-medium">Visible Bone</span>
              <p className="text-xs text-gray-500">Bone exposed in wound</p>
            </div>
          </label>
          <label className="flex items-center space-x-2 p-3 bg-white rounded border">
            <input
              type="checkbox"
              checked={formData.sausageToe}
              onChange={(e) => setFormData({ ...formData, sausageToe: e.target.checked })}
              className="rounded border-gray-300 text-primary-600 h-5 w-5"
            />
            <div>
              <span className="text-sm font-medium">Sausage Toe</span>
              <p className="text-xs text-gray-500">Diffuse swelling of digit</p>
            </div>
          </label>
        </div>
      </div>

      {/* Imaging */}
      <div className="bg-blue-50 p-4 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-3">Imaging Studies</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">X-Ray Findings</label>
            <select
              value={formData.xrayFindings}
              onChange={(e) => setFormData({ ...formData, xrayFindings: e.target.value })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="">— not done / no result —</option>
              <option value="normal">Normal - No bony changes</option>
              <option value="suspicious">Suspicious - Periosteal reaction, soft tissue swelling</option>
              <option value="definite">Definite - Cortical erosion, sequestrum</option>
            </select>
            <DfChips field="xrayFindings" formData={formData} setFormData={setFormData} />
            <p className="text-xs text-gray-500 mt-1">Note: X-ray changes lag 2-3 weeks behind infection</p>
          </div>
          <div>
            <label className="flex items-center space-x-2 mb-2">
              <input
                type="checkbox"
                checked={formData.mriPerformed}
                onChange={(e) => setFormData({ ...formData, mriPerformed: e.target.checked })}
                className="rounded border-gray-300 text-primary-600"
              />
              <span className="text-sm font-medium">MRI Performed</span>
            </label>
            <DfChips field="mriPerformed" formData={formData} setFormData={setFormData} />
            {formData.mriPerformed && (
              <select
                value={formData.mriFinding ?? ''}
                onChange={(e) => setFormData({ ...formData, mriFinding: e.target.value })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              >
                <option value="">— not assessed —</option>
                <option value="negative">Negative - No bone marrow edema</option>
                <option value="suspicious">Suspicious - Non-specific changes</option>
                <option value="positive">Positive - Bone marrow edema, cortical destruction</option>
              </select>
            )}
          </div>
        </div>
      </div>

      {/* Bone Biopsy */}
      <div className="bg-purple-50 p-4 rounded-lg">
        <h4 className="font-medium text-purple-900 mb-3">Bone Biopsy (Gold Standard)</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={formData.boneBiopsyPerformed}
              onChange={(e) => setFormData({ ...formData, boneBiopsyPerformed: e.target.checked })}
              className="rounded border-gray-300 text-primary-600 h-5 w-5"
            />
            <span className="text-sm font-medium">Bone Biopsy Performed</span>
          </label>
          {formData.boneBiopsyPerformed && (
            <select
              value={formData.boneBiopsyResult ?? ''}
              onChange={(e) => setFormData({ ...formData, boneBiopsyResult: e.target.value })}
              className="border border-gray-300 rounded-lg px-3 py-2"
            >
              <option value="">— not assessed —</option>
              <option value="negative">Negative - No organisms/inflammation</option>
              <option value="positive">Positive - Culture positive or histologic osteomyelitis</option>
            </select>
          )}
        </div>
      </div>

      {/* Laboratory & History */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="font-medium text-gray-900 mb-3">Laboratory & History</h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ESR (mm/hr)</label>
            <input
              type="number"
              value={formData.esr ?? ''}
              onChange={(e) => setFormData({ ...formData, esr: e.target.value === '' ? null : (Number.isFinite(parseFloat(e.target.value)) ? parseFloat(e.target.value) : null) })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            />
            <DfChips field="esr" formData={formData} setFormData={setFormData} />
            {(has(formData.esr) && formData.esr > 70) && <p className="text-xs text-red-600 mt-1">⚠️ Highly suggestive of osteomyelitis</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ulcer Duration (weeks)</label>
            <input
              type="number"
              value={formData.ulcerDuration}
              onChange={(e) => setFormData({ ...formData, ulcerDuration: parseInt(e.target.value) || 0 })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            />
            {formData.ulcerDuration > 6 && <p className="text-xs text-orange-600 mt-1">Chronic ulcer - higher osteomyelitis risk</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Previous Antibiotic Courses</label>
            <input
              type="number"
              value={formData.previousAntibioticCourses}
              onChange={(e) => setFormData({ ...formData, previousAntibioticCourses: parseInt(e.target.value) || 0 })}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
            />
          </div>
        </div>
      </div>

      {/* Osteomyelitis Assessment Result */}
      <div className={`p-4 rounded-lg border-2 ${
        osteo.color === 'red' ? 'bg-red-100 border-red-500' :
        osteo.color === 'orange' ? 'bg-orange-100 border-orange-500' :
        'bg-green-100 border-green-500'
      }`}>
        <div className="flex items-center justify-between">
          <span className="font-medium text-lg">Osteomyelitis Assessment:</span>
          <span className={`text-lg font-bold ${
            osteo.color === 'red' ? 'text-red-700' :
            osteo.color === 'orange' ? 'text-orange-700' :
            'text-green-700'
          }`}>
            {osteo.label}
          </span>
        </div>
        {(osteo.label === 'Confirmed' || osteo.label === 'Probable') && (
          <div className="mt-3 text-sm">
            <p className="font-medium text-red-800">Management Recommendations:</p>
            <ul className="list-disc list-inside text-red-700 mt-1">
              <li>Antibiotics guided by bone culture: 6 weeks if no bone is resected, about 3 weeks after a minor amputation with residual infected bone; IV then oral once stable (IWGDF / IDSA 2023)</li>
              <li>Consider surgical debridement of infected bone</li>
              <li>ID consult for antibiotic selection</li>
              <li>Ray amputation may be required for digital osteomyelitis</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

// Step 8: Results & Recommendations
/** Scores, risk category and recommendations — shown on the Results step and saved with the assessment. */
export function dfResults(formData: any) {
  // Calculate all component scores
  const calculateScores = () => {
    let totalScore = 0;
    const breakdown: { category: string; score: number; maxScore: number }[] = [];

    // Demographics (max ~50)
    let demoScore = 0;
    if (formData.age > 80) demoScore += 20;
    else if (formData.age > 70) demoScore += 15;
    else if (formData.age > 60) demoScore += 10;
    if (formData.smokingStatus === 'current') demoScore += 20;
    else if (formData.smokingStatus === 'former') demoScore += 10;
    if (formData.diabetesDuration > 20) demoScore += 15;
    else if (formData.diabetesDuration > 10) demoScore += 10;
    breakdown.push({ category: 'Demographics & History', score: demoScore, maxScore: 55 });
    totalScore += demoScore;

    // Wagner Grade (max 50)
    const wagnerScores = [0, 5, 10, 20, 30, 50];
    const wagnerScore = has(formData.wagnerGrade) ? wagnerScores[formData.wagnerGrade] || 0 : 0;
    breakdown.push({ category: 'Wagner Grade', score: wagnerScore, maxScore: 50 });
    totalScore += wagnerScore;

    // WIfI (max 45)
    const wifiScore = ((formData.wifiWound ?? 0) + (formData.wifiIschemia ?? 0) + (formData.wifiInfection ?? 0)) * 5;
    breakdown.push({ category: 'WIfI Classification', score: wifiScore, maxScore: 45 });
    totalScore += wifiScore;

    // Comorbidities (max ~80)
    let comorbScore = 0;
    if (formData.dialysis) comorbScore += 15;
    if (formData.congestiveHeartFailure) comorbScore += 10;
    if (formData.coronaryArteryDisease) comorbScore += 8;
    if (formData.peripheralVascularDisease) comorbScore += 10;
    if (formData.previousAmputation) comorbScore += 15;
    if ((has(formData.hba1c) && formData.hba1c > 10)) comorbScore += 15;
    else if ((has(formData.hba1c) && formData.hba1c > 8)) comorbScore += 8;
    breakdown.push({ category: 'Comorbidities', score: comorbScore, maxScore: 80 });
    totalScore += comorbScore;

    // Renal (max 55)
    let renalScore = 0;
    if ((has(formData.egfr) && formData.egfr < 15)) renalScore += 35;
    else if ((has(formData.egfr) && formData.egfr < 30)) renalScore += 25;
    else if ((has(formData.egfr) && formData.egfr < 60)) renalScore += 15;
    if (formData.dialysisDependent) renalScore += 20;
    breakdown.push({ category: 'Renal Status', score: renalScore, maxScore: 55 });
    totalScore += renalScore;

    // Sepsis (max ~70)
    let sepsisScore = 0;
    const sirsCount = [
      (has(formData.temperature) && (formData.temperature > 38 || formData.temperature < 36)),
      (has(formData.heartRate) && formData.heartRate > 90),
      (has(formData.respiratoryRate) && formData.respiratoryRate > 20),
      (has(formData.wbc) && (formData.wbc > 12 || formData.wbc < 4))
    ].filter(Boolean).length;
    sepsisScore += sirsCount * 5;
    if (formData.alteredMentation) sepsisScore += 10;
    if (has(formData.systolicBP) && formData.systolicBP < 100) sepsisScore += 10;
    if (formData.crepitus) sepsisScore += 20;
    if ((has(formData.crp) && formData.crp > 100)) sepsisScore += 15;
    breakdown.push({ category: 'Sepsis Assessment', score: sepsisScore, maxScore: 70 });
    totalScore += sepsisScore;

    // Arterial (max ~60)
    let arterialScore = 0;
    const abi = affectedSideAbi(formData);
    if (!has(abi)) { /* ABI not entered: scores nothing */ }
    else if (abi < 0.4) arterialScore += 40;
    else if (abi < 0.6) arterialScore += 25;
    else if (abi < 0.8) arterialScore += 15;
    if (formData.waveformType === 'absent') arterialScore += 20;
    else if (formData.waveformType === 'monophasic') arterialScore += 10;
    breakdown.push({ category: 'Arterial Assessment', score: arterialScore, maxScore: 60 });
    totalScore += arterialScore;

    // Osteomyelitis (max ~50)
    let osteoScore = 0;
    if (formData.probeToBone) osteoScore += 15;
    if (formData.visibleBone) osteoScore += 20;
    if (formData.xrayFindings === 'definite') osteoScore += 15;
    if (formData.mriFinding === 'positive') osteoScore += 20;
    if (formData.boneBiopsyResult === 'positive') osteoScore += 25;
    breakdown.push({ category: 'Osteomyelitis', score: Math.min(osteoScore, 50), maxScore: 50 });
    totalScore += Math.min(osteoScore, 50);

    return { totalScore, breakdown };
  };

  const { totalScore, breakdown } = calculateScores();

  // Determine risk category and recommendation
  const getRiskCategory = () => {
    if (totalScore < 50) return {
      category: 'Low Risk - Limb Salvage Likely',
      color: 'green',
      probability: 90,
      intervention: 'Conservative Management'
    };
    if (totalScore < 100) return {
      category: 'Moderate Risk - Limb Salvage Possible',
      color: 'yellow',
      probability: 70,
      intervention: 'Wound Care & Debridement'
    };
    if (totalScore < 200) return {
      category: 'High Risk - Consider Amputation',
      color: 'orange',
      probability: 40,
      intervention: has(formData.wagnerGrade) && formData.wagnerGrade >= 4 ? 'Below-Knee Amputation' : 'Ray/Transmetatarsal Amputation'
    };
    return {
      category: 'Critical - Amputation Recommended',
      color: 'red',
      probability: 15,
      intervention: formData.wagnerGrade === 5 ? 'Above-Knee Amputation' : 'Below-Knee Amputation'
    };
  };

  const risk = getRiskCategory();

  // Generate specific recommendations
  const getRecommendations = () => {
    const recs: string[] = [];
    
    // Urgent issues
    if (formData.crepitus) {
      recs.push('🚨 EMERGENCY: Crepitus detected - immediate surgical debridement for suspected necrotizing fasciitis');
    }
    
    const sirsCount = [
      (has(formData.temperature) && (formData.temperature > 38 || formData.temperature < 36)),
      (has(formData.heartRate) && formData.heartRate > 90),
      (has(formData.respiratoryRate) && formData.respiratoryRate > 20),
      (has(formData.wbc) && (formData.wbc > 12 || formData.wbc < 4))
    ].filter(Boolean).length;
    
    if (sirsCount >= 2) {
      recs.push('Systemic sepsis present - initiate broad-spectrum IV antibiotics immediately');
    }

    // Vascular
    const abi = affectedSideAbi(formData);
    if (!has(abi)) {
      // no ABI entered: no vascular recommendation from it
    } else if (abi < 0.5) {
      recs.push('Critical limb ischemia - urgent vascular surgery consultation for revascularization');
    } else if (abi < 0.7) {
      recs.push('Consider vascular assessment for potential revascularization');
    }

    // Osteomyelitis
    if (formData.probeToBone || formData.visibleBone || formData.boneBiopsyResult === 'positive') {
      recs.push('Osteomyelitis likely — bone biopsy for culture; antibiotics 6 weeks without bone resection (about 3 weeks after resection with residual infected bone), IV then oral; consider surgical debridement');
    }

    // Renal
    if (formData.dialysisDependent) {
      recs.push('Coordinate surgical timing with dialysis schedule, monitor volume status');
    }

    // Glycemic control
    if ((has(formData.hba1c) && formData.hba1c > 9)) {
      recs.push('Optimize glycemic control - endocrinology consultation recommended');
    }

    // Wagner-specific
    if (has(formData.wagnerGrade) && formData.wagnerGrade >= 3) {
      recs.push('Deep infection/gangrene - surgical debridement required');
    }

    // General
    recs.push('Implement total contact casting or offloading device');
    recs.push('Weekly wound assessment with standardized photography');
    recs.push('Nutritional optimization: protein 1.5g/kg/day, vitamin C, zinc');
    recs.push('Absolute smoking cessation if applicable');

    return recs;
  };

  const recommendations = getRecommendations();

  return { totalScore, breakdown, risk, recommendations };
}

const RISK_BY_COLOUR: Record<string, RiskCategory> = {
  green: 'low_risk_limb_salvage_likely', yellow: 'moderate_risk_limb_salvage_possible',
  orange: 'high_risk_consider_amputation', red: 'critical_amputation_recommended',
};
const INTERVENTION_KEY: Record<string, RecommendedIntervention> = {
  'Conservative Management': 'conservative_management', 'Wound Care & Debridement': 'wound_care_debridement',
  'Ray/Transmetatarsal Amputation': 'ray_amputation', 'Below-Knee Amputation': 'below_knee_amputation', 'Above-Knee Amputation': 'above_knee_amputation',
};

/**
 * The saved assessment: each section as entered (a blank result stays null —
 * "not provided", never a made-up normal), the scores and recommendations the
 * Results step showed, and the whole form with any requested tests.
 */
export function buildDfAssessment(formData: any, patientId: string, assessedBy: string): DiabeticFootAssessment {
  const r = dfResults(formData);
  const part = (name: string) => r.breakdown.find(b => b.category === name)?.score ?? 0;
  const f = formData;
  const abi = affectedSideAbi(f);
  const now = new Date();
  return {
    id: '' as any, patientId, assessmentDate: now, assessedBy,
    demographics: { age: f.age, gender: f.gender, diabetesType: f.diabetesType, diabetesDuration: f.diabetesDuration, smokingStatus: f.smokingStatus, ambulatoryStatus: f.ambulatoryStatus, hasDiabetes: f.hasDiabetes } as any,
    wagnerGrade: { grade: f.wagnerGrade } as any,
    texasClassification: { grade: f.texasGrade, stage: f.texasStage } as any,
    wifiClassification: { wound: f.wifiWound, ischemia: f.wifiIschemia, footInfection: f.wifiInfection, score: (f.wifiWound || 0) + (f.wifiIschemia || 0) + (f.wifiInfection || 0) } as any,
    sinbadScore: undefined as any,
    comorbidities: {
      hypertension: f.hypertension, coronaryArteryDisease: f.coronaryArteryDisease, congestiveHeartFailure: f.congestiveHeartFailure,
      cerebrovascularDisease: f.cerebrovascularDisease, peripheralVascularDisease: f.peripheralVascularDisease, chronicKidneyDisease: f.chronicKidneyDisease,
      dialysis: f.dialysis, retinopathy: f.retinopathy, neuropathy: f.neuropathy, previousAmputation: f.previousAmputation, immunosuppression: f.immunosuppression,
      malnutrition: f.malnutrition, obesity: f.obesity, anemia: f.anemia, malignancy: f.malignancy,
      hba1c: f.hba1c, recentBloodSugarControl: f.bloodSugarControl, score: part('Comorbidities'),
    } as any,
    renalStatus: { creatinine: f.creatinine, bun: f.bun, egfr: f.egfr, dialysisDependent: f.dialysisDependent, dialysisType: f.dialysisType, dialysisVintage: f.dialysisVintage, score: part('Renal Status') } as any,
    sepsisAssessment: {
      temperature: f.temperature, heartRate: f.heartRate, respiratoryRate: f.respiratoryRate, wbc: f.wbc, alteredMentation: f.alteredMentation, systolicBP: f.systolicBP,
      crp: f.crp, procalcitonin: f.procalcitonin, lactate: f.lactate, fever: f.fever, chills: f.chills, localCellulitis: f.localCellulitis, lymphangitis: f.lymphangitis,
      purulentDischarge: f.purulentDischarge, crepitus: f.crepitus, foulSmell: f.foulSmell, score: part('Sepsis Assessment'),
    } as any,
    arterialDoppler: {
      abiRight: f.abiRight, abiLeft: f.abiLeft, affectedSideABI: abi, toePressure: f.toePressure, waveformType: f.waveformType, dorsalisPedis: f.dorsalisPedis,
      posteriorTibial: f.posteriorTibial, peroneal: f.peroneal, stenosisPresent: f.stenosisPresent, stenosisLocation: f.stenosisLocation, stenosisSeverity: f.stenosisSeverity,
      vesselCalcification: f.vesselCalcification, incompressibleVessels: f.incompressibleVessels, score: part('Arterial Assessment'),
    } as any,
    venousDoppler: { dvtPresent: f.dvtPresent, chronicVenousInsufficiency: f.chronicVenousInsufficiency, venousReflux: f.venousReflux, edemaGrade: f.edemaGrade } as any,
    osteomyelitis: {
      probeToBone: f.probeToBone, visibleBone: f.visibleBone, sausageToe: f.sausageToe, xrayFindings: f.xrayFindings || null, mriPerformed: f.mriPerformed,
      mriFinding: f.mriPerformed ? f.mriFinding : null, boneBiopsyPerformed: f.boneBiopsyPerformed, boneBiopsyResult: f.boneBiopsyPerformed ? f.boneBiopsyResult : null,
      esr: f.esr, crp: f.crp, ulcerDuration: f.ulcerDuration, previousAntibioticCourses: f.previousAntibioticCourses, score: part('Osteomyelitis'),
    } as any,
    totalScore: r.totalScore,
    riskCategory: RISK_BY_COLOUR[r.risk.color] || 'moderate_risk_limb_salvage_possible',
    limbSalvageProbability: r.risk.probability,
    recommendedIntervention: INTERVENTION_KEY[r.risk.intervention] || 'wound_care_debridement',
    detailedRecommendations: r.recommendations,
    monitoringPlan: {
      followUpFrequency: r.totalScore >= 200 ? 'Daily until stable' : r.totalScore >= 100 ? 'Every 2-3 days' : r.totalScore >= 50 ? 'Weekly' : 'Bi-weekly',
      requiredTests: dfRequestItems(f).map(i => i.test), woundCareProtocol: [], offloadingRecommendations: [], nutritionalSupport: [], glycemicControl: [], rehabilitationPlan: [],
      vasculaConsult: has(abi) && abi < 0.7, infectedDiseaseConsult: !!(f.probeToBone || f.crepitus), nephologyConsult: !!f.dialysisDependent,
    },
    status: 'completed',
    notes: undefined,
    createdAt: now, updatedAt: now,
    assessmentData: {
      form: f, scores: r.breakdown, totalScore: r.totalScore, risk: r.risk,
      notProvided: dfMissingResults(f).map(m => m.label),
    },
  } as DiabeticFootAssessment;
}

const Step8Results: React.FC<{ formData: any; selectedPatient: any }> = ({ formData, selectedPatient }) => {
  const [consentFile, setConsentFile] = useState<File | null>(null);
  const [consentPreview, setConsentPreview] = useState<string | null>(null);
  const [consentUploaded, setConsentUploaded] = useState(false);
  const [generatingLab, setGeneratingLab] = useState(false);
  const [generatingCounselling, setGeneratingCounselling] = useState(false);
  const consentInputRef = useRef<HTMLInputElement>(null);

  const { totalScore, breakdown, risk, recommendations } = dfResults(formData);

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Assessment Results & Recommendations</h3>
      
      {/* Total Score */}
      <div className={`p-6 rounded-lg border-2 ${
        risk.color === 'red' ? 'bg-red-50 border-red-500' :
        risk.color === 'orange' ? 'bg-orange-50 border-orange-500' :
        risk.color === 'yellow' ? 'bg-yellow-50 border-yellow-500' :
        'bg-green-50 border-green-500'
      }`}>
        <div className="text-center">
          <p className="text-sm text-gray-600 mb-1">Total Limb Salvage Score</p>
          <p className="text-5xl font-bold mb-2">{totalScore}</p>
          <p className={`text-xl font-semibold ${
            risk.color === 'red' ? 'text-red-700' :
            risk.color === 'orange' ? 'text-orange-700' :
            risk.color === 'yellow' ? 'text-yellow-700' :
            'text-green-700'
          }`}>
            {risk.category}
          </p>
          <p className="text-lg mt-2">
            Limb Salvage Probability: <span className="font-bold">{risk.probability}%</span>
          </p>
        </div>
      </div>

      {/* Recommended Intervention */}
      <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">Recommended Intervention</h4>
        <p className="text-lg sm:text-2xl font-bold text-blue-800">{risk.intervention}</p>
      </div>

      {/* Score Breakdown */}
      <div className="bg-gray-50 p-4 rounded-lg">
        <h4 className="font-medium text-gray-900 mb-3">Score Breakdown</h4>
        <div className="space-y-2">
          {breakdown.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <span className="text-sm">{item.category}</span>
              <div className="flex items-center space-x-2">
                <div className="w-32 bg-gray-200 rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      item.score / item.maxScore > 0.7 ? 'bg-red-500' :
                      item.score / item.maxScore > 0.4 ? 'bg-orange-500' :
                      'bg-green-500'
                    }`}
                    style={{ width: `${(item.score / item.maxScore) * 100}%` }}
                  />
                </div>
                <span className="text-sm font-medium w-16 text-right">
                  {item.score}/{item.maxScore}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detailed Recommendations */}
      <div className="bg-white border border-gray-200 p-4 rounded-lg">
        <h4 className="font-medium text-gray-900 mb-3">Detailed Recommendations</h4>
        <ul className="space-y-2">
          {recommendations.map((rec, idx) => (
            <li key={idx} className={`flex items-start ${
              rec.startsWith('🚨') ? 'text-red-800 font-bold' : 'text-gray-700'
            }`}>
              <span className="mr-2">•</span>
              <span>{rec}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Monitoring Plan */}
      <div className="bg-purple-50 border border-purple-200 p-4 rounded-lg">
        <h4 className="font-medium text-purple-900 mb-3">Monitoring Plan</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="font-medium">Follow-up Frequency:</p>
            <p>{totalScore >= 200 ? 'Daily until stable' : 
               totalScore >= 100 ? 'Every 2-3 days' : 
               totalScore >= 50 ? 'Weekly' : 'Bi-weekly'}</p>
          </div>
          <div>
            <p className="font-medium">Consults Required:</p>
            <ul className="list-disc list-inside">
              {has(affectedSideAbi(formData)) && (affectedSideAbi(formData)) < 0.7 && <li>Vascular Surgery</li>}
              {(formData.probeToBone || formData.crepitus) && <li>Infectious Disease</li>}
              {formData.dialysisDependent && <li>Nephrology</li>}
              {(has(formData.hba1c) && formData.hba1c > 9) && <li>Endocrinology</li>}
            </ul>
          </div>
        </div>
      </div>

      {/* ========== ACTION BUTTONS ========== */}
      <div className="border-t-2 border-gray-300 pt-6 mt-6">
        <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <ClipboardList className="w-5 h-5 text-primary-600" />
          Clinical Actions
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Button 1: Generate Lab & Imaging Requests */}
          <button
            onClick={() => generateLabAndImagingPDF(formData, selectedPatient, risk, totalScore, setGeneratingLab)}
            disabled={generatingLab}
            className="flex items-center gap-3 p-4 bg-cyan-50 border-2 border-cyan-300 rounded-xl hover:bg-cyan-100 hover:border-cyan-500 transition-all disabled:opacity-50"
          >
            <div className="p-3 bg-cyan-100 rounded-lg">
              <TestTube className="w-6 h-6 text-cyan-700" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-cyan-900">{generatingLab ? 'Generating...' : 'Generate Lab & Imaging Requests'}</p>
              <p className="text-xs text-cyan-700 mt-0.5">Comprehensive lab panel + imaging for full assessment workup</p>
            </div>
            <Download className="w-5 h-5 text-cyan-600 ml-auto" />
          </button>

          {/* Button 2: Generate Patient Counselling & Consent */}
          <button
            onClick={() => generateCounsellingAndConsentPDF(formData, selectedPatient, risk, totalScore, recommendations, breakdown, setGeneratingCounselling)}
            disabled={generatingCounselling}
            className="flex items-center gap-3 p-4 bg-amber-50 border-2 border-amber-300 rounded-xl hover:bg-amber-100 hover:border-amber-500 transition-all disabled:opacity-50"
          >
            <div className="p-3 bg-amber-100 rounded-lg">
              <MessageSquare className="w-6 h-6 text-amber-700" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-amber-900">{generatingCounselling ? 'Generating...' : 'Patient Counselling & Consent'}</p>
              <p className="text-xs text-amber-700 mt-0.5">Explanatory counselling + informed consent form for signature</p>
            </div>
            <Download className="w-5 h-5 text-amber-600 ml-auto" />
          </button>
        </div>
      </div>

      {/* ========== UPLOAD SIGNED CONSENT ========== */}
      <div className="border-t border-gray-200 pt-6 mt-4">
        <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <FileCheck className="w-5 h-5 text-green-600" />
          Signed Consent Upload
        </h4>
        <p className="text-sm text-gray-600 mb-4">
          Upload the patient's signed consent form (photo or scanned PDF). This will be attached to the assessment record.
        </p>

        <input
          ref={consentInputRef}
          type="file"
          accept="image/*,application/pdf,.pdf"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) {
              setConsentFile(file);
              setConsentUploaded(true);
              // Generate preview
              if (file.type.startsWith('image/')) {
                const reader = new FileReader();
                reader.onload = (ev) => setConsentPreview(ev.target?.result as string);
                reader.readAsDataURL(file);
              } else {
                setConsentPreview(null);
              }
            }
          }}
        />

        {!consentUploaded ? (
          <div className="flex flex-col items-center gap-3">
            <button
              onClick={() => consentInputRef.current?.click()}
              className="flex items-center gap-3 px-6 py-4 bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl hover:bg-gray-100 hover:border-primary-400 transition-all w-full justify-center"
            >
              <Upload className="w-6 h-6 text-gray-500" />
              <div className="text-left">
                <p className="font-medium text-gray-700">Click to upload signed consent</p>
                <p className="text-xs text-gray-500">Accepts images (JPG, PNG) or PDF files</p>
              </div>
            </button>
            {/* Also allow camera capture on mobile */}
            <button
              onClick={() => {
                const input = document.createElement('input');
                input.type = 'file';
                input.accept = 'image/*';
                input.capture = 'environment';
                input.onchange = (e) => {
                  const file = (e.target as HTMLInputElement).files?.[0];
                  if (file) {
                    setConsentFile(file);
                    setConsentUploaded(true);
                    const reader = new FileReader();
                    reader.onload = (ev) => setConsentPreview(ev.target?.result as string);
                    reader.readAsDataURL(file);
                  }
                };
                input.click();
              }}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-primary-50 border border-primary-200 rounded-lg hover:bg-primary-100 transition-all"
            >
              <CameraIcon className="w-4 h-4 text-primary-600" />
              <span className="text-primary-700 font-medium">Take Photo of Signed Consent</span>
            </button>
          </div>
        ) : (
          <div className="bg-green-50 border border-green-200 rounded-xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <div>
                <p className="font-semibold text-green-900">Signed Consent Uploaded</p>
                <p className="text-sm text-green-700">{consentFile?.name} ({(consentFile?.size ? (consentFile.size / 1024).toFixed(1) : '?')} KB)</p>
              </div>
              <button
                onClick={() => {
                  setConsentFile(null);
                  setConsentPreview(null);
                  setConsentUploaded(false);
                  if (consentInputRef.current) consentInputRef.current.value = '';
                }}
                className="ml-auto text-red-500 hover:text-red-700 text-sm font-medium"
              >
                Remove
              </button>
            </div>
            {consentPreview && (
              <div className="mt-2 border border-green-200 rounded-lg overflow-hidden">
                <img src={consentPreview} alt="Signed consent" className="max-h-64 w-full object-contain bg-white" />
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// ==================== PDF GENERATORS ====================

/**
 * Generates lab & imaging request PDF matching EXACTLY the assessment form sections.
 * Only includes the tests required to complete each assessment tab.
 */
async function generateLabAndImagingPDF(
  formData: any,
  patient: any,
  risk: { category: string; color: string; probability: number; intervention: string },
  totalScore: number,
  setLoading: (v: boolean) => void
) {
  setLoading(true);
  try {
    const { jsPDF } = await import('jspdf');
    const doc = sanitizePdfDocument(new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' }));
    const pw = doc.internal.pageSize.getWidth();
    const margin = 14;
    let y = 12;

    // ---- Header ----
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('UNIVERSITY OF NIGERIA TEACHING HOSPITAL', pw / 2, y, { align: 'center' });
    y += 4;
    doc.text('Burns, Plastic & Reconstructive Surgery UNIT, Department of Surgery', pw / 2, y, { align: 'center' });
    y += 7;

    doc.setFontSize(13);
    doc.setFont('helvetica', 'bold');
    doc.text('DIABETIC FOOT - LIMB SALVAGE ASSESSMENT', pw / 2, y, { align: 'center' });
    y += 5;
    doc.setFontSize(11);
    doc.setTextColor(14, 159, 110);
    doc.text('LABORATORY & IMAGING REQUEST FORM', pw / 2, y, { align: 'center' });
    doc.setTextColor(0, 0, 0);
    y += 4;
    doc.setFontSize(8);
    doc.setFont('helvetica', 'italic');
    doc.text('(Tests required to complete the Limb Salvage Assessment)', pw / 2, y, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    y += 7;

    // ---- Patient Info ----
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.setFillColor(240, 240, 240);
    doc.rect(margin, y - 2, pw - 2 * margin, 20, 'F');
    doc.text('PATIENT INFORMATION', margin + 2, y + 2);
    y += 6;
    doc.setFont('helvetica', 'normal');
    const pName = patient ? (patient.full_name || `${patient.first_name} ${patient.last_name}`) : '________________________________';
    const pHosp = patient?.hospital_number || '________________';
    const pDOB = patient?.date_of_birth ? new Date(patient.date_of_birth).toLocaleDateString('en-GB') : '__________';
    const pGender = patient?.gender || '________';
    const nowDate = new Date().toLocaleDateString('en-GB');
    const nowTime = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

    doc.text(`Patient: ${pName}`, margin + 2, y + 2);
    doc.text(`Hospital No: ${pHosp}`, pw - margin - 48, y + 2);
    y += 5;
    doc.text(`DOB: ${pDOB}    Gender: ${pGender}`, margin + 2, y + 2);
    doc.text(`Date: ${nowDate}   Time: ${nowTime}`, pw - margin - 50, y + 2);
    y += 10;

    // ---- Helper: Section table ----
    const drawSection = (
      sectionLabel: string, 
      assessmentStep: string,
      headerColor: [number, number, number], 
      tests: { test: string; sample: string; urgency: string; forField: string }[]
    ) => {
      const neededH = tests.length * 7 + 20;
      if (y + neededH > 280) { doc.addPage(); y = 15; }

      // Section header
      doc.setFont('helvetica', 'bold');
      doc.setFillColor(...headerColor);
      doc.rect(margin, y, pw - 2 * margin, 8, 'F');
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(9);
      doc.text(sectionLabel, margin + 3, y + 5.5);
      doc.setFontSize(7);
      doc.text(`Assessment Step: ${assessmentStep}`, pw - margin - 55, y + 5.5);
      doc.setTextColor(0, 0, 0);
      y += 10;

      // Column headers
      doc.setFontSize(7.5);
      doc.setFont('helvetica', 'bold');
      doc.setFillColor(230, 230, 230);
      doc.rect(margin, y - 2, pw - 2 * margin, 6, 'F');
      doc.text('TEST', margin + 2, y + 2);
      doc.text('SAMPLE TYPE', margin + 75, y + 2);
      doc.text('URGENCY', margin + 113, y + 2);
      doc.text('FOR FIELD', margin + 140, y + 2);
      // Tick column
      doc.text('\u2713', pw - margin - 4, y + 2);
      y += 6;

      doc.setFont('helvetica', 'normal');
      tests.forEach((t, i) => {
        if (y > 275) { doc.addPage(); y = 15; }
        if (i % 2 === 0) {
          doc.setFillColor(248, 248, 248);
          doc.rect(margin, y - 1.5, pw - 2 * margin, 7, 'F');
        }
        doc.setFontSize(7.5);
        doc.text(t.test, margin + 2, y + 3);
        doc.setFontSize(7);
        doc.text(t.sample, margin + 75, y + 3);
        // Urgency coloring
        if (t.urgency === 'STAT') { 
          doc.setTextColor(220, 38, 38); 
          doc.setFont('helvetica', 'bold'); 
        } else if (t.urgency === 'Urgent') {
          doc.setTextColor(180, 100, 0);
        }
        doc.text(t.urgency, margin + 113, y + 3);
        doc.setTextColor(0, 0, 0);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(6.5);
        doc.setFont('helvetica', 'italic');
        doc.text(t.forField, margin + 140, y + 3, { maxWidth: pw - margin - 148 });
        doc.setFont('helvetica', 'normal');
        // Checkbox
        doc.rect(pw - margin - 6, y - 0.5, 5, 5);
        y += 7;
      });
      y += 4;
    };

    // ============================================================
    // SECTION A: COMORBIDITIES (Step 3)
    // Fields: hba1c, bloodSugarControl, anemia, malnutrition
    // ============================================================
    drawSection(
      'A. COMORBIDITIES PANEL', 'Step 3 — Comorbidities',
      [14, 159, 110],
      [
        { test: 'HbA1c (Glycated Haemoglobin)', sample: 'EDTA (Purple)', urgency: 'Urgent', forField: 'HbA1c field' },
        { test: 'Fasting Blood Glucose', sample: 'Fluoride (Grey)', urgency: 'Urgent', forField: 'Blood sugar control' },
        { test: 'Random Blood Glucose', sample: 'Fluoride (Grey)', urgency: 'STAT', forField: 'Blood sugar control' },
        { test: 'Full Blood Count (Hb, WBC)', sample: 'EDTA (Purple)', urgency: 'Urgent', forField: 'Anaemia assessment' },
        { test: 'Serum Albumin', sample: 'Serum (Gold)', urgency: 'Urgent', forField: 'Malnutrition status' },
      ]
    );

    // ============================================================
    // SECTION B: RENAL STATUS (Step 4)
    // Fields: creatinine, bun, egfr, dialysisDependent
    // ============================================================
    drawSection(
      'B. RENAL FUNCTION PANEL', 'Step 4 — Renal Status',
      [59, 130, 246],
      [
        { test: 'Serum Creatinine', sample: 'Serum (Gold)', urgency: 'STAT', forField: 'Creatinine field' },
        { test: 'Blood Urea Nitrogen (BUN)', sample: 'Serum (Gold)', urgency: 'STAT', forField: 'BUN field' },
        { test: 'Electrolytes (Na+, K+, Cl-, HCO3-)', sample: 'Serum (Gold)', urgency: 'Urgent', forField: 'eGFR calculation' },
      ]
    );

    // ============================================================
    // SECTION C: SEPSIS ASSESSMENT (Step 5)
    // Fields: wbc, crp, procalcitonin, lactate
    // (temperature, HR, RR, BP are clinical readings, not lab)
    // ============================================================
    drawSection(
      'C. SEPSIS & INFECTION MARKERS', 'Step 5 — Sepsis Assessment',
      [220, 38, 38],
      [
        { test: 'Full Blood Count + Differential (WBC)', sample: 'EDTA (Purple)', urgency: 'STAT', forField: 'WBC field' },
        { test: 'C-Reactive Protein (CRP)', sample: 'Serum (Gold)', urgency: 'STAT', forField: 'CRP field' },
        { test: 'Procalcitonin', sample: 'Serum (Gold)', urgency: 'STAT', forField: 'Procalcitonin field' },
        { test: 'Blood Lactate', sample: 'Fluoride (Grey)', urgency: 'STAT', forField: 'Lactate field' },
        { test: 'Wound Swab M/C/S', sample: 'Swab (Charcoal)', urgency: 'STAT', forField: 'Infection organism ID' },
        { test: 'Blood Culture x 2 sets', sample: 'Culture Bottles', urgency: 'STAT', forField: 'Sepsis organism ID' },
      ]
    );

    // ============================================================
    // SECTION D: VASCULAR ASSESSMENT (Step 6)
    // Fields: abiRight, abiLeft, toePressure, waveformType,
    //   dorsalisPedis, posteriorTibial, peroneal, stenosisPresent,
    //   stenosisLocation, stenosisSeverity, vesselCalcification,
    //   incompressibleVessels, dvtPresent, chronicVenousInsufficiency,
    //   venousReflux, edemaGrade
    // ============================================================
    drawSection(
      'D. VASCULAR STUDIES — ARTERIAL', 'Step 6 — Vascular (Arterial)',
      [139, 69, 19],
      [
        { test: 'Arterial Doppler Ultrasound (Bilateral LL)', sample: 'Patient', urgency: 'STAT', forField: 'ABI, waveform, vessel status, stenosis' },
        { test: 'Toe Pressures / Toe-Brachial Index', sample: 'Patient', urgency: 'Urgent', forField: 'Toe pressure field' },
        { test: 'CT Angiography (Lower Limb)', sample: 'Patient + IV Contrast', urgency: 'Urgent', forField: 'Stenosis location & severity' },
        { test: 'Transcutaneous Oxygen (TcPO2)', sample: 'Patient', urgency: 'Urgent', forField: 'Tissue perfusion assessment' },
      ]
    );

    drawSection(
      'E. VASCULAR STUDIES — VENOUS', 'Step 6 — Vascular (Venous)',
      [107, 33, 168],
      [
        { test: 'Venous Doppler Ultrasound (Affected Limb)', sample: 'Patient', urgency: 'Urgent', forField: 'DVT, CVI, venous reflux' },
      ]
    );

    // ============================================================
    // SECTION F: OSTEOMYELITIS ASSESSMENT (Step 7)
    // Fields: xrayFindings, mriFinding, boneBiopsyResult, esr
    // (probeToBone, visibleBone, sausageToe are clinical exam)
    // ============================================================
    drawSection(
      'F. OSTEOMYELITIS WORKUP', 'Step 7 — Osteomyelitis',
      [161, 98, 7],
      [
        { test: 'ESR (Erythrocyte Sedimentation Rate)', sample: 'EDTA (Purple)', urgency: 'Urgent', forField: 'ESR field' },
        { test: 'X-ray Foot AP / Lateral / Oblique', sample: 'Patient', urgency: 'STAT', forField: 'X-ray findings field' },
        { test: 'MRI Foot with Contrast (Gadolinium)', sample: 'Patient + IV Contrast', urgency: 'Urgent', forField: 'MRI finding field' },
        { test: 'Bone Biopsy + Culture (if indicated)', sample: 'Bone tissue (sterile)', urgency: 'Urgent', forField: 'Bone biopsy result field' },
      ]
    );

    // ============================================================
    // Specimen Notes + Doctor Signature
    // ============================================================
    if (y > 240) { doc.addPage(); y = 15; }
    y += 3;
    doc.setFillColor(255, 255, 230);
    doc.rect(margin, y - 2, pw - 2 * margin, 32, 'F');
    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text('SPECIMEN COLLECTION NOTES:', margin + 2, y + 2);
    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.text('1. Collect blood cultures BEFORE starting/changing antibiotics', margin + 2, y + 1); y += 4;
    doc.text('2. Label ALL specimens with patient name, hospital number, date & time of collection', margin + 2, y + 1); y += 4;
    doc.text('3. CT Angiography: check eGFR > 30 before IV contrast; pre-hydrate if borderline', margin + 2, y + 1); y += 4;
    doc.text('4. MRI: screen for metallic implants; gadolinium contraindicated if eGFR < 30 (NSF risk)', margin + 2, y + 1); y += 4;
    doc.text('5. Deep tissue/bone biopsy preferred over surface swab for accurate organism identification', margin + 2, y + 1); y += 4;
    doc.text('6. Dialysis patients: coordinate contrast studies with dialysis schedule', margin + 2, y + 1);
    y += 10;

    // Requesting Doctor
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text('REQUESTING DOCTOR', margin, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.text('Name: ______________________________________', margin, y);
    doc.text('Signature: ______________________________', pw / 2 + 5, y);
    y += 6;
    doc.text('Designation: ________________________________', margin, y);
    doc.text('Bleep/Phone: ____________________________', pw / 2 + 5, y);
    y += 6;
    doc.text(`Date: ${nowDate}`, margin, y);
    doc.text(`Time: ${nowTime}`, pw / 2 + 5, y);

    // Save
    const filename = `DiabeticFoot_LabRequest_${patient?.hospital_number || 'Form'}_${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(filename);
  } catch (err) {
    console.error('Error generating lab/imaging PDF:', err);
    alert('Failed to generate PDF. Please try again.');
  }
  setLoading(false);
}

/**
 * Generates patient counselling document + informed consent form
 * with detailed explanations based on assessment results.
 */
async function generateCounsellingAndConsentPDF(
  formData: any,
  patient: any,
  risk: { category: string; color: string; probability: number; intervention: string },
  totalScore: number,
  recommendations: string[],
  breakdown: { category: string; score: number; maxScore: number }[],
  setLoading: (v: boolean) => void
) {
  setLoading(true);
  try {
    const { jsPDF } = await import('jspdf');
    const doc = sanitizePdfDocument(new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' }));
    const pw = doc.internal.pageSize.getWidth();
    const margin = 15;
    let y = 12;

    const pName = patient ? (patient.full_name || `${patient.first_name} ${patient.last_name}`) : '____________________________';
    const pHosp = patient?.hospital_number || '________________';
    const nowDate = new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

    // Helper: wrapped text with auto page break
    const addWrapped = (text: string, x: number, maxW: number, fontSize: number = 9, fontStyle: string = 'normal') => {
      doc.setFontSize(fontSize);
      doc.setFont('helvetica', fontStyle);
      const lines = doc.splitTextToSize(text, maxW);
      lines.forEach((line: string) => {
        if (y > 275) { doc.addPage(); y = 15; }
        doc.text(line, x, y);
        y += fontSize * 0.45;
      });
    };

    // =================== PAGE 1: PATIENT COUNSELLING ===================
    doc.setFontSize(9);
    doc.text('UNIVERSITY OF NIGERIA TEACHING HOSPITAL', pw / 2, y, { align: 'center' });
    y += 4;
    doc.text('Burns, Plastic & Reconstructive Surgery UNIT', pw / 2, y, { align: 'center' });
    y += 7;

    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('PATIENT COUNSELLING DOCUMENT', pw / 2, y, { align: 'center' });
    y += 5;
    doc.setFontSize(10);
    doc.setTextColor(14, 159, 110);
    doc.text('Diabetic Foot — Limb Salvage Assessment', pw / 2, y, { align: 'center' });
    doc.setTextColor(0, 0, 0);
    y += 8;

    // Patient info box
    doc.setFillColor(245, 245, 245);
    doc.rect(margin, y, pw - 2 * margin, 14, 'F');
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(`Patient: ${pName}`, margin + 3, y + 5);
    doc.text(`Hospital No: ${pHosp}`, pw - margin - 45, y + 5);
    doc.text(`Date: ${nowDate}`, margin + 3, y + 11);
    doc.text(`Assessment Score: ${totalScore}`, pw - margin - 45, y + 11);
    y += 18;

    // Greeting / Introduction
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('Dear Patient,', margin, y);
    y += 6;

    addWrapped(
      'We have completed a comprehensive assessment of your diabetic foot condition. This document is intended to explain your results in clear language, describe the treatment options available, and help you make an informed decision about your care. Please read carefully and feel free to ask your medical team any questions.',
      margin, pw - 2 * margin, 9.5
    );
    y += 4;

    // Understanding Your Condition
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    if (y > 270) { doc.addPage(); y = 15; }
    doc.text('1. UNDERSTANDING YOUR CONDITION', margin, y);
    y += 6;

    addWrapped(
      'Diabetes can damage the blood vessels and nerves in your feet over time. When this happens, you may not feel injuries, and your feet may not get enough blood flow to heal properly. This is what we call "diabetic foot disease." If not managed correctly, it can lead to infections, tissue death (gangrene), and in severe cases, the need for amputation (surgical removal of part of the leg).',
      margin, pw - 2 * margin, 9
    );
    y += 3;

    // Wagner grade explanation
    const wagnerExplanations: Record<number, string> = {
      0: 'Your foot shows early warning signs (bony changes or a healed ulcer) but no open wound currently. This is the earliest stage, and with proper care, we can prevent progression.',
      1: 'You have a superficial (surface-level) ulcer on your foot. The wound does not go deep into the tissue. With proper wound care and offloading, this has an excellent chance of healing.',
      2: 'Your foot ulcer extends deeper, possibly reaching tendons or bone. This requires more aggressive wound care and close monitoring for infection.',
      3: 'Your foot has a deep infection (abscess) or signs that the infection has reached the bone (osteomyelitis). This is serious and usually requires surgery to clean the infection and prolonged antibiotics.',
      4: 'Part of your foot (toes or forefoot) has developed gangrene — the tissue has died due to poor blood supply. The dead tissue will need to be surgically removed. The goal is to save as much of your foot as possible.',
      5: 'The gangrene has spread extensively across your foot. This is the most severe stage and carries a significant risk. A more extensive amputation may be necessary to save your life and prevent the infection from spreading.',
    };

    addWrapped(
      has(formData.wagnerGrade) ? `Your Wound Grade: Wagner Grade ${formData.wagnerGrade} — ${wagnerExplanations[formData.wagnerGrade] || 'Assessment recorded.'}` : 'Your wound grade was not recorded at this assessment.',
      margin, pw - 2 * margin, 9
    );
    y += 4;

    // Assessment Results
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    if (y > 270) { doc.addPage(); y = 15; }
    doc.text('2. YOUR ASSESSMENT RESULTS', margin, y);
    y += 6;

    addWrapped(
      `Your overall Limb Salvage Score is ${totalScore} out of a maximum possible score. Based on this score, your assessment falls into the category: "${risk.category}". This means there is approximately a ${risk.probability}% chance that your limb can be saved with appropriate treatment.`,
      margin, pw - 2 * margin, 9
    );
    y += 3;

    // Score breakdown in simple terms
    addWrapped('Here is a summary of what contributed to your score:', margin, pw - 2 * margin, 9, 'bold');
    y += 2;
    breakdown.forEach(b => {
      const pct = b.maxScore > 0 ? Math.round((b.score / b.maxScore) * 100) : 0;
      const severity = pct > 70 ? '(Significant concern)' : pct > 40 ? '(Moderate concern)' : '(Within acceptable range)';
      addWrapped(`• ${b.category}: ${b.score}/${b.maxScore} ${severity}`, margin + 3, pw - 2 * margin - 3, 8.5);
    });
    y += 4;

    // Recommended Approach
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    if (y > 270) { doc.addPage(); y = 15; }
    doc.text('3. RECOMMENDED TREATMENT APPROACH', margin, y);
    y += 6;

    const interventionExplanations: Record<string, string> = {
      'Conservative Management': 'Based on your assessment, we recommend conservative (non-surgical) management. This involves specialised wound dressings, offloading devices (special shoes or casts to take pressure off the wound), optimising your blood sugar control, nutritional support, and close monitoring. Most patients in your risk category respond well to this approach, and the wound heals with time and proper care.',
      'Wound Care & Debridement': 'We recommend wound care combined with surgical debridement. Debridement means removing dead, damaged, or infected tissue from the wound to help it heal. This is done under anaesthesia and helps create a clean wound bed. After the procedure, you will need ongoing wound dressings and may need antibiotics. The goal is to promote healing and prevent the need for amputation.',
      'Ray/Transmetatarsal Amputation': 'Based on your assessment, we recommend a limited amputation — either a "ray amputation" (removing one or more toes along with part of the connecting bone) or a "transmetatarsal amputation" (removing the front part of the foot while preserving the heel). These procedures save most of your foot and allow you to walk with special footwear. The decision on the exact level will be made during surgery based on the extent of viable tissue.',
      'Below-Knee Amputation': 'Due to the severity of your condition, we recommend a below-knee amputation (BKA). This means removing the leg below the knee joint. While this is a significant procedure, it is the safest option to control infection, relieve pain, and preserve your life. Modern prosthetics (artificial legs) allow many patients to walk and live independently after this surgery. Rehabilitation will be an important part of your recovery.',
      'Above-Knee Amputation': 'Due to the extensive involvement, we recommend an above-knee amputation (AKA). This is the most extensive option but is necessary when the disease or infection has spread beyond what a below-knee procedure can manage. Your safety and survival are our primary concern. We will provide comprehensive rehabilitation support and prosthetic fitting after recovery.',
    };

    addWrapped(
      `Our recommended intervention: ${risk.intervention}`,
      margin, pw - 2 * margin, 10, 'bold'
    );
    y += 3;
    addWrapped(
      interventionExplanations[risk.intervention] || `Based on your specific clinical picture, we recommend: ${risk.intervention}. Your medical team will discuss the details of this approach with you.`,
      margin, pw - 2 * margin, 9
    );
    y += 4;

    // Specific clinical recommendations
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    if (y > 270) { doc.addPage(); y = 15; }
    doc.text('4. ADDITIONAL CLINICAL RECOMMENDATIONS', margin, y);
    y += 6;

    recommendations.forEach(rec => {
      const cleanRec = rec.replace('🚨 ', '').replace('🚨', '');
      addWrapped(`• ${cleanRec}`, margin + 3, pw - 2 * margin - 3, 8.5);
    });
    y += 4;

    // Risks and Benefits
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    if (y > 270) { doc.addPage(); y = 15; }
    doc.text('5. RISKS & BENEFITS', margin, y);
    y += 6;

    addWrapped(
      'Benefits of the recommended treatment: Control of infection, pain relief, removal of dead tissue, improved wound healing, prevention of further tissue loss, and ultimately saving as much of your limb as possible — or protecting your life when amputation is necessary.',
      margin, pw - 2 * margin, 9
    );
    y += 2;

    addWrapped(
      'Potential risks and complications: Bleeding, infection, delayed wound healing, need for further surgery, phantom limb pain (after amputation), blood clots (DVT/PE), anaesthetic complications, and in rare cases, the need for a higher level of amputation. Your diabetes and other medical conditions may increase some of these risks.',
      margin, pw - 2 * margin, 9
    );
    y += 2;

    addWrapped(
      'Alternatives: You have the right to decline the recommended treatment. Alternative options (if applicable) include continued conservative management, seeking a second opinion, or choosing a different level of intervention. However, delayed treatment of a critical diabetic foot carries the risk of life-threatening infection (sepsis) and uncontrolled tissue death.',
      margin, pw - 2 * margin, 9
    );
    y += 6;

    // Treatment options for patient preference
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    if (y > 270) { doc.addPage(); y = 15; }
    doc.text('6. TREATMENT OPTIONS (Please discuss with your doctor)', margin, y);
    y += 6;

    const treatmentOptions = [
      { option: 'Option A: Recommended Intervention', desc: risk.intervention + ' — as described above.' },
      { option: 'Option B: Conservative Management', desc: 'Wound care, antibiotics, and close monitoring without surgery (if feasible based on your condition).' },
      { option: 'Option C: Alternative Surgical Approach', desc: 'A different surgical option (to be discussed with your surgeon based on intra-operative findings).' },
      { option: 'Option D: Decline Treatment', desc: 'You may choose not to proceed. Risks of non-treatment have been explained.' },
    ];

    treatmentOptions.forEach(t => {
      addWrapped(`${t.option}:`, margin, pw - 2 * margin, 9, 'bold');
      addWrapped(t.desc, margin + 5, pw - 2 * margin - 5, 8.5);
      y += 1;
    });

    // =================== CONSENT FORM (New Page) ===================
    doc.addPage();
    y = 15;

    doc.setFontSize(9);
    doc.text('UNIVERSITY OF NIGERIA TEACHING HOSPITAL', pw / 2, y, { align: 'center' });
    y += 4;
    doc.text('Burns, Plastic & Reconstructive Surgery UNIT', pw / 2, y, { align: 'center' });
    y += 7;

    doc.setFontSize(14);
    doc.setFont('helvetica', 'bold');
    doc.text('INFORMED CONSENT FORM', pw / 2, y, { align: 'center' });
    y += 5;
    doc.setFontSize(10);
    doc.text('Diabetic Foot — Limb Salvage / Amputation Procedure', pw / 2, y, { align: 'center' });
    y += 10;

    // Patient Details
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text(`Patient Name: ${pName}`, margin, y);
    doc.text(`Hospital No: ${pHosp}`, pw - margin - 45, y);
    y += 6;
    doc.text(`Date: ${nowDate}`, margin, y);
    y += 8;

    // Consent Statements
    const consentStatements = [
      'I confirm that I have been given a thorough explanation of my condition (diabetic foot disease) in a language I understand.',
      'I understand the nature and purpose of the recommended procedure: ' + risk.intervention + '.',
      'The potential benefits, risks, complications, and alternative treatment options have been explained to me in detail.',
      'I have had the opportunity to ask questions, and all my questions have been answered to my satisfaction.',
      'I understand that the exact extent of the procedure may need to be adjusted during surgery based on findings, and I give my consent for the surgical team to make necessary intra-operative decisions.',
      'I have been informed about the anaesthesia (general/regional/local) required for the procedure and its associated risks.',
      'I understand that no guarantee has been made regarding the outcome of the procedure.',
      'I understand my right to withdraw my consent at any time before the procedure.',
      'I consent to the procedure being photographed/documented for my medical records and for clinical education (identifiable photos will not be shared without separate consent).',
    ];

    consentStatements.forEach((stmt, idx) => {
      if (y > 270) { doc.addPage(); y = 15; }
      // Checkbox
      doc.rect(margin, y - 3, 4, 4);
      addWrapped(`${idx + 1}. ${stmt}`, margin + 7, pw - 2 * margin - 7, 9);
      y += 2;
    });

    y += 5;

    // Patient Preferred Treatment Choice
    if (y > 250) { doc.addPage(); y = 15; }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('Patient\'s Preferred Treatment Choice:', margin, y);
    y += 6;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.rect(margin, y - 3, 4, 4); doc.text('Option A: ' + risk.intervention + ' (Recommended)', margin + 7, y);
    y += 6;
    doc.rect(margin, y - 3, 4, 4); doc.text('Option B: Conservative Management', margin + 7, y);
    y += 6;
    doc.rect(margin, y - 3, 4, 4); doc.text('Option C: Alternative Surgical Approach (specify): ______________________________', margin + 7, y);
    y += 6;
    doc.rect(margin, y - 3, 4, 4); doc.text('Option D: Decline Treatment (Against Medical Advice)', margin + 7, y);
    y += 10;

    // Signature Section
    if (y > 230) { doc.addPage(); y = 15; }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('PATIENT / NEXT OF KIN SIGNATURE', margin, y);
    y += 8;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);

    doc.text('Patient Signature: ________________________________', margin, y);
    doc.text('Date: ________________', pw - margin - 40, y);
    y += 8;
    doc.text('Patient Name (Print): ________________________________', margin, y);
    y += 8;
    doc.text('Next of Kin Name: ________________________________', margin, y);
    doc.text('Relationship: ________________', pw - margin - 45, y);
    y += 8;
    doc.text('Next of Kin Signature: ________________________________', margin, y);
    doc.text('Date: ________________', pw - margin - 40, y);
    y += 8;
    doc.text('Next of Kin Phone: ________________________________', margin, y);
    y += 12;

    // Doctor Section
    doc.setFont('helvetica', 'bold');
    doc.text('ATTENDING DOCTOR / SURGEON', margin, y);
    y += 8;
    doc.setFont('helvetica', 'normal');
    doc.text('Doctor Name: ________________________________', margin, y);
    doc.text('Designation: ________________', pw - margin - 40, y);
    y += 8;
    doc.text('Doctor Signature: ________________________________', margin, y);
    doc.text('Date: ________________', pw - margin - 40, y);
    y += 8;
    doc.text('GMC/MDCN No: ________________________________', margin, y);
    y += 12;

    // Witness Section
    doc.setFont('helvetica', 'bold');
    doc.text('WITNESS', margin, y);
    y += 8;
    doc.setFont('helvetica', 'normal');
    doc.text('Witness Name: ________________________________', margin, y);
    doc.text('Designation: ________________', pw - margin - 40, y);
    y += 8;
    doc.text('Witness Signature: ________________________________', margin, y);
    doc.text('Date: ________________', pw - margin - 40, y);

    // Save
    const filename = `DiabeticFoot_Counselling_Consent_${patient?.hospital_number || 'Form'}_${new Date().toISOString().split('T')[0]}.pdf`;
    doc.save(filename);
  } catch (err) {
    console.error('Error generating counselling/consent PDF:', err);
    alert('Failed to generate PDF. Please try again.');
  }
  setLoading(false);
}

export default DiabeticFootAssessmentForm;
