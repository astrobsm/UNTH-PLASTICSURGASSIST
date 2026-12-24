import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Neurosurgical Emergencies: Recognition and Management',

  overview: `A 24-year-old commercial motorcyclist is brought to the adult Emergency Unit at about midnight after a collision with a bus on the Enugu–Onitsha expressway. Witnesses say he was "knocked out" for a few minutes, then sat up, talked and even asked for his phone. Two hours later he is restless, vomiting and his speech is slurred. By the time the surgical registrar arrives his Glasgow Coma Scale (GCS) score is 9, his right pupil is larger than the left and sluggish, and there is a boggy swelling over the right temple. The CT scanner is working tonight, the neurosurgery registrar is in theatre with another case, and the nearest relative has gone to look for money. What happens in the next sixty minutes will decide whether this young man returns to work or dies.

**Neurosurgical emergencies** are conditions of the brain, spinal cord, their coverings or their cerebrospinal fluid (CSF) pathways in which delay in recognition or treatment leads to death or permanent neurological disability, and in which a time-critical intervention, medical, procedural or operative, changes outcome. The common thread is that nervous tissue tolerates ischaemia and compression very poorly: a neuron that is deprived of perfusion for minutes, or a spinal cord compressed for hours, may never recover.

The emergencies a surgeon at a teaching hospital in Nigeria will meet fall into a few groups:

- **Traumatic brain injury (TBI)** and its expanding mass lesions: extradural and subdural haematomas, contusions and depressed or penetrating skull fractures
- **Raised intracranial pressure (ICP)** and brain herniation from any cause
- **Spontaneous intracranial haemorrhage**: aneurysmal subarachnoid haemorrhage (SAH) and hypertensive intracerebral haemorrhage (ICH)
- **Acute hydrocephalus**, including blocked ventriculoperitoneal shunts in children
- **Spinal emergencies**: traumatic spinal cord injury (SCI), cauda equina syndrome (CES) and malignant or infective spinal cord compression
- **Intracranial and spinal infections** behaving as mass lesions: brain abscess, subdural empyema and spinal epidural abscess

Many of these patients first reach a general surgeon, an emergency physician or a house officer rather than a neurosurgeon. In much of sub-Saharan Africa there are very few neurosurgeons for the population, CT scanning is not always available at night or is unaffordable to the patient, and intensive care beds are scarce. The general surgeon therefore needs to recognise the emergency, start the resuscitation that prevents **secondary brain injury**, decide on imaging, communicate clearly with the neurosurgical team, and in some situations perform life-saving procedures such as an emergency burr hole or craniotomy for an extradural haematoma when transfer is impossible.

This lecture is organised around the principles that unite all these conditions (the physiology of intracranial pressure and perfusion, the systematic assessment of the unconscious or injured patient) and then works through each emergency in turn, with classification, investigation, management algorithms, complications, special groups and adaptations for resource-limited practice.`,

  learningObjectives: [
    'Explain the Monro–Kellie doctrine, cerebral perfusion pressure and autoregulation, and use them to justify the targets of neuroresuscitation',
    'Recognise the clinical features of raised intracranial pressure and of each brain herniation syndrome, and start emergency ICP-lowering treatment',
    'Assess a head-injured patient with the GCS, pupils and lateralising signs, classify severity, and apply evidence-based rules for CT imaging',
    'Distinguish extradural, acute subdural and chronic subdural haematoma clinically and radiologically, and state the indications for operative evacuation',
    'Describe the recognition, grading and initial management of aneurysmal subarachnoid haemorrhage, including nimodipine and the prevention of rebleeding',
    'Assess and manage acute traumatic spinal cord injury, distinguish spinal from neurogenic shock, and recognise cauda equina and metastatic cord compression as surgical emergencies',
    'Outline the principles and steps of emergency burr holes, trauma craniotomy and external ventricular drainage',
    'Adapt the management of neurosurgical emergencies to children, the elderly on anticoagulants, pregnant women and resource-limited settings',
  ],

  sections: [
    {
      title: 'Epidemiology and the Burden of Neurotrauma',
      content: `**Traumatic brain injury** is the dominant neurosurgical emergency worldwide and the commonest cause of death and disability in young adults after injury. Global estimates run into tens of millions of new cases each year, with the highest incidence and the worst outcomes in low- and middle-income countries, where road traffic crashes are the leading mechanism. Falls predominate in the elderly and in high-income countries, while assault, gunshot wounds and falls from trees or buildings contribute heavily in Africa.

In Nigerian teaching hospitals, head injury is one of the commonest reasons for surgical emergency admission and a major contributor to emergency department mortality. Published series from across the country consistently report that most patients are young men, that **road traffic crashes, particularly those involving commercial motorcycles**, are the leading cause, and that helmet use among injured motorcyclists is low. Late presentation, absent pre-hospital care, transport in private vehicles or on the back of motorcycles without spinal precautions, and inability to pay for CT scanning are recurring themes. These system factors, rather than lack of knowledge of the correct treatment, account for much of the difference in outcome between African and high-income centres.

Other emergencies in this lecture are less common but carry high stakes:

- **Aneurysmal SAH** affects people of working age; roughly a third of patients die within the first month in many series, some before reaching hospital, and survivors frequently have cognitive deficits.
- **Hypertensive ICH** is relatively more common in African populations, reflecting the high prevalence of poorly controlled hypertension, and it often affects people in mid-life.
- **Traumatic SCI** mainly affects young men after road crashes and falls; in Nigeria, falls from palm trees are a well-recognised mechanism in the south-east and south-south.
- **Hydrocephalus** in infants, including post-infectious hydrocephalus after neonatal sepsis and meningitis, is common in sub-Saharan Africa, and shunt malfunction is a frequent paediatric neurosurgical emergency.

The common denominator is time. The phrase **"time is brain"** applies to the expanding haematoma, the herniating brain, the cord under compression and the failing shunt alike.`,
      subsections: [
        {
          title: 'Primary and secondary brain injury',
          content: `**Primary injury** is the damage done at the moment of impact: contusion, laceration, shearing of axons and tearing of vessels. Nothing the clinician does can reverse it; it can only be prevented, by helmets, seat belts, road safety and fall prevention.

**Secondary injury** is the further damage that follows in the minutes, hours and days afterwards, and it is the target of all neuroresuscitation. Its causes are:

- **Systemic insults**: hypoxia, hypotension, hypercarbia or hypocarbia, anaemia, hypoglycaemia or hyperglycaemia, hyponatraemia, pyrexia
- **Intracranial insults**: expanding haematoma, cerebral oedema, raised ICP, seizures, vasospasm, infection and hydrocephalus

Large observational datasets from the Traumatic Coma Data Bank showed that **a single episode of hypotension (systolic below 90 mmHg) or hypoxia (PaO2 below 60 mmHg)** after severe head injury is associated with a marked increase in mortality. The practical consequence is that the first doctor to see a head-injured patient, whoever they are, has a powerful influence on outcome simply by securing the airway, oxygenating, restoring blood pressure and getting a mass lesion to theatre.`,
        },
        {
          title: 'Why general surgeons must know this',
          content: `In many West African hospitals the general surgeon is the first and sometimes only surgeon available. The West African College of Surgeons expects trainees in general surgery to manage head and spinal injuries initially, to read a CT head scan, and to perform emergency burr holes and craniotomy for extradural haematoma where neurosurgical care is unavailable. Examiners in the Part I and Part II examinations repeatedly test the lucid interval, Cushing's response, herniation syndromes, the GCS, surgical indications for haematomas, spinal shock and the management of SAH. Beyond the examination, the ability to stabilise and correctly triage these patients is one of the most life-saving skills a surgeon can carry.`,
        },
      ],
    },
    {
      title: 'Applied Physiology: Pressure, Flow and the Monro–Kellie Doctrine',
      content: `The adult skull is a rigid box of fixed volume containing three components: **brain** (about 80% of the volume), **blood** (about 10%) and **CSF** (about 10%). The **Monro–Kellie doctrine** states that because the total volume is fixed, an increase in one component, or the addition of a new one such as a haematoma, tumour or abscess, must be compensated by a decrease in another, or ICP will rise.

The compensatory reserve is limited. In the early phase, CSF is displaced into the spinal subarachnoid space and venous blood is squeezed out of the cerebral sinuses, so ICP barely changes despite a growing mass. Once these buffers are exhausted, the **pressure–volume curve** turns steeply upward, and small additional volumes (a few millilitres of haematoma, a little more oedema, a rise in PaCO2) produce large rises in ICP. This explains why a patient with an extradural haematoma can appear well and then deteriorate catastrophically within minutes: they have simply reached the knee of the curve.

Normal ICP in an adult lying supine is about **5–15 mmHg**. It is lower in infants and children. Sustained values above about 20–22 mmHg are considered pathological and are associated with worse outcome after TBI.`,
      subsections: [
        {
          title: 'Cerebral perfusion pressure',
          content: `Blood flow to the brain depends on the pressure gradient across the cerebral circulation:

**Cerebral perfusion pressure (CPP) = mean arterial pressure (MAP) minus ICP**

A patient with a MAP of 90 mmHg and an ICP of 30 mmHg has a CPP of 60 mmHg. If the same patient becomes hypotensive with a MAP of 65 mmHg, CPP falls to 35 mmHg and the brain becomes ischaemic. This simple equation underpins two rules of neuroresuscitation: **never allow hypotension**, and **lower ICP promptly**. Current Brain Trauma Foundation (BTF) guidance recommends a CPP target of about **60–70 mmHg** in severe TBI; pushing CPP above 70 mmHg with fluids and vasopressors increases the risk of acute respiratory distress syndrome without improving outcome.

The mean arterial pressure is estimated as diastolic pressure plus one third of the pulse pressure.`,
        },
        {
          title: 'Autoregulation and carbon dioxide reactivity',
          content: `In the healthy brain, **pressure autoregulation** keeps cerebral blood flow nearly constant over a MAP range of roughly 50–150 mmHg by constriction or dilatation of the arterioles. After TBI, SAH or ICH, autoregulation is often impaired, so cerebral blood flow becomes passively dependent on blood pressure: hypotension causes ischaemia, and severe hypertension can increase oedema and bleeding.

**Carbon dioxide reactivity** is usually preserved longer. Cerebral blood flow changes by about 3–4% for each 1 mmHg change in PaCO2. Hypercarbia dilates cerebral vessels, increases cerebral blood volume and raises ICP; this is why a head-injured patient who is hypoventilating, obstructing his airway or over-sedated without ventilation deteriorates. Hyperventilation does the opposite, constricting vessels and lowering ICP within minutes, but at the cost of reduced flow and possible ischaemia. Hyperventilation is therefore a **temporary rescue manoeuvre**, not a sustained therapy.

**Oxygen** has a weaker effect: cerebral vessels dilate sharply when PaO2 falls below about 50–60 mmHg, adding to raised ICP in the hypoxic patient.`,
        },
        {
          title: 'Cerebral oedema',
          content: `Two main types of oedema contribute to raised ICP:

| Type | Mechanism | Typical settings | Response to steroids |
| --- | --- | --- | --- |
| Vasogenic | Breakdown of the blood–brain barrier; protein-rich fluid in white matter | Tumours, abscess, contusion margins | Responds well (tumours, abscess) |
| Cytotoxic | Failure of the cell membrane sodium–potassium pump; intracellular swelling | Ischaemia, hypoxia, severe TBI | Does not respond |
| Interstitial | Transependymal CSF flow | Obstructive hydrocephalus | Does not respond; needs CSF diversion |
| Osmotic | Plasma hypo-osmolality | Hyponatraemia, rapid correction of hyperglycaemia | Correct sodium and osmolality |

This table explains a classic examination point: **dexamethasone helps the oedema around a brain tumour or abscess but has no place in traumatic brain injury**, where the CRASH trial showed that corticosteroids increased mortality.`,
        },
      ],
    },
    {
      title: 'Raised Intracranial Pressure and Herniation Syndromes',
      content: `Raised ICP is the final common pathway by which most intracranial emergencies kill. Its clinical features depend on the speed of onset.

**Symptoms and signs of raised ICP**

- Headache, typically worse in the morning, on coughing, straining or bending
- Vomiting, often without nausea, and sometimes projectile in children
- Declining level of consciousness, the most sensitive sign, measured by the GCS
- Papilloedema, which takes hours to days to develop and is therefore often absent in acute trauma
- False localising signs, especially a sixth cranial nerve palsy from stretching of the abducens nerve
- In infants, a bulging anterior fontanelle, separated sutures, enlarging head circumference and "sunsetting" of the eyes

**Cushing's response** (Cushing's triad) is the combination of **systemic hypertension with a widened pulse pressure, bradycardia and irregular respiration**. It reflects brainstem ischaemia, with a sympathetic surge to restore brainstem perfusion and a reflex vagal bradycardia. It is a **late and pre-terminal sign** of impending herniation. The clinician who waits for Cushing's response before acting has waited too long.`,
      subsections: [
        {
          title: 'Herniation syndromes',
          content: `When pressure differs between intracranial compartments, brain shifts through the rigid openings formed by the falx, the tentorium and the foramen magnum.

| Syndrome | Displaced structure and route | Key clinical features |
| --- | --- | --- |
| Subfalcine (cingulate) | Cingulate gyrus under the falx | Often clinically silent; may compress the anterior cerebral artery causing leg weakness |
| Transtentorial uncal (lateral) | Medial temporal lobe (uncus) through the tentorial hiatus | Ipsilateral fixed dilated pupil (third nerve compression), declining GCS, contralateral hemiparesis |
| Central (axial) transtentorial | Diencephalon and midbrain pushed downward | Small reactive pupils progressing to mid-position fixed pupils, Cheyne–Stokes respiration, decorticate then decerebrate posturing, diabetes insipidus |
| Tonsillar | Cerebellar tonsils through the foramen magnum | Neck stiffness, head tilt, sudden apnoea, cardiovascular collapse; precipitated by lumbar puncture in a patient with a mass |
| Upward transtentorial | Cerebellum upward through the hiatus | Posterior fossa mass, often after ventricular drainage; vomiting, declining GCS |

Two refinements are frequently examined:

- **Kernohan's notch phenomenon**: compression of the contralateral cerebral peduncle against the tentorial edge produces a hemiparesis on the **same side** as the mass, a false localising sign. The pupil is the more reliable lateralising sign; a dilated pupil is on the side of the lesion in most cases.
- **Duret haemorrhages**: small brainstem haemorrhages caused by stretching of perforating branches of the basilar artery during downward herniation, usually indicating a fatal outcome.

The third nerve carries parasympathetic pupilloconstrictor fibres on its outer surface, so compression first produces **pupillary dilatation** before ptosis and ophthalmoplegia.`,
        },
        {
          title: 'Emergency measures for raised ICP',
          content: `These measures are started at once in any patient with signs of raised ICP or herniation, while preparations for imaging and definitive treatment proceed.

1. Secure the airway, with intubation if the GCS is 8 or less or the airway is threatened; oxygenate to a saturation above 94% and ventilate to a PaCO2 of about 4.5–5.0 kPa (35–38 mmHg).
2. Maintain blood pressure: avoid hypotension with isotonic fluids (0.9% saline), blood and vasopressors as needed; avoid hypotonic fluids such as 5% dextrose.
3. Position the patient head up at about 30 degrees with the head in the midline, and loosen cervical collars or ties that obstruct jugular venous drainage.
4. Give adequate sedation and analgesia in the ventilated patient, and treat seizures, fever and hypoglycaemia.
5. Give osmotherapy: **mannitol 0.25–1 g/kg IV** over 15–20 minutes (20% solution), or **hypertonic saline** (for example 3% saline 2–5 mL/kg over 10–20 minutes, or more concentrated solutions through a central line according to local protocol). Neither has been shown to be clearly superior; hypertonic saline is preferred in the hypotensive or hypovolaemic patient because mannitol is a diuretic.
6. Use brief hyperventilation to a PaCO2 of about 4.0–4.5 kPa (30–34 mmHg) only as a bridge for a patient who is actively herniating, on the way to theatre or CT.
7. Remove the cause: evacuate the haematoma, drain CSF, or excise the lesion.

Mannitol requires a urinary catheter and monitoring of serum sodium and osmolality; it is usually withheld when serum osmolality exceeds about 320 mOsm/kg. Steroids are given only for vasogenic oedema from tumours or abscess, never for trauma.`,
        },
      ],
    },
    {
      title: 'Assessment of the Head-Injured or Comatose Patient',
      content: `The assessment of any patient with a suspected neurosurgical emergency follows the **ATLS (Advanced Trauma Life Support)** sequence. The brain cannot be saved if the patient dies of airway obstruction or haemorrhage, and hypoxia and hypotension are the main preventable causes of secondary brain injury.

**Primary survey**

- **A**: airway with cervical spine protection. Assume a cervical spine injury in every patient with a significant head injury until proven otherwise. A patient with GCS 8 or less usually needs a definitive airway.
- **B**: breathing and ventilation; look for chest injuries causing hypoxia.
- **C**: circulation and haemorrhage control. Hypotension in an adult with a head injury is **almost never caused by the head injury** (except in infants, terminal brainstem failure, or scalp haemorrhage); look for bleeding in the chest, abdomen, pelvis and long bones. A scalp laceration can bleed enough to cause shock and should be controlled with pressure, sutures or clips.
- **D**: disability. Record the GCS, the pupils (size and reaction) and lateralising limb weakness, and check blood glucose.
- **E**: exposure, with prevention of hypothermia.

The **secondary survey** includes a head-to-toe examination looking for scalp wounds, depressed fractures, signs of base of skull fracture, CSF leak, and associated injuries, together with a full neurological examination and an AMPLE history (allergies, medications including anticoagulants, past history, last meal, events).`,
      subsections: [
        {
          title: 'The Glasgow Coma Scale',
          content: `The GCS, described by Teasdale and Jennett in 1974, is the universal language of consciousness. Always report its three components rather than the total alone.

| Component | Response | Score |
| --- | --- | --- |
| Eye opening | Spontaneous | 4 |
| Eye opening | To sound (voice) | 3 |
| Eye opening | To pressure (pain) | 2 |
| Eye opening | None | 1 |
| Verbal | Orientated | 5 |
| Verbal | Confused | 4 |
| Verbal | Words (inappropriate) | 3 |
| Verbal | Sounds (incomprehensible) | 2 |
| Verbal | None | 1 |
| Motor | Obeys commands | 6 |
| Motor | Localises to pressure | 5 |
| Motor | Normal flexion (withdrawal) | 4 |
| Motor | Abnormal flexion (decorticate) | 3 |
| Motor | Extension (decerebrate) | 2 |
| Motor | None | 1 |

Practical points:

- Use a **standardised central stimulus** (trapezius squeeze or supraorbital pressure) to test localisation, and a peripheral stimulus (fingernail bed pressure) for eye opening and flexion.
- Record the **best motor response** in the better arm; motor score is the most powerful prognostic component.
- When a component cannot be tested (eyes swollen shut, intubated), record it as "not testable" (for example V = T) rather than guessing.
- Assess after resuscitation, because hypoxia, hypotension, alcohol, drugs and hypoglycaemia all depress the GCS.
- **A fall of 2 or more points**, a new unequal pupil or new limb weakness is a neurological deterioration that demands urgent reassessment and imaging.`,
        },
        {
          title: 'Classifying head injury severity',
          content: `| Severity | GCS | Typical implications |
| --- | --- | --- |
| Mild (minor) | 13–15 | Most recover; a minority have intracranial lesions; use CT decision rules |
| Moderate | 9–12 | Significant risk of intracranial lesion and deterioration; CT for all, admit |
| Severe | 3–8 | Coma; definitive airway, CT, neurosurgical referral, ICU care |

The GCS after resuscitation is used for classification. Pupillary reactivity, age, CT findings (Marshall or Rotterdam CT classifications) and the presence of hypoxia or hypotension add prognostic information; validated models such as the CRASH and IMPACT prognostic calculators combine these variables.`,
        },
        {
          title: 'Who needs a CT head scan?',
          content: `Non-contrast CT of the head is the investigation of choice for acute head injury: it is quick, widely available and shows blood, fractures, mass effect and hydrocephalus. MRI is better for diffuse axonal injury, posterior fossa and spinal cord lesions but is rarely an emergency investigation.

For patients with minor head injury, validated decision rules identify who needs CT. The **Canadian CT Head Rule** (Stiell and colleagues, 2001) applies to patients with GCS 13–15 after witnessed loss of consciousness, amnesia or disorientation. High-risk factors for neurosurgical intervention are:

- GCS below 15 at 2 hours after injury
- Suspected open or depressed skull fracture
- Any sign of base of skull fracture
- Two or more episodes of vomiting
- Age 65 years or older

Medium-risk factors (for a lesion on CT) are amnesia before impact of 30 minutes or more and a dangerous mechanism (pedestrian struck, ejection from a vehicle, fall from more than 3 feet or five stairs).

The **NICE head injury guideline** (NG232, 2023) uses similar criteria and advises considering CT within 8 hours of injury for patients on anticoagulants even when there is no other indication, because their risk of intracranial bleeding is higher (the earlier 2014 guideline made this a firm recommendation for warfarin). In children, the **PECARN rules** (Kuppermann and colleagues, 2009) identify those at very low risk who can safely avoid CT, reducing radiation exposure.

In a setting where CT is unaffordable or unavailable, these criteria still help prioritise which patients must be scanned or transferred and which can be observed with regular neurological observations.`,
        },
        {
          title: 'Reading the emergency CT head',
          content: `A systematic approach avoids missed lesions. A widely taught mnemonic is **"Blood Can Be Very Bad"**:

- **Blood**: look for extra-axial collections (extradural, subdural), subarachnoid blood in the sulci, basal cisterns and Sylvian fissures, intraventricular and intraparenchymal blood. Acute blood is bright (hyperdense).
- **Cisterns**: the basal cisterns (especially the perimesencephalic cisterns around the midbrain) should be visible; effacement indicates raised ICP and impending herniation.
- **Brain**: grey–white differentiation, contusions, oedema, midline shift (measured at the septum pellucidum) and mass effect.
- **Ventricles**: size, symmetry, effacement or hydrocephalus.
- **Bone**: review on bone windows for fractures, pneumocephalus and fluid in the sinuses or mastoid air cells.

**Midline shift greater than 5 mm** and **compressed or absent basal cisterns** are the two most important signs of significant mass effect.`,
        },
      ],
    },
    {
      title: 'Extradural Haematoma',
      content: `An **extradural (epidural) haematoma (EDH)** is a collection of blood between the inner table of the skull and the dura mater. In about 85–95% of adult cases it is associated with a skull fracture, classically a **squamous temporal bone fracture tearing the middle meningeal artery** at the pterion. Venous EDH from the dural sinuses or diploic veins also occurs, particularly in the posterior fossa and in children.

EDH is relatively uncommon, found in a small minority of head-injured patients, but it is the archetypal neurosurgical emergency because **it is almost entirely reversible if evacuated promptly** and almost uniformly fatal if it is not. The underlying brain is often uninjured, so outcomes after timely surgery are excellent. It is commonest in young adults; it is rare in the elderly because the dura is firmly adherent to the skull.`,
      subsections: [
        {
          title: 'Clinical presentation',
          content: `The classic sequence is:

1. A blow to the side of the head with brief loss of consciousness from concussion.
2. A **lucid interval** of minutes to hours, during which the patient may talk and appear well.
3. Progressive headache, vomiting, restlessness and a falling GCS as the arterial haematoma expands.
4. An ipsilateral dilated pupil, contralateral hemiparesis and, finally, bilateral fixed pupils, Cushing's response and death from transtentorial herniation.

The lucid interval is a classic examination point but is present in only a minority of patients (often quoted as fewer than half). Some are unconscious from the start because of associated brain injury; others never lose consciousness at all. The lesson is that **any patient who deteriorates after a head injury has an expanding haematoma until proven otherwise**.

A boggy temporal scalp swelling, a palpable fracture or bruising over the temporal region in a patient with headache should raise suspicion even when the GCS is 15.`,
        },
        {
          title: 'CT appearance and surgical indications',
          content: `On CT an acute EDH is a **biconvex (lentiform) hyperdense collection** that is limited by the cranial sutures, because the dura is tightly attached at the sutures, but that **can cross the midline** and the dural venous sinuses. Mixed density with low-attenuation areas (the "swirl sign") indicates active bleeding of unclotted blood and predicts expansion.

The Brain Trauma Foundation surgical guidelines (Bullock and colleagues, 2006) recommend:

| Situation | Recommendation |
| --- | --- |
| EDH volume greater than 30 cm3 | Evacuate regardless of GCS |
| Volume less than 30 cm3, thickness less than 15 mm, midline shift less than 5 mm, GCS above 8, no focal deficit | May be managed non-operatively with serial CT and close observation in a neurosurgical centre |
| Acute EDH with coma (GCS below 9) and anisocoria | Evacuate as soon as possible |

Volume is estimated at the bedside using the **ABC/2 formula**: the greatest diameter (A) times the perpendicular diameter on the same slice (B) times the number of slices with haematoma multiplied by slice thickness (C), divided by two, all in centimetres.

Temporal and posterior fossa EDH warrant a lower threshold for surgery because they cause brainstem compression at smaller volumes.`,
        },
        {
          title: 'Outcome',
          content: `Mortality for EDH in modern series is low in patients operated on before coma but rises sharply in those who arrive with bilateral fixed pupils. The **interval between deterioration and decompression** is the most important modifiable factor. This is why, in a hospital without a neurosurgeon on site, a trained general surgeon who evacuates an EDH in a deteriorating patient can save a life that would be lost during a long transfer. Associated intradural injuries, age, preoperative GCS and pupillary status determine prognosis.`,
        },
      ],
    },
    {
      title: 'Subdural Haematoma: Acute and Chronic',
      content: `A **subdural haematoma (SDH)** is a collection of blood between the dura and the arachnoid. It usually results from tearing of **bridging cortical veins** that cross the subdural space to drain into the dural venous sinuses, especially the superior sagittal sinus, under acceleration–deceleration forces. Acute SDH can also arise from bleeding cortical arteries or contusions.

SDH is classified by age on CT:

| Type | Time since injury | CT density | Typical patient |
| --- | --- | --- | --- |
| Acute | Up to about 3 days | Hyperdense | High-energy trauma, any age; often with underlying brain injury |
| Subacute | About 3 days to 3 weeks | Isodense (may be missed) | Mixed |
| Chronic | More than about 3 weeks | Hypodense, sometimes with septations or mixed density from rebleeding | Elderly, alcohol use, anticoagulants, antiplatelets, atrophy, shunts |

On CT, SDH is **crescentic (concavo-convex)**, conforms to the surface of the brain, **crosses suture lines** but does **not cross the midline**, because it is limited by the falx and tentorium.`,
      subsections: [
        {
          title: 'Acute subdural haematoma',
          content: `Acute SDH is far more lethal than EDH because it usually accompanies **severe underlying brain injury**, cortical contusion and swelling. Many patients are unconscious from the moment of injury, and a lucid interval is less common.

The BTF surgical guidelines recommend evacuation of an acute SDH with:

- **Thickness greater than 10 mm or midline shift greater than 5 mm**, regardless of GCS
- A smaller SDH in a comatose patient (GCS below 9) whose GCS has fallen by 2 or more points from injury to admission, or who has asymmetric or fixed dilated pupils, or whose ICP exceeds 20 mmHg

Surgery is a **large trauma craniotomy** (a "question-mark" fronto-temporo-parietal flap), evacuation of clot, control of the bleeding source and, if the brain is swollen, leaving the bone flap out (**decompressive craniectomy**). Burr holes are inadequate for acute SDH because the clot is solid.

Mortality remains high, particularly in the elderly, in patients on anticoagulants, and in those with poor pre-operative GCS and pupillary abnormalities.`,
        },
        {
          title: 'Chronic subdural haematoma',
          content: `**Chronic SDH** is one of the commonest conditions in neurosurgical practice and is increasing as populations age and use of anticoagulant and antiplatelet drugs rises. Often the initial trauma is trivial or forgotten. Brain atrophy stretches the bridging veins, a small bleed provokes an inflammatory membrane with fragile neovessels, and repeated microhaemorrhage and fluid exudation enlarge the collection over weeks.

Presentation is insidious and varied: headache, confusion, memory loss, behavioural change, drowsiness, falls, hemiparesis, dysphasia or seizures. It is a classic mimic of **dementia, stroke and delirium** in the elderly, and the diagnosis is easily missed unless a CT is done.

Management:

- Correct coagulopathy and stop antiplatelet agents where safe, in consultation with the prescribing physician.
- Symptomatic collections with mass effect are drained, usually through **one or two burr holes** with irrigation. A randomised trial by Santarius and colleagues (Lancet, 2009) showed that placing a **subdural drain for about 48 hours** after burr-hole evacuation roughly halved recurrence and reduced six-month mortality; drains are now standard.
- Small asymptomatic collections may be observed with serial imaging.
- Dexamethasone was tested in the Dex-CSDH trial (Hutchinson and colleagues, NEJM, 2020) and resulted in **worse outcomes** than placebo; it is not recommended as routine treatment.
- **Middle meningeal artery embolisation** cuts off the blood supply to the neomembranes. Randomised trials published in 2024 (including EMBOLISE, MAGIC-MT and STEM) reported fewer recurrences or progressions when it was added to standard management, so it is becoming an accepted adjunct in centres with interventional neuroradiology; it is not yet available in most Nigerian hospitals.

Recurrence after drainage occurs in roughly 10–20% of patients and requires repeat drainage.`,
        },
      ],
    },
    {
      title: 'Other Traumatic Lesions and Skull Fractures',
      content: `Not every significant head injury produces a single evacuable haematoma. The surgeon must also recognise contusions, diffuse injury and the various types of skull fracture, each with its own risks.

| Lesion | Mechanism and features | Key management points |
| --- | --- | --- |
| Cerebral contusion | Bruising of cortex, usually frontal and temporal poles from impact against the skull base; coup and contrecoup | May enlarge ("blossom") over 24–72 hours; repeat CT if deteriorating; surgery for large lesions with mass effect |
| Diffuse axonal injury (DAI) | Shearing of axons at grey–white junction, corpus callosum, brainstem from rotational acceleration | Coma out of proportion to CT; small haemorrhages on CT or MRI; non-operative, ICP and ICU care |
| Traumatic SAH | Blood in sulci from torn pial vessels | One of the commonest CT findings in TBI; marker of severity; rarely needs surgery |
| Intraventricular haemorrhage | Blood in ventricles | Risk of hydrocephalus; may need external ventricular drain |
| Diffuse brain swelling | Hyperaemia and oedema, commoner in children | ICP control; decompressive craniectomy in selected refractory cases |`,
      subsections: [
        {
          title: 'Skull fractures',
          content: `**Linear vault fractures** are themselves harmless, but they markedly increase the probability of an underlying haematoma, especially across the middle meningeal groove or a venous sinus. A conscious patient with a skull fracture should have a CT scan.

**Depressed skull fractures** are those in which a fragment is driven below the inner table. Operative elevation is generally recommended when:

- The fracture is **open (compound)**, with depression greater than the thickness of the skull, dural penetration, significant pneumocephalus, gross contamination, frontal sinus involvement or underlying haematoma
- There is significant cosmetic deformity
- The depression is greater than about 1 cm or there is underlying mass effect

Open depressed fractures need antibiotics, tetanus prophylaxis and debridement with dural repair, ideally within 24 hours. Fractures over a dural venous sinus are dangerous to elevate because of torrential bleeding; they are often managed conservatively if closed and not causing mass effect.

**Ping-pong fractures** in infants are greenstick indentations of the soft skull and may be elevated for cosmetic reasons or left to remodel.`,
        },
        {
          title: 'Base of skull fractures and CSF leaks',
          content: `Fractures of the skull base are diagnosed mainly clinically:

- **Anterior cranial fossa**: periorbital bruising confined to the orbital margin ("raccoon" or "panda" eyes), subconjunctival haemorrhage with no posterior limit, CSF rhinorrhoea, anosmia
- **Middle cranial fossa (petrous temporal)**: bruising over the mastoid (**Battle's sign**, appearing after a day or more), haemotympanum, CSF otorrhoea, conductive or sensorineural deafness, facial nerve palsy

CSF in nasal discharge may be suspected from the "halo" or "double ring" sign on filter paper and confirmed by **beta-2 transferrin** testing. Most traumatic CSF leaks stop spontaneously within a week with head elevation and avoidance of nose-blowing. Persistent leaks need neurosurgical or endoscopic repair. **Prophylactic antibiotics for CSF leaks are not recommended** by most guidelines, because they do not clearly reduce meningitis and select resistant organisms; pneumococcal vaccination is advised. A nasogastric tube must never be passed blindly in a patient with suspected anterior base of skull fracture, because it can enter the cranial cavity; use the orogastric route.`,
        },
        {
          title: 'Penetrating head injury',
          content: `Gunshot wounds, machete injuries and stab wounds to the head are seen with increasing frequency in Nigerian trauma practice. Management follows ATLS principles, with CT to define the track, fragments, haematoma and ventricular involvement. Surgery aims at debridement of devitalised scalp, bone and brain, removal of accessible fragments and haematoma, and **watertight dural closure**; deep fragments are not chased because this damages more brain. Broad-spectrum antibiotics, tetanus prophylaxis and seizure prophylaxis are given. **Never remove an impaled knife or object in the emergency department**: stabilise it and remove it in theatre with angiography where available, because it may be tamponading a major vessel. Gunshot wounds crossing the midline or traversing the ventricles, with low GCS and fixed pupils, carry a very poor prognosis.`,
        },
      ],
    },
    {
      title: 'Management of Severe Traumatic Brain Injury',
      content: `Severe TBI (GCS 3–8) is managed by preventing secondary injury, removing surgical mass lesions and, where possible, monitoring and controlling ICP in an intensive care setting. The **Brain Trauma Foundation Guidelines, 4th edition (Carney and colleagues, 2017)** are the main evidence summary.

**Pre-hospital and emergency targets**

| Variable | Target |
| --- | --- |
| Oxygen saturation | Above 94%; avoid PaO2 below 8 kPa (60 mmHg) |
| PaCO2 | 4.5–5.0 kPa (35–38 mmHg) routinely; avoid prophylactic hyperventilation |
| Systolic blood pressure | At least 100 mmHg (age 50–69) or 110 mmHg (age 15–49 or over 70) |
| CPP | 60–70 mmHg if ICP is monitored |
| ICP treatment threshold | Above 22 mmHg |
| Haemoglobin | Avoid severe anaemia |
| Glucose | Avoid both hypoglycaemia and marked hyperglycaemia |
| Sodium | Keep in normal range; avoid hyponatraemia |
| Temperature | Treat fever; prophylactic hypothermia is not recommended |`,
      subsections: [
        {
          title: 'Stepwise ICU management',
          content: `Where ICP monitoring is available, a tiered approach is used. The SIBICC consensus (Seattle International Severe Traumatic Brain Injury Consensus Conference, 2019) is commonly followed.

1. Tier zero (all patients): intubation, ventilation, sedation and analgesia, head elevation 30 degrees, normothermia, normocarbia, CPP 60 mmHg or above, normal sodium, seizure prophylaxis, and evacuation of any surgical lesion.
2. Tier one: increase sedation, intermittent osmotherapy (mannitol or hypertonic saline), CSF drainage through an external ventricular drain if one is in place, mild hypocapnia only in the lower normal range.
3. Tier two: neuromuscular paralysis, mild hypocapnia to 4.3–4.6 kPa, and tests of autoregulation to individualise the MAP target.
4. Tier three: barbiturate coma, secondary decompressive craniectomy, or mild hypothermia in refractory cases.

The **DECRA trial** (Cooper and colleagues, NEJM, 2011) found that early bifrontal decompressive craniectomy for moderately raised ICP reduced ICP but worsened functional outcome. The **RESCUEicp trial** (Hutchinson and colleagues, NEJM, 2016) found that decompressive craniectomy for refractory ICP above 25 mmHg reduced mortality but increased the proportion of survivors with severe disability. These trials define craniectomy as a last-tier treatment and highlight the need to discuss expected outcomes with families.`,
        },
        {
          title: 'Drugs: what helps and what harms',
          content: `- **Tranexamic acid**: the **CRASH-3 trial** (Lancet, 2019) found that tranexamic acid, **1 g IV over 10 minutes followed by 1 g infused over 8 hours**, given within 3 hours of injury reduced head-injury-related death in patients with mild to moderate TBI, with no benefit in those with bilateral unreactive pupils or GCS 3; earlier treatment was more effective. Many trauma protocols now include it for TBI within 3 hours.
- **Corticosteroids**: the **CRASH trial** (Lancet, 2004) showed that methylprednisolone in TBI increased mortality. Steroids are contraindicated in TBI.
- **Seizure prophylaxis**: phenytoin (loading dose about 15–20 mg/kg IV, given slowly with cardiac monitoring) or levetiracetam for 7 days reduces **early** post-traumatic seizures but does not prevent late epilepsy; continuing it beyond a week is not recommended without seizures.
- **Antibiotics**: given for open fractures and penetrating injuries; not routinely for CSF leaks.
- **Thromboprophylaxis**: mechanical compression early; low-molecular-weight heparin once the haematoma is stable on repeat imaging, typically after 24–72 hours, according to local protocol.
- **Nutrition**: start enteral feeding early, aiming to reach full requirements within about a week; it reduces mortality.`,
        },
        {
          title: 'Sodium and water disorders',
          content: `Disorders of sodium are common after TBI, SAH and pituitary or hypothalamic injury, and they are frequently examined. Hyponatraemia worsens cerebral oedema and lowers the seizure threshold; hypernatraemia from diabetes insipidus can signal hypothalamic or brainstem failure.

| Feature | SIADH | Cerebral salt wasting | Cranial diabetes insipidus |
| --- | --- | --- | --- |
| Serum sodium | Low | Low | High |
| Volume status | Euvolaemic or slightly expanded | **Hypovolaemic** (falling weight, negative fluid balance, raised urea) | Hypovolaemic if losses are not replaced |
| Urine output | Normal or low | High | Very high (often above 250–300 mL per hour), dilute |
| Urine sodium and osmolality | High sodium; osmolality inappropriately high | High sodium; osmolality high | Low osmolality (often below 300 mOsm/kg), low specific gravity |
| Treatment | Fluid restriction (but avoid in SAH) | Replace salt and water with 0.9% or hypertonic saline; fludrocortisone is sometimes used in SAH | Replace losses; desmopressin |

Points to remember:

- The key bedside distinction between SIADH and cerebral salt wasting is **volume status**. Fluid restriction in salt wasting, or in any patient after SAH, causes hypovolaemia and can precipitate delayed cerebral ischaemia.
- Correct chronic hyponatraemia slowly, by no more than about 8–10 mmol/L in 24 hours, to avoid osmotic demyelination; acutely symptomatic patients (seizures, falling GCS) may need a small bolus of hypertonic saline under senior supervision.
- Diabetes insipidus after severe TBI is often a sign of a very poor prognosis or impending brainstem death.`,
        },
        {
          title: 'ICP monitoring in low-resource settings',
          content: `ICP monitors and neuro-intensive care are not available in most Nigerian hospitals. The **BEST-TRIP trial** (Chesnut and colleagues, NEJM, 2012), conducted in Bolivia and Ecuador, randomised patients with severe TBI to management guided by an intraparenchymal ICP monitor or to a protocol based on **serial imaging and clinical examination** (ICE protocol). There was no significant difference in functional outcome or mortality. The trial did not show ICP monitoring to be useless; rather, it showed that a disciplined protocol of clinical examination, repeated CT and empirical treatment of suspected raised ICP can achieve comparable results.

The practical lesson for resource-limited practice is to apply the basics consistently: protect the airway, avoid hypoxia and hypotension, nurse head up, maintain normal sodium and glucose, give osmotherapy for clinical signs of raised ICP, repeat CT when the patient deteriorates or fails to improve, and operate on mass lesions without delay.`,
        },
      ],
    },
    {
      title: 'Spontaneous Intracranial Haemorrhage',
      content: `Not all intracranial bleeding is traumatic. Spontaneous haemorrhage presents with sudden headache, vomiting, seizures, focal deficit or coma, and the history may be confused with trauma if the patient collapsed and struck their head. Always ask whether the headache or collapse came first.`,
      subsections: [
        {
          title: 'Aneurysmal subarachnoid haemorrhage',
          content: `About 85% of spontaneous SAH is caused by rupture of a **saccular (berry) aneurysm**, usually at branch points of the circle of Willis: anterior communicating, posterior communicating and middle cerebral artery bifurcations are the commonest sites. Risk factors include hypertension, smoking, excess alcohol, a family history, autosomal dominant polycystic kidney disease and connective tissue disorders.

**Clinical features**

- **Sudden, severe "thunderclap" headache**, often described as the worst ever, reaching maximum intensity within a minute
- Vomiting, neck stiffness and photophobia (meningism may take hours to develop)
- Transient or persistent loss of consciousness, seizures
- Focal signs: a **third nerve palsy with a dilated pupil** suggests a posterior communicating artery aneurysm
- Subhyaloid (preretinal) haemorrhages on fundoscopy
- A warning "sentinel" headache may have occurred days earlier

**Diagnosis**: non-contrast CT is highly sensitive within the first 6 hours of headache onset, and sensitivity falls with time. If CT is normal and suspicion remains, **lumbar puncture at least 12 hours after onset** looks for **xanthochromia** (bilirubin from haemoglobin breakdown) on spectrophotometry. **CT angiography** identifies the aneurysm; catheter digital subtraction angiography remains the reference standard.`,
        },
        {
          title: 'Grading SAH',
          content: `| Grade | WFNS scale (GCS and motor deficit) | Hunt and Hess scale |
| --- | --- | --- |
| I | GCS 15, no motor deficit | Asymptomatic or mild headache, slight neck stiffness |
| II | GCS 13–14, no motor deficit | Moderate to severe headache, neck stiffness, cranial nerve palsy only |
| III | GCS 13–14 with motor deficit | Drowsy, confused or mild focal deficit |
| IV | GCS 7–12, with or without deficit | Stupor, moderate to severe hemiparesis |
| V | GCS 3–6, with or without deficit | Deep coma, decerebrate posturing, moribund |

The **modified Fisher scale** grades the amount of blood on CT (thin or thick subarachnoid blood, with or without intraventricular haemorrhage) and predicts the risk of delayed cerebral ischaemia from vasospasm. Higher clinical grades predict worse outcome.`,
        },
        {
          title: 'Management of aneurysmal SAH',
          content: `The 2023 AHA/ASA guideline (Hoh and colleagues) and the Neurocritical Care Society recommendations broadly agree on these priorities:

1. Resuscitate (ABC), intubate if GCS is 8 or less, and transfer urgently to a neurosurgical or neurovascular centre.
2. **Prevent rebleeding**, which carries a very high mortality and is commonest in the first 24 hours: secure the aneurysm by **endovascular coiling or surgical clipping** as early as feasible (the 2023 AHA/ASA guideline says preferably within 24 hours; many centres in practice manage within 72 hours). Control severe hypertension (a common target is systolic below about 160 mmHg) while avoiding hypotension, give analgesia and antiemetics, and treat seizures.
3. Give **nimodipine 60 mg orally (or by nasogastric tube) every 4 hours for 21 days**; it improves outcome, probably through neuroprotection rather than by reversing angiographic vasospasm. If it causes hypotension, 30 mg every 2 hours may be used.
4. Maintain **euvolaemia**; avoid prophylactic hypervolaemia or haemodilution.
5. Watch for complications: acute **hydrocephalus** (needs external ventricular drainage), **delayed cerebral ischaemia** from vasospasm (peak between days 4 and 14), **hyponatraemia** from cerebral salt wasting or SIADH, seizures and cardiac dysfunction.

The **International Subarachnoid Aneurysm Trial (ISAT)** (Molyneux and colleagues, Lancet, 2002) showed that for aneurysms suitable for either treatment, endovascular coiling produced a higher rate of independent survival at one year than neurosurgical clipping, with a slightly higher rate of late rebleeding. Choice depends on aneurysm anatomy, patient factors and local expertise; in many Nigerian centres, clipping remains the main option because endovascular services are limited.`,
        },
        {
          title: 'Hypertensive intracerebral haemorrhage',
          content: `Spontaneous ICH results most often from rupture of small penetrating arteries damaged by chronic hypertension, typically in the **basal ganglia (putamen), thalamus, pons and cerebellum**. Lobar haemorrhages in the elderly suggest cerebral amyloid angiopathy; in younger patients an arteriovenous malformation, tumour, drug use or coagulopathy should be excluded with angiography.

Management is mostly medical: airway, reversal of anticoagulation, and lowering of very high blood pressure (the INTERACT2 trial supported a target systolic pressure of about 140 mmHg when the presenting pressure is 150–220 mmHg, avoiding large rapid falls). Surgery has a limited role: the STICH trials did not show a general benefit from early open craniotomy for supratentorial ICH. More recently the ENRICH trial (2024) reported better functional outcome with early minimally invasive evacuation of lobar haematomas, but this needs specialised equipment and is not yet standard practice in most centres. Clear surgical indications are:

- **Cerebellar haemorrhage** with neurological deterioration, brainstem compression or hydrocephalus, classically one larger than about 3 cm in diameter (the 2022 AHA/ASA guideline uses a volume of about 15 mL or more): emergency suboccipital decompression and evacuation
- Hydrocephalus from intraventricular extension: external ventricular drainage
- Selected superficial lobar haematomas with deterioration`,
        },
      ],
    },
    {
      title: 'Acute Hydrocephalus and Shunt Malfunction',
      content: `**Hydrocephalus** is an abnormal accumulation of CSF within the ventricles. It is **obstructive (non-communicating)** when CSF flow is blocked within the ventricular system (aqueductal stenosis, posterior fossa tumour, colloid cyst, intraventricular blood) and **communicating** when absorption at the arachnoid granulations is impaired (after meningitis or SAH).

Acute obstructive hydrocephalus is an emergency because ICP rises quickly. Features are headache, vomiting, declining consciousness, sixth nerve palsy, upward gaze palsy (Parinaud syndrome from dorsal midbrain compression) and, in infants, an enlarging head, tense fontanelle and sunsetting eyes. Patients can deteriorate to sudden death, especially with a colloid cyst of the third ventricle or a posterior fossa lesion.

**Emergency management** is CSF diversion: an **external ventricular drain (EVD)** inserted through a frontal burr hole at Kocher's point, endoscopic third ventriculostomy in suitable obstructive cases, or a ventriculoperitoneal shunt once the CSF is clear and free of infection. **Lumbar puncture is contraindicated** in obstructive hydrocephalus or with a posterior fossa mass because of the risk of tonsillar herniation.`,
      subsections: [
        {
          title: 'Ventriculoperitoneal shunt failure',
          content: `Children with shunts are common in Nigerian paediatric neurosurgical practice, many of them after post-infectious or myelomeningocele-related hydrocephalus. **Shunt failure** occurs in a substantial proportion of patients in the first year and recurs over a lifetime.

| Cause | Typical features |
| --- | --- |
| Obstruction (proximal catheter, valve or distal catheter) | Headache, vomiting, drowsiness, irritability, bulging fontanelle; the commonest cause |
| Infection | Usually within months of surgery; fever, wound erythema, abdominal pain or pseudocyst, CSF leucocytosis |
| Disconnection or fracture | Swelling along the tract; gap on shunt series X-ray |
| Overdrainage | Postural headache, slit ventricles, subdural collections |
| Distal (abdominal) failure | Abdominal pseudocyst, ascites, peritonitis, catheter extrusion through anus or umbilicus |

Assessment includes the history from carers (who are usually right about early symptoms), fundoscopy, CT or rapid-sequence MRI compared with a previous baseline, and a plain radiograph shunt series. **Pumping the shunt reservoir is unreliable** as a test of function. A child with a shunt and signs of raised ICP needs urgent neurosurgical review, and if deteriorating, emergency tapping of the reservoir or shunt revision.`,
        },
      ],
    },
    {
      title: 'Spinal Cord Injury',
      content: `**Traumatic spinal cord injury** causes loss of motor, sensory and autonomic function below the level of injury. Like brain injury, it has a primary injury at impact and a secondary injury from ischaemia, oedema, haemorrhage and continued compression. The cervical spine is the commonest level, followed by the thoracolumbar junction.

**Initial management follows ATLS**: airway with manual in-line stabilisation of the cervical spine, breathing (the phrenic nerve arises from C3–C5, so complete lesions at C3 or above paralyse the diaphragm and lesions at C4–C5 weaken it, while any cervical or high thoracic lesion paralyses the intercostals), circulation, and **spinal motion restriction** using a firm surface, head blocks and log-rolling. Long periods on a spinal board cause pressure sores, so patients should be transferred to a firm mattress as soon as practical. Some current pre-hospital guidance de-emphasises routine rigid collars, especially in alert, cooperative patients, because collars can raise ICP, cause pressure injury and impede the airway; follow local protocol.`,
      subsections: [
        {
          title: 'Spinal shock and neurogenic shock',
          content: `These two terms are confused more than any others in this topic.

| Feature | Spinal shock | Neurogenic shock |
| --- | --- | --- |
| Nature | A neurological state | A haemodynamic state |
| Definition | Temporary loss of all reflexes, tone and sensation below the injury | Hypotension and bradycardia from loss of sympathetic outflow |
| Level | Any level of complete or severe cord injury | Usually injury above T6 |
| Findings | Flaccid paralysis, areflexia, absent bulbocavernosus reflex | Hypotension with **bradycardia**, warm dry peripheries |
| Duration | Hours to weeks; return of bulbocavernosus reflex marks its end | Days to weeks |
| Treatment | Supportive; cannot grade completeness until it resolves | Exclude haemorrhage first; fluids, vasopressors (noradrenaline), atropine for bradycardia |

**Hypotension with tachycardia in a spinal-injured patient is haemorrhagic shock until proven otherwise**. Neurogenic shock is a diagnosis of exclusion. The AANS/CNS guidelines suggest maintaining a **MAP of 85–90 mmHg for the first 7 days** after acute SCI to improve cord perfusion, although the evidence is of low quality. A more recent AO Spine guideline (2024) suggests a lower limit of about 75–80 mmHg and an upper limit of about 90–95 mmHg for 3–7 days; guidelines differ, and the common ground is to avoid any hypotension.`,
        },
        {
          title: 'Neurological classification',
          content: `The **International Standards for Neurological Classification of Spinal Cord Injury (ISNCSCI)** use 28 dermatomes and 10 key muscles on each side and the **ASIA Impairment Scale (AIS)**:

| AIS grade | Description |
| --- | --- |
| A | Complete: no sensory or motor function preserved in the sacral segments S4–S5 |
| B | Sensory incomplete: sensation but no motor function below the neurological level, including S4–S5 |
| C | Motor incomplete: motor function preserved below the level, with more than half of key muscles below the level graded less than 3 |
| D | Motor incomplete: at least half of key muscles below the level graded 3 or more |
| E | Normal sensory and motor function in a patient with prior deficits |

**Sacral sparing** (perianal sensation, voluntary anal contraction) is the key to incompleteness and has major prognostic value: patients with incomplete injuries have a much better chance of walking.

**Incomplete cord syndromes**

- **Central cord syndrome**: older patients with cervical spondylosis after a hyperextension injury; arms weaker than legs; often the commonest incomplete syndrome
- **Anterior cord syndrome**: loss of motor function, pain and temperature below the level with preserved proprioception and vibration; poor prognosis
- **Brown-Séquard syndrome**: hemisection, often from stab wounds; ipsilateral motor and proprioceptive loss, contralateral loss of pain and temperature; best prognosis
- **Posterior cord syndrome**: rare; loss of proprioception and vibration only`,
        },
        {
          title: 'Imaging and definitive management',
          content: `Clinical decision rules identify who needs cervical spine imaging: the **NEXUS criteria** (no midline tenderness, no focal deficit, normal alertness, no intoxication, no painful distracting injury) and the **Canadian C-spine Rule**. CT is the primary imaging modality in adults with significant trauma; plain radiographs (lateral view including C7–T1, AP and open-mouth views) remain useful where CT is unavailable. MRI shows the cord, ligaments, discs and haematoma.

Definitive management involves reduction of malalignment (closed traction with tongs or open surgery), decompression of the cord, and stabilisation by instrumented fusion or external orthosis. The STASCIS study (Fehlings and colleagues, 2012) suggested better neurological recovery when decompression in cervical SCI is performed within 24 hours.

**High-dose methylprednisolone** (the NASCIS protocol) is no longer recommended as standard treatment because of modest, contested benefit and increased infection, pneumonia and gastrointestinal bleeding; some guidelines allow it as an option within 8 hours after individual discussion.

Long-term care, which is where much morbidity arises, includes prevention of **pressure ulcers** (two-hourly turning), bladder management (catheter then intermittent catheterisation), bowel care, thromboprophylaxis, chest physiotherapy, prevention of **autonomic dysreflexia** in lesions above T6, and rehabilitation.`,
        },
      ],
    },
    {
      title: 'Spinal Compression Emergencies: CES, MSCC, Abscess',
      content: `Three non-traumatic spinal conditions need urgent recognition because outcome depends on neurological function at the time of decompression.

| Condition | Typical cause | Key features | Emergency action |
| --- | --- | --- | --- |
| Cauda equina syndrome | Large central lumbar disc prolapse (usually L4–L5 or L5–S1) | Bilateral sciatica, saddle anaesthesia, bladder dysfunction (retention with overflow), bowel and sexual dysfunction, reduced anal tone | Emergency MRI; surgical decompression as soon as possible |
| Metastatic spinal cord compression | Breast, prostate, lung, kidney, myeloma, lymphoma | Back pain (often thoracic, worse lying down), radicular pain, progressive weakness, sensory level, sphincter disturbance | Dexamethasone, whole-spine MRI, surgery or radiotherapy within 24 hours |
| Spinal epidural abscess | Staphylococcus aureus; also tuberculosis in our setting | Fever, severe back pain, spinal tenderness, rapidly progressive neurological deficit | Blood cultures, MRI, antibiotics, surgical drainage if deficit |`,
      subsections: [
        {
          title: 'Cauda equina syndrome',
          content: `CES is divided into **incomplete (CES-I)**, with altered urinary sensation, loss of desire to void or poor stream but preserved voluntary control, and **CES with retention (CES-R)**, with painless urinary retention and overflow. Outcome for bladder function is much better when decompression is done at the CES-I stage. Any patient with back pain and **new bladder or bowel disturbance or saddle numbness** needs urgent MRI the same day, a post-void bladder scan or catheter residual volume, and referral. Delay in diagnosis of CES is one of the commonest causes of medicolegal claims in spinal surgery worldwide.`,
        },
        {
          title: 'Metastatic and tuberculous compression',
          content: `In **metastatic spinal cord compression (MSCC)**, the ability to walk at presentation is the strongest predictor of ambulation after treatment. Immediate steps are flat bed rest with spinal precautions if instability is suspected, **dexamethasone 16 mg daily** (typically as 8 mg twice daily orally or IV) with gastric protection and glucose monitoring, whole-spine MRI within 24 hours, and a decision on surgery versus radiotherapy. Patchell and colleagues (Lancet, 2005) showed that direct decompressive surgery followed by radiotherapy kept more patients ambulant than radiotherapy alone in selected patients with a single area of compression and reasonable life expectancy.

In Nigeria, **spinal tuberculosis (Pott's disease)** is an important cause of cord compression and must be considered in every patient with progressive paraparesis and a kyphotic deformity or paraspinal abscess. Most respond to antituberculous chemotherapy; surgical decompression is indicated for progressive neurological deficit despite treatment, severe deformity or instability, or diagnostic uncertainty.`,
        },
      ],
    },
    {
      title: 'Intracranial Infections as Surgical Emergencies',
      content: `**Brain abscess** and **subdural empyema** behave as expanding infected mass lesions and can kill through raised ICP, herniation or rupture into the ventricles. In our setting they commonly follow **chronic suppurative otitis media** (temporal lobe and cerebellar abscess), **frontal sinusitis** (frontal abscess and subdural empyema, sometimes with a forehead swelling known as Pott's puffy tumour), penetrating head injury, cyanotic congenital heart disease in children (haematogenous spread) and immunosuppression including HIV.

**Clinical features** are those of a mass lesion with or without systemic sepsis: headache, vomiting, fever (absent in a significant minority), seizures, focal deficit and declining consciousness. Subdural empyema progresses faster than abscess and often presents with seizures and hemiparesis in an adolescent with sinusitis.

**Investigation** is with contrast-enhanced CT or MRI: an abscess shows a **ring-enhancing lesion** with surrounding oedema; diffusion-weighted MRI helps distinguish abscess (restricted diffusion) from necrotic tumour. **Lumbar puncture is contraindicated** because of the mass effect.

**Management**

- Aspiration of the abscess through a burr hole (often repeated) or excision by craniotomy for multiloculated, superficial or fungal lesions; subdural empyema usually needs craniotomy
- Prolonged IV antibiotics (commonly 4–8 weeks in total) chosen to cover streptococci, anaerobes and, depending on source, staphylococci and Gram-negative organisms, for example a third-generation cephalosporin with metronidazole, adjusted to culture results
- Treatment of the source: mastoidectomy, sinus drainage
- Anticonvulsants, and dexamethasone only for severe mass effect, for a short period`,
      subsections: [
        {
          title: 'Status epilepticus in the neurosurgical patient',
          content: `Seizures after head injury, SAH, abscess or tumour increase cerebral metabolic demand and ICP. **Convulsive status epilepticus** (a seizure lasting more than 5 minutes, or recurrent seizures without recovery) is treated by a standard protocol: airway, oxygen and glucose, then a **benzodiazepine** (for example lorazepam 4 mg IV, diazepam 10 mg IV, or buccal midazolam 10 mg in adults), repeated once if needed, then a second-line agent such as **phenytoin 20 mg/kg IV** (maximum rate 50 mg per minute with cardiac monitoring), levetiracetam or sodium valproate, and finally anaesthetic induction and ventilation for refractory status. A new seizure in a head-injured patient is an indication for repeat CT to exclude an expanding lesion.`,
        },
      ],
    },
    {
      title: 'Emergency Procedures: Burr Holes, Craniotomy, EVD',
      content: `Where neurosurgical care is hours away, the general surgeon may need to decompress a patient with a rapidly expanding extradural haematoma. The decision should be made in consultation with a neurosurgeon by telephone whenever possible, preferably with CT confirmation. **Exploratory "blind" burr holes without imaging** have a very low yield and are justified only in a patient who is rapidly herniating with a clear lateralising sign when imaging and transfer are genuinely impossible.

**Principles of emergency craniotomy for EDH**

1. Confirm the side and site from CT; if no CT, operate on the side of the dilated pupil (correct in most cases), then over any fracture or scalp swelling.
2. Position supine with the head turned and supported on a ring, the shoulder raised; shave and prepare widely so that the incision can be extended into a full trauma flap.
3. Make a vertical incision **about 1–2 cm in front of the tragus, starting just above the zygomatic arch** and extending upward. Staying close to the tragus at the level of the arch protects the frontal branch of the facial nerve, which crosses the arch further forward; the superficial temporal artery runs just in front of the tragus and is ligated if divided.
4. Split the temporalis muscle, make a burr hole over the haematoma (for a temporal EDH, low in the temporal squama). Clot will extrude under pressure.
5. Enlarge the burr hole with rongeurs (craniectomy) or turn a bone flap to expose the whole clot.
6. Remove the clot with suction and irrigation; identify and coagulate the middle meningeal artery or occlude bleeding foramen spinosum with bone wax.
7. Place **dural hitch (tenting) sutures** to the bone edge to obliterate the extradural space and prevent reaccumulation.
8. If the dura is tense and blue, an underlying subdural haematoma may be present; open the dura to inspect it.
9. Replace the bone flap if the brain is slack, leave a drain, close in layers, and arrange postoperative CT and observation.`,
      subsections: [
        {
          title: 'Burr holes for chronic SDH',
          content: `For chronic SDH, one or two burr holes are made over the thickest part of the collection, usually frontal and parietal, avoiding the superior sagittal sinus and the motor strip. The dura is opened with a cruciate incision and coagulated, the fluid ("engine oil") is allowed to drain, and the cavity is irrigated with warm saline until the effluent is clear. A soft subdural drain is placed and left for about 48 hours. Many units nurse the patient flat while the drain is in, although the evidence for posture is limited and practice varies. Early mobilisation and attention to hydration and pneumonia prevention are important in these elderly patients.`,
        },
        {
          title: 'External ventricular drainage',
          content: `An EVD drains CSF and allows ICP measurement. A burr hole is placed at **Kocher's point**, about 11 cm posterior to the nasion and 3 cm lateral to the midline (in the mid-pupillary line), anterior to the coronal suture on the non-dominant side. The catheter is passed perpendicular to the brain surface, aiming toward the ipsilateral medial canthus in the coronal plane and the external auditory meatus in the sagittal plane, to a depth of about 5–7 cm to enter the frontal horn. The catheter is tunnelled away from the incision and connected to a closed drainage system set at a defined height above the tragus. The main complications are **infection (ventriculitis)**, haemorrhage, malposition and overdrainage. Strict asepsis, tunnelling and limiting access to the system reduce infection.`,
        },
        {
          title: 'Complications of emergency neurosurgery',
          content: `- **Recurrent or new haematoma**, including haematomas at a distant site after decompression of a tamponading clot; any postoperative deterioration needs immediate CT
- **Brain swelling** after evacuation, which may require a decompressive craniectomy
- **Wound infection, meningitis and bone flap osteomyelitis**
- **Seizures**
- **CSF leak** and pseudomeningocele
- **Hydrocephalus**
- **Syndrome of the trephined** (headache, dizziness, deterioration) after large craniectomy, and the need for later **cranioplasty**
- **Systemic complications**: pneumonia, venous thromboembolism, pressure sores, hyponatraemia, gastrointestinal stress ulceration`,
        },
      ],
    },
    {
      title: 'Special Groups and Resource-Limited Practice',
      content: `Neurosurgical emergencies present differently and carry different risks at the extremes of age and in pregnancy, and their management must be adapted to the resources available.`,
      subsections: [
        {
          title: 'Children',
          content: `- Infants have an open fontanelle and expansible skull, so they tolerate a slowly expanding mass longer but can lose a significant proportion of their blood volume into an intracranial haematoma or scalp and become **hypotensive from the head injury alone**, unlike adults.
- Use the **paediatric GCS** with age-appropriate verbal responses (for example cries, irritable cries or inappropriate crying in infants).
- Diffuse brain swelling is commoner than mass lesions after paediatric TBI.
- **Non-accidental injury** must be considered in infants with subdural haematomas of different ages, retinal haemorrhages, fractures of different ages, or an inconsistent history; it requires a safeguarding referral.
- The PECARN rules reduce unnecessary CT radiation; when CT is needed, use low-dose paediatric protocols.
- Shunt malfunction, post-infectious hydrocephalus and brain abscess with cyanotic heart disease are particularly relevant in our setting.`,
        },
        {
          title: 'The elderly and anticoagulated patient',
          content: `Elderly patients have higher rates of SDH, deteriorate after apparently minor falls, and have worse outcomes at every GCS level. Anticoagulants and antiplatelets increase both the incidence and the expansion of haematomas.

**Reversal of anticoagulation in intracranial haemorrhage** should be immediate:

- **Warfarin**: vitamin K 5–10 mg IV plus **four-factor prothrombin complex concentrate** (dose by INR and weight, typically 25–50 IU/kg); fresh frozen plasma (about 10–15 mL/kg) where PCC is unavailable, accepting the volume load and slower correction
- **Dabigatran**: idarucizumab 5 g IV where available
- **Factor Xa inhibitors** (rivaroxaban, apixaban): andexanet alfa where available (the ANNEXA-I trial showed better haemostatic control but more thrombotic events), otherwise four-factor PCC, commonly about 50 IU/kg
- **Heparin**: protamine sulphate
- **Antiplatelet agents**: platelet transfusion is not recommended for patients with spontaneous ICH not needing surgery (PATCH trial, Lancet 2016); it may be considered before emergency neurosurgery

Chronic SDH presenting as confusion or falls should be on the differential of every acutely confused elderly patient.`,
        },
        {
          title: 'Pregnancy',
          content: `Pregnant women may present with head injury from road crashes or assault, SAH or ICH (risk rises in late pregnancy and the puerperium, and with pre-eclampsia), **eclampsia** and **cerebral venous sinus thrombosis**. Key principles:

- **The best treatment for the fetus is optimal resuscitation of the mother**: left lateral tilt or manual uterine displacement after about 20 weeks to prevent aortocaval compression, oxygen and blood pressure support.
- CT of the head is safe in pregnancy because the fetal radiation dose is very low; do not withhold necessary imaging.
- Eclamptic seizures are treated with **magnesium sulphate** (for example the Pritchard or Zuspan regimens), not phenytoin, and severe hypertension is controlled.
- Mannitol is used with caution in pregnancy; hypertonic saline is often preferred.
- Decisions on timing of delivery and neurosurgery require obstetric, anaesthetic and neurosurgical teams together.`,
        },
        {
          title: 'Practice in resource-limited settings',
          content: `In many Nigerian hospitals CT may be unavailable at night or unaffordable, intensive care beds are scarce, and neurosurgical expertise is concentrated in a few centres. Practical adaptations include:

- **Triage by clinical severity**: prioritise CT for patients with GCS below 15 who are deteriorating, have lateralising signs, open or depressed fractures, or base of skull fracture.
- **Structured neurological observation charts** (GCS, pupils, limb power, pulse, blood pressure, respiration) every 15–30 minutes initially, with clear escalation thresholds for nurses; nurse-led observation is life-saving when doctors are stretched.
- **Telephone and image-sharing consultation** with the neurosurgical team, sending CT images by secure messaging, to decide on transfer or local surgery.
- **Safe transfer**: secure the airway before transfer, stabilise blood pressure, protect the spine, send a doctor or trained nurse with the patient, along with notes and imaging, and call ahead.
- **Local emergency surgery** by trained general surgeons for EDH and depressed fractures when transfer would be fatal.
- **Ethical and financial realities**: early, honest communication with families about prognosis and costs; mobilising emergency funds or national health insurance where available, and treating first rather than delaying life-saving care for payment.
- **Prevention**: advocacy for helmet use by motorcycle riders and passengers, seat belts, enforcement of road traffic laws, and safety equipment for tree climbers and construction workers.`,
        },
        {
          title: 'Prognosis and brainstem death',
          content: `Outcome after TBI is commonly measured at 6 months with the **Glasgow Outcome Scale (GOS)** or its extended version (GOSE): death, vegetative state, severe disability, moderate disability and good recovery. Age, motor score, pupillary reactivity, CT findings, hypoxia and hypotension are the strongest predictors.

When a patient with a known irreversible cause of coma has fixed pupils and absent brainstem reflexes, **brainstem death** testing may be performed by two experienced doctors according to national criteria after excluding reversible causes (sedatives, hypothermia, metabolic and endocrine disturbance). The tests include pupillary, corneal, vestibulo-ocular, oculocephalic (in some protocols), gag and cough reflexes, motor responses in the cranial nerve distribution, and an apnoea test. Compassionate communication with the family is part of the medical duty at this stage.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Neurosurgical emergencies are time-critical: delay in decompressing an expanding haematoma, a compressed cord or blocked CSF pathways causes death or permanent disability.',
    'Secondary brain injury from hypoxia, hypotension, hypercarbia and raised ICP is preventable, and the first doctor to see the patient strongly influences outcome.',
    'CPP equals MAP minus ICP; target CPP of about 60–70 mmHg in severe TBI and never allow hypotension.',
    'Cushing\'s response (hypertension with wide pulse pressure, bradycardia, irregular breathing) is a late, pre-terminal sign of herniation.',
    'Uncal herniation causes an ipsilateral dilated pupil from third nerve compression and a contralateral hemiparesis; Kernohan\'s notch can give an ipsilateral hemiparesis.',
    'Hypotension in an adult head-injured patient is almost never due to the head injury; look for haemorrhage elsewhere.',
    'Extradural haematoma is biconvex, limited by sutures, often with a temporal fracture and lucid interval; evacuate any EDH over 30 cm3 regardless of GCS.',
    'Acute subdural haematoma is crescentic, crosses sutures but not the midline, carries severe underlying brain injury and needs craniotomy if over 10 mm thick or with shift over 5 mm.',
    'Chronic subdural haematoma in the elderly mimics dementia and stroke; burr-hole drainage with a subdural drain reduces recurrence, and dexamethasone is not recommended.',
    'Corticosteroids are contraindicated in TBI (CRASH); tranexamic acid within 3 hours reduces head-injury death in mild to moderate TBI (CRASH-3).',
    'Aneurysmal SAH presents with thunderclap headache; CT then delayed lumbar puncture for xanthochromia; give nimodipine 60 mg every 4 hours for 21 days and secure the aneurysm early.',
    'Spinal shock is neurological areflexia; neurogenic shock is hypotension with bradycardia from injury above T6, and is a diagnosis of exclusion.',
    'Cauda equina syndrome and metastatic cord compression are emergencies whose outcome depends on function at the time of decompression.',
    'Lumbar puncture is contraindicated in the presence of an intracranial mass or obstructive hydrocephalus.',
  ],

  examTips: [
    'When asked for the management of any head injury, always start with ATLS (airway with cervical spine control, breathing, circulation) before discussing the brain; examiners penalise candidates who go straight to CT.',
    'Always report the GCS as its three components (for example E2 V3 M5 = 10) and know the motor scale descriptors precisely, including the difference between normal and abnormal flexion.',
    'Be able to draw and explain the pressure–volume curve and the Monro–Kellie doctrine; it explains the lucid interval and the sudden deterioration of EDH.',
    'Know the CT distinctions: EDH is biconvex and limited by sutures but may cross the midline; SDH is crescentic, crosses sutures but not the falx.',
    'Quote the landmark trials by name and finding: CRASH (steroids harmful), CRASH-3 (tranexamic acid), BEST-TRIP, DECRA, RESCUEicp, ISAT, STICH and PATCH; this distinguishes a strong Part II candidate.',
    'In spinal cord injury, define spinal versus neurogenic shock clearly, know the ASIA grades, and stress sacral sparing as the marker of an incomplete lesion.',
    'In the clinical or OSCE setting, describe the steps of an emergency temporal craniotomy and the landmarks for Kocher\'s point confidently; this is expected of WACS general surgery candidates.',
  ],

  clinicalPearls: [
    'A head-injured patient who "talked and died" had an expanding, operable haematoma until proven otherwise; every deterioration after talking demands immediate CT and a neurosurgical call.',
    'A dilated pupil in a patient who is alert and talking is not uncal herniation; think of direct ocular trauma, a third nerve aneurysm or mydriatic drops.',
    'Do not delay intubation in a patient with GCS 8 or less "until after the scan"; a hypoxic, hypercarbic patient in the CT room is a patient whose ICP is rising.',
    'Restlessness in a head-injured patient is often caused by hypoxia, a full bladder, pain or rising ICP rather than alcohol; check each before sedating.',
    'Mixed-density "swirling" clot on CT means active bleeding; a small EDH with a swirl sign can double in size in an hour.',
    'Always check blood glucose and ask about anticoagulants in every confused elderly faller; chronic SDH and hypoglycaemia are both treatable mimics of dementia.',
    'In a patient with back pain, ask specifically about saddle sensation and bladder function and document the answers; patients rarely volunteer them.',
    'Hypotension with bradycardia after cervical injury suggests neurogenic shock, but always exclude bleeding first; abdominal injury is easily missed when the abdomen is insensate.',
  ],

  commonMistakes: [
    'Attributing hypotension in an adult to the head injury and failing to search for and control haemorrhage in the chest, abdomen, pelvis or long bones.',
    'Giving corticosteroids for cerebral oedema after traumatic brain injury, which increases mortality.',
    'Using prolonged prophylactic hyperventilation, which causes cerebral vasoconstriction and ischaemia; it is only a brief bridge for active herniation.',
    'Performing a lumbar puncture in a patient with suspected raised ICP or a posterior fossa mass before CT, risking tonsillar herniation.',
    'Reassuring a patient with a lucid interval or a temporal skull fracture and sending them home without CT or observation.',
    'Passing a nasogastric tube in a patient with signs of anterior base of skull fracture instead of using the orogastric route.',
    'Labelling an elderly patient with new confusion as "dementia" or "stroke" without a CT, missing a chronic subdural haematoma.',
    'Discharging a patient with back pain and new urinary symptoms without assessing for cauda equina syndrome.',
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on head injury and neurosurgery.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Greenberg MS. Handbook of Neurosurgery. 10th ed. New York: Thieme; 2023.`,
    `Carney N, Totten AM, O'Reilly C, et al. Guidelines for the management of severe traumatic brain injury, fourth edition. Neurosurgery. 2017;80(1):6–15.`,
    `Bullock MR, Chesnut R, Ghajar J, et al. Surgical management of acute epidural hematomas; Surgical management of acute subdural hematomas. Neurosurgery. 2006;58(3 Suppl):S7–S24.`,
    `Teasdale G, Jennett B. Assessment of coma and impaired consciousness: a practical scale. Lancet. 1974;2(7872):81–84.`,
    `CRASH trial collaborators. Effect of intravenous corticosteroids on death within 14 days in 10008 adults with clinically significant head injury (MRC CRASH trial). Lancet. 2004;364(9442):1321–1328.`,
    `CRASH-3 trial collaborators. Effects of tranexamic acid on death, disability, vascular occlusive events and other morbidities in patients with acute traumatic brain injury (CRASH-3). Lancet. 2019;394(10210):1713–1723.`,
    `Chesnut RM, Temkin N, Carney N, et al. A trial of intracranial-pressure monitoring in traumatic brain injury. N Engl J Med. 2012;367(26):2471–2481.`,
    `Hutchinson PJ, Kolias AG, Timofeev IS, et al. Trial of decompressive craniectomy for traumatic intracranial hypertension (RESCUEicp). N Engl J Med. 2016;375(12):1119–1130.`,
    `Cooper DJ, Rosenfeld JV, Murray L, et al. Decompressive craniectomy in diffuse traumatic brain injury (DECRA). N Engl J Med. 2011;364(16):1493–1502.`,
    `Stiell IG, Wells GA, Vandemheen K, et al. The Canadian CT Head Rule for patients with minor head injury. Lancet. 2001;357(9266):1391–1396.`,
    `Kuppermann N, Holmes JF, Dayan PS, et al. Identification of children at very low risk of clinically-important brain injuries after head trauma: a prospective cohort study (PECARN). Lancet. 2009;374(9696):1160–1170.`,
    `National Institute for Health and Care Excellence. Head injury: assessment and early management (NG232). London: NICE; 2023.`,
    `Molyneux A, Kerr R, Stratton I, et al. International Subarachnoid Aneurysm Trial (ISAT) of neurosurgical clipping versus endovascular coiling in 2143 patients with ruptured intracranial aneurysms. Lancet. 2002;360(9342):1267–1274.`,
    `Hoh BL, Ko NU, Amin-Hanjani S, et al. 2023 Guideline for the management of patients with aneurysmal subarachnoid hemorrhage: a guideline from the American Heart Association/American Stroke Association. Stroke. 2023;54(7):e314–e370.`,
    `Santarius T, Kirkpatrick PJ, Ganesan D, et al. Use of drains versus no drains after burr-hole evacuation of chronic subdural haematoma: a randomised controlled trial. Lancet. 2009;374(9695):1067–1073.`,
    `Hutchinson PJ, Edlmann E, Bulters D, et al. Trial of dexamethasone for chronic subdural hematoma (Dex-CSDH). N Engl J Med. 2020;383(27):2616–2627.`,
    `Patchell RA, Tibbs PA, Regine WF, et al. Direct decompressive surgical resection in the treatment of spinal cord compression caused by metastatic cancer: a randomised trial. Lancet. 2005;366(9486):643–648.`,
    `Hawryluk GWJ, Aguilera S, Buki A, et al. A management algorithm for patients with intracranial pressure monitoring: the Seattle International Severe Traumatic Brain Injury Consensus Conference (SIBICC). Intensive Care Med. 2019;45(12):1783–1794.`,
    `Greenberg SM, Ziai WC, Cordonnier C, et al. 2022 Guideline for the management of patients with spontaneous intracerebral hemorrhage: a guideline from the American Heart Association/American Stroke Association. Stroke. 2022;53(7):e282–e361.`,
    `Walters BC, Hadley MN, Hurlbert RJ, et al. Guidelines for the management of acute cervical spine and spinal cord injuries: 2013 update. Neurosurgery. 2013;60(Suppl 1):82–91.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 22-year-old man is struck on the right temple by a stick during a fight. He was unconscious for about 2 minutes, then walked into the emergency unit talking normally. Three hours later he is drowsy with a GCS of 11 and a dilated, sluggish right pupil. Which CT appearance is most likely?`,
      options: [
        `A right-sided crescentic hyperdense collection crossing the coronal suture`,
        `A right temporal biconvex hyperdense collection limited by the sutures, with an overlying fracture`,
        `Diffuse blood in the basal cisterns and Sylvian fissures`,
        `Multiple small haemorrhages at the grey–white junction and corpus callosum`,
        `A right temporal hypodense crescentic collection with septations`,
      ],
      correctAnswer: 1,
      explanation: `The sequence of a blow to the temple, brief concussion, a lucid interval and then deterioration with an ipsilateral dilated pupil is classic for an extradural haematoma from a torn middle meningeal artery. On CT it is biconvex and limited by sutures, usually with a fracture. A crescentic collection crossing sutures is subdural. Basal cistern blood suggests subarachnoid haemorrhage. Grey–white junction haemorrhages indicate diffuse axonal injury, which causes immediate coma rather than a lucid interval. A hypodense septated crescent is a chronic subdural haematoma.`,
    },
    {
      id: 'q2',
      question: `A 35-year-old motorcyclist with an isolated head injury has a GCS of 7, a pulse of 130 per minute and a blood pressure of 80/50 mmHg. His pupils are equal and reactive. What is the most appropriate interpretation of his haemodynamic state?`,
      options: [
        `Cushing's response from raised intracranial pressure`,
        `Neurogenic shock from brainstem compression`,
        `Expected hypotension from severe traumatic brain injury`,
        `Haemorrhagic shock from an injury elsewhere until proven otherwise`,
        `Vasovagal reaction requiring atropine`,
      ],
      correctAnswer: 3,
      explanation: `In adults, an isolated head injury almost never causes hypotension, except as a terminal event or with major scalp bleeding. Hypotension with tachycardia must be treated as haemorrhagic shock and a source sought in the chest, abdomen, pelvis and long bones. Cushing's response produces hypertension with bradycardia, the opposite pattern. Neurogenic shock follows high spinal cord injury and causes bradycardia. Attributing the hypotension to the brain injury is a classic error that leaves bleeding untreated. A vasovagal reaction would produce bradycardia, not tachycardia.`,
    },
    {
      id: 'q3',
      question: `A patient with severe traumatic brain injury has a mean arterial pressure of 75 mmHg and an intracranial pressure of 30 mmHg measured by an intraparenchymal monitor. Which statement about his cerebral perfusion is correct?`,
      options: [
        `His CPP is 45 mmHg, below the recommended target, and both ICP and MAP need attention`,
        `His CPP is 105 mmHg, which risks hyperaemia`,
        `His CPP is 60 mmHg, within the recommended range`,
        `His CPP is 45 mmHg, which should be corrected by hyperventilation alone for 48 hours`,
        `CPP cannot be calculated without jugular venous oxygen saturation`,
      ],
      correctAnswer: 0,
      explanation: `CPP equals MAP minus ICP, so 75 minus 30 gives 45 mmHg, well below the 60–70 mmHg target recommended by the Brain Trauma Foundation. Treatment addresses both sides of the equation: lower ICP with osmotherapy, sedation and CSF drainage, and support MAP with fluids or vasopressors. Adding the values gives the wrong figure. Prolonged hyperventilation causes cerebral vasoconstriction and ischaemia and is only a brief bridge. Jugular venous saturation is a separate monitoring tool and is not needed to calculate CPP.`,
    },
    {
      id: 'q4',
      question: `A 60-year-old man in coma after a road crash has a blood pressure of 200/80 mmHg, a pulse of 48 per minute and irregular, gasping respiration. His left pupil is fixed and dilated. What do these findings most strongly indicate?`,
      options: [
        `Essential hypertension unmasked by pain`,
        `Neurogenic shock from cervical cord injury`,
        `Autonomic dysreflexia from a full bladder`,
        `Hypovolaemia with compensatory vasoconstriction`,
        `Brainstem compression with impending herniation requiring immediate ICP reduction and surgery`,
      ],
      correctAnswer: 4,
      explanation: `Hypertension with a wide pulse pressure, bradycardia and irregular respiration form Cushing's response, a late sign of brainstem ischaemia from raised ICP; with a fixed dilated pupil it indicates transtentorial herniation. Immediate measures include intubation, osmotherapy, brief hyperventilation and emergency evacuation of the mass. Neurogenic shock produces hypotension, not hypertension. Autonomic dysreflexia follows established cord injuries above T6, not acute coma. Hypovolaemia causes tachycardia. Attributing the picture to essential hypertension would waste the last minutes in which surgery can help.`,
    },
    {
      id: 'q5',
      question: `A 25-year-old woman is drowsy after a fall. She has a right-sided dilated pupil and a right-sided hemiparesis. CT shows a large right-sided extradural haematoma. Which mechanism best explains the hemiparesis being on the same side as the lesion?`,
      options: [
        `Duret haemorrhage in the pons`,
        `Compression of the right anterior cerebral artery under the falx`,
        `Compression of the left cerebral peduncle against the tentorial edge`,
        `Right third nerve compression by the uncus`,
        `Tonsillar herniation through the foramen magnum`,
      ],
      correctAnswer: 2,
      explanation: `Kernohan's notch phenomenon occurs when the midbrain is shifted so that the contralateral cerebral peduncle is compressed against the opposite tentorial edge, producing weakness on the same side as the mass, a false localising sign. The pupil remains the more reliable lateralising sign. Duret haemorrhages are brainstem bleeds of terminal herniation and do not explain a lateralised hemiparesis. Anterior cerebral artery compression causes contralateral leg weakness. Third nerve compression explains the pupil but not limb weakness. Tonsillar herniation causes apnoea and collapse.`,
    },
    {
      id: 'q6',
      question: `A 30-year-old man with a head injury has a GCS of 14. CT shows a 22 cm3 left frontal extradural haematoma, 9 mm thick, with 2 mm midline shift and no focal deficit. The hospital has a neurosurgical unit. What is the most appropriate management?`,
      options: [
        `Admission to a neurosurgical unit for close observation with repeat CT, and surgery if he deteriorates or it enlarges`,
        `Immediate craniotomy because all extradural haematomas must be evacuated`,
        `Discharge home with head injury advice because GCS is 14`,
        `Dexamethasone and discharge after 24 hours`,
        `Lumbar puncture to exclude associated subarachnoid haemorrhage`,
      ],
      correctAnswer: 0,
      explanation: `The BTF guidelines allow non-operative management of an EDH smaller than 30 cm3, less than 15 mm thick, with less than 5 mm shift, GCS above 8 and no focal deficit, provided the patient is observed in a neurosurgical centre with serial CT and immediate access to theatre. Not all EDHs need surgery, but any enlargement or deterioration does. Discharge is dangerous because EDH can expand rapidly. Steroids have no role in trauma. Lumbar puncture is contraindicated with an intracranial mass.`,
    },
    {
      id: 'q7',
      question: `A 78-year-old woman on warfarin for atrial fibrillation is brought by her daughter with three weeks of increasing confusion, unsteadiness and mild left arm weakness. She fell in the bathroom about a month ago. Her INR is 3.4. CT shows a right hypodense crescentic collection with 8 mm midline shift. What is the most appropriate definitive treatment after reversal of anticoagulation?`,
      options: [
        `Large trauma craniotomy with bone flap removal`,
        `Oral dexamethasone for 2 weeks`,
        `Burr-hole drainage with irrigation and placement of a subdural drain`,
        `Observation with repeat CT in 6 weeks`,
        `External ventricular drainage`,
      ],
      correctAnswer: 2,
      explanation: `This is a symptomatic chronic subdural haematoma with mass effect in an elderly anticoagulated patient. After reversal with vitamin K and prothrombin complex concentrate, burr-hole evacuation with irrigation and a subdural drain is standard; the drain roughly halves recurrence. A large craniotomy is for solid acute clot. The Dex-CSDH trial showed worse outcomes with dexamethasone. Observation is inappropriate with symptoms and 8 mm shift. External ventricular drainage treats hydrocephalus, not an extra-axial collection.`,
    },
    {
      id: 'q8',
      question: `A 26-year-old man has a GCS of 10 two hours after a road crash. CT shows small contusions only. A colleague suggests intravenous methylprednisolone to reduce brain swelling. What is the best evidence-based response?`,
      options: [
        `Agree, because steroids reduce vasogenic oedema in all brain lesions`,
        `Agree, but give dexamethasone instead of methylprednisolone`,
        `Agree only if ICP exceeds 22 mmHg`,
        `Give steroids only if the patient also has a spinal cord injury`,
        `Decline, because corticosteroids increase mortality after traumatic brain injury`,
      ],
      correctAnswer: 4,
      explanation: `The MRC CRASH trial randomised over 10,000 adults with head injury and found that methylprednisolone increased mortality at 14 days and at 6 months, so steroids are contraindicated in TBI. Steroids reduce vasogenic oedema around tumours and abscesses, not traumatic brain swelling. Substituting dexamethasone does not change this. Raised ICP is treated with osmotherapy, sedation and drainage, not steroids. High-dose methylprednisolone in spinal cord injury is itself no longer standard and does not justify use for the brain.`,
    },
    {
      id: 'q9',
      question: `A 40-year-old trader develops a sudden severe occipital headache while lifting a bag of rice, followed by vomiting and neck stiffness. She is alert with a GCS of 15 and no motor deficit. A CT head performed 16 hours after onset is normal. What is the most appropriate next step?`,
      options: [
        `Discharge with analgesia and a diagnosis of migraine`,
        `Lumbar puncture to look for xanthochromia`,
        `Start nimodipine and discharge for outpatient MRI`,
        `Electroencephalography`,
        `Repeat the CT head in one week`,
      ],
      correctAnswer: 1,
      explanation: `Sudden thunderclap headache with meningism suggests subarachnoid haemorrhage. CT sensitivity is highest within 6 hours and falls thereafter, so a normal scan at 16 hours does not exclude SAH. Lumbar puncture at least 12 hours after onset, examined for xanthochromia, is the next step, or CT angiography in some protocols. Diagnosing migraine on a first thunderclap headache risks death from rebleeding. Nimodipine without diagnosis is inappropriate. EEG is irrelevant. Waiting a week loses the window to prevent rebleeding.`,
    },
    {
      id: 'q10',
      question: `A 50-year-old man has confirmed aneurysmal subarachnoid haemorrhage, WFNS grade II. He is awaiting transfer for securing of the aneurysm. Which drug regimen has been shown to improve outcome in this condition?`,
      options: [
        `Dexamethasone 4 mg IV every 6 hours`,
        `Tranexamic acid 1 g IV every 8 hours for 2 weeks`,
        `Phenytoin 100 mg orally every 8 hours for 6 months`,
        `Nimodipine 60 mg orally every 4 hours for 21 days`,
        `Mannitol 1 g/kg IV every 6 hours for 5 days`,
      ],
      correctAnswer: 3,
      explanation: `Oral nimodipine 60 mg every 4 hours for 21 days improves outcome after aneurysmal SAH by reducing delayed cerebral ischaemia, and is recommended by all major guidelines. Steroids have no proven benefit. Prolonged antifibrinolytic therapy reduces rebleeding but increases ischaemic complications without improving outcome, so it is not standard. Long-term prophylactic phenytoin is associated with worse cognitive outcome. Routine scheduled mannitol has no role; osmotherapy is reserved for raised ICP. Securing the aneurysm early remains the key to preventing rebleeding.`,
    },
    {
      id: 'q11',
      question: `A 19-year-old man fell from a palm tree. He has no movement or sensation below the nipples, flaccid limbs, absent reflexes, a pulse of 50 per minute, warm peripheries and a blood pressure of 80/40 mmHg. FAST scan and chest and pelvic radiographs are normal. What is the most likely cause of his hypotension?`,
      options: [
        `Spinal shock`,
        `Cardiac tamponade`,
        `Neurogenic shock from loss of sympathetic outflow`,
        `Haemorrhagic shock from a retroperitoneal bleed`,
        `Tension pneumothorax`,
      ],
      correctAnswer: 2,
      explanation: `Hypotension with bradycardia and warm peripheries after a cord injury above T6, with haemorrhage reasonably excluded, is neurogenic shock caused by loss of sympathetic vasomotor and cardiac tone. Spinal shock is the neurological state of flaccidity and areflexia below the level; it does not itself describe the circulation. Tamponade and tension pneumothorax cause tachycardia with distended neck veins and an abnormal chest. Haemorrhagic shock produces tachycardia and cold peripheries, though it must always be excluded first.`,
    },
    {
      id: 'q12',
      question: `A 23-year-old man has a stab wound to the left side of his back at the mid-thoracic level. He has weakness and loss of proprioception in the left leg and loss of pain and temperature sensation in the right leg. What is the most likely diagnosis and expected prognosis?`,
      options: [
        `Brown-Séquard syndrome, with the best prognosis for walking of the incomplete cord syndromes`,
        `Anterior cord syndrome, with a poor prognosis for motor recovery`,
        `Central cord syndrome, with arms more affected than legs`,
        `Complete cord transection, with no expected recovery`,
        `Posterior cord syndrome, with isolated loss of vibration sense`,
      ],
      correctAnswer: 0,
      explanation: `Ipsilateral motor and proprioceptive loss with contralateral loss of pain and temperature indicates hemisection of the cord, Brown-Séquard syndrome, typical of stab wounds; it carries the best prognosis among incomplete syndromes. Anterior cord syndrome spares proprioception and causes bilateral motor loss. Central cord syndrome follows cervical hyperextension in older people and affects the arms more. Complete transection causes bilateral loss of all modalities. Posterior cord syndrome affects only dorsal column sensation, without motor loss.`,
    },
    {
      id: 'q13',
      question: `A 45-year-old woman with a three-week history of low back pain and left sciatica now reports numbness around the anus, difficulty passing urine and right leg pain. A bladder scan shows a post-void residual of 600 mL. What is the most appropriate management?`,
      options: [
        `Analgesia and physiotherapy review in two weeks`,
        `Epidural steroid injection`,
        `Outpatient MRI and spinal clinic review`,
        `Urgent MRI of the lumbar spine and emergency surgical decompression if a compressive lesion is confirmed`,
        `Urinary catheterisation and discharge with antibiotics`,
      ],
      correctAnswer: 3,
      explanation: `Bilateral sciatica, saddle anaesthesia and urinary retention indicate cauda equina syndrome, most often from a large central lumbar disc prolapse. It requires same-day MRI and emergency decompression, because bladder and bowel recovery depend on function at the time of surgery. Physiotherapy and outpatient review risk permanent incontinence and are common medicolegal failures. Epidural injection does not decompress the cauda equina. Treating the retention as a urinary infection misses the neurological emergency.`,
    },
    {
      id: 'q14',
      question: `A 65-year-old man with known prostate cancer has 3 weeks of mid-thoracic back pain worse at night and, since yesterday, difficulty walking and a sensory level at T8. He can still walk with assistance. While arranging imaging, which immediate treatment is most appropriate?`,
      options: [
        `Mannitol 1 g/kg IV`,
        `Dexamethasone 16 mg daily with gastric protection`,
        `Methylprednisolone 30 mg/kg IV bolus followed by infusion`,
        `Lumbar puncture for cytology`,
        `Hormone therapy alone and review in clinic`,
      ],
      correctAnswer: 1,
      explanation: `This is metastatic spinal cord compression. Immediate dexamethasone 16 mg daily with gastric protection and glucose monitoring reduces vasogenic oedema while whole-spine MRI is obtained within 24 hours, followed by surgery or radiotherapy. Mannitol is not used for cord compression. The NASCIS methylprednisolone regimen was for acute traumatic cord injury and is no longer standard. Lumbar puncture risks deterioration below a block and does not help. Hormone therapy alone is too slow while the patient can still walk.`,
    },
    {
      id: 'q15',
      question: `A 4-year-old boy with a ventriculoperitoneal shunt inserted for post-infectious hydrocephalus is brought with two days of headache, repeated vomiting and increasing sleepiness. He is afebrile. What is the most appropriate first approach?`,
      options: [
        `Treat as gastroenteritis with oral rehydration and review in 24 hours`,
        `Pump the shunt reservoir and discharge if it refills normally`,
        `Lumbar puncture to exclude meningitis`,
        `Start antiemetics and observe overnight on the general ward`,
        `Urgent neurosurgical review with CT and a shunt series, treating as shunt obstruction until proven otherwise`,
      ],
      correctAnswer: 4,
      explanation: `Headache, vomiting and drowsiness in a child with a shunt indicate shunt malfunction, most commonly obstruction, until proven otherwise. Assessment requires urgent neurosurgical review, CT compared with a previous scan and a plain radiograph shunt series, with emergency tapping or revision if deteriorating. Labelling it gastroenteritis is a classic fatal error. Pumping the reservoir is unreliable. Lumbar puncture is dangerous with obstructive hydrocephalus. Observation on a general ward with antiemetics masks deterioration.`,
    },
    {
      id: 'q16',
      question: `A 30-year-old man has a GCS of 6 with a rapidly dilating left pupil, and CT shows a large left temporal extradural haematoma. The nearest neurosurgeon is 6 hours away by road and has advised local surgery by telephone. Where should the general surgeon make the incision?`,
      options: [
        `A midline incision over the vertex at the coronal suture`,
        `A right frontal incision at Kocher's point`,
        `A suboccipital midline incision`,
        `A vertical incision about 1–2 cm in front of the left tragus, extending up from just above the zygomatic arch`,
        `A transverse incision across the left mastoid process`,
      ],
      correctAnswer: 3,
      explanation: `For a temporal extradural haematoma the standard approach is a vertical incision about 1–2 cm anterior to the tragus, starting just above the zygomatic arch and splitting temporalis, so the burr hole lies low over the haematoma and can be extended into a trauma flap. Staying close to the tragus protects the frontal branch of the facial nerve. Vertex burr holes risk the sagittal sinus. Kocher's point is for ventricular drainage. A suboccipital approach is for posterior fossa lesions. The mastoid lies behind the temporal squama.`,
    },
    {
      id: 'q17',
      question: `A 28-year-old man with a GCS of 13 after a road crash arrives one hour after injury. CT shows a small contusion. He has no extracranial bleeding. Which treatment, based on CRASH-3, is most appropriate to reduce his risk of head-injury death?`,
      options: [
        `Tranexamic acid 1 g IV over 10 minutes, then 1 g infused over 8 hours`,
        `Methylprednisolone IV for 48 hours`,
        `Prophylactic hyperventilation to a PaCO2 of 3.5 kPa`,
        `Platelet transfusion`,
        `Prophylactic hypothermia to 33 degrees`,
      ],
      correctAnswer: 0,
      explanation: `CRASH-3 found that tranexamic acid, 1 g over 10 minutes then 1 g over 8 hours, given within 3 hours of injury reduced head-injury death in patients with mild to moderate TBI, with greater benefit when given early. Steroids increase mortality after TBI. Prophylactic hyperventilation causes ischaemia and is not recommended. Platelet transfusion is not indicated without thrombocytopenia or antiplatelet therapy. Prophylactic hypothermia has not improved outcome in trials and is not recommended by the Brain Trauma Foundation.`,
    },
    {
      id: 'q18',
      question: `A 16-year-old girl with untreated frontal sinusitis presents with fever, a tender forehead swelling, two focal seizures and new right-sided weakness. Her GCS is 13. Which investigation and management pathway is most appropriate?`,
      options: [
        `Lumbar puncture, then intravenous ceftriaxone`,
        `Plain skull radiograph and oral antibiotics`,
        `Contrast-enhanced CT or MRI, neurosurgical drainage, IV antibiotics and sinus drainage`,
        `Electroencephalogram and anticonvulsants alone`,
        `High-dose dexamethasone as the main treatment`,
      ],
      correctAnswer: 2,
      explanation: `Frontal sinusitis with forehead swelling, seizures and hemiparesis strongly suggests subdural empyema or frontal abscess with frontal bone osteomyelitis. Contrast-enhanced imaging confirms it, and treatment requires surgical drainage (often craniotomy for empyema), prolonged IV antibiotics and treatment of the sinus source. Lumbar puncture is contraindicated with an intracranial mass. Skull radiographs and oral antibiotics are inadequate. Anticonvulsants alone ignore the cause. Steroids are only a short adjunct for severe mass effect, never the main treatment.`,
    },
    {
      id: 'q19',
      question: `A 33-year-old woman at 34 weeks' gestation is admitted unconscious after a road crash with a GCS of 7 and a dilated right pupil. Which action is most appropriate in her initial management?`,
      options: [
        `Delay CT head until after delivery to protect the fetus`,
        `Immediate caesarean section before any neuroimaging`,
        `Nurse her flat and supine to maximise cerebral perfusion`,
        `Give magnesium sulphate as the treatment for raised intracranial pressure`,
        `Secure the airway, apply left uterine displacement, resuscitate and obtain an urgent CT head`,
      ],
      correctAnswer: 4,
      explanation: `The best treatment for the fetus is resuscitation of the mother. Secure the airway, oxygenate, support blood pressure, and use left uterine displacement to relieve aortocaval compression, then obtain an urgent CT, which delivers a negligible fetal dose. Delaying imaging risks maternal death. Caesarean section before stabilisation and diagnosis is not the priority unless the obstetric team indicates otherwise. Supine positioning causes aortocaval compression and hypotension. Magnesium treats eclamptic seizures, not traumatic raised ICP.`,
    },
    {
      id: 'q20',
      question: `A patient with a head injury opens his eyes only to pressure, makes incomprehensible sounds, and in response to supraorbital pressure brings his hand up to the site of the stimulus. What is his Glasgow Coma Scale score?`,
      options: [
        `E2 V3 M4 = 9`,
        `E2 V2 M5 = 9`,
        `E3 V2 M5 = 10`,
        `E2 V2 M4 = 8`,
        `E1 V2 M5 = 8`,
      ],
      correctAnswer: 1,
      explanation: `Eye opening to pressure scores 2, incomprehensible sounds score 2 on the verbal scale, and moving the hand toward a central stimulus is localising, scoring 5, giving E2 V2 M5 = 9. Inappropriate words would score 3, and normal flexion withdrawal 4, so options with V3 or M4 misclassify the responses. Eye opening to sound scores 3. Recording the components separately matters because the motor score carries most prognostic weight and identifies precisely which response has changed.`,
    },
    {
      id: 'q21',
      question: `A 70-year-old man fell forward and struck his chin. He has weakness of both hands and arms with relatively preserved leg power, and his cervical radiographs show spondylosis without fracture. What is the most likely diagnosis?`,
      options: [
        `Central cord syndrome`,
        `Anterior cord syndrome`,
        `Brown-Séquard syndrome`,
        `Cauda equina syndrome`,
        `Conus medullaris syndrome`,
      ],
      correctAnswer: 0,
      explanation: `Central cord syndrome typically follows a hyperextension injury in an older person with cervical spondylosis, often without fracture. Damage centred on the cervical cord weakens the arms, especially the hands, more than the legs; this was traditionally attributed to medial lamination of arm fibres, though hand function depending heavily on the lateral corticospinal tract is the current explanation. Anterior cord syndrome causes bilateral motor loss with loss of pain and temperature but preserved proprioception. Brown-Séquard produces a hemisection pattern. Cauda equina and conus syndromes are lumbosacral lesions affecting legs and sphincters, not the arms.`,
    },
    {
      id: 'q22',
      question: `A 55-year-old hypertensive man presents with sudden vertigo, vomiting, inability to stand and headache. His GCS falls from 14 to 10 over 2 hours. CT shows a 4 cm right cerebellar haemorrhage compressing the fourth ventricle with early hydrocephalus. What is the most appropriate management?`,
      options: [
        `Medical management with blood pressure control only`,
        `Lumbar puncture to relieve hydrocephalus`,
        `Intravenous thrombolysis`,
        `External ventricular drain alone without posterior fossa surgery`,
        `Emergency suboccipital craniectomy and evacuation of the haematoma`,
      ],
      correctAnswer: 4,
      explanation: `A cerebellar haemorrhage larger than about 3 cm with brainstem compression, hydrocephalus and neurological deterioration is an indication for emergency suboccipital decompression and evacuation; outcomes after timely surgery can be good. Medical management alone allows fatal brainstem compression. Lumbar puncture risks tonsillar herniation with a posterior fossa mass. Thrombolysis is contraindicated in haemorrhage. A ventricular drain alone may precipitate upward herniation and does not relieve direct brainstem compression, so it is usually combined with decompression.`,
    },
    {
      id: 'q23',
      question: `A 32-year-old man is brought with a machete embedded in the left parietal region. He is conscious with a GCS of 14 and has right arm weakness. What is the most appropriate immediate management?`,
      options: [
        `Remove the machete in the emergency department and apply a pressure dressing`,
        `Stabilise the machete in place, resuscitate, give antibiotics and tetanus prophylaxis, obtain CT, and remove it in theatre`,
        `Remove the machete and close the scalp wound primarily under local anaesthesia`,
        `Admit to the ward for observation and remove the machete if he deteriorates`,
        `Transfer immediately without any resuscitation or imaging`,
      ],
      correctAnswer: 1,
      explanation: `An impaled object may be tamponading a cortical vessel or venous sinus; removal outside theatre can cause catastrophic haemorrhage. It should be stabilised in place, the patient resuscitated, given antibiotics and tetanus prophylaxis, and imaged with CT (and angiography where available) before controlled removal in theatre with debridement and dural repair. Removal in the emergency department or primary closure under local anaesthesia is dangerous. Ward observation delays needed surgery. Transfer without resuscitation risks death in transit.`,
    },
    {
      id: 'q24',
      question: `A 40-year-old woman has a GCS of 6 after a head injury. A colleague plans to keep her PaCO2 at 3.5 kPa throughout her first 48 hours in ICU to control ICP. What is the main concern with this plan?`,
      options: [
        `It causes respiratory alkalosis that worsens cerebral oedema directly`,
        `It increases cerebral blood volume and raises ICP`,
        `Prolonged hypocapnia causes cerebral vasoconstriction and may produce ischaemia`,
        `It is ineffective because CO2 reactivity is always lost after TBI`,
        `It causes hyperkalaemia and cardiac arrhythmias`,
      ],
      correctAnswer: 2,
      explanation: `Hyperventilation lowers ICP by cerebral vasoconstriction, but sustained hypocapnia reduces cerebral blood flow and risks ischaemia, particularly in the first 24 hours when flow is already low. The BTF guidelines advise against prophylactic hyperventilation; it is a brief bridge for active herniation. Hypercapnia, not hypocapnia, increases blood volume and ICP. CO2 reactivity is usually preserved after TBI, which is why hyperventilation works. Alkalosis lowers rather than raises serum potassium.`,
    },
    {
      id: 'q25',
      question: `A 68-year-old woman on apixaban for atrial fibrillation falls and hits her head. She has a GCS of 15, no vomiting, no amnesia and no neurological deficit, and only a small scalp bruise. According to the NICE head injury guideline, what is the most appropriate management?`,
      options: [
        `Discharge with written head injury advice without imaging`,
        `Admit for neurological observations for 24 hours without imaging`,
        `Skull radiograph and discharge if normal`,
        `CT head within 8 hours of the injury, considered because of anticoagulant use`,
        `Stop apixaban permanently and discharge`,
      ],
      correctAnswer: 3,
      explanation: `NICE NG232 advises considering CT head within 8 hours of injury for patients taking anticoagulants, even without other risk factors, because they have a higher risk of intracranial haemorrhage. Discharge without imaging misses delayed or occult bleeding. Observation without imaging delays diagnosis. Skull radiographs do not exclude intracranial haemorrhage and have been replaced by CT. Stopping anticoagulation permanently without a diagnosis exposes her to stroke risk from atrial fibrillation; the decision should follow imaging and specialist discussion.`,
    },
  ],
};

export default article;
