import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Hydrocephalus and Congenital Neurological Anomalies`,

  overview: `Hydrocephalus is one of the commonest conditions treated by paediatric neurosurgeons anywhere in the world, and in sub-Saharan Africa it is among the commonest reasons a child is referred to a surgical unit at all. The child with an enlarging head, the newborn with an open lesion on the back, the toddler with a shunt who is now vomiting and drowsy, and the elderly man whose walking, memory and bladder have failed together are all patients a general surgeon, paediatrician or house officer in a Nigerian teaching hospital will meet, often before a neurosurgeon is available.

This lecture covers hydrocephalus in all age groups and the congenital anomalies of the central nervous system that so often accompany it: the neural tube defects (myelomeningocele, meningocele, encephalocele, anencephaly and the closed or occult dysraphisms), the Chiari malformations, the Dandy–Walker complex, aqueductal stenosis and arachnoid cysts. The two subjects belong together because the commonest cause of congenital hydrocephalus in many series is a neural tube defect with its associated Chiari II malformation, and because the same family will need the neurosurgeon, the plastic surgeon, the urologist, the orthopaedic surgeon, the paediatrician and the physiotherapist for the rest of the child's life.

Several themes run through the lecture:

- **Hydrocephalus is a disorder of CSF flow and absorption, not simply big ventricles.** Ventricles can be large without raised pressure (atrophy, ex vacuo change) and pressure can be dangerously high with small ventricles (slit ventricles in a shunt-dependent child).
- **Acute obstructive hydrocephalus kills quickly.** A drowsy child with a blocked shunt or a posterior fossa tumour can cone within hours; recognising raised intracranial pressure and arranging urgent CSF diversion is a life-saving skill.
- **The cause decides the operation.** Obstructive hydrocephalus from aqueductal stenosis in an older child does well with endoscopic third ventriculostomy (ETV); post-infectious hydrocephalus in a young infant usually does not, unless ETV is combined with choroid plexus cauterisation.
- **A shunt is a lifelong commitment.** About 40% of paediatric shunts fail within the first year and about half within two years; every shunted child needs a family that knows the warning signs and a hospital that will see them at any hour.
- **Most neural tube defects are preventable.** Periconceptional folic acid and food fortification reduce the incidence substantially, and this is the single most effective intervention available.

The aim is that by the end of this lecture a final-year student can examine and present a child with hydrocephalus or spina bifida, a house officer can recognise and act on shunt failure, and a junior resident can discuss classification, investigation, operative options and complications at membership-examination standard.`,

  learningObjectives: [
    `Describe the production, circulation and absorption of cerebrospinal fluid and explain how disturbance of each step causes hydrocephalus.`,
    `Classify hydrocephalus by mechanism, timing and aetiology, and list the commonest causes in neonates, infants, older children and adults, with emphasis on the post-infectious hydrocephalus that dominates African practice.`,
    `Recognise the clinical features of hydrocephalus and raised intracranial pressure at different ages, including the classical triad of normal pressure hydrocephalus in the elderly.`,
    `Select and interpret appropriate investigations (head circumference charts, cranial ultrasound, CT, MRI, shunt series and CSF analysis).`,
    `Outline the emergency, temporising and definitive management of hydrocephalus, comparing ventriculoperitoneal shunting with endoscopic third ventriculostomy with or without choroid plexus cauterisation, and use the ETV Success Score.`,
    `Diagnose and manage shunt complications, especially obstruction, infection, overdrainage and abdominal complications.`,
    `Explain the embryology and classification of neural tube defects and describe the immediate and long-term multidisciplinary management of a newborn with myelomeningocele, including the Chiari II malformation.`,
    `Describe the principles of primary prevention of neural tube defects with folic acid, including standard and high-risk doses.`,
    `Discuss encephalocele, Dandy–Walker malformation, Chiari I malformation, arachnoid cysts and occult spinal dysraphism at the level expected of a junior resident.`,
  ],

  sections: [
    {
      title: `Definitions and Key Concepts`,
      content: `**Hydrocephalus** is an active distension of the ventricular system of the brain resulting from inadequate passage of cerebrospinal fluid (CSF) from its point of production within the ventricles to its point of absorption into the systemic circulation. The word "active" matters: the ventricles are enlarged because CSF is accumulating under pressure (or, in normal pressure hydrocephalus, under intermittently raised pressure with altered compliance), not because brain tissue has been lost.

Several related terms must be kept distinct, because the examiner will test whether you can separate them.`,
      subsections: [
        {
          title: `Terms that are often confused`,
          content: `| Term | Meaning | Is CSF diversion indicated? |
| --- | --- | --- |
| Hydrocephalus | Ventricular enlargement from impaired CSF flow or absorption, usually with raised ICP | Usually yes |
| Ventriculomegaly | Descriptive term for large ventricles on imaging, cause unspecified | Depends on cause |
| Hydrocephalus ex vacuo | Passive ventricular enlargement from loss of brain tissue (atrophy, infarction, after severe injury) | No |
| Macrocephaly | Head circumference above the 97th centile or more than 2 standard deviations above the mean | Only if due to hydrocephalus |
| Megalencephaly | Large brain parenchyma (genetic, metabolic) | No |
| Benign enlargement of subarachnoid spaces | Prominent extra-axial CSF in a well infant with a large head, normal development | No, observe |
| Hydranencephaly | Cerebral hemispheres replaced by CSF-filled sacs, usually after bilateral carotid territory infarction in utero; thalami and brainstem preserved | Shunt only for head control |
| Arrested hydrocephalus | Ventriculomegaly that has stopped progressing, with stable head growth and normal development | No, but monitor |`,
        },
        {
          title: `Raised ICP and the Monro–Kellie doctrine`,
          content: `The adult skull is a rigid box containing brain (about 80% of the volume), blood (about 10%) and CSF (about 10%). The **Monro–Kellie doctrine** states that because the total volume is fixed, an increase in one component must be matched by a decrease in another, or intracranial pressure (ICP) rises. CSF displacement into the spinal theca and compression of venous blood are the first buffers; once they are exhausted the pressure–volume curve becomes steep and small further increases in volume cause large rises in pressure.

Normal ICP in a supine adult is about 5–15 mmHg; values are lower in infants. Cerebral perfusion pressure (CPP) equals mean arterial pressure minus ICP, so rising ICP threatens cerebral perfusion and eventually causes herniation.

In the infant the sutures are open and the fontanelles are soft, so the skull expands. This explains why infants present with a large head and a bulging fontanelle rather than the dramatic headache and vomiting of the older child, and why the infant can tolerate a huge degree of ventriculomegaly before decompensating. It does not mean that infant hydrocephalus is harmless: progressive thinning of the cortical mantle, stretching of periventricular white matter and visual pathway damage proceed silently.`,
        },
      ],
    },
    {
      title: `Epidemiology`,
      content: `Hydrocephalus is common worldwide but its burden falls most heavily on low- and middle-income countries. A systematic review and meta-analysis by Dewan and colleagues (Journal of Neurosurgery, 2019) estimated that roughly 400,000 new cases of paediatric hydrocephalus occur globally every year, with the highest incidence in Africa and Latin America and the lowest in the United States and Canada. The incidence of congenital hydrocephalus in high-income countries is commonly quoted at about 1 per 1,000 births or slightly less.

The causes differ sharply between settings:

- **High-income countries:** post-haemorrhagic hydrocephalus of prematurity, congenital malformations, tumours and the shunt-dependent adult population dominate; neural tube defects have fallen with folate fortification and antenatal screening.
- **Sub-Saharan Africa:** post-infectious hydrocephalus is the single largest cause in many series. Work from Uganda by Warf and colleagues found that around 60% of infant hydrocephalus followed neonatal sepsis or meningitis, often with no clear history of meningitis at all. Neural tube defects, especially myelomeningocele, are the next large group, and late presentation with very large heads is common.

In Nigeria, hospital-based series from teaching hospitals across the country consistently list hydrocephalus and neural tube defects among the commonest paediatric neurosurgical admissions, and myelomeningocele is the commonest neural tube defect seen. Population-based incidence data are limited, so be cautious about quoting precise national figures in an examination; it is safer to say that the burden is high, that presentation is often late, and that many children never reach a neurosurgeon.`,
      subsections: [
        {
          title: `Risk factors`,
          content: `- **Neonatal infection:** neonatal sepsis and bacterial meningitis, including Gram-negative organisms and, in some series, Paenibacillus species identified in post-infectious hydrocephalus in East Africa.
- **Prematurity:** germinal matrix and intraventricular haemorrhage in infants born before about 32 weeks, particularly those under 1,500 g.
- **Maternal folate deficiency:** the major modifiable risk factor for neural tube defects, together with maternal diabetes, obesity, hyperthermia in early pregnancy and anti-epileptic drugs (valproate, carbamazepine).
- **Genetic factors:** X-linked hydrocephalus from L1CAM mutations (hydrocephalus with stenosis of the aqueduct, adducted thumbs and intellectual disability); chromosomal anomalies (trisomies 13 and 18); previous affected sibling.
- **Congenital infections:** toxoplasmosis, cytomegalovirus, rubella and Zika virus can cause aqueductal obstruction, periventricular calcification and microcephaly or hydrocephalus.
- **Tuberculous meningitis:** a major cause of communicating hydrocephalus in children and young adults in endemic areas.
- **Tumours and haemorrhage in older patients:** posterior fossa tumours in children; subarachnoid haemorrhage, tumours and head injury in adults.`,
        },
      ],
    },
    {
      title: `CSF Physiology and Ventricular Anatomy`,
      content: `An understanding of where CSF is made, how it travels and where it leaves is the key to the whole subject. Every type of hydrocephalus can be explained by a block or failure at one point in this pathway.`,
      subsections: [
        {
          title: `Production`,
          content: `- About 70–80% of CSF is secreted by the **choroid plexus** in the lateral, third and fourth ventricles; the remainder comes from the ependyma and brain interstitial fluid.
- The secretion rate is about 0.3–0.4 mL per minute, or roughly 450–500 mL per day in an adult.
- Total CSF volume in the adult is about 125–150 mL, of which only about 25 mL lies within the ventricles. The whole volume is therefore turned over three to four times a day.
- Secretion is an active process driven by sodium–potassium ATPase and carbonic anhydrase in the choroid epithelium. This is why acetazolamide (a carbonic anhydrase inhibitor) and furosemide reduce production, but neither is an effective long-term treatment for hydrocephalus.
- Production is relatively constant and continues even when ICP is high, which is why an obstruction produces progressive ventricular dilatation.`,
        },
        {
          title: `Circulation`,
          content: `CSF flows in a fixed sequence:

1. Lateral ventricles (one in each hemisphere).
2. Through the paired **interventricular foramina of Monro** into the midline third ventricle.
3. Through the narrow **cerebral aqueduct of Sylvius** in the midbrain into the fourth ventricle. The aqueduct is the narrowest point of the system and the commonest site of congenital obstruction.
4. Out of the fourth ventricle through the median **foramen of Magendie** and the two lateral **foramina of Luschka** into the cisterna magna and basal cisterns.
5. Around the brainstem, over the convexities and down around the spinal cord in the subarachnoid space.

Flow is helped by arterial pulsations, respiration and ciliary action of the ependyma.`,
        },
        {
          title: `Absorption`,
          content: `- The classical route is through the **arachnoid villi and granulations** projecting into the dural venous sinuses, particularly the superior sagittal sinus. Absorption is passive and pressure-dependent: it begins when CSF pressure exceeds venous sinus pressure by a few mmHg.
- Absorption along cranial and spinal nerve sheaths into lymphatics, and through the recently described meningeal lymphatic and "glymphatic" pathways, is increasingly recognised, especially in infants, whose arachnoid granulations are immature.
- Anything that scars the subarachnoid space or the granulations (meningitis, blood, tuberculous exudate) or raises venous sinus pressure (venous sinus thrombosis, achondroplasia with jugular foramen stenosis) impairs absorption and causes communicating hydrocephalus.`,
        },
        {
          title: `Surgical landmarks worth knowing`,
          content: `| Structure | Surgical relevance |
