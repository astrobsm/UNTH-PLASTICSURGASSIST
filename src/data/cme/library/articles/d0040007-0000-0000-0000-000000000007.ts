import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Traumatic Brain Injury: Assessment, Classification and Management`,

  overview: `Traumatic brain injury (TBI) is an alteration in brain function, or other evidence of brain pathology, caused by an external force. The force may be a direct blow, acceleration and deceleration of the head without contact, penetration by a missile or sharp object, or blast. The term is wider than "head injury", which includes scalp lacerations and skull fractures that leave the brain unharmed, and narrower than "trauma to the head and neck". In everyday surgical practice the two terms are used loosely together, but the distinction matters: a patient can have a large scalp wound and a normal brain, or an intact scalp and a lethal subdural haematoma.

TBI is the leading cause of death and disability in young adults worldwide and a major cause of death in children and, increasingly, in older people who fall. Its importance for the general surgeon lies in three facts. First, most deaths after TBI that reach hospital alive are caused or worsened by secondary injury: hypoxia, hypotension, raised intracranial pressure and expanding haematomas, all of which are preventable or treatable. Second, a small number of patients have a surgically remediable lesion, classically an extradural haematoma, in which minutes decide whether the patient walks out of hospital or dies. Third, the large majority of patients have mild injuries, and the skill lies in selecting the few who need a CT scan, admission or transfer without scanning everybody.

In Nigeria and across West Africa the burden is heavy and the resources thin. Road traffic crashes, particularly those involving commercial motorcycles, dominate hospital series, followed by falls and assault, including injuries from firearms and machetes. Patients often arrive late, without pre-hospital care, after transport by private vehicle, and CT scanning is frequently paid for out of pocket before it can be done. There are few neurosurgeons for the population and they are concentrated in tertiary centres, so general surgeons, emergency physicians and anaesthetists in district hospitals carry much of the early care, and sometimes must perform emergency burr holes themselves.

This lecture covers the definitions and epidemiology of TBI; the applied anatomy and physiology of the intracranial compartment; primary and secondary injury and the herniation syndromes; classification by severity, mechanism and CT morphology; initial assessment and resuscitation; imaging decision rules and CT interpretation; the specific intracranial lesions and their surgical indications; skull fractures, CSF leaks and penetrating injury; management of mild, moderate and severe TBI including tiered control of intracranial pressure; operative principles; complications and prognosis; special groups; and practice where resources are limited. Spinal injury, maxillofacial fractures and the general principles of polytrauma are covered in other library articles and are mentioned here only where they change the management of the brain.`,

  learningObjectives: [
    `Define traumatic brain injury and distinguish primary from secondary brain injury, explaining how hypoxia and hypotension worsen outcome`,
    `Assess consciousness accurately with the Glasgow Coma Scale, pupils and limb movements, and classify TBI by severity, mechanism and CT morphology`,
    `Apply validated decision rules (Canadian CT Head Rule, NICE guidance, PECARN) to decide which patients need CT scanning`,
    `Recognise the CT appearances of extradural, acute and chronic subdural haematoma, contusion, traumatic subarachnoid haemorrhage and diffuse axonal injury, and state the indications for surgery`,
    `Describe the physiological targets and tiered management of raised intracranial pressure in severe TBI, including osmotherapy, ventilation and decompressive craniectomy`,
    `Outline the operative principles of burr holes, craniotomy and decompressive craniectomy, and know when a non-neurosurgeon should operate`,
    `Anticipate and manage complications including seizures, CSF leak, meningitis, sodium disorders and venous thromboembolism`,
    `Adapt assessment and management to children, older and anticoagulated patients, pregnant women and resource-limited hospitals`,
  ],

  sections: [
    {
      title: `Definitions and Epidemiology`,
      content: `TBI is defined by consensus groups as an alteration in brain function, or other evidence of brain pathology, caused by an external force. Alteration in brain function includes any period of loss of or decreased consciousness, any loss of memory for events immediately before or after the injury, neurological deficits, and any alteration in mental state at the time of injury such as confusion or slowed thinking. Evidence of pathology includes visual, radiological or laboratory confirmation of damage.

A few related terms recur in examinations and in practice:

- **Concussion** is a mild TBI caused by a biomechanical force, producing a rapid onset of short-lived neurological impairment that usually resolves spontaneously, with no structural abnormality on standard imaging.
- **Post-traumatic amnesia (PTA)** is the period after injury during which the patient cannot lay down continuous new memories. Its duration is a strong marker of severity.
- **Primary injury** is the damage done at the moment of impact; **secondary injury** is the further damage that follows over minutes to days.
- **Polytrauma** in this context means TBI together with significant injury to another body region; it is common and dramatically raises the risk of hypotension and hypoxia.`,
      subsections: [
        {
          title: `Global burden`,
          content: `Global estimates suggest that tens of millions of people sustain a TBI every year, the great majority of them mild. One widely quoted systematic estimate placed the annual incidence at around 69 million, with the highest burden in low- and middle-income countries, where road traffic injury is the dominant cause. In high-income countries the age profile has shifted: falls in older people, often on anticoagulant or antiplatelet drugs, now account for a growing share of admissions and deaths, while road traffic injury in young men has fallen with seat belts, helmets and drink-driving laws.

Severe TBI carries a hospital mortality of roughly a third in most series, and many survivors are left with physical, cognitive and behavioural disability. Even mild TBI is not trivial: a significant minority of patients have persisting symptoms months later, including headache, poor concentration, irritability and sleep disturbance.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Hospital series from Nigerian teaching hospitals consistently show that TBI is one of the commonest reasons for surgical admission and for trauma deaths, that most patients are young men in their economically productive years, and that road traffic crashes are the leading cause. Motorcycle riders and their passengers, frequently without helmets, and pedestrians struck by vehicles feature prominently. Falls (from trees, buildings under construction and roofs), assault and gunshot injury make up most of the rest.

Several features of local practice affect outcome and are worth naming because they appear in examination questions on "practice in our environment":

- Delayed presentation, with transport by commercial vehicle or motorcycle and no spinal precautions or airway support on the way.
- Limited access to CT scanning, with payment demanded before the scan in many centres, and few scanners outside cities.
- Few neurosurgeons and intensive care beds relative to the population, so many patients with severe TBI are managed on general wards.
- Late referral after initial treatment at private clinics or by traditional practitioners.

