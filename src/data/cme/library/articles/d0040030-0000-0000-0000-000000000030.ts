import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Subarachnoid Haemorrhage: Diagnosis, Emergency Care and Definitive Management`,

  overview: `Subarachnoid haemorrhage (SAH) is bleeding into the subarachnoid space, the cerebrospinal fluid (CSF) filled compartment between the arachnoid mater and the pia mater that surrounds the brain and spinal cord. Head injury is the commonest cause of subarachnoid blood overall, but when clinicians speak of "subarachnoid haemorrhage" as a disease they usually mean spontaneous (non-traumatic) SAH, and about 85% of spontaneous SAH is caused by rupture of an intracranial aneurysm. Aneurysmal SAH accounts for only about 5% of all strokes, yet it strikes people at a younger age than ischaemic stroke, typically in the fifth and sixth decades, and it kills or disables a large proportion of those it affects. Because of this, the loss of productive years of life from SAH is comparable with that from ischaemic stroke.

SAH is a surgical and neurocritical care emergency in which outcome depends heavily on what happens in the first hours and days. The patient who walks into an emergency department with a sudden severe headache and who is correctly diagnosed, resuscitated, given nimodipine and has the aneurysm secured early has a good chance of returning to normal life. The same patient, sent home with "migraine" or "malaria" and readmitted comatose after a rebleed, frequently dies. Missed diagnosis of the small "warning" bleed remains one of the commonest and most consequential diagnostic errors in emergency medicine.

The management of SAH has changed greatly over the past three decades. Endovascular coiling has joined, and in many centres replaced, surgical clipping as the main way of securing a ruptured aneurysm. Prophylactic "triple-H" therapy has been abandoned. Delayed cerebral ischaemia is now understood as a multifactorial process rather than simple arterial spasm. Several drugs that looked promising (magnesium, statins, clazosentan, tranexamic acid) have failed to improve functional outcome in large trials, leaving oral nimodipine as the only drug with proven outcome benefit.

In Nigeria and much of West Africa the main challenges are late presentation, misdiagnosis, the cost and availability of CT scanning, the scarcity of catheter angiography and endovascular services, and the small number of neurosurgeons and neurocritical care beds. Every doctor who works in an emergency department, a general surgical unit or a medical ward must therefore be able to recognise SAH, start correct early treatment and arrange timely referral, while the neurosurgical resident must master grading, imaging interpretation, the choice between clipping and coiling, and the management of hydrocephalus, delayed cerebral ischaemia and the medical complications.

This lecture covers the definitions, epidemiology, anatomy and pathophysiology of SAH, the clinical presentation and the decision rules that help identify it, investigations and their interpretation, the grading systems, the emergency and definitive management of the aneurysm, the prevention and treatment of the main complications, non-aneurysmal causes, special groups and practice in resource-limited settings.`,

  learningObjectives: [
    `Define subarachnoid haemorrhage, distinguish traumatic from spontaneous SAH, and list the aneurysmal and non-aneurysmal causes of spontaneous SAH.`,
    `Describe the anatomy of the circle of Willis, the common sites of saccular aneurysms and the pathophysiology of aneurysm formation, rupture and early brain injury.`,
    `Recognise the clinical presentation of SAH, including the sentinel headache, and apply the Ottawa SAH rule to decide which patients with acute headache need investigation.`,
    `Choose and interpret investigations for suspected SAH: non-contrast CT, lumbar puncture with xanthochromia, CT angiography and digital subtraction angiography.`,
    `Grade SAH with the WFNS and Hunt and Hess scales and the modified Fisher scale, and explain the prognostic meaning of each.`,
    `Outline the emergency management of aneurysmal SAH, including airway, blood pressure, nimodipine, analgesia, reversal of anticoagulation and referral.`,
    `Compare surgical clipping and endovascular coiling, summarise the evidence from ISAT, and explain the factors that guide the choice for an individual aneurysm.`,
    `Diagnose and manage the major complications: rebleeding, acute and chronic hydrocephalus, delayed cerebral ischaemia, hyponatraemia, seizures and cardiopulmonary complications.`,
    `Adapt the care of SAH to resource-limited settings and to special groups, including pregnant women, children, the elderly and patients with sickle cell disease.`,
  ],

  sections: [
    {
      title: `Definitions and classification`,
      content: `Subarachnoid haemorrhage is the presence of blood within the subarachnoid space. Clinically it is useful to separate SAH by cause, because cause determines the risk of rebleeding, the investigations needed and the treatment.

| Category | Main causes | Approximate share of spontaneous SAH |
|---|---|---|
| Traumatic SAH | Head injury (cortical contusion, tearing of cortical vessels) | Not counted; the commonest cause of SAH overall |
| Aneurysmal SAH | Ruptured saccular (berry) aneurysm; rarely fusiform, dissecting or mycotic aneurysm | About 85% |
| Perimesencephalic non-aneurysmal SAH | Probably venous bleeding in the prepontine and interpeduncular cisterns | About 10% |
| Other non-aneurysmal causes | AVM, dural AV fistula, arterial dissection, RCVS, cerebral amyloid angiopathy, vasculitis, moyamoya (including sickle cell vasculopathy), pituitary apoplexy, coagulopathy, cocaine, tumours | About 5% |

The term "aneurysmal SAH" (aSAH) is used for haemorrhage proven to come from an aneurysm. "Angiogram-negative SAH" describes spontaneous SAH in which the first angiographic study shows no cause; it includes the benign perimesencephalic pattern and a diffuse pattern that may still hide a small aneurysm.`,
      subsections: [
        {
          title: `Types of intracranial aneurysm`,
          content: `- **Saccular (berry) aneurysms** are rounded outpouchings with a neck, arising at arterial branch points on or near the circle of Willis. They cause the great majority of aneurysmal SAH.
- **Fusiform aneurysms** are dilatations of the whole circumference of a segment of artery, usually the vertebrobasilar system, associated with atherosclerosis or connective tissue disease. They more often cause mass effect or ischaemia than rupture.
- **Dissecting aneurysms** follow a tear in the intima, most often of the intradural vertebral artery; dissections that extend intradurally can present with SAH and have a high early rebleeding rate.
- **Mycotic (infective) aneurysms** arise on distal branches, typically of the middle cerebral artery, from septic emboli in infective endocarditis. They are relevant in Nigeria, where rheumatic heart disease and endocarditis remain common.
- **Traumatic aneurysms** follow penetrating or closed head injury and are often false aneurysms.
- **Giant aneurysms** are those 25 mm or more in diameter; they behave differently, often presenting with mass effect.`,
        },
        {
          title: `Why the distinction matters`,
          content: `The aneurysm that has bled once is at high risk of bleeding again within hours to days, and a second bleed carries a very high mortality. By contrast, perimesencephalic non-aneurysmal SAH has an excellent prognosis and almost never rebleeds. A diagnosis of "SAH" is therefore incomplete until the cause has been sought by vascular imaging. Labelling a patient with spontaneous SAH as "traumatic" because he fell when he collapsed is a classic error: the collapse was the result of the bleed, not its cause.`,
        },
      ],
    },
    {
      title: `Epidemiology and risk factors`,
      content: `The worldwide incidence of aneurysmal SAH is in the region of 6–9 per 100,000 person-years, with marked regional variation. A large meta-analysis of population-based studies found that incidence has fallen over recent decades, in parallel with falling blood pressure and smoking rates, and is highest in Japan and Finland. Women are affected more often than men, especially after the menopause, and the mean age at onset is about 50–55 years, much younger than for other forms of stroke.

Unruptured intracranial aneurysms are common. A systematic review estimated the prevalence in adults without specific risk factors at about 3%, so the great majority of aneurysms never rupture. The challenge of preventive treatment is to identify the minority that will.`,
      subsections: [
        {
          title: `Data from Nigeria and West Africa`,
          content: `Reliable population-based incidence figures for SAH in Nigeria do not exist. Published Nigerian and West African evidence comes mainly from hospital series and stroke registries, which describe spontaneous SAH as a small proportion of stroke admissions, a predominance of hypertension among affected patients, frequent late presentation, and limited access to angiography so that many patients never have the cause defined. Hospital mortality in these series is high. The true incidence is almost certainly underestimated, because patients who die before reaching hospital, those misdiagnosed as having meningitis, malaria or "hypertensive headache", and those never scanned are not counted. Clinicians should not assume that SAH is rare in African patients; hypertension, the strongest modifiable risk factor, is highly prevalent and often untreated in Nigeria.`,
        },
        {
          title: `Risk factors for aneurysm formation and rupture`,
          content: `| Type | Risk factor | Comment |
|---|---|---|
| Modifiable | Hypertension | The most important modifiable factor; common and often untreated in West Africa |
| Modifiable | Cigarette smoking | Strong, dose-related; also linked to aneurysm growth and multiplicity |
| Modifiable | Heavy alcohol use | Binge drinking increases risk |
| Modifiable | Sympathomimetic drugs | Cocaine and amphetamines can precipitate rupture |
| Non-modifiable | Female sex | Particularly after the menopause |
| Non-modifiable | Family history | Two or more first-degree relatives with aneurysm or SAH defines familial aneurysm |
| Non-modifiable | Autosomal dominant polycystic kidney disease | Prevalence of aneurysms several times that of the general population |
| Non-modifiable | Vascular Ehlers–Danlos syndrome (type IV), fibromuscular dysplasia, coarctation of the aorta | Connective tissue and vascular disorders |
| Aneurysm features | Size, site, irregular shape, daughter sac, growth on follow-up, previous SAH from another aneurysm | Used in the PHASES and UIATS tools |

Exertion, straining, sexual intercourse and emotional stress commonly precede rupture, but a large proportion of bleeds occur at rest or during sleep.`,
        },
      ],
    },
    {
      title: `Surgical anatomy`,
      content: `The subarachnoid space contains CSF, the major cerebral arteries and veins, and the cranial nerves as they cross from brainstem to skull base. It is expanded at the base of the brain into cisterns: the suprasellar (chiasmatic), interpeduncular, prepontine, ambient and quadrigeminal cisterns, the cisterna magna and the Sylvian fissures. The distribution of blood within these cisterns on CT often points to the site of the ruptured aneurysm.

The circle of Willis is an anastomotic ring at the base of the brain. Anteriorly the two anterior cerebral arteries (A1 segments) are joined by the anterior communicating artery (AComA). Each internal carotid artery (ICA) gives off the ophthalmic artery, the posterior communicating artery (PComA) and the anterior choroidal artery before dividing into the anterior and middle cerebral arteries. Posteriorly the two vertebral arteries unite to form the basilar artery, which ends by dividing into the two posterior cerebral arteries, each joined to the ICA by a PComA. A complete, symmetrical circle is present in only a minority of people; hypoplasia of an A1 segment or a PComA is common and alters haemodynamic stress, which is relevant to aneurysm formation and to collateral flow when an artery is occluded.`,
      subsections: [
        {
          title: `Common aneurysm sites`,
          content: `About 85% of saccular aneurysms arise from the anterior (carotid) circulation and 10–15% from the posterior (vertebrobasilar) circulation. Around one in five patients has more than one aneurysm.

| Site | Approximate frequency | Typical clinical or CT clue |
|---|---|---|
| Anterior communicating artery complex | About 30% | Blood in the interhemispheric fissure; frontal haematoma; rupture into the third ventricle or lamina terminalis; abulia and memory disturbance |
| Posterior communicating artery origin on the ICA | About 25% | Painful oculomotor (third nerve) palsy with a dilated pupil |
| Middle cerebral artery bifurcation | About 20% | Sylvian fissure blood; temporal lobe haematoma; hemiparesis, dysphasia |
| Basilar tip and other posterior circulation sites | About 10–15% | Prepontine and interpeduncular blood; early coma; fourth ventricular blood |
| Posterior inferior cerebellar artery origin | Small proportion | Blood in the fourth ventricle and cisterna magna |
| ICA bifurcation, ophthalmic and other sites | Remainder | Ophthalmic aneurysms may compress the optic nerve |

