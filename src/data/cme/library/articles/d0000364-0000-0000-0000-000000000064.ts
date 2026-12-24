import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Preoperative Assessment: Risk Stratification and Optimisation',

  overview: `Every operation is a controlled injury inflicted on a patient who brings their own physiology, diseases, drugs and expectations into the theatre. The outcome depends on three things: the patient, the operation and the care given around it. Preoperative assessment is the structured process by which the surgical and anaesthetic teams identify the patient factors that raise risk, estimate that risk honestly, improve what can be improved before the knife touches the skin, and plan the anaesthetic, the operation and the postoperative care accordingly. It is not a ritual of "routine tests" and it is not the anaesthetist's job alone. The surgeon who books the case is the first person who can detect the uncontrolled diabetic, the anaemic woman with fibroids, the man with exertional chest pain or the child with sickle cell disease, and the first person who can start correcting the problem weeks before admission.

On our wards the consequences of poor assessment are familiar: the elective hernia repair cancelled on the morning of surgery because the blood pressure is 200/120 mmHg, the thyroidectomy postponed because the patient is still thyrotoxic, the laparotomy in an undiagnosed sickle cell patient complicated by acute chest syndrome, the elderly man who becomes delirious and never regains his independence after a hip operation, the patient on warfarin or clopidogrel who bleeds into a wound. Each of these is at least partly preventable.

This lecture covers the purpose and organisation of preoperative assessment; the burden of perioperative morbidity and mortality globally and in Africa; the clinical assessment, including functional capacity, airway and frailty; global risk tools such as the ASA physical status classification, surgical risk grading, P-POSSUM, SORT and the NSQIP calculator; cardiovascular risk assessment with the Revised Cardiac Risk Index and current guideline algorithms; pulmonary risk and obstructive sleep apnoea; renal, hepatic and endocrine disease, including the perioperative management of diabetes and corticosteroid therapy; haematological issues, including anaemia, sickle cell disease and anticoagulant and antiplatelet drugs; the management of regular medications; nutrition, smoking, alcohol and prehabilitation; rational preoperative investigation and fasting; special groups (children, the elderly, pregnant women, the obese and emergency patients); consent and shared decision making; and the practice of preoperative assessment in a resource-limited setting such as ours. The lecture closes with an integrated approach that can be applied at the bedside or in the examination hall.`,

  learningObjectives: [
    `Define preoperative assessment, risk stratification and optimisation, and describe the aims, timing and organisation of a preoperative assessment service.`,
    `Take a focused preoperative history and examination, including assessment of functional capacity in metabolic equivalents, airway assessment and frailty screening.`,
    `Apply the ASA physical status classification, surgical risk grading, the Revised Cardiac Risk Index, ARISCAT and STOP-BANG, and explain the role and limits of composite tools such as P-POSSUM, SORT and the NSQIP calculator.`,
    `Use a stepwise guideline-based approach to perioperative cardiac evaluation, including the indications for ECG, natriuretic peptides, echocardiography and stress testing, and the timing of surgery after myocardial infarction and coronary stenting.`,
    `Plan the perioperative management of diabetes, hypertension, chronic kidney and liver disease, thyroid disease and long-term corticosteroid therapy.`,
    `Diagnose and treat preoperative anaemia, prepare a patient with sickle cell disease for surgery, and manage warfarin, direct oral anticoagulants and antiplatelet drugs around surgery.`,
    `Select preoperative investigations rationally according to patient and surgical risk, and apply current fasting guidelines in adults and children.`,
    `Adapt preoperative assessment and optimisation to children, the elderly, pregnant women, the obese, emergency patients and practice in resource-limited settings.`,
  ],

  sections: [
    {
      title: 'Definitions, Aims and Organisation',
      content: `**Preoperative assessment** is the clinical evaluation of a patient before surgery and anaesthesia to establish fitness, quantify risk and plan perioperative care. **Risk stratification** is the process of placing a patient into a risk band, using clinical judgement supported by validated scores, so that resources (investigations, high-dependency beds, senior staff) can be directed to those who need them. **Optimisation** is the deliberate correction or improvement of modifiable risk factors before surgery, for example treating anaemia, controlling blood glucose, stopping smoking or improving nutrition.

The aims of preoperative assessment are:

1. To confirm the diagnosis and that the proposed operation is the right one for this patient.
2. To identify and quantify comorbidity and its impact on perioperative risk.
3. To optimise modifiable conditions within the time available.
4. To plan anaesthesia, analgesia, postoperative destination (ward, high-dependency unit or intensive care) and blood product requirements.
5. To manage regular medications, including which to stop, continue or substitute.
6. To inform the patient and obtain valid consent based on an honest discussion of risks, benefits and alternatives.
7. To reduce late cancellations, wasted theatre time and unnecessary investigations.`,
      subsections: [
        {
          title: 'Timing of assessment',
          content: `Assessment should happen at the time the decision to operate is made, not on the evening before surgery. A patient seen in the surgical outpatient clinic for an elective cholecystectomy can be screened for anaemia, hypertension, diabetes and functional limitation that same day. Problems found weeks ahead can be corrected; problems found on the morning of surgery usually lead to cancellation or to accepting avoidable risk.

A practical model is a two-stage process:

- Screening at the time of booking, often with a structured questionnaire, which separates fit patients for minor or intermediate surgery from those who need a fuller review.
- A dedicated preoperative assessment clinic, ideally led jointly by anaesthesia and surgery with trained nurses, at least 2–4 weeks before surgery for patients having major surgery or with significant comorbidity. This window allows iron therapy, glycaemic control, smoking cessation advice and specialist referral.

For emergency surgery the same principles apply but are compressed into hours: rapid assessment, resuscitation, risk estimation and planning of the postoperative destination.`,
        },
        {
          title: 'Who is responsible?',
          content: `Preoperative assessment is a shared responsibility. The surgeon decides whether surgery is indicated and what operation is proposed, documents the indication and urgency, and initiates optimisation. The anaesthetist assesses anaesthetic risk, plans the anaesthetic and analgesia and decides, with the surgeon, whether the patient is fit to proceed. Physicians (cardiology, endocrinology, haematology, nephrology) are consulted for specific problems, but a request for "cardiac clearance" is poor practice. The question should be specific: "This 64-year-old needs an open anterior resection; he has exertional chest pain. Is there any cardiac intervention that would improve his perioperative risk, and how should his medications be managed?" The physician advises; the decision to proceed is made by the surgical and anaesthetic teams together with the patient.`,
        },
      ],
    },
    {
      title: 'The Burden of Perioperative Risk',
      content: `Surgery is common and not harmless. Global estimates published in the last decade suggest that well over 300 million operations are performed worldwide each year, yet the Lancet Commission on Global Surgery (2015) estimated that about five billion people lack access to safe, affordable surgical and anaesthesia care when they need it, with the greatest gap in sub-Saharan Africa and South Asia.

Most postoperative deaths do not occur in theatre but in the days after surgery, and they are usually the end of a chain of complications: pneumonia, sepsis, myocardial injury, bleeding, acute kidney injury and venous thromboembolism. A minority of "high-risk" patients, typically older patients with comorbidity undergoing major or emergency surgery, account for the majority of postoperative deaths. Identifying this group in advance is the main purpose of risk stratification.`,
      subsections: [
        {
          title: 'The African and Nigerian picture',
          content: `The African Surgical Outcomes Study (ASOS), a prospective cohort study of adults undergoing inpatient surgery in hospitals across 25 African countries and published in the Lancet in 2018, found that although the African patients were younger and had a lower baseline risk profile than patients in comparable international cohorts, their in-hospital mortality after surgery was about twice the global average. Most deaths followed a postoperative complication, suggesting failure to rescue (failure to recognise and treat complications promptly) as a major contributor. Nigerian hospitals contributed to this study.

Local factors that amplify perioperative risk in our setting include:

- Late presentation, so that patients arrive with advanced disease, malnutrition, anaemia and sepsis.
- A high prevalence of undiagnosed or poorly controlled hypertension and diabetes.
- Sickle cell disease, for which Nigeria carries the largest number of affected births of any country.
- HIV, tuberculosis and chronic hepatitis B infection.
- Limited access to blood products, high-dependency and intensive care beds and some investigations.
- Out-of-pocket payment, which delays investigations and can force patients to choose between tests and treatment.

These realities do not lower the standard; they make careful clinical assessment, early optimisation and good postoperative surveillance even more important.`,
        },
      ],
    },
    {
      title: 'Clinical Assessment: History and Examination',
      content: `The history and examination remain the most powerful risk assessment tools available, and they cost nothing. A structured approach ensures nothing important is missed.`,
      subsections: [
        {
          title: 'The preoperative history',
          content: `The history should cover:

- The surgical condition: diagnosis, symptoms, urgency, previous operations and their complications.
- Cardiovascular: chest pain, breathlessness, orthopnoea, paroxysmal nocturnal dyspnoea, palpitations, syncope, ankle swelling, known hypertension, heart failure, valve disease (rheumatic heart disease remains important in our setting), previous myocardial infarction, stents, pacemaker or implantable defibrillator.
- Respiratory: cough, sputum, wheeze, recent respiratory infection, asthma, chronic obstructive pulmonary disease (COPD), tuberculosis, snoring and witnessed apnoeas.
- Neurological: stroke or transient ischaemic attack, epilepsy, cognitive impairment.
- Endocrine and metabolic: diabetes (type, treatment, control, complications), thyroid disease, steroid use.
- Renal and hepatic disease, jaundice, alcohol intake.
- Haematological: anaemia, sickle cell disease, bleeding tendency (excessive bleeding after dental extraction, circumcision or childbirth), previous venous thromboembolism.
- Previous anaesthetics: difficult intubation, postoperative nausea and vomiting, awareness, and a family history of anaesthetic problems such as malignant hyperthermia or suxamethonium apnoea.
- Drugs: prescribed, over-the-counter and herbal remedies, which are widely used in Nigeria and may interact with anaesthetic drugs or affect bleeding; allergies with the nature of the reaction.
- Social: smoking, alcohol, other substances, occupation, home support and the patient's goals.
- For women of childbearing age: last menstrual period and possibility of pregnancy.`,
        },
        {
          title: 'Functional capacity and METs',
          content: `Functional capacity is the ability to perform activities of daily living and is expressed in **metabolic equivalents (METs)**, where 1 MET is the resting oxygen consumption of about 3.5 mL/kg/min. Poor functional capacity predicts postoperative cardiac and pulmonary complications.

| Activity | Approximate METs |
|---|---|
| Self-care, eating, dressing, walking around the house | 1–2 |
| Walking on level ground at about 4 km/h, light housework | 2–4 |
| Climbing one to two flights of stairs or walking up a hill | 4 |
| Heavy housework, short run, brisk walking, farming work | 4–10 |
| Strenuous sport such as football or swimming | Over 10 |

Inability to achieve **4 METs** (for example, being unable to climb two flights of stairs without stopping) identifies a patient at increased risk. Self-reported exercise tolerance is subjective, and patients often overestimate it. The **Duke Activity Status Index (DASI)**, a 12-item questionnaire, is more reproducible; in the METS study (Wijeysundera, Lancet 2018) DASI predicted postoperative myocardial injury and complications better than the subjective clinical estimate, and a DASI score of 34 or less has been used as a threshold for further evaluation.

Where available, **cardiopulmonary exercise testing (CPET)** gives an objective measure of aerobic capacity. An anaerobic threshold below about 11 mL/kg/min and a low peak oxygen uptake have been associated with poorer outcomes after major abdominal surgery. CPET is rarely available in Nigerian hospitals; a supervised stair-climbing test or a 6-minute walk test is a reasonable practical substitute.`,
        },
        {
          title: 'Examination and airway assessment',
          content: `The examination should include weight, height and body mass index, pulse, blood pressure, oxygen saturation, pallor, jaundice, cyanosis, oedema, signs of heart failure, cardiac murmurs (particularly the ejection systolic murmur of aortic stenosis and the murmurs of rheumatic mitral disease), chest examination, and assessment of the surgical site.

Airway assessment predicts difficult mask ventilation and intubation and is essential before any general anaesthetic:

- Mallampati classification of the oropharyngeal view with the mouth open and tongue protruded (class I: soft palate, fauces, uvula and pillars visible; class II: soft palate, fauces and uvula visible; class III: soft palate and base of uvula only; class IV: hard palate only).
- Mouth opening (inter-incisor distance less than about 3 cm is concerning).
- Thyromental distance (less than about 6 cm suggests difficulty).
- Neck movement, dentition (loose teeth, prominent incisors), beard, and receding mandible.
- Specific surgical pathologies such as large goitres with tracheal deviation, oral and neck tumours, burns contractures of the neck and post-cancrum oris trismus, which are commonly encountered in plastic and head and neck surgery in our setting.

No single test is reliable on its own; combinations improve prediction, and a history of previous difficult intubation is the strongest predictor of all.`,
        },
        {
          title: 'Frailty and cognition',
          content: `**Frailty** is a state of reduced physiological reserve and increased vulnerability to stressors. It is distinct from age and from comorbidity, and it independently predicts complications, prolonged stay, institutional discharge and death after surgery. The **Clinical Frailty Scale** (Rockwood) grades patients from 1 (very fit) to 9 (terminally ill), based on clinical judgement of function; a score of 5 or more indicates frailty. Simple measures such as gait speed, the timed up-and-go test and grip strength are also useful.

Cognitive screening (for example, the Mini-Cog or the abbreviated mental test) is advisable in older patients because pre-existing cognitive impairment is the strongest predictor of postoperative delirium, and because it affects capacity to consent.`,
        },
      ],
    },
    {
      title: 'Global Risk Stratification Tools',
      content: `Risk tools convert clinical information into a category or a number. They are aids to judgement, not substitutes for it. They help to communicate risk to patients and colleagues, to decide postoperative destination and to audit outcomes.`,
      subsections: [
        {
          title: 'ASA physical status classification',
          content: `The American Society of Anesthesiologists (ASA) physical status classification is the most widely used global descriptor. It describes the patient's overall health, not the risk of the operation, and it has only moderate inter-observer reliability. Nonetheless, mortality rises steeply with ASA class.

| ASA class | Definition | Examples (adults) |
|---|---|---|
| I | A normal healthy patient | Healthy non-smoker, minimal or no alcohol |
| II | Mild systemic disease without substantive functional limitation | Current smoker, social drinker, pregnancy, obesity (BMI 30–40), well-controlled diabetes or hypertension, mild lung disease |
| III | Severe systemic disease with substantive functional limitation | Poorly controlled diabetes or hypertension, COPD, morbid obesity (BMI 40 or more), active hepatitis, alcohol dependence, pacemaker, moderately reduced ejection fraction, end-stage renal disease on regular dialysis, MI or stroke more than 3 months ago |
| IV | Severe systemic disease that is a constant threat to life | MI, stroke or TIA within 3 months, ongoing cardiac ischaemia or severe valve dysfunction, severely reduced ejection fraction, sepsis, DIC, acute kidney injury or end-stage renal disease not regularly dialysed |
| V | Moribund patient not expected to survive without the operation | Ruptured abdominal aortic aneurysm, massive trauma, intracranial bleed with mass effect |
| VI | Brain-dead patient whose organs are being removed for donation | Organ donor |

The suffix **E** denotes emergency surgery, defined as a situation in which delay would lead to a significant increase in the threat to life or body part. The ASA has published examples for paediatric and obstetric patients as well; for example, a child with sickle cell disease in steady state would generally be classed at least as ASA II.`,
        },
        {
          title: 'Surgical risk grading',
          content: `The risk of the procedure itself is as important as the patient. The 2022 European Society of Cardiology (ESC) guideline grades surgery by the estimated 30-day risk of cardiovascular death, myocardial infarction and stroke.

| Surgical risk | Estimated 30-day cardiovascular risk | Examples |
|---|---|---|
| Low | Less than 1% | Breast, dental, eye, thyroid, superficial and reconstructive plastic surgery, minor gynaecological, minor orthopaedic and minor urological surgery |
| Intermediate | 1–5% | Intraperitoneal surgery such as cholecystectomy, splenectomy and hiatal hernia repair; symptomatic carotid surgery; head and neck surgery; major neurosurgical, orthopaedic and urological surgery; kidney transplantation |
| High | Over 5% | Aortic and major vascular surgery, open lower-limb revascularisation or amputation, pancreaticoduodenal surgery, liver resection, oesophagectomy, pneumonectomy, total cystectomy, repair of perforated bowel |

The 2014 American College of Cardiology/American Heart Association (ACC/AHA) guideline simplified this into two groups: low risk (combined patient and surgical risk of a major adverse cardiac event below 1%) and elevated risk (1% or more), and the 2024 AHA/ACC multisociety update keeps the same broad logic while giving more weight to natriuretic peptides and postoperative troponin surveillance. Emergency surgery increases risk in every category.`,
        },
        {
          title: 'Composite risk calculators',
          content: `Several tools combine patient and surgical variables to give an individual estimate of mortality or morbidity:

| Tool | Variables | Main use |
|---|---|---|
| P-POSSUM | 12 physiological and 6 operative variables; some are known only after surgery | Predicted mortality and morbidity, audit of surgical outcomes |
| SORT (Surgical Outcome Risk Tool) | ASA class, urgency, high-risk specialty, surgical severity, cancer, age 65 or more | Preoperative 30-day mortality estimate; simple, needs no blood tests |
| ACS NSQIP Surgical Risk Calculator | About 20 patient variables plus the planned procedure | Individualised risk of many complications; derived from American data |
| NELA risk model | Physiological and operative variables | Emergency laparotomy mortality, used in the UK National Emergency Laparotomy Audit |

These tools were developed mainly in high-income settings and may under- or over-estimate risk in Nigerian patients, in whom age is lower but late presentation and sepsis are more common. They should be used to inform discussion, not to dictate decisions. Even a crude tool is useful if it prompts the team to plan a high-dependency bed for a patient with a predicted mortality above about 5%.`,
        },
      ],
    },
    {
      title: 'Cardiovascular Risk Assessment',
      content: `Cardiovascular complications, including myocardial infarction, myocardial injury after non-cardiac surgery (MINS), heart failure, arrhythmia and stroke, are leading causes of perioperative death. Surgery triggers a stress response with tachycardia, hypertension, hypercoagulability and fluid shifts, which can cause supply-demand ischaemia in a patient with fixed coronary stenosis or rupture of a vulnerable plaque. The large international VISION cohort studies showed that postoperative troponin elevation is common, that most patients with MINS have no chest pain, and that even small troponin rises are associated with increased 30-day mortality.`,
      subsections: [
        {
          title: 'The Revised Cardiac Risk Index',
          content: `The **Revised Cardiac Risk Index (RCRI)**, described by Lee and colleagues in 1999, remains the most widely used cardiac risk score. Each of six factors scores one point.

| RCRI factor | Definition |
|---|---|
| High-risk surgery | Intraperitoneal, intrathoracic or suprainguinal vascular surgery |
| Ischaemic heart disease | History of MI, positive exercise test, current angina, nitrate use or pathological Q waves |
| Congestive heart failure | History of heart failure, pulmonary oedema, paroxysmal nocturnal dyspnoea, bilateral crepitations, S3 gallop or vascular redistribution on chest X-ray |
| Cerebrovascular disease | History of stroke or transient ischaemic attack |
| Diabetes mellitus on insulin | Preoperative treatment with insulin |
| Renal impairment | Preoperative serum creatinine above 2 mg/dL (about 177 µmol/L) |

In the original validation cohort, the rate of major cardiac complications was about 0.4% with no factors, 0.9% with one, 6.6% with two and 11% with three or more. Later studies that measured troponin routinely found higher event rates in every category, so the original figures underestimate risk; the Canadian Cardiovascular Society (2017) published recalibrated estimates. Note that age is not an RCRI factor, although the Canadian guideline uses age 65 or more as one trigger for further testing.`,
        },
        {
          title: 'A stepwise approach to cardiac evaluation',
          content: `Both the ACC/AHA and ESC guidelines follow a similar logic:

1. Decide the urgency. Emergency surgery proceeds without delay for cardiac testing; the team manages risk with monitoring and postoperative surveillance.
2. Identify active cardiac conditions that need treatment before elective surgery: acute coronary syndrome, decompensated heart failure, significant arrhythmia (for example, uncontrolled atrial fibrillation, complete heart block, ventricular tachycardia) and severe symptomatic valve disease, especially severe aortic stenosis and severe mitral stenosis.
3. Estimate combined clinical and surgical risk using the RCRI or a calculator and the surgical risk grade.
4. If the risk is low (below 1%), proceed with surgery.
5. If the risk is elevated, assess functional capacity. A patient who can manage 4 METs or more (or has a DASI above 34) can usually proceed.
6. If functional capacity is poor or unknown, consider further testing, but only if the result would change management (for example, lead to coronary revascularisation that would be indicated anyway, change the operation, or change the decision to operate).
7. Otherwise, proceed with surgery with optimal medical therapy, or consider less invasive alternatives.`,
        },
        {
          title: 'Cardiac investigations and their place',
          content: `| Investigation | When it is useful | Interpretation and comment |
|---|---|---|
| 12-lead ECG | Known cardiovascular disease, cardiac symptoms, diabetes, renal disease, and older patients before intermediate or high-risk surgery | Look for ischaemia, old infarction, left ventricular hypertrophy, arrhythmia, conduction block, long QT; also serves as a baseline |
| BNP or NT-proBNP | Elevated-risk patients before intermediate or high-risk surgery (recommended by the Canadian and ESC guidelines) | Raised levels (Canadian thresholds: NT-proBNP 300 pg/mL or more, BNP 92 pg/mL or more) predict cardiac events and support postoperative troponin surveillance |
| Transthoracic echocardiography | Unexplained dyspnoea, a new murmur, suspected heart failure or worsening symptoms, suspected significant valve disease or pulmonary hypertension | Ejection fraction, valve area and gradients, wall motion, right ventricular function; not routine in asymptomatic patients |
| Stress testing (exercise ECG, stress echo, myocardial perfusion) | Poor functional capacity before high-risk surgery when the result would change management | Extensive inducible ischaemia may prompt revascularisation or a change of plan |
| Coronary angiography | Same indications as outside surgery, for example unstable angina | Prophylactic revascularisation before non-cardiac surgery does not improve outcome in stable disease (CARP trial, 2004) |
| Postoperative troponin | High-risk patients, if available | Detects silent MINS, which should be investigated and treated |

The key principle is that a test should be ordered only if its result would change management. The CARP trial (McFalls, NEJM 2004) showed that coronary revascularisation before elective vascular surgery in patients with stable coronary disease did not improve long-term survival.`,
        },
        {
          title: 'Timing after infarction and stenting',
          content: `- After myocardial infarction, elective non-cardiac surgery is generally deferred for at least 60 days, because risk of reinfarction and death is highest in the first weeks.
- After coronary stenting, the danger is stent thrombosis if dual antiplatelet therapy (DAPT) is interrupted, and bleeding if it is continued. The 2016 ACC/AHA focused update recommends delaying elective surgery for at least 30 days after a bare-metal stent and ideally 6 months after a drug-eluting stent; the 2022 ESC guideline suggests delaying time-sensitive surgery for at least 1 month of DAPT, and elective surgery to 6 months after elective PCI and 12 months after an acute coronary syndrome.
- Aspirin should usually be continued through surgery in stented patients unless the bleeding risk is prohibitive (for example, intracranial or posterior chamber eye surgery). The P2Y12 inhibitor is stopped and restarted as soon as safe.
- Decisions about stopping antiplatelet drugs in a recently stented patient must involve the cardiologist.`,
        },
        {
          title: 'Hypertension and valve disease',
          content: `Hypertension is the most common cardiovascular comorbidity in our surgical patients. Mild to moderate hypertension (below 180/110 mmHg) is not an independent risk factor that justifies cancelling surgery. The joint guideline of the Association of Anaesthetists and the British Hypertension Society (2016) advises that patients should not be cancelled if there is evidence of blood pressure below 160/100 mmHg in primary care, and that elective surgery may reasonably be deferred when blood pressure is 180/110 mmHg or higher at preoperative assessment, to allow control and to look for end-organ damage. Very high blood pressure discovered on the morning of surgery should prompt a check for anxiety, pain and missed medication, and for secondary causes such as phaeochromocytoma when the history suggests it.

Severe **aortic stenosis** (exertional syncope, angina or dyspnoea, slow-rising pulse, ejection systolic murmur) carries a high risk of hypotension and cardiac arrest under anaesthesia, because the patient cannot increase cardiac output. Symptomatic severe aortic stenosis should be treated (valve replacement or transcatheter implantation) before elective intermediate or high-risk surgery where feasible. **Mitral stenosis**, usually rheumatic, is common in young Nigerian adults and pregnant women; tachycardia shortens diastolic filling and can precipitate pulmonary oedema, so heart rate control is crucial. Patients with mechanical valves need careful anticoagulation planning (see below). Routine antibiotic prophylaxis against infective endocarditis is no longer recommended for most surgical procedures, but patients with prosthetic valves or previous endocarditis having procedures through infected tissue should receive antibiotics active against the likely organisms.`,
        },
        {
          title: 'Cardiac drugs before surgery',
          content: `- **Beta-blockers**: continue in patients already taking them; abrupt withdrawal causes rebound tachycardia and ischaemia. Do not start a beta-blocker within 24 hours of surgery: the POISE trial (Lancet 2008) showed that high-dose extended-release metoprolol started shortly before surgery reduced myocardial infarction but increased stroke and death. If initiation is indicated for other reasons, it should start well before surgery and be titrated.
- **Statins**: continue; consider starting in patients undergoing vascular surgery or with an established indication.
- **ACE inhibitors and angiotensin receptor blockers**: commonly withheld for 24 hours before surgery to reduce intraoperative hypotension, except in patients with heart failure, in whom continuation is often preferred; guidelines differ and local anaesthetic practice should be followed. In the STOP-or-NOT trial (JAMA 2024), continuing these drugs did not increase major postoperative complications but did cause more intraoperative hypotension. Restart once the patient is haemodynamically stable and euvolaemic.
- **Aspirin**: starting or continuing aspirin in patients without a stent did not reduce death or MI and increased bleeding in POISE-2 (NEJM 2014). Continue aspirin for secondary prevention in most patients with established coronary or cerebrovascular disease unless the bleeding risk is prohibitive.
- **Diuretics**: usually omitted on the morning of surgery; check potassium.
- **Calcium channel blockers, nitrates and antiarrhythmics**: continue.`,
        },
      ],
    },
    {
      title: 'Pulmonary Risk Assessment',
      content: `Postoperative pulmonary complications (PPCs) include atelectasis, pneumonia, bronchospasm, exacerbation of COPD, respiratory failure, aspiration and pulmonary embolism. They are at least as common as cardiac complications and are a major cause of death and prolonged stay after upper abdominal and thoracic surgery. The pathophysiology is predictable: general anaesthesia reduces functional residual capacity and causes atelectasis within minutes; upper abdominal and thoracic incisions impair diaphragmatic function and cough because of pain for several days; opioids depress ventilation; and immobility promotes retention of secretions.`,
      subsections: [
        {
          title: 'Risk factors for pulmonary complications',
          content: `| Patient factors | Procedure factors |
|---|---|
| Age over 60–65 years | Upper abdominal, thoracic and aortic surgery |
| COPD and poorly controlled asthma | Emergency surgery |
| Current smoking | Duration over 2–3 hours |
| Heart failure | General anaesthesia (compared with regional) |
| ASA II or more, functional dependence | Residual neuromuscular blockade |
| Obstructive sleep apnoea | Nasogastric tube left in routinely |
| Low preoperative oxygen saturation, recent respiratory infection | Head and neck surgery |
| Low serum albumin, anaemia | Large blood loss and transfusion |

Obesity on its own and well-controlled asthma are weaker risk factors than often assumed.`,
        },
        {
          title: 'The ARISCAT score',
          content: `The ARISCAT score (Canet, Anesthesiology 2010) was derived from a Catalan cohort to predict PPCs and is easy to use at the bedside.

| Factor | Points |
|---|---|
| Age 51–80 years | 3 |
| Age over 80 years | 16 |
| Preoperative SpO2 91–95% | 8 |
| Preoperative SpO2 90% or less | 24 |
| Respiratory infection in the last month | 17 |
| Preoperative anaemia (Hb 100 g/L or less) | 11 |
| Upper abdominal incision | 15 |
| Intrathoracic incision | 24 |
| Duration of surgery 2–3 hours | 16 |
| Duration of surgery over 3 hours | 23 |
| Emergency procedure | 8 |

A total below 26 indicates low risk, 26–44 intermediate risk, and 45 or more high risk of pulmonary complications.`,
        },
        {
          title: 'Investigations and optimisation',
          content: `Routine chest X-rays and spirometry are not recommended in asymptomatic patients. A chest X-ray is indicated for new or unexplained respiratory symptoms or signs, suspected tuberculosis, known cardiopulmonary disease with a change in symptoms, and before thoracic surgery. Spirometry is used to diagnose and grade obstructive disease in symptomatic patients and before lung resection. Arterial blood gases help in patients with severe lung disease or suspected hypercapnia.

Optimisation measures:

- Treat active infection and defer elective surgery after an acute respiratory infection (commonly 2–4 weeks in adults with significant lower respiratory symptoms).
- Optimise asthma and COPD with inhaled bronchodilators and steroids; a short course of oral prednisolone may be needed for poorly controlled disease.
- Stop smoking, ideally at least 4–8 weeks before surgery.
- Teach deep breathing exercises and incentive spirometry, and encourage early mobilisation.
- Plan good analgesia, ideally opioid-sparing and with regional techniques (for example, epidural or rectus sheath catheters) after major abdominal surgery.
- Treat active tuberculosis before elective surgery; patients should ideally have completed at least the intensive phase and be non-infectious.`,
        },
        {
          title: 'Obstructive sleep apnoea',
          content: `Obstructive sleep apnoea (OSA) is frequently undiagnosed and increases the risk of difficult airway management, postoperative hypoxaemia and sensitivity to opioids and sedatives. The **STOP-BANG** questionnaire is a simple screen: Snoring, Tiredness, Observed apnoea, high blood Pressure, BMI over 35 kg/m2, Age over 50 years, Neck circumference over 40 cm and male Gender. A score of 0–2 suggests low risk, 3–4 intermediate risk and 5–8 high risk of moderate to severe OSA. Patients with known OSA should bring their CPAP machine; those at high risk need opioid-sparing analgesia, careful monitoring after surgery and caution with sedatives.`,
        },
      ],
    },
    {
      title: 'Renal, Hepatic and Endocrine Disease',
      content: `Chronic disease of the kidney, liver and endocrine glands changes drug handling, fluid balance and the response to surgical stress. Each requires specific preparation.`,
      subsections: [
        {
          title: 'Chronic kidney disease',
          content: `Chronic kidney disease (CKD) increases the risks of cardiovascular events, bleeding (platelet dysfunction), infection, hyperkalaemia, fluid overload and postoperative acute kidney injury (AKI). Assessment includes urea, creatinine, estimated glomerular filtration rate (eGFR), electrolytes, haemoglobin and an ECG.

Preparation:

- Patients on haemodialysis should be dialysed the day before surgery, so that fluid, potassium and acidosis are corrected without causing hypovolaemia or residual heparin effect on the day.
- Correct hyperkalaemia; elective surgery should not proceed with a significantly raised potassium (above about 5.5–6.0 mmol/L).
- Avoid nephrotoxins (NSAIDs, aminoglycosides, iodinated contrast where possible) and adjust drug doses for eGFR.
- Protect the arm with an arteriovenous fistula: no cannulas or blood pressure cuffs on that side.
- In patients at risk of AKI, maintain euvolaemia and blood pressure, and withhold ACE inhibitors, ARBs, diuretics and metformin around major surgery.`,
        },
        {
          title: 'Liver disease',
          content: `Patients with cirrhosis tolerate surgery poorly because of coagulopathy, thrombocytopenia, ascites, malnutrition, encephalopathy, impaired drug metabolism and poor wound healing. Chronic hepatitis B and alcohol are the main causes in Nigeria. Risk is estimated with the **Child-Turcotte-Pugh** classification and the **MELD** score.

| Child-Pugh class | Score | Classically quoted mortality after abdominal surgery |
|---|---|---|
| A | 5–6 | About 10% |
| B | 7–9 | About 30% |
| C | 10–15 | About 75–80% |

As a working guide, elective surgery is usually acceptable in Child-Pugh A and MELD below 10, requires careful case-by-case assessment in Child-Pugh B or MELD 10–15, and should generally be avoided in Child-Pugh C or a MELD score above 15; acute hepatitis and alcoholic hepatitis are also contraindications to elective surgery. Optimisation includes treating ascites, correcting electrolytes, improving nutrition, vitamin K for prolonged prothrombin time due to deficiency, and planning blood products.`,
        },
        {
          title: 'Diabetes mellitus',
          content: `Diabetes increases the risk of surgical site infection, cardiovascular events, AKI and prolonged stay, and poor preoperative control predicts complications. Many Nigerian patients are first diagnosed with diabetes at preoperative screening, often presenting with a diabetic foot or a septic wound.

Assessment: type and duration of diabetes, treatment, hypoglycaemia awareness, complications (ischaemic heart disease, nephropathy, neuropathy including autonomic neuropathy, retinopathy) and glycaemic control. The UK Centre for Perioperative Care (CPOC) guideline (2021) recommends that elective patients with an **HbA1c above 69 mmol/mol (8.5%)** be referred for optimisation before surgery when it is safe to delay. Where HbA1c is unavailable, fasting and random glucose profiles guide control.

Perioperative principles:

- Put the patient with diabetes first on the operating list to minimise fasting.
- Target capillary blood glucose of 6–10 mmol/L (4–12 mmol/L acceptable), checked at least hourly during surgery.
- Short fasting (one missed meal) with diet- or tablet-controlled diabetes can be managed by adjusting oral drugs. Longer fasting, poor control, or insulin-treated patients having major surgery need a **variable-rate intravenous insulin infusion (VRIII)** with a glucose-containing fluid and potassium.
- Metformin can usually be continued if only one meal is missed, but should be withheld when there is risk of AKI or contrast exposure.
- Sulphonylureas are withheld on the day of surgery because of the risk of hypoglycaemia while fasting.
- **SGLT2 inhibitors** (for example, dapagliflozin and empagliflozin) should be stopped at least 3 days before surgery (4 days for ertugliflozin according to the FDA, an interval also adopted by the 2024 AHA/ACC guideline) because of the risk of euglycaemic diabetic ketoacidosis. Some UK guidance has advised a shorter omission (the day before and the day of surgery); whichever rule is used, check ketones as well as glucose if the patient becomes unwell, because the glucose may be normal.
- Long-acting basal insulin is usually continued at about 80% of the usual dose the night before and on the day of surgery.
- Never omit insulin entirely in type 1 diabetes, because ketoacidosis can develop rapidly.`,
        },
        {
          title: 'Thyroid disease',
          content: `Uncontrolled hyperthyroidism risks thyroid storm (hyperpyrexia, tachyarrhythmia, heart failure, delirium) triggered by surgery or infection. Elective surgery, including thyroidectomy for toxic goitre, should be undertaken only when the patient is clinically and biochemically euthyroid on antithyroid drugs (carbimazole or propylthiouracil), with beta-blockade for symptom control. Before thyroidectomy for Graves disease, potassium iodide or Lugol's iodine is often given for about 7–10 days to reduce gland vascularity. Mild hypothyroidism does not need to delay surgery; severe hypothyroidism or myxoedema should be treated first, because these patients are sensitive to anaesthetic drugs, prone to hypothermia and hypotension, and may develop myxoedema coma. Large goitres also need airway assessment, including a chest X-ray or CT for retrosternal extension and indirect laryngoscopy to document vocal cord function.`,
        },
        {
          title: 'Corticosteroids and adrenal suppression',
          content: `Patients taking glucocorticoids for longer than a few weeks may have suppression of the hypothalamic-pituitary-adrenal axis and cannot mount the normal cortisol response to surgery; adrenal crisis presents as refractory hypotension. The guideline of the Association of Anaesthetists and the Society for Endocrinology (2020) considers adults taking the equivalent of 5 mg prednisolone daily or more for 4 weeks or longer to be at risk. Their usual steroid dose should be continued and supplementary hydrocortisone given. For major surgery the guideline recommends **hydrocortisone 100 mg IV at induction**, followed by 200 mg every 24 hours by continuous infusion (or 50 mg IV or IM every 6 hours) until the patient can resume double their usual oral dose; lower supplementation is used for minor procedures. Patients with known adrenal insufficiency or hypopituitarism need the same cover. Phaeochromocytoma, if suspected, must be confirmed and the patient alpha-blocked before any elective operation, including operations for other conditions.`,
        },
      ],
    },
    {
      title: 'Haematological Assessment and Optimisation',
      content: `Blood is a scarce resource in Nigeria, and transfusion carries risks of infection, immunological reactions and volume overload. Preoperative haematological assessment aims to detect and correct anaemia, identify bleeding disorders and patients on anticoagulants or antiplatelet drugs, prepare patients with haemoglobinopathies, and plan blood requirements and thromboprophylaxis.`,
      subsections: [
        {
          title: 'Preoperative anaemia',
          content: `Preoperative anaemia is common in surgical patients worldwide, and is particularly common in our population because of iron deficiency (menorrhagia from fibroids, gastrointestinal blood loss from tumours, hookworm), malaria, chronic disease, malnutrition and haemoglobinopathies. Anaemia is independently associated with increased transfusion, complications and mortality. An international consensus statement (Muñoz and colleagues, Anaesthesia 2017) recommends a haemoglobin of at least 130 g/L for both women and men before major surgery with expected blood loss over 500 mL.

The approach is the core of **patient blood management**:

1. Detect anaemia early, at the time of booking.
2. Investigate the cause: full blood count with red cell indices and film, ferritin, transferrin saturation, C-reactive protein, renal function, and B12 and folate where indicated. Iron deficiency is suggested by a ferritin below 30 µg/L; in the presence of inflammation, a ferritin below 100 µg/L with transferrin saturation below 20% suggests iron deficiency.
3. Look for the source of blood loss; unexplained iron deficiency in an adult needs gastrointestinal evaluation.
4. Treat: oral iron (for example, ferrous sulphate 200 mg once daily or on alternate days) if surgery is more than 6–8 weeks away and the patient tolerates it; intravenous iron (for example, ferric carboxymaltose or iron sucrose) if time is short, oral iron fails or is not tolerated. Intravenous iron needs about 2–4 weeks to produce a meaningful rise in haemoglobin.
5. Treat other causes: folate, B12, malaria, worm infestation, and erythropoiesis-stimulating agents in selected patients such as those with CKD.
6. Defer elective surgery until anaemia is corrected where possible; transfusion is reserved for symptomatic anaemia or when surgery cannot wait.

It is honest to note that the PREVENTT trial (Richards, Lancet 2020), which gave intravenous iron to anaemic patients before major abdominal surgery, did not reduce the need for transfusion or death, although it reduced readmissions; the benefit is greatest in patients with confirmed iron deficiency and sufficient time before surgery.`,
        },
        {
          title: 'Sickle cell disease',
          content: `Sickle cell disease (SCD) is a major perioperative concern in Nigeria. Patients with HbSS and HbSC disease are at risk of vaso-occlusive crisis, acute chest syndrome, stroke, infection and transfusion complications after surgery. Hypoxia, dehydration, hypothermia, acidosis, pain and infection all promote sickling.

Every patient from a high-prevalence population whose genotype is unknown should have a haemoglobin genotype (electrophoresis or point-of-care test) before elective surgery under general anaesthesia; a positive sickle solubility test does not distinguish the trait from disease. Patients with sickle cell trait (HbAS) usually behave like normal patients but should still avoid hypoxia, dehydration and tourniquet-related stasis.

Preparation of a patient with SCD:

- Involve the haematologist and plan surgery during a steady state, at least several weeks after the last crisis.
- Assess baseline haemoglobin, renal function, oxygen saturation, chest status and previous transfusion history (alloantibodies make cross-matching difficult).
- **Preoperative transfusion**: the TAPS trial (Howard, Lancet 2013) found that in patients with HbSS or HbSβ0-thalassaemia having low- or medium-risk surgery, preoperative top-up transfusion to a haemoglobin of about 100 g/L significantly reduced perioperative complications, especially acute chest syndrome. Exchange transfusion is considered for high-risk surgery or patients with high baseline haemoglobin. Over-transfusion above about 100–110 g/L increases viscosity and is avoided.
- Admit early for intravenous hydration while fasting, keep the patient warm and well oxygenated, and give good multimodal analgesia.
- After surgery: oxygen, incentive spirometry, early mobilisation, thromboprophylaxis, and vigilance for fever, chest pain and falling saturation suggesting acute chest syndrome.
- Tourniquets are relatively contraindicated in SCD; if essential, use them with full exsanguination, for the shortest time and after discussion.`,
        },
        {
          title: 'Bleeding risk and anticoagulants',
          content: `A structured bleeding history (spontaneous bruising, bleeding after dental extraction, circumcision, childbirth or previous surgery, family history) is more useful than routine coagulation tests, which have poor predictive value in patients without a positive history. Coagulation screens are indicated for patients with a bleeding history, liver disease, anticoagulant use, malnutrition with obstructive jaundice, or sepsis.

**Warfarin**: for most elective procedures with significant bleeding risk, stop warfarin 5 days before surgery and check that the INR is below 1.5 on the day before or the day of surgery. Give oral vitamin K if the INR remains high. **Bridging** with therapeutic low-molecular-weight heparin (LMWH) is reserved for patients at high thrombotic risk: mechanical mitral valves, older-generation mechanical valves, recent (within 3 months) venous thromboembolism or stroke. The BRIDGE trial (Douketis, NEJM 2015) showed that in patients with atrial fibrillation, omitting bridging was non-inferior for arterial thromboembolism and caused less major bleeding. Low-risk procedures such as dental extractions, cataract surgery and many minor skin operations can often proceed without stopping warfarin. Urgent reversal for emergency surgery uses vitamin K with prothrombin complex concentrate, or fresh frozen plasma where concentrate is unavailable.

**Direct oral anticoagulants (DOACs)** have short half-lives and do not need bridging. Timing depends on the drug, renal function and bleeding risk of the procedure. The PAUSE study (Douketis, JAMA Intern Med 2019) supported a simple protocol:

| Drug | Low or moderate bleeding risk procedure | High bleeding risk procedure |
|---|---|---|
| Apixaban | Omit for 1 day before surgery | Omit for 2 days before surgery |
| Rivaroxaban, edoxaban | Omit for 1 day before surgery (if creatinine clearance is adequate) | Omit for 2 days before surgery |
| Dabigatran (creatinine clearance 50 mL/min or more) | Omit for 1 day before surgery | Omit for 2 days before surgery |
| Dabigatran (creatinine clearance 30–50 mL/min) | Omit for 2 days before surgery | Omit for 4 days before surgery |

DOACs are restarted 24 hours after low-risk and 48–72 hours after high-risk surgery once haemostasis is secure. Neuraxial anaesthesia requires adherence to specific anaesthetic guidelines on the interval since the last dose.

**Antiplatelet drugs**: aspirin is usually continued except in closed-space surgery. When a P2Y12 inhibitor must be stopped, clopidogrel is stopped 5 days, ticagrelor 3–5 days and prasugrel 7 days before surgery. Recently stented patients are discussed with a cardiologist, as described above.`,
        },
        {
          title: 'Venous thromboembolism risk',
          content: `Every surgical patient should have a documented VTE risk assessment at preoperative assessment and on admission, using a tool such as the Caprini score or the UK Department of Health risk assessment. Risk factors include major or prolonged surgery, pelvic and lower-limb orthopaedic surgery, cancer, obesity, previous VTE, thrombophilia, pregnancy and the puerperium, combined oral contraceptives and hormone replacement therapy, immobility and sepsis. The combined oral contraceptive pill is usually stopped 4 weeks before major elective surgery or surgery with immobilisation, with alternative contraception advised. Prophylaxis combines early mobilisation, adequate hydration, mechanical methods and pharmacological prophylaxis (for example, enoxaparin 40 mg subcutaneously once daily for most adults at moderate or high risk), started at a time agreed with the anaesthetist when neuraxial blockade is planned.`,
        },
      ],
    },
    {
      title: 'Managing Regular Medications',
      content: `A clear, written medication plan prevents dangerous omissions and avoidable bleeding. As a general rule, most medications are continued with a sip of water on the morning of surgery. The exceptions are summarised below; details differ between guidelines and institutions, and local protocols should be followed.

| Drug group | Usual plan | Reason |
|---|---|---|
| Beta-blockers, calcium channel blockers, statins, antiarrhythmics | Continue | Withdrawal causes rebound ischaemia or arrhythmia |
| ACE inhibitors, ARBs | Often omitted for 24 hours before surgery; continued in heart failure by some guidelines | Refractory intraoperative hypotension, AKI |
| Diuretics | Omit on the morning of surgery | Hypovolaemia, hypokalaemia |
| Aspirin | Continue in most patients with secondary prevention indication | Thrombotic risk outweighs bleeding risk in most surgery |
| Clopidogrel, ticagrelor, prasugrel | Stop 5, 3–5 and 7 days before respectively, after cardiology advice if stented | Bleeding |
| Warfarin | Stop 5 days before; bridge only if high thrombotic risk | Bleeding |
| DOACs | Stop 1–4 days before depending on drug, renal function and bleeding risk | Bleeding |
| Metformin | Continue if one meal missed; withhold if AKI risk or contrast | Lactic acidosis in renal impairment |
| Sulphonylureas | Omit on the day of surgery | Hypoglycaemia |
| SGLT2 inhibitors | Stop at least 3 days before (shorter omission in some UK guidance) | Euglycaemic ketoacidosis |
| GLP-1 receptor agonists (semaglutide, liraglutide) | Advice has changed; recent multisociety guidance allows most patients to continue, with a liquid diet for 24 hours before surgery in those at higher risk; treat as a full stomach if nausea, vomiting or bloating | Delayed gastric emptying and aspiration |
| Insulin | Adjust dose; never omit basal insulin in type 1 diabetes | Ketoacidosis, hypoglycaemia |
| Corticosteroids | Continue and add perioperative cover | Adrenal crisis |
| Antiepileptics, antiparkinsonian drugs, antiretrovirals, inhaled bronchodilators | Continue, including the morning dose | Seizures, rigidity, viral resistance, bronchospasm |
| Combined oral contraceptive, oral HRT | Consider stopping 4 weeks before major surgery | VTE |
| Monoamine oxidase inhibitors | Specialist advice; interactions with pethidine and indirect sympathomimetics | Hypertensive crisis, serotonin toxicity |
| Lithium | Often withheld for 24 hours before major surgery | Toxicity with fluid shifts and renal impairment |
| Herbal and traditional remedies | Ask specifically; stop about 1–2 weeks before elective surgery where possible | Unknown interactions, bleeding, hepatotoxicity |

Antiretroviral therapy in people living with HIV should be continued without interruption, because missed doses risk virological failure and resistance. Where a patient cannot take oral drugs after surgery, a plan for parenteral alternatives must be made in advance.`,
    },
    {
      title: 'Nutrition, Lifestyle and Prehabilitation',
      content: `Some of the most effective optimisation measures are not drugs at all. Malnutrition, smoking, alcohol misuse and physical deconditioning are common, modifiable and strongly linked to complications.`,
      subsections: [
        {
          title: 'Nutritional screening and support',
          content: `Malnourished patients have more wound infections, anastomotic leaks, pneumonia and deaths. Every patient should be screened with a validated tool such as the Malnutrition Universal Screening Tool (MUST) or the Nutritional Risk Screening 2002 (NRS-2002). Features of severe nutritional risk recognised by the ESPEN guideline on clinical nutrition in surgery include weight loss over 10–15% within 6 months, BMI below 18.5 kg/m2, a subjective global assessment grade C or NRS-2002 score above 5, and serum albumin below 30 g/L in the absence of hepatic or renal dysfunction. ESPEN recommends that patients with severe nutritional risk receive nutritional therapy, preferably enteral, for 7–14 days before major surgery, even if this delays the operation. Oral nutritional supplements are the first step; enteral tube feeding is used when oral intake is inadequate, and parenteral nutrition only when the gut cannot be used. Patients at risk of refeeding syndrome need careful, slow reintroduction of feeding with thiamine and electrolyte monitoring.`,
        },
        {
          title: 'Smoking and alcohol',
          content: `Smoking increases wound infection, wound and flap necrosis, anastomotic and pulmonary complications, and impairs bone healing. Carbon monoxide falls within 12–24 hours of stopping, which improves oxygen delivery even after a short abstinence; but improvements in wound healing and pulmonary complications need longer, and a WHO report (2020) highlighted that stopping about 4 weeks or more before surgery is associated with better outcomes, with benefit increasing with each additional week. Cessation should be advised at every contact, supported by counselling and nicotine replacement, and is particularly important before free flap, breast reconstruction and other reconstructive procedures, where some surgeons will not operate on active smokers. Stopping shortly before surgery is never harmful and should not be discouraged.

Heavy alcohol use increases infections, bleeding, cardiopulmonary complications and postoperative withdrawal. Screen with a tool such as AUDIT-C, advise abstinence for at least 4 weeks before elective surgery where feasible, and plan prophylaxis against withdrawal (chlordiazepoxide or another benzodiazepine regimen) and parenteral thiamine for dependent drinkers.`,
        },
        {
          title: 'Prehabilitation',
          content: `Prehabilitation is the use of the waiting period to improve the patient's physiological and psychological reserve. A multimodal programme includes:

- Exercise: aerobic training (brisk walking, stair climbing) and resistance training over 2–6 weeks.
- Nutrition: protein supplementation and correction of deficiencies.
- Psychological support: anxiety reduction, education about the operation and recovery.
- Medical optimisation of anaemia, diabetes and other conditions.

Prehabilitation is a natural partner of enhanced recovery after surgery (ERAS) pathways. The evidence that it reduces complications is mixed, but it is inexpensive, safe and especially attractive in settings where intensive care is scarce. Even simple advice to walk daily and climb stairs, given at the booking clinic, is worthwhile.`,
        },
      ],
    },
    {
      title: 'Rational Investigation and Preoperative Fasting',
      content: `Routine "screening" tests in fit patients rarely change management, cause delays and costs, and generate false-positive results that lead to further unnecessary tests. Investigations should be selected on the basis of the history and examination, the patient's ASA grade and the magnitude of surgery. This is particularly important where patients pay for tests themselves.`,
      subsections: [
        {
          title: 'Selecting investigations',
          content: `The UK NICE guideline NG45 (2016) on routine preoperative tests for elective surgery provides a framework that can be adapted locally.

| Surgery grade | ASA I | ASA II | ASA III–IV |
|---|---|---|---|
| Minor (for example, excision of a skin lesion) | No routine tests | No routine tests | Consider ECG; consider renal function if at risk of AKI |
| Intermediate (for example, inguinal hernia repair, knee arthroscopy) | No routine tests | Consider ECG and renal function in cardiovascular, renal or diabetic patients | Renal function and ECG; consider FBC in cardiovascular or renal disease; consider coagulation if on anticoagulants or liver disease |
| Major or complex (for example, laparotomy, joint replacement, thyroidectomy) | FBC; consider renal function and ECG (ECG if over 65) | FBC, renal function, ECG | FBC, renal function, ECG; consider coagulation tests |

Additional tests by specific indication:

- Pregnancy test, with consent, in women of childbearing potential whenever pregnancy is possible.
- Haemoglobin genotype in patients of unknown sickle status before general anaesthesia or major surgery, as is standard practice in Nigerian hospitals.
- HbA1c in diabetic patients not tested in the previous 3 months.
- Blood glucose in suspected diabetes, especially patients with sepsis or chronic wounds.
- Group and save or cross-match according to the hospital's maximum surgical blood ordering schedule.
- Screening for HIV, hepatitis B and C, with consent and counselling, is widely practised in Nigeria; universal infection-control precautions must be applied whatever the result.
- Urinalysis, chest X-ray, liver function, thyroid function and echocardiography only when clinically indicated.`,
        },
        {
          title: 'Fasting guidelines',
          content: `Fasting reduces the risk of pulmonary aspiration of gastric contents during anaesthesia, but prolonged fasting causes thirst, hunger, dehydration, hypoglycaemia (especially in children) and insulin resistance. Many patients on our wards are still fasted "from midnight" regardless of their position on the list, which is outdated.

| Ingested material | Minimum fasting period (ASA guidance, healthy patients, elective surgery) |
|---|---|
| Clear fluids (water, clear juice without pulp, tea or coffee without milk, carbohydrate drinks) | 2 hours |
| Breast milk | 4 hours |
| Infant formula and non-human milk | 6 hours |
| Light meal | 6 hours |
| Fatty or fried food, meat | 8 hours or more |

European paediatric consensus (2018) and the European Society of Anaesthesiology and Intensive Care (ESAIC) 2022 guideline allow clear fluids up to **1 hour** before anaesthesia in children. Patients should be encouraged to drink clear fluids until 2 hours before surgery. Preoperative carbohydrate loading, used in ERAS programmes, reduces insulin resistance and patient discomfort; caution is needed in diabetics. Delayed gastric emptying (diabetic gastroparesis, bowel obstruction, recent opioid use, pregnancy at term, trauma, and GLP-1 receptor agonist therapy) increases aspiration risk regardless of the fasting time; such patients may need a rapid sequence induction.`,
        },
      ],
    },
    {
      title: 'Special Patient Groups',
      content: `Risk assessment must be adapted to particular patient groups whose physiology or circumstances differ from the healthy adult.`,
      subsections: [
        {
          title: 'Children',
          content: `Children are not small adults. Specific issues include:

- **Weight** must be measured accurately for drug and fluid dosing.
- **Upper respiratory tract infection (URTI)**: children with mild URTI (clear rhinorrhoea, no fever, clear chest) can often proceed, but those with fever, purulent secretions, lower respiratory signs or a productive cough have a higher risk of laryngospasm, bronchospasm and desaturation; elective surgery is commonly deferred for 2–4 weeks.
- **Prematurity**: former preterm infants below about 60 weeks postconceptional age are at risk of postoperative apnoea and need overnight monitoring after general anaesthesia; elective surgery such as inguinal hernia repair is planned with this in mind.
- **Sickle cell disease** must be identified, as discussed.
- **Congenital anomalies**: children with cleft lip and palate, Down syndrome and other syndromes may have associated cardiac lesions and difficult airways; an echocardiogram is warranted when a murmur or syndrome suggests cardiac disease.
- **Nutrition and anaemia**: weight-for-age and haemoglobin are important before cleft repair, and traditional rules such as the "rule of tens" for cleft lip repair (10 weeks of age, 10 lb weight, haemoglobin 10 g/dL) reflect this principle.
- **Fasting**: keep fasting short (clear fluids up to 1 hour), with intravenous dextrose-containing maintenance fluid if prolonged.
- **Consent** is given by parents or guardians, with the child's assent where appropriate.`,
        },
        {
          title: 'The elderly',
          content: `Older patients have reduced physiological reserve, multiple comorbidities, polypharmacy and a high risk of postoperative delirium, falls, functional decline and loss of independence. Chronological age alone should not determine eligibility for surgery; frailty, function and the patient's goals matter more. Comprehensive geriatric assessment, where available, improves outcomes. Key steps include:

- Frailty scoring and cognitive screening.
- Medication review to reduce anticholinergic and sedative drugs.
- Nutritional assessment.
- Assessment of hearing, vision, mobility and social support, with early discharge planning.
- Delirium prevention: orientation, sleep, hydration, early mobilisation, adequate analgesia, avoidance of benzodiazepines and of unnecessary urinary catheters.
- Honest discussion of goals of care, including the possibility that surgery may not restore function, and documentation of resuscitation and escalation decisions.`,
        },
        {
          title: 'Pregnancy',
          content: `Non-obstetric surgery in pregnancy is most often required for appendicitis, adnexal masses, cholecystitis, trauma and breast lumps. Principles:

- Elective surgery is deferred until after delivery.
- Urgent but non-emergency surgery is ideally performed in the second trimester, when organogenesis is complete and the risk of preterm labour is lower than in the third trimester.
- Indicated surgery must never be denied or delayed because of pregnancy; delay in treating appendicitis, for example, increases perforation and fetal loss.
- Physiological changes affect anaesthesia: increased oxygen consumption and reduced functional residual capacity cause rapid desaturation; airway oedema makes intubation harder; delayed gastric emptying and reduced lower oesophageal sphincter tone increase aspiration risk; and from about 20 weeks aortocaval compression requires left lateral tilt or uterine displacement.
- Pregnancy is hypercoagulable, so thromboprophylaxis is important.
- Involve the obstetrician; fetal heart rate monitoring before and after surgery is recommended for viable pregnancies, with intraoperative monitoring decided case by case.`,
        },
        {
          title: 'The obese patient',
          content: `Obesity is increasingly common in urban Nigeria. Obese patients have more difficult venous access and airway management, OSA, hypertension, diabetes, VTE and wound complications. Assessment includes STOP-BANG, blood pressure with an appropriately sized cuff, glucose, ECG, and planning of equipment (operating tables, beds, long instruments). Drug dosing must account for lean and total body weight. Weight loss before elective surgery is desirable but rarely achieved quickly; enhanced VTE prophylaxis with weight-adjusted LMWH doses may be needed.`,
        },
        {
          title: 'Emergency surgery',
          content: `In emergencies there is no time for extensive optimisation, and the risk is much higher. Emergency laparotomy, for example, carries a substantially higher mortality than elective laparotomy. The assessment focuses on:

- Rapid resuscitation in parallel with diagnosis: oxygen, intravenous access, fluids and blood, correction of hypoglycaemia, hyperkalaemia and acidosis, analgesia, and early antibiotics for sepsis.
- Source control without delay; optimisation must not delay surgery when the source of sepsis or bleeding can only be controlled in theatre.
- Formal risk estimation (for example, using P-POSSUM or the NELA risk model) to decide seniority of surgeon and anaesthetist and postoperative destination. Patients with a predicted mortality of about 5% or more should have consultant input and planned critical care admission where possible.
- Clear documentation of discussions with the patient and family about risk and escalation.`,
        },
      ],
    },
    {
      title: 'Preoperative Assessment in Resource-Limited Settings',
      content: `Many guidelines assume easy access to echocardiography, CPET, natriuretic peptides, high-dependency beds and plentiful blood. In much of Nigeria these are limited or expensive. The principles remain the same, but their application must be pragmatic.`,
      subsections: [
        {
          title: 'Practical adaptations',
          content: `- **Rely on clinical skills**: a careful history and examination, functional capacity (stairs test, walking test) and simple bedside tests (haemoglobin, urinalysis, glucose, oxygen saturation) identify most high-risk patients.
- **Prioritise tests that change management**: a full blood count, genotype, glucose and renal function are more valuable than routine chest X-rays in young fit patients.
- **Start optimisation at the first visit**: iron, antihypertensives, glycaemic control and smoking cessation advice can begin in the surgical outpatient clinic, without waiting for an anaesthetic review.
- **Plan blood early**: identify anaemic patients, correct anaemia with iron, and mobilise donors well before surgery; use tranexamic acid and meticulous haemostasis to reduce blood loss where appropriate.
- **Use simple risk tools**: ASA, RCRI, ARISCAT and SORT need no expensive tests.
- **Plan postoperative care**: high-risk patients need a bed where observations are done frequently, an early warning score and a clear escalation plan, since failure to rescue is a major cause of death in African surgical patients.
- **Use the WHO Surgical Safety Checklist** in every theatre; it confirms identity, site, consent, allergies, airway and aspiration risk, and anticipated blood loss.
- **Run a preoperative assessment clinic**: even a nurse-led clinic with a structured questionnaire and clear referral criteria reduces day-of-surgery cancellations.`,
        },
        {
          title: 'Avoiding cancellations on the day',
          content: `Day-of-surgery cancellations waste theatre time, disappoint patients who may have travelled long distances and paid for tests, and lengthen waiting lists. Common avoidable causes include uncontrolled hypertension, hyperglycaemia, anaemia, missing results, unavailability of blood, active infection, inappropriate fasting and failure to stop anticoagulants. Most of these are detectable at a preoperative clinic visit 2–4 weeks earlier. Audit of cancellation reasons should be a routine quality improvement activity in every surgical unit.`,
        },
      ],
    },
    {
      title: 'Putting It Together: An Integrated Approach',
      content: `At the bedside, in the clinic and in the examination hall, a structured sequence keeps the assessment complete and logical.

1. Establish the indication, the proposed operation and its urgency (emergency, urgent, time-sensitive or elective).
2. Take the history and examine the patient, including functional capacity, airway, frailty and medications.
3. Classify global risk: ASA class and surgical risk grade, then specific risks with RCRI, ARISCAT, STOP-BANG, VTE and nutritional scores.
4. Identify active conditions that must be treated before elective surgery: acute coronary syndrome, decompensated heart failure, uncontrolled arrhythmia, severe symptomatic valve disease, uncontrolled thyrotoxicosis, acute infection, severe uncontrolled hypertension or hyperglycaemia, untreated phaeochromocytoma, and crisis in sickle cell disease.
5. Order only the investigations that will change management.
6. Optimise modifiable risks within the time available: anaemia, glycaemia, blood pressure, nutrition, smoking, alcohol, chest status and fitness.
7. Plan medications, fasting, VTE prophylaxis, antibiotic prophylaxis, blood products and anaesthetic technique.
8. Decide the postoperative destination (ward, high-dependency unit or ICU) and the seniority of staff required.
9. Discuss risks, benefits and alternatives with the patient and document consent.
10. Decide: proceed, proceed with modifications, delay for optimisation, choose a less invasive alternative, or advise against surgery.`,
      subsections: [
        {
          title: 'Consent and shared decision making',
          content: `Risk stratification is only useful if it informs the patient's decision. Consent is valid only when the patient has capacity, acts voluntarily and has been given adequate information. In Nigeria, the Code of Medical Ethics of the Medical and Dental Council of Nigeria requires informed consent for procedures; internationally, the UK Supreme Court judgment in Montgomery v Lanarkshire Health Board (2015) established that doctors must disclose material risks, meaning those a reasonable person in the patient's position would consider significant, and reasonable alternatives, including not operating.

Good practice in shared decision making includes:

- Explaining the condition, the proposed operation, its expected benefits and the likelihood of achieving them.
- Describing common and serious risks, preferably with numbers derived from risk tools and local audit, in plain language.
- Discussing alternatives, including non-operative management and doing nothing.
- Exploring the patient's values and goals; for a frail elderly patient, preserving independence may matter more than prolonging life.
- Allowing time for questions and reflection, involving family where the patient wishes, and using interpreters for patients who do not speak English well.
- Documenting the discussion, including specific risks raised by the patient's own comorbidity, for example "risk of acute chest syndrome because of sickle cell disease".

The surgeon performing the procedure, or a suitably trained person who understands it, should obtain consent. Consent obtained on the operating table from a sedated patient, or by a junior doctor who does not know the procedure, is not valid consent.`,
        },
        {
          title: 'A worked example',
          content: `A 63-year-old retired teacher is listed for elective open right hemicolectomy for a caecal carcinoma. He has had type 2 diabetes for 12 years, takes metformin and glibenclamide, and has hypertension treated with lisinopril and amlodipine. He stops twice when climbing one flight of stairs because of breathlessness. Haemoglobin is 88 g/L with microcytosis, ferritin 12 µg/L, HbA1c 76 mmol/mol, creatinine 110 µmol/L, blood pressure 168/96 mmHg and the ECG shows left ventricular hypertrophy with Q waves in the inferior leads.

The analysis: this is time-sensitive cancer surgery of intermediate surgical risk. His RCRI score is 2 (intraperitoneal surgery and ischaemic heart disease suggested by Q waves), and his functional capacity is below 4 METs, so he has elevated cardiac risk. He has iron deficiency anaemia from the tumour, poor glycaemic control and moderately elevated blood pressure.

The plan: start intravenous iron immediately, because surgery will take place within about 3–4 weeks; refer to the diabetes team to intensify treatment, aiming to reduce HbA1c without unsafe delay of cancer surgery; adjust antihypertensives; request an echocardiogram to assess ventricular and valve function and cardiology advice on whether further ischaemia testing would change management; start a statin, since he has evidence of coronary disease, and plan secondary-prevention aspirin with the cardiologist once the bleeding risk allows; plan to omit glibenclamide and lisinopril on the day, give a VRIII during surgery, arrange a high-dependency bed, thromboprophylaxis, an ERAS pathway and epidural or rectus sheath analgesia; and discuss the increased risk openly with him and his family. Surgery should proceed within the cancer treatment window once the optimisable factors have been addressed as far as time allows.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Preoperative assessment should start when the decision to operate is made, so that there is time to optimise anaemia, diabetes, hypertension, nutrition and smoking before surgery.`,
    `Risk depends on the patient, the operation and its urgency; always combine patient risk (ASA, RCRI, frailty) with surgical risk grade.`,
    `The ASA classification describes the patient's physical status, not the risk of the operation, and the suffix E denotes emergency surgery.`,
    `The RCRI has six factors: high-risk surgery, ischaemic heart disease, heart failure, cerebrovascular disease, insulin-treated diabetes and creatinine above 2 mg/dL; age is not one of them.`,
    `Inability to achieve 4 METs (two flights of stairs) identifies elevated risk; further cardiac testing is justified only if it would change management.`,
    `Active cardiac conditions (acute coronary syndrome, decompensated heart failure, significant arrhythmia, severe symptomatic valve disease) must be treated before elective surgery.`,
    `Continue established beta-blockers and statins; do not start a beta-blocker within 24 hours of surgery.`,
    `Pulmonary complications are as common as cardiac ones; ARISCAT and STOP-BANG identify patients at risk, and routine chest X-rays in fit patients are unnecessary.`,
    `Elective patients with HbA1c above 69 mmol/mol (8.5%) should be optimised if delay is safe; stop SGLT2 inhibitors at least 3 days before surgery and never omit basal insulin in type 1 diabetes.`,
    `Preoperative anaemia should be detected early, its cause found and iron deficiency treated, with intravenous iron when surgery is less than about 6 weeks away.`,
    `Patients with HbSS having low or medium-risk surgery benefit from preoperative transfusion to about 100 g/L, together with hydration, warmth, oxygenation and analgesia.`,
    `Stop warfarin 5 days before surgery and bridge only patients at high thrombotic risk; DOACs are stopped 1–4 days before depending on drug, renal function and bleeding risk.`,
    `Clear fluids are allowed up to 2 hours before anaesthesia in adults (1 hour in children under current European guidance); fasting from midnight is outdated.`,
    `In emergencies, resuscitation and source control take precedence; risk estimation guides the seniority of staff and the postoperative destination.`,
  ],

  examTips: [
    `When asked to "assess a patient for surgery", structure your answer: indication and urgency, history and examination, risk scoring, investigations, optimisation, perioperative plan, consent and the decision. Examiners reward a system more than a list.`,
    `Learn the ASA classes with examples, the six RCRI factors and the ESC surgical risk categories; these are frequently asked in MCQs and vivas.`,
    `Know the timing rules: 60 days after MI, 6 months after a drug-eluting stent for elective surgery, warfarin stopped 5 days before, clopidogrel 5 days, smoking cessation at least 4 weeks, and the 2- and 6-hour fasting rules.`,
    `For a patient with sickle cell disease, always mention genotype confirmation, haematology involvement, preoperative transfusion to about 100 g/L (TAPS trial), hydration, oxygen, warmth, analgesia and incentive spirometry.`,
    `Quote the landmark trials accurately but briefly: POISE (do not start beta-blockers acutely), POISE-2 (aspirin and clonidine no benefit), CARP (no benefit from prophylactic revascularisation), BRIDGE (bridging unnecessary in most AF patients) and TAPS.`,
    `In a viva on diabetes, state the glucose target (6–10 mmol/L), when to use a variable-rate insulin infusion, and the specific dangers of sulphonylureas and SGLT2 inhibitors.`,
  ],

  clinicalPearls: [
    `The best cardiac stress test in clinic is the staircase: walk the patient up two flights and watch for breathlessness, chest pain and the time taken.`,
    `"Cardiac clearance" does not exist; ask the cardiologist a specific question about whether any intervention would change perioperative risk.`,
    `A microcytic anaemia in a middle-aged man listed for hernia repair may be the only sign of a right colonic cancer; investigate before you operate.`,
    `Severe aortic stenosis can be silent until induction; listen for an ejection systolic murmur and ask about exertional syncope in every elderly patient.`,
    `Check the genotype in every patient whose sickle status is unknown; a sickling test cannot distinguish HbAS from HbSS.`,
    `A patient on a long course of prednisolone who becomes unexplainedly hypotensive after surgery has adrenal insufficiency until proven otherwise; give hydrocortisone.`,
    `Ask directly about herbal and traditional remedies; patients rarely volunteer them, and some cause bleeding or liver injury.`,
    `The patient who will die after surgery in our setting is usually the one whose deterioration on the ward was not recognised; plan the postoperative observations at the preoperative visit.`,
  ],

  commonMistakes: [
    `Ordering a "routine" battery of tests (chest X-ray, full electrolytes, ECG) for every young fit patient having minor surgery, while missing the history of exertional chest pain or bleeding.`,
    `Starting a beta-blocker on the day before surgery to "protect the heart", a practice associated with stroke and death in the POISE trial.`,
    `Fasting all patients from midnight regardless of their position on the list, leaving children hypoglycaemic and adults dehydrated.`,
    `Stopping aspirin and clopidogrel in a patient with a recent drug-eluting stent without discussing with the cardiologist, risking fatal stent thrombosis.`,
    `Omitting basal insulin in a type 1 diabetic who is nil by mouth, precipitating diabetic ketoacidosis.`,
    `Transfusing anaemic elective patients the night before surgery instead of diagnosing and treating iron deficiency weeks earlier.`,
    `Cancelling surgery for mildly raised blood pressure below 180/110 mmHg on the morning of surgery without checking for documented control in clinic.`,
    `Obtaining consent on the morning of surgery without discussing the risks specific to the patient's comorbidity or the alternatives to surgery.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on preoperative preparation and anaesthesia.`,
    `Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery. Eur Heart J. 2022;43(39):3826–3924.`,
    `Thompson A, Fleischmann KE, Smilowitz NR, et al. 2024 AHA/ACC/ACS/ASNC/HRS/SCA/SCCT/SCMR/SVM guideline for perioperative cardiovascular management for noncardiac surgery. Circulation. 2024;150(19):e351–e442.`,
    `Douketis JD, Spyropoulos AC, Duncan J, et al. Perioperative management of patients with atrial fibrillation receiving a direct oral anticoagulant (PAUSE). JAMA Intern Med. 2019;179(11):1469–1478.`,
    `Richards T, Baikady RR, Clevenger B, et al. Preoperative intravenous iron to treat anaemia before major abdominal surgery (PREVENTT): a randomised, double-blind, controlled trial. Lancet. 2020;396(10259):1353–1361.`,
    `Fleisher LA, Fleischmann KE, Auerbach AD, et al. 2014 ACC/AHA guideline on perioperative cardiovascular evaluation and management of patients undergoing noncardiac surgery. Circulation. 2014;130(24):e278–e333.`,
    `Lee TH, Marcantonio ER, Mangione CM, et al. Derivation and prospective validation of a simple index for prediction of cardiac risk of major noncardiac surgery. Circulation. 1999;100(10):1043–1049.`,
    `Duceppe E, Parlow J, MacDonald P, et al. Canadian Cardiovascular Society guidelines on perioperative cardiac risk assessment and management for patients who undergo noncardiac surgery. Can J Cardiol. 2017;33(1):17–32.`,
    `Canet J, Gallart L, Gomar C, et al. Prediction of postoperative pulmonary complications in a population-based surgical cohort. Anesthesiology. 2010;113(6):1338–1350.`,
    `Biccard BM, Madiba TE, Kluyts HL, et al. Perioperative patient outcomes in the African Surgical Outcomes Study: a 7-day prospective observational cohort study. Lancet. 2018;391(10130):1589–1598.`,
    `National Institute for Health and Care Excellence. Routine preoperative tests for elective surgery (NG45). London: NICE; 2016.`,
    `Centre for Perioperative Care. Guideline for perioperative care for people with diabetes mellitus undergoing elective and emergency surgery. London: CPOC; 2021.`,
    `Woodcock T, Barker P, Daniel S, et al. Guidelines for the management of glucocorticoids during the peri-operative period for patients with adrenal insufficiency. Anaesthesia. 2020;75(5):654–663.`,
    `Muñoz M, Acheson AG, Auerbach M, et al. International consensus statement on the peri-operative management of anaemia and iron deficiency. Anaesthesia. 2017;72(2):233–247.`,
    `Howard J, Malfroy M, Llewelyn C, et al. The Transfusion Alternatives Preoperatively in Sickle Cell Disease (TAPS) study: a randomised, controlled, multicentre clinical trial. Lancet. 2013;381(9870):930–938.`,
    `Douketis JD, Spyropoulos AC, Kaatz S, et al. Perioperative bridging anticoagulation in patients with atrial fibrillation. N Engl J Med. 2015;373(9):823–833.`,
    `POISE Study Group. Effects of extended-release metoprolol succinate in patients undergoing non-cardiac surgery (POISE trial): a randomised controlled trial. Lancet. 2008;371(9627):1839–1847.`,
    `Weimann A, Braga M, Carli F, et al. ESPEN guideline: clinical nutrition in surgery. Clin Nutr. 2017;36(3):623–650.`,
    `American Society of Anesthesiologists. Practice guidelines for preoperative fasting and the use of pharmacologic agents to reduce the risk of pulmonary aspiration: application to healthy patients undergoing elective procedures. Anesthesiology. 2017;126(3):376–393.`,
    `Hartle A, McCormack T, Carlisle J, et al. The measurement of adult blood pressure and management of hypertension before elective surgery: joint guidelines from the Association of Anaesthetists of Great Britain and Ireland and the British Hypertension Society. Anaesthesia. 2016;71(3):326–337.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 45-year-old woman with type 2 diabetes controlled on metformin (HbA1c 52 mmol/mol) and hypertension controlled on amlodipine is scheduled for elective laparoscopic cholecystectomy. She climbs three flights of stairs daily without symptoms. What is her ASA physical status class?`,
      options: [
        `ASA I`,
        `ASA II`,
        `ASA III`,
        `ASA IV`,
        `ASA II E`,
      ],
      correctAnswer: 1,
      explanation: `Well-controlled diabetes and hypertension without functional limitation are examples of mild systemic disease, which is ASA II. ASA I is reserved for healthy patients without systemic disease. ASA III requires severe systemic disease with substantive functional limitation, for example poorly controlled diabetes or COPD. ASA IV means disease that is a constant threat to life, such as recent myocardial infarction. The suffix E applies only to emergency surgery, where delay would increase the threat to life or limb, which is not the case for an elective cholecystectomy.`,
    },
    {
      id: 'q2',
      question: `A 68-year-old man is listed for elective open repair of a large incisional hernia involving the peritoneal cavity. He had a myocardial infarction 4 years ago, has had no symptoms since, takes no insulin, has a creatinine of 98 µmol/L and has never had a stroke or heart failure. What is his Revised Cardiac Risk Index score?`,
      options: [
        `0`,
        `1, because only his age counts`,
        `3`,
        `2`,
        `4`,
      ],
      correctAnswer: 3,
      explanation: `He scores one point for intraperitoneal surgery (high-risk surgery in RCRI terms) and one for a history of ischaemic heart disease (previous myocardial infarction), giving 2. Age is not an RCRI factor, so the option citing age is wrong. He has no heart failure, no cerebrovascular disease, no insulin-treated diabetes and his creatinine is well below 177 µmol/L, so scores of 3 or 4 overestimate. A score of 0 ignores both his surgery and his infarction history. With two factors, his risk is elevated and functional capacity should be assessed.`,
    },
    {
      id: 'q3',
      question: `A 59-year-old man with an RCRI score of 2 is booked for an elective anterior resection. He farms daily and climbs a steep hill to his farm without chest pain or breathlessness. His ECG shows old inferior Q waves and he is on aspirin, atenolol and a statin. What is the most appropriate next step?`,
      options: [
        `Proceed with surgery, continuing his atenolol and statin`,
        `Request a dobutamine stress echocardiogram before surgery`,
        `Refer for coronary angiography and prophylactic revascularisation`,
        `Stop atenolol a week before surgery to avoid intraoperative hypotension`,
        `Defer surgery for 6 months to allow cardiac rehabilitation`,
      ],
      correctAnswer: 0,
      explanation: `Although his RCRI indicates elevated risk, his functional capacity clearly exceeds 4 METs, so guidelines recommend proceeding without further testing, continuing established beta-blockers and statins. Stress testing is reserved for poor or unknown functional capacity when the result would change management. Prophylactic revascularisation in stable coronary disease does not improve outcome (CARP trial). Stopping a beta-blocker risks rebound tachycardia and ischaemia. Delaying cancer surgery for 6 months has no justification and would risk disease progression.`,
    },
    {
      id: 'q4',
      question: `A 64-year-old man needs elective total knee replacement. He had a drug-eluting coronary stent inserted 7 weeks ago for stable angina and takes aspirin and clopidogrel. What is the most appropriate management?`,
      options: [
        `Stop both antiplatelet drugs 7 days before surgery and proceed`,
        `Stop clopidogrel 5 days before surgery and bridge with enoxaparin`,
        `Postpone surgery, ideally until 6 months after stenting, in discussion with the cardiologist`,
        `Switch clopidogrel to warfarin and proceed after 2 weeks`,
        `Proceed now while continuing both drugs, since bleeding risk in knee replacement is low`,
      ],
      correctAnswer: 2,
      explanation: `Knee replacement is elective, and both ACC/AHA and ESC guidance advise delaying elective surgery until about 6 months after a drug-eluting stent placed electively, because interrupting dual antiplatelet therapy early risks stent thrombosis. Stopping both drugs is the most dangerous choice. Heparin bridging does not protect against stent thrombosis, which is platelet-mediated, and warfarin is not a substitute. Continuing dual therapy through major orthopaedic surgery carries significant bleeding risk, and there is no reason to accept it when surgery can safely wait.`,
    },
    {
      id: 'q5',
      question: `A 72-year-old woman listed for elective hip replacement gives a history of two episodes of syncope while walking to market. There is a harsh ejection systolic murmur radiating to the carotids and a slow-rising pulse. What is the most appropriate next step?`,
      options: [
        `Proceed under spinal anaesthesia, which avoids the problems of general anaesthesia`,
        `Start a beta-blocker the evening before surgery and proceed`,
        `Request a chest X-ray and proceed if the heart size is normal`,
        `Proceed with invasive arterial monitoring under general anaesthesia`,
        `Defer surgery and arrange echocardiography and cardiology review for possible valve intervention`,
      ],
      correctAnswer: 4,
      explanation: `Exertional syncope with these signs strongly suggests severe symptomatic aortic stenosis, an active cardiac condition that should be assessed and, where feasible, treated before elective intermediate-risk surgery. Spinal anaesthesia is particularly hazardous because sudden vasodilatation in a patient with fixed cardiac output can cause cardiac arrest. Starting a beta-blocker the night before is both unhelpful and associated with harm. A chest X-ray does not assess valve severity. Invasive monitoring alone does not remove the risk of an untreated severe lesion before elective surgery.`,
    },
    {
      id: 'q6',
      question: `A 55-year-old man with type 2 diabetes on dapagliflozin and metformin is booked for an elective right hemicolectomy next week. Which instruction about his dapagliflozin is most appropriate?`,
      options: [
        `Continue it throughout, as it does not cause hypoglycaemia`,
        `Stop it at least 3 days before surgery`,
        `Omit only the morning dose on the day of surgery`,
        `Replace it with glibenclamide for the week before surgery`,
        `Stop it 4 weeks before surgery`,
      ],
      correctAnswer: 1,
      explanation: `SGLT2 inhibitors cause euglycaemic diabetic ketoacidosis in the setting of fasting and surgical stress, and FDA labelling and the 2024 AHA/ACC guideline advise stopping them at least 3 days before surgery (4 days for ertugliflozin). Their low risk of hypoglycaemia does not make continuation safe. Omitting only the morning dose leaves enough drug to cause ketoacidosis. Substituting a sulphonylurea adds hypoglycaemia risk during fasting. Stopping for 4 weeks is unnecessary and would worsen glycaemic control without benefit.`,
    },
    {
      id: 'q7',
      question: `A 34-year-old woman with symptomatic uterine fibroids is booked for myomectomy in 3 weeks. Haemoglobin is 82 g/L, MCV 66 fL and ferritin 6 µg/L. She is haemodynamically stable. What is the best preoperative management?`,
      options: [
        `Give intravenous iron now and recheck haemoglobin before surgery`,
        `Transfuse two units of blood the day before surgery`,
        `Prescribe oral folic acid and proceed as planned`,
        `Proceed with surgery and transfuse intraoperatively if needed`,
        `Start oral ferrous sulphate and proceed on schedule regardless of the response`,
      ],
      correctAnswer: 0,
      explanation: `She has iron deficiency anaemia (low MCV, ferritin well below 30 µg/L) and only 3 weeks before surgery, which is too short for oral iron to correct the deficit reliably. Intravenous iron is the preferred patient blood management step, with a haemoglobin check before surgery. Routine transfusion of a stable patient exposes her to transfusion risks and uses a scarce resource without correcting iron stores. Folic acid does not treat iron deficiency. Proceeding anaemic increases transfusion and complication risk, and oral iron without reassessment ignores the response.`,
    },
    {
      id: 'q8',
      question: `A 19-year-old man with HbSS sickle cell disease, in steady state with a baseline haemoglobin of 75 g/L, is scheduled for elective laparoscopic cholecystectomy for symptomatic gallstones. What is the most appropriate preoperative transfusion strategy?`,
      options: [
        `No transfusion, because laparoscopic surgery is low risk`,
        `Exchange transfusion to reduce HbS below 10%`,
        `Transfuse to a haemoglobin of 140 g/L to maximise oxygen delivery`,
        `Simple top-up transfusion to a haemoglobin of about 100 g/L`,
        `Transfuse only if the operation lasts longer than 2 hours`,
      ],
      correctAnswer: 3,
      explanation: `The TAPS trial showed that in HbSS patients having low- or medium-risk surgery, such as cholecystectomy, preoperative top-up transfusion to about 100 g/L significantly reduced complications, especially acute chest syndrome. Withholding transfusion was associated with more serious complications. Exchange transfusion is reserved for high-risk surgery or high baseline haemoglobin and an HbS target below 10% is not standard. Transfusing to 140 g/L raises viscosity and promotes vaso-occlusion. Transfusion decisions are made before surgery, not conditionally on its duration.`,
    },
    {
      id: 'q9',
      question: `A 70-year-old man with non-valvular atrial fibrillation (no previous stroke) on warfarin, INR 2.6, is booked for elective inguinal hernia repair. What is the most appropriate anticoagulation plan?`,
      options: [
        `Continue warfarin and proceed regardless of the INR`,
        `Stop warfarin 2 days before surgery and give vitamin K on the morning of surgery`,
        `Stop warfarin 5 days before surgery, check INR is below 1.5, and do not bridge`,
        `Stop warfarin 5 days before and bridge with therapeutic enoxaparin`,
        `Switch to aspirin for 2 weeks around surgery`,
      ],
      correctAnswer: 2,
      explanation: `For a procedure with meaningful bleeding risk, warfarin is stopped 5 days before and the INR confirmed below 1.5. The BRIDGE trial showed that in atrial fibrillation without very high thrombotic risk, omitting heparin bridging was non-inferior for thromboembolism and caused less major bleeding, so bridging is not indicated. Proceeding at an INR of 2.6 increases haematoma risk. Stopping only 2 days before is insufficient for warfarin's long half-life. Aspirin does not provide adequate stroke prevention in AF and adds bleeding risk.`,
    },
    {
      id: 'q10',
      question: `A 4-year-old boy is listed for elective inguinal herniotomy at 9 a.m. His mother asks when he should stop drinking. According to current European paediatric guidance, which instruction is most appropriate?`,
      options: [
        `Nothing by mouth from midnight`,
        `Clear fluids allowed until 4 hours before surgery`,
        `Clear fluids allowed until 6 hours before surgery`,
        `Milk allowed until 2 hours before surgery`,
        `Clear fluids allowed until 1 hour before surgery`,
      ],
      correctAnswer: 4,
      explanation: `European paediatric consensus (2018) and the ESAIC 2022 guideline allow clear fluids up to 1 hour before anaesthesia in children, which reduces thirst, distress, dehydration and hypoglycaemia without increasing aspiration risk. Fasting from midnight is outdated and harmful in young children. Four- and six-hour limits for clear fluids are unnecessarily long; those intervals apply to breast milk and to formula, non-human milk and light meals respectively. Milk is not a clear fluid, so it is not permitted until 2 hours before surgery.`,
    },
    {
      id: 'q11',
      question: `A 52-year-old man is scheduled for a laparotomy. He has taken prednisolone 15 mg daily for 6 months for rheumatoid arthritis. Which perioperative steroid plan is most appropriate?`,
      options: [
        `Continue his usual dose and give hydrocortisone 100 mg IV at induction followed by supplementation for the stress period`,
        `Stop prednisolone 1 week before surgery to improve wound healing`,
        `Give no supplementation, because 15 mg prednisolone already exceeds physiological needs`,
        `Give dexamethasone 4 mg orally the night before only`,
        `Withhold steroids and give hydrocortisone only if hypotension occurs`,
      ],
      correctAnswer: 0,
      explanation: `He is at risk of hypothalamic-pituitary-adrenal suppression (5 mg prednisolone or more for at least 4 weeks). Current guidance recommends continuing the usual dose and giving hydrocortisone 100 mg IV at induction, followed by continued supplementation (for example, an infusion of 200 mg per 24 hours) for major surgery. Stopping steroids risks adrenal crisis and disease flare. His daily dose does not cover the stress response of a laparotomy. A single oral dexamethasone dose is inadequate, and waiting for hypotension delays treatment of a crisis.`,
    },
    {
      id: 'q12',
      question: `A 38-year-old woman is listed for elective total thyroidectomy for a toxic multinodular goitre. Her pulse is 118/min, she has a fine tremor and her free T4 is markedly raised. She has not been on treatment. What is the most appropriate management?`,
      options: [
        `Proceed with surgery, which will cure her hyperthyroidism`,
        `Defer surgery and render her euthyroid with an antithyroid drug and a beta-blocker first`,
        `Give radioactive iodine the day before surgery`,
        `Proceed after a single dose of IV propranolol in the anaesthetic room`,
        `Give levothyroxine to suppress TSH before surgery`,
      ],
      correctAnswer: 1,
      explanation: `Operating on an uncontrolled thyrotoxic patient risks thyroid storm with hyperpyrexia, arrhythmia and heart failure. She should be made clinically and biochemically euthyroid with carbimazole or propylthiouracil and a beta-blocker for symptom control before elective thyroidectomy. Surgery does eventually cure her, but not safely while toxic. Radioactive iodine is an alternative definitive treatment, not a preoperative preparation, and takes weeks to work. A single dose of propranolol does not address the underlying hormone excess. Levothyroxine would worsen thyrotoxicosis.`,
    },
    {
      id: 'q13',
      question: `A 58-year-old obese man (BMI 38 kg/m2) is booked for elective umbilical hernia repair. His wife reports loud snoring and pauses in breathing at night, he feels tired during the day, and he is hypertensive with a neck circumference of 45 cm. Which statement best describes his risk?`,
      options: [
        `He has a STOP-BANG score of 3 and a low risk of sleep apnoea`,
        `Snoring is irrelevant to anaesthetic planning`,
        `He needs spirometry before any anaesthetic`,
        `He should receive routine opioid PCA after surgery`,
        `He has a high STOP-BANG score and should be managed as likely moderate to severe obstructive sleep apnoea`,
      ],
      correctAnswer: 4,
      explanation: `He scores on snoring, tiredness, observed apnoea, pressure, BMI over 35, age over 50, neck over 40 cm and male gender, giving 8 of 8, a high-risk score for moderate to severe OSA. This affects airway management, opioid use and postoperative monitoring. A score of 3 underestimates his features. Snoring is a key component of the screen. Spirometry does not diagnose OSA. Opioid patient-controlled analgesia without monitoring is particularly hazardous in OSA; opioid-sparing multimodal analgesia is preferred.`,
    },
    {
      id: 'q14',
      question: `A 76-year-old woman with chronic bronchitis and a recent chest infection 3 weeks ago (SpO2 94%) is planned for an open cholecystectomy expected to last about 2.5 hours. Which feature in her assessment carries the highest individual weighting in the ARISCAT score?`,
      options: [
        `Age 76 years`,
        `Oxygen saturation of 94%`,
        `Upper abdominal incision`,
        `Respiratory infection within the last month`,
        `Anticipated duration of 2.5 hours`,
      ],
      correctAnswer: 3,
      explanation: `In ARISCAT, a respiratory infection within the last month scores 17 points, the highest of her features. Upper abdominal incision scores 15, surgery lasting 2–3 hours scores 16, SpO2 of 91–95% scores 8 and age 51–80 years scores 3. Her total (3 + 8 + 17 + 15 + 16 = 59) places her at high risk of pulmonary complications, which argues for deferring elective surgery after the infection, chest optimisation, consideration of a laparoscopic approach and careful postoperative physiotherapy and analgesia.`,
    },
    {
      id: 'q15',
      question: `A healthy 24-year-old man (ASA I) is booked for excision of a small lipoma on his back under local anaesthesia. Which preoperative investigations are required?`,
      options: [
        `Full blood count, electrolytes, urea, creatinine and ECG`,
        `Chest X-ray and full blood count`,
        `No routine investigations are needed`,
        `Clotting screen and group and save`,
        `Fasting blood glucose and urinalysis`,
      ],
      correctAnswer: 2,
      explanation: `NICE NG45 and similar guidance recommend no routine tests for ASA I patients undergoing minor surgery, because results rarely change management, cause delay and cost, and false positives prompt further tests. Electrolytes, ECG and chest X-ray in a fit young man are unjustified. A clotting screen is only indicated by a positive bleeding history or anticoagulant use, and group and save is unnecessary for a procedure with negligible blood loss. Glucose and urinalysis should be guided by symptoms or risk factors, not done routinely.`,
    },
    {
      id: 'q16',
      question: `A 47-year-old man with type 1 diabetes on basal-bolus insulin is first on the list for an elective laparotomy. He will be nil by mouth for at least 24 hours after surgery. What is the most appropriate perioperative glycaemic management?`,
      options: [
        `Omit all insulin from the night before surgery and check glucose after surgery`,
        `Give his usual full doses of rapid-acting and basal insulin on the morning of surgery`,
        `Continue basal insulin at a reduced dose and start a variable-rate IV insulin infusion with glucose-containing fluid and potassium`,
        `Switch to metformin until he is eating`,
        `Give sliding-scale subcutaneous insulin only when glucose exceeds 15 mmol/L`,
      ],
      correctAnswer: 2,
      explanation: `A type 1 diabetic having major surgery with a prolonged fast needs a variable-rate intravenous insulin infusion with a glucose-containing fluid and potassium, while continuing basal insulin (usually about 80% of the dose) to prevent rebound ketoacidosis when the infusion stops. Omitting all insulin in type 1 diabetes rapidly causes ketoacidosis. Full bolus doses while fasting cause hypoglycaemia. Metformin is ineffective in type 1 diabetes. Reactive subcutaneous sliding scales lead to wide glucose swings and are not recommended.`,
    },
    {
      id: 'q17',
      question: `A 26-year-old woman who is 18 weeks pregnant has a 2 cm mobile breast lump that is clinically benign (fibroadenoma) on triple assessment. She asks whether to have it excised now. What is the most appropriate advice?`,
      options: [
        `Excise it now under general anaesthesia, because the second trimester is the safest time`,
        `Terminate the pregnancy to allow excision`,
        `Excise it immediately under local anaesthesia without obstetric input`,
        `Refuse any future surgery because of the risk to the fetus`,
        `Defer excision until after delivery, with follow-up during pregnancy`,
      ],
      correctAnswer: 4,
      explanation: `Elective surgery should be deferred until after delivery; a benign fibroadenoma confirmed on triple assessment poses no urgent threat, so the small risks of anaesthesia and surgery during pregnancy are not justified. The second trimester is preferred only for surgery that is urgent but not emergency. Termination for a benign lump is entirely inappropriate. Operating without obstetric involvement is poor practice. Refusing all future surgery is wrong because indicated surgery must never be denied because of pregnancy.`,
    },
    {
      id: 'q18',
      question: `A 66-year-old man with atrial fibrillation on apixaban 5 mg twice daily (creatinine clearance 70 mL/min) is scheduled for elective open inguinal hernia repair, a procedure of low to moderate bleeding risk. When should his last dose be taken?`,
      options: [
        `Omit apixaban for 1 day before surgery, so the last dose is taken 2 days before surgery`,
        `Stop apixaban 5 days before surgery and bridge with enoxaparin`,
        `Continue apixaban including the morning dose`,
        `Stop apixaban 7 days before surgery`,
        `Stop apixaban 2 days before and give vitamin K on admission`,
      ],
      correctAnswer: 0,
      explanation: `Using the PAUSE protocol, apixaban is omitted for 1 day before a low or moderate bleeding risk procedure in patients with adequate renal function, so the last dose is taken 2 days before surgery, giving roughly 36 hours or more without drug. Bridging with heparin is unnecessary for DOACs because of their short half-lives and increases bleeding. Continuing through surgery increases haematoma risk. A 7-day interruption leaves him unprotected unnecessarily. Vitamin K has no effect on factor Xa inhibitors.`,
    },
    {
      id: 'q19',
      question: `A 54-year-old man has elective inguinal hernia repair cancelled on the morning of surgery because his blood pressure is 172/98 mmHg. His primary care records show readings of 150/90 mmHg on treatment over the last year. He is asymptomatic. What should have happened?`,
      options: [
        `Cancellation was correct; any reading above 160/100 mmHg mandates cancellation`,
        `Surgery should have proceeded, as the pressure is below 180/110 mmHg and documented control is adequate`,
        `He should have received IV labetalol to bring the pressure below 120/80 mmHg before induction`,
        `He should have had an echocardiogram before any decision`,
        `Cancellation was correct and surgery should be deferred for 6 months`,
      ],
      correctAnswer: 1,
      explanation: `The AAGBI and British Hypertension Society guideline advises against cancelling patients whose blood pressure is below 160/100 mmHg in primary care and whose reading at the hospital is below 180/110 mmHg. Anxiety on the day often raises readings. Cancellation at 172/98 mmHg with documented control was unnecessary. Aggressive acute lowering to normal values risks cerebral and myocardial hypoperfusion. Echocardiography is not required for asymptomatic controlled hypertension, and a 6-month delay has no basis.`,
    },
    {
      id: 'q20',
      question: `An 80-year-old woman with a Clinical Frailty Scale score of 6, mild cognitive impairment and five regular medications is listed for elective repair of an asymptomatic paraumbilical hernia. Which is the most appropriate initial approach?`,
      options: [
        `Proceed as she is ASA II and the operation is minor`,
        `Refuse surgery because of her age`,
        `Arrange coronary angiography to exclude coronary disease`,
        `Comprehensive geriatric assessment and a shared discussion of goals, including the option of not operating`,
        `Admit her one week before surgery for bed rest and intravenous fluids`,
      ],
      correctAnswer: 3,
      explanation: `She is frail with cognitive impairment, which strongly predicts delirium, complications and loss of independence. For an asymptomatic hernia, the balance of benefit and harm must be explored with her and her family, ideally supported by comprehensive geriatric assessment, medication review and delirium prevention planning. Age alone is not a reason to refuse surgery. Her frailty makes the "minor surgery, proceed" approach inappropriate. Angiography is not indicated without symptoms. Prolonged preoperative bed rest causes deconditioning.`,
    },
    {
      id: 'q21',
      question: `A 63-year-old man with recent onset of exertional dyspnoea is listed for a Whipple procedure for a pancreatic head tumour. He cannot climb one flight of stairs. Which preoperative investigation is most likely to change his management?`,
      options: [
        `Routine coronary angiography with a view to stenting`,
        `Pulmonary function tests only`,
        `A repeat full blood count`,
        `Transthoracic echocardiography and natriuretic peptide measurement`,
        `No cardiac evaluation, because cancer surgery should not be delayed`,
      ],
      correctAnswer: 3,
      explanation: `Unexplained new dyspnoea with poor functional capacity before high-risk surgery is an indication for echocardiography, and natriuretic peptides help stratify risk and guide postoperative monitoring. These can reveal heart failure, valve disease or pulmonary hypertension that would change anaesthetic and postoperative plans. Routine angiography and stenting would force dual antiplatelet therapy and delay cancer surgery without proven benefit. Lung function tests alone miss cardiac causes. Ignoring new symptoms is unsafe even when surgery is time-sensitive.`,
    },
    {
      id: 'q22',
      question: `A 23-year-old woman is listed for elective breast reduction. She smokes 15 cigarettes a day and asks how long she needs to stop before surgery for it to make a meaningful difference to wound complications. What is the best answer?`,
      options: [
        `At least 4 weeks, ideally longer, with continued abstinence after surgery`,
        `Stopping on the morning of surgery is enough`,
        `12 hours, to clear carbon monoxide`,
        `Stopping is harmful in the final week before surgery`,
        `Smoking has no effect on wound healing`,
      ],
      correctAnswer: 0,
      explanation: `Wound and flap complications are strongly linked to smoking, and benefits on healing and pulmonary complications are seen with abstinence of about 4 weeks or more, increasing with longer periods. Carbon monoxide clears within 12–24 hours, improving oxygen delivery, but this does not reverse the microvascular effects on wound healing. Stopping on the day is too late for wound benefit. The old idea that stopping shortly before surgery is harmful is not supported, and smoking clearly impairs healing.`,
    },
    {
      id: 'q23',
      question: `A 41-year-old man with alcohol-related cirrhosis has a bilirubin of 45 µmol/L, albumin 30 g/L, INR 1.9, mild ascites and no encephalopathy. He requests elective repair of a symptomatic inguinal hernia. What is his Child-Pugh class and the most appropriate advice?`,
      options: [
        `Class A; proceed as a day case`,
        `Class C; elective surgery should be avoided`,
        `Class B; optimise ascites, nutrition and coagulation first and proceed only after careful multidisciplinary assessment`,
        `Class A; proceed after a single transfusion of fresh frozen plasma`,
        `Class C; proceed urgently before his liver deteriorates further`,
      ],
      correctAnswer: 2,
      explanation: `He scores 2 for bilirubin 34–50 µmol/L, 2 for albumin 28–35 g/L, 2 for INR 1.7–2.3, 2 for mild ascites and 1 for no encephalopathy, a total of 9, which is Child-Pugh B. Elective surgery in class B carries substantial risk and requires optimisation of ascites, nutrition and coagulation, with careful case-by-case assessment. He is not class A, so day-case repair is inappropriate. Class C would argue against elective surgery, but he does not meet it. FFP does not correct the underlying risk.`,
    },
    {
      id: 'q24',
      question: `A 37-year-old man with a perforated duodenal ulcer presents 30 hours after onset with generalised peritonitis, pulse 124/min, blood pressure 88/50 mmHg and a creatinine of 210 µmol/L. Which statement best describes appropriate preoperative care?`,
      options: [
        `Defer surgery for 48 hours to optimise renal function`,
        `Resuscitate with fluids, antibiotics and monitoring in parallel with preparation, then operate promptly for source control with planned critical care`,
        `Operate immediately without fluids, as resuscitation delays surgery`,
        `Obtain an echocardiogram and stress test before surgery`,
        `Treat with conservative management only because his ASA is IV E`,
      ],
      correctAnswer: 1,
      explanation: `In emergency surgery for sepsis, resuscitation and source control go together: oxygen, intravenous fluids, early broad-spectrum antibiotics, urinary catheter and monitoring, followed by prompt laparotomy, since the source of sepsis can only be controlled in theatre. Deferring surgery for 48 hours allows sepsis to progress. Inducing anaesthesia without any resuscitation in a hypotensive patient risks cardiovascular collapse. Cardiac investigations would cause harmful delay. A high ASA grade informs risk discussion and the need for critical care but is not a reason to withhold surgery.`,
    },
    {
      id: 'q25',
      question: `A 62-year-old woman is booked for elective open hemicolectomy. On nutritional screening she has lost 14% of her body weight over 4 months, her BMI is 18 kg/m2 and her albumin is 27 g/L with normal liver and renal function. What is the most appropriate plan?`,
      options: [
        `Proceed as planned, because albumin will correct after surgery`,
        `Start total parenteral nutrition for 6 weeks before surgery`,
        `Give an albumin infusion on the day of surgery`,
        `Cancel surgery until her BMI exceeds 25 kg/m2`,
        `Provide preoperative nutritional therapy, preferably enteral or oral supplements, for about 7–14 days before surgery`,
      ],
      correctAnswer: 4,
      explanation: `She meets ESPEN criteria for severe nutritional risk (weight loss over 10–15% within 6 months, BMI below 18.5 kg/m2 and albumin below 30 g/L without organ dysfunction). ESPEN recommends nutritional therapy, preferably via the gut with oral supplements or enteral feeding, for 7–14 days before major surgery, even if surgery is delayed. Proceeding unprepared increases complications. Parenteral nutrition is reserved for when the gut cannot be used. Albumin infusion does not treat malnutrition. Waiting for a BMI above 25 kg/m2 would delay cancer surgery unacceptably.`,
    },
  ],
};

export default article;
