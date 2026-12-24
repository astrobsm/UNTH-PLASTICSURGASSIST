import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Preoperative Assessment: Risk Stratification and Optimisation`,

  overview: `Preoperative assessment is the structured evaluation of a patient before anaesthesia and surgery. It has four purposes: to identify and quantify the risks of the planned operation for this particular patient, to optimise every condition that can be improved in the time available, to plan the anaesthetic, the operation and the postoperative care (including the level of care, blood and equipment), and to give the patient the information needed for genuinely informed consent. A fifth purpose is often forgotten: to decide that an operation should not be done, should be done differently, or should be done somewhere better equipped.

The stakes are high. More than 300 million operations are performed worldwide each year, and the perioperative period carries a risk of death and major complications that far exceeds most other medical interventions. The African Surgical Outcomes Study (ASOS), a seven-day prospective cohort across 25 African countries including Nigeria, found that about one in five patients developed a postoperative complication and that in-hospital mortality was roughly twice the global average, even though the African patients were younger and had fewer risk factors than patients in comparable high-income cohorts. Most deaths followed complications. Much of that excess risk is set before the first incision: in late presentation, undiagnosed anaemia, uncontrolled diabetes and hypertension, unrecognised sickle cell disease, malnutrition, poor planning of blood and critical care, and rushed consent.

Good preoperative assessment is therefore one of the cheapest and most effective safety interventions in surgery. It does not depend on expensive technology. It depends on a careful history, a focused examination, a clear grasp of which tests change management and which do not, sound knowledge of how to handle common medicines, and the judgement to postpone when postponement genuinely helps and to proceed when delay would do harm.

