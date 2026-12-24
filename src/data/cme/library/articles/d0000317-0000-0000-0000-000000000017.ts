import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Perioperative Care: Optimising Surgical Outcomes',

  overview: `Every operation is a controlled injury. The surgeon decides where to cut, but the patient's heart, lungs, kidneys, blood, nutritional reserve and immune system decide whether that injury is survived and healed. Perioperative care is the discipline of preparing the patient for that injury, protecting them during it and supporting them through recovery, so that the technical success of the operation becomes a good outcome for the person who had it.

The case for taking perioperative care seriously is strongest in our own setting. The African Surgical Outcomes Study, a seven-day prospective cohort across many African countries, found that patients were younger and had lower baseline risk than in comparable high-income cohorts, yet their in-hospital mortality after surgery was about twice the global average, and most of the deaths occurred after the operation, on the wards. In other words, many patients in African hospitals do not die because the operation failed; they die because a complication was not prevented, not recognised early, or not rescued. Much of this is within the reach of a ward team that assesses carefully, optimises what can be optimised, follows simple protocols and watches the patient closely afterwards.

The perioperative period runs from the decision to operate until the patient has recovered from the operation and its consequences. It is usually divided into the preoperative phase (assessment, risk stratification, optimisation, consent and preparation), the intraoperative phase (safety processes, anaesthesia, antibiotic and thromboprophylaxis, temperature, fluid and glucose management) and the postoperative phase (monitoring, analgesia, fluids, nutrition, mobilisation, and the prevention, detection and treatment of complications).

This lecture covers the definitions and scale of the problem; the physiology of the surgical stress response; the structure of preoperative assessment and the use of investigations; risk stratification with the ASA grade, the Revised Cardiac Risk Index, functional capacity, pulmonary and frailty tools; optimisation of the common comorbidities, including hypertension, diabetes, anaemia, sickle cell disease and malnutrition; management of regular medications, especially anticoagulants and antiplatelet drugs; fasting, consent and the WHO Surgical Safety Checklist; prevention of surgical site infection and venous thromboembolism; Enhanced Recovery After Surgery; postoperative care and the recognition and management of common complications; special groups (children, older people and pregnant women); and practice where resources are limited. Detailed fluid and electrolyte therapy, surgical nutrition, blood transfusion and critical care are covered in their own library articles and are touched on here only as they bear on perioperative planning.`,

  learningObjectives: [
    `Define the perioperative period and its phases, and explain how the surgical stress response shapes perioperative risk.`,
    `Take a structured preoperative history and examination and request preoperative investigations selectively, interpreting the results in the context of the planned operation.`,
    `Assign an ASA physical status grade, calculate a Revised Cardiac Risk Index score, estimate functional capacity and use these to decide whether further cardiac or pulmonary evaluation is needed.`,
    `Plan the optimisation of hypertension, diabetes, anaemia, sickle cell disease, malnutrition, smoking and alcohol use before elective surgery.`,
    `Plan the perioperative management of warfarin, direct oral anticoagulants, antiplatelet drugs, insulin, oral hypoglycaemic agents and long-term corticosteroids.`,
    `Prescribe appropriate antibiotic prophylaxis and venous thromboembolism prophylaxis based on wound class, procedure and patient risk.`,
    `List the core elements of an Enhanced Recovery After Surgery pathway and explain the evidence for each.`,
    `Recognise, investigate and manage the common postoperative complications, including fever, respiratory complications, myocardial injury, acute kidney injury, delirium, anastomotic leak, wound dehiscence and venous thromboembolism.`,
    `Adapt perioperative care to children, older and frail patients, pregnant women and resource-limited settings.`,
  ],

  sections: [
    {
      title: 'Definitions and the Scale of the Problem',
      content: `**Perioperative medicine** is the multidisciplinary care of a patient from the moment surgery is contemplated until full recovery. It involves surgeons, anaesthetists, physicians, nurses, physiotherapists, dietitians and pharmacists, and it increasingly treats the surgical episode as an opportunity to improve the patient's long-term health (stopping smoking, controlling blood pressure, diagnosing diabetes or anaemia).

Some key terms are used throughout this lecture.

| Term | Meaning |
|---|---|
| Elective surgery | Planned surgery that can be scheduled at a time to suit patient and team; full optimisation is possible |
| Expedited (time-sensitive) surgery | Surgery needed within days to weeks, e.g. cancer resection; limited optimisation |
| Urgent surgery | Surgery within hours of the decision, for an acute condition threatening life, limb or organ |
| Immediate (emergency) surgery | Life-saving surgery performed with resuscitation, within minutes |
| Postoperative morbidity | Any deviation from the normal postoperative course, often graded with the Clavien–Dindo system |
| Failure to rescue | Death after a complication that could have been treated had it been recognised and acted on in time |

The UK National Confidential Enquiry into Patient Outcome and Death (NCEPOD) uses the categories immediate, urgent, expedited and elective, and many hospitals adopt them to prioritise theatre lists.`,
      subsections: [
        {
          title: 'Global and African burden',
          content: `The Lancet Commission on Global Surgery (2015) estimated that about five billion people lack access to safe, affordable surgical and anaesthesia care when they need it, and that the gap is widest in sub-Saharan Africa and South Asia. More than 300 million operations are performed worldwide each year, and postoperative death is now recognised as a major contributor to global mortality.

The African Surgical Outcomes Study (ASOS), published in the Lancet in 2018, followed adult inpatients undergoing surgery in hospitals across Africa, including Nigeria, for up to 30 days. Its central findings were that almost one patient in five (about 18%) developed a postoperative complication and that mortality was roughly twice the global average despite a younger, lower-risk population. Most deaths followed a complication on the ward. The authors highlighted inadequate postoperative surveillance and failure to rescue as major contributors.

In Nigerian practice, several features add to perioperative risk: late presentation with advanced disease (perforated typhoid enteritis, strangulated hernias, neglected malignancy); a high prevalence of hypertension, often undiagnosed; sickle cell disease, of which Nigeria carries the largest burden in the world; malnutrition and anaemia; HIV infection; out-of-pocket payment, which delays investigations and blood; unreliable blood supply; and few critical care beds. None of these can be wished away, but each can be planned for.`,
        },
        {
          title: 'Grading complications: Clavien–Dindo',
          content: `Comparing outcomes requires a common language for complications. The Clavien–Dindo classification grades a complication by the treatment it required, which makes it reproducible across units.

| Grade | Definition | Example |
|---|---|---|
| I | Deviation from the normal course without need for drugs (other than antiemetics, antipyretics, analgesics, diuretics, electrolytes, physiotherapy) or interventions | Wound infection opened at the bedside |
| II | Requires drugs beyond those allowed in grade I, blood transfusion or parenteral nutrition | Pneumonia treated with antibiotics |
| IIIa | Requires surgical, endoscopic or radiological intervention without general anaesthesia | Ultrasound-guided drainage of a collection |
| IIIb | Intervention under general anaesthesia | Relaparotomy for anastomotic leak |
| IVa | Life-threatening single organ dysfunction needing intensive care | Respiratory failure requiring ventilation |
| IVb | Multiorgan dysfunction | Septic shock with renal failure |
| V | Death of the patient | |

The suffix "d" is added when the patient is discharged with an ongoing disability from the complication.`,
        },
      ],
    },
    {
      title: 'Physiology of the Surgical Stress Response',
      content: `Surgery, like any major injury, triggers a coordinated neuroendocrine, metabolic, inflammatory and immune response. In evolutionary terms it helped an injured animal survive: it conserves salt and water, mobilises fuel and primes immunity. In a patient who has been resuscitated, anaesthetised and given intravenous fluids, the same response becomes largely harmful, driving catabolism, insulin resistance, fluid retention and organ dysfunction. Much of modern perioperative care, including Enhanced Recovery After Surgery, is an attempt to blunt this response.`,
      subsections: [
        {
          title: 'Neuroendocrine and metabolic changes',
          content: `Afferent nerve signals from the wound and circulating cytokines activate the hypothalamic–pituitary–adrenal axis and the sympathetic nervous system.

| Hormone | Change | Main effect |
|---|---|---|
| ACTH and cortisol | Increased | Gluconeogenesis, protein breakdown, anti-inflammatory action |
| Catecholamines | Increased | Tachycardia, hypertension, glycogenolysis, lipolysis |
| Antidiuretic hormone | Increased | Water retention, concentrated urine, tendency to hyponatraemia |
| Aldosterone (via renin–angiotensin) | Increased | Sodium retention and potassium loss |
| Glucagon and growth hormone | Increased | Hyperglycaemia, lipolysis |
| Insulin | Relatively reduced; tissue insulin resistance | Hyperglycaemia even in non-diabetic patients |

The practical consequences are predictable. Urine output falls in the first 24 hours even in a well-filled patient, so a low urine output on the first night is not by itself a reason to pour in fluid. Sodium and water given in excess are retained, producing oedema, gut wall swelling, ileus and poor wound healing. Blood glucose rises, and in diabetic patients may become dangerous. Skeletal muscle is broken down to supply amino acids for healing and acute phase proteins, which is why prolonged fasting and immobility cause rapid loss of strength.`,
        },
        {
          title: 'Inflammation, immunity and phases',
          content: `Tissue injury releases cytokines, particularly interleukin-6, tumour necrosis factor and interleukin-1, which produce fever, tachycardia, leucocytosis and a rise in acute phase proteins such as C-reactive protein. A modest inflammatory response is normal in the first two to three days; a response that persists or rises after that suggests a complication. After major surgery a phase of relative immunosuppression follows, increasing susceptibility to infection.

Cuthbertson described two phases after injury. The **ebb phase** lasts hours and is marked by reduced metabolic rate and hypovolaemia. The **flow phase** follows, with a catabolic period of increased metabolic rate, negative nitrogen balance and weight loss, and then an anabolic period of repair lasting weeks.

The magnitude of the response is proportional to the size of the injury. Laparoscopic surgery, regional anaesthesia, avoidance of prolonged fasting, early feeding, good analgesia and normothermia all reduce it.`,
        },
      ],
    },
    {
      title: 'Preoperative Assessment',
      content: `Preoperative assessment has four aims: to confirm that the operation is indicated and the patient understands it; to identify and quantify risk; to optimise modifiable conditions; and to plan anaesthesia, analgesia and postoperative care, including the level of postoperative care (ward, high dependency or intensive care). For elective surgery it should take place well before admission, ideally in a preoperative assessment clinic, so that problems can be corrected without cancelling the operation on the day.`,
      subsections: [
        {
          title: 'History',
          content: `The history should be structured and specific.

- **Presenting surgical condition**: its urgency and its systemic effects (vomiting, weight loss, bleeding, sepsis).
- **Cardiovascular**: chest pain, breathlessness, orthopnoea, palpitations, syncope, known heart disease, hypertension, previous stents or valve surgery.
- **Functional capacity**: can the patient climb two flights of stairs or walk up a hill without stopping? This is one of the most useful single questions in perioperative assessment.
- **Respiratory**: cough, sputum, wheeze, chronic lung disease, recent respiratory infection, snoring and daytime sleepiness suggesting obstructive sleep apnoea.
- **Endocrine and renal**: diabetes and its control, thyroid disease, kidney disease.
- **Haematological**: sickle cell disease and its complications, bleeding tendency (excessive bleeding after dental extraction, circumcision or childbirth), previous venous thromboembolism.
- **Neurological and cognitive**: stroke, epilepsy, memory problems.
- **Previous anaesthesia**: difficult intubation, malignant hyperthermia, postoperative nausea and vomiting, suxamethonium apnoea in the patient or family.
- **Drugs**: every prescribed, over-the-counter and herbal medicine, with doses; anticoagulants and antiplatelets in particular. Ask about herbal preparations, which are widely used and can affect bleeding and liver function.
- **Allergies**: with the nature of the reaction.
- **Social**: smoking, alcohol, other substances, home support, ability to pay for drugs and blood.
- **Pregnancy**: last menstrual period in women of reproductive age.`,
        },
        {
          title: 'Examination',
          content: `Record weight, height and body mass index, pulse, blood pressure (both arms if vascular disease is suspected), respiratory rate, oxygen saturation on air and temperature. Look for pallor, jaundice, cyanosis, dehydration, oedema and signs of malnutrition (muscle wasting, loss of subcutaneous fat).

Examine the cardiovascular system for murmurs (particularly aortic stenosis, which carries high perioperative risk), signs of heart failure and arrhythmia. Examine the chest. The anaesthetist will assess the airway (mouth opening, Mallampati class, neck movement, dentition), but the surgical team should note obvious problems such as a large goitre or restricted neck movement. Examine the site of any planned regional block or neuraxial anaesthesia. Finally, examine the surgical condition itself and mark the operative site, including laterality, with the patient awake and agreeing.`,
        },
        {
          title: 'Preoperative investigations',
          content: `Investigations should answer a question, not fill a form. Routine testing of healthy patients for minor surgery rarely changes management, delays surgery, costs money the patient may not have, and generates false positives that lead to further tests. NICE guideline NG45 (2016) recommends tests according to the grade of surgery and the patient's ASA grade. Local practice adds tests that reflect local disease patterns.

| Test | Indication | Interpretation and action |
|---|---|---|
| Full blood count | Major or intermediate surgery; ASA III or IV; suspected anaemia; expected blood loss | Correct anaemia before elective surgery; group and save or crossmatch |
| Haemoglobin genotype | Any patient of African descent without a known result, before general anaesthesia (standard Nigerian practice) | HbSS or HbSC changes the whole perioperative plan |
| Urea, electrolytes, creatinine | ASA III or IV; renal disease, diabetes, hypertension; diuretics, ACE inhibitors; major surgery | Correct potassium; estimate creatinine clearance for drug dosing |
| Blood glucose and HbA1c | Diabetes or suspected diabetes | HbA1c above 69 mmol/mol (8.5%) suggests elective surgery should be deferred where safe |
| Coagulation screen | Anticoagulants, liver disease, bleeding history, major surgery with expected large blood loss | INR below 1.5 is usually acceptable for most surgery |
| Liver function tests | Jaundice, liver disease, heavy alcohol use, malnutrition | Albumin is a marker of risk and nutrition |
| 12-lead ECG | Known cardiovascular, renal or diabetic disease; older patients having major surgery | Look for ischaemia, arrhythmia, conduction block, left ventricular hypertrophy |
| Chest radiograph | Not routine; only for new or unstable cardiorespiratory signs or symptoms | Effusion, cardiomegaly, consolidation, metastases |
| Echocardiography | Murmur, suspected heart failure, unexplained breathlessness | Ejection fraction, valve disease, pulmonary pressure |
| Pregnancy test | Women of reproductive age, with consent | A positive result changes drug choice and timing |
| HIV and hepatitis B and C serology | With consent, according to local policy | Treatment planning, staff protection depends on universal precautions, not on testing |
| Urinalysis | Urological surgery, suspected urinary infection, diabetes | Treat infection before prosthetic or urological surgery |

A test that is abnormal must be acted on and documented. Nothing is worse medicolegally or clinically than an unread abnormal result in the notes of a patient who then comes to harm.`,
        },
      ],
    },
    {
      title: 'Risk Stratification',
      content: `Risk depends on the patient, the operation and the circumstances (urgency, skill and resources). Quantifying risk allows a shared decision with the patient, guides the need for further tests and optimisation, determines the level of postoperative care, and allows units to compare outcomes fairly.`,
      subsections: [
        {
          title: 'ASA physical status classification',
          content: `The American Society of Anesthesiologists (ASA) physical status classification is the most widely used global description of preoperative health.

| ASA class | Definition | Examples |
|---|---|---|
| I | A normal healthy patient | Fit non-smoker, minimal or no alcohol use |
| II | Mild systemic disease without substantive functional limitation | Controlled hypertension or diabetes, smoker, BMI 30–40, pregnancy |
| III | Severe systemic disease with substantive functional limitation | Poorly controlled diabetes or hypertension, COPD, BMI 40 or more, dialysis, stable angina, sickle cell disease with organ damage |
| IV | Severe systemic disease that is a constant threat to life | Recent myocardial infarction or stroke (within three months), ongoing ischaemia, severe valve dysfunction, sepsis, acute kidney injury |
| V | Moribund patient not expected to survive without the operation | Ruptured abdominal aortic aneurysm, massive trauma, intracranial bleed with mass effect |
| VI | Declared brain-dead patient whose organs are being removed for donation | |

The suffix **E** denotes emergency surgery (for example ASA IIIE). The ASA class correlates with mortality and complications, but it is a description of the patient, not a calculator of operative risk: it ignores the operation, and different observers often grade the same patient differently.`,
        },
        {
          title: 'Surgical risk and urgency',
          content: `Operations differ in their intrinsic risk. The ESC 2022 guideline groups procedures by estimated 30-day risk of cardiovascular death or myocardial infarction.

| Surgical risk | Estimated cardiac risk | Examples |
|---|---|---|
| Low | Less than 1% | Breast, dental, thyroid, eye, superficial surgery, minor gynaecological, minor orthopaedic and urological procedures |
| Intermediate | 1–5% | Intraperitoneal (e.g. cholecystectomy, splenectomy, hiatal hernia repair), carotid surgery, head and neck surgery, major orthopaedic and urological surgery, non-major intrathoracic surgery |
| High | More than 5% | Aortic and major vascular surgery, oesophagectomy, pancreatoduodenectomy, liver or bile duct resection, adrenalectomy, total cystectomy, repair of perforated bowel, pneumonectomy, open lower limb revascularisation for acute ischaemia or amputation |

Emergency surgery multiplies risk at every level: the patient is often septic, hypovolaemic and unprepared, and there is no time to optimise. In Nigeria, emergency laparotomy for typhoid perforation, intestinal obstruction or trauma accounts for much of the surgical mortality, which is why the emergency patient needs the most, not the least, senior attention.`,
        },
        {
          title: 'Cardiac risk: RCRI and functional capacity',
          content: `The **Revised Cardiac Risk Index** (RCRI; Lee and colleagues, 1999) identifies six independent predictors of major cardiac complications after non-cardiac surgery.

| RCRI risk factor | Definition |
|---|---|
| High-risk surgery | Intraperitoneal, intrathoracic or suprainguinal vascular surgery |
| Ischaemic heart disease | History of myocardial infarction, positive stress test, angina, nitrate use or pathological Q waves |
| Heart failure | History, pulmonary oedema, paroxysmal nocturnal dyspnoea, third heart sound, or chest radiograph signs |
| Cerebrovascular disease | Previous stroke or transient ischaemic attack |
| Diabetes treated with insulin | |
| Renal impairment | Preoperative creatinine above 2 mg/dL (about 177 micromol/L) |

Each factor scores one point. The risk of major cardiac events rises steeply with the score, from well under 1% with no factors to more than 10% with three or more in the original cohort; later studies have given somewhat different absolute figures, so use it to rank risk rather than to quote a precise number.

**Functional capacity** is expressed in metabolic equivalents (METs). One MET is resting oxygen consumption. A patient who can climb two flights of stairs, walk briskly up a hill or do heavy housework is working at 4 METs or more. Both the ACC/AHA (2014) and ESC (2022) guidelines use the inability to achieve 4 METs as a marker of higher risk. Self-reported capacity is crude, and the ESC guideline notes it is less reliable than formal testing, but it is free and available everywhere.

A practical stepwise approach, consistent with both guidelines, is as follows.

1. If surgery is an emergency, proceed, with monitoring and management guided by clinical findings.
2. Look for active cardiac conditions that must be treated first unless surgery is life-saving: acute coronary syndrome, decompensated heart failure, significant arrhythmia (fast atrial fibrillation, complete heart block, ventricular tachycardia) and severe symptomatic valve disease, especially aortic stenosis.
3. Estimate combined surgical and clinical risk with the RCRI.
4. If risk is low, proceed.
5. If risk is raised but the patient has good functional capacity (4 METs or more), proceed in most cases.
6. If risk is raised and functional capacity is poor or unknown, consider further evaluation (echocardiography, biomarkers such as BNP, stress imaging) only if the result would change management, and involve cardiology.

Do not start a high-dose beta-blocker just before surgery. The POISE trial (2008) showed that starting extended-release metoprolol on the day of surgery reduced myocardial infarction but increased stroke and overall mortality. Patients already on beta-blockers or statins should continue them.

Elective non-cardiac surgery should generally be delayed for at least 60 days after a myocardial infarction. After coronary stenting, elective surgery is ideally delayed until the minimum period of dual antiplatelet therapy is complete (commonly 6 months after a drug-eluting stent for stable disease, and longer after an acute coronary syndrome); this decision must be made with the cardiologist.`,
        },
        {
          title: 'Pulmonary, airway and other risk tools',
          content: `Postoperative pulmonary complications (atelectasis, pneumonia, respiratory failure, bronchospasm) are as common as cardiac complications after abdominal surgery and are a leading cause of death and prolonged stay.

| Risk factor group | Examples |
|---|---|
| Patient | Age over 60–65 years, COPD, smoking, heart failure, ASA III or more, functional dependence, low albumin, obstructive sleep apnoea, recent respiratory infection, low preoperative oxygen saturation |
| Procedure | Upper abdominal or thoracic incision, aortic surgery, head and neck surgery, duration over 2–3 hours, emergency surgery, general anaesthesia, residual neuromuscular blockade |

The **ARISCAT** score combines age, preoperative oxygen saturation, recent respiratory infection, anaemia, incision site, duration and emergency status into a low, intermediate or high risk category. The **STOP-BANG** questionnaire screens for obstructive sleep apnoea (Snoring, Tiredness, Observed apnoea, high blood Pressure, BMI over 35, Age over 50, Neck circumference over 40 cm, male Gender); a score of 5–8 suggests high risk, and such patients need careful opioid use and monitoring after surgery.

Other useful tools include the **Child–Turcotte–Pugh** and **MELD** scores in liver disease (elective surgery in Child–Pugh class C cirrhosis carries very high mortality and is generally avoided), the **Clinical Frailty Scale** in older patients, and composite calculators such as the ACS NSQIP risk calculator and, for emergency laparotomy, the P-POSSUM and NELA scores. These calculators were derived in high-income populations and may underestimate risk in our patients, who often present late; they still help to identify the patient who needs a senior surgeon and anaesthetist, and a critical care bed.`,
        },
      ],
    },
    {
      title: 'Optimising Comorbid Disease',
      content: `Optimisation means bringing each modifiable condition to the best state achievable in the time available. For elective surgery, it is better to postpone than to operate on an avoidably unfit patient; for urgent surgery, it means rapid resuscitation in the hours before theatre; and for immediate surgery, it means resuscitating while operating. The question to ask is always: will a delay make this patient safer, and will the surgical condition tolerate the delay?`,
      subsections: [
        {
          title: 'Hypertension and cardiovascular disease',
          content: `Hypertension is the commonest comorbidity in Nigerian surgical patients and is frequently first detected at preoperative assessment. Joint UK guidance from the Association of Anaesthetists and the British Hypertension Society (2016) advises that elective surgery should proceed if the blood pressure recorded in primary care or clinic in the previous year is below 160/100 mmHg, and that if no such reading exists, surgery may proceed if the pre-assessment clinic reading is below 180/110 mmHg. Patients with readings of 180/110 mmHg or higher should be referred for treatment before elective surgery. Acute lowering of blood pressure in the anaesthetic room, or the day before surgery, risks hypoperfusion and stroke and is not recommended.

Practical points:

- Continue most antihypertensives, including beta-blockers and calcium channel blockers, on the morning of surgery.
- ACE inhibitors and angiotensin receptor blockers are often omitted for 24 hours before surgery because they are associated with intraoperative hypotension; guidelines differ, and many anaesthetists continue them in heart failure. Follow the local anaesthetic department's policy.
- Diuretics are usually omitted on the morning of surgery.
- Look for end-organ damage: left ventricular hypertrophy on ECG, renal impairment, retinopathy.
- Severe aortic stenosis (often suspected from an ejection systolic murmur with syncope, angina or breathlessness) needs echocardiography and cardiology input before elective surgery.
- Decompensated heart failure must be treated before elective surgery; elective surgery is generally deferred for at least three months after a stroke.`,
        },
        {
          title: 'Diabetes mellitus',
          content: `Diabetic patients have higher rates of surgical site infection, myocardial infarction, acute kidney injury and longer hospital stay, and many in Nigeria are first diagnosed at preoperative assessment. Principles from the UK Joint British Diabetes Societies (JBDS) guidance are widely used.

- Check HbA1c within the previous three months. If it is above 69 mmol/mol (8.5%), consider deferring elective surgery to improve control, balancing this against the urgency of the surgical condition.
- Put diabetic patients first on the operating list to minimise fasting.
- Target capillary glucose of 6–10 mmol/L, accepting 4–12 mmol/L perioperatively.
- Use a variable rate intravenous insulin infusion (sliding scale) with a glucose-containing fluid when the patient will miss more than one meal, is on insulin and has poor control, or is having emergency surgery with unstable glucose.

| Medicine | Day before surgery | Day of surgery |
|---|---|---|
| Metformin | Take as normal | Usually continue if once or twice daily and only one meal is missed; omit if three times daily, if contrast is planned or if renal function is impaired |
| Sulphonylureas (e.g. gliclazide) | Take as normal | Omit the morning dose while fasting (risk of hypoglycaemia) |
| SGLT2 inhibitors (e.g. dapagliflozin, empagliflozin) | US (FDA, ADA) advice: stop at least 3 days before (4 days for ertugliflozin); UK CPOC advice: omit the day before and the day of surgery | Omit; restart only when eating and drinking normally (risk of euglycaemic ketoacidosis) |
| DPP-4 inhibitors | Take as normal | Usually continue |
| Long-acting insulin (e.g. glargine) | Reduce an evening dose by about 20% | Reduce a morning dose by about 20%; check glucose on admission |
| Premixed insulin twice daily | Normal dose | Halve the morning dose and monitor, or use an infusion |

Hypoglycaemia (glucose below 4 mmol/L) is treated immediately, with oral glucose if the patient can swallow or 75–100 mL of 20% glucose (or 150–200 mL of 10% glucose) intravenously if fasting or unconscious. Always check for ketones in a type 1 diabetic who becomes unwell.`,
        },
        {
          title: 'Anaemia and blood management',
          content: `Preoperative anaemia (WHO definition: haemoglobin below 13 g/dL in men and below 12 g/dL in non-pregnant women) is common in our patients because of iron deficiency, chronic disease, malaria, hookworm, malignancy and chronic blood loss. It is independently associated with increased morbidity, mortality and transfusion.

**Patient blood management** has three pillars: optimise the patient's own red cell mass before surgery, minimise blood loss during surgery, and tolerate anaemia within safe limits afterwards.

- Investigate anaemia before elective surgery: blood film, red cell indices, ferritin and transferrin saturation, and the cause (for example colonoscopy in unexplained iron deficiency in an adult).
- Treat iron deficiency with oral iron (for example ferrous sulphate 200 mg once daily or on alternate days) when surgery is six weeks or more away, or with intravenous iron when time is shorter or oral iron fails. The PREVENTT trial (2020) found that intravenous iron given shortly before major abdominal surgery to unselected anaemic patients did not reduce transfusion, which emphasises confirming iron deficiency and allowing time for a response.
- Reduce blood loss with meticulous haemostasis, tourniquets where appropriate, tranexamic acid in suitable operations (for example 1 g IV at induction in major orthopaedic surgery) and cell salvage where available.
- Use restrictive transfusion triggers in stable patients: generally haemoglobin of 7 g/dL, or 8 g/dL in patients with cardiovascular disease, rather than a fixed rule of 10 g/dL. Transfuse according to symptoms and ongoing loss, not to a number alone.
- Ensure blood is grouped, screened and crossmatched according to the hospital's maximum surgical blood ordering schedule, and that the patient's relatives have been asked to arrange donors in advance where the hospital relies on family replacement donation.`,
        },
        {
          title: 'Sickle cell disease',
          content: `Patients with sickle cell disease (HbSS, and to a lesser extent HbSC and HbS beta-thalassaemia) are at risk of vaso-occlusive crisis, acute chest syndrome, stroke, infection and death after surgery. Triggers include hypoxia, dehydration, hypothermia, acidosis, pain and infection.

- Plan with the haematologist. Know the baseline haemoglobin, history of acute chest syndrome, stroke, renal and cardiopulmonary complications, and previous transfusions and antibodies.
- The TAPS trial (2013) showed that, in HbSS patients having low- or medium-risk surgery, preoperative transfusion to a haemoglobin of about 10 g/dL reduced clinically important complications, chiefly acute chest syndrome. Simple top-up transfusion is usually sufficient; exchange transfusion is reserved for high-risk surgery or patients with a high baseline haemoglobin, on specialist advice. Do not transfuse above about 10 g/dL in HbSS because hyperviscosity increases the risk of sickling.
- Avoid prolonged fasting: give intravenous fluids during the fasting period.
- Keep the patient warm, well oxygenated (maintain saturation at or above the baseline, and give oxygen after surgery), well hydrated and pain-free.
- Use incentive spirometry and early mobilisation to prevent acute chest syndrome.
- Avoid tourniquets where possible; if essential, they should be used with caution and on specialist advice.
- Give thromboprophylaxis and appropriate antibiotics, and continue penicillin prophylaxis and folic acid.

Sickle cell trait (HbAS) does not usually require special measures beyond avoiding hypoxia and dehydration.`,
        },
        {
          title: 'Nutrition, smoking and alcohol',
          content: `**Malnutrition** impairs wound healing, immunity and muscle strength, and increases complications and mortality. Screen every patient with a simple tool such as MUST or NRS 2002, and assess with Subjective Global Assessment where screening is positive. The ESPEN guideline on clinical nutrition in surgery (2017) defines severe nutritional risk as any of: weight loss of more than 10–15% within six months, BMI below 18.5 kg/m², Subjective Global Assessment grade C or NRS score above 5, or serum albumin below 30 g/L without liver or kidney dysfunction. Such patients benefit from 7–14 days of nutritional therapy before major surgery, even if surgery is delayed, preferably by the oral or enteral route. Albumin is better understood as a marker of inflammation and risk than as a nutritional index.

**Smoking** increases pulmonary, wound and cardiovascular complications. Stopping at least four to eight weeks before surgery gives the greatest benefit, but stopping at any time is worthwhile; even 12–24 hours without smoking reduces carboxyhaemoglobin. Use the preoperative visit as a teachable moment.

**Alcohol** misuse increases infection, bleeding, cardiopulmonary complications and postoperative delirium, and withdrawal may begin 6–24 hours after the last drink. Ask quantitatively, give thiamine to at-risk patients (before glucose-containing fluids), and use a withdrawal protocol. Ask also about cannabis and other substances, which affect anaesthesia and analgesia.`,
        },
        {
          title: 'Renal, liver, respiratory and thyroid disease',
          content: `- **Chronic kidney disease**: check potassium, bicarbonate and haemoglobin; avoid nephrotoxins (NSAIDs, aminoglycosides, intravenous contrast where possible); adjust drug doses to creatinine clearance; arrange dialysis on the day before surgery for dialysis patients; protect arteriovenous fistula arms from cannulas and blood pressure cuffs.
- **Liver disease**: correct coagulopathy only as needed for the procedure, treat ascites, give vitamin K for obstructive jaundice, maintain good hydration and consider lactulose and protection against hepatorenal syndrome. Obstructive jaundice carries specific risks of infection, renal failure and bleeding.
- **Chronic lung disease and asthma**: treat infection, optimise inhalers, consider a short course of steroids in poorly controlled asthma on specialist advice, begin preoperative chest physiotherapy and inspiratory muscle training where possible, and postpone elective surgery for two to four weeks after an acute respiratory infection.
- **Thyroid disease**: hyperthyroid patients must be made euthyroid before elective surgery to avoid thyroid storm (antithyroid drugs with a beta-blocker), and hypothyroid patients should be treated, as severe hypothyroidism increases sensitivity to anaesthetic agents.`,
        },
      ],
    },
    {
      title: 'Managing Regular Medications',
      content: `Medication errors around surgery are common: essential drugs are omitted because the patient is "nil by mouth", and dangerous drugs are continued because nobody asked. Write an explicit plan for each regular medicine in the notes and on the drug chart. As a rule, essential drugs (antihypertensives other than those noted above, anti-epileptics, anti-parkinsonian drugs, inhalers, thyroid replacement, antiretrovirals, steroids and psychiatric medicines) are continued with a sip of water on the morning of surgery.`,
      subsections: [
        {
          title: 'Anticoagulants',
          content: `Two questions decide the plan: what is the **bleeding risk** of the procedure, and what is the **thrombotic risk** if anticoagulation is interrupted?

| Thrombotic risk | Examples |
|---|---|
| High | Mechanical mitral valve, older caged-ball or tilting-disc aortic valve, recent stroke or TIA (within three months), VTE within the last three months, severe thrombophilia, atrial fibrillation with very high CHA2DS2-VASc score or rheumatic mitral stenosis |
| Moderate | Bileaflet mechanical aortic valve with other risk factors, VTE 3–12 months ago, atrial fibrillation with intermediate stroke risk, active cancer |
| Low | Atrial fibrillation with low stroke risk and no previous stroke, single VTE more than 12 months ago |

**Warfarin**: stop five days before surgery, check the INR the day before (proceed if below 1.5; give oral vitamin K 1–5 mg if it remains raised) and restart the evening of surgery or the next day if haemostasis is secure. Low-risk procedures such as dental extraction, cataract surgery or many minor skin procedures can often proceed with warfarin continued and the INR in range.

**Bridging** with therapeutic low molecular weight heparin (LMWH) is reserved for high thrombotic risk, especially mechanical mitral valves. The BRIDGE trial (2015) showed that in patients with atrial fibrillation, bridging did not reduce arterial thromboembolism and doubled major bleeding. When bridging, the last therapeutic LMWH dose is given 24 hours before surgery, and full-dose LMWH is restarted 48–72 hours after high-bleeding-risk surgery.

**Direct oral anticoagulants** (rivaroxaban, apixaban, edoxaban, dabigatran) have short half-lives and do not need bridging. The PAUSE study (2019) supported a simple schedule: for apixaban and rivaroxaban, omit for one day before low-bleeding-risk surgery and two days before high-bleeding-risk surgery. Dabigatran is cleared by the kidney and must be stopped earlier when creatinine clearance is reduced. Restart 24 hours after low-risk surgery and 48–72 hours after high-risk surgery, using prophylactic LMWH in the interval if needed.

For urgent surgery, warfarin is reversed with intravenous vitamin K and prothrombin complex concentrate, or fresh frozen plasma where concentrate is unavailable. Specific reversal agents exist for dabigatran (idarucizumab) and the factor Xa inhibitors (andexanet alfa), but these are rarely available locally; time, tranexamic acid and supportive care are often all that can be used.`,
        },
        {
          title: 'Antiplatelet drugs',
          content: `- **Aspirin for secondary prevention** (after myocardial infarction, stent or stroke) should usually be continued through most surgery because the thrombotic risk of stopping outweighs the bleeding risk. Exceptions include intracranial, spinal canal, posterior chamber eye and some urological operations, where the surgeon and cardiologist decide together.
- **Aspirin for primary prevention only** can be stopped seven days before surgery.
- **P2Y12 inhibitors**: stop clopidogrel five days, ticagrelor three to five days and prasugrel seven days before surgery when the cardiologist agrees that interruption is safe.
- **Never stop dual antiplatelet therapy early after coronary stenting without cardiology advice**: stent thrombosis carries a high mortality. If surgery cannot wait, operate on aspirin, and preferably in a centre with cardiac catheterisation available.
- Neuraxial anaesthesia has its own time limits for antiplatelet drugs and anticoagulants, which the anaesthetist will apply.`,
        },
        {
          title: 'Steroids and other drugs',
          content: `Patients taking the equivalent of prednisolone 5 mg daily or more for more than four weeks may have suppression of the hypothalamic–pituitary–adrenal axis and cannot mount a normal cortisol response to surgery. Continue the usual dose and give supplementary cover. The 2020 multisociety UK guideline (Association of Anaesthetists and partners) recommends hydrocortisone 100 mg IV at induction, followed by 200 mg over 24 hours (by continuous infusion or 50 mg IV every six hours) for major surgery, then doubling the usual oral dose for 48 hours after uncomplicated surgery, or longer if complications occur. Lesser doses suffice for minor procedures. Unexplained postoperative hypotension in a steroid-treated patient is adrenal crisis until proved otherwise.

Other drugs needing a plan:

- **Oral contraceptives and hormone replacement**: consider stopping combined oestrogen preparations four weeks before major surgery with high VTE risk, ensuring alternative contraception, or give thromboprophylaxis if they are continued.
- **Antiretroviral therapy**: continue without interruption; check interactions with anaesthetic and analgesic drugs.
- **Monoamine oxidase inhibitors and lithium**: discuss with the anaesthetist and psychiatrist.
- **Herbal and traditional remedies**: many have unknown content; ask patients to stop them at least two weeks before elective surgery, and check liver and renal function and clotting where there is doubt.
- **GLP-1 receptor agonists** (for example semaglutide) delay gastric emptying and increase aspiration risk; anaesthetic guidance on withholding them is evolving.`,
        },
      ],
    },
    {
      title: 'Preparation for Theatre: Fasting, Consent and Safety',
      content: `The final preparation of the patient is where small omissions cause large harms: the wrong side operated on, a full stomach, a missing consent, absent blood, or an antibiotic never given.`,
      subsections: [
        {
          title: 'Preoperative fasting',
          content: `The purpose of fasting is to reduce the volume of gastric contents and the risk of pulmonary aspiration during induction of anaesthesia. Prolonged fasting, however, causes thirst, hunger, dehydration, hypoglycaemia (especially in children), insulin resistance and anxiety, and does not make the stomach safer. "Nil by mouth from midnight" should be abandoned.

| Ingested material | Minimum fasting period (ASA 2017, healthy patients, elective surgery) |
|---|---|
| Clear fluids (water, clear juice without pulp, tea or coffee without milk, carbohydrate drinks) | 2 hours |
| Breast milk | 4 hours |
| Infant formula | 6 hours |
| Non-human milk | 6 hours |
| Light meal (toast and clear fluid) | 6 hours |
| Fried or fatty food, meat | 8 hours or more |

European paediatric anaesthesia societies (2018 consensus) now advise that children may drink clear fluids until one hour before anaesthesia; guidelines differ, so follow the local policy. Chewing gum should not delay surgery. Patients with delayed gastric emptying (diabetic gastroparesis, bowel obstruction, pregnancy at term, opioid use, trauma) are treated as having a full stomach regardless of fasting time, and anaesthesia is induced with a rapid sequence technique. A nasogastric tube is passed and aspirated before induction in bowel obstruction.`,
        },
        {
          title: 'Informed consent',
          content: `Consent is a process, not a signature. Valid consent requires that the patient has capacity, is given adequate information, and decides voluntarily. Information should include the diagnosis, the nature and purpose of the operation, its expected benefits, material risks (including serious risks even if rare, and common risks even if minor), reasonable alternatives including no treatment, the anaesthetic plan, and what recovery involves. The UK Supreme Court judgement in **Montgomery v Lanarkshire Health Board (2015)** established that a material risk is one that a reasonable person in the patient's position, or this particular patient, would consider significant; this patient-centred standard is now taught widely, including in West Africa.

In Nigerian practice, family members are often closely involved in decisions, and this should be respected while remembering that a competent adult patient makes the final decision. Use an interpreter where necessary rather than relying on a relative. For children, consent is given by a parent or guardian, and the child's assent should be sought where they are old enough to understand. In a life-threatening emergency where the patient lacks capacity and no one with authority is available, treatment necessary to save life may be given in the patient's best interests, and the reasons documented. Consent should be taken by someone able to perform the procedure or with sufficient knowledge of it, and should never be taken in the anaesthetic room after premedication.`,
        },
        {
          title: 'The WHO Surgical Safety Checklist',
          content: `The WHO Surgical Safety Checklist was evaluated in eight hospitals in high-, middle- and low-income countries; in the 2009 study by Haynes and colleagues, in-hospital death fell from 1.5% to 0.8% and complications from 11% to 7% after its introduction. Its benefit comes from teamwork and communication, not from ticking boxes.

| Phase | Timing | Key checks |
|---|---|---|
| Sign in | Before induction of anaesthesia | Identity, site, procedure and consent confirmed; site marked; anaesthesia machine and drugs checked; pulse oximeter working; known allergy; difficult airway or aspiration risk; risk of blood loss over 500 mL (7 mL/kg in children) with access and blood available |
| Time out | Before skin incision | Team members introduce themselves by name and role; patient, site and procedure confirmed aloud; antibiotic prophylaxis given within the last 60 minutes; anticipated critical events reviewed by surgeon, anaesthetist and nurse; essential imaging displayed |
| Sign out | Before the patient leaves theatre | Procedure recorded; instrument, swab and needle counts correct; specimens labelled; equipment problems noted; key concerns for recovery and postoperative management handed over |

Local adaptations, such as adding a check for sickle cell status, blood availability and thromboprophylaxis, are encouraged.`,
        },
        {
          title: 'Other preparation',
          content: `- **Site marking**: an indelible arrow at or near the incision site by the operating surgeon, with the patient awake, for all procedures involving side, level or digit.
- **Bowel preparation**: routine mechanical bowel preparation alone does not reduce anastomotic leak after colonic surgery and causes dehydration; several guidelines now support oral antibiotics combined with mechanical preparation for elective colorectal resection, while others reserve preparation for rectal surgery. Practice varies, so follow the unit protocol.
- **Hair removal**: avoid it unless hair interferes with the operation; if necessary, use clippers immediately before surgery, never a razor, which causes microscopic skin injury and increases infection.
- **Preoperative bathing**: patients should shower or bathe with soap on the day of or the day before surgery.
- **Premedication**: anxiolytics are given sparingly, particularly in older patients, because of delirium.
- **Blood**: group and save or crossmatch according to the expected loss; confirm availability before starting.
- **Postoperative bed**: book the high dependency or intensive care bed before, not after, a high-risk operation.`,
        },
      ],
    },
    {
      title: 'Prevention of Surgical Site Infection and VTE',
      content: `Surgical site infection (SSI) is infection of the incision, the deep tissues or the organ or space operated on, occurring within 30 days of surgery (or up to 90 days when an implant is left). It is one of the commonest healthcare-associated infections in low- and middle-income countries, where reported rates are generally several times higher than in high-income countries. SSI causes pain, prolonged stay, cost, wound dehiscence, incisional hernia and death. The WHO Global Guidelines for the Prevention of Surgical Site Infection (2016, updated 2018) provide the evidence base for the infection measures below. The second half of this section deals with venous thromboembolism, the other major preventable complication that every surgical team must address with a protocol.`,
      subsections: [
        {
          title: 'Wound classification',
          content: `The risk of SSI depends largely on the degree of contamination of the operative field.

| Class | Definition | Examples | Approximate SSI risk without prophylaxis |
|---|---|---|---|
| Clean | Non-traumatic, uninfected; respiratory, alimentary, genital and urinary tracts not entered | Hernia repair, thyroidectomy, breast surgery | Low, about 1–2% |
| Clean-contaminated | Respiratory, alimentary, genital or urinary tract entered under controlled conditions without unusual contamination | Elective cholecystectomy, bowel resection with prepared bowel, hysterectomy | Under 10% |
| Contaminated | Fresh traumatic wound; major break in sterile technique; gross spillage from the gut; acute non-purulent inflammation | Open fracture under six hours, enterotomy with spillage, non-perforated appendicitis | About 15–20% |
| Dirty | Old traumatic wound with devitalised tissue; existing clinical infection or perforated viscus | Perforated typhoid ileum, faecal peritonitis, abscess drainage | Up to 40% or more |

Patient factors (diabetes, obesity, malnutrition, smoking, immunosuppression, remote infection, prolonged preoperative stay) and operative factors (duration, technique, hypothermia, haematoma, foreign material, excess diathermy) add to the risk.`,
        },
        {
          title: 'Antibiotic prophylaxis',
          content: `Prophylaxis aims to achieve bactericidal tissue concentrations at the moment of contamination. It is indicated for clean-contaminated surgery, for clean surgery involving implants or where infection would be catastrophic (for example joint replacement, vascular grafts, cardiac surgery), and in some clean operations in high-risk patients. Contaminated and dirty operations require **treatment**, not prophylaxis.

Principles:

1. Choose a narrow-spectrum agent active against the likely organisms: skin staphylococci and streptococci for clean surgery, with Gram-negative and anaerobic cover for gut surgery.
2. Give it intravenously within 60 minutes before the incision (within 120 minutes for vancomycin and fluoroquinolones, which need longer infusions). For limb surgery with a tourniquet, give it before the cuff is inflated.
3. A single dose is enough for most operations.
4. Redose if the operation lasts longer than about two half-lives of the drug (every four hours for cefazolin) or if blood loss exceeds 1,500 mL in an adult.
5. Do not continue prophylaxis after the operation. The WHO guideline recommends against postoperative continuation for the purpose of preventing SSI, and international guidance limits it to no more than 24 hours in any case.

A typical regimen for many adult operations is cefazolin 2 g IV (3 g if body weight is 120 kg or more), with metronidazole 500 mg IV added for colorectal and appendiceal surgery; clindamycin or vancomycin are alternatives in severe penicillin allergy. In many Nigerian hospitals a single dose of ceftriaxone 1 g IV at induction is the local standard because cefazolin is less available; this is acceptable as a single prophylactic dose, but the habit of continuing "prophylactic" ceftriaxone, metronidazole or other antibiotics for five to seven days after clean surgery is not supported by evidence, wastes scarce resources and drives antimicrobial resistance. Local antibiograms should guide policy.`,
        },
        {
          title: 'Other measures against SSI',
          content: `| Phase | Measure |
|---|---|
| Before surgery | Treat remote infections; optimise glucose and nutrition; stop smoking; shower; avoid shaving; decolonise known Staphylococcus aureus carriers before cardiac and orthopaedic surgery |
| In theatre | Surgical hand preparation with an antimicrobial soap or alcohol rub; alcohol-based chlorhexidine skin preparation (allowed to dry fully, especially before diathermy, because of fire risk); minimise theatre traffic; normothermia; adequate oxygenation; perioperative glucose control; gentle tissue handling and haemostasis; irrigation and wound protection devices where indicated; change gloves and instruments before closure in contaminated cases |
| Wound closure | Delayed primary closure for dirty wounds; consider negative pressure wound therapy for high-risk closed incisions where available |
| After surgery | Sterile dressing for 24–48 hours; hand hygiene before every wound contact; avoid unnecessary early dressing changes |

Wound closure in a dirty abdomen deserves emphasis. After laparotomy for typhoid perforation or faecal peritonitis, closing the skin primarily commonly leads to wound infection and sometimes dehiscence; leaving the skin and subcutaneous tissue open with delayed primary closure at 3–5 days, or healing by secondary intention, is safer.`,
        },
        {
          title: 'Why VTE matters after surgery',
          content: `Deep vein thrombosis (DVT) and pulmonary embolism (PE) together form venous thromboembolism (VTE), a major cause of preventable hospital death. Virchow's triad explains the risk after surgery: venous stasis from immobility and anaesthesia, endothelial injury, and hypercoagulability from the stress response, cancer, dehydration and blood transfusion. There is a persistent belief that VTE is rare in Africans; this is not supported by evidence, and VTE is underdiagnosed rather than absent in our patients.`,
        },
        {
          title: 'Assessing VTE risk',
          content: `Assess every surgical patient on admission and reassess after surgery and whenever the clinical situation changes. The **Caprini score** is widely used in surgery; the NICE guideline NG89 (2018) uses a simpler check of risk factors against bleeding risk.

| Risk category | Typical features |
|---|---|
| Low | Young, mobile patient having minor surgery |
| Moderate | Most general, gynaecological, urological and thoracic surgery; age over 40; minor additional factors |
| High | Major cancer surgery, especially pelvic or abdominal; hip and knee arthroplasty; hip fracture; major trauma; spinal cord injury; previous VTE; thrombophilia; sickle cell disease with additional factors |

Additional patient factors include obesity, pregnancy and the puerperium, oestrogen therapy, heart failure, inflammatory bowel disease, varicose veins, dehydration and expected immobility of three days or more.

Bleeding risk factors that may preclude pharmacological prophylaxis include active bleeding, recent intracranial haemorrhage, uncorrected coagulopathy, thrombocytopenia (platelets below 75 × 10⁹/L in NICE NG89), uncontrolled systolic hypertension (230/120 mmHg or higher) and neurosurgical or spinal procedures where a small bleed could be catastrophic.`,
        },
        {
          title: 'Methods and doses',
          content: `**Mechanical methods**: early mobilisation and leg exercises for every patient; graduated compression stockings (contraindicated in peripheral arterial disease, severe leg oedema or skin damage, and of limited added value in some trials); intermittent pneumatic compression, particularly when anticoagulants are contraindicated.

**Pharmacological methods**:

| Drug | Standard prophylactic dose | Notes |
|---|---|---|
| Enoxaparin (LMWH) | 40 mg subcutaneously once daily | Start 6–12 hours after surgery (or 12 hours before, per local policy); reduce to 20 mg daily (UK labelling) or 30 mg daily (US labelling) if creatinine clearance is below 30 mL/min; weight-adjust in obesity |
| Dalteparin (LMWH) | 5,000 units subcutaneously once daily | Similar timing |
| Unfractionated heparin | 5,000 units subcutaneously every 8–12 hours | Preferred in severe renal failure; monitor platelets for heparin-induced thrombocytopenia |
| Fondaparinux | 2.5 mg subcutaneously once daily | Avoid in severe renal impairment |
| Rivaroxaban, apixaban, dabigatran | Licensed doses | Licensed for prophylaxis after hip and knee arthroplasty |

**Duration**: continue until the patient is fully mobile, usually 7–10 days. **Extended prophylaxis for 28 days** is recommended after major abdominal or pelvic surgery for cancer and after hip arthroplasty and hip fracture surgery; this has been shown to reduce VTE without excess major bleeding.

**Neuraxial anaesthesia**: a prophylactic dose of LMWH should be given at least 12 hours before a spinal or epidural injection or catheter removal, and a treatment dose at least 24 hours before; the next dose is delayed until at least four hours after the catheter is removed. These timings vary slightly between guidelines and must be agreed with the anaesthetist.`,
        },
      ],
    },
    {
      title: 'Intraoperative Care Principles for Surgeons',
      content: `Although the anaesthetist leads physiological management in theatre, outcomes depend on a shared plan. The surgeon controls the duration of the operation, blood loss, tissue trauma, contamination and the choice of approach, and must communicate expected critical events.`,
      subsections: [
        {
          title: 'Temperature, positioning and duration',
          content: `**Inadvertent perioperative hypothermia** (core temperature below 36 °C) is common, particularly in long abdominal operations, in children and in older patients. It increases blood loss through coagulopathy, wound infection, myocardial ischaemia, drug effects and shivering. In a landmark randomised trial of colorectal surgery (Kurz and colleagues, 1996), maintaining normothermia reduced wound infection about threefold. Measure temperature, warm intravenous and irrigation fluids, use forced-air warming where available, cover exposed areas and keep the theatre warm. In settings without forced-air warmers, simple blankets, warmed fluids and limiting exposure still help.

**Positioning** injuries include pressure sores, nerve palsies (ulnar nerve at the elbow, common peroneal nerve at the fibular neck in lithotomy, brachial plexus with arm abduction beyond 90°), compartment syndrome after prolonged lithotomy, and eye injury in the prone position. Pad pressure points, avoid excessive abduction and limit time in lithotomy.

**Duration** independently increases infection, VTE and pulmonary complications. Planning, experienced assistance and appropriate seniority shorten operations safely. In the physiologically exhausted patient (acidotic, hypothermic and coagulopathic), damage control surgery, with a short operation to control bleeding and contamination followed by resuscitation and planned return, saves lives.`,
        },
        {
          title: 'Fluid, glucose and oxygen management',
          content: `Fluid therapy should replace losses without causing overload. Large volumes of saline produce hyperchloraemic acidosis, oedema, ileus and poor anastomotic healing, but excessive restriction causes acute kidney injury. The RELIEF trial (2018), comparing restrictive and moderately liberal regimens in major abdominal surgery, found no difference in disability-free survival but more acute kidney injury and surgical site infection with the restrictive strategy. The modern aim is a near-zero balance with a balanced crystalloid (for example Hartmann's solution), with goal-directed therapy guided by stroke volume monitoring in high-risk patients where available.

Glucose should be kept below about 10–12 mmol/L in diabetic and non-diabetic patients. Adequate oxygenation is maintained; the value of high inspired oxygen concentrations to prevent SSI remains debated. Blood loss is measured by weighing swabs and measuring suction, and communicated to the anaesthetist; the surgeon who "forgets" to mention brisk bleeding endangers the patient.`,
        },
      ],
    },
    {
      title: 'Enhanced Recovery After Surgery (ERAS)',
      content: `Enhanced Recovery After Surgery is a multimodal, evidence-based pathway, developed in colorectal surgery and now applied across most specialties, which aims to reduce the surgical stress response, maintain physiological function and speed recovery. Its central idea is that no single element is decisive; benefit comes from combining many small measures and from auditing compliance. In meta-analyses, ERAS pathways reduce complications and length of stay without increasing readmissions, and higher compliance is associated with better outcomes.`,
      subsections: [
        {
          title: 'Core elements of an ERAS pathway',
          content: `| Phase | Element | Rationale |
|---|---|---|
| Preoperative | Counselling and education | Reduces anxiety, sets expectations for early feeding, mobilisation and discharge |
| Preoperative | Prehabilitation (exercise, nutrition, smoking cessation, anaemia correction) | Increases physiological reserve before the insult |
| Preoperative | Avoid prolonged fasting; clear fluids up to 2 hours | Reduces dehydration and discomfort |
| Preoperative | Carbohydrate loading (for example 800 mL the evening before and 400 mL 2–3 hours before surgery) | Reduces insulin resistance; caution in diabetes |
| Preoperative | Selective, not routine, bowel preparation | Avoids dehydration and electrolyte disturbance |
| Preoperative | VTE and antibiotic prophylaxis; avoid long-acting sedatives | Reduces complications and delirium |
| Intraoperative | Minimally invasive surgery where feasible; short transverse incisions | Less tissue injury and pain |
| Intraoperative | Short-acting anaesthetic agents; regional anaesthesia (epidural for open surgery, wound infiltration or abdominal wall blocks) | Better analgesia with less opioid |
| Intraoperative | Goal-directed, balanced fluid therapy; normothermia | Avoids overload and hypothermia |
| Intraoperative | Avoid routine nasogastric tubes and drains | Earlier feeding, less discomfort, no increase in leaks |
| Intraoperative | Prophylaxis against nausea and vomiting | Allows early oral intake |
| Postoperative | Multimodal opioid-sparing analgesia | Earlier mobilisation, less ileus and sedation |
| Postoperative | Early oral feeding (within 24 hours in most patients) | Reduces infection and ileus; safe after bowel anastomosis |
| Postoperative | Early mobilisation (out of bed on the day of surgery or the first postoperative day) | Reduces pulmonary complications, VTE and muscle loss |
| Postoperative | Early removal of urinary catheter (often within 24 hours) | Reduces urinary infection and aids mobility |
| Postoperative | Chewing gum and avoidance of fluid overload | Hastens return of gut function |
| Postoperative | Clear discharge criteria and audit | Safe early discharge; continuous improvement |`,
        },
        {
          title: 'Applying ERAS in our setting',
          content: `ERAS was developed in well-resourced hospitals, but most of its elements are cheap. Shortening fasting, avoiding routine nasogastric tubes and drains, early feeding, early mobilisation, early catheter removal, multimodal analgesia with paracetamol and NSAIDs, and single-dose antibiotic prophylaxis cost less than conventional care. Studies from African and other low- and middle-income settings, including Nigerian experience in caesarean section and elective general surgery, suggest that ERAS principles can be adopted and that they shorten stay.

Barriers include ingrained habits ("no oral intake until flatus", "nasogastric tube after every laparotomy"), shortage of nurses to mobilise patients, lack of physiotherapy, limited availability of commercial carbohydrate drinks (a sugar-containing clear drink is a pragmatic substitute in non-diabetic patients, though not formally evaluated), and patients' or relatives' expectations. The most important step is a written unit protocol agreed by surgeons, anaesthetists and nurses, with a simple audit of compliance.

ERAS principles also apply in emergency surgery, although with modification: early feeding and mobilisation and opioid-sparing analgesia are still beneficial after emergency laparotomy once the patient is resuscitated.`,
        },
      ],
    },
    {
      title: 'Postoperative Care',
      content: `The postoperative period is when most perioperative deaths occur, and where systems matter most. Every patient should leave theatre with a clear written plan covering observations, analgesia, fluids, antibiotics, thromboprophylaxis, nutrition, drains and catheters, mobilisation, investigations, regular medicines to restart, and the criteria for calling a doctor.`,
      subsections: [
        {
          title: 'Monitoring and the deteriorating patient',
          content: `Immediately after surgery, the recovery room monitors airway, breathing, circulation, pain, nausea and temperature until discharge criteria are met. On the ward, observations should be recorded at a frequency matched to risk and plotted on an early warning chart such as the National Early Warning Score (NEWS2), which aggregates respiratory rate, oxygen saturation, temperature, systolic blood pressure, heart rate and level of consciousness. A rising score triggers escalation to a doctor and, if high, to a senior clinician and critical care.

Respiratory rate is the most sensitive single sign of deterioration and the one most often not measured. A patient who becomes tachypnoeic, tachycardic, confused or oliguric after surgery has a complication (bleeding, sepsis, leak, PE, myocardial injury) until proved otherwise. Failure to rescue is a failure of recognition and escalation as much as of treatment.

Patients at high risk (major emergency surgery, significant comorbidity, predicted mortality of 5% or more on a validated tool) should be cared for in a high dependency or intensive care unit for the first 24–48 hours. Where such beds are scarce, a nurse-led high-observation bay on the surgical ward with a pulse oximeter, regular observations and clear escalation rules is a valuable substitute.`,
        },
        {
          title: 'Analgesia and nausea',
          content: `Uncontrolled pain causes shallow breathing, atelectasis, immobility, tachycardia, myocardial ischaemia and distress. It is also unnecessary in most cases. Multimodal analgesia combines drugs acting by different mechanisms to reduce opioid requirement.

| Component | Typical adult regimen | Cautions |
|---|---|---|
| Paracetamol | 1 g orally or IV every 6 hours (maximum 4 g per day); 15 mg/kg per dose if weight under 50 kg | Reduce dose in liver disease, malnutrition, low body weight |
| NSAID (e.g. ibuprofen, diclofenac) | Ibuprofen 400 mg orally every 6–8 hours; diclofenac 50 mg orally every 8 hours or 75 mg IM or IV infusion twice daily | Avoid in renal impairment, hypovolaemia, peptic ulcer, bleeding risk, asthma with NSAID sensitivity, late pregnancy |
| Opioid | Morphine titrated IV in 1–2 mg increments in recovery, then oral or patient-controlled analgesia; tramadol and pentazocine are commonly used locally | Respiratory depression, sedation, nausea, constipation, ileus; caution in sleep apnoea, renal failure and older patients |
| Regional anaesthesia | Wound infiltration, transversus abdominis plane block, nerve blocks, epidural or spinal opioid | Local anaesthetic toxicity; maximum doses (e.g. plain bupivacaine 2 mg/kg) |

Pain should be scored regularly (at rest and on coughing or moving), and treatment adjusted.

**Postoperative nausea and vomiting** (PONV) affects a large proportion of patients and delays feeding and discharge. The simplified Apfel score counts four risk factors: female sex, non-smoking, previous PONV or motion sickness, and postoperative opioids. The fourth consensus guideline (Gan and colleagues, 2020) recommends two antiemetics of different classes for adults with one or two risk factors and three or four agents for those at higher risk, for example dexamethasone 4–8 mg IV at induction and ondansetron 4 mg IV at the end of surgery, with a third agent or total intravenous anaesthesia added in the highest-risk patients.`,
        },
        {
          title: 'Fluids, nutrition, drains and catheters',
          content: `Restart oral fluids and diet as early as possible; most patients, including many after bowel anastomosis, can drink on the day of surgery and eat within 24 hours. Stop intravenous fluids once oral intake is adequate. When intravenous maintenance is needed in an adult, NICE CG174 suggests about 25–30 mL/kg/day of water with about 1 mmol/kg/day each of sodium, potassium and chloride and 50–100 g/day of glucose, with additional replacement of measured losses (nasogastric aspirate, stoma, drain). Weigh patients and keep a fluid balance chart; check electrolytes daily while on intravenous fluids.

Drains should be removed when they have served their purpose; routine drains after most abdominal operations do not prevent or reliably detect leaks. The urinary catheter should be removed as early as possible, as each day increases the risk of infection. Nasogastric tubes are removed when aspirates are low and the patient is not vomiting.

Patients who cannot eat adequately for more than about 5–7 days after surgery, or who were malnourished beforehand, need nutritional support, preferably enteral.`,
        },
      ],
    },
    {
      title: 'Postoperative Complications',
      content: `Complications are classified as general (affecting any patient after any operation) or specific (related to the particular operation), and by time: immediate (within 24 hours), early (within the hospital stay, usually up to 30 days) and late. Recognising the usual timing helps diagnosis.`,
      subsections: [
        {
          title: 'Postoperative fever',
          content: `A mild fever in the first 48 hours is common and usually reflects the inflammatory response to tissue injury; it does not require antibiotics if the patient is otherwise well. A fever that is high, persistent or new after the third day demands a search for a cause. The traditional mnemonic of the "five Ws" is a useful framework.

| Timing (typical) | Cause | Key features and action |
|---|---|---|
| Hours to day 2 | Inflammatory response; atelectasis (contribution debated); early necrotising wound infection; transfusion reaction; malignant hyperthermia (intraoperative) | Examine the wound; physiotherapy; a severe early wound infection with streptococci or clostridia needs urgent surgery |
| Days 3–5 | Wind: pneumonia, aspiration | Cough, crackles, hypoxia; chest radiograph; sputum culture |
| Days 3–5 | Water: urinary tract infection | Catheter; urinalysis and culture |
| Days 5–7 | Wound: surgical site infection; Wonder drug: drug fever | Erythema, discharge; open and drain |
| Days 5–10 | Deep collection; anastomotic leak | Abdominal pain, ileus, tachycardia; ultrasound or CT; drain or relaparotomy |
| Days 7–10 | Walking: DVT and PE | Leg swelling, breathlessness, tachycardia; Doppler or CTPA |
| Any time | Intravenous cannula phlebitis; malaria; transfusion-transmitted or hospital-acquired infections; acalculous cholecystitis | Inspect cannula sites daily; blood film for malaria in endemic areas |

In Nigeria, malaria is a genuine cause of postoperative fever and must be excluded with a blood film or rapid diagnostic test, but it must never be assumed to be the cause without looking for surgical sepsis first. Treating every postoperative fever as malaria delays the diagnosis of anastomotic leak.`,
        },
        {
          title: 'Respiratory and cardiac complications',
          content: `**Atelectasis** is the commonest pulmonary complication, caused by shallow breathing from pain, abdominal distension, opioids and retained secretions; it presents with low saturation and reduced basal breath sounds. **Pneumonia** follows, with fever, purulent sputum and consolidation. Prevention: good analgesia, early mobilisation, deep breathing and incentive spirometry, chest physiotherapy, head-up positioning and stopping smoking beforehand. **Aspiration pneumonitis** follows inhalation of gastric contents; manage with oxygen, suction, bronchoscopy for solid material and antibiotics if infection develops.

**Myocardial injury after non-cardiac surgery** (MINS) is often silent because analgesia and sedation mask chest pain. The VISION cohort studies showed that a postoperative troponin rise, even without symptoms, is strongly associated with 30-day mortality. Where available, troponin measurement in high-risk patients for the first 48–72 hours is recommended by the ESC guideline. Management includes treating the precipitant (hypotension, anaemia, hypoxia, tachycardia, sepsis), aspirin and statin where safe, and cardiology review. **New atrial fibrillation** is common after thoracic and major abdominal surgery and is often triggered by sepsis, hypovolaemia, electrolyte disturbance or a leak; look for the trigger before treating the rhythm.`,
        },
        {
          title: 'Renal, urinary and neurological problems',
          content: `**Oliguria** (urine output below 0.5 mL/kg/hour) is common after surgery. First exclude a blocked catheter by flushing it or scan the bladder. Then assess volume status clinically: tachycardia, hypotension, cool peripheries and dry mucosa suggest hypovolaemia, which is treated with a fluid bolus (for example 250–500 mL of balanced crystalloid) and reassessed. A rising creatinine defines **acute kidney injury** (KDIGO: an increase of at least 26.5 micromol/L within 48 hours, or to 1.5 times baseline within seven days, or urine output below 0.5 mL/kg/hour for six hours). Stop nephrotoxins (NSAIDs, ACE inhibitors, aminoglycosides), treat sepsis, correct hypovolaemia and monitor potassium.

**Urinary retention** follows spinal anaesthesia, opioids, anticholinergic drugs, pain and prostatic enlargement, especially after hernia and anorectal surgery. Catheterise if the patient cannot void and the bladder is distended or contains more than about 500–600 mL on bladder scan.

**Postoperative delirium** is an acute, fluctuating disturbance of attention and cognition, common in older patients after major and emergency surgery, especially hip fracture. Hypoactive delirium (a quiet, withdrawn patient) is easily missed. Screen with a tool such as the 4AT or the Confusion Assessment Method. Search for and treat causes: hypoxia, sepsis, pain, urinary retention, constipation, hypoglycaemia, electrolyte disturbance (especially hyponatraemia), drugs (opioids, benzodiazepines, anticholinergics) and alcohol withdrawal. Non-drug measures include reorientation, glasses and hearing aids, a family member at the bedside (a strength of our wards), sleep hygiene and early mobilisation. Low-dose antipsychotics are reserved for distress or danger.`,
        },
        {
          title: 'Wound complications and anastomotic leak',
          content: `**Wound haematoma and seroma** present in the first days; small ones settle, large or expanding haematomas need evacuation.

**Surgical site infection** usually appears on days 5–7 with pain, erythema, swelling and discharge. Superficial infection is treated by removing sutures, opening and draining the wound, and dressing it; antibiotics are added for cellulitis, systemic signs or immunocompromise. Rapidly spreading infection with skin necrosis, crepitus or disproportionate pain suggests necrotising soft tissue infection and needs urgent debridement.

**Wound dehiscence (burst abdomen)** typically occurs around days 5–10 and is often heralded by a serosanguinous ("pink salmon-coloured") discharge from the wound. Risk factors are technical (inadequate suture length, too-small bites, knot failure) and patient-related (malnutrition, sepsis, obesity, raised intra-abdominal pressure from coughing, ileus or ascites, steroids, jaundice, uraemia, malignancy). Management: cover the bowel with warm, saline-soaked sterile packs, reassure the patient, give analgesia and resuscitation, and return to theatre for closure, looking for an underlying cause such as a leak. Mass closure with a continuous slowly absorbable suture using a suture-to-wound length ratio of at least 4:1 and small tissue bites reduces dehiscence and hernia.

**Anastomotic leak** usually presents around days 5–7, but can be earlier or later. Features are sometimes subtle: persistent tachycardia, new atrial fibrillation, fever, prolonged ileus, abdominal pain out of proportion, confusion, rising C-reactive protein, or bowel content in the drain or wound. A rising or persistently high C-reactive protein on the third and fourth postoperative days should prompt a search. Contrast-enhanced CT is the investigation of choice where available. Management depends on severity: a small contained leak may settle with antibiotics, bowel rest and percutaneous drainage, while generalised peritonitis needs resuscitation and relaparotomy, often with exteriorisation of the bowel as a stoma.

**Enterocutaneous fistula** may follow a leak or missed enterotomy; its management (sepsis control, nutrition, skin protection and delayed definitive surgery) is covered in the dedicated library article.`,
        },
        {
          title: 'Venous thromboembolism and bleeding',
          content: `**Deep vein thrombosis** may be silent or cause calf pain, swelling and warmth; diagnose with compression duplex ultrasound. **Pulmonary embolism** presents with sudden breathlessness, pleuritic chest pain, tachycardia, hypoxia, haemoptysis or collapse. Assess clinical probability with the Wells score; in postoperative patients the D-dimer is almost always raised and is not useful. Confirm with CT pulmonary angiography, or with echocardiography showing right ventricular strain in an unstable patient. Treat with therapeutic anticoagulation (for example enoxaparin 1.5 mg/kg once daily or 1 mg/kg twice daily, adjusted for renal function), balancing bleeding risk with the surgeon; massive PE with shock may need thrombolysis, accepting a risk of surgical site bleeding.

**Postoperative bleeding** is classified as primary (during the operation), reactive (within 24 hours, as blood pressure rises and vessels or ligatures slip) or secondary (around 7–14 days, usually due to infection eroding a vessel). Reactive haemorrhage presents with tachycardia, hypotension, wound swelling or blood in drains, and usually needs re-exploration once resuscitation has begun. Remember that a drain can be blocked: absence of blood in a drain does not exclude bleeding.`,
        },
      ],
    },
    {
      title: 'Special Groups',
      content: `The principles above apply to all patients, but children, older and frail patients and pregnant women have distinct physiology and risks.`,
      subsections: [
        {
          title: 'Children',
          content: `- **Physiology**: children have higher metabolic rates, smaller glycogen stores and larger surface area relative to weight, so they become hypoglycaemic, hypothermic and dehydrated quickly. Neonates and infants need particular care with temperature.
- **Weight-based dosing**: every drug and fluid is prescribed per kilogram, and the weight must be measured, not guessed.
- **Fasting**: keep it as short as possible; clear fluids up to 1–2 hours before anaesthesia according to local policy, breast milk to 4 hours and formula to 6 hours.
- **Fluids**: maintenance is often calculated with the Holliday–Segar formula (4 mL/kg/hour for the first 10 kg, 2 mL/kg/hour for the next 10 kg and 1 mL/kg/hour for each kilogram thereafter). NICE NG29 recommends isotonic crystalloids with glucose as needed, because hypotonic fluids have caused fatal hyponatraemia in postoperative children, in whom ADH secretion is high.
- **Upper respiratory infection**: common in children presenting for elective surgery and increases airway complications; postpone for two to four weeks if there is fever, productive cough or chest signs.
- **Sickle cell disease and malaria** must be considered in every Nigerian child.
- **Consent and assent**: parents consent; children should be involved in a manner suited to their age.
- **Analgesia**: children's pain is often undertreated. Use age-appropriate pain scales, paracetamol 15 mg/kg every 6 hours (with lower maximum daily doses in neonates and infants), ibuprofen 5–10 mg/kg every 6–8 hours, regional blocks such as caudal and wound infiltration, and opioids with monitoring.`,
        },
        {
          title: 'Older and frail patients',
          content: `Age alone is not a contraindication to surgery, but older patients have less physiological reserve, more comorbidity and polypharmacy, and are at higher risk of delirium, falls, pressure sores, functional decline and loss of independence. **Frailty**, a state of reduced reserve across systems, predicts complications, length of stay and death better than age. The Clinical Frailty Scale (graded from very fit to terminally ill) is quick to apply.

The ACS NSQIP and American Geriatrics Society best-practice guideline (2012) recommends that preoperative assessment of older patients include cognitive screening, assessment of decision-making capacity, screening for depression, alcohol and substance use, functional status and falls, frailty, nutritional status, medication review (stopping inappropriate drugs) and discussion of the patient's goals and advance care wishes. Shared decision making is central: for some frail patients the best decision is a less aggressive operation or none. Postoperatively, delirium prevention, early mobilisation, nutrition, attention to bowels and bladder, and early planning of discharge with the family are key. Geriatric co-management, as in orthogeriatric care after hip fracture, improves outcomes.`,
        },
        {
          title: 'Pregnant women',
          content: `Non-obstetric surgery during pregnancy is not rare; acute appendicitis is the commonest indication, followed by cholecystitis, adnexal torsion and trauma. Two patients must be protected.

- **Never delay necessary surgery because of pregnancy.** Delayed diagnosis of appendicitis leads to perforation, which carries much higher fetal loss. ACOG Committee Opinion 775 (2019) states that a pregnant woman should never be denied indicated surgery regardless of trimester. Purely elective surgery is postponed until after delivery; semi-elective surgery is best done in the second trimester.
- **Physiology**: increased cardiac output and plasma volume, dilutional anaemia, reduced functional residual capacity with rapid desaturation, increased oxygen demand, a full stomach risk from about the second trimester, and a hypercoagulable state.
- **Aortocaval compression**: from about 20 weeks, the supine position compresses the inferior vena cava, causing maternal hypotension and fetal compromise; use left lateral tilt or manual uterine displacement.
- **Anaesthesia**: aspiration prophylaxis, rapid sequence induction for general anaesthesia, and regional anaesthesia where possible.
- **Drugs**: commonly used anaesthetic agents are not known to be teratogenic at standard doses. Avoid NSAIDs particularly in the third trimester (premature closure of the ductus arteriosus). Penicillins and cephalosporins are safe for prophylaxis.
- **Fetal monitoring**: document the fetal heart rate before and after surgery; for a viable fetus, the obstetric team decides on intraoperative monitoring and must be available if delivery becomes necessary.
- **Laparoscopy** is safe in all trimesters with appropriate modifications (open entry or entry away from the uterus, low insufflation pressure).
- **Thromboprophylaxis** is usually indicated, and anti-D immunoglobulin for rhesus-negative women where indicated.
- **Imaging**: ultrasound first; MRI without gadolinium if needed; CT when clinically necessary, as the fetal dose from a single diagnostic study is low.`,
        },
      ],
    },
    {
      title: 'Perioperative Care in Resource-Limited Settings',
      content: `Most perioperative improvements depend on organisation and habit rather than money. The task in Nigerian hospitals is to identify which practices are evidence-based and affordable, adopt them consistently, and abandon practices that cost money without benefit.`,
      subsections: [
        {
          title: 'High-value, low-cost practices',
          content: `| Practice | Why it matters |
|---|---|
| Preoperative clinic weeks before elective surgery | Time to correct anaemia, hypertension, diabetes and malnutrition; tests can be paid for in stages |
| Selective rather than routine investigations | Saves the patient's money for what matters (blood, drugs) |
| Routine haemoglobin genotype | Identifies sickle cell disease before it causes a disaster |
| WHO Surgical Safety Checklist, adapted locally | Proven reduction in death and complications |
| Single-dose antibiotic prophylaxis | Reduces cost and resistance without increasing infection |
| Shortened fasting, early feeding and mobilisation | Faster recovery, less fluid and fewer drips |
| Multimodal analgesia with paracetamol and NSAIDs | Cheap, opioid-sparing and effective |
| Thromboprophylaxis protocol | Prevents unnecessary deaths |
| Early warning charts with clear escalation rules | Detects complications while they are treatable |
| Pulse oximetry everywhere (Lifebox and similar initiatives) | Simple monitoring that prevents hypoxic deaths in theatre and on wards |
| Delayed primary closure of dirty wounds | Fewer wound infections and dehiscences |
| Morbidity and mortality meetings | A system for learning from complications |

Low-value practices to challenge include routine chest radiographs, routine five-to-seven-day antibiotic courses after clean surgery, nil-by-mouth from midnight, routine nasogastric tubes and drains, and keeping patients in bed for days.`,
        },
        {
          title: 'Systems problems and practical responses',
          content: `- **Blood shortage**: plan ahead, ask relatives to arrange donors before major elective surgery, correct anaemia before operating, use tranexamic acid and meticulous haemostasis, and adopt restrictive transfusion thresholds.
- **Financial barriers**: delayed investigations and drugs are a major cause of avoidable harm. Prioritise the tests that change management, use hospital emergency drug packs where available, and involve social welfare services early.
- **Few critical care beds**: identify high-risk patients before surgery, use a ward high-observation bay, and schedule high-risk operations when a bed and staff are available.
- **Staffing**: nurse-to-patient ratios are often low at night. Simple, written protocols for observations, pain, fluids and escalation empower nurses and junior doctors to act.
- **Electricity and equipment**: back-up power for theatre, oxygen concentrators, manual blood pressure measurement and simple warming measures reduce dependence on fragile systems.
- **Audit**: a simple register of operations, complications (graded with Clavien–Dindo) and deaths, reviewed monthly, is the foundation of improvement. The ASOS data showed that the gap in mortality is largely in postoperative care, where systems, rather than expensive technology, make the difference.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Perioperative care spans the decision to operate through to full recovery, and most deaths after surgery in African hospitals occur after the operation from complications that are not prevented, recognised or rescued.`,
    `The surgical stress response causes salt and water retention, hyperglycaemia, insulin resistance and catabolism; low urine output on the first night is partly physiological.`,
    `Preoperative investigations should be selective and must be read and acted upon; routine chest radiographs in healthy patients are not indicated, but haemoglobin genotype is standard in Nigerian practice.`,
    `The ASA grade describes the patient's health, not the risk of the operation; the RCRI (six factors) and functional capacity (4 METs, about two flights of stairs) guide cardiac evaluation.`,
    `Do not start high-dose beta-blockers immediately before surgery; continue existing beta-blockers and statins.`,
    `Stop warfarin five days before surgery and bridge only patients at high thrombotic risk such as those with mechanical mitral valves; DOACs are stopped one to two days before surgery without bridging when renal function is normal.`,
    `Never stop dual antiplatelet therapy after recent coronary stenting without cardiology advice; continue aspirin given for secondary prevention through most surgery.`,
    `Patients on long-term steroids need perioperative hydrocortisone cover; SGLT2 inhibitors must be withheld before surgery (at least three days in US advice, the day before and the day of surgery in UK advice) because of euglycaemic ketoacidosis.`,
    `Fasting should be clear fluids to 2 hours and solids to 6 hours in healthy adults; "nil by mouth from midnight" is harmful and outdated.`,
    `Antibiotic prophylaxis is given intravenously within 60 minutes before incision, redosed in long operations, and stopped at the end of surgery; contaminated and dirty operations need treatment instead.`,
    `Every surgical patient needs a VTE risk assessment; enoxaparin 40 mg subcutaneously daily is a standard prophylactic dose, and prophylaxis is extended to 28 days after major abdominopelvic cancer surgery.`,
    `ERAS combines many small evidence-based measures, most of which are cheap: short fasting, opioid-sparing analgesia, no routine tubes and drains, early feeding and early mobilisation.`,
    `Persistent tachycardia, tachypnoea, confusion, ileus or a rising CRP after the third postoperative day suggest an anastomotic leak or collection until proved otherwise.`,
    `In sickle cell disease, avoid hypoxia, dehydration, hypothermia, acidosis and pain, and transfuse HbSS patients to about 10 g/dL before medium-risk surgery as in the TAPS trial.`,
  ],

  examTips: [
    `When asked to "discuss the preoperative assessment" of a patient, structure your answer as history, examination, investigations, risk assessment, optimisation, consent and plan for postoperative care; examiners reward structure.`,
    `Learn the six RCRI factors and the six ASA classes with an example of each; they are favourite viva openers and MCQ topics.`,
    `For anticoagulation questions, always state both the thrombotic risk and the bleeding risk before giving a plan; examiners look for this reasoning rather than a memorised number of days.`,
    `In SSI questions, know the four wound classes with examples and the principles of prophylaxis (timing, single dose, redosing, choice); say explicitly that dirty wounds need treatment, not prophylaxis.`,
    `Postoperative fever is a classic short-answer question; organise the causes by time after surgery and always mention malaria as a diagnosis to exclude, not to assume, in a Nigerian context.`,
    `When discussing ERAS, group the elements into preoperative, intraoperative and postoperative, and give the rationale for each; quote the Gustafsson ERAS Society guideline as your source.`,
    `In clinical cases, name a specific dose, route and timing (for example cefazolin 2 g IV within 60 minutes before incision, enoxaparin 40 mg SC daily); vague answers lose marks.`,
  ],

  clinicalPearls: [
    `The single most useful question in preoperative assessment is "Can you climb two flights of stairs without stopping?"; a patient who can is unlikely to need further cardiac testing before non-cardiac surgery.`,
    `A patient with unexplained tachycardia on the fourth or fifth day after a bowel anastomosis has a leak until proved otherwise; do not attribute it to pain, anxiety or malaria without looking.`,
    `Unexplained hypotension after surgery in a patient who has been on long-term steroids is adrenal insufficiency until proved otherwise; give hydrocortisone while you investigate.`,
    `A "pink, salmon-coloured" discharge from a laparotomy wound around the first postoperative week heralds a burst abdomen; warn the nurses and examine the wound.`,
    `Respiratory rate is the earliest and most neglected sign of postoperative deterioration; insist that it is counted for a full minute.`,
    `A diabetic patient on an SGLT2 inhibitor can develop ketoacidosis with a near-normal glucose; check ketones in any such patient who vomits or becomes unwell after surgery.`,
    `Oliguria after surgery: flush the catheter or scan the bladder before reaching for fluids or diuretics.`,
    `In a dirty abdomen, leaving the skin open costs a few days of dressings; closing it may cost a wound infection, dehiscence and a hernia.`,
  ],

  commonMistakes: [
    `Continuing "prophylactic" antibiotics for five to seven days after clean surgery, which adds cost, side effects and resistance without reducing infection.`,
    `Keeping patients nil by mouth from midnight, and keeping them nil by mouth after surgery until they pass flatus, causing dehydration, hypoglycaemia and slower recovery.`,
    `Ordering a battery of routine tests, including chest radiographs, in healthy young patients for minor surgery, and then failing to act on an abnormal result that was found.`,
    `Stopping aspirin or clopidogrel in a patient with a recent coronary stent without consulting a cardiologist, risking fatal stent thrombosis.`,
    `Bridging every patient on warfarin with therapeutic LMWH, including those with atrial fibrillation and low stroke risk, which increases bleeding without reducing thromboembolism.`,
    `Omitting thromboprophylaxis in African patients in the mistaken belief that VTE is rare in this population.`,
    `Attributing every postoperative fever to malaria and delaying the search for a leak, collection or wound infection.`,
    `Treating oliguria on the first postoperative night with repeated large fluid boluses without assessing volume status, producing fluid overload, oedema and ileus.`,
    `Taking consent in the anaesthetic room, or using a relative as interpreter for a competent adult, rather than conducting a proper consent discussion beforehand.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Biccard BM, Madiba TE, Kluyts HL, et al. Perioperative patient outcomes in the African Surgical Outcomes Study: a 7-day prospective observational cohort study. Lancet. 2018;391:1589–1598.`,
    `Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386:569–624.`,
    `Lee TH, Marcantonio ER, Mangione CM, et al. Derivation and prospective validation of a simple index for prediction of cardiac risk of major noncardiac surgery. Circulation. 1999;100:1043–1049.`,
    `Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery. European Heart Journal. 2022;43:3826–3924.`,
    `Fleisher LA, Fleischmann KE, Auerbach AD, et al. 2014 ACC/AHA guideline on perioperative cardiovascular evaluation and management of patients undergoing noncardiac surgery. Circulation. 2014;130:e278–e333.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. New England Journal of Medicine. 2009;360:491–499.`,
    `World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: WHO; 2018.`,
    `Bratzler DW, Dellinger EP, Olsen KM, et al. Clinical practice guidelines for antimicrobial prophylaxis in surgery. American Journal of Health-System Pharmacy. 2013;70:195–283.`,
    `Gustafsson UO, Scott MJ, Hubner M, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations 2018. World Journal of Surgery. 2019;43:659–695.`,
    `Weimann A, Braga M, Carli F, et al. ESPEN guideline: clinical nutrition in surgery. Clinical Nutrition. 2017;36:623–650.`,
    `American Society of Anesthesiologists. Practice guidelines for preoperative fasting and the use of pharmacologic agents to reduce the risk of pulmonary aspiration. Anesthesiology. 2017;126:376–393.`,
    `Douketis JD, Spyropoulos AC, Kaatz S, et al. Perioperative bridging anticoagulation in patients with atrial fibrillation (BRIDGE). New England Journal of Medicine. 2015;373:823–833.`,
    `Howard J, Malfroy M, Llewelyn C, et al. The Transfusion Alternatives Preoperatively in Sickle Cell Disease (TAPS) study: a randomised, controlled, multicentre clinical trial. Lancet. 2013;381:930–938.`,
    `POISE Study Group. Effects of extended-release metoprolol succinate in patients undergoing non-cardiac surgery (POISE trial): a randomised controlled trial. Lancet. 2008;371:1839–1847.`,
    `National Institute for Health and Care Excellence. Routine preoperative tests for elective surgery (NG45). London: NICE; 2016.`,
    `Woodcock T, Barker P, Daniel S, et al. Guidelines for the management of glucocorticoids during the peri-operative period for patients with adrenal insufficiency. Anaesthesia. 2020;75:654–663.`,
    `Douketis JD, Spyropoulos AC, Duncan J, et al. Perioperative management of patients with atrial fibrillation receiving a direct oral anticoagulant (PAUSE). JAMA Internal Medicine. 2019;179:1469–1478.`,
    `Kurz A, Sessler DI, Lenhardt R. Perioperative normothermia to reduce the incidence of surgical-wound infection and shorten hospitalization. New England Journal of Medicine. 1996;334:1209–1215.`,
    `Myles PS, Bellomo R, Corcoran T, et al. Restrictive versus liberal fluid therapy for major abdominal surgery (RELIEF). New England Journal of Medicine. 2018;378:2263–2274.`,
    `Gan TJ, Belani KG, Bergese S, et al. Fourth consensus guidelines for the management of postoperative nausea and vomiting. Anesthesia and Analgesia. 2020;131:411–448.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 54-year-old trader is booked for elective open inguinal hernia repair. She has hypertension controlled on amlodipine, no symptoms on exertion, and climbs to her third-floor shop daily without stopping. Which ASA physical status class best describes her?`,
      options: [
        `ASA I`,
        `ASA II`,
        `ASA III`,
        `ASA IV`,
        `ASA IIE`,
      ],
      correctAnswer: 1,
      explanation: `Controlled hypertension without functional limitation is mild systemic disease, which is ASA II. ASA I is reserved for healthy patients without systemic disease. ASA III requires severe systemic disease with substantive functional limitation, such as poorly controlled hypertension or symptomatic angina, which she does not have. ASA IV implies disease that is a constant threat to life. The E suffix denotes emergency surgery, whereas this is an elective hernia repair, so ASA IIE is wrong.`,
    },
    {
      id: 'q2',
      question: `A 66-year-old man is listed for elective open right hemicolectomy. He had a stroke two years ago, takes metformin for type 2 diabetes, and has a creatinine of 1.4 mg/dL. He can walk only about 50 metres before stopping because of knee osteoarthritis. What is his Revised Cardiac Risk Index score?`,
      options: [
        `0`,
        `1`,
        `3`,
        `2`,
        `4`,
      ],
      correctAnswer: 3,
      explanation: `He scores one point for high-risk (intraperitoneal) surgery and one for cerebrovascular disease, giving 2. Diabetes scores only when treated with insulin, so metformin does not count. Creatinine scores only above 2 mg/dL. Age and poor functional capacity are not RCRI factors, although poor capacity is important in deciding on further evaluation. A score of 3 or 4 would wrongly count diabetes, age or functional capacity; a score of 0 or 1 overlooks the operation or the stroke.`,
    },
    {
      id: 'q3',
      question: `A 60-year-old woman with an RCRI score of 2 is scheduled for elective laparoscopic cholecystectomy. She has no chest pain or breathlessness, and she walks briskly up the hill to church twice a week and does her own heavy housework. Her ECG is normal. What is the most appropriate next step?`,
      options: [
        `Proceed with surgery without further cardiac testing`,
        `Arrange a dobutamine stress echocardiogram before surgery`,
        `Start bisoprolol 10 mg daily on the morning of surgery`,
        `Refer for coronary angiography before surgery`,
        `Postpone surgery for 60 days and repeat the assessment`,
      ],
      correctAnswer: 0,
      explanation: `Although her clinical risk is elevated, she has good functional capacity (4 METs or more) and no active cardiac condition, so guidelines support proceeding without further testing. Stress testing and angiography are recommended only when functional capacity is poor or unknown and the result would change management. Starting a beta-blocker on the day of surgery increased stroke and death in the POISE trial. There is no indication to postpone surgery, which would only prolong her risk from gallstone complications.`,
    },
    {
      id: 'q4',
      question: `A 58-year-old man is listed for elective total thyroidectomy for a large multinodular goitre. At the preoperative clinic his blood pressure is 186/114 mmHg on two readings. He has no previous readings and takes no medication. His ECG shows left ventricular hypertrophy. What is the most appropriate management?`,
      options: [
        `Proceed with surgery and ask the anaesthetist to lower the blood pressure at induction`,
        `Give sublingual nifedipine in the clinic and proceed if the pressure falls below 160/100 mmHg`,
        `Proceed with surgery under regional anaesthesia instead of general anaesthesia`,
        `Admit two days before surgery to start intravenous labetalol`,
        `Postpone the elective surgery and refer him for treatment of hypertension before rebooking`,
      ],
      correctAnswer: 4,
      explanation: `A clinic blood pressure of 180/110 mmHg or more in a patient listed for elective surgery warrants postponement and treatment, particularly with end-organ damage such as left ventricular hypertrophy. Rapid lowering with sublingual nifedipine or intravenous drugs risks cerebral and myocardial hypoperfusion and is not recommended. Asking the anaesthetist to manage it at induction exposes him to labile pressures and stroke. Thyroidectomy is not usually performed under regional anaesthesia, and changing technique does not treat the underlying problem.`,
    },
    {
      id: 'q5',
      question: `A 63-year-old woman with atrial fibrillation (CHA2DS2-VASc score 3, no previous stroke) takes warfarin and is scheduled for elective open cholecystectomy. Her INR is 2.4. What is the most appropriate anticoagulation plan?`,
      options: [
        `Continue warfarin and operate with the INR in the therapeutic range`,
        `Stop warfarin 24 hours before surgery and give fresh frozen plasma on the morning of surgery`,
        `Stop warfarin five days before surgery without bridging, check the INR the day before, and restart after surgery when haemostasis is secure`,
        `Stop warfarin five days before surgery and bridge with therapeutic enoxaparin until 12 hours before surgery`,
        `Switch to rivaroxaban one week before surgery and continue it through the operation`,
      ],
      correctAnswer: 2,
      explanation: `Open cholecystectomy carries significant bleeding risk, so warfarin must be stopped five days before, with an INR check the day before. In atrial fibrillation without very high risk, the BRIDGE trial showed that bridging did not reduce thromboembolism but doubled major bleeding, so bridging is not needed. Continuing warfarin is appropriate only for minor procedures. Fresh frozen plasma is for urgent reversal, not elective planning. Therapeutic LMWH must stop 24 hours, not 12, before surgery, and rivaroxaban must also be withheld preoperatively.`,
    },
    {
      id: 'q6',
      question: `A 59-year-old man had a drug-eluting coronary stent inserted 6 weeks ago after a non-ST elevation myocardial infarction and takes aspirin and ticagrelor. He now presents with a symptomatic but non-obstructing sigmoid colon cancer and is clinically stable. What is the most appropriate approach to his antiplatelet therapy and surgery?`,
      options: [
        `Discuss with the cardiologist, aiming to delay resection if oncologically acceptable and never stopping antiplatelet therapy without cardiology agreement`,
        `Stop both aspirin and ticagrelor seven days before surgery and proceed in two weeks`,
        `Stop aspirin only and continue ticagrelor through surgery`,
        `Replace both drugs with prophylactic enoxaparin for two weeks before surgery`,
        `Proceed with resection tomorrow and stop both drugs on the morning of surgery`,
      ],
      correctAnswer: 0,
      explanation: `Within the first months after stenting for an acute coronary syndrome, interrupting dual antiplatelet therapy carries a high risk of stent thrombosis, which is often fatal. The decision must be made jointly with the cardiologist, balancing cancer progression against stent risk, usually continuing aspirin at minimum. Stopping both drugs is dangerous. Aspirin, not the P2Y12 inhibitor, is the drug normally continued. LMWH does not protect against stent thrombosis. Stopping on the morning of surgery neither protects the stent nor reduces bleeding.`,
    },
    {
      id: 'q7',
      question: `A 47-year-old woman with type 2 diabetes is scheduled for elective laparoscopic cholecystectomy as first case in the morning. She takes metformin 1 g twice daily, gliclazide 80 mg every morning and empagliflozin 10 mg daily. Her HbA1c is 58 mmol/mol. Which instruction is most important for her safety?`,
      options: [
        `Stop metformin 48 hours before surgery because of lactic acidosis`,
        `Take the usual morning gliclazide dose with a sip of water`,
        `Withhold empagliflozin before surgery and restart it only when eating and drinking normally`,
        `Postpone surgery until the HbA1c is below 48 mmol/mol`,
        `Start a variable rate insulin infusion the evening before surgery`,
      ],
      correctAnswer: 2,
      explanation: `SGLT2 inhibitors such as empagliflozin can cause euglycaemic diabetic ketoacidosis around surgery and fasting, so they are withheld beforehand (at least three days in US advice, the day before and the day of surgery in UK advice) and restarted only when eating normally. Twice-daily metformin can usually continue when only one meal is missed. Gliclazide should be omitted on the fasting morning because of hypoglycaemia. Her HbA1c is well below 69 mmol/mol, so postponement is not needed. An insulin infusion is unnecessary for a short procedure with one missed meal in a well-controlled patient.`,
    },
    {
      id: 'q8',
      question: `A 52-year-old woman who has taken prednisolone 10 mg daily for two years for rheumatoid arthritis has an uneventful elective total abdominal hysterectomy. Her usual morning dose was omitted because she was fasting, and no steroid was given in theatre. Four hours after surgery she is drowsy, with blood pressure 78/40 mmHg despite 2 L of crystalloid. Blood loss was 300 mL and the drain is empty. What is the most likely diagnosis?`,
      options: [
        `Reactive haemorrhage`,
        `Anaphylaxis to the prophylactic antibiotic`,
        `Spinal anaesthetic block extending too high`,
        `Pulmonary embolism`,
        `Acute adrenal insufficiency`,
      ],
      correctAnswer: 4,
      explanation: `Long-term prednisolone at 5 mg or more suppresses the adrenal axis, and omitting both her usual dose and perioperative hydrocortisone leaves her unable to respond to surgical stress, producing fluid-resistant hypotension and drowsiness. Treatment is hydrocortisone 100 mg IV immediately. Reactive haemorrhage is possible but less likely with small loss and stable findings; a blocked drain must still be considered. Anaphylaxis occurs within minutes of exposure with rash and bronchospasm. A high spinal block presents early in theatre, and PE typically causes hypoxia and tachycardia.`,
    },
    {
      id: 'q9',
      question: `A 24-year-old woman with sickle cell disease (HbSS) and a baseline haemoglobin of 7.5 g/dL is scheduled for elective laparoscopic cholecystectomy for symptomatic gallstones. She has had one previous episode of acute chest syndrome. What is the most appropriate preoperative transfusion plan?`,
      options: [
        `No transfusion, because laparoscopic surgery is low-risk`,
        `Simple top-up transfusion to a haemoglobin of about 10 g/dL`,
        `Transfusion to a haemoglobin of 14 g/dL to maximise oxygen delivery`,
        `Transfuse only if the haemoglobin falls below 7 g/dL during surgery`,
        `Give erythropoietin for four weeks instead of transfusion`,
      ],
      correctAnswer: 1,
      explanation: `The TAPS trial showed that in HbSS patients having low- or medium-risk surgery, preoperative transfusion to a haemoglobin of about 10 g/dL significantly reduced serious complications, chiefly acute chest syndrome. Withholding transfusion increased complications in that trial. Transfusing to 14 g/dL in HbSS causes hyperviscosity and increases sickling and stroke risk. Waiting for intraoperative decline misses the preventive benefit. Erythropoietin is not a standard preoperative alternative and may raise viscosity without diluting HbS.`,
    },
    {
      id: 'q10',
      question: `A 45-year-old man is scheduled for elective gastrectomy for a gastric adenocarcinoma. He has lost 14% of his body weight in four months, his BMI is 17.6 kg/m², and his serum albumin is 28 g/L with normal liver and renal function. He can still swallow liquids. What is the most appropriate plan?`,
      options: [
        `Proceed with surgery this week, because delay worsens the cancer`,
        `Give intravenous albumin infusions until the serum albumin exceeds 35 g/L, then operate`,
        `Start total parenteral nutrition for six weeks before surgery`,
        `Give 7–14 days of oral or enteral nutritional support before surgery, then operate`,
        `Operate and start nutritional support only if complications occur`,
      ],
      correctAnswer: 3,
      explanation: `He meets ESPEN criteria for severe nutritional risk (weight loss over 10–15%, BMI below 18.5, albumin below 30 g/L). Seven to fourteen days of preoperative nutritional therapy reduces complications, even if surgery is delayed slightly, and the enteral route is preferred because he can swallow liquids. Albumin infusions correct a number, not nutritional status. Parenteral nutrition is reserved for those who cannot be fed enterally and six weeks is unnecessarily long. Operating without support exposes him to avoidable morbidity.`,
    },
    {
      id: 'q11',
      question: `A 35-year-old man is to undergo elective open mesh repair of an inguinal hernia. He has no allergies. The unit's audit shows a high rate of wound infection after groin surgery. Which antibiotic prophylaxis regimen is most appropriate?`,
      options: [
        `Oral amoxicillin 500 mg three times daily for five days after surgery`,
        `Intravenous ceftriaxone 1 g on admission the evening before surgery`,
        `A single dose of intravenous cefazolin 2 g within 60 minutes before incision`,
        `Intravenous ceftriaxone and metronidazole for 48 hours after surgery`,
        `No antibiotic, because this is a clean operation`,
      ],
      correctAnswer: 2,
      explanation: `Mesh repair is clean surgery with an implant, where infection would be troublesome, so a single preoperative intravenous dose of a first-generation cephalosporin timed within 60 minutes of incision is appropriate. A dose given the evening before will not provide tissue levels at incision. Postoperative oral or intravenous courses do not reduce infection and promote resistance. Metronidazole adds unnecessary anaerobic cover for a clean groin operation. Omitting prophylaxis is acceptable only in low-risk settings; HerniaSurge recommends it where infection rates are high.`,
    },
    {
      id: 'q12',
      question: `A 26-year-old farmer undergoes laparotomy for typhoid ileal perforation 72 hours after the onset of pain. There is extensive faeco-purulent contamination. The perforation is repaired and the abdomen washed out. Which approach to the wound is most appropriate?`,
      options: [
        `Close the fascia and leave the skin and subcutaneous tissue open for delayed primary closure or secondary healing`,
        `Close all layers primarily and leave a corrugated drain under the skin`,
        `Close the skin primarily with interrupted nylon sutures and give antibiotics for 14 days`,
        `Leave the fascia open and pack the abdomen as a laparostomy in all cases`,
        `Close the fascia and skin and apply a tight compression dressing`,
      ],
      correctAnswer: 0,
      explanation: `This is a dirty wound, with a very high risk of surgical site infection if the skin is closed. Closing the fascia while leaving the skin and subcutaneous fat open, with delayed primary closure at 3–5 days or healing by secondary intention, reduces wound infection and dehiscence. Primary skin closure, with or without a subcutaneous drain or prolonged antibiotics, traps contamination. A laparostomy is reserved for specific indications such as abdominal compartment syndrome or planned relook, not routine use. Compression dressings do not prevent infection.`,
    },
    {
      id: 'q13',
      question: `During an elective anterior resection of the rectum in a 70 kg man, cefazolin 2 g and metronidazole 500 mg were given intravenously 30 minutes before incision. Four and a half hours after these doses the operation is still in progress, with about an hour to go. Estimated blood loss so far is 600 mL. What should be done about antibiotic prophylaxis?`,
      options: [
        `Nothing further, as one dose covers the whole operation`,
        `Give a second dose of metronidazole only`,
        `Start a 5-day course of both antibiotics after surgery`,
        `Redose cefazolin, as more than four hours have passed since the first dose`,
        `Switch to intravenous vancomycin for the remainder of the operation`,
      ],
      correctAnswer: 3,
      explanation: `Cefazolin has a short half-life, and guidelines recommend redosing every four hours during prolonged surgery, or after blood loss above 1,500 mL, to maintain tissue concentrations. Metronidazole has a longer half-life and does not usually need redosing at this point. A single dose is insufficient for this long an operation. Postoperative courses do not reduce SSI. Vancomycin is not indicated without MRSA risk or allergy, and changing the agent mid-operation has no rationale.`,
    },
    {
      id: 'q14',
      question: `A 62-year-old woman has an elective open total abdominal hysterectomy and bilateral salpingo-oophorectomy for endometrial cancer. She has normal renal function and no bleeding concerns. What is the most appropriate thromboprophylaxis plan?`,
      options: [
        `Graduated compression stockings alone until discharge`,
        `Enoxaparin 40 mg subcutaneously daily, with mechanical prophylaxis, continued for 28 days after surgery`,
        `Enoxaparin 40 mg subcutaneously daily until she is walking, then stop`,
        `Aspirin 75 mg daily for six weeks`,
        `Therapeutic enoxaparin 1.5 mg/kg daily for three months`,
      ],
      correctAnswer: 1,
      explanation: `Major abdominal or pelvic surgery for cancer carries a high risk of venous thromboembolism that persists after discharge. Guidelines recommend pharmacological prophylaxis with LMWH, combined with mechanical methods, extended to 28 days. Stockings alone are insufficient for high-risk patients. Stopping LMWH when she starts walking leaves her unprotected during the period of persistent risk. Aspirin is not the recommended agent after cancer surgery. Therapeutic-dose anticoagulation is for established VTE, not prophylaxis, and increases bleeding.`,
    },
    {
      id: 'q15',
      question: `A 40-year-old woman is scheduled for an elective laparoscopic cholecystectomy at 2 p.m. She has no diabetes or gastrointestinal disease. On the ward round at 7 a.m. she asks whether she may eat and drink. What is the most appropriate advice?`,
      options: [
        `Nothing by mouth at all since midnight, including water`,
        `She may have a full breakfast until 10 a.m.`,
        `She may have clear fluids and milky tea until 12 noon`,
        `She may drink only sips of water with tablets, nothing else`,
        `She may have a light breakfast now, finished by 8 a.m., and clear fluids until 12 noon`,
      ],
      correctAnswer: 4,
      explanation: `For healthy adults, guidelines allow a light meal up to 6 hours and clear fluids up to 2 hours before anaesthesia. A light breakfast finished by 8 a.m. and clear fluids until noon meet these limits for a 2 p.m. start. Fasting from midnight causes dehydration and discomfort without benefit. A full breakfast until 10 a.m. leaves only four hours, too short for solids. Milky tea is not a clear fluid and needs 6 hours, so it cannot be taken until noon. Restricting her to sips of water is unnecessarily strict.`,
    },
    {
      id: 'q16',
      question: `A 68-year-old man had an open right hemicolectomy with a stapled ileocolic anastomosis. On the fifth postoperative day he has a temperature of 38.4 °C, heart rate 118 beats per minute in new atrial fibrillation, mild abdominal distension and is not tolerating diet. His C-reactive protein has risen from 140 mg/L on the third day to 260 mg/L. Malaria rapid diagnostic test is negative. What is the most appropriate next investigation?`,
      options: [
        `Chest radiograph to look for pneumonia`,
        `Echocardiogram to assess the new atrial fibrillation`,
        `Urine microscopy and culture`,
        `Blood film for malaria parasites`,
        `Contrast-enhanced CT of the abdomen and pelvis`,
      ],
      correctAnswer: 4,
      explanation: `Fever, tachycardia, new atrial fibrillation, ileus and a rising CRP on the fifth day after a bowel anastomosis strongly suggest an anastomotic leak or intra-abdominal collection. Contrast-enhanced CT is the investigation of choice and guides drainage or relaparotomy. Pneumonia and urinary infection should be considered, but neither explains the whole picture and investigating them first delays diagnosis. Atrial fibrillation here is a sign of sepsis, not a primary cardiac problem. A negative rapid test makes malaria unlikely, and malaria should never delay the search for a leak.`,
    },
    {
      id: 'q17',
      question: `A 50-year-old woman had a midline laparotomy for a perforated duodenal ulcer seven days ago. She is malnourished and has been coughing. The nurse reports that the dressing is soaked with a serosanguinous, salmon-pink fluid. The wound looks intact. What is the most likely diagnosis?`,
      options: [
        `Superficial surgical site infection`,
        `Impending fascial dehiscence (burst abdomen)`,
        `Wound seroma`,
        `Enterocutaneous fistula`,
        `Reactive haemorrhage`,
      ],
      correctAnswer: 1,
      explanation: `Serosanguinous, salmon-pink discharge from a laparotomy wound around the end of the first week is the classic warning sign of fascial dehiscence, especially with malnutrition and raised intra-abdominal pressure from coughing. The fluid is peritoneal fluid tracking through the separated fascia. Wound infection typically produces pus and erythema. A seroma gives clear, straw-coloured fluid. A fistula discharges bowel content. Reactive haemorrhage occurs within 24 hours and produces fresh blood with haemodynamic change.`,
    },
    {
      id: 'q18',
      question: `A 72-year-old man is drowsy on the night after an open prostatectomy. He has had morphine for pain, and his urine output over the last three hours has been 10 mL per hour through a urinary catheter. Pulse is 88 beats per minute, blood pressure 132/80 mmHg, and he has no abdominal distension. What is the most appropriate first step?`,
      options: [
        `Check that the urinary catheter is not blocked by flushing it or scanning the bladder`,
        `Give intravenous furosemide 40 mg`,
        `Give a rapid 2 L bolus of normal saline`,
        `Request an urgent renal ultrasound`,
        `Start renal-dose dopamine infusion`,
      ],
      correctAnswer: 0,
      explanation: `After prostatectomy, clots commonly block the catheter, and a sudden fall in urine output must first be checked by flushing the catheter or scanning the bladder. Furosemide does not treat the cause and can worsen hypovolaemia if present. A 2 L saline bolus without assessing volume status risks overload in an older man with stable haemodynamics; a small bolus may follow if hypovolaemia is found. Renal ultrasound is not the first step, and dopamine has no proven renal benefit.`,
    },
    {
      id: 'q19',
      question: `A 79-year-old woman is on the second day after a hemiarthroplasty for a fractured neck of femur. Her nurse notes that she is quiet, sleepy and not eating, and today she cannot recall why she is in hospital, though she was lucid on admission. Which is the most appropriate initial management?`,
      options: [
        `Prescribe lorazepam to help her sleep at night`,
        `Start haloperidol 5 mg intramuscularly twice daily`,
        `Screen for delirium and look for causes such as hypoxia, infection, pain, retention, constipation, drugs and hyponatraemia`,
        `Arrange a CT brain before any other assessment`,
        `Reassure the family that confusion is normal after surgery and will settle`,
      ],
      correctAnswer: 2,
      explanation: `A fluctuating change in attention and cognition after surgery in an older patient is delirium, here the hypoactive form, which is easily missed. Management starts with screening and a systematic search for reversible causes, with non-drug measures such as reorientation and family presence. Benzodiazepines worsen delirium. Antipsychotics are reserved for distress or danger and only at low doses. CT brain is indicated for focal signs or head injury, not routinely first. Dismissing confusion as normal misses treatable complications.`,
    },
    {
      id: 'q20',
      question: `A 58-year-old man becomes suddenly breathless with pleuritic chest pain on the eighth day after an open anterior resection. His heart rate is 116 beats per minute, saturation 88% on air and blood pressure 124/76 mmHg. His calf is swollen. Which statement about his investigation is most accurate?`,
      options: [
        `A normal D-dimer is needed before any further imaging`,
        `A chest radiograph will confirm the diagnosis`,
        `An ECG showing sinus tachycardia excludes the diagnosis`,
        `CT pulmonary angiography is the appropriate confirmatory test, as D-dimer is unhelpful after surgery`,
        `Ventilation-perfusion scanning is mandatory before anticoagulation`,
      ],
      correctAnswer: 3,
      explanation: `With a high clinical probability of PE after major surgery, D-dimer is almost always raised postoperatively and does not help; CT pulmonary angiography is the confirmatory test, and anticoagulation may be started while awaiting it if bleeding risk allows. A chest radiograph is often normal in PE and serves mainly to exclude other causes. Sinus tachycardia is the commonest ECG finding in PE and does not exclude it. Ventilation-perfusion scanning is an alternative where CT is contraindicated, not a mandatory step.`,
    },
    {
      id: 'q21',
      question: `A 30-year-old woman who is 22 weeks pregnant presents with 24 hours of right-sided abdominal pain, fever and guarding. Ultrasound shows a non-compressible, inflamed appendix. What is the most appropriate management?`,
      options: [
        `Treat with antibiotics alone and plan appendicectomy after delivery`,
        `Observe for 48 hours to avoid surgery in pregnancy`,
        `Arrange MRI with gadolinium before deciding on surgery`,
        `Perform appendicectomy promptly with left uterine displacement, obstetric involvement and fetal heart monitoring`,
        `Delay surgery until fetal lung maturity can be assured with steroids`,
      ],
      correctAnswer: 3,
      explanation: `Pregnant women should never be denied or delayed indicated surgery. Perforated appendicitis carries much higher fetal loss than appendicectomy itself. Surgery, open or laparoscopic, should be performed promptly with left uterine displacement to avoid aortocaval compression and with obstetric support and fetal monitoring. Antibiotics alone have a higher failure rate and are not standard in pregnancy. Observation risks perforation. The diagnosis is already established, and gadolinium is avoided in pregnancy. Waiting for lung maturity is unjustified.`,
    },
    {
      id: 'q22',
      question: `A 3-year-old boy weighing 14 kg is admitted for elective bilateral inguinal herniotomy. He will be fasted from solids and requires intravenous maintenance fluid. Using the Holliday–Segar formula, what is his hourly maintenance rate?`,
      options: [
        `14 mL per hour`,
        `28 mL per hour`,
        `40 mL per hour`,
        `56 mL per hour`,
        `48 mL per hour`,
      ],
      correctAnswer: 4,
      explanation: `The Holliday–Segar formula gives 4 mL/kg/hour for the first 10 kg (40 mL) plus 2 mL/kg/hour for the next 10 kg (4 kg × 2 = 8 mL), giving 48 mL per hour. 40 mL counts only the first 10 kg. 56 mL wrongly applies 4 mL/kg to all 14 kg. 14 and 28 mL use 1 and 2 mL/kg throughout, underestimating the higher requirement of the first 10 kg. An isotonic solution with glucose, according to NICE NG29, should be used to avoid hyponatraemia.`,
    },
    {
      id: 'q23',
      question: `A 34-year-old woman with two previous episodes of postoperative nausea and vomiting, who does not smoke, is scheduled for laparoscopic cholecystectomy and will need opioid analgesia afterwards. What is the most appropriate approach to nausea and vomiting prophylaxis?`,
      options: [
        `No prophylaxis; treat nausea if it occurs`,
        `Metoclopramide 10 mg IV after the first episode of vomiting`,
        `Combination prophylaxis such as dexamethasone 4–8 mg IV at induction and ondansetron 4 mg IV at the end of surgery`,
        `Avoid all opioids and accept higher pain scores`,
        `Keep a nasogastric tube on free drainage for 24 hours`,
      ],
      correctAnswer: 2,
      explanation: `She has all four Apfel risk factors (female, non-smoker, previous PONV and postoperative opioids), giving a high predicted risk. Guidelines recommend prophylaxis with two or more antiemetics of different classes, such as dexamethasone and ondansetron. Waiting to treat after vomiting is inappropriate in high-risk patients. Metoclopramide alone at standard doses is relatively weak. Opioid-sparing analgesia is sensible, but abandoning adequate analgesia is not. Routine nasogastric tubes do not prevent PONV and delay recovery.`,
    },
    {
      id: 'q24',
      question: `A surgical unit at a Nigerian teaching hospital wants to adopt Enhanced Recovery After Surgery for elective colorectal resections with minimal additional cost. Which combination of measures best reflects ERAS principles?`,
      options: [
        `Clear fluids until 2 hours before surgery, no routine nasogastric tube or drain, multimodal analgesia, oral intake within 24 hours and mobilisation on the first day`,
        `Fasting from midnight, routine nasogastric tube until flatus, and bed rest for 3 days`,
        `Routine mechanical bowel preparation alone, abdominal drains and five days of antibiotics`,
        `Routine epidural for every patient, liberal intravenous fluids of 4 L per day, and urinary catheter for 5 days`,
        `Total parenteral nutrition for 5 days before and after surgery in all patients`,
      ],
      correctAnswer: 0,
      explanation: `Short fasting, avoiding routine nasogastric tubes and drains, multimodal opioid-sparing analgesia, early oral intake and early mobilisation are core ERAS elements and are inexpensive. Fasting from midnight, nasogastric tubes until flatus and bed rest describe traditional care that ERAS replaces. Mechanical preparation alone, routine drains and prolonged antibiotics are not supported. Liberal fluids and prolonged catheterisation increase complications. Routine parenteral nutrition is reserved for patients who cannot be fed enterally.`,
    },
    {
      id: 'q25',
      question: `A 46-year-old man is to have an elective open hernia repair under general anaesthesia. During the sign in, he confirms his identity and the procedure, but the operative site has not been marked and the consent form does not state the side. What is the most appropriate action?`,
      options: [
        `Proceed, as the surgeon will identify the hernia once the patient is asleep`,
        `Pause, confirm the side with the patient, consent and notes, and have the operating surgeon mark the site before induction`,
        `Mark the site after induction once the anaesthetist has secured the airway`,
        `Ask the scrub nurse to mark the site on the basis of the theatre list`,
        `Cancel the operation and rebook it for another day`,
      ],
      correctAnswer: 1,
      explanation: `The WHO Surgical Safety Checklist requires the site to be confirmed and marked before induction, while the patient is awake and can confirm it, by the surgeon performing the operation, with documentation corrected. Proceeding or marking after induction removes the patient's ability to confirm and is the setting in which wrong-site surgery occurs. Marking by the scrub nurse from a theatre list repeats any error on the list. Cancellation is unnecessary when the problem can be corrected safely before induction.`,
    },
  ],
};

export default article;
