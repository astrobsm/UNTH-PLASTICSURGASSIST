import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Carotid Artery Disease and Stroke Prevention: Evaluation and Management of Extracranial Carotid Stenosis`,

  overview: `Stroke is the second commonest cause of death in the world and a leading cause of adult disability. In Nigeria it fills the medical wards of every teaching hospital, and the survivors, often men and women in the middle of their working lives, are left hemiplegic, aphasic and dependent on their families. Most strokes are ischaemic, and a meaningful fraction of ischaemic strokes arise from atherosclerotic disease at the bifurcation of the common carotid artery in the neck. That fraction matters to the surgeon because it is the one part of the stroke burden that can be prevented by an operation.

Carotid endarterectomy is one of the most thoroughly tested operations in surgery. Large randomised trials in the 1990s showed that removing a severely stenosed, symptomatic plaque reduces the risk of a disabling stroke far more than medical treatment of that era, provided the operation is done soon after the warning event and by a team whose own complication rate is low. Later trials compared carotid stenting with endarterectomy, and the most recent trials have re-examined whether asymptomatic stenosis still needs intervention at all now that statins, modern antiplatelet therapy and tight blood pressure control have lowered the natural stroke risk. The answers are nuanced, and examiners at both the MBBS and fellowship levels like to test them.

The patient who most needs carotid surgery often looks well. A transient episode of weakness of one hand, a few minutes of slurred speech or a curtain falling over one eye can resolve completely before the patient reaches hospital. The risk of a major stroke is highest in the first days after such a warning, and the opportunity for prevention is lost if the episode is dismissed, if imaging is delayed for weeks, or if the patient is sent home without antiplatelet and statin therapy.

This lecture covers the definitions, epidemiology (global and, where it is genuinely known, African), the applied anatomy of the carotid system and the cerebral collateral circulation, the pathology of the atherosclerotic plaque and the mechanisms by which it causes stroke, and the clinical features of carotid territory transient ischaemic attack (TIA), amaurosis fugax and stroke. It then explains duplex ultrasound and the other imaging methods, how stenosis is measured, and how to interpret the reports. Management is presented as algorithms: emergency assessment of the TIA patient, best medical therapy, the evidence for and the indications for carotid endarterectomy and stenting in symptomatic and asymptomatic disease, and the step-by-step conduct of endarterectomy. Complications, prognosis, special groups (children, sickle cell disease, pregnancy, the elderly) and practice in a resource-limited setting such as ours complete the lecture.`,

  learningObjectives: [
    `Describe the anatomy of the carotid bifurcation, the circle of Willis and the structures at risk during carotid surgery`,
    `Explain the pathology of carotid atherosclerosis and the mechanisms (artery-to-artery embolism, haemodynamic failure, occlusion) by which it causes stroke`,
    `Recognise carotid territory TIA, amaurosis fugax and stroke, distinguish them from posterior circulation events and mimics, and stratify early stroke risk`,
    `Interpret duplex ultrasound velocity criteria and the NASCET and ECST methods of measuring stenosis, and choose appropriately between duplex, CT angiography, MR angiography and catheter angiography`,
    `Prescribe best medical therapy for carotid disease, including antiplatelet regimens, statins and blood pressure targets`,
    `State the evidence-based indications and timing for carotid endarterectomy and stenting in symptomatic and asymptomatic disease, and the acceptable perioperative stroke and death rates`,
    `Outline the operative steps of carotid endarterectomy, including cerebral protection, shunting, patching and the management of the distal end point`,
    `Anticipate, recognise and manage the complications of carotid intervention, including perioperative stroke, neck haematoma, cranial nerve injury and cerebral hyperperfusion syndrome`,
    `Adapt the assessment and management of carotid disease to special groups and to a resource-limited Nigerian setting`,
  ],

  sections: [
    {
      title: `Definitions and Scope`,
      content: `Precise language matters in carotid disease because the indications for surgery depend on it. The key definitions are set out below.

| Term | Definition |
| --- | --- |
| Carotid stenosis | Narrowing of the extracranial carotid artery, almost always at the origin of the internal carotid artery (ICA) and the bulb |
| Symptomatic stenosis | Stenosis in a patient who has had an ipsilateral carotid territory TIA, amaurosis fugax or non-disabling ischaemic stroke within the previous 6 months |
| Asymptomatic stenosis | Stenosis without ipsilateral symptoms in the last 6 months, usually found on screening, after a bruit, or on the contralateral side to a symptomatic lesion |
| Transient ischaemic attack | A transient episode of focal neurological dysfunction caused by ischaemia of brain, spinal cord or retina, without acute infarction on imaging (tissue-based definition) |
| Ischaemic stroke | An episode of focal neurological dysfunction caused by infarction of brain, spinal cord or retina, shown on imaging or lasting more than 24 hours |
| Amaurosis fugax | Transient monocular loss of vision caused by retinal ischaemia, classically from emboli from the ipsilateral ICA |
| Near occlusion | Severe stenosis with collapse of the distal ICA, which becomes narrower than the contralateral ICA or the ipsilateral external carotid |
| Occlusion | Complete absence of flow in the ICA; not amenable to endarterectomy in the chronic setting |

The traditional definition of TIA as a deficit lasting less than 24 hours has been replaced by the tissue-based definition. About a third of patients with symptoms lasting a few hours show infarction on diffusion-weighted MRI; they have had a minor stroke, even though their symptoms resolved. The practical point is that both TIA and minor stroke are warning events that demand the same urgent pathway.

The 6-month window for "symptomatic" comes from the trials: the benefit of surgery falls steadily with time from the last event, and by 6 months a previously symptomatic plaque behaves much like an asymptomatic one.

This lecture deals with extracranial carotid disease, mainly atherosclerosis. Intracranial stenosis, vertebrobasilar disease, cardioembolic stroke and haemorrhagic stroke are covered elsewhere and appear here only where they enter the differential diagnosis.`,
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `Carotid disease must be understood against the wider picture of stroke, because the carotid lesion is only one of several causes and the risk factors overlap.`,
      subsections: [
        {
          title: `Global burden`,
          content: `Stroke is the second leading cause of death and the third leading cause of combined death and disability worldwide, according to the Global Burden of Disease studies. Roughly four in five strokes are ischaemic. Large-artery atherosclerosis of the extracranial carotid arteries is responsible for an estimated 10–20% of ischaemic strokes in Western populations, and the figure of 15–20% is often quoted in textbooks. Cardioembolism (mainly atrial fibrillation), small vessel (lacunar) disease and other or undetermined causes account for the rest.

Population studies of older adults in high-income countries find a carotid stenosis of 50% or more in a small minority, rising with age and more common in men and smokers. Severe asymptomatic stenosis is uncommon in the general population, which is why population screening is not recommended.

The overall burden of stroke has shifted to low- and middle-income countries, which now carry most of the stroke deaths and disability in the world, with younger age at onset and higher case fatality than in high-income countries.`,
        },
        {
          title: `Nigeria and West Africa`,
          content: `Stroke is a major cause of medical admission and death in Nigerian hospitals. The Stroke Investigative Research and Educational Network (SIREN) case-control study in Nigeria and Ghana found that a small number of modifiable risk factors explained almost all of the stroke risk, and hypertension was by far the most important of them. Dyslipidaemia, diabetes, central obesity, cardiac disease, salt and red meat intake, low green vegetable intake, stress and tobacco also contributed.

The pattern of stroke differs from that in Europe. Hypertension-driven small vessel disease and intracerebral haemorrhage form a larger share of strokes in sub-Saharan Africa, and patients are younger. Hospital-based duplex studies from several African centres suggest that severe extracranial carotid stenosis is found less often in stroke patients than in Western series, but reliable population data are lacking, and the epidemiological transition (urbanisation, smoking, diabetes, sedentary living and longer survival) means atherosclerotic carotid disease is increasing. Carotid endarterectomy is performed in only a few Nigerian centres, so much carotid disease is probably under-diagnosed rather than absent.

The honest summary for an examination is that hypertension is the dominant stroke risk factor in Nigeria, that carotid atherosclerosis is less studied but real and probably rising, and that local population figures for carotid stenosis prevalence are not yet available.`,
        },
        {
          title: `Risk factors for carotid atherosclerosis`,
          content: `| Category | Risk factors |
| --- | --- |
| Non-modifiable | Increasing age, male sex, family history of premature vascular disease |
| Major modifiable | Hypertension, cigarette smoking, diabetes mellitus, dyslipidaemia (raised LDL cholesterol) |
| Other modifiable | Obesity and central adiposity, physical inactivity, chronic kidney disease, excess alcohol, unhealthy diet |
| Markers of risk | Coronary artery disease, peripheral arterial disease, abdominal aortic aneurysm, previous neck irradiation |