| --- | --- |
| Kocher's point | Standard frontal entry point for ventricular catheters and ETV: about 1 cm anterior to the coronal suture and 2–3 cm from the midline (mid-pupillary line), usually on the non-dominant (right) side |
| Foramen of Monro | Seen first at endoscopy; bounded by the fornix anteriorly and the choroid plexus, thalamostriate and septal veins converge here |
| Floor of the third ventricle | Thin membrane between the infundibular recess anteriorly and the mammillary bodies posteriorly; the ETV perforation is made in the tuber cinereum, just in front of the mammillary bodies |
| Basilar artery tip | Lies immediately beneath the floor of the third ventricle; its injury is the most feared complication of ETV |
| Hypothalamus | Lines the walls of the third ventricle; injury causes diabetes insipidus, SIADH, hyperphagia or temperature instability |`,
        },
      ],
    },
    {
      title: `Classification of Hydrocephalus`,
      content: `Hydrocephalus can be classified in several complementary ways. In practice the surgeon asks three questions: where is the block, how quickly did it develop, and what caused it?`,
      subsections: [
        {
          title: `By mechanism (Dandy's classification)`,
          content: `Walter Dandy and Kenneth Blackfan, more than a century ago, divided hydrocephalus according to whether dye injected into the ventricles reached the lumbar subarachnoid space. The terms remain in use.

| Type | Site of problem | Typical causes | Imaging clue |
| --- | --- | --- | --- |
| Obstructive (non-communicating) | Within the ventricular system, up to and including the fourth ventricle outlets | Aqueductal stenosis, posterior fossa tumour, colloid cyst of the third ventricle, Chiari II, Dandy–Walker, intraventricular clot, ventriculitis with septations | Ventricles dilated proximal to the block, normal or small distal to it (e.g. large lateral and third ventricles with a small fourth ventricle in aqueductal stenosis) |
| Communicating | Subarachnoid space or arachnoid granulations | Post-meningitic (bacterial, tuberculous), post-haemorrhagic (SAH, IVH), raised venous pressure, normal pressure hydrocephalus | All four ventricles dilated, basal cisterns may be effaced or enhancing |
| Overproduction (rare) | Excess secretion | Choroid plexus papilloma or carcinoma, choroid plexus hyperplasia | Enhancing intraventricular mass, often in the trigone of a lateral ventricle in infants |

Many neurosurgeons now regard all hydrocephalus as obstructive at some level, and speak of **intraventricular** versus **extraventricular** obstruction. The practical value of the distinction is that intraventricular obstruction, with a patent subarachnoid space beyond, can be bypassed by ETV, whereas extraventricular (communicating) hydrocephalus usually needs a shunt.`,
        },
        {
          title: `By timing and other descriptors`,
          content: `- **Congenital versus acquired:** congenital hydrocephalus is present at or before birth (often detected on antenatal ultrasound); acquired hydrocephalus develops after birth from infection, haemorrhage, tumour or trauma.
- **Acute, subacute and chronic:** acute hydrocephalus develops over hours to days (blocked shunt, posterior fossa haemorrhage, colloid cyst) and can kill; chronic hydrocephalus develops over months or years.
- **Compensated and decompensated:** compensated hydrocephalus has stable ventricles and no progressive symptoms; decompensation occurs when the buffering capacity is exhausted.
- **Normal pressure hydrocephalus (NPH):** communicating hydrocephalus of adults, usually over 60 years, with enlarged ventricles, CSF opening pressure in the normal or high-normal range, and the clinical triad of gait disturbance, cognitive decline and urinary incontinence. It may be idiopathic or secondary (after SAH, meningitis or head injury).
- **Fetal ventriculomegaly:** atrial diameter of the lateral ventricle of 10 mm or more on antenatal ultrasound; mild (10–12 mm), moderate (13–15 mm) and severe (over 15 mm). Severe ventriculomegaly has a high association with other anomalies and a worse prognosis.`,
        },
      ],
    },
    {
      title: `Aetiology by Age`,
      content: `The cause of hydrocephalus is strongly predicted by the age at presentation. A structured list by age helps both in the clinic and in the viva.

| Age group | Common causes | Less common causes |
| --- | --- | --- |
| Fetus and newborn | Myelomeningocele with Chiari II, aqueductal stenosis (including X-linked L1CAM), Dandy–Walker malformation, congenital infection (toxoplasmosis, CMV) | Vein of Galen malformation, arachnoid cysts, encephalocele, holoprosencephaly, congenital tumours |
| Preterm infant | Post-haemorrhagic hydrocephalus after germinal matrix–intraventricular haemorrhage | Post-infectious |
| Infant (1–12 months) | Post-infectious (neonatal sepsis, meningitis), late presentation of congenital causes | Choroid plexus papilloma, subdural collections, achondroplasia |
| Child | Posterior fossa tumours (medulloblastoma, pilocytic astrocytoma, ependymoma), tectal glioma causing late aqueductal stenosis, tuberculous meningitis, shunt failure in a known patient | Pineal tumours, craniopharyngioma, head injury |
| Adult | Subarachnoid haemorrhage, tumours (posterior fossa, colloid cyst, pineal region), tuberculous and bacterial meningitis, head injury, shunt failure in adults treated in childhood | Late-onset idiopathic aqueductal stenosis |
| Elderly | Idiopathic normal pressure hydrocephalus, secondary NPH after SAH or meningitis | Tumours |`,
      subsections: [
        {
          title: `Post-infectious hydrocephalus`,
          content: `Post-infectious hydrocephalus (PIH) is the defining hydrocephalus of African practice. It follows neonatal sepsis or ventriculitis, often in the first weeks of life, and is frequently undiagnosed at the time. The infection produces ependymal scarring and debris that block the aqueduct, septations and loculations within the ventricles (multiloculated hydrocephalus), and arachnoiditis of the basal cisterns that impairs absorption.

Features that matter for treatment:

- The hydrocephalus is often both obstructive and communicating.
- Loculations make shunting difficult, because one catheter may drain only one compartment; endoscopic fenestration of septations may be needed.
- ETV alone has a low success rate in young infants with PIH. The addition of choroid plexus cauterisation (ETV/CPC) improves outcomes in many infants in African series, but success is lower when the basal cisterns are scarred, so cisternal anatomy seen at endoscopy influences the decision.
- The CSF must be sterile before a shunt is inserted, otherwise the shunt will become infected. A high CSF protein also predisposes to shunt blockage.

**Tuberculous meningitis** deserves separate mention. Hydrocephalus develops in the majority of children with TB meningitis, usually communicating from basal exudate, sometimes obstructive. Medical treatment of TB with corticosteroids is the foundation; early CSF diversion is considered for those with raised ICP and declining consciousness, and the decision between shunt and ETV is made on imaging and the stage of disease.`,
        },
        {
          title: `Grading hydrocephalus in TB meningitis`,
          content: `The **modified Vellore grading** (Palur and colleagues, Journal of Neurosurgery, 1991) was developed to guide shunting in tuberculous meningitis with hydrocephalus and is useful in African and South Asian practice:

| Grade | Clinical state |
| --- | --- |
| Grade I | Headache, vomiting, fever with or without neck stiffness; normal sensorium and no neurological deficit |
| Grade II | Normal sensorium with a neurological deficit |
| Grade III | Altered sensorium but easily rousable; dense neurological deficit may be present |
| Grade IV | Deep coma, with decerebrate or decorticate posturing |

Patients in grades I–III generally do well with prompt CSF diversion together with antituberculous therapy and steroids. Outcome in grade IV is poor; many units first try an external ventricular drain and proceed to a shunt only if there is clear neurological improvement. Shunting in TB meningitis is safe despite the high CSF protein, although blockage is more frequent than in other causes. ETV is an option in obstructive cases, but basal exudate and a thickened floor of the third ventricle lower its success in the acute phase.`,
        },
        {
          title: `Post-haemorrhagic hydrocephalus of prematurity`,
          content: `Germinal matrix haemorrhage arises from the fragile subependymal germinal matrix, which involutes by about 34 weeks of gestation. Blood in the ventricles causes obstruction acutely and arachnoiditis chronically. The Papile grading system is still widely used:

| Papile grade | Description |
| --- | --- |
| Grade I | Germinal matrix haemorrhage only |
| Grade II | Intraventricular haemorrhage without ventricular dilatation |
| Grade III | Intraventricular haemorrhage with ventricular dilatation |
| Grade IV | Intraventricular haemorrhage with parenchymal haemorrhagic infarction (now usually called periventricular haemorrhagic infarction) |

Grades III and IV carry the greatest risk of post-haemorrhagic ventricular dilatation. The preterm infant is usually too small (under about 2 kg) and the CSF too bloody and proteinaceous for a permanent shunt, so temporising measures are used first (see the management section).`,
        },
      ],
    },
    {
      title: `Clinical Features`,
      content: `The presentation depends above all on whether the sutures are open. In the infant the head enlarges; in the older child and adult, whose skull cannot expand, raised ICP produces headache, vomiting and declining consciousness. The elderly present differently again, with the insidious triad of NPH.`,
      subsections: [
        {
          title: `The infant`,
          content: `**History:** an enlarging head noticed by the mother or at immunisation clinic, irritability, poor feeding, vomiting, failure to thrive, delayed milestones (especially head control), and in late cases lethargy, apnoea and seizures. Ask about prematurity, neonatal jaundice, sepsis, fever and convulsions in the neonatal period, antenatal scans, maternal illness and family history.

**Examination:**

- **Head circumference:** measure the maximum occipitofrontal circumference (OFC) with a non-stretchable tape and plot it on a centile chart. A single value above the 97th centile, or serial values crossing centile lines upwards, is significant. A term newborn's OFC is about 33–37 cm; normal growth is roughly 2 cm a month for the first three months, 1 cm a month from four to six months and about 0.5 cm a month in the second half of the first year.
- **Fontanelle:** a tense, bulging anterior fontanelle with the infant upright and quiet indicates raised pressure. The fontanelle may be very wide.
- **Sutures:** palpably separated (splayed) sutures.
- **Scalp:** thin, shiny skin with distended scalp veins.
- **Face:** the skull is disproportionately large compared with the face, with frontal bossing.
- **Eyes:** the "setting-sun" sign, in which the eyes are deviated downwards with sclera visible above the iris, from pressure on the tectal plate (a form of Parinaud's syndrome); sixth nerve palsy; nystagmus; optic atrophy in long-standing cases. Papilloedema is unusual in infants because the open sutures relieve pressure.
- **Percussion:** a "cracked-pot" resonance (Macewen's sign).
- **Transillumination:** a very thin cortical mantle or hydranencephaly lets light glow through the skull in a dark room.
- **Neurology:** increased tone and brisk reflexes in the lower limbs (stretching of periventricular corticospinal fibres serving the legs), developmental delay.
- **Associated lesions:** look at the back for a myelomeningocele or a skin marker of occult dysraphism, at the occiput for an encephalocele, and listen over the skull for a bruit (vein of Galen malformation).

Late presentation in African practice brings a further group of problems: massive heads that the child cannot lift, pressure sores over the occiput and ears, malnutrition, aspiration pneumonia and blindness.`,
        },
        {
          title: `The older child and adult`,
          content: `With a closed skull, raised ICP produces:

- **Headache,** classically worse in the morning or on waking, worsened by coughing, straining or lying flat.
- **Vomiting,** often early morning and sometimes relieving the headache.
- **Visual disturbance:** blurring, transient visual obscurations, diplopia from sixth nerve palsy (a false localising sign), and papilloedema on fundoscopy.
- **Altered consciousness:** irritability, drowsiness, then coma.
- **Upgaze palsy** from pressure on the tectum (Parinaud's syndrome).
- **Late signs of herniation:** the Cushing response (rising blood pressure, falling pulse, irregular respiration), a dilating pupil, decerebrate posturing.
- **Signs of the underlying cause:** ataxia and nystagmus with a cerebellar tumour, endocrine disturbance with a suprasellar lesion, neck stiffness with meningitis.

In children declining school performance, behavioural change and headaches may be the only clues in chronic hydrocephalus.`,
        },
        {
          title: `Normal pressure hydrocephalus in the elderly`,
          content: `Described by Hakim and Adams in 1965, idiopathic NPH presents in older adults with a classical triad, usually appearing in this order:

1. Gait disturbance: a broad-based, slow, shuffling, "magnetic" gait with difficulty turning and starting, often the first and most treatment-responsive feature.
2. Cognitive decline: slowing of thought, apathy and poor attention (a subcortical pattern rather than the cortical deficits of Alzheimer's disease).
3. Urinary urgency and incontinence, typically appearing last.

The mnemonic "wet, wobbly and wacky" is easy to remember but the triad is complete in only a proportion of patients. NPH matters because it is one of the few reversible causes of dementia and gait failure, and because it is easily dismissed as "old age", Parkinson's disease or vascular dementia.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations aim to confirm hydrocephalus, measure its severity, define the site of obstruction and identify the cause. In the emergency setting, a CT scan of the head is the most useful single test; in the infant with an open fontanelle, cranial ultrasound is quick, cheap, portable and free of radiation.`,
      subsections: [
        {
          title: `Imaging modalities`,
          content: `| Investigation | Strengths | Limitations and comments |
| --- | --- | --- |
| Cranial ultrasound through the anterior fontanelle | Bedside, no sedation or radiation, ideal for preterm infants and for serial monitoring; shows ventricular size, IVH, septations | Needs an open fontanelle; limited view of posterior fossa and convexities; operator-dependent |
| CT head | Fast, widely available, excellent for acute hydrocephalus, haemorrhage, calcification, shunt catheter position; essential in emergencies | Radiation, which matters in children who will have many scans; poor posterior fossa detail |
| MRI brain | Best anatomical detail: aqueduct, fourth ventricle outlets, Chiari malformations, tumours, cysts; thin-slice heavily T2-weighted sequences show membranes; phase-contrast cine shows flow | Expensive, limited availability, children often need sedation or anaesthesia; "fast" single-shot T2 MRI avoids sedation and radiation for shunt follow-up where available |
| Antenatal ultrasound and fetal MRI | Detect ventriculomegaly and neural tube defects; allow counselling and planning of delivery | Fetal MRI is not widely available in Nigeria |
| Plain radiographs (shunt series) | Skull, chest and abdominal films show the entire shunt: disconnection, fracture, migration, tip position | Do not show function |`,
        },
        {
          title: `Imaging signs of active hydrocephalus`,
          content: `- **Dilated temporal horns:** among the earliest and most sensitive signs; temporal horns are normally slit-like.
- **Rounding ("ballooning") of the frontal horns** and of the third ventricle, with downward bowing of the floor of the third ventricle on sagittal MRI.
- **Evans index:** the ratio of the maximum width of the frontal horns to the maximum internal diameter of the skull at the same level; a value greater than 0.3 indicates ventriculomegaly.
- **Frontal and occipital horn ratio** is used in children because it is less dependent on age.
- **Periventricular lucency (CT) or high T2 signal (MRI):** transependymal flow of CSF into the white matter, a sign of acute or decompensated hydrocephalus.
- **Effaced sulci and basal cisterns,** reflecting raised pressure, in contrast to the wide sulci of atrophy.
- **Thinned, upwardly bowed corpus callosum.**

**Hydrocephalus versus atrophy:** in atrophy the sulci are widened in proportion to the ventricles, temporal horns are only mildly enlarged, there is no periventricular lucency and the corpus callosum is not bowed. In idiopathic NPH, MRI shows ventriculomegaly with disproportionately enlarged Sylvian fissures and tight high-convexity sulci (disproportionately enlarged subarachnoid space hydrocephalus, DESH) and a narrow callosal angle (typically less than 90 degrees).`,
        },
        {
          title: `CSF studies and other tests`,
          content: `- **CSF analysis** (from a lumbar puncture in communicating hydrocephalus only, or a ventricular tap or shunt tap): cell count, protein, glucose, Gram stain, culture, and tuberculosis tests where relevant. Sterile CSF and a falling protein are needed before a permanent shunt in post-infectious and post-haemorrhagic cases.
- **Lumbar puncture is contraindicated in obstructive hydrocephalus** or any mass lesion, because removing fluid from below a block can precipitate tonsillar or transtentorial herniation. Image first.
- **NPH tests:** the lumbar "tap test" (removal of about 30–50 mL of CSF with timed gait assessment before and after) and extended lumbar drainage over two to three days help predict response to shunting; a positive test supports surgery, but a negative tap test does not exclude benefit.
- **ICP monitoring** is used in selected cases (slit ventricle syndrome, equivocal shunt function).
- **Ophthalmology:** fundoscopy, visual acuity and fields; optical coherence tomography where available.
- **Work-up of associated conditions:** renal ultrasound and urodynamics in spina bifida, echocardiography and karyotype when syndromic features are present, TORCH serology in suspected congenital infection.`,
        },
      ],
    },
    {
      title: `Initial and Temporising Management`,
      content: `Management depends on the urgency of the presentation. The first decision is whether the patient has **acute raised ICP with impaired consciousness**, which is a neurosurgical emergency, or a stable chronic picture that allows planned investigation and definitive surgery.`,
      subsections: [
        {
          title: `The emergency: acute hydrocephalus`,
          content: `1. Airway, breathing and circulation; secure the airway if the Glasgow Coma Scale score is 8 or less, or if the patient cannot protect the airway.
2. Nurse 30 degrees head-up with the neck straight and avoid constriction of the jugular veins.
3. Ensure adequate oxygenation and normocapnia; brief hyperventilation is only a short bridge while preparing for surgery in a herniating patient.
4. Give osmotherapy as a temporising measure if there are signs of herniation: mannitol 0.25–1 g/kg intravenously over 15–20 minutes, or hypertonic saline (for example 3% saline 2–5 mL/kg intravenously) according to local protocol.
5. Urgent CT to confirm hydrocephalus and identify the cause.
6. Urgent CSF diversion: an **external ventricular drain (EVD)** inserted via Kocher's point is the definitive emergency procedure; a blocked shunt may be tapped through its reservoir as a bridge, or revised urgently.
7. Treat the cause: corticosteroids (dexamethasone) reduce peritumoral oedema in tumour-related hydrocephalus; resection of a posterior fossa tumour often relieves the hydrocephalus, so many children need only temporary diversion.

A deteriorating patient with obstructive hydrocephalus must never be sent for a lumbar puncture, and must not be left on a general ward waiting for the morning list.`,
        },
        {
          title: `External ventricular drainage`,
          content: `An EVD is a catheter placed into the lateral ventricle and connected to a closed, sterile drainage system with a chamber whose height sets the pressure at which CSF drains (zeroed at the level of the foramen of Monro, approximately the external auditory meatus).

- **Indications:** acute hydrocephalus, infected shunt after removal, intraventricular haemorrhage, ICP monitoring, temporary drainage while CSF clears.
- **Care:** strict asepsis, tunnelling the catheter under the scalp, minimal manipulation and sampling, daily inspection and recording of drainage volume and character, and careful positioning of the chamber whenever the patient is moved (clamp during transfer).
- **Complications:** infection (ventriculitis), haemorrhage along the tract, blockage, overdrainage causing subdural collection or upward herniation in posterior fossa lesions, accidental removal.`,
        },
        {
          title: `Temporising in preterm infants and infected CSF`,
          content: `When a permanent shunt is not yet possible (small infant, bloody or infected CSF, high protein), the options are:

- **Serial lumbar punctures** in communicating post-haemorrhagic hydrocephalus; they are of limited value and the evidence that they prevent shunt dependence is weak.
- **Ventricular access device (VAD)**, such as a Rickham or Ommaya reservoir placed under the scalp, which is tapped percutaneously as needed.
- **Ventriculosubgaleal shunt**: a catheter from the ventricle into a surgically created pocket under the scalp, which absorbs CSF without repeated taps.
- **EVD** when infection is present.
- **Neuroendoscopic lavage** of the ventricles to clear blood products is used in some centres.

**Medical therapy:** acetazolamide and furosemide reduce CSF production, but the International PHVD Drug Trial (published in the Lancet in 1998) found that this combination in post-haemorrhagic ventricular dilatation did not reduce shunt placement and was associated with worse neurological outcome. Drug treatment is therefore not a substitute for surgical CSF diversion in infants, though acetazolamide has a role in idiopathic intracranial hypertension, which is a different condition.`,
        },
        {
          title: `Who needs no surgery?`,
          content: `Not every large head or large ventricle needs an operation:

- **Benign enlargement of subarachnoid spaces** in a developmentally normal infant (often with a family history of large heads) resolves by about two years of age.
- **Arrested hydrocephalus** with stable OFC, normal development and stable imaging is followed up.
- **Hydrocephalus ex vacuo** never needs a shunt.
- **Hydranencephaly and severe holoprosencephaly** have a very poor prognosis; a shunt may be offered only to control head size and ease nursing care, after honest counselling.

The decision to operate rests on evidence of progression: crossing centiles, rising fontanelle tension, developmental arrest, worsening imaging, or symptoms of raised pressure.`,
        },
      ],
    },
    {
      title: `Definitive Surgery: Shunts and Endoscopy`,
      content: `There are two main definitive strategies: diverting CSF to another body cavity with a shunt, or creating an internal bypass of the obstruction endoscopically. The choice depends on the type of hydrocephalus, age, cause, anatomy, available equipment and expertise, and the family's access to follow-up.`,
      subsections: [
        {
          title: `The ventriculoperitoneal shunt`,
          content: `A shunt has three parts:

1. **Proximal (ventricular) catheter,** inserted through a frontal (Kocher's point) or parieto-occipital (Frazier's or Keen's point) burr hole into the frontal horn, ideally anterior to the foramen of Monro and away from choroid plexus.
2. **Valve,** usually with a reservoir that can be palpated, pumped and tapped. Valves may be fixed differential-pressure (low, medium or high pressure), flow-regulating, programmable (adjusted externally with a magnet; they need re-checking after MRI) and may incorporate an anti-siphon or gravitational device to limit overdrainage when upright.
3. **Distal catheter,** tunnelled subcutaneously over the clavicle and chest into the peritoneal cavity, with enough length left to allow for growth.

**Operative principles:**

- Operate first on the list, with minimal theatre traffic and staff numbers.
- Prophylactic intravenous antibiotic at induction (commonly a cephalosporin such as cefuroxime, or as per local protocol), repeated if the operation is prolonged.
- Meticulous skin preparation, careful draping that excludes as much skin as possible, a no-touch technique for handling the shunt, glove change before handling the device, and minimal implant exposure time.
- Standardised protocols such as that of the Hydrocephalus Clinical Research Network have reduced infection rates.
- **Antibiotic-impregnated catheters** reduce infection: the BASICS randomised trial (Mallucci and colleagues, Lancet 2019) showed lower infection with antibiotic-impregnated catheters than with standard catheters, while silver-impregnated catheters gave no benefit.
- In resource-limited settings, low-cost shunts such as the Chhabra shunt have been widely used with acceptable results.

**Alternative distal sites** are used when the peritoneum is unsuitable (adhesions, previous peritonitis, pseudocysts, necrotising enterocolitis):

| Shunt | Distal site | Particular problems |
| --- | --- | --- |
| Ventriculoatrial (VA) | Right atrium via the internal jugular or facial vein | Septicaemia, shunt nephritis (immune complex glomerulonephritis), endocarditis, thrombosis, pulmonary hypertension; needs revision as the child grows |
| Ventriculopleural | Pleural cavity | Symptomatic pleural effusion, especially in young children; better tolerated in older children and adults |
| Lumboperitoneal | Lumbar subarachnoid space to peritoneum | Only for communicating hydrocephalus or idiopathic intracranial hypertension; may cause acquired Chiari I and scoliosis |
| Ventriculo-gallbladder | Gallbladder | Rarely used salvage option |`,
        },
        {
          title: `Endoscopic third ventriculostomy`,
          content: `ETV creates a hole in the floor of the third ventricle so that CSF passes directly from the ventricular system into the interpeduncular and prepontine cisterns, bypassing an obstruction at or below the aqueduct. It avoids an implant and so avoids lifelong shunt dependence, infection of the device and mechanical failure.

**Steps:**

1. A right frontal burr hole near the coronal suture (Kocher's point).
2. A rigid or flexible endoscope is passed into the frontal horn of the lateral ventricle.
3. The foramen of Monro is identified by the convergence of the choroid plexus, thalamostriate and septal veins, and the scope is advanced into the third ventricle.
4. The floor is perforated in the midline in the tuber cinereum, anterior to the mammillary bodies and posterior to the infundibular recess, keeping well away from the basilar artery.
5. The stoma is enlarged with a balloon catheter, and any underlying Liliequist membrane is opened so that free communication with the prepontine cistern is seen.

**Best indications:** obstructive hydrocephalus with a patent subarachnoid space, especially aqueductal stenosis (primary or from a tectal tumour), posterior fossa tumours, and some cases of shunt failure in children who were initially obstructive.

**Complications:** basilar artery or perforator injury with catastrophic haemorrhage, hypothalamic injury (diabetes insipidus, SIADH, hyperphagia), fornix injury causing memory disturbance, oculomotor palsy, CSF leak, meningitis and stoma closure. Late, sudden ETV failure can be fatal, so ETV patients also need long-term follow-up and a family that recognises the signs of raised pressure.`,
        },
        {
          title: `The ETV Success Score and ETV/CPC`,
          content: `Kulkarni and colleagues (2009) developed the **ETV Success Score (ETVSS)**, which estimates the probability that ETV will succeed at six months. The score is the sum of three components and approximates the percentage chance of success.

| Component | Category | Points |
| --- | --- | --- |
| Age | Under 1 month | 0 |
| Age | 1 month to under 6 months | 10 |
| Age | 6 months to under 1 year | 30 |
| Age | 1 year to under 10 years | 40 |
| Age | 10 years or older | 50 |
| Aetiology | Post-infectious | 0 |
| Aetiology | Myelomeningocele, intraventricular haemorrhage, non-tectal brain tumour | 20 |
| Aetiology | Aqueductal stenosis, tectal tumour, other | 30 |
| Previous shunt | Yes | 0 |
| Previous shunt | No | 10 |

For example, an 8-year-old with aqueductal stenosis and no previous shunt scores 40 plus 30 plus 10, a total of 80, so ETV is the obvious choice; a 2-month-old with post-infectious hydrocephalus scores 10 plus 0 plus 10, a total of 20, so ETV alone would usually fail.

**Choroid plexus cauterisation (CPC):** in the same sitting, the choroid plexus of both lateral ventricles is coagulated endoscopically to reduce CSF production. Warf's prospective study of 550 Ugandan children (2005) showed that in infants under one year, ETV combined with CPC was significantly more successful than ETV alone; the advantage was greatest in hydrocephalus of non-infectious origin (including myelomeningocele), and smaller in post-infectious cases, where scarred cisterns often limit any third ventriculostomy. ETV/CPC has since been adopted in many African and North American centres, though success depends on the extent of cauterisation, the absence of cisternal scarring and the surgeon's experience.`,
        },
        {
          title: `Choosing between shunt and ETV`,
          content: `| Factor | Favours ETV (with or without CPC) | Favours shunt |
| --- | --- | --- |
| Type of hydrocephalus | Obstructive at or below the aqueduct | Communicating, absorption failure |
| Age | Older infants and children | Neonates (ETV alone) unless CPC added |
| Aetiology | Aqueductal stenosis, tectal tumour | Post-haemorrhagic of prematurity, post-meningitic with scarred cisterns |
| Anatomy | Wide third ventricle, thin floor, clear prepontine cistern | Narrow third ventricle, thick or scarred floor, abnormal anatomy |
| Follow-up | Remote families who may not reach a hospital quickly when a shunt fails | Reliable access to neurosurgical care |
| Expertise and equipment | Endoscope and trained surgeon available | Endoscopy unavailable |

In resource-limited settings the attraction of ETV/CPC is that a successful procedure frees the child from a device that could block or become infected far from any hospital.`,
        },
      ],
    },
    {
      title: `Shunt Complications`,
      content: `Shunts save lives, but they have one of the highest failure rates of any implanted device. In the Shunt Design Trial (Drake and colleagues, 1998) about 40% of paediatric shunts had failed by one year and about half by two years, regardless of valve design. Every doctor who works in a children's emergency room should know how a blocked or infected shunt presents.`,
      subsections: [
        {
          title: `Classification of shunt complications`,
          content: `| Category | Examples | Typical timing |
| --- | --- | --- |
| Mechanical obstruction | Proximal catheter blocked by choroid plexus, debris or ependyma (commonest); valve obstruction; distal blockage or pseudocyst | Any time; proximal blockage is the commonest single cause of failure |
| Infection | Wound infection, ventriculitis, peritonitis, shunt nephritis (VA) | Most within 6 months of surgery, many within the first month |
| Disconnection, fracture, migration | Tubing fracture at the clavicle or neck where it is tethered, migration into scrotum, bowel, chest or out of the anus | Months to years, often with growth |
| Overdrainage | Low-pressure headache, subdural haematoma or hygroma, slit ventricle syndrome, secondary craniosynostosis | Months to years |
| Underdrainage | Inadequate pressure setting, partial obstruction | Any time |
| Abdominal | CSF pseudocyst, ascites, bowel perforation, inguinal hernia and hydrocele (patent processus vaginalis), volvulus | Any time |
| Loculation | Isolated fourth ventricle or trapped compartments after infection | After infection or haemorrhage |
| Seizures | From the ventricular catheter tract | Any time |`,
        },
        {
          title: `Recognising shunt failure`,
          content: `Shunt failure presents with the features of raised ICP described above: headache, vomiting, lethargy, irritability, bulging fontanelle, increasing head circumference, sunsetting eyes, sixth nerve palsy, declining school performance, new seizures, and eventually coma and death. Parents of shunted children often recognise failure before doctors do; listen to them.

**Assessment:**

1. ABCDE assessment and GCS; look for signs of herniation.
2. Examine along the entire shunt: swelling or CSF collection along the tract, erythema, a palpable disconnection.
3. **Pumping the reservoir is unreliable** and should not be used to decide that a shunt works: a reservoir that refills slowly suggests proximal blockage, and one that cannot be compressed suggests distal blockage, but both false positives and false negatives are common.
4. CT or rapid-sequence MRI, compared with a previous scan; ventricles larger than baseline strongly suggest failure. A normal ventricular size does not exclude it, particularly in children with "stiff" or slit ventricles.
5. Shunt series radiographs for disconnection, fracture and migration.
6. Abdominal ultrasound if a pseudocyst is suspected.
7. A shunt tap by the neurosurgical team (measuring opening pressure and sending CSF for microscopy and culture).
8. Urgent neurosurgical referral and revision; in a deteriorating child, the reservoir or ventricular catheter can be tapped to remove CSF as a life-saving bridge.

Gastroenteritis and viral illness are common in shunted children too; the safe rule is that vomiting with drowsiness in a shunted child is shunt failure until proved otherwise.`,
        },
        {
          title: `Shunt infection`,
          content: `Shunt infection occurs in roughly 5–15% of operations in reported series, and is most common in young infants, preterm infants, those with an open myelomeningocele, and after revision. The commonest organisms are skin commensals introduced at operation, particularly coagulase-negative staphylococci (Staphylococcus epidermidis) and Staphylococcus aureus; Gram-negative organisms are more common after bowel perforation or abdominal infection.

**Presentation:** fever, irritability, shunt malfunction, erythema along the tract, wound breakdown with exposed hardware, abdominal pain and tenderness or peritonitis, or, with VA shunts, chronic low-grade fever, anaemia, splenomegaly and haematuria with proteinuria (shunt nephritis).

**Management principles:**

1. CSF from a shunt tap for Gram stain, cell count and culture before antibiotics where possible, plus blood cultures.
2. **Remove the entire shunt** in most cases; antibiotics alone rarely clear infection from colonised hardware because of biofilm.
3. Place an EVD to control hydrocephalus and allow monitoring of CSF.
4. Intravenous antibiotics guided by culture; a common empirical combination is vancomycin with a third-generation cephalosporin or an antipseudomonal agent, adjusted to local resistance patterns and with drug levels monitored. Intraventricular antibiotics are used in selected cases by specialist teams.
5. Reinsert a new shunt only when repeated CSF cultures are sterile, often after 7–14 days depending on the organism; consider ETV if the anatomy now allows.

**Prevention:** strict surgical protocol, antibiotic-impregnated catheters, avoiding operating on children with skin infection or poor nutrition where possible, careful wound closure, and in neonates delaying shunting until CSF is clear.`,
        },
        {
          title: `Overdrainage and slit ventricle syndrome`,
          content: `Shunts drain more when the patient is upright because of the siphon effect. Chronic overdrainage can cause:

- **Low-pressure headaches,** worse on standing and relieved by lying down.
- **Subdural hygroma or haematoma,** especially in adults and older children with large ventricles that collapse suddenly.
- **Slit ventricle syndrome:** intermittent episodes of raised ICP in a child with very small ("slit") ventricles; the stiff ventricular walls collapse on the catheter, blocking it intermittently. Imaging is deceptively normal. Management may involve valve upgrading or an anti-siphon device, ICP monitoring, ETV or cranial expansion.
- **Secondary craniosynostosis and microcephaly** in infants shunted early.

Management includes higher-pressure or programmable valves, anti-siphon or gravitational devices, and treatment of subdural collections.`,
        },
        {
          title: `Abdominal complications`,
          content: `The general surgeon is often asked to see shunted children with abdominal problems:

- **CSF pseudocyst:** a loculated collection of CSF around the distal catheter, presenting as a mass, abdominal pain or shunt failure; it should prompt a search for low-grade infection. Treatment is drainage, culture and relocation of the catheter (or externalisation if infected).
- **Bowel perforation and transanal extrusion:** the catheter may erode into bowel and emerge from the anus, particularly with older stiffer tubing; ascending infection is a risk and the shunt must usually be removed.
- **Inguinal hernia and hydrocele:** CSF in the peritoneum keeps a patent processus vaginalis open; these are common after VP shunting in infants and are repaired in the usual way, with care not to injure the shunt.
- **Laparotomy or laparoscopy in a shunted patient:** a functioning shunt is not a contraindication. In clean or clean-contaminated surgery the catheter is usually left alone or protected; in gross contamination (perforated appendix, faecal peritonitis) the distal end may need to be externalised and replaced later. Pneumoperitoneum at laparoscopy is generally well tolerated with modern valves, but involve the neurosurgical team.`,
        },
      ],
    },
    {
      title: `Neural Tube Defects: Embryology, Classification and Prevention`,
      content: `Neural tube defects (NTDs) are malformations of the brain, spinal cord and their coverings resulting from failure of normal closure of the neural tube or abnormal development of the caudal neural tube. They are among the commonest serious congenital anomalies, and myelomeningocele is the commonest of them in surgical practice.`,
      subsections: [
        {
          title: `Embryology`,
          content: `- **Primary neurulation** occurs in the third and fourth weeks after conception. The neural plate folds into the neural groove, the neural folds rise and fuse in the midline, and the tube closes in a zipper-like fashion with multiple initiation sites. The cranial (anterior) neuropore closes at about day 25 and the caudal (posterior) neuropore at about day 27–28.
- **Failure of primary neurulation** produces "open" defects: anencephaly (cranial), craniorachischisis (total), and myelomeningocele or myeloschisis (spinal).
- **Secondary neurulation** forms the lowest part of the cord (conus medullaris and filum terminale) from the caudal cell mass after neuropore closure. Errors cause "closed" (skin-covered) defects such as lipomyelomeningocele, a tight filum terminale and caudal regression syndromes.
- **Disordered separation** of neural ectoderm from cutaneous ectoderm causes dermal sinus tracts and dermoid cysts.
- Because neural tube closure is complete before many women know they are pregnant, prevention must begin before conception.`,
        },
        {
          title: `Classification of NTDs`,
          content: `| Group | Lesion | Key features |
| --- | --- | --- |
| Open cranial | Anencephaly | Absent cranial vault and most of the forebrain; incompatible with prolonged survival |
| Open cranial | Craniorachischisis | Open neural tube along the whole length; lethal |
| Cranial, skin or membrane covered | Encephalocele | Herniation of brain and meninges through a skull defect (occipital, parietal, frontoethmoidal, basal) |
| Open spinal (spina bifida aperta) | Myelomeningocele | Exposed neural placode on a sac of meninges, CSF leak, neurological deficit below the level, hydrocephalus and Chiari II in most |
| Open spinal | Myeloschisis | Flat, exposed neural plate without a sac |
| Closed spinal (skin-covered) | Meningocele | Skin-covered sac of meninges and CSF, no neural tissue in the sac, usually normal neurology; traditionally grouped with myelomeningocele as "spina bifida cystica" |
| Closed spinal | Lipomyelomeningocele | Subcutaneous lipoma continuous with the cord through a dural and bony defect; tethered cord |
| Closed spinal | Dermal sinus tract | Epithelial tract from skin to dura or cord; risk of meningitis and intraspinal dermoid |
| Closed spinal | Split cord malformation (diastematomyelia) | Cord split by a bony or fibrous septum |
| Closed spinal | Tight filum terminale | Thickened, fatty filum tethering the conus |
| Closed spinal | Simple spina bifida occulta | Isolated failure of fusion of a posterior vertebral arch (often L5 or S1), present in a large proportion of normal people and of no clinical significance |`,
        },
        {
          title: `Antenatal diagnosis`,
          content: `- **Maternal serum alpha-fetoprotein (AFP)** at about 15–20 weeks is raised in open NTDs, though it has largely been replaced by ultrasound in many countries.
- **Second-trimester anomaly ultrasound** at about 18–22 weeks detects most open spinal defects and anencephaly. Cranial signs of open spina bifida include the "lemon sign" (scalloping of the frontal bones) and the "banana sign" (cerebellum wrapped around the brainstem from Chiari II), along with ventriculomegaly.
- **Amniotic fluid AFP and acetylcholinesterase** are confirmatory when needed.
- Antenatal diagnosis allows counselling, delivery in a centre with neurosurgical care, and, in selected high-resource centres, fetal surgery.`,
        },
        {
          title: `Prevention with folic acid`,
          content: `The Medical Research Council Vitamin Study (Lancet, 1991) showed that folic acid 4 mg daily before conception and in early pregnancy reduced the recurrence of NTDs by about 72% in women with a previously affected pregnancy, and the Hungarian trial of Czeizel and Dudás (NEJM, 1992) showed a reduction in first occurrence with a periconceptional multivitamin containing 0.8 mg folic acid.

Standard recommendations (national guidelines differ slightly in dose and in who is counted as high risk):

- **All women who could become pregnant:** folic acid 0.4 mg (400 micrograms) orally daily, starting at least one month before conception and continuing to the end of the first trimester (12 weeks).
- **High-risk women:** folic acid 4–5 mg orally daily over the same period. High risk includes a previous pregnancy affected by an NTD, a personal or partner history of NTD, maternal diabetes and anti-epileptic therapy. UK guidance also counts maternal obesity (BMI of 30 or more), and sickle cell disease and thalassaemia are commonly added because of increased folate turnover. US guidance quotes 4 mg for women with a previous affected pregnancy. In Nigerian antenatal practice the 5 mg tablet is often the only one available and is widely given to all pregnant women; this is safe, but the starting time (before conception) matters more than the dose.
- **Population fortification** of staple foods (flour, maize meal) with folic acid has reduced NTD prevalence in countries that have implemented it. Nigeria has a mandatory fortification policy for flour and some other staples, but coverage and enforcement are variable; individual supplementation remains essential.
- Women on valproate should be counselled before conception, because valproate carries a particularly high risk of NTDs that folic acid does not fully prevent.

Because many pregnancies are unplanned and many women book late for antenatal care, the practical message in Nigerian practice is to recommend folic acid to every woman of reproductive age who might become pregnant.`,
        },
      ],
    },
    {
      title: `Myelomeningocele and the Chiari II Malformation`,
      content: `Myelomeningocele (MMC) is the most severe form of spina bifida compatible with long-term survival, and the one most commonly seen by surgeons in Nigeria. It is a multisystem condition: the lesion on the back is only the beginning. The child faces hydrocephalus, the Chiari II malformation, paralysis and sensory loss below the lesion, neurogenic bladder and bowel, orthopaedic deformities, pressure sores, latex allergy and, often, learning difficulty.`,
      subsections: [
        {
          title: `Assessment of the newborn`,
          content: `1. **The lesion:** site (lumbosacral is commonest, then thoracolumbar), size, whether it is open (leaking CSF, exposed placode) or epithelialised, ruptured or intact, signs of infection, and the condition of surrounding skin; measure it, because large defects will need flap closure.
2. **Neurological level:** observe spontaneous movement and response to stimulation in each muscle group, anal tone, anal wink and the pattern of sensory loss. The functional motor level predicts ambulation (see the table below).
3. **Head:** OFC, fontanelle tension, sutures; cranial ultrasound for ventriculomegaly. Only a proportion have obvious hydrocephalus at birth, but most develop it after closure of the back, because closure removes the "safety valve" of CSF leak.
4. **Brainstem function:** stridor, apnoea, weak cry, poor suck and swallow, which suggest symptomatic Chiari II.
5. **Orthopaedic:** talipes, hip dislocation, knee contractures, kyphosis or scoliosis.
6. **Urological:** a palpable bladder, constant dribbling, renal ultrasound; neurogenic bladder is almost universal.
7. **Associated anomalies** and general condition: gestational age, weight, sepsis.

| Functional motor level | Muscles working | Expected mobility |
| --- | --- | --- |
| Thoracic | No useful hip movement | Wheelchair; standing frames for therapy |
| High lumbar (L1–L2) | Hip flexors and adductors | Mostly wheelchair; household walking with extensive orthoses in some |
| Mid lumbar (L3–L4) | Quadriceps (knee extension), some ankle dorsiflexion at L4 | Household and limited community walking with orthoses and crutches; many use a wheelchair as adults |
| Low lumbar (L5) | Knee flexors, ankle dorsiflexors, weak hip abductors | Community walking with ankle–foot orthoses |
| Sacral (S1 and below) | Ankle plantar flexors, hip extensors | Community walking, often without aids; bladder and bowel still usually affected (S2–S4) |`,
        },
        {
          title: `Immediate care before closure`,
          content: `- Nurse the baby **prone or on the side**, never supine on the lesion.
- Cover the lesion with sterile, warm, saline-soaked non-adherent gauze and a plastic film to keep it moist and clean; avoid dry gauze that sticks to the placode.
- Keep the baby warm; large lesions lose heat and fluid.
- **Latex-free handling** from birth, because these children develop latex allergy with repeated exposure.
- Start prophylactic intravenous antibiotics when the lesion is open, according to the neonatal unit's protocol.
- Measure OFC daily.
- Counsel the parents honestly but positively, with the team present, about the lesion, the planned operation, hydrocephalus and the long-term outlook.

**Timing of closure:** closure within 48–72 hours of birth reduces the risk of ventriculitis and meningitis. In Nigerian practice many babies present days or weeks after birth, sometimes with an epithelialised or infected sac; infected lesions are treated with dressings and antibiotics until clean, and an epithelialised lesion allows closure to be planned more electively.`,
        },
        {
          title: `Principles of surgical repair`,
          content: `The aims are to preserve neural tissue, prevent infection, create a watertight closure and achieve durable skin cover.

1. Prone position with padding; magnification where possible.
2. Circumferential incision at the junction of the abnormal arachnoid membrane (zona epithelioserosa) and normal skin.
3. Free the neural placode from the surrounding epithelium, excising all epidermal remnants to prevent later inclusion dermoid cysts.
4. Reconstitute the neural tube by suturing the pia–arachnoid edges of the placode together with fine sutures (neurulation), which may reduce later tethering.
5. Identify and mobilise the dura laterally and close it watertight over the reconstituted cord with a generous sac.
6. Close the fascia (lumbodorsal or paraspinal myofascial flaps) as a second layer where possible.
7. Close the skin without tension. Small and medium defects close primarily after undermining; **large defects need flaps**, such as rotation, transposition (rhomboid), bilateral bipedicle advancement or V–Y fasciocutaneous or musculocutaneous flaps, often with plastic surgery input. Tension on the closure leads to wound breakdown, CSF leak and meningitis.
8. Kyphectomy may be needed in children with a severe congenital kyphosis.

**Hydrocephalus after closure:** in the MOMS trial, about 82% of infants repaired after birth needed a shunt by 12 months, compared with about 40% after prenatal repair. Ventricular size is monitored with ultrasound and OFC; a shunt or ETV/CPC is performed when hydrocephalus progresses. Some surgeons insert the shunt at the same operation as back closure when hydrocephalus is already obvious at birth.

**Postoperative complications:** wound dehiscence and CSF leak (often a sign of developing hydrocephalus), meningitis and ventriculitis, flap necrosis, and later tethered cord.`,
        },
        {
          title: `Fetal surgery`,
          content: `The **Management of Myelomeningocele Study (MOMS)**, published by Adzick and colleagues in the New England Journal of Medicine in 2011, randomised women carrying a fetus with MMC to prenatal repair before 26 weeks of gestation or standard postnatal repair. Prenatal repair reduced the need for shunting and improved motor function and the chance of walking independently at 30 months, and reduced hindbrain herniation. However, it increased preterm delivery and uterine dehiscence at the hysterotomy site, with implications for future pregnancies.

Fetal surgery is available only in specialised high-income centres. For Nigerian students the importance of MOMS is that it proved that the neural damage of MMC is partly acquired in utero, from exposure of the placode to amniotic fluid and trauma (the "two-hit" hypothesis), and it supports the view that hindbrain herniation is driven largely by CSF leakage through the open defect.`,
        },
        {
          title: `The Chiari II malformation`,
          content: `The Chiari II (Arnold–Chiari) malformation is present in nearly all children with MMC. It consists of downward displacement of the cerebellar vermis, fourth ventricle and medulla through the foramen magnum, a small posterior fossa, a "beaked" tectum, cervicomedullary kinking, and often hydrocephalus and syringomyelia.

**Symptomatic Chiari II** is the leading cause of death in infants with MMC. It presents with:

- Inspiratory stridor from bilateral vocal cord paralysis.
- Central and obstructive apnoea, cyanotic episodes.
- Dysphagia, poor feeding, aspiration and nasal regurgitation.
- Weak cry, opisthotonus, upper limb weakness and spasticity in older children.

**Management:** the first step is always to check and, if necessary, revise the shunt or treat hydrocephalus, because raised supratentorial pressure pushes the hindbrain down and many symptoms resolve once hydrocephalus is controlled. If symptoms persist despite a working shunt, posterior fossa and upper cervical decompression is considered. Severe brainstem dysfunction may need airway support, tracheostomy and gastrostomy.`,
        },
        {
          title: `Long-term care and late problems`,
          content: `Children with MMC need lifelong multidisciplinary follow-up, ideally in a spina bifida clinic:

- **Neurosurgical:** shunt surveillance, tethered cord syndrome (worsening gait, new deformity, scoliosis, change in bladder function, back or leg pain, often during growth spurts) and syringomyelia.
- **Urological:** clean intermittent catheterisation started early to protect the upper tracts, anticholinergics for a high-pressure bladder, renal ultrasound and urodynamics, treatment of urinary infection; later continence surgery (bladder augmentation, Mitrofanoff appendicovesicostomy). Renal failure was historically a major cause of death in adulthood.
- **Bowel:** bowel training, laxatives, rectal washouts or antegrade continence enemas (Malone procedure).
- **Orthopaedic:** talipes correction, management of hip and knee deformity, scoliosis and kyphosis, orthoses.
- **Skin:** insensate skin is at high risk of pressure sores, burns and unnoticed injury; teach daily inspection.
- **Latex precautions** for life.
- **Education and psychosocial support,** sexual and reproductive counselling in adolescence, and transition to adult services.`,
        },
        {
          title: `Selection for treatment and ethics`,
          content: `In the early 1970s John Lorber in Sheffield proposed that babies with the most severe myelomeningocele should not be offered surgery. His adverse criteria at birth were, in summary, a high (thoracolumbar) level of paralysis, gross hydrocephalus with a markedly enlarged head, kyphosis or scoliosis, and other major congenital anomalies or birth injury. Examiners still ask about the "Lorber criteria", so know them, but also know why they are no longer used to withhold treatment:

- Prediction at birth is imperfect; many children who would have been excluded now live into adulthood with normal intelligence.
- Untreated babies do not all die quickly, and survivors without surgery suffer more (infection, a larger deficit, uncontrolled hydrocephalus).
- Modern management of hydrocephalus, the bladder and the skin has transformed survival and quality of life.

Current practice is to offer closure to nearly all babies with myelomeningocele, after full and honest counselling of the parents, with palliative care reserved for those with lethal associated anomalies or overwhelming illness. In our setting, cost, distance and the burden on the mother must be discussed openly; the decision belongs to an informed family supported by the team, not to the surgeon alone.

**Anencephaly** is incompatible with prolonged survival; the baby is given comfort care, and the family is counselled about recurrence risk and high-dose folic acid before the next pregnancy.`,
        },
      ],
    },
    {
      title: `Other Congenital Neurological Anomalies`,
      content: `Several other congenital anomalies cause hydrocephalus or present to surgeons. A junior resident should know their defining features, associations and principles of management.`,
      subsections: [
        {
          title: `Encephalocele`,
          content: `An encephalocele is a herniation of intracranial contents through a defect in the skull. A sac containing only meninges and CSF is a cranial meningocele; one containing brain is a meningoencephalocele.

| Type | Site | Notes |
| --- | --- | --- |
| Occipital | Through the occipital bone, sometimes involving the foramen magnum | Commonest type in Europe and North America; often contains dysplastic brain, may include venous sinuses; hydrocephalus is common; prognosis depends on the amount of brain in the sac and associated anomalies |
| Parietal | Vertex | Associated with other brain malformations |
| Frontoethmoidal (sincipital) | Between the frontal and ethmoid bones, presenting at the nasal root, nasoethmoidal or naso-orbital region | Particularly common in South-East Asia and reported from parts of Africa; causes hypertelorism and facial deformity; usually better neurological prognosis |
| Basal | Through the skull base into the nose, nasopharynx or orbit | May present as a "nasal polyp" or with CSF rhinorrhoea and meningitis; a midline nasal mass in a child must never be biopsied before imaging |

**Management:** imaging (CT for bone, MRI for contents and venous sinuses), treatment of hydrocephalus, and excision of non-functional herniated tissue with watertight dural closure and repair of the bony defect; frontoethmoidal lesions need a combined neurosurgical and craniofacial approach.`,
        },
        {
          title: `Dandy–Walker malformation`,
          content: `The Dandy–Walker malformation consists of:

- Cystic dilatation of the fourth ventricle.
- Hypoplasia or agenesis of the cerebellar vermis, which is rotated upwards.
- An enlarged posterior fossa with elevation of the tentorium, torcula and transverse sinuses.

Hydrocephalus develops in most cases, usually in infancy. Associated anomalies include agenesis of the corpus callosum and cardiac, facial and limb anomalies. It must be distinguished from a mega cisterna magna (normal vermis and fourth ventricle) and a posterior fossa arachnoid cyst. Treatment of the hydrocephalus may require a shunt of the lateral ventricles, the cyst, or both, and ETV in selected cases. Outcome depends largely on associated brain anomalies.`,
        },
        {
          title: `Aqueductal stenosis`,
          content: `Congenital narrowing or occlusion of the aqueduct, by gliosis, forking or a membrane, produces triventricular hydrocephalus: enlarged lateral and third ventricles with a normal or small fourth ventricle. It may be:

- Congenital and sporadic.
- X-linked (L1CAM mutation), affecting boys with adducted (flexed) thumbs, spasticity and intellectual disability; genetic counselling is important.
- Acquired, from infection, haemorrhage or compression by a tectal glioma or pineal tumour.

Late-onset idiopathic aqueductal stenosis can present in adolescents or adults with headache. Because the subarachnoid space is usually normal, **aqueductal stenosis is the classic indication for ETV**, with high success rates in older children.`,
        },
        {
          title: `Chiari I malformation and syringomyelia`,
          content: `Chiari I malformation is descent of the cerebellar tonsils at least 5 mm below the foramen magnum, without brainstem descent or MMC. It usually presents in older children and adults:

- Occipital or suboccipital headache provoked by coughing, sneezing or straining (tussive headache).
- Lower cranial nerve, cerebellar or brainstem signs.
- Syringomyelia: a fluid-filled cavity in the cord causing dissociated (pain and temperature) sensory loss in a cape distribution, wasting of the small hand muscles, painless burns and scoliosis.

Many tonsillar descents are incidental findings and need no treatment. Symptomatic Chiari I or Chiari I with a syrinx is treated by **foramen magnum (posterior fossa) decompression**, with or without duraplasty. Hydrocephalus, if present, should be treated first.

| Feature | Chiari I | Chiari II |
| --- | --- | --- |
| Herniating structures | Cerebellar tonsils | Vermis, fourth ventricle, medulla |
| Associated MMC | No | Almost always |
| Hydrocephalus | Uncommon | Very common |
| Typical age at presentation | Older child, adult | Neonate, infant |
| Typical presentation | Tussive headache, syrinx, scoliosis | Stridor, apnoea, dysphagia |
| First treatment step when symptomatic | Posterior fossa decompression | Ensure shunt function, then decompression if needed |`,
        },
        {
          title: `Arachnoid cysts and vein of Galen malformation`,
          content: `**Arachnoid cysts** are CSF-filled cavities within the arachnoid, commonest in the middle cranial fossa (Sylvian fissure), followed by the suprasellar region, posterior fossa and convexity. Most are incidental and need no treatment. Suprasellar and posterior fossa cysts can obstruct CSF pathways and cause hydrocephalus. Symptomatic cysts are treated by endoscopic or microsurgical fenestration into the cisterns or ventricles, or cystoperitoneal shunting.

**Vein of Galen aneurysmal malformation** is a rare arteriovenous malformation draining into a dilated median prosencephalic vein. Neonates present with high-output cardiac failure; infants with macrocephaly and hydrocephalus (from raised venous pressure and aqueductal compression), and a cranial bruit. Treatment is endovascular embolisation; shunting before embolisation is avoided where possible because it can precipitate haemorrhage and worsen venous hypertension.`,
        },
        {
          title: `Occult spinal dysraphism and tethered cord`,
          content: `Closed dysraphisms are covered by skin, and the clue to their presence is often a **cutaneous marker** over the lumbosacral spine:

- A subcutaneous lipoma or swelling.
- A dimple above the natal cleft, more than about 2.5 cm from the anus, or larger than 5 mm (a simple coccygeal pit within the natal cleft is usually benign).
- A hairy patch (hypertrichosis).
- A haemangioma, port-wine stain or skin tag.
- A dermal sinus opening, sometimes discharging.
- Asymmetry of the natal cleft.

**Tethered cord syndrome** results from abnormal fixation of the conus, which is stretched as the spine grows. It presents with back and leg pain, progressive weakness, foot deformity (cavus foot, asymmetric feet), scoliosis and bladder dysfunction. Investigation is ultrasound in young infants and MRI thereafter. Surgical untethering aims to prevent deterioration; recovery of established deficits is limited, so the operation is best done early in symptomatic patients.

A dermal sinus tract can admit bacteria and cause recurrent meningitis or an intraspinal abscess; it should be excised completely, with the intradural portion, and never simply probed or injected.`,
        },
      ],
    },
    {
      title: `Prognosis and Special Groups`,
      content: `Untreated progressive hydrocephalus in infancy carries a high mortality, and survivors frequently have severe disability and blindness. With treatment, many children achieve normal or near-normal intelligence; the outcome depends far more on the cause, associated brain malformations, infections (especially shunt infection and ventriculitis) and the number of shunt failures than on the absolute ventricular size.`,
      subsections: [
        {
          title: `Prognostic factors`,
          content: `| Better outcome | Worse outcome |
| --- | --- |
| Simple aqueductal stenosis | Post-infectious hydrocephalus with multiloculation |
| Early treatment before cortical thinning | Late presentation with a very thin cortical mantle and optic atrophy |
| No associated brain malformations | Associated anomalies (Dandy–Walker with callosal agenesis, holoprosencephaly) |
| No shunt infections | Shunt infection and ventriculitis, especially repeated |
| Successful ETV or few shunt revisions | Multiple revisions |
| Good family support and access to care | Poverty, distance from a neurosurgical centre |
| Low-level (sacral) MMC | High-level (thoracic) MMC with symptomatic Chiari II |

In MMC, intelligence is usually within the normal range when hydrocephalus is well controlled and there has been no infection, but specific learning difficulties, attention problems and executive dysfunction are common. Long-term survival into adulthood is now usual where good urological and shunt care is available.`,
        },
        {
          title: `Pregnancy and the patient with a shunt`,
          content: `Women treated for hydrocephalus or spina bifida in childhood now reach reproductive age:

- Pregnancy can increase intra-abdominal pressure and occasionally cause shunt malfunction; headaches, vomiting and visual disturbance must be distinguished from pre-eclampsia and migraine.
- Vaginal delivery is usually possible; caesarean section is performed for obstetric indications. Shortening the second stage is often advised. Prophylactic antibiotics at caesarean section are standard, and the surgeon should take care not to damage the distal catheter.
- Women with spina bifida have a higher risk of an affected pregnancy and should take high-dose folic acid before conception.
- Latex allergy, urinary infection, pressure sores and pelvic deformity complicate antenatal care and anaesthesia.`,
        },
        {
          title: `The elderly: managing NPH`,
          content: `The key decision in suspected idiopathic NPH is selecting patients likely to improve with a shunt:

1. Clinical assessment of the triad and exclusion of alternatives (Parkinson's disease, vascular dementia, Alzheimer's disease, cervical myelopathy, spinal stenosis, prostatic obstruction).
2. Imaging: ventriculomegaly with an Evans index above about 0.3, DESH and a narrow callosal angle.
3. Supplementary tests: CSF tap test or extended lumbar drainage, with objective gait testing before and after.
4. Treatment: a VP shunt (or lumboperitoneal shunt in some centres), commonly with a programmable valve, which allows adjustment if overdrainage occurs.

Gait responds best and earliest; dementia and incontinence improve less predictably. Elderly patients are at particular risk of subdural haematoma from overdrainage, especially if they take anticoagulants.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most children with hydrocephalus and spina bifida in the world are born in settings like ours, and the practical problems differ from those in high-income textbooks.`,
      subsections: [
        {
          title: `Common challenges in Nigerian practice`,
          content: `- **Late presentation** with massive heads, blindness and established disability, often after visits to traditional or faith healers, or because of cost and distance.
- **Cost:** shunts, imaging, endoscopes and antibiotics are paid for out of pocket by most families; the National Health Insurance coverage of children is limited.
- **Few neurosurgeons** in relation to the population, concentrated in tertiary centres; general surgeons in district hospitals may need to manage emergencies and refer.
- **Neonatal infection** remains a major preventable cause; improving hygiene at delivery, cord care and treatment of neonatal sepsis would prevent many cases of post-infectious hydrocephalus.
- **Loss to follow-up:** families may live far from the hospital and may not return when a shunt fails.
- **Stigma** of a visibly large head or a spinal lesion, and the burden of caring for a disabled child, often falling on the mother.
- **Limited rehabilitation services:** physiotherapy, orthoses, wheelchairs, catheters and special education.`,
        },
        {
          title: `Adapting care`,
          content: `1. Use **cranial ultrasound** for diagnosis and follow-up in infants with open fontanelles; reserve CT for emergencies and older children, and use MRI selectively.
2. Choose **ETV/CPC** where expertise exists for suitable infants, to reduce lifelong shunt dependence; use the ETV Success Score to guide choice.
3. Use **low-cost shunts** with strict infection-prevention protocols; most of the cost of shunting lies in treating its complications.
4. Ensure **CSF is sterile** before shunting in post-infectious cases, using a reservoir or EVD if necessary.
5. Correct **malnutrition and anaemia**, and protect pressure areas on large heads before and after surgery.
6. **Educate families** on the warning signs of shunt failure and infection, give them written information, and make sure they know where to go at any hour.
7. Close myelomeningoceles promptly, involve plastic surgeons early for large defects, and start clean intermittent catheterisation teaching before discharge.
8. Promote **periconceptional folic acid** and food fortification in every antenatal clinic, family-planning clinic and community outreach.
9. Link families with spina bifida and hydrocephalus support organisations and community-based rehabilitation.

International collaborations and training programmes have shown that ETV/CPC and safe shunting can be delivered with good results in African centres; the limiting factors are trained people, equipment and follow-up systems, not the nature of the disease.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Hydrocephalus is active ventricular distension from impaired CSF flow or absorption; it must be distinguished from hydrocephalus ex vacuo (atrophy), benign enlargement of the subarachnoid spaces and megalencephaly.`,
    `CSF is produced mainly by the choroid plexus at about 0.3–0.4 mL per minute (about 500 mL a day), flows through the foramina of Monro, aqueduct and fourth ventricle outlets, and is absorbed mainly through the arachnoid granulations into the venous sinuses.`,
    `Obstructive (non-communicating) hydrocephalus is blocked within the ventricular system; communicating hydrocephalus results from failure of absorption in the subarachnoid space or granulations. Lumbar puncture is dangerous in obstructive hydrocephalus.`,
    `In sub-Saharan Africa post-infectious hydrocephalus is the commonest cause in infants, followed by myelomeningocele; in high-income countries post-haemorrhagic hydrocephalus of prematurity and congenital malformations dominate.`,
    `Infants present with an enlarging head crossing centiles, a tense fontanelle, splayed sutures, distended scalp veins and the setting-sun sign; older children and adults present with headache, vomiting, papilloedema and declining consciousness.`,
    `Normal pressure hydrocephalus presents in the elderly with gait disturbance, cognitive decline and urinary incontinence, and is a reversible cause of dementia that may respond to shunting.`,
    `Acute hydrocephalus with declining consciousness is an emergency requiring resuscitation, urgent imaging and CSF diversion with an external ventricular drain or shunt revision.`,
    `The ETV Success Score (age, aetiology, previous shunt) predicts success of endoscopic third ventriculostomy; aqueductal stenosis in an older child is the ideal indication, and choroid plexus cauterisation improves results in African infants.`,
    `About 40% of paediatric shunts fail within a year and about half within two years; obstruction (commonly proximal) and infection (mostly within six months, usually staphylococcal) are the main causes.`,
    `A shunt infection is treated by removing the shunt, external drainage, intravenous antibiotics and reinsertion only when CSF is sterile.`,
    `Periconceptional folic acid (0.4 mg daily for all women, 4–5 mg daily for high-risk women) from before conception to 12 weeks prevents a large proportion of neural tube defects.`,
    `A newborn with myelomeningocele is nursed prone with a moist sterile dressing, latex-free care and antibiotics, and should have closure within 48–72 hours; most will develop hydrocephalus and nearly all have a Chiari II malformation.`,
    `Symptomatic Chiari II (stridor, apnoea, dysphagia) is the leading cause of death in infants with myelomeningocele; first make sure the shunt is working.`,
  ],

  examTips: [
    `When asked to classify hydrocephalus, give more than one axis: mechanism (obstructive versus communicating), timing (congenital versus acquired, acute versus chronic) and aetiology by age.`,
    `In a clinical long case of a child with a big head, always present the OFC with its centile, the fontanelle, sutures, scalp veins, eye signs, development, and examination of the back and occiput for an associated neural tube defect or encephalocele.`,
    `Know the ETV Success Score components and be able to calculate an example; examiners like to contrast an older child with aqueductal stenosis (high score) with a young infant with post-infectious hydrocephalus (low score).`,
    `For a shunted child with vomiting and drowsiness, state clearly that shunt failure must be excluded, list the investigations (CT compared with baseline, shunt series, shunt tap) and emphasise that pumping the reservoir is unreliable.`,
    `For myelomeningocele, structure the answer as immediate care, assessment, surgical repair, management of hydrocephalus and Chiari II, and lifelong multidisciplinary care (urology, orthopaedics, rehabilitation), and finish with prevention by folic acid.`,
    `Quote landmark evidence accurately but without false precision: the MRC Vitamin Study (1991) for folic acid, MOMS (2011) for fetal repair, Warf (2005) for ETV/CPC in African infants, Hakim and Adams (1965) for NPH.`,
  ],

  clinicalPearls: [
    `Dilated temporal horns are among the earliest imaging signs of hydrocephalus; in atrophy the sulci widen in proportion to the ventricles.`,
    `Normal-sized ventricles on CT do not exclude shunt failure in a child with symptoms; slit or stiff ventricles may not dilate at all.`,
    `Parents of shunted children usually recognise shunt failure before doctors do. Believe them.`,
    `A CSF leak or wound breakdown after myelomeningocele repair is often the first sign of developing hydrocephalus; check the head and the ventricles before blaming the wound.`,
    `Never biopsy a midline nasal mass in a child before imaging: it may be a basal encephalocele, and biopsy can cause CSF leak and meningitis.`,
    `Inguinal hernia and hydrocele are common after VP shunting in infants because CSF keeps the processus vaginalis open.`,
    `In a child with myelomeningocele whose gait, feet, back or bladder are changing during a growth spurt, think of tethered cord, shunt failure or syrinx.`,
    `Children with spina bifida must be managed latex-free from birth; severe intraoperative anaphylaxis is a real risk in those already sensitised.`,
  ],

  commonMistakes: [
    `Performing a lumbar puncture on a child or adult with raised ICP before imaging, risking herniation in obstructive hydrocephalus or a mass lesion.`,
    `Diagnosing "gastroenteritis" in a shunted child who is vomiting and drowsy, and sending the child home without excluding shunt failure.`,
    `Relying on pumping the shunt reservoir to decide that a shunt is working.`,
    `Inserting a shunt in post-infectious hydrocephalus before the CSF is sterile, leading to early shunt infection and failure.`,
    `Treating shunt infection with antibiotics alone while leaving the colonised hardware in place.`,
    `Nursing a newborn with myelomeningocele supine or covering the placode with dry gauze, which damages the exposed neural tissue.`,
    `Recommending folic acid only after a pregnancy is confirmed; neural tube closure is complete by about four weeks after conception, so supplementation must start before conception.`,
    `Attributing gait and memory decline in an elderly patient to "old age" without considering normal pressure hydrocephalus.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Greenberg MS. Handbook of Neurosurgery. 9th ed. New York: Thieme; 2019.`,
    `Albright AL, Pollack IF, Adelson PD, editors. Principles and Practice of Pediatric Neurosurgery. 3rd ed. New York: Thieme; 2015.`,
    `Dewan MC, Rattani A, Mekary R, et al. Global hydrocephalus epidemiology and incidence: systematic review and meta-analysis. J Neurosurg. 2019;130(4):1065–1079.`,
    `Warf BC. Comparison of endoscopic third ventriculostomy alone and combined with choroid plexus cauterization in infants younger than 1 year of age: a prospective study in 550 African children. J Neurosurg. 2005;103(6 Suppl):475–481.`,
    `Kulkarni AV, Drake JM, Mallucci CL, et al. Endoscopic third ventriculostomy in the treatment of childhood hydrocephalus. J Pediatr. 2009;155(2):254–259.`,
    `Drake JM, Kestle JR, Milner R, et al. Randomized trial of cerebrospinal fluid shunt valve design in pediatric hydrocephalus. Neurosurgery. 1998;43(2):294–303.`,
    `Mallucci CL, Jenkinson MD, Conroy EJ, et al. Antibiotic or silver versus standard ventriculoperitoneal shunts (BASICS): a multicentre, single-blinded, randomised trial and economic evaluation. Lancet. 2019;394(10208):1530–1539.`,
    `Adzick NS, Thom EA, Spong CY, et al. A randomized trial of prenatal versus postnatal repair of myelomeningocele. N Engl J Med. 2011;364(11):993–1004.`,
    `MRC Vitamin Study Research Group. Prevention of neural tube defects: results of the Medical Research Council Vitamin Study. Lancet. 1991;338(8760):131–137.`,
    `Czeizel AE, Dudás I. Prevention of the first occurrence of neural-tube defects by periconceptional vitamin supplementation. N Engl J Med. 1992;327(26):1832–1835.`,
    `Hakim S, Adams RD. The special clinical problem of symptomatic hydrocephalus with normal cerebrospinal fluid pressure: observations on cerebrospinal fluid hydrodynamics. J Neurol Sci. 1965;2(4):307–327.`,
    `International PHVD Drug Trial Group. International randomised controlled trial of acetazolamide and furosemide in posthaemorrhagic ventricular dilatation in infancy. Lancet. 1998;352(9126):433–440.`,
    `Papile LA, Burstein J, Burstein R, Koffler H. Incidence and evolution of subependymal and intraventricular hemorrhage: a study of infants with birth weights less than 1,500 gm. J Pediatr. 1978;92(4):529–534.`,
    `Palur R, Rajshekhar V, Chandy MJ, Joseph T, Abraham J. Shunt surgery for hydrocephalus in tuberculous meningitis: a long-term follow-up study. J Neurosurg. 1991;74(1):64–69.`,
    `World Health Organization. Guideline: optimal serum and red blood cell folate concentrations in women of reproductive age for prevention of neural tube defects. Geneva: WHO; 2015.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 4-month-old girl is brought to the surgical outpatient clinic because her head has been "growing too fast". She was admitted for neonatal sepsis with convulsions at 2 weeks of age. Her occipitofrontal circumference has crossed from the 50th to above the 97th centile, the anterior fontanelle is tense and the eyes are deviated downwards. What is the most likely cause of her hydrocephalus?`,
      options: [
        `X-linked aqueductal stenosis`,
        `Choroid plexus papilloma`,
        `Post-infectious hydrocephalus`,
        `Benign enlargement of the subarachnoid spaces`,
        `Dandy–Walker malformation`,
      ],
      correctAnswer: 2,
      explanation: `Neonatal sepsis with convulsions followed by progressive macrocephaly, a tense fontanelle and sunsetting eyes is the classic story of post-infectious hydrocephalus, the commonest cause of infant hydrocephalus in sub-Saharan Africa. X-linked aqueductal stenosis affects boys and is present from birth, often with adducted thumbs. Choroid plexus papilloma is rare. Benign enlargement of the subarachnoid spaces occurs in a well, developmentally normal infant with a soft fontanelle and no eye signs. Dandy–Walker is congenital and has no link to sepsis.`,
    },
    {
      id: 'q2',
      question: `A 9-year-old boy presents with three weeks of early-morning headache and vomiting, and a two-day history of unsteady walking. Fundoscopy shows bilateral papilloedema. CT shows a midline posterior fossa mass with dilated lateral and third ventricles and periventricular lucency. With a GCS of 14 out of 15, he is drowsy but rousable. Which investigation is contraindicated at this stage?`,
      options: [
        `Lumbar puncture for CSF cytology`,
        `MRI of the brain and whole spine with contrast`,
        `Full blood count and serum electrolytes`,
        `Formal visual acuity and fundoscopy`,
        `Group and cross-match of blood`,
      ],
      correctAnswer: 0,
      explanation: `The boy has obstructive hydrocephalus from a posterior fossa tumour, probably a medulloblastoma or pilocytic astrocytoma. Lumbar puncture below an intracranial mass with obstructive hydrocephalus risks tonsillar herniation and death, so it must not be done; CSF cytology for staging is obtained later or at surgery. MRI of brain and spine is needed to characterise the tumour and look for drop metastases. Blood tests, cross-match and visual assessment are routine and safe preparations for surgery.`,
    },
    {
      id: 'q3',
      question: `A 7-year-old girl with headaches and a recent onset of upgaze palsy has MRI showing dilated lateral and third ventricles, a normal-sized fourth ventricle and a small non-enhancing lesion in the tectal plate obstructing the aqueduct. She has never had a shunt. What is the most appropriate definitive treatment for her hydrocephalus?`,
      options: [
        `Ventriculoperitoneal shunt with a low-pressure valve`,
        `Lumboperitoneal shunt`,
        `Oral acetazolamide and furosemide`,
        `Endoscopic third ventriculostomy`,
        `Serial lumbar punctures`,
      ],
      correctAnswer: 3,
      explanation: `Triventricular hydrocephalus from aqueductal obstruction by a tectal glioma is an ideal indication for endoscopic third ventriculostomy. Her ETV Success Score is 40 for age, 30 for tectal tumour and 10 for no previous shunt, a total of 80, which predicts a high chance of success, whereas a VP shunt would work but commits her to a lifelong implant with high failure and infection rates. A lumboperitoneal shunt and serial lumbar punctures are contraindicated in obstructive hydrocephalus. Acetazolamide and furosemide are not effective definitive treatment.`,
    },
    {
      id: 'q4',
      question: `A 6-year-old boy with a ventriculoperitoneal shunt inserted in infancy presents with vomiting, headache and drowsiness for 12 hours. His mother says this is "exactly how he was last time his shunt blocked". A CT shows ventricles of the same size as on a scan two years ago. What is the best interpretation?`,
      options: [
        `Unchanged ventricles exclude shunt failure, so treat as gastroenteritis`,
        `Shunt failure remains likely and urgent neurosurgical assessment with a shunt tap is needed`,
        `The reservoir should be pumped and, if it refills, the child discharged`,
        `A lumbar puncture should be done to measure the opening pressure`,
        `He should be observed overnight on oral fluids and reviewed in the morning`,
      ],
      correctAnswer: 1,
      explanation: `Ventricles may not enlarge when a shunt fails, especially in long-standing shunt-dependent children with stiff or slit ventricles, so unchanged size does not exclude failure. The history from an experienced parent is highly reliable. He needs urgent neurosurgical assessment, shunt series and a shunt tap, with revision if confirmed. Pumping the reservoir is unreliable. Lumbar puncture does not assess a ventricular shunt and may be dangerous. Overnight observation risks deterioration and death from acute raised ICP.`,
    },
    {
      id: 'q5',
      question: `A 2-month-old boy with post-infectious hydrocephalus is being assessed for endoscopic treatment. He has never been shunted. What is his ETV Success Score, and what is the implication?`,
      options: [
        `70, so ETV alone is very likely to succeed`,
        `50, so ETV alone and a shunt are equally effective`,
        `40, so ETV alone is likely to succeed if the floor is thin`,
        `30, so a lumboperitoneal shunt is preferred`,
        `20, so ETV alone is likely to fail and ETV with choroid plexus cauterisation or a shunt should be considered`,
      ],
      correctAnswer: 4,
      explanation: `The ETVSS gives 10 points for age 1 to under 6 months, 0 for post-infectious aetiology and 10 for no previous shunt, a total of 20, which approximates a 20% chance of ETV success at six months. ETV alone is therefore likely to fail. In African infants, adding choroid plexus cauterisation improves success, so ETV/CPC or a VP shunt is the realistic choice. Lumboperitoneal shunting is inappropriate in infants with possible intraventricular obstruction and loculation.`,
    },
    {
      id: 'q6',
      question: `A 3-year-old girl had a VP shunt inserted three weeks ago for post-haemorrhagic hydrocephalus. She now has fever, irritability and redness along the tunnelled tubing over the clavicle. A shunt tap grows Staphylococcus epidermidis. What is the most appropriate management?`,
      options: [
        `Remove the entire shunt, insert an external ventricular drain and give intravenous antibiotics, reinserting a shunt once CSF is sterile`,
        `Oral antibiotics for two weeks with the shunt left in place`,
        `Externalise only the distal catheter and continue the same valve`,
        `Intravenous antibiotics alone with the shunt left in place`,
        `Immediate replacement with a new shunt at the same operation`,
      ],
      correctAnswer: 0,
      explanation: `Early shunt infection with coagulase-negative staphylococci is typical: these organisms form biofilm on the hardware, so antibiotics alone, oral or intravenous, rarely clear the infection. Standard management is removal of the entire shunt, external ventricular drainage to control hydrocephalus and monitor CSF, culture-directed intravenous antibiotics, and reinsertion only after repeated sterile cultures. Externalising the distal end alone leaves the colonised valve and ventricular catheter in place. Immediate replacement into infected CSF would become infected.`,
    },
    {
      id: 'q7',
      question: `A newborn is found to have an open lumbosacral lesion with an exposed neural placode leaking clear fluid. He moves his hips and knees but not his ankles. The head circumference is on the 75th centile and the fontanelle is soft. Which immediate measure is most appropriate?`,
      options: [
        `Nurse supine with a dry gauze dressing over the lesion`,
        `Insert a VP shunt within the first hour of life`,
        `Nurse prone, cover the lesion with moist sterile non-adherent dressing and plastic film, use latex-free handling and start antibiotics`,
        `Apply povidone-iodine directly to the placode every six hours`,
        `Delay any treatment until the lesion epithelialises over several weeks`,
      ],
      correctAnswer: 2,
      explanation: `Immediate care of an open myelomeningocele aims to protect the placode and prevent infection: prone nursing, a warm moist sterile non-adherent dressing under plastic film, latex-free handling and prophylactic antibiotics, followed by closure within about 48–72 hours. Supine nursing and dry gauze damage the neural tissue. Antiseptics such as povidone-iodine are toxic to the placode. A shunt is not needed in the first hour because there is no hydrocephalus yet. Waiting for epithelialisation risks meningitis.`,
    },
    {
      id: 'q8',
      question: `A 10-month-old with a repaired lumbar myelomeningocele and a VP shunt develops inspiratory stridor, choking with feeds and episodes of apnoea over a week. What is the most appropriate first step in management?`,
      options: [
        `Immediate tracheostomy`,
        `Urgent posterior fossa decompression`,
        `Nasogastric feeding and discharge with outpatient review`,
        `Laryngoscopy and referral to ENT for laryngomalacia`,
        `Urgent assessment of shunt function and revision if it has failed`,
      ],
      correctAnswer: 4,
      explanation: `Stridor, dysphagia and apnoea in an infant with myelomeningocele indicate symptomatic Chiari II malformation, the leading cause of death in this group. The first step is always to check shunt function, because raised supratentorial pressure from shunt failure worsens hindbrain herniation and many symptoms resolve after revision. Posterior fossa decompression is considered only if symptoms persist with a working shunt. Tracheostomy may be needed later for severe cases. Attributing stridor to laryngomalacia misses a life-threatening problem.`,
    },
    {
      id: 'q9',
      question: `A 72-year-old retired teacher has a year-long history of slow, shuffling, broad-based gait with difficulty turning, increasing forgetfulness and, recently, urinary urgency with incontinence. CT shows enlarged ventricles with an Evans index of 0.36 and narrow high-convexity sulci. Which test best helps select him for surgery?`,
      options: [
        `Electroencephalography`,
        `Lumbar CSF tap test with removal of 30–50 mL and timed gait assessment before and after`,
        `Serum vitamin B12 and thyroid function only`,
        `Carotid Doppler ultrasound`,
        `Trial of levodopa`,
      ],
      correctAnswer: 1,
      explanation: `The triad of gait disturbance, cognitive decline and urinary incontinence with ventriculomegaly and tight high-convexity sulci suggests idiopathic normal pressure hydrocephalus. A tap test, removing about 30–50 mL of CSF with objective gait testing before and after, helps predict benefit from shunting; extended lumbar drainage is an alternative. B12 and thyroid tests are reasonable to exclude other causes of dementia but do not select surgical candidates. EEG and carotid Doppler are not useful. A levodopa trial addresses Parkinson's disease rather than NPH.`,
    },
    {
      id: 'q10',
      question: `A 26-year-old woman attends the gynaecology clinic planning her second pregnancy. Her first baby had a lumbosacral myelomeningocele. Which recommendation is most appropriate?`,
      options: [
        `Folic acid 0.4 mg daily starting once pregnancy is confirmed`,
        `No supplementation is needed because recurrence is rare`,
        `Folic acid 0.4 mg daily starting one month before conception`,
        `Folic acid 4–5 mg daily from at least one month before conception until 12 weeks of gestation`,
        `Folic acid 5 mg daily only in the third trimester`,
      ],
      correctAnswer: 3,
      explanation: `A previous pregnancy affected by a neural tube defect places her at high risk of recurrence. The MRC Vitamin Study showed that 4 mg folic acid daily from before conception reduced recurrence by about 72%; guidelines recommend 4–5 mg daily from at least one month before conception to 12 weeks. The 0.4 mg dose is for low-risk women. Starting after pregnancy is confirmed is too late because the neural tube closes by about four weeks after conception. Third-trimester supplementation does not prevent NTDs.`,
    },
    {
      id: 'q11',
      question: `A 5-year-old with a VP shunt presents with abdominal distension and pain and a cystic mass in the right lower quadrant on ultrasound around the distal catheter tip. She has a low-grade fever. What is the most likely diagnosis?`,
      options: [
        `Appendiceal abscess unrelated to the shunt`,
        `Abdominal CSF pseudocyst`,
        `Mesenteric cyst`,
        `Ovarian cyst`,
        `Intussusception`,
      ],
      correctAnswer: 1,
      explanation: `A cystic collection around the distal catheter tip in a shunted child is a CSF pseudocyst. It presents with pain, distension, a mass or shunt failure, and is often associated with low-grade infection, so CSF and fluid cultures are needed before relocating or externalising the catheter. An appendiceal abscess would usually be more acutely painful and is not centred on the catheter. Mesenteric and ovarian cysts are unrelated to the shunt. Intussusception presents with colicky pain and a target sign on ultrasound.`,
    },
    {
      id: 'q12',
      question: `A 3-year-old boy is referred with a soft, skin-covered midline mass at the root of the nose present since birth, widened intercanthal distance and a broad nasal bridge. The mass enlarges when he cries. What is the most appropriate next step?`,
      options: [
        `Fine-needle aspiration of the mass in the clinic`,
        `Excision biopsy under local anaesthesia`,
        `Reassurance and review in one year`,
        `Plain skull radiograph and discharge if normal`,
        `CT and MRI of the head before any intervention`,
      ],
      correctAnswer: 4,
      explanation: `A congenital midline nasal-root mass that enlarges with crying, with hypertelorism, strongly suggests a frontoethmoidal (sincipital) encephalocele communicating with the intracranial cavity. CT defines the bony defect and MRI shows the contents and any brain tissue. Needle aspiration or biopsy may cause CSF leak and meningitis and must never precede imaging. A plain radiograph is insufficient. Reassurance is wrong because the lesion needs combined neurosurgical and craniofacial repair.`,
    },
    {
      id: 'q13',
      question: `A 2-year-old girl is noticed to have a hairy patch with a small dimple over the lower lumbar spine, well above the natal cleft. Over the past months she has developed a cavus deformity of the left foot and her mother reports that she now dribbles urine continuously, whereas previously she passed urine in distinct voids. What is the most likely diagnosis?`,
      options: [
        `Occult spinal dysraphism with tethered cord`,
        `Simple coccygeal pit`,
        `Idiopathic talipes equinovarus`,
        `Cerebral palsy`,
        `Pilonidal sinus`,
      ],
      correctAnswer: 0,
      explanation: `A lumbar hairy patch and a dimple above the natal cleft are cutaneous markers of occult spinal dysraphism. Progressive unilateral foot deformity and bladder dysfunction indicate tethered cord syndrome, which needs MRI and surgical untethering. A simple coccygeal pit lies within the natal cleft and is benign. Idiopathic talipes is present at birth and does not cause bladder problems. Cerebral palsy is non-progressive. Pilonidal sinus is a disease of hair-bearing young adults in the natal cleft.`,
    },
    {
      id: 'q14',
      question: `A preterm baby born at 28 weeks weighing 1,050 g develops grade III intraventricular haemorrhage. Serial cranial ultrasound shows progressive ventricular dilatation with a rising head circumference at 3 weeks. The CSF is heavily bloodstained with a very high protein. What is the most appropriate management now?`,
      options: [
        `Immediate VP shunt insertion`,
        `Acetazolamide and furosemide until the ventricles stabilise`,
        `Endoscopic third ventriculostomy`,
        `Insertion of a ventricular access device (or ventriculosubgaleal shunt) as a temporising measure`,
        `No intervention because the dilatation will resolve`,
      ],
      correctAnswer: 3,
      explanation: `Progressive post-haemorrhagic ventricular dilatation in a small preterm infant needs CSF diversion, but a permanent shunt placed into bloody, high-protein CSF in a baby of about 1 kg is likely to block or become infected. A ventricular access device tapped as needed, or a ventriculosubgaleal shunt, temporises until the infant grows and the CSF clears. The International PHVD Drug Trial showed acetazolamide and furosemide were harmful. ETV has a low success rate here. Observation risks brain damage.`,
    },
    {
      id: 'q15',
      question: `A 14-year-old girl complains of occipital headaches brought on by coughing and laughing. On examination there is loss of pain and temperature sensation over both shoulders and upper arms with preserved light touch, and wasting of the small muscles of the right hand. What is the most likely underlying diagnosis?`,
      options: [
        `Chiari II malformation with myelomeningocele`,
        `Idiopathic intracranial hypertension`,
        `Chiari I malformation with syringomyelia`,
        `Dandy–Walker malformation`,
        `Cervical disc prolapse`,
      ],
      correctAnswer: 2,
      explanation: `Tussive occipital headache with cape-distribution dissociated sensory loss and small hand muscle wasting is the classic combination of Chiari I malformation with a cervical syrinx. Treatment of symptomatic cases is foramen magnum decompression. Chiari II is associated with myelomeningocele and presents in infancy with brainstem signs. Idiopathic intracranial hypertension causes headache and papilloedema without sensory signs. Dandy–Walker presents in infancy with hydrocephalus. A disc prolapse causes dermatomal, not dissociated, sensory loss.`,
    },
    {
      id: 'q16',
      question: `A 10-year-old with a VP shunt needs an urgent laparotomy for a perforated appendix with generalised faecal peritonitis. What is the most appropriate handling of the shunt?`,
      options: [
        `Remove the whole shunt permanently because a shunt is never needed after age 10`,
        `Leave the distal catheter in the peritoneum and continue as normal`,
        `Convert to a ventriculoatrial shunt at the same operation`,
        `Tie off the shunt tubing and leave it in place`,
        `Externalise the distal catheter, with neurosurgical involvement, and replace it in the peritoneum once infection has resolved`,
      ],
      correctAnswer: 4,
      explanation: `With gross faecal contamination the peritoneal catheter is at high risk of infection, which could spread to the ventricles. The usual approach, agreed with neurosurgeons, is to externalise the distal catheter and replace it once the peritonitis has resolved and cultures are clear. In a clean or minimally contaminated operation, leaving the catheter alone is acceptable. Placing a new VA shunt during sepsis risks endocarditis. Tying off or removing the shunt in a shunt-dependent child may cause acute hydrocephalus.`,
    },
    {
      id: 'q17',
      question: `An antenatal ultrasound at 20 weeks shows a scalloped frontal bone and a cerebellum curved around the brainstem with an obliterated cisterna magna. Which additional finding would you most expect?`,
      options: [
        `Anencephaly`,
        `Occipital encephalocele`,
        `Holoprosencephaly`,
        `An open spinal neural tube defect`,
        `Vein of Galen malformation`,
      ],
      correctAnswer: 3,
      explanation: `The "lemon sign" (frontal scalloping) and the "banana sign" (cerebellum wrapped around the brainstem from Chiari II hindbrain herniation) are the classic cranial markers of open spina bifida, usually a myelomeningocele. They prompt a careful look at the spine. Anencephaly lacks a cranial vault, so these signs would not be seen. An occipital encephalocele is seen as a sac through a skull defect. Holoprosencephaly shows fused ventricles. A vein of Galen malformation shows a dilated midline vein with flow on Doppler.`,
    },
    {
      id: 'q18',
      question: `A newborn with a thoracolumbar myelomeningocele has no movement at the hips, knees or ankles and a patulous anus. The parents ask about walking. Which statement is the most accurate?`,
      options: [
        `He is most likely to rely on a wheelchair for mobility, with standing frames used for therapy`,
        `He will walk in the community without aids by school age`,
        `He will walk with ankle–foot orthoses only`,
        `Mobility cannot be predicted at all from the neurological level`,
        `Prompt closure of the lesion will restore normal leg function`,
      ],
      correctAnswer: 0,
      explanation: `The functional motor level is the best predictor of mobility in myelomeningocele. A thoracic-level lesion with no hip flexion or knee extension usually means wheelchair mobility, with standing frames and orthoses for therapy and bone health. Community walking with ankle–foot orthoses is expected only with low lumbar or sacral lesions. Closure prevents infection and further damage but does not restore lost function. Saying that mobility cannot be predicted is inaccurate and unhelpful when counselling families.`,
    },
    {
      id: 'q19',
      question: `An 8-month-old infant has a large head (OFC above the 97th centile), a soft anterior fontanelle and entirely normal development. His father also has a large head. Ultrasound shows mildly enlarged ventricles and widened subarachnoid spaces over the frontal lobes. What is the most appropriate management?`,
      options: [
        `Ventriculoperitoneal shunt`,
        `Endoscopic third ventriculostomy`,
        `Clinical follow-up with serial head circumference and developmental assessment`,
        `Oral acetazolamide`,
        `Subdural tap to drain the extra-axial fluid`,
      ],
      correctAnswer: 2,
      explanation: `A developmentally normal infant with macrocephaly, a soft fontanelle, a family history of large heads and prominent frontal subarachnoid spaces has benign enlargement of the subarachnoid spaces (benign external hydrocephalus). It resolves by about two years and needs only follow-up of head growth and development. Shunting, ETV and subdural taps are unnecessary invasive procedures with real risks. Acetazolamide has no role. Surgery would be reconsidered only if development stalled or symptoms of raised pressure appeared.`,
    },
    {
      id: 'q20',
      question: `During endoscopic third ventriculostomy, the surgeon perforates the floor of the third ventricle. Injury to which structure is the most feared immediately life-threatening complication?`,
      options: [
        `Fornix`,
        `Basilar artery`,
        `Oculomotor nerve`,
        `Pituitary stalk`,
        `Thalamostriate vein`,
      ],
      correctAnswer: 1,
      explanation: `The tip of the basilar artery lies immediately beneath the floor of the third ventricle behind the dorsum sellae. Its injury causes catastrophic haemorrhage and is the most feared complication of ETV, which is why the perforation is made in the midline just anterior to the mammillary bodies. Fornix injury at the foramen of Monro causes memory problems. Oculomotor nerve and pituitary stalk injury cause palsy and endocrine disturbance. The thalamostriate vein is a landmark at the foramen of Monro, not at the floor.`,
    },
    {
      id: 'q21',
      question: `A 35-year-old man who had a ventriculoatrial shunt placed in childhood presents with months of low-grade fever, anaemia, splenomegaly, haematuria and proteinuria with oedema. Blood cultures grow coagulase-negative staphylococci. What is the most likely diagnosis?`,
      options: [
        `IgA nephropathy`,
        `Post-streptococcal glomerulonephritis`,
        `Lupus nephritis`,
        `Shunt nephritis from chronic infection of the ventriculoatrial shunt`,
        `Typhoid fever`,
      ],
      correctAnswer: 3,
      explanation: `Chronic low-grade infection of a ventriculoatrial shunt with coagulase-negative staphylococci causes persistent bacteraemia and an immune complex glomerulonephritis known as shunt nephritis, with fever, anaemia, splenomegaly, haematuria and proteinuria. Treatment is removal of the shunt, antibiotics and alternative CSF diversion, after which the renal lesion usually improves. IgA nephropathy and post-streptococcal disease do not produce staphylococcal bacteraemia. Lupus would need serological evidence. Typhoid would grow Salmonella.`,
    },
    {
      id: 'q22',
      question: `A 7-day-old baby with myelomeningocele underwent closure on day two. The wound now has a fluctuant swelling and is leaking clear fluid. Head circumference has increased by 2 cm in five days and the fontanelle is full. What is the most likely explanation?`,
      options: [
        `Wound infection requiring only oral antibiotics`,
        `Developing hydrocephalus causing CSF pressure on the repair`,
        `Seroma, which will resolve spontaneously`,
        `Allergic reaction to suture material`,
        `Tethered cord syndrome`,
      ],
      correctAnswer: 1,
      explanation: `After myelomeningocele closure the CSF leak that previously decompressed the system is sealed, and hydrocephalus often declares itself. Rising head circumference, a full fontanelle and a CSF leak or pseudomeningocele at the wound are typical. Management is imaging and CSF diversion (shunt or ETV/CPC) with repair of the leak, because the leak will not stop while pressure is high and carries a high meningitis risk. Infection and seroma do not explain the head growth. Tethered cord presents later in childhood.`,
    },
    {
      id: 'q23',
      question: `A 4-month-old boy has hydrocephalus. MRI shows a large cystic fourth ventricle continuous with an enlarged posterior fossa, an upwardly rotated hypoplastic cerebellar vermis and elevation of the torcula. What is the diagnosis?`,
      options: [
        `Mega cisterna magna`,
        `Chiari II malformation`,
        `Posterior fossa arachnoid cyst`,
        `Aqueductal stenosis`,
        `Dandy–Walker malformation`,
      ],
      correctAnswer: 4,
      explanation: `The triad of cystic dilatation of the fourth ventricle, vermian hypoplasia with upward rotation, and an enlarged posterior fossa with elevated torcula defines the Dandy–Walker malformation, which often causes hydrocephalus in infancy. Mega cisterna magna has a normal vermis and fourth ventricle. A posterior fossa arachnoid cyst displaces a normally formed vermis. Chiari II has a small posterior fossa with downward herniation. Aqueductal stenosis leaves the fourth ventricle small.`,
    },
    {
      id: 'q24',
      question: `A 5-year-old shunt-dependent child has recurrent episodes of severe headache and vomiting lasting hours, resolving spontaneously. Repeated CT scans during episodes show very small, slit-like ventricles. Shunt series radiographs are normal. What is the most likely diagnosis?`,
      options: [
        `Slit ventricle syndrome`,
        `Migraine unrelated to the shunt`,
        `Arrested hydrocephalus no longer requiring the shunt`,
        `Shunt disconnection`,
        `Idiopathic intracranial hypertension`,
      ],
      correctAnswer: 0,
      explanation: `Slit ventricle syndrome occurs in long-term shunted children whose stiff, small ventricles collapse around the catheter, causing intermittent obstruction and episodes of raised ICP, even though imaging shows slit ventricles. Management may include ICP monitoring, valve upgrade or anti-siphon devices, ETV or cranial expansion. Migraine is a diagnosis of exclusion here. Arrested hydrocephalus would not cause recurrent raised pressure. Disconnection would show on the shunt series. IIH is not diagnosed in a shunted child with this history.`,
    },
    {
      id: 'q25',
      question: `A 6-month-old with severe multiloculated post-meningitic hydrocephalus has CSF that still contains 150 white cells per cubic millimetre and a protein of 3 g/L, with a positive culture two weeks ago. The head is enlarging rapidly. Which is the most appropriate next step?`,
      options: [
        `Immediate VP shunt with a single ventricular catheter`,
        `Lumboperitoneal shunt`,
        `External ventricular drainage or a ventricular reservoir, antibiotics, and definitive diversion once CSF is sterile`,
        `Endoscopic third ventriculostomy alone as the definitive procedure`,
        `Oral acetazolamide and discharge`,
      ],
      correctAnswer: 2,
      explanation: `The CSF is still inflamed and recently infected with a very high protein, so a permanent shunt now would almost certainly become infected or block. Temporary drainage with an EVD or a reservoir, with antibiotics, controls pressure until the CSF is sterile, after which definitive diversion is planned, often with endoscopic fenestration of loculations. A single catheter would drain only one compartment. A lumboperitoneal shunt is unsuitable. ETV alone has a low chance of success in a young infant with post-infectious hydrocephalus.`,
    },
  ],
};

export default article;
