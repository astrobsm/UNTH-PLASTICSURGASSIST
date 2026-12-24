import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Hydrocephalus: Principles, Diagnosis and Management`,

  overview: `Hydrocephalus is one of the commonest conditions treated by neurosurgeons anywhere in the world, and in sub-Saharan Africa it is one of the commonest reasons a child is brought to a neurosurgical clinic at all. The word means "water on the brain", but the modern definition is more precise: hydrocephalus is an active, symptomatic or progressive distension of the cerebral ventricular system caused by an imbalance between the production of cerebrospinal fluid (CSF) and its absorption, almost always because the flow or absorption of CSF is impaired. The ventricles enlarge because CSF is trapped inside them under pressure, not because the brain around them has shrunk.

For the final-year medical student the subject matters for three reasons. First, the infant with a rapidly enlarging head, a tense fontanelle and sunsetting eyes is a classic clinical picture that must be recognised and referred early, because every week of delay costs cortical mantle and therefore intelligence. Second, the patient with a CSF shunt who arrives at any emergency department with headache, vomiting and drowsiness has shunt failure until proven otherwise, and the general doctor on call is often the first to see that patient. Third, the elderly patient with a shuffling gait, urinary urgency and slowly progressive forgetfulness may have normal pressure hydrocephalus, one of the few treatable causes of dementia.

For the senior resident preparing for the fellowship examinations the expectations are higher. You must understand CSF physiology and the Monro–Kellie doctrine well enough to explain why symptoms appear, interpret cranial ultrasound, CT and MRI with confidence, choose between a ventriculoperitoneal shunt and an endoscopic third ventriculostomy using a validated tool such as the ETV Success Score, describe the steps and pitfalls of each operation, and manage the long tail of complications: shunt obstruction, shunt infection, overdrainage, slit ventricle syndrome and abdominal complications. You should also be able to discuss the special problems of post-infectious hydrocephalus, hydrocephalus with myelomeningocele, post-haemorrhagic ventricular dilatation of prematurity, hydrocephalus in pregnancy, and the economics of shunting in a setting where a single valve may cost more than a family earns in several months.

This lecture works from first principles (anatomy and physiology) through classification and diagnosis to the operative and long-term management of hydrocephalus, with attention throughout to practice in Nigeria and similar resource-limited settings.`,

  learningObjectives: [
    `Describe the production, circulation and absorption of cerebrospinal fluid and apply the Monro–Kellie doctrine to explain the symptoms of raised intracranial pressure in hydrocephalus.`,
    `Classify hydrocephalus by mechanism (obstructive and communicating), by timing (congenital and acquired) and by tempo (acute, chronic and arrested), and list the common causes in each group, including those prevalent in West Africa.`,
    `Recognise the clinical presentation of hydrocephalus in neonates, infants, older children and adults, and the classical features of idiopathic normal pressure hydrocephalus.`,
    `Select and interpret appropriate investigations, including head circumference charts, transfontanelle ultrasound, CT and MRI, and distinguish true hydrocephalus from cerebral atrophy and benign external hydrocephalus.`,
    `Outline the emergency and definitive management of hydrocephalus, comparing CSF shunts with endoscopic third ventriculostomy (with or without choroid plexus cauterisation), and calculate the ETV Success Score.`,
    `Recognise and manage the complications of CSF shunts, especially obstruction, infection and overdrainage, and describe the emergency assessment of a patient with suspected shunt failure.`,
    `Discuss hydrocephalus in special groups: myelomeningocele, prematurity, posterior fossa tumours, the elderly and pregnancy.`,
    `Discuss the organisation of hydrocephalus care in resource-limited settings, including prevention, low-cost shunts and the role of ETV with choroid plexus cauterisation.`,
  ],

  sections: [
    {
      title: `Definitions and Core Concepts`,
      content: `Precise language avoids confusion at the bedside and in the examination hall. Several terms are used loosely and should be defined carefully.`,
      subsections: [
        {
          title: `What hydrocephalus is, and what it is not`,
          content: `**Hydrocephalus** is an abnormal accumulation of CSF within the cerebral ventricles (and sometimes the subarachnoid spaces), associated with ventricular dilatation and, in its active form, raised intracranial pressure (ICP). The essential problem is a disturbance of CSF dynamics, usually an obstruction to flow or a failure of absorption, and only rarely overproduction.

Ventricular enlargement alone does not equal hydrocephalus. The following conditions also produce large ventricles but are not treated by CSF diversion:

- **Hydrocephalus ex vacuo**: passive enlargement of the ventricles and sulci because brain tissue has been lost (atrophy in the elderly, after infarction, trauma or hypoxic–ischaemic injury). Pressure is normal and shunting does not help.
- **Colpocephaly**: disproportionate enlargement of the occipital horns from deficient white matter, seen with agenesis of the corpus callosum.
- **Hydranencephaly**: the cerebral hemispheres are almost entirely replaced by CSF-filled sacs, usually after bilateral internal carotid territory infarction in utero; a thin rim of cortex is absent, unlike severe hydrocephalus where a compressed cortical mantle remains. Shunting may be offered only to control head size.
- **Benign enlargement of the subarachnoid spaces (benign external hydrocephalus)**: an infant with macrocephaly, often familial, with widened frontal subarachnoid spaces and normal or mildly enlarged ventricles, normal development and no signs of raised ICP. It resolves spontaneously by about two years of age.
- **Idiopathic intracranial hypertension**: raised ICP with normal or small ventricles; it is not hydrocephalus.`,
        },
        {
          title: `Key terms used in practice`,
          content: `- **Obstructive (non-communicating) hydrocephalus**: CSF flow is blocked within the ventricular system or at its outlets, so the ventricles proximal to the block dilate and the ventricles distal to it do not.
- **Communicating hydrocephalus**: CSF passes freely from the ventricles into the subarachnoid space, but its absorption into the venous system is impaired, so all four ventricles dilate.
- **Active (progressive) hydrocephalus**: ventricular size and symptoms are increasing; intervention is needed.
- **Arrested (compensated) hydrocephalus**: ventricles are enlarged but stable, ICP is normal and the patient has no progressive deficit. It must be confirmed by careful serial assessment, because "arrest" can be followed by sudden decompensation.
- **Shunt dependence**: the patient's CSF dynamics rely entirely on a functioning shunt, so that shunt failure produces raised ICP quickly and can kill.
- **Normal pressure hydrocephalus (NPH)**: a chronic communicating hydrocephalus of adults in which lumbar opening pressure is normal or near normal yet the patient develops gait disturbance, cognitive decline and urinary symptoms that may improve with CSF diversion.
- **Trapped (isolated) ventricle**: a ventricle (commonly the fourth ventricle, or one temporal horn) that is sealed off at both inlet and outlet and expands on its own, typically after infection or haemorrhage in a shunted patient.`,
        },
      ],
    },
    {
      title: `Epidemiology and Burden of Disease`,
      content: `Paediatric hydrocephalus is far commoner in low- and middle-income countries than in high-income countries. A global systematic review and meta-analysis (Dewan and colleagues, 2019) estimated close to 400,000 new cases of paediatric hydrocephalus each year worldwide, with the highest incidence in Africa and Latin America and the lowest in North America and Europe. The difference is driven mainly by two preventable causes: neural tube defects (because periconceptional folic acid supplementation and food fortification are incomplete) and neonatal infection.`,
      subsections: [
        {
          title: `Causes in high-income settings`,
          content: `In high-income countries the leading causes of infant hydrocephalus are intraventricular haemorrhage of prematurity, myelomeningocele (now less common after fortification and antenatal screening), congenital aqueductal stenosis and tumours. Adult hydrocephalus is dominated by subarachnoid haemorrhage, tumours, head injury and idiopathic NPH, the last becoming more important as populations age.`,
        },
        {
          title: `Causes in Nigeria and sub-Saharan Africa`,
          content: `Nigerian and other West African neurosurgical series consistently describe hydrocephalus as one of the commonest paediatric neurosurgical admissions, with three dominant groups:

- **Congenital hydrocephalus**, including aqueductal stenosis, Dandy–Walker malformation and other malformations.
- **Hydrocephalus associated with myelomeningocele**, reflecting the high burden of neural tube defects where folic acid use before conception is uncommon.
- **Post-infectious hydrocephalus**, following neonatal sepsis and meningitis. Work from East Africa (Warf and colleagues in Uganda) showed that post-infectious hydrocephalus is the single largest category in that region, often without a clinical history of meningitis because neonatal sepsis was never diagnosed.

Other features of the African experience are late presentation with very large heads, poverty that limits access to shunts and follow-up, long travel distances to the few neurosurgical centres, and a high rate of loss to follow-up after shunting, which is dangerous in a shunt-dependent child. Tuberculous meningitis is an important cause of communicating (and sometimes obstructive) hydrocephalus in children and adults. Exact national incidence figures for Nigeria are not reliably known, and published numbers come largely from single-centre hospital series.`,
        },
      ],
    },
    {
      title: `Anatomy and Physiology of CSF`,
      content: `A firm grasp of normal CSF physiology explains every symptom and every operation in this lecture.`,
      subsections: [
        {
          title: `The ventricular system and CSF pathway`,
          content: `CSF is produced mainly in the lateral ventricles and flows along a fixed pathway:

1. Lateral ventricles (one in each hemisphere, with frontal, occipital and temporal horns and a body and atrium).
2. Interventricular foramina (of Monro) into the third ventricle.
3. Cerebral aqueduct (of Sylvius), the narrowest point of the system, into the fourth ventricle.
4. Out through the median aperture (foramen of Magendie) and the two lateral apertures (foramina of Luschka) into the cisterna magna and the basal cisterns.
5. Around the brainstem through the basal cisterns and the tentorial hiatus, then over the convexities and down the spinal subarachnoid space.
6. Absorption into the venous circulation, classically through the arachnoid villi and granulations projecting into the dural venous sinuses, especially the superior sagittal sinus.

The floor of the third ventricle is the key surgical landmark for endoscopic third ventriculostomy: from front to back it contains the optic chiasm and recess, the infundibular recess, the tuber cinereum, the mammillary bodies and the posterior perforated substance. The basilar artery tip lies just behind the thin membrane (lamina) of the tuber cinereum, between the infundibular recess and the mammillary bodies.`,
        },
        {
          title: `Production, volume and absorption`,
          content: `The choroid plexus produces most of the CSF (classically about 70–80%), the rest coming from the ependyma and brain interstitial fluid. Production is an active process driven by sodium–potassium ATPase and carbonic anhydrase, which is why acetazolamide and furosemide reduce secretion slightly.

| Parameter | Approximate adult value |
|---|---|
| Rate of production | About 0.3–0.4 mL per minute, roughly 20 mL per hour |
| Daily production | About 450–500 mL per day |
| Total CSF volume | About 150 mL |
| Ventricular volume | About 25 mL |
| Turnover | Total volume renewed three to four times a day |
| Normal ICP (adult, supine) | About 7–15 mmHg |
| Normal lumbar opening pressure | About 6–20 cm of CSF in the lateral decubitus position |

Production is relatively constant and largely independent of ICP, until ICP is very high. Absorption, by contrast, is pressure dependent: it rises as CSF pressure exceeds venous sinus pressure. This explains why raised venous pressure (for example venous sinus thrombosis or the raised venous pressure of some craniofacial syndromes) can produce communicating hydrocephalus.

The classic bulk-flow model has been refined. Some CSF drains along cranial nerve sheaths (especially the olfactory nerves through the cribriform plate) to cervical lymphatics, meningeal lymphatic vessels have been described, and the "glymphatic" concept describes exchange of CSF and interstitial fluid along perivascular spaces. Pulsatile flow driven by the cardiac cycle also matters, and abnormal pulsatility is one of the theories proposed for NPH. For the examination, the bulk-flow model remains the framework, but you should know these concepts exist.`,
        },
        {
          title: `The Monro–Kellie doctrine and compliance`,
          content: `In a closed, rigid skull the total volume of brain, blood and CSF is constant. An increase in any one component (for example CSF in hydrocephalus) must be compensated by a decrease in another, at first by displacing CSF into the spinal canal and squeezing blood out of the venous sinuses. While these buffers last, ICP barely rises. Once they are exhausted, the pressure–volume curve becomes steep: a small further increase in volume produces a large rise in ICP. This is why a patient with a slowly enlarging ventricular system may be nearly asymptomatic for months and then deteriorate within hours after a minor additional insult such as shunt blockage or a viral illness.

Cerebral perfusion pressure equals mean arterial pressure minus ICP. As ICP rises, perfusion falls; the brainstem eventually responds with the Cushing response of hypertension, bradycardia and irregular respiration, a late and ominous sign of impending herniation.