This lecture follows the sequence a clinician uses in practice. It begins with the organisation and timing of assessment and the epidemiology of perioperative risk, then covers history, examination and airway assessment, and global risk tools such as the ASA physical status classification and frailty scores. The core sections deal with cardiovascular, respiratory, endocrine, haematological, renal, hepatic, neurological and nutritional assessment, followed by investigations, perioperative medicine management, fasting, consent and prehabilitation. The final sections address children, older people and pregnant women, emergency surgery, and the practical realities of assessment in Nigerian and other resource-limited hospitals. Venous thromboembolism prophylaxis, fluid therapy and postoperative complications are covered in neighbouring library articles and are mentioned here only where they bear on the preoperative decision. Final-year students should finish able to clerk a patient for theatre safely and systematically; senior residents should be able to defend a risk estimate and an optimisation plan before a WACS or NPMCN examiner.`,

  learningObjectives: [
    `State the aims of preoperative assessment and describe how a nurse-led or doctor-led pre-assessment clinic should be organised and timed.`,
    `Take a focused preoperative history and perform an examination that includes a structured airway assessment.`,
    `Assign the ASA physical status class correctly and combine patient factors with the surgical risk grade to estimate overall perioperative risk.`,
    `Apply the Revised Cardiac Risk Index, functional capacity assessment and current guideline algorithms to decide when further cardiac testing is justified.`,
    `Identify patients at high risk of postoperative pulmonary complications and obstructive sleep apnoea, and plan their optimisation.`,
    `Plan the perioperative management of diabetes, corticosteroid therapy, anticoagulants, antiplatelet agents and other common long-term medicines.`,
    `Assess and correct preoperative anaemia and plan the preparation of a patient with sickle cell disease for surgery.`,
    `Order preoperative investigations selectively, based on the patient's condition and the magnitude of surgery, and interpret the common abnormal results.`,
    `Apply current fasting guidance for adults and children and explain the principles of informed consent and shared decision-making.`,
    `Adapt preoperative assessment to children, older people, pregnant women, emergency surgery and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Aims, Organisation and Timing`,
      content: `Preoperative assessment is not a single event on the morning of surgery. It is a process that should begin as soon as the decision to operate is made and continue until the patient enters the anaesthetic room. Its aims can be summarised as **identify, optimise, plan, inform**.

- **Identify** conditions that increase risk, including some the patient does not know about (hypertension, diabetes, anaemia, sickle cell disease, obstructive sleep apnoea, cardiac murmurs).
- **Optimise** what can be improved: blood pressure, glycaemic control, anaemia, heart failure, bronchospasm, nutrition, smoking, alcohol and medicines.
- **Plan** the anaesthetic technique, the operation, the need for blood, the postoperative level of care (ward, high-dependency or intensive care), analgesia, thromboprophylaxis and discharge.
- **Inform** the patient and family about the expected benefits, the risks, the alternatives and the recovery, so that consent is real.`,
      subsections: [
        {
          title: `Models of pre-assessment`,
          content: `In many hospitals elective patients attend a dedicated pre-assessment clinic, often led by trained nurses using structured questionnaires and protocols, with anaesthetists reviewing patients who screen as higher risk. This model reduces late cancellations, shortens hospital stay because patients can be admitted on the day of surgery, and catches problems early enough to correct them.

Where there is no formal clinic, the surgical team carries the responsibility. The surgical registrar or senior house officer clerks the patient in the outpatient clinic or on admission, orders investigations, and requests an anaesthetic review for anyone who is not clearly fit. The anaesthetist sees every patient before surgery and makes the final decision about fitness for anaesthesia, but that review should never be the first time a serious problem is noticed.

| Feature | Formal pre-assessment clinic | Ad hoc ward assessment |
|---|---|---|
| Timing | 2–6 weeks before surgery | Often the day before or the morning of surgery |
| Time to optimise | Yes, for most conditions | Little or none |
| Cancellation on the day | Lower | Higher |
| Day-of-surgery admission | Possible | Rarely possible |
| Resource needs | Clinic space, trained nurses, protocols | Few, but costs more in cancellations and bed days |`,
        },
        {
          title: `When should assessment happen?`,
          content: `For elective surgery, assessment should ideally take place at least 2–6 weeks before the planned date. This is long enough to correct iron deficiency anaemia with intravenous iron, adjust antihypertensive or diabetic therapy, arrange echocardiography or a specialist opinion, and give smoking cessation a chance to work, yet short enough that the findings remain current. If surgery is delayed for many months the assessment should be repeated or updated.

For urgent and emergency surgery the same process is compressed into hours. The principles do not change: the history is still taken, risk is still estimated and communicated, and correctable problems (hypovolaemia, hyperkalaemia, hyperglycaemia, severe anaemia, sepsis) are corrected as far as possible without dangerous delay to source control.`,
        },
        {
          title: `The decision not to proceed`,
          content: `Assessment can conclude that the operation should be postponed for optimisation, modified (for example a smaller operation, a regional rather than general anaesthetic, or a staged procedure), moved to a centre with critical care, or abandoned because risks exceed benefits. These decisions should be made by senior clinicians, documented clearly and discussed with the patient. A cancelled operation is not a failure of assessment; an avoidable death on the table after an unassessed patient was rushed to theatre is.`,
        },
      ],
    },
    {
      title: `Epidemiology of Perioperative Risk`,
      content: `Surgery is common and its risks are substantial. A modelling study for the World Health Organization estimated that over 310 million operations were performed worldwide in 2012, and the Lancet Commission on Global Surgery (2015) estimated that around five billion people lack access to safe, affordable surgical and anaesthesia care when needed, with the gap greatest in sub-Saharan Africa and South Asia.`,
      subsections: [
        {
          title: `Global and African outcome data`,
          content: `The International Surgical Outcomes Study (ISOS), which studied elective inpatient surgery in 27 mainly high- and middle-income countries, found postoperative complications in about one in six patients, and showed that most deaths followed a complication. The African Surgical Outcomes Study (ASOS) used similar methods across 25 African countries. It found complications in about one in five patients and an in-hospital mortality of about 2%, twice the global average, even though the African patients had a lower baseline risk profile. Death after complications (failure to rescue) was particularly common, and very few patients were admitted to critical care after surgery.

These data carry two lessons for preoperative assessment in Nigeria. First, our patients are often younger but present later with more advanced disease, so risk cannot be judged from age alone. Second, the resources needed to rescue a patient after a complication are scarce, so the threshold for anticipating complications, booking a high-dependency bed, arranging blood and choosing a safer operation must be lower, not higher, than in well-resourced systems.`,
        },
        {
          title: `What determines perioperative risk`,
          content: `Perioperative risk depends on three interacting groups of factors.

| Group | Examples |
|---|---|
| Patient factors | Age, frailty, cardiac, respiratory, renal and hepatic disease, diabetes, anaemia, sickle cell disease, malnutrition, obesity, smoking, alcohol, HIV, functional capacity |
| Surgical factors | Site and magnitude of surgery, expected blood loss, duration, urgency, open versus minimally invasive approach, contamination |
| System factors | Experience of surgeon and anaesthetist, availability of blood, monitoring, critical care, ward staffing, theatre equipment, use of the WHO Surgical Safety Checklist |

Preoperative assessment cannot change the operation the patient needs or the hospital in which they find themselves, but it can change the patient's physiological state, the timing and type of surgery, and the plan for perioperative care.`,
        },
      ],
    },
    {
      title: `History, Examination and Airway Assessment`,
      content: `A careful history and examination remain the most powerful screening tools. Most significant comorbidities are discovered by asking simple questions and most unnecessary investigations are avoided by the same process.`,
      subsections: [
        {
          title: `The preoperative history`,
          content: `Beyond the surgical history, the preoperative clerking should cover:

- **Cardiovascular**: chest pain, breathlessness, orthopnoea, paroxysmal nocturnal dyspnoea, ankle swelling, palpitations, syncope, known murmurs, previous myocardial infarction, stents, pacemakers or implantable defibrillators, hypertension and its control.
- **Functional capacity**: can the patient climb two flights of stairs or walk up a hill without stopping? Can they carry shopping, do housework, or farm?
- **Respiratory**: cough, sputum, wheeze, recent chest infection, asthma and its triggers, COPD, tuberculosis (treated or current), snoring and daytime sleepiness.
- **Endocrine and metabolic**: diabetes and its treatment, thyroid disease, steroid use in the past year.
- **Haematological**: anaemia, sickle cell disease or trait, bleeding with previous surgery, dental extraction or childbirth, easy bruising, family history of bleeding, previous transfusion and reactions, venous thromboembolism.
- **Renal and hepatic**: kidney disease, dialysis, jaundice, hepatitis B or C, alcohol use.
- **Neurological**: stroke or transient ischaemic attack, epilepsy, neuromuscular disease, cognitive impairment.
- **Infectious**: HIV status and antiretroviral therapy, hepatitis B, tuberculosis.
- **Anaesthetic history**: previous anaesthetics and problems, difficult intubation, postoperative nausea and vomiting, and a family history of malignant hyperthermia or prolonged paralysis after suxamethonium (pseudocholinesterase deficiency).
- **Drug history**: every prescribed, over-the-counter, herbal and traditional medicine, with doses; anticoagulants and antiplatelet agents must be asked about specifically.
- **Allergies**: drugs (especially antibiotics), latex, chlorhexidine, iodine, adhesive dressings, with the nature of the reaction.
- **Social**: smoking (pack-years), alcohol, other substances, home circumstances and who will care for the patient after discharge. Quantify alcohol intake (a short screening tool such as AUDIT-C helps): heavy drinkers risk withdrawal and delirium tremens two to three days after admission, as well as bleeding, infection and poor wound healing, and need a withdrawal plan (thiamine and, where indicated, a benzodiazepine regimen) written before surgery.
- **Women**: last menstrual period, possibility of pregnancy, contraceptive and hormone use.

Many patients in our setting use herbal remedies. Some contain ingredients that affect bleeding, blood glucose or liver function, and their contents are usually unknown. A practical approach is to ask about them directly and, for major elective surgery, advise stopping them about two weeks beforehand.`,
        },
        {
          title: `The preoperative examination`,
          content: `The examination should always include weight, height and body mass index, pulse, blood pressure (repeated if raised), oxygen saturation on room air, temperature, pallor, jaundice, cyanosis, oedema and hydration. Examine the heart for murmurs (particularly the ejection systolic murmur of aortic stenosis), irregular rhythm, raised jugular venous pressure and signs of failure; the chest for wheeze, crackles and effusion; and the abdomen for hepatomegaly, ascites and splenomegaly. Look for dental caries, loose teeth and crowns. Inspect the planned operative site and any site for regional anaesthesia, and assess venous access. In older patients, briefly assess cognition and mobility.`,
        },
        {
          title: `Airway assessment`,
          content: `Difficult airway management is a leading cause of anaesthesia-related death and brain injury, and it should be anticipated rather than discovered. No single test is reliable, but combining several improves prediction.

| Assessment | What is examined | Features suggesting difficulty |
|---|---|---|
| Modified Mallampati class | Pharyngeal structures visible with mouth open, tongue protruded, patient sitting | Class III (soft palate and base of uvula only) or class IV (hard palate only) |
| Mouth opening | Inter-incisor distance | Less than about 3 cm (two finger-breadths) |
| Thyromental distance | Thyroid notch to chin, neck extended | Less than about 6 cm |
| Neck movement | Flexion and extension | Restricted, for example after burns, ankylosing spondylitis, cervical fixation |
| Mandibular protrusion | Ability to bring lower incisors in front of upper | Unable to protrude |
| Dentition | Prominent upper incisors, loose teeth | Buck teeth, loose or carious teeth |
| Other | Beard, obesity, neck mass, previous neck radiotherapy, facial trauma | Any present |

Surgical patients deserve particular attention when the disease itself affects the airway: large goitres with tracheal deviation or retrosternal extension, post-burn contractures of the neck and face (common in plastic surgery practice), oral and maxillofacial tumours, Ludwig angina and deep neck space infections, and trismus from any cause. These patients should be discussed with a senior anaesthetist well before surgery so that awake fibreoptic intubation, videolaryngoscopy or a planned surgical airway can be prepared.`,
        },
      ],
    },
    {
      title: `Global Risk: ASA Class, Surgical Grade and Frailty`,
      content: `A complete risk estimate combines the patient's physiological reserve with the physiological stress of the operation. Several tools help; none replaces clinical judgement.`,
      subsections: [
        {
          title: `ASA physical status classification`,
          content: `The American Society of Anesthesiologists (ASA) physical status classification is the most widely used description of a patient's preoperative health. It is simple and correlates with outcome, but it is subjective, shows considerable inter-observer variation, and does not take account of the operation itself.

| ASA class | Definition | Examples |
|---|---|---|
| I | A normal healthy patient | Healthy non-smoker, minimal or no alcohol use |
| II | A patient with mild systemic disease | Well-controlled hypertension or diabetes, current smoker, social drinker, obesity with BMI 30–40, pregnancy |
| III | A patient with severe systemic disease | Poorly controlled diabetes or hypertension, COPD, BMI 40 or above, active hepatitis, dialysis, moderately reduced ejection fraction, history of myocardial infarction or stroke more than 3 months ago |
| IV | Severe systemic disease that is a constant threat to life | Recent myocardial infarction or stroke (within 3 months), ongoing cardiac ischaemia, severe valve disease, severely reduced ejection fraction, sepsis, acute kidney injury or end-stage renal disease not on regular dialysis |
| V | A moribund patient not expected to survive without the operation | Ruptured abdominal aortic aneurysm, massive trauma, intracranial bleed with mass effect |
| VI | A declared brain-dead patient whose organs are being removed for donation | Organ donor |

The suffix **E** denotes emergency surgery, defined as surgery where delay would lead to a significant increase in threat to life or body part. Mortality rises steeply with ASA class and rises substantially again when the same patient undergoes emergency rather than elective surgery.`,
        },
        {
          title: `Surgical risk grading`,
          content: `The magnitude of surgery matters as much as the patient. Guidelines grade operations differently; a practical grouping is shown below. The European Society of Cardiology (ESC) uses estimated 30-day risk of cardiovascular death or myocardial infarction to classify surgery as low risk (below 1%), intermediate risk (1–5%) or high risk (above 5%).

| Surgical grade | Typical examples | Physiological stress |
|---|---|---|
| Minor | Excision of skin lesion, drainage of breast abscess, cystoscopy | Minimal |
| Intermediate | Inguinal hernia repair, varicose vein surgery, tonsillectomy, knee arthroscopy, laparoscopic cholecystectomy | Moderate |
| Major or complex | Laparotomy and bowel resection, total joint replacement, thyroidectomy, hysterectomy, radical neck dissection | Substantial |
| High risk | Oesophagectomy, pancreaticoduodenectomy, liver resection, aortic surgery, major vascular surgery, emergency laparotomy | Severe |`,
        },
        {
          title: `Composite risk scores`,
          content: `Several scores combine physiological and operative variables to estimate mortality or morbidity.

- **P-POSSUM** (Portsmouth Physiological and Operative Severity Score for the enUmeration of Mortality and morbidity) uses 12 physiological and 6 operative variables. Some variables are known only at the end of surgery, so it is most useful for audit and for case-mix adjustment, but a preoperative estimate can still guide discussion.
- **The ACS NSQIP surgical risk calculator** (American College of Surgeons) gives procedure-specific estimates of many outcomes from preoperative data. It was developed on United States data and may underestimate risk where critical care and rescue are limited.
- **The NELA risk tool** (National Emergency Laparotomy Audit, United Kingdom) estimates 30-day mortality for emergency laparotomy; an estimated mortality of 5% or more should trigger consultant-led care and postoperative critical care.
- **The ASOS surgical risk calculator**, derived from the African cohort, uses a small number of simple variables (including age, ASA class, urgency, grade and type of surgery) and was designed for use in African hospitals.

Scores are most useful for structuring the conversation with the patient and for deciding the level of postoperative care. They should not be quoted as precise individual predictions.`,
        },
        {
          title: `Frailty and functional reserve`,
          content: `Frailty is a state of reduced physiological reserve across several systems, leaving the patient vulnerable to a stressor such as surgery. It predicts complications, prolonged stay, discharge to institutional care and death independently of age and comorbidity. The Clinical Frailty Scale (CFS) grades patients from 1 (very fit) to 9 (terminally ill) on the basis of function and independence; a score of 5 or more indicates frailty. Other tools include the Edmonton Frail Scale and gait speed or timed up-and-go tests.

Frailty is not restricted to the very old. A malnourished 45-year-old with advanced cancer, HIV and chronic anaemia may have less reserve than a fit 75-year-old farmer. Identification of frailty should prompt a frank discussion of goals, consideration of less invasive alternatives, comprehensive geriatric assessment where available, and prehabilitation.`,
        },
      ],
    },
    {
      title: `Cardiovascular Assessment`,
      content: `Major adverse cardiac events (myocardial infarction, cardiac arrest, acute heart failure, serious arrhythmia and cardiac death) are among the commonest serious complications of non-cardiac surgery. The surgical stress response increases heart rate, blood pressure and oxygen demand, causes hypercoagulability and inflammation, and may be complicated by hypotension, bleeding, anaemia and hypoxaemia. The aim of cardiovascular assessment is not to "clear" a patient for surgery but to estimate risk, identify the small number of patients who need cardiac intervention or a change of plan, and optimise medical therapy.`,
      subsections: [
        {
          title: `Revised Cardiac Risk Index`,
          content: `The Revised Cardiac Risk Index (RCRI), described by Lee and colleagues in 1999, remains the most widely taught clinical tool. Each factor scores one point.

| RCRI factor | Definition |
|---|---|
| High-risk surgery | Intraperitoneal, intrathoracic or suprainguinal vascular surgery |
| Ischaemic heart disease | History of myocardial infarction, positive stress test, angina, nitrate use, or pathological Q waves |
| Congestive heart failure | History of heart failure, pulmonary oedema, paroxysmal nocturnal dyspnoea, bilateral crackles, S3 gallop, or radiographic pulmonary vascular redistribution |
| Cerebrovascular disease | Previous stroke or transient ischaemic attack |
| Diabetes on insulin | Preoperative treatment with insulin |
| Renal impairment | Serum creatinine above 2 mg/dL (177 micromol/L) |

In the original validation cohort, rates of major cardiac complications were approximately 0.4%, 0.9%, 6.6% and 11% for zero, one, two and three or more factors respectively. Later studies suggest that the RCRI underestimates risk in vascular surgery and in contemporary populations, but it remains a useful starting point. Most guidelines regard a patient with two or more factors as having elevated risk.`,
        },
        {
          title: `Functional capacity`,
          content: `Functional capacity is expressed in metabolic equivalents (METs), where 1 MET is the resting oxygen consumption of about 3.5 mL/kg/min. A patient who can perform activities requiring 4 METs or more, such as climbing two flights of stairs, walking briskly up a hill, or heavy housework, generally has a low risk of cardiac events.

The METS study (Wijeysundera and colleagues, 2018) showed that clinicians' subjective estimates of functional capacity predicted outcome poorly. A structured questionnaire, the Duke Activity Status Index (DASI), performed better, and a DASI score of about 34 or more corresponds roughly to 4 METs. In practice, ask specific questions about real daily activities rather than "how is your exercise tolerance?". Remember that many patients cannot exercise for non-cardiac reasons (osteoarthritis, the surgical condition itself, amputation), in which case functional capacity is unknown, not poor.`,
        },
        {
          title: `Objective exercise testing`,
          content: `Where self-reported capacity is unreliable, objective tests help.

- **Cardiopulmonary exercise testing (CPET)** measures oxygen uptake and carbon dioxide output during incremental cycle exercise. A low anaerobic threshold (below about 10–11 mL/kg/min in the early work of Older and colleagues) and a low peak oxygen uptake are associated with more complications and higher mortality after major abdominal surgery. In lung resection, a peak oxygen uptake below about 10 mL/kg/min indicates high risk and above about 20 mL/kg/min low risk. CPET is widely used in the United Kingdom before major cancer and vascular surgery, but cut-offs vary between centres and it is rarely available in Nigeria.
- **Walking tests** such as the six-minute walk test and the incremental shuttle walk test need only a corridor, a stopwatch and a pulse oximeter. They are crude but cheap, reproducible and useful for documenting a baseline and the response to prehabilitation.
- **Stair climbing** observed on the ward, with pulse and saturation recorded, is a practical substitute when nothing else is available.

Objective tests are aids to a decision, not gatekeepers; a poor result should prompt discussion, optimisation or a change of plan rather than automatic refusal of surgery.`,
        },
        {
          title: `A stepwise approach (ACC/AHA and ESC)`,
          content: `The ACC/AHA guidelines (2014, updated 2024) and the 2022 ESC guideline differ in detail but share a common logic.

1. Is the surgery an emergency? If so, proceed, with perioperative surveillance and medical management; detailed cardiac work-up should not delay life-saving surgery.
2. Does the patient have an active cardiac condition: acute coronary syndrome, decompensated heart failure, significant uncontrolled arrhythmia, or severe symptomatic valve disease? If so, elective surgery should be postponed and the condition treated first.
3. Estimate combined clinical and surgical risk, using the RCRI or another tool together with the surgical risk grade. Low-risk patients having low-risk surgery proceed without further testing.
4. For elevated risk, assess functional capacity. Patients with good functional capacity (4 METs or more, or DASI above about 34) generally proceed without further testing.
5. For elevated risk with poor or unknown functional capacity, consider whether further testing will change management. Natriuretic peptides, echocardiography or stress imaging may be appropriate; if testing would not change the decision or the plan, it should not be done.
6. Coronary revascularisation before non-cardiac surgery is indicated only where it would be indicated regardless of surgery (for example, acute coronary syndrome or high-risk stable disease). Prophylactic revascularisation of stable disease does not reduce perioperative events, as shown in the CARP trial.

The ESC 2022 guideline places more emphasis on biomarkers: in patients at increased risk it recommends measuring high-sensitivity troponin before surgery and at 24 and 48 hours afterwards, and considering natriuretic peptides before surgery to refine risk. The Canadian Cardiovascular Society (2017) uses BNP or NT-proBNP to decide who needs daily troponin surveillance for 48–72 hours after surgery. The ACC/AHA guideline was itself updated in 2024 and now also gives natriuretic peptides a role in risk stratification. Where these tests are unavailable, careful clinical assessment and a postoperative ECG in symptomatic patients remain essential.

**Why troponin surveillance?** Myocardial injury after non-cardiac surgery (MINS), a postoperative troponin rise of presumed ischaemic cause, is common and is usually silent because patients are sedated or receiving opioids. It is independently associated with 30-day mortality. Detecting it prompts review of the cause (hypotension, anaemia, tachycardia, sepsis) and secondary prevention with aspirin and a statin where appropriate.`,
        },
        {
          title: `ECG and echocardiography`,
          content: `A resting 12-lead ECG is indicated in patients with known cardiovascular disease, symptoms or signs suggesting it, diabetes, renal disease, or risk factors who are having intermediate- or high-risk surgery. It is not needed before low-risk surgery in asymptomatic patients. Its value lies partly in providing a baseline for comparison if postoperative problems arise. Look for arrhythmias (especially atrial fibrillation), heart block, Q waves, left ventricular hypertrophy, ischaemic changes, a prolonged QT interval and features of hyperkalaemia.

Transthoracic echocardiography is indicated for unexplained breathlessness, a murmur suggesting significant valve disease, suspected or known heart failure with a change in symptoms, and before high-risk surgery in patients with poor functional capacity. It is not a routine test. In Nigeria, hypertensive heart disease, rheumatic valve disease, peripartum cardiomyopathy and endomyocardial fibrosis are important causes of heart failure, and a murmur in a young patient should not be dismissed as innocent without thought.`,
        },
        {
          title: `Hypertension`,
          content: `Hypertension is the commonest cardiovascular finding at pre-assessment in Nigerian adults and is frequently undiagnosed. The main concerns are labile blood pressure during anaesthesia, myocardial ischaemia, stroke and bleeding. Guidance from the Association of Anaesthetists and the British Hypertension Society (2016) is widely followed:

- Patients referred from primary care should have evidence of a blood pressure below 160/100 mmHg in the preceding 12 months; if so, they proceed.
- At pre-assessment, if systolic pressure is 180 mmHg or more or diastolic pressure 110 mmHg or more on repeated measurement, elective surgery should be deferred and the hypertension treated. Below this, surgery can generally proceed.

Lowering blood pressure aggressively in the days before surgery is unwise; it risks intraoperative hypotension and cerebral or renal hypoperfusion. Antihypertensives should be started or adjusted and the patient reviewed after a few weeks. Always look for end-organ damage (left ventricular hypertrophy, renal impairment, previous stroke) and for secondary causes in young patients, including phaeochromocytoma, which carries a high risk of intraoperative crisis if unsuspected.`,
        },
        {
          title: `Valve disease, heart failure and devices`,
          content: `**Aortic stenosis** is the valve lesion of greatest perioperative concern because the patient cannot increase cardiac output and tolerates vasodilatation and tachycardia poorly. Symptomatic severe aortic stenosis (angina, syncope, breathlessness) is an indication to consider valve intervention before elective non-cardiac surgery. **Mitral stenosis**, common in rheumatic heart disease, requires rate control and avoidance of fluid overload. Patients with prosthetic valves need an anticoagulation plan and assessment for endocarditis prophylaxis according to current guidance, which restricts antibiotic prophylaxis to high-risk patients undergoing high-risk dental procedures.

**Heart failure** carries a perioperative risk at least as high as coronary disease. Decompensated failure must be treated before elective surgery. Patients with stable chronic failure should continue their medicines, with specific decisions about diuretics and renin–angiotensin system blockers on the day of surgery.

**Cardiac implantable electronic devices** (pacemakers and defibrillators) should have been checked within the past 6–12 months; the device clinic should advise on reprogramming. Monopolar diathermy can cause pacemaker inhibition or inappropriate defibrillator shocks; bipolar diathermy and placement of the return electrode away from the device reduce this risk.`,
        },
        {
          title: `Coronary stents and beta-blockers`,
          content: `Patients with recent coronary stents are at risk of catastrophic stent thrombosis if dual antiplatelet therapy is stopped prematurely, and of bleeding if it is continued. The ESC 2022 guideline advises that elective non-cardiac surgery should ideally be deferred until 6 months after elective PCI and 12 months after an acute coronary syndrome; time-sensitive surgery may be considered after a minimum of 1 month of dual antiplatelet therapy following elective PCI (about 3 months after an acute coronary syndrome), with a multidisciplinary decision involving the cardiologist. Aspirin should usually be continued throughout unless the bleeding risk is prohibitive (for example intracranial or posterior chamber eye surgery).

Patients already taking beta-blockers should continue them; abrupt withdrawal causes rebound tachycardia and ischaemia. The POISE trial (2008) showed that starting high-dose metoprolol shortly before surgery in beta-blocker-naive patients reduced myocardial infarction but increased overall mortality and stroke, largely through hypotension and bradycardia. Beta-blockers should therefore not be started on the day of surgery. The POISE-2 trial (2014) found that starting aspirin or clonidine perioperatively did not reduce death or myocardial infarction, and aspirin increased major bleeding. Statins should be continued in patients already taking them.`,
        },
      ],
    },
    {
      title: `Respiratory Assessment`,
      content: `Postoperative pulmonary complications (atelectasis, pneumonia, respiratory failure, bronchospasm, exacerbation of chronic lung disease and aspiration) are as common as cardiac complications after abdominal surgery and carry comparable mortality and cost. Anaesthesia reduces functional residual capacity and impairs mucociliary clearance; upper abdominal and thoracic incisions cause pain that limits deep breathing and coughing; and opioids depress ventilation.`,
      subsections: [
        {
          title: `Risk factors and the ARISCAT score`,
          content: `Patient-related risk factors include increasing age, COPD, current smoking, heart failure, functional dependence, obstructive sleep apnoea, low preoperative oxygen saturation, recent respiratory infection, anaemia, malnutrition and low serum albumin. Procedure-related factors are often more important: upper abdominal, thoracic, aortic, head and neck and neurosurgical operations, long duration, emergency surgery and general rather than regional anaesthesia.

The ARISCAT score (Canet and colleagues, 2010) combines seven simple variables.

| Variable | Category | Points |
|---|---|---|
| Age | 50 years or less | 0 |
| Age | 51–80 years | 3 |
| Age | Over 80 years | 16 |
| Preoperative SpO2 on air | 96% or more | 0 |
| Preoperative SpO2 on air | 91–95% | 8 |
| Preoperative SpO2 on air | 90% or less | 24 |
| Respiratory infection in last month | Yes | 17 |
| Preoperative anaemia | Hb 100 g/L or less | 11 |
| Surgical incision | Upper abdominal | 15 |
| Surgical incision | Intrathoracic | 24 |
| Duration of surgery | 2–3 hours | 16 |
| Duration of surgery | Over 3 hours | 23 |
| Emergency procedure | Yes | 8 |

A total below 26 indicates low risk, 26–44 intermediate risk and 45 or more high risk of pulmonary complications.`,
        },
        {
          title: `Investigation of the lungs`,
          content: `A chest radiograph is not a routine preoperative test. It is indicated for new or worsening respiratory symptoms or signs, suspected tuberculosis or malignancy, suspected effusion, and before thoracic surgery. In practice, many Nigerian centres still request a chest radiograph in older patients and before major surgery; this should be targeted rather than automatic.

Spirometry is useful to confirm the diagnosis and severity of COPD or asthma and before lung resection, but it does not predict pulmonary complications after non-thoracic surgery well and should not be used to deny surgery. Arterial blood gases are indicated when there is hypoxaemia or suspected hypercapnia. Patients for lung resection need formal assessment of predicted postoperative lung function and, if borderline, cardiopulmonary exercise testing.`,
        },
        {
          title: `Optimisation before surgery`,
          content: `- **Smoking cessation**: stopping at any time before surgery is beneficial and should always be encouraged. Wound and pulmonary complications fall progressively with longer abstinence, and the greatest benefit is seen after at least 4–8 weeks. Even 12–24 hours without smoking lowers carboxyhaemoglobin. The old belief that stopping a few days before surgery increases complications has not been confirmed, and it should never be used as a reason not to advise cessation.
- **COPD and asthma**: treat infection and bronchospasm, ensure inhaler technique is correct, and continue all inhalers up to and including the day of surgery. A short course of oral prednisolone may be needed for poorly controlled disease. Elective surgery should be deferred during an exacerbation.
- **Respiratory infection**: postpone elective surgery until an acute lower respiratory tract infection has resolved; in adults a delay of about 2–4 weeks is common practice.
- **Lung expansion**: teach deep breathing exercises or incentive spirometry before surgery, plan good analgesia (including regional techniques), and mobilise early.
- **Tuberculosis**: patients with active pulmonary tuberculosis should have elective surgery postponed until they are no longer infectious, usually after at least two weeks of effective treatment with clinical improvement; if surgery cannot wait, infection-control precautions are essential.`,
        },
        {
          title: `Obstructive sleep apnoea`,
          content: `Obstructive sleep apnoea (OSA) is common, mostly undiagnosed, and increases the risk of difficult airway management, postoperative hypoxaemia, opioid-induced respiratory depression, arrhythmias and unplanned critical care admission. Screening with the STOP-Bang questionnaire is simple.

| Letter | Question |
|---|---|
| S | Snoring loudly |
| T | Tiredness or sleepiness during the day |
| O | Observed apnoea during sleep |
| P | Pressure: treated or untreated hypertension |
| B | BMI above 35 |
| A | Age above 50 |
| N | Neck circumference above 40 cm |
| G | Gender: male |

A score of 0–2 suggests low risk, 3–4 intermediate and 5–8 high risk of moderate or severe OSA. Patients with known OSA on continuous positive airway pressure (CPAP) should bring their machine and use it after surgery. Those screening as high risk should have their anaesthetic planned accordingly: opioid-sparing analgesia, regional techniques, careful extubation, and postoperative monitoring of oxygen saturation. Formal sleep studies are rarely needed before surgery unless the patient has severe symptoms or signs of right heart strain.`,
        },
      ],
    },
    {
      title: `Endocrine and Metabolic Assessment`,
      content: `Diabetes is the most important endocrine condition in surgical practice. Thyroid disease, corticosteroid therapy, obesity and the less common phaeochromocytoma also require specific preparation.`,
      subsections: [
        {
          title: `Diabetes: why it matters`,
          content: `Patients with diabetes have higher rates of surgical site infection, myocardial ischaemia, acute kidney injury, prolonged stay and death. Both hyperglycaemia and hypoglycaemia are harmful. Diabetes is increasingly common in Nigeria and many patients present for surgery undiagnosed or poorly controlled; diabetic foot sepsis is a frequent indication for surgery in our hospitals.

Preoperative assessment should establish the type of diabetes, current treatment, recent control (HbA1c and home readings), frequency of hypoglycaemia, and complications: coronary disease (often silent), nephropathy, autonomic neuropathy (postural hypotension, gastroparesis with aspiration risk) and peripheral neuropathy (pressure injury). Measure HbA1c if not done in the last 3 months, along with renal function and electrolytes.`,
        },
        {
          title: `Diabetes: glycaemic targets and timing`,
          content: `United Kingdom guidance from the Joint British Diabetes Societies and the Centre for Perioperative Care suggests that patients with an HbA1c above 69 mmol/mol (8.5%) should, where it is safe to delay, be referred for optimisation before elective surgery. The aim is not perfection but to reduce risk; delay must be balanced against progression of the surgical disease, especially in cancer and infection. Surgical sepsis must never be left untreated while chasing glucose control: in diabetic foot sepsis, for example, drainage and debridement are part of achieving glycaemic control.

Perioperative capillary glucose should generally be kept within about 6–10 mmol/L, with an acceptable range up to 12 mmol/L. Diabetic patients should be placed first on the operating list so that the fasting period is short.`,
        },
        {
          title: `Diabetes: managing medicines`,
          content: `The general principle is a short fast, continuation of basal insulin at a reduced dose, omission of drugs that cause hypoglycaemia or ketoacidosis while fasting, and a variable-rate intravenous insulin infusion (VRIII) when more than one meal will be missed or control is poor.

| Medicine | Usual approach (UK JBDS and CPOC guidance) |
|---|---|
| Metformin | Usually continued on the day of surgery (CPOC 2021 omits only the lunchtime dose of a three-times-daily regimen); withhold if iodinated contrast is given with an eGFR below about 60 mL/min/1.73 m2 or if acute kidney injury is likely; older JBDS advice omitted it when more than one meal would be missed |
| Sulphonylureas (glibenclamide, gliclazide) | Omit on the morning of surgery (or the day of surgery for afternoon lists); risk of hypoglycaemia while fasting |
| SGLT2 inhibitors (dapagliflozin, empagliflozin, canagliflozin) | Omit before surgery because of the risk of euglycaemic ketoacidosis; UK guidance omits the day before and the day of surgery, whereas the US FDA advises stopping at least 3 days before (4 days for ertugliflozin) |
| DPP-4 inhibitors (sitagliptin) | Usually continue |
| GLP-1 receptor agonists | Daily agents usually continued; for weekly agents, guidance on withholding because of delayed gastric emptying and aspiration risk has changed and differs between societies, so follow local anaesthetic policy |
| Long-acting basal insulin (glargine, detemir) | Continue, reducing the dose by about 20% on the evening before or morning of surgery |
| Premixed insulin (for example 30/70) | Usually give half the usual morning dose if on a morning list; a VRIII may be required for longer fasts |
| Short-acting insulin | Omit while fasting |

Patients with type 1 diabetes must never have all insulin stopped, as they will develop ketoacidosis. In Nigeria, many patients use premixed insulin twice daily, and many centres use a glucose–potassium–insulin regimen; whichever regimen is used, hourly or two-hourly capillary glucose monitoring and a written plan are essential.`,
        },
        {
          title: `Corticosteroids and adrenal suppression`,
          content: `Patients taking systemic glucocorticoids may have suppression of the hypothalamic–pituitary–adrenal axis and cannot mount the normal cortisol response to surgery. The 2020 guideline of the Association of Anaesthetists and partner societies regards adults taking prednisolone 5 mg daily or more (or equivalent) for more than 4 weeks as at risk; patients who have stopped such treatment in recent months may also remain suppressed, and high-dose inhaled, topical or injected steroids can occasionally cause suppression.

These patients should continue their usual steroid on the day of surgery. For surgery under general or regional anaesthesia, the guideline recommends hydrocortisone 100 mg intravenously at induction; for major surgery this is followed by hydrocortisone 200 mg over 24 hours by continuous infusion (or 50 mg intravenously or intramuscularly every 6 hours) until the patient can resume oral therapy, typically at double the usual dose for a period afterwards. Unexplained hypotension, hyponatraemia, hyperkalaemia or hypoglycaemia after surgery in such a patient should prompt immediate treatment for adrenal crisis.`,
        },
        {
          title: `Thyroid disease, obesity and phaeochromocytoma`,
          content: `**Thyroid disease**: patients should be clinically and biochemically euthyroid before elective surgery. Uncontrolled hyperthyroidism risks thyroid storm, with hyperthermia, tachyarrhythmias and heart failure, and is an absolute indication to defer elective surgery, including thyroidectomy itself. Antithyroid drugs and a beta-blocker are used to achieve control; some surgeons also give potassium iodide (Lugol's iodine) for about 10 days before thyroidectomy for Graves disease to reduce gland vascularity. Severe hypothyroidism increases sensitivity to anaesthetic agents and the risk of hypothermia and hyponatraemia; myxoedema is a contraindication to elective surgery. Large goitres need airway assessment, including imaging of the trachea and thoracic inlet.

**Obesity**: obesity increases risk of difficult airway, aspiration, OSA, hypoventilation, venous thromboembolism, wound infection, positioning injury and difficult surgical access. Assessment includes STOP-Bang screening, blood pressure with an appropriately sized cuff, ECG, glucose, and planning of equipment (theatre table, beds, large cuffs, long needles).

**Phaeochromocytoma** is rare but lethal if unsuspected. Paroxysmal hypertension, headache, sweating and palpitations, or an adrenal mass on imaging, should prompt biochemical testing before any elective surgery. Confirmed cases require alpha-blockade, typically for 10–14 days, before beta-blockade is added and the tumour removed.`,
        },
      ],
    },
    {
      title: `Haematology: Anaemia, Sickle Cell Disease and Bleeding`,
      content: `Haematological assessment answers three questions: is the patient anaemic and why, does the patient have sickle cell disease or another haemoglobinopathy, and is there a bleeding or thrombotic tendency or a medicine that affects haemostasis?`,
      subsections: [
        {
          title: `Preoperative anaemia`,
          content: `Preoperative anaemia is common, particularly in women, older people, patients with cancer, chronic kidney disease or inflammatory disease, and in malaria-endemic regions where nutritional deficiency, hookworm and haemoglobinopathies are prevalent. It independently predicts transfusion, complications, prolonged stay and death, and transfusion itself carries risks and, in Nigeria, depends on an often unreliable blood supply.

The WHO defines anaemia as haemoglobin below 130 g/L in men and below 120 g/L in non-pregnant women. An international consensus statement (Muñoz and colleagues, 2017) recommends that a haemoglobin below 130 g/L in either sex be regarded as suboptimal before major surgery with expected blood loss over 500 mL, because women have smaller blood volumes and lose a greater proportion of their red cell mass for the same blood loss.

Anaemia should be detected early (ideally at least 4 weeks before surgery) and its cause established: iron deficiency, anaemia of inflammation, vitamin B12 or folate deficiency, chronic kidney disease, haemolysis, haemoglobinopathy, malaria or marrow disease. Ferritin below 30 micrograms/L indicates iron deficiency; in the presence of inflammation, a ferritin below about 100 micrograms/L with transferrin saturation below 20% suggests it. A blood film is cheap and informative. Gastrointestinal blood loss should always be considered in iron-deficient adults; a right-sided colon cancer often presents in this way.`,
        },
        {
          title: `Correcting anaemia: patient blood management`,
          content: `Patient blood management is a structured approach built on three pillars: optimise the patient's own red cell mass before surgery, minimise blood loss during surgery, and tolerate anaemia within safe limits afterwards with restrictive transfusion thresholds.

- **Oral iron** is cheap and effective if there are 6–8 weeks before surgery and the patient tolerates it; once-daily or alternate-day dosing (for example ferrous sulphate 200 mg, about 65 mg elemental iron) improves absorption and tolerability compared with multiple daily doses.
- **Intravenous iron** (for example ferric carboxymaltose or iron sucrose, dosed according to the product and the iron deficit) raises haemoglobin within 2–4 weeks and is preferred when time is short or oral iron fails. The PREVENTT trial (2020) found that intravenous iron given before major abdominal surgery did not reduce transfusion, but it was associated with fewer readmissions and higher haemoglobin later in recovery; guidelines still support treating iron deficiency before surgery.
- **Vitamin B12 and folate** should be replaced when deficient.
- **Erythropoiesis-stimulating agents** have a role in selected patients, such as those with chronic kidney disease or who decline transfusion, but are costly and carry thrombotic risks.
- **Transfusion** before elective surgery should be reserved for severe symptomatic anaemia when there is no time to correct the cause.

Major elective surgery in a patient with untreated, correctable anaemia should generally be postponed. Urgent cancer surgery should not be postponed for long; intravenous iron given in the weeks before surgery is a practical compromise.`,
        },
        {
          title: `Sickle cell disease`,
          content: `Nigeria has the largest population of people with sickle cell disease in the world, and every surgical patient of African descent with unknown genotype should be tested by haemoglobin electrophoresis or an equivalent method before elective surgery. Patients with sickle cell anaemia (HbSS) and related disorders (HbSC, HbS-beta thalassaemia) are at risk of perioperative vaso-occlusive crisis, acute chest syndrome, stroke, infection and death. Triggers include hypoxaemia, dehydration, hypothermia, acidosis, pain, infection and venous stasis.

Assessment includes the frequency and severity of crises, previous acute chest syndrome, stroke, transfusion history and alloantibodies, baseline haemoglobin, renal and hepatic function, and pulmonary hypertension. Planning should be shared with the haematology team and include:

- **Preoperative transfusion**: the TAPS trial (Howard and colleagues, 2013) showed that in patients with HbSS or HbS-beta-zero thalassaemia having low- or medium-risk surgery, simple transfusion to a haemoglobin of about 100 g/L before surgery significantly reduced clinically important complications, chiefly acute chest syndrome. Patients with high baseline haemoglobin, or those having high-risk surgery, may need partial exchange transfusion rather than top-up, to avoid hyperviscosity. Practice for minor procedures and for HbSC disease varies, and local haematology advice should be sought.
- **Physiological care**: avoid prolonged fasting (give intravenous fluids during the fast), keep the patient warm, give supplemental oxygen, provide excellent analgesia, use incentive spirometry and mobilise early, and give thromboprophylaxis where indicated.
- **Avoid tourniquets** where possible, or use them only with great care.

Sickle cell trait (HbAS) does not usually require special measures, although hypoxaemia, dehydration and acidosis should still be avoided.`,
        },
        {
          title: `Bleeding risk and anticoagulants`,
          content: `A structured bleeding history (previous surgery, dental extraction, childbirth, menorrhagia, easy bruising, family history) is more useful than routine coagulation screening, which has poor predictive value in patients without a suggestive history. Coagulation tests are indicated for patients with a bleeding history, liver disease, sepsis, malnutrition or anticoagulant therapy.

| Agent | Typical preoperative interruption | Notes |
|---|---|---|
| Warfarin | Stop 5 days before surgery | Check INR the day before; if 1.5 or more, oral vitamin K 1–5 mg is commonly given; most procedures proceed once INR is below 1.5 |
| Apixaban, rivaroxaban, edoxaban | About 1 day for low and 2 days for high bleeding risk procedures | Longer with renal impairment; no bridging needed (PAUSE study) |
| Dabigatran | About 1–2 days with good renal function; longer as creatinine clearance falls | Highly renally excreted |
| Aspirin | Usually continue, especially with stents or secondary prevention | Stop for neurosurgery, posterior eye or other procedures where minor bleeding is catastrophic |
| Clopidogrel | Stop 5 days before if bleeding risk requires | Never stop without considering stent timing |
| Ticagrelor | Stop 3–5 days before | Guidelines differ slightly |
| Prasugrel | Stop 7 days before | |
| Therapeutic low molecular weight heparin | Last dose 24 hours before surgery | Prophylactic doses usually 12 hours before neuraxial block |

Bridging anticoagulation with heparin is now used much less often. The BRIDGE trial (2015) showed that in patients with atrial fibrillation, bridging did not reduce arterial thromboembolism and doubled major bleeding. Bridging is still considered for very high thrombotic risk, such as a mechanical mitral valve, older-generation mechanical aortic valves, or venous thromboembolism within the previous 3 months. Decisions should be individualised and the plan written down, including when to restart anticoagulation after surgery.`,
        },
      ],
    },
    {
      title: `Renal, Hepatic, Neurological and Nutritional Assessment`,
      content: `Several other organ systems and conditions influence perioperative risk and require a specific plan.`,
      subsections: [
        {
          title: `Chronic kidney disease`,
          content: `Chronic kidney disease increases the risk of cardiovascular events, acute kidney injury, bleeding (uraemic platelet dysfunction), hyperkalaemia, fluid overload, drug toxicity and infection. Assessment includes the cause and stage of disease, estimated glomerular filtration rate, potassium, bicarbonate, haemoglobin, and the plan for dialysis. Patients on haemodialysis should ideally be dialysed the day before surgery, with a check of potassium and fluid status after dialysis; heparin given during dialysis must be considered. Protect arteriovenous fistula arms from cannulation and blood pressure cuffs. Avoid nephrotoxic drugs (non-steroidal anti-inflammatory drugs, aminoglycosides, intravenous contrast where possible) and adjust doses of renally excreted drugs.

Patients at risk of perioperative acute kidney injury (older age, diabetes, heart failure, chronic kidney disease, sepsis, major surgery) need a baseline creatinine, a plan to avoid dehydration during fasting, and review of drugs such as ACE inhibitors, angiotensin receptor blockers and diuretics.`,
        },
        {
          title: `Liver disease`,
          content: `Patients with cirrhosis have high perioperative mortality from bleeding, infection, renal failure, encephalopathy and hepatic decompensation. In Nigeria, chronic hepatitis B and C, alcohol and, increasingly, metabolic liver disease are the common causes, and patients may be unaware of their status. Risk can be estimated with the Child–Turcotte–Pugh classification or the Model for End-Stage Liver Disease (MELD) score.

| Parameter | 1 point | 2 points | 3 points |
|---|---|---|---|
| Bilirubin (micromol/L) | Below 34 | 34–50 | Above 50 |
| Albumin (g/L) | Above 35 | 28–35 | Below 28 |
| INR | Below 1.7 | 1.7–2.3 | Above 2.3 |
| Ascites | None | Mild or controlled | Moderate to severe or refractory |
| Encephalopathy | None | Grade I–II | Grade III–IV |

Class A scores 5–6 points, class B 7–9 and class C 10–15. Older series of abdominal surgery in cirrhosis reported mortality of roughly 10% in class A, 30% in class B and over 75% in class C. Elective surgery is generally reasonable in class A, needs careful consideration and optimisation in class B, and is usually contraindicated in class C. Acute hepatitis is a contraindication to elective surgery. Optimisation includes treatment of ascites, correction of coagulopathy and thrombocytopenia close to surgery, nutritional support and avoidance of sedatives that precipitate encephalopathy.`,
        },
        {
          title: `Neurological conditions`,
          content: `**Stroke and transient ischaemic attack**: perioperative stroke risk is increased for several months after a stroke. A large Danish cohort study (2014) found that the risk of major adverse cardiovascular events was markedly raised if surgery took place within 9 months of stroke, with the highest risk in the first 3 months. The ESC 2022 guideline recommends delaying elective non-cardiac surgery for at least 3 months after stroke or transient ischaemic attack. Patients with recent symptomatic carotid stenosis should have it assessed and treated first where appropriate.

**Epilepsy**: continue antiepileptic drugs including on the morning of surgery, give them intravenously if the oral route is interrupted, and record seizure frequency and type.

**Parkinson disease**: give levodopa preparations on time, as omission leads to rigidity, swallowing difficulty and, rarely, a neuroleptic malignant-like syndrome. Avoid dopamine antagonists such as metoclopramide and prochlorperazine.

**Neuromuscular disease** (myasthenia gravis, muscular dystrophies) requires anaesthetic consultation because of sensitivity to neuromuscular blocking drugs and the risk of postoperative respiratory failure.

**Cognitive impairment**: document baseline cognition, as it predicts postoperative delirium and guides consent.`,
        },
        {
          title: `HIV and other infections`,
          content: `Patients living with HIV should continue antiretroviral therapy throughout the perioperative period, missing as few doses as possible, because interruption risks viral rebound and resistance. Assess CD4 count and viral load where available, look for opportunistic infection, and check for drug interactions with anaesthetic and analgesic agents (some protease inhibitors and boosters inhibit hepatic enzymes). Well-controlled HIV is not in itself a reason to withhold surgery. Universal precautions apply to all patients regardless of known status. Hepatitis B status matters both for the patient's liver and for occupational safety; staff should be vaccinated.`,
        },
        {
          title: `Nutrition`,
          content: `Malnutrition is common among surgical patients in our setting, particularly in those with gastrointestinal cancer, obstruction, chronic infection, burns and long hospital stays. It impairs wound healing and immunity, increases anastomotic leak and infection, and prolongs stay. Screen every patient with a validated tool such as the Malnutrition Universal Screening Tool (MUST) or the Nutritional Risk Screening 2002 (NRS-2002), using body mass index, unintentional weight loss and reduced intake. Serum albumin is a strong marker of risk but reflects inflammation and illness rather than nutritional state alone.

The European Society for Clinical Nutrition and Metabolism (ESPEN) recommends that patients at severe nutritional risk receive nutritional therapy, preferably enteral, for 7–14 days before major surgery, even if this means delaying the operation. Oral nutritional supplements and, where needed, tube feeding are inexpensive compared with the cost of complications. The detail of nutritional support is covered in neighbouring library articles.`,
        },
      ],
    },
    {
      title: `Preoperative Investigations`,
      content: `Routine "screening" batteries of tests in healthy patients rarely detect unsuspected disease that changes management. They generate false-positive results, cause delays and cancellations, increase cost (often paid out of pocket by Nigerian patients), and occasionally lead to harm from further investigation. The modern approach, reflected in the NICE guideline NG45 (2016), is selective testing based on the patient's ASA class and comorbidity and on the grade of surgery.`,
      subsections: [
        {
          title: `Principles of selective testing`,
          content: `A test should be requested only if it answers a clinical question: will the result change the decision to operate, the anaesthetic or surgical plan, or the perioperative care? Recent valid results (generally within the last few months, if the patient's condition is unchanged) need not be repeated.

| Test | Main indications before elective surgery |
|---|---|
| Full blood count | Major or complex surgery; moderate surgery in ASA III and above; suspected anaemia, bleeding, infection; chronic disease; expected blood loss |
| Urea, creatinine and electrolytes | ASA II and above for intermediate or major surgery; renal disease, diabetes, hypertension, heart failure; diuretics, ACE inhibitors, ARBs, NSAIDs; risk of AKI |
| Blood glucose and HbA1c | Known diabetes (HbA1c if not done in the last 3 months); suspected diabetes; obesity, steroid therapy |
| Coagulation screen | Bleeding history, liver disease, anticoagulant therapy, sepsis, malnutrition; not routine otherwise |
| Liver function tests | Known or suspected liver disease, jaundice, alcohol misuse, planned hepatobiliary surgery |
| Haemoglobin genotype | Patients of African descent of unknown genotype before general anaesthesia or major surgery (strongly recommended in Nigerian practice) |
| Pregnancy test | Offered to all women who may be pregnant, with their consent |
| Group and save or crossmatch | According to the expected blood loss and the hospital's maximum surgical blood ordering schedule |
| ECG | Cardiovascular, renal or diabetic disease, or relevant symptoms, before intermediate or major surgery; not for asymptomatic patients having minor surgery |
| Chest radiograph | Respiratory symptoms or signs, suspected tuberculosis or malignancy, thoracic surgery; not routine |
| Echocardiography | Murmur suggestive of significant valve disease, symptoms or signs of heart failure, poor functional capacity before high-risk surgery |
| HIV and hepatitis serology | With consent, according to clinical indication and local policy |
| Urinalysis | Suspected urinary infection, before urological or prosthetic procedures, diabetes screening; dipstick is cheap and useful |`,
        },
        {
          title: `Interpreting common abnormal results`,
          content: `- **Low haemoglobin**: establish the cause and severity; see the anaemia section. Do not simply transfuse to a number and proceed if there is time to treat the cause.
- **High white cell count**: look for infection (including at the surgical site), recent steroid therapy, or a haematological disorder. Elective surgery, especially implant surgery, is postponed if there is untreated infection.
- **Low platelets**: below about 50 x 10^9/L most surgery carries increased bleeding risk; below about 80 x 10^9/L neuraxial anaesthesia is generally avoided. Look for liver disease, hypersplenism, sepsis, HIV, drugs and marrow failure.
- **Raised creatinine**: compare with previous values, distinguish acute from chronic kidney injury, look for dehydration and nephrotoxins, and adjust drug doses.
- **Potassium**: above about 5.5 mmol/L or below about 3.0 mmol/L should generally be corrected before elective anaesthesia because of arrhythmia risk; mild hypokalaemia in a stable patient on diuretics is a judgement call.
- **Hyponatraemia**: chronic mild hyponatraemia is common; acute or severe hyponatraemia (below about 125–130 mmol/L) needs investigation and slow correction before elective surgery.
- **Prolonged INR or APTT**: confirm with a repeat sample, look for anticoagulants and liver disease, and consider vitamin K deficiency in malnourished or jaundiced patients.
- **ECG abnormalities**: new atrial fibrillation needs rate control and an anticoagulation decision; new left bundle branch block, pathological Q waves or ischaemic changes in a symptomatic patient need cardiology review before elective surgery.`,
        },
      ],
    },
    {
      title: `Perioperative Medicine Management and Fasting`,
      content: `Mistakes with long-term medicines are a frequent and avoidable cause of harm and cancellation. Each medicine should be reviewed individually and a written instruction given to the patient and the ward.`,
      subsections: [
        {
          title: `Which medicines to continue or stop`,
          content: `| Medicine group | Usual plan | Reason |
|---|---|---|
| Beta-blockers, calcium channel blockers, nitrates, statins | Continue including on the morning of surgery | Withdrawal causes rebound tachycardia, ischaemia or hypertension |
| ACE inhibitors and angiotensin receptor blockers | Commonly omitted for 24 hours before surgery, but practice varies; often continued in heart failure | Associated with intraoperative hypotension; guidelines differ |
| Diuretics | Usually omitted on the morning of surgery unless needed for heart failure | Hypovolaemia and electrolyte disturbance |
| Inhalers and asthma medicines | Continue and bring to hospital | Prevent bronchospasm |
| Antiepileptics, antiparkinsonian drugs, antiretrovirals | Continue, minimise missed doses | Seizures, rigidity, viral rebound |
| Corticosteroids | Continue and add perioperative cover if at risk | Adrenal crisis |
| Thyroxine and antithyroid drugs | Continue | Long half-life of thyroxine but continue anyway; maintain control |
| Combined oral contraceptive pill and HRT | Consider stopping 4 weeks before major surgery or surgery with prolonged immobilisation, with alternative contraception; otherwise give VTE prophylaxis | Venous thromboembolism risk |
| Anticoagulants and antiplatelets | Individualised plan (see haematology section) | Balance bleeding against thrombosis |
| Oral hypoglycaemics and insulin | Specific plan (see diabetes section) | Hypoglycaemia, ketoacidosis |
| Monoamine oxidase inhibitors | Discuss with anaesthetist and psychiatrist; do not stop abruptly without advice | Interaction with pethidine and indirect sympathomimetics |
| Lithium | Often withheld 24 hours before major surgery; check levels | Toxicity with dehydration and renal impairment |
| Herbal and traditional remedies | Ask about them; generally stop about 2 weeks before major surgery | Unknown effects on bleeding, glucose and liver |`,
        },
        {
          title: `Fasting guidance`,
          content: `The aim of preoperative fasting is to reduce the volume of gastric contents and the risk of pulmonary aspiration during anaesthesia, without causing unnecessary dehydration, hypoglycaemia, discomfort and catabolism. Prolonged "nil by mouth from midnight" fasting is outdated and harmful, yet it remains common practice, often because of uncertainty about list order.

| Ingested material | Minimum fasting period (ASA guidance, healthy patients, elective surgery) |
|---|---|
| Clear fluids (water, clear juice without pulp, black tea or coffee, carbohydrate drinks) | 2 hours |
| Breast milk | 4 hours |
| Infant formula | 6 hours |
| Non-human milk | 6 hours |
| Light meal | 6 hours |
| Fried or fatty food, meat | 8 hours or more |

European paediatric guidance (ESAIC and associated societies) now allows children clear fluids up to 1 hour before anaesthesia, and many centres have adopted this. Chewing gum should be discarded, but chewing alone is not a reason to cancel surgery in most guidance. Patients with delayed gastric emptying (diabetic gastroparesis, bowel obstruction, pregnancy at term, opioid use, recent trauma, GLP-1 receptor agonists) may have a full stomach whatever the fasting time, and need a rapid sequence induction or other precautions.

Wards should be encouraged to give clear fluids until 2 hours before the expected time of surgery, and to give oral fluids or start intravenous fluids if surgery is delayed. Diabetic patients, children, sickle cell patients and older people suffer most from prolonged fasting.`,
        },
      ],
    },
    {
      title: `Consent, Shared Decisions and Prehabilitation`,
      content: `Preoperative assessment ends with two tasks: ensuring that the patient understands and agrees to what is proposed, and using the time before surgery to make the patient fitter for it.`,
      subsections: [
        {
          title: `Informed consent`,
          content: `Valid consent requires that the patient has capacity, is given adequate information, and decides voluntarily. The information should include the nature and purpose of the operation, its expected benefits, the material risks (both common and serious), the reasonable alternatives including no treatment, the anaesthetic, the likely recovery, and the possibility of additional procedures such as stoma formation, blood transfusion or a change from laparoscopic to open surgery. The UK Supreme Court ruling in Montgomery v Lanarkshire Health Board (2015) established that the test of what must be disclosed is what a reasonable person in the patient's position, or this particular patient, would consider significant. The same principle of patient-centred disclosure underlies modern professional codes, including those followed in Nigeria.

In practice in our setting, consent often involves the family, and many patients wish relatives to share in decisions. This should be respected, while remembering that the competent adult patient is the person whose consent is required. Language barriers should be addressed with trained interpreters rather than whoever happens to be nearby. Consent should ideally be obtained by someone capable of performing the procedure, well before the patient arrives in theatre, and not in the anaesthetic room after premedication.

Patients who decline blood transfusion (for example Jehovah's Witnesses) should be identified early so that anaemia can be optimised, cell salvage and other blood conservation measures planned, and the patient's documented wishes respected.`,
        },
        {
          title: `Shared decision-making in high-risk surgery`,
          content: `For high-risk patients, especially those who are older, frail or have advanced disease, the question is not only whether the patient can survive the operation but whether the operation will achieve what the patient values. Useful questions include: what are the patient's goals and fears; what outcome would be unacceptable; what is the likely functional state after recovery; and what is the alternative path, including good palliative care? Risk estimates from tools such as NSQIP, NELA or ASOS can make this conversation concrete. The discussion and its conclusions, including any limits on escalation such as resuscitation decisions, should be documented.`,
        },
        {
          title: `Prehabilitation and ERAS`,
          content: `Prehabilitation means improving the patient's physical, nutritional and psychological condition in the weeks before surgery. Multimodal programmes combining aerobic and resistance exercise, nutritional supplementation (especially protein), smoking and alcohol cessation, anaemia correction and psychological support have been shown in several studies to improve functional capacity before surgery and, in some, to reduce complications and length of stay. Simple, low-cost elements (daily walking, breathing exercises, protein-rich diet, stopping smoking) can be delivered anywhere.

Enhanced Recovery After Surgery (ERAS) pathways begin before admission: patient education, nutritional screening, avoidance of prolonged fasting, preoperative carbohydrate drinks in non-diabetic patients, avoidance of routine bowel preparation for many operations, and planning of multimodal opioid-sparing analgesia. Preoperative assessment is the natural point at which to start the pathway.`,
        },
      ],
    },
    {
      title: `Special Groups: Children, Older People and Pregnancy`,
      content: `Children, older people and pregnant women have distinct physiology and risks that alter preoperative assessment.`,
      subsections: [
        {
          title: `Children`,
          content: `Preoperative assessment of a child involves the parents or guardians, who give consent and provide much of the history. Key points include:

- **Birth and developmental history**: prematurity (risk of postoperative apnoea in ex-premature infants, so these infants are usually admitted for monitoring after anaesthesia until a corrected age of about 60 weeks), congenital anomalies, and syndromes associated with cardiac disease or difficult airway.
- **Upper respiratory tract infection**: very common in young children and a frequent cause of cancellation. Children with a simple runny nose and no fever can often proceed. Those with fever, productive cough, wheeze, lower respiratory signs or who are systemically unwell should have elective surgery postponed, usually for 2–4 weeks; airway reactivity may remain increased for several weeks.
- **Weight**: every drug and fluid dose depends on an accurate weight measured on the day.
- **Sickle cell genotype**: should be known before elective surgery in Nigerian children.
- **Nutrition and anaemia**: common in our setting, and malaria should be considered in a febrile or anaemic child.
- **Fasting**: follow paediatric fasting guidance closely and avoid prolonged fasts, which cause hypoglycaemia and dehydration in small children.
- **Vaccination**: recent live vaccines are not generally a contraindication, but local policies vary.
- **Psychological preparation** of the child and parent reduces anxiety and postoperative behaviour change.`,
        },
        {
          title: `Older people`,
          content: `Older people have less physiological reserve, more comorbidity and polypharmacy, and a high incidence of postoperative delirium, falls, pressure injury and loss of independence. Assessment should include frailty, cognition (using a brief screening tool), mood, mobility and falls, continence, nutrition, hearing and vision, social support and advance care wishes. Medication review is essential: many older patients take drugs with anticholinergic or sedative effects that increase delirium risk.

Delirium prevention begins before surgery: correct dehydration, anaemia and electrolyte disturbance, avoid prolonged fasting, ensure glasses and hearing aids accompany the patient, minimise benzodiazepines and anticholinergic drugs, and plan good analgesia. Comprehensive geriatric assessment, where available, improves outcomes in older surgical patients. Age itself is not a contraindication to surgery; physiological state is what matters.`,
        },
        {
          title: `Pregnancy`,
          content: `Non-obstetric surgery in pregnancy is usually for appendicitis, adnexal pathology, cholecystitis, trauma or breast and other cancers. The guiding principle, set out in the American College of Obstetricians and Gynecologists Committee Opinion on non-obstetric surgery in pregnancy, is that a pregnant woman should never be denied indicated surgery, regardless of trimester, because delay (for example in appendicitis) harms both mother and fetus. Elective surgery should be deferred until after delivery, and semi-elective surgery is best timed for the second trimester, when the risk of miscarriage and preterm labour is lowest.

Assessment must take account of the physiological changes of pregnancy: increased cardiac output and blood volume, dilutional anaemia, a hypercoagulable state, increased oxygen consumption with reduced functional residual capacity (rapid desaturation), airway oedema and a higher rate of difficult intubation, delayed gastric emptying and aspiration risk in later pregnancy, and aortocaval compression in the supine position after about 20 weeks (left lateral tilt is needed). An obstetrician should be involved, fetal viability and heart rate documented before and after surgery, and thromboprophylaxis planned. Radiological investigations needed for diagnosis should not be withheld, though ultrasound and MRI are preferred where they answer the question.`,
        },
      ],
    },
    {
      title: `Emergency Surgery`,
      content: `Emergency patients carry the highest perioperative risk and have the least time for assessment, but the principles still apply. In Nigeria a large proportion of major surgery is emergency surgery, much of it in patients who present late.`,
      subsections: [
        {
          title: `A rapid structured assessment`,
          content: `1. Resuscitate and assess in parallel, following an ABCDE approach; identify shock, sepsis, hypoxaemia and altered consciousness.
2. Take a focused history: allergies, medications (especially anticoagulants, insulin and steroids), past medical history, last meal, and events leading to presentation.
3. Perform focused investigations: haemoglobin, electrolytes and creatinine, glucose, blood gas with lactate where available, group and crossmatch, pregnancy test in women of childbearing potential, ECG in older or cardiac patients, and sickle genotype if unknown.
4. Estimate risk (ASA class with the E suffix, and a tool such as NELA or ASOS where applicable) and communicate it to the patient and family.
5. Decide the timing: some conditions need immediate surgery as part of resuscitation (uncontrolled haemorrhage, ruptured ectopic pregnancy), others benefit from a short period of optimisation (correction of hypovolaemia, hyperkalaemia and severe hyperglycaemia in intestinal obstruction), and source control in sepsis should not be delayed beyond a few hours.
6. Plan postoperative care: high-risk patients (estimated mortality of 5% or more) should have consultant surgeon and anaesthetist involvement and a planned critical care or high-dependency bed.`,
        },
        {
          title: `Specific emergency hazards`,
          content: `- **Full stomach**: assume every emergency patient has a full stomach; pass a nasogastric tube in intestinal obstruction before induction and use rapid sequence induction.
- **Anticoagulant reversal**: warfarin is reversed with intravenous vitamin K and prothrombin complex concentrate where available (fresh frozen plasma if not); specific reversal agents exist for dabigatran (idarucizumab) and factor Xa inhibitors (andexanet alfa), but availability in Nigeria is limited.
- **Diabetic patients**: hyperglycaemia and ketoacidosis are common in sepsis; start a variable-rate insulin infusion and correct potassium.
- **Sickle cell patients**: transfusion decisions must be made quickly with haematology input.
- **Elderly patients**: emergency laparotomy in older patients carries high mortality; involve geriatric medicine where possible and discuss goals of care frankly.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the evidence underpinning preoperative assessment comes from well-resourced health systems. Applying it in Nigerian and other West African hospitals requires adaptation, not abandonment.`,
      subsections: [
        {
          title: `Common constraints`,
          content: `- **Late presentation and advanced disease**, often after traditional treatment, so that patients arrive anaemic, malnourished, septic or dehydrated.
- **Out-of-pocket payment**: every test and every day in hospital costs the patient money, which makes unnecessary investigations directly harmful and can make postponement financially impossible.
- **Limited access to investigations** such as echocardiography, stress testing, natriuretic peptides and troponin, and delayed laboratory results.
- **Unreliable blood supply**, so that blood must be arranged in advance and conservation strategies planned.
- **Few high-dependency and intensive care beds**, limiting the safety net after high-risk surgery.
- **Interruptions in power, oxygen and equipment**.
- **High burden of specific conditions**: sickle cell disease, hypertension, diabetes, HIV, hepatitis B, tuberculosis and malaria.`,
        },
        {
          title: `Practical adaptations`,
          content: `- **Strengthen clinical assessment**: a careful history, examination, functional capacity questions and simple scores (ASA, RCRI, ARISCAT, STOP-Bang, frailty) are free and effective.
- **Prioritise cheap high-yield tests**: haemoglobin, genotype, urea and electrolytes, glucose, urinalysis, pregnancy test, ECG for those who need it. Avoid routine chest radiographs and coagulation screens.
- **Start pre-assessment in the surgical outpatient clinic** when the operation is booked, rather than on admission, so that anaemia, hypertension and diabetes can be treated while the patient waits for a theatre date.
- **Use protocols and checklists**: a written pre-assessment form, standard instructions for diabetes and anticoagulants, a maximum surgical blood ordering schedule, and the WHO Surgical Safety Checklist, which was associated with reduced complications and mortality in a multinational study that included low-income hospitals (Haynes and colleagues, 2009).
- **Plan blood early**: ask relatives to donate in advance where that is the local system, correct anaemia, and use tranexamic acid and meticulous surgical technique to reduce loss.
- **Match the patient to the place**: high-risk elective patients should be operated on where critical care is available, or the operation modified.
- **Task sharing**: trained nurses and non-physician anaesthetists can conduct structured pre-assessment with clear criteria for referral to an anaesthetist or physician.
- **Audit**: record cancellations on the day of surgery and their causes; most are preventable, and the data drive improvement.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Preoperative assessment aims to identify risk, optimise the patient, plan perioperative care and support informed consent; it should start when the decision to operate is made, ideally 2–6 weeks before elective surgery.`,
    `Perioperative risk reflects the patient, the operation and the system; ASOS showed that African surgical patients have about twice the global mortality, mainly through failure to rescue after complications.`,
    `The ASA physical status class describes the patient's health, not the risk of the operation, and must be combined with the surgical grade and urgency.`,
    `The Revised Cardiac Risk Index has six factors: high-risk surgery, ischaemic heart disease, heart failure, cerebrovascular disease, insulin-treated diabetes and creatinine above 177 micromol/L.`,
    `Patients with elevated cardiac risk but good functional capacity (4 METs or more) generally need no further cardiac testing; testing is justified only if it will change management.`,
    `Active cardiac conditions (acute coronary syndrome, decompensated heart failure, significant arrhythmia, severe symptomatic valve disease) require postponement of elective surgery.`,
    `Continue beta-blockers and statins, but never start a beta-blocker on the day of surgery; defer elective surgery if blood pressure is 180/110 mmHg or more.`,
    `Stopping smoking at any time helps; the largest benefit follows at least 4–8 weeks of abstinence.`,
    `Diabetic patients need an individual written plan: basal insulin is continued at a reduced dose, SGLT2 inhibitors and sulphonylureas are withheld, and type 1 patients must never have all insulin stopped.`,
    `Anaemia should be detected and treated weeks before major surgery; haemoglobin below 130 g/L is suboptimal in either sex, and iron deficiency is the commonest correctable cause.`,
    `Every Nigerian patient of unknown haemoglobin genotype should be tested before elective surgery; in HbSS, preoperative transfusion to about 100 g/L reduces complications (TAPS trial).`,
    `Warfarin is stopped 5 days before surgery, DOACs 1–2 days or more depending on bleeding risk and renal function, and bridging is reserved for very high thrombotic risk.`,
    `Investigations should be selective and indication-driven; routine chest radiographs and coagulation screens in healthy patients are not recommended.`,
    `Clear fluids are allowed until 2 hours before elective anaesthesia, breast milk 4 hours and solids 6 hours; prolonged fasting is harmful.`,
  ],

  examTips: [
    `When asked "how would you assess this patient for surgery?", structure the answer as identify, optimise, plan and inform, and cover patient, surgical and system factors before listing investigations.`,
    `Learn the ASA classes with one example each and remember the E suffix; examiners frequently ask candidates to classify a patient described in a vignette.`,
    `List all six RCRI factors and the definition of high-risk surgery (intraperitoneal, intrathoracic, suprainguinal vascular); candidates often forget creatinine and insulin-treated diabetes.`,
    `Quote the landmark trials accurately: POISE (beta-blockers started acutely increase death and stroke), BRIDGE (no bridging in atrial fibrillation), TAPS (preoperative transfusion in sickle cell disease) and CARP (no benefit from prophylactic revascularisation).`,
    `In a Nigerian examination, always mention haemoglobin genotype, anaemia correction, blood availability and critical care availability; examiners expect locally relevant answers.`,
    `For investigation questions, justify each test by indication; saying "routine FBC, E&U, chest X-ray and ECG for everyone" signals outdated practice.`,
    `When discussing diabetes, give a drug-by-drug plan, including the SGLT2 ketoacidosis risk and that type 1 patients must always receive insulin.`,
  ],

  clinicalPearls: [
    `Ask "can you climb two flights of stairs without stopping?" rather than "how is your exercise tolerance?"; specific questions about real activities give a far more reliable estimate of functional capacity.`,
    `A patient who cannot exercise because of a painful hip or the surgical condition itself has unknown, not poor, functional capacity; consider other ways of assessing cardiac risk.`,
    `An ejection systolic murmur in an older patient with syncope or exertional chest pain is aortic stenosis until echocardiography proves otherwise; it changes the anaesthetic profoundly.`,
    `Iron-deficiency anaemia in an adult man or a postmenopausal woman is gastrointestinal blood loss until proven otherwise; a right colon cancer may be the real diagnosis.`,
    `Euglycaemic ketoacidosis in a patient on an SGLT2 inhibitor can occur with a near-normal glucose; check ketones in any unwell perioperative patient on these drugs.`,
    `Unexplained hypotension after surgery in a patient on long-term steroids is adrenal crisis until proven otherwise; give hydrocortisone first and investigate later.`,
    `A post-burn neck contracture or a large goitre should be discussed with the anaesthetist at the outpatient booking, not on the morning of surgery.`,
    `The most common preventable cause of cancellation on the day of surgery is something that could have been found and treated at a pre-assessment visit weeks earlier.`,
  ],

  commonMistakes: [
    `Ordering the same battery of tests (FBC, E&U, chest radiograph, ECG, clotting) for every patient regardless of age, health or operation, delaying surgery and increasing cost without benefit.`,
    `Starting a beta-blocker or aggressively lowering blood pressure on the day before or day of surgery, risking intraoperative hypotension, bradycardia and stroke.`,
    `Stopping all insulin in a fasting patient with type 1 diabetes, precipitating diabetic ketoacidosis.`,
    `Stopping clopidogrel or aspirin in a patient with a recent coronary stent without discussion with the cardiologist, risking stent thrombosis.`,
    `Proceeding with major elective surgery in a patient with untreated iron-deficiency anaemia, then transfusing scarce blood to compensate.`,
    `Failing to check haemoglobin genotype before elective surgery in a Nigerian patient, and discovering sickle cell disease only when acute chest syndrome develops after surgery.`,
    `Keeping patients nil by mouth from midnight regardless of the time of surgery, causing dehydration, hypoglycaemia and distress, especially in children and diabetic patients.`,
    `Obtaining consent hurriedly in the anaemic, premedicated patient in the anaesthetic room, without discussing alternatives or material risks.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery. Eur Heart J. 2022;43(39):3826–3924.`,
    `Fleisher LA, Fleischmann KE, Auerbach AD, et al. 2014 ACC/AHA guideline on perioperative cardiovascular evaluation and management of patients undergoing noncardiac surgery. Circulation. 2014;130(24):e278–e333.`,
    `Lee TH, Marcantonio ER, Mangione CM, et al. Derivation and prospective validation of a simple index for prediction of cardiac risk of major noncardiac surgery. Circulation. 1999;100(10):1043–1049.`,
    `Biccard BM, Madiba TE, Kluyts HL, et al. Perioperative patient outcomes in the African Surgical Outcomes Study: a 7-day prospective observational cohort study. Lancet. 2018;391(10130):1589–1598.`,
    `National Institute for Health and Care Excellence. Routine preoperative tests for elective surgery (NICE guideline NG45). London: NICE; 2016.`,
    `American Society of Anesthesiologists. Practice guidelines for preoperative fasting and the use of pharmacologic agents to reduce the risk of pulmonary aspiration: application to healthy patients undergoing elective procedures. Anesthesiology. 2017;126(3):376–393.`,
    `Canet J, Gallart L, Gomar C, et al. Prediction of postoperative pulmonary complications in a population-based surgical cohort. Anesthesiology. 2010;113(6):1338–1350.`,
    `Wijeysundera DN, Pearse RM, Shulman MA, et al. Assessment of functional capacity before major non-cardiac surgery: an international, prospective cohort study. Lancet. 2018;391(10140):2631–2640.`,
    `POISE Study Group. Effects of extended-release metoprolol succinate in patients undergoing non-cardiac surgery (POISE trial): a randomised controlled trial. Lancet. 2008;371(9627):1839–1847.`,
    `Douketis JD, Spyropoulos AC, Kaatz S, et al. Perioperative bridging anticoagulation in patients with atrial fibrillation. N Engl J Med. 2015;373(9):823–833.`,
    `Howard J, Malfroy M, Llewelyn C, et al. The Transfusion Alternatives Preoperatively in Sickle Cell Disease (TAPS) study: a randomised, controlled, multicentre clinical trial. Lancet. 2013;381(9870):930–938.`,
    `Muñoz M, Acheson AG, Auerbach M, et al. International consensus statement on the peri-operative management of anaemia and iron deficiency. Anaesthesia. 2017;72(2):233–247.`,
    `Woodcock T, Barker P, Daniel S, et al. Guidelines for the management of glucocorticoids during the peri-operative period for patients with adrenal insufficiency. Anaesthesia. 2020;75(5):654–663.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med. 2009;360(5):491–499.`,
    `Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386(9993):569–624.`,
    `Douketis JD, Spyropoulos AC, Duncan J, et al. Perioperative management of patients with atrial fibrillation receiving a direct oral anticoagulant (PAUSE). JAMA Intern Med. 2019;179(11):1469–1478.`,
    `Hartle A, McCormack T, Carlisle J, et al. The measurement of adult blood pressure and management of hypertension before elective surgery: joint guidelines from the Association of Anaesthetists of Great Britain and Ireland and the British Hypertension Society. Anaesthesia. 2016;71(3):326–337.`,
    `Centre for Perioperative Care. Guideline for perioperative care for people with diabetes mellitus undergoing elective and emergency surgery. London: CPOC; 2021.`,
    `Thompson A, Fleischmann KE, Smilowitz NR, et al. 2024 AHA/ACC/ACS/ASNC/HRS/SCA/SCCT/SCMR/SVM guideline for perioperative cardiovascular management for noncardiac surgery. Circulation. 2024.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 58-year-old man with type 2 diabetes controlled on metformin and well-controlled hypertension on amlodipine is listed for elective open inguinal hernia repair. He is a current smoker with no other illness and walks 3 km to his farm daily. What is his ASA physical status class?`,
      options: [`ASA I`, `ASA III`, `ASA II`, `ASA IV`, `ASA IIE`],
      correctAnswer: 2,
      explanation: `ASA II describes mild systemic disease without substantive functional limitation, such as well-controlled diabetes or hypertension and current smoking; this man fits exactly. ASA I is a healthy non-smoker without disease. ASA III requires severe systemic disease with functional limitation, such as poorly controlled diabetes or COPD. ASA IV implies a constant threat to life. The E suffix denotes emergency surgery, which an elective hernia repair is not.`,
    },
    {
      id: 'q2',
      question: `A 66-year-old woman is listed for elective open right hemicolectomy. She had a myocardial infarction 4 years ago, takes insulin for diabetes, and her creatinine is 150 micromol/L. She has no heart failure or cerebrovascular disease. What is her Revised Cardiac Risk Index score?`,
      options: [`3`, `2`, `4`, `1`, `5`],
      correctAnswer: 0,
      explanation: `She scores one point each for high-risk (intraperitoneal) surgery, ischaemic heart disease (previous myocardial infarction) and insulin-treated diabetes, giving 3. Her creatinine of 150 micromol/L is below the RCRI threshold of 177 micromol/L (2 mg/dL), so it does not score; counting it would give 4. Age is not an RCRI factor. Forgetting that intraperitoneal surgery itself scores is the usual reason candidates choose 2.`,
    },
    {
      id: 'q3',
      question: `A 70-year-old man with two RCRI risk factors is listed for elective laparoscopic anterior resection. He has no chest pain or breathlessness and reports that he climbs three flights of stairs at his church every Sunday without stopping. What is the most appropriate next step in cardiac assessment?`,
      options: [
        `Arrange dobutamine stress echocardiography`,
        `Refer for coronary angiography`,
        `Start bisoprolol on the morning of surgery`,
        `Request cardiopulmonary exercise testing`,
        `Proceed to surgery without further cardiac testing`,
      ],
      correctAnswer: 4,
      explanation: `Patients with elevated clinical risk who have good functional capacity (4 METs or more, such as climbing two or more flights of stairs) can generally proceed without further cardiac testing, because testing rarely changes management. Stress imaging and angiography are reserved for poor or unknown capacity where results would alter care. Starting a beta-blocker on the day of surgery increased death and stroke in POISE. Cardiopulmonary exercise testing adds little when capacity is clearly good.`,
    },
    {
      id: 'q4',
      question: `A 52-year-old woman attends the pre-assessment clinic three weeks before an elective total abdominal hysterectomy for fibroids. Her blood pressure on three readings is 186/114 mmHg. She has no symptoms and has never been treated. What is the best management?`,
      options: [
        `Proceed with surgery and treat the blood pressure afterwards`,
        `Postpone surgery, start antihypertensive treatment and reassess before rebooking`,
        `Admit the day before surgery and give intravenous labetalol to normalise the blood pressure`,
        `Proceed with surgery under spinal anaesthesia to avoid hypertensive responses`,
        `Start high-dose metoprolol on the day of surgery`,
      ],
      correctAnswer: 1,
      explanation: `A sustained pressure of 180/110 mmHg or more at pre-assessment is an indication to defer elective surgery, treat the hypertension and look for end-organ damage before rebooking. Proceeding untreated exposes her to labile pressure, ischaemia and stroke. Rapid intravenous lowering the day before risks hypoperfusion and intraoperative hypotension. Spinal anaesthesia does not remove the risk and can cause profound hypotension. Acute high-dose metoprolol increased stroke and death in the POISE trial.`,
    },
    {
      id: 'q5',
      question: `A 62-year-old man had a drug-eluting stent inserted for stable angina 6 weeks ago and takes aspirin and clopidogrel. He is listed for elective cholecystectomy for symptomatic gallstones without complications. What is the most appropriate plan?`,
      options: [
        `Stop both antiplatelet drugs 7 days before surgery and proceed`,
        `Stop clopidogrel 5 days before surgery and bridge with low molecular weight heparin`,
        `Proceed with surgery on dual antiplatelet therapy next week`,
        `Defer elective surgery until about 6 months after the stent, continuing dual antiplatelet therapy, after discussion with the cardiologist`,
        `Stop aspirin and continue clopidogrel alone, then proceed`,
      ],
      correctAnswer: 3,
      explanation: `After elective PCI, the ESC advises deferring elective non-cardiac surgery until about 6 months, because premature withdrawal of dual antiplatelet therapy risks catastrophic stent thrombosis. Uncomplicated gallstone disease can wait. Stopping both drugs at 6 weeks is dangerous. Heparin bridging does not protect against stent thrombosis. Operating on dual therapy for a non-urgent operation adds bleeding risk unnecessarily. Aspirin is the drug usually continued, not the one stopped.`,
    },
    {
      id: 'q6',
      question: `A 24-year-old woman with sickle cell anaemia (HbSS), steady-state haemoglobin 75 g/L, is listed for elective laparoscopic cholecystectomy. She has had two previous episodes of acute chest syndrome. What preoperative measure has been shown in a randomised trial to reduce perioperative complications in this situation?`,
      options: [
        `Simple transfusion to a haemoglobin of about 100 g/L before surgery`,
        `Exchange transfusion to reduce HbS below 10%`,
        `Hydroxyurea started one week before surgery`,
        `No transfusion, with intravenous fluids and oxygen only`,
        `Transfusion to a haemoglobin of 140 g/L`,
      ],
      correctAnswer: 0,
      explanation: `The TAPS trial showed that in HbSS or HbS-beta-zero patients having low- or medium-risk surgery, preoperative simple transfusion to about 100 g/L reduced clinically important complications, mainly acute chest syndrome. An earlier randomised trial (Vichinsky, 1995) found aggressive transfusion to lower HbS no better than simple transfusion to about 100 g/L and associated with more transfusion complications. Starting hydroxyurea a week before has no proven immediate benefit. No transfusion was the inferior arm in TAPS. A haemoglobin of 140 g/L causes dangerous hyperviscosity.`,
    },
    {
      id: 'q7',
      question: `A 45-year-old woman with type 1 diabetes on basal-bolus insulin (glargine at night, aspart with meals) is first on a morning list for elective thyroid lobectomy. She is expected to eat lunch. What is the most appropriate insulin plan?`,
      options: [
        `Omit all insulin from the evening before surgery`,
        `Give the usual glargine dose and the usual morning aspart dose`,
        `Give glargine at about 80% of the usual dose the evening before, omit the morning aspart, and monitor capillary glucose`,
        `Stop glargine and start a sliding scale of subcutaneous soluble insulin`,
        `Omit glargine but give the morning aspart dose with a glucose drink`,
      ],
      correctAnswer: 2,
      explanation: `Basal insulin must be continued in type 1 diabetes, usually reduced by about 20%, while prandial insulin is omitted when the meal is missed; capillary glucose is monitored and normal treatment resumes with lunch. Omitting all insulin risks ketoacidosis within hours. Giving the usual aspart while fasting risks hypoglycaemia. Replacing basal insulin with a reactive sliding scale leaves the patient without background insulin. Omitting glargine removes the essential basal component.`,
    },
    {
      id: 'q8',
      question: `A 55-year-old man takes empagliflozin and metformin for type 2 diabetes and is listed for elective open inguinal hernia repair. Two days after surgery he becomes nauseated, tachypnoeic and drowsy. Capillary glucose is 9 mmol/L and venous pH 7.18 with a high anion gap. What is the most likely diagnosis?`,
      options: [
        `Lactic acidosis from metformin`,
        `Hyperosmolar hyperglycaemic state`,
        `Postoperative sepsis with septic shock`,
        `Acute adrenal insufficiency`,
        `Euglycaemic diabetic ketoacidosis related to the SGLT2 inhibitor`,
      ],
      correctAnswer: 4,
      explanation: `SGLT2 inhibitors can cause ketoacidosis with near-normal glucose, especially with fasting and surgical stress, which is why they are withheld before surgery. A high anion gap acidosis with modest glucose fits; ketones should be measured. Metformin lactic acidosis is rare and usually needs renal failure or shock. Hyperosmolar state has very high glucose without marked acidosis. Sepsis and adrenal crisis cause hypotension as the dominant feature rather than this metabolic picture.`,
    },
    {
      id: 'q9',
      question: `A 60-year-old woman with rheumatoid arthritis has taken prednisolone 10 mg daily for two years. She is listed for elective total knee replacement under spinal anaesthesia. What is the recommended corticosteroid plan?`,
      options: [
        `Stop prednisolone 3 days before surgery to reduce infection risk`,
        `Give her usual prednisolone, plus hydrocortisone 100 mg intravenously at the start of surgery followed by continued cover until she can resume oral steroids`,
        `No additional steroid is needed because spinal anaesthesia does not trigger a stress response`,
        `Give dexamethasone 4 mg orally the night before surgery only`,
        `Double the prednisolone for one week before surgery and then stop it`,
      ],
      correctAnswer: 1,
      explanation: `Patients taking 5 mg or more of prednisolone for over 4 weeks may have adrenal suppression. Current guidance is to continue the usual dose and add hydrocortisone 100 mg intravenously at induction, with continued cover for major surgery such as joint replacement. Stopping steroids risks adrenal crisis. Regional anaesthesia does not abolish the surgical stress response. A single dexamethasone dose the night before is inadequate. Doubling then stopping is illogical and dangerous.`,
    },
    {
      id: 'q10',
      question: `A 71-year-old man with atrial fibrillation (CHA2DS2-VASc score 3) on warfarin, INR 2.4, with no previous stroke or valve disease, is listed for elective transurethral resection of the prostate. What is the most appropriate anticoagulation plan?`,
      options: [
        `Continue warfarin without interruption`,
        `Stop warfarin 2 days before surgery`,
        `Stop warfarin 5 days before and bridge with therapeutic low molecular weight heparin`,
        `Stop warfarin 5 days before surgery without bridging, check the INR the day before, and restart after haemostasis is secure`,
        `Switch to aspirin 300 mg daily for a week before surgery`,
      ],
      correctAnswer: 3,
      explanation: `For atrial fibrillation without very high thrombotic risk, warfarin is stopped 5 days before a high-bleeding-risk procedure such as TURP, the INR checked the day before, and anticoagulation restarted when haemostasis allows. The BRIDGE trial showed that bridging in atrial fibrillation did not reduce thromboembolism and doubled major bleeding. Continuing warfarin is unsafe for TURP. Two days is too short for the INR to normalise. Aspirin is not an adequate substitute.`,
    },
    {
      id: 'q11',
      question: `A 48-year-old woman is listed for elective total abdominal hysterectomy in 5 weeks. Her haemoglobin is 92 g/L, MCV 68 fL and ferritin 6 micrograms/L. She cannot tolerate oral iron. What is the most appropriate management?`,
      options: [
        `Transfuse two units of blood on the day before surgery and proceed`,
        `Give intravenous iron now and recheck the haemoglobin before surgery`,
        `Proceed as planned, as the hysterectomy will stop the bleeding`,
        `Start erythropoietin injections and proceed in 5 weeks`,
        `Cancel surgery indefinitely until the haemoglobin is normal on oral iron`,
      ],
      correctAnswer: 1,
      explanation: `She has iron-deficiency anaemia with time to correct it. Intravenous iron raises haemoglobin within 2–4 weeks, avoids transfusion and is the standard of patient blood management when oral iron fails or time is short. Routine preoperative transfusion of a correctable anaemia wastes scarce blood and carries risk. Proceeding with a haemoglobin of 92 g/L before surgery with significant blood loss is unwise. Erythropoietin without iron repletion will not work. Indefinite cancellation ignores the effective intravenous option.`,
    },
    {
      id: 'q12',
      question: `A healthy 30-year-old man (ASA I) is listed for excision of a 2 cm lipoma on his back under local anaesthesia. Which preoperative investigation is indicated?`,
      options: [
        `Full blood count and electrolytes`,
        `Chest radiograph`,
        `Twelve-lead ECG`,
        `Coagulation screen`,
        `No routine investigation is required`,
      ],
      correctAnswer: 4,
      explanation: `For a healthy patient having minor surgery, selective testing guidance such as NICE NG45 recommends no routine investigations, because they rarely change management and generate false positives, delay and cost. A full blood count is indicated for major surgery or suspected anaemia. A chest radiograph needs respiratory symptoms or signs. An ECG is reserved for cardiovascular, renal or diabetic disease before larger operations. A coagulation screen without a bleeding history has poor predictive value.`,
    },
    {
      id: 'q13',
      question: `A 4-year-old boy is listed for elective inguinal herniotomy. On the morning of surgery his mother reports a clear runny nose for two days. He is afebrile, playful, with a clear chest and normal oxygen saturation. What is the most appropriate decision?`,
      options: [
        `Proceed with surgery, with the anaesthetist aware of the mild upper respiratory symptoms`,
        `Cancel surgery and rebook in 6 weeks`,
        `Request a chest radiograph before deciding`,
        `Give oral amoxicillin and operate the following day`,
        `Cancel surgery and start nebulised salbutamol`,
      ],
      correctAnswer: 0,
      explanation: `A child with a simple runny nose, no fever, a clear chest and normal behaviour can usually proceed, with the anaesthetist aware of slightly increased airway reactivity. Postponement for 2–4 weeks is advised for fever, productive cough, wheeze, chest signs or systemic illness, none present here. A chest radiograph adds nothing with a clear chest. Antibiotics are not indicated for a viral coryza. Salbutamol is not needed without wheeze.`,
    },
    {
      id: 'q14',
      question: `A 46-year-old man with BMI 38 kg/m2, treated hypertension, loud snoring reported by his wife and daytime sleepiness is listed for laparoscopic cholecystectomy. His neck circumference is 44 cm. What is the most appropriate interpretation and plan?`,
      options: [
        `Low risk of sleep apnoea; proceed with standard care`,
        `Cancel surgery until a formal polysomnogram has been obtained`,
        `High risk of obstructive sleep apnoea; plan airway management, opioid-sparing analgesia and postoperative oxygen saturation monitoring`,
        `Give a long-acting benzodiazepine premedication to reduce anxiety`,
        `Intermediate risk; proceed with a morphine infusion for postoperative analgesia`,
      ],
      correctAnswer: 2,
      explanation: `He scores at least 6 on STOP-Bang (snoring, tiredness, pressure, BMI above 35, neck above 40 cm, male), indicating high risk of moderate or severe OSA. The appropriate response is perioperative precautions: airway planning, opioid-sparing and regional analgesia, and postoperative monitoring. Formal sleep studies are rarely required before surgery unless severe features are present. Sedative premedication and morphine infusions increase the risk of postoperative respiratory depression and are hazardous in OSA.`,
    },
    {
      id: 'q15',
      question: `A 68-year-old man with COPD and a recent chest infection 3 weeks ago (now resolved), SpO2 94% on air, is listed for a 3.5-hour open upper abdominal operation. His haemoglobin is 125 g/L. What is his ARISCAT risk category?`,
      options: [
        `Low risk, score below 26`,
        `Intermediate risk, score 26–44`,
        `Very low risk, as the infection has resolved`,
        `High risk, score 45 or more`,
        `Not assessable without spirometry`,
      ],
      correctAnswer: 3,
      explanation: `He scores 3 for age 51–80, 8 for SpO2 91–95%, 17 for respiratory infection in the last month, 15 for upper abdominal incision and 23 for duration over 3 hours, totalling 66, which is high risk (45 or more). Anaemia does not score as haemoglobin exceeds 100 g/L. The infection still counts because it occurred within the month. ARISCAT uses clinical variables only and does not need spirometry.`,
    },
    {
      id: 'q16',
      question: `A 35-year-old woman is listed as first case for elective laparoscopic cholecystectomy at 8 a.m. The ward plans to keep her nil by mouth from midnight. Which advice best reflects current fasting guidance for a healthy adult?`,
      options: [
        `Nil by mouth including water from midnight is correct`,
        `She may eat a light breakfast up to 4 hours before surgery`,
        `She may drink milky tea up to 2 hours before surgery`,
        `She should fast from solids for 12 hours and from clear fluids for 6 hours`,
        `She may take solids until 6 hours and clear fluids until 2 hours before anaesthesia`,
      ],
      correctAnswer: 4,
      explanation: `ASA guidance for healthy adults having elective surgery allows a light meal until 6 hours and clear fluids, including water, black tea or carbohydrate drinks, until 2 hours before anaesthesia. Blanket fasting from midnight causes dehydration and discomfort without reducing aspiration risk. A light meal at 4 hours is too late. Milk is not a clear fluid and needs a 6-hour fast. Twelve-hour and six-hour fasts are outdated and harmful.`,
    },
    {
      id: 'q17',
      question: `A 63-year-old man with cirrhosis from chronic hepatitis B has bilirubin 45 micromol/L, albumin 30 g/L, INR 1.9, mild ascites controlled by diuretics, and no encephalopathy. He has a symptomatic but uncomplicated umbilical hernia. What is his Child–Pugh class?`,
      options: [`Class A, 6 points`, `Class C, 10 points`, `Class B, 9 points`, `Class A, 5 points`, `Class C, 12 points`],
      correctAnswer: 2,
      explanation: `He scores 2 for bilirubin 34–50 micromol/L, 2 for albumin 28–35 g/L, 2 for INR 1.7–2.3, 2 for mild controlled ascites and 1 for no encephalopathy, giving 9 points, class B. Class A needs 5–6 points and class C 10 or more. Class B carries substantially increased surgical mortality, so elective repair needs careful optimisation, particularly of ascites, and discussion of risk; it is not a routine operation in this patient.`,
    },
    {
      id: 'q18',
      question: `A 67-year-old woman had an ischaemic stroke 6 weeks ago with good recovery. She is listed for elective total hip replacement for osteoarthritis. What is the most appropriate advice?`,
      options: [
        `Defer elective surgery for at least 3 months after the stroke, and preferably longer`,
        `Proceed as planned, as she has recovered well`,
        `Proceed but stop her aspirin 7 days beforehand`,
        `Proceed under spinal anaesthesia, which removes the stroke risk`,
        `Cancel surgery permanently because of the stroke`,
      ],
      correctAnswer: 0,
      explanation: `Risk of perioperative stroke and cardiovascular events is markedly raised for months after a stroke, highest in the first 3 months and still elevated to about 9 months in Danish cohort data. The ESC recommends deferring elective non-cardiac surgery for at least 3 months. Good recovery does not remove the risk. Stopping secondary prevention adds risk. Regional anaesthesia does not abolish it. Permanent cancellation denies benefit from a valuable elective operation.`,
    },
    {
      id: 'q19',
      question: `A 29-year-old Nigerian woman with unknown haemoglobin genotype is listed for elective excision of a breast fibroadenoma under general anaesthesia. Her haemoglobin is 112 g/L. Which preoperative test is most important to add?`,
      options: [`Chest radiograph`, `Coagulation screen`, `Liver function tests`, `Haemoglobin electrophoresis (genotype)`, `Twelve-lead ECG`],
      correctAnswer: 3,
      explanation: `In Nigeria the prevalence of sickle cell disease and trait is high, and an undiagnosed haemoglobinopathy changes perioperative management profoundly, from transfusion decisions to oxygenation, hydration and tourniquet use. Genotype is therefore a standard test before elective general anaesthesia when unknown. A chest radiograph, ECG, coagulation screen or liver tests are not indicated in a healthy young woman without symptoms, signs or a suggestive history for minor surgery.`,
    },
    {
      id: 'q20',
      question: `A 76-year-old man with a recent syncopal episode on exertion and an ejection systolic murmur radiating to the carotids is listed for elective open inguinal hernia repair. What is the most appropriate next step?`,
      options: [
        `Proceed under spinal anaesthesia`,
        `Arrange transthoracic echocardiography and cardiology review before surgery`,
        `Arrange a chest radiograph and proceed if normal`,
        `Start a beta-blocker and proceed the next week`,
        `Proceed with surgery as the operation is low risk`,
      ],
      correctAnswer: 1,
      explanation: `Exertional syncope with an ejection systolic murmur radiating to the carotids suggests severe symptomatic aortic stenosis, an active cardiac condition requiring echocardiography and cardiology assessment before elective surgery; valve intervention may be needed first. Spinal anaesthesia causes vasodilatation that such patients tolerate poorly, making it especially dangerous. A chest radiograph cannot assess valve severity. Starting a beta-blocker does not address the obstruction, and a low-risk operation does not make severe aortic stenosis safe.`,
    },
    {
      id: 'q21',
      question: `A 58-year-old man smoking 20 cigarettes a day is listed for elective open abdominal surgery in 8 weeks. He asks whether stopping smoking now is worthwhile, having heard that stopping shortly before surgery is harmful. What is the best advice?`,
      options: [
        `Stop now; benefit increases with duration, and at least 4–8 weeks of abstinence substantially reduces wound and respiratory complications`,
        `Continue smoking until the day before surgery to avoid increased sputum`,
        `Reduce to 5 cigarettes a day, which gives the same benefit as stopping`,
        `Stopping has no effect on surgical outcome`,
        `Stop only for the 12 hours before surgery`,
      ],
      correctAnswer: 0,
      explanation: `Stopping smoking at any point helps, and complications fall progressively with longer abstinence, with the greatest benefit after at least 4–8 weeks. The claim that stopping shortly before surgery increases complications has not been confirmed and should not deter cessation. Cutting down does not give equivalent benefit. Stopping 12 hours before lowers carboxyhaemoglobin but misses most of the wound and pulmonary benefit available over 8 weeks.`,
    },
    {
      id: 'q22',
      question: `A 54-year-old man with RCRI score 2 is listed for elective open aortobifemoral bypass. He cannot walk more than 50 m because of claudication and has no angina. Which statement about preoperative cardiac assessment is most accurate?`,
      options: [
        `Coronary angiography and stenting should be performed in all such patients before vascular surgery`,
        `Further testing is never indicated because claudication excludes significant coronary disease`,
        `A beta-blocker should be started on the day of surgery to reduce myocardial infarction`,
        `His functional capacity is unknown, so further assessment such as natriuretic peptides or stress imaging is reasonable if the results would change management`,
        `He should be classified as low risk because he has no angina`,
      ],
      correctAnswer: 3,
      explanation: `Claudication prevents assessment of cardiac functional capacity, so it is unknown. In elevated-risk patients having high-risk surgery with unknown capacity, guidelines support biomarkers or stress imaging when the result would alter management. The CARP trial showed no benefit from routine prophylactic revascularisation of stable disease. Peripheral arterial disease strongly suggests coexisting coronary disease. Starting a beta-blocker on the day of surgery is harmful, and absence of angina does not mean low risk.`,
    },
    {
      id: 'q23',
      question: `A 32-year-old woman at 22 weeks of gestation presents with 24 hours of migrating right-sided abdominal pain, fever and localised tenderness. Ultrasound suggests acute appendicitis. What is the most appropriate management?`,
      options: [
        `Treat with antibiotics alone and operate after delivery`,
        `Defer surgery until the fetus reaches viability`,
        `Observe for 48 hours to avoid the risk of preterm labour`,
        `Perform surgery only if the white cell count exceeds 20 x 10^9/L`,
        `Proceed to appendicectomy with obstetric involvement, left lateral tilt and fetal monitoring`,
      ],
      correctAnswer: 4,
      explanation: `A pregnant woman should never be denied indicated surgery in any trimester. Delay in appendicitis increases perforation, which greatly raises fetal loss. Appendicectomy should proceed with obstetric input, left lateral tilt to avoid aortocaval compression beyond 20 weeks, and fetal heart monitoring before and after surgery. Antibiotics alone, deferral to viability or prolonged observation expose mother and fetus to perforation. The white cell count is physiologically raised in pregnancy and is not a decision threshold.`,
    },
    {
      id: 'q24',
      question: `A 59-year-old woman with heart failure due to hypertensive heart disease presents for elective thyroidectomy. She is breathless at rest, has bibasal crackles, a raised jugular venous pressure and new ankle oedema. Her oxygen saturation is 91% on air. What is the most appropriate decision?`,
      options: [
        `Proceed under general anaesthesia with invasive monitoring`,
        `Postpone surgery and treat the decompensated heart failure before reassessment`,
        `Proceed after a single dose of intravenous furosemide on the morning of surgery`,
        `Proceed under local anaesthesia with sedation`,
        `Start a beta-blocker at full dose and proceed in 48 hours`,
      ],
      correctAnswer: 1,
      explanation: `Decompensated heart failure is an active cardiac condition carrying very high perioperative risk; elective surgery must be postponed until she is stabilised and optimised. Invasive monitoring does not remove the risk. A single diuretic dose on the morning of surgery is inadequate optimisation. Thyroidectomy under local anaesthesia with sedation in a breathless hypoxaemic patient who cannot lie flat is unsafe. Starting a full-dose beta-blocker in acute decompensation can worsen failure and cause hypotension.`,
    },
    {
      id: 'q25',
      question: `A 64-year-old woman with non-valvular atrial fibrillation on apixaban 5 mg twice daily (creatinine clearance 75 mL/min) is listed for elective open right hemicolectomy, a high-bleeding-risk procedure. What is the most appropriate perioperative plan?`,
      options: [
        `Continue apixaban up to the morning of surgery`,
        `Stop apixaban 7 days before surgery and bridge with low molecular weight heparin`,
        `Omit apixaban for 2 days before surgery without bridging and resume when haemostasis is secure`,
        `Switch to warfarin 2 weeks before surgery`,
        `Give intravenous vitamin K the evening before surgery`,
      ],
      correctAnswer: 2,
      explanation: `With good renal function, apixaban is interrupted for about 2 days before high-bleeding-risk surgery, and the PAUSE study showed this simple approach without bridging gives low rates of bleeding and thromboembolism. Continuing to the morning of surgery risks major bleeding. Seven days is unnecessarily long and bridging adds bleeding without benefit. Switching to warfarin adds complexity and risk. Vitamin K does not reverse factor Xa inhibitors.`,
    },
  ],
};

export default article;