The cranial nerve relationships explain some classic signs. The oculomotor nerve passes between the posterior cerebral and superior cerebellar arteries and runs alongside the PComA, so an expanding PComA aneurysm compresses it. Because the pupillomotor fibres lie superficially on the nerve, compression affects the pupil early, which distinguishes it from the pupil-sparing third nerve palsy of diabetic microvascular infarction.`,
        },
        {
          title: `CSF pathways relevant to SAH`,
          content: `CSF formed by the choroid plexus flows from the lateral ventricles through the foramina of Monro, the third ventricle and the cerebral aqueduct into the fourth ventricle, leaves through the foramina of Luschka and Magendie into the basal cisterns, and is absorbed mainly through the arachnoid granulations into the dural venous sinuses. Blood can obstruct this pathway at two levels: intraventricular clot blocks the aqueduct or fourth ventricle outlets (obstructive hydrocephalus), while blood and the subsequent inflammation in the cisterns and arachnoid granulations impair absorption (communicating hydrocephalus). Both forms occur after SAH.`,
        },
      ],
    },
    {
      title: `Pathophysiology`,
      content: `Saccular aneurysms are acquired lesions that develop at arterial bifurcations, where haemodynamic shear stress and the impact of the flow jet are greatest. Cerebral arteries have a thin adventitia, no external elastic lamina and little supporting tissue in the subarachnoid space. At branch points the tunica media is often deficient, and under repeated haemodynamic stress the internal elastic lamina fragments, an inflammatory response with macrophage infiltration and matrix degradation develops, smooth muscle cells are lost and the wall thins and bulges. The aneurysm wall is eventually composed largely of intima and adventitia, and rupture usually occurs through the dome.`,
      subsections: [
        {
          title: `Events at the moment of rupture`,
          content: `When the aneurysm ruptures, arterial blood is forced into the subarachnoid space under arterial pressure. Intracranial pressure (ICP) rises abruptly, sometimes to levels approaching the mean arterial pressure, so that cerebral perfusion pressure falls towards zero and global cerebral blood flow transiently ceases. This produces the sudden headache, the transient loss of consciousness that many patients describe, and in severe cases sudden death. The rise in ICP and the clot around the rupture point help to stop the bleeding; the clot is fragile and is lysed over the following days, which is one reason why rebleeding is common if the aneurysm is not secured.`,
        },
        {
          title: `Early brain injury`,
          content: `The term "early brain injury" describes the damage that occurs within the first 72 hours, before delayed ischaemia sets in. It results from the global ischaemia of the ictus, raised ICP, direct toxicity of blood and its breakdown products, cerebral oedema, disruption of the blood–brain barrier, inflammation and neuronal apoptosis. Early brain injury explains much of the poor outcome of patients who arrive in poor clinical grade, and it is the main target of future neuroprotective treatments.`,
        },
        {
          title: `Delayed cerebral ischaemia`,
          content: `Delayed cerebral ischaemia (DCI) occurs typically from the third to the fourteenth day after the bleed and is the main preventable cause of death and disability in patients who survive the initial haemorrhage. For decades it was attributed entirely to angiographic vasospasm, the delayed narrowing of large cerebral arteries caused by oxyhaemoglobin and other breakdown products of the cisternal clot acting on the arterial wall. Vasospasm is seen on angiography in up to two thirds of patients, but only a smaller proportion develop clinical deficits, and some patients develop infarcts in territories without vasospasm. The current view is that DCI is multifactorial:

- large artery vasospasm, driven by haemoglobin breakdown products, endothelin release and loss of nitric oxide;
- microvascular dysfunction and microvascular spasm;
- microthrombosis from activation of coagulation and platelets;
- cortical spreading depolarisations with inverse (vasoconstrictive) haemodynamic responses;
- impaired cerebral autoregulation and inflammation.

The amount of blood in the cisterns is the strongest predictor of vasospasm and DCI, which is the basis of the Fisher and modified Fisher scales.`,
        },
        {
          title: `Systemic effects of SAH`,
          content: `SAH causes a massive catecholamine surge. This produces hypertension, cardiac arrhythmias, ECG changes (deep T-wave inversion, QT prolongation, ST changes), troponin release and in some patients a reversible stress cardiomyopathy ("neurogenic stunned myocardium", resembling takotsubo cardiomyopathy) with heart failure and hypotension. Neurogenic pulmonary oedema can occur within hours. Hypothalamic disturbance leads to fever and to disorders of sodium and water balance, particularly cerebral salt wasting. Hyperglycaemia and leucocytosis are common and correlate with severity.`,
        },
      ],
    },
    {
      title: `Clinical presentation`,
      content: `The cardinal symptom of SAH is a sudden, severe headache. Patients typically describe it as the worst headache of their life, often "like being hit on the head", reaching maximum intensity instantly or within a minute (a "thunderclap" headache). Onset is often during exertion, straining, coitus or emotional stress, but it may occur at rest or in sleep. The headache is usually generalised or occipital and is followed by nausea and vomiting.

Other features include transient or prolonged loss of consciousness, seizures at onset, neck pain and stiffness, photophobia, confusion, agitation, focal neurological deficits and coma. About one in ten patients dies before reaching medical care.`,
      subsections: [
        {
          title: `Symptoms and signs`,
          content: `- **Meningism** (neck stiffness, photophobia, positive Kernig sign) develops over several hours as blood breaks down in the CSF. It may be absent in the first hours and in deeply comatose patients, so its absence does not exclude SAH.
- **Altered consciousness** ranges from drowsiness to deep coma and is the main determinant of clinical grade and prognosis.
- **Focal signs** include a third nerve palsy (PComA, or basilar tip, aneurysm, or uncal herniation), hemiparesis and dysphasia (MCA aneurysm with temporal haematoma), abulia and leg weakness (AComA aneurysm), and a sixth nerve palsy as a false localising sign of raised ICP.
- **Fundoscopy** may show papilloedema, or subhyaloid (preretinal) haemorrhages; intraocular haemorrhage (subhyaloid, intraretinal or vitreous) occurring with SAH is called Terson syndrome and is associated with higher grade and worse outcome. Fundoscopy should be part of every examination of a patient with a severe headache.
- **Cardiovascular signs** include marked hypertension, arrhythmias and features of heart failure.
- **Fever** may develop after the first day as a reaction to subarachnoid blood, which leads to confusion with meningitis.`,
        },
        {
          title: `The sentinel headache`,
          content: `A proportion of patients, estimated in different series as between one in ten and four in ten, report a sudden unusual headache in the days or weeks before the major haemorrhage. This "sentinel" or "warning" headache is thought to represent a small leak from the aneurysm. It may resolve within a day, and the patient may be well at examination with no meningism. These are the patients most at risk of being sent home, and their recognition offers the best opportunity to secure the aneurysm before a devastating rebleed. Any patient with a sudden severe headache, especially the first or worst of its kind, deserves evaluation for SAH even if the headache has eased.`,
        },
        {
          title: `Applying the Ottawa SAH rule`,
          content: `The Ottawa SAH rule was derived and validated in Canadian emergency departments for alert patients (older than 15 years, GCS 15) with a new, severe, non-traumatic headache that reached maximum intensity within an hour. Patients need investigation for SAH if they have any one of:

- age 40 years or older;
- neck pain or stiffness;
- witnessed loss of consciousness;
- onset during exertion;
- thunderclap headache (instantly peaking pain);
- limited neck flexion on examination.

The rule was designed to be highly sensitive and so has low specificity. It does not apply to patients with new neurological deficits, previous aneurysms, previous SAH, known brain tumours or recurrent headaches of the same character (three or more episodes over six months or more). It helps a clinician decide who can safely avoid investigation; it does not replace clinical judgement.`,
        },
        {
          title: `Differential diagnosis of thunderclap headache`,
          content: `| Condition | Distinguishing features | Key investigation |
|---|---|---|
| Aneurysmal SAH | Instant severe headache, meningism, reduced consciousness | Non-contrast CT; LP if CT negative; CTA |
| Reversible cerebral vasoconstriction syndrome | Recurrent thunderclap headaches over days to weeks; postpartum or serotonergic drugs; convexity SAH | CTA or MRA showing segmental "string of beads" narrowing that resolves within 3 months |
| Cerebral venous sinus thrombosis | Headache, seizures, papilloedema; puerperium, oral contraceptives, dehydration, sickle cell disease | CT or MR venography |
| Cervical artery dissection | Neck pain, Horner syndrome, ischaemic symptoms | CTA or MRA of neck vessels |
| Pituitary apoplexy | Visual loss, ophthalmoplegia, hypopituitarism; known or unknown adenoma | MRI of the pituitary; cortisol |
| Intracerebral haemorrhage | Focal deficit predominates | Non-contrast CT |
| Acute hypertensive encephalopathy or PRES, eclampsia | Very high BP, seizures, visual disturbance; pregnancy | MRI; BP; urinalysis |
| Bacterial meningitis | Fever from the start, more gradual onset, purpura | LP with CSF microscopy and culture |
| Primary thunderclap, coital or exertional headache | Diagnosis of exclusion | Normal CT, LP and vascular imaging |

In Nigerian practice, severe headache with fever and neck stiffness is often treated as meningitis or cerebral malaria. Both are important, but the history of an instant onset should always prompt a CT scan before lumbar puncture where possible.`,
        },
      ],
    },
    {
      title: `Investigations and their interpretation`,
      content: `The diagnostic pathway has three questions: is there blood in the subarachnoid space, where has it come from, and how ill is the patient? The first is answered by CT and, if needed, lumbar puncture; the second by vascular imaging; the third by clinical grading, blood tests, ECG and echocardiography.`,
      subsections: [
        {
          title: `Non-contrast CT of the head`,
          content: `Non-contrast CT is the first investigation. Fresh blood appears hyperdense in the basal cisterns, Sylvian and interhemispheric fissures, cortical sulci and ventricles. The sensitivity of modern CT is very high early on: in a large prospective Canadian study, CT performed within 6 hours of headache onset and read by an experienced radiologist detected all cases of SAH. Sensitivity falls progressively thereafter as blood is cleared and becomes isodense, so that by a week after the bleed a substantial proportion of CT scans are normal.

CT also shows:
- the distribution of blood, which suggests the aneurysm site;
- intracerebral haematoma, intraventricular haemorrhage and subdural blood;
- hydrocephalus (dilated temporal horns, rounded third ventricle);
- cerebral oedema and early infarction;
- the amount of cisternal blood, used for the Fisher and modified Fisher grades.

Small amounts of blood can be missed, especially in the posterior fossa and interpeduncular cistern, on scanners of poor quality or when the patient has a low haematocrit (as in severe anaemia, which is common in our setting and makes blood less dense).`,
        },
        {
          title: `Lumbar puncture`,
          content: `If CT is negative but SAH is still suspected, lumbar puncture is performed, provided there is no contraindication. Many guidelines now accept that a negative CT within 6 hours of onset, read by an experienced radiologist on a modern scanner, makes LP unnecessary in a patient with a normal neurological examination, but LP remains necessary when the scan was later, of poor quality or reported by a less experienced reader.