In infants the skull is not yet a rigid box. The sutures are open and the fontanelles soft, so rising CSF volume expands the head. This partly protects the infant from acute ICP crises but allows massive ventricular enlargement and thinning of the cortical mantle before the condition is recognised, which is why measuring head circumference at every child health contact matters so much.`,
        },
      ],
    },
    {
      title: `Aetiology and Pathophysiology`,
      content: `Every cause of hydrocephalus acts through one of three mechanisms: obstruction to CSF flow within or at the outlets of the ventricular system, impaired absorption at the level of the subarachnoid space and arachnoid granulations, or (rarely) overproduction. The site of obstruction determines which ventricles enlarge, and this is the first thing to work out on every scan.`,
      subsections: [
        {
          title: `Causes by site of obstruction`,
          content: `| Site | Ventricles that dilate | Typical causes |
|---|---|---|
| Foramen of Monro | One or both lateral ventricles | Colloid cyst of the third ventricle, subependymal giant cell astrocytoma (tuberous sclerosis), craniopharyngioma, suprasellar arachnoid cyst |
| Third ventricle | Both lateral ventricles | Craniopharyngioma, hypothalamic and optic pathway glioma, germ cell tumours, pituitary macroadenoma with suprasellar extension |
| Cerebral aqueduct | Lateral and third ventricles; fourth ventricle normal | Congenital aqueductal stenosis (including X-linked L1CAM disease), post-infectious or post-haemorrhagic gliosis, tectal plate glioma, pineal region tumours, vein of Galen malformation |
| Fourth ventricle and its outlets | All four ventricles | Posterior fossa tumours (medulloblastoma, ependymoma, pilocytic astrocytoma), cerebellar haemorrhage or infarct, Chiari II malformation, Dandy–Walker malformation, outlet membranes after infection |
| Basal cisterns and subarachnoid space | All four ventricles (communicating) | Meningitis (bacterial, tuberculous), subarachnoid haemorrhage, intraventricular haemorrhage of prematurity, leptomeningeal metastases, head injury |
| Arachnoid granulations and venous outflow | All four ventricles (communicating) | Post-haemorrhagic or post-infectious fibrosis, venous sinus thrombosis, raised venous pressure in craniosynostosis syndromes, high CSF protein (spinal tumours) |
| Overproduction | All four ventricles | Choroid plexus papilloma and carcinoma |

Note that an obstruction at the fourth ventricular outlets dilates all four ventricles and can therefore look "communicating" on CT. MRI, which shows the outlet membranes and the cisterns, settles the question, and the distinction matters because ETV works for outlet obstruction.`,
        },
        {
          title: `How the brain is damaged`,
          content: `Ventricular dilatation stretches the periventricular white matter, particularly the corticospinal fibres to the legs that run close to the lateral ventricles (which is why spastic diplegia and gait disturbance are typical) and the fibres of the corpus callosum. CSF is forced across the ependyma into the white matter (transependymal flow), producing periventricular oedema. Capillary compression causes ischaemia, axonal injury follows, and, if the process continues, there is gliosis and permanent loss of white matter. Early decompression can reverse much of the dysfunction; delayed treatment leaves irreversible deficits.

Specific structures produce specific signs. Dilatation of the suprapineal recess of the third ventricle compresses the tectal plate, causing upgaze palsy (Parinaud syndrome) and the "sunset" sign in infants. Stretching of the long intracranial course of the sixth cranial nerve causes abducens palsy. Pressure on the optic chiasm from a dilated third ventricle can impair vision, and papilloedema from raised ICP causes optic atrophy if untreated. Hypothalamic compression can disturb endocrine function, including precocious puberty in some children.`,
        },
        {
          title: `Congenital causes in more detail`,
          content: `- **Aqueductal stenosis**: forking, narrowing or a septum of the aqueduct; it may be congenital or acquired after infection or haemorrhage. X-linked hydrocephalus from L1CAM mutations affects boys and is associated with adducted thumbs, spasticity and intellectual disability; genetic counselling is appropriate.
- **Chiari II malformation**: almost always associated with myelomeningocele; the cerebellar vermis, fourth ventricle and medulla herniate through the foramen magnum, obstructing CSF outflow. About four in five children with myelomeningocele develop hydrocephalus requiring treatment in many series, although fetal repair reduces this.
- **Dandy–Walker malformation**: cystic dilatation of the fourth ventricle, hypoplasia of the cerebellar vermis and an enlarged posterior fossa with elevated torcula. Hydrocephalus develops in most patients; treatment may require shunting of both the lateral ventricles and the cyst.
- **Arachnoid cysts**, **vein of Galen aneurysmal malformation** and **encephaloceles** are less common causes.
- **Intrauterine infection** (toxoplasmosis, cytomegalovirus, Zika virus) can cause ventriculomegaly, often with calcification and microcephaly rather than macrocephaly.`,
        },
        {
          title: `Acquired causes in more detail`,
          content: `- **Post-infectious hydrocephalus**: neonatal bacterial meningitis and ventriculitis produce exudates and later fibrosis of the basal cisterns and arachnoid granulations, and sometimes septations within the ventricles (multiloculated hydrocephalus). Tuberculous meningitis produces a thick basal exudate and is a classic cause of communicating hydrocephalus in older children and adults.
- **Post-haemorrhagic hydrocephalus**: intraventricular haemorrhage in preterm infants, aneurysmal subarachnoid haemorrhage in adults, and intraventricular extension of hypertensive haemorrhage. Blood products block the arachnoid granulations and inflame the ependyma.
- **Tumours**: posterior fossa tumours in children, pineal region and third ventricular tumours, colloid cysts and metastases. Hydrocephalus is present at diagnosis in most children with posterior fossa tumours.
- **Head injury and decompressive craniectomy** can be followed by communicating hydrocephalus.
- **Idiopathic NPH** in the elderly is discussed separately.`,
        },
      ],
    },
    {
      title: `Classification Systems`,
      content: `No single classification captures every aspect of hydrocephalus. In practice clinicians combine several axes, and examiners expect you to use them in a structured way.`,
      subsections: [
        {
          title: `Classification by mechanism, timing and tempo`,
          content: `| Axis | Categories | Practical relevance |
|---|---|---|
| Mechanism (Dandy) | Obstructive (non-communicating) versus communicating | Obstructive cases may be suitable for ETV; communicating cases usually need a shunt (or a lumbar shunt in selected adults) |
| Timing | Congenital versus acquired | Congenital disease needs a search for associated anomalies and genetic counselling |
| Tempo | Acute, subacute, chronic | Acute disease is an emergency needing temporary or definitive drainage within hours |
| Activity | Active (progressive) versus arrested (compensated) | Arrested hydrocephalus may be observed with careful follow-up |
| Pressure | High pressure versus normal pressure | NPH is a distinct adult syndrome with its own work-up |
| Age group | Fetal, neonatal, infantile, childhood, adult, elderly | Presentation, investigation and choice of operation differ with age |

Some modern authors use more detailed systems (for example classifying by the precise point of CSF flow obstruction, or the Oi classification that combines onset, stage of brain maturity and clinical type), but the axes above are what you need for both MBBS and fellowship examinations.`,
        },
        {
          title: `Grading intraventricular haemorrhage of prematurity`,
          content: `Post-haemorrhagic ventricular dilatation in preterm infants follows germinal matrix haemorrhage. The Papile grading, based originally on CT and now applied to cranial ultrasound, remains widely used:

| Grade | Findings |
|---|---|
| I | Germinal matrix (subependymal) haemorrhage only |
| II | Intraventricular haemorrhage without ventricular dilatation |
| III | Intraventricular haemorrhage with ventricular dilatation |
| IV | Intraventricular haemorrhage with parenchymal haemorrhage (now usually regarded as periventricular haemorrhagic infarction) |

The risk of progressive post-haemorrhagic ventricular dilatation, and of needing permanent CSF diversion, rises with grade. Ventricular size is followed with serial ultrasound using measurements such as the ventricular index (Levene) and anterior horn width.`,
        },
        {
          title: `Classifying normal pressure hydrocephalus`,
          content: `| Type | Description |
|---|---|
| Idiopathic NPH | No identifiable preceding cause; typically over 60 years of age; insidious onset |
| Secondary NPH | Follows subarachnoid haemorrhage, meningitis, head injury or intracranial surgery; may occur at any adult age and often responds better to shunting |
| Congenital or late-onset idiopathic aqueductal stenosis presenting in adults | Sometimes classified separately (long-standing overt ventriculomegaly in adults); may respond to ETV |

The Japanese guidelines for idiopathic NPH grade diagnostic certainty as possible, probable and definite, the last requiring improvement after a shunt.`,
        },
      ],
    },
    {
      title: `Clinical Features`,
      content: `The presentation of hydrocephalus depends above all on whether the cranial sutures are open, and on how fast the condition develops.`,
      subsections: [
        {
          title: `Neonates and infants`,
          content: `With open sutures, the head enlarges. The child may look well for a surprisingly long time.

- **Increasing head circumference**: crossing centile lines on serial measurement is more important than a single large value. Plot every measurement on a standard chart.
- **Anterior fontanelle**: full, tense or bulging when the infant is held upright and quiet; it should normally be soft and slightly sunken.
- **Splayed cranial sutures**, a "cracked pot" percussion note (Macewen sign), thin shiny scalp with dilated scalp veins.
- **Frontal bossing** and a disproportionately large cranium compared with the face.
- **Sunset sign**: tonic downward deviation of the eyes with the sclera visible above the iris, from pressure on the tectal plate (upgaze palsy).
- **Sixth nerve palsy**, nystagmus and, later, optic atrophy and visual impairment. Papilloedema is uncommon in infants because the open skull decompresses the pressure.
- **Irritability, poor feeding, vomiting, lethargy** and apnoeic or bradycardic episodes in neonates.
- **Developmental delay**, poor head control (the heavy head is hard to lift), and spasticity of the lower limbs.
- In very late cases, a massive head that the child cannot lift, with pressure sores on the scalp and severe cortical thinning.

Transillumination of the skull with a torch in a darkened room is an old bedside test still useful where imaging is delayed: marked transillumination suggests hydranencephaly or a very thin cortical mantle.`,
        },
        {
          title: `Older children and adults`,
          content: `Once the anterior fontanelle has closed (usually by 12–24 months) the skull can expand only a little, by splaying of the sutures in younger children, and the features are those of raised ICP:

- **Headache**, typically worse on waking or on lying down, coughing or straining.
- **Vomiting**, often early in the morning and sometimes relieving the headache.
- **Papilloedema**, visual obscurations and, in chronic cases, visual loss from secondary optic atrophy.
- **Sixth nerve palsy** with diplopia (a false localising sign).
- **Parinaud syndrome**: upgaze palsy, light–near dissociation of the pupils and convergence–retraction nystagmus, especially with pineal region lesions or aqueductal obstruction.
- **Declining school performance**, personality change, drowsiness and eventually reduced consciousness.
- **Gait ataxia**, spasticity and hyperreflexia of the lower limbs.
- **Endocrine disturbance** from hypothalamic compression, such as precocious puberty or growth failure.
- **Cushing response** (hypertension, bradycardia, irregular breathing) and a falling Glasgow Coma Scale score in acute decompensation, which signals impending herniation and demands immediate CSF drainage.

In an adult with acute obstructive hydrocephalus (for example a colloid cyst at the foramen of Monro or a cerebellar haemorrhage) deterioration from alert to deeply comatose can occur within minutes to hours, and sudden death is well described.`,
        },
        {
          title: `Normal pressure hydrocephalus: the classical triad`,
          content: `Idiopathic NPH typically affects people over 60 years and develops over months to years:

- **Gait disturbance**: usually the first and most prominent feature and the one most likely to improve with treatment. The gait is broad based, slow, short stepped and "magnetic" (the feet seem stuck to the floor), with difficulty turning (several steps needed to turn) and a tendency to fall. Arm swing is often preserved, which helps distinguish it from Parkinson disease.
- **Cognitive impairment**: a subcortical pattern with slowed thinking, apathy, inattention and executive dysfunction rather than the early amnesia and language disturbance of Alzheimer disease.
- **Urinary disturbance**: urgency and frequency at first, progressing to frank incontinence, often with indifference to it.

Students remember the triad as "wet, wobbly and wacky", but not all three need be present, and the diagnosis should be considered in any older adult with an unexplained gait disorder and ventriculomegaly.`,
        },
        {
          title: `Hydrocephalus versus the main differentials`,
          content: `| Condition | Head size | Ventricles | Sulci and subarachnoid spaces | ICP | Course |