Precise national incidence figures are not available because there is no national trauma registry; quote local hospital data with care and do not extrapolate them to the whole country.`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Physiology`,
      content: `Understanding TBI is mostly understanding pressure, flow and space inside a rigid box. The scalp, skull, meninges and brain each contribute to the clinical picture, and the physiology of intracranial pressure explains both the signs of deterioration and the logic of treatment.`,
      subsections: [
        {
          title: `Scalp, skull and meninges`,
          content: `The scalp has five layers (skin, dense connective tissue, galea aponeurotica, loose areolar tissue and pericranium). Its rich blood supply means that a scalp laceration can bleed enough to cause shock, especially in children, and its vessels are held open by the dense connective tissue so that they do not retract and stop. The loose areolar layer contains emissary veins that connect to the dural sinuses, which is why scalp infection can spread intracranially.

The skull is thinnest in the squamous temporal bone, which overlies the anterior branch of the middle meningeal artery at the pterion. A fracture here can tear the artery and produce an extradural haematoma. The dura is adherent to the skull, especially at the sutures, which limits the spread of an extradural collection and gives it its biconvex shape. Between dura and arachnoid lies the potential subdural space crossed by bridging veins running from the cortex to the dural sinuses; these veins tear in acceleration–deceleration injury, and in the elderly they are stretched by cerebral atrophy, so they tear more easily. The subarachnoid space contains cerebrospinal fluid (CSF) and the major arteries.

The tentorium cerebelli divides the supratentorial compartment from the posterior fossa. The medial temporal lobe (uncus) lies at the tentorial edge, next to the oculomotor nerve and the cerebral peduncle, which explains the classic signs of uncal herniation. The falx cerebri separates the hemispheres and the cingulate gyrus can herniate beneath it.`,
        },
        {
          title: `The Monro–Kellie doctrine`,
          content: `In adults the skull is a closed, rigid container holding brain (about 80% of the volume), blood (about 10%) and CSF (about 10%). The Monro–Kellie doctrine states that the total volume is fixed, so an increase in one component, or the addition of a mass such as a haematoma, must be compensated by a decrease in another or intracranial pressure (ICP) will rise.

Early compensation is achieved by displacing CSF into the spinal subarachnoid space and squeezing venous blood out of the cranium. While compensation lasts, ICP stays nearly normal despite an expanding lesion. When these reserves are exhausted the pressure–volume curve turns sharply upward: small further additions of volume produce large rises in ICP. This is why a patient with an extradural haematoma may talk, then deteriorate abruptly, and why a few millilitres of CSF drained from a ventricular catheter can lower a high ICP dramatically.

Normal ICP in a resting adult is about 5–15 mmHg. The current Brain Trauma Foundation (BTF) guideline recommends treating ICP above 22 mmHg in severe TBI, because sustained values above this threshold are associated with higher mortality.`,
        },
        {
          title: `Cerebral blood flow and perfusion`,
          content: `The brain receives about 15% of the cardiac output and has almost no energy reserve. Cerebral perfusion pressure (CPP) is the pressure driving blood through the brain:

**CPP = mean arterial pressure (MAP) − ICP**

In the healthy brain, autoregulation keeps cerebral blood flow nearly constant across a wide range of CPP (roughly 50–150 mmHg) by changing arteriolar diameter. After TBI, autoregulation is often impaired, so flow becomes pressure-passive: a fall in blood pressure causes ischaemia, and a rise may worsen oedema and bleeding. The BTF guideline recommends a CPP target of 60–70 mmHg in severe TBI; aggressive attempts to keep CPP above 70 mmHg with fluids and vasopressors increase the risk of acute respiratory distress syndrome without improving outcome.

Cerebral vessels respond to carbon dioxide. Each 1 kPa (7.5 mmHg) fall in PaCO2 reduces cerebral blood flow substantially by vasoconstriction, which lowers cerebral blood volume and ICP. This is the basis of hyperventilation as an emergency measure, but the same vasoconstriction can cause ischaemia, so prolonged hyperventilation is harmful. Hypoxia (PaO2 below about 8 kPa) causes vasodilatation and raises ICP as well as starving neurons of oxygen.`,
        },
      ],
    },
    {
      title: `Pathophysiology: Primary and Secondary Injury`,
      content: `The central idea of modern TBI care is that the surgeon cannot undo the primary injury but can prevent or limit secondary injury. Every intervention in the resuscitation room and the intensive care unit should be judged by whether it protects the injured brain from further harm.`,
      subsections: [
        {
          title: `Primary injury`,
          content: `Primary injury occurs at the moment of impact and may be focal or diffuse.

- **Focal injuries** include scalp lacerations, skull fractures, contusions (bruising of the brain surface, typically at the frontal and temporal poles where the brain strikes the bony ridges of the anterior and middle cranial fossae), lacerations and haematomas.
- **Coup and contrecoup** contusions occur beneath the point of impact and on the opposite side of the brain, as the brain moves within the skull.
- **Diffuse axonal injury (DAI)** results from rotational acceleration that shears axons at the grey–white junction, the corpus callosum and the dorsolateral brainstem. It causes immediate and often prolonged coma with a relatively unimpressive CT.
- **Vascular injury** includes tearing of bridging veins, dural sinuses and arteries, and traumatic dissection of the carotid and vertebral arteries.

Primary injury can be prevented only by prevention of the injury itself: helmets, seat belts, road design, enforcement of traffic law, fall prevention in the elderly and control of violence.`,
        },
        {
          title: `Secondary injury`,
          content: `Secondary injury develops over minutes, hours and days. It has systemic and intracranial causes.

| Systemic causes | Intracranial causes |
| --- | --- |
| Hypoxia (airway obstruction, aspiration, chest injury) | Expanding haematoma |
| Hypotension (haemorrhage elsewhere, spinal shock) | Cerebral oedema and swelling |
| Hypercapnia or excessive hypocapnia | Raised ICP and herniation |
| Hypoglycaemia and hyperglycaemia | Seizures |
| Hyperthermia | Infection (meningitis, abscess) |
| Anaemia | Vasospasm after traumatic SAH |
| Hyponatraemia | Hydrocephalus |

At the cellular level, ischaemia triggers failure of energy-dependent ion pumps, release of excitatory amino acids such as glutamate, calcium influx, free radical production, mitochondrial dysfunction, inflammation and breakdown of the blood–brain barrier. Oedema after TBI is both cytotoxic (cell swelling) and vasogenic (leaky vessels). Many neuroprotective drugs that targeted these pathways looked promising in the laboratory and failed in trials; the most effective "neuroprotection" remains basic physiology done well.

The landmark observational data from the Traumatic Coma Data Bank showed that a single episode of hypotension (systolic pressure below 90 mmHg) in the early phase roughly doubles mortality after severe TBI, and hypoxia has a similar effect; the combination is worse still. These findings underpin the emphasis on airway, breathing and circulation before anything else.`,
        },
        {
          title: `Herniation syndromes`,
          content: `When a mass or swelling exhausts compensation, brain is pushed from one compartment into another. Recognising herniation at the bedside is a core skill.

| Syndrome | Anatomy | Clinical features |
| --- | --- | --- |
| Uncal (lateral transtentorial) | Medial temporal lobe over the tentorial edge | Falling GCS, ipsilateral dilated then fixed pupil (oculomotor compression), contralateral hemiparesis |
| Central transtentorial | Diencephalon and midbrain forced downward | Small then mid-position fixed pupils, decorticate then decerebrate posturing, Cheyne–Stokes breathing |
| Subfalcine | Cingulate gyrus under the falx | Often silent; may compress the anterior cerebral artery causing leg weakness |
| Tonsillar | Cerebellar tonsils through the foramen magnum | Neck stiffness, apnoea, cardiovascular collapse, sudden death |
| Upward | Posterior fossa mass pushing up through the tentorium | Deterioration with posterior fossa lesions |

Two traps deserve mention. A **Kernohan notch** phenomenon occurs when the opposite cerebral peduncle is compressed against the tentorium, causing hemiparesis on the same side as the lesion; the pupil is the more reliable lateralising sign. And a dilated pupil may be due to direct orbital or optic nerve trauma (traumatic mydriasis or an afferent defect) rather than herniation, so check the consensual response and look for orbital injury.

The **Cushing response** (hypertension with a widened pulse pressure, bradycardia and irregular breathing) is a late sign of brainstem compression and imminent herniation. Do not wait for it.`,
        },
      ],
    },
    {
      title: `Classification of TBI`,
      content: `TBI is classified by clinical severity, by mechanism and by morphology on imaging. No single scheme captures prognosis completely, and modern practice combines them.`,
      subsections: [
        {
          title: `The Glasgow Coma Scale`,
          content: `The Glasgow Coma Scale (GCS), introduced by Teasdale and Jennett in 1974, assesses three components of responsiveness. Always record the components, not just the total.

| Score | Eye opening | Verbal response | Motor response |
| --- | --- | --- | --- |
| 6 | – | – | Obeys commands |
| 5 | – | Oriented | Localises to pain |
| 4 | Spontaneous | Confused | Normal flexion (withdrawal) |
| 3 | To sound | Inappropriate words | Abnormal flexion (decorticate) |
| 2 | To pressure | Incomprehensible sounds | Extension (decerebrate) |
| 1 | None | None | None |

Practical points:

- Use a standard stimulus: fingertip pressure, trapezius pinch or supraorbital pressure. Sternal rub is discouraged because it is hard to standardise and causes bruising.
- Record the best response, and the best motor response from either arm. The motor score is the most powerful prognostic component.
- If a component cannot be tested (eyes swollen shut, intubation), record it as non-testable (NT) rather than guessing a number. Intubated patients are often recorded with a "T" for the verbal score.
- The GCS-Pupils score (GCS-P) subtracts the number of non-reactive pupils (0, 1 or 2) from the GCS total and improves its prognostic value.
- Alcohol, drugs, hypoglycaemia, hypotension, hypoxia and post-ictal states all depress the GCS. Correct them and reassess, but never attribute a low GCS to alcohol until a structural cause has been excluded.`,
        },
        {
          title: `Severity, mechanism and morphology`,
          content: `**Severity by post-resuscitation GCS**

| Severity | GCS | Typical features |
| --- | --- | --- |
| Mild | 13–15 | Brief loss of consciousness, short PTA; most recover fully |
| Moderate | 9–12 | Confused or drowsy; about 10–20% deteriorate |
| Severe | 3–8 | Comatose; needs airway protection and intensive care |

Some classifications add PTA duration (mild under one day, moderate one to seven days, severe over seven days) and loss of consciousness duration. A GCS of 13 behaves more like moderate injury in many series, and some guidelines treat it as such.

**Mechanism**: blunt (road traffic, falls, assault with a blunt object), penetrating (gunshot, stab, machete, impalement) and blast. Penetrating injury has a much higher mortality at the same GCS.

**Morphology**: skull fractures (vault or base; linear, depressed, open or closed) and intracranial lesions, which may be focal (extradural, subdural, intracerebral haematoma, contusion) or diffuse (diffuse axonal injury, diffuse swelling).`,
        },
        {
          title: `CT classifications: Marshall and Rotterdam`,
          content: `The Marshall CT classification (1991) groups injuries by the state of the basal cisterns, midline shift and mass lesions. It is still widely used in research and examinations.

| Marshall category | Definition |
| --- | --- |
| Diffuse injury I | No visible intracranial pathology on CT |
| Diffuse injury II | Cisterns present, midline shift 0–5 mm, no high- or mixed-density lesion over 25 mL |
| Diffuse injury III (swelling) | Cisterns compressed or absent, shift 0–5 mm, no lesion over 25 mL |
| Diffuse injury IV (shift) | Midline shift over 5 mm, no lesion over 25 mL |
| Evacuated mass lesion V | Any lesion surgically evacuated |
| Non-evacuated mass lesion VI | High- or mixed-density lesion over 25 mL, not evacuated |

The Rotterdam score refines prognostic value by scoring basal cisterns (normal, compressed, absent), midline shift (up to 5 mm or more), epidural mass lesion (present or absent, with epidural haematoma carrying a better prognosis) and intraventricular or traumatic subarachnoid blood. Higher scores predict higher six-month mortality. The IMPACT prognostic model uses the Marshall category, with traumatic SAH and extradural haematoma, alongside age, motor score and pupils; the CRASH model uses individual CT features (petechial haemorrhages, obliteration of the third ventricle or basal cisterns, SAH, midline shift and non-evacuated haematoma) rather than either score.`,
        },
      ],
    },
    {
      title: `Initial Assessment and Resuscitation`,
      content: `The first hour after TBI follows the Advanced Trauma Life Support (ATLS) sequence. The brain is not treated first; it is protected by treating the airway, breathing and circulation first, while the neurological examination is performed quickly and repeatedly.`,
      subsections: [
        {
          title: `Primary survey with the brain in mind`,
          content: `1. **Airway with cervical spine protection.** Assume a cervical spine injury in every patient with significant TBI until it is excluded; about one in twenty patients with severe TBI has one. Clear the airway, use jaw thrust rather than head tilt, and apply manual in-line stabilisation or a collar.
2. **Breathing.** Give oxygen and aim for an SpO2 of at least 94%. Look for chest injuries that cause hypoxia. Intubate when the GCS is 8 or below, when the airway is threatened, when ventilation is inadequate, before transfer of a deteriorating patient, or for seizures that cannot be controlled. Use rapid sequence induction with drugs that preserve blood pressure.
3. **Circulation.** Stop external haemorrhage, including from the scalp. Treat hypotension as haemorrhage until proved otherwise, and look for bleeding in the chest, abdomen, pelvis and long bones. An isolated head injury rarely causes shock in an adult except terminally or with a large scalp wound; in an infant an intracranial bleed can. The BTF guideline recommends keeping systolic pressure at least 100 mmHg in patients aged 50–69 years and at least 110 mmHg in those aged 15–49 or over 70 years.
4. **Disability.** Record GCS components, pupil size and reactivity, and lateralising limb weakness. Check blood glucose.
5. **Exposure.** Examine the whole body while preventing hypothermia.

Permissive hypotension, appropriate in penetrating torso trauma, is not appropriate when TBI coexists: the injured brain needs perfusion pressure.`,
        },
        {
          title: `Secondary survey of the head`,
          content: `Examine the scalp for lacerations, haematomas and palpable depressed fractures; gently explore wounds with a gloved finger after cleaning, looking for a step or exposed brain. Look for signs of a fracture of the skull base:

- Periorbital ecchymosis confined to the orbital margin (raccoon or panda eyes)
- Bruising over the mastoid process (Battle sign), which may take a day or more to appear
- CSF rhinorrhoea or otorrhoea
- Haemotympanum
- Cranial nerve palsies, particularly facial and vestibulocochlear (temporal bone fractures) and olfactory (anterior fossa fractures)

Perform a focused neurological examination: GCS, pupils, eye movements, limb power and tone, reflexes and plantar responses. Take a history from the patient, witnesses or ambulance staff: mechanism, time, loss of consciousness, a lucid interval, seizures, vomiting, alcohol and drug use, anticoagulant or antiplatelet therapy, and past medical history. Document everything with times, because the trend is what matters.`,
        },
        {
          title: `Ongoing observation`,
          content: `Neurological observations should be recorded half-hourly until the GCS is 15, then half-hourly for two hours, hourly for four hours and two-hourly thereafter, as recommended in UK national guidance (NICE). Any of the following should trigger immediate medical review and usually urgent CT:

- A sustained fall of 1 point in the GCS lasting at least 30 minutes, with greatest weight given to a fall in the motor score
- Any fall of 3 or more points in the eye or verbal score, or of 2 or more points in the motor score
- Development of agitation or abnormal behaviour
- A new unequal or unreactive pupil, or new limb weakness
- Severe or increasing headache, or persistent vomiting
- Seizure

Restlessness in a head-injured patient has a list of causes to work through before sedation is given: hypoxia, a full bladder, pain from other injuries, hypoglycaemia, alcohol withdrawal and an expanding intracranial lesion.`,
        },
      ],
    },
    {
      title: `Imaging and Investigations`,
      content: `Non-contrast CT of the head is the investigation of choice for acute TBI. It is fast, widely available in referral centres, and excellent at showing blood, fractures, mass effect and hydrocephalus. MRI is more sensitive for diffuse axonal injury and brainstem lesions but is rarely needed acutely.`,
      subsections: [
        {
          title: `Who needs a CT scan`,
          content: `Validated rules allow clinicians to scan patients at real risk while sparing the many who are not. They apply to patients with mild injury (GCS 13–15); all patients with moderate or severe TBI need CT.

The **Canadian CT Head Rule** applies to patients with GCS 13–15 who had witnessed loss of consciousness, definite amnesia or disorientation.

| Risk group | Criteria |
| --- | --- |
| High risk (for neurosurgical intervention) | GCS below 15 at two hours after injury; suspected open or depressed skull fracture; any sign of basal skull fracture; vomiting two or more times; age 65 years or older |
| Medium risk (for brain injury on CT) | Amnesia for events more than 30 minutes before impact; dangerous mechanism (pedestrian struck by vehicle, occupant ejected, fall from more than 3 feet or five stairs) |

The rule does not apply to patients on anticoagulants, those with seizures, children, or those with obvious open skull injury.

The UK **NICE head injury guideline** (NG232, 2023) recommends CT within one hour for adults with any of: GCS below 13 on initial assessment, GCS below 15 two hours after injury, suspected open or depressed fracture, signs of basal skull fracture, post-traumatic seizure, focal neurological deficit, or more than one episode of vomiting. It recommends CT within eight hours for patients with loss of consciousness or amnesia who are aged 65 or over, have a bleeding or clotting disorder, had a dangerous mechanism of injury or have more than 30 minutes of retrograde amnesia. Patients on anticoagulants also warrant CT even without these features. Details differ between guidelines, so follow the version your hospital has adopted.

Serum biomarkers (glial fibrillary acidic protein and ubiquitin C-terminal hydrolase L1, or S100B in some European protocols) can identify patients with mild TBI who are very unlikely to have a CT lesion. They are not yet available in most Nigerian hospitals.`,
        },
        {
          title: `Reading the trauma CT head`,
          content: `Use a systematic approach on brain, subdural and bone windows.

1. **Blood.** Look for extra-axial collections (extradural and subdural), parenchymal haematomas and contusions, subarachnoid blood in the sulci and cisterns, and intraventricular blood. Acute blood is hyperdense; blood becomes isodense at about one to three weeks and hypodense thereafter.
2. **Mass effect.** Measure midline shift at the septum pellucidum; look for effacement of sulci and compression of the ventricles.
3. **Basal cisterns.** Compressed or absent perimesencephalic cisterns indicate raised ICP and a poor prognosis.
4. **Ventricles.** Look for hydrocephalus or trapping of the contralateral ventricle.
5. **Bone windows.** Identify vault and base fractures, depressed fragments, air in the cranium (pneumocephalus, implying a breach of dura and sinus or skin) and fluid in the sinuses and mastoid air cells.
6. **Soft tissues.** Scalp swelling usually marks the impact site; contrecoup lesions lie opposite.

Haematoma volume can be estimated at the bedside with the ABC/2 method: multiply the greatest diameter (A), the diameter perpendicular to it on the same slice (B) and the number of slices containing haematoma times the slice thickness (C), all in centimetres, and divide by two. The result is in millilitres.`,
        },
        {
          title: `Other investigations`,
          content: `- **Cervical spine imaging**: CT of the cervical spine is now standard in patients with significant TBI who need head CT, because clinical clearance is unreliable when consciousness is impaired.
- **Skull radiographs** have largely been abandoned where CT is available. Where CT is not available they still identify vault fractures and depressed fragments, and a vault fracture in a confused patient markedly raises the probability of an intracranial haematoma, which should prompt urgent referral.
- **CT angiography** is indicated where blunt cerebrovascular injury is suspected: fractures through the carotid canal or foramen transversarium, a deficit not explained by the CT, cervical seatbelt sign or Horner syndrome.
- **Blood tests**: full blood count, group and crossmatch, urea, electrolytes and creatinine (sodium in particular), glucose, coagulation screen, blood alcohol where relevant and arterial blood gases in ventilated patients. TBI itself can cause coagulopathy through release of tissue factor, and coagulopathy is associated with haematoma expansion and death.
- **MRI** helps later to explain a poor neurological state with an unremarkable CT (diffuse axonal injury) and in prognostication.`,
        },
      ],
    },
    {
      title: `Specific Intracranial Lesions and Surgical Indications`,
      content: `Each traumatic lesion has a typical mechanism, CT appearance, natural history and set of surgical indications. The indications below follow the Brain Trauma Foundation surgical guidelines (2006), which remain the standard reference, though local neurosurgical judgement always applies.

| Lesion | Source of bleeding | CT appearance | Classic clinical picture |
| --- | --- | --- | --- |
| Extradural haematoma | Middle meningeal artery (most); dural sinus or diploic veins | Biconvex (lentiform), limited by sutures | Lucid interval, then rapid deterioration; often temporal fracture |
| Acute subdural haematoma | Bridging veins, cortical arteries, contusions | Crescentic, crosses sutures, limited by falx and tentorium | High-energy injury, usually unconscious from the start; underlying brain injury |
| Chronic subdural haematoma | Bridging veins after minor or forgotten trauma | Crescentic, iso- or hypodense, often mixed | Elderly; headache, confusion, fluctuating hemiparesis over weeks |
| Contusion and intracerebral haematoma | Parenchymal vessels | Patchy hyperdensity in frontal and temporal poles | Often enlarges or "blossoms" in the first 24–72 hours |
| Traumatic SAH | Cortical vessels | Blood in sulci over convexity | Headache, meningism; marker of severity |
| Diffuse axonal injury | Shearing of axons | Often normal or small haemorrhages at grey–white junction, corpus callosum | Coma out of proportion to CT |`,
      subsections: [
        {
          title: `Extradural haematoma`,
          content: `Extradural (epidural) haematoma occurs in a small percentage of all head injuries but up to around a tenth of those in coma. It is classically caused by a fracture of the squamous temporal bone tearing the middle meningeal artery, but frontal, parietal, occipital and posterior fossa extradural haematomas occur, the last from torn venous sinuses. A lucid interval (unconscious, then awake, then deteriorating) is seen in only about half of patients or fewer; many patients are never unconscious initially and others never wake.

Outcome after prompt evacuation is excellent because the underlying brain is often relatively uninjured. That is why this lesion is the archetypal neurosurgical emergency.

**Indications for surgery:**

- Any extradural haematoma over 30 mL should be evacuated regardless of the GCS.
- An extradural haematoma under 30 mL, under 15 mm thick, with less than 5 mm midline shift, in a patient with GCS above 8 and no focal deficit, may be managed non-operatively with serial CT and close neurological observation in a neurosurgical centre.
- Patients in coma (GCS 8 or below) with anisocoria should be operated on as soon as possible.

Posterior fossa extradural haematomas can cause sudden apnoea and need a lower threshold for surgery.`,
        },
        {
          title: `Acute subdural haematoma`,
          content: `Acute subdural haematoma follows high-energy acceleration–deceleration injury, and in older people even modest falls. It is usually associated with significant underlying brain injury, so mortality is much higher than with extradural haematoma, commonly quoted as 40–60% in comatose patients.

**Indications for surgery:**

- Thickness over 10 mm or midline shift over 5 mm, regardless of the GCS.
- In a comatose patient (GCS below 9) with a smaller haematoma: surgery if the GCS falls by 2 or more points between injury and admission, the pupils are asymmetric or fixed and dilated, or the ICP exceeds 20 mmHg.

Surgery should be performed as soon as possible. A large craniotomy is used, and in patients with significant brain swelling the bone flap may be left out (primary decompressive craniectomy). The RESCUE-ASDH trial, which compared craniotomy with decompressive craniectomy for acute subdural haematoma, found similar disability outcomes at twelve months, with more reoperation after craniotomy and more wound complications after craniectomy; the choice is made at operation according to how swollen the brain is.`,
        },
        {
          title: `Chronic subdural haematoma`,
          content: `Chronic subdural haematoma is a disease of older people, particularly those with cerebral atrophy, alcohol misuse, anticoagulant or antiplatelet therapy, or CSF shunts. The trauma is often trivial or forgotten. A small subdural bleed provokes an inflammatory membrane with fragile new vessels that rebleed, and the collection slowly enlarges over weeks.

Presentation is with headache, cognitive decline, drowsiness, gait disturbance, falls or a hemiparesis that can fluctuate. It is a classic reversible cause of "dementia" and is often mistaken for a stroke. CT shows a crescentic collection that is hypodense or isodense to brain, often with layers of different density reflecting repeated bleeding.

Symptomatic collections are drained through one or two burr holes with irrigation. Placement of a subdural drain for about two days after burr hole evacuation roughly halved recurrence in a landmark randomised trial and is now standard. The Dex-CSDH trial showed that dexamethasone given as an alternative or adjunct led to worse functional outcomes, so steroids are not recommended. Embolisation of the middle meningeal artery has been shown in randomised trials published in 2024 to reduce recurrence when added to surgery, where interventional radiology is available. Recurrence after surgery occurs in about one in ten patients.`,
        },
        {
          title: `Contusions and intracerebral haematoma`,
          content: `Contusions are most common in the inferior frontal lobes and anterior temporal lobes. They often enlarge or coalesce during the first 24–72 hours, a process called blossoming, and surrounding oedema peaks at around three to five days after injury. A patient who "talks and dies" frequently has an enlarging temporal contusion. Temporal lobe lesions are dangerous out of proportion to their size because of their proximity to the tentorial hiatus and brainstem.

**Indications for surgery** (BTF 2006):

- Signs of progressive neurological deterioration referable to the lesion, medically refractory intracranial hypertension, or signs of mass effect on CT.
- GCS 6–8 with frontal or temporal contusions over 20 mL, with midline shift of at least 5 mm and/or cisternal compression.
- Any lesion over 50 mL.

Patients managed without surgery should have repeat CT within 24 hours or sooner if they deteriorate, and coagulopathy must be corrected.`,
        },
        {
          title: `Traumatic SAH and diffuse axonal injury`,
          content: `**Traumatic subarachnoid haemorrhage** is the commonest CT abnormality after moderate and severe TBI. It is usually over the convexities rather than in the basal cisterns. When blood is concentrated in the basal cisterns, particularly in a patient who may have collapsed before a crash, consider a ruptured aneurysm and obtain CT angiography. Traumatic SAH is a marker of severity and can cause vasospasm and hydrocephalus; nimodipine has not been shown to improve outcome in traumatic SAH.

**Diffuse axonal injury** produces coma from the moment of injury. CT may be normal or show small petechial haemorrhages at the grey–white junction, the corpus callosum and the dorsolateral midbrain. MRI with susceptibility-weighted or gradient-echo sequences shows the lesions far better. The commonly used grading is by depth: grade 1 in the hemispheric white matter, grade 2 also involving the corpus callosum, grade 3 also involving the brainstem. There is no surgical treatment; management is intensive supportive care and rehabilitation, and recovery can continue for many months.`,
        },
      ],
    },
    {
      title: `Skull Fractures, CSF Leaks and Penetrating Injury`,
      content: `Skull fractures matter mainly as markers of the force involved and as pathways for infection, but some need surgery in their own right.`,
      subsections: [
        {
          title: `Vault fractures`,
          content: `**Linear vault fractures** need no treatment themselves, but in an adult who is confused they greatly increase the chance of an intracranial haematoma, and a fracture crossing the middle meningeal groove or a venous sinus should raise suspicion of an extradural haematoma.

**Depressed fractures** occur when a fragment is driven inward, typically by a blow from a small object such as a hammer, stone or machete handle. They may be closed or open (compound), when the overlying scalp is lacerated. BTF surgical guidance recommends operating on open depressed fractures depressed by more than the thickness of the skull, to reduce infection. Operation is also indicated for dural penetration, a significant intracranial haematoma, depression over 1 cm, frontal sinus involvement, gross cosmetic deformity, wound infection, pneumocephalus or gross contamination. Open fractures without these features may be managed with wound debridement and closure. Antibiotics are given for all open fractures. Elevation does not reduce the risk of later epilepsy, which is determined by the underlying cortical injury.

A depressed fracture overlying a major venous sinus is dangerous to elevate and should be left to a neurosurgeon.`,
        },
        {
          title: `Base of skull fractures and CSF leak`,
          content: `Basal fractures are diagnosed mainly clinically and by CT. Anterior fossa fractures can tear the dura over the cribriform plate and frontal sinus, causing CSF rhinorrhoea and anosmia. Middle fossa (petrous temporal) fractures cause otorrhoea, haemotympanum, conductive or sensorineural hearing loss and facial nerve palsy.

CSF in nasal or ear discharge can be confirmed by testing for beta-2 transferrin, which is specific for CSF. The "halo" or "double ring" sign on a cloth is unreliable. Most traumatic CSF leaks stop spontaneously within one to two weeks with head elevation and avoidance of nose-blowing and straining. Persistent leaks need repair, endoscopically or by craniotomy, often after localisation with CT cisternography.

Prophylactic antibiotics for basal skull fracture have not been shown to reduce meningitis in systematic reviews and are generally not recommended. Pneumococcal vaccination is advised for patients with persistent leaks. Nasogastric tubes should not be passed blindly in patients with suspected anterior fossa fractures because they can enter the cranial cavity; use the oral route.

Facial nerve palsy that is immediate and complete after a temporal bone fracture suggests transection and needs early ENT assessment; delayed or partial palsy usually recovers with conservative treatment.`,
        },
        {
          title: `Penetrating brain injury`,
          content: `Penetrating injury includes low-velocity wounds (knives, machetes, arrows, nails, impaled objects) and gunshot wounds. Gunshot wounds that cross the midline, traverse the ventricles or pass through the posterior fossa, especially in a patient with GCS 3–5 and fixed pupils, carry a very poor prognosis.

Principles:

- Resuscitate as for any TBI; do not remove an impaled object in the emergency department. It should be removed in theatre with vascular control available, because it may be tamponading a major vessel or sinus.
- Obtain CT (and CT angiography if the track lies near major vessels, because traumatic aneurysms are common).
- Give broad-spectrum antibiotics and tetanus prophylaxis.
- Operative management is debridement of the entry wound and accessible necrotic brain, removal of accessible bone fragments and haematoma, and watertight dural closure. Aggressive pursuit of deep fragments causes more harm than good.
- Seizure prophylaxis for one week is commonly used; late epilepsy is frequent.`,
        },
      ],
    },
    {
      title: `Management of Mild TBI and Concussion`,
      content: `Mild TBI (GCS 13–15) accounts for most attendances. The aims are to identify the few with an intracranial lesion, to send home safely those without, and to give advice that reduces persisting symptoms.`,
      subsections: [
        {
          title: `Disposition`,
          content: `Patients without risk factors on a validated rule, with GCS 15, normal neurology and a responsible adult at home can be discharged with written advice. Those who need CT and have a normal scan can usually be discharged once they are back to their baseline.

Admit for observation patients who:

- Have a new abnormality on CT (and discuss with the neurosurgical team)
- Have not returned to GCS 15 after imaging, whatever the scan shows
- Have persisting vomiting, severe headache or other worrying symptoms
- Are intoxicated, have other injuries, or have no responsible adult at home
- Have possible non-accidental injury or other safeguarding concerns
- Are anticoagulated with abnormal coagulation or are otherwise at high risk where CT is not available

Head injury advice should be written and verbal, in a language the patient and family understand, and should list the warning signs that mandate immediate return: drowsiness, worsening headache, repeated vomiting, confusion, weakness, visual disturbance, seizure, clear fluid from the nose or ears, and bleeding from the ears.`,
        },
        {
          title: `Concussion and return to activity`,
          content: `Most adults with concussion recover within about two weeks and most children and adolescents within about four weeks. Typical symptoms are headache, dizziness, fatigue, poor concentration, memory problems, irritability, sleep disturbance and sensitivity to light and noise.

The Concussion in Sport Group consensus statements recommend a brief period of relative rest (24–48 hours) followed by a gradual increase in activity, including light aerobic exercise, which aids recovery. Return to learning or work precedes full return to sport, and contact sport is avoided until the patient is symptom-free and has completed a graded return-to-play programme. "When in doubt, sit them out" is the principle for sport.

Persistent post-concussion symptoms beyond about a month need reassessment, treatment of headache, sleep and mood disorders, vestibular rehabilitation where dizziness dominates, and reassurance. Second impact syndrome, catastrophic brain swelling after a second concussion before recovery from the first, is rare but supports the conservative approach in young athletes.`,
        },
      ],
    },
    {
      title: `Moderate and Severe TBI: Medical Management`,
      content: `Patients with moderate TBI should be admitted under a team able to observe them closely, with low thresholds for repeat CT and intubation. Patients with severe TBI need intensive care, ideally in a neurosurgical centre, with protocol-driven management of physiology and, where available, ICP monitoring.`,
      subsections: [
        {
          title: `Physiological targets`,
          content: `The following targets are drawn from the BTF fourth edition guideline and common intensive care practice. They are the foundation on which everything else rests.

| Variable | Target |
| --- | --- |
| Oxygenation | SpO2 at least 94%; PaO2 above 13 kPa (about 100 mmHg) |
| PaCO2 | 4.5–5.0 kPa (about 34–38 mmHg), normocapnia |
| Systolic blood pressure | At least 100–110 mmHg depending on age |
| CPP | 60–70 mmHg |
| ICP | Treat above 22 mmHg |
| Sodium | 140–145 mmol/L; avoid hyponatraemia |
| Glucose | About 6–10 mmol/L; avoid hypoglycaemia |
| Temperature | Normothermia; treat fever actively |
| Haemoglobin | Above 7 g/dL (higher thresholds are sometimes used) |

**General measures**: nurse with the head elevated 30 degrees in a neutral position; avoid tight tracheal tube ties and cervical collars that obstruct jugular venous drainage; give adequate sedation and analgesia (propofol or midazolam with fentanyl or morphine); use isotonic fluids such as 0.9% saline and avoid hypotonic fluids such as 5% dextrose, which worsen cerebral oedema.`,
        },
        {
          title: `ICP monitoring`,
          content: `The BTF guideline recommends management of severe TBI using information from ICP monitoring to reduce in-hospital and two-week mortality. Monitoring is commonly indicated in salvageable patients with severe TBI and an abnormal CT, and in those with a normal CT who have two or more of: age over 40, motor posturing, or systolic pressure below 90 mmHg. These selection criteria come from the third edition; the fourth edition kept them as guidance but found too little evidence to restate them as a formal recommendation.

In advanced centres ICP is often combined with other monitors (brain tissue oxygen, jugular venous oxygen saturation, continuous EEG and indices of autoregulation) to individualise CPP targets. Their added value for outcome is still being tested in trials, and none is needed to deliver the basic protocol.

Two devices are used. An external ventricular drain is the reference standard and allows therapeutic CSF drainage, but it carries a risk of infection and haemorrhage and can be difficult to insert into compressed ventricles. Intraparenchymal fibre-optic or strain-gauge monitors are easier to place and have lower infection rates but cannot drain CSF.

The BEST:TRIP trial, conducted in Bolivia and Ecuador, randomised patients with severe TBI to management guided by ICP monitoring or by a protocol based on serial imaging and clinical examination. Outcomes did not differ. The trial does not show that ICP is unimportant; rather, that a careful protocol of imaging and examination can be an acceptable alternative where monitoring is unavailable, which is highly relevant to many African hospitals.`,
        },
        {
          title: `Tiered treatment of raised ICP`,
          content: `The Seattle International Severe Traumatic Brain Injury Consensus Conference (SIBICC, 2019) produced a tiered algorithm. Move to a higher tier only when lower-tier measures fail; there is no fixed order within a tier.

| Tier | Measures |
| --- | --- |
| Tier 0 (baseline for all) | Intubation and ventilation; head up 30–45 degrees; sedation and analgesia; normothermia; CPP above 60 mmHg; haemoglobin above 7 g/dL; avoid hyponatraemia; consider seizure prophylaxis for one week |
| Tier 1 | Raise CPP target to 60–70 mmHg; deepen sedation; intermittent mannitol or hypertonic saline; PaCO2 at the lower end of normal; CSF drainage through a ventricular drain; consider EEG for seizures |
| Tier 2 | Mild hypocapnia (PaCO2 4.3–4.7 kPa, about 32–35 mmHg); neuromuscular blockade; MAP challenge to assess autoregulation and adjust CPP |
| Tier 3 | Barbiturate coma (pentobarbital or thiopental) if haemodynamically tolerated; secondary decompressive craniectomy; mild hypothermia (35–36 °C) |

Before escalating, always ask whether a new surgical lesion has developed; a repeat CT is often the most valuable "treatment" for rising ICP.`,
        },
        {
          title: `Osmotherapy and hyperventilation`,
          content: `**Mannitol** is given as 0.25–1 g/kg intravenously over about 15–20 minutes. It acts first by reducing blood viscosity, which improves microcirculatory flow and causes reflex vasoconstriction, and then by an osmotic gradient drawing water from the brain. It causes a diuresis, so it can produce hypovolaemia and hypotension; insert a urinary catheter and replace losses. Avoid it in hypotensive patients and monitor serum osmolality, stopping if it exceeds about 320 mOsm/kg.

**Hypertonic saline** (for example 3% saline 2–5 mL/kg or smaller volumes of more concentrated solutions through a central line) is at least as effective at lowering ICP and expands rather than depletes intravascular volume, which makes it preferable in hypotensive or hypovolaemic patients. Monitor sodium; avoid rises above about 155–160 mmol/L. Guidelines do not firmly prefer one agent over the other.

**Hyperventilation** lowers ICP within minutes but at the cost of cerebral ischaemia. Prophylactic hyperventilation to a PaCO2 of 25 mmHg or below is not recommended, and it should be avoided in the first 24 hours when cerebral blood flow is often already critically low. Brief hyperventilation is justified as a bridge to definitive treatment in a patient with signs of herniation, for example during transfer to theatre.`,
        },
        {
          title: `Drugs: what works and what does not`,
          content: `**Tranexamic acid.** The CRASH-3 trial randomised more than 12,000 patients with TBI within three hours of injury, without major extracranial bleeding, to tranexamic acid 1 g intravenously over 10 minutes followed by 1 g over 8 hours, or placebo. There was a reduction in head-injury-related death in patients with mild and moderate TBI (GCS 9–15), and earlier treatment was more effective. No clear benefit was seen in patients with severe TBI or bilateral unreactive pupils. No increase in vascular occlusive events was found. Many guidelines now recommend tranexamic acid within three hours in mild to moderate TBI with intracranial bleeding; recommendations still differ between guideline bodies.

**Corticosteroids** are contraindicated in TBI. The CRASH trial (2004) of over 10,000 patients showed that methylprednisolone increased mortality.

**Anti-seizure drugs.** Early post-traumatic seizures (within seven days) occur in a significant minority of patients with severe TBI and worsen secondary injury. Phenytoin (loading dose about 15–20 mg/kg intravenously, then maintenance) or levetiracetam for seven days reduces early seizures but does not prevent late epilepsy, so prophylaxis should be stopped after one week unless seizures have occurred. Levetiracetam is increasingly preferred for its tolerability, though evidence that it is superior is limited.

**Hypothermia.** Prophylactic hypothermia did not improve outcome in trials and is not recommended; the Eurotherm3235 trial of hypothermia for raised ICP showed worse outcomes. Fever, however, should be treated.

**Other**: progesterone, magnesium and erythropoietin failed in large trials and are not used.`,
        },
        {
          title: `General ICU care`,
          content: `- **Nutrition**: start enteral feeding early. The BTF guideline recommends achieving basal caloric replacement by the fifth day and at most by the seventh day after injury. Use an orogastric tube if a base of skull fracture is suspected.
- **Venous thromboembolism**: apply mechanical prophylaxis from admission. Start low-molecular-weight heparin once a repeat CT shows that the haemorrhage is stable, usually 24–72 hours after injury, after discussion with the neurosurgeon.
- **Stress ulcer prophylaxis** with a proton pump inhibitor or H2 receptor antagonist in ventilated patients.
- **Glycaemic control**: avoid both hypoglycaemia and marked hyperglycaemia; tight glucose control raises the risk of hypoglycaemia without benefit.
- **Infection prevention**: ventilator care bundles, line care and early tracheostomy in those who will need prolonged ventilation.
- **Eye, skin and pressure area care**, physiotherapy and early contracture prevention.`,
        },
      ],
    },
    {
      title: `Operative Principles`,
      content: `Most operations for TBI are performed by neurosurgeons. However, general surgeons in district and regional hospitals in Africa sometimes must decompress an extradural haematoma to save a life when transfer would take hours. Every surgeon managing trauma should understand the principles below.`,
      subsections: [
        {
          title: `Craniotomy for haematoma`,
          content: `A trauma craniotomy uses a large question-mark or reverse question-mark incision beginning in front of the tragus, passing above the ear and curving forward to the hairline near the midline. This gives access to the frontal, temporal and parietal regions and allows the bone flap to be enlarged into a decompressive craniectomy if the brain swells.

Key steps:

1. Position supine with the head turned and supported, avoiding jugular compression.
2. Raise the scalp flap and control scalp bleeding with clips or diathermy.
3. Make burr holes and connect them to raise a bone flap, then extend the craniectomy low on the temporal side to decompress the middle fossa.
4. For an extradural haematoma, evacuate the clot, find and coagulate the bleeding middle meningeal artery or seal the foramen spinosum, and place dural hitch-up sutures to prevent reaccumulation.
5. For a subdural haematoma, open the dura, evacuate clot by irrigation and suction, and control bleeding from cortical vessels.
6. Replace the bone flap if the brain is slack; leave it out (stored or discarded) if the brain is swollen.`,
        },
        {
          title: `Emergency burr holes without a neurosurgeon`,
          content: `Exploratory burr holes in a deteriorating patient without CT are a measure of last resort where CT and neurosurgery cannot be reached in time. They are most useful when an extradural haematoma is likely: a lucid interval followed by rapid deterioration, a unilateral dilating pupil, and a temporal fracture or scalp swelling. The success of blind burr holes is lower than surgeons hope, so telephone advice from a neurosurgeon should be sought wherever possible, and CT should be obtained if it can be done in time.

The first burr hole is placed on the side of the dilated pupil, or under a fracture or scalp swelling if present, about two finger-breadths above the zygomatic arch and two finger-breadths in front of the tragus (the temporal site). If no clot is found, further holes are made in the frontal and parietal regions on the same side, then on the opposite side. An extradural clot found through a burr hole should be decompressed by enlarging the hole into a small craniectomy with rongeurs, enough to relieve pressure, followed by transfer. Subdural haematoma is rarely adequately treated through burr holes in the acute phase.`,
        },
        {
          title: `Decompressive craniectomy`,
          content: `Decompressive craniectomy removes a large area of skull and opens the dura so that the swollen brain expands outward rather than downward. It lowers ICP reliably; whether it improves functional outcome depends on when and in whom it is done.

| Trial | Population | Main finding |
| --- | --- | --- |
| DECRA (2011) | Diffuse TBI; early, moderate ICP elevation (above 20 mmHg for 15 minutes within an hour despite first-tier treatment) | Bifrontal craniectomy lowered ICP and ICU stay but gave worse functional outcome at six months |
| RESCUE-ICP (2016) | Refractory ICP above 25 mmHg after tiered treatment | Craniectomy reduced mortality but increased vegetative state and severe disability; at 12 months more survivors had reached upper severe disability or better (independent at home) |
| RESCUE-ASDH (2023) | Acute subdural haematoma needing evacuation | Craniectomy and craniotomy gave similar outcomes at 12 months |

The BTF guideline recommends a large frontotemporoparietal craniectomy (not less than 12 by 15 cm or 15 cm in diameter) over a small one, and does not recommend bifrontal craniectomy for early, modest ICP elevation in diffuse injury. The decision about craniectomy for refractory ICP must include an honest discussion with the family that survival may be with severe disability.

After craniectomy the bone flap is replaced or a custom implant inserted (cranioplasty) weeks to months later. Complications include infection, subdural hygroma, hydrocephalus, and the "syndrome of the trephined" (headache, dizziness and neurological decline due to atmospheric pressure on the unprotected brain), which improves after cranioplasty.`,
        },
      ],
    },
    {
      title: `Complications, Prognosis and Outcome`,
      content: `Complications may be neurological or systemic, early or late. Many are predictable and can be prevented or detected early by protocol. Outcome is measured with standard scales and estimated with validated prognostic models, and rehabilitation begins in intensive care.`,
      subsections: [
        {
          title: `Neurological complications`,
          content: `- **Post-traumatic seizures**: early seizures (within the first week) and late seizures. Late epilepsy is more likely after penetrating injury, depressed fractures with dural tear, contusions, subdural haematoma requiring surgery and early seizures. Late seizures are treated as epilepsy.
- **Post-traumatic hydrocephalus**: communicating hydrocephalus may develop weeks to months after injury, especially after SAH or craniectomy; suspect it when recovery stalls or reverses. Treatment is CSF shunting.
- **Infection**: meningitis after CSF leak or penetrating injury, wound infection, subdural empyema and brain abscess.
- **Delayed haematoma**: a contusion or haematoma not present on the first CT may appear on the second, particularly with coagulopathy.
- **Carotid–cavernous fistula**: pulsatile proptosis, chemosis, a bruit and ophthalmoplegia after basal skull fracture.
- **Cranial nerve injuries**: anosmia (olfactory nerves sheared at the cribriform plate, frequently permanent), visual loss from optic nerve injury, and facial nerve palsy.
- **Cognitive, behavioural and psychiatric sequelae**: impaired memory and attention, personality change, depression, anxiety and post-traumatic stress disorder.`,
        },
        {
          title: `Sodium and endocrine disorders`,
          content: `Disturbances of sodium are common after TBI and worsen cerebral oedema when sodium falls.

| Feature | SIADH | Cerebral salt wasting | Diabetes insipidus |
| --- | --- | --- | --- |
| Serum sodium | Low | Low | High |
| Volume status | Euvolaemic or mildly expanded | Hypovolaemic | Hypovolaemic if not drinking |
| Urine output | Normal or low | High | Very high, dilute |
| Urine sodium | High | Very high | Low |
| Treatment | Fluid restriction (cautiously in TBI); hypertonic saline if severe | Replace salt and water; fludrocortisone in some cases | Desmopressin; replace water |

Fluid restriction is risky in TBI because hypovolaemia threatens cerebral perfusion; many units use hypertonic saline or salt replacement instead. Diabetes insipidus after severe TBI suggests damage to the hypothalamus or pituitary stalk and is a poor prognostic sign; it is also seen in brainstem death. Anterior hypopituitarism is under-recognised after moderate and severe TBI and should be considered in survivors with fatigue, hypotension or hyponatraemia.`,
        },
        {
          title: `Systemic complications`,
          content: `- **Respiratory**: aspiration pneumonia, ventilator-associated pneumonia, neurogenic pulmonary oedema and acute respiratory distress syndrome.
- **Coagulopathy**: TBI-associated coagulopathy, worsened by hypothermia, acidosis and haemodilution.
- **Paroxysmal sympathetic hyperactivity**: episodes of tachycardia, hypertension, hyperthermia, sweating and posturing in patients with severe diffuse injury; treated with opioids, beta-blockers, gabapentin and other agents.
- **Venous thromboembolism**: high risk because of immobility and coagulation changes.
- **Gastrointestinal**: stress ulceration (Cushing ulcer).
- **Pressure ulcers, contractures and heterotopic ossification** in prolonged immobility.`,
        },
        {
          title: `Prognosis and outcome scales`,
          content: `Outcome after TBI is described with the Glasgow Outcome Scale (GOS) or its extended version (GOSE), usually measured six months after injury.

| GOS | Category | Description |
| --- | --- | --- |
| 1 | Death | – |
| 2 | Vegetative state | Wakeful but unaware; no meaningful responses |
| 3 | Severe disability | Conscious but dependent on others for daily support |
| 4 | Moderate disability | Independent at home but disabled; may not return to previous work |
| 5 | Good recovery | Resumes normal life, possibly with minor deficits |

The GOSE divides severe disability, moderate disability and good recovery into upper and lower bands, giving eight categories.

The strongest predictors of poor outcome are older age, low GCS motor score, bilaterally unreactive pupils, hypoxia and hypotension, CT features (compressed basal cisterns, midline shift, traumatic SAH and the Rotterdam or Marshall category), and abnormal glucose and haemoglobin. Two well-validated online models combine these: the IMPACT model, derived from trial and observational data mostly from high-income countries, and the CRASH model, derived from a trial that included many patients in low- and middle-income countries, with separate equations for each setting.

Models estimate risk in groups and must not be used alone to withdraw treatment in an individual patient. Early prognostication, particularly in the first 72 hours, is unreliable, and premature withdrawal of treatment becomes a self-fulfilling prophecy.

Brainstem death may follow severe TBI. Its diagnosis follows national codes of practice: preconditions (known cause, exclusion of reversible causes such as drugs, hypothermia and metabolic or endocrine disturbance) followed by formal testing of brainstem reflexes and apnoea by two experienced doctors.`,
        },
        {
          title: `Rehabilitation`,
          content: `Rehabilitation begins in intensive care and continues for months or years. A multidisciplinary team (physiotherapy, occupational therapy, speech and language therapy, neuropsychology, nursing, social work) addresses mobility, swallowing, communication, cognition, behaviour, and return to education and work. Families need education and support because the hidden cognitive and behavioural consequences often place more strain on them than physical disability does. In Nigeria, formal rehabilitation services are limited, and much rehabilitation falls on families; early teaching of carers before discharge is therefore part of good surgical care.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Children, older people, patients on anticoagulants and pregnant women differ in their mechanisms, their physiology and the evidence that guides care.`,
      subsections: [
        {
          title: `Children`,
          content: `Children have a large head relative to the body, a thinner skull, a more pliable brain and, in infants, open fontanelles and sutures that allow some expansion before ICP rises. Infants can lose enough blood into an intracranial or subgaleal haematoma to become shocked. Diffuse swelling is more common than mass lesions.

The GCS is modified for preverbal children: the verbal score rewards appropriate words or social smile (5), cries but consolable (4), persistently irritable (3), restless and agitated (2) and none (1).

The **PECARN rules** identify children at very low risk who do not need CT.

| Age | Recommend CT | Observation or CT (shared decision) |
| --- | --- | --- |
| Under 2 years | GCS 14 or less, other altered mental status, palpable skull fracture | Occipital, parietal or temporal scalp haematoma; loss of consciousness for 5 seconds or more; severe mechanism; not acting normally per parent |
| 2 years and over | GCS 14 or less, other altered mental status, signs of basal skull fracture | Any loss of consciousness, vomiting, severe mechanism, severe headache |

Children with none of the features are at very low risk. Consider **non-accidental injury** in any infant with TBI: an inconsistent or changing history, a delay in presentation, subdural haematomas of different ages, retinal haemorrhages, and fractures of different ages require a skeletal survey, ophthalmology review and safeguarding referral. Blood pressure targets are age-appropriate, and hypotension in a child is a late sign of shock.`,
        },
        {
          title: `Older and anticoagulated patients`,
          content: `Older people suffer TBI mostly from ground-level falls. Brain atrophy allows a large subdural haematoma to accumulate before signs appear, so a GCS of 15 is less reassuring than in a young adult. Many take anticoagulant or antiplatelet drugs, which increase the risk and size of haemorrhage.

For patients on anticoagulants with intracranial haemorrhage, reverse anticoagulation immediately:

- **Warfarin**: four-factor prothrombin complex concentrate (dose by INR and weight) and vitamin K 5–10 mg intravenously; fresh frozen plasma if prothrombin complex concentrate is unavailable, accepting the larger volume and slower correction.
- **Dabigatran**: idarucizumab 5 g intravenously.
- **Factor Xa inhibitors (apixaban, rivaroxaban)**: andexanet alfa where available, or prothrombin complex concentrate.
- **Antiplatelet drugs**: there is no proven reversal; platelet transfusion is not routinely recommended but may be considered before surgery.

Older patients have worse outcomes at every level of severity, but age alone should not decide whether a patient receives surgery; frailty and pre-injury function matter more.`,
        },
        {
          title: `Pregnancy`,
          content: `Resuscitation of the mother is the best treatment for the fetus. After about 20 weeks' gestation, relieve aortocaval compression by manual displacement of the uterus to the left or a left lateral tilt with spinal precautions. Physiological changes (a higher heart rate, lower blood pressure and lower PaCO2 of about 4 kPa in late pregnancy) must be taken into account when setting targets; a "normal" PaCO2 of 5 kPa represents relative hypercapnia in a pregnant woman.

CT of the head is essential when indicated and the fetal radiation dose is negligible. Involve obstetricians early, monitor the fetus when viable, give anti-D immunoglobulin to Rh-negative women, and remember that eclampsia can mimic or complicate TBI with seizures and reduced consciousness. Mannitol crosses the placenta and can cause fetal dehydration; hypertonic saline is often preferred, though evidence in pregnancy is limited. Perimortem caesarean section is considered in maternal cardiac arrest after about 20 weeks.`,
        },
      ],
    },
    {
      title: `TBI Care in Resource-Limited Settings`,
      content: `Most of the world's TBI occurs where CT, ICP monitors, intensive care beds and neurosurgeons are scarce. Good outcomes are still possible if the basics are done consistently.`,
      subsections: [
        {
          title: `Practical priorities`,
          content: `- **Prevention**: helmet use by motorcycle riders and passengers, enforcement of traffic regulations, speed control, safer roads and pedestrian crossings, and measures against drink-driving. National road traffic regulations require crash helmets, but compliance, especially among passengers, is inconsistent.
- **Pre-hospital care**: teaching first responders and commercial drivers to clear the airway, place unconscious victims in a safe position and keep the neck aligned has been shown to improve trauma outcomes in low-income settings.
- **Triage and repeated GCS**: the cheapest monitor of the brain is a nurse or doctor recording GCS and pupils accurately and acting on change.
- **Protect against secondary injury**: oxygen, airway positioning or intubation, control of bleeding, avoidance of hypotonic fluids, glucose checks, head elevation, treatment of fever and seizures. None of these requires sophisticated equipment.
- **Imaging**: where CT must be paid for before it is done, hospitals should have mechanisms for emergency scanning before payment for patients who need urgent surgery. Prioritise CT for patients in whom the result will change management.
- **Protocols without ICP monitoring**: the CREVICE consensus (Consensus Revised Imaging and Clinical Examination) provides an algorithm for treating presumed raised ICP based on serial clinical examination and CT where monitoring is not available, building on the BEST:TRIP experience.
- **Transfer**: stabilise before transfer, intubate a patient with GCS 8 or below if skills allow, send a doctor or trained nurse with the patient, and communicate directly with the receiving neurosurgeon.
- **Training**: courses such as ATLS and Primary Trauma Care, and regional neurosurgical training, increase the number of clinicians able to deliver these basics.`,
        },
        {
          title: `When the general surgeon must operate`,
          content: `The decision to operate on the head without a neurosurgeon should be rare and deliberate. It is justified when a patient has a clear surgical lesion on CT (or strong clinical evidence of an extradural haematoma without CT), is deteriorating, and cannot reach a neurosurgeon in time. Seek telephone or image-sharing advice from the nearest neurosurgical unit; many Nigerian neurosurgeons will review CT images sent through messaging apps, with appropriate patient consent and data protection.

The general surgeon's role is limited to life-saving decompression and haemostasis: evacuating an extradural haematoma through an enlarged burr hole or small craniotomy, elevating a contaminated depressed fracture, and debridement and closure of open wounds. Acute subdural haematoma with brain swelling and any lesion near a major venous sinus are much more hazardous. After surgery, arrange transfer for definitive neurosurgical and intensive care.`,
        },
      ],
    },
  ],

  keyPoints: [
    `TBI is brain dysfunction or pathology caused by an external force; most deaths in those who reach hospital involve preventable secondary injury.`,
    `A single episode of hypotension or hypoxia roughly doubles mortality after severe TBI, so airway, breathing and circulation come first.`,
    `Record GCS components, not just the total; the best motor response is the most prognostic, and any sustained fall, especially in the motor score, demands urgent review and usually repeat CT.`,
    `Severity: mild GCS 13–15, moderate 9–12, severe 3–8; intubate patients with GCS 8 or below or a threatened airway.`,
    `CPP = MAP − ICP; in severe TBI treat ICP above 22 mmHg and aim for CPP 60–70 mmHg and systolic pressure of at least 100–110 mmHg.`,
    `Use validated rules (Canadian CT Head Rule, NICE, PECARN) to select patients with mild TBI for CT; all moderate and severe TBI needs CT.`,
    `Extradural haematoma is biconvex, usually arterial and often temporal; evacuate any over 30 mL regardless of GCS, and outcome after prompt surgery is excellent.`,
    `Acute subdural haematoma is crescentic with severe underlying brain injury; evacuate if over 10 mm thick or causing over 5 mm shift.`,
    `Chronic subdural haematoma in the elderly is drained by burr holes with a subdural drain; dexamethasone worsens outcome.`,
    `Steroids are harmful in TBI (CRASH); tranexamic acid within three hours reduces head-injury death in mild and moderate TBI (CRASH-3).`,
    `Seizure prophylaxis for seven days reduces early seizures only; prophylactic hypothermia and prolonged hyperventilation are not recommended.`,
    `Decompressive craniectomy lowers ICP; it improves survival in refractory intracranial hypertension but at the cost of more severe disability.`,
    `In resource-limited settings, serial clinical examination with imaging (BEST:TRIP, CREVICE) is an acceptable alternative to ICP monitoring.`,
  ],

  examTips: [
    `When asked to "classify" TBI, give three axes: severity (GCS), mechanism (blunt, penetrating, blast) and morphology (fractures and focal or diffuse intracranial lesions), and then mention the Marshall CT classification.`,
    `Be able to draw and explain the Monro–Kellie pressure–volume curve and to state the CPP equation with current BTF targets (ICP above 22 mmHg treated, CPP 60–70 mmHg).`,
    `Know the numbers for surgery: extradural over 30 mL; subdural over 10 mm thick or over 5 mm shift; contusion over 50 mL, or over 20 mL with GCS 6–8 and shift or cisternal compression.`,
    `In clinical cases, describe the primary survey first and say explicitly that hypotension is from bleeding elsewhere until proved otherwise.`,
    `Quote the landmark trials with one-line conclusions: CRASH (steroids harmful), CRASH-3 (tranexamic acid helps mild and moderate TBI), DECRA and RESCUE-ICP (craniectomy), BEST:TRIP (ICP monitoring versus imaging and examination), Dex-CSDH (steroids harmful in chronic subdural).`,
    `For a "practice in our environment" question, discuss motorcycle crashes and helmets, late presentation, CT access and payment, shortage of neurosurgeons and ICU beds, emergency burr holes and rehabilitation by families.`,
  ],

  clinicalPearls: [
    `A patient who "talks and dies" has an expanding mass lesion, usually an extradural haematoma or temporal contusion, until proved otherwise; a lucid interval is a warning, not a reassurance.`,
    `Never attribute a reduced GCS to alcohol in a head-injured patient until CT has excluded a structural lesion; drunk patients also have haematomas.`,
    `The dilated pupil is a more reliable lateralising sign than the hemiparesis, which can be falsely localising (Kernohan notch).`,
    `Hypotension in an adult with TBI is almost never due to the head injury: look for bleeding in the chest, abdomen, pelvis, long bones and scalp.`,
    `Rising ICP should prompt a repeat CT before escalating medical treatment; a new surgical lesion is the most treatable cause.`,
    `An elderly patient with confusion and fluctuating weakness after a minor or forgotten fall may have a chronic subdural haematoma, a curable cause of apparent dementia or stroke.`,
    `Do not pass a nasogastric tube in suspected anterior skull base fracture; use the oral route.`,
    `Restlessness in a head-injured patient may be a full bladder, pain or hypoxia; check these before giving sedatives that cloud the neurological examination.`,
  ],

  commonMistakes: [
    `Recording only the GCS total, or guessing a verbal score in an intubated patient, which makes the trend impossible to interpret.`,
    `Giving dexamethasone or other corticosteroids for "cerebral oedema" after trauma, despite clear evidence of harm.`,
    `Hyperventilating every patient with severe TBI routinely and for long periods, causing cerebral ischaemia; it is a brief bridge for herniation only.`,
    `Accepting permissive hypotension in a polytrauma patient who also has a significant TBI, or resuscitating with 5% dextrose, which worsens oedema.`,
    `Transferring an unstable patient with GCS 8 or below without securing the airway and without a doctor or trained escort.`,
    `Continuing phenytoin or levetiracetam prophylaxis indefinitely after the first week in a patient who has never had a seizure.`,
    `Using prognostic models or early findings in the first day to withdraw treatment in an individual patient, creating a self-fulfilling prophecy.`,
    `Removing an impaled object in the emergency department rather than in theatre with control of the vessels and sinuses it may be plugging.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Carney N, Totten AM, O'Reilly C, et al. Guidelines for the Management of Severe Traumatic Brain Injury, Fourth Edition. Neurosurgery. 2017;80(1):6–15.`,
    `Bullock MR, Chesnut R, Ghajar J, et al. Guidelines for the surgical management of traumatic brain injury. Neurosurgery. 2006;58(3 Suppl).`,
    `Hawryluk GWJ, Aguilera S, Buki A, et al. A management algorithm for patients with intracranial pressure monitoring: the Seattle International Severe Traumatic Brain Injury Consensus Conference (SIBICC). Intensive Care Med. 2019;45(12):1783–1794.`,
    `National Institute for Health and Care Excellence. Head injury: assessment and early management (NG232). London: NICE; 2023.`,
    `Teasdale G, Jennett B. Assessment of coma and impaired consciousness: a practical scale. Lancet. 1974;2(7872):81–84.`,
    `Stiell IG, Wells GA, Vandemheen K, et al. The Canadian CT Head Rule for patients with minor head injury. Lancet. 2001;357(9266):1391–1396.`,
    `Kuppermann N, Holmes JF, Dayan PS, et al. Identification of children at very low risk of clinically-important brain injuries after head trauma: a prospective cohort study. Lancet. 2009;374(9696):1160–1170.`,
    `Marshall LF, Marshall SB, Klauber MR, et al. A new classification of head injury based on computerized tomography. J Neurosurg. 1991;75(Suppl):S14–S20.`,
    `CRASH trial collaborators. Effect of intravenous corticosteroids on death within 14 days in 10008 adults with clinically significant head injury (MRC CRASH trial): randomised placebo-controlled trial. Lancet. 2004;364(9442):1321–1328.`,
    `CRASH-3 trial collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3): a randomised, placebo-controlled trial. Lancet. 2019;394(10210):1713–1723.`,
    `Cooper DJ, Rosenfeld JV, Murray L, et al. Decompressive craniectomy in diffuse traumatic brain injury. N Engl J Med. 2011;364(16):1493–1502.`,
    `Hutchinson PJ, Kolias AG, Timofeev IS, et al. Trial of decompressive craniectomy for traumatic intracranial hypertension. N Engl J Med. 2016;375(12):1119–1130.`,
    `Chesnut RM, Temkin N, Carney N, et al. A trial of intracranial-pressure monitoring in traumatic brain injury. N Engl J Med. 2012;367(26):2471–2481.`,
    `Hutchinson PJ, Edlmann E, Bulters D, et al. Trial of dexamethasone for chronic subdural hematoma. N Engl J Med. 2020;383(27):2616–2627.`,
    `Dewan MC, Rattani A, Gupta S, et al. Estimating the global incidence of traumatic brain injury. J Neurosurg. 2019;130(4):1080–1097.`,
    `Maas AIR, Menon DK, Manley GT, et al. Traumatic brain injury: progress and challenges in prevention, clinical care, and research. Lancet Neurol. 2022;21(11):1004–1060.`,
    `Chesnut RM, Marshall LF, Klauber MR, et al. The role of secondary brain injury in determining outcome from severe head injury. J Trauma. 1993;34(2):216–222.`,
    `Santarius T, Kirkpatrick PJ, Ganesan D, et al. Use of drains versus no drains after burr-hole evacuation of chronic subdural haematoma: a randomised controlled trial. Lancet. 2009;374(9695):1067–1073.`,
    `Hutchinson PJ, Adams H, Mohan M, et al. Decompressive craniectomy versus craniotomy for acute subdural hematoma. N Engl J Med. 2023;388(24):2219–2229.`,
    `Chesnut RM, Temkin N, Videtta W, et al. Consensus-based management protocol (CREVICE protocol) for the treatment of severe traumatic brain injury based on imaging and clinical examination for use when intracranial pressure monitoring is not employed. J Neurotrauma. 2020.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 24-year-old commercial motorcyclist is brought in after a collision. He opens his eyes to pressure on the fingernail, makes incomprehensible sounds, and withdraws his arm from a painful stimulus. What is his Glasgow Coma Scale score?`,
      options: [
        `E1 V2 M4 = 7`,
        `E2 V3 M4 = 9`,
        `E2 V2 M4 = 8`,
        `E2 V2 M5 = 9`,
        `E3 V2 M3 = 8`,
      ],
      correctAnswer: 2,
      explanation: `Eye opening to pressure scores 2, incomprehensible sounds score 2 and withdrawal (normal flexion) scores 4, giving 8: severe TBI requiring airway protection. Option D scores withdrawal as localising, which would require the hand to move towards the stimulus above the clavicle. Option B confuses incomprehensible sounds with inappropriate words (3). Option E mislabels eye opening to pressure as to sound and the withdrawal as abnormal flexion. Always record the components because the motor score carries the most prognostic weight.`,
    },
    {
      id: 'q2',
      question: `A 19-year-old student was struck on the left side of his head by a football goalpost. He was briefly unconscious, then talked normally for two hours before becoming drowsy. Now his GCS is 9 and his left pupil is dilated and sluggish. CT shows a 45 mL biconvex hyperdense collection in the left temporal region with 7 mm midline shift. What is the most appropriate next step?`,
      options: [
        `Immediate craniotomy and evacuation of the haematoma`,
        `Admission to intensive care with ICP monitoring and repeat CT in six hours`,
        `Intravenous mannitol and observation for improvement before deciding on surgery`,
        `Intravenous dexamethasone and transfer the next morning`,
        `Intravenous tranexamic acid alone and serial neurological observations`,
      ],
      correctAnswer: 0,
      explanation: `This is an extradural haematoma over 30 mL with mass effect and signs of uncal herniation, so it must be evacuated immediately regardless of GCS; outcome after prompt surgery is excellent. Mannitol may be given as a bridge on the way to theatre, but waiting to see whether he improves wastes critical time. ICP monitoring and repeat CT are appropriate only for small lesions. Dexamethasone is harmful in TBI. Tranexamic acid does not replace evacuation of a surgical haematoma.`,
    },
    {
      id: 'q3',
      question: `A 30-year-old woman is admitted after a road traffic crash with a GCS of 7. She is intubated and ventilated. Her ICP is 18 mmHg and her mean arterial pressure is 70 mmHg. According to current BTF guidance, which statement about her management is most accurate?`,
      options: [
        `Her ICP exceeds the treatment threshold and needs osmotherapy`,
        `Her CPP of 88 mmHg is too high and should be lowered`,
        `She should be hyperventilated to a PaCO2 of 25 mmHg to prevent rises in ICP`,
        `Her CPP is adequate and no change is needed to blood pressure`,
        `Her CPP of 52 mmHg is below target and should be raised towards 60–70 mmHg`,
      ],
      correctAnswer: 4,
      explanation: `CPP equals MAP minus ICP, so 70 minus 18 gives 52 mmHg, below the BTF target of 60–70 mmHg; restore volume and use vasopressors if needed. Her ICP of 18 mmHg is below the treatment threshold of 22 mmHg, so osmotherapy for ICP is not the priority. Option B adds rather than subtracts ICP. Prophylactic hyperventilation to 25 mmHg causes cerebral ischaemia and is not recommended. Option D overlooks the inadequate perfusion pressure.`,
    },
    {
      id: 'q4',
      question: `A 35-year-old man is brought in after a motorcycle crash with a GCS of 7, a heart rate of 130 per minute and a blood pressure of 78/40 mmHg. His abdomen is distended. What is the most likely cause of his hypotension?`,
      options: [
        `Cushing response from raised intracranial pressure`,
        `Haemorrhage from an intra-abdominal injury`,
        `Neurogenic shock from the head injury itself`,
        `Diabetes insipidus causing hypovolaemia`,
        `Sedative drugs given at the scene`,
      ],
      correctAnswer: 1,
      explanation: `In adults, hypotension with tachycardia after TBI is due to haemorrhage elsewhere until proved otherwise, and the distended abdomen points to intra-abdominal bleeding. The Cushing response causes hypertension and bradycardia, not hypotension with tachycardia. Isolated brain injury rarely causes shock except terminally. Neurogenic shock follows high spinal cord injury and causes bradycardia. Diabetes insipidus develops over hours and does not explain an acutely distended abdomen. Control of the bleeding is the priority, because hypotension doubles mortality.`,
    },
    {
      id: 'q5',
      question: `A 72-year-old retired teacher on warfarin for atrial fibrillation has become increasingly confused over three weeks and has a mild right-sided weakness that varies from day to day. Her family recall a minor fall a month ago. CT shows a left-sided crescentic hypodense collection with 8 mm midline shift. Her INR is 3.1. After reversing her anticoagulation, what is the most appropriate treatment?`,
      options: [
        `Oral dexamethasone for four weeks with repeat CT`,
        `Large trauma craniotomy with removal of the bone flap`,
        `Conservative treatment with tranexamic acid`,
        `Burr hole drainage with irrigation and a subdural drain`,
        `Intravenous mannitol and observation`,
      ],
      correctAnswer: 3,
      explanation: `This is a symptomatic chronic subdural haematoma with mass effect. Burr hole drainage with irrigation and a subdural drain for about two days is standard; the drain roughly halved recurrence in a landmark trial. Dexamethasone worsened functional outcome in the Dex-CSDH trial. A decompressive craniotomy is unnecessary because the collection is liquid and the brain is atrophic, not swollen. Tranexamic acid alone does not relieve mass effect. Mannitol has no role in chronic subdural haematoma.`,
    },
    {
      id: 'q6',
      question: `A 40-year-old man with severe TBI has a sustained ICP of 26 mmHg despite sedation, head elevation and normothermia. His systolic blood pressure is 85 mmHg, his urine output is high and his serum sodium is 138 mmol/L. Which osmotic agent is most appropriate?`,
      options: [
        `Hypertonic saline`,
        `Mannitol 1 g/kg`,
        `5% dextrose infusion`,
        `Intravenous furosemide`,
        `Intravenous methylprednisolone`,
      ],
      correctAnswer: 0,
      explanation: `Hypertonic saline lowers ICP and expands intravascular volume, so it is preferred in a hypotensive, hypovolaemic patient. Mannitol causes an osmotic diuresis that can worsen hypotension and lower CPP. Five per cent dextrose is hypotonic once the glucose is metabolised and worsens cerebral oedema. Furosemide causes further volume loss without a reliable effect on ICP. Methylprednisolone increased mortality in the CRASH trial and has no place in the management of TBI.`,
    },
    {
      id: 'q7',
      question: `A 28-year-old man arrives 90 minutes after an assault. His GCS is 13 and CT shows a small left frontal contusion with traumatic subarachnoid blood. There is no extracranial bleeding. Which drug, given now, has randomised trial evidence of reducing head-injury-related death in patients like him?`,
      options: [
        `Nimodipine 60 mg orally every four hours`,
        `Dexamethasone 8 mg intravenously`,
        `Tranexamic acid 1 g intravenously over 10 minutes, then 1 g over 8 hours`,
        `Levetiracetam 500 mg intravenously twice daily`,
        `Progesterone infusion for 72 hours`,
      ],
      correctAnswer: 2,
      explanation: `CRASH-3 showed that tranexamic acid given within three hours reduced head-injury-related death in mild to moderate TBI with intracranial bleeding, with greater benefit when given early. Nimodipine has not improved outcome in traumatic subarachnoid haemorrhage. Dexamethasone and other steroids increase mortality. Levetiracetam may reduce early seizures but has no proven effect on mortality. Progesterone failed to improve outcome in large phase 3 trials.`,
    },
    {
      id: 'q8',
      question: `A 33-year-old woman fell from a moving bus. She had a brief loss of consciousness and remembers the fall. Two hours later her GCS is 15, she has vomited once and has no neurological deficit. She takes no regular medication. Using the Canadian CT Head Rule, which feature, if present, would place her in the high-risk group for neurosurgical intervention?`,
      options: [
        `A single episode of vomiting`,
        `Loss of consciousness lasting less than one minute`,
        `Fall from a height of less than 3 feet`,
        `Headache at the site of impact`,
        `Bruising behind the ear over the mastoid process`,
      ],
      correctAnswer: 4,
      explanation: `Mastoid bruising (Battle sign) is a sign of basal skull fracture, one of the high-risk criteria in the Canadian CT Head Rule. The rule requires vomiting on two or more occasions, so a single episode does not qualify. Brief loss of consciousness is an entry criterion for the rule rather than a risk factor. A fall of less than 3 feet is not a dangerous mechanism. Localised headache is not one of the criteria.`,
    },
    {
      id: 'q9',
      question: `A 25-year-old man with severe TBI after a road crash is in intensive care. His ICP has been above 25 mmHg for several hours despite tier 1 and tier 2 measures, and repeat CT shows diffuse swelling with no new mass lesion. The family asks about decompressive craniectomy. Which statement best summarises the RESCUE-ICP trial findings?`,
      options: [
        `Craniectomy reduced ICP but increased mortality`,
        `Craniectomy reduced mortality, but more survivors were vegetative or severely disabled`,
        `Craniectomy produced better functional outcome than medical care in all survivors`,
        `Craniectomy had no effect on ICP or mortality`,
        `Small craniectomies were as effective as large ones`,
      ],
      correctAnswer: 1,
      explanation: `RESCUE-ICP found that decompressive craniectomy for refractory intracranial hypertension reduced mortality at six months but increased the proportion of survivors in a vegetative state or with severe disability; at 12 months more patients were independent at home. Mortality was lower, not higher. The benefit was not universal, which is why families must be counselled honestly. Craniectomy reliably lowers ICP. Guidelines recommend large frontotemporoparietal flaps over small ones.`,
    },
    {
      id: 'q10',
      question: `A 22-year-old man is unconscious immediately after a high-speed car crash and remains with a GCS of 5. His blood pressure and oxygenation have been normal throughout. CT shows a few small haemorrhages at the grey–white junction and in the corpus callosum with no mass effect. What is the most likely diagnosis?`,
      options: [
        `Acute extradural haematoma`,
        `Chronic subdural haematoma`,
        `Hypoxic–ischaemic encephalopathy`,
        `Diffuse axonal injury`,
        `Isolated traumatic subarachnoid haemorrhage`,
      ],
      correctAnswer: 3,
      explanation: `Coma from the moment of a high-energy rotational injury with small haemorrhages at the grey–white junction and corpus callosum, without mass effect, is characteristic of diffuse axonal injury. An extradural haematoma would show a biconvex mass. A chronic subdural haematoma develops over weeks. Hypoxic–ischaemic injury is unlikely with normal blood pressure and oxygenation. Isolated traumatic subarachnoid blood rarely causes deep coma and would appear in the sulci rather than the corpus callosum.`,
    },
    {
      id: 'q11',
      question: `A 45-year-old man with TBI, intubated and ventilated after his GCS fell, suddenly develops a dilated right pupil and left-sided weakness. While he is being prepared for repeat CT and theatre, which measure is an appropriate temporary bridge?`,
      options: [
        `Prolonged hyperventilation to a PaCO2 of 3 kPa for 24 hours`,
        `Brief hyperventilation to a PaCO2 of about 4–4.5 kPa`,
        `Lumbar puncture to drain cerebrospinal fluid`,
        `Lowering the head of the bed to flat to improve cerebral blood flow`,
        `Intravenous 5% dextrose to correct dehydration`,
      ],
      correctAnswer: 1,
      explanation: `Signs of uncal herniation justify brief hyperventilation, together with osmotherapy, as a bridge to definitive treatment. Prolonged or deep hyperventilation causes cerebral ischaemia and is not recommended. Lumbar puncture in the presence of a mass lesion can precipitate tonsillar herniation. Lying flat impairs venous drainage and raises ICP; the head should be elevated 30 degrees. Hypotonic fluids such as 5% dextrose worsen cerebral oedema.`,
    },
    {
      id: 'q12',
      question: `A 31-year-old woman with severe TBI is ventilated in intensive care. She has had no seizures. On the eighth day after injury, she is still receiving levetiracetam started on admission. What is the most appropriate action?`,
      options: [
        `Continue levetiracetam for one year to prevent late epilepsy`,
        `Switch to phenytoin, which prevents late seizures`,
        `Double the dose because the risk of seizures increases after one week`,
        `Continue until she is discharged from hospital`,
        `Stop levetiracetam because prophylaxis beyond the first week does not prevent late seizures`,
      ],
      correctAnswer: 4,
      explanation: `Prophylaxis for seven days reduces early post-traumatic seizures but does not prevent late epilepsy, so it should be stopped after one week in a patient who has had no seizures. Neither phenytoin nor levetiracetam prevents late seizures, so long-term or until-discharge prophylaxis exposes her to side effects without benefit. Doubling the dose has no rationale. Late seizures, if they occur, are treated as epilepsy.`,
    },
    {
      id: 'q13',
      question: `A 26-year-old man has clear fluid dripping from his nose after a fall onto his face. CT shows a fracture of the anterior cranial fossa with a small amount of intracranial air. He is alert. Which management is most appropriate initially?`,
      options: [
        `Head elevation, avoidance of nose-blowing, observation and confirmation with beta-2 transferrin`,
        `Prophylactic antibiotics for two weeks`,
        `Insertion of a nasogastric tube for feeding and decompression`,
        `Immediate craniotomy and dural repair`,
        `Nasal packing to stop the leak`,
      ],
      correctAnswer: 0,
      explanation: `Most traumatic CSF leaks stop within one to two weeks with conservative measures, and beta-2 transferrin confirms the fluid is CSF. Systematic reviews have not shown that prophylactic antibiotics reduce meningitis after basal skull fracture. A nasogastric tube can pass through the fractured skull base into the brain and is contraindicated. Surgical repair is reserved for persistent leaks. Nasal packing does not seal the dura and may raise the risk of infection.`,
    },
    {
      id: 'q14',
      question: `A 10-month-old infant is brought by his father, who says he rolled off a bed. The infant is irritable. CT shows bilateral subdural collections of different densities, and fundoscopy shows retinal haemorrhages. What is the most important next step in addition to neurosurgical referral?`,
      options: [
        `Discharge with head injury advice once he is feeding`,
        `Repeat CT in one week before any other action`,
        `Start long-term anticonvulsants`,
        `Skeletal survey and safeguarding referral for suspected non-accidental injury`,
        `Lumbar puncture to exclude meningitis`,
      ],
      correctAnswer: 3,
      explanation: `Subdural collections of different ages with retinal haemorrhages in an infant whose history (rolling off a bed) does not explain the injuries are strongly suggestive of abusive head trauma. A skeletal survey, ophthalmology review and safeguarding referral are mandatory. Discharging the infant could return him to danger. Delaying action for a repeat scan is inappropriate. Long-term anticonvulsants are not indicated without seizures. Lumbar puncture is not the next step and may be hazardous with mass lesions.`,
    },
    {
      id: 'q15',
      question: `A 38-year-old trader is struck on the head by a stone thrown during a riot. He is alert with GCS 15. There is a 4 cm scalp laceration and CT shows a compound depressed fracture of the right parietal bone, depressed by 12 mm, with a small amount of underlying pneumocephalus and no haematoma. What is the most appropriate management?`,
      options: [
        `Suture the scalp in the emergency department and discharge`,
        `Conservative management with oral antibiotics only`,
        `Operative debridement and elevation of the fracture with antibiotics`,
        `Seizure prophylaxis for one year as the main intervention`,
        `Elevate the fracture only if late epilepsy develops`,
      ],
      correctAnswer: 2,
      explanation: `An open depressed fracture depressed by more than the thickness of the skull (here 12 mm, also over 1 cm) with pneumocephalus indicates a dural breach and should be debrided and elevated in theatre with antibiotics to reduce infection. Simple suturing or oral antibiotics alone leave contaminated bone and dura untreated. Long-term seizure prophylaxis does not prevent late epilepsy. Elevation does not reduce late epilepsy, which is not the reason for operating.`,
    },
    {
      id: 'q16',
      question: `A 50-year-old man with a head injury is in a district hospital without CT. Two hours after admission his GCS falls from 10 to 6, his left pupil dilates and he develops right hemiparesis. There is a swelling over the left temporal region. The nearest neurosurgeon is seven hours away, and a telephone consultation supports intervention. Where should the first exploratory burr hole be placed?`,
      options: [
        `Right frontal region, to avoid the injured side`,
        `Left occipital region, over the transverse sinus`,
        `Midline vertex, to avoid the middle meningeal artery`,
        `Right temporal region, on the side of the hemiparesis`,
        `Left temporal region, about two finger-breadths above the zygoma and in front of the tragus`,
      ],
      correctAnswer: 4,
      explanation: `The first burr hole goes on the side of the dilated pupil and the scalp swelling, at the temporal site where an extradural haematoma from the middle meningeal artery is most likely. The hemiparesis is contralateral to the lesion, so drilling on the right would miss it. Burr holes over the midline or the transverse sinus risk catastrophic venous bleeding. Frontal and parietal holes on the same side are explored only if the temporal hole is negative.`,
    },
    {
      id: 'q17',
      question: `A 60-year-old man is ventilated after a severe TBI. On the third day his urine output rises to 350 mL/h of dilute urine and his serum sodium rises from 142 to 156 mmol/L. What is the most likely diagnosis?`,
      options: [
        `Syndrome of inappropriate antidiuretic hormone secretion`,
        `Cerebral salt wasting`,
        `Diabetes insipidus`,
        `Effect of mannitol given 24 hours earlier`,
        `Acute kidney injury in the recovery phase`,
      ],
      correctAnswer: 2,
      explanation: `High-volume dilute urine with a rising sodium after severe TBI indicates cranial diabetes insipidus from hypothalamic or pituitary stalk injury; treat with desmopressin and water replacement. SIADH and cerebral salt wasting both cause hyponatraemia, not hypernatraemia. A single mannitol dose given a day earlier would not sustain this polyuria. Recovering acute kidney injury causes polyuria but not typically such a dilute urine with a rapidly rising sodium, and there is no history of renal failure.`,
    },
    {
      id: 'q18',
      question: `A 67-year-old woman with no prior illness falls from a ladder. Her GCS is 8 with a fixed dilated left pupil. CT shows a 14 mm thick left acute subdural haematoma with 11 mm midline shift. What is the most appropriate management?`,
      options: [
        `Urgent craniotomy and evacuation, with the option of leaving the bone flap out if the brain is swollen`,
        `Burr hole drainage with a subdural drain`,
        `Conservative management with ICP monitoring because of her age`,
        `Dexamethasone and repeat CT in 24 hours`,
        `Lumbar drain to reduce ICP`,
      ],
      correctAnswer: 0,
      explanation: `An acute subdural haematoma over 10 mm thick with over 5 mm shift should be evacuated regardless of GCS. A large craniotomy is used, and the flap may be left out if the brain swells. Burr holes cannot remove solid acute clot. Age alone does not justify withholding surgery in a previously well patient. Dexamethasone is harmful. A lumbar drain with a supratentorial mass lesion and shift risks tonsillar herniation.`,
    },
    {
      id: 'q19',
      question: `A ventilated 30-year-old man with severe diffuse TBI has an ICP of 23 mmHg for 20 minutes despite sedation, head elevation and normocapnia. Following the SIBICC tiered approach, what is the most appropriate next measure?`,
      options: [
        `Immediate bifrontal decompressive craniectomy`,
        `Barbiturate coma with thiopental`,
        `Therapeutic hypothermia to 33 °C`,
        `Bolus osmotherapy with mannitol or hypertonic saline`,
        `Prolonged hyperventilation to a PaCO2 of 3.3 kPa`,
      ],
      correctAnswer: 3,
      explanation: `After baseline measures, tier 1 treatment includes intermittent osmotherapy, deeper sedation and CSF drainage. Barbiturates and decompressive craniectomy are tier 3, used only when lower tiers fail; DECRA showed that early bifrontal craniectomy for modest ICP rises worsened outcome. Hypothermia to 33 °C worsened outcome in Eurotherm3235, and SIBICC allows only mild hypothermia (35–36 °C) as a tier 3 option. Deep prolonged hyperventilation causes ischaemia. Repeat CT should also be considered.`,
    },
    {
      id: 'q20',
      question: `A 4-year-old girl fell about 1 metre from a chair. She cried immediately, did not lose consciousness, has not vomited, has a normal mental state with GCS 15, no signs of skull fracture and no severe headache. According to PECARN, what is the most appropriate management?`,
      options: [
        `CT head because all head injuries in children under five need imaging`,
        `No CT; discharge with head injury advice to a responsible adult`,
        `Skull radiograph followed by CT if a fracture is seen`,
        `Admit for 24 hours of observation and then CT`,
        `MRI of the brain to avoid radiation`,
      ],
      correctAnswer: 1,
      explanation: `For a child aged two years or more with normal mental status, no signs of basal skull fracture, no loss of consciousness, no vomiting, no severe mechanism and no severe headache, PECARN identifies a very low risk of clinically important brain injury, so CT is not indicated and the child can go home with advice. Routine CT in all young children exposes them to unnecessary radiation. Skull radiographs are not part of PECARN. Admission and MRI are unnecessary in a very low-risk child.`,
    },
    {
      id: 'q21',
      question: `A 46-year-old man with a GCS of 14 after a road crash is admitted. Initial CT shows a 12 mL right temporal contusion. Ten hours later his GCS falls to 11, and he complains of worsening headache. His INR is normal. What is the most likely explanation?`,
      options: [
        `Development of post-traumatic hydrocephalus`,
        `Alcohol intoxication wearing off`,
        `A new chronic subdural haematoma`,
        `Expansion of the temporal contusion with surrounding oedema`,
        `Diffuse axonal injury becoming apparent`,
      ],
      correctAnswer: 3,
      explanation: `Contusions frequently enlarge or "blossom" in the first 24–72 hours, and temporal lesions are especially dangerous because of their proximity to the tentorial hiatus. A repeat CT is needed urgently. Hydrocephalus typically develops weeks later. Recovery from alcohol would improve, not worsen, the GCS. Chronic subdural haematoma takes weeks to form. Diffuse axonal injury produces coma from the moment of injury rather than delayed deterioration in a talking patient.`,
    },
    {
      id: 'q22',
      question: `A 28-year-old woman at 32 weeks' gestation is brought in after a motorcycle crash with a GCS of 10. Her blood pressure is 90/50 mmHg. She is on a spinal board. What is the most appropriate immediate step to improve her circulation?`,
      options: [
        `Give mannitol 1 g/kg to reduce ICP`,
        `Displace the uterus manually to the left while maintaining spinal precautions`,
        `Delay CT until after delivery to protect the fetus`,
        `Hyperventilate her to a PaCO2 of 5 kPa`,
        `Perform an immediate caesarean section`,
      ],
      correctAnswer: 1,
      explanation: `After about 20 weeks, the gravid uterus compresses the inferior vena cava in the supine position, reducing venous return; manual displacement to the left or a tilt with spinal precautions restores cardiac output. Mannitol causes diuresis and can worsen hypotension and fetal dehydration. CT should not be delayed when indicated, because fetal radiation from head CT is negligible. A PaCO2 of 5 kPa is relative hypercapnia in late pregnancy. Caesarean section is not the immediate priority in a mother with a pulse.`,
    },
    {
      id: 'q23',
      question: `A hospital in a low-income region cannot provide ICP monitoring. A consultant proposes managing severe TBI by protocol based on serial clinical examination and CT. Which trial best supports this approach?`,
      options: [
        `DECRA`,
        `CRASH`,
        `CRASH-3`,
        `RESCUE-ASDH`,
        `BEST:TRIP`,
      ],
      correctAnswer: 4,
      explanation: `BEST:TRIP, conducted in Bolivia and Ecuador, showed no difference in outcome between care guided by ICP monitoring and care guided by a protocol of imaging and clinical examination, supporting such protocols where monitors are not available. DECRA studied early bifrontal craniectomy. CRASH showed harm from corticosteroids. CRASH-3 studied tranexamic acid. RESCUE-ASDH compared craniotomy with craniectomy for acute subdural haematoma. None of these addressed management without ICP monitoring.`,
    },
    {
      id: 'q24',
      question: `A 34-year-old man is brought in smelling strongly of alcohol after being found on the roadside. His GCS is 10, with no lateralising signs. Blood glucose is normal and blood alcohol is markedly raised. What is the most appropriate next step?`,
      options: [
        `CT of the head and cervical spine`,
        `Observe until he sobers up, then reassess`,
        `Discharge into police custody`,
        `Give intravenous naloxone and discharge if he improves`,
        `Sedate him with intravenous diazepam to allow examination`,
      ],
      correctAnswer: 0,
      explanation: `A reduced GCS must never be attributed to alcohol until CT has excluded an intracranial lesion; intoxicated patients are at higher risk of head injury and their signs are masked. Cervical spine CT is needed because clinical clearance is unreliable. Observation until sober may miss an expanding haematoma. Discharge is unsafe. Naloxone has a role only if opioid toxicity is suspected and does not exclude a head injury. Sedation clouds the neurological examination.`,
    },
    {
      id: 'q25',
      question: `A 55-year-old man is on dabigatran for atrial fibrillation. After a fall he has a GCS of 13 and CT shows a 9 mm acute subdural haematoma. Which agent most specifically reverses his anticoagulant?`,
      options: [
        `Vitamin K 10 mg intravenously`,
        `Fresh frozen plasma 15 mL/kg`,
        `Idarucizumab 5 g intravenously`,
        `Protamine sulphate`,
        `Platelet transfusion`,
      ],
      correctAnswer: 2,
      explanation: `Idarucizumab is a monoclonal antibody fragment that binds dabigatran and reverses its effect within minutes; the dose is 5 g intravenously. Vitamin K reverses warfarin, not direct thrombin inhibitors. Fresh frozen plasma does not reliably reverse dabigatran. Protamine reverses heparin and partially reverses low-molecular-weight heparin. Platelet transfusion is used, if at all, for antiplatelet drugs. If idarucizumab is unavailable, prothrombin complex concentrate and dialysis are options.`,
    },
  ],
};

export default article;