- **Timing:** wait at least 12 hours after the onset of headache, because xanthochromia (yellow discolouration from bilirubin produced by haemoglobin breakdown) takes up to 12 hours to develop and allows a true bleed to be distinguished from a traumatic tap. Xanthochromia usually persists for about 2 weeks.
- **Opening pressure** should be measured; it is often raised in SAH and in venous sinus thrombosis.
- **Sample handling:** the sample for xanthochromia should be the last one collected, protected from light and centrifuged promptly.
- **Interpretation:** spectrophotometry is more sensitive than visual inspection, but where it is not available visual inspection of a centrifuged sample against a white background is used, accepting a lower sensitivity. A falling red cell count from the first to the last tube suggests a traumatic tap but is unreliable on its own.
- **Other CSF tests:** cell count, glucose, protein and Gram stain help exclude meningitis.`,
        },
        {
          title: `Vascular imaging`,
          content: `Once SAH is confirmed, the cause must be found.

| Modality | Strengths | Limitations |
|---|---|---|
| CT angiography (CTA) | Fast, widely available, done straight after the diagnostic CT; high sensitivity for aneurysms larger than about 3 mm; shows bony anatomy for surgical planning | Lower sensitivity for very small aneurysms; contrast load; bone artefact near the skull base |
| Digital subtraction angiography (DSA) with 3D rotational imaging | Gold standard; dynamic information; defines neck, branches and collateral flow; can proceed directly to coiling | Invasive; small risk of stroke and groin or radial complications; limited availability in Nigeria |
| MR angiography (MRA) | No radiation or iodinated contrast; useful in pregnancy and for follow-up of coiled aneurysms | Less available; long acquisition; unsuitable for unstable patients |

If CTA shows a clear aneurysm that explains the blood distribution, many centres proceed to treatment without DSA, or perform DSA only at the time of coiling. If CTA is negative in diffuse aneurysmal-pattern SAH, DSA is indicated, and if DSA is also negative it is usually repeated after about 1–2 weeks, as vasospasm or thrombus may have hidden a small aneurysm. In the typical perimesencephalic pattern with a good-quality negative CTA, many centres consider further angiography unnecessary.`,
        },
        {
          title: `Supporting investigations`,
          content: `- Full blood count, coagulation screen, urea, electrolytes (especially sodium), glucose, magnesium and blood group with cross-match before surgery.
- Troponin and a 12-lead ECG, with echocardiography if there are ECG changes, a raised troponin, heart failure or hypotension.
- Chest radiograph for aspiration and neurogenic pulmonary oedema.
- Pregnancy test in women of reproductive age.
- Haemoglobin electrophoresis in patients of African ancestry with unexplained SAH, stroke or moyamoya changes, to identify sickle cell disease.
- Blood cultures and echocardiography if a mycotic aneurysm is suspected.`,
        },
      ],
    },
    {
      title: `Grading systems and prognostic scales`,
      content: `Grading on admission serves three purposes: it predicts outcome, guides the urgency and type of treatment, and allows comparison between units and trials. Clinical grading should be repeated after resuscitation, after treatment of hydrocephalus and after seizures, because the grade measured in a post-ictal or hydrocephalic patient may be worse than the grade the brain would otherwise justify.`,
      subsections: [
        {
          title: `WFNS grading scale`,
          content: `The World Federation of Neurosurgical Societies (WFNS) scale is based on the Glasgow Coma Scale and the presence of a major focal motor deficit. It is the most widely used scale because the GCS is reproducible.

| WFNS grade | GCS | Major motor deficit |
|---|---|---|
| I | 15 | Absent |
| II | 13–14 | Absent |
| III | 13–14 | Present |
| IV | 7–12 | Present or absent |
| V | 3–6 | Present or absent |

Grades I–III are usually called "good grade" and grades IV–V "poor grade".`,
        },
        {
          title: `Hunt and Hess scale`,
          content: `The Hunt and Hess scale (1968) was developed to estimate surgical risk. It is easy to use at the bedside, but terms such as "drowsy" and "stupor" are subjective.

| Grade | Clinical description |
|---|---|
| I | Asymptomatic, or mild headache and slight neck stiffness |
| II | Moderate to severe headache, neck stiffness, no neurological deficit other than a cranial nerve palsy |
| III | Drowsiness, confusion or mild focal deficit |
| IV | Stupor, moderate to severe hemiparesis, possible early decerebrate rigidity and vegetative disturbance |
| V | Deep coma, decerebrate rigidity, moribund appearance |

Serious systemic disease (such as hypertension, diabetes, severe atherosclerosis or chronic lung disease) or severe vasospasm on angiography moves the patient up one grade in the original description.`,
        },
        {
          title: `Fisher and modified Fisher scales`,
          content: `The Fisher scale (1980) graded the amount of blood on CT to predict vasospasm; its paradox is that grade 4 (intracerebral or intraventricular clot with little cisternal blood) carries less risk of vasospasm than grade 3, an inconsistency that the modified Fisher scale corrects. The modified scale counts thick cisternal blood and intraventricular blood as separate, additive risk factors and is now preferred.

| Modified Fisher grade | CT appearance | Risk of symptomatic vasospasm |
|---|---|---|
| 0 | No SAH, no IVH | Lowest |
| 1 | Thin (focal or diffuse) SAH, no IVH | Low |
| 2 | Thin SAH with IVH in both lateral ventricles | Moderate |
| 3 | Thick SAH (filling at least one cistern or fissure), no IVH | Higher |
| 4 | Thick SAH with IVH in both lateral ventricles | Highest |

The risk of vasospasm rises with each grade, so patients with thick cisternal blood need the closest monitoring for DCI between the third and fourteenth days.`,
        },
        {
          title: `Outcome measures`,
          content: `Outcome after SAH is usually reported on the modified Rankin Scale (0 no symptoms, 6 dead) or the Glasgow Outcome Scale. Neuropsychological outcome matters greatly: even patients with "good" outcomes on these scales commonly have problems with memory, concentration, mood, fatigue and return to work.`,
        },
      ],
    },
    {
      title: `Emergency management`,
      content: `The aims of emergency management are to resuscitate, to prevent secondary brain injury, to prevent rebleeding until the aneurysm is secured, to start nimodipine and to transfer the patient as quickly as possible to a centre able to treat the aneurysm. Every patient with confirmed or strongly suspected aneurysmal SAH should be discussed with a neurosurgical unit without delay.`,
      subsections: [
        {
          title: `Step-by-step initial management`,
          content: `1. **Airway and breathing:** intubate patients with GCS 8 or less, those unable to protect the airway, those with respiratory failure or neurogenic pulmonary oedema, and those who are agitated and need imaging. Aim for normal oxygenation and normocapnia (PaCO2 about 4.5–5.0 kPa); brief hyperventilation is reserved for impending herniation as a bridge to definitive treatment.
2. Circulation: establish intravenous access, give isotonic crystalloid (0.9% sodium chloride) to maintain euvolaemia, and avoid hypotonic fluids such as dextrose solutions, which worsen cerebral oedema and hyponatraemia.
3. Neurological assessment: record the GCS, pupils and focal signs and assign WFNS and Hunt and Hess grades; reassess frequently.
4. Blood pressure: treat severe hypertension while the aneurysm is unsecured (see below), while avoiding hypotension.
5. Nimodipine: start oral nimodipine as soon as possible.
6. Analgesia and antiemesis: paracetamol and titrated opioids, with an antiemetic; avoid non-steroidal anti-inflammatory drugs and aspirin before the aneurysm is secured.
7. Bed rest and nursing care: head of bed elevated about 30 degrees, quiet environment, stool softeners to avoid straining, and intermittent pneumatic compression for VTE prophylaxis.
8. Correct coagulopathy: stop anticoagulants and antiplatelet drugs; reverse warfarin with vitamin K and prothrombin complex concentrate (or fresh frozen plasma where concentrate is unavailable); use specific reversal agents for direct oral anticoagulants where available.
9. Treat hydrocephalus: if the patient is drowsy with ventricular dilatation, arrange urgent external ventricular drainage.
10. Monitor and correct: glucose, sodium, temperature, ECG and oxygen saturation.
11. Refer and transfer: to a neurosurgical centre with access to angiography and aneurysm treatment, with a nurse or doctor escort able to manage the airway.`,
        },
        {
          title: `Blood pressure before the aneurysm is secured`,
          content: `High blood pressure may increase the risk of rebleeding, while low blood pressure reduces cerebral perfusion in a brain whose autoregulation is impaired and whose ICP may be raised. Guidelines do not agree on a single target. Many units aim to keep systolic pressure below about 160 mmHg before the aneurysm is secured, a target recommended in earlier American guidance; the 2023 AHA/ASA guideline emphasises avoiding extreme hypertension and avoiding hypotension, without a firm evidence-based threshold. Short-acting titratable drugs are preferred:

- labetalol by intravenous bolus or infusion;
- nicardipine or clevidipine by infusion where available.

Sodium nitroprusside and glyceryl trinitrate are avoided where possible because they are cerebral vasodilators that may raise ICP. Pain, anxiety, a full bladder and hypoxia should be treated before attributing hypertension to the bleed itself. After the aneurysm is secured, blood pressure targets are relaxed and hypotension is avoided because of the risk of DCI.`,
        },
        {
          title: `Nimodipine`,
          content: `Nimodipine is a dihydropyridine calcium channel blocker. In the British Aneurysm Nimodipine Trial and later meta-analyses it reduced cerebral infarction and poor outcome after aneurysmal SAH. Interestingly, it does not reduce angiographic vasospasm, so its benefit is thought to come from neuroprotective and microcirculatory effects.

- **Dose:** 60 mg orally (or by nasogastric tube) every 4 hours for 21 days, started within 4 days of the haemorrhage and ideally on admission.
- **If it causes hypotension:** give 30 mg every 2 hours, which keeps the same daily dose with smaller peaks.
- **Intravenous nimodipine** is used in some countries but is more expensive and more likely to cause hypotension; the oral route is standard and is what the outcome evidence supports.
- **Crushing tablets or using capsules** via nasogastric tube is common practice when the patient cannot swallow; follow local pharmacy guidance on administration.

Oral nimodipine is relatively affordable and should be available in every hospital that admits patients with SAH.`,
        },
        {
          title: `Antifibrinolytics and other early measures`,
          content: `Tranexamic acid reduces rebleeding before aneurysm treatment, but older trials of prolonged treatment showed an increase in cerebral ischaemia that cancelled the benefit. The ULTRA trial (2021) tested an ultra-early short course of tranexamic acid given before aneurysm treatment and found no improvement in functional outcome. Routine use is therefore not recommended; some clinicians still consider a short course where unavoidable delay to aneurysm treatment exists, but this is not supported by outcome evidence. Prophylactic corticosteroids, routine prophylactic antiseizure drugs and prophylactic "triple-H" therapy are not recommended. Statins and magnesium sulphate given to prevent DCI did not improve outcome in large trials (STASH and MASH-2).`,
        },
      ],
    },
    {
      title: `Securing the aneurysm`,
      content: `The definitive treatment of aneurysmal SAH is exclusion of the aneurysm from the circulation, by surgical clipping or by endovascular treatment, to prevent rebleeding. Rebleeding risk is greatest in the first hours after the haemorrhage, so current guidelines recommend securing the aneurysm as early as feasible, ideally within 24 hours of presentation and certainly within 72 hours. Early treatment also allows aggressive treatment of DCI later without the fear of provoking a rebleed. The decision between clipping and coiling should be made jointly by an experienced cerebrovascular neurosurgeon and an interventional neuroradiologist.`,
      subsections: [
        {
          title: `Evidence: the ISAT trial`,
          content: `The International Subarachnoid Aneurysm Trial (ISAT), published in The Lancet in 2002, randomised 2,143 patients with ruptured aneurysms judged suitable for either treatment to neurosurgical clipping or endovascular coiling. Most patients were in good clinical grade and most aneurysms were small and in the anterior circulation. At one year, death or dependency was 23.7% after coiling and 30.6% after clipping, an absolute risk reduction of about 7%. Long-term follow-up showed a small excess of late rebleeding from the treated aneurysm after coiling, but the absolute risk was low and the outcome advantage of coiling persisted. Coiled aneurysms also more often need retreatment because of recanalisation.