|---|---|---|---|---|---|
| Active hydrocephalus | Enlarging (infant) | Enlarged, rounded, temporal horns dilated | Effaced | Raised | Progressive |
| Cerebral atrophy (ex vacuo) | Normal or small | Enlarged in proportion to sulci | Widened | Normal | Static or slowly progressive dementia |
| Benign external hydrocephalus | Large, often familial | Normal or mildly enlarged | Widened frontal subarachnoid spaces | Normal | Resolves by about two years of age |
| Hydranencephaly | Large or normal | Hemispheres replaced by fluid | No cortical mantle | Variable | Severe disability |
| Chronic subdural collections | Large (infant) | Normal or compressed | Fluid over convexity | Raised or normal | Consider non-accidental injury in infants |
| Familial macrocephaly | Large, parent's head large | Normal | Normal | Normal | Normal development |`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `The aims of investigation are to confirm ventricular enlargement, determine whether it is active, identify the site and cause of obstruction, detect associated anomalies, and establish a baseline for future comparison. Always look at previous scans when they exist: comparison is the most useful single tool in shunt practice.`,
      subsections: [
        {
          title: `Bedside assessment and monitoring`,
          content: `- **Occipitofrontal head circumference** measured with a non-stretch tape at the largest diameter, plotted on an appropriate chart at every visit. Rapid crossing of centiles is more significant than absolute size.
- **Fontanelle tension and suture separation** examined with the infant upright and calm.
- **Fundoscopy**: papilloedema, optic atrophy and retinal haemorrhages (the last raises the question of non-accidental injury).
- **Developmental assessment** and visual assessment, important both for decision making and as a baseline.
- **Full neurological examination**, including the spine (look for a myelomeningocele, a lipoma or a sacral dimple) and the skin (café-au-lait spots, ash-leaf macules).`,
        },
        {
          title: `Cranial ultrasound through the fontanelle`,
          content: `In infants with an open anterior fontanelle, transfontanelle ultrasound is cheap, portable, free of radiation and can be repeated at the bedside, which makes it the first-line imaging tool in neonatal units and in many Nigerian centres. It shows ventricular size and shape, intraventricular haemorrhage, septations and debris (suggesting ventriculitis), and some cysts and malformations. Its limitations are poor views of the posterior fossa and convexities and operator dependence. Antenatal ultrasound detects fetal ventriculomegaly; an atrial width of 10 mm or more is the usual threshold for ventriculomegaly, and its finding should prompt a search for associated anomalies, especially a neural tube defect.`,
        },
        {
          title: `CT scanning`,
          content: `CT is widely available, quick and usually performed without sedation, so it is the standard emergency investigation, especially for suspected shunt failure. Features of active hydrocephalus on CT are:

- **Enlarged temporal horns** (a width of more than about 2 mm when sylvian and interhemispheric fissures and sulci are not visible is a classical sign of hydrocephalus).
- **Rounding ("ballooning") of the frontal horns** and of the third ventricle, which becomes convex rather than slit-like.
- **Evans index** (maximal width of the frontal horns divided by the maximal internal width of the skull at the same level) greater than 0.3.
- **Effaced cerebral sulci** and small or absent basal cisterns.
- **Periventricular low density**, especially around the frontal horns, representing transependymal CSF flow in acute or decompensating hydrocephalus.
- Dilated ventricles proximal to an obstruction with normal ventricles distally, which locates the block.

CT also shows blood, calcification, tumours and shunt catheter position. Because children receive many scans over a lifetime of shunt care, minimise radiation: use low-dose protocols, ultrasound in infants, and rapid-sequence MRI where available.`,
        },
        {
          title: `MRI and specialised studies`,
          content: `MRI is the definitive investigation for planning definitive treatment. It shows the aqueduct and fourth ventricular outlets, flow voids, tumours, Chiari and Dandy–Walker malformations, septations and the anatomy of the third ventricular floor and prepontine cistern needed for ETV. Useful sequences include:

- **Sagittal T2-weighted and heavily T2-weighted 3D sequences (CISS, FIESTA)** to show the aqueduct, membranes and the relationship of the basilar artery to the third ventricular floor.
- **Phase-contrast CSF flow studies** to assess aqueductal flow and, after ETV, flow through the stoma.
- **Contrast-enhanced studies** for tumours and ventriculitis.
- **Fast (rapid-sequence) T2 MRI** that takes under a minute and avoids sedation and radiation in children with shunts.

Other investigations: plain radiograph "shunt series" (skull, neck, chest, abdomen) to look for disconnection, fracture or migration of shunt tubing; CSF examination (cell count, glucose, protein, Gram stain and culture) when infection is suspected; and ICP monitoring in selected difficult cases.`,
        },
        {
          title: `Investigating suspected NPH`,
          content: `The diagnosis of idiopathic NPH rests on the clinical syndrome, imaging and a positive response to a test of CSF drainage:

- **Imaging**: ventriculomegaly (Evans index above 0.3) out of proportion to sulcal enlargement; the pattern of **disproportionately enlarged subarachnoid space hydrocephalus (DESH)**, with enlarged sylvian fissures but tight high convexity sulci and a narrow callosal angle (less than about 90 degrees on coronal MRI), strongly supports the diagnosis.
- **Lumbar puncture**: opening pressure is normal or mildly raised; CSF is otherwise normal.
- **CSF tap test**: removal of 30–50 mL of CSF by lumbar puncture, with objective gait assessment (timed walk, number of steps, timed up and go test) before and after. Improvement predicts a good shunt response, but a negative test does not exclude benefit because its sensitivity is limited.
- **Extended lumbar drainage**: continuous drainage (for example about 10 mL per hour) over 2–3 days, with greater sensitivity than a single tap.
- **Infusion studies** measuring CSF outflow resistance are used in some centres.

Exclude other causes of the presentation, especially Parkinson disease, cervical myelopathy, vascular dementia, Alzheimer disease, vitamin B12 deficiency and medication effects.`,
        },
      ],
    },
    {
      title: `Emergency and Temporising Management`,
      content: `Acute hydrocephalus with a declining level of consciousness is a neurosurgical emergency. A patient who is talking on arrival can be dead within hours from tonsillar or transtentorial herniation. The principle is simple: resuscitate and drain CSF.`,
      subsections: [
        {
          title: `Initial resuscitation`,
          content: `1. Assess and secure the airway, breathing and circulation. Intubate a patient whose Glasgow Coma Scale score is 8 or less or who cannot protect the airway.
2. Nurse with the head elevated to about 30 degrees, neck straight and nothing tight around the neck.
3. Avoid hypoxia and hypotension; maintain normocapnia. Brief hyperventilation and an osmotic agent (mannitol 0.25–1 g/kg intravenously, or hypertonic saline) may buy time before definitive drainage in a herniating patient, but neither treats the cause.
4. Obtain an urgent CT scan.
5. Contact the neurosurgical team immediately; the definitive step is drainage of CSF.
6. Do not perform a lumbar puncture in a patient with obstructive hydrocephalus or a mass lesion: removing CSF from below an obstruction can precipitate coning.

For hydrocephalus caused by a tumour with surrounding oedema, dexamethasone is commonly given (for example a 10 mg intravenous loading dose then 4 mg every six hours in adults), which may improve symptoms while surgery is arranged.`,
        },
        {
          title: `External ventricular drainage`,
          content: `An external ventricular drain (EVD) is a catheter inserted through a burr hole, classically at **Kocher point** (about 11 cm behind the nasion and 2.5–3 cm from the midline, in the mid-pupillary line, usually on the right, non-dominant side), passed perpendicular to the brain surface towards the ipsilateral medial canthus and tragus to enter the frontal horn at a depth of about 5–7 cm in adults. It is tunnelled under the scalp and connected to a closed collecting system with a drip chamber set at a chosen height above the external auditory meatus (commonly about 10–15 cm), which controls the pressure at which CSF drains.

Indications include acute obstructive hydrocephalus, intraventricular haemorrhage, acute hydrocephalus after subarachnoid haemorrhage, shunt infection after shunt removal, and ICP monitoring. Risks include haemorrhage along the track, misplacement, overdrainage (if the bag is lowered or the patient sits up with the drain open), and infection, which increases with duration of drainage, frequency of sampling and poor technique. Strict asepsis, minimal manipulation and a defined nursing protocol reduce infection.`,
        },
        {
          title: `Other temporising measures`,
          content: `- **Ventricular tap** through the lateral angle of the anterior fontanelle in an infant: a needle passed into the lateral ventricle can relieve pressure as a life-saving step when an EVD cannot be placed immediately.
- **Serial lumbar punctures** in communicating post-haemorrhagic hydrocephalus of prematurity, removing about 10 mL/kg, may temporise, although evidence that they avoid a permanent shunt is weak.
- **Ventricular access device (subcutaneous reservoir)** placed in a preterm infant too small or too unwell for a shunt, from which CSF can be aspirated repeatedly.
- **Ventriculosubgaleal shunt**: a catheter draining CSF into a surgically created subgaleal pocket, where it is absorbed; useful in preterm infants as a bridge.
- **Acetazolamide and furosemide** reduce CSF production modestly. In post-haemorrhagic ventricular dilatation of prematurity the International PHVD Drug Trial (1998) found that this combination did not reduce shunt placement and was associated with worse neurological outcome, so it is not recommended there. Their role in other forms of hydrocephalus is limited to short-term temporising in selected patients.`,
        },
      ],
    },
    {
      title: `CSF Shunts: Principles and Technique`,
      content: `A CSF shunt diverts fluid from the ventricles (or lumbar theca) to a distant body cavity where it is absorbed. Shunting has saved millions of lives since the development of valved shunts in the 1950s, but it creates a lifelong dependence on a mechanical device that fails often. A large randomised trial of shunt valve designs in children (Drake and colleagues, 1998) found that roughly 40% of shunts had failed within the first year and about half within two years, regardless of the valve type used. Every shunt operation must therefore be done as well as possible, and every shunted patient must have reliable follow-up.`,
      subsections: [
        {
          title: `Components of a shunt`,
          content: `- **Proximal (ventricular) catheter**: a silicone tube with side holes placed in the lateral ventricle, ideally in the frontal horn anterior to the foramen of Monro and away from the choroid plexus, which can grow into the holes and block them.
- **Valve**: regulates flow according to pressure. Many shunts also incorporate a reservoir that can be tapped to sample CSF or assess function.
- **Distal catheter**: carries CSF to the peritoneum, the right atrium or the pleura.

Catheters may be plain silicone, impregnated with antibiotics (rifampicin and clindamycin) or coated with silver. The British BASICS randomised trial (Mallucci and colleagues, 2019) showed that antibiotic-impregnated catheters reduced shunt infection compared with standard catheters (about 2% versus 6%), whereas silver-impregnated catheters did not, and antibiotic catheters were cost-saving in that health system.`,
        },
        {
          title: `Types of valve`,
          content: `| Valve type | How it works | Advantages | Disadvantages |
|---|---|---|---|
| Fixed differential pressure (low, medium, high) | Opens when pressure across it exceeds a set value | Simple, cheaper, widely available | Cannot be adjusted; prone to siphoning when upright |
| Flow-regulating | Variable resistance aims to keep flow roughly constant | May reduce overdrainage | More complex; no clear superiority in trials |
| Programmable (adjustable) | Opening pressure changed externally with a magnet | Pressure can be adjusted without surgery (very useful in NPH) | Expensive; settings can be altered by strong magnets, including MRI, so must be checked after scans |
| Anti-siphon or gravitational devices | Increase resistance in the upright position | Reduce overdrainage and slit ventricles | Cost; may under-drain if placed incorrectly |

The Drake trial compared standard differential pressure, siphon-resisting and flow-regulating valves and found no difference in failure rates. Valve choice therefore matters less than meticulous technique and infection prevention.`,
        },
        {
          title: `Ventriculoperitoneal shunt: operative steps`,
          content: `The ventriculoperitoneal (VP) shunt is the standard operation because the peritoneum absorbs CSF well and the distal catheter can be left long enough to allow for growth.

1. Confirm the indication, review imaging, and plan the ventricular entry point (frontal at Kocher point or parieto-occipital at Frazier or Keen point) and the abdominal incision.
2. Schedule the case first on the list, minimise theatre traffic, and give prophylactic antibiotic within 60 minutes before incision (for example cefazolin 30 mg/kg intravenously in children, 2 g in adults, or the local equivalent such as cefuroxime).
3. Position supine with the head turned and a roll under the shoulder so the scalp, neck, chest and abdomen form a straight line for tunnelling.
4. Prepare skin widely; many surgeons use a double-glove technique, change gloves before handling the shunt, minimise handling of the device and keep it in antibiotic solution until use. Formal shunt infection protocols that bundle these steps have reduced infection rates in published series.
5. Make a curvilinear scalp incision so that the device does not lie directly beneath the wound, and a burr hole.
6. Tunnel the distal catheter subcutaneously from the cranial wound to the abdomen, usually with a single long tunnelling device and one small intermediate incision if necessary.
7. Open the dura, coagulate the pia, and pass the ventricular catheter to the planned depth; confirm free flow of CSF and send a sample for analysis.
8. Connect the valve and confirm distal flow before placing the catheter in the peritoneum.
9. Enter the peritoneum through a small paraumbilical or upper abdominal incision (or laparoscopically), confirm intraperitoneal placement and leave enough catheter (often 20–30 cm or more in children) to allow for growth.
10. Close in layers with care to avoid placing the device beneath a suture line; avoid tight dressings over thin infant skin.

After surgery, record the shunt type, valve setting and a baseline scan once the ventricles have settled, and give the family written information on warning signs of failure.`,
        },
        {
          title: `Alternative distal sites`,
          content: `| Shunt | Indications | Specific problems |
|---|---|---|
| Ventriculoatrial (VA) | Peritoneum unsuitable (adhesions, peritonitis, pseudocysts, abdominal surgery) | Requires revision with growth; endocarditis, shunt nephritis (immune complex glomerulonephritis), thromboembolism and pulmonary hypertension |
| Ventriculopleural | Older children and adults when peritoneum and atrium are unusable | Pleural effusion and respiratory compromise, especially in young children |
| Lumboperitoneal | Communicating hydrocephalus (some NPH cases) and idiopathic intracranial hypertension | Overdrainage, acquired Chiari (tonsillar descent), difficulty assessing function; contraindicated in obstructive hydrocephalus |
| Ventriculogallbladder and others | Rare salvage options | Limited experience |`,
        },
      ],
    },
    {
      title: `Endoscopic Third Ventriculostomy and Choroid Plexus Cauterisation`,
      content: `Endoscopic third ventriculostomy (ETV) creates an opening in the floor of the third ventricle so that CSF bypasses an obstruction distal to the third ventricle and flows directly into the prepontine cistern and subarachnoid space. Its great attraction is that it avoids a lifelong implant, and with it the risk of mechanical failure and shunt infection. It is particularly attractive where follow-up is uncertain and shunts are expensive.`,
      subsections: [
        {
          title: `Indications and patient selection`,
          content: `ETV works best for obstructive hydrocephalus distal to the third ventricle with a functioning subarachnoid space for absorption:

- **Best results**: aqueductal stenosis (congenital or acquired) and tectal plate tumours, in children over one year and in adults.
- **Reasonable results**: fourth ventricular outlet obstruction, posterior fossa tumours (before or after resection), some Chiari and Dandy–Walker cases, and shunt failure in a patient with an obstructive pattern (ETV at shunt revision can make some patients shunt-free).
- **Poorer results**: infants under six months, post-infectious and post-haemorrhagic hydrocephalus, where the subarachnoid space and granulations are often scarred.
- **Generally unsuitable**: communicating hydrocephalus with absorption failure, and anatomy where the floor of the third ventricle is thick, the prepontine space is very narrow, or the basilar artery lies directly beneath the planned stoma.`,
        },
        {
          title: `The ETV Success Score`,
          content: `The ETV Success Score (ETVSS), derived by Kulkarni and colleagues in 2009, predicts the chance that ETV alone will succeed at six months in children. The score is the sum of three components, giving a value from 0 to 90 that approximates the percentage chance of success.

| Component | Category | Points |
|---|---|---|
| Age | Under 1 month | 0 |
| Age | 1 month to under 6 months | 10 |
| Age | 6 months to under 1 year | 30 |
| Age | 1 year to under 10 years | 40 |
| Age | 10 years or older | 50 |
| Aetiology | Post-infectious | 0 |
| Aetiology | Myelomeningocele, intraventricular haemorrhage, non-tectal brain tumour | 20 |
| Aetiology | Aqueductal stenosis, tectal tumour, other causes | 30 |
| Previous shunt | Yes | 0 |
| Previous shunt | No | 10 |

A score of 80 or more indicates a high chance of success, 50–70 a moderate chance, and 40 or less a low chance. For example, a 4-year-old with aqueductal stenosis and no previous shunt scores 40 + 30 + 10, a total of 80, and is an excellent ETV candidate. A 3-week-old with post-infectious hydrocephalus scores 0 + 0 + 10, a total of 10, and ETV alone is very likely to fail.

Note that ETV failure tends to occur early, within the first few months, whereas shunt failure continues over the whole of life; in long-term follow-up, the curves of the two treatments may cross in favour of ETV after the early period.`,
        },
        {
          title: `ETV technique and complications`,
          content: `1. Through a frontal burr hole near the coronal suture, a rigid or flexible endoscope is passed into the frontal horn of the lateral ventricle.
2. The foramen of Monro is identified by the choroid plexus, the thalamostriate vein and the septal vein converging on it.
3. The endoscope passes through the foramen into the third ventricle and the floor is inspected: the mammillary bodies behind, the infundibular recess in front, and the tuber cinereum between them, often with the basilar artery visible through a thin floor.
4. The floor is perforated in the midline, in front of the mammillary bodies and behind the dorsum sellae, with a blunt instrument, and the opening is enlarged with a balloon catheter.
5. Any underlying membrane (the Liliequist membrane) is opened so that the stoma communicates freely with the prepontine cistern; free movement of the floor with CSF pulsation is a good sign.

Complications include haemorrhage (from the fornix, choroid plexus or, most dangerously, injury to the basilar artery or its perforators, which is rare but may be fatal), hypothalamic injury (diabetes insipidus, hyperphagia, hyperthermia), forniceal injury with memory loss, cranial nerve palsies, CSF leak and infection. Late sudden failure of a previously functioning ETV, with rapid deterioration and death, has been reported years after surgery, so ETV patients also need lifelong education about warning signs.`,
        },
        {
          title: `ETV with choroid plexus cauterisation`,
          content: `In infants under one year, ETV alone fails often. Warf, working in Uganda, showed in a large prospective study of African infants that combining ETV with endoscopic cauterisation of the choroid plexus of both lateral ventricles (ETV/CPC), which reduces CSF production, increased the success rate compared with ETV alone, particularly in post-infectious and myelomeningocele-associated hydrocephalus. ETV/CPC is now widely used in sub-Saharan Africa and has been adopted in some high-income centres. Success depends on near-complete cauterisation (usually requiring a flexible endoscope), on an open prepontine cistern, and on careful patient selection. Concerns that have been studied include the long-term neurocognitive outcome compared with shunting, and the larger ventricles that often persist after a successful ETV/CPC, which make imaging less useful for judging success; clinical assessment and head growth are therefore central to follow-up. Success rates reported from North American multicentre experience have generally been lower than those from Uganda, which shows how much patient selection, aetiology and technique influence the result. For infants with aqueductal stenosis, the International Infant Hydrocephalus Study compared ETV with shunting and found broadly similar health status in early childhood, so either option is defensible in that group.`,
        },
        {
          title: `Shunt versus ETV: making the choice`,
          content: `| Factor | Favours ETV (or ETV/CPC) | Favours shunt |
|---|---|---|
| Type of hydrocephalus | Obstructive, especially aqueductal stenosis or tectal tumour | Communicating, absorption failure, multiloculated disease |
| Age | Over one year (ETV); infants with ETV/CPC in experienced hands | Neonates where ETV alone is likely to fail and CPC is not available |
| ETVSS | 80 or more (50–70 is a judgement call) | 40 or less |
| Anatomy | Thin floor, adequate prepontine space | Thick floor, narrow prepontine space, basilar artery under the floor |
| Access to follow-up and revision | Poor (avoids a device that will fail) | Good |
| Infection | No active infection | Active infection must be treated first in either case |
| Surgeon and equipment | Endoscopic skills and equipment available | Endoscopy unavailable |

Discuss both options with the family, including the early failure risk of ETV and the lifelong failure risk of shunts.`,
        },
      ],
    },
    {
      title: `Complications of CSF Shunts`,
      content: `Shunt complications are common, recur over a lifetime, and can be fatal. Every doctor who works in an emergency department should be able to recognise shunt failure. Complications fall into four broad groups: mechanical failure (obstruction, disconnection, fracture, migration), infection, overdrainage, and complications related to the distal site.`,
      subsections: [
        {
          title: `Shunt obstruction and malfunction`,
          content: `Obstruction is the commonest cause of shunt failure. The proximal (ventricular) catheter is the commonest site, blocked by choroid plexus, ependyma, debris, blood or tumour cells; valve and distal obstruction also occur. Disconnection and fracture of tubing (often at the neck or clavicle where the tubing tethers and calcifies with age), migration of the distal catheter and outgrowing a short distal catheter are other mechanical causes.

**Presentation** reflects raised ICP: headache, vomiting, drowsiness, irritability, a bulging fontanelle and increasing head circumference in infants, sunsetting, sixth nerve palsy, new seizures, declining school performance, and in the worst cases coma and death. Symptoms commonly mirror those at the original presentation, and parents' statement that "this is how he was before" deserves to be taken seriously.

**Emergency assessment of suspected shunt failure**:

1. Resuscitate; assess the Glasgow Coma Scale score, pupils and vital signs.
2. Examine the shunt track for swelling (a CSF collection suggests distal blockage or disconnection), erythema or exposed hardware.
3. Do not rely on "pumping" the reservoir: a reservoir that fails to refill suggests proximal blockage, but the test is unreliable in both directions.
4. Obtain CT (or rapid MRI) and compare with previous scans; ventricles can fail to enlarge in some patients with shunt failure (stiff ventricles), so a normal-looking scan does not exclude it.
5. Obtain a plain radiograph shunt series to look for disconnection, fracture or migration.
6. A shunt tap by the neurosurgical team (measuring pressure and sampling CSF) can confirm proximal obstruction and infection.
7. Proceed to urgent shunt revision when failure is confirmed. In a deteriorating patient, tapping the reservoir to remove CSF, or an EVD, can be life-saving while theatre is prepared.`,
        },
        {
          title: `Shunt infection`,
          content: `Shunt infection occurs in a minority of operations; most infections declare themselves within the first few months after surgery and are acquired at the time of the operation from the patient's own skin flora. Risk factors include young age (especially prematurity), a recent previous shunt operation, CSF leak, wound breakdown, and the number of people and time in theatre.

| Feature | Detail |
|---|---|
| Common organisms | Coagulase-negative staphylococci (especially Staphylococcus epidermidis), Staphylococcus aureus, Cutibacterium acnes; Gram-negative bacilli after bowel perforation |
| Clinical features | Fever, irritability, wound erythema or discharge, tenderness along the tubing, peritonitis or abdominal pseudocyst, features of shunt malfunction |
| VA shunt infection | Bacteraemia, endocarditis, shunt nephritis (haematuria, proteinuria, hypertension, low complement) |
| Diagnosis | CSF from the shunt reservoir (not lumbar puncture) for cell count, Gram stain and culture; blood cultures; wound swabs; inflammatory markers |

**Management** follows the principle that an infected foreign body cannot reliably be sterilised:

1. Remove the infected shunt.
2. Insert an EVD to control hydrocephalus and to allow CSF monitoring.
3. Give intravenous antibiotics guided by cultures; empirical treatment usually covers staphylococci (including methicillin-resistant strains) and Gram-negative organisms, for example intravenous vancomycin plus an antipseudomonal agent such as ceftazidime, cefepime or meropenem, as recommended in the 2017 IDSA guideline for healthcare-associated ventriculitis. Intraventricular antibiotics are reserved for infections that respond poorly to systemic therapy and are given by experienced teams.
4. Reinsert a new shunt once repeated CSF cultures are negative; the interval depends on the organism and severity. The 2017 IDSA guideline suggests that, for coagulase-negative staphylococci or Cutibacterium with otherwise normal CSF, a new shunt may go in as early as the third day after removal if cultures stay negative for 48 hours; with abnormal CSF, after about 7 days of treatment with negative repeat cultures; and for Staphylococcus aureus or Gram-negative bacilli, about 10 days after CSF cultures become negative. Local practice varies, and many African units wait longer because repeat cultures are slow.

Attempting to treat a shunt infection with antibiotics alone while leaving the hardware in place fails in most cases and is not standard practice.`,
        },
        {
          title: `Overdrainage and slit ventricle syndrome`,
          content: `When a patient with a shunt stands up, the hydrostatic column from head to abdomen creates a siphon that can drain CSF excessively.

- **Low-pressure (postural) headache**: headache, nausea and dizziness on standing, relieved by lying down.
- **Subdural collections**: hygromas or haematomas from collapse of the brain away from the dura, especially in elderly patients with NPH and in children with large heads and thin cortices. Small asymptomatic collections may be watched; larger ones require raising the valve setting (a strong argument for programmable valves in NPH) or evacuation.
- **Slit ventricle syndrome**: intermittent episodes of severe headache in a shunted child whose ventricles are slit-like on imaging. The small, stiff ventricles collapse around the catheter and block it intermittently; brain compliance is reduced, so ICP rises steeply without ventricular enlargement. Management is specialised and may include anti-siphon devices, valve upgrade, ETV or, rarely, cranial expansion.
- **Craniosynostosis and microcephaly** from long-term overdrainage in infancy.`,
        },
        {
          title: `Abdominal and other distal complications`,
          content: `- **Abdominal pseudocyst**: a loculated CSF collection around the catheter tip, presenting as an abdominal mass, pain or distal shunt failure; it is often associated with low-grade infection, which must be excluded.
- **Bowel perforation and migration**: the catheter can erode into the bowel and emerge through the anus or vagina, or migrate into the scrotum, chest or even through the skin. Anal protrusion of a shunt catheter in a child is a recognised presentation in African series and mandates removal and treatment for ventriculitis.
- **Inguinal hernia and hydrocele**, because CSF keeps a patent processus vaginalis open in infants.
- **Ascites**, particularly with high CSF protein from tumours.
- **Seizures**, related to the cortical puncture, and intracranial haemorrhage during insertion.
- **Skin breakdown over the device**, common in malnourished infants with large heads and thin scalps, which exposes the hardware and leads to infection; careful positioning, pressure care and plastic surgical attention to soft tissue cover can prevent loss of the shunt.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Hydrocephalus behaves differently, and is treated differently, in several groups that examiners like to ask about: the elderly with normal pressure hydrocephalus, children with myelomeningocele, preterm infants, children with posterior fossa tumours, pregnant women with shunts, and adults with tumours or haemorrhage.`,
      subsections: [
        {
          title: `The elderly: normal pressure hydrocephalus`,
          content: `Idiopathic NPH is a chronic communicating hydrocephalus of the elderly and one of the few potentially reversible causes of gait failure and cognitive decline. Its exact cause is uncertain; impaired CSF absorption, abnormal intracranial pulsatility, and associated small-vessel cerebrovascular disease have all been proposed. Many patients have vascular risk factors such as hypertension and diabetes.`,
        },
        {
          title: `Selecting NPH patients for shunting`,
          content: `Selection aims to identify the patients most likely to improve, while avoiding surgery in those with atrophy or another neurodegenerative disease:

- Gait disturbance is the dominant and earliest symptom.
- Short duration of symptoms and mild dementia predict a better result.
- Imaging shows ventriculomegaly with the DESH pattern and a narrow callosal angle.
- A positive CSF tap test or extended lumbar drainage strengthens the case; a negative test does not exclude benefit in a patient with typical clinical and imaging features.
- Comorbid conditions (Parkinson disease, Alzheimer disease, cervical myelopathy) are identified and weighed.

Gait improves most often; urinary symptoms often improve; cognition improves least reliably.`,
        },
        {
          title: `NPH surgery and pitfalls in the elderly`,
          content: `The standard treatment is a ventriculoperitoneal shunt with a programmable valve, often with an anti-siphon or gravitational device. The programmable valve allows the opening pressure to be lowered gradually if improvement is slow, or raised if overdrainage or subdural collections develop. Lumboperitoneal shunts are used in some centres, particularly in Japan. ETV has a limited role in idiopathic NPH and has not been shown to match shunting.

Elderly patients are vulnerable to subdural haematomas after shunting, especially those taking anticoagulant or antiplatelet drugs and those with significant atrophy. Falls are common both before and after treatment, and rehabilitation with physiotherapy is part of management. Programmable valve settings must be checked after MRI and after any exposure to strong magnets.`,
        },
        {
          title: `Myelomeningocele and the Chiari II malformation`,
          content: `Most children with an open myelomeningocele develop hydrocephalus, often after the back is closed, because the open defect was acting as a CSF leak. The usual sequence is closure of the myelomeningocele within the first 24–72 hours of life, followed by close monitoring of head circumference, fontanelle and ultrasound, with CSF diversion when hydrocephalus becomes progressive. Simultaneous closure and shunting is used in some centres when hydrocephalus is already severe at birth. ETV/CPC is an established alternative in experienced hands in Africa.

The landmark MOMS trial (Adzick and colleagues, 2011) showed that fetal surgical repair of myelomeningocele before 26 weeks of gestation reduced the need for a shunt by 12 months of age (about 40% versus 82%) and improved motor outcomes, at the cost of increased preterm birth and uterine dehiscence. Fetal surgery is not available in Nigeria, but you should know the trial.

Primary prevention is the key: folic acid 400 micrograms (0.4 mg) daily from before conception to 12 weeks of gestation for all women who could become pregnant, and 4–5 mg daily for women who have had a previously affected pregnancy or are otherwise at high risk (dosing advice varies slightly between national guidelines). Food fortification with folic acid has reduced neural tube defects wherever it has been implemented effectively.

Children with myelomeningocele and a shunt who deteriorate may have shunt failure, a tethered cord, or symptomatic Chiari II malformation (stridor, apnoea, dysphagia, weak cry); shunt failure is the commonest of these and must be excluded first.`,
        },
        {
          title: `Preterm infants with post-haemorrhagic dilatation`,
          content: `Post-haemorrhagic ventricular dilatation in the preterm infant is managed by serial ultrasound, with intervention when the ventricles enlarge progressively or there are signs of raised ICP. Because the infant is small, unstable and the CSF is bloody and protein rich, a permanent shunt is usually deferred; temporising measures (ventricular access device taps, ventriculosubgaleal shunt, lumbar punctures) are used until the infant is big enough (units commonly use a threshold of about 1.5–2.5 kg) and the CSF protein and red cell count have fallen; exact thresholds differ between units. Drainage, irrigation and fibrinolytic therapy (DRIFT) was studied in a randomised trial in the United Kingdom with some evidence of improved cognitive outcomes, but it is resource intensive and not standard everywhere.`,
        },
        {
          title: `Posterior fossa tumours in children`,
          content: `Most children with medulloblastoma, ependymoma or cerebellar pilocytic astrocytoma have hydrocephalus at diagnosis. Practice varies: many surgeons give dexamethasone and proceed to early tumour resection, which relieves the obstruction in most children; others place an EVD at the start of resection, or perform a pre-resection ETV in children with severe hydrocephalus. A minority need permanent CSF diversion after resection. Avoid placing a shunt before the tumour is removed unless essential, because of the risk of upward transtentorial herniation and of seeding tumour into the peritoneum.`,
        },
        {
          title: `Pregnancy in women with a shunt`,
          content: `Women with treated hydrocephalus increasingly reach childbearing age. Key points include:

- Pre-pregnancy counselling, including folic acid (high dose if she has a neural tube defect herself) and genetic counselling where the cause may be inherited.
- Symptoms of shunt failure (headache, vomiting, visual disturbance) overlap with hyperemesis, pre-eclampsia and eclampsia, so neurological assessment and, where needed, imaging (MRI preferred; CT with shielding is acceptable when necessary) should not be withheld because the patient is pregnant.
- The enlarging uterus can raise intra-abdominal pressure and occasionally cause distal shunt dysfunction late in pregnancy.
- Vaginal delivery is generally appropriate, with caesarean section for obstetric indications. At caesarean section the general surgeon or obstetrician should avoid the distal catheter, and some teams give prophylactic antibiotics.
- Epidural and spinal anaesthesia are not absolutely contraindicated in women with shunts, but require an individual plan made with the anaesthetist and neurosurgeon.`,
        },
        {
          title: `Adults with tumours, haemorrhage and head injury`,
          content: `- **Aneurysmal subarachnoid haemorrhage**: acute hydrocephalus is common and is treated with an EVD when consciousness is reduced; a proportion of patients need a permanent shunt later.
- **Intraventricular haemorrhage in adults**: EVD, sometimes with intraventricular fibrinolysis in selected centres.
- **Colloid cyst** of the third ventricle: can cause sudden death; treatment is removal (endoscopic or microsurgical), which usually cures the hydrocephalus.
- **Post-traumatic hydrocephalus**: should be distinguished from post-traumatic atrophy; consider it in a patient who stops improving or deteriorates during rehabilitation after severe head injury or decompressive craniectomy.`,
        },
        {
          title: `Tuberculous meningitis with hydrocephalus`,
          content: `Tuberculous meningitis (TBM) is a common cause of hydrocephalus in Nigerian children and adults, including those living with HIV. A thick basal exudate blocks the basal cisterns, so most cases are communicating, although the exudate or a tuberculoma can also obstruct the aqueduct or fourth ventricular outlets. Hydrocephalus is present in a large proportion of children with TBM at diagnosis and is an important cause of death and disability.

The Palur grading, from a long-term study of shunting in TBM hydrocephalus, links neurological state to outcome and guides decisions:

| Palur grade | Clinical state |
|---|---|
| I | Headache, vomiting, fever with or without neck stiffness; normal sensorium and no neurological deficit |
| II | Normal sensorium with a neurological deficit |
| III | Altered sensorium but easily rousable; dense deficits |
| IV | Deeply comatose, with decerebrate or decorticate posturing |

Principles of management:

- Start antituberculous chemotherapy promptly, with adjunctive corticosteroids; a randomised trial in Vietnam (Thwaites and colleagues, 2004) showed that dexamethasone improved survival in adolescents and adults with TBM.
- Communicating hydrocephalus in a patient who is alert (low grade) may be managed medically at first with close review; many units add acetazolamide with or without furosemide, but the evidence is limited.
- Obstructive hydrocephalus, or any patient who deteriorates or presents in grade III or IV, needs CSF diversion. Many surgeons place an EVD first in grade IV and proceed to a shunt only if the patient improves, because outcome in persistent grade IV is poor.
- A high CSF protein makes shunt blockage more likely. ETV has a role in selected patients after the acute phase, but success is lower than in non-infective aqueductal stenosis because the cisterns are scarred.`,
        },
        {
          title: `Multiloculated (compartmentalised) hydrocephalus`,
          content: `After neonatal ventriculitis or severe intraventricular haemorrhage, membranes can divide the ventricles into several isolated compartments that do not communicate with one another or with the shunt catheter. The result is repeated shunt failure, sometimes with more than one catheter and many revisions. MRI (heavily T2-weighted sequences) or ultrasound in infants shows the septations. Management aims to turn several compartments into one, so that a single catheter drains them all: endoscopic fenestration of the septa (septostomy and cyst fenestration), sometimes open microsurgical fenestration, and then a single shunt or ETV where possible. Outcomes are poorer than for simple hydrocephalus, which is one more reason why prevention and early, effective treatment of neonatal meningitis matter.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Hydrocephalus care in Nigeria and much of sub-Saharan Africa is shaped by late presentation, the cost of devices, few neurosurgeons and imaging units, and the difficulty of lifelong follow-up. Good outcomes are achievable, but they depend on adapting principles rather than copying high-income protocols unchanged.`,
      subsections: [
        {
          title: `Prevention and early detection`,
          content: `- **Neural tube defect prevention** through periconceptional folic acid and food fortification.
- **Prevention and early treatment of neonatal sepsis and meningitis**, through clean delivery, cord care, prompt antibiotics for sick neonates, and immunisation against Haemophilus influenzae type b, pneumococcus and tuberculosis (BCG).
- **Measuring head circumference at every immunisation and well-baby visit** and plotting it on a chart, so that rapid head growth is detected while the cortical mantle is still thick. Community health workers and primary care nurses are central to this.
- **Prompt referral** of any infant whose head is crossing centile lines, whose fontanelle is tense, or who has sunsetting eyes.`,
        },
        {
          title: `Choosing treatment where resources are limited`,
          content: `- **Cost**: imported shunt systems are expensive and families often pay out of pocket. Low-cost shunts (for example the Chhabra shunt, manufactured in India) have been widely used in Africa and Asia with outcomes reported to be acceptable, and humanitarian programmes have supplied shunts to many centres.
- **ETV and ETV/CPC**: avoiding a permanent device is especially valuable where a blocked shunt might mean a long journey to reach a neurosurgeon. Training programmes for ETV/CPC in Africa have expanded access.
- **Imaging**: transfontanelle ultrasound can guide much of the management of infants; CT may be unavailable or unaffordable at short notice, and MRI more so.
- **Infection control**: shunt infection rates are often higher where theatre infrastructure is weak; standardised infection protocols, short operating times and antibiotic prophylaxis matter even more.
- **Nutrition and skin care**: malnourished infants with large heads develop pressure sores and wound breakdown over the shunt; nutrition, positioning and nursing care are part of surgical management.`,
        },
        {
          title: `Follow-up and family education`,
          content: `Every family of a shunted child should leave hospital knowing:

1. That the shunt is likely to need revision at some point.
2. The warning signs of failure: headache, vomiting, drowsiness, irritability, a tense fontanelle, increasing head size, sunsetting eyes, seizures and loss of previously acquired skills.
3. The signs of infection: fever, redness or swelling along the tubing, discharge from the wound and abdominal pain.
4. Where to go urgently, day or night, and that the child should be seen by a team that can manage shunts.
5. To keep a record (a "shunt card") with the type of shunt, valve setting and the date of the last operation, and the most recent scan.

Loss to follow-up is common. Telephone follow-up, community health workers and parent support groups (such as spina bifida and hydrocephalus associations) help keep children in care. Discuss expectations honestly: many children with treated hydrocephalus attend school and lead independent lives, but some have learning difficulties, epilepsy or visual impairment and need educational and rehabilitation support.`,
        },
      ],
    },
    {
      title: `Prognosis and Long-Term Outcome`,
      content: `Untreated progressive hydrocephalus in infancy carries a high mortality, and survivors are usually severely disabled. With treatment, prognosis depends mainly on the underlying cause, the age at onset, the thickness of the cortical mantle and the delay before treatment, the occurrence of complications (especially shunt infection, which is associated with worse intellectual outcome), and associated conditions such as epilepsy, myelomeningocele or tumour.

Children with aqueductal stenosis treated early often have normal or near-normal intelligence. Post-infectious hydrocephalus has the poorest outcomes, reflecting both the brain injury from the infection and the higher rate of treatment failure. Long-term studies show that many shunted children grow into adults who still need their shunt and still experience shunt failures, so transition of care from paediatric to adult neurosurgical services must be planned. Common long-term problems include learning difficulties (especially in non-verbal skills and attention), epilepsy, visual problems from previous papilloedema or optic atrophy, precocious puberty and psychological difficulties.

In idiopathic NPH, a well-selected group of patients improves after shunting, particularly in gait, but the benefit may wane over years as comorbid neurodegenerative and vascular disease progresses.`,
      subsections: [
        {
          title: `A summary management algorithm`,
          content: `1. Suspect hydrocephalus from the history and examination (enlarging head in infants, raised ICP in older patients, the triad in the elderly).
2. Resuscitate and drain CSF urgently if consciousness is falling (EVD, ventricular tap in infants).
3. Image: ultrasound in infants, CT for emergencies, MRI for definitive planning.
4. Determine the type (obstructive or communicating) and the cause; treat the cause where possible (tumour, colloid cyst, infection).
5. Decide whether intervention is needed (active versus arrested, benign external hydrocephalus, atrophy).
6. Choose the definitive procedure: ETV (or ETV/CPC) for suitable obstructive cases guided by the ETVSS; shunt for communicating hydrocephalus and failed or unsuitable ETV; programmable VP shunt for NPH.
7. Prevent infection meticulously at operation.
8. Educate the family and arrange lifelong follow-up with a baseline scan and a shunt record.
9. Treat failure as an emergency: suspect, image, compare and revise.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Hydrocephalus is an active distension of the ventricular system from impaired CSF flow or absorption (rarely overproduction); ventricular enlargement from brain atrophy is not hydrocephalus and does not respond to shunting.`,
    `CSF is produced mainly by the choroid plexus at about 0.35 mL per minute (around 500 mL per day); total adult volume is about 150 mL, so it turns over three to four times a day.`,
    `Obstructive hydrocephalus dilates the ventricles proximal to the block; communicating hydrocephalus dilates all four ventricles. Fourth ventricular outlet obstruction can mimic the communicating pattern on CT.`,
    `In infants the open sutures allow the head to expand: rapidly increasing head circumference, a tense fontanelle and the sunset sign are cardinal features, and papilloedema is uncommon.`,
    `In children and adults with closed sutures, hydrocephalus presents with raised ICP; a falling level of consciousness with a Cushing response is an emergency needing immediate CSF drainage.`,
    `On CT, dilated temporal horns, rounded frontal and third ventricles, effaced sulci, an Evans index above 0.3 and periventricular lucency point to active hydrocephalus rather than atrophy.`,
    `Lumbar puncture is contraindicated in obstructive hydrocephalus and in the presence of a mass lesion.`,
    `The VP shunt is the commonest definitive operation, but around 40% of paediatric shunts fail within a year and shunt dependence is lifelong.`,
    `ETV is best for obstructive hydrocephalus (aqueductal stenosis, tectal tumours) in children over one year and adults; the ETV Success Score (age + aetiology + previous shunt) predicts success.`,
    `ETV combined with choroid plexus cauterisation, developed in Africa, improves results over ETV alone in infants, especially with post-infectious and myelomeningocele-related hydrocephalus.`,
    `Shunt infection is usually caused by skin staphylococci acquired at operation, presents in the first months, and is treated by removing the shunt, external drainage and antibiotics, then reshunting when CSF is sterile.`,
    `Idiopathic NPH presents with gait disturbance (earliest and most responsive), subcortical cognitive decline and urinary urgency; selection uses imaging (DESH, narrow callosal angle) and tap testing, and treatment is a programmable VP shunt.`,
    `In West Africa, post-infectious and myelomeningocele-related hydrocephalus are major preventable causes; folic acid, neonatal sepsis care and routine head circumference measurement are the most powerful interventions.`,
  ],

  examTips: [
    `When describing a scan, always state which ventricles are dilated and which are not: this localises the obstruction and immediately tells the examiner you understand the CSF pathway.`,
    `Be ready to calculate the ETV Success Score from a vignette; know the age bands, that post-infectious scores 0 and aqueductal stenosis or tectal tumour scores 30, and that no previous shunt adds 10.`,
    `In the shunt failure station, follow a structured approach: resuscitate, examine the shunt track, CT compared with previous scans, shunt series radiographs, shunt tap by neurosurgery, urgent revision. Say that a normal scan does not exclude failure.`,
    `For NPH, state that gait disturbance appears first and responds best, that arm swing is preserved, and distinguish it from Parkinson disease and Alzheimer disease.`,
    `Know at least two landmark trials and their message: Drake 1998 (valve design does not change failure rates), BASICS 2019 (antibiotic catheters reduce infection), MOMS 2011 (fetal repair reduces shunting), and Warf (ETV/CPC in African infants).`,
    `In a fellowship viva, discuss practice in resource-limited settings: prevention, low-cost shunts, ETV/CPC, transfontanelle ultrasound and the dangers of loss to follow-up in shunt-dependent children.`,
  ],

  clinicalPearls: [
    `"The parent is usually right": a parent who says the child is behaving as before the last shunt failure is giving you the most sensitive test available.`,
    `A shunted child with vomiting and drowsiness has shunt failure until proven otherwise, even if a doctor has already diagnosed "gastroenteritis" or "malaria".`,
    `A normal-looking CT does not exclude shunt failure: stiff or slit ventricles may not enlarge, so always compare with the patient's previous scans and examine the patient.`,
    `Pumping the shunt reservoir is unreliable; do not let a reservoir that refills reassure you in a deteriorating patient.`,
    `Check the setting of a programmable valve after every MRI scan; strong magnets can change it.`,
    `An abdominal pseudocyst or a catheter emerging from the anus should be treated as a shunt infection until proven otherwise.`,
    `In an infant with a huge head, thin scalp and poor nutrition, plan the incisions so the hardware never lies beneath a wound, and protect pressure points: wound breakdown is the start of shunt infection.`,
    `In an elderly patient with a slowly worsening gait and large ventricles, look for the narrow callosal angle and tight high-convexity sulci; these imaging signs help separate NPH from atrophy.`,
  ],

  commonMistakes: [
    `Performing a lumbar puncture in a patient with obstructive hydrocephalus or a posterior fossa mass, risking tonsillar herniation.`,
    `Labelling ventricular enlargement from atrophy (ex vacuo) as hydrocephalus and referring for a shunt that cannot help.`,
    `Recording a single head circumference without plotting it on a chart, missing an infant who is steadily crossing centiles.`,
    `Attributing headache and vomiting in a shunted patient to a minor illness and sending the patient home without neurosurgical assessment.`,
    `Trying to treat a shunt infection with antibiotics alone while leaving the infected hardware in place.`,
    `Offering ETV alone to a neonate with post-infectious hydrocephalus without considering the very low predicted success rate.`,
    `Shunting a child with a posterior fossa tumour before resection without a strong indication, risking upward herniation and peritoneal seeding.`,
    `Discharging a shunted child without teaching the family the warning signs and without a clear route back for emergency review.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Winn HR, ed. Youmans and Winn Neurological Surgery. 8th ed. Philadelphia: Elsevier; 2022.`,
    `Greenberg MS. Handbook of Neurosurgery. 10th ed. New York: Thieme; 2023.`,
    `Dewan MC, Rattani A, Mekary R, et al. Global hydrocephalus epidemiology and incidence: systematic review and meta-analysis. J Neurosurg. 2019;130(4):1065–1079.`,
    `Kulkarni AV, Drake JM, Mallucci CL, et al. Endoscopic third ventriculostomy in the treatment of childhood hydrocephalus. J Pediatr. 2009;155(2):254–259.`,
    `Warf BC. Comparison of endoscopic third ventriculostomy alone and combined with choroid plexus cauterization in infants younger than 1 year of age: a prospective study in 550 African children. J Neurosurg. 2005;103(6 Suppl):475–481.`,
    `Drake JM, Kestle JR, Milner R, et al. Randomized trial of cerebrospinal fluid shunt valve design in pediatric hydrocephalus. Neurosurgery. 1998;43(2):294–303.`,
    `Mallucci CL, Jenkinson MD, Conroy EJ, et al. Antibiotic or silver versus standard ventriculoperitoneal shunts (BASICS): a multicentre, single-blinded, randomised trial and economic evaluation. Lancet. 2019;394(10208):1530–1539.`,
    `Adzick NS, Thom EA, Spong CY, et al. A randomized trial of prenatal versus postnatal repair of myelomeningocele. N Engl J Med. 2011;364(11):993–1004.`,
    `Tunkel AR, Hasbun R, Bhimraj A, et al. 2017 Infectious Diseases Society of America's clinical practice guidelines for healthcare-associated ventriculitis and meningitis. Clin Infect Dis. 2017;64(6):e34–e65.`,
    `Nakajima M, Yamada S, Miyajima M, et al. Guidelines for management of idiopathic normal pressure hydrocephalus (third edition): endorsed by the Japanese Society of Normal Pressure Hydrocephalus. Neurol Med Chir (Tokyo). 2021;61(2):63–97.`,
    `International PHVD Drug Trial Group. International randomised controlled trial of acetazolamide and furosemide in posthaemorrhagic ventricular dilatation in infancy. Lancet. 1998;352(9126):433–440.`,
    `Palur R, Rajshekhar V, Chandy MJ, Joseph T, Abraham J. Shunt surgery for hydrocephalus in tuberculous meningitis: a long-term follow-up study. J Neurosurg. 1991;74(1):64–69.`,
    `Thwaites GE, Nguyen DB, Nguyen HD, et al. Dexamethasone for the treatment of tuberculous meningitis in adolescents and adults. N Engl J Med. 2004;351(17):1741–1751.`,
    `Papile LA, Burstein J, Burstein R, Koffler H. Incidence and evolution of subependymal and intraventricular hemorrhage: a study of infants with birth weights less than 1,500 gm. J Pediatr. 1978;92(4):529–534.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 5-month-old boy is brought to the clinic because his head "looks big". His occipitofrontal circumference has crossed from the 50th to above the 98th centile over two months. The anterior fontanelle is tense with the baby upright and quiet, and the eyes are deviated downwards with sclera visible above the irises. Which investigation should be performed first?`,
      options: [
        `Lumbar puncture with measurement of opening pressure`,
        `Transfontanelle cranial ultrasound`,
        `Skull radiographs to assess suture separation`,
        `Electroencephalography`,
        `Karyotype and genetic testing for L1CAM mutation`,
      ],
      correctAnswer: 1,
      explanation: `This infant has active hydrocephalus: rapid crossing of centiles, a tense fontanelle and the sunset sign. With an open fontanelle, cranial ultrasound is quick, cheap, free of radiation and confirms ventricular dilatation at the bedside, guiding urgent referral and further imaging. Lumbar puncture is dangerous before obstruction has been excluded. Skull radiographs add little. EEG is irrelevant without seizures, and genetic testing may follow once aqueductal stenosis is confirmed in a boy, but it is not the first step.`,
    },
    {
      id: 'q2',
      question: `A 6-year-old girl presents with two weeks of morning headache and vomiting and now diplopia on looking to the left. CT shows dilated lateral and third ventricles with a normal-sized fourth ventricle and periventricular low density. Where is the obstruction most likely to be?`,
      options: [
        `Foramen of Monro on the left`,
        `Arachnoid granulations`,
        `Foramina of Luschka and Magendie`,
        `Cerebral aqueduct`,
        `Basal cisterns`,
      ],
      correctAnswer: 3,
      explanation: `Dilatation of the lateral and third ventricles with a normal fourth ventricle localises the block to the cerebral aqueduct, for example aqueductal stenosis or a tectal glioma. Unilateral Monro obstruction would dilate only one lateral ventricle and spare the third. Outlet obstruction at Luschka and Magendie would dilate the fourth ventricle as well. Obstruction at the basal cisterns or arachnoid granulations causes communicating hydrocephalus with all four ventricles enlarged. The left sixth nerve palsy is a false localising sign of raised pressure.`,
    },
    {
      id: 'q3',
      question: `A 3-year-old child has MRI-confirmed congenital aqueductal stenosis with progressive symptoms. He has never had a shunt. Using the ETV Success Score, what is his predicted chance of success with endoscopic third ventriculostomy alone?`,
      options: [
        `About 80%`,
        `About 60%`,
        `About 50%`,
        `About 40%`,
        `About 20%`,
      ],
      correctAnswer: 0,
      explanation: `The ETV Success Score adds points for age, aetiology and previous shunt. Age 1 to under 10 years scores 40, aqueductal stenosis scores 30, and no previous shunt scores 10, for a total of 80, which corresponds to roughly an 80% chance of success at six months. The lower options would apply to younger infants, to post-haemorrhagic or post-infectious aetiologies, or to a child with a previous shunt. This child is an excellent ETV candidate and may avoid a lifelong implant.`,
    },
    {
      id: 'q4',
      question: `A 3-week-old neonate developed hydrocephalus after a period of neonatal sepsis with meningitis. MRI shows dilatation of all four ventricles with thickened basal cisterns. CSF is now sterile. Endoscopic equipment for choroid plexus cauterisation is not available in the unit. Which is the most appropriate definitive treatment?`,
      options: [
        `Endoscopic third ventriculostomy alone`,
        `Lumboperitoneal shunt`,
        `Ventriculoperitoneal shunt`,
        `Long-term oral acetazolamide and furosemide`,
        `Repeated lumbar punctures until the head stops growing`,
      ],
      correctAnswer: 2,
      explanation: `This is post-infectious communicating hydrocephalus in a neonate. The ETV Success Score is 0 + 0 + 10, about 10%, so ETV alone is very likely to fail, and CPC is not available. A VP shunt, once CSF is sterile, is the appropriate definitive treatment. Lumboperitoneal shunts are unsuitable in infants and difficult to manage. Drug therapy only modestly reduces production and is not definitive. Serial lumbar punctures temporise, at best, and do not treat progressive post-infectious hydrocephalus.`,
    },
    {
      id: 'q5',
      question: `A 9-year-old boy with a ventriculoperitoneal shunt inserted in infancy presents with 24 hours of headache, vomiting and drowsiness. His mother says he was like this when the shunt last blocked. His GCS is 13, and CT shows ventricles of the same size as on his last scan two years ago, when he was well. What is the most appropriate interpretation and action?`,
      options: [
        `Shunt failure is excluded; treat as viral gastroenteritis`,
        `Arrange elective MRI in two weeks`,
        `Perform a lumbar puncture to exclude meningitis`,
        `Start oral acetazolamide and review in clinic`,
        `Shunt failure remains likely; obtain shunt series radiographs and urgent neurosurgical review`,
      ],
      correctAnswer: 4,
      explanation: `Some shunted children, particularly those with stiff or slit ventricles, develop raised pressure from shunt failure without ventricular enlargement. The history, parental recognition of a previous failure pattern and reduced consciousness make shunt failure likely despite an unchanged scan. Shunt radiographs, a shunt tap and urgent neurosurgical assessment are needed. Diagnosing gastroenteritis is a classic fatal error. Delayed MRI and oral drugs are unsafe. Lumbar puncture is not the way to investigate a shunted patient with suspected raised pressure.`,
    },
    {
      id: 'q6',
      question: `A 14-month-old girl had a VP shunt inserted six weeks ago. She now has fever, irritability and redness along the shunt tubing in the neck. A shunt tap shows raised CSF white cells and Gram-positive cocci in clusters. What is the most appropriate management?`,
      options: [
        `Remove the shunt, insert an external ventricular drain and give intravenous antibiotics, then reshunt when CSF is sterile`,
        `Intravenous antibiotics alone with the shunt left in place`,
        `Oral antibiotics and review in one week`,
        `Immediate replacement with a new shunt in the same operation without external drainage`,
        `Endoscopic third ventriculostomy and leave the infected shunt in situ`,
      ],
      correctAnswer: 0,
      explanation: `An early shunt infection with Gram-positive cocci in clusters is most likely staphylococcal, acquired at surgery. The standard approach is to remove the infected hardware, control hydrocephalus with an EVD, give culture-directed intravenous antibiotics and reshunt once CSF cultures are negative. Antibiotics alone with the hardware left in place usually fail because the organisms live in biofilm. Oral antibiotics are inadequate. Immediate one-stage replacement into infected CSF risks reinfection, and ETV with retained infected hardware does not treat the infection.`,
    },
    {
      id: 'q7',
      question: `A 72-year-old retired teacher has a one-year history of a slow, broad-based, shuffling gait with difficulty turning, urinary urgency and slowed thinking. Arm swing is preserved and there is no tremor. MRI shows enlarged ventricles with an Evans index of 0.36, enlarged sylvian fissures and tight high-convexity sulci. What is the most appropriate next step?`,
      options: [
        `Start levodopa and review in three months`,
        `Start a cholinesterase inhibitor for Alzheimer disease`,
        `CSF tap test with objective gait assessment before and after drainage`,
        `Endoscopic third ventriculostomy`,
        `Reassure the family that this is normal ageing`,
      ],
      correctAnswer: 2,
      explanation: `The clinical triad with the DESH imaging pattern strongly suggests idiopathic normal pressure hydrocephalus. A tap test, removing 30 to 50 mL of CSF and measuring gait objectively before and after, supports selection for a shunt. Levodopa is for Parkinson disease, which is less likely with preserved arm swing and no tremor. Cholinesterase inhibitors treat Alzheimer disease, which presents with early amnesia rather than gait failure. ETV has a limited role in idiopathic NPH, and dismissing this as ageing misses a treatable condition.`,
    },
    {
      id: 'q8',
      question: `A 40-year-old woman collapses at home after a sudden severe headache. On arrival her GCS is 9, and CT shows a small round hyperdense lesion at the anterior roof of the third ventricle with dilatation of both lateral ventricles and a normal third and fourth ventricle. What is the most likely diagnosis?`,
      options: [
        `Pineal germinoma`,
        `Aqueductal stenosis`,
        `Medulloblastoma`,
        `Choroid plexus papilloma`,
        `Colloid cyst of the third ventricle`,
      ],
      correctAnswer: 4,
      explanation: `A colloid cyst sits in the anterior third ventricle at the foramina of Monro, often appearing hyperdense on CT, and obstructs both foramina so that only the lateral ventricles dilate. It is notorious for sudden deterioration and death. A pineal germinoma obstructs the aqueduct and dilates the third ventricle too. Aqueductal stenosis also dilates the third ventricle. Medulloblastoma is a posterior fossa tumour, usually of children, that compresses the fourth ventricle and dilates the third and lateral ventricles. Choroid plexus papilloma causes overproduction with generalised ventricular enlargement.`,
    },
    {
      id: 'q9',
      question: `A 34-year-old man is brought in with a GCS falling from 14 to 8 over three hours. CT shows a large cerebellar haemorrhage compressing the fourth ventricle, with acute dilatation of the lateral and third ventricles and periventricular lucency. Which procedure should be avoided?`,
      options: [
        `Endotracheal intubation`,
        `Lumbar puncture to relieve the pressure`,
        `External ventricular drainage`,
        `Urgent suboccipital decompression`,
        `Elevation of the head of the bed to about 30 degrees`,
      ],
      correctAnswer: 1,
      explanation: `This is acute obstructive hydrocephalus from a posterior fossa mass. Lumbar puncture creates a pressure gradient across the foramen magnum and can precipitate tonsillar herniation and death, so it must be avoided. Intubation is needed to protect the airway at a GCS of 8, and external ventricular drainage relieves the hydrocephalus, and suboccipital decompression with evacuation is often indicated for large cerebellar haematomas with neurological decline. Head elevation helps venous drainage and is part of standard care.`,
    },
    {
      id: 'q10',
      question: `A 4-year-old girl with a VP shunt presents with abdominal distension and intermittent headache. Ultrasound shows a loculated fluid collection around the tip of the peritoneal catheter. What is the most important associated problem to exclude?`,
      options: [
        `Inguinal hernia`,
        `Intussusception`,
        `Ovarian cyst`,
        `Low-grade shunt infection`,
        `Acute appendicitis`,
      ],
      correctAnswer: 3,
      explanation: `An abdominal pseudocyst is a loculated collection of CSF around the distal catheter, causing distension and distal shunt failure. It is frequently associated with low-grade shunt infection, which must be excluded by CSF sampling from the shunt before the catheter is simply repositioned; otherwise the problem recurs. Inguinal hernias occur in shunted infants but do not explain a loculated collection. Intussusception and appendicitis are not typical causes of pericatheter collections, and an ovarian cyst would be unusual at this age.`,
    },
    {
      id: 'q11',
      question: `A 7-month-old infant with severe hydrocephalus has an extremely large head and a very thin, shiny scalp. Transillumination of the skull with a torch in a darkened room lights up almost the entire cranium. Imaging shows absent cerebral hemispheres except for basal ganglia and posterior fossa structures, with no rim of cortex. What is the most likely diagnosis?`,
      options: [
        `Benign external hydrocephalus`,
        `Dandy–Walker malformation`,
        `Hydranencephaly`,
        `Colpocephaly`,
        `Communicating hydrocephalus with a thin cortical mantle`,
      ],
      correctAnswer: 2,
      explanation: `In hydranencephaly the cerebral hemispheres are replaced by fluid, usually after bilateral carotid territory infarction in utero, and no cortical rim is seen, while the thalami, basal ganglia and posterior fossa are preserved. Severe hydrocephalus also transilluminates, but a thin rim of compressed cortex is present and treatment can allow it to re-expand. Benign external hydrocephalus has normal brain. Dandy–Walker malformation is a posterior fossa cyst with vermian hypoplasia, and colpocephaly is occipital horn enlargement with callosal agenesis.`,
    },
    {
      id: 'q12',
      question: `A newborn has an open lumbosacral myelomeningocele. The head circumference is on the 75th centile and the fontanelle is soft. Cranial ultrasound shows mild ventriculomegaly. What is the most appropriate plan?`,
      options: [
        `Close the back within 24 to 72 hours and monitor head size, fontanelle and ultrasound closely for progressive hydrocephalus`,
        `Insert a VP shunt immediately and close the back once the shunt has settled`,
        `Delay closure of the back until hydrocephalus has been excluded at three months`,
        `Perform an ETV before closing the back`,
        `Start acetazolamide to prevent hydrocephalus after closure`,
      ],
      correctAnswer: 0,
      explanation: `The open defect needs early closure to prevent infection. Most such infants will develop hydrocephalus, often after closure removes the CSF leak, so careful surveillance follows and CSF diversion is offered when hydrocephalus is progressive. Immediate shunting is reserved for severe hydrocephalus at birth and is not indicated with a soft fontanelle and mild ventriculomegaly. Delaying closure risks meningitis. ETV before closure is not standard, and acetazolamide does not prevent hydrocephalus.`,
    },
    {
      id: 'q13',
      question: `An 11-year-old girl with a VP shunt has episodes of severe headache lasting minutes to hours, sometimes relieved by lying down. CT taken during a symptom-free period shows very small slit-like ventricles. Shunt radiographs are normal. Which condition best explains this picture?`,
      options: [
        `Arrested hydrocephalus with no shunt dependence`,
        `Idiopathic intracranial hypertension unrelated to the shunt`,
        `Migraine, as the scan shows the shunt is working well`,
        `Shunt disconnection at the neck`,
        `Slit ventricle syndrome`,
      ],
      correctAnswer: 4,
      explanation: `Slit ventricle syndrome occurs in shunted children with long-term overdrainage: small stiff ventricles collapse around the catheter and block it intermittently, producing episodes of raised pressure without ventricular enlargement, sometimes alternating with low-pressure postural symptoms. Calling it migraine because ventricles are small is a dangerous mistake. Disconnection would be visible on radiographs. Arrested hydrocephalus would not cause recurrent episodes. Idiopathic intracranial hypertension can occur, but the context of a shunt and slit ventricles points to this syndrome.`,
    },
    {
      id: 'q14',
      question: `A preterm infant born at 27 weeks has grade III intraventricular haemorrhage. Over three weeks the ventricles enlarge progressively on serial ultrasound and the head circumference crosses centiles. The baby weighs 1.1 kg and the CSF is heavily blood stained with a high protein. What is the most appropriate next step?`,
      options: [
        `Insert a ventriculoperitoneal shunt now`,
        `Insert a ventricular access device or ventriculosubgaleal shunt as a temporising measure`,
        `Start acetazolamide and furosemide`,
        `Endoscopic third ventriculostomy`,
        `Continue observation until the ventricles stop growing`,
      ],
      correctAnswer: 1,
      explanation: `Progressive post-haemorrhagic ventricular dilatation needs CSF drainage, but in a 1.1 kg infant with bloody, protein-rich CSF a permanent shunt is likely to block and has higher infection and skin complications. A ventricular access device with serial taps, or a ventriculosubgaleal shunt, bridges the infant until weight and CSF quality allow a permanent solution. Acetazolamide with furosemide was associated with worse outcomes in the International PHVD Drug Trial. ETV performs poorly in post-haemorrhagic hydrocephalus at this age, and further observation risks brain injury.`,
    },
    {
      id: 'q15',
      question: `A 6-year-old boy with a VP shunt presents with a soft swelling along the shunt tubing over the clavicle that enlarges when he sits up, together with headache and vomiting. What is the most likely mechanical problem?`,
      options: [
        `Proximal catheter obstruction by choroid plexus`,
        `Overdrainage due to siphoning`,
        `Valve set too low`,
        `Fracture or disconnection of the distal tubing`,
        `Ventricular catheter migrating into the brain parenchyma`,
      ],
      correctAnswer: 3,
      explanation: `CSF collecting along the shunt track indicates that CSF is leaving the system at a break or disconnection and not reaching the peritoneum, so pressure rises. Tubing over the neck and clavicle is especially prone to tethering, calcification and fracture as children grow. Proximal obstruction stops CSF entering the shunt, so no fluid collects along the track. Overdrainage and a low valve setting produce low-pressure symptoms rather than a track collection, and parenchymal migration would not cause fluid along the tubing.`,
    },
    {
      id: 'q16',
      question: `During endoscopic third ventriculostomy, the surgeon has passed through the foramen of Monro and is inspecting the floor of the third ventricle. Which site is correct for the stoma?`,
      options: [
        `Through the mammillary bodies`,
        `Behind the mammillary bodies, in the posterior perforated substance`,
        `Through the optic recess in front of the infundibulum`,
        `Through the lamina terminalis above the optic chiasm`,
        `In the midline of the tuber cinereum, in front of the mammillary bodies and behind the infundibular recess`,
      ],
      correctAnswer: 4,
      explanation: `The safe site lies in the midline of the thin tuber cinereum between the infundibular recess and the mammillary bodies, in front of the basilar artery tip, giving access to the prepontine cistern. Perforating through or behind the mammillary bodies risks the basilar artery, its perforators and the hypothalamus. The optic recess threatens the chiasm. Lamina terminalis fenestration is a separate procedure usually performed during open surgery, not the standard endoscopic stoma.`,
    },
    {
      id: 'q17',
      question: `A 25-year-old woman with a VP shunt for aqueductal stenosis is 34 weeks pregnant. She has headache, vomiting and blurred vision. Blood pressure is 128/78 mmHg and urine shows no protein. Which statement best guides management?`,
      options: [
        `Shunt failure must be excluded with neurological assessment and imaging, which should not be withheld because of pregnancy`,
        `These symptoms are typical of pregnancy and need only reassurance`,
        `Caesarean section is mandatory because she has a shunt`,
        `MRI is absolutely contraindicated at this stage of pregnancy`,
        `The shunt should be tied off until after delivery`,
      ],
      correctAnswer: 0,
      explanation: `In a pregnant woman with a shunt, headache, vomiting and visual disturbance can be shunt failure, which overlaps with pre-eclampsia. With normal blood pressure and no proteinuria, shunt failure is the leading concern and needs neurological assessment and imaging; MRI is preferred and is not contraindicated. Reassurance alone is dangerous. A shunt is not an indication for caesarean section, as vaginal delivery is usually appropriate. Tying off the shunt would precipitate raised intracranial pressure in a shunt-dependent patient.`,
    },
    {
      id: 'q18',
      question: `A 78-year-old man with a programmable VP shunt inserted three months ago for normal pressure hydrocephalus has improved walking but now has a mild new headache. He takes aspirin. CT shows bilateral thin subdural collections without mass effect. Which is the most appropriate first step?`,
      options: [
        `Remove the shunt`,
        `Urgent bilateral burr hole drainage`,
        `Lower the valve opening pressure to improve gait further`,
        `Raise the valve opening pressure and monitor with repeat imaging`,
        `Convert to a lumboperitoneal shunt`,
      ],
      correctAnswer: 3,
      explanation: `Subdural collections are a recognised complication of overdrainage in elderly shunted patients. Small collections without mass effect in a stable patient are managed by raising the opening pressure of the programmable valve and repeating imaging, with review of antiplatelet therapy. Removing the shunt would lose the benefit to his gait. Burr hole drainage is for large or symptomatic collections with mass effect. Lowering the opening pressure would worsen overdrainage, and a lumboperitoneal shunt also overdrains.`,
    },
    {
      id: 'q19',
      question: `A 2-year-old child had a VP shunt inserted 18 months ago. The mother brings him because a white tube is protruding from his anus. He is febrile and irritable. What is the most appropriate management?`,
      options: [
        `Push the tube back into the anus and observe`,
        `Remove the whole shunt, place an external ventricular drain, and treat for ventriculitis before reshunting`,
        `Cut the protruding tube flush with the anus and leave the rest in place`,
        `Give oral antibiotics and review in one week`,
        `Perform a laparotomy to repair the bowel and leave the shunt in place`,
      ],
      correctAnswer: 1,
      explanation: `Bowel perforation by the distal catheter with transanal protrusion exposes the shunt and CSF to enteric organisms; fever and irritability suggest ventriculitis. The shunt must be removed (the distal end through the anus after disconnecting in the neck or abdomen), hydrocephalus controlled with an EVD, CSF sampled and Gram-negative organisms treated before a new shunt is placed. Pushing back or cutting the tube leaves infected hardware. Oral antibiotics are inadequate, and laparotomy is rarely needed because the bowel usually seals.`,
    },
    {
      id: 'q20',
      question: `An 8-month-old infant has a large head that has grown along the 98th centile since birth, parallel to the centile lines. Development is normal and the fontanelle is soft. The father also has a large head. Ultrasound shows widened frontal subarachnoid spaces and normal-sized ventricles. What is the most appropriate management?`,
      options: [
        `Ventriculoperitoneal shunt`,
        `Endoscopic third ventriculostomy`,
        `Reassurance with continued head circumference and developmental monitoring`,
        `Subdural tap`,
        `Acetazolamide for six months`,
      ],
      correctAnswer: 2,
      explanation: `This is benign enlargement of the subarachnoid spaces, often familial: a large head growing parallel to the centiles, normal development, a soft fontanelle and widened frontal subarachnoid spaces with normal ventricles. It resolves spontaneously by about two years of age, so reassurance and monitoring are appropriate. A shunt or ETV is unnecessary and would expose the child to lifelong risk. A subdural tap is for symptomatic subdural collections, and acetazolamide has no role.`,
    },
    {
      id: 'q21',
      question: `Which of the following best explains why the ventricles of a 6-month-old infant can become massively enlarged before signs such as papilloedema or reduced consciousness appear?`,
      options: [
        `CSF production in infants is much lower than in adults`,
        `Infants absorb CSF mainly through cervical lymphatics`,
        `Open sutures and fontanelles allow the skull to expand, buffering the rise in intracranial pressure`,
        `The choroid plexus of infants switches off when pressure rises`,
        `The infant brain does not respond to raised pressure`,
      ],
      correctAnswer: 2,
      explanation: `Before the sutures fuse, the skull can expand as CSF accumulates. This buffers intracranial pressure, so papilloedema and reduced consciousness are late, and head enlargement is the dominant sign, permitting massive ventricular dilatation and thinning of the cortex. Infant CSF production is not dramatically lower per unit brain weight. Lymphatic drainage exists but does not explain the presentation. Choroid plexus production is largely independent of pressure until it is very high, and the infant brain is injured by raised pressure.`,
    },
    {
      id: 'q22',
      question: `A 9-month-old Nigerian infant has post-infectious hydrocephalus with aqueductal obstruction on MRI and an open prepontine cistern. The family lives eight hours from the nearest neurosurgical centre. A surgeon trained in flexible endoscopy is available. Which procedure offers the best chance of avoiding a lifelong implant with acceptable success?`,
      options: [
        `Ventriculoperitoneal shunt with a programmable valve`,
        `Lumboperitoneal shunt`,
        `Ventriculoatrial shunt`,
        `ETV alone`,
        `Endoscopic third ventriculostomy combined with choroid plexus cauterisation`,
      ],
      correctAnswer: 4,
      explanation: `In infants under one year, particularly with post-infectious hydrocephalus, ETV alone has a low predicted success. Warf showed in African infants that adding bilateral choroid plexus cauterisation improves success over ETV alone. It avoids a shunt, which matters when follow-up and access to emergency revision are difficult. Any shunt, programmable or not, creates lifelong dependence and failure risk. A lumboperitoneal shunt is unsuitable for obstructive hydrocephalus and for infants, and a VA shunt needs revision with growth.`,
    },
    {
      id: 'q23',
      question: `A 45-year-old man with a ventriculoatrial shunt presents with low-grade fever for two months, haematuria, proteinuria, hypertension and low serum complement. What is the most likely diagnosis?`,
      options: [
        `Shunt nephritis due to chronic VA shunt infection`,
        `Acute post-streptococcal glomerulonephritis unrelated to the shunt`,
        `IgA nephropathy`,
        `Overdrainage syndrome`,
        `Pulmonary embolism from the distal catheter`,
      ],
      correctAnswer: 0,
      explanation: `Shunt nephritis is an immune complex glomerulonephritis caused by chronic low-grade infection of a ventriculoatrial shunt, typically with coagulase-negative staphylococci, presenting with fever, haematuria, proteinuria, hypertension and low complement. Treatment is removal of the infected shunt with antibiotics, after which the nephritis usually resolves. Post-streptococcal nephritis follows throat or skin infection and is less likely with a VA shunt. IgA nephropathy does not cause fever or low complement. Overdrainage and pulmonary embolism do not explain the renal findings.`,
    },
    {
      id: 'q24',
      question: `In the randomised BASICS trial of ventriculoperitoneal shunts, which finding is correct?`,
      options: [
        `Silver-impregnated catheters reduced infection more than antibiotic-impregnated catheters`,
        `Antibiotic-impregnated catheters reduced shunt infection compared with standard catheters`,
        `Programmable valves reduced shunt failure compared with fixed-pressure valves`,
        `Endoscopic third ventriculostomy was superior to shunting in infants`,
        `No type of catheter reduced infection`,
      ],
      correctAnswer: 1,
      explanation: `BASICS (Mallucci and colleagues, 2019) randomised patients to standard, antibiotic-impregnated (rifampicin and clindamycin) or silver-impregnated catheters. Antibiotic catheters reduced shunt infection, roughly 2% compared with 6% with standard catheters, whereas silver catheters did not, and antibiotic catheters were cost-saving. The trial did not compare valve types; that was the earlier Drake trial, which found no difference in failure. It did not compare ETV with shunting, and the claim that no catheter reduced infection is contradicted by the results.`,
    },
    {
      id: 'q25',
      question: `A 58-year-old woman is referred with "hydrocephalus" seen on CT after a mild head injury. She is cognitively normal, walks normally and has no headache. CT shows ventricles enlarged in proportion to widened sulci and sylvian fissures, with no periventricular lucency and normal temporal horns for age. A CT from five years ago looks identical. What is the most appropriate management?`,
      options: [
        `Ventriculoperitoneal shunt`,
        `CSF tap test`,
        `Endoscopic third ventriculostomy`,
        `No CSF diversion; explain that this pattern reflects atrophy and arrange routine follow-up`,
        `External ventricular drain for ICP monitoring`,
      ],
      correctAnswer: 3,
      explanation: `Ventricles enlarged in proportion to widened sulci, without periventricular lucency or disproportionate temporal horn dilatation, unchanged over five years in an asymptomatic patient, indicate atrophy (hydrocephalus ex vacuo) or a stable variant rather than active hydrocephalus. No intervention is indicated. A shunt or ETV would expose her to complications without benefit. A tap test is used when the clinical syndrome of NPH is present, which it is not, and invasive ICP monitoring is unjustified.`,
    },
  ],
};

export default article;
