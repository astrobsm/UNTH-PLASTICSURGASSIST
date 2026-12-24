import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Perioperative Cardiac Risk Assessment: Evidence-Based Strategies',

  overview: `Every year several hundred million operations are performed worldwide, and cardiovascular complications remain the commonest serious medical cause of death after noncardiac surgery. Most of these deaths are not dramatic intraoperative arrests. They are quiet events in the first three postoperative days: a troponin rise without chest pain in an elderly man after laparotomy, new atrial fibrillation with pulmonary oedema after a hip fracture fixation, or sudden collapse in a young woman with undiagnosed rheumatic mitral stenosis who was given a generous fluid load at caesarean section.

In Nigeria the patient on the surgical list increasingly looks like the patient in a high-income country: older, hypertensive, diabetic, overweight and sometimes with chronic kidney disease. Alongside this rising burden of atherosclerotic and hypertensive heart disease, our surgeons still meet rheumatic valve disease, peripartum and other cardiomyopathies, and uncorrected congenital heart disease, often undiagnosed until the preoperative clinic. The African Surgical Outcomes Study showed that African surgical patients are, on average, younger and lower risk than patients elsewhere, yet they die about twice as often as the global average once complications occur. Failure to anticipate, recognise and rescue complications, including cardiac ones, is a large part of that gap.

Preoperative cardiac risk assessment is therefore not a ritual of ordering an ECG and an echocardiogram for everybody over fifty. It is a structured clinical judgement that answers four questions. How urgent is the operation? Does the patient have an active cardiac condition that must be treated first? What is the estimated risk of a major adverse cardiac event, given both the patient and the procedure? And will any further test or intervention change what we do? The answers decide whether the patient goes ahead, is optimised, has a different operation or anaesthetic, or is counselled about a risk that cannot be reduced.

This lecture covers definitions and the burden of perioperative cardiac complications; the physiology of the surgical stress response and the mechanisms of perioperative myocardial injury; a stepwise assessment algorithm drawn from the American College of Cardiology/American Heart Association and European Society of Cardiology guidelines; the risk indices, especially the Revised Cardiac Risk Index, and the classification of surgical risk; functional capacity; investigations and how to interpret them; specific cardiac conditions including coronary disease, coronary stents, heart failure, valve disease, hypertension and arrhythmias; perioperative drug management including beta blockers, statins, antiplatelet agents and anticoagulants; intraoperative and postoperative strategies including troponin surveillance; special groups; and practice where troponin assays, stress imaging and cardiology input are scarce. Venous thromboembolism prophylaxis and the general preoperative assessment of the surgical patient are covered in other library articles and are mentioned here only where they touch cardiac risk.`,

  learningObjectives: [
    `Define major adverse cardiac events, perioperative myocardial infarction and myocardial injury after noncardiac surgery (MINS), and explain why most perioperative cardiac events are silent.`,
    `Describe the pathophysiology of perioperative myocardial ischaemia, distinguishing type 1 from type 2 myocardial infarction, and relate it to the surgical stress response.`,
    `Apply a stepwise preoperative cardiac assessment algorithm that integrates urgency of surgery, active cardiac conditions, clinical risk indices, surgical risk and functional capacity.`,
    `Calculate and interpret the Revised Cardiac Risk Index, classify procedures by surgical risk, and assess functional capacity in metabolic equivalents and with the Duke Activity Status Index.`,
    `Select and interpret preoperative investigations (ECG, echocardiography, natriuretic peptides, troponin, stress testing and coronary imaging) only when they will change management.`,
    `Plan the perioperative management of patients with coronary artery disease, coronary stents, heart failure, valvular heart disease, hypertension, arrhythmias and cardiac implantable electronic devices.`,
    `Manage perioperative cardiovascular medication, including beta blockers, statins, renin–angiotensin system inhibitors, SGLT2 inhibitors, antiplatelet agents and anticoagulants, in line with current trial evidence.`,
    `Adapt cardiac risk assessment to elderly, pregnant and paediatric patients and to resource-limited practice in Nigeria.`,
  ],

  sections: [
    {
      title: 'Definitions and Key Terms',
      content: `Precise language matters because the outcomes we try to prevent are defined differently in different studies and guidelines, and the definitions determine how often the events are found.

- **Major adverse cardiac events (MACE)**: a composite outcome, usually cardiac death, nonfatal myocardial infarction and nonfatal cardiac arrest within 30 days of surgery. Some indices add heart failure, complete heart block or stroke. When a risk calculator quotes a percentage, always ask which composite it predicts.
- **Perioperative myocardial infarction (PMI)**: myocardial infarction within 30 days of surgery, defined by the Universal Definition of Myocardial Infarction as a rise and/or fall of cardiac troponin with at least one value above the 99th percentile upper reference limit, together with evidence of ischaemia (symptoms, new ischaemic ECG change, new pathological Q waves, new regional wall motion abnormality or coronary thrombus).
- **Myocardial injury after noncardiac surgery (MINS)**: a troponin elevation judged to be of ischaemic origin within 30 days of surgery, with or without symptoms or ECG change, and not explained by a nonischaemic cause such as sepsis, pulmonary embolism, cardioversion or chronic elevation. MINS is wider than PMI and includes the many patients with an ischaemic troponin rise but no other criterion.
- **Perioperative myocardial injury (PMI in the ESC sense)**: an acute rise of troponin above the 99th percentile from a preoperative baseline, regardless of cause. The ESC 2022 guideline uses this term and recommends a structured work-up to find the cause.
- **Functional capacity**: the maximum sustained workload a patient can perform, expressed in metabolic equivalents (METs). One MET is the oxygen consumption at rest, about 3.5 mL/kg/min.
- **Active (unstable) cardiac conditions**: conditions that carry such high immediate risk that elective surgery should be postponed until they are evaluated and treated: acute coronary syndromes, decompensated heart failure, significant arrhythmias and severe symptomatic valve disease.`,
      subsections: [
        {
          title: 'Why the definitions change the numbers',
          content: `Studies that relied on symptoms and routine ECGs reported low rates of perioperative infarction. When the VISION investigators measured troponin routinely on the first three postoperative days in patients aged 45 years and over, myocardial injury was common, and most affected patients (more than 80% in the VISION analyses) had no ischaemic symptoms because they were sedated, receiving opioid analgesia or simply could not distinguish cardiac pain from wound pain. MINS was independently associated with 30-day mortality, and even small troponin elevations carried risk, with risk rising as the peak troponin rose.

The practical lesson for the ward doctor is that waiting for chest pain is not a strategy. The surgical patient with an unexplained tachycardia, hypotension, breathlessness or confusion on the second postoperative day needs an ECG and, where available, a troponin.`,
        },
      ],
    },
    {
      title: 'Epidemiology and Burden',
      content: `The global volume of surgery is enormous: modelling by Weiser and colleagues estimated over 300 million major operations a year worldwide. Among adults having inpatient noncardiac surgery, cardiovascular complications (myocardial injury, infarction, cardiac arrest, heart failure, arrhythmia and stroke) are a leading cause of early postoperative death. In VISION, a large prospective cohort of patients aged 45 years and older, roughly one patient in twelve developed MINS, and the 30-day mortality of patients with MINS was several times that of patients without it.

Perioperative cardiac risk rises steeply with age, with known coronary, cerebrovascular or peripheral arterial disease, with heart failure, diabetes and renal impairment, and with the magnitude of the operation. Vascular, major abdominal, thoracic and emergency surgery carry the highest risk; superficial, breast, eye, dental and most plastic surgical procedures the lowest.`,
      subsections: [
        {
          title: 'Africa and Nigeria',
          content: `Reliable Nigerian data on perioperative cardiac events are sparse, and you should not quote local MACE rates that have not been measured. What is well established is the following.

- **The African Surgical Outcomes Study (ASOS)**, a seven-day prospective cohort across 25 African countries published in 2018, found that patients were younger and had fewer comorbidities than in comparable international cohorts, yet in-hospital mortality was about twice the global average, and most deaths followed postoperative complications. Infective complications were the commonest, and cardiovascular complications carried a high case fatality.
- **Hypertension** is highly prevalent among Nigerian adults, often undiagnosed or poorly controlled, so hypertensive heart disease with left ventricular hypertrophy and diastolic dysfunction is the commonest cardiac abnormality met in the preoperative clinic.
- **Heart failure in sub-Saharan Africa** differs in cause from that in high-income countries. The THESUS-HF registry found hypertensive heart disease to be the commonest cause (nearly half of cases), followed by cardiomyopathies (including peripartum cardiomyopathy) and then rheumatic heart disease, with ischaemic heart disease (under one case in ten) much less common than in Europe or North America, though it is rising.
- **Rheumatic heart disease** remains endemic. Mitral stenosis may present for the first time in pregnancy, or in a young adult listed for an unrelated operation.
- **Diabetes and chronic kidney disease** are increasingly common in surgical patients, and diabetic foot sepsis requiring amputation is a frequent emergency in patients with silent coronary disease.

The combination of a rising atherosclerotic burden, persistent rheumatic and hypertensive disease, late presentation and limited access to troponin assays, echocardiography and high-dependency beds explains why careful clinical assessment is especially valuable in our setting.`,
        },
      ],
    },
    {
      title: 'Physiology and Pathophysiology',
      content: `Surgery provokes a neuroendocrine and inflammatory **stress response**. Sympathetic activation and catecholamine release raise heart rate, blood pressure and myocardial contractility; cortisol, vasopressin and the renin–angiotensin–aldosterone system cause sodium and water retention; inflammatory cytokines activate endothelium and platelets; and a hypercoagulable state follows tissue injury. The response peaks in the first 48–72 hours, which is exactly when most perioperative cardiac events occur.

Myocardial oxygen **demand** is determined by heart rate, wall tension (preload and afterload) and contractility. Myocardial oxygen **supply** depends on coronary blood flow, which occurs mainly in diastole, and on arterial oxygen content. Tachycardia is particularly harmful because it raises demand and simultaneously shortens diastole, reducing supply. Hypotension lowers coronary perfusion pressure, anaemia and hypoxaemia reduce oxygen content, and hypothermia and shivering increase demand.`,
      subsections: [
        {
          title: 'Type 1 and type 2 myocardial infarction',
          content: `| Feature | Type 1 MI | Type 2 MI |
|---|---|---|
| Mechanism | Atherosclerotic plaque rupture or erosion with thrombosis | Supply–demand imbalance without acute plaque rupture |
| Perioperative triggers | Inflammation, shear stress, hypercoagulability, withdrawal of antiplatelet therapy | Tachycardia, hypotension, anaemia, hypoxaemia, hypertension, sepsis, pain |
| Typical coronary anatomy | May occur at non-flow-limiting plaques | Often fixed stable stenoses limiting reserve |
| Timing | Can occur at any time in the first 30 days | Most within the first 48–72 hours |
| Treatment emphasis | Antithrombotic therapy, urgent cardiology review, possible angiography and PCI | Correct the trigger: rate control, restore pressure, transfuse, oxygenate, analgesia |

Autopsy and angiographic studies suggest that both mechanisms contribute, and that a large proportion of perioperative infarctions are type 2 or show prolonged subendocardial ischaemia (ST depression) rather than ST elevation. This is the reason prevention focuses heavily on avoiding tachycardia, hypotension, anaemia and hypoxaemia.`,
        },
        {
          title: 'Other cardiac complications',
          content: `- **Heart failure**: fluid loading, loss of atrial kick in new atrial fibrillation, ischaemia, hypertension and withdrawal of diuretics can precipitate pulmonary oedema, typically when fluid retained during and after surgery is mobilised back into the circulation around the second to fourth postoperative day.
- **Arrhythmias**: new postoperative atrial fibrillation is promoted by sympathetic drive, electrolyte disturbance (hypokalaemia, hypomagnesaemia), hypoxaemia, sepsis and atrial stretch. It is associated with stroke and higher mortality, and it is not always "benign".
- **Cardiac arrest**: may follow severe ischaemia, arrhythmia, haemorrhage, hypoxaemia, local anaesthetic toxicity, high spinal block or embolism.
- **Fixed cardiac output states**: severe aortic stenosis, mitral stenosis, hypertrophic obstructive cardiomyopathy and pulmonary hypertension cannot increase output in response to vasodilatation; the fall in systemic vascular resistance after spinal anaesthesia or sepsis can cause abrupt collapse.`,
        },
      ],
    },
    {
      title: 'The Stepwise Assessment Algorithm',
      content: `The ACC/AHA (2014, updated 2024) and ESC (2022) guidelines differ in detail but share the same logic. The algorithm below combines them into a sequence that can be followed in the clinic or on the ward.

1. **Establish the urgency of surgery.** An emergency operation (life or limb threatened within hours) proceeds without delay for cardiac testing; the anaesthetist and surgeon manage risk intraoperatively and postoperatively. Time-sensitive surgery (for example most cancer operations) may allow limited evaluation over days to a few weeks. Elective surgery allows full evaluation.
2. **Look for an active cardiac condition.** Acute coronary syndrome, decompensated heart failure, significant arrhythmia or severe symptomatic valve disease means elective surgery is postponed and the condition is treated according to cardiology guidelines.
3. **Estimate the combined clinical and surgical risk.** Use the Revised Cardiac Risk Index or another validated tool together with the intrinsic risk of the procedure. If the estimated MACE risk is low (below 1%), proceed without further testing.
4. **Assess functional capacity** if risk is elevated. A patient who can achieve 4 METs or more (for example climbing two flights of stairs without stopping) can generally proceed without further testing.
5. **Consider biomarkers.** In patients at elevated risk, a preoperative BNP or NT-proBNP refines risk (Canadian and ESC guidance), and a baseline troponin allows later interpretation of postoperative values.
6. **Consider further testing only if the result will change management.** Stress imaging or coronary assessment in a patient with poor or unknown functional capacity and elevated risk is reasonable only if an abnormal result would lead to revascularisation, a change of operation, cancellation or a different level of postoperative care.
7. **Proceed with guideline-directed medical therapy and a plan** for anaesthesia, monitoring, postoperative surveillance and level of care, or choose an alternative strategy (nonoperative treatment, a less invasive procedure, palliation).`,
      subsections: [
        {
          title: 'Urgency categories',
          content: `| Category | Definition | Cardiac evaluation |
|---|---|---|
| Emergency | Life or limb threatened if not operated on within about 6 hours | None that delays surgery; bedside ECG, point-of-care tests, manage risk |
| Urgent | Life or limb threatened if not operated on within 6–24 hours | Very limited; ECG, bedside echo if available and quick |
| Time-sensitive | Delay beyond 1–6 weeks worsens outcome (for example most cancers) | Focused evaluation that does not cause harmful delay |
| Elective | Can be delayed up to a year | Full evaluation and optimisation |

These time bands follow the ACC/AHA framework; other bodies use slightly different wording, but the principle that urgency overrides investigation is universal.`,
        },
        {
          title: 'Active cardiac conditions',
          content: `| Condition | Examples | Action before elective surgery |
|---|---|---|
| Acute coronary syndrome | Unstable angina, recent MI (within about 60 days), new ischaemic ECG change with symptoms | Cardiology referral; treat as ACS; defer surgery |
| Decompensated heart failure | NYHA class IV, worsening symptoms, new onset failure, pulmonary oedema | Treat until euvolaemic and stable; echo |
| Significant arrhythmia | Uncontrolled AF (rest rate above about 110/min), Mobitz II or complete heart block, symptomatic bradycardia, sustained ventricular tachycardia | Rate or rhythm control, pacing, find the cause |
| Severe valve disease | Severe aortic stenosis with symptoms, symptomatic severe mitral stenosis | Echo; consider valve intervention first |

The presence of any of these converts a routine elective case into a cardiology problem first and a surgical problem second.`,
        },
      ],
    },
    {
      title: 'Clinical Assessment: History and Examination',
      content: `A careful history and examination remain the most informative and least expensive tests available. They are also the only tests universally available in every Nigerian hospital.

**History**

- Chest pain or tightness on exertion, its pattern and recent change (new, worsening or rest pain suggests an unstable syndrome).
- Breathlessness on exertion, orthopnoea, paroxysmal nocturnal dyspnoea and ankle swelling (heart failure).
- Palpitations, presyncope and syncope (arrhythmia, aortic stenosis, hypertrophic cardiomyopathy).
- Known ischaemic heart disease, previous MI, PCI with dates and stent type, coronary artery bypass grafting, previous echocardiograms.
- Stroke or transient ischaemic attack, peripheral arterial disease, diabetes (and whether insulin treated), chronic kidney disease, hypertension and its duration and control, sickle cell disease, HIV, rheumatic fever in childhood, recent pregnancy.
- **Functional capacity**: what the patient actually does day to day (walking to the market, climbing stairs, farm work), rather than the vague answer "I am fine".
- Full drug history, including antiplatelets, anticoagulants, beta blockers, ACE inhibitors, diuretics, SGLT2 inhibitors, herbal remedies and over-the-counter products.

**Examination**

- Pulse rate and rhythm, blood pressure in both arms where relevant, signs of anaemia, cyanosis, clubbing.
- Jugular venous pressure, peripheral oedema, basal crackles, a displaced apex, a third heart sound (heart failure).
- Murmurs: an ejection systolic murmur radiating to the carotids with a slow-rising pulse and soft or absent second heart sound suggests significant aortic stenosis; a tapping apex, loud first heart sound, opening snap and mid-diastolic rumble suggest mitral stenosis.
- Signs of pulmonary hypertension: loud pulmonary component of the second sound, parasternal heave, raised JVP with prominent v waves.
- Body mass index, frailty, and evidence of peripheral vascular disease.`,
      subsections: [
        {
          title: 'The murmur found in the clinic',
          content: `Any patient with a previously undocumented murmur that is not clearly innocent should have an echocardiogram before elective intermediate or high-risk surgery. Innocent flow murmurs are soft, systolic, short, vary with posture and have a normal second sound. Diastolic murmurs are never innocent. In our setting, the young woman with a mid-diastolic murmur and atrial fibrillation listed for a hernia repair, or the elderly man with a harsh ejection systolic murmur listed for a prostatectomy, are the two patients whose lives this habit saves.`,
        },
      ],
    },
    {
      title: 'Risk Indices and Surgical Risk',
      content: `Risk indices convert clinical findings into an estimate of perioperative cardiac risk. They help communication, consent and decisions about investigation and level of postoperative care. None of them replaces judgement, and none was derived in African populations.

The earliest widely used index was the Goldman Cardiac Risk Index (1977), which gave weighted points for findings such as a third heart sound, raised JVP, recent MI, rhythm other than sinus, age over 70 years, emergency surgery and significant aortic stenosis. It has historical importance and established the principle of multifactorial scoring, but has been superseded.`,
      subsections: [
        {
          title: 'The Revised Cardiac Risk Index (Lee)',
          content: `The **Revised Cardiac Risk Index (RCRI)**, published by Lee and colleagues in 1999, is the most widely used and validated index. It has six equally weighted factors, one point each.

| RCRI factor | Definition |
|---|---|
| High-risk surgery | Intraperitoneal, intrathoracic or suprainguinal vascular surgery |
| Ischaemic heart disease | History of MI, positive exercise test, current ischaemic chest pain, nitrate use or pathological Q waves on ECG |
| Heart failure | History of heart failure, pulmonary oedema, paroxysmal nocturnal dyspnoea, bilateral crackles, third heart sound, or pulmonary vascular redistribution on chest X-ray |
| Cerebrovascular disease | History of stroke or transient ischaemic attack |
| Diabetes treated with insulin | Preoperative insulin therapy |
| Renal impairment | Preoperative serum creatinine above 2.0 mg/dL (about 177 micromol/L) |

| Number of factors | Original derivation risk of major cardiac complications | Updated estimate (Canadian guideline, 2017) |
|---|---|---|
| 0 | About 0.4% | About 3.9% |
| 1 | About 0.9% | About 6.0% |
| 2 | About 6.6% | About 10.1% |
| 3 or more | About 11% | About 15% |

The Canadian Cardiovascular Society guideline recalculated these risks because the original study used a narrower outcome and did not measure troponin systematically; when MINS and the broader composite of death, MI or cardiac arrest are counted, the risks are considerably higher. Know both sets of figures and say which you are quoting.`,
        },
        {
          title: 'Other calculators',
          content: `- **ACS NSQIP Surgical Risk Calculator** and the **Gupta myocardial infarction or cardiac arrest (MICA) calculator**: derived from a large American surgical registry. They include age, functional status, ASA class, creatinine and the specific operation, and discriminate better than RCRI in their source population, but need a computer or app and were not validated in Africa.
- **American University of Beirut (AUB-HAS2) index**: a simpler score using history of heart disease, symptoms of angina or dyspnoea, age 75 years or more, anaemia (haemoglobin below 12 g/dL), vascular surgery and emergency surgery.
- **ASA Physical Status classification**: not a cardiac index, but it is universally recorded and correlates with overall perioperative mortality.

Whatever tool is used, the estimate should be written in the notes and used in the consent conversation.`,
        },
        {
          title: 'Surgical risk by procedure',
          content: `The intrinsic risk of the operation depends on its magnitude, duration, blood loss, fluid shifts and the stress response it provokes. The ESC 2022 guideline groups procedures by their approximate 30-day risk of cardiovascular death and MI.

| Surgical risk | Approximate 30-day CV death or MI | Examples |
|---|---|---|
| Low | Below 1% | Breast, dental, eye, superficial and minor plastic surgery, thyroid, minor gynaecological and urological procedures, minor orthopaedics (meniscectomy) |
| Intermediate | 1–5% | Intraperitoneal (cholecystectomy, hiatal hernia repair, splenectomy), carotid endarterectomy in asymptomatic patients, head and neck, major orthopaedic and spine, major urological and gynaecological, peripheral arterial angioplasty, endovascular aneurysm repair, renal transplant |
| High | Above 5% | Aortic and major vascular surgery, open lower limb revascularisation or amputation, duodenopancreatic surgery, oesophagectomy, liver resection, pneumonectomy, total cystectomy, repair of perforated bowel, adrenal resection |

Emergency surgery is generally quoted as increasing risk about two to five times compared with the same procedure done electively. Endoscopic and laparoscopic approaches reduce some stresses, but pneumoperitoneum raises afterload and reduces venous return, so laparoscopy is not automatically low risk in a patient with heart failure.`,
        },
      ],
    },
    {
      title: 'Functional Capacity',
      content: `Functional capacity is one of the strongest predictors of perioperative and long-term cardiac events. A patient who can perform moderate exertion without symptoms has, by definition, demonstrated coronary and myocardial reserve under stress.

| METs | Typical activity |
|---|---|
| 1 | Eating, dressing, using the toilet |
| 2–3 | Walking slowly on level ground, light housework |
| About 4 | Climbing one to two flights of stairs, walking briskly on level ground, heavy housework such as scrubbing floors, gardening |
| 5–7 | Brisk walking uphill, dancing, cycling, carrying loads on a farm |
| Above 10 | Running, football, strenuous swimming |

The traditional threshold is **4 METs**. Inability to climb two flights of stairs or walk up a hill without stopping is associated with a higher risk of perioperative complications. Patients who cannot exercise for noncardiac reasons (arthritis, amputation, stroke) have **unknown** functional capacity, not poor capacity, and should be treated as if capacity were unknown.`,
      subsections: [
        {
          title: 'Evidence from the METS study',
          content: `The Measurement of Exercise Tolerance before Surgery (METS) study, published in The Lancet in 2018, compared subjective assessment by the doctor with cardiopulmonary exercise testing, the Duke Activity Status Index (DASI) and NT-proBNP in patients having major noncardiac surgery. Subjective assessment was poorly accurate at identifying patients with low fitness. Of the measures studied, only the DASI score was significantly associated with the primary outcome of death or MI within 30 days. A later analysis of the METS data found that a DASI score of 34 or less identified patients at increased risk, and this threshold is now used as a practical cut-off in recent guidance.

The DASI is a 12-item questionnaire about everyday activities (caring for oneself, walking indoors, walking a block or two, climbing stairs, running a short distance, housework, yard work, sexual activity, recreational activities). It is free, takes a few minutes and can be translated for local use. The practical recommendation is to ask specific questions rather than form a general impression.`,
        },
        {
          title: 'Cardiopulmonary exercise testing',
          content: `Cardiopulmonary exercise testing (CPET) measures peak oxygen consumption and the anaerobic threshold. Low anaerobic threshold (traditionally about 10–11 mL/kg/min) and low peak oxygen consumption are associated with complications after major abdominal and thoracic surgery. CPET is valuable for risk stratification and for planning prehabilitation, but it is not widely available in Nigeria. A supervised stair-climb or a six-minute walk test can provide useful, inexpensive information in its place.`,
        },
      ],
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `The guiding principle is simple and often forgotten: **a test is justified only if its result will change management**. Routine testing of low-risk patients does not improve outcomes, delays surgery, consumes scarce money and may lead to a cascade of further tests and harmful interventions.`,
      subsections: [
        {
          title: 'Electrocardiogram',
          content: `A resting 12-lead ECG is reasonable before intermediate or high-risk surgery in patients with known coronary disease, significant arrhythmia, peripheral arterial disease, cerebrovascular disease, structural heart disease or cardiovascular symptoms, and in patients with risk factors such as hypertension, diabetes or renal disease. It is not useful as a routine test in asymptomatic patients having low-risk surgery.

What to look for and why:

- **Pathological Q waves**: previous MI, counts as ischaemic heart disease in the RCRI.
- **Left ventricular hypertrophy with strain**: long-standing hypertension or aortic stenosis.
- **Atrial fibrillation or flutter**: rate control, anticoagulation and a search for mitral valve disease.
- **Conduction disease**: left bundle branch block (look for structural disease), bifascicular block with first-degree AV block (risk of progression), Mobitz II and complete heart block (pacing).
- **Prolonged QT**: relevant to drugs such as ondansetron, haloperidol and some antibiotics.
- **A baseline for comparison**: the most underrated use. A postoperative ECG with T-wave inversion is interpretable only if you know what the preoperative ECG looked like.`,
        },
        {
          title: 'Transthoracic echocardiography',
          content: `Echocardiography is indicated before intermediate or high-risk surgery when there is:

- Dyspnoea of unknown cause, or known heart failure with a change in symptoms or no assessment within the past year.
- A murmur suggesting significant valve disease, or known moderate or severe valve disease without assessment within the past year.
- Suspected pulmonary hypertension, or poor functional capacity with a high NT-proBNP or BNP.

Resting left ventricular function does not predict perioperative ischaemia well, so routine echocardiography in asymptomatic patients is not recommended. Focused point-of-care cardiac ultrasound performed by a trained anaesthetist or physician can, however, rapidly detect severe aortic stenosis, poor ventricular function or pericardial effusion before urgent surgery.`,
        },
        {
          title: 'Natriuretic peptides',
          content: `B-type natriuretic peptide (BNP) and its N-terminal fragment (NT-proBNP) are released by stretched ventricular myocardium. Preoperative elevation is a strong independent predictor of postoperative MACE and death. The Canadian Cardiovascular Society guideline (2017) recommends measuring BNP or NT-proBNP before noncardiac surgery in patients aged 65 years and over, aged 45–64 years with significant cardiovascular disease, or with an RCRI of 1 or more. The ESC 2022 guideline gives similar advice for elevated-risk patients.

| Biomarker | Threshold commonly used to indicate elevated risk |
|---|---|
| BNP | 92 pg/mL or above |
| NT-proBNP | 300 pg/mL or above |

An elevated value does not cancel surgery. It identifies patients who should have postoperative troponin surveillance and closer monitoring, and in whom an unexplained high value may prompt echocardiography. Values are raised by renal failure and age and lowered by obesity.`,
        },
        {
          title: 'Cardiac troponin',
          content: `A preoperative high-sensitivity troponin in elevated-risk patients provides a baseline, because many such patients have chronically elevated values. Postoperative measurement at 24 and 48 hours (the ESC suggests baseline, then 24 and 48 hours; Canadian guidance suggests daily for 48–72 hours) detects silent MINS. Interpretation requires the assay-specific 99th percentile and a significant change from baseline, and a nonischaemic cause such as sepsis, pulmonary embolism, renal failure or tachyarrhythmia must be considered.`,
        },
        {
          title: 'Stress testing and coronary imaging',
          content: `- **Exercise ECG**: limited value; many patients cannot exercise adequately, and the baseline ECG is often abnormal.
- **Dobutamine stress echocardiography** or **pharmacological stress myocardial perfusion imaging**: reasonable in a patient with elevated risk and poor or unknown functional capacity having high-risk surgery, if the result will change management. Extensive inducible ischaemia predicts events; a negative test has a high negative predictive value.
- **CT coronary angiography**: may be considered to exclude significant coronary disease in selected patients, but tends to overestimate stenosis severity and has not been shown to improve outcomes before noncardiac surgery.
- **Invasive coronary angiography**: indicated by the usual cardiology criteria (for example an acute coronary syndrome), not merely because surgery is planned.

The **Coronary Artery Revascularization Prophylaxis (CARP)** trial randomised patients with stable but significant coronary disease scheduled for major vascular surgery to revascularisation or no revascularisation before surgery. Prophylactic revascularisation did not reduce long-term mortality or early MI and delayed the vascular operation. Revascularisation is therefore done before noncardiac surgery only when it would be indicated anyway, independent of the surgery, such as for left main disease or unstable symptoms.`,
        },
        {
          title: 'Other routine blood tests',
          content: `- **Full blood count**: anaemia increases myocardial oxygen supply–demand mismatch and independently predicts adverse outcomes; investigate and treat it before elective surgery (iron, folate, B12, haemoglobinopathy screen where indicated).
- **Electrolytes, urea and creatinine**: renal function (an RCRI factor), potassium in patients on diuretics, ACE inhibitors or digoxin; magnesium where arrhythmia is a concern.
- **Glucose and HbA1c**: poorly controlled diabetes increases infection and cardiovascular risk.
- **Chest X-ray**: not routine; useful for suspected heart failure, cardiomegaly or pulmonary disease.`,
        },
      ],
    },
    {
      title: 'Specific Cardiac Conditions',
      content: `The general algorithm tells you who is at elevated risk. The specific condition tells you how to reduce it.`,
      subsections: [
        {
          title: 'Coronary artery disease and recent MI',
          content: `- Patients with stable angina who are on optimal medical therapy and have reasonable functional capacity can usually proceed after appropriate review; continue antianginal drugs, including beta blockers and nitrates.
- After a **myocardial infarction**, elective noncardiac surgery should generally be deferred for at least 60 days, because risk of reinfarction and death is highest in the early period. If surgery is time-sensitive (for example cancer), the decision is made jointly with the cardiologist.
- Patients with an acute coronary syndrome needing urgent noncardiac surgery are managed by an anaesthetist, cardiologist and surgeon together, balancing bleeding against thrombosis.`,
        },
        {
          title: 'Coronary stents and antiplatelet therapy',
          content: `Premature interruption of dual antiplatelet therapy (DAPT) after a coronary stent risks **stent thrombosis**, which presents as ST-elevation MI with high mortality. Surgery in the early months after PCI also carries high cardiac risk regardless of antiplatelet management.

| Situation | Usual recommendation for elective surgery |
|---|---|
| Balloon angioplasty without stent | Defer about 14 days |
| Bare metal stent | Defer at least 30 days |
| Drug-eluting stent after elective PCI for stable disease | Defer ideally 6 months; ESC and ACC/AHA allow consideration after about 3 months if delay carries greater risk |
| Stent placed for acute coronary syndrome | Defer ideally 12 months |

For **time-sensitive** surgery such as cancer resection, the ESC 2022 guideline accepts operating after a minimum of about 1 month of DAPT following elective PCI, while the ACC/AHA framework suggests waiting about 3 months after a drug-eluting stent where possible. These are minimums agreed case by case with the cardiologist, not targets.

Principles that apply in all cases:

- **Never stop antiplatelet therapy without discussing it with the cardiologist** who placed the stent.
- **Continue aspirin** throughout the perioperative period in almost all stented patients, unless the bleeding risk of the specific operation is prohibitive (for example intracranial surgery, posterior eye chamber surgery, transurethral prostatectomy in some units).
- If the P2Y12 inhibitor must be stopped, the usual intervals are clopidogrel 5 days, ticagrelor 3–5 days and prasugrel 7 days, and it is restarted as soon as haemostasis allows, ideally within 24–48 hours, with a loading dose where appropriate.
- Bridging with intravenous short-acting antiplatelet agents (cangrelor or glycoprotein IIb/IIIa inhibitors) is reserved for very high thrombotic risk in specialised centres; it is not routine and is rarely available in Nigeria.
- Surgery in patients with recent stents should be done in a hospital with 24-hour access to cardiology and catheterisation where possible.`,
        },
        {
          title: 'Heart failure',
          content: `Heart failure is a major predictor of perioperative MACE and death, and symptomatic or decompensated failure is worse than stable, compensated failure.

- **Decompensated heart failure** is an active condition. Defer elective surgery and optimise with diuretics and guideline-directed therapy until euvolaemic.
- **Stable heart failure with reduced ejection fraction**: continue beta blockers; the morning diuretic dose is usually omitted; the ESC 2022 guideline suggests that continuing renin–angiotensin system inhibitors may be considered in stable heart failure, although many anaesthetists omit the morning dose before major surgery with large fluid shifts; whichever is chosen, restart early; plan careful fluid balance; consider invasive arterial monitoring and high-dependency care after major surgery.
- **Heart failure with preserved ejection fraction**, common in hypertensive Nigerian patients, tolerates tachycardia and fluid overload poorly because the stiff ventricle depends on filling time and atrial contraction.
- **Peripartum and other dilated cardiomyopathies**: very limited reserve; regional or general anaesthesia must be titrated carefully, and these patients need echocardiography and cardiology involvement before elective surgery.`,
        },
        {
          title: 'Aortic stenosis',
          content: `Severe aortic stenosis is the valve lesion most strongly associated with perioperative MACE. The left ventricle faces a fixed outflow obstruction, is hypertrophied and depends on adequate preload, sinus rhythm and diastolic coronary perfusion pressure.

| Echocardiographic marker | Severe aortic stenosis |
|---|---|
| Peak aortic jet velocity | 4.0 m/s or more |
| Mean transvalvular gradient | 40 mmHg or more |
| Aortic valve area | Below 1.0 square cm |
| Indexed valve area | Below 0.6 square cm per square metre |

Management:

- **Symptomatic severe AS** (angina, syncope, breathlessness) before elective intermediate or high-risk surgery: aortic valve replacement (surgical or transcatheter) first, if the patient is a candidate.
- **Asymptomatic severe AS**: low- and intermediate-risk surgery can often proceed with careful anaesthesia; for high-risk surgery, discuss valve intervention first.
- **Anaesthetic principles**: maintain sinus rhythm, avoid tachycardia, maintain preload and systemic vascular resistance, treat hypotension promptly with a vasoconstrictor such as phenylephrine or noradrenaline, and avoid sudden falls in afterload. Central neuraxial block is not absolutely contraindicated but a single-shot spinal causes abrupt vasodilatation; a carefully titrated epidural or general anaesthesia with arterial monitoring is usually preferred.`,
        },
        {
          title: 'Mitral stenosis and other valve disease',
          content: `**Mitral stenosis**, usually rheumatic, is particularly relevant in Nigeria. Significant stenosis is generally defined as a valve area of 1.5 square cm or less. Tachycardia shortens diastolic filling time and raises left atrial pressure abruptly, causing pulmonary oedema; atrial fibrillation removes the atrial contribution to filling and adds embolic risk.

- Control heart rate (beta blocker, or digoxin in atrial fibrillation), avoid fluid overload and hypoxaemia (which worsens pulmonary hypertension), and anticoagulate if in atrial fibrillation.
- Symptomatic significant mitral stenosis with suitable valve anatomy should be considered for percutaneous balloon mitral valvotomy before elective high-risk surgery.

**Regurgitant lesions** (mitral and aortic regurgitation) are better tolerated perioperatively if ventricular function is preserved. Maintain a normal to slightly fast heart rate and avoid increases in afterload. Severe regurgitation with ventricular dysfunction or symptoms needs cardiology review before elective high-risk surgery.

**Prosthetic valves**: the key issues are anticoagulation management (see below) and, for dental procedures that manipulate the gingiva, endocarditis prophylaxis according to current guidance.

**Hypertrophic obstructive cardiomyopathy** behaves like a dynamic outflow obstruction: tachycardia, hypovolaemia, vasodilatation and inotropes worsen the obstruction. Maintain preload and afterload, keep the heart rate slow, treat hypotension with a pure vasoconstrictor such as phenylephrine, and continue the beta blocker.`,
        },
        {
          title: 'Recent stroke and cerebrovascular disease',
          content: `Previous stroke or transient ischaemic attack is an RCRI factor, and a recent ischaemic stroke carries a particularly high risk of perioperative MACE and recurrent stroke. A large Danish national cohort (Jørgensen and colleagues, 2014) found that the risk was highest when surgery followed within 3 months of an ischaemic stroke and fell over the following months, levelling off by about 9 months. Elective noncardiac surgery is therefore usually deferred for at least 3 months after an ischaemic stroke, and longer where this is practical, after discussion with the neurologist or physician.

Perioperative stroke itself is mostly ischaemic and embolic (atrial fibrillation, aortic or carotid atheroma) or due to hypoperfusion. Practical measures are to continue antiplatelet therapy where bleeding risk allows, avoid prolonged hypotension, manage new atrial fibrillation actively, and assess any new neurological deficit urgently. An asymptomatic carotid bruit does not need carotid imaging before noncardiac surgery, but a recent TIA does need investigation in its own right.`,
        },
        {
          title: 'Hypertension',
          content: `Hypertension is the commonest cardiovascular condition seen in the Nigerian preoperative clinic. Mild to moderate hypertension (below about 180/110 mmHg) is not an independent predictor of perioperative MACE and is not a reason to cancel surgery, although it should be treated in the longer term. Guidance from the ESC and from British anaesthesia and hypertension societies is that elective surgery may proceed if clinic blood pressure is below 180/110 mmHg.

When blood pressure is 180/110 mmHg or higher:

- Repeat the measurement properly (rested, correct cuff size), because anxiety and a small cuff on a large arm produce falsely high readings.
- Look for target organ damage: LVH on ECG, renal impairment, retinopathy, heart failure.
- For elective surgery, defer and treat, aiming for gradual control over weeks. Do not try to normalise the pressure rapidly on the morning of surgery; acute lowering with sublingual nifedipine can cause unpredictable hypotension, myocardial ischaemia and stroke and should never be used.
- For urgent surgery, proceed with careful anaesthesia and intra-arterial monitoring where possible.

Continue most antihypertensive drugs on the day of surgery; the management of ACE inhibitors and ARBs is discussed below.`,
        },
        {
          title: 'Arrhythmias and cardiac devices',
          content: `- **Atrial fibrillation**: aim for resting ventricular rate below about 110/min before elective surgery; continue rate control drugs; plan anticoagulation interruption; look for underlying mitral disease, thyrotoxicosis, alcohol and hypertension.
- **Bradyarrhythmias**: asymptomatic sinus bradycardia, first-degree AV block, isolated right or left bundle branch block and bifascicular block usually need no pacing; Mobitz II, complete heart block and symptomatic bradycardia need pacing before elective surgery, or temporary pacing for urgent surgery.
- **Ventricular arrhythmias**: frequent ectopics are usually benign but prompt a search for structural disease, ischaemia and electrolyte disturbance; sustained VT is an active condition.
- **Pacemakers and implantable cardioverter–defibrillators**: establish the device type, indication and whether the patient is pacing-dependent; check the last interrogation. Monopolar diathermy can inhibit a pacemaker or trigger an ICD shock. Use bipolar diathermy where possible, place the return electrode so that current does not cross the device, use short bursts, have external pacing and defibrillation available, and arrange for ICD tachytherapy to be suspended (by programming or magnet, per local protocol) and restored afterwards.`,
        },
        {
          title: 'Pulmonary hypertension and congenital disease',
          content: `**Pulmonary hypertension** (from mitral disease, chronic lung disease, sickle cell disease, chronic thromboembolism or left heart failure) carries high perioperative risk from right ventricular failure. Avoid hypoxaemia, hypercapnia, acidosis and hypothermia, which raise pulmonary vascular resistance; maintain systemic pressure to perfuse the right ventricle; and plan surgery in a centre with cardiology and critical care input.

**Adult congenital heart disease**: uncorrected shunts, Eisenmenger syndrome and complex repaired lesions require specialist assessment. In Eisenmenger physiology a fall in systemic vascular resistance increases right-to-left shunting and cyanosis; avoid air in intravenous lines because paradoxical embolism can occur.`,
        },
      ],
    },
    {
      title: 'Perioperative Medication Management',
      content: `Drug decisions around surgery are where good evidence has most clearly overturned old habits. Several widely adopted practices (routine beta blockade started just before surgery, routine aspirin, clonidine) were shown in large trials to be ineffective or harmful, and a series of influential studies (the DECREASE trials) were discredited because of research misconduct. Know the trials and the current consensus.`,
      subsections: [
        {
          title: 'Beta blockers',
          content: `- **Continue** beta blockers in patients already taking them. Abrupt withdrawal causes rebound tachycardia, hypertension and ischaemia.
- **Do not start** a beta blocker on the day of surgery, and do not start high-dose beta blockade shortly before surgery. The **POISE** trial (2008) randomised over 8,000 patients to extended-release metoprolol succinate 100 mg started 2–4 hours before surgery (then 200 mg daily) or placebo. Metoprolol reduced MI but increased total mortality and stroke, largely through hypotension and bradycardia.
- **Routine initiation** of a beta blocker before surgery is not recommended. In patients with a clear long-term indication (for example newly diagnosed ischaemic heart disease or heart failure with reduced ejection fraction), start it well in advance (ideally at least a week, preferably longer) and titrate to heart rate and blood pressure. Both guidelines retain only a weak recommendation (class IIb) that starting a beta blocker well before high-risk surgery may be considered in patients with several clinical risk factors (ESC 2022: two or more risk factors or ASA class 3 or above; ACC/AHA 2014: three or more RCRI factors); it should never be started on the day of surgery.
- Intraoperatively and postoperatively, if the patient is unable to take oral drugs, continue therapy via a nasogastric tube or switch to an intravenous agent, and hold the dose for hypotension or bradycardia rather than stopping it altogether.`,
        },
        {
          title: 'Statins',
          content: `- **Continue** statins perioperatively in patients already taking them; withdrawal is associated with worse outcomes.
- Statins have plaque-stabilising and anti-inflammatory effects. A small randomised trial by Durazzo and colleagues (2004) showed fewer cardiac events with atorvastatin started before vascular surgery, and observational data in noncardiac surgery are supportive.
- Initiating a statin before **vascular surgery** in a statin-naive patient is reasonable and recommended by guidelines, ideally at least two weeks before surgery. In other patients, start a statin if they meet the usual long-term criteria; surgery is an opportunity to correct undertreatment of cardiovascular risk.`,
        },
        {
          title: 'Aspirin',
          content: `The **POISE-2** trial (2014) randomised 10,010 patients to aspirin or placebo before noncardiac surgery. Aspirin did not reduce death or MI and increased major bleeding. Clonidine, tested in the same factorial trial, did not reduce events and increased clinically important hypotension and nonfatal cardiac arrest.

Practical consequences:

- Do not start aspirin for primary prevention before surgery.
- In patients taking aspirin for **secondary prevention** (previous MI, stroke, peripheral disease) and in **all patients with coronary stents**, continue aspirin unless the bleeding risk of the operation is unacceptable. The subgroup of POISE-2 patients with previous PCI appeared to benefit from continuation.
- In patients taking aspirin only for primary prevention, it can be stopped about 7 days before surgery with high bleeding risk.`,
        },
        {
          title: 'Renin–angiotensin system inhibitors',
          content: `ACE inhibitors and angiotensin receptor blockers are associated with hypotension after induction of anaesthesia, which may be refractory to usual vasopressors. Observational data suggested that withholding them for 24 hours before surgery reduced intraoperative hypotension and the composite of death, stroke or MINS. A French randomised trial published in 2024 (Stop-or-Not) found that continuing versus stopping these drugs 48 hours before major surgery did not change the overall rate of postoperative complications, although continuation caused more intraoperative hypotension.

**Guidelines differ**: the ESC 2022 guideline suggests that withholding on the day of surgery should be considered in patients without heart failure, and that continuation may be considered in stable heart failure, while the ACC/AHA 2024 guideline accepts either continuing or briefly withholding in patients taking them for hypertension. A common practical approach is to omit the morning dose before major surgery with expected large fluid shifts or neuraxial blockade, and to restart as soon as the patient is haemodynamically stable and euvolaemic, ideally within 48 hours, because failure to restart is a frequent omission.`,
        },
        {
          title: 'SGLT2 inhibitors and other drugs',
          content: `- **SGLT2 inhibitors** (empagliflozin, dapagliflozin, canagliflozin), now used for diabetes, heart failure and kidney disease, can cause euglycaemic diabetic ketoacidosis around surgery and fasting. Stop them at least 3 days before surgery (4 days for ertugliflozin) and restart when the patient is eating and drinking normally. Check ketones, not only glucose, in an unwell postoperative patient on these drugs.
- **Diuretics**: usually omitted on the morning of surgery and restarted according to fluid balance.
- **Calcium channel blockers, nitrates, digoxin and amiodarone**: generally continued; check potassium with digoxin.
- **Mineralocorticoid receptor antagonists**: omit on the morning of surgery and monitor potassium.`,
        },
        {
          title: 'Oral anticoagulants',
          content: `The decision combines the **thrombotic risk** if anticoagulation is interrupted and the **bleeding risk** of the procedure.

- **Minor procedures with low bleeding risk** (dental extraction, cataract surgery, minor skin surgery) can often be performed without interruption.
- **Warfarin**: stop about 5 days before surgery and check that the INR is 1.5 or below (local targets vary) the day before surgery; vitamin K 1–2 mg orally can be given if the INR remains high. Restart the evening of surgery or the next day if haemostasis is secure.
- **Bridging with heparin**: the **BRIDGE** trial (2015) showed that in patients with atrial fibrillation, bridging with low-molecular-weight heparin did not reduce thromboembolism and doubled major bleeding. Bridging is now reserved for very high thrombotic risk: **mechanical mitral valves**, older-generation mechanical aortic valves, mechanical valves with additional risk factors, and recent (within about 3 months) stroke or venous thromboembolism.
- **Direct oral anticoagulants (DOACs)**: no bridging is needed because of their short half-lives. The PAUSE cohort study (2019), which studied apixaban, rivaroxaban and dabigatran, validated a simple schedule that guidelines also apply to edoxaban: for the factor Xa inhibitors, omit for 1 day before low-to-moderate bleeding risk surgery and 2 days before high bleeding risk surgery; dabigatran needs longer interruption when creatinine clearance is reduced. Resume 24 hours after low-risk and 48–72 hours after high-risk surgery.
- Neuraxial anaesthesia requires adherence to specific drug-free intervals published by regional anaesthesia societies.`,
        },
      ],
    },
    {
      title: 'Intraoperative and Postoperative Strategies',
      content: `Risk assessment is wasted if it does not change what happens in theatre and on the ward. The patient identified as elevated risk needs a plan for anaesthesia, monitoring, haemodynamic targets, analgesia and postoperative surveillance.`,
      subsections: [
        {
          title: 'Anaesthesia and haemodynamic targets',
          content: `- **Choice of anaesthetic**: no technique has been shown to be cardioprotective across the board. Regional anaesthesia is useful for limb surgery and analgesia, but neuraxial block causes vasodilatation that is poorly tolerated in fixed-output states. The skill and vigilance of the anaesthetist matter more than the technique.
- **Avoid hypotension**: intraoperative mean arterial pressure below about 60–65 mmHg, even for short periods, is associated with myocardial injury, acute kidney injury and death. Maintain MAP at or above 65 mmHg in most adults, and nearer the patient's baseline in long-standing hypertension. The POISE-3 trial (main results 2022, blood pressure comparison published 2023) found that a hypotension-avoidance strategy (withholding antihypertensives and targeting intraoperative MAP of at least 80 mmHg) did not reduce major vascular complications compared with a hypertension-avoidance strategy, so individualised targets remain appropriate.
- **Bleeding is a cardiac risk**: major bleeding causes anaemia, hypotension and tachycardia, the classic triggers of type 2 injury. In the same POISE-3 trial, tranexamic acid 1 g intravenously at the start and end of noncardiac surgery reduced composite bleeding outcomes, although noninferiority for cardiovascular events was not formally established, so it is a reasonable option in operations with expected significant blood loss.
- **Avoid tachycardia**: treat pain, hypovolaemia, anaemia and light anaesthesia before reaching for rate-controlling drugs.
- **Fluid therapy**: goal-directed, avoiding both hypovolaemia and overload; heart failure and mitral stenosis patients need especially careful balance.
- **Temperature**: maintain normothermia; hypothermia increases sympathetic activity, shivering, oxygen demand and coagulopathy.
- **Monitoring**: invasive arterial pressure, central venous access and cardiac output monitoring according to the patient and the procedure.`,
        },
        {
          title: 'Anaemia and transfusion',
          content: `Preoperative anaemia should be identified and treated weeks before elective surgery, for example with oral or intravenous iron. Perioperatively, restrictive transfusion thresholds (haemoglobin about 7–8 g/dL) are appropriate for most patients. In patients with acute coronary syndrome or active ischaemia, many clinicians use a higher threshold (around 8–10 g/dL); the MINT trial (2023), in patients with acute MI (not specifically surgical) and haemoglobin below 10 g/dL, did not show a statistically significant difference between liberal and restrictive strategies but trended in favour of liberal transfusion, and guidelines remain cautious. Each unit should be followed by reassessment.`,
        },
        {
          title: 'Postoperative surveillance',
          content: `- **Troponin surveillance** in elevated-risk patients (baseline and then on postoperative days 1 and 2, or daily to day 3) identifies silent MINS. Its value lies in prompting action, not in generating numbers.
- **ECG** after high-risk surgery and whenever there are symptoms, arrhythmia or a troponin rise.
- **Level of care**: high-dependency or intensive care for patients with high predicted risk, poor functional capacity, severe valve disease, heart failure or major surgery.
- **Analgesia**: effective, opioid-sparing analgesia reduces sympathetic drive.
- **Early restart of cardiac drugs** (beta blockers, statins, antiplatelets, anticoagulants, RAS inhibitors when stable) and a medication reconciliation on the discharge summary.`,
        },
        {
          title: 'Managing MINS and perioperative MI',
          content: `When troponin rises after surgery:

1. Assess the patient: symptoms, haemodynamics, ECG, signs of sepsis, bleeding, pulmonary embolism or heart failure.
2. Correct triggers of supply–demand mismatch: hypovolaemia, anaemia, hypoxaemia, tachycardia, hypotension, pain, fever.
3. Distinguish type 1 MI (ST elevation or features of an acute coronary syndrome) from type 2 injury. ST-elevation MI needs urgent cardiology review for reperfusion, which must be weighed against surgical bleeding risk; thrombolysis is usually contraindicated after major surgery.
4. Start or optimise secondary prevention when bleeding risk allows: aspirin, a statin, and other agents as indicated. The MANAGE trial (2018) found that dabigatran 110 mg twice daily reduced major vascular complications in patients with MINS, without a significant increase in major bleeding; this is not yet universal practice and is not widely available locally.
5. Arrange echocardiography and outpatient cardiology follow-up, because MINS identifies patients with substantial long-term cardiovascular risk.`,
        },
        {
          title: 'Postoperative atrial fibrillation and heart failure',
          content: `**New atrial fibrillation**: look for and correct the precipitant (hypokalaemia, hypomagnesaemia, hypoxaemia, sepsis, fluid overload, pain, anastomotic leak). Synchronised DC cardioversion if haemodynamically unstable; otherwise rate control with a beta blocker, calcium channel blocker (if ventricular function is preserved) or amiodarone or digoxin in poor ventricular function. Consider anticoagulation according to CHA2DS2-VASc score and bleeding risk, and follow up, because postoperative AF often recurs.

**Acute heart failure**: sit up, oxygen to target saturation, intravenous furosemide (for example 40 mg, more in those already on diuretics), nitrates if blood pressure allows, and a search for ischaemia, arrhythmia, fluid overload and valve disease.`,
        },
      ],
    },
    {
      title: 'Special Groups',
      content: `The general principles apply to all patients, but some groups need specific attention.`,
      subsections: [
        {
          title: 'The elderly and frail',
          content: `Age is a strong predictor of perioperative MACE, but biological fitness matters more than chronological age. Assess frailty (a simple clinical frailty scale, gait speed, weight loss, dependence), cognition, nutrition and polypharmacy. The elderly hip fracture patient is the classic case: surgery within 36–48 hours improves outcome, so cardiac assessment must be rapid and limited to what changes management. A soft ejection systolic murmur should prompt a quick bedside echo if available, not a week's delay. Shared decision-making, including the option of nonoperative or palliative care, is essential when predicted risk is very high.`,
        },
        {
          title: 'Pregnancy',
          content: `Pregnancy increases blood volume by about 40–50% and cardiac output by 30–50%, with a fall in systemic vascular resistance and a rise in heart rate. Delivery and the immediate postpartum period, when autotransfusion from the contracting uterus occurs, are times of maximal haemodynamic load.

- **Mitral stenosis** is the lesion most likely to decompensate in pregnancy and at caesarean section; tachycardia and fluid overload cause pulmonary oedema. Beta blockers, cautious fluids and anticoagulation where indicated are the mainstays; percutaneous valvotomy during pregnancy is possible in specialist centres.
- **Peripartum cardiomyopathy** presents with heart failure in late pregnancy or the months after delivery and is relatively common in parts of Nigeria; it should be considered in any breathless woman around delivery.
- The modified WHO classification of maternal cardiovascular risk (from the ESC pregnancy guidelines) helps decide where and by whom delivery should be managed.
- Nonobstetric surgery during pregnancy is ideally done in the second trimester, with left uterine displacement after about 20 weeks to prevent aortocaval compression.`,
        },
        {
          title: 'Children',
          content: `Ischaemic heart disease is rare in children, so the RCRI and adult algorithms do not apply. The main cardiac concerns are **congenital heart disease** (left-to-right shunts with pulmonary hypertension, cyanotic lesions, single-ventricle physiology, repaired lesions with residual defects), **rheumatic heart disease** in older children, and **cardiomyopathies**.

- A new murmur in a child, especially with failure to thrive, cyanosis, breathlessness or recurrent chest infections, needs echocardiography before elective surgery.
- Children with significant or complex congenital heart disease should have surgery in, or after discussion with, a centre with paediatric cardiology and cardiac anaesthesia.
- Endocarditis prophylaxis for dental procedures is recommended only for the highest-risk groups (prosthetic valves or material, previous endocarditis, unrepaired cyanotic disease, and within six months of repair with prosthetic material); in the UK, NICE does not recommend routine prophylaxis, illustrating that guidelines differ.`,
        },
        {
          title: 'Diabetes, renal disease and sickle cell disease',
          content: `- **Diabetes**: frequently associated with silent ischaemia and autonomic neuropathy causing perioperative hypotension; diabetic foot sepsis often needs urgent amputation, when control of sepsis takes priority over cardiac testing.
- **Chronic kidney disease**: an RCRI factor; associated with LVH, coronary calcification, hyperkalaemia and fluid intolerance. Dialysis is timed for the day before surgery.
- **Sickle cell disease**: pulmonary hypertension, cardiomyopathy and chronic anaemia increase risk; perioperative care focuses on avoiding hypoxaemia, dehydration, hypothermia and acidosis, with haematology input on preoperative transfusion.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-Limited Settings',
      content: `Many Nigerian hospitals lack routine access to high-sensitivity troponin, natriuretic peptides, stress imaging, CT coronary angiography and on-site cardiology, and patients often pay out of pocket for every test. This does not lower the standard of assessment; it raises the importance of clinical skill and focused, purposeful testing.`,
      subsections: [
        {
          title: 'A practical pathway',
          content: `1. In the surgical outpatient clinic, record urgency, symptoms, cardiovascular history, drug history, functional capacity using specific questions, blood pressure, pulse and a careful cardiac examination.
2. Calculate the RCRI and classify the operation by surgical risk; write both in the notes.
3. Request an ECG for patients with cardiovascular disease, symptoms or risk factors having intermediate or high-risk surgery.
4. Request an echocardiogram for an unexplained murmur, breathlessness, suspected heart failure, known valve disease without recent assessment, or atrial fibrillation.
5. Refer early to the pre-anaesthetic clinic and, where indicated, to cardiology, so that assessment does not delay surgery on the day.
6. Optimise blood pressure, heart failure, anaemia, diabetes and rate control in the weeks before elective surgery.
7. For high-risk patients, book a high-dependency or ICU bed in advance, and plan postoperative ECGs and troponin where available.`,
        },
        {
          title: 'Making the most of limited resources',
          content: `- **History and examination** detect most active cardiac conditions.
- **The ECG** is cheap and available and provides a baseline.
- **Echocardiography** is increasingly available in teaching hospitals, and focused point-of-care cardiac ultrasound skills among anaesthetists and physicians can fill gaps.
- **A stair-climb or a walk around the hospital compound** with the doctor is a practical functional test.
- **Clinical surveillance**: frequent vital signs, an early warning score and a low threshold for an ECG detect many postoperative cardiac events even without troponin.
- **Do not order tests the patient cannot afford** if the result would not change the plan; cost to the family is a real harm.
- **Medication continuity**: patients may stop antihypertensives or antiplatelets because of cost or advice from others; check adherence and give clear written instructions on which drugs to take or withhold before surgery.`,
        },
        {
          title: 'Communication, consent and teamwork',
          content: `The patient and family should understand the estimated cardiac risk, what has been done to reduce it, and the alternatives. Documentation should record the RCRI, functional capacity, investigation results, drug instructions and the agreed plan. Perioperative cardiac care is a team activity involving surgeon, anaesthetist, physician or cardiologist, nurses and the patient; disagreements about readiness for surgery are best settled before the day of operation, not in the anaesthetic room.`,
        },
      ],
    },
    {
      title: 'Prognosis and Long-Term Implications',
      content: `Perioperative cardiac complications have consequences beyond the hospital stay. Patients who sustain MINS or perioperative MI have higher mortality in the following year than those who do not, and many have previously unrecognised coronary disease. New postoperative atrial fibrillation predicts later recurrence and stroke. A preoperative assessment that finds uncontrolled hypertension, undiagnosed diabetes, valve disease or heart failure has value even if surgery proceeds uneventfully, because it is an opportunity to start long-term treatment.

The surgical encounter should therefore end with a discharge summary that lists cardiac findings and events, changes to medication, and a clear plan for follow-up with a physician or cardiologist. In the Nigerian context, where many adults see a doctor only when they need surgery, the preoperative clinic may be the first and only chance to identify and treat cardiovascular disease.`,
    },
  ],

  keyPoints: [
    `Most perioperative cardiac events occur in the first 72 hours and are silent; MINS is common, often asymptomatic and independently associated with 30-day mortality.`,
    `Perioperative MI is frequently a type 2 event from supply–demand imbalance; avoiding tachycardia, hypotension, anaemia and hypoxaemia is central to prevention.`,
    `The assessment sequence is urgency, active cardiac conditions, combined clinical and surgical risk, functional capacity, biomarkers, and testing only if it will change management.`,
    `The RCRI has six one-point factors: high-risk surgery, ischaemic heart disease, heart failure, cerebrovascular disease, insulin-treated diabetes and creatinine above 2.0 mg/dL.`,
    `Surgical risk is low (below 1%), intermediate (1–5%) or high (above 5%) for 30-day cardiovascular death or MI; emergency surgery multiplies risk.`,
    `Functional capacity of 4 METs or more (two flights of stairs) generally allows surgery without further testing; specific questions or the DASI are better than a subjective impression.`,
    `Prophylactic coronary revascularisation before noncardiac surgery does not improve outcomes (CARP); revascularise only when it would be indicated anyway.`,
    `Elective surgery should be deferred for about 60 days after MI, ideally 6 months after a DES for stable disease and 12 months after a stent for ACS; aspirin is continued in stented patients.`,
    `Symptomatic severe aortic stenosis and significant mitral stenosis are the valve lesions most likely to cause perioperative catastrophe; both need echocardiography and often intervention first.`,
    `Continue established beta blockers and statins; do not start beta blockers on the day of surgery (POISE); do not start aspirin for primary prevention (POISE-2).`,
    `Most patients with atrial fibrillation on warfarin do not need bridging (BRIDGE); DOACs are interrupted for 1–2 days according to bleeding risk without bridging (PAUSE).`,
    `Blood pressure below 180/110 mmHg is not a reason to cancel surgery; never lower blood pressure acutely with sublingual nifedipine.`,
  ],

  examTips: [
    `Learn the six RCRI factors and the creatinine threshold by heart, with both the original risk figures and the higher updated Canadian estimates; examiners like to ask which composite outcome each figure predicts.`,
    `In a long case or viva, present cardiac risk in the guideline order: urgency, active conditions, RCRI plus surgical risk, functional capacity in METs, then whether any test would change management.`,
    `Be ready to name and summarise the landmark trials: POISE (metoprolol, fewer MIs but more deaths and strokes), POISE-2 (aspirin and clonidine, no benefit), CARP (no benefit from prophylactic revascularisation), BRIDGE (no bridging in AF), VISION (MINS common and lethal) and MANAGE (dabigatran after MINS).`,
    `Know the echocardiographic criteria for severe aortic stenosis (velocity 4 m/s or more, mean gradient 40 mmHg or more, area below 1.0 square cm) and the anaesthetic principles for fixed-output states.`,
    `For stent questions, state stent type, indication and date, the minimum deferral interval, continuation of aspirin, the cardiologist's involvement and the P2Y12 inhibitor stopping intervals.`,
    `When asked about a resource-limited setting, emphasise history, examination, ECG, focused echocardiography and clinical surveillance, and show that you will not order tests whose results will not alter management.`,
  ],

  clinicalPearls: [
    `Waiting for chest pain is not a strategy: unexplained tachycardia, hypotension, breathlessness or confusion on the second postoperative day needs an ECG and, if available, a troponin.`,
    `A diastolic murmur is never innocent; in a young Nigerian adult with atrial fibrillation, think of rheumatic mitral stenosis before any anaesthetic is given.`,
    `"Cannot exercise" is not the same as "poor functional capacity"; the amputee or arthritic patient has unknown capacity and is assessed accordingly.`,
    `The preoperative ECG is most valuable as a baseline; a postoperative T-wave change cannot be interpreted without it.`,
    `In severe aortic stenosis, treat hypotension early with a vasoconstrictor; waiting for it to resolve can lead to an ischaemic spiral and arrest.`,
    `Tachycardia after surgery is usually a symptom (pain, bleeding, hypovolaemia, sepsis, AF); treat the cause before slowing the rate with drugs.`,
    `Restarting is as important as stopping: write the day and time to restart anticoagulants, antiplatelets and RAS inhibitors on the operation note.`,
    `Hip fracture surgery should not wait a week for cardiac tests that will not change management; a quick bedside echo for a murmur is the exception, not a formal cardiology work-up.`,
  ],

  commonMistakes: [
    `Ordering a routine ECG, echocardiogram and chest X-ray for every patient over a certain age having low-risk surgery, which delays surgery and costs families money without improving outcomes.`,
    `Starting a beta blocker on the morning of surgery to "protect the heart", which the POISE trial showed increases stroke and death.`,
    `Stopping aspirin and clopidogrel in a patient with a recent coronary stent without consulting the cardiologist, risking stent thrombosis.`,
    `Bridging every patient on warfarin with enoxaparin, which increases bleeding without reducing thromboembolism in most patients with atrial fibrillation.`,
    `Cancelling surgery for mild or moderate hypertension, or lowering a very high blood pressure acutely on the day of surgery with sublingual nifedipine.`,
    `Giving a single-shot spinal anaesthetic or a large fluid bolus to a patient with undiagnosed severe aortic or mitral stenosis because no one listened to the heart.`,
    `Forgetting to stop SGLT2 inhibitors three days before surgery and missing euglycaemic ketoacidosis because the glucose was normal.`,
    `Referring for preoperative coronary angiography and stenting when revascularisation would not otherwise be indicated, delaying surgery and committing the patient to DAPT.`,
  ],

  references: [
    `Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery. Eur Heart J. 2022;43(39):3826–3924.`,
    `Fleisher LA, Fleischmann KE, Auerbach AD, et al. 2014 ACC/AHA guideline on perioperative cardiovascular evaluation and management of patients undergoing noncardiac surgery. J Am Coll Cardiol. 2014;64(22):e77–e137.`,
    `Thompson A, Fleischmann KE, Smilowitz NR, et al. 2024 AHA/ACC/ACS/ASNC/HRS/SCA/SCCT/SCMR/SVM guideline for perioperative cardiovascular management for noncardiac surgery. Circulation. 2024.`,
    `Duceppe E, Parlow J, MacDonald P, et al. Canadian Cardiovascular Society guidelines on perioperative cardiac risk assessment and management for patients who undergo noncardiac surgery. Can J Cardiol. 2017;33(1):17–32.`,
    `Lee TH, Marcantonio ER, Mangione CM, et al. Derivation and prospective validation of a simple index for prediction of cardiac risk of major noncardiac surgery. Circulation. 1999;100(10):1043–9.`,
    `POISE Study Group. Effects of extended-release metoprolol succinate in patients undergoing non-cardiac surgery (POISE trial): a randomised controlled trial. Lancet. 2008;371(9627):1839–47.`,
    `Devereaux PJ, Mrkobrada M, Sessler DI, et al. Aspirin in patients undergoing noncardiac surgery. N Engl J Med. 2014;370(16):1494–503.`,
    `McFalls EO, Ward HB, Moritz TE, et al. Coronary-artery revascularization before elective major vascular surgery. N Engl J Med. 2004;351(27):2795–804.`,
    `Writing Committee for the VISION Study Investigators. Association of postoperative high-sensitivity troponin levels with myocardial injury and 30-day mortality among patients undergoing noncardiac surgery. JAMA. 2017;317(16):1642–51.`,
    `Wijeysundera DN, Pearse RM, Shulman MA, et al. Assessment of functional capacity before major non-cardiac surgery: an international, prospective cohort study (METS). Lancet. 2018;391(10140):2631–40.`,
    `Douketis JD, Spyropoulos AC, Kaatz S, et al. Perioperative bridging anticoagulation in patients with atrial fibrillation (BRIDGE). N Engl J Med. 2015;373(9):823–33.`,
    `Douketis JD, Spyropoulos AC, Duncan J, et al. Perioperative management of patients with atrial fibrillation receiving a direct oral anticoagulant (PAUSE). JAMA Intern Med. 2019;179(11):1469–78.`,
    `Devereaux PJ, Duceppe E, Guyatt G, et al. Dabigatran in patients with myocardial injury after non-cardiac surgery (MANAGE). Lancet. 2018;391(10137):2325–34.`,
    `Biccard BM, Madiba TE, Kluyts HL, et al. Perioperative patient outcomes in the African Surgical Outcomes Study: a 7-day prospective observational cohort study. Lancet. 2018;391(10130):1589–98.`,
    `Damasceno A, Mayosi BM, Sani M, et al. The causes, treatment, and outcome of acute heart failure in 1006 Africans from 9 countries (THESUS-HF). Arch Intern Med. 2012;172(18):1386–94.`,
    `Legrand M, Futier E, Leone M, et al. Continuation vs discontinuation of renin-angiotensin system inhibitors before major noncardiac surgery: the Stop-or-Not randomized clinical trial. JAMA. 2024.`,
    `Devereaux PJ, Marcucci M, Painter TW, et al. Tranexamic acid in patients undergoing noncardiac surgery (POISE-3). N Engl J Med. 2022;386(21):1986–97.`,
    `Carson JL, Brooks MM, Hébert PC, et al. Restrictive or liberal transfusion strategy in myocardial infarction and anemia (MINT). N Engl J Med. 2023;389(26):2446–56.`,
    `Jørgensen ME, Torp-Pedersen C, Gislason GH, et al. Time elapsed after ischemic stroke and risk of adverse cardiovascular events and mortality following elective noncardiac surgery. JAMA. 2014;312(3):269–77.`,
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on preoperative preparation.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 68-year-old man is scheduled for elective open repair of an incisional hernia that enters the peritoneal cavity. He had an MI four years ago, takes insulin for diabetes, and his creatinine is 1.4 mg/dL. He has no heart failure and no history of stroke. What is his Revised Cardiac Risk Index score?`,
      options: [
        `1`,
        `3`,
        `2`,
        `4`,
        `5`,
      ],
      correctAnswer: 1,
      explanation: `He scores one point each for intraperitoneal surgery (high-risk surgery in RCRI terms), ischaemic heart disease (previous MI) and insulin-treated diabetes, giving 3. His creatinine of 1.4 mg/dL is below the 2.0 mg/dL threshold and scores nothing; he has no heart failure or cerebrovascular disease. A score of 2 would miss the surgical factor, which candidates often forget counts in the RCRI. Scores of 4 or 5 wrongly include renal impairment or age, which is not an RCRI factor.`,
    },
    {
      id: 'q2',
      question: `A 55-year-old woman scheduled for elective laparoscopic cholecystectomy has well-controlled hypertension and no other illness. She walks briskly to the market daily and climbs three flights of stairs at work without stopping. Her ECG shows mild left ventricular hypertrophy. What is the most appropriate next step?`,
      options: [
        `Dobutamine stress echocardiography`,
        `Transthoracic echocardiography to assess ventricular function`,
        `CT coronary angiography`,
        `Proceed with surgery without further cardiac testing`,
        `Refer for cardiology review before listing`,
      ],
      correctAnswer: 3,
      explanation: `She has no active cardiac condition, an RCRI of 0 and excellent functional capacity well above 4 METs. Further testing would not change management, so she should proceed. Stress echocardiography and CT coronary angiography are for elevated-risk patients with poor or unknown capacity, and only if results would alter the plan. Echocardiography is not indicated merely for mild LVH without symptoms or murmurs. A cardiology referral adds delay and cost without benefit.`,
    },
    {
      id: 'q3',
      question: `A 72-year-old man is listed for elective right hemicolectomy for colon cancer. He had a drug-eluting stent inserted 6 weeks ago for an acute coronary syndrome and takes aspirin and ticagrelor. Which is the most appropriate plan?`,
      options: [
        `Discuss with his cardiologist and defer surgery as long as the cancer allows, continuing both antiplatelet drugs meanwhile`,
        `Stop both antiplatelet drugs 7 days before surgery and proceed next week`,
        `Switch ticagrelor to enoxaparin bridging and operate in 5 days`,
        `Proceed tomorrow without stopping any drugs because cancer surgery is urgent`,
        `Stop aspirin and continue ticagrelor through surgery`,
      ],
      correctAnswer: 0,
      explanation: `Surgery six weeks after a DES for ACS carries a high risk of stent thrombosis and MACE. Colon cancer surgery is time-sensitive, not an emergency, so a short delay, planned jointly with the cardiologist while continuing DAPT, is best; aspirin will be continued perioperatively and the timing of stopping ticagrelor agreed. Stopping both drugs risks stent thrombosis. Heparin does not protect stents. Stopping aspirin while keeping ticagrelor is the reverse of usual practice.`,
    },
    {
      id: 'q4',
      question: `A 70-year-old woman with a fractured neck of femur is assessed for surgery. She is breathless on mild exertion, had an episode of syncope last month, and has a harsh ejection systolic murmur radiating to the neck with a soft second heart sound. What is the most appropriate next step?`,
      options: [
        `Proceed with a single-shot spinal anaesthetic today`,
        `Defer surgery for formal coronary angiography`,
        `Obtain an urgent echocardiogram, ideally within hours, before anaesthesia`,
        `Start a beta blocker and operate the next morning`,
        `Manage the fracture non-operatively because of the murmur`,
      ],
      correctAnswer: 2,
      explanation: `The findings suggest severe symptomatic aortic stenosis. Hip fracture surgery should not be delayed long, but a rapid echocardiogram (formal or focused point-of-care) will guide anaesthetic technique, monitoring and haemodynamic targets. A single-shot spinal causes abrupt vasodilatation, dangerous in fixed-output states. Coronary angiography is not indicated and would cause harmful delay. Starting a beta blocker just before surgery is not recommended. Non-operative management condemns her to immobility and is not justified by the murmur alone.`,
    },
    {
      id: 'q5',
      question: `In the POISE trial, extended-release metoprolol succinate started 2–4 hours before noncardiac surgery was compared with placebo. Which result best summarises the findings?`,
      options: [
        `No effect on MI or death`,
        `Reduced MI and reduced total mortality`,
        `Increased MI but reduced stroke`,
        `Reduced stroke and death but more bleeding`,
        `Reduced MI but increased total mortality and stroke`,
      ],
      correctAnswer: 4,
      explanation: `POISE showed that high-dose metoprolol started immediately before surgery reduced myocardial infarction but increased total mortality and stroke, largely through hypotension and bradycardia. This led guidelines to advise against starting beta blockers on the day of surgery, while continuing them in patients already taking them. The options suggesting no effect or reduced mortality misstate the trial. Bleeding was the key harm of aspirin in POISE-2, not of metoprolol in POISE.`,
    },
    {
      id: 'q6',
      question: `A 63-year-old man with atrial fibrillation (CHA2DS2-VASc score 3) on warfarin is listed for elective inguinal hernia repair. He has no mechanical valve and no stroke in the past year. What is the most appropriate anticoagulation plan?`,
      options: [
        `Stop warfarin 5 days before surgery without heparin bridging, check INR the day before, and restart after surgery`,
        `Stop warfarin 5 days before and bridge with therapeutic enoxaparin`,
        `Continue warfarin and operate with INR around 3`,
        `Stop warfarin 1 day before surgery`,
        `Switch permanently to aspirin`,
      ],
      correctAnswer: 0,
      explanation: `The BRIDGE trial showed that in atrial fibrillation without a mechanical valve or recent thromboembolism, bridging with low-molecular-weight heparin did not reduce thromboembolism and roughly doubled major bleeding. Warfarin is stopped about five days before, the INR checked, and warfarin restarted once haemostasis is secure. Operating on full anticoagulation increases bleeding in groin surgery. One day is too short for the INR to fall. Aspirin is not an adequate substitute for stroke prevention in AF.`,
    },
    {
      id: 'q7',
      question: `A 59-year-old man with type 2 diabetes is on metformin, insulin glargine and dapagliflozin. He is listed for an elective anterior resection. What is the correct advice about dapagliflozin?`,
      options: [
        `Continue it throughout because it protects the kidneys`,
        `Omit only the morning dose on the day of surgery`,
        `Stop it at least 3 days before surgery and restart when eating and drinking normally`,
        `Replace it with a sulfonylurea for one week after surgery`,
        `Stop it 4 weeks before surgery`,
      ],
      correctAnswer: 2,
      explanation: `SGLT2 inhibitors can cause euglycaemic diabetic ketoacidosis with fasting and surgical stress. Guidelines advise stopping dapagliflozin, empagliflozin and canagliflozin at least three days before surgery (four days for ertugliflozin) and restarting once the patient is eating and drinking normally. Omitting only the morning dose leaves an active drug. Continuing for renal protection ignores the risk. Four weeks is unnecessarily long, and switching to a sulfonylurea while fasting risks hypoglycaemia.`,
    },
    {
      id: 'q8',
      question: `On the second day after an open aortic aneurysm repair, a 74-year-old man is comfortable but tachycardic at 112/min. Routine high-sensitivity troponin has risen well above the 99th percentile from a normal baseline. His ECG shows sinus tachycardia with 1 mm ST depression in V4–V6. Haemoglobin is 7.4 g/dL. What is the most important immediate step?`,
      options: [
        `Give intravenous thrombolysis`,
        `Arrange urgent coronary angiography with a view to PCI`,
        `Start intravenous heparin infusion at therapeutic dose`,
        `Reassure, as the patient has no chest pain`,
        `Correct the anaemia and the cause of tachycardia while assessing for bleeding`,
      ],
      correctAnswer: 4,
      explanation: `This is likely a type 2 myocardial injury from supply–demand mismatch caused by anaemia and tachycardia, probably from bleeding. Treating the trigger (transfusion, finding the bleeding source, restoring volume) is the priority. Thrombolysis and full heparinisation are dangerous after major vascular surgery and target type 1 MI. Angiography is reserved for features of an acute coronary syndrome or ST elevation. Absence of chest pain does not exclude MINS, which carries significant mortality.`,
    },
    {
      id: 'q9',
      question: `A 26-year-old woman in her third trimester is breathless when lying flat and has a heart rate of 120/min in atrial fibrillation. There is a loud first heart sound, an opening snap and a mid-diastolic rumble at the apex. An emergency caesarean section is planned for fetal distress. Which haemodynamic principle is most important?`,
      options: [
        `Give a rapid 2 litre crystalloid preload before spinal anaesthesia`,
        `Control the ventricular rate and avoid fluid overload`,
        `Allow tachycardia to maintain cardiac output`,
        `Avoid all vasoconstrictors`,
        `Use high-dose oxytocin bolus to reduce bleeding`,
      ],
      correctAnswer: 1,
      explanation: `The findings indicate significant rheumatic mitral stenosis. Tachycardia shortens diastolic filling across the stenotic valve, raising left atrial pressure and causing pulmonary oedema, and fluid overload worsens this, especially with postpartum autotransfusion. Rate control and careful fluid balance are therefore central. A large preload or permitted tachycardia would precipitate pulmonary oedema. Vasoconstrictors such as phenylephrine are useful to maintain pressure. Rapid oxytocin boluses cause hypotension and tachycardia and should be given slowly.`,
    },
    {
      id: 'q10',
      question: `A 66-year-old man scheduled for elective femoral–popliteal bypass has an RCRI of 2 and cannot walk 50 metres because of claudication. Dobutamine stress echocardiography shows moderate inducible ischaemia in one territory, with no left main disease. Based on the CARP trial, what is the most appropriate strategy?`,
      options: [
        `Perform coronary stenting first, then bypass after 6 months of dual antiplatelet therapy`,
        `Perform coronary artery bypass grafting before the vascular operation`,
        `Cancel vascular surgery permanently`,
        `Optimise medical therapy and proceed with the vascular operation`,
        `Proceed under general anaesthesia after stopping his statin`,
      ],
      correctAnswer: 3,
      explanation: `CARP showed that prophylactic coronary revascularisation in stable coronary disease before major vascular surgery did not reduce MI or long-term mortality and delayed the vascular procedure. Revascularisation is reserved for indications independent of surgery, such as left main disease or unstable symptoms. Stenting would commit him to DAPT and delay limb surgery. Permanent cancellation is unjustified. Statins should be continued or started before vascular surgery, not stopped.`,
    },
    {
      id: 'q11',
      question: `A 60-year-old man attends the preoperative clinic for an elective thyroidectomy. His blood pressure, correctly measured on two occasions, is 166/98 mmHg. He has no target organ damage and no symptoms. What is the most appropriate management?`,
      options: [
        `Cancel surgery until blood pressure is below 140/90 mmHg`,
        `Give sublingual nifedipine on the morning of surgery`,
        `Proceed with surgery and arrange long-term blood pressure treatment through his physician`,
        `Admit for intravenous labetalol infusion`,
        `Defer surgery for 24-hour ambulatory monitoring and echocardiography`,
      ],
      correctAnswer: 2,
      explanation: `Blood pressure below 180/110 mmHg is not an independent predictor of perioperative MACE, and guidance supports proceeding with elective surgery while arranging long-term management. Cancelling to reach 140/90 mmHg causes unnecessary delay. Sublingual nifedipine produces unpredictable falls in pressure and has caused strokes and should never be used. An intravenous infusion is unnecessary for asymptomatic moderate hypertension. Ambulatory monitoring and echo would not change the perioperative plan.`,
    },
    {
      id: 'q12',
      question: `A 64-year-old woman is listed for elective total knee replacement. She has severe osteoarthritis and cannot climb stairs. She has hypertension and insulin-treated diabetes and had a TIA two years ago. She denies chest pain or breathlessness. Which statement about her functional capacity is most accurate?`,
      options: [
        `Her functional capacity is unknown, so further risk stratification such as a DASI, natriuretic peptide or pharmacological stress test may be considered`,
        `Her functional capacity is poor and she must have coronary angiography`,
        `Her functional capacity is adequate because she has no chest pain`,
        `Functional capacity is irrelevant because knee replacement is low-risk surgery`,
        `She should have an exercise treadmill test`,
      ],
      correctAnswer: 0,
      explanation: `Inability to exercise because of arthritis means functional capacity is unknown, not necessarily poor. With an elevated RCRI-type profile and intermediate-risk orthopaedic surgery, further stratification may help if it would change management: DASI questions about non-walking activities, BNP or NT-proBNP, or pharmacological stress imaging. Angiography is not a screening test. Lack of symptoms in a sedentary patient is not reassuring. Major joint replacement is generally regarded as intermediate risk, not low. Treadmill testing is impractical with severe arthritis.`,
    },
    {
      id: 'q13',
      question: `A 70-year-old man with a dual-chamber pacemaker for complete heart block needs a laparotomy. He is pacing-dependent. Which intraoperative measure is most important to reduce device-related risk?`,
      options: [
        `Use monopolar diathermy with the return pad on the left shoulder`,
        `Remove the pacemaker generator before surgery`,
        `Avoid all diathermy and tie every vessel`,
        `Prefer bipolar diathermy and have the device reprogrammed to an asynchronous mode`,
        `Place a magnet over the device and leave it for the entire postoperative stay`,
      ],
      correctAnswer: 3,
      explanation: `In a pacing-dependent patient, monopolar diathermy can inhibit the pacemaker and cause asystole. Bipolar diathermy, short bursts, positioning the return electrode so current does not cross the device, and reprogramming to an asynchronous mode (per cardiology or device team advice) reduce risk, with external pacing available. Placing the return pad near the device increases interference. Removing the generator is unnecessary and dangerous. Avoiding all diathermy is impractical. A magnet left indefinitely is not appropriate postoperative management.`,
    },
    {
      id: 'q14',
      question: `A 77-year-old woman is having an elective open hysterectomy for a large fibroid. Her preoperative NT-proBNP is 850 pg/mL. She has no symptoms of heart failure and her ECG is normal. How should this result most appropriately change her management?`,
      options: [
        `Cancel surgery permanently because of heart failure`,
        `Plan postoperative troponin surveillance and closer monitoring, with echocardiography if clinically indicated`,
        `Start furosemide 80 mg daily for a week before surgery`,
        `Ignore the result because she has no symptoms`,
        `Proceed to coronary angiography`,
      ],
      correctAnswer: 1,
      explanation: `NT-proBNP above 300 pg/mL indicates elevated risk of postoperative cardiac events. The appropriate response is to plan postoperative troponin surveillance, closer monitoring and, where an unexplained high value raises concern about structural disease, echocardiography. It does not mandate cancellation. Starting diuretics without evidence of fluid overload risks hypovolaemia and renal injury. Ignoring the result discards prognostic information. Coronary angiography is not indicated by a natriuretic peptide alone.`,
    },
    {
      id: 'q15',
      question: `A 58-year-old man had an uncomplicated ST-elevation MI treated with primary PCI 3 weeks ago. He now requests elective repair of a symptomatic but reducible umbilical hernia. What is the best advice?`,
      options: [
        `Proceed this week as the MI was treated`,
        `Proceed if a stress echocardiogram is negative`,
        `Proceed after stopping all antiplatelet drugs`,
        `Proceed under local anaesthesia without informing the cardiologist`,
        `Defer the repair, ideally for about 12 months, unless the hernia becomes complicated`,
      ],
      correctAnswer: 4,
      explanation: `Elective surgery should be deferred at least 60 days after MI, and after stenting for an acute coronary syndrome ideally 12 months, during dual antiplatelet therapy. A reducible hernia can safely wait unless it obstructs or strangulates. Proceeding this week exposes him to high cardiac risk. A negative stress test does not remove stent-related risk. Stopping antiplatelets risks stent thrombosis. Local anaesthesia reduces but does not remove risk, and the cardiologist should always be informed.`,
    },
    {
      id: 'q16',
      question: `A 71-year-old woman with a mechanical mitral valve on warfarin needs elective cholecystectomy. Which anticoagulation strategy is most appropriate?`,
      options: [
        `Stop warfarin 5 days before without any bridging`,
        `Continue warfarin and operate at therapeutic INR`,
        `Switch to a direct oral anticoagulant for the perioperative period`,
        `Stop warfarin about 5 days before and bridge with therapeutic heparin, restarting warfarin and heparin after surgery when haemostasis allows`,
        `Give aspirin alone for the perioperative period`,
      ],
      correctAnswer: 3,
      explanation: `A mechanical mitral valve carries a very high thrombotic risk, so bridging with therapeutic heparin (unfractionated or low-molecular-weight) is recommended when warfarin is interrupted. Stopping without bridging is appropriate in most AF patients, not mechanical mitral valves. Operating at therapeutic INR causes excessive bleeding in abdominal surgery. DOACs are contraindicated with mechanical valves. Aspirin alone does not prevent valve thrombosis.`,
    },
    {
      id: 'q17',
      question: `On the third day after a Whipple procedure, a 65-year-old man develops new atrial fibrillation at 145/min. Blood pressure is 118/72 mmHg, he is alert, and there is no chest pain. Serum potassium is 3.1 mmol/L. What is the most appropriate first step?`,
      options: [
        `Immediate synchronised DC cardioversion`,
        `Correct potassium and magnesium, look for sepsis or an anastomotic leak, and start rate control`,
        `Start therapeutic anticoagulation immediately and observe`,
        `Give intravenous adenosine`,
        `No action as postoperative AF is benign`,
      ],
      correctAnswer: 1,
      explanation: `He is haemodynamically stable, so DC cardioversion is not first-line. Postoperative AF is often triggered by hypokalaemia, hypomagnesaemia, hypoxaemia, fluid shifts, pain or sepsis, and after a Whipple procedure an anastomotic leak must be considered. Correcting electrolytes, searching for the cause and controlling rate are appropriate. Immediate full anticoagulation after major pancreatic surgery risks bleeding and is decided later. Adenosine does not treat AF. Postoperative AF is not benign and is associated with stroke and mortality.`,
    },
    {
      id: 'q18',
      question: `A 52-year-old man with hypertension, on lisinopril, amlodipine and atorvastatin, is scheduled for elective laparoscopic colectomy. He has no heart failure. Which medication plan for the day of surgery is most consistent with current guidance?`,
      options: [
        `Omit all three drugs on the day of surgery`,
        `Stop atorvastatin 7 days before surgery`,
        `Double the lisinopril dose to prevent intraoperative hypertension`,
        `Stop amlodipine and lisinopril one week before surgery`,
        `Continue atorvastatin and amlodipine; consider omitting the morning lisinopril dose and restart it when stable`,
      ],
      correctAnswer: 4,
      explanation: `Statins and calcium channel blockers are continued. ACE inhibitors are associated with post-induction hypotension; guidelines differ, but a common approach is to consider omitting the morning dose before major surgery and restart when haemodynamically stable. Stopping statins is associated with worse outcomes. Stopping antihypertensives a week before causes uncontrolled hypertension. Doubling the ACE inhibitor dose increases the risk of refractory hypotension under anaesthesia.`,
    },
    {
      id: 'q19',
      question: `A 45-year-old man with a 20-year history of poorly controlled hypertension is listed for elective thyroidectomy. He has paroxysmal nocturnal dyspnoea, bibasal crackles, raised JVP and a third heart sound. What is the most appropriate action?`,
      options: [
        `Postpone surgery, treat decompensated heart failure and obtain an echocardiogram`,
        `Proceed with surgery under general anaesthesia with invasive monitoring`,
        `Proceed under regional anaesthesia`,
        `Give a single dose of furosemide before induction and proceed`,
        `Order a CT coronary angiogram and proceed if normal`,
      ],
      correctAnswer: 0,
      explanation: `These signs indicate decompensated heart failure, an active cardiac condition. Elective surgery must be postponed while the patient is treated to euvolaemia and investigated with echocardiography, likely showing hypertensive heart disease. Proceeding, even with invasive monitoring or regional anaesthesia, exposes him to a high risk of pulmonary oedema and death. A single dose of diuretic does not optimise him. Normal coronary imaging would not address the heart failure.`,
    },
    {
      id: 'q20',
      question: `A 69-year-old woman takes aspirin 75 mg daily for primary prevention; she has no coronary, cerebrovascular or peripheral arterial disease and no stent. She is having an elective major spinal decompression with high bleeding risk. What is the most appropriate advice?`,
      options: [
        `Continue aspirin because it prevents perioperative MI`,
        `Switch to clopidogrel`,
        `Stop aspirin about 7 days before surgery`,
        `Double the dose of aspirin for 3 days`,
        `Start enoxaparin bridging`,
      ],
      correctAnswer: 2,
      explanation: `POISE-2 showed aspirin does not reduce death or MI after noncardiac surgery and increases major bleeding. In a primary prevention patient with no stent or established vascular disease, aspirin can be stopped about seven days before high bleeding-risk surgery such as spinal surgery, where haematoma may cause neurological damage. Continuing it offers no proven cardiac benefit. Clopidogrel and enoxaparin bridging add bleeding risk without indication. Doubling the dose has no rationale.`,
    },
    {
      id: 'q21',
      question: `Which patient is most likely to benefit from preoperative stress imaging, assuming the result will change management?`,
      options: [
        `A 40-year-old woman with no risk factors having a breast lumpectomy`,
        `A 68-year-old man who jogs 5 km daily having elective hemicolectomy`,
        `A 55-year-old woman with controlled hypertension having cataract surgery`,
        `A 30-year-old man with a perforated duodenal ulcer and peritonitis`,
        `A 72-year-old man with RCRI 3 who is bedbound after a stroke, listed for elective aortic surgery`,
      ],
      correctAnswer: 4,
      explanation: `Stress imaging is considered when estimated risk is elevated and functional capacity is poor or unknown, before high-risk surgery, and only if the result would alter management. The bedbound man with RCRI 3 listed for aortic surgery fits all these criteria. Low-risk procedures such as lumpectomy and cataract surgery do not need it. The jogger has excellent functional capacity. The patient with peritonitis needs emergency surgery, which should not be delayed for testing.`,
    },
    {
      id: 'q22',
      question: `A 4-year-old child is listed for elective inguinal herniotomy. During pre-anaesthetic assessment a loud pansystolic murmur at the left sternal edge is heard. The child is small for age and has had three chest infections this year. What is the most appropriate next step?`,
      options: [
        `Proceed, as murmurs in children are usually innocent`,
        `Calculate the RCRI before deciding`,
        `Defer surgery and arrange an echocardiogram and paediatric cardiology review`,
        `Give antibiotic prophylaxis and proceed`,
        `Order a chest X-ray and proceed if the heart size is normal`,
      ],
      correctAnswer: 2,
      explanation: `A loud pansystolic murmur at the left sternal edge with failure to thrive and recurrent chest infections suggests a significant ventricular septal defect with a large left-to-right shunt, possibly with pulmonary hypertension. Echocardiography and paediatric cardiology input are needed before elective surgery. Assuming the murmur is innocent ignores warning features. The RCRI is not validated in children. Antibiotic prophylaxis does not address haemodynamic risk. A normal chest X-ray does not exclude a significant defect.`,
    },
    {
      id: 'q23',
      question: `Which statement about myocardial injury after noncardiac surgery (MINS) is most accurate?`,
      options: [
        `It is usually silent yet independently predicts 30-day mortality`,
        `Its diagnosis requires ST elevation on the ECG`,
        `It is rare when troponin is measured routinely after surgery`,
        `It has no prognostic significance in asymptomatic patients`,
        `It is diagnosed only when ischaemic chest pain is present`,
      ],
      correctAnswer: 0,
      explanation: `The VISION studies showed that MINS is common when troponin is measured routinely after surgery, that most affected patients have no ischaemic symptoms, and that it is independently associated with 30-day mortality, with higher peaks carrying higher risk. MINS does not require ST elevation, chest pain or other features of the universal MI definition, which distinguishes it from perioperative MI. Its silent nature is precisely why it has prognostic importance and why surveillance is recommended in elevated-risk patients.`,
    },
    {
      id: 'q24',
      question: `A 56-year-old man with heart failure with reduced ejection fraction (EF 30%), stable on bisoprolol, sacubitril–valsartan, spironolactone and furosemide, is listed for elective laparoscopic inguinal hernia repair. He walks a kilometre on level ground without symptoms. Which plan is most appropriate?`,
      options: [
        `Stop bisoprolol 48 hours before surgery to avoid bradycardia`,
        `Cancel surgery until EF improves above 50%`,
        `Give 2 litres of intravenous fluid before induction to prevent hypotension`,
        `Continue bisoprolol, omit the morning furosemide, agree the other drugs with the anaesthetist and restart early`,
        `Start digoxin preoperatively`,
      ],
      correctAnswer: 3,
      explanation: `Compensated heart failure is not a reason to cancel low-to-intermediate risk surgery. Beta blockers must be continued to avoid rebound tachycardia and ischaemia. The morning diuretic is usually omitted; RAS or neprilysin inhibitors may be continued in stable heart failure (ESC) or omitted that morning, and all are restarted early. EF will not normalise and cancellation denies treatment. A large fluid preload risks pulmonary oedema. Digoxin has no indication here.`,
    },
    {
      id: 'q25',
      question: `In a district hospital without troponin assays or echocardiography, a 67-year-old man has had an emergency laparotomy for perforated sigmoid diverticulitis. On the second postoperative day he becomes breathless and sweaty with a pulse of 118/min and blood pressure of 95/60 mmHg. What is the most useful immediate investigation?`,
      options: [
        `Chest X-ray only`,
        `A 12-lead ECG compared with his preoperative ECG`,
        `Serum lipid profile`,
        `Exercise tolerance test`,
        `Transfer for coronary angiography before any assessment`,
      ],
      correctAnswer: 1,
      explanation: `In resource-limited settings the 12-lead ECG is the most accessible test for perioperative ischaemia and arrhythmia, and comparison with a baseline ECG is essential to interpret new changes. It should be combined with clinical assessment for sepsis, bleeding, fluid overload and pulmonary embolism. A chest X-ray helps with pulmonary oedema or pneumonia but does not detect ischaemia or arrhythmia. A lipid profile and exercise test have no acute role. Transfer before assessment and stabilisation is unsafe.`,
    },
  ],
};

export default article;
