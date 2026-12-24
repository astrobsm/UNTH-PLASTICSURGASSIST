import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Neurosurgery Basics: Head Injury and Raised Intracranial Pressure',

  overview: `Head injury is the commonest reason a surgical trainee in Nigeria will be woken at night, and the commonest trauma condition in which the actions of the first doctor decide the outcome. A young motorcyclist who talks on arrival and dies six hours later from an unrecognised extradural haematoma is a preventable death; so is the elderly woman on warfarin whose chronic subdural haematoma is dismissed as dementia, and the comatose patient whose brain is irreversibly damaged in the emergency room by an hour of hypotension and hypoxia while everybody waits for a CT scan. None of these deaths needs a neurosurgeon to prevent it. They need a doctor who understands how the brain is injured, how pressure inside the skull behaves, and what must be done first.

The central idea of this lecture is the distinction between **primary** and **secondary** brain injury. The primary injury happens at the moment of impact and nothing the clinician does can reverse it. Secondary injury develops over the following minutes, hours and days, from hypoxia, hypotension, expanding haematomas, brain swelling, raised intracranial pressure (ICP), seizures, fever, hyponatraemia and infection. Almost everything we do in head injury management, from the airway manoeuvre in the ambulance to decompressive craniectomy in theatre, is an attempt to prevent or limit secondary injury.

This lecture covers the definitions and burden of traumatic brain injury (TBI); the applied anatomy of the scalp, skull, meninges and brain; the physiology of intracranial pressure, cerebral blood flow and cerebral perfusion pressure; the pathophysiology of primary and secondary injury; clinical and CT classification; skull fractures; extradural, subdural and intracerebral haematomas and diffuse injury; the clinical syndromes of raised ICP and brain herniation; initial assessment and resuscitation; imaging and its interpretation; the management of mild, moderate and severe TBI including tiered ICP therapy; the indications and principles of operative treatment; complications and prognosis; and head injury in children, the elderly and pregnant women, with a closing section on practice in resource-limited settings such as ours. Spinal cord injury, spontaneous intracerebral haemorrhage, aneurysmal subarachnoid haemorrhage and brain tumours are covered elsewhere in the library and are mentioned here only where they matter to the injured patient.

At the final MBBS examination you are expected to assess and resuscitate a head-injured patient, score the Glasgow Coma Scale correctly, recognise an extradural haematoma and herniation, and know when to refer. At the Part I and Part II fellowship examinations you will also be expected to explain the Monro–Kellie doctrine and the pressure–volume curve, quote the current Brain Trauma Foundation thresholds, interpret a CT scan systematically, discuss the evidence from CRASH, CRASH-3, DECRA, RESCUEicp and BEST-TRIP, and describe how you would perform an emergency burr hole or trauma craniotomy when no neurosurgeon is available.`,

  learningObjectives: [
    `Define traumatic brain injury, distinguish primary from secondary brain injury, and list the secondary insults that worsen outcome.`,
    `Explain the Monro–Kellie doctrine, the intracranial pressure–volume curve, cerebral autoregulation and the calculation of cerebral perfusion pressure.`,
    `Score the Glasgow Coma Scale (including the paediatric version and GCS-P) accurately and use it, with CT findings, to classify head injury.`,
    `Describe the anatomy, clinical presentation, CT appearance and management of skull fractures, extradural, acute and chronic subdural haematomas, contusions, traumatic subarachnoid haemorrhage and diffuse axonal injury.`,
    `Recognise the clinical features of raised intracranial pressure and the transtentorial, subfalcine and tonsillar herniation syndromes.`,
    `Apply a structured ATLS-based approach to resuscitation, decide who needs a CT scan, and manage mild and moderate head injury safely.`,
    `Outline tiered management of raised ICP in severe TBI, including osmotherapy, ventilation targets, sedation and decompressive craniectomy, with the evidence behind each step.`,
    `State the indications for operative treatment and describe the principles of emergency burr holes, trauma craniotomy and drainage of chronic subdural haematoma.`,
    `Adapt management for children, the elderly, anticoagulated and pregnant patients, and for hospitals without CT scanning or on-site neurosurgery.`,
  ],

  sections: [
    {
      title: 'Definitions, epidemiology and burden',
      content: `**Traumatic brain injury** is an alteration in brain function, or other evidence of brain pathology, caused by an external force. "Head injury" is the broader clinical term and includes injuries to the scalp and skull without brain injury; in practice the two terms are used interchangeably. **Concussion** describes a mild TBI with a transient disturbance of neurological function (confusion, amnesia, brief loss of consciousness) without structural abnormality on standard imaging.

TBI is a leading cause of death and disability in people under 45 years worldwide. A widely cited global estimate published in the Journal of Neurosurgery in 2018 suggested that roughly 69 million people sustain a TBI each year, with the greatest burden in low- and middle-income countries, where road traffic injury rates are highest and access to neurosurgical care is lowest. The Lancet Neurology Commission on TBI has repeatedly emphasised that TBI is not a single event but a chronic, sometimes progressive disease with long-term cognitive, psychiatric and social consequences.

In Nigeria and across West Africa, published hospital series consistently describe the same pattern: most patients are young men, road traffic crashes are the leading cause, and commercial motorcycle crashes (often without helmets) form a large share. Assault, falls from height (including from trees and buildings), and domestic falls in children and the elderly make up most of the remainder. Many patients reach a hospital with a CT scanner and a neurosurgeon only after a long delay, often without prehospital care, airway protection or spinal immobilisation. Head injury is a major contributor to trauma deaths in Nigerian emergency departments, and outcomes for severe TBI are worse than in high-income settings, largely because of delayed transfer, delayed imaging, cost barriers and limited intensive care capacity rather than any difference in the biology of the injury.`,
      subsections: [
        {
          title: 'Mechanisms of injury',
          content: `- **Blunt injury**: road traffic crashes, falls, assaults with blunt objects, sports. Produces focal injuries (fractures, haematomas, contusions) and diffuse injuries (diffuse axonal injury, swelling).
- **Acceleration–deceleration and rotation**: shear forces tear axons and bridging veins; typical of high-speed crashes.
- **Penetrating injury**: gunshot wounds, machete cuts (common in assault in our setting), stab wounds, and impalement. High infection risk and specific operative principles.
- **Blast injury**: increasingly seen in conflict zones; combines primary blast effects with penetrating fragments.
- **Coup and contrecoup**: the brain is injured beneath the point of impact (coup) and on the opposite side as it strikes the inner skull (contrecoup); frontal and temporal poles are especially vulnerable because of the rough anterior and middle cranial fossae.`,
        },
        {
          title: 'Why secondary injury matters',
          content: `Classic data from the American Traumatic Coma Data Bank (Chesnut and colleagues, 1993) showed that a single episode of hypotension (systolic below 90 mmHg) in a patient with severe TBI was associated with roughly a doubling of mortality, and that hypoxia and hypotension together were worse still. These observations underpin every modern head injury protocol: protect oxygenation and blood pressure first, then look for and treat the mass lesion. Secondary insults are common in transport, during intrahospital transfer to the CT scanner, and in theatre, and the receiving team must anticipate them.`,
        },
      ],
    },
    {
      title: 'Applied anatomy of the head',
      content: `An understanding of the layers from scalp to brain explains where blood collects, why some haematomas are lens-shaped and others crescentic, and why certain fractures carry particular dangers.`,
      subsections: [
        {
          title: 'Scalp and skull',
          content: `The scalp has five layers, remembered by the mnemonic SCALP: **S**kin, **C**onnective tissue (dense, containing the vessels), **A**poneurosis (galea aponeurotica), **L**oose areolar tissue, and **P**ericranium. The vessels in the dense connective layer are held open by fibrous septa and cannot retract, so scalp lacerations bleed profusely; an infant or a patient with an extensive laceration can lose enough blood from the scalp alone to become shocked. The loose areolar layer is the "danger area" through which infection spreads via emissary veins to the dural sinuses.

The skull vault consists of inner and outer tables separated by the diploë. The squamous temporal bone is the thinnest part of the vault and overlies the anterior branch of the middle meningeal artery near the pterion, which is why a temporal fracture is the classic cause of extradural haematoma. The skull base is divided into anterior, middle and posterior cranial fossae; fractures here may tear the dura and produce CSF leaks, cranial nerve palsies and carotid or venous sinus injury.`,
        },
        {
          title: 'Meninges and potential spaces',
          content: `| Space | Location | Typical source of bleeding | CT shape |
| --- | --- | --- | --- |
| Extradural (epidural) | Between skull and periosteal dura | Middle meningeal artery, diploic veins, venous sinuses | Biconvex, limited by sutures |
| Subdural | Between dura and arachnoid | Bridging cortical veins, cortical arteries, contused brain | Crescentic, crosses sutures, limited by falx and tentorium |
| Subarachnoid | Between arachnoid and pia | Cortical vessels, contusions | Blood in sulci, fissures and cisterns |
| Intraparenchymal | Within brain substance | Contusions, shearing of perforating vessels | Rounded or irregular hyperdensity |

The dura is firmly adherent to the skull at the suture lines, which is why an extradural haematoma rarely crosses a suture. The subdural space has no such attachments, so subdural blood spreads widely over the hemisphere until it meets the falx or tentorium.`,
        },
        {
          title: 'Dural folds and the tentorial notch',
          content: `The falx cerebri separates the cerebral hemispheres and the tentorium cerebelli separates the supratentorial compartment from the posterior fossa. The free edge of the tentorium forms the tentorial notch (incisura), through which the midbrain passes. The oculomotor nerve runs forward beside the uncus of the medial temporal lobe, and its parasympathetic pupilloconstrictor fibres lie superficially on the nerve. When a supratentorial mass pushes the uncus over the tentorial edge, these superficial fibres are compressed first, producing an ipsilateral dilated, sluggish pupil before any eye movement palsy. The posterior cerebral artery also crosses the tentorial edge and may be compressed, producing occipital infarction. The foramen magnum is the final outlet; herniation of the cerebellar tonsils here compresses the medulla and is rapidly fatal.`,
        },
      ],
    },
    {
      title: 'Intracranial pressure and cerebral blood flow',
      content: `Normal ICP in a resting supine adult is about 5–15 mmHg; it is lower in children and lower still in infants. Brief rises with coughing and straining are normal. Sustained ICP above about 20–22 mmHg in an injured adult is pathological and is associated with worse outcome.`,
      subsections: [
        {
          title: 'The Monro–Kellie doctrine',
          content: `The adult skull is a rigid box of fixed volume (roughly 1,400–1,700 mL) containing three components: brain (about 80%), blood (about 10%) and CSF (about 10%). Because the box cannot expand, any increase in one component, or the addition of a new one such as a haematoma, must be matched by a decrease in another, or the pressure rises. The early compensatory mechanisms are displacement of CSF into the spinal subarachnoid space and compression of the low-pressure venous system. Once these are exhausted, small further increases in volume cause steep rises in pressure.

The open fontanelles and unfused sutures of the infant allow some expansion, which is why infants tolerate slowly expanding lesions with a bulging fontanelle and enlarging head circumference before they decompensate.`,
        },
        {
          title: 'The pressure–volume curve',
          content: `If ICP is plotted against added intracranial volume, the curve is flat at first (compensation), then bends sharply upwards (decompensation). A patient on the flat part may have a sizeable haematoma with normal ICP and a good conscious level; the same patient, a few millilitres later, can be on the steep part, where a small additional bleed, a rise in PaCO₂, a cough or a period of venous obstruction from a tight cervical collar produces a large rise in ICP and sudden deterioration. This is the physiological basis of the "talk and die" patient and of why we must never be reassured by a good GCS in a patient with an expanding lesion.`,
        },
        {
          title: 'Cerebral perfusion pressure',
          content: `**Cerebral perfusion pressure (CPP) = mean arterial pressure (MAP) − ICP.**

The brain is about 2% of body weight but receives about 15% of cardiac output; normal cerebral blood flow (CBF) is about 50 mL per 100 g of brain per minute. Below about 20 mL per 100 g per minute neuronal electrical activity fails (the ischaemic penumbra, still recoverable); below about 10 mL per 100 g per minute ion pumps fail and cells die within minutes. The duration of ischaemia matters as much as its depth. Because CBF depends on CPP, both a fall in MAP (hypotension) and a rise in ICP reduce perfusion. For calculations the arterial transducer should be zeroed at the level of the tragus (approximating the foramen of Monro) when the head is elevated, otherwise CPP is overestimated. The Brain Trauma Foundation (fourth edition, 2016) recommends a CPP target of 60–70 mmHg in severe TBI; aggressive attempts to keep CPP above 70 mmHg with fluids and vasopressors increase the risk of acute respiratory distress syndrome without improving outcome.`,
        },
        {
          title: 'Autoregulation and carbon dioxide reactivity',
          content: `In the healthy brain, **pressure autoregulation** keeps CBF nearly constant across a wide range of MAP (classically quoted as about 50–150 mmHg) by changing arteriolar diameter. After TBI autoregulation is often impaired, so CBF becomes pressure-passive: hypotension causes ischaemia, and hypertension can increase cerebral blood volume and oedema.

**Carbon dioxide reactivity** is usually better preserved. CBF changes by roughly 2–4% for each 1 mmHg change in PaCO₂ within the physiological range. Hypercapnia dilates cerebral vessels, increasing blood volume and ICP; hypocapnia constricts them, lowering ICP but at the price of reduced CBF. This is why hyperventilation lowers ICP quickly and why prolonged or deep hyperventilation is dangerous: it can convert a pressure problem into an ischaemic one. Hypoxia (PaO₂ below about 8 kPa or 60 mmHg) also causes cerebral vasodilatation.`,
        },
        {
          title: 'ICP waveforms',
          content: `A normal ICP trace shows three peaks in each cardiac cycle: P1 (percussion wave, arterial), P2 (tidal wave, reflecting brain compliance) and P3 (dicrotic wave). When P2 rises above P1, compliance is falling. Lundberg described pathological slow waves: **A waves** (plateau waves) are sustained rises to 50 mmHg or more lasting 5–20 minutes and indicate exhausted compliance; **B waves** are smaller oscillations at 0.5–2 per minute, often linked to respiratory patterns; **C waves** are of little clinical significance. Recognising plateau waves is a Part II level skill.`,
        },
      ],
    },
    {
      title: 'Pathophysiology: primary and secondary injury',
      content: `Primary injury is the mechanical damage at impact: skull fracture, laceration and contusion of brain, tearing of vessels, and shearing of axons. Its severity is determined by the energy and type of force and is the target of prevention (helmets, seat belts, road safety, speed control), not treatment.

Secondary injury is the cascade that follows. It includes systemic insults (hypoxia, hypotension, hypercapnia, anaemia, hypo- or hyperglycaemia, fever, hyponatraemia) and intracranial processes (expanding haematoma, cerebral oedema, raised ICP, vasospasm, seizures, infection). At the cellular level, ischaemia and mechanical membrane disruption trigger excessive glutamate release, calcium influx, mitochondrial failure, free radical generation and inflammatory activation, culminating in necrosis and apoptosis. Many drugs designed to block these pathways have succeeded in animals and failed in human trials; the interventions that work are physiological: oxygen, blood pressure, removal of mass lesions and control of ICP.`,
      subsections: [
        {
          title: 'Types of cerebral oedema',
          content: `| Type | Mechanism | Typical setting | Response to treatment |
| --- | --- | --- | --- |
| Vasogenic | Breakdown of blood–brain barrier; fluid in extracellular white matter | Around contusions, tumours, abscesses | Steroids help tumour oedema but are harmful in TBI |
| Cytotoxic | Failure of the sodium–potassium pump; cell swelling | Ischaemia, hypoxia, early TBI | Osmotherapy has limited effect on the cells themselves |
| Interstitial (hydrocephalic) | CSF forced across ependyma | Obstructive hydrocephalus | CSF drainage |
| Osmotic | Plasma hypo-osmolality draws water into brain | Hyponatraemia, rapid correction of hyperglycaemia | Correct sodium; avoid hypotonic fluids |

In TBI the oedema is usually mixed. The practical lesson is that hypotonic fluids such as 5% dextrose or 0.18% saline in dextrose worsen brain swelling and must not be used for resuscitation or maintenance in head-injured patients.`,
        },
        {
          title: 'Secondary insults to prevent',
          content: `- **Hypoxia**: airway obstruction, aspiration, chest injury, inadequate ventilation.
- **Hypotension**: almost always due to blood loss elsewhere (chest, abdomen, pelvis, long bones, scalp) rather than to the head injury itself, except in infants, in high spinal cord injury (neurogenic shock, with bradycardia) or in terminal brainstem failure.
- **Hypercapnia**: from hypoventilation in the comatose or over-sedated patient.
- **Hypocapnia**: from over-enthusiastic manual ventilation.
- **Raised ICP**: from haematoma, swelling, hydrocephalus, venous obstruction by tight collars or ties.
- **Seizures**: increase cerebral metabolic demand and ICP.
- **Hyperthermia**: increases metabolic rate; each degree raises cerebral oxygen consumption.
- **Hypo- and hyperglycaemia**: both worsen outcome.
- **Hyponatraemia**: worsens cerebral oedema.
- **Anaemia and coagulopathy**: reduce oxygen delivery and promote haematoma expansion.`,
        },
      ],
    },
    {
      title: 'Clinical classification of head injury',
      content: `Head injury is classified by severity (using the Glasgow Coma Scale), by mechanism (blunt or penetrating) and by morphology (skull fractures and intracranial lesions on CT). All three are needed to plan management.`,
      subsections: [
        {
          title: 'The Glasgow Coma Scale',
          content: `Introduced by Teasdale and Jennett in 1974, the GCS is scored from the best response in each component.

| Component | Response | Score |
| --- | --- | --- |
| Eye opening | Spontaneous | 4 |
| Eye opening | To sound (voice) | 3 |
| Eye opening | To pressure (pain) | 2 |
| Eye opening | None | 1 |
| Verbal | Oriented | 5 |
| Verbal | Confused | 4 |
| Verbal | Words (inappropriate) | 3 |
| Verbal | Sounds (incomprehensible) | 2 |
| Verbal | None | 1 |
| Motor | Obeys commands | 6 |
| Motor | Localising | 5 |
| Motor | Normal flexion (withdrawal) | 4 |
| Motor | Abnormal flexion (decorticate) | 3 |
| Motor | Extension (decerebrate) | 2 |
| Motor | None | 1 |

The total ranges from 3 (deep coma) to 15 (fully alert). Always report the components (for example E2 V2 M5, total 9), because the same total can describe very different patients. The motor score is the most powerful predictor of outcome. Use a standardised central stimulus (trapezius squeeze or supraorbital pressure) to test localisation, and a peripheral stimulus (fingernail pressure) to test flexion. Localising means the hand crosses the midline or rises above the clavicle towards the stimulus. If a component cannot be tested (eyes swollen shut, intubated), record it as "NT" rather than scoring it as 1.`,
        },
        {
          title: 'Severity grading',
          content: `| Severity | GCS | Notes |
| --- | --- | --- |
| Mild | 13–15 | Most patients; a minority have intracranial lesions, especially with GCS 13 or 14 |
| Moderate | 9–12 | Significant risk of deterioration; most need CT and admission |
| Severe | 3–8 | Comatose; airway protection and neurosurgical care |

Some classifications treat GCS 13 as moderate, and ATLS uses a GCS of 8 or less as the conventional definition of coma ("GCS 8, intubate" is the shorthand, but the decision is clinical). The GCS must be recorded after resuscitation, since hypoxia, hypotension, alcohol, drugs and hypoglycaemia all depress it.`,
        },
        {
          title: 'GCS-P and the pupils',
          content: `The **GCS-Pupils score (GCS-P)** subtracts a pupil reactivity score from the GCS total: 0 if both pupils react, 1 if one is unreactive, 2 if both are unreactive, giving a range of 1–15. It improves prognostic accuracy at the extreme low end. Pupils should be recorded as size in millimetres and reaction (brisk, sluggish, fixed) for each eye. A difference of more than 1 mm between pupils is significant. Remember that direct orbital trauma, prior eye surgery and drugs (atropine, opioids) also alter pupils.`,
        },
        {
          title: 'Paediatric GCS and AVPU',
          content: `For pre-verbal children the verbal score is modified: 5 coos, babbles or smiles; 4 irritable crying; 3 cries to pain; 2 moans to pain; 1 none. The motor score of 6 is for normal spontaneous movement. **AVPU** (Alert, responds to Voice, responds to Pain, Unresponsive) is a quick triage tool; a patient who responds only to pain corresponds roughly to a GCS of 8 or less.`,
        },
        {
          title: 'Marshall CT classification',
          content: `| Category | CT findings |
| --- | --- |
| Diffuse injury I | No visible pathology |
| Diffuse injury II | Cisterns present, midline shift 0–5 mm, no high- or mixed-density lesion over 25 mL |
| Diffuse injury III (swelling) | Cisterns compressed or absent, shift 0–5 mm, no lesion over 25 mL |
| Diffuse injury IV (shift) | Midline shift over 5 mm, no lesion over 25 mL |
| Evacuated mass lesion | Any lesion surgically evacuated |
| Non-evacuated mass lesion | High- or mixed-density lesion over 25 mL, not evacuated |

Mortality rises progressively from category I to IV. The **Rotterdam CT score** refines this using basal cistern status, midline shift, epidural mass lesion and intraventricular or subarachnoid blood, and performs better for prognosis.`,
        },
      ],
    },
    {
      title: 'Skull fractures',
      content: `A skull fracture is a marker of significant energy transfer. In an adult with a fracture, the risk of an intracranial haematoma is many times higher than without one, so a fracture should lower your threshold for CT and admission. The fracture itself rarely needs treatment unless it is depressed, open or associated with a CSF leak.`,
      subsections: [
        {
          title: 'Linear vault fractures',
          content: `Simple linear fractures are the commonest type. On CT bone windows they appear as sharp lucent lines and must be distinguished from sutures (which are symmetrical and serrated) and vascular grooves. A linear fracture crossing the middle meningeal groove or a venous sinus raises the risk of extradural haematoma. No specific treatment is required beyond observation and management of any underlying injury.`,
        },
        {
          title: 'Depressed fractures',
          content: `A fracture is depressed when the outer table of a fragment lies below the inner table of the surrounding skull. **Closed** depressed fractures are covered by intact scalp; **compound (open)** fractures have an overlying laceration and are contaminated. For **open** fractures, the Brain Trauma Foundation surgical guidelines (2006) recommend elevation and debridement when the fragment is depressed more than the thickness of the skull, and operation is also favoured for any open depressed fracture with dural penetration, significant intracranial haematoma, depression of more than 1 cm, frontal sinus involvement, gross cosmetic deformity, wound infection, pneumocephalus or gross contamination. Open fractures without any of these features may be managed non-operatively with wound debridement and closure. **Closed** depressed fractures are usually elevated only for significant depression (often quoted as more than 1 cm or more than the skull thickness), cosmetic deformity, an underlying haematoma or a related neurological deficit; elevation does not reduce the risk of late epilepsy.

Operative principles: debride the scalp wound, enlarge the exposure, place a burr hole adjacent to the depressed segment on normal bone, elevate or remove the fragments, inspect and repair the dura, remove devitalised brain and foreign material, achieve haemostasis, and replace clean bone fragments where contamination allows. Depressed fractures over a major venous sinus (especially the posterior two-thirds of the superior sagittal sinus) are dangerous to elevate because of torrential bleeding and air embolism, and are often left alone unless they cause raised ICP or are grossly contaminated; this operation needs blood available and an experienced surgeon.`,
        },
        {
          title: 'Base of skull fractures',
          content: `Basal fractures are diagnosed clinically more often than radiologically.

| Fossa | Clinical signs | Possible complications |
| --- | --- | --- |
| Anterior | Periorbital ("raccoon" or panda) ecchymosis without eyelid laceration, subconjunctival haemorrhage with no posterior limit, CSF rhinorrhoea, anosmia | Meningitis, carotid–cavernous fistula, optic nerve injury |
| Middle (petrous temporal) | Haemotympanum, bleeding from the ear, CSF otorrhoea, Battle sign (mastoid bruising, often delayed by a day or two), facial nerve palsy, conductive or sensorineural deafness | Meningitis, facial palsy, carotid injury |
| Posterior | Mastoid and suboccipital bruising, lower cranial nerve palsies | Venous sinus injury, vertebral artery injury |

Because a nasogastric tube can pass through a fractured cribriform plate into the cranial cavity, use an **orogastric** tube in any patient with suspected anterior basal fracture or severe midface injury. Nasotracheal intubation is avoided for the same reason.`,
        },
        {
          title: 'CSF leaks',
          content: `Clear fluid from the nose or ear after injury should be treated as CSF until proven otherwise. The "halo" or double-ring sign on filter paper is unreliable; the definitive test is **beta-2 transferrin** (or beta-trace protein) in the fluid, though this is rarely available locally. Most traumatic leaks stop spontaneously within one to two weeks with head elevation and avoidance of nose-blowing and straining. Persistent leaks may need lumbar drainage or surgical repair. Systematic reviews (including a Cochrane review) have not shown that prophylactic antibiotics prevent meningitis in basal fractures, and their routine use is not recommended; instead, the patient and family should be warned to return immediately with fever, headache or neck stiffness, and pneumococcal vaccination is reasonable for persistent leaks.`,
        },
      ],
    },
    {
      title: 'Intracranial haematomas and diffuse injury',
      content: `Intracranial lesions are either focal (haematomas and contusions) or diffuse (diffuse axonal injury and diffuse swelling). They frequently coexist, and outcome often depends more on the underlying brain injury than on the haematoma itself.

| Feature | Extradural haematoma | Acute subdural haematoma | Chronic subdural haematoma |
| --- | --- | --- | --- |
| Typical patient | Young adult, often with temporal fracture | Any age; high-energy injury or elderly with minor fall | Elderly, alcoholic, anticoagulated, atrophic brain |
| Source | Middle meningeal artery (usually) | Bridging veins, cortical vessels, contusions | Bridging veins, then membrane neovascularisation |
| CT shape | Biconvex, does not cross sutures | Crescentic, crosses sutures | Crescentic, hypodense or mixed |
| Underlying brain | Often normal | Usually injured | Atrophic |
| Course | Lucid interval in a minority, then rapid deterioration | Usually depressed consciousness from the start | Insidious over weeks |
| Prognosis after timely surgery | Excellent | Poor to moderate | Good, but recurrence common |`,
      subsections: [
        {
          title: 'Extradural haematoma',
          content: `Extradural (epidural) haematoma (EDH) accounts for a small percentage of patients admitted with TBI but for a disproportionate number of avoidable deaths. Most are temporal or temporoparietal and arise from a tear of the middle meningeal artery associated with a fracture of the squamous temporal bone; others arise from diploic veins or venous sinuses (posterior fossa and vertex EDH are venous and can be slower). EDH is uncommon in the elderly because the dura is more firmly adherent to the skull.

The classic history is a brief loss of consciousness, a **lucid interval** of minutes to hours, then headache, vomiting, falling GCS, ipsilateral pupillary dilatation, contralateral hemiparesis and finally decerebration and death. Only a minority of patients show this textbook sequence: some never lose consciousness, and others are unconscious throughout because of associated brain injury. On CT the haematoma is a hyperdense biconvex lens; areas of mixed density (the "swirl sign") indicate active bleeding.

Because the underlying brain is often uninjured, prompt evacuation can lead to complete recovery, and every minute of delay in a deteriorating patient matters. Surgery is indicated for an EDH larger than 30 mL regardless of GCS. A small EDH (under 30 mL, less than 15 mm thick, with less than 5 mm midline shift) in a patient with GCS above 8 and no focal deficit may be managed non-operatively with close neurological observation in a neurosurgical centre and early repeat CT. Comatose patients with anisocoria and an EDH should go to theatre as soon as possible.`,
        },
        {
          title: 'Acute subdural haematoma',
          content: `Acute subdural haematoma (ASDH) results from tearing of bridging veins between cortex and dural sinuses or from bleeding cortical arteries and lacerated brain. It is associated with high-energy injury in the young and with relatively minor falls in the elderly and anticoagulated. The underlying brain is usually contused and swollen, so mortality is far higher than for EDH even after prompt surgery.

On CT an ASDH is a hyperdense crescent over the hemisphere that crosses suture lines and may extend along the falx or tentorium. Midline shift greater than the thickness of the haematoma suggests significant underlying brain swelling and a worse prognosis.

Brain Trauma Foundation surgical guidance: evacuate an ASDH thicker than 10 mm or causing more than 5 mm midline shift, regardless of GCS. A comatose patient (GCS 8 or less) with a smaller ASDH should also be evacuated if the GCS has fallen by 2 or more points since injury, if the pupils are asymmetric or fixed and dilated, or if ICP exceeds 20 mmHg. Evacuation is by a large trauma craniotomy; where the brain is swollen, the bone flap is left out (primary decompressive craniectomy).`,
        },
        {
          title: 'Chronic subdural haematoma',
          content: `Chronic subdural haematoma (CSDH) is one of the commonest neurosurgical conditions in the elderly and is becoming more common as populations age and anticoagulant and antiplatelet use rises. The initiating injury is often trivial or forgotten. A small subdural collection provokes an inflammatory membrane with fragile new vessels that rebleed, while fibrinolysis keeps the collection liquid, so it enlarges over weeks.

Presentation is insidious: headache, confusion, drowsiness, personality change, falls, gait disturbance, fluctuating hemiparesis or speech disturbance. It is a classic mimic of dementia, stroke and depression in older patients and must be considered in any elderly person with unexplained cognitive or neurological decline. On CT the collection is hypodense or of mixed density (acute-on-chronic), and may be bilateral; an isodense subacute collection can be missed unless one looks for effacement of sulci and displaced grey–white junction.

Symptomatic collections are drained through one or two burr holes under local or general anaesthesia, with irrigation. A randomised trial (Santarius and colleagues, Lancet 2009) showed that leaving a subdural drain for about 48 hours roughly halved the recurrence rate and reduced mortality, and drains are now standard. Dexamethasone was tested in the Dex-CSDH trial (2020) and led to fewer favourable outcomes than placebo, so it is not recommended as routine treatment. Middle meningeal artery embolisation has been shown in recent randomised trials to reduce recurrence when added to surgery, but it requires interventional neuroradiology, which is not widely available in Nigeria. Anticoagulants must be reversed before surgery and their resumption is a balanced decision taken with the medical team.`,
        },
        {
          title: 'Contusions and traumatic intracerebral haematoma',
          content: `Contusions are bruises of the brain, typically at the frontal and temporal poles and the inferior frontal lobes, where the brain strikes bony ridges. They characteristically **blossom** over the first 24–72 hours, enlarging and developing surrounding oedema, so a patient with contusions on an early CT can deteriorate on the second or third day. Repeat CT is required for any decline. The Brain Trauma Foundation surgical guidelines advise operation for parenchymal lesions causing progressive neurological deterioration attributable to the lesion, medically refractory raised ICP or significant mass effect on CT; for patients with GCS 6–8 who have frontal or temporal contusions larger than 20 mL with midline shift of at least 5 mm or cisternal compression; and for any lesion larger than 50 mL. Temporal lobe contusions are particularly dangerous because they lie next to the tentorial notch and can cause uncal herniation with relatively small volumes.`,
        },
        {
          title: 'Traumatic SAH and intraventricular blood',
          content: `Traumatic subarachnoid haemorrhage is the commonest abnormality on CT after moderate and severe TBI. It is usually seen over the convexity sulci and in the Sylvian fissures, and is a marker of injury severity associated with worse outcome. It can cause vasospasm and communicating hydrocephalus. Its distribution differs from aneurysmal SAH, which is centred on the basal cisterns; if blood is mainly in the basal cisterns and the history is unclear (for example a patient found collapsed who may have fallen because of a bleed), CT angiography to exclude an aneurysm is wise. Intraventricular blood can obstruct CSF flow and may need external ventricular drainage.`,
        },
        {
          title: 'Diffuse axonal injury',
          content: `Diffuse axonal injury (DAI) results from rotational acceleration that shears axons at the grey–white junction, corpus callosum and dorsolateral brainstem. The patient is typically deeply comatose from the moment of injury without a mass lesion. CT may be normal or show small petechial haemorrhages at these sites; MRI (especially susceptibility-weighted or gradient-echo sequences) is far more sensitive. DAI is graded by location: grade 1 in the hemispheric white matter, grade 2 with corpus callosum involvement, and grade 3 with brainstem involvement. Treatment is supportive and aimed at preventing secondary injury; outcome ranges from good recovery to persistent vegetative state and correlates with the grade.

**Diffuse brain swelling**, particularly common in children and young adults, causes compressed basal cisterns and small ventricles with no mass lesion, and may cause severe raised ICP.`,
        },
      ],
    },
    {
      title: 'Raised ICP and herniation syndromes',
      content: `The symptoms and signs of raised ICP after trauma develop over minutes to hours, unlike the slow course of a tumour. Papilloedema takes time to develop and is rarely seen in acute head injury, so its absence is no reassurance.`,
      subsections: [
        {
          title: 'Clinical features of raised ICP',
          content: `- Headache, worse on lying down, coughing and straining.
- Vomiting, especially repeated and projectile.
- Restlessness, agitation, then progressive drowsiness and falling GCS. A fall of 2 or more points in GCS, or of 1 point in the motor score, is significant and demands reassessment and usually CT.
- Pupillary changes: unilateral dilatation then bilateral fixed dilated pupils.
- Focal signs: hemiparesis, abnormal posturing.
- **Cushing response**: rising systolic pressure with widening pulse pressure, bradycardia and irregular breathing. It is a late, preterminal sign of brainstem compression; do not wait for it.
- Abnormal respiratory patterns: Cheyne–Stokes (diencephalic), central neurogenic hyperventilation (midbrain), apneustic (pons), ataxic (medulla).
- In infants: bulging fontanelle, splayed sutures, enlarging head circumference, sunsetting eyes, irritability and poor feeding.`,
        },
        {
          title: 'Herniation syndromes',
          content: `| Syndrome | Displaced structure | Key clinical features |
| --- | --- | --- |
| Subfalcine (cingulate) | Cingulate gyrus under falx | Often silent; anterior cerebral artery compression causes contralateral leg weakness |
| Lateral transtentorial (uncal) | Medial temporal lobe (uncus) over tentorial edge | Ipsilateral dilated pupil (third nerve), contralateral hemiparesis, falling consciousness |
| Central transtentorial | Diencephalon and midbrain pushed downward | Small reactive pupils progressing to mid-position fixed pupils, decorticate then decerebrate posturing, diabetes insipidus |
| Upward cerebellar | Cerebellum upward through notch | Posterior fossa mass; vomiting, gaze palsies, rapid coma |
| Tonsillar (foraminal) | Cerebellar tonsils through foramen magnum | Neck stiffness, head tilt, respiratory arrest, sudden death |

Two false localising signs appear in examinations. The **Kernohan notch phenomenon** occurs when the contralateral cerebral peduncle is pushed against the opposite tentorial edge, producing hemiparesis on the same side as the lesion; the dilated pupil is the more reliable side marker. The **sixth nerve palsy** of raised ICP results from stretching of the long intracranial course of the abducens nerve and has no localising value. **Duret haemorrhages** are small brainstem haemorrhages from stretching of perforating arteries during downward herniation and indicate a very poor prognosis.`,
        },
        {
          title: 'Lumbar puncture is contraindicated',
          content: `In a patient with suspected raised ICP from a mass lesion, lumbar puncture can create a pressure gradient across the foramen magnum and precipitate tonsillar herniation. It has no place in the assessment of acute head injury. Where meningitis is suspected after a basal fracture, CT must be performed first and LP undertaken only if there is no mass effect or obstructed CSF pathway.`,
        },
      ],
    },
    {
      title: 'Initial assessment and resuscitation',
      content: `Head-injured patients are trauma patients first. The ATLS sequence (Airway with cervical spine protection, Breathing, Circulation, Disability, Exposure) is followed, because the commonest causes of early secondary brain injury are airway obstruction, hypoxia and hypovolaemic shock.`,
      subsections: [
        {
          title: 'Airway and cervical spine',
          content: `Assume a cervical spine injury in every patient with significant head injury, especially if unconscious, until it is cleared clinically or radiologically. Use manual in-line stabilisation during airway manoeuvres. Clear the airway of blood, vomit and teeth, and use jaw thrust rather than head tilt. Collars should not be so tight that they obstruct jugular venous return and raise ICP.

Indications for tracheal intubation include GCS 8 or less, loss of protective laryngeal reflexes, inability to maintain oxygenation or normocapnia, spontaneous hyperventilation causing PaCO₂ below about 4 kPa, irregular respiration, a significantly deteriorating GCS, copious bleeding into the mouth from basal or facial fractures, seizures, and the need for transfer when the airway is at risk. Rapid sequence induction by an experienced operator is preferred, with an induction agent that does not drop the blood pressure; ketamine is now considered acceptable in head injury. Avoid hypotension and hypoxia during induction above all else.`,
        },
        {
          title: 'Breathing and circulation targets',
          content: `- Oxygen saturation of at least 94% (avoid PaO₂ below about 13 kPa in ventilated patients where measured; prolonged severe hyperoxia is also undesirable).
- PaCO₂ of 4.5–5.0 kPa (about 35–38 mmHg) in ventilated patients; avoid routine hyperventilation.
- Systolic blood pressure targets from the Brain Trauma Foundation (fourth edition): at least 100 mmHg for patients aged 50–69 years, and at least 110 mmHg for those aged 15–49 or over 70 years.
- Resuscitate with isotonic crystalloid (0.9% saline or a balanced solution) and blood. Never use hypotonic or glucose-only fluids.
- Look actively for the source of shock: chest, abdomen, pelvis, long bones and external bleeding, including the scalp. An isolated head injury rarely causes hypotension in an adult. Control scalp bleeding with pressure and a rapid full-thickness suture or clips.`,
        },
        {
          title: 'Disability: the neurological assessment',
          content: `Record the GCS components, pupil size and reaction, and lateralising limb signs, and repeat them at defined intervals. Check blood glucose in every patient with depressed consciousness. The level of consciousness should be interpreted cautiously in the intoxicated patient: alcohol is a common confounder in Nigerian emergency departments, but blaming a low GCS on alcohol is a classic cause of missed haematomas. Assume that a falling GCS is due to the head injury until proven otherwise.

A recommended frequency of observation (adapted from NICE) is half-hourly until GCS 15 is reached, then half-hourly for 2 hours, hourly for 4 hours and two-hourly thereafter. Any agitation or abnormal behaviour, a sustained drop of 1 point in GCS lasting at least 30 minutes (a drop of 1 point in the motor score carries most weight), any drop of 3 or more points in the eye or verbal score or 2 or more points in the motor score, severe or increasing headache, persistent vomiting, new pupil inequality or new focal deficit prompts immediate medical review and usually CT. In practice, many units act on any fall of 2 points in the total.`,
        },
        {
          title: 'Secondary survey and history',
          content: `Examine the scalp carefully for lacerations, haematomas and boggy swellings that may hide depressed fractures; feel the wound with a gloved finger (gently, without probing into brain). Look for the signs of basal fracture, facial fractures, CSF leaks, and injuries to the eyes. Examine the whole spine and limbs. Take an AMPLE history from the patient or witnesses: mechanism, loss of consciousness and its duration, amnesia (pre- and post-traumatic), seizures, vomiting, headache, alcohol or drug use, and anticoagulant or antiplatelet medication. Post-traumatic amnesia duration is a useful marker of severity.`,
        },
        {
          title: 'Safe transfer to a neurosurgical centre',
          content: `Transfer is one of the most dangerous periods for the head-injured patient, and secondary insults during transport are common. Before leaving:

- **Airway**: intubate before transfer if the GCS is 8 or less, the GCS is falling, the airway is threatened, or the patient is seizing or agitated enough to need sedation. It is far safer to intubate in a resuscitation room than in the back of an ambulance.
- **Breathing**: confirm tube position, secure it without tight ties, and check an arterial gas on the transport ventilator where possible; aim for normoxia and normocapnia.
- **Circulation**: two large-bore cannulae, control of external bleeding, and treatment of shock before departure; a patient with uncontrolled abdominal or pelvic bleeding may need surgery at the referring hospital first.
- **Disability**: record serial GCS components and pupils with times, check glucose, and give mannitol or hypertonic saline only after discussion with the receiving neurosurgeon unless there are signs of herniation.
- **Spine and other injuries**: maintain spinal precautions and splint fractures.
- **Documents and people**: send copies of the notes, observation chart, drug chart and any images; the escort should be able to manage the airway and should carry drugs, suction, oxygen for the whole journey plus a reserve, and a means of contacting both hospitals.

Speak directly to the receiving team, agree the plan, and record the time and the name of the person accepting the patient.`,
        },
      ],
    },
    {
      title: 'Imaging and investigations',
      content: `**Non-contrast CT of the head** is the investigation of choice in acute head injury: it is fast, widely understood, and shows fractures, haematomas, contusions, swelling and hydrocephalus. In our setting cost, distance and availability are real barriers, and imaging decisions must be justified. Skull radiographs have largely been replaced by CT; they can show fractures and penetrating foreign bodies but cannot exclude intracranial haematoma and should never delay transfer of a patient who needs CT.`,
      subsections: [
        {
          title: 'Who needs a CT scan',
          content: `The **Canadian CT Head Rule** (Stiell and colleagues, Lancet 2001) applies to patients with minor head injury (GCS 13–15 with witnessed loss of consciousness, definite amnesia or witnessed disorientation).

| Risk group | Criteria |
| --- | --- |
| High risk (for neurosurgical intervention) | GCS below 15 two hours after injury; suspected open or depressed skull fracture; any sign of basal skull fracture; two or more episodes of vomiting; age 65 years or more |
| Medium risk (for brain injury on CT) | Amnesia for events 30 minutes or more before impact; dangerous mechanism (pedestrian struck by vehicle, ejection from vehicle, fall from 3 feet or more or five stairs) |

The rule was derived in adults aged 16 years or more and does not apply to patients on anticoagulants, those with a bleeding disorder, an obvious open skull fracture, a post-traumatic seizure, or unstable vital signs; these patients need CT on clinical grounds.

The NICE head injury guideline (most recently updated in 2023) recommends CT within 1 hour for patients with GCS below 13 on initial assessment, GCS below 15 at 2 hours, suspected open, depressed or basal skull fracture, post-traumatic seizure, focal neurological deficit or more than one episode of vomiting. It advises CT within 8 hours for patients with loss of consciousness or amnesia who are 65 years or older, have a bleeding or clotting disorder, had a dangerous mechanism or have more than 30 minutes of retrograde amnesia, and it advises CT for patients taking anticoagulants even without other features; check the current version for exact wording, which has changed between updates. Moderate and severe TBI always need CT once the patient is stable enough to travel.`,
        },
        {
          title: 'Reading a trauma CT systematically',
          content: `Use a fixed order so that nothing is missed. One useful scheme is "Blood Can Be Very Bad":

1. Blood: look for extradural, subdural, subarachnoid, intraventricular and intraparenchymal blood. Acute blood is bright (hyperdense); subacute blood may be isodense; chronic blood is dark.
2. Cisterns: are the basal cisterns (especially the perimesencephalic) open, compressed or effaced? Effacement implies raised ICP.
3. Brain: grey–white differentiation, contusions, oedema, midline shift (measured at the septum pellucidum), and herniation.
4. Ventricles: size, symmetry, effacement or hydrocephalus, and blood.
5. Bone: review bone windows for vault and base fractures, sinus opacification and pneumocephalus.

Always review the scalp soft tissues and, where possible, the upper cervical spine. A CT performed very early (within the first two to three hours) can underestimate a haematoma that is still expanding or contusions that will blossom.`,
        },
        {
          title: 'Other imaging and laboratory tests',
          content: `- **CT of the cervical spine** in patients meeting clinical criteria (unconscious, intubated, neck pain or tenderness, focal deficit, dangerous mechanism).
- **CT angiography** when a vascular injury is suspected: basal fractures through the carotid canal, penetrating injury, unexplained infarction, or a fracture through a venous sinus.
- **MRI** for unexplained deficits or suspected DAI once the patient is stable; it is not an acute investigation.
- **Laboratory tests**: full blood count, group and crossmatch, urea, electrolytes and creatinine (sodium in particular), glucose, coagulation profile (prothrombin time/INR, APTT, platelet count, and fibrinogen where available), arterial blood gases in ventilated patients, and blood alcohol where relevant. Coagulopathy is common after severe TBI because injured brain releases tissue factor, and it predicts haematoma expansion and death.`,
        },
      ],
    },
    {
      title: 'Management of mild and moderate head injury',
      content: `Most head-injured patients have mild injuries. The aim is to identify the small proportion with a significant intracranial lesion while safely discharging the rest with clear advice.`,
      subsections: [
        {
          title: 'Mild head injury (GCS 13–15)',
          content: `Patients with GCS 15, no risk factors on the Canadian or NICE criteria, a normal examination and a responsible adult at home can be discharged with written and verbal head injury advice. The advice must list the warning symptoms that should bring the patient back immediately: increasing drowsiness, worsening headache, repeated vomiting, confusion, seizures, weakness or numbness, visual disturbance, clear fluid from the nose or ears, and unusual behaviour.

Patients should be admitted for observation if they have a GCS below 15 that does not improve, an abnormal CT, persistent vomiting or severe headache, a significant mechanism with no CT available, intoxication preventing assessment, other injuries requiring admission, suspected non-accidental injury, or no responsible adult at home. In hospitals without CT, a period of structured neurological observation (usually at least 24 hours) is the safe alternative, with a low threshold for transfer.

**Concussion** often produces post-concussion symptoms (headache, dizziness, poor concentration, fatigue, sleep disturbance, irritability) for days to weeks. Patients should be told that these are common and usually resolve, and should have a graded return to work, school and sport. A second impact before recovery from the first is dangerous, particularly in young athletes.`,
        },
        {
          title: 'Moderate head injury (GCS 9–12)',
          content: `These patients may talk and then deteriorate. All need CT, admission to a monitored bed with neurosurgical input, and frequent neurological observation. A repeat CT is indicated after any deterioration, and many units repeat CT at 12–24 hours if the first scan showed contusions or a small haematoma. Avoid sedation that clouds assessment, treat pain with paracetamol and titrated opioids, maintain normovolaemia with isotonic fluids, correct coagulopathy, control fever and glucose, and keep the head elevated. Around one in ten patients with moderate TBI deteriorate into coma, so a plan for intubation and transfer should be agreed in advance.`,
        },
        {
          title: 'Tranexamic acid: the CRASH-3 evidence',
          content: `The CRASH-3 trial (Lancet 2019) randomised more than 12,000 adults with TBI within 3 hours of injury, who had a GCS of 12 or less or any intracranial bleeding on CT and no major extracranial bleeding, to tranexamic acid or placebo. In the primary analysis the reduction in head injury-related death in the whole group was small and not statistically significant, but in the prespecified subgroup with mild to moderate injury (GCS 9–15) tranexamic acid reduced head injury-related deaths, with greater benefit the earlier it was given and no increase in vascular occlusive events or seizures. There was no clear benefit in severe TBI or in patients with bilateral unreactive pupils. The regimen used was 1 g intravenously over 10 minutes followed by 1 g infused over 8 hours. Guidelines differ on exactly which patients should receive it and on the time window (some specify within 2 hours, others within 3 hours), but all agree it should be given as early as possible and not started beyond 3 hours.`,
        },
      ],
    },
    {
      title: 'Severe TBI: intensive care and ICP control',
      content: `Severe TBI (GCS 3–8) requires intubation, ventilation, urgent CT, evacuation of any significant mass lesion, and then intensive care directed at preventing secondary injury and controlling ICP. The Brain Trauma Foundation guidelines (fourth edition, 2016) and the Seattle International Severe TBI Consensus Conference (SIBICC, 2019) algorithm are the reference frameworks.`,
      subsections: [
        {
          title: 'Basic measures for every patient',
          content: `- Head of bed elevated to about 30 degrees, head in neutral midline position, collar and tube ties not compressing the neck.
- Adequate sedation and analgesia (for example propofol or midazolam with fentanyl or morphine), titrated to avoid hypotension.
- Ventilation to normoxia and PaCO₂ of 4.5–5.0 kPa.
- Normothermia; treat fever actively.
- Normoglycaemia; avoid both hypo- and hyperglycaemia.
- Serum sodium in the normal to high-normal range; avoid hyponatraemia.
- Haemoglobin and coagulation optimised; platelets corrected.
- Early seizure prophylaxis for 7 days (see complications).
- Venous thromboembolism prophylaxis: mechanical from admission, and low-molecular-weight heparin once imaging shows a stable haematoma (often after 24–72 hours, according to local protocol).
- Early enteral nutrition through an orogastric tube, gastric ulcer prophylaxis, eye care, pressure area care and bowel care.`,
        },
        {
          title: 'ICP monitoring',
          content: `The Brain Trauma Foundation recommends using information from ICP monitoring in severe TBI to reduce mortality. The criteria carried over from the third edition are widely used: monitor salvageable patients with severe TBI and an abnormal CT (haematoma, contusion, swelling, herniation or compressed basal cisterns), and those with a normal CT if two or more of the following are present on admission: age over 40 years, unilateral or bilateral motor posturing, or systolic blood pressure below 90 mmHg. An **external ventricular drain** (EVD) measures ICP and allows therapeutic CSF drainage, but carries a risk of infection and haemorrhage and can be difficult to place into small ventricles. An **intraparenchymal fibreoptic or strain-gauge monitor** is easier to insert and has a lower infection rate but cannot drain CSF and cannot be recalibrated once in place.

The fourth edition recommends treating ICP above **22 mmHg**, because values above this threshold are associated with increased mortality. ICP should always be interpreted alongside clinical examination and CT.

The **BEST-TRIP trial** (Chesnut and colleagues, NEJM 2012), conducted in Bolivia and Ecuador, compared management guided by an ICP monitor with management guided by imaging and clinical examination. It found no difference in outcome. This does not mean that ICP is irrelevant; it means that a careful, protocol-driven approach based on serial examination and CT is a legitimate strategy where monitors are unavailable, which is directly relevant to most Nigerian hospitals.`,
        },
        {
          title: 'Tiered treatment of raised ICP',
          content: `The SIBICC algorithm treats raised ICP in tiers, moving to the next tier only when the previous one fails. Before escalating, always exclude a new surgical lesion with repeat CT and correct reversible causes (pain, agitation, coughing on the tube, hypercapnia, hypoxia, fever, seizures, hyponatraemia, venous obstruction).

| Tier | Interventions |
| --- | --- |
| Tier 0 (all patients) | Head elevation, sedation and analgesia, normocapnia, normothermia, normoglycaemia, CPP above 60 mmHg, seizure prophylaxis |
| Tier 1 | Deeper sedation; intermittent CSF drainage through EVD; bolus mannitol or hypertonic saline; target PaCO₂ at the low end of normal |
| Tier 2 | Mild hypocapnia (PaCO₂ 32–35 mmHg, about 4.3–4.7 kPa); neuromuscular blockade if a test dose is effective; a MAP challenge to assess autoregulation, then raising CPP if autoregulation is intact |
| Tier 3 | Barbiturate coma titrated to ICP or EEG burst-suppression (watching for hypotension); secondary decompressive craniectomy; mild hypothermia (35–36 °C) |

Routine prophylactic hyperventilation to PaCO₂ of 25 mmHg (3.3 kPa) or below is not recommended. Brief hyperventilation is acceptable as a temporising measure in a patient showing signs of herniation while arrangements are made for surgery.`,
        },
        {
          title: 'Osmotherapy',
          content: `**Mannitol** (20% solution) at 0.25–1 g/kg intravenously over about 15–20 minutes lowers ICP within minutes, initially by reducing blood viscosity and improving microcirculatory flow, and then by creating an osmotic gradient that draws water from the brain. It is an osmotic diuretic, so it can cause hypovolaemia and hypotension; insert a urinary catheter and replace losses. Avoid it in hypotensive patients, and stop if serum osmolality exceeds about 320 mOsm/kg because of the risk of renal injury.

**Hypertonic saline** (concentrations from 3% to 23.4% are used; regimens vary widely between units) lowers ICP as effectively as mannitol and expands rather than depletes the intravascular volume, making it preferable in hypotensive or hypovolaemic patients. Concentrations above about 3% should be given through a central line. Serum sodium must be monitored; a target of about 145–155 mmol/L is commonly used. Neither agent has been proven superior for long-term outcome, and guidelines differ in their preference. Both are best used as boluses in response to raised ICP or clinical signs of herniation rather than on a fixed schedule.`,
        },
        {
          title: 'Treatments that do not help or cause harm',
          content: `- **Corticosteroids**: the CRASH trial (Lancet 2004), in about 10,000 patients, showed that methylprednisolone increased mortality after TBI. Steroids are contraindicated in head injury (unlike in brain tumour oedema).
- **Prophylactic hypothermia**: the POLAR trial (JAMA 2018) found no benefit from early prophylactic hypothermia, and the Eurotherm3235 trial (NEJM 2015) found that hypothermia used to control raised ICP was associated with worse outcomes. Hypothermia is now reserved, if used at all, as a late-tier rescue measure.
- **Hypotonic fluids and fluid restriction**: worsen brain oedema and cause hypotension.
- **Prolonged deep hyperventilation**: causes cerebral ischaemia.
- **Albumin for resuscitation**: the SAFE-TBI post hoc analysis (NEJM 2007) suggested higher mortality with albumin than saline in TBI, so albumin is avoided.`,
        },
        {
          title: 'Decompressive craniectomy evidence',
          content: `Removing a large area of skull and opening the dura allows the swollen brain to expand outward, lowering ICP. Two landmark trials define its role.

| Trial | Population | Intervention | Main finding |
| --- | --- | --- | --- |
| DECRA (NEJM 2011) | Diffuse TBI with ICP above 20 mmHg for 15 minutes despite first-tier therapy | Early bifrontotemporoparietal craniectomy | ICP lower and ICU stay shorter, but worse functional outcome (more unfavourable GOSE) at 6 months |
| RESCUEicp (NEJM 2016) | TBI with ICP above 25 mmHg for 1–12 hours despite tiered therapy | Last-tier craniectomy (unilateral or bifrontal) versus medical therapy including barbiturates | Lower mortality, but more survivors in vegetative state or with severe disability; at 12 months more patients had upper severe disability or better |

The interpretation is that secondary decompressive craniectomy for refractory ICP saves lives but at the cost of more survivors with severe disability, and that early, aggressive craniectomy for moderate ICP elevations is not beneficial. The decision should involve the family and must consider what level of disability would be acceptable to the patient. When performed, a large frontotemporoparietal flap (at least 12 by 15 cm, or 15 cm in diameter) is recommended; small craniectomies cause brain herniation through the defect and venous infarction.`,
        },
      ],
    },
    {
      title: 'Operative management',
      content: `The decision to operate is based on the size and location of the lesion, the midline shift, the state of the basal cisterns, the GCS and its trend, and the pupils. The Brain Trauma Foundation surgical guidelines (Bullock and colleagues, 2006) remain the most widely used reference for thresholds.

| Lesion | Operate when | Usual operation |
| --- | --- | --- |
| Extradural haematoma | Volume over 30 mL regardless of GCS; or comatose with anisocoria | Craniotomy and evacuation |
| Acute subdural haematoma | Thickness over 10 mm or midline shift over 5 mm regardless of GCS; or GCS 8 or less with GCS fall of 2 or more, asymmetric or fixed pupils, or ICP over 20 mmHg | Large trauma craniotomy, with or without leaving the bone flap out |
| Contusion or traumatic ICH | Progressive deterioration from the lesion, refractory ICP, or significant mass effect; GCS 6–8 with frontal or temporal lesion over 20 mL and shift of 5 mm or more or compressed cisterns; any lesion over 50 mL | Craniotomy and evacuation, or decompressive craniectomy |
| Posterior fossa mass | Distortion or effacement of the fourth ventricle, compressed basal cisterns or obstructive hydrocephalus | Suboccipital craniectomy |
| Depressed skull fracture | Open fracture depressed more than skull thickness, or with dural tear, haematoma, frontal sinus involvement, contamination or deformity | Elevation, debridement, dural repair |
| Chronic subdural haematoma | Symptomatic or causing significant mass effect | Burr hole drainage with subdural drain |

Volume of a haematoma on CT can be estimated with the **ABC/2 formula**: multiply the largest diameter (A) by the perpendicular diameter on the same slice (B) and by the number of slices showing the clot times the slice thickness (C), then divide by two; using centimetres gives an answer in millilitres.`,
      subsections: [
        {
          title: 'Trauma craniotomy',
          content: `The standard approach for a large supratentorial haematoma is the large **reverse question-mark (trauma) flap**, starting just in front of the tragus at the zygoma, curving up behind the ear, back over the parietal eminence and forward to the midline at the hairline. It gives access to the frontal, temporal and parietal convexities, the middle fossa floor and the Sylvian fissure, and can be converted to a decompressive craniectomy.

Key steps: position supine with the head turned and on a horseshoe or ring; shave and prepare widely; give antibiotic prophylaxis; make the incision and reflect the myocutaneous flap; place burr holes and turn the flap; for EDH, remove the clot and coagulate or wax the bleeding source (middle meningeal artery, foramen spinosum), then place dural hitch stitches to the bone edges to prevent reaccumulation; for ASDH, open the dura in a curved fashion, irrigate away the clot, control cortical bleeding and remove pulped brain; close the dura or use a duraplasty if the brain is swollen; replace the bone flap or store it (abdominal wall subcutaneous pocket or freezer) if left out; close in layers with a drain. A temporal decompression down to the middle fossa floor relieves pressure on the brainstem.`,
        },
        {
          title: 'Emergency burr holes without a neurosurgeon',
          content: `In a patient with a clinically obvious expanding extradural haematoma (lucid interval, rapidly falling GCS, unilateral fixed dilated pupil) who will not survive transfer, an emergency burr hole by a trained general surgeon can be life-saving. This is now rare where CT and neurosurgery are close, but it remains a real decision in rural Nigeria and elsewhere in Africa.

1. Resuscitate, intubate and ventilate, and give mannitol if the blood pressure allows.
2. Confirm the side: the dilated pupil is the most reliable lateralising sign; a palpable fracture or scalp swelling helps. If CT is available, use it.
3. Make the first burr hole in the temporal region, about 2–3 cm above the zygomatic arch and 2–3 cm in front of the tragus, over the middle meningeal artery territory.
4. Extend the hole into a small craniectomy with rongeurs to evacuate clot; this often relieves pressure dramatically.
5. Control bleeding from the middle meningeal artery with diathermy, bone wax at the foramen spinosum, or under-running sutures, and hitch the dura.
6. If no extradural clot is found, inspect the dura: a blue, tense dura suggests subdural blood, which can be released by a careful dural opening.
7. If nothing is found on the side of the dilated pupil, consider frontal and parietal burr holes and then the opposite side, recognising that exploratory burr holes without imaging have a low yield.
8. Arrange transfer to a neurosurgical centre after the immediate threat has been relieved.`,
        },
        {
          title: 'Penetrating injury and gunshot wounds',
          content: `Penetrating injuries (gunshot, machete, arrow, nail or stab wounds) carry a high risk of infection, CSF leak, seizures and vascular injury. Do not remove an impaled object in the emergency department; stabilise it and remove it in theatre where bleeding can be controlled, ideally after CT angiography. Management priorities are debridement of the entry wound, removal of accessible bone fragments and foreign material, haemostasis, watertight dural closure and scalp closure. Aggressive pursuit of deep fragments is not recommended because it damages more brain. Broad-spectrum antibiotics and tetanus prophylaxis are given. Gunshot wounds crossing the midline or traversing the ventricles, with GCS 3 and fixed pupils, carry a very poor prognosis.`,
        },
      ],
    },
    {
      title: 'Complications and prognosis',
      content: `Complications after TBI are common and are a frequent theme in examinations. Many are preventable or treatable if anticipated.`,
      subsections: [
        {
          title: 'Post-traumatic seizures',
          content: `Seizures are classified as immediate (within 24 hours), early (within the first week) and late (after the first week). Late seizures represent post-traumatic epilepsy. Risk factors include severe TBI, depressed fractures, penetrating injury, contusions, subdural and intracerebral haematomas, and early seizures. Temkin and colleagues (NEJM 1990) showed that phenytoin reduced early seizures but did not prevent late epilepsy. The Brain Trauma Foundation therefore recommends phenytoin to reduce early seizures after severe TBI, for 7 days, but not prophylaxis beyond the first week. Levetiracetam is widely used because it has fewer interactions and side effects, though evidence that it is better than phenytoin is insufficient. A typical phenytoin regimen is a loading dose of 15–20 mg/kg intravenously (no faster than 50 mg per minute, with cardiac monitoring) followed by maintenance. Established seizures are treated as status epilepticus with a benzodiazepine first.`,
        },
        {
          title: 'Infection, CSF and hydrocephalus',
          content: `- **Meningitis** complicates CSF leaks and penetrating and compound injuries; the commonest organism after basal fracture is Streptococcus pneumoniae.
- **Wound infection, cerebral abscess and bone flap infection** after compound fractures and surgery.
- **Ventriculitis** with external ventricular drains; strict asepsis and limiting duration reduce the risk.
- **Hydrocephalus**: communicating hydrocephalus after traumatic SAH, or obstructive from intraventricular blood or posterior fossa lesions; it also commonly develops after decompressive craniectomy and should be suspected if a patient fails to progress.
- **Syndrome of the trephined** (sinking skin flap syndrome) after craniectomy, with improvement after cranioplasty.`,
        },
        {
          title: 'Sodium and water disorders',
          content: `| Disorder | Volume status | Serum sodium | Urine | Treatment |
| --- | --- | --- | --- | --- |
| SIADH | Euvolaemic | Low | Concentrated, high sodium | Fluid restriction (cautious in TBI), hypertonic saline if severe |
| Cerebral salt wasting | Hypovolaemic | Low | High volume, high sodium | Replace salt and water with isotonic or hypertonic saline; fludrocortisone in some cases |
| Cranial diabetes insipidus | Hypovolaemic or euvolaemic | High | Large volume, dilute (low osmolality) | Replace free water; desmopressin |

Distinguishing SIADH from cerebral salt wasting depends on volume status; fluid restriction in salt wasting is dangerous because hypovolaemia worsens cerebral perfusion. Diabetes insipidus after TBI suggests pituitary stalk injury or severe brain injury, and in a patient with fixed dilated pupils it is often a sign of brainstem death.`,
        },
        {
          title: 'Systemic and late complications',
          content: `- **Coagulopathy** and haematoma expansion in the first hours.
- **Aspiration pneumonia** and ventilator-associated pneumonia.
- **Venous thromboembolism**, a major risk in immobile patients.
- **Neurogenic pulmonary oedema** and **paroxysmal sympathetic hyperactivity** (episodes of tachycardia, hypertension, sweating, fever and posturing).
- **Stress ulceration** and **hyperglycaemia**.
- **Pressure ulcers and contractures**, preventable with nursing and physiotherapy.
- **Late effects**: post-concussion syndrome, cognitive impairment, mood and behaviour change, epilepsy, hypopituitarism, chronic traumatic encephalopathy after repeated injuries, and an increased long-term risk of dementia.`,
        },
        {
          title: 'Brainstem death',
          content: `Severe TBI is a common cause of brainstem death. Its diagnosis requires that the cause is known and irreversible, that confounders (sedatives, hypothermia, metabolic and endocrine disturbances, neuromuscular blockade) have been excluded, and that formal testing by two experienced doctors shows absent brainstem reflexes (pupillary, corneal, oculovestibular, gag and cough, and motor response in the cranial nerve distribution) and apnoea despite a PaCO₂ rise. Testing follows national codes of practice; counsel families honestly and early when prognosis is hopeless.`,
        },
        {
          title: 'Outcome scales and prognostic models',
          content: `The **Glasgow Outcome Scale** (GOS) and its extended version (GOSE) are the standard outcome measures.

| GOS category | Description |
| --- | --- |
| 1 | Death |
| 2 | Vegetative state |
| 3 | Severe disability (dependent for daily activities) |
| 4 | Moderate disability (independent but disabled) |
| 5 | Good recovery (may have minor deficits) |

The strongest predictors of poor outcome are older age, a low GCS motor score, unreactive pupils, hypoxia and hypotension, CT features (compressed cisterns, midline shift, traumatic SAH) and coagulopathy. The **CRASH** and **IMPACT** prognostic models, freely available online, combine these variables to estimate mortality and unfavourable outcome; the CRASH model was developed with data that included low- and middle-income countries. They estimate group risks, not individual certainty, and should support rather than replace clinical judgement.`,
        },
      ],
    },
    {
      title: 'Special groups and resource-limited practice',
      content: `Children, older adults and pregnant women differ in mechanisms of injury, physiology, imaging decisions and outcome. In Nigeria, the most important "special group" may simply be the patient who is injured far from a CT scanner and a neurosurgeon.`,
      subsections: [
        {
          title: 'Children',
          content: `- Infants have a large head, weak neck muscles and a thin, pliable skull; scalp haematomas and intracranial bleeding can cause hypovolaemic shock in infants, unlike adults.
- Open sutures and fontanelles allow compensation, so signs of raised ICP can be delayed; check the fontanelle and head circumference.
- **Ping-pong fractures** are depressed fractures of the infant skull without a break in the bone, like a dented ping-pong ball; many remodel, but large ones may be elevated.
- **Growing skull fracture** (leptomeningeal cyst): in children under about 3 years, a dural tear beneath a fracture allows arachnoid and brain to herniate, enlarging the fracture over months. A pulsatile scalp swelling over an old fracture needs neurosurgical repair.
- Diffuse brain swelling is more common than in adults.
- The **PECARN** rules (Kuppermann and colleagues, Lancet 2009) identify children at very low risk of clinically important brain injury who can avoid CT, reducing radiation exposure; they use separate criteria for children under and over 2 years.
- **Non-accidental injury** must be considered when the history is inconsistent or changes, when there are subdural haematomas of different ages, retinal haemorrhages, multiple fractures or delay in presentation. Follow child protection procedures.
- Children generally recover better than adults from comparable injuries, but the developing brain can show cognitive and behavioural deficits later.`,
        },
        {
          title: 'The elderly and anticoagulated',
          content: `Older adults sustain significant intracranial injury from low-energy falls. Brain atrophy stretches bridging veins and allows a large haematoma to accumulate before symptoms appear, so a normal GCS is less reassuring. Comorbidity, polypharmacy and frailty worsen outcome. CT should be performed for any older patient with a head injury and a lowered threshold, and for all patients on anticoagulants.

Reverse anticoagulation urgently when there is intracranial bleeding:

| Agent | Reversal |
| --- | --- |
| Warfarin | Four-factor prothrombin complex concentrate (dose by INR and weight) plus vitamin K 5–10 mg by slow intravenous injection; fresh frozen plasma if PCC is unavailable |
| Dabigatran | Idarucizumab 5 g intravenously |
| Factor Xa inhibitors (rivaroxaban, apixaban) | Andexanet alfa where available, otherwise prothrombin complex concentrate |
| Heparin | Protamine sulfate |
| Antiplatelet drugs | Routine platelet transfusion is not recommended outside surgery; consider before neurosurgical intervention |

In our setting, fresh frozen plasma is often the only option for warfarin reversal. It is slow, requires large volumes and carries a risk of fluid overload, so it should be started early.`,
        },
        {
          title: 'Pregnancy',
          content: `Trauma is a leading non-obstetric cause of maternal death. The principles are the same, with a few additions:
- Resuscitating the mother is the best way to resuscitate the fetus. After about 20 weeks, relieve aortocaval compression with manual uterine displacement or a left lateral tilt (with spinal precautions).
- Necessary CT of the head should never be withheld; the fetal radiation dose from a head CT is negligible.
- Eclampsia can mimic or complicate head injury (seizures, depressed consciousness, hypertension); check blood pressure and urine protein.
- Mannitol may cause fetal dehydration and is used with caution in discussion with obstetricians; hypertonic saline is a reasonable alternative. Hyperventilation reduces uteroplacental flow.
- Involve the obstetric team early for fetal monitoring and Rh status (anti-D for rhesus-negative mothers). Perimortem caesarean section is considered within minutes of maternal cardiac arrest after 20 weeks.`,
        },
        {
          title: 'Practice in resource-limited settings',
          content: `Most head injury care in Nigeria begins in general hospitals, private clinics and the emergency departments of teaching hospitals that may be hours from a working CT scanner. Neurosurgeons are few, concentrated in tertiary centres, and ICU beds and ventilators are scarce. Under these constraints:

- **Prevention** saves more lives than surgery: enforcement of motorcycle helmet and seat belt laws, speed control and drink-driving laws.
- **Prehospital and first-contact care**: train staff in airway positioning, oxygen, spinal precautions, haemorrhage control and avoidance of hypotonic fluids.
- **Triage and early referral**: patients with GCS 8 or less, a falling GCS, lateralising signs, penetrating injury or open depressed fracture should be stabilised and transferred early, with a written record of serial GCS and pupils, an airway secured if needed, and a doctor or nurse who can manage deterioration en route.
- **Clinical protocols without ICP monitors**: the BEST-TRIP results support structured management based on serial clinical examination and CT; protocols that combine hourly GCS and pupil assessment with criteria for repeat imaging and escalation are effective.
- **Cost barriers**: delays while families raise money for CT are common and dangerous; departments should have mechanisms to scan first and bill later for patients who meet criteria.
- **Surgical skills**: general surgeons in district hospitals should be trained to perform emergency burr holes and craniectomy for clinically diagnosed extradural haematoma, elevation of compound depressed fractures, and wound toilet of scalp lacerations; these are established components of surgical training in Africa.
- **Rehabilitation**: physiotherapy, speech therapy and family education are often neglected; early involvement reduces contractures, pressure sores and caregiver burden.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Primary brain injury occurs at impact and can only be prevented; secondary injury from hypoxia, hypotension, raised ICP and other insults is preventable and is the target of treatment.`,
    `A single episode of hypotension in severe TBI roughly doubles mortality; hypotension in an injured adult is almost always from bleeding elsewhere and must be found.`,
    `CPP = MAP − ICP; the Brain Trauma Foundation recommends treating ICP above 22 mmHg and targeting CPP of 60–70 mmHg.`,
    `The Monro–Kellie doctrine and the steep pressure–volume curve explain why a patient can talk and then deteriorate suddenly from an expanding haematoma.`,
    `Always record GCS by its components (E, V, M); the motor score is the strongest predictor of outcome, and the GCS is scored after resuscitation.`,
    `Extradural haematoma is biconvex, does not cross sutures, often follows a temporal fracture and carries an excellent prognosis if evacuated promptly; the lucid interval is seen in only a minority.`,
    `Acute subdural haematoma is crescentic, crosses sutures, has injured brain beneath and a much worse prognosis; evacuate if thicker than 10 mm or causing more than 5 mm shift.`,
    `Chronic subdural haematoma in the elderly mimics dementia and stroke; burr hole drainage with a subdural drain reduces recurrence, and dexamethasone is not recommended.`,
    `A dilated pupil on one side is the most reliable lateralising sign of uncal herniation; the Cushing response is a late, preterminal sign.`,
    `Steroids increase mortality in TBI (CRASH); tranexamic acid within 3 hours reduces head injury deaths in mild to moderate TBI (CRASH-3).`,
    `Decompressive craniectomy as a last-tier treatment lowers mortality but increases survivors with severe disability (RESCUEicp); early craniectomy for diffuse injury worsened outcome (DECRA).`,
    `In hospitals without CT or ICP monitors, protocol-driven serial clinical examination is a valid strategy (BEST-TRIP), and an emergency burr hole for a clinically obvious extradural haematoma can save a life.`,
  ],

  examTips: [
    `In any head injury long case or OSCE, begin with "I would assess and manage this patient according to ATLS principles", then airway with cervical spine control, before discussing the brain. Examiners penalise candidates who go straight to the CT scan.`,
    `When scoring the GCS in an OSCE, state the components, the stimulus used and the best response, and say "NT" for untestable components. Know the difference between localising, normal flexion and abnormal flexion.`,
    `Draw the pressure–volume curve and write CPP = MAP − ICP; this one diagram answers several Part I physiology questions on ICP, autoregulation and CO₂ reactivity.`,
    `Be ready to compare extradural and subdural haematomas in a table (source, shape, suture relationship, underlying brain, course and prognosis); it is a perennial short-answer question.`,
    `Quote the landmark trials accurately and briefly: CRASH (steroids harmful), CRASH-3 (tranexamic acid helps mild to moderate TBI within 3 hours), DECRA and RESCUEicp (craniectomy), BEST-TRIP (clinical protocols in low-resource settings), Dex-CSDH (steroids not helpful in CSDH).`,
    `For Part II, be prepared to describe step by step how you would perform an emergency temporal burr hole in a district hospital, including how you would choose the side and what you would do if no clot was found.`,
  ],

  clinicalPearls: [
    `A patient who "talks and dies" has an expanding lesion until proved otherwise; a GCS of 15 on arrival does not exclude an extradural haematoma.`,
    `Never attribute a reduced conscious level to alcohol until hypoglycaemia, hypoxia, hypotension and an intracranial lesion have been excluded.`,
    `An isolated scalp laceration can shock an infant; in adults, look for bleeding in the chest, abdomen, pelvis and long bones before blaming the head.`,
    `In a confused elderly patient with recent falls or on anticoagulants, think chronic subdural haematoma before dementia or stroke.`,
    `Use an orogastric tube, not a nasogastric tube, when there is any suspicion of an anterior skull base fracture.`,
    `Contusions blossom over 24–72 hours; deterioration on the second or third day calls for a repeat CT, not just more sedation.`,
    `Before escalating ICP therapy, check the simple things: tube ties, collar, head position, pain, coughing, PaCO₂, temperature, sodium and seizures.`,
    `Hypertonic saline is the better osmotic agent in the hypotensive patient, because mannitol causes diuresis and can worsen hypovolaemia.`,
  ],

  commonMistakes: [
    `Reporting only a GCS total ("GCS 9") without components, or scoring before resuscitation, which makes the score unreliable for decisions and comparison.`,
    `Taking a hypotensive head-injured patient to CT before finding and controlling the source of bleeding elsewhere.`,
    `Using 5% dextrose or dextrose saline as maintenance fluid in head injury, which worsens cerebral oedema.`,
    `Giving corticosteroids for brain swelling after trauma, despite clear evidence of harm from the CRASH trial.`,
    `Hyperventilating every ventilated head injury routinely, causing cerebral vasoconstriction and ischaemia.`,
    `Performing a lumbar puncture in a patient with suspected raised ICP or an unexplained depressed conscious level before CT.`,
    `Discharging a patient with a mild head injury without written warning advice and without a responsible adult at home.`,
    `Delaying transfer of a deteriorating patient while waiting for funds, a CT appointment or a specialist opinion, when emergency stabilisation and transfer or burr holes are needed.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on head injury and elective neurosurgery.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018. Chapter on head trauma.`,
    `Carney N, Totten AM, O'Reilly C, et al. Guidelines for the management of severe traumatic brain injury, fourth edition. Neurosurgery. 2017;80(1):6–15.`,
    `Bullock MR, Chesnut R, Ghajar J, et al. Guidelines for the surgical management of traumatic brain injury. Neurosurgery. 2006;58(3 Suppl).`,
    `Hawryluk GWJ, Aguilera S, Buki A, et al. A management algorithm for patients with intracranial pressure monitoring: the Seattle International Severe Traumatic Brain Injury Consensus Conference (SIBICC). Intensive Care Med. 2019;45(12):1783–1794.`,
    `Teasdale G, Jennett B. Assessment of coma and impaired consciousness: a practical scale. Lancet. 1974;2(7872):81–84.`,
    `Stiell IG, Wells GA, Vandemheen K, et al. The Canadian CT Head Rule for patients with minor head injury. Lancet. 2001;357(9266):1391–1396.`,
    `National Institute for Health and Care Excellence. Head injury: assessment and early management (NG232). London: NICE; 2023.`,
    `CRASH-3 trial collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3): a randomised, placebo-controlled trial. Lancet. 2019;394(10210):1713–1723.`,
    `CRASH trial collaborators. Effect of intravenous corticosteroids on death within 14 days in 10008 adults with clinically significant head injury (MRC CRASH trial): randomised placebo-controlled trial. Lancet. 2004;364(9442):1321–1328.`,
    `Cooper DJ, Rosenfeld JV, Murray L, et al. Decompressive craniectomy in diffuse traumatic brain injury. N Engl J Med. 2011;364(16):1493–1502.`,
    `Hutchinson PJ, Kolias AG, Timofeev IS, et al. Trial of decompressive craniectomy for traumatic intracranial hypertension. N Engl J Med. 2016;375(12):1119–1130.`,
    `Chesnut RM, Temkin N, Carney N, et al. A trial of intracranial-pressure monitoring in traumatic brain injury. N Engl J Med. 2012;367(26):2471–2481.`,
    `Santarius T, Kirkpatrick PJ, Ganesan D, et al. Use of drains versus no drains after burr-hole evacuation of chronic subdural haematoma: a randomised controlled trial. Lancet. 2009;374(9695):1067–1073.`,
    `Hutchinson PJ, Edlmann E, Bulters D, et al. Trial of dexamethasone for chronic subdural hematoma. N Engl J Med. 2020;383(27):2616–2627.`,
    `Kuppermann N, Holmes JF, Dayan PS, et al. Identification of children at very low risk of clinically-important brain injuries after head trauma: a prospective cohort study. Lancet. 2009;374(9696):1160–1170.`,
    `Chesnut RM, Marshall LF, Klauber MR, et al. The role of secondary brain injury in determining outcome from severe head injury. J Trauma. 1993;34(2):216–222.`,
    `Dewan MC, Rattani A, Gupta S, et al. Estimating the global incidence of traumatic brain injury. J Neurosurg. 2019;130(4):1080–1097.`,
    `Maas AIR, Menon DK, Manley GT, et al. Traumatic brain injury: progress and challenges in prevention, clinical care, and research. Lancet Neurol. 2022;21(11):1004–1060.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 24-year-old motorcyclist without a helmet is brought in after a crash. He opens his eyes only to fingernail pressure, makes incomprehensible sounds, and on trapezius squeeze his right hand reaches up past his clavicle towards the stimulus. What is his Glasgow Coma Scale score?`,
      options: [
        `E1 V2 M4, total 7`,
        `E2 V3 M4, total 9`,
        `E2 V2 M5, total 9`,
        `E2 V2 M4, total 8`,
        `E3 V2 M5, total 10`,
      ],
      correctAnswer: 2,
      explanation: `Eye opening to pressure scores 2, incomprehensible sounds score 2, and a hand that moves above the clavicle towards a central stimulus is localising, which scores 5; the total is 9 (E2 V2 M5). Scoring the motor response as 4 confuses localising with normal flexion (withdrawal), which would give a total of 8 and wrongly label him severe. Incomprehensible sounds are V2, not V3 (inappropriate words). Eye opening to voice (E3) was not described. Always report components as well as the total.`,
    },
    {
      id: 'q2',
      question: `A 19-year-old was struck on the side of the head by a stick during a fight. He was briefly unconscious, then talked normally in the emergency department for two hours. He now has a GCS of 9 with a dilated right pupil. CT shows a 50 mL right temporal biconvex hyperdense collection with 8 mm midline shift. What is the most appropriate management?`,
      options: [
        `Immediate craniotomy and evacuation of the haematoma`,
        `Admit to ICU for ICP monitoring and mannitol infusion`,
        `Repeat CT scan in 6 hours to assess expansion`,
        `Intravenous dexamethasone and close neurological observation`,
        `Insert an external ventricular drain to control ICP`,
      ],
      correctAnswer: 0,
      explanation: `This is a classic extradural haematoma with a lucid interval, a volume above 30 mL, midline shift and a dilated pupil indicating uncal herniation. Surgical evacuation is indicated regardless of GCS, and the underlying brain is often normal, so outcome is excellent with immediate craniotomy. ICP monitoring and mannitol may buy minutes but do not treat the cause. Waiting for a repeat scan risks death. Steroids are harmful in TBI, and an EVD does not remove the clot.`,
    },
    {
      id: 'q3',
      question: `A 35-year-old man with severe TBI is being resuscitated. His GCS is 6 and he is intubated. Blood pressure is 78/40 mmHg and pulse 128 per minute. Chest radiograph is clear and the pelvis is stable. CT of the head is being arranged. What is the most appropriate next step?`,
      options: [
        `Transfer immediately to CT of the head to look for a haematoma`,
        `Give mannitol 1 g/kg to reduce ICP before transfer`,
        `Start a noradrenaline infusion and transfer to CT`,
        `Hyperventilate to a PaCO₂ of 3.5 kPa to protect the brain`,
        `Look for and control a source of bleeding in the abdomen while resuscitating with blood`,
      ],
      correctAnswer: 4,
      explanation: `Hypotension with tachycardia in an injured adult is hypovolaemic shock from bleeding until proven otherwise; isolated head injury rarely causes it. With a clear chest and stable pelvis, the abdomen (or long bones and scalp) must be assessed, for example by FAST, and blood given. Going to CT while shocked risks further secondary injury. Mannitol would worsen hypovolaemia. Vasopressors without volume replacement mask the problem. Deep hyperventilation causes cerebral ischaemia and is not indicated without signs of herniation.`,
    },
    {
      id: 'q4',
      question: `A 78-year-old woman on warfarin for atrial fibrillation has become increasingly confused and unsteady over three weeks. Her family recall a minor fall a month ago. She has a mild left pronator drift. CT shows a 15 mm right-sided hypodense crescentic collection with 7 mm midline shift. INR is 3.2. What is the most appropriate management?`,
      options: [
        `Stop warfarin and give oral dexamethasone for three weeks`,
        `Reverse anticoagulation, then drain through burr holes with a subdural drain`,
        `Large trauma craniotomy with removal of the bone flap`,
        `Stop warfarin and repeat CT in two weeks`,
        `Middle meningeal artery embolisation as the sole treatment`,
      ],
      correctAnswer: 1,
      explanation: `This is a symptomatic chronic subdural haematoma with mass effect. The treatment is urgent reversal of warfarin (prothrombin complex concentrate and vitamin K, or fresh frozen plasma) followed by burr hole drainage, leaving a subdural drain, which roughly halves recurrence. Dexamethasone led to worse outcomes in the Dex-CSDH trial. Craniotomy is reserved for recurrent or organised collections. Watchful waiting is unsafe with a deficit and shift. Embolisation reduces recurrence as an adjunct but is not standard sole treatment for symptomatic large collections.`,
    },
    {
      id: 'q5',
      question: `A 40-year-old man with severe TBI has an intraparenchymal ICP monitor. His mean arterial pressure is 80 mmHg and ICP is 28 mmHg. Which statement best describes his situation?`,
      options: [
        `CPP is 108 mmHg, so cerebral perfusion is adequate`,
        `CPP is 52 mmHg and ICP is within the acceptable range`,
        `CPP is 80 mmHg because ICP does not affect perfusion when autoregulation is intact`,
        `CPP is 52 mmHg and both ICP and CPP require treatment`,
        `CPP cannot be calculated without jugular venous oxygen saturation`,
      ],
      correctAnswer: 3,
      explanation: `CPP equals MAP minus ICP, so 80 − 28 = 52 mmHg. The Brain Trauma Foundation recommends treating ICP above 22 mmHg and maintaining CPP at 60–70 mmHg, so both are abnormal. Adding ICP to MAP is a common error. Autoregulation is frequently impaired after TBI, and in any case the formula holds. Jugular venous saturation provides additional information on oxygen extraction but is not needed to calculate CPP.`,
    },
    {
      id: 'q6',
      question: `A 30-year-old woman with a left temporal contusion becomes drowsy on the second day. Her left pupil is now 6 mm and sluggish, and she has a right hemiparesis. What is the mechanism of the pupillary change?`,
      options: [
        `Compression of the superficial parasympathetic fibres of the left oculomotor nerve by the herniating uncus`,
        `Compression of the left optic nerve by the herniating temporal lobe`,
        `Stretching of the left abducens nerve over the petrous apex`,
        `Ischaemia of the Edinger–Westphal nucleus from a Duret haemorrhage`,
        `Interruption of sympathetic fibres in the left cavernous sinus`,
      ],
      correctAnswer: 0,
      explanation: `Lateral transtentorial (uncal) herniation pushes the medial temporal lobe over the tentorial edge, compressing the ipsilateral third nerve. The pupilloconstrictor parasympathetic fibres lie superficially and are affected first, giving a dilated sluggish pupil before eye movement palsy; compression of the cerebral peduncle causes the contralateral hemiparesis. Optic nerve compression causes visual loss and an afferent defect. Sixth nerve stretching causes a lateral rectus palsy without localising value. Duret haemorrhages are preterminal. Sympathetic interruption causes a small pupil.`,
    },
    {
      id: 'q7',
      question: `A 26-year-old man with severe TBI and an ICP monitor has an ICP of 30 mmHg despite head elevation, sedation and normocapnia. Blood pressure is 85/50 mmHg after a laparotomy for splenic injury; he has received 4 units of blood. Serum sodium is 138 mmol/L. Which osmotic therapy is most appropriate?`,
      options: [
        `Mannitol 20% 1 g/kg intravenously`,
        `Furosemide 40 mg intravenously`,
        `Hypertonic saline bolus through a central line`,
        `5% dextrose 500 mL to lower serum osmolality`,
        `Intravenous dexamethasone 10 mg`,
      ],
      correctAnswer: 2,
      explanation: `Both mannitol and hypertonic saline lower ICP, but mannitol is an osmotic diuretic that worsens hypovolaemia and hypotension, which is dangerous in this recently bleeding, hypotensive patient. Hypertonic saline expands intravascular volume while reducing ICP, making it the preferred choice; concentrations above about 3% are given centrally with sodium monitoring. Furosemide causes further volume loss. Hypotonic dextrose worsens cerebral oedema. Steroids increased mortality in the CRASH trial.`,
    },
    {
      id: 'q8',
      question: `A 22-year-old man is brought in 90 minutes after a fall from a motorcycle. He has a GCS of 14, a scalp laceration, and CT shows a small contusion and a thin traumatic subarachnoid haemorrhage. There are no other injuries. Which treatment, according to CRASH-3, is most likely to reduce his risk of head injury-related death?`,
      options: [
        `Methylprednisolone infusion for 48 hours`,
        `Prophylactic hypothermia to 33 °C for 48 hours`,
        `Platelet transfusion`,
        `Routine phenytoin for 3 months`,
        `Tranexamic acid 1 g intravenously over 10 minutes, then 1 g over 8 hours`,
      ],
      correctAnswer: 4,
      explanation: `CRASH-3 showed that tranexamic acid given within 3 hours reduced head injury-related deaths in mild to moderate TBI (GCS 9–15), with greater benefit when given earlier. This patient is within the window. Methylprednisolone increased mortality in CRASH. Prophylactic hypothermia did not help in POLAR. Platelet transfusion is not indicated with a normal count and no antiplatelet drug. Phenytoin reduces early seizures in severe TBI but does not prevent late epilepsy and is not given for months.`,
    },
    {
      id: 'q9',
      question: `A 45-year-old man fell from a palm tree. He has bilateral periorbital bruising without eyelid lacerations, and clear fluid is dripping from his nose. GCS is 15. CT shows a fracture through the cribriform plate and a few bubbles of intracranial air. What is the most appropriate management?`,
      options: [
        `Insert a nasogastric tube to prevent aspiration and start prophylactic ceftriaxone`,
        `Head elevation, advice to avoid nose-blowing and straining, and observation for meningitis without prophylactic antibiotics`,
        `Immediate surgical repair of the anterior fossa floor`,
        `Nasal packing to stop the CSF leak`,
        `Lumbar puncture to confirm the CSF leak`,
      ],
      correctAnswer: 1,
      explanation: `Most traumatic CSF rhinorrhoea from anterior fossa fractures settles within one to two weeks with conservative measures. Systematic reviews have not shown that prophylactic antibiotics reduce meningitis, so the patient is observed and warned of symptoms. A nasogastric tube is contraindicated because it may enter the cranial cavity through the fracture. Immediate repair is reserved for persistent leaks or other indications. Nasal packing risks infection. Lumbar puncture does not confirm a leak; beta-2 transferrin does.`,
    },
    {
      id: 'q10',
      question: `A 29-year-old woman with a GCS of 6 after a car crash has CT showing an 8 mm left acute subdural haematoma with 4 mm midline shift. On arrival her GCS was 10, and her left pupil is now larger than the right. According to the Brain Trauma Foundation surgical guidelines, what is the most appropriate management?`,
      options: [
        `Non-operative management because the haematoma is less than 10 mm thick`,
        `ICP monitoring and evacuate only if ICP exceeds 30 mmHg`,
        `Repeat CT in 24 hours and operate if the haematoma enlarges`,
        `Surgical evacuation because her GCS has fallen by more than 2 points and the pupils are asymmetric`,
        `Burr hole drainage with a subdural drain`,
      ],
      correctAnswer: 3,
      explanation: `A comatose patient (GCS 8 or less) with an ASDH smaller than 10 mm and shift under 5 mm should still be evacuated if the GCS has fallen by 2 or more points since injury, the pupils are asymmetric or fixed, or ICP exceeds 20 mmHg. She meets two of these criteria. Non-operative management and delayed imaging ignore clinical deterioration. The ICP threshold is 20, not 30. Acute clotted subdural blood cannot be drained adequately through burr holes; a craniotomy is needed.`,
    },
    {
      id: 'q11',
      question: `A 33-year-old man with diffuse TBI and an ICP monitor is on deep sedation, head elevation and normocapnia. ICP rises to 32 mmHg for 15 minutes. CT one hour ago showed diffuse swelling without a mass lesion. What is the most appropriate immediate step before escalating therapy?`,
      options: [
        `Proceed immediately to bifrontal decompressive craniectomy`,
        `Check for reversible causes such as tube tie tension, head position, coughing, rising PaCO₂, fever and seizures`,
        `Start a pentobarbital infusion`,
        `Cool the patient to 33 °C`,
        `Hyperventilate to PaCO₂ of 3.0 kPa for 24 hours`,
      ],
      correctAnswer: 1,
      explanation: `Before escalating to higher tiers, simple reversible causes of raised ICP should be sought and corrected: venous obstruction from ties or collars, poor head position, pain, coughing on the tube, hypercapnia, fever, seizures and hyponatraemia, with repeat CT if a new lesion is possible. DECRA showed that early bifrontal craniectomy for diffuse injury worsened functional outcome. Barbiturates and hypothermia are later-tier measures with significant risks. Prolonged deep hyperventilation causes cerebral ischaemia.`,
    },
    {
      id: 'q12',
      question: `A 4-month-old infant is brought in drowsy and pale with a large boggy parietal scalp swelling. The mother says the baby rolled off a low bed. Heart rate is 190 per minute and capillary refill is 5 seconds. CT shows bilateral subdural collections of different densities. Which is the most important additional consideration?`,
      options: [
        `The low-energy fall explains the findings and no further action is needed beyond treatment`,
        `The subdural collections must be acute because infants do not develop chronic subdurals`,
        `Shock in an infant with head injury must be due to intra-abdominal bleeding`,
        `The open fontanelle excludes raised ICP`,
        `Non-accidental injury should be suspected and child protection procedures followed`,
      ],
      correctAnswer: 4,
      explanation: `Bilateral subdural collections of different ages in an infant, with an injury disproportionate to a short fall, should raise suspicion of non-accidental injury; examination for retinal haemorrhages and fractures, and child protection procedures, are required alongside treatment. Infants can become shocked from scalp and intracranial bleeding alone, so the abdomen is not the only source. Open sutures allow compensation but do not exclude raised ICP. Collections of differing density suggest different ages, not uniformly acute blood.`,
    },
    {
      id: 'q13',
      question: `A 25-year-old man with severe TBI and a GCS of 5 is intubated in a district hospital before transfer. Arterial blood gas shows PaO₂ 14 kPa and PaCO₂ 6.8 kPa. Pupils are equal and reactive. What ventilation target is most appropriate?`,
      options: [
        `Increase ventilation to achieve a PaCO₂ of 4.5–5.0 kPa`,
        `Leave PaCO₂ at 6.8 kPa to improve cerebral blood flow`,
        `Hyperventilate to a PaCO₂ of 3.0–3.5 kPa throughout transfer`,
        `Reduce the respiratory rate to allow permissive hypercapnia`,
        `Target a PaO₂ of 8 kPa to avoid oxygen toxicity`,
      ],
      correctAnswer: 0,
      explanation: `Hypercapnia dilates cerebral vessels, increasing cerebral blood volume and ICP, so ventilation should be increased to normocapnia, a PaCO₂ of about 4.5–5.0 kPa. Leaving it high or allowing permissive hypercapnia raises ICP. Routine deep hyperventilation in a patient without signs of herniation causes cerebral vasoconstriction and ischaemia and is not recommended. A PaO₂ of 8 kPa is borderline hypoxic, which worsens secondary injury.`,
    },
    {
      id: 'q14',
      question: `A 38-year-old man in a rural general hospital 6 hours from the nearest CT scanner was hit on the left temple with a plank. He was talking on arrival but in the last 40 minutes his GCS has fallen from 14 to 6, his left pupil is fixed and dilated, and he has a right hemiparesis. He is intubated. A palpable fracture is present over the left temporal bone. What is the most appropriate management?`,
      options: [
        `Arrange transfer by road for CT and neurosurgery`,
        `Give mannitol and wait to see if the pupil reacts`,
        `Perform a right temporal burr hole because the hemiparesis is right sided`,
        `Perform an emergency left temporal burr hole extended to a craniectomy to evacuate an extradural haematoma`,
        `Hyperventilate and give dexamethasone, then transfer`,
      ],
      correctAnswer: 3,
      explanation: `This is a clinically obvious expanding extradural haematoma with herniation in a patient who will not survive a 6-hour transfer. A trained surgeon should perform an emergency burr hole on the side of the dilated pupil and fracture, extend it, evacuate the clot and control the middle meningeal artery. Mannitol and hyperventilation are temporising measures only, and steroids are harmful. The dilated pupil is the most reliable lateralising sign; the hemiparesis is contralateral, so a right burr hole is wrong.`,
    },
    {
      id: 'q15',
      question: `A 20-year-old man remains in deep coma (GCS 5) from the moment of a high-speed crash. His pupils are reactive and there is no haematoma on CT, only a few small haemorrhages at the grey–white junction and in the corpus callosum. What is the most likely diagnosis?`,
      options: [
        `Concussion`,
        `Bilateral chronic subdural haematomas`,
        `Diffuse axonal injury`,
        `Extradural haematoma in evolution`,
        `Aneurysmal subarachnoid haemorrhage`,
      ],
      correctAnswer: 2,
      explanation: `Diffuse axonal injury follows rotational acceleration and characteristically causes coma from the moment of impact without a mass lesion, with small petechial haemorrhages at the grey–white junction, corpus callosum and brainstem; MRI is more sensitive. Concussion is a transient disturbance without prolonged coma. Chronic subdurals develop over weeks and are visible as collections. An evolving extradural haematoma usually shows a collection and often a lucid interval. Aneurysmal SAH centres on the basal cisterns and does not explain a traumatic shearing pattern.`,
    },
    {
      id: 'q16',
      question: `A 68-year-old man fell down five stairs at home. He is now GCS 15 with a frontal bruise, no vomiting, and he takes no anticoagulants. He had a brief loss of consciousness. Using the Canadian CT Head Rule, which feature makes him high risk for needing neurosurgical intervention?`,
      options: [
        `A fall of five stairs`,
        `Brief loss of consciousness`,
        `Frontal scalp bruising`,
        `GCS of 15 at two hours`,
        `Age of 65 years or more`,
      ],
      correctAnswer: 4,
      explanation: `The Canadian CT Head Rule high-risk criteria are GCS below 15 at two hours, suspected open or depressed fracture, signs of basal fracture, two or more episodes of vomiting, and age 65 years or more. His age alone mandates CT. A fall from five stairs is a dangerous mechanism, but this is a medium-risk criterion (for brain injury on CT), not high risk for neurosurgical intervention. Loss of consciousness is an inclusion criterion for the rule, not a risk factor. Bruising alone is not a criterion, and GCS 15 is normal.`,
    },
    {
      id: 'q17',
      question: `A 31-year-old man with severe TBI has refractory ICP above 25 mmHg for 6 hours despite maximal tier 1 and tier 2 therapy. The family asks about decompressive craniectomy. Based on the RESCUEicp trial, what is the most accurate counselling?`,
      options: [
        `It improves both survival and the proportion of patients making a good recovery, with no downside`,
        `It has no effect on mortality and should not be offered`,
        `It reduces mortality but increases the proportion of survivors who are vegetative or severely disabled`,
        `It is only beneficial when performed within 72 hours for diffuse injury with ICP above 20 mmHg`,
        `It worsens survival compared with barbiturate therapy`,
      ],
      correctAnswer: 2,
      explanation: `RESCUEicp randomised patients with refractory ICP above 25 mmHg to last-tier craniectomy or continued medical therapy. Craniectomy reduced mortality, but more survivors were in a vegetative state or had severe disability, so families must understand this trade-off. It did not simply improve good recovery without cost. Mortality was lower, not unchanged or worse. Early craniectomy for diffuse injury at lower ICP thresholds was the DECRA design, which showed worse functional outcome.`,
    },
    {
      id: 'q18',
      question: `A 50-year-old man with severe TBI develops seizures on the second day. He was not on prophylaxis. Regarding anticonvulsants after severe TBI, which statement is correct?`,
      options: [
        `Prophylactic phenytoin for the first week reduces early seizures but does not prevent late post-traumatic epilepsy`,
        `Prophylactic phenytoin for one year prevents late post-traumatic epilepsy`,
        `Seizures after TBI have no effect on ICP and need no treatment`,
        `Levetiracetam has been proven superior to phenytoin in large randomised trials`,
        `Early seizures are those occurring after the first month`,
      ],
      correctAnswer: 0,
      explanation: `Temkin and colleagues showed that phenytoin reduced seizures in the first week after severe TBI but did not prevent late epilepsy, so prophylaxis is recommended for 7 days only. Long-term prophylaxis is not supported. Seizures increase cerebral metabolic demand and ICP and must be treated. Levetiracetam is widely used for tolerability, but evidence of superiority is insufficient. Early seizures occur within the first week, not after a month.`,
    },
    {
      id: 'q19',
      question: `Five days after severe TBI, a 27-year-old man's serum sodium falls to 126 mmol/L. He has a urine output of 3.5 L per day, a high urinary sodium, a falling body weight, a raised haematocrit and postural hypotension. What is the most appropriate treatment?`,
      options: [
        `Fluid restriction to 800 mL per day`,
        `Desmopressin`,
        `Furosemide and hypotonic fluids`,
        `Replacement of salt and water with isotonic or hypertonic saline`,
        `No treatment because the sodium will correct itself`,
      ],
      correctAnswer: 3,
      explanation: `Hyponatraemia with high urinary sodium and signs of hypovolaemia (high urine output, weight loss, raised haematocrit, postural hypotension) indicates cerebral salt wasting rather than SIADH, which is euvolaemic. Treatment is replacement of salt and water. Fluid restriction, appropriate for SIADH, would worsen hypovolaemia and cerebral perfusion. Desmopressin treats diabetes insipidus, which causes hypernatraemia. Diuretics and hypotonic fluids worsen hyponatraemia and oedema. Untreated hyponatraemia worsens cerebral swelling.`,
    },
    {
      id: 'q20',
      question: `A neurosurgery registrar explains to students why a young man with an extradural haematoma talked normally for two hours and then deteriorated within 15 minutes. Which physiological principle best explains the sudden deterioration?`,
      options: [
        `Loss of carbon dioxide reactivity`,
        `Exhaustion of compensatory reserve on the steep part of the intracranial pressure–volume curve`,
        `Sudden development of cytotoxic oedema`,
        `Onset of cerebral vasospasm`,
        `Failure of CSF production`,
      ],
      correctAnswer: 1,
      explanation: `According to the Monro–Kellie doctrine, an expanding haematoma is first compensated by displacement of CSF and venous blood, so ICP stays near normal. Once this reserve is exhausted, the patient moves onto the steep part of the pressure–volume curve, where small further volume increases cause large rises in ICP and herniation. CO₂ reactivity is usually preserved. Cytotoxic oedema and vasospasm develop over a different time course. Reduced CSF production would lower, not raise, ICP.`,
    },
    {
      id: 'q21',
      question: `A 16-year-old boy has a compound depressed fracture of the left frontal bone after being hit with a hammer. CT shows the fragment depressed 12 mm with underlying pneumocephalus and involvement of the frontal sinus. GCS is 15. What is the most appropriate management?`,
      options: [
        `Suture the scalp wound in the emergency department and discharge`,
        `Oral antibiotics and outpatient review`,
        `Observe in hospital and operate only if he develops seizures`,
        `Surgical debridement, elevation of the fracture and dural repair`,
        `Decompressive craniectomy with bone flap storage`,
      ],
      correctAnswer: 3,
      explanation: `Open depressed fractures should be elevated when depressed more than the thickness of the skull, or with dural penetration, pneumocephalus, frontal sinus involvement, haematoma, contamination or cosmetic deformity. He has several indications, so debridement, elevation, inspection and repair of the dura and management of the sinus are required. Simple closure and discharge, or antibiotics alone, leave a contaminated open fracture with a dural breach at risk of meningitis and abscess. A good GCS does not remove these risks. Decompressive craniectomy is for refractory ICP.`,
    },
    {
      id: 'q22',
      question: `A 28-year-old woman at 32 weeks of gestation is brought in after a road crash with a GCS of 10 and a right extradural haematoma requiring surgery. Which approach is most appropriate?`,
      options: [
        `Manual left uterine displacement, maternal resuscitation, involvement of obstetrics, and urgent craniotomy`,
        `Delay head CT until after delivery to avoid fetal radiation`,
        `Immediate caesarean section before any neurosurgical intervention`,
        `Hyperventilate to PaCO₂ of 3.5 kPa throughout surgery to protect both mother and fetus`,
        `Manage the haematoma non-operatively until 37 weeks`,
      ],
      correctAnswer: 0,
      explanation: `Resuscitating the mother is the best way to protect the fetus: relieve aortocaval compression, maintain oxygenation and blood pressure, involve obstetricians for fetal monitoring, and evacuate the haematoma urgently. Head CT gives a negligible fetal dose and must never be withheld. Caesarean section is not a prerequisite, though obstetric decisions run in parallel. Deep hyperventilation reduces uteroplacental and cerebral flow. Delaying surgery for weeks in an operative EDH risks maternal and fetal death.`,
    },
    {
      id: 'q23',
      question: `A 34-year-old man with severe TBI in intensive care is noted to have a urine output of 400 mL per hour, a serum sodium of 156 mmol/L and a urine osmolality of 120 mOsm/kg. What is the most likely diagnosis?`,
      options: [
        `Syndrome of inappropriate antidiuretic hormone secretion`,
        `Cerebral salt wasting`,
        `Osmotic diuresis from hyperglycaemia`,
        `Acute tubular necrosis`,
        `Cranial diabetes insipidus`,
      ],
      correctAnswer: 4,
      explanation: `Large volumes of dilute urine with hypernatraemia indicate cranial diabetes insipidus from pituitary stalk or hypothalamic injury; in severe TBI it may herald brainstem death. Treatment is free water replacement and desmopressin. SIADH and cerebral salt wasting cause hyponatraemia. Osmotic diuresis from glucose or mannitol produces urine that is not dilute, and glucose would be raised. Acute tubular necrosis typically causes oliguria or isosthenuric urine, not very dilute polyuria with high sodium.`,
    },
    {
      id: 'q24',
      question: `In a regional hospital without ICP monitors, a team caring for a ventilated patient with severe TBI asks whether care without a monitor is acceptable. Which trial best informs this discussion?`,
      options: [
        `CRASH, which showed corticosteroids reduce mortality without monitoring`,
        `DECRA, which showed craniectomy can replace ICP monitoring`,
        `BEST-TRIP, which found no difference in outcome between monitor-guided care and care guided by imaging and clinical examination`,
        `POLAR, which showed hypothermia removes the need for ICP monitoring`,
        `CRASH-3, which showed tranexamic acid controls ICP`,
      ],
      correctAnswer: 2,
      explanation: `BEST-TRIP, conducted in Bolivia and Ecuador, compared a protocol guided by ICP monitoring with one guided by serial imaging and clinical examination and found no difference in outcome. It supports structured, protocol-driven care without monitors in low-resource settings. CRASH showed steroids increase mortality. DECRA examined early craniectomy, not monitoring. POLAR found no benefit from prophylactic hypothermia. CRASH-3 assessed tranexamic acid for mortality reduction from bleeding, not ICP control.`,
    },
    {
      id: 'q25',
      question: `A 55-year-old man has a GCS of 4 after a fall. His blood pressure has risen to 210/110 mmHg, his pulse is 44 per minute, and breathing is irregular. His right pupil is fixed and dilated. What is the best interpretation of these findings?`,
      options: [
        `Neurogenic shock from a cervical cord injury`,
        `Cushing response indicating brainstem compression from raised ICP and impending herniation`,
        `Hypertensive emergency requiring immediate intravenous labetalol`,
        `Autonomic dysreflexia from a full bladder`,
        `Cardiac contusion with complete heart block`,
      ],
      correctAnswer: 1,
      explanation: `Hypertension, bradycardia and irregular respiration in a comatose patient with a dilated pupil is the Cushing response, a late sign of brainstem compression and impending herniation. Emergency measures (osmotherapy, brief hyperventilation) and urgent CT and surgery are needed. Lowering the blood pressure with labetalol would reduce cerebral perfusion. Neurogenic shock causes hypotension with bradycardia. Autonomic dysreflexia occurs with established high cord injury. Heart block would not explain the pupil or breathing pattern.`,
    },
  ],
};

export default article;