ISAT does not mean that every aneurysm should be coiled. The trial included only patients in whom there was equipoise, and it was carried out in centres with expertise in both techniques. Its practical message is that where an aneurysm is suitable for both treatments, endovascular coiling is generally preferred.`,
        },
        {
          title: `Choosing between clipping and coiling`,
          content: `| Favours surgical clipping | Favours endovascular treatment |
|---|---|
| Large intracerebral haematoma needing evacuation | Posterior circulation aneurysm (especially basilar tip) |
| MCA bifurcation aneurysm, often with branches arising from the neck | Elderly patient or significant comorbidity |
| Wide neck (dome-to-neck ratio below about 2) or branch from the sac | Poor clinical grade |
| Very young patient (durability over decades) | Narrow neck, favourable dome-to-neck ratio |
| Aneurysm causing mass effect on cranial nerves | Deep or surgically difficult site, such as paraclinoid |
| No endovascular service available | Severe brain swelling making craniotomy hazardous |

In most Nigerian centres the choice is shaped by availability. Where only surgical clipping is offered, it remains a definitive and durable treatment in experienced hands; the alternative of waiting for transfer abroad for coiling must be weighed against the risk of rebleeding during the delay.`,
        },
        {
          title: `Principles of surgical clipping`,
          content: `1. **Positioning and approach:** most anterior circulation aneurysms are approached through a frontotemporal (pterional) craniotomy or a smaller variant; other approaches are chosen according to the site.
2. Brain relaxation: achieved by CSF release from a ventricular or lumbar drain or by opening the basal cisterns and the lamina terminalis, supplemented by osmotherapy (mannitol or hypertonic saline) and good anaesthetic technique. Retraction of a tense, swollen brain causes injury.
3. Proximal control: the parent artery is exposed proximal to the aneurysm before the neck is dissected, so that a temporary clip can be applied if the aneurysm ruptures.
4. Dissection of the neck: under the operating microscope, the neck is freed from perforating arteries and adjacent branches.
5. Clip application: a permanent titanium clip is placed across the neck parallel to the parent artery, excluding the sac while preserving the parent vessel, branches and perforators.
6. Confirmation: patency of vessels and complete occlusion are confirmed with micro-Doppler, indocyanine green videoangiography or intraoperative or postoperative angiography.
7. Management of intraoperative rupture: suction to maintain vision, temporary clipping of the parent artery, then definitive clipping; the anaesthetist may induce brief hypotension or use adenosine-induced cardiac standstill in specialist practice.

Clipping provides a durable cure with a low recurrence rate. Its disadvantages are the brain retraction and manipulation required, a longer recovery, and a higher rate of new neurological deficit in some sites compared with coiling.`,
        },
        {
          title: `Principles of endovascular treatment`,
          content: `Under general anaesthesia, a guide catheter is passed through the femoral or radial artery into the parent vessel and a microcatheter is navigated into the aneurysm. Soft detachable platinum coils are then packed into the sac, promoting thrombosis and excluding it from the circulation. Wide-necked aneurysms may need balloon-assisted coiling (a temporary balloon across the neck holds the coils in place) or stent-assisted coiling. Intrasaccular flow disruptors (such as the WEB device) and flow-diverting stents are also used.

Stents and flow diverters require dual antiplatelet therapy, which increases bleeding risk in the acute phase of SAH and complicates later external ventricular drain insertion or ventriculoperitoneal shunting; they are therefore used with caution in ruptured aneurysms. The degree of occlusion is described by the Raymond–Roy classification: class I complete occlusion, class II residual neck, class III residual aneurysm. Coiled aneurysms need follow-up imaging, usually by MRA or DSA, to detect recanalisation.