Carotid disease is a marker of systemic atherosclerosis. Patients with carotid stenosis die more often from myocardial infarction than from stroke, which is why cardiovascular risk reduction is the foundation of treatment whatever is done to the carotid itself.`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Physiology`,
      content: `A clear picture of the anatomy explains the symptoms of carotid disease, the patterns of collateral protection, and the dangers of the operation.`,
      subsections: [
        {
          title: `The carotid arteries`,
          content: `The right common carotid artery (CCA) arises from the brachiocephalic trunk behind the right sternoclavicular joint; the left arises directly from the aortic arch. Each CCA ascends in the carotid sheath with the internal jugular vein laterally and the vagus nerve posteriorly between them. It has no branches in the neck.

The CCA bifurcates at about the upper border of the thyroid cartilage (level of C3–C4), although the level varies and a high bifurcation makes surgery harder. The ICA usually lies posterolateral to the external carotid artery (ECA) at its origin. It begins with a dilatation, the carotid bulb (sinus), which contains baroreceptors innervated by the carotid sinus nerve (a branch of the glossopharyngeal nerve). The carotid body, a chemoreceptor, lies in the adventitia of the bifurcation.

The ICA has no branches in the neck, which is how it is identified at operation and on duplex. It enters the skull through the carotid canal, passes through the cavernous sinus, gives off the ophthalmic artery, and ends by dividing into the anterior and middle cerebral arteries. The ECA, by contrast, gives off branches in the neck, the first usually being the superior thyroid artery.`,
        },
        {
          title: `Collateral circulation and the circle of Willis`,
          content: `The brain receives blood from both carotid arteries and both vertebral arteries, which communicate through the circle of Willis at the base of the brain: the anterior communicating artery links the two anterior cerebral arteries, and the posterior communicating arteries link each ICA with the posterior cerebral circulation. Further collaterals exist between the ECA and ICA through the ophthalmic artery (orbital branches of the facial and maxillary arteries), and over the cortex through leptomeningeal anastomoses.

A complete circle is present in fewer than half of people. This variability explains why one patient tolerates a clamped or occluded ICA without any deficit while another develops a stroke, and why some patients need a shunt during endarterectomy.

Cerebral blood flow is maintained fairly constant over a wide range of mean arterial pressures by autoregulation. Distal to a severe stenosis the arterioles are already maximally dilated, so flow becomes pressure-passive. After the stenosis is removed, autoregulation may take days to recover; this is the basis of the hyperperfusion syndrome.`,
        },
        {
          title: `Structures at risk during carotid surgery`,
          content: `| Structure | Where it lies | Effect of injury |
| --- | --- | --- |
| Marginal mandibular branch of facial nerve | Below the angle of the mandible, deep to platysma | Drooping of the corner of the mouth |
| Greater auricular nerve | Upper end of incision over sternocleidomastoid | Numbness of the earlobe and angle of jaw |
| Hypoglossal nerve (XII) | Crosses ICA and ECA superficially, 1–3 cm above the bifurcation | Ipsilateral tongue deviation, dysarthria, difficulty with mastication |
| Vagus nerve (X) | Within the carotid sheath, posterior, between artery and vein | Hoarseness from vocal cord palsy |
| Recurrent laryngeal nerve | Branch of vagus; injured by clamping the vagus or excessive retraction | Ipsilateral vocal cord palsy, hoarseness |
| Superior laryngeal nerve | Deep to ICA and ECA near the bifurcation | Voice fatigue, loss of high pitch |
| Glossopharyngeal nerve (IX) | High in the neck with very distal exposure | Dysphagia, aspiration |
| Ansa cervicalis | On the front of the carotid sheath | May be divided with little consequence |

Bilateral cranial nerve palsy can be catastrophic: bilateral hypoglossal or recurrent laryngeal nerve injury may obstruct the airway. Before operating on the second side after a previous contralateral endarterectomy, check the vocal cords.`,
        },
      ],
    },
    {
      title: `Pathology and Mechanisms of Stroke`,
      content: `More than 90% of extracranial carotid disease is atherosclerotic. The plaque characteristically forms on the outer wall of the carotid bulb opposite the flow divider, where flow separation creates an area of low and oscillating wall shear stress. This is why disease concentrates at the bifurcation and the first 1–2 cm of the ICA, and why the endarterectomy can usually be completed through a short arteriotomy.`,
      subsections: [
        {
          title: `Development of the plaque`,
          content: `Atherosclerosis begins with endothelial dysfunction. LDL cholesterol enters the intima, is oxidised, and attracts monocytes that become lipid-laden macrophages (foam cells). Smooth muscle cells migrate from the media and lay down a fibrous cap over a lipid-rich necrotic core. With time the plaque enlarges, calcifies and may outgrow the vessel lumen.

The clinical behaviour of the plaque depends more on its composition than its size. A stable plaque has a thick fibrous cap and a small lipid core. A vulnerable plaque has:

- a thin or ruptured fibrous cap
- a large lipid-rich necrotic core
- intraplaque haemorrhage from fragile neovessels
- surface ulceration with adherent thrombus
- active inflammation

Rupture of the cap exposes thrombogenic material, platelets aggregate, and fragments of thrombus or plaque debris embolise to the brain or retina.`,
        },
        {
          title: `How carotid disease causes stroke`,
          content: `1. Artery-to-artery embolism is the commonest mechanism. Platelet-fibrin emboli, cholesterol crystals or plaque debris lodge in the ophthalmic, retinal or middle cerebral artery branches. This explains why symptoms can occur with moderate stenosis and why ulcerated plaques are dangerous.
2. Haemodynamic failure occurs when a very severe stenosis or occlusion, combined with a poor circle of Willis, reduces perfusion. Watershed (border-zone) infarcts between the territories of the major cerebral arteries are typical, and symptoms may be provoked by standing, antihypertensive treatment or dehydration.
3. Acute occlusion of the ICA by thrombus may propagate into the intracranial ICA and middle cerebral artery, causing a major hemispheric stroke.

Bright yellow, refractile cholesterol emboli seen at retinal arteriolar bifurcations on fundoscopy (Hollenhorst plaques) are visible evidence of embolism from the carotid.`,
        },
        {
          title: `Non-atherosclerotic carotid disease`,
          content: `| Condition | Typical patient | Key features |
| --- | --- | --- |
| Carotid dissection | Young adult, after neck trauma or manipulation, sometimes spontaneous | Neck or facial pain, ipsilateral Horner syndrome, delayed TIA or stroke |
| Fibromuscular dysplasia | Young or middle-aged women | Beaded appearance of mid and distal ICA; also renal arteries |
| Takayasu arteritis | Young women; reported from Africa and Asia | Absent pulses, bruits, raised inflammatory markers, long smooth stenoses of the CCA |
| Radiation arteriopathy | Previous radiotherapy for head and neck cancer or lymphoma | Long, fibrotic lesions; often treated by stenting |
| Carotid body tumour | Any age; more common at altitude | Painless pulsatile mass at the bifurcation, splaying ICA and ECA (lyre sign) |
| HIV-associated vasculopathy | People living with HIV | Aneurysmal and occlusive disease in young patients |
| Sickle cell vasculopathy | Children with sickle cell anaemia | Stenosis of terminal ICA and proximal intracranial arteries |

These conditions matter in Nigerian practice because our patients are younger on average, and dissection, Takayasu arteritis, HIV vasculopathy and sickle cell disease are relatively more important than in older Western populations.`,
        },
      ],
    },
    {
      title: `Classification of Stroke and of Carotid Stenosis`,
      content: `Classification serves two purposes: to identify the mechanism of an ischaemic stroke (so that prevention can be targeted) and to grade the carotid lesion (so that the evidence from trials can be applied).`,
      subsections: [
        {
          title: `TOAST classification of ischaemic stroke`,
          content: `| TOAST category | Description | Main prevention |
| --- | --- | --- |
| Large-artery atherosclerosis | Stenosis over 50% or occlusion of a relevant extracranial or intracranial artery | Antiplatelet, statin, carotid revascularisation when indicated |
| Cardioembolism | Atrial fibrillation, recent myocardial infarction, mechanical valve, rheumatic mitral stenosis, endocarditis | Anticoagulation or treatment of the source |
| Small vessel occlusion (lacunar) | Small deep infarct, classic lacunar syndrome, usually hypertensive | Blood pressure control, antiplatelet, statin |
| Other determined cause | Dissection, vasculitis, hypercoagulable states, sickle cell disease | Specific to cause |
| Undetermined | Two or more causes, negative work-up, or incomplete work-up | Individualised |

A lacunar syndrome (pure motor, pure sensory, ataxic hemiparesis) in a hypertensive patient usually indicates small vessel disease, even when an incidental carotid stenosis is present. Operating on such a stenosis is unlikely to prevent the next lacunar stroke.`,
        },
        {
          title: `Measuring stenosis: NASCET and ECST`,
          content: `The two great symptomatic trials measured stenosis differently on catheter angiography, and the difference is examined often.

| Method | Formula | Denominator |
| --- | --- | --- |
| NASCET | (1 minus narrowest residual lumen divided by normal distal ICA diameter) multiplied by 100 | Diameter of the normal ICA well beyond the bulb |
| ECST | (1 minus narrowest residual lumen divided by estimated original bulb diameter) multiplied by 100 | Estimated diameter of the bulb at the level of the stenosis |

Because the bulb is wider than the distal ICA, the ECST method gives a higher percentage for the same lesion. Approximate equivalents are:

| NASCET | ECST |
| --- | --- |
| 30% | 65% |
| 50% | 75% |
| 70% | 85% |

The NASCET method is now the international standard, and duplex velocity criteria are calibrated against it. When you read a report or a paper, always ask which method was used. A "70% stenosis" by ECST is only about 50% by NASCET.`,
        },
        {
          title: `Clinical grading for decisions`,
          content: `For practical decision-making, stenoses are grouped by symptom status and NASCET degree:

| Group | Implication |
| --- | --- |
| Symptomatic, less than 50% | No benefit from surgery; medical therapy |
| Symptomatic, 50–69% | Moderate benefit from endarterectomy, mainly in men, the elderly and when done early |
| Symptomatic, 70–99% without near occlusion | Large benefit from endarterectomy; the strongest indication in vascular surgery |
| Symptomatic near occlusion | Uncertain benefit; consider if recurrent symptoms despite medical therapy |
| Occlusion | No role for endarterectomy; medical therapy |
| Asymptomatic, 60–99% | Small absolute benefit from intervention; selected patients only |

The modified Rankin Scale (mRS) is used to describe disability after stroke. A non-disabling stroke (mRS 0–2) is a reason to proceed with prevention; a patient left severely dependent by a large infarct gains little from carotid surgery.`,
        },
      ],
    },
    {
      title: `Clinical Features`,
      content: `The history is the most important part of the assessment because the indication for surgery rests on whether symptoms have occurred in the territory of the stenosed artery.`,
      subsections: [
        {
          title: `Carotid territory symptoms`,
          content: `Symptoms are on the same side as the lesion for the eye and on the opposite side for the body.

- Ipsilateral eye: amaurosis fugax, often described as a curtain or shade coming down over one eye for seconds to minutes, then lifting; retinal artery occlusion causes permanent loss
- Contralateral face, arm or leg: weakness, clumsiness or numbness, typically face and arm more than leg in middle cerebral artery territory
- Language: expressive or receptive aphasia when the dominant (usually left) hemisphere is affected
- Non-dominant hemisphere: neglect, visuospatial disturbance
- Contralateral homonymous visual field defect

Ask specifically about each episode: what happened, which side, how long, whether vision was lost in one eye or in one half of the field of both eyes, and when the last episode occurred. The date of the most recent event drives the urgency of everything that follows.`,
        },
        {
          title: `Non-carotid and non-focal symptoms`,
          content: `Many patients referred with "carotid symptoms" have something else. These do not indicate symptomatic carotid disease:

- Isolated dizziness, vertigo, diplopia, dysarthria alone, ataxia or bilateral visual loss, which suggest the vertebrobasilar territory
- Syncope, presyncope or generalised weakness
- Confusion, memory loss or "drop attacks" without focal signs

**Mimics of TIA and stroke** include hypoglycaemia, migraine aura, focal seizures with Todd paresis, subdural haematoma, intracranial tumour, multiple sclerosis, peripheral nerve lesions and functional disorders. Always check the capillary glucose.

A deficit that marches gradually from one body part to another over minutes, or positive phenomena such as tingling or flashing lights, suggests migraine or a seizure rather than ischaemia, which typically produces sudden negative symptoms.`,
        },
        {
          title: `Examination`,
          content: `- Blood pressure in both arms (a difference of more than 15–20 mmHg suggests subclavian or innominate disease) and pulse rhythm (atrial fibrillation)
- Auscultation of the neck: a carotid bruit is neither sensitive nor specific for severe stenosis; a very tight stenosis or occlusion may be silent, and bruits may be transmitted from the heart or the ECA
- Full neurological examination, documenting the deficit (the NIH Stroke Scale is used in stroke units)
- Fundoscopy for retinal emboli and hypertensive or diabetic retinopathy
- Cardiac examination for murmurs, and the peripheral pulses for evidence of generalised atherosclerosis
- Assessment of the neck for surgical access: obesity, short neck, previous surgery or radiotherapy, tracheostomy

The finding of a bruit in an asymptomatic patient is an indication to assess cardiovascular risk, not an automatic indication for imaging or surgery.`,
        },
        {
          title: `Early risk of stroke after TIA`,
          content: `The risk of stroke after a TIA or minor stroke is front-loaded: a substantial proportion of the strokes that follow occur within the first 48 hours and the first week. In patients with a severe symptomatic carotid stenosis, the early recurrence risk is higher still. This is the reason for the "two-week rule" for endarterectomy.

The ABCD2 score was widely used to predict early stroke risk:

| Feature | Points |
| --- | --- |
| Age 60 years or more | 1 |
| Blood pressure 140/90 mmHg or more at presentation | 1 |
| Clinical: unilateral weakness | 2 |
| Clinical: speech disturbance without weakness | 1 |
| Duration 60 minutes or more | 2 |
| Duration 10–59 minutes | 1 |
| Diabetes | 1 |

Guidelines now differ on its use. The UK NICE guideline (2019) advises against relying on risk scores and recommends that everyone with a suspected TIA be given aspirin and seen by a specialist within 24 hours, because a low score does not exclude a tight carotid stenosis or atrial fibrillation. The practical lesson: a low ABCD2 score must never delay carotid imaging.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigation answers four questions: is this a stroke or a mimic, is it ischaemic or haemorrhagic, what is the mechanism, and is there a carotid lesion that would benefit from intervention.`,
      subsections: [
        {
          title: `Baseline tests`,
          content: `- Capillary glucose immediately, then fasting glucose and HbA1c
- Full blood count (polycythaemia, thrombocytosis, sickle cell disease), ESR or CRP when vasculitis is possible
- Electrolytes, urea and creatinine (needed before contrast imaging)
- Lipid profile
- 12-lead ECG, with prolonged ambulatory monitoring when the source is unclear, looking for atrial fibrillation
- Echocardiography when a cardiac source is suspected
- HIV serology, syphilis serology and haemoglobin electrophoresis in young patients and where clinically appropriate
- Brain imaging: non-contrast CT excludes haemorrhage and mimics; diffusion-weighted MRI is more sensitive for small infarcts and confirms the vascular territory`,
        },
        {
          title: `Duplex ultrasound`,
          content: `Duplex ultrasound combines B-mode imaging of the plaque with Doppler measurement of flow velocity. It is cheap, safe, repeatable and available in many Nigerian centres, and it is the first-line test. As the lumen narrows, velocity through the stenosis rises. The Society of Radiologists in Ultrasound consensus criteria (2003), calibrated to NASCET, are widely used:

| NASCET stenosis | ICA peak systolic velocity | ICA end-diastolic velocity | ICA/CCA PSV ratio | Plaque on B-mode |
| --- | --- | --- | --- | --- |
| Normal | Less than 125 cm/s | Less than 40 cm/s | Less than 2.0 | None |
| Less than 50% | Less than 125 cm/s | Less than 40 cm/s | Less than 2.0 | Present |
| 50–69% | 125–230 cm/s | 40–100 cm/s | 2.0–4.0 | Present |
| 70% to near occlusion | More than 230 cm/s | More than 100 cm/s | More than 4.0 | Present |
| Near occlusion | High, low or undetectable | Variable | Variable | Visible narrow lumen |
| Occlusion | No flow | No flow | Not applicable | No detectable lumen |

Pitfalls in interpretation:

- Velocities fall again at near occlusion, so a "string" lumen with low velocity can be mistaken for a moderate stenosis or an occlusion
- A contralateral occlusion raises velocities on the patent side through compensatory flow, overestimating the stenosis
- Heavy calcification causes acoustic shadowing and may hide the narrowest point
- Low cardiac output, aortic stenosis and tandem proximal disease lower velocities
- Results are operator-dependent; laboratories should validate their own criteria

Plaque morphology on B-mode adds information: an echolucent (dark, lipid-rich) plaque and an irregular or ulcerated surface are associated with higher stroke risk.`,
        },
        {
          title: `CT angiography`,
          content: `CT angiography (CTA) shows the whole route from the aortic arch to the intracranial circulation, measures stenosis well using NASCET criteria, defines the level of the bifurcation and the extent of disease, and reveals tandem intracranial lesions and arch anatomy that influence a decision for stenting. It is fast and increasingly available in Nigerian cities.

Disadvantages: iodinated contrast (care in renal impairment and contrast allergy), radiation, and blooming artefact from heavy calcification. Many surgeons now operate on the basis of duplex confirmed by CTA, or by two concordant duplex studies where CTA is not readily available.`,
        },
        {
          title: `MR angiography and catheter angiography`,
          content: `Contrast-enhanced MR angiography (MRA) gives good images of the arch, carotids and intracranial vessels without radiation. Time-of-flight MRA without contrast tends to overestimate stenosis because turbulent flow causes signal loss. MRI also characterises plaque (intraplaque haemorrhage) and shows small infarcts on diffusion-weighted imaging. It is costly and scarce, and contraindicated with some implanted devices.

Digital subtraction catheter angiography was the reference standard in NASCET and ECST. It carries a small risk of stroke (around 1% in older series) from catheter manipulation, which is a significant fraction of the benefit of surgery. It is now reserved for cases where non-invasive tests disagree, and is performed as part of carotid stenting.

| Modality | Strengths | Weaknesses |
| --- | --- | --- |
| Duplex | Cheap, safe, bedside, plaque morphology | Operator-dependent, limited view of arch and intracranial vessels |
| CTA | Arch to circle of Willis, fast, accurate | Contrast, radiation, calcium artefact |
| MRA | No radiation, plaque imaging, brain imaging | Cost, availability, overestimation without contrast |
| Catheter angiography | Highest resolution, dynamic | Invasive, procedural stroke risk |`,
        },
        {
          title: `Additional risk markers`,
          content: `In asymptomatic stenosis, where the absolute benefit of intervention is small, several markers help identify the minority at higher risk who may be offered revascularisation. The European Society for Vascular Surgery (ESVS) guideline lists features including:

- progression of stenosis on serial duplex
- large plaque area or juxtaluminal black (lipid-rich) area on computerised B-mode analysis
- silent ipsilateral infarction on CT or MRI
- spontaneous microembolic signals on transcranial Doppler
- intraplaque haemorrhage on MRI
- impaired cerebrovascular reserve

Transcranial Doppler (TCD) also assesses intracranial flow, detects emboli, and is used intraoperatively to monitor middle cerebral artery flow during clamping.`,
        },
      ],
    },
    {
      title: `Emergency Assessment of TIA and Stroke`,
      content: `The surgeon is part of a pathway that starts in the emergency room or clinic. The principle is speed: the window for prevention is days, not months.`,
      subsections: [
        {
          title: `Acute stroke: reperfusion first`,
          content: `A patient presenting with an acute disabling deficit is managed as a stroke emergency. After airway, breathing, circulation and glucose, urgent non-contrast CT excludes haemorrhage.

- Intravenous thrombolysis with alteplase 0.9 mg/kg (maximum 90 mg; 10% as a bolus over 1 minute, the rest infused over 60 minutes) is licensed within 4.5 hours of onset in eligible patients; tenecteplase (0.25 mg/kg as a single bolus, maximum 25 mg) is now an accepted alternative in several guidelines
- Mechanical thrombectomy for large vessel occlusion of the intracranial ICA or proximal middle cerebral artery improves outcome within 6 hours, and in selected patients up to 24 hours on perfusion imaging
- A tandem lesion (extracranial ICA stenosis or occlusion with intracranial occlusion) may be stented during thrombectomy in specialist centres

In most Nigerian hospitals thrombolysis is available only in a few centres and thrombectomy rarely. That reality increases the importance of secondary prevention, including timely carotid surgery for those who recover.`,
        },
        {
          title: `TIA and minor stroke pathway`,
          content: `1. Confirm the diagnosis is likely a TIA or minor stroke, check glucose and exclude obvious mimics.
2. Give aspirin 300 mg immediately unless contraindicated or haemorrhage is suspected, and refer for specialist assessment within 24 hours.
3. Image the brain, preferably with diffusion-weighted MRI, or CT if MRI is not available.
4. Image the carotids urgently with duplex in every patient with anterior circulation symptoms who would be a candidate for intervention.
5. Look for atrial fibrillation and other cardiac sources.
6. Start best medical therapy at once: antiplatelet, high-intensity statin, blood pressure control after the acute phase, and smoking cessation.
7. If a symptomatic stenosis of 50–99% is found, refer the same week to the vascular surgeon with the aim of endarterectomy within 14 days of the index event.

Driving and return-to-work advice should be given; patients with recent TIA or stroke should not drive until assessed.`,
        },
        {
          title: `Short-term dual antiplatelet therapy`,
          content: `For minor ischaemic stroke and high-risk TIA (not due to cardioembolism), trials such as CHANCE and POINT showed that short-term aspirin plus clopidogrel started within 24 hours reduced early recurrent stroke at the cost of a small increase in bleeding. A common regimen is clopidogrel 300 mg loading dose then 75 mg daily, with aspirin 75–100 mg daily (after an initial dose), for 21 days, followed by a single antiplatelet agent. Regimens differ between guidelines in the loading dose and duration (21 to 30 days). The ticagrelor and aspirin combination (THALES) is an alternative.

Dual antiplatelet therapy is not a reason to delay endarterectomy. Many surgeons operate on aspirin plus clopidogrel, accepting a slightly higher risk of wound haematoma in exchange for protection from embolism.`,
        },
      ],
    },
    {
      title: `Best Medical Therapy`,
      content: `Every patient with carotid disease, symptomatic or asymptomatic, operated or not, needs lifelong best medical therapy. Its improvement over the last 30 years is the main reason the annual stroke risk with asymptomatic stenosis has fallen, and is the background to current debate about intervention.`,
      subsections: [
        {
          title: `Antiplatelet therapy`,
          content: `| Agent | Usual dose | Notes |
| --- | --- | --- |
| Aspirin | 75–300 mg orally daily (75–100 mg long term in most guidelines) | Continue through endarterectomy; reduces perioperative stroke |
| Clopidogrel | 75 mg orally daily | Preferred long-term single agent in UK NICE guidance after ischaemic stroke |
| Aspirin plus modified-release dipyridamole | Aspirin 25 mg with dipyridamole 200 mg twice daily (combined capsule) | Alternative where clopidogrel is not tolerated; headache common |
| Aspirin plus clopidogrel | As above | Short term after minor stroke or TIA; mandatory around carotid stenting |

Long-term dual antiplatelet therapy is not recommended after the early period because bleeding risk outweighs benefit. Anticoagulation is indicated for cardioembolic sources such as atrial fibrillation, not for carotid atherosclerosis alone.`,
        },
        {
          title: `Lipid lowering`,
          content: `High-intensity statin therapy is recommended for all patients with atherosclerotic carotid disease. The SPARCL trial showed that atorvastatin 80 mg daily reduced recurrent stroke after stroke or TIA. Statins stabilise plaques and reduce perioperative stroke and death after endarterectomy.

Targets differ between guidelines. The Treat Stroke to Target (TST) trial supported a target LDL cholesterol below 1.8 mmol/L (70 mg/dL) after ischaemic stroke or TIA with atherosclerosis, and this is the AHA/ASA target. European cardiology guidance classes these patients as very high risk and aims lower, below 1.4 mmol/L with a reduction of at least 50% from baseline. Ezetimibe is added when the target is not reached on a statin; PCSK9 inhibitors are effective but rarely affordable in our setting. Generic atorvastatin and rosuvastatin are widely available in Nigeria and are cost-effective.`,
        },
        {
          title: `Blood pressure, diabetes and lifestyle`,
          content: `- Hypertension: after the acute phase, lower blood pressure towards a target of about 130/80 mmHg in most patients; thiazide-like diuretics, ACE inhibitors or angiotensin receptor blockers and calcium channel blockers are all suitable. Caution is needed in a patient with bilateral severe stenosis or a symptomatic haemodynamic lesion, where aggressive lowering before revascularisation may provoke ischaemia
- Diabetes: optimise glycaemic control and choose agents with proven cardiovascular benefit where available
- Smoking: complete cessation, with support and nicotine replacement where affordable
- Diet: reduce salt (a key target in Nigeria, given the SIREN findings), increase vegetables and fruit, limit saturated fat and processed meat
- Physical activity and weight reduction
- Limit alcohol

The surgeon should check that these measures are in place at every visit. An endarterectomy performed on a patient who continues to smoke and has uncontrolled blood pressure and no statin has squandered much of its benefit.`,
        },
      ],
    },
    {
      title: `Evidence and Indications for Intervention`,
      content: `The indications for carotid intervention rest on large randomised trials. A senior resident should know the main trials, their populations, and the reasons their results are interpreted with care today.`,
      subsections: [
        {
          title: `Symptomatic stenosis: NASCET and ECST`,
          content: `The North American Symptomatic Carotid Endarterectomy Trial (NASCET) and the European Carotid Surgery Trial (ECST), reported in the 1990s, randomised patients with recent carotid territory symptoms to endarterectomy plus medical therapy or medical therapy alone.

- For 70–99% stenosis (NASCET method), NASCET found that endarterectomy reduced the two-year risk of ipsilateral stroke from about 26% to about 9%, an absolute risk reduction of about 17%; around six operations prevent one stroke over two years
- For 50–69% stenosis, the benefit was real but smaller, with an absolute reduction of about 6.5% in ipsilateral stroke over five years
- For less than 50% stenosis there was no benefit, and surgery caused harm in the lowest grades
- Near occlusion showed no clear benefit

Pooled analysis of NASCET and ECST re-measured by a single method (Rothwell and colleagues) showed that the benefit was greatest in men, in patients aged 75 or more, in those with hemispheric rather than ocular symptoms, with irregular or ulcerated plaques, and above all in those operated within two weeks of the last event. Benefit declined sharply with delay, and for 50–69% stenosis was largely lost beyond about 12 weeks.`,
        },
        {
          title: `Asymptomatic stenosis: ACAS, ACST and beyond`,
          content: `The Asymptomatic Carotid Atherosclerosis Study (ACAS) and the Asymptomatic Carotid Surgery Trial (ACST-1) randomised patients with asymptomatic stenosis of 60% or more. Endarterectomy roughly halved the five-year risk of stroke, but because the risk without surgery was only about 2% per year, the absolute benefit was about 1% per year, and roughly 17–20 operations were needed to prevent one stroke over five years. The benefit depended on a perioperative stroke and death rate below 3%, a life expectancy of at least five years, and took two or more years to emerge.

Since those trials, the annual stroke risk on medical therapy alone has fallen, probably to around 1% per year or less, reflecting better medical therapy. Newer trials have examined whether intervention still adds anything. CREST-2, reported in 2025, compared intensive medical management alone with medical management plus stenting or plus endarterectomy in asymptomatic high-grade stenosis; stenting added a significant reduction in stroke, whereas the endarterectomy comparison did not reach significance. The interpretation of these results is still being debated, and guidelines are being revised; check the published report and current guidance before quoting figures. SPACE-2 (stopped early because of slow recruitment, so underpowered) and ECST-2 (which tested revascularisation in patients predicted to be at low or intermediate risk) addressed related questions and did not show a clear benefit of adding intervention to modern medical therapy in the patients they studied.

For examinations: intervention for asymptomatic stenosis is selective, restricted to patients with a high-grade stenosis, a reasonable life expectancy, features suggesting higher risk, and access to a centre with a very low complication rate.`,
        },
        {
          title: `Endarterectomy versus stenting`,
          content: `Carotid artery stenting (CAS) is less invasive but carries a higher risk of periprocedural stroke, especially in older patients and in symptomatic disease, because manipulating wires and catheters across the arch and the plaque releases emboli.

| Trial | Population | Main finding |
| --- | --- | --- |
| EVA-3S, SPACE-1 | Symptomatic | Stenting not shown to be as safe as endarterectomy; higher early stroke risk |
| ICSS | Symptomatic | More periprocedural stroke with stenting; more new lesions on MRI |
| CREST | Symptomatic and asymptomatic | No difference in the composite end point; more stroke with stenting, more myocardial infarction with endarterectomy; patients over about 70 did better with endarterectomy |
| ACST-2 | Asymptomatic | Similar long-term outcomes with stenting and endarterectomy when performed by experienced operators |

Long-term outcomes after the periprocedural period are similar for both procedures. The general conclusion is that endarterectomy is preferred for most symptomatic patients, particularly those over 70 and those treated early after symptoms, while stenting is a reasonable alternative in patients at high surgical risk or with unfavourable anatomy.`,
        },
        {
          title: `Summary of indications`,
          content: `| Situation | Recommendation (broadly shared by ESVS, AHA/ASA and SVS guidance) |
| --- | --- |
| Symptomatic 70–99% (NASCET) | Endarterectomy, ideally within 14 days of symptoms, if perioperative stroke and death risk is below 6% |
| Symptomatic 50–69% | Endarterectomy should be considered, ideally within 14 days, if risk is below 6% |
| Symptomatic less than 50% | Medical therapy only |
| Symptomatic near occlusion | Medical therapy; intervention only for recurrent symptoms despite medical therapy, in specialist hands |
| Chronic occlusion | Medical therapy |
| Asymptomatic 60–99% | Consider intervention in selected patients with life expectancy over 5 years, high-risk features and risk below 3% |
| High surgical risk or hostile neck | Consider stenting |

Acceptable periprocedural stroke and death rates are below 6% for symptomatic and below 3% for asymptomatic patients (AHA standard). Each unit should audit its own results, because these thresholds are the line beyond which surgery causes more strokes than it prevents.`,
        },
        {
          title: `Who benefits from stenting rather than surgery`,
          content: `Stenting may be preferred when endarterectomy carries special risk:

- Hostile neck: previous neck irradiation, radical neck dissection, tracheostomy, or restenosis after previous endarterectomy
- Lesions above C2 or below the clavicle that are surgically inaccessible
- Contralateral recurrent laryngeal nerve palsy
- Severe cardiac or pulmonary disease making surgery hazardous (although general anaesthesia can be avoided by local anaesthetic endarterectomy)

Stenting is less suitable in the elderly, with a tortuous or heavily diseased arch, heavy circumferential calcification, long lesions, fresh thrombus, and when dual antiplatelet therapy cannot be given. Transcarotid artery revascularisation (TCAR), in which the CCA is accessed through a small neck incision and flow is reversed during stenting, avoids the arch and in registries has lower stroke rates than transfemoral stenting; it is not yet available in Nigeria.`,
        },
        {
          title: `Timing and difficult clinical scenarios`,
          content: `Several situations recur in fellowship vivas because the trials do not answer them directly. The answers below reflect current guidance and common practice; where evidence is weak, say so.

| Scenario | Usual approach |
| --- | --- |
| Very early surgery (within 48 hours of symptoms) | Some national registries found higher procedural risk in the first 48 hours, especially after a stroke rather than a TIA; most units aim for surgery within 14 days, once the patient is neurologically stable |
| Crescendo TIAs or stroke in evolution | Urgent assessment; endarterectomy within hours to days may be justified in experienced hands, accepting a higher procedural risk |
| After intravenous thrombolysis | Endarterectomy is generally deferred until the patient is stable and imaging excludes haemorrhagic transformation, often a few days; a large infarct favours a longer delay |
| Bilateral severe stenosis | Operate first on the symptomatic side; if both are asymptomatic, treat the tighter or the dominant side first; stage the operations and check the vocal cords before the second |
| Symptomatic stenosis with contralateral occlusion | Endarterectomy is still indicated; shunting is needed more often and hyperperfusion risk is higher |
| Carotid stenosis before coronary artery bypass grafting | Routine carotid screening and prophylactic endarterectomy for asymptomatic stenosis are not recommended; a recently symptomatic stenosis should be treated, staged or combined after multidisciplinary discussion |
| Tandem intracranial stenosis | Endarterectomy can still be performed for the extracranial lesion; the intracranial lesion is managed medically |

The common thread is that the symptomatic carotid plaque is most dangerous in the first days and weeks, so any delay must be justified by a specific risk, not by waiting lists or routine.`,
        },
      ],
    },
    {
      title: `Carotid Endarterectomy: Operative Principles`,
      content: `Carotid endarterectomy (CEA) removes the atherosclerotic plaque together with the intima and inner media through a longitudinal arteriotomy, leaving a smooth surface of outer media and adventitia. The operation is short and technically precise, and its safety depends on meticulous technique, cerebral protection and close perioperative care.`,
      subsections: [
        {
          title: `Preoperative preparation`,
          content: `- Confirm the indication: symptom status, timing of the last event, and stenosis confirmed on two imaging tests or one high-quality test
- Assess cardiac risk; carotid patients often have coronary disease. Do not let extensive cardiac testing delay surgery in the symptomatic patient
- Continue aspirin (and clopidogrel if started); continue the statin; control blood pressure
- Document the baseline neurological examination and cranial nerve function, including vocal cords where there has been previous neck surgery
- Obtain informed consent, explaining the risk of stroke and death, cranial nerve injury, haematoma and myocardial infarction
- Arrange a high-dependency bed for the first postoperative night`,
        },
        {
          title: `Anaesthesia: general or local`,
          content: `CEA can be performed under general anaesthesia or under local or regional anaesthesia (superficial and deep cervical plexus block, often with local infiltration). The GALA trial found no difference in stroke, myocardial infarction or death between the two.

Local anaesthesia allows the awake patient to be tested during clamping (contralateral hand squeeze, speech), which is the most reliable monitor of cerebral perfusion and allows selective shunting. It avoids airway instrumentation and may suit patients with severe lung disease. General anaesthesia gives a controlled airway and a still patient, with cerebral monitoring by stump pressure, EEG, transcranial Doppler or near-infrared spectroscopy. The choice depends on the team's experience; in resource-limited centres without neuromonitoring, local anaesthesia with awake testing is a valuable option.`,
        },
        {
          title: `Operative steps`,
          content: `1. Position the patient supine with the neck extended and the head turned to the opposite side, a roll under the shoulders, and the head of the table raised.
2. Make an incision along the anterior border of the sternocleidomastoid, centred on the bifurcation as marked by imaging, curving posteriorly at the upper end to avoid the marginal mandibular nerve.
3. Divide platysma, retract sternocleidomastoid laterally and identify the internal jugular vein. Ligate and divide the common facial vein, which leads to the bifurcation.
4. Expose the CCA, then the ECA and ICA with minimal handling of the bulb (the "no-touch" principle reduces embolisation). Identify and preserve the hypoglossal nerve crossing the vessels above and the vagus nerve in the sheath. The ansa cervicalis may be divided to mobilise the hypoglossal nerve.
5. If bradycardia or hypotension occurs, ask the anaesthetist to pause and infiltrate the carotid sinus with lidocaine.
6. Dissect the ICA beyond the visible and palpable end of the plaque, until a soft, normal artery is reached.
7. Give intravenous unfractionated heparin (commonly 5000 units or about 70–100 units/kg) and wait about 3 minutes.
8. Clamp the ICA first (to prevent emboli travelling to the brain), then the CCA and the ECA (often with the superior thyroid artery).
9. Assess cerebral tolerance: neurological testing in the awake patient, or stump pressure or other monitoring under general anaesthesia. Insert a shunt if indicated.
10. Make a longitudinal arteriotomy from the CCA through the plaque into the ICA beyond its distal end.
11. Develop the endarterectomy plane in the outer media, remove the plaque, and achieve a clean, feathered distal end point. If an intimal step remains, secure it with fine interrupted tacking sutures to prevent dissection.
12. Remove all loose fragments of media under irrigation with heparinised saline.
13. Close the arteriotomy with a patch (synthetic, bovine pericardium or vein) using a fine monofilament non-absorbable suture.
14. Before completing closure, back-bleed and flush the ICA, ECA and CCA. Restore flow first to the ECA and then the ICA, so that any residual debris or air goes to the face rather than the brain.
15. Check haemostasis meticulously; reversal of heparin with protamine is practised by some surgeons. Place a drain if needed and close in layers.

Eversion endarterectomy, in which the ICA is transected obliquely at its origin, everted over the plaque and reimplanted, is an accepted alternative with similar results that avoids a patch.`,
        },
        {
          title: `Cerebral protection and shunting`,
          content: `Surgeons fall into three groups: those who always shunt, those who never shunt, and those who shunt selectively when monitoring shows inadequate cerebral perfusion. No strategy has been proven superior in randomised trials.

| Monitoring method | Indication for shunt |
| --- | --- |
| Awake testing under local anaesthesia | New weakness, confusion or loss of consciousness after clamping |
| Stump pressure (back-pressure in ICA) | Mean stump pressure below about 40–50 mmHg (thresholds vary) |
| EEG | Ipsilateral slowing or loss of amplitude |
| Transcranial Doppler | Marked fall in middle cerebral artery velocity |
| Near-infrared spectroscopy | Significant fall in regional cerebral oxygen saturation |

Shunts protect the brain but may themselves cause emboli, intimal injury and dissection, and they make the distal end point harder to see. Whatever the policy, the surgeon must be fluent in inserting a shunt quickly.`,
        },
        {
          title: `Patch angioplasty`,
          content: `Systematic reviews (Cochrane) show that patch closure reduces perioperative arterial occlusion, ipsilateral stroke and later restenosis compared with primary closure, particularly in small arteries and in women. Routine patching or eversion endarterectomy is therefore standard practice.

Patch materials include polyester (Dacron), PTFE, bovine pericardium and autologous saphenous vein. Vein patches carry a small risk of rupture, especially if taken from the ankle, so vein from the groin or thigh is preferred. Synthetic patches carry a rare risk of infection, which may require excision and vein reconstruction.`,
        },
        {
          title: `Postoperative care`,
          content: `- Neurological observations hourly in the first hours, with immediate assessment of any new deficit
- Strict blood pressure control: avoid hypertension (risk of haematoma and hyperperfusion) and hypotension (risk of thrombosis and ischaemia); baroreceptor disturbance commonly causes labile pressure in the first 24 hours
- Monitor the neck for swelling and the airway for stridor
- Continue aspirin and statin; manage analgesia and fluids
- Check for cranial nerve injury: tongue protrusion, voice, smile
- Most patients go home in 1–3 days
- Arrange follow-up for medical therapy and a duplex scan to confirm a satisfactory result and as a baseline for surveillance`,
        },
      ],
    },
    {
      title: `Carotid Artery Stenting: Procedural Principles`,
      content: `A general surgeon does not perform carotid stenting, but every senior resident should understand what it involves in order to counsel patients and answer examination questions.`,
      subsections: [
        {
          title: `Steps of transfemoral stenting`,
          content: `1. Pre-treat with dual antiplatelet therapy (aspirin plus clopidogrel) for several days, or a loading dose, and continue for at least 1 month afterwards, then single antiplatelet therapy for life.
2. Access the common femoral artery under local anaesthesia; give heparin.
3. Negotiate the aortic arch and place a long sheath or guide catheter in the CCA.
4. Cross the stenosis with an embolic protection device: a distal filter, a distal balloon occlusion device, or proximal flow reversal or occlusion.
5. Pre-dilate if needed, deploy a self-expanding stent across the bifurcation, then post-dilate cautiously.
6. Retrieve the protection device and perform completion angiography.

Atropine is often given before balloon dilatation because stretching the carotid sinus causes bradycardia and hypotension, which may persist for hours.`,
        },
        {
          title: `Risks specific to stenting`,
          content: `- Embolic stroke from arch manipulation, crossing the lesion and dilatation, highest in the elderly and in symptomatic patients
- Haemodynamic depression (bradycardia, hypotension) from carotid sinus stimulation
- Access site complications: haematoma, pseudoaneurysm
- Contrast nephropathy and allergy
- In-stent restenosis and stent fracture
- Cerebral hyperperfusion syndrome, as after endarterectomy

There are fewer cranial nerve injuries, wound complications and myocardial infarctions than after endarterectomy, which is the main attraction of the procedure.`,
        },
      ],
    },
    {
      title: `Complications of Carotid Intervention`,
      content: `The benefit of carotid surgery is entirely dependent on a low complication rate. Every complication must be known, anticipated and acted on immediately.`,
      subsections: [
        {
          title: `Perioperative stroke`,
          content: `Stroke after endarterectomy has several causes: embolism during dissection or after declamping, thrombosis at the endarterectomy site, ischaemia during clamping, hyperperfusion and haemorrhage.

**A new deficit on waking or in the first hours** is assumed to be due to thrombosis or a technical problem at the operation site until proved otherwise. Management:

1. Assess the patient at once and confirm the deficit.
2. Image the endarterectomy site immediately with duplex in theatre or the recovery room, or proceed directly to re-exploration if duplex is not instantly available.
3. Re-explore promptly if the ICA is occluded or there is a flap or thrombus; remove thrombus, correct the technical fault and close with a patch.
4. If the site is patent and smooth, perform CT to exclude haemorrhage and consider embolism or hyperperfusion.

**A deficit appearing after a lucid interval** of hours or days suggests embolism, late thrombosis or hyperperfusion and is investigated with brain imaging and duplex. The speed of response determines the outcome; a thrombosed ICA re-opened within an hour may leave no deficit.`,
        },
        {
          title: `Neck haematoma`,
          content: `Wound haematoma occurs in a few per cent of patients, more often with dual antiplatelet therapy and uncontrolled hypertension. A rapidly expanding haematoma can compress the airway, and laryngeal and pharyngeal oedema makes intubation difficult.

If stridor or respiratory distress develops, open the wound at the bedside (skin sutures and platysma) to decompress the haematoma, call for senior anaesthetic help and return to theatre for evacuation and haemostasis. Do not wait for imaging. Smaller stable haematomas are observed with blood pressure control.`,
        },
        {
          title: `Cranial nerve injury`,
          content: `Cranial nerve injury occurs in a minority of patients in trial series, mostly as transient neurapraxia from retraction. The hypoglossal, recurrent laryngeal and marginal mandibular nerves are the commonest, and most recover over weeks to months. Prevention depends on knowing where each nerve lies, avoiding diathermy and excessive retraction near them, and taking care with very high exposures. A patient with hoarseness after the first side must have laryngoscopy before any contralateral operation.`,
        },
        {
          title: `Cerebral hyperperfusion syndrome`,
          content: `After removal of a severe stenosis, flow increases into a vascular bed whose autoregulation has been impaired. Hyperperfusion syndrome is uncommon but serious. It presents, usually within the first week, with:

- severe ipsilateral headache, often frontal or periorbital
- seizures
- focal neurological deficit
- in severe cases, intracerebral haemorrhage, which may be fatal

Risk factors include very severe stenosis, contralateral occlusion, poor collateral circulation, recent stroke and, above all, postoperative hypertension. Management is strict blood pressure control (often with intravenous agents such as labetalol), anticonvulsants for seizures, and urgent CT to exclude haemorrhage. Antiplatelet agents are reviewed if bleeding occurs. Prevention is the key: control blood pressure tightly in all patients after carotid revascularisation.`,
        },
        {
          title: `Other complications`,
          content: `| Complication | Notes |
| --- | --- |
| Myocardial infarction | The commonest major non-neurological complication; more common after CEA than CAS in CREST |
| Haemodynamic instability | Hypotension and bradycardia or hypertension from baroreceptor dysfunction |
| Wound or patch infection | Rare; synthetic patch infection may present as a sinus or false aneurysm and needs excision with vein reconstruction |
| False aneurysm | Rare late complication at the arteriotomy |
| Restenosis | Early (within 2 years) from myointimal hyperplasia, which is usually smooth and seldom causes symptoms; late from recurrent atherosclerosis |

Recurrent stenosis is usually managed medically unless it becomes severe and symptomatic. Stenting is often preferred to redo surgery because of scarring and cranial nerve risk, although redo endarterectomy remains an option in experienced hands.`,
        },
      ],
    },
    {
      title: `Prognosis, Special Groups and Practice in a Resource-Limited Setting`,
      content: `The final section brings together the long-term outlook, groups that need a different approach, and the realities of practice in Nigeria.`,
      subsections: [
        {
          title: `Prognosis and follow-up`,
          content: `After a successful endarterectomy, the risk of ipsilateral stroke is low for many years, and long-term outcomes after stenting are similar once the periprocedural period is passed. Patients remain at high risk of myocardial infarction and of stroke from other mechanisms, and their long-term survival is dominated by cardiovascular disease.

Follow-up should include annual review of risk factors and medication adherence. Duplex surveillance of the operated side is commonly performed at intervals, and the contralateral carotid is monitored when it has significant disease. Patients with asymptomatic moderate stenosis on medical therapy are followed with periodic duplex to detect progression, which is itself a marker of increased stroke risk.`,
        },
        {
          title: `Children and young adults`,
          content: `Atherosclerotic carotid disease is rare in children. Ischaemic stroke in Nigerian children is most often due to sickle cell disease, in which stenosis of the terminal ICA and proximal middle and anterior cerebral arteries (intracranial, not extracranial) develops in early childhood.

- The STOP trial showed that children with sickle cell anaemia whose transcranial Doppler time-averaged mean of the maximum velocity in the middle cerebral artery or terminal ICA is 200 cm/s or more have a high stroke risk that regular blood transfusion greatly reduces; velocities of 170–199 cm/s are "conditional" and need closer repeat screening
- Hydroxyurea is an alternative after an initial period of transfusion (TWiTCH), and Nigerian studies (such as SPRING in Kano) have examined hydroxyurea for primary stroke prevention where transfusion programmes are not feasible
- TCD screening of children with sickle cell anaemia between about 2 and 16 years is recommended and is the single most effective carotid-territory stroke prevention measure for Nigerian children

In young adults, consider dissection, Takayasu arteritis, fibromuscular dysplasia, HIV vasculopathy, drug use and cardioembolism (including rheumatic heart disease) before attributing a stroke to atherosclerosis.`,
        },
        {
          title: `Pregnancy and the puerperium`,
          content: `Stroke risk rises in late pregnancy and especially in the puerperium. Causes include pre-eclampsia and eclampsia (with posterior reversible encephalopathy syndrome and haemorrhage), cerebral venous sinus thrombosis, carotid or vertebral dissection, peripartum cardiomyopathy with embolism, and reversible cerebral vasoconstriction syndrome. Atherosclerotic carotid stenosis is rare.

Imaging with MRI and MR venography without gadolinium is preferred; duplex is safe. Low-dose aspirin is safe in pregnancy. Statins are generally avoided during pregnancy. Carotid intervention for atherosclerotic disease in pregnancy is exceptional and would be decided by a multidisciplinary team.`,
        },
        {
          title: `The elderly`,
          content: `Older patients gain more from endarterectomy for symptomatic stenosis than younger ones, because their untreated stroke risk is higher, and in the pooled trial analysis the benefit was greatest in those aged 75 or more. In CREST and the symptomatic stenting trials, older patients had more periprocedural strokes with stenting, so endarterectomy is preferred in patients over about 70 years of age.

For asymptomatic stenosis in the very elderly or those with limited life expectancy, the small absolute benefit of intervention, which takes years to emerge, is usually outweighed by the procedural risk; medical therapy is preferred.`,
        },
        {
          title: `Practice in a resource-limited setting`,
          content: `Carotid surgery in Nigeria faces predictable obstacles, and each has a practical response.

| Challenge | Practical response |
| --- | --- |
| Late presentation and missed TIAs | Educate the public and primary care that brief one-sided weakness, speech loss or monocular blindness is an emergency |
| Limited imaging | Duplex is the essential tool; train surgeons and radiologists in validated velocity criteria; use CTA where available rather than delaying |
| Few vascular surgeons | Develop regional referral pathways so that symptomatic patients reach a carotid centre within days |
| No neuromonitoring | Local anaesthesia with awake testing and selective shunting, or routine shunting |
| Cost of drugs and procedures | Generic aspirin, clopidogrel, atorvastatin and antihypertensives are affordable and deliver much of the benefit |
| No stenting or TCAR facilities | Endarterectomy remains the main intervention; refer hostile necks to centres with endovascular capability |
| Lack of audit data | Every unit should record its own perioperative stroke and death rate and stop offering asymptomatic surgery if the rate exceeds 3% |

Because hypertension dominates stroke risk in Nigeria, the greatest population gains come from detecting and treating blood pressure, reducing salt intake and stopping smoking. Carotid surgery is a targeted intervention for the selected patient with a symptomatic high-grade stenosis, and its value lies in identifying that patient quickly and operating safely.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Large-artery atherosclerosis of the carotid bifurcation causes an estimated 10–20% of ischaemic strokes; in Nigeria hypertension is the dominant stroke risk factor overall`,
    `Symptoms of carotid disease are ipsilateral amaurosis fugax and contralateral hemispheric deficits (weakness, numbness, aphasia, neglect); dizziness, syncope and isolated vertigo are not carotid symptoms`,
    `A TIA is a medical emergency: stroke risk is highest in the first days, so give aspirin at once, arrange specialist assessment within 24 hours and image the carotids urgently`,
    `Duplex ultrasound is the first-line test; by consensus criteria an ICA peak systolic velocity over 230 cm/s with a ratio over 4 indicates a stenosis of 70% or more`,
    `The NASCET method is the standard; ECST gives higher figures for the same lesion (NASCET 50% is about ECST 75%)`,
    `Every patient needs best medical therapy: antiplatelet, high-intensity statin, blood pressure control, diabetes control and smoking cessation`,
    `Endarterectomy gives large benefit for symptomatic 70–99% stenosis and moderate benefit for 50–69%, and none below 50% or in chronic occlusion`,
    `The benefit of endarterectomy for symptomatic disease is greatest when performed within 14 days of the last event`,
    `Acceptable perioperative stroke and death rates are below 6% for symptomatic and below 3% for asymptomatic patients`,
    `Intervention for asymptomatic stenosis is selective, because the absolute benefit is small and modern medical therapy has lowered the natural risk`,
    `Stenting carries a higher periprocedural stroke risk than endarterectomy, especially over the age of 70, and is reserved mainly for high surgical risk or hostile necks`,
    `A new deficit immediately after endarterectomy requires immediate duplex or re-exploration; an expanding neck haematoma with stridor requires bedside wound opening`,
  ],

  examTips: [
    `Always define symptom status and the measurement method before quoting a stenosis: "a 75% symptomatic stenosis by NASCET" is a complete statement, "a 75% stenosis" is not`,
    `Know the headline trial results: NASCET (symptomatic 70–99%, about 17% absolute reduction over two years), ACAS and ACST (asymptomatic, about 1% per year), CREST (more stroke with stenting, more MI with surgery)`,
    `When asked the order of clamping and declamping, remember: clamp the ICA first; release the ECA before the ICA so that debris goes to the face, not the brain`,
    `List the cranial nerves at risk with their consequences in a table; the hypoglossal nerve (tongue deviates to the side of injury) is the classic answer`,
    `For a vignette of postoperative headache, seizure and hypertension a few days after endarterectomy, the answer is cerebral hyperperfusion syndrome, treated by blood pressure control`,
    `In fellowship examinations, discuss how the declining stroke risk with modern medical therapy has changed the case for intervention in asymptomatic disease, and mention CREST-2, ECST-2 and SPACE-2`,
    `Bring the Nigerian context into essays: hypertension as the main risk factor (SIREN), late presentation, limited imaging, and TCD screening in sickle cell anaemia`,
  ],

  clinicalPearls: [
    `A low ABCD2 score does not exclude a tight carotid stenosis; image the carotids in every patient with anterior circulation TIA who is fit for surgery`,
    `A carotid bruit is a poor guide: the tightest stenoses and occlusions may be silent, and a loud bruit may come from the external carotid`,
    `Low velocities beyond a visibly tight "string" lumen mean near occlusion, not a mild stenosis`,
    `A lacunar syndrome in a hypertensive patient with an incidental moderate stenosis is small vessel disease; the stenosis is not the culprit`,
    `Transient monocular blindness is the eye telling you about the carotid on the same side; examine the fundus for Hollenhorst plaques`,
    `Under local anaesthesia, the patient squeezing a toy in the opposite hand during clamping is the best cerebral monitor available, and it costs nothing`,
    `Do not stop aspirin before endarterectomy; perioperative stroke is a greater danger than wound bleeding`,
    `If stridor develops after carotid surgery, open the wound at the bedside first and ask questions later`,
  ],

  commonMistakes: [
    `Treating a TIA as a minor event and arranging outpatient carotid imaging weeks later, by which time the stroke has occurred or the benefit of surgery has been lost`,
    `Attributing dizziness, syncope or bilateral visual blurring to an incidental carotid stenosis and operating for "symptomatic" disease`,
    `Confusing NASCET and ECST percentages, so that a moderate stenosis is reported as severe`,
    `Offering endarterectomy for asymptomatic stenosis without knowing the unit's own complication rate or considering life expectancy`,
    `Operating on a chronic ICA occlusion, or on a patient left severely disabled by a large completed stroke`,
    `Starting anticoagulation for carotid atherosclerosis instead of antiplatelet therapy, or forgetting the statin`,
    `Allowing uncontrolled hypertension after carotid revascularisation, which predisposes to haematoma and hyperperfusion syndrome`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter: Arterial disorders.`,
    `Sidawy AN, Perler BA, editors. Rutherford's Vascular Surgery and Endovascular Therapy. 10th ed. Philadelphia: Elsevier; 2023. Section on cerebrovascular disease.`,
    `North American Symptomatic Carotid Endarterectomy Trial Collaborators. Beneficial effect of carotid endarterectomy in symptomatic patients with high-grade carotid stenosis. N Engl J Med. 1991;325(7):445–453.`,
    `Barnett HJM, Taylor DW, Eliasziw M, et al. Benefit of carotid endarterectomy in patients with symptomatic moderate or severe stenosis. N Engl J Med. 1998;339(20):1415–1425.`,
    `European Carotid Surgery Trialists' Collaborative Group. Randomised trial of endarterectomy for recently symptomatic carotid stenosis: final results of the MRC European Carotid Surgery Trial (ECST). Lancet. 1998;351(9113):1379–1387.`,
    `Rothwell PM, Eliasziw M, Gutnikov SA, et al. Endarterectomy for symptomatic carotid stenosis in relation to clinical subgroups and timing of surgery. Lancet. 2004;363(9413):915–924.`,
    `Executive Committee for the Asymptomatic Carotid Atherosclerosis Study. Endarterectomy for asymptomatic carotid artery stenosis. JAMA. 1995;273(18):1421–1428.`,
    `Halliday A, Mansfield A, Marro J, et al. Prevention of disabling and fatal strokes by successful carotid endarterectomy in patients without recent neurological symptoms: randomised controlled trial (ACST). Lancet. 2004;363(9420):1491–1502.`,
    `Brott TG, Hobson RW, Howard G, et al. Stenting versus endarterectomy for treatment of carotid-artery stenosis (CREST). N Engl J Med. 2010;363(1):11–23.`,
    `GALA Trial Collaborative Group. General anaesthesia versus local anaesthesia for carotid surgery (GALA): a multicentre, randomised controlled trial. Lancet. 2008;372(9656):2132–2142.`,
    `Grant EG, Benson CB, Moneta GL, et al. Carotid artery stenosis: gray-scale and Doppler US diagnosis. Society of Radiologists in Ultrasound Consensus Conference. Radiology. 2003;229(2):340–346.`,
    `Naylor R, Rantner B, Ancetti S, et al. European Society for Vascular Surgery (ESVS) 2023 Clinical Practice Guidelines on the Management of Atherosclerotic Carotid and Vertebral Artery Disease. Eur J Vasc Endovasc Surg. 2023;65(1):7–111.`,
    `Owolabi MO, Sarfo F, Akinyemi R, et al. Dominant modifiable risk factors for stroke in Ghana and Nigeria (SIREN): a case-control study. Lancet Glob Health. 2018;6(4):e436–e446.`,
    `National Institute for Health and Care Excellence. Stroke and transient ischaemic attack in over 16s: diagnosis and initial management (NG128). London: NICE; 2019.`,
    `Amarenco P, Kim JS, Labreuche J, et al. A comparison of two LDL cholesterol targets after ischemic stroke (Treat Stroke to Target). N Engl J Med. 2020;382(1):9–19.`,
    `Wang Y, Wang Y, Zhao X, et al. Clopidogrel with aspirin in acute minor stroke or transient ischemic attack (CHANCE). N Engl J Med. 2013;369(1):11–19.`,
    `Adams RJ, McKie VC, Hsu L, et al. Prevention of a first stroke by transfusions in children with sickle cell anemia and abnormal results on transcranial Doppler ultrasonography (STOP). N Engl J Med. 1998;339(1):5–11.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 64-year-old hypertensive man had three episodes over the past week in which his right hand became weak and clumsy and his speech was jumbled, each lasting about 15 minutes and resolving completely. Examination is now normal. Which artery is most likely to be responsible?`,
      options: [
        `Right internal carotid artery`,
        `Basilar artery`,
        `Left internal carotid artery`,
        `Left vertebral artery`,
        `Right external carotid artery`,
      ],
      correctAnswer: 2,
      explanation: `Right hand weakness with language disturbance indicates ischaemia of the left (dominant) hemisphere in the middle cerebral artery territory, supplied by the left internal carotid artery. Carotid symptoms affect the opposite side of the body. The right ICA would produce left-sided signs and no aphasia in a right-handed patient. Basilar or vertebral disease produces vertigo, diplopia, ataxia or bilateral signs rather than isolated aphasia with hand weakness. The external carotid artery does not supply the brain.`,
    },
    {
      id: 'q2',
      question: `A 58-year-old woman describes a "black curtain" descending over her left eye for 3 minutes yesterday, then lifting completely. Visual acuity is now normal. Fundoscopy shows a bright refractile plaque at a retinal arteriolar bifurcation in the left eye. What is the most appropriate next investigation?`,
      options: [
        `Carotid duplex ultrasound`,
        `Temporal artery biopsy`,
        `MRI of the orbits`,
        `Electroencephalography`,
        `Visual field perimetry in six weeks`,
      ],
      correctAnswer: 0,
      explanation: `This is amaurosis fugax with a Hollenhorst (cholesterol) embolus, indicating embolism from the ipsilateral left internal carotid artery. Urgent carotid duplex is required to look for a symptomatic stenosis that may need endarterectomy. Temporal artery biopsy is considered for giant cell arteritis, usually in older patients with headache, jaw claudication and raised inflammatory markers. Orbital MRI and EEG do not address the likely embolic source. Delaying assessment for six weeks loses the window when stroke risk is highest.`,
    },
    {
      id: 'q3',
      question: `A duplex report on a symptomatic patient describes the right ICA: peak systolic velocity 260 cm/s, end-diastolic velocity 115 cm/s, ICA/CCA ratio 4.6, with heterogeneous plaque. Using the consensus criteria, what NASCET degree of stenosis does this indicate?`,
      options: [
        `Less than 50%`,
        `Complete occlusion`,
        `50–69%`,
        `Near occlusion with string sign`,
        `70% or more, short of near occlusion`,
      ],
      correctAnswer: 4,
      explanation: `By the Society of Radiologists in Ultrasound criteria, PSV over 230 cm/s, EDV over 100 cm/s and a ratio over 4 indicate a stenosis of 70% or more short of near occlusion. A 50–69% stenosis shows PSV 125–230 cm/s and a ratio of 2–4, so this patient exceeds that band. Less than 50% has PSV under 125 cm/s, and an occlusion shows no flow at all. Near occlusion characteristically shows a narrow string lumen with velocities that may be high, low or undetectable, often with distal collapse, rather than the clear high velocities reported here.`,
    },
    {
      id: 'q4',
      question: `A 70-year-old man had a left hemispheric TIA 5 days ago. CT angiography shows an 80% (NASCET) stenosis of the left ICA. He is independent, has controlled angina and no previous neck surgery. The unit's audited perioperative stroke and death rate is 3%. What is the best management?`,
      options: [
        `Best medical therapy alone and duplex in 6 months`,
        `Best medical therapy and left carotid endarterectomy within the next few days`,
        `Transfemoral carotid stenting after 3 months of dual antiplatelet therapy`,
        `Coronary angiography and revascularisation before considering carotid surgery`,
        `Warfarin anticoagulation and repeat imaging in 3 months`,
      ],
      correctAnswer: 1,
      explanation: `A recently symptomatic 70–99% stenosis is the strongest indication for endarterectomy, with the greatest benefit when performed within 14 days of the event and when the unit's risk is below 6%. Medical therapy alone forgoes a large absolute reduction in stroke. Stenting carries more periprocedural stroke in patients around 70 and older, and delaying 3 months loses benefit. Stable angina does not require coronary revascularisation first. Anticoagulation is not indicated for carotid atherosclerosis.`,
    },
    {
      id: 'q5',
      question: `In a symptomatic patient, catheter angiography shows a narrowest residual ICA lumen of 2 mm. The normal distal ICA measures 4 mm and the estimated original bulb diameter at the stenosis is 8 mm. What is the stenosis by the NASCET method?`,
      options: [
        `25%`,
        `33%`,
        `66%`,
        `50%`,
        `75%`,
      ],
      correctAnswer: 3,
      explanation: `NASCET uses the normal distal ICA as the denominator: (1 minus 2/4) multiplied by 100 gives 50%. The ECST method uses the estimated bulb diameter: (1 minus 2/8) multiplied by 100 gives 75%, which is the tempting distractor and illustrates why ECST figures are higher for the same lesion. The figure of 25% is simply the residual lumen as a fraction of the bulb, not a stenosis, and 33% and 66% have no basis in either formula. Knowing which method a report uses is essential before applying trial evidence.`,
    },
    {
      id: 'q6',
      question: `A 55-year-old woman had a carotid duplex because of a neck bruit found at a routine check. She has never had neurological symptoms. The right ICA has a 40% stenosis. She smokes, her blood pressure is 158/96 mmHg and LDL cholesterol is 3.9 mmol/L. What is the most appropriate management?`,
      options: [
        `Smoking cessation, antihypertensive treatment, a statin and antiplatelet therapy`,
        `Right carotid endarterectomy`,
        `Right carotid stenting`,
        `Reassurance and discharge without treatment`,
        `Warfarin anticoagulation`,
      ],
      correctAnswer: 0,
      explanation: `An asymptomatic 40% stenosis carries no indication for intervention, but it is a marker of systemic atherosclerosis and high cardiovascular risk. She needs best medical therapy: smoking cessation, blood pressure control, a statin and, in many guidelines, low-dose antiplatelet therapy (some reserve this for stenosis of 50% or more). Endarterectomy and stenting are not indicated below 60% even in asymptomatic trials, and they would expose her to procedural risk without benefit. Reassurance without treatment ignores her risk factors. Anticoagulation has no role in carotid atherosclerosis.`,
    },
    {
      id: 'q7',
      question: `A 68-year-old man presents with recurrent episodes of light-headedness on standing, with no focal weakness, speech or visual disturbance. Duplex shows a 75% stenosis of the left ICA. His blood pressure falls from 150/80 to 110/60 mmHg on standing, and he takes three antihypertensives. What is the most appropriate next step?`,
      options: [
        `Left carotid endarterectomy within 14 days`,
        `Left carotid stenting`,
        `Review and reduce his antihypertensive medication and treat the stenosis as asymptomatic`,
        `Start warfarin`,
        `Bilateral carotid endarterectomy`,
      ],
      correctAnswer: 2,
      explanation: `Non-focal light-headedness with postural hypotension is not a carotid territory symptom, so the stenosis should be classed as asymptomatic. The likely cause is over-treatment of hypertension, so medication should be reviewed. Treating this as symptomatic and performing endarterectomy or stenting within 14 days misapplies the symptomatic trial evidence. A decision on intervention for the asymptomatic lesion can be made later on its own merits. Anticoagulation is not indicated, and there is no basis for bilateral surgery.`,
    },
    {
      id: 'q8',
      question: `A 62-year-old woman has a carotid endarterectomy under general anaesthesia. On waking she has a dense new right hemiparesis. Her blood pressure is 145/80 mmHg. What is the most appropriate immediate step?`,
      options: [
        `Arrange MRI of the brain the next morning`,
        `Give intravenous alteplase`,
        `Start a heparin infusion and observe`,
        `Lower the blood pressure to below 110 mmHg systolic`,
        `Immediate duplex of the operated artery or return to theatre for re-exploration`,
      ],
      correctAnswer: 4,
      explanation: `A deficit present on waking after endarterectomy is presumed to be due to thrombosis or a technical fault at the operation site until proved otherwise. Immediate duplex, or direct re-exploration if duplex is not instantly available, allows thrombus removal and correction of a flap; speed determines recovery. Waiting for next-day MRI loses the chance of reversal. Thrombolysis is contraindicated immediately after major arterial surgery. Heparin alone will not clear an occluded ICA, and lowering blood pressure aggressively may worsen ischaemia.`,
    },
    {
      id: 'q9',
      question: `On the second day after a left carotid endarterectomy, a patient protrudes her tongue and it deviates to the left. Which structure has most likely been injured?`,
      options: [
        `Right hypoglossal nerve`,
        `Left glossopharyngeal nerve`,
        `Left marginal mandibular nerve`,
        `Left hypoglossal nerve`,
        `Left superior laryngeal nerve`,
      ],
      correctAnswer: 3,
      explanation: `A lower motor neurone lesion of the hypoglossal nerve weakens the ipsilateral genioglossus, so the protruded tongue deviates towards the side of injury. Deviation to the left after a left-sided operation indicates the left hypoglossal nerve, which crosses the ICA and ECA above the bifurcation. The right nerve was not in the field. The glossopharyngeal nerve causes dysphagia, the marginal mandibular nerve causes drooping of the corner of the mouth, and the superior laryngeal nerve affects voice pitch.`,
    },
    {
      id: 'q10',
      question: `Three hours after a right carotid endarterectomy performed on aspirin and clopidogrel, a patient develops a rapidly enlarging neck swelling, stridor and falling oxygen saturation. What is the most appropriate first action?`,
      options: [
        `Arrange an urgent CT of the neck`,
        `Open the wound at the bedside to release the haematoma and call senior anaesthetic help`,
        `Give intravenous protamine and observe`,
        `Perform an emergency needle cricothyroidotomy`,
        `Transfuse platelets and apply a pressure dressing`,
      ],
      correctAnswer: 1,
      explanation: `An expanding neck haematoma with stridor is compressing the airway, and oedema makes intubation difficult. The immediate step is to open the skin and platysma at the bedside to decompress the haematoma, summon senior anaesthetic help, and then return to theatre for haemostasis. CT wastes time in a patient whose airway is failing. Protamine and platelets do not relieve compression. A pressure dressing worsens airway compression. Cricothyroidotomy may be needed if decompression fails but is not the first action.`,
    },
    {
      id: 'q11',
      question: `Four days after an uncomplicated left endarterectomy for a 95% stenosis with a right ICA occlusion, a patient develops a severe left-sided headache and a generalised seizure. Blood pressure is 205/110 mmHg. CT shows no haemorrhage. What is the most likely diagnosis?`,
      options: [
        `Thrombosis of the endarterectomy site`,
        `Cerebral hyperperfusion syndrome`,
        `Migraine with aura`,
        `Subarachnoid haemorrhage from an aneurysm`,
        `Hypoglycaemia`,
      ],
      correctAnswer: 1,
      explanation: `Ipsilateral headache, seizures and hypertension within days of removing a very severe stenosis, especially with a contralateral occlusion, are typical of cerebral hyperperfusion syndrome, caused by restored flow into a bed with impaired autoregulation. Treatment is urgent blood pressure control and anticonvulsants. Thrombosis typically produces a focal deficit rather than headache and seizure with severe hypertension. Migraine is a diagnosis of exclusion here. CT has excluded haemorrhage, making subarachnoid bleeding unlikely, and hypoglycaemia does not explain the headache and hypertension.`,
    },
    {
      id: 'q12',
      question: `A 76-year-old woman had a non-disabling right hemispheric stroke 8 days ago. CTA shows a 75% right ICA stenosis with a smooth bifurcation at C3–C4 and a tortuous, heavily calcified aortic arch. She has no previous neck surgery. Which intervention is preferred?`,
      options: [
        `Transfemoral carotid stenting`,
        `Medical therapy alone because of her age`,
        `Delay intervention for 3 months to allow the infarct to stabilise`,
        `Right carotid endarterectomy`,
        `Extracranial to intracranial bypass`,
      ],
      correctAnswer: 3,
      explanation: `Older patients benefit most from endarterectomy for symptomatic stenosis, and in CREST and the symptomatic stenting trials patients over about 70 had more periprocedural strokes with stenting. A tortuous calcified arch further increases embolic risk with transfemoral stenting. Endarterectomy within 14 days is preferred. Age is not a reason to withhold surgery. Delaying 3 months forfeits much of the benefit. EC-IC bypass did not prevent stroke in carotid occlusion and has no role for a stenosis amenable to endarterectomy.`,
    },
    {
      id: 'q13',
      question: `A 60-year-old man had right neck radiotherapy and a radical neck dissection for laryngeal cancer 6 years ago. He now has recurrent left hand weakness and an 85% right ICA stenosis. What is the most appropriate intervention?`,
      options: [
        `Carotid artery stenting`,
        `Carotid endarterectomy with routine shunting`,
        `Carotid endarterectomy under local anaesthesia`,
        `Medical therapy alone`,
        `Carotid ligation`,
      ],
      correctAnswer: 0,
      explanation: `A symptomatic severe stenosis needs revascularisation, but a hostile neck after irradiation and radical neck dissection makes endarterectomy hazardous because of scarring, poor wound healing and cranial nerve injury. Stenting is the preferred option in this situation. Endarterectomy, whether under local anaesthesia or with shunting, does not overcome the problem of the operative field. Medical therapy alone leaves him at high risk of stroke given recurrent symptoms. Ligation would risk major stroke and is reserved for uncontrollable haemorrhage.`,
    },
    {
      id: 'q14',
      question: `A 59-year-old woman had a right hemispheric TIA 3 weeks ago. Duplex and CTA both show a 35% (NASCET) right ICA stenosis with a smooth plaque. ECG and echocardiogram are normal. What is the most appropriate management?`,
      options: [
        `Right carotid endarterectomy`,
        `Right carotid stenting`,
        `Catheter angiography to confirm the degree of stenosis`,
        `Lifelong warfarin`,
        `Best medical therapy with antiplatelet agent, statin and risk factor control`,
      ],
      correctAnswer: 4,
      explanation: `In NASCET and ECST, endarterectomy gave no benefit for symptomatic stenosis below 50% and was harmful at the lowest grades. She should receive best medical therapy: an antiplatelet agent, a high-intensity statin, blood pressure control and lifestyle measures. Stenting has no indication either. Catheter angiography adds procedural stroke risk without changing management when duplex and CTA agree. Warfarin is for cardioembolic sources and offers no advantage over antiplatelet therapy for atherosclerosis.`,
    },
    {
      id: 'q15',
      question: `During carotid endarterectomy under local anaesthesia, the surgeon clamps the ICA, CCA and ECA. Within a minute the patient stops squeezing a toy in her contralateral hand and becomes drowsy. What is the most appropriate action?`,
      options: [
        `Convert immediately to general anaesthesia and continue without a shunt`,
        `Give an intravenous bolus of heparin and continue`,
        `Insert a shunt promptly to restore ICA flow`,
        `Abandon the operation and close without endarterectomy`,
        `Lower the blood pressure to reduce bleeding`,
      ],
      correctAnswer: 2,
      explanation: `Loss of contralateral motor function and drowsiness on clamping show inadequate collateral perfusion through the circle of Willis. The appropriate response is rapid shunt insertion, which usually restores function, while the anaesthetist raises the blood pressure. Converting to general anaesthesia removes the monitor without correcting the ischaemia. More heparin does not improve flow. Abandoning the procedure leaves an unstable symptomatic plaque. Lowering blood pressure would worsen cerebral ischaemia.`,
    },
    {
      id: 'q16',
      question: `A 50-year-old woman wants carotid endarterectomy for an asymptomatic 65% stenosis found on screening. She is fit. The local unit performs few carotid operations and has a recorded perioperative stroke and death rate of 7% for asymptomatic patients. What should she be advised?`,
      options: [
        `Undergo endarterectomy locally because she is young and fit`,
        `Undergo stenting locally instead`,
        `Undergo endarterectomy only if a bruit is audible`,
        `Continue best medical therapy; intervention here would cause more strokes than it prevents`,
        `Undergo endarterectomy after a coronary angiogram`,
      ],
      correctAnswer: 3,
      explanation: `The benefit of intervention for asymptomatic stenosis is small, about 1% per year in the original trials and less with modern medical therapy, and depends on a perioperative stroke and death rate below 3%. At 7%, surgery would cause more strokes than it prevents. Best medical therapy is appropriate, with surveillance and consideration of referral to a high-volume centre if high-risk features develop. Stenting is not safer in an inexperienced unit. A bruit does not determine the indication, and coronary angiography does not alter the carotid risk.`,
    },
    {
      id: 'q17',
      question: `During carotid endarterectomy, the endarterectomy is complete and the arteriotomy is nearly closed. In which order should flow be restored after flushing?`,
      options: [
        `Release the ECA and CCA first, then the ICA`,
        `Release the ICA first, then the CCA and ECA`,
        `Release the CCA first, then the ICA, then the ECA`,
        `Release all three clamps simultaneously`,
        `Release the ICA and ECA together, then the CCA`,
      ],
      correctAnswer: 0,
      explanation: `After back-bleeding and flushing, flow is restored first into the external carotid artery so that any residual debris or air is carried into the face, where it is harmless, rather than the brain. The ICA is released last. Releasing the ICA first or together with the CCA risks sending emboli into the cerebral circulation. Releasing all clamps simultaneously loses this protective sequence. Clamping follows the mirror principle: the ICA is clamped first to protect the brain during dissection.`,
    },
    {
      id: 'q18',
      question: `Which of the following best describes the main finding of the CREST trial comparing carotid stenting with endarterectomy?`,
      options: [
        `Stenting was clearly superior to endarterectomy for all patients`,
        `Endarterectomy had more periprocedural strokes, stenting more myocardial infarctions`,
        `No difference in the composite end point, with more stroke after stenting and more myocardial infarction after endarterectomy`,
        `Stenting was abandoned early because of excess deaths`,
        `Both procedures were inferior to medical therapy`,
      ],
      correctAnswer: 2,
      explanation: `CREST found no significant difference in the primary composite of stroke, myocardial infarction or death between stenting and endarterectomy. Periprocedural stroke was more frequent after stenting and myocardial infarction more frequent after endarterectomy, and older patients (over about 70) did better with endarterectomy. Option B reverses the findings. Stenting was not clearly superior, the trial was completed, and CREST had no medical therapy-alone arm, so no comparison with medical therapy could be made.`,
    },
    {
      id: 'q19',
      question: `A 7-year-old boy with sickle cell anaemia attends the haematology clinic. Transcranial Doppler shows a time-averaged mean maximum velocity of 215 cm/s in the left middle cerebral artery. He has never had a stroke. What is the most appropriate management?`,
      options: [
        `Repeat TCD in 2 years`,
        `Start a regular blood transfusion programme to prevent a first stroke`,
        `Left carotid endarterectomy`,
        `Start warfarin`,
        `Carotid duplex and stenting of the left ICA`,
      ],
      correctAnswer: 1,
      explanation: `A TCD velocity of 200 cm/s or more in a child with sickle cell anaemia indicates a high risk of stroke. The STOP trial showed that regular transfusion reduced first stroke dramatically; hydroxyurea may be substituted after an initial period of transfusion, or where transfusion is not feasible. Waiting 2 years exposes him to high risk. The disease is intracranial (terminal ICA and MCA), so endarterectomy and stenting of the extracranial carotid are irrelevant. Anticoagulation has no role.`,
    },
    {
      id: 'q20',
      question: `A 34-year-old woman develops right-sided neck pain and a headache after a minor road traffic collision, followed two days later by transient left arm weakness. Examination shows a right ptosis and miosis. What is the most likely diagnosis?`,
      options: [
        `Atherosclerotic carotid stenosis`,
        `Carotid body tumour`,
        `Migraine with aura`,
        `Takayasu arteritis`,
        `Right internal carotid artery dissection`,
      ],
      correctAnswer: 4,
      explanation: `Neck pain and headache after minor trauma, an ipsilateral partial Horner syndrome (from disruption of the sympathetic fibres on the ICA wall) and a delayed contralateral ischaemic event are classic for carotid dissection. Atherosclerosis is unlikely at this age and does not cause Horner syndrome. A carotid body tumour presents as a painless neck mass. Migraine does not cause Horner syndrome with a delayed focal deficit. Takayasu arteritis causes long stenoses with absent pulses and systemic features, not acute post-traumatic symptoms.`,
    },
    {
      id: 'q21',
      question: `A patient had a left middle cerebral artery stroke 10 days ago and is now bedbound, aphasic and fully dependent (modified Rankin Scale 5). Duplex shows an 80% left ICA stenosis. What is the most appropriate approach to the stenosis?`,
      options: [
        `Urgent left carotid endarterectomy within 14 days`,
        `Urgent left carotid stenting`,
        `Bilateral carotid endarterectomy`,
        `Endarterectomy after 6 weeks of rehabilitation regardless of recovery`,
        `Best medical therapy; endarterectomy is unlikely to benefit a patient with severe disability`,
      ],
      correctAnswer: 4,
      explanation: `The symptomatic trials included patients with TIA or non-disabling stroke. A patient left severely dependent by a large completed infarct has little salvageable brain in that territory, and the procedural risk is higher, so revascularisation offers little benefit. Best medical therapy and rehabilitation are appropriate; surgery may be reconsidered if he makes a good recovery. Urgent endarterectomy or stenting misapplies the evidence. Operating after 6 weeks regardless of recovery and bilateral surgery are not justified.`,
    },
    {
      id: 'q22',
      question: `A 66-year-old man is found to have a 70% left ICA stenosis on duplex. His symptoms 4 days ago were transient vertigo, diplopia and bilateral leg weakness. CT shows a small infarct in the pons. What is the most appropriate classification of his carotid stenosis?`,
      options: [
        `Symptomatic, requiring urgent endarterectomy`,
        `Symptomatic, requiring urgent stenting`,
        `Asymptomatic, since his symptoms arose from the vertebrobasilar territory`,
        `Symptomatic near occlusion`,
        `Symptomatic, requiring endarterectomy after 3 months`,
      ],
      correctAnswer: 2,
      explanation: `Vertigo, diplopia and bilateral leg weakness with a pontine infarct indicate the vertebrobasilar territory, which is not supplied by the carotid artery. His carotid stenosis is therefore asymptomatic with respect to this event, and the symptomatic trial evidence does not apply. Urgent endarterectomy or stenting would expose him to procedural risk for a lesion that did not cause the event. A 70% stenosis by duplex is not near occlusion. Intervention decisions follow asymptomatic criteria.`,
    },
    {
      id: 'q23',
      question: `A 63-year-old woman with a right hemispheric TIA has a duplex showing a visibly very narrow right ICA lumen at the bulb, with a peak systolic velocity of only 60 cm/s and a distal ICA that appears smaller than the left ICA. What does this most likely represent?`,
      options: [
        `Near occlusion of the right ICA`,
        `A mild stenosis of less than 50%`,
        `A normal right ICA`,
        `External carotid artery stenosis`,
        `Right ICA dissection with no stenosis`,
      ],
      correctAnswer: 0,
      explanation: `In near occlusion, flow through a string-like lumen is so reduced that velocities fall, and the distal ICA collapses to a smaller calibre than the contralateral ICA. Interpreting the low velocity as a mild stenosis is a recognised duplex pitfall. A normal ICA would not show a visibly tight lumen. The finding is in the ICA, not the ECA. Dissection may narrow the lumen but is typically seen as a tapering lumen or intimal flap in younger patients. CTA helps confirm near occlusion.`,
    },
    {
      id: 'q24',
      question: `A 52-year-old man had a left hemispheric TIA yesterday. His ABCD2 score is 2. Examination is normal and ECG shows sinus rhythm. What is the most appropriate management plan?`,
      options: [
        `Reassure and review in clinic in 6 weeks without investigation`,
        `Start warfarin and arrange echocardiography`,
        `Arrange carotid duplex only if the ABCD2 score rises above 4`,
        `Give aspirin, start a statin and arrange urgent brain and carotid imaging`,
        `Admit for intravenous thrombolysis`,
      ],
      correctAnswer: 3,
      explanation: `A low ABCD2 score does not exclude a severe symptomatic carotid stenosis or another high-risk cause. Current guidance (for example NICE 2019) is to give aspirin immediately, start secondary prevention and assess every suspected TIA urgently with brain and carotid imaging. Reassurance with delayed review risks an avoidable stroke. Warfarin is not indicated in sinus rhythm without a cardioembolic source. Waiting for the score to rise is illogical. Thrombolysis is for acute stroke with a persisting deficit, not a resolved TIA.`,
    },
    {
      id: 'q25',
      question: `Which statement best describes the effect of patch angioplasty compared with primary closure after carotid endarterectomy?`,
      options: [
        `It increases perioperative stroke because of the longer suture line`,
        `It reduces perioperative arterial occlusion, ipsilateral stroke and later restenosis`,
        `It has no effect on restenosis but increases infection`,
        `It is indicated only in men with large arteries`,
        `It should always use ankle saphenous vein`,
      ],
      correctAnswer: 1,
      explanation: `Systematic reviews show that patch closure reduces perioperative arterial occlusion, ipsilateral stroke and later restenosis compared with primary closure, which is why routine patching (or eversion endarterectomy) is standard. The longer suture line does not increase stroke. Infection of synthetic patches is rare and does not outweigh the benefit. Patching is especially useful in women and small arteries, not only in men with large arteries. Ankle vein patches are prone to rupture, so groin or thigh vein or a synthetic or bovine pericardial patch is preferred.`,
    },
  ],
};

export default article;