Complications include thromboembolism, aneurysm perforation during coiling, coil protrusion into the parent vessel, access-site haematoma and contrast nephropathy.`,
        },
        {
          title: `Poor-grade patients`,
          content: `Patients in WFNS grade IV or V were once considered unsuitable for treatment. It is now recognised that a substantial minority of poor-grade patients make a good recovery, particularly when the poor grade is due to reversible causes such as hydrocephalus or a post-ictal state, or to a haematoma that can be evacuated. Current practice is to resuscitate, insert an external ventricular drain if hydrocephalus is present, reassess, and treat the aneurysm early in those who improve or who have no signs of irreversible brainstem injury. Decisions should involve the family and be made by senior clinicians, taking into account the patient's prior wishes and realistic prognosis.`,
        },
      ],
    },
    {
      title: `Complications: rebleeding and hydrocephalus`,
      content: `The major neurological complications of aneurysmal SAH have characteristic timings, and anticipating them is the basis of good neurocritical care.

| Complication | Typical timing | Key features | Main treatment |
|---|---|---|---|
| Rebleeding | Highest in the first 24 hours, mostly in the first few hours | Sudden deterioration, new headache, seizure, coma, fresh blood on CT | Prevent by early securing of the aneurysm |
| Acute hydrocephalus | Hours to the first few days | Drowsiness, downgaze palsy, small sluggish pupils, ventricular dilatation | External ventricular drain or lumbar drain |
| Seizures | At onset or later | Convulsion; non-convulsive seizures in comatose patients | Antiseizure drugs, preferably not phenytoin |
| Delayed cerebral ischaemia | Days 3–14, peak around the first and second week | New focal deficit or fall in GCS | Euvolaemia, induced hypertension, endovascular therapy |
| Hyponatraemia | First two weeks | Confusion, seizures; may precede DCI | Isotonic or hypertonic saline, fludrocortisone; no fluid restriction |
| Chronic hydrocephalus | Weeks to months | Cognitive decline, gait disturbance, incontinence, failure to wean drain | Ventriculoperitoneal shunt |`,
      subsections: [
        {
          title: `Rebleeding`,
          content: `Rebleeding is the most feared early complication. Its risk is highest in the first 24 hours after the initial bleed (commonly quoted in the region of 4–14% in this period, with many rebleeds in the first 6 hours), and it remains substantial over the following weeks if the aneurysm is not treated. A rebleed carries a mortality of the order of one half or more. Risk is higher with poor clinical grade, large aneurysm size, high systolic pressure, sentinel headache and delay to treatment. Prevention depends on early securing of the aneurysm, control of severe hypertension, avoidance of straining and anticoagulants, and careful CSF drainage, since excessive drainage through an EVD reduces the tamponade around the aneurysm.`,
        },
        {
          title: `Acute hydrocephalus and the external ventricular drain`,
          content: `Acute hydrocephalus develops in roughly a fifth to a third of patients, more often with intraventricular blood and poor grade. It typically presents with declining consciousness, sometimes with impaired upgaze and small pupils. An external ventricular drain (EVD) inserted through a frontal burr hole into the lateral ventricle at Kocher's point relieves the pressure, allows ICP monitoring and drains bloody CSF. Many patients improve dramatically after drainage, which is why grade should be reassessed afterwards.

EVD care is a common cause of avoidable harm:
- drain against a set pressure, typically with the drip chamber at about 10–20 cm above the tragus (foramen of Monro level), avoiding overdrainage before the aneurysm is secured;
- use strict asepsis for insertion and sampling, tunnelling of the catheter and closed drainage systems to reduce ventriculitis;
- clamp the drain during patient movement and transfer;
- wean gradually (raising the drainage height or clamping trials) once CSF clears and the patient is stable.

In selected patients with communicating hydrocephalus and a secured aneurysm, a lumbar drain is an alternative. In the absence of neurosurgical facilities, serial lumbar punctures are sometimes used for communicating hydrocephalus, but they are dangerous if there is obstructive hydrocephalus or a mass lesion and must not replace referral.`,
        },
        {
          title: `Chronic shunt-dependent hydrocephalus`,
          content: `A proportion of survivors, often quoted as about one in ten to one in five, develop chronic hydrocephalus requiring a permanent ventriculoperitoneal shunt. It presents as failure to wean from the EVD, or later as cognitive decline, gait disturbance and urinary incontinence, or simply as failure to progress in rehabilitation. Clinicians should have a low threshold for repeating the CT in any SAH survivor who stops improving.`,
        },
      ],
    },
    {
      title: `Delayed cerebral ischaemia: monitoring and treatment`,
      content: `Delayed cerebral ischaemia is defined, for clinical and research purposes, as the occurrence of a focal neurological deficit (such as hemiparesis, aphasia, apraxia, hemianopia or neglect) or a decrease of at least 2 points on the GCS, lasting at least an hour, not apparent immediately after aneurysm occlusion, and not attributable to other causes on clinical assessment, imaging and blood tests. Cerebral infarction on CT or MRI within six weeks that was not present on earlier scans and not caused by other causes is the related imaging outcome.

DCI is a diagnosis of exclusion. Before attributing deterioration to DCI, the clinician must exclude rebleeding, hydrocephalus, seizures, hyponatraemia, hypoxia, hypoglycaemia, infection and sedative drugs.`,
      subsections: [
        {
          title: `Monitoring for DCI`,
          content: `- **Clinical examination** at least hourly to four-hourly in the high-risk period is the cornerstone in patients who can be examined.
- **Transcranial Doppler (TCD)** measures blood flow velocity in the basal arteries. Mean MCA velocities above about 120 cm/s suggest vasospasm and above about 200 cm/s severe vasospasm; the Lindegaard ratio (MCA velocity divided by extracranial ICA velocity) above 3 helps distinguish vasospasm from hyperaemia, and above 6 indicates severe spasm. TCD is cheap, portable and repeatable but operator-dependent.
- **CT angiography and CT perfusion** show arterial narrowing and perfusion deficits.
- **Digital subtraction angiography** confirms vasospasm and allows treatment at the same session.
- **Continuous EEG, brain tissue oxygen and microdialysis** are used in specialist units for comatose patients who cannot be examined.`,
        },
        {
          title: `Prevention`,
          content: `- **Oral nimodipine** for 21 days is the only intervention with proven outcome benefit.
- **Euvolaemia:** maintain a normal circulating volume with isotonic crystalloids, guided by fluid balance and clinical assessment. Prophylactic hypervolaemia and haemodilution do not prevent DCI and cause pulmonary oedema and other complications, so prophylactic "triple-H" therapy (hypertension, hypervolaemia, haemodilution) has been abandoned.
- **Avoid hypotension, hyponatraemia, hypovolaemia and fever.**
- **Drugs without proven outcome benefit** include magnesium, statins and endothelin antagonists. Clazosentan reduced angiographic vasospasm in the CONSCIOUS trials without improving functional outcome; it is licensed in Japan but not widely elsewhere.
- **Cisternal clot clearance** by lumbar drainage or intraventricular fibrinolysis is under investigation and not standard care.`,
        },
        {
          title: `Treatment of established DCI`,
          content: `1. Confirm the diagnosis by excluding other causes of deterioration and, where possible, imaging the vessels.
2. Ensure euvolaemia and correct sodium, glucose, oxygenation and haemoglobin.
3. Induce hypertension with vasopressors (for example noradrenaline or phenylephrine) in a stepwise fashion while watching for neurological improvement, provided the aneurysm is secured and cardiac function allows.
4. If the deficit does not resolve promptly, perform endovascular rescue: balloon angioplasty for proximal large-artery spasm, or intra-arterial vasodilators (such as verapamil, nimodipine or milrinone) for distal or diffuse spasm.
5. Reassess frequently, and plan the weaning of vasopressors once the deficit has resolved and the vasospasm window has passed.

In units without endovascular services, the practical measures are early recognition, euvolaemia, cautious induced hypertension in a high-dependency setting and correction of systemic factors.`,
        },
      ],
    },
    {
      title: `Medical complications`,
      content: `Medical complications are common after SAH and contribute substantially to death and poor outcome. They require the same attention as the neurological ones.`,
      subsections: [
        {
          title: `Hyponatraemia`,
          content: `Hyponatraemia occurs in a large minority of patients, often in the first two weeks, and is associated with DCI. The two main mechanisms are cerebral salt wasting (natriuresis with volume depletion) and the syndrome of inappropriate antidiuretic hormone secretion (SIADH). They are often difficult to separate at the bedside, and both may coexist.

| Feature | Cerebral salt wasting | SIADH |
|---|---|---|
| Extracellular volume | Reduced | Normal or slightly increased |
| Fluid balance | Negative; weight loss | Positive or neutral |
| Urine sodium | High | High |
| Signs of dehydration | Present (tachycardia, postural hypotension, rising haematocrit and urea) | Absent |
| Treatment | Replace salt and water (isotonic or hypertonic saline); fludrocortisone | Fluid restriction in general practice, but NOT after SAH |

The practical rule is: **never fluid-restrict a patient after SAH**, because hypovolaemia increases the risk of DCI. Hyponatraemia is treated with isotonic or hypertonic saline and, if natriuresis continues, fludrocortisone, with careful monitoring to avoid overly rapid correction.`,
        },
        {
          title: `Seizures`,
          content: `Seizures occur at onset in a minority of patients and may occur later, particularly with cortical haematoma, MCA aneurysms and poor grade. Non-convulsive seizures are an under-recognised cause of unexplained coma. Routine long-term prophylaxis is not recommended. A short course of prophylaxis around the time of aneurysm treatment is used by some units, but phenytoin has been associated with worse cognitive outcome and is best avoided for prophylaxis; levetiracetam is commonly used instead. Patients who have had a seizure are treated as for any symptomatic seizure.`,
        },
        {
          title: `Cardiac and pulmonary complications`,
          content: `ECG changes are found in most patients, and a raised troponin in a substantial proportion. Stress cardiomyopathy can cause cardiogenic shock and pulmonary oedema; echocardiography identifies the characteristic regional wall motion abnormality that does not follow a single coronary territory. Treatment is supportive, with inotropes such as dobutamine or milrinone where needed. These patients have usually not had a myocardial infarction, and antiplatelet therapy or anticoagulation for presumed acute coronary syndrome before the aneurysm is secured can be catastrophic. Pulmonary complications include aspiration pneumonia, neurogenic pulmonary oedema, ventilator-associated pneumonia and pulmonary embolism.`,
        },
        {
          title: `Other medical problems`,
          content: `- **Fever** is common and associated with worse outcome; infection must be sought and treated, and normothermia maintained with antipyretics and cooling.
- **Hyperglycaemia** should be controlled, avoiding both hyperglycaemia and hypoglycaemia.
- **Anaemia** is common; transfusion thresholds are debated, and many units transfuse at a higher threshold in patients at risk of DCI than in general critical care.
- **Venous thromboembolism:** intermittent pneumatic compression from admission; pharmacological prophylaxis with low-molecular-weight or unfractionated heparin is usually started about 24 hours after the aneurysm is secured, and timed around EVD insertion or removal.
- **Pressure injuries, contractures and malnutrition** need standard preventive nursing care and early enteral feeding.`,
        },
      ],
    },
    {
      title: `Non-aneurysmal subarachnoid haemorrhage`,
      content: `About 15% of spontaneous SAH is not caused by a saccular aneurysm. Recognising the pattern on CT and vascular imaging prevents both missed aneurysms and unnecessary treatment.`,
      subsections: [
        {
          title: `Perimesencephalic non-aneurysmal SAH`,
          content: `In this condition the blood is centred anterior to the midbrain and pons, in the interpeduncular and prepontine cisterns, with at most minor extension into the anterior part of the Sylvian fissure or the basal part of the interhemispheric fissure, and without frank intraventricular haemorrhage. The source is thought to be venous. Patients are usually in good clinical grade, vascular imaging is normal, rebleeding is very rare, vasospasm and DCI are uncommon, and the long-term prognosis is excellent, with a normal life expectancy. Patients can be reassured once a good-quality CTA (or DSA, depending on local practice) is negative. A basilar tip aneurysm or vertebral dissection can produce a similar blood pattern, which is why vascular imaging is still mandatory.`,
        },
        {
          title: `Other non-aneurysmal causes`,
          content: `- **Arteriovenous malformations** more often cause intracerebral haemorrhage, but may cause SAH, sometimes with an associated flow-related aneurysm.
- **Arterial dissection**, particularly of the intradural vertebral artery, can cause SAH with a high rebleeding rate and needs urgent treatment.
- **Reversible cerebral vasoconstriction syndrome** commonly causes small convexity SAH with recurrent thunderclap headaches, often postpartum or after vasoactive or serotonergic drugs.
- **Cerebral amyloid angiopathy** causes convexity SAH in the elderly, often presenting with transient focal neurological episodes.
- **Sickle cell disease and moyamoya** cause fragile collateral vessels and aneurysms; SAH and intracerebral haemorrhage are recognised causes of stroke in adults with sickle cell disease, which is relevant to Nigeria.
- **Mycotic aneurysms** from infective endocarditis require antibiotics, with endovascular or surgical treatment for ruptured or enlarging lesions.
- **Pituitary apoplexy, coagulopathy, anticoagulant therapy, cocaine use, spinal vascular malformations and cerebral venous thrombosis** are other causes.`,
        },
      ],
    },
    {
      title: `Prognosis and unruptured aneurysms`,
      content: `Aneurysmal SAH has a case fatality in the region of one third in population studies, including deaths before hospital. Outcome has improved over recent decades with earlier aneurysm treatment, nimodipine and better neurocritical care. The main predictors of poor outcome are poor clinical grade on admission (after resuscitation), older age, a large amount of blood on CT, intraventricular haemorrhage, intracerebral haematoma, rebleeding, DCI and medical complications. Among survivors, cognitive impairment, fatigue, depression, anxiety and difficulty returning to work are common, even after a "good" recovery. Rehabilitation, neuropsychological assessment and follow-up should be planned for every survivor.`,
      subsections: [
        {
          title: `Unruptured intracranial aneurysms`,
          content: `Unruptured aneurysms are increasingly found by chance on CT or MRI performed for other reasons. The decision to treat balances the natural history against the risk of treatment. Larger size, posterior circulation location, previous SAH from another aneurysm, irregular shape, growth on serial imaging, hypertension, smoking, older age and certain populations (Japanese and Finnish) increase rupture risk. The PHASES score (Population, Hypertension, Age, Size, Earlier SAH, Site) estimates the five-year rupture risk, and the Unruptured Intracranial Aneurysm Treatment Score (UIATS) helps weigh treatment. Patients not treated should stop smoking, have blood pressure controlled and usually undergo surveillance imaging.`,
        },
        {
          title: `Screening of relatives`,
          content: `Screening by MRA or CTA is generally recommended for people with two or more first-degree relatives with aneurysms or SAH, and is considered for patients with autosomal dominant polycystic kidney disease, especially with a family history of aneurysm or SAH. Routine screening of the general population or of single first-degree relatives is not recommended. Screening should be preceded by counselling about the possible consequences of finding an aneurysm, including anxiety, insurance implications and the risks of preventive treatment.`,
        },
      ],
    },
    {
      title: `Special groups`,
      content: `The principles of SAH care apply to all patients, but several groups need specific adjustments.`,
      subsections: [
        {
          title: `Pregnancy and the puerperium`,
          content: `SAH from a ruptured aneurysm or AVM is an important cause of indirect maternal death. Pregnancy-related haemodynamic changes may increase the risk of rupture, particularly in the third trimester and around delivery. The differential diagnosis includes eclampsia, posterior reversible encephalopathy syndrome, reversible cerebral vasoconstriction syndrome, cerebral venous thrombosis and pituitary apoplexy, all of which present with headache and seizures.

- **Imaging:** a non-contrast CT and CTA should not be withheld; the fetal radiation dose from head imaging is very small because the fetus lies outside the primary beam; abdominal shielding adds little protection but may reassure the patient. MRI and MRA without gadolinium are alternatives where available.
- **Treatment of the aneurysm:** follows neurosurgical principles as in the non-pregnant patient; the aneurysm should be secured early. Both clipping and coiling have been performed in pregnancy.
- **Obstetric management:** a multidisciplinary team (neurosurgery, obstetrics, anaesthesia, neonatology) plans delivery. If the aneurysm has been secured, the mode of delivery is usually determined by obstetric indications. If the patient is near term with an unsecured aneurysm, caesarean section followed by aneurysm treatment in the same anaesthetic may be chosen.
- **Drugs:** nimodipine is used when the benefit is judged to outweigh the limited fetal safety data; magnesium sulphate remains the treatment of eclamptic seizures.`,
        },
        {
          title: `Children`,
          content: `SAH is uncommon in children. Compared with adults, a larger share of paediatric SAH is due to AVMs, and aneurysms are more often giant, fusiform, traumatic, infective or located in the posterior circulation or at the ICA bifurcation. Children often present with seizures and irritability rather than a clear history of thunderclap headache. In Nigeria, children with sickle cell disease have a high stroke risk, and although ischaemic stroke predominates in childhood, haemorrhagic stroke including SAH occurs and becomes relatively more frequent in adolescence and early adulthood. Treatment requires paediatric neurocritical care and doses adjusted for weight. Children generally have a better functional outcome than adults with comparable bleeds.`,
        },
        {
          title: `The elderly`,
          content: `Elderly patients present more often in poor grade, with more intraventricular haemorrhage, hydrocephalus and medical comorbidity, and have worse outcomes. Age alone is not a contraindication to treatment; endovascular coiling is generally favoured. Decisions about the intensity of treatment should take into account premorbid function, comorbidities and the patient's wishes, and should be discussed openly with the family.`,
        },
        {
          title: `Patients on anticoagulants or antiplatelets`,
          content: `Anticoagulants should be stopped and reversed immediately. Antiplatelet drugs are stopped; platelet transfusion is not routinely recommended for patients on antiplatelet drugs who do not need surgery, but may be considered before a neurosurgical procedure. The indication for the anticoagulant (such as a mechanical heart valve or atrial fibrillation) must be reviewed with cardiology and anticoagulation restarted after the aneurysm is secured, when the bleeding risk is acceptable.`,
        },
      ],
    },
    {
      title: `Practice in resource-limited settings`,
      content: `Much of the evidence on SAH comes from high-income countries with rapid access to CT, angiography, endovascular treatment and neurocritical care. In Nigeria and much of sub-Saharan Africa, care is constrained by the cost and availability of imaging, the small number of neurosurgeons and interventional neuroradiologists, out-of-pocket payment, limited ICU beds, and delays in presentation and transfer. Good outcomes are still achievable if the basics are done well.`,
      subsections: [
        {
          title: `Recognition and early treatment`,
          content: `- Teach emergency, general practice and medical staff to ask about the speed of onset of headache and to consider SAH in every sudden severe headache, even when malaria or hypertension seem more obvious explanations.
- Where CT is not available on site, arrange transfer for CT rather than performing a lumbar puncture in a drowsy patient with focal signs.
- Start oral nimodipine, analgesia, antiemesis, isotonic fluids and blood pressure control before transfer; nimodipine tablets are inexpensive and widely available.
- Document the GCS, pupils and grade so that deterioration during transfer can be recognised.
- Communicate early with the receiving neurosurgical unit, sending images electronically where possible.`,
        },
        {
          title: `Imaging and treatment with limited resources`,
          content: `- **CTA** performed with the diagnostic CT is often the only vascular imaging available and is adequate to plan surgical clipping of most anterior circulation aneurysms.
- **Surgical clipping** remains the main definitive treatment available in many Nigerian neurosurgical centres. Where endovascular treatment is unavailable, timely clipping is preferable to long delays awaiting coiling elsewhere.
- **EVD insertion** can be performed in any neurosurgical unit and is life-saving in acute hydrocephalus; strict EVD protocols reduce ventriculitis.
- **TCD** is a low-cost monitoring tool worth acquiring for units managing SAH.
- **High-dependency nursing** with hourly neurological observations, fluid balance charts and daily sodium measurement can substitute partly for advanced monitoring.`,
        },
        {
          title: `Systems and prevention`,
          content: `Population control of hypertension and reduction of smoking are the most effective long-term measures against SAH. At the system level, regional referral pathways, health insurance coverage of emergency neurosurgery, training of interventional neuroradiologists and audit of delays and outcomes are needed. Each unit should audit its own time to CT, time to aneurysm securing, nimodipine use and mortality, and use the results to improve care.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Spontaneous SAH is caused by a ruptured saccular aneurysm in about 85% of cases, perimesencephalic non-aneurysmal bleeding in about 10%, and other causes in about 5%; trauma is the commonest cause of subarachnoid blood overall.`,
    `The cardinal symptom is a sudden, severe (thunderclap) headache reaching maximum intensity within about a minute; meningism may take hours to develop.`,
    `A sentinel headache from a small leak may precede a major bleed; missing it is one of the commonest and most costly diagnostic errors.`,
    `The Ottawa SAH rule identifies alert patients with acute headache who need investigation, with high sensitivity but low specificity.`,
    `Non-contrast CT within 6 hours of onset is very sensitive; sensitivity falls with time, and LP performed at least 12 hours after onset looks for xanthochromia when CT is negative.`,
    `CTA is the usual first vascular study; DSA is the gold standard and is repeated after about 1–2 weeks if the first study is negative in diffuse aneurysmal-pattern SAH.`,
    `Clinical grade (WFNS, based on GCS and motor deficit) is the strongest predictor of outcome; the modified Fisher scale predicts vasospasm from the amount of cisternal and ventricular blood.`,
    `Oral nimodipine 60 mg every 4 hours for 21 days is the only drug proven to improve outcome after aneurysmal SAH.`,
    `Rebleeding is most likely in the first 24 hours and is often fatal; the aneurysm should be secured as early as feasible, ideally within 24 hours.`,
    `ISAT showed lower death or dependency at one year with coiling than clipping for aneurysms suitable for both, but clipping remains appropriate for many aneurysms and where coiling is unavailable.`,
    `Acute hydrocephalus is common and is treated with an external ventricular drain; patients often improve dramatically and should then be regraded.`,
    `Delayed cerebral ischaemia occurs between about the third and fourteenth days; prevent with nimodipine and euvolaemia, and treat with induced hypertension and endovascular therapy.`,
    `Hyponatraemia after SAH is often due to cerebral salt wasting; fluid restriction is harmful and must be avoided.`,
  ],

  examTips: [
    `When asked for the commonest cause of SAH, distinguish trauma (commonest overall) from ruptured aneurysm (commonest cause of spontaneous SAH); state which you mean.`,
    `Know the WFNS and Hunt and Hess scales and the modified Fisher scale in table form, and be able to grade a patient from a short vignette.`,
    `In management questions, list nimodipine with its dose and duration, and remember that it improves outcome without reducing angiographic vasospasm.`,
    `Be able to quote the ISAT result (death or dependency at one year 23.7% with coiling and 30.6% with clipping) and discuss its limitations and the factors favouring each treatment.`,
    `Expect a question on hyponatraemia after SAH: explain cerebral salt wasting versus SIADH, and state clearly that fluid restriction is contraindicated.`,
    `A painful third nerve palsy with a dilated pupil indicates a posterior communicating artery aneurysm until proven otherwise; this is a favourite short-case and viva topic.`,
    `In the fellowship viva, discuss how you would manage SAH in a Nigerian hospital without endovascular services: early CT and CTA, nimodipine, EVD, timely clipping and DCI monitoring with clinical examination and TCD.`,
  ],

  clinicalPearls: [
    `Ask every patient with a severe headache, "How quickly did it reach its worst?" A headache that peaks within a minute is SAH until proven otherwise.`,
    `A patient who "fell and hit his head" and has blood in the basal cisterns may have collapsed because of an aneurysmal bleed; image the vessels.`,
    `A drowsy patient with SAH and dilated temporal horns may improve dramatically after an EVD; regrade after drainage before deciding on prognosis.`,
    `Profound anaemia lowers the density of blood on CT; a "normal" CT in a very anaemic patient with thunderclap headache needs LP and vascular imaging.`,
    `Deep T-wave inversion and a raised troponin after SAH usually reflect neurogenic stunned myocardium; do not give antiplatelets or anticoagulants for an acute coronary syndrome before discussing with neurosurgery.`,
    `A new confusion between the fourth and tenth days in a patient with thick cisternal blood is DCI until other causes have been excluded; check sodium, glucose, oxygen and a CT before anything else.`,
    `Never write "restrict fluids" on the chart of a patient with SAH and hyponatraemia.`,
    `Excessive CSF drainage through an EVD before the aneurysm is secured can precipitate rebleeding; keep the drain at a set height and clamp it for movement.`,
  ],

  commonMistakes: [
    `Sending home a patient with a sudden severe headache that has improved, because there is no meningism or neurological deficit, without CT and, if needed, LP.`,
    `Performing lumbar puncture within a few hours of headache onset, when xanthochromia may not yet have developed, and then misinterpreting blood-stained CSF as a traumatic tap.`,
    `Treating presumed malaria, meningitis or "hypertensive headache" without considering SAH in a patient with instant-onset headache.`,
    `Fluid-restricting hyponatraemic patients after SAH on the assumption of SIADH, which causes hypovolaemia and increases the risk of delayed cerebral ischaemia.`,
    `Lowering blood pressure aggressively with vasodilators to "normal" levels, causing cerebral hypoperfusion, or allowing hypotension after the aneurysm has been secured.`,
    `Omitting nimodipine, starting it late, or stopping it early before 21 days.`,
    `Using phenytoin routinely for long-term seizure prophylaxis, which is associated with worse cognitive outcome.`,
    `Writing off poor-grade patients without first treating hydrocephalus, seizures and hypoxia and reassessing.`,
  ],

  references: [
    `Hoh BL, Ko NU, Amin-Hanjani S, et al. 2023 Guideline for the Management of Patients With Aneurysmal Subarachnoid Hemorrhage: A Guideline From the American Heart Association/American Stroke Association. Stroke. 2023;54(7):e314–e370.`,
    `Steiner T, Juvela S, Unterberg A, et al. European Stroke Organization guidelines for the management of intracranial aneurysms and subarachnoid haemorrhage. Cerebrovascular Diseases. 2013;35(2):93–112.`,
    `Macdonald RL, Schweizer TA. Spontaneous subarachnoid haemorrhage. Lancet. 2017;389(10069):655–666.`,
    `Molyneux A, Kerr R, Stratton I, et al. International Subarachnoid Aneurysm Trial (ISAT) of neurosurgical clipping versus endovascular coiling in 2143 patients with ruptured intracranial aneurysms: a randomised trial. Lancet. 2002;360(9342):1267–1274.`,
    `Pickard JD, Murray GD, Illingworth R, et al. Effect of oral nimodipine on cerebral infarction and outcome after subarachnoid haemorrhage: British aneurysm nimodipine trial. BMJ. 1989;298(6674):636–642.`,
    `Perry JJ, Stiell IG, Sivilotti ML, et al. Sensitivity of computed tomography performed within six hours of onset of headache for diagnosis of subarachnoid haemorrhage: prospective cohort study. BMJ. 2011;343:d4277.`,
    `Perry JJ, Stiell IG, Sivilotti ML, et al. Clinical decision rules to rule out subarachnoid hemorrhage for acute headache. JAMA. 2013;310(12):1248–1255.`,
    `Vergouwen MD, Vermeulen M, van Gijn J, et al. Definition of delayed cerebral ischemia after aneurysmal subarachnoid hemorrhage as an outcome event in clinical trials and observational studies: proposal of a multidisciplinary research group. Stroke. 2010;41(10):2391–2395.`,
    `Frontera JA, Claassen J, Schmidt JM, et al. Prediction of symptomatic vasospasm after subarachnoid hemorrhage: the modified Fisher scale. Neurosurgery. 2006;59(1):21–27.`,
    `Post R, Germans MR, Tjerkstra MA, et al. Ultra-early tranexamic acid after subarachnoid haemorrhage (ULTRA): a randomised controlled trial. Lancet. 2021;397(10269):112–118.`,
    `Greving JP, Wermer MJ, Brown RD Jr, et al. Development of the PHASES score for prediction of risk of rupture of intracranial aneurysms: a pooled analysis of six prospective cohort studies. Lancet Neurology. 2014;13(1):59–66.`,
    `Etminan N, Chang HS, Hackenberg K, et al. Worldwide incidence of aneurysmal subarachnoid hemorrhage according to region, time period, blood pressure, and smoking prevalence in the population: a systematic review and meta-analysis. JAMA Neurology. 2019;76(5):588–597.`,
    `Hunt WE, Hess RM. Surgical risk as related to time of intervention in the repair of intracranial aneurysms. Journal of Neurosurgery. 1968;28(1):14–20.`,
    `Greenberg MS. Handbook of Neurosurgery. 10th ed. New York: Thieme; 2023.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 46-year-old trader presents to the emergency department 3 hours after a sudden severe occipital headache that began while lifting a bag of rice. It peaked within seconds. He is alert with GCS 15, has no neck stiffness and no focal signs, and his blood pressure is 170/100 mmHg. What is the most appropriate next step?`,
      options: [
        `Treat for malaria and review in 24 hours`,
        `Lumbar puncture immediately`,
        `Non-contrast CT of the head`,
        `Discharge with analgesia, as there is no meningism`,
        `Start an oral antihypertensive and observe`,
      ],
      correctAnswer: 2,
      explanation: `He meets several Ottawa SAH rule criteria (age 40 or over, onset during exertion, thunderclap headache), so SAH must be excluded. Non-contrast CT is the first test and, within 6 hours, is highly sensitive. An immediate LP is too early for xanthochromia and is not the first test. Absence of meningism does not exclude SAH, because it may take hours to develop. Treating malaria or hypertension alone risks missing a warning bleed.`,
    },
    {
      id: 'q2',
      question: `A 38-year-old woman had a sudden severe headache 16 hours ago. Non-contrast CT performed 14 hours after onset on an older scanner was reported as normal. Neurological examination is normal. What is the most appropriate next investigation?`,
      options: [
        `Lumbar puncture with examination of the CSF for xanthochromia`,
        `MRI of the brain in 2 weeks`,
        `Electroencephalography`,
        `Repeat non-contrast CT in 1 week`,
        `No further investigation, as CT is normal`,
      ],
      correctAnswer: 0,
      explanation: `The CT was done more than 6 hours after onset on an older scanner, so its sensitivity is lower and a negative result does not exclude SAH. An LP more than 12 hours after onset allows xanthochromia to be detected. Repeating CT a week later is less sensitive because blood clears. A delayed MRI wastes the window for preventing rebleeding. EEG has no diagnostic role. Stopping investigation risks discharging a patient with a sentinel bleed.`,
    },
    {
      id: 'q3',
      question: `A 52-year-old woman with SAH is drowsy but opens her eyes to voice. Her GCS is 13 (E3 V4 M6), and she has no limb weakness. What is her WFNS grade?`,
      options: [
        `Grade I`,
        `Grade III`,
        `Grade IV`,
        `Grade V`,
        `Grade II`,
      ],
      correctAnswer: 4,
      explanation: `The WFNS scale uses the GCS and the presence of a major motor deficit. A GCS of 13–14 without a motor deficit is grade II; with a deficit it would be grade III. Grade I requires a GCS of 15. Grade IV corresponds to a GCS of 7–12 and grade V to 3–6, regardless of deficit. Her grade is therefore II, a good-grade SAH with a better prognosis than grade IV or V.`,
    },
    {
      id: 'q4',
      question: `A 49-year-old man presents with sudden headache and a drooping right eyelid. Examination shows right ptosis, the right eye deviated down and out, and a dilated right pupil unreactive to light. CT shows SAH in the basal cisterns. Which aneurysm site is most likely?`,
      options: [
        `Anterior communicating artery`,
        `Right posterior communicating artery origin`,
        `Right middle cerebral artery bifurcation`,
        `Left posterior inferior cerebellar artery`,
        `Right ophthalmic artery`,
      ],
      correctAnswer: 1,
      explanation: `A painful complete third nerve palsy with pupil involvement is the classic sign of a posterior communicating artery aneurysm compressing the oculomotor nerve, whose pupillomotor fibres lie superficially. AComA aneurysms give interhemispheric blood and frontal signs rather than a third nerve palsy. MCA aneurysms produce Sylvian blood and hemiparesis or dysphasia. Ophthalmic aneurysms compress the optic nerve. A PICA aneurysm does not cause an ipsilateral third nerve palsy.`,
    },
    {
      id: 'q5',
      question: `A 55-year-old woman with aneurysmal SAH (WFNS grade II) is admitted to a general hospital while transfer to a neurosurgical centre is arranged. Which drug, started now, has the strongest evidence for improving her functional outcome?`,
      options: [
        `Intravenous dexamethasone 8 mg every 8 hours`,
        `Oral atorvastatin 40 mg daily`,
        `Intravenous magnesium sulphate infusion`,
        `Oral nimodipine 60 mg every 4 hours`,
        `Intravenous tranexamic acid 1 g every 8 hours for 2 weeks`,
      ],
      correctAnswer: 3,
      explanation: `Oral nimodipine 60 mg every 4 hours for 21 days reduces cerebral infarction and poor outcome and is the only drug with proven outcome benefit. Statins (STASH) and magnesium (MASH-2) did not improve outcome. Prolonged tranexamic acid reduced rebleeding but increased ischaemia, and the ULTRA trial of ultra-early short courses showed no benefit. Steroids have no proven role in SAH and cause hyperglycaemia and infection.`,
    },
    {
      id: 'q6',
      question: `On the sixth day after clipping of an anterior communicating artery aneurysm, a 47-year-old man with thick cisternal blood on his admission CT becomes confused and develops new weakness of the left leg. Serum sodium is 138 mmol/L, glucose is normal, and CT shows no new blood or hydrocephalus. What is the most likely diagnosis?`,
      options: [
        `Delayed cerebral ischaemia`,
        `Rebleeding from the clipped aneurysm`,
        `Acute communicating hydrocephalus`,
        `Cerebral salt wasting`,
        `Postoperative extradural haematoma`,
      ],
      correctAnswer: 0,
      explanation: `A new focal deficit between the third and fourteenth days, in a patient with thick cisternal blood, after exclusion of rebleeding, hydrocephalus and metabolic causes, is delayed cerebral ischaemia; leg weakness fits ischaemia in the anterior cerebral territory. Rebleeding is unlikely after clipping and CT shows no new blood. Hydrocephalus and extradural haematoma are excluded by CT. A normal sodium excludes symptomatic cerebral salt wasting.`,
    },
    {
      id: 'q7',
      question: `A 60-year-old woman is on day 5 after coiling of a ruptured aneurysm. Her sodium has fallen from 139 to 127 mmol/L. She is tachycardic, her urine output is high, her weight has fallen and her urine sodium is high. What is the most appropriate management?`,
      options: [
        `Restrict fluid intake to 1 litre per day`,
        `Give furosemide with oral salt`,
        `Give isotonic or hypertonic saline and consider fludrocortisone`,
        `Start tolvaptan and allow free water`,
        `Give 5% dextrose to correct the volume deficit`,
      ],
      correctAnswer: 2,
      explanation: `High urine output, weight loss, tachycardia and natriuresis suggest cerebral salt wasting with hypovolaemia. Treatment is salt and water replacement with isotonic or hypertonic saline, with fludrocortisone for ongoing natriuresis. Fluid restriction, the classic SIADH treatment, causes hypovolaemia and increases the risk of delayed cerebral ischaemia. Tolvaptan and furosemide worsen volume depletion. Dextrose is hypotonic and will worsen hyponatraemia and cerebral oedema.`,
    },
    {
      id: 'q8',
      question: `A 44-year-old woman with SAH, initially alert, becomes progressively drowsy over 6 hours (GCS falls from 14 to 9). She has bilateral downgaze deviation and small pupils. CT shows intraventricular blood and dilated temporal horns, with no new subarachnoid blood. What is the most appropriate immediate treatment?`,
      options: [
        `Intravenous mannitol and observation`,
        `Lumbar puncture to drain CSF`,
        `Urgent clipping of the aneurysm without other measures`,
        `Intravenous levetiracetam`,
        `External ventricular drain insertion`,
      ],
      correctAnswer: 4,
      explanation: `Declining consciousness with downgaze palsy and ventricular dilatation indicates acute hydrocephalus, here likely obstructive from intraventricular blood. An external ventricular drain is the treatment and often produces dramatic improvement. Lumbar puncture is dangerous in obstructive hydrocephalus because of the risk of herniation. Mannitol is only a temporary measure. Securing the aneurysm is necessary but does not treat hydrocephalus. Seizures are not the explanation here.`,
    },
    {
      id: 'q9',
      question: `A 50-year-old man with a ruptured 6 mm anterior communicating artery aneurysm, WFNS grade I, is judged by the neurovascular team to be equally suitable for clipping or coiling. Both are available. Which statement best reflects the evidence that should guide the discussion with him?`,
      options: [
        `Clipping gives lower death or dependency at one year`,
        `Coiling gives lower late rebleeding than clipping`,
        `Treatment should be delayed until after the vasospasm period`,
        `Coiling gives lower death or dependency at one year`,
        `Outcomes are identical, so cost alone should decide`,
      ],
      correctAnswer: 3,
      explanation: `ISAT randomised patients suitable for both treatments and found death or dependency at one year of 23.7% after coiling and 30.6% after clipping. Late rebleeding and retreatment were somewhat more frequent after coiling, so coiling does not have lower late rebleeding. Outcomes are not identical. Delayed treatment exposes the patient to rebleeding; current guidelines recommend securing the aneurysm as early as feasible, ideally within 24 hours.`,
    },
    {
      id: 'q10',
      question: `A 58-year-old man has SAH with a large right temporal intracerebral haematoma causing midline shift, from a wide-necked right middle cerebral artery bifurcation aneurysm with a branch arising from the neck. His GCS is 9. What is the most appropriate definitive treatment?`,
      options: [
        `Stent-assisted coiling followed by conservative management of the haematoma`,
        `Craniotomy, evacuation of the haematoma and clipping of the aneurysm`,
        `Flow-diverting stent with dual antiplatelet therapy`,
        `Conservative management with nimodipine and delayed treatment`,
        `External ventricular drain alone`,
      ],
      correctAnswer: 1,
      explanation: `A large haematoma with mass effect needs evacuation, and an MCA bifurcation aneurysm with a wide neck and a branch from the neck is well suited to clipping, which can be done in the same operation. Stents and flow diverters need dual antiplatelet therapy, which is hazardous in acute SAH and with a craniotomy to come. Conservative management risks rebleeding and herniation. An EVD does not relieve the haematoma.`,
    },
    {
      id: 'q11',
      question: `A 42-year-old woman has SAH with blood confined to the prepontine and interpeduncular cisterns, no intraventricular blood, and a good-quality CT angiogram showing no aneurysm. She is in WFNS grade I. What is the most accurate counselling?`,
      options: [
        `She has a high risk of rebleeding and needs urgent surgery`,
        `She will need lifelong anticoagulation`,
        `She is likely to need a ventriculoperitoneal shunt`,
        `She should avoid pregnancy permanently`,
        `Her prognosis is excellent and rebleeding is very rare`,
      ],
      correctAnswer: 4,
      explanation: `Blood centred anterior to the midbrain and pons with negative vascular imaging indicates perimesencephalic non-aneurysmal SAH, probably of venous origin. Rebleeding is very rare, vasospasm and hydrocephalus are uncommon and the long-term outlook is excellent. There is no aneurysm to operate on. Anticoagulation is not indicated, shunting is rarely needed, and there is no reason to advise against future pregnancy.`,
    },
    {
      id: 'q12',
      question: `A 51-year-old man with an unsecured ruptured aneurysm has a blood pressure of 205/115 mmHg despite adequate analgesia. He is awaiting angiography. Which is the most appropriate drug to control his blood pressure?`,
      options: [
        `Intravenous labetalol titrated to effect`,
        `Sublingual nifedipine capsule`,
        `Intravenous sodium nitroprusside infusion`,
        `Intravenous furosemide 80 mg`,
        `Oral amlodipine 10 mg`,
      ],
      correctAnswer: 0,
      explanation: `Severe hypertension before the aneurysm is secured is treated with a short-acting titratable intravenous drug such as labetalol or nicardipine, aiming to avoid extremes while preventing hypotension. Sublingual nifedipine causes abrupt unpredictable falls in pressure. Nitroprusside is a cerebral vasodilator that may raise ICP. Furosemide causes volume depletion, increasing the risk of DCI. Oral amlodipine acts too slowly and cannot be titrated.`,
    },
    {
      id: 'q13',
      question: `A 63-year-old woman with SAH has deep T-wave inversion across the anterior chest leads, a raised troponin and new pulmonary crackles. Echocardiography shows apical and mid-ventricular hypokinesia not confined to one coronary territory. The aneurysm is not yet secured. What is the most appropriate approach?`,
      options: [
        `Aspirin, clopidogrel and full-dose heparin for acute coronary syndrome`,
        `Urgent coronary angiography with stenting`,
        `Supportive care for neurogenic stunned myocardium, with inotropes if needed`,
        `Thrombolysis with alteplase`,
        `Fluid restriction and high-dose furosemide`,
      ],
      correctAnswer: 2,
      explanation: `ECG changes, troponin release and regional wall motion abnormalities not following a coronary territory after SAH indicate catecholamine-induced stress cardiomyopathy. It is managed supportively, with inotropes such as dobutamine or milrinone if cardiac output is low. Antiplatelets, heparin, stenting and thrombolysis in a patient with an unsecured ruptured aneurysm risk catastrophic rebleeding. Aggressive diuresis and fluid restriction cause hypovolaemia, raising the risk of DCI.`,
    },
    {
      id: 'q14',
      question: `A 45-year-old woman with WFNS grade II SAH from a ruptured posterior communicating artery aneurysm is admitted to a neurosurgical centre on the evening of the bleed. Both clipping and coiling are available. When should the aneurysm ideally be secured?`,
      options: [
        `After 14 days, once the vasospasm period has passed`,
        `As early as feasible, ideally within 24 hours`,
        `Between days 4 and 10`,
        `Only if she rebleeds`,
        `After a 3-week course of nimodipine`,
      ],
      correctAnswer: 1,
      explanation: `The risk of rebleeding is highest in the first hours and days, and a rebleed is often fatal, so current guidelines recommend securing the aneurysm as early as feasible, ideally within 24 hours. Early treatment also allows aggressive treatment of DCI later. Delayed surgery after the vasospasm period was historical practice and exposes the patient to rebleeding. Operating between days 4 and 10 coincides with peak vasospasm risk.`,
    },
    {
      id: 'q15',
      question: `A 34-year-old woman at 34 weeks' gestation presents with sudden severe headache and vomiting. Blood pressure is 150/95 mmHg with no proteinuria. GCS is 15. The obstetric team is unsure whether brain imaging is safe. What is the most appropriate next step?`,
      options: [
        `Give magnesium sulphate and deliver without imaging`,
        `Perform lumbar puncture before any imaging`,
        `Delay imaging until after delivery`,
        `Urgent non-contrast CT of the head`,
        `Treat as migraine with paracetamol`,
      ],
      correctAnswer: 3,
      explanation: `A thunderclap headache in pregnancy demands urgent brain imaging to exclude SAH, cerebral venous thrombosis and other emergencies. The fetal radiation dose from head CT is very small, because the fetus lies outside the beam, and imaging must not be withheld. Delaying imaging until delivery risks rebleeding. Treating as eclampsia without proteinuria or seizures, or as migraine, risks missing SAH. LP without first excluding a mass lesion or hydrocephalus is inappropriate.`,
    },
    {
      id: 'q16',
      question: `A 39-year-old man with suspected SAH is found to have a haemoglobin of 6.2 g/dL from sickle cell disease. CT within 4 hours of a thunderclap headache is reported as normal, but he has neck stiffness. What is the most appropriate interpretation?`,
      options: [
        `A normal CT within 6 hours excludes SAH in all patients`,
        `Neck stiffness alone confirms bacterial meningitis`,
        `Severe anaemia makes blood less dense on CT, so SAH is not excluded`,
        `Sickle cell disease does not cause intracranial haemorrhage`,
        `MRI is contraindicated in sickle cell disease`,
      ],
      correctAnswer: 2,
      explanation: `The density of blood on CT depends on its haemoglobin concentration, so in profound anaemia acute haemorrhage may be nearly isodense and missed. A normal early CT does not exclude SAH here, and LP and vascular imaging are needed. Sickle cell disease causes moyamoya vasculopathy and aneurysms, and haemorrhagic stroke occurs in adults. Neck stiffness does not confirm meningitis, and MRI is not contraindicated in sickle cell disease.`,
    },
    {
      id: 'q17',
      question: `A 56-year-old woman is on day 7 after coiling. Her MCA mean velocity on transcranial Doppler is 210 cm/s, and the extracranial ICA velocity is 30 cm/s. She is alert with no new deficit. How should these findings be interpreted?`,
      options: [
        `Hyperaemia, since the Lindegaard ratio is below 3`,
        `A normal result after coiling`,
        `Evidence of rebleeding`,
        `An indication for immediate fluid restriction`,
        `Severe vasospasm, as the Lindegaard ratio is about 7`,
      ],
      correctAnswer: 4,
      explanation: `An MCA mean velocity above about 200 cm/s and a Lindegaard ratio (MCA divided by extracranial ICA velocity, 210 divided by 30, about 7) above 6 indicate severe vasospasm. A ratio below 3 would suggest hyperaemia instead. TCD does not detect rebleeding. Although she has no deficit yet, she is at high risk of DCI and needs close monitoring, euvolaemia and readiness to treat; fluid restriction is harmful.`,
    },
    {
      id: 'q18',
      question: `A 48-year-old man with aneurysmal SAH has had a single generalised seizure at onset and none since. His aneurysm is secured on the second day. What is the most appropriate approach to antiseizure therapy?`,
      options: [
        `Use levetiracetam if treatment is given, rather than phenytoin`,
        `Phenytoin for 2 years`,
        `Lifelong carbamazepine`,
        `Sodium valproate with phenytoin for 6 months`,
        `No antiseizure drug and no monitoring for seizures`,
      ],
      correctAnswer: 0,
      explanation: `Routine long-term prophylaxis is not recommended after SAH, and phenytoin is associated with worse cognitive outcome. When an antiseizure drug is given, levetiracetam is commonly preferred, and the duration is usually short. Lifelong carbamazepine or long courses of phenytoin are not justified after a single onset seizure. Ignoring seizures altogether is wrong, because non-convulsive seizures can cause unexplained deterioration.`,
    },
    {
      id: 'q19',
      question: `A 41-year-old woman with SAH has an external ventricular drain. Before her aneurysm is secured, the drain is left open at the level of the ear with large volumes of CSF draining. She suddenly develops severe headache and her GCS falls. CT shows new subarachnoid blood. Which factor most likely contributed?`,
      options: [
        `Inadequate nimodipine dosing`,
        `Excessive CSF drainage reducing tamponade around the aneurysm`,
        `Infection of the drain`,
        `Hyponatraemia`,
        `Delayed cerebral ischaemia`,
      ],
      correctAnswer: 1,
      explanation: `Overdrainage of CSF through an EVD before the aneurysm is secured lowers ICP and the transmural tamponade around the aneurysm, which may promote rebleeding. The drain should be set at a controlled height and clamped during movement. New blood on CT indicates rebleeding, not DCI. Ventriculitis and hyponatraemia do not cause new subarachnoid blood. Nimodipine has no effect on rebleeding.`,
    },
    {
      id: 'q20',
      question: `A 47-year-old man in Enugu has aneurysmal SAH (WFNS grade II) from a 7 mm left posterior communicating artery aneurysm on CTA. The hospital has experienced vascular neurosurgeons but no endovascular service; the nearest coiling centre would involve a delay of about 3 weeks. What is the most appropriate plan?`,
      options: [
        `Wait for coiling, as ISAT proved it superior for all aneurysms`,
        `Treat conservatively with nimodipine alone`,
        `Treat with tranexamic acid until coiling is available`,
        `Early surgical clipping at the local centre`,
        `Discharge and review with repeat CTA in 6 weeks`,
      ],
      correctAnswer: 3,
      explanation: `The aneurysm should be secured early, because rebleeding risk is greatest early and a rebleed is often fatal. Where experienced clipping is available and coiling would require weeks of delay, early clipping is the appropriate choice. ISAT applied only where both treatments were available and did not justify long delays. Nimodipine does not prevent rebleeding, and prolonged tranexamic acid increases ischaemia without improving outcome. Discharge is unsafe.`,
    },
    {
      id: 'q21',
      question: `A 62-year-old man with SAH arrives with GCS 5 (WFNS grade V). CT shows acute hydrocephalus with modest subarachnoid blood and no intracerebral haematoma. His family asks whether anything can be done. What is the most appropriate next step?`,
      options: [
        `Resuscitate, insert an external ventricular drain and reassess his grade`,
        `Withdraw active treatment, as grade V is uniformly fatal`,
        `Immediate clipping without addressing the hydrocephalus`,
        `Give high-dose dexamethasone and reassess in 1 week`,
        `Perform lumbar puncture to relieve pressure`,
      ],
      correctAnswer: 0,
      explanation: `Poor grade may be partly due to reversible factors such as hydrocephalus, so the right approach is resuscitation, EVD insertion and reassessment; many such patients improve and some make a good recovery. Withdrawing care at once ignores this. Clipping without treating hydrocephalus leaves a reversible cause of coma untreated. Steroids have no role, and LP is unsafe when the patient is comatose with hydrocephalus of uncertain type.`,
    },
    {
      id: 'q22',
      question: `A 31-year-old woman has a 10-day history of recurrent sudden severe headaches, each lasting a few hours, starting 2 weeks after delivery. CT shows a small amount of blood in a sulcus over the left frontal convexity. CTA shows multifocal segmental narrowing of several cerebral arteries without an aneurysm. What is the most likely diagnosis?`,
      options: [
        `Ruptured anterior communicating artery aneurysm`,
        `Perimesencephalic non-aneurysmal SAH`,
        `Reversible cerebral vasoconstriction syndrome`,
        `Cerebral amyloid angiopathy`,
        `Bacterial meningitis`,
      ],
      correctAnswer: 2,
      explanation: `Recurrent thunderclap headaches in the postpartum period with convexity SAH and multifocal segmental arterial narrowing are characteristic of reversible cerebral vasoconstriction syndrome; the narrowing resolves within about 3 months. An AComA aneurysm would cause basal or interhemispheric blood and be seen on CTA. Perimesencephalic SAH is centred anterior to the brainstem. Amyloid angiopathy occurs in the elderly. Meningitis does not cause recurrent thunderclap headaches with segmental narrowing.`,
    },
    {
      id: 'q23',
      question: `A CT scan from a 50-year-old woman with SAH shows thick blood filling the Sylvian fissures and basal cisterns with blood in both lateral ventricles. Which complication should be specifically anticipated from this appearance?`,
      options: [
        `Chronic subdural haematoma within 1 week`,
        `Diabetes insipidus within 24 hours`,
        `Spontaneous resolution with no further risk`,
        `Rebleeding in 100% of patients`,
        `A high risk of vasospasm and delayed cerebral ischaemia`,
      ],
      correctAnswer: 4,
      explanation: `Thick cisternal blood with bilateral intraventricular haemorrhage is modified Fisher grade 4, which carries the highest risk of symptomatic vasospasm and delayed cerebral ischaemia; she needs close monitoring between about the third and fourteenth days. The CT grade does not predict certain rebleeding. Diabetes insipidus and chronic subdural haematoma are not specific consequences. The appearance indicates a severe haemorrhage rather than one likely to resolve without risk.`,
    },
    {
      id: 'q24',
      question: `A 44-year-old woman has autosomal dominant polycystic kidney disease, and her mother and sister both had aneurysmal SAH. She is asymptomatic and asks about screening. What is the most appropriate advice?`,
      options: [
        `Screening is never indicated in asymptomatic people`,
        `Catheter angiography every year`,
        `Lumbar puncture to detect xanthochromia`,
        `Offer MR or CT angiography after counselling about implications`,
        `Start prophylactic nimodipine`,
      ],
      correctAnswer: 3,
      explanation: `Two first-degree relatives with aneurysmal SAH, together with polycystic kidney disease, place her at substantially increased risk, and screening by MRA or CTA is recommended after counselling about the consequences of finding an aneurysm. Annual catheter angiography is invasive and unjustified for screening. LP detects bleeding, not unruptured aneurysms. Nimodipine has no preventive role. Screening is appropriate in selected high-risk groups such as hers.`,
    },
    {
      id: 'q25',
      question: `A 53-year-old man is recovering after clipping of an aneurysm and treatment of vasospasm. In the sixth week he is not progressing in rehabilitation, with slowing of thought, an unsteady broad-based gait and new urinary incontinence. Which is the most appropriate investigation?`,
      options: [
        `Electroencephalography`,
        `Non-contrast CT of the head`,
        `Serum vitamin B12`,
        `MRI of the lumbar spine`,
        `Repeat catheter angiography`,
      ],
      correctAnswer: 1,
      explanation: `Cognitive slowing, gait disturbance and incontinence in a SAH survivor who has stopped improving suggest chronic communicating hydrocephalus, which may need a ventriculoperitoneal shunt. A non-contrast CT showing ventricular enlargement is the key investigation. EEG would look for seizures, which do not explain the triad. Lumbar spine MRI and vitamin B12 are not first-line here. Repeat angiography is not needed to diagnose hydrocephalus.`,
    },
  ],
};

export default article;
