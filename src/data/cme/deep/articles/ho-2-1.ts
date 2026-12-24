import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Preoperative Assessment: History, Examination, Risk Stratification and Optimisation`,

  overview: `Every operation is a planned injury. Whether a patient survives that injury without harm depends partly on the skill of the surgeon and anaesthetist, but just as much on what was known about the patient before the first incision. Preoperative assessment is the structured process of finding out who the patient is, what illnesses they carry, what drugs they take, how much physiological reserve they have, and whether anything can be improved before theatre. In most Nigerian teaching hospitals the first person to clerk a surgical patient for theatre is the house officer, often on the evening before the list, and the quality of that clerking shapes every decision that follows.

A good preoperative assessment answers five questions. Is the operation indicated, and does the patient understand and agree to it? Is the patient fit enough for the operation and the anaesthetic, and if not, can they be made fitter in the time available? What specific risks does this patient carry (airway, cardiac, respiratory, renal, metabolic, haematological, thromboembolic, bleeding) and how will each be managed? What investigations are genuinely needed, and what do the results mean? What must happen to the patient's medicines, food and fluids before surgery?

This lecture works through those questions in the order a house officer meets them at the bedside. It begins with the purpose of assessment and the evidence that perioperative harm is common, particularly in Africa. It then covers the structured history, functional capacity, the examination, and focused airway assessment. The middle sections explain the risk stratification tools you will hear every day on the ward (the ASA physical status classification, the grade and urgency of surgery, the Revised Cardiac Risk Index and the stepwise cardiac assessment of the major guidelines) and the organ-specific risks of lung, kidney, liver, diabetes, anaemia, sickle cell disease, frailty and venous thromboembolism. The second half deals with investigations and their interpretation, perioperative medicine management (antihypertensives, diabetic drugs, anticoagulants, antiplatelets, steroids and herbal preparations), fasting and preparation, special groups (children, the elderly, pregnant women, the obese and emergency patients), and finally how to do all of this well in a hospital where the laboratory is slow, the echocardiography list is weeks long and blood is scarce.

By the end of your first year you should be able to clerk any elective or emergency surgical patient, classify their risk in the language anaesthetists and seniors use, order only the tests that will change management, write clear instructions for every drug, and recognise early which patients need a senior, an anaesthetist or a physician before they reach the theatre door.`,

  learningObjectives: [
    `Explain the purpose of preoperative assessment and summarise the evidence on perioperative morbidity and mortality globally and in Africa`,
    `Take a structured preoperative history that captures cardiovascular, respiratory, endocrine, renal, hepatic, haematological, anaesthetic, drug, allergy and social risk factors, and estimate functional capacity`,
    `Perform a focused preoperative examination including airway assessment (Mallampati class, mouth opening, thyromental distance, neck movement) and recognise the predictors of a difficult airway`,
    `Assign an ASA physical status class, grade the surgery and its urgency (NCEPOD), and calculate the Revised Cardiac Risk Index, and use these together to stratify risk`,
    `Order targeted preoperative investigations according to patient factors and grade of surgery, and interpret common abnormal results`,
    `Write safe perioperative instructions for antihypertensives, diabetic medicines, anticoagulants, antiplatelet drugs, corticosteroids and herbal preparations, and apply current fasting guidance`,
    `Adapt preoperative assessment to children, older and frail patients, pregnant women, obese patients and emergency cases`,
    `Recognise which patients need escalation to a senior, an anaesthetist or a physician, and document the assessment so that the whole team can act on it`,
  ],

  sections: [
    {
      title: `Purpose, Definitions and the Size of the Problem`,
      content: `Preoperative assessment is the clinical evaluation of a patient before surgery and anaesthesia, aimed at identifying and quantifying risk, optimising modifiable conditions, planning perioperative care and obtaining informed consent. It is not a ritual of filling forms and sending blood samples; it is a clinical consultation with defined goals.

The goals can be grouped as follows:
- **Identify risk**: find the conditions that will change the anaesthetic, the operation or the postoperative care
- **Quantify risk**: express that risk in a shared language (ASA class, RCRI score, frailty score) so that patient and team can weigh benefit against harm
- **Optimise**: treat what can be treated before surgery (anaemia, uncontrolled diabetes or hypertension, heart failure, chest infection, malnutrition, smoking)
- **Plan**: decide on the level of postoperative care (ward, high dependency unit or intensive care), blood requirements, thromboprophylaxis and analgesia
- **Inform and consent**: give the patient an honest picture of risk so that the decision to operate is truly shared
- **Reduce cancellations**: patients cancelled on the day for an avoidable reason lose time, money and trust, and a theatre slot is wasted

The terms you will hear include **perioperative medicine** (the whole pathway from the decision to operate to full recovery), **pre-assessment clinic** (a nurse- or anaesthetist-led clinic days to weeks before elective surgery), **optimisation** (deliberate improvement of a condition before surgery) and **prehabilitation** (improving physical fitness, nutrition and psychological readiness in the weeks before a major operation).`,
      subsections: [
        {
          title: `How common is perioperative harm?`,
          content: `Surgery is common and so is harm after it. Global estimates published in the Bulletin of the World Health Organization put the volume of surgery at over 300 million operations a year, and the Lancet Commission on Global Surgery estimated that around five billion people lack access to safe, affordable surgical and anaesthesia care when needed, with the greatest gap in sub-Saharan Africa and South Asia.

The International Surgical Outcomes Study (ISOS), a seven-day cohort of elective inpatient surgery in 27 countries, found postoperative complications in about one patient in six. The African Surgical Outcomes Study (ASOS), a similar seven-day cohort across 25 African countries including Nigeria, reported complications in roughly one patient in five and an in-hospital mortality of about 2%. Most strikingly, African patients were about twice as likely to die after surgery as the global average, even though they were younger and had fewer risk factors. Most deaths followed a complication, which suggests that failure to recognise and rescue deteriorating patients, rather than the operation itself, is a major driver.

For a house officer the lesson is direct: careful preoperative assessment identifies patients at risk, so that complications are anticipated, monitoring is planned and deterioration is caught early.`,
        },
        {
          title: `When and where assessment happens`,
          content: `Elective patients should ideally be assessed well before the day of surgery, early enough to optimise disease and arrange tests. In many units the surgical outpatient visit doubles as the first assessment, the anaesthetic review happens on the day before surgery, and the house officer clerks the patient on admission. Emergency patients are assessed in parallel with resuscitation, and the assessment is shorter but no less systematic.

The house officer's role includes:
1. Clerking the patient fully and documenting clearly
2. Ordering targeted investigations and chasing the results before the list
3. Writing medication instructions and fasting times
4. Ensuring blood is grouped and saved or cross-matched as required
5. Confirming that consent has been taken by an appropriately trained person and the site is marked
6. Flagging abnormal findings to the registrar and the anaesthetist early, not at the theatre door`,
        },
        {
          title: `What goes wrong when assessment fails`,
          content: `Poor preoperative assessment produces predictable harm:
- Cancellation on the day because of uncontrolled blood pressure, high glucose, missing results or a patient who ate breakfast
- Unexpected difficult airway with hypoxic brain injury
- Perioperative myocardial infarction, heart failure or arrhythmia in a patient whose cardiac disease was not recognised
- Uncontrolled bleeding in a patient still taking clopidogrel, warfarin or a herbal preparation with antiplatelet effects
- Refractory hypotension after induction in a patient who took an ACE inhibitor that morning
- Euglycaemic ketoacidosis in a patient whose SGLT2 inhibitor was not stopped
- Sickling crisis, acute chest syndrome or death in an unrecognised sickle cell patient
- Addisonian crisis in a patient on long-term steroids
- Anaphylaxis to a drug to which an allergy was documented elsewhere but not checked

Each of these is largely preventable with a disciplined history, examination and drug review.`,
        },
      ],
    },
    {
      title: `The Structured Preoperative History`,
      content: `The preoperative history follows the standard clerking structure but with a sharper purpose: every system question asks, "Will this change the anaesthetic, the operation or the recovery?" Start with the surgical problem, then move systematically through the comorbidities that carry perioperative risk.

Begin with the **presenting surgical condition**: what operation is planned, why, how urgently, and what has been done already. Note symptoms that affect anaesthesia directly, such as vomiting (aspiration risk and electrolyte loss), dysphagia, stridor, neck swelling, limited mouth opening, or bleeding. For plastic surgery patients this includes the extent of burns and contractures, the size of a facial or neck mass, previous radiotherapy to the neck and the condition of donor and recipient sites.`,
      subsections: [
        {
          title: `Cardiovascular history`,
          content: `Ask specifically about:
- Chest pain or tightness on exertion (angina), and whether it is stable or changing
- Previous myocardial infarction, coronary stents (type and date) or bypass surgery
- Breathlessness on exertion or lying flat, paroxysmal nocturnal dyspnoea and ankle swelling (heart failure)
- Palpitations, syncope or presyncope (arrhythmia, aortic stenosis)
- Known murmurs, rheumatic fever or valve replacement (anticoagulation and endocarditis risk)
- Hypertension: duration, treatment, control and end-organ damage
- Stroke or transient ischaemic attack, and peripheral arterial disease
- A pacemaker or implantable defibrillator (diathermy interference; the device may need reprogramming)

Peripartum cardiomyopathy and hypertensive heart disease are common causes of heart failure in West Africa, and rheumatic valvular disease still presents in young adults. Do not assume a young patient has a normal heart.`,
        },
        {
          title: `Respiratory history`,
          content: `Ask about asthma (frequency of attacks, hospital admissions, steroid courses, current control), chronic obstructive pulmonary disease, previous tuberculosis, current cough or sputum, recent upper respiratory tract infection and home oxygen. Ask about smoking in pack-years and about exposure to biomass smoke from cooking fires, which is a common cause of chronic lung disease in women in rural Nigeria.

Screen for obstructive sleep apnoea, which is underdiagnosed and increases airway, respiratory and cardiac complications. The STOP-BANG questionnaire is quick:

| Letter | Question | Point if yes |
|---|---|---|
| S | Do you snore loudly? | 1 |
| T | Are you often tired or sleepy in the day? | 1 |
| O | Has anyone observed you stop breathing in sleep? | 1 |
| P | Do you have or are you treated for high blood pressure? | 1 |
| B | Body mass index over 35 kg/m² | 1 |
| A | Age over 50 years | 1 |
| N | Neck circumference over 40 cm | 1 |
| G | Male gender | 1 |

A score of 0–2 suggests low risk, 3–4 intermediate and 5–8 high risk of moderate to severe obstructive sleep apnoea. A high score should be communicated to the anaesthetist because it affects airway planning, opioid use and postoperative monitoring.`,
        },
        {
          title: `Endocrine, renal, hepatic and blood disorders`,
          content: `**Diabetes**: type, duration, treatment (tablets, insulin, SGLT2 inhibitors, GLP-1 agonists), recent control (HbA1c, home glucose readings), hypoglycaemic episodes and complications (nephropathy, neuropathy including autonomic neuropathy, retinopathy, foot ulcers). Autonomic neuropathy causes haemodynamic instability and delayed gastric emptying.

**Thyroid disease**: symptoms of hyper- or hypothyroidism, a goitre causing compressive symptoms (stridor, dysphagia, positional breathlessness), and current treatment.

**Adrenal and steroid use**: any corticosteroid in the past three months, including inhaled high-dose steroids, topical potent steroids over large areas, and steroids bought without prescription. Skin-lightening creams containing potent steroids are widely used and can suppress the adrenal axis.

**Renal disease**: known chronic kidney disease, dialysis (schedule, last session, fistula arm), and urinary symptoms.

**Liver disease**: jaundice, alcohol intake, viral hepatitis (hepatitis B is endemic in Nigeria), ascites and previous variceal bleeding.

**Haematological**: sickle cell disease or trait and genotype, previous crises and transfusions, bleeding tendency (easy bruising, prolonged bleeding after dental extraction or circumcision, heavy menstrual bleeding), personal or family history of venous thromboembolism.`,
        },
        {
          title: `Anaesthetic and family history`,
          content: `Ask about every previous anaesthetic and operation: type of anaesthetic, any problems with intubation, severe postoperative nausea and vomiting, awareness, unexpected admission to intensive care, prolonged recovery, or reaction to drugs. Old anaesthetic charts are valuable if available.

Ask whether any blood relative had a serious problem with anaesthesia. Two inherited conditions matter:
- **Malignant hyperthermia**: an autosomal dominant disorder of skeletal muscle calcium handling triggered by volatile anaesthetics and suxamethonium, causing hypercarbia, rigidity, tachycardia and hyperthermia. A family history mandates a trigger-free anaesthetic and dantrolene availability.
- **Plasma cholinesterase deficiency** (suxamethonium apnoea): prolonged paralysis after suxamethonium or mivacurium.

Also ask about loose, capped or crowned teeth and dentures, which matter during laryngoscopy.`,
        },
        {
          title: `Drugs, allergies and social history`,
          content: `Take a complete drug history, including prescribed drugs, over-the-counter preparations, traditional and herbal remedies, and recreational drugs. Patients frequently omit herbal medicines and skin creams unless asked directly. Bring the actual packets if possible.

For every reported **allergy** record the agent, the reaction and the timing. Distinguish true allergy (urticaria, angioedema, bronchospasm, anaphylaxis) from intolerance or side effect (nausea with codeine, gastric upset with NSAIDs). Specifically ask about penicillin, latex, chlorhexidine, iodine-containing antiseptics, adhesive dressings and previous reactions during anaesthesia.

**Social history** covers smoking, alcohol (quantity and withdrawal risk), recreational drugs, occupation, home support, the distance to the hospital and who will look after the patient on discharge. In our setting also ask who will pay for blood, drugs and consumables, because an operation that cannot be funded on the day is cancelled.`,
        },
      ],
    },
    {
      title: `Functional Capacity and Physiological Reserve`,
      content: `The ability to increase oxygen delivery in response to stress is the best single clinical marker of whether a patient will tolerate a major operation. Surgery increases oxygen consumption, and a patient who cannot meet that demand develops myocardial ischaemia, organ dysfunction and complications.

Functional capacity is expressed in **metabolic equivalents (METs)**. One MET is the oxygen consumption of a resting adult, about 3.5 mL/kg/min. The traditional threshold is 4 METs: a patient who can perform activities requiring 4 METs or more without symptoms is generally at lower perioperative cardiac risk.

| Activity | Approximate METs |
|---|---|
| Eating, dressing, using the toilet | 1–2 |
| Walking indoors around the house | 1–2 |
| Walking on level ground at a normal pace | 2–3 |
| Light housework such as washing dishes | 2–3 |
| Climbing one to two flights of stairs without stopping | about 4 |
| Walking up a hill or walking briskly | 4–5 |
| Heavy housework such as scrubbing floors, carrying loads | 4–6 |
| Farming with a hoe, carrying water from a stream | 5–7 |
| Football, swimming, running | over 7 |

Use examples that fit the patient's life. "Can you climb the stairs to the third floor of this hospital without stopping?" or "Can you carry a bucket of water up a slope?" is more meaningful than asking about tennis or golf.`,
      subsections: [
        {
          title: `Limits of the subjective assessment`,
          content: `Doctors' subjective estimates of functional capacity are imperfect. The Measurement of Exercise Tolerance before Surgery (METS) study, a multicentre cohort published in the Lancet in 2018, compared subjective assessment, the Duke Activity Status Index (DASI), cardiopulmonary exercise testing and the natriuretic peptide NT-proBNP in patients having major non-cardiac surgery. Subjective assessment was poor at identifying patients with low exercise capacity, while the DASI questionnaire predicted postoperative cardiac complications.

The practical consequence is to ask specific, quantifiable questions and to document the answer in words: "Walks 1 km to the market and climbs two flights of stairs without stopping" is useful; "exercise tolerance good" is not. Recent guidelines (for example the 2022 European Society of Cardiology guideline) accept a structured questionnaire such as the DASI, or the ability to climb two flights of stairs, as evidence of adequate functional capacity.

Functional capacity may be impossible to assess in patients limited by arthritis, amputation, stroke, chronic wounds or burns. These patients are not "fit"; their capacity is simply unknown, and they should be considered as if their capacity is poor when cardiac risk factors are present.`,
        },
        {
          title: `Objective measures of reserve`,
          content: `Where available, objective testing refines risk:
- **Cardiopulmonary exercise testing (CPET)** measures peak oxygen uptake and the anaerobic threshold. It is used in some centres before major abdominal and thoracic surgery but is rarely available in Nigeria.
- **Six-minute walk test**: the distance walked in six minutes on a flat corridor; simple and cheap, and can be done on any ward.
- **Stair climbing test**: practical for thoracic surgery candidates.
- **Natriuretic peptides (BNP or NT-proBNP)**: elevated levels predict cardiac complications and are recommended for risk refinement in higher-risk patients by Canadian and European guidelines, where available.

Low reserve does not automatically mean "do not operate". It means discussing risk honestly, optimising, planning a higher level of postoperative care and sometimes choosing a smaller operation or a regional anaesthetic technique.`,
        },
      ],
    },
    {
      title: `The Preoperative Examination`,
      content: `The examination is focused but complete. Begin with general observations, then the airway, the cardiovascular and respiratory systems, the abdomen, a brief neurological examination and the operative site.

**General**: weight and height (calculate body mass index and record the weight in kilograms on the chart, because drug doses depend on it), pallor, jaundice, cyanosis, clubbing, dehydration, oedema, nutritional status, mobility, frailty and cognition. Record a full set of vital signs: pulse, blood pressure (repeated if raised, with the correct cuff size), respiratory rate, oxygen saturation on air, temperature and, in diabetics, capillary glucose.

**Cardiovascular**: pulse rate and rhythm (atrial fibrillation), blood pressure, jugular venous pressure, apex position, heart sounds and murmurs (particularly the ejection systolic murmur of aortic stenosis radiating to the carotids, and the murmurs of rheumatic mitral disease), basal crackles and peripheral oedema. Examine peripheral pulses before vascular and lower limb surgery.

**Respiratory**: respiratory rate, chest shape, use of accessory muscles, percussion, breath sounds, wheeze and crackles. A patient with an active chest infection should not have elective surgery.

**Abdomen**: hepatomegaly, splenomegaly (sickle cell disease in children, chronic malaria, portal hypertension), ascites, distension and hernias.

**Neurological**: level of consciousness, pre-existing focal deficits (document them, so that they are not later blamed on the anaesthetic or a nerve block), cognitive state.

**Operative site and access**: skin condition, infection, previous scars, and the suitability of veins for cannulation. In reconstructive surgery examine donor sites, recipient vessels and the sensation and movement of the limb to be operated on.`,
      subsections: [
        {
          title: `Recognising frailty`,
          content: `Frailty is a state of reduced physiological reserve and increased vulnerability to stressors. It predicts complications, prolonged stay, loss of independence, discharge to care and death after surgery, independently of age.

The **Clinical Frailty Scale** (Rockwood) is a quick nine-point judgement based on function in the two weeks before illness:

| Score | Description |
|---|---|
| 1 | Very fit: robust, active, exercises regularly |
| 2 | Fit: no active disease, less fit than category 1 |
| 3 | Managing well: medical problems well controlled, not regularly active |
| 4 | Living with very mild frailty: not dependent but symptoms limit activities |
| 5 | Living with mild frailty: needs help with higher-order activities such as finances, transport, heavy housework |
| 6 | Living with moderate frailty: needs help with all outside activities and with bathing |
| 7 | Living with severe frailty: dependent for personal care, but stable |
| 8 | Living with very severe frailty: completely dependent, approaching end of life |
| 9 | Terminally ill: life expectancy under six months, not otherwise frail |

A score of 5 or more identifies frailty. In frail patients involve seniors early, consider less invasive options, screen for cognitive impairment and delirium risk, review medicines, and discuss goals of care with the patient and family before consent.`,
        },
        {
          title: `Nutritional assessment`,
          content: `Malnutrition impairs wound healing, immunity and muscle strength, and is common in our surgical patients, particularly those with cancer of the head and neck or gastrointestinal tract, chronic wounds, burns and tuberculosis. Screen every patient with a simple tool such as the Malnutrition Universal Screening Tool (MUST), which combines body mass index, unplanned weight loss over three to six months and the effect of acute illness on intake.

Clinical signs include temporal and limb muscle wasting, loose clothing, oedema and skin and hair changes. Serum albumin falls with inflammation as well as malnutrition, so it is a marker of illness severity more than of nutritional state, but a low albumin still predicts complications.

Severely malnourished patients for major elective surgery benefit from 7–14 days of nutritional support before surgery, preferably by the enteral route. Refer to the dietitian early and watch for refeeding syndrome (falling phosphate, potassium and magnesium) when feeding starts.`,
        },
      ],
    },
    {
      title: `Airway Assessment`,
      content: `Failure to oxygenate a patient after induction of anaesthesia is one of the most rapidly fatal events in medicine. While the anaesthetist owns the airway plan, the house officer is often the first to see the patient and must recognise and report features that predict a difficult airway, so that the right equipment and personnel are ready.

No single test predicts difficulty reliably; individual bedside tests have modest sensitivity. Combining several tests and the history improves prediction. Record each component rather than writing "airway normal".`,
      subsections: [
        {
          title: `Mallampati classification`,
          content: `With the patient sitting upright, head neutral, mouth opened as wide as possible and tongue protruded maximally without phonation, the visible pharyngeal structures are graded. The original three classes were described by Mallampati in 1985 and modified to four classes by Samsoon and Young in 1987.

| Class | Structures visible |
|---|---|
| I | Soft palate, fauces, uvula and tonsillar pillars |
| II | Soft palate, fauces and uvula |
| III | Soft palate and base of the uvula only |
| IV | Hard palate only; soft palate not visible |

Classes III and IV are associated with more difficult laryngoscopy. The Mallampati class is not the same as the Cormack and Lehane grade, which describes the view at laryngoscopy and can only be recorded by the anaesthetist during intubation.`,
        },
        {
          title: `Other bedside predictors`,
          content: `Assess and record:
- **Mouth opening (inter-incisor distance)**: less than about 3 cm, or fewer than three of the patient's finger breadths, predicts difficulty
- **Thyromental distance**: from the thyroid notch to the tip of the chin with the neck extended; less than about 6 cm suggests a small mandibular space
- **Neck movement**: limited flexion and extension (ankylosing spondylitis, rheumatoid arthritis, previous cervical fusion, burn contractures, cervical collar)
- **Jaw protrusion (upper lip bite test)**: inability to bring the lower incisors in front of the upper incisors
- **Dentition**: prominent upper incisors, loose teeth, edentulous jaws (easy to intubate but harder to ventilate by mask)
- **Neck circumference and body habitus**: obesity, short thick neck, beard
- **Pathology**: goitre, neck masses, abscesses (Ludwig's angina, deep neck space infection), facial trauma, oral tumours, previous neck surgery or radiotherapy

The mnemonic **LEMON** (Look externally, Evaluate 3–3–2 rule, Mallampati, Obstruction or obesity, Neck mobility) is widely taught for the emergency setting.`,
        },
        {
          title: `Difficult airways in plastic surgery practice`,
          content: `Reconstructive surgery brings a disproportionate number of difficult airways:
- **Post-burn neck contracture** fixes the neck in flexion and may tether the chin to the chest; the anaesthetist may plan awake fibreoptic intubation or release of the contracture under local anaesthesia or ketamine before intubation
- **Microstomia** after facial burns or noma limits mouth opening severely
- **Noma (cancrum oris) sequelae** often include trismus from fibrous or bony ankylosis of the jaw
- **Cleft lip and palate** with associated syndromes (for example Pierre Robin sequence with micrognathia and glossoptosis)
- **Large head and neck tumours, keloids and vascular malformations** that distort anatomy or bleed
- **Maxillofacial trauma**, where blood, oedema and unstable fragments threaten the airway

Document these findings prominently, inform the anaesthetist the day before, and never let such a patient arrive in theatre as a surprise.`,
        },
      ],
    },
    {
      title: `Global Risk Stratification: ASA, Grade and Urgency`,
      content: `Risk depends on three things: the patient, the operation and its urgency. Three simple classifications express these and are used together on almost every operating list.`,
      subsections: [
        {
          title: `ASA physical status classification`,
          content: `The American Society of Anesthesiologists (ASA) physical status classification, introduced in 1941 and last revised with examples in 2020, describes the patient's overall preoperative health. It is not a risk score for the operation, but higher classes correlate with higher morbidity and mortality.

| Class | Definition | Adult examples (ASA 2020) |
|---|---|---|
| ASA I | A normal healthy patient | Healthy, non-smoking, minimal alcohol use |
| ASA II | Mild systemic disease without substantive functional limitation | Current smoker, social drinker, pregnancy, obesity with BMI 30–40, well-controlled diabetes or hypertension, mild lung disease |
| ASA III | Severe systemic disease with substantive functional limitation | Poorly controlled diabetes or hypertension, COPD, BMI 40 or above, active hepatitis, alcohol dependence, pacemaker, moderately reduced ejection fraction, end-stage renal disease on regular dialysis, myocardial infarction, stroke or coronary stent more than three months ago |
| ASA IV | Severe systemic disease that is a constant threat to life | Myocardial infarction, stroke or coronary stent within three months, ongoing cardiac ischaemia, severe valve dysfunction, severely reduced ejection fraction, sepsis, DIC, end-stage renal disease not on regular dialysis |
| ASA V | Moribund patient not expected to survive without the operation | Ruptured abdominal aortic aneurysm, massive trauma, intracranial bleed with mass effect, ischaemic bowel with multiorgan dysfunction |
| ASA VI | Declared brain-dead patient whose organs are being removed for donation | Not applicable to living patients |

The suffix **E** denotes an emergency operation, where delay would significantly increase the threat to life or limb, for example "ASA III E".

ASA classification is quick and universal but has well-known limitations: different observers often assign different classes to the same patient (inter-observer variability), and it ignores the type of surgery. Always use it with the grade and urgency of surgery.`,
        },
        {
          title: `Grade of surgery`,
          content: `The UK NICE guideline on routine preoperative tests (NG45) grades surgery by its physiological impact:

| Grade | Examples |
|---|---|
| Minor | Excision of a skin lesion, drainage of a breast abscess |
| Intermediate | Primary repair of an inguinal hernia, excision of varicose veins, tonsillectomy, knee arthroscopy |
| Major or complex | Total abdominal hysterectomy, thyroidectomy, joint replacement, colonic resection, radical neck dissection, lung surgery |

Cardiac guidelines use a related grouping by estimated 30-day risk of cardiovascular death or myocardial infarction: low risk (under 1%, such as superficial, breast, dental, eye, minor plastic surgery), intermediate risk (1–5%, such as intraperitoneal, head and neck, orthopaedic hip and spine surgery) and high risk (over 5%, such as aortic and major vascular surgery, oesophagectomy, pancreaticoduodenectomy, liver resection and repair of perforated bowel). In plastic surgery, extensive burn excision, free flap reconstruction after head and neck cancer, and long multi-site procedures behave as major surgery because of blood loss, fluid shifts, hypothermia and duration.`,
        },
        {
          title: `Urgency: the NCEPOD classification`,
          content: `The National Confidential Enquiry into Patient Outcome and Death (NCEPOD) classification defines urgency and therefore how much time is available for assessment and optimisation:

| Category | Description | Target timing | Examples |
|---|---|---|---|
| Immediate | Life-, limb- or organ-saving intervention; resuscitation simultaneous with surgery | Within minutes | Ruptured aneurysm, uncontrolled haemorrhage, compartment syndrome |
| Urgent | Acute onset or deterioration threatening life, limb or organ | Within hours | Perforated viscus, necrotising fasciitis, open fracture debridement |
| Expedited | Stable patient needing early intervention, not an immediate threat | Within days | Tendon repair, closed fracture fixation, cancer surgery awaiting a slot |
| Elective | Planned surgery booked in advance of admission | Planned | Hernia repair, scar revision, breast reduction |

Emergency surgery carries a much higher risk than the same operation done electively, partly because there is less time to optimise. The more urgent the operation, the more the assessment shifts from "Should we optimise first?" to "What must we correct during resuscitation?"`,
        },
      ],
    },
    {
      title: `Cardiac Risk Assessment`,
      content: `Major adverse cardiac events (myocardial infarction, cardiac arrest, heart failure, arrhythmia and cardiac death) are a leading cause of death after non-cardiac surgery. Many perioperative myocardial infarctions are silent, presenting only as a troponin rise, because patients are sedated or on analgesia. Preoperative cardiac assessment aims to identify patients at elevated risk, identify active cardiac conditions that require postponement of elective surgery, and decide whether further testing would change management.`,
      subsections: [
        {
          title: `The Revised Cardiac Risk Index`,
          content: `The Revised Cardiac Risk Index (RCRI), derived and validated by Lee and colleagues in 1999, assigns one point for each of six independent predictors:

| Predictor | Definition |
|---|---|
| High-risk surgery | Intraperitoneal, intrathoracic or suprainguinal vascular surgery |
| Ischaemic heart disease | History of MI, positive exercise test, current angina, nitrate use or pathological Q waves |
| Congestive heart failure | History of heart failure, pulmonary oedema, paroxysmal nocturnal dyspnoea, S3 or bilateral crackles |
| Cerebrovascular disease | History of stroke or transient ischaemic attack |
| Diabetes on insulin | Preoperative treatment with insulin |
| Renal impairment | Preoperative creatinine above 177 µmol/L (2 mg/dL) |

In the original cohort the rate of major cardiac complications was about 0.4% with no predictors, 0.9% with one, 6.6% with two and 11% with three or more. Later validation studies found that the RCRI underestimates risk in some populations, and the 2017 Canadian Cardiovascular Society guideline quotes higher rates (roughly 4%, 6%, 10% and 15% for scores of 0, 1, 2 and three or more) of a broader cardiac outcome. The exact figures matter less than the principle: risk rises steeply with each additional predictor, and a patient with two or more points deserves careful assessment and senior input.

Online calculators such as the American College of Surgeons NSQIP surgical risk calculator give individualised estimates but were developed in high-income settings.`,
        },
        {
          title: `Active cardiac conditions: postpone elective surgery`,
          content: `Some conditions require evaluation and treatment before any elective non-cardiac surgery:
- **Acute coronary syndrome**: unstable or crescendo angina, or myocardial infarction within the last 60 days (most guidelines advise waiting at least two months after an infarction before elective surgery)
- **Decompensated heart failure**: new or worsening breathlessness, orthopnoea, raised JVP, crackles, oedema
- **Significant arrhythmia**: new atrial fibrillation with a fast ventricular rate, high-grade atrioventricular block, symptomatic bradycardia, ventricular tachycardia
- **Severe valvular disease**: particularly symptomatic severe aortic stenosis (exertional syncope, angina or breathlessness with an ejection systolic murmur), and symptomatic mitral stenosis

For urgent and emergency surgery these conditions cannot always be fixed first, but they change the anaesthetic, the monitoring and the postoperative destination, and the patient must know the risk.`,
        },
        {
          title: `A stepwise approach for the house officer`,
          content: `The American (ACC/AHA) and European (ESC) guidelines differ in detail but share a logic that you can apply on the ward:
1. Decide how urgent the operation is; emergency surgery proceeds with risk-guided monitoring
2. Look for an active cardiac condition; if present, postpone elective surgery and refer
3. Estimate the surgical risk (low, intermediate or high)
4. Estimate the patient's risk using the RCRI or a calculator
5. If the combined risk is low, proceed without further cardiac testing
6. If the risk is elevated, assess functional capacity; a patient who can manage 4 METs or more (or has a good DASI score) can usually proceed
7. If capacity is poor or unknown, discuss with seniors whether further testing (echocardiography, stress testing, natriuretic peptides) would change management; test only if it would
8. Continue chronic cardiac medicines, plan postoperative monitoring and consider postoperative troponin surveillance in high-risk patients where available

The central principle is that a test is useful only if its result will change what you do. Routine coronary angiography or revascularisation before non-cardiac surgery does not improve outcomes in stable patients.

**Do not start a beta-blocker on the day of surgery.** In the POISE trial (Lancet 2008), high-dose extended-release metoprolol started a few hours before non-cardiac surgery reduced myocardial infarction but increased stroke and overall mortality, largely through hypotension and bradycardia. Patients already taking a beta-blocker continue it; starting one is a decision for the physician or cardiologist, made well before surgery if at all.`,
        },
        {
          title: `Hypertension, ECG and echocardiography`,
          content: `**Hypertension** is the commonest cardiovascular finding at pre-assessment in Nigeria. The joint UK guideline of the Association of Anaesthetists and the British Hypertension Society (2016) advises that elective surgery may proceed if primary care blood pressure in the previous 12 months was below 160/100 mmHg, or, without such records, if blood pressure measured at the pre-assessment clinic is below 180/110 mmHg. Patients at or above 180/110 mmHg should have elective surgery deferred and their hypertension treated, because severe hypertension is associated with perioperative instability and end-organ events. Do not lower a markedly raised blood pressure rapidly on the morning of surgery with sublingual nifedipine; precipitous falls cause stroke and myocardial ischaemia.

A **resting 12-lead ECG** is indicated in patients with known cardiovascular, renal or diabetic disease having intermediate or major surgery, and is reasonable in older patients before major surgery. Look for rhythm, rate, Q waves, left ventricular hypertrophy, ST and T changes, bundle branch block, prolonged QT and heart block. Keep a copy as a baseline.

**Echocardiography** is indicated for an unexplained murmur with cardiac symptoms, suspected or known heart failure with a change in symptoms, or suspected significant valve disease. It is not a routine test.`,
        },
        {
          title: `Coronary stents and elective surgery`,
          content: `Patients with coronary stents take dual antiplatelet therapy (aspirin plus a P2Y12 inhibitor such as clopidogrel). Stopping the P2Y12 inhibitor too early risks catastrophic stent thrombosis, while continuing it increases bleeding.

Current guidance from the ACC/AHA and the ESC is broadly that elective non-cardiac surgery should be delayed for at least 30 days after a bare-metal stent, and ideally six months after a drug-eluting stent for stable disease (longer, often 12 months, after an acute coronary syndrome); timings differ slightly between guidelines and stent types. Aspirin is usually continued throughout unless the bleeding risk is prohibitive. Never stop antiplatelet drugs in a patient with a stent without discussing with the cardiologist who placed it.`,
        },
      ],
    },
    {
      title: `Organ-Specific and Systemic Risks`,
      content: `Beyond the heart, several conditions consistently predict complications. Each should be sought in the history and examination and acted upon before elective surgery when possible.`,
      subsections: [
        {
          title: `Pulmonary risk`,
          content: `Postoperative pulmonary complications (atelectasis, pneumonia, respiratory failure, bronchospasm) are at least as common as cardiac complications after major abdominal and thoracic surgery. Risk factors include:
- Patient factors: age over 60 years, COPD, current smoking, heart failure, functional dependence, obstructive sleep apnoea, low albumin, recent respiratory infection, low preoperative oxygen saturation
- Surgical factors: upper abdominal and thoracic incisions, duration over two hours, emergency surgery, general anaesthesia, residual neuromuscular blockade

Optimise by treating active infection, maximising bronchodilator therapy in asthma and COPD (a short course of oral prednisolone may be advised by the physician for poorly controlled asthma), stopping smoking, teaching deep breathing and incentive spirometry before surgery, and planning good analgesia, including regional techniques. Routine chest radiography is not indicated; request it for new or worsening respiratory signs, suspected tuberculosis, or significant cardiorespiratory disease without a recent film.`,
        },
        {
          title: `Renal and hepatic disease`,
          content: `**Chronic kidney disease** increases the risk of acute kidney injury, fluid overload, hyperkalaemia, bleeding (uraemic platelet dysfunction) and drug toxicity. Measure creatinine and estimate glomerular filtration rate before intermediate and major surgery in at-risk patients. Avoid nephrotoxins (NSAIDs, aminoglycosides, iodinated contrast where possible), adjust drug doses, protect the fistula arm, and arrange dialysis on the day before surgery for dialysis patients so that potassium and fluid balance are optimal. Check potassium on the morning of surgery in dialysis patients.

**Liver disease** affects coagulation, drug metabolism, glucose control, wound healing and encephalopathy risk. The Child–Pugh score (bilirubin, albumin, INR, ascites, encephalopathy) stratifies cirrhotic patients; class C cirrhosis carries very high operative mortality and elective surgery is generally avoided. The MELD score (bilirubin, INR, creatinine) is an alternative. Correct coagulopathy only when needed for bleeding or procedures, and treat ascites and encephalopathy before elective surgery.`,
        },
        {
          title: `Diabetes`,
          content: `Diabetic patients have higher rates of infection, wound breakdown, cardiovascular events, acute kidney injury and longer hospital stays. UK joint guidance (Joint British Diabetes Societies and the Centre for Perioperative Care) recommends checking HbA1c within three months of elective surgery and optimising control when HbA1c is above 69 mmol/mol (8.5%), if surgery can safely be delayed. Very high glucose on the day of surgery, or ketosis, should lead to postponement of elective surgery and treatment.

Practical points:
- Put diabetic patients first on the morning list to shorten fasting
- Check capillary glucose on admission, before transfer to theatre and regularly after surgery
- Use a variable-rate intravenous insulin infusion for patients missing more than one meal, poorly controlled patients, and all type 1 diabetics having anything other than a short procedure, according to the local protocol
- Never omit all insulin in a type 1 diabetic; basal insulin must continue to prevent ketoacidosis
- Look for autonomic neuropathy, silent ischaemia and nephropathy`,
        },
        {
          title: `Thyroid disease`,
          content: `Thyroid disorders are common in Nigerian surgical practice, and an enlarged goitre is frequently seen in the same clinics as plastic and head and neck patients.

**Hyperthyroidism** must be controlled before elective surgery. An uncontrolled patient risks thyroid storm (hyperpyrexia, tachyarrhythmia, heart failure, agitation) under the stress of anaesthesia and surgery. Elective patients should be clinically and biochemically euthyroid on antithyroid drugs (carbimazole or propylthiouracil), with a beta-blocker such as propranolol to control the heart rate; continue both on the morning of surgery. A patient with a resting tachycardia, tremor and weight loss on the evening before an elective list needs senior review, not a theatre slot.

**Hypothyroidism** that is mild and treated poses little risk, and thyroxine is continued. Severe untreated hypothyroidism causes sensitivity to sedatives and opioids, hypothermia, hyponatraemia, hypoventilation and, rarely, myxoedema coma; elective surgery is deferred until it is treated, starting thyroxine cautiously in older patients and those with ischaemic heart disease.

**Goitre** raises airway questions: ask about stridor, positional breathlessness and dysphagia, look for retrosternal extension (inability to get below the lower pole, distended neck veins), and report a large or compressive goitre to the anaesthetist in advance. Thyroid function tests are needed in any patient with known thyroid disease or symptoms, not routinely.`,
        },
        {
          title: `Anaemia and transfusion planning`,
          content: `Preoperative anaemia is common, independently predicts complications and mortality, and increases transfusion, which carries its own risks and is difficult to obtain in many Nigerian hospitals. A 2017 international consensus statement recommended a haemoglobin threshold of 130 g/L for both men and women before major surgery, because women start with lower reserves and lose the same volume of blood.

Before elective major surgery with expected blood loss:
- Check full blood count early, weeks rather than days before surgery
- Investigate anaemia (ferritin, transferrin saturation, B12, folate, renal function; stool examination and endoscopy where indicated)
- Treat iron deficiency with oral iron if surgery is more than six weeks away, or intravenous iron if sooner or if oral iron fails
- Treat hookworm and malaria where relevant
- Postpone elective surgery for significant unexplained anaemia, which may itself reveal a gastrointestinal cancer

Plan blood according to the hospital's maximum surgical blood ordering schedule: group and save for operations that rarely need transfusion, and a cross-match of a defined number of units for those that often do. In many Nigerian hospitals families are asked to provide donors; start this process early, not on the evening before theatre.`,
        },
        {
          title: `Sickle cell disease`,
          content: `Nigeria carries the largest burden of sickle cell disease in the world, and a substantial proportion of adults carry the sickle trait. A preoperative haemoglobin genotype is therefore routinely requested in Nigerian surgical practice, unless already known and documented.

Patients with sickle cell disease (HbSS, HbSC and related genotypes) are at risk of vaso-occlusive crises, acute chest syndrome, stroke and death after surgery, provoked by hypoxia, dehydration, hypothermia, acidosis, infection and pain. Management principles:
- Involve the haematologist and anaesthetist early
- In the TAPS randomised trial (Howard and colleagues, Lancet 2013), patients with HbSS or HbSβ0 thalassaemia having low- or medium-risk surgery who received preoperative transfusion to about 100 g/L (simple top-up transfusion when baseline haemoglobin was below 90 g/L, partial exchange when it was higher) had significantly fewer complications, mostly acute chest syndrome, than those not transfused; exchange transfusion may be preferred for high-risk surgery or high baseline haemoglobin
- Admit early, keep the patient well hydrated with intravenous fluids during fasting, keep them warm and oxygenated, and use good multimodal analgesia
- Use tourniquets only after careful discussion, as practice varies
- Encourage incentive spirometry and early mobilisation after surgery

Sickle cell trait (HbAS) carries little perioperative risk under normal conditions, but avoid severe hypoxia, dehydration and acidosis.`,
        },
        {
          title: `Venous thromboembolism and bleeding risk`,
          content: `Every surgical patient needs a documented venous thromboembolism (VTE) risk assessment on admission. Risk factors include major surgery, especially pelvic and lower limb orthopaedic surgery, malignancy, previous VTE, obesity, immobility, pregnancy and the puerperium, oestrogen-containing contraceptives or hormone replacement, sepsis, heart failure, age over 60 years and inherited thrombophilia. Major burns and long reconstructive operations are high-risk. Tools such as the Caprini score or the UK Department of Health risk assessment are used.

Balance this against bleeding risk: active bleeding, thrombocytopenia, coagulopathy, uncontrolled hypertension, recent intracranial haemorrhage and operations where small bleeds are dangerous (neurosurgery, eye surgery, free flaps, facelifts). Prescribe mechanical prophylaxis (stockings, intermittent pneumatic compression, early mobilisation) and pharmacological prophylaxis (for example enoxaparin 40 mg subcutaneously once daily in adults with normal renal function, starting according to the surgical and anaesthetic plan, usually 6–12 hours after surgery) according to local protocol. Neuraxial anaesthesia requires defined intervals between low-molecular-weight heparin and needle insertion or catheter removal.`,
        },
      ],
    },
    {
      title: `Preoperative Investigations and Their Interpretation`,
      content: `Investigations should answer a question raised by the history, the examination or the operation. Routine "screening" of healthy patients rarely finds anything that changes management, generates false positives that delay surgery, costs patients money they often pay out of pocket, and wastes laboratory capacity. The UK NICE guideline NG45 (2016) provides a practical framework based on ASA class, comorbidity and grade of surgery. Its principles fit Nigerian practice, with a few additions for local disease patterns.`,
      subsections: [
        {
          title: `Which test for whom`,
          content: `The table summarises targeted testing in adults, combining NICE NG45 with common local practice:

| Test | Indicated when | Usually not needed |
|---|---|---|
| Full blood count | Major surgery; intermediate surgery in ASA III–IV; suspected anaemia, bleeding, sickle cell disease, malignancy, chronic disease | Fit young patients for minor surgery |
| Urea, electrolytes, creatinine | Major surgery; intermediate surgery with risk of acute kidney injury; renal disease, diabetes, heart failure; diuretics, ACE inhibitors, ARBs | ASA I patients for minor surgery |
| Coagulation (PT/INR, APTT) | Anticoagulants, liver disease, bleeding history, sepsis, massive transfusion | Routine screening without a clinical reason |
| Blood glucose and HbA1c | Known diabetes (HbA1c within three months); symptoms or signs of diabetes | Routine HbA1c in non-diabetics |
| Haemoglobin genotype | Unknown genotype in Nigerian patients for surgery under general or regional anaesthesia, per local policy | When already documented reliably |
| 12-lead ECG | Cardiovascular, renal or diabetic disease before intermediate or major surgery; older patients for major surgery; arrhythmia | Young healthy patients for minor surgery |
| Chest radiograph | New or changing respiratory signs, suspected tuberculosis or malignancy, significant cardiorespiratory disease without recent imaging | Routine screening |
| Echocardiography | Murmur with symptoms, suspected heart failure or significant valve disease | Routine screening |
| Pregnancy test | Women of childbearing potential, with consent, when pregnancy is possible | Women for whom pregnancy is clearly excluded |
| Urinalysis | Urological surgery, suspected urinary infection, diabetes | Routine screening |
| Group and save or cross-match | Operations with anticipated blood loss, per the blood ordering schedule | Minor surgery with negligible blood loss |

Testing for HIV, hepatitis B and hepatitis C is common practice in many Nigerian units. It requires the patient's informed consent and counselling, the result must be handled confidentially, and it must never replace standard precautions, which apply to every patient whatever their status.`,
        },
        {
          title: `Interpreting common abnormal results`,
          content: `Know what to do when a result comes back abnormal, and inform the registrar and anaesthetist:

| Result | Significance | Typical action |
|---|---|---|
| Haemoglobin below 100 g/L before major elective surgery | Reduced oxygen-carrying reserve, transfusion likely | Investigate cause, treat, consider postponing; arrange blood |
| Platelets below 50 × 10⁹/L | Bleeding risk for most surgery; neuraxial block usually needs a higher count (often about 75–80 × 10⁹/L) | Find cause, discuss platelet transfusion with haematology |
| INR above 1.5 | Bleeding risk; neuraxial block usually contraindicated | Look for warfarin or liver disease; vitamin K or reversal as advised |
| Potassium above 5.5 mmol/L | Arrhythmia risk, especially with suxamethonium | Repeat (exclude haemolysis), ECG, treat cause; defer elective surgery if above 6.0 |
| Potassium below 3.0 mmol/L | Arrhythmia, ileus, prolonged muscle weakness | Replace and recheck before elective surgery |
| Sodium below 130 mmol/L | Seizure and confusion risk; reflects underlying disease | Find cause; defer elective surgery if severe or symptomatic |
| Creatinine raised from baseline | Acute kidney injury | Assess volume status, stop nephrotoxins, defer elective surgery |
| Random glucose above 12 mmol/L in a diabetic | Poor control, infection risk | Check ketones, treat per protocol, discuss timing |
| New atrial fibrillation or ischaemic ECG changes | Possible active cardiac condition | Senior and physician review before elective surgery |

A single abnormal result in an otherwise stable patient should be repeated before it delays surgery, because haemolysed samples, wrong labels and transcription errors are common. Conversely, never ignore an abnormal result because the list is full.`,
        },
      ],
    },
    {
      title: `Perioperative Medicine Management`,
      content: `Medication errors around surgery are common: drugs that should continue are omitted because the patient is "nil by mouth", and drugs that should stop are given with the morning sip of water. The anaesthetist and the surgical team decide together, and local protocols take precedence, but the house officer writes the instructions and must understand the principles. "Nil by mouth" applies to food, not to essential tablets, which can usually be taken with a small sip of water.

The general approach is to continue drugs whose withdrawal is dangerous (beta-blockers, most cardiac drugs, antiepileptics, inhalers, thyroxine, antiretroviral therapy, steroids, Parkinson's drugs), and to stop or adjust drugs that increase bleeding, cause hypotension, cause hypoglycaemia or ketoacidosis, or interact with anaesthetic agents.

| Drug or class | Usual instruction | Reason |
|---|---|---|
| Beta-blockers | Continue, including on the morning of surgery | Withdrawal causes rebound tachycardia and ischaemia |
| Calcium channel blockers, nitrates | Continue | Withdrawal can worsen angina and hypertension |
| ACE inhibitors and ARBs | Commonly withheld for 24 hours before surgery; some guidelines allow continuation in heart failure or hypertension | Risk of refractory hypotension after induction |
| Diuretics | Usually omit on the morning of surgery | Hypovolaemia and electrolyte disturbance |
| Statins | Continue | Withdrawal may increase cardiac events |
| Inhalers and antiepileptics | Continue | Withdrawal risks bronchospasm or seizures |
| Thyroxine, antithyroid drugs | Continue | Long half-life; control of disease |
| Antiretroviral therapy | Continue; restart as soon as possible if interrupted | Interruption risks resistance |
| Oestrogen-containing contraceptives and HRT | Consider stopping four weeks before major surgery or surgery with prolonged immobilisation | VTE risk; arrange alternative contraception |
| Herbal and traditional remedies | Ask about all of them; many anaesthetists advise stopping about two weeks before elective surgery | Unpredictable effects on bleeding, blood pressure, sedation and drug metabolism |`,
      subsections: [
        {
          title: `Diabetic medicines`,
          content: `Instructions depend on the drug and on how many meals will be missed. Local protocols vary, so check yours. Broad principles from UK guidance:
- **Metformin**: practice varies; many protocols continue it when only one meal is missed and renal function is normal, while others omit it on the day of surgery; withhold if contrast is given or if acute kidney injury develops
- **Sulfonylureas** (gliclazide, glibenclamide): omit on the morning of surgery because of hypoglycaemia risk while fasting; glibenclamide is long-acting and particularly dangerous
- **SGLT2 inhibitors** (dapagliflozin, empagliflozin, canagliflozin): stop at least three days before surgery (four for ertugliflozin, per the US FDA) because of the risk of euglycaemic diabetic ketoacidosis, which presents with a normal or modestly raised glucose and can be missed; current UK guidance (Centre for Perioperative Care) asks for omission on the day before and the day of surgery, so check your local protocol, and restart only when the patient is eating and drinking normally
- **GLP-1 receptor agonists**: delay gastric emptying; follow current anaesthetic guidance, which has changed recently and differs between societies
- **Long-acting basal insulin**: continue, usually at a reduced dose (commonly about 80% of the usual dose) the evening before and on the day of surgery
- **Short-acting and premixed insulin**: adjust or omit according to meals missed; patients missing more than one meal usually need a variable-rate intravenous insulin infusion with glucose-containing fluid`,
        },
        {
          title: `Anticoagulants`,
          content: `Decisions balance the thrombotic risk of stopping against the bleeding risk of continuing, and should be agreed with seniors and, where relevant, the haematologist or cardiologist.

**Warfarin**: for most procedures with significant bleeding risk, stop five days before surgery and check the INR the day before; if it is still above about 1.5, a small dose of oral vitamin K (1–2 mg) is commonly given. Minor skin surgery and some dental procedures can often be done without stopping warfarin if the INR is in range.

**Bridging** with therapeutic low-molecular-weight heparin is reserved for patients at very high thrombotic risk, such as mechanical mitral valves, older mechanical valve types, recent VTE within three months, or recent stroke with atrial fibrillation. The BRIDGE trial (Douketis and colleagues, NEJM 2015) showed that in patients with atrial fibrillation, not bridging was non-inferior for arterial thromboembolism and caused less major bleeding than bridging.

**Direct oral anticoagulants** (apixaban, rivaroxaban, edoxaban, dabigatran) have short half-lives and usually need no bridging. In the PAUSE study (JAMA Internal Medicine 2019), apixaban, rivaroxaban and edoxaban were omitted for one day before low-bleed-risk and two days before high-bleed-risk procedures; dabigatran required longer interruption when creatinine clearance was reduced. Renal function therefore determines timing. Resumption after surgery depends on haemostasis, typically 24 hours after low-risk and 48–72 hours after high-risk procedures.`,
        },
        {
          title: `Antiplatelet drugs`,
          content: `**Aspirin** taken for secondary prevention (previous MI, stent, stroke, peripheral arterial disease) is usually continued, because the thrombotic risk of stopping exceeds the modest increase in bleeding for most operations. Exceptions where bleeding in a closed space is catastrophic (intracranial surgery, some spinal and posterior eye surgery, some urological procedures) are decided by the surgeon. Aspirin taken only for primary prevention can usually be stopped about seven days before surgery.

**P2Y12 inhibitors**: when stopping is appropriate, clopidogrel is commonly stopped five days before surgery, prasugrel seven days and ticagrelor three to five days, according to the guideline followed. In patients with recent stents, see the stent guidance above; never stop these drugs without cardiology advice.

**NSAIDs** have reversible antiplatelet effects and are usually stopped one to three days before surgery where bleeding is a concern, depending on half-life.

In plastic surgery, haematoma beneath a flap or under a facelift can destroy the result and threaten flap survival, so take a meticulous history of every drug and supplement that affects bleeding, including fish oil, ginkgo, garlic and ginseng preparations.`,
        },
        {
          title: `Corticosteroids and adrenal insufficiency`,
          content: `Patients on long-term glucocorticoids may have suppressed adrenal function and cannot mount a normal cortisol response to surgery, risking an adrenal crisis (hypotension resistant to fluids and vasopressors, hypoglycaemia, hyponatraemia). Continue the usual steroid dose, including on the morning of surgery.

The 2020 guideline from the Association of Anaesthetists, the Royal College of Physicians and the Society for Endocrinology recommends perioperative steroid cover for patients taking the equivalent of 5 mg or more of prednisolone daily for four weeks or longer (and for those with primary adrenal insufficiency). For major surgery a typical regimen is hydrocortisone 100 mg intravenously at induction followed by 200 mg over 24 hours (as an infusion or 50 mg intravenously or intramuscularly every six hours) until the patient can take oral medication, then double the usual oral dose for 48 hours or longer after major surgery before returning to the normal dose. Lower doses suffice for minor procedures. Follow the local protocol and record the plan clearly.`,
        },
      ],
    },
    {
      title: `Fasting, Preparation and Optimisation Before Theatre`,
      content: `Preoperative fasting reduces the risk of pulmonary aspiration of gastric contents, but excessive fasting causes thirst, hunger, dehydration, hypoglycaemia (especially in children and diabetics), headache and patient distress, without further benefit. Patients in Nigerian hospitals are still often told "nothing by mouth from midnight" even when the operation is in the afternoon. That instruction is outdated.

The American Society of Anesthesiologists practice guideline (2017) for healthy patients having elective procedures recommends minimum fasting periods:

| Ingested material | Minimum fasting period |
|---|---|
| Clear fluids (water, clear juice without pulp, black tea or coffee) | 2 hours |
| Breast milk | 4 hours |
| Infant formula | 6 hours |
| Non-human milk | 6 hours |
| Light meal (toast and clear fluid) | 6 hours |
| Fried or fatty foods, meat | 8 hours or more |

Some European and UK paediatric anaesthetic societies now allow clear fluids up to one hour before anaesthesia in children. Guidelines differ, so follow your department's policy, but encourage clear fluids until the permitted time rather than forbidding them from midnight. Patients at increased aspiration risk (bowel obstruction, pregnancy beyond the first trimester, gastroparesis, emergency trauma) are managed as having a full stomach regardless of fasting time.

Chewing gum and sweets are treated differently by different policies. Essential medicines are taken with a small sip of water.`,
      subsections: [
        {
          title: `Prehabilitation and lifestyle optimisation`,
          content: `For major elective surgery, the weeks before the operation are an opportunity:
- **Smoking cessation**: stopping at least four weeks before surgery reduces respiratory and wound complications, and longer abstinence gives greater benefit; nicotine causes vasoconstriction, and smoking is a major risk factor for flap necrosis, wound breakdown and poor healing in plastic and reconstructive surgery, so many plastic surgeons will not perform elective aesthetic flap surgery on active smokers
- **Alcohol**: heavy drinkers risk withdrawal, delirium, bleeding and infection; reduction before surgery helps, and a withdrawal plan (chlordiazepoxide regimen and thiamine) is needed for dependent patients admitted for surgery
- **Exercise**: walking programmes and simple strength exercises improve reserve in the weeks before major surgery
- **Nutrition**: correct malnutrition and anaemia as above
- **Weight**: weight loss is beneficial for elective procedures in morbidly obese patients but is rarely achievable in a short time
- **Psychological preparation**: explanation reduces anxiety and pain and improves cooperation with early mobilisation

Enhanced recovery after surgery (ERAS) programmes combine these elements with carbohydrate loading drinks, minimal fasting, goal-directed fluids, multimodal opioid-sparing analgesia and early feeding and mobilisation.`,
        },
        {
          title: `Consent, marking and the day of surgery`,
          content: `Consent must be obtained by someone capable of performing the procedure or specifically trained to take consent for it. It requires that the patient has capacity, is given information about the nature of the operation, its benefits, material risks (including those a reasonable patient would want to know and those this particular patient would consider significant), alternatives including no treatment, and acts voluntarily. In Nigeria, family members are often closely involved in decisions; respect this while remembering that the adult patient with capacity is the one who consents.

Before the patient leaves the ward confirm:
1. Identity band, allergy band and correct notes
2. Signed consent form and marked site where laterality or level applies
3. Fasting status and time of last food and fluid
4. Medicines given and withheld as instructed, including insulin and anticoagulants
5. Results of investigations filed and abnormal results acted on
6. Blood grouped and saved or cross-matched as required
7. Pregnancy status confirmed where relevant
8. Jewellery, dentures, prostheses and nail varnish addressed according to local policy
9. Thromboprophylaxis prescribed and stockings fitted if indicated

The WHO Surgical Safety Checklist then repeats the critical checks in theatre (sign in, time out and sign out). It was shown in a multinational study across eight cities, including sites in low- and middle-income countries, to be associated with reduced complications and deaths.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `The general principles apply to every patient, but several groups need adapted assessment.`,
      subsections: [
        {
          title: `Children`,
          content: `Children are not small adults. Key points in paediatric preoperative assessment:
- **Weight in kilograms** must be measured and written on every chart, because all drug and fluid doses depend on it
- **Birth history**: prematurity, neonatal ventilation and bronchopulmonary dysplasia; former preterm infants under about 60 weeks postmenstrual age are at risk of postoperative apnoea and need overnight apnoea monitoring
- **Recent upper respiratory tract infection** increases laryngospasm, bronchospasm and desaturation; postpone elective surgery if the child has fever, purulent nasal discharge, productive cough or chest signs, and discuss milder cases with the anaesthetist
- **Congenital anomalies**: syndromes associated with cleft lip and palate and other craniofacial anomalies may involve the heart and airway
- **Sickle cell disease and malaria**: check genotype and treat malaria before elective surgery
- **Nutrition and anaemia**: common in children presenting for surgery in our setting
- **Consent and assent**: parental consent with age-appropriate explanation to the child
- **Fasting**: keep it as short as permitted; young children become hypoglycaemic and dehydrated quickly

Cleft lip repair has traditionally followed the "rule of tens" (at least 10 weeks of age, 10 pounds in weight and haemoglobin of 10 g/dL), a useful reminder that the timing of elective paediatric surgery depends on weight gain and haemoglobin as well as age, although many units now use their own criteria.`,
        },
        {
          title: `Older and frail patients`,
          content: `Older patients have reduced reserve in every organ system, more comorbidities and more drugs, and are particularly vulnerable to postoperative delirium, falls, pressure injury, functional decline and loss of independence.

Assessment should include:
- Clinical Frailty Scale score
- Cognitive screening (for example the Abbreviated Mental Test or the Mini-Cog), to document baseline cognition and identify delirium risk
- Review of all medicines for polypharmacy, anticholinergic burden, sedatives and drugs that cause falls
- Hearing, vision, continence and mobility
- Nutritional screening
- Social circumstances and support at home
- Advance care planning and the patient's own goals, including which outcomes would be unacceptable to them

Delirium prevention starts before surgery: avoid unnecessary fasting and dehydration, keep glasses and hearing aids with the patient, minimise sedatives and anticholinergics, treat pain well, and involve family members, who are usually present at the bedside in Nigerian wards and are a valuable resource.`,
        },
        {
          title: `Pregnancy`,
          content: `Any woman of childbearing age may be pregnant, and the history alone is not always reliable. Ask about the last menstrual period and, with consent, perform a pregnancy test when pregnancy is possible, particularly before surgery that could harm a fetus.

Principles from the American College of Obstetricians and Gynecologists committee opinion on non-obstetric surgery in pregnancy:
- A pregnant woman should never be denied indicated surgery, regardless of trimester
- Elective surgery should be postponed until after delivery
- Non-urgent but necessary surgery is best done in the second trimester where possible
- No currently used anaesthetic agent has been shown to have teratogenic effects at standard concentrations and doses
- Involve the obstetric team, and arrange fetal heart monitoring appropriate to gestational age

Physiological changes matter: after about 20 weeks place the patient with left lateral tilt to avoid aortocaval compression, assume a full stomach and increased aspiration risk from the second trimester, expect a higher risk of difficult intubation, and remember that pregnancy is a hypercoagulable state.`,
        },
        {
          title: `Obesity and the emergency patient`,
          content: `**Obesity** increases difficult mask ventilation and intubation, obstructive sleep apnoea, hypertension, diabetes, VTE, wound infection and pressure injury. Record weight and BMI, screen with STOP-BANG, check that operating tables, beds, blood pressure cuffs and transfer equipment are suitable, and plan VTE prophylaxis with weight-adjusted doses according to local protocol.

**Emergency patients** need the same assessment compressed into the time available. A useful structure is AMPLE (Allergies, Medications, Past history, Last meal, Events), combined with rapid assessment of airway, breathing, circulation, disability and exposure. Resuscitation and assessment happen together: restore circulating volume, correct hypoxia, treat sepsis early with antibiotics, check glucose, potassium and lactate, send group and cross-match, catheterise to monitor urine output, and communicate the patient's risk to the anaesthetist and the consultant. Delay to theatre for the sake of perfect optimisation can itself be fatal when the source of sepsis or bleeding is surgical; the decision on timing belongs to the senior team.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the evidence on preoperative assessment comes from high-income countries with pre-assessment clinics, rapid laboratory results, on-demand echocardiography and plentiful blood. Practice in many Nigerian hospitals differs, and good assessment must adapt rather than be abandoned.

Common constraints and practical responses include:

| Constraint | Practical response |
|---|---|
| Laboratory results take a day or more | Send tests at the outpatient visit or on admission, not on the evening before surgery; record when results are expected |
| Patients pay for each test | Order only tests that change management; explain why each test is needed |
| Limited echocardiography and cardiology access | Rely on careful history, examination, ECG and functional capacity; refer early where the result would change management |
| Scarce blood | Correct anaemia before elective surgery, use the blood ordering schedule, start donor arrangements early, use tranexamic acid and meticulous haemostasis where appropriate |
| No formal pre-assessment clinic | Use the surgical outpatient clinic and a standard admission proforma that prompts every key question |
| Power cuts and limited monitoring | Plan the level of postoperative care realistically; patients at high risk may need transfer to a centre with an intensive care unit |
| Delays to theatre and long fasting | Coordinate with theatre so that patients are not fasted for a list that will not reach them; allow clear fluids until called |

The disciplined clinical method costs nothing: a complete history, a documented airway examination, a functional capacity estimate in words, an ASA class, a medication plan and a clear handover. These are the elements most often missing when things go wrong.`,
      subsections: [
        {
          title: `Documentation and handover`,
          content: `The preoperative assessment is only useful if others can read and act on it. A good preoperative note includes:
- The planned operation, side, urgency and consultant
- Relevant comorbidities with their current control
- Functional capacity in specific terms
- Airway findings
- ASA class, and RCRI and frailty scores where relevant
- Medications with explicit instructions for each (continue, omit, dose change, timing of last dose)
- Allergies with the nature of the reaction
- Results of investigations and any abnormal values with action taken
- Blood availability
- Fasting instructions
- Outstanding issues and who has been informed

Write legibly, date and time the entry and sign with your name and grade. If a problem has been discussed with a senior or the anaesthetist, record who said what and when.`,
        },
        {
          title: `When to escalate`,
          content: `Escalate to the registrar and the anaesthetist, before the day of surgery where possible, when you find:
1. An active cardiac condition, a new murmur with symptoms, or blood pressure at or above 180/110 mmHg
2. An anticipated difficult airway
3. Uncontrolled diabetes, ketosis or very high glucose
4. Significant anaemia, thrombocytopenia or coagulopathy
5. Abnormal potassium, sodium or creatinine
6. Anticoagulant or antiplatelet therapy, especially with a coronary stent
7. Long-term steroid use
8. Sickle cell disease
9. Pregnancy or possible pregnancy
10. Frailty, cognitive impairment or doubt about capacity to consent
11. A history of malignant hyperthermia or serious anaesthetic problems in the patient or family

Escalation is not a sign of weakness. Raising a concern the evening before is far better than cancellation in the anaesthetic room or a complication on the table.`,
        },
      ],
    },
    {
      title: `Putting It Together: Worked Clinical Approach`,
      content: `Consider a 58-year-old woman booked for elective excision of a large recurrent keloid of the chest with skin grafting under general anaesthesia. She has hypertension treated with lisinopril and amlodipine, type 2 diabetes on metformin and glibenclamide, and she walks to her shop each day but stops halfway up the stairs to the clinic because of breathlessness. Her blood pressure is 168/96 mmHg, pulse is regular at 84 per minute, and she has bilateral ankle oedema. She uses a skin-lightening cream bought at the market.

A structured approach runs as follows:
1. **Urgency and surgical risk**: elective, low- to intermediate-risk surgery; there is time to optimise
2. **Active cardiac conditions**: breathlessness on one flight of stairs with ankle oedema raises the possibility of heart failure; examine for raised JVP and crackles and request an ECG and, if heart failure is suspected, echocardiography
3. **Functional capacity**: probably under 4 METs; document what she can and cannot do
4. **Blood pressure**: below 180/110 mmHg, so the reading alone does not mandate postponement, but her overall control should be reviewed
5. **Diabetes**: check HbA1c and glucose; omit glibenclamide on the day of surgery; follow local policy for metformin; place her first on the list
6. **ACE inhibitor**: withhold lisinopril for 24 hours before surgery as per local practice; continue amlodipine
7. **Steroid exposure**: ask about the strength and quantity of the cream; potent topical steroids over large areas for months can suppress the adrenal axis; discuss with the anaesthetist
8. **Investigations**: full blood count, urea, electrolytes and creatinine, glucose and HbA1c, ECG; others guided by findings
9. **ASA class**: at least ASA III because of functional limitation and possible heart failure
10. **Plan and escalation**: present to the registrar and anaesthetist with a clear question: "Does she have heart failure, and should surgery be deferred until it is assessed and treated?"

This method, applied consistently, turns a list of facts into a plan that keeps the patient safe.`,
    },
  ],

  keyPoints: [
    `Preoperative assessment aims to identify and quantify risk, optimise modifiable conditions, plan perioperative care and support informed consent; it is a clinical consultation, not a form-filling exercise`,
    `African surgical patients have about twice the global average postoperative mortality despite lower baseline risk, and most deaths follow complications, so recognising risk and planning monitoring matters`,
    `Functional capacity is a key predictor; document it in specific, quantifiable terms, and treat unknown capacity as poor when cardiac risk factors are present`,
    `Airway assessment combines Mallampati class, mouth opening, thyromental distance, neck movement, dentition and pathology; burn contractures, microstomia and head and neck tumours are common causes of difficult airways in plastic surgery`,
    `ASA class describes the patient, NICE grade describes the operation and NCEPOD category describes the urgency; use all three together`,
    `The RCRI scores six predictors (high-risk surgery, ischaemic heart disease, heart failure, cerebrovascular disease, insulin-treated diabetes, creatinine above 177 µmol/L); risk rises with each point`,
    `Acute coronary syndrome, decompensated heart failure, significant arrhythmia and symptomatic severe valve disease require postponement of elective surgery`,
    `Investigations should be targeted by comorbidity and grade of surgery; a test is useful only if its result would change management`,
    `Continue beta-blockers, statins, inhalers, antiepileptics, steroids and antiretrovirals; ACE inhibitors and ARBs are commonly withheld for 24 hours; stop SGLT2 inhibitors at least three days before surgery`,
    `Warfarin is usually stopped five days before surgery; bridging is reserved for very high thrombotic risk; DOAC interruption depends on the drug, the bleeding risk and renal function`,
    `Patients on 5 mg or more of prednisolone (or equivalent) for four weeks or longer need perioperative steroid cover`,
    `Modern fasting guidance allows clear fluids until 2 hours before elective anaesthesia; "nil by mouth from midnight" is outdated and harmful`,
    `In Nigeria, haemoglobin genotype, anaemia, sickle cell disease and herbal or skin-lightening products deserve specific attention`,
  ],

  examTips: [
    `Be able to list the ASA classes with an example of each, including the 2020 examples (pregnancy and well-controlled diabetes are ASA II; MI or stroke within three months is ASA IV) and the meaning of the E suffix`,
    `Learn the six RCRI components exactly, including the creatinine threshold of 177 µmol/L (2 mg/dL) and the definition of high-risk surgery`,
    `Questions often present a patient with an active cardiac condition hidden in the stem (exertional syncope with an ejection systolic murmur, recent MI, new fast AF); the correct answer is to postpone elective surgery and investigate`,
    `Know the ASA fasting times (2, 4, 6 and 8 hours for clear fluids, breast milk, formula or light meal, and fatty meals) and which patients must be treated as having a full stomach regardless`,
    `Expect drug-management questions: which drug to continue (beta-blocker, steroid, inhaler) versus which to stop (SGLT2 inhibitor, clopidogrel, warfarin, sulfonylurea on the day), and when bridging is required`,
    `Distinguish Mallampati class (seen at the bedside before anaesthesia) from Cormack and Lehane grade (seen at laryngoscopy)`,
    `For sickle cell disease, remember the TAPS trial: preoperative transfusion to about 100 g/L reduced complications in HbSS patients having low- and medium-risk surgery`,
  ],

  clinicalPearls: [
    `Write functional capacity in words the next doctor can verify: "climbs two flights of stairs without stopping" tells more than "exercise tolerance good"`,
    `Ask every patient directly about herbal remedies, traditional medicines and skin-lightening creams; patients rarely volunteer them, and some affect bleeding or suppress the adrenal axis`,
    `A patient whose functional capacity cannot be assessed because of arthritis, burns or amputation is not "fit"; treat their capacity as unknown`,
    `Send preoperative tests when the decision to operate is made, not the evening before the list; in a hospital where results take a day, late requests cause cancellations`,
    `"Nil by mouth" means no food, not no tablets: specify which drugs are to be taken with a sip of water on the morning of surgery`,
    `Repeat a single unexpected abnormal result before cancelling surgery, because haemolysis, mislabelling and transcription errors are common; but never ignore a confirmed abnormality to save the list`,
    `Tell the anaesthetist about a difficult airway the day before; a burn neck contracture discovered in the anaesthetic room is an emergency that should have been planned`,
    `Euglycaemic ketoacidosis in a patient on an SGLT2 inhibitor presents with a near-normal glucose; check ketones in any unwell patient on these drugs`,
  ],

  commonMistakes: [
    `Ordering the same battery of tests for every patient regardless of age, comorbidity or operation, and then delaying surgery to chase irrelevant abnormal results`,
    `Writing "exercise tolerance good" or "airway normal" without recording the actual findings`,
    `Instructing patients to fast from midnight for an afternoon list, causing dehydration, hypoglycaemia and distress`,
    `Omitting essential drugs such as beta-blockers, steroids, antiepileptics or antiretrovirals because the patient is "nil by mouth"`,
    `Failing to stop clopidogrel, warfarin, a DOAC or an SGLT2 inhibitor in time, or stopping antiplatelet therapy in a patient with a recent coronary stent without cardiology advice`,
    `Forgetting steroid cover in a patient on long-term prednisolone, leading to unexplained refractory hypotension`,
    `Not asking about previous anaesthetic problems or family history of malignant hyperthermia`,
    `Rapidly lowering a raised blood pressure on the morning of surgery with sublingual nifedipine instead of reviewing control and discussing with the anaesthetist`,
    `Recording "allergy to penicillin" without the nature of the reaction, so that a patient with mild nausea is denied first-line prophylaxis, or a patient with anaphylaxis is not protected`,
  ],

  references: [
    `National Institute for Health and Care Excellence. Routine preoperative tests for elective surgery (NG45). London: NICE; 2016.`,
    `American Society of Anesthesiologists. ASA Physical Status Classification System. Last amended 2020.`,
    `Lee TH, Marcantonio ER, Mangione CM, et al. Derivation and prospective validation of a simple index for prediction of cardiac risk of major noncardiac surgery. Circulation 1999;100:1043–1049.`,
    `Fleisher LA, Fleischmann KE, Auerbach AD, et al. 2014 ACC/AHA guideline on perioperative cardiovascular evaluation and management of patients undergoing noncardiac surgery. Circulation 2014;130:e278–e333.`,
    `Halvorsen S, Mehilli J, Cassese S, et al. 2022 ESC Guidelines on cardiovascular assessment and management of patients undergoing non-cardiac surgery. Eur Heart J 2022;43:3826–3924.`,
    `Duceppe E, Parlow J, MacDonald P, et al. Canadian Cardiovascular Society guidelines on perioperative cardiac risk assessment and management for patients who undergo noncardiac surgery. Can J Cardiol 2017;33:17–32.`,
    `Biccard BM, Madiba TE, Kluyts HL, et al. Perioperative patient outcomes in the African Surgical Outcomes Study: a 7-day prospective observational cohort study. Lancet 2018;391:1589–1598.`,
    `Wijeysundera DN, Pearse RM, Shulman MA, et al. Assessment of functional capacity before major non-cardiac surgery: an international, prospective cohort study (METS). Lancet 2018;391:2631–2640.`,
    `American Society of Anesthesiologists. Practice guidelines for preoperative fasting and the use of pharmacologic agents to reduce the risk of pulmonary aspiration. Anesthesiology 2017;126:376–393.`,
    `Hartle A, McCormack T, Carlisle J, et al. The measurement of adult blood pressure and management of hypertension before elective surgery: joint guidelines from the Association of Anaesthetists of Great Britain and Ireland and the British Hypertension Society. Anaesthesia 2016;71:326–337.`,
    `Douketis JD, Spyropoulos AC, Kaatz S, et al. Perioperative bridging anticoagulation in patients with atrial fibrillation (BRIDGE). N Engl J Med 2015;373:823–833.`,
    `Douketis JD, Spyropoulos AC, Duncan J, et al. Perioperative management of patients with atrial fibrillation receiving a direct oral anticoagulant (PAUSE). JAMA Intern Med 2019;179:1469–1478.`,
    `Howard J, Malfroy M, Llewelyn C, et al. The Transfusion Alternatives Preoperatively in Sickle Cell Disease (TAPS) study: a randomised, controlled, multicentre clinical trial. Lancet 2013;381:930–938.`,
    `Woodcock T, Barker P, Daniel S, et al. Guidelines for the management of glucocorticoids during the peri-operative period for patients with adrenal insufficiency. Anaesthesia 2020;75:654–663.`,
    `Rockwood K, Song X, MacKnight C, et al. A global clinical measure of fitness and frailty in elderly people. CMAJ 2005;173:489–495.`,
    `Samsoon GL, Young JR. Difficult tracheal intubation: a retrospective study. Anaesthesia 1987;42:487–490.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med 2009;360:491–499.`,
    `Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet 2015;386:569–624.`,
    `O'Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love's Short Practice of Surgery, 28th edition. Boca Raton: CRC Press; 2023.`,
    `International Surgical Outcomes Study group. Global patient outcomes after elective surgery: prospective cohort study in 27 low-, middle- and high-income countries. Br J Anaesth 2016;117:601–609.`,
    `POISE Study Group. Effects of extended-release metoprolol succinate in patients undergoing non-cardiac surgery (POISE trial): a randomised controlled trial. Lancet 2008;371:1839–1847.`,
    `Muñoz M, Acheson AG, Auerbach M, et al. International consensus statement on the peri-operative management of anaemia and iron deficiency. Anaesthesia 2017;72:233–247.`,
    `Centre for Perioperative Care. Guideline for perioperative care for people with diabetes mellitus undergoing elective and emergency surgery. London: CPOC; 2021 (updated 2022).`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A 45-year-old man with type 2 diabetes controlled on metformin (HbA1c 52 mmol/mol) and hypertension controlled on amlodipine is booked for elective inguinal hernia repair. He works as a trader, walks to work and has no other illness. What is his ASA physical status class?`,
      options: [
        `ASA I`,
        `ASA II`,
        `ASA III`,
        `ASA IV`,
        `ASA II E`,
      ],
      correctAnswer: 1,
      explanation: `Well-controlled diabetes and hypertension without substantive functional limitation are examples of mild systemic disease, which is ASA II in the 2020 ASA examples. ASA I is reserved for healthy patients without systemic disease. ASA III requires severe systemic disease with substantive functional limitation, such as poorly controlled diabetes or hypertension. ASA IV implies a constant threat to life. The E suffix applies only to emergency surgery, and this repair is elective.`,
    },
    {
      id: `q2`,
      question: `A 68-year-old man is listed for elective excision and flap reconstruction of a scalp squamous cell carcinoma. On clerking he describes two episodes of fainting while climbing stairs in the last month. There is a harsh ejection systolic murmur at the right upper sternal edge radiating to the carotids. What is the most appropriate next step?`,
      options: [
        `Proceed as planned because scalp surgery is low-risk`,
        `Proceed under local anaesthesia with sedation to avoid general anaesthesia`,
        `Start a beta-blocker on the morning of surgery and proceed`,
        `Postpone elective surgery and arrange echocardiography and cardiology review`,
        `Request a chest radiograph and proceed if it is normal`,
      ],
      correctAnswer: 3,
      explanation: `Exertional syncope with an ejection systolic murmur radiating to the carotids strongly suggests symptomatic severe aortic stenosis, an active cardiac condition that requires evaluation before elective non-cardiac surgery. Low surgical risk does not remove the risk of sudden haemodynamic collapse. Sedation still causes vasodilatation and does not make severe stenosis safe. Starting a beta-blocker on the day of surgery is harmful, as shown by POISE. A chest radiograph cannot assess the severity of the valve lesion.`,
    },
    {
      id: `q3`,
      question: `A 60-year-old woman awaiting elective colectomy for cancer has had a myocardial infarction treated medically, insulin-treated diabetes and a creatinine of 150 µmol/L. She has no history of heart failure or stroke. What is her Revised Cardiac Risk Index score?`,
      options: [
        `3`,
        `2`,
        `4`,
        `1`,
        `5`,
      ],
      correctAnswer: 0,
      explanation: `She scores one point for high-risk (intraperitoneal) surgery, one for ischaemic heart disease and one for insulin-treated diabetes, giving 3. Her creatinine of 150 µmol/L is below the RCRI threshold of 177 µmol/L (2 mg/dL), so it does not score. A score of 2 would miss the intraperitoneal surgery or one comorbidity. Scores of 4 or 5 would require counting the creatinine or adding heart failure or stroke, which she does not have.`,
    },
    {
      id: `q4`,
      question: `A 35-year-old woman is booked for elective release of a post-burn neck contracture. Her chin is tethered close to her chest, she can open her mouth only two finger breadths, and the anaesthetist has not yet seen her. What is the most important action for the house officer?`,
      options: [
        `Document "airway normal" because her Mallampati class cannot be assessed`,
        `Request a lateral neck radiograph and file it in the notes`,
        `Ask the theatre nurse to have a smaller tracheal tube available`,
        `Start dexamethasone to reduce airway oedema before surgery`,
        `Inform the anaesthetist before the day of surgery and document the specific airway findings`,
      ],
      correctAnswer: 4,
      explanation: `Fixed neck flexion and limited mouth opening predict a difficult airway; the anaesthetist must know in advance to plan techniques such as awake fibreoptic intubation or contracture release under local anaesthesia or ketamine. Writing "airway normal" when the examination is abnormal is dangerous. A plain radiograph adds little to the clinical findings. Asking for a smaller tube alone does not address the problem of access. Dexamethasone treats oedema, which is not the issue in a scar contracture.`,
    },
    {
      id: `q5`,
      question: `A 52-year-old man on dapagliflozin and metformin for type 2 diabetes is listed for elective abdominoplasty after massive weight loss in four days' time. Which instruction about his dapagliflozin is most appropriate?`,
      options: [
        `Continue it, including on the morning of surgery`,
        `Omit only the dose on the morning of surgery`,
        `Stop it now, at least three days before surgery`,
        `Stop it two weeks before surgery`,
        `Replace it with a sulfonylurea until the day of surgery`,
      ],
      correctAnswer: 2,
      explanation: `SGLT2 inhibitors are stopped at least three days before surgery (four for ertugliflozin) because of the risk of euglycaemic diabetic ketoacidosis, which may present with near-normal glucose and be missed. Continuing it or omitting only the morning dose leaves an unacceptable ketoacidosis risk. Stopping two weeks early is unnecessary and worsens glycaemic control. Introducing a sulfonylurea shortly before fasting increases the risk of perioperative hypoglycaemia and is not standard practice.`,
    },
    {
      id: `q6`,
      question: `A 70-year-old man with atrial fibrillation (no previous stroke, no mechanical valve) takes warfarin with a stable INR of 2.5. He is booked for elective total thyroidectomy. Which plan is most appropriate?`,
      options: [
        `Stop warfarin five days before surgery, check the INR the day before, and do not bridge`,
        `Continue warfarin and proceed if the INR is below 3.0`,
        `Stop warfarin two days before surgery and give fresh frozen plasma at induction`,
        `Stop warfarin five days before and give therapeutic enoxaparin until the morning of surgery`,
        `Switch to aspirin 75 mg daily for two weeks before surgery`,
      ],
      correctAnswer: 0,
      explanation: `Thyroidectomy has significant bleeding risk, so warfarin is stopped five days before and the INR checked the day before. The BRIDGE trial showed that, for atrial fibrillation without very high thrombotic risk, not bridging was non-inferior for thromboembolism and caused less major bleeding. Operating on therapeutic warfarin is unsafe for this operation. Routine fresh frozen plasma is unnecessary when timed interruption works. Bridging is reserved for very high-risk patients, and aspirin is not an anticoagulant substitute.`,
    },
    {
      id: `q7`,
      question: `A 40-year-old woman has been taking prednisolone 15 mg daily for six months for systemic lupus erythematosus. She is booked for major breast reconstruction with a free abdominal flap. Which plan for her steroids is most appropriate?`,
      options: [
        `Stop prednisolone one week before surgery to improve wound healing`,
        `Omit the morning dose because she will be fasting`,
        `Continue her usual dose and give hydrocortisone 100 mg intravenously at induction with continued perioperative cover`,
        `Give hydrocortisone only if hypotension develops after induction`,
        `Double the prednisolone dose for one week before surgery`,
      ],
      correctAnswer: 2,
      explanation: `She takes more than 5 mg of prednisolone daily for over four weeks, so her adrenal axis is likely suppressed. For major surgery, the 2020 guideline advises continuing her usual dose, hydrocortisone 100 mg intravenously at induction and 200 mg over 24 hours until oral intake resumes. Stopping or omitting steroids risks adrenal crisis. Waiting for hypotension delays treatment of a preventable crisis. Doubling the dose for a week before surgery is not recommended and adds steroid side effects.`,
    },
    {
      id: `q8`,
      question: `A 23-year-old healthy student is listed for excision of a small benign skin lesion on the forearm under local anaesthesia. She has no medical history and takes no medicines. Which preoperative investigations are indicated?`,
      options: [
        `Full blood count, electrolytes and ECG`,
        `Full blood count, clotting screen and chest radiograph`,
        `ECG and chest radiograph`,
        `Full blood count and group and save`,
        `None routinely, after a documented history and examination`,
      ],
      correctAnswer: 4,
      explanation: `NICE NG45 does not recommend routine tests for ASA I patients having minor surgery; testing should answer a clinical question. A full blood count, electrolytes and ECG would not change management in this healthy young woman. Clotting screens and chest radiographs without clinical indication produce false positives and delays. Group and save is unnecessary for an operation with negligible blood loss. A pregnancy enquiry remains appropriate if relevant to the procedure, but no blood tests are routinely needed.`,
    },
    {
      id: `q9`,
      question: `A 30-year-old woman is booked for elective breast reduction on the afternoon list starting at 14:00. The ward routinely tells patients "nothing by mouth from midnight". She asks whether she can drink water in the morning. What is the most appropriate advice, in line with ASA fasting guidance?`,
      options: [
        `No food or fluid from midnight`,
        `Clear fluids allowed until 2 hours before anaesthesia; no food for 6 hours`,
        `Clear fluids allowed until 30 minutes before anaesthesia; no food for 4 hours`,
        `Any fluid including milky tea allowed until 2 hours before anaesthesia`,
        `Clear fluids allowed until 6 hours before anaesthesia; no food for 12 hours`,
      ],
      correctAnswer: 1,
      explanation: `ASA guidance for healthy adults allows clear fluids until 2 hours before elective anaesthesia and a light meal until 6 hours before. Fasting from midnight for an afternoon list causes thirst, dehydration and discomfort without reducing aspiration risk. Thirty minutes is shorter than adult guidance allows. Milky tea contains non-human milk, which needs 6 hours. Stopping clear fluids 6 hours before and food 12 hours before is unnecessarily restrictive and not supported by evidence.`,
    },
    {
      id: `q10`,
      question: `A 64-year-old man had a drug-eluting coronary stent inserted three months ago for stable angina and takes aspirin and clopidogrel. He is booked for elective excision of a lipoma on the back. What is the most appropriate plan?`,
      options: [
        `Stop both antiplatelet drugs seven days before surgery and proceed`,
        `Stop clopidogrel five days before surgery and proceed on aspirin alone`,
        `Switch both drugs to enoxaparin and proceed`,
        `Defer the elective surgery until the recommended period of dual antiplatelet therapy is complete, after cardiology advice`,
        `Proceed after a platelet transfusion at induction`,
      ],
      correctAnswer: 3,
      explanation: `Within six months of a drug-eluting stent for stable disease, premature interruption of dual antiplatelet therapy risks stent thrombosis, which is often fatal. A purely elective lipoma excision should be deferred until the recommended dual antiplatelet period is complete, with cardiology advice. Stopping both drugs or stopping clopidogrel alone exposes him to that thrombotic risk. Enoxaparin does not protect stents. Prophylactic platelet transfusion is not a substitute for appropriate timing.`,
    },
    {
      id: `q11`,
      question: `A 26-year-old man with HbSS sickle cell disease and a baseline haemoglobin of 75 g/L is listed for elective excision of a large ankle keloid under general anaesthesia. Based on the TAPS trial, which preoperative intervention is most appropriate after haematology discussion?`,
      options: [
        `No transfusion; proceed with routine care`,
        `Exchange transfusion to reduce HbS below 10%`,
        `Simple transfusion to a haemoglobin of about 100 g/L`,
        `Hydroxyurea started two days before surgery`,
        `Oral iron for six weeks before surgery`,
      ],
      correctAnswer: 2,
      explanation: `In TAPS, patients with HbSS or HbSβ0 thalassaemia having low- or medium-risk surgery who were transfused to about 100 g/L had fewer complications, mainly acute chest syndrome, than untransfused patients. Proceeding without transfusion was the arm with more complications. Aggressive exchange to HbS below 10% is not standard for this level of surgery. Hydroxyurea takes weeks to months to act. Iron is inappropriate because sickle cell anaemia is haemolytic and patients may be iron-loaded.`,
    },
    {
      id: `q12`,
      question: `A 59-year-old man attends for pre-assessment before elective excision of a basal cell carcinoma with a local flap. His blood pressure is 184/112 mmHg on two readings. He has no symptoms and no previous readings are available. What is the most appropriate action?`,
      options: [
        `Defer elective surgery and arrange treatment and review of his hypertension`,
        `Proceed because the operation is minor`,
        `Give sublingual nifedipine and proceed when the blood pressure falls`,
        `Proceed under general anaesthesia, which will lower the blood pressure`,
        `Repeat the reading after he lies down for 5 minutes and proceed if it is below 190/115 mmHg`,
      ],
      correctAnswer: 0,
      explanation: `The joint Association of Anaesthetists and British Hypertension Society guidance advises that, without recent primary care readings, elective surgery should proceed only if clinic blood pressure is below 180/110 mmHg. At or above this level, surgery is deferred and hypertension treated. Minor surgery does not remove the guideline threshold. Sublingual nifedipine causes precipitous falls with stroke and ischaemia risk. Relying on anaesthesia to lower pressure is unsafe, and an arbitrary higher threshold has no basis.`,
    },
    {
      id: `q13`,
      question: `A 58-year-old woman takes apixaban for non-valvular atrial fibrillation; she has never had a stroke. Her creatinine clearance is normal. She is booked for elective breast reduction, a procedure with high bleeding risk. Based on the PAUSE study, what is the most appropriate interruption plan?`,
      options: [
        `Continue apixaban throughout`,
        `Stop apixaban five days before surgery and bridge with enoxaparin`,
        `Stop apixaban on the morning of surgery only`,
        `Stop apixaban seven days before surgery`,
        `Omit apixaban for two days before surgery without bridging`,
      ],
      correctAnswer: 4,
      explanation: `In PAUSE, apixaban was omitted for one day before low-bleed-risk procedures and two days before high-bleed-risk procedures, without heparin bridging, with low rates of bleeding and thromboembolism. Continuing apixaban through a high-bleed-risk operation is unsafe. Bridging is unnecessary with short-acting DOACs and increases bleeding. Omitting only the morning dose leaves significant anticoagulant effect. Stopping seven days before needlessly prolongs her unprotected period.`,
    },
    {
      id: `q14`,
      question: `A 4-year-old boy is booked for elective cleft palate fistula repair tomorrow. His mother reports a runny nose for two days; today he has a temperature of 38.6 °C, a productive cough and crackles at the right base. What is the most appropriate decision?`,
      options: [
        `Proceed because a cold is common in children`,
        `Postpone surgery, treat the chest infection and reschedule after recovery`,
        `Proceed after a dose of intravenous antibiotics at induction`,
        `Proceed under ketamine to avoid airway instrumentation`,
        `Proceed but arrange admission to intensive care afterwards`,
      ],
      correctAnswer: 1,
      explanation: `Fever, productive cough and chest signs indicate a lower respiratory tract infection, which markedly increases laryngospasm, bronchospasm and desaturation; elective surgery should be postponed. A mild uncomplicated cold may sometimes proceed, but this child is not in that category. A single antibiotic dose at induction does not resolve the infection. Ketamine increases secretions and palate surgery requires a secured airway. Planning intensive care accepts avoidable risk for an elective operation.`,
    },
    {
      id: `q15`,
      question: `A 55-year-old woman with heart failure, a creatinine of 210 µmol/L and insulin-treated diabetes needs elective surgery. Which statement about her cardiac risk stratification is most accurate?`,
      options: [
        `Her RCRI score is 2 because diabetes on insulin is not a predictor`,
        `Her ASA class must be ASA II because her conditions are treated`,
        `Routine coronary angiography is required before any surgery`,
        `Her RCRI score is at least 3, and further assessment should depend on whether it would change management`,
        `Functional capacity is irrelevant once the RCRI is calculated`,
      ],
      correctAnswer: 3,
      explanation: `Heart failure, creatinine above 177 µmol/L and insulin-treated diabetes each score one RCRI point, giving at least 3 before considering the surgery type, which indicates elevated risk. Guidelines advise further testing only if it would change management. Insulin-treated diabetes is an RCRI predictor. Treated heart failure with renal impairment is at least ASA III. Routine angiography does not improve outcomes in stable patients. Functional capacity remains central to deciding on further testing.`,
    },
    {
      id: `q16`,
      question: `A 72-year-old woman with osteoarthritis is booked for elective total knee replacement. She cannot walk more than a few metres because of knee pain, has hypertension and a previous transient ischaemic attack, and denies chest pain. How should her functional capacity be interpreted?`,
      options: [
        `As good, because she has no chest pain`,
        `As irrelevant, because orthopaedic surgery is low-risk`,
        `As adequate, because the knee will be replaced`,
        `As poor, which mandates coronary angiography`,
        `As unknown, which should be treated like poor capacity when considering further cardiac assessment`,
      ],
      correctAnswer: 4,
      explanation: `When non-cardiac limitations such as arthritis prevent exertion, functional capacity cannot be assessed; absence of chest pain may simply reflect inactivity. With cardiovascular risk factors, guidelines treat unknown capacity like poor capacity when deciding whether further tests, such as natriuretic peptides or stress imaging, would change management. Joint replacement is intermediate-risk, not low-risk. Future improvement after surgery does not reduce current risk. Poor capacity does not mandate angiography, which is not a routine preoperative test.`,
    },
    {
      id: `q17`,
      question: `During pre-assessment for elective rhinoplasty, a 29-year-old man says his father "nearly died during an operation with a very high fever and stiff muscles" and his cousin had a similar reaction. What is the most important implication?`,
      options: [
        `He may be susceptible to malignant hyperthermia and needs a trigger-free anaesthetic with dantrolene available`,
        `He has plasma cholinesterase deficiency and must avoid local anaesthetics`,
        `He should receive prophylactic paracetamol and a cooling blanket`,
        `He needs a sickle cell solubility test before surgery`,
        `He should be given suxamethonium to shorten anaesthesia`,
      ],
      correctAnswer: 0,
      explanation: `A family history of high fever and rigidity during anaesthesia strongly suggests malignant hyperthermia, an autosomal dominant disorder triggered by volatile agents and suxamethonium. The anaesthetist must plan a trigger-free technique and ensure dantrolene is available. Plasma cholinesterase deficiency causes prolonged paralysis, not fever, and does not contraindicate local anaesthetics. Paracetamol and cooling do not prevent the hypermetabolic reaction. Suxamethonium is a trigger and must be avoided. Sickle testing is unrelated.`,
    },
    {
      id: `q18`,
      question: `A 33-year-old woman is booked for elective excision of a large facial keloid under general anaesthesia. Her last menstrual period was seven weeks ago and she says she "cannot be pregnant". What is the most appropriate step?`,
      options: [
        `Accept her statement and proceed`,
        `Proceed and arrange a pregnancy test after surgery`,
        `With her consent, perform a pregnancy test before surgery and postpone elective surgery if she is pregnant`,
        `Cancel surgery permanently because general anaesthesia is teratogenic`,
        `Proceed under spinal anaesthesia instead`,
      ],
      correctAnswer: 2,
      explanation: `A seven-week gap since her last period makes pregnancy possible, and history alone is unreliable. With consent, a pregnancy test should be done before surgery. Elective surgery is postponed until after delivery if she is pregnant. Accepting her statement or testing afterwards misses the chance to avoid elective surgery in early pregnancy. No standard anaesthetic agent is proven teratogenic, so permanent cancellation is wrong. Spinal anaesthesia is unsuitable for facial surgery and does not address pregnancy.`,
    },
    {
      id: `q19`,
      question: `A 66-year-old man on lisinopril, bisoprolol, atorvastatin and furosemide for hypertension and ischaemic heart disease is booked for elective parotidectomy. Which combination of instructions is most appropriate for the morning of surgery?`,
      options: [
        `Omit all four drugs because he is nil by mouth`,
        `Give all four drugs with a sip of water`,
        `Omit bisoprolol and atorvastatin; give lisinopril and furosemide`,
        `Give bisoprolol and atorvastatin; withhold lisinopril and furosemide`,
        `Give lisinopril only and omit the others`,
      ],
      correctAnswer: 3,
      explanation: `Beta-blockers should be continued, because withdrawal causes rebound tachycardia and ischaemia, and statins are continued. ACE inhibitors are commonly withheld for 24 hours because of refractory hypotension after induction, and diuretics are usually omitted on the morning of surgery to avoid hypovolaemia. Omitting all drugs stops the beta-blocker dangerously. Giving all four risks hypotension. Reversing the instructions omits the protective drugs and keeps the hypotensive ones. Lisinopril alone is the wrong drug to keep.`,
    },
    {
      id: `q20`,
      question: `A 50-year-old woman scheduled for elective abdominoplasty has a haemoglobin of 94 g/L. She has heavy menstrual bleeding, and a blood film shows microcytic, hypochromic red cells. Surgery is planned in three weeks. What is the most appropriate management?`,
      options: [
        `Proceed and transfuse two units at induction`,
        `Confirm iron deficiency, consider intravenous iron, investigate the bleeding and postpone surgery until anaemia is corrected`,
        `Start oral iron and proceed in three weeks regardless of haemoglobin`,
        `Ignore the result because abdominoplasty causes little blood loss`,
        `Give erythropoietin alone and proceed in three weeks`,
      ],
      correctAnswer: 1,
      explanation: `Preoperative anaemia predicts complications and transfusion, and this woman's elective, discretionary operation should wait for correction. Iron deficiency from heavy menstrual bleeding is likely; with less than six weeks to surgery, intravenous iron is more effective than oral iron, and the gynaecological cause needs investigation. Planned transfusion exposes her to avoidable risk and uses scarce blood. Oral iron rarely corrects the deficit in three weeks. Abdominoplasty can involve significant blood loss. Erythropoietin alone without iron is inappropriate.`,
    },
    {
      id: `q21`,
      question: `An 81-year-old woman living alone needs help with shopping, finances and heavy housework but manages her own personal care. She is booked for excision and grafting of a lower leg skin cancer. What is her Clinical Frailty Scale score, and what is its main implication?`,
      options: [
        `5, mild frailty; assess cognition, delirium risk and goals of care and involve seniors in planning`,
        `2, fit; no extra assessment is required`,
        `7, severe frailty; surgery is contraindicated`,
        `9, terminally ill; palliative care only`,
        `3, managing well; she can be discharged on the day of surgery without review`,
      ],
      correctAnswer: 0,
      explanation: `Needing help with higher-order activities such as finances, transport and heavy housework, while independent in personal care, corresponds to Clinical Frailty Scale 5 (mild frailty). Frailty predicts complications, delirium and loss of independence, so cognitive screening, medication review, goals-of-care discussion and senior involvement are appropriate. She is not fit or managing well because she needs help with these activities. Severe frailty implies dependence for personal care and does not automatically contraindicate surgery. Nothing suggests terminal illness.`,
    },
    {
      id: `q22`,
      question: `A house officer reviews the morning bloods of a 45-year-old woman on the list for elective hand surgery. Her potassium is 6.4 mmol/L; yesterday it was 4.2 mmol/L. She has normal renal function and takes no relevant drugs. The sample report notes "slight haemolysis". What is the most appropriate next step?`,
      options: [
        `Give calcium gluconate and insulin–dextrose immediately and proceed`,
        `Ignore the result because the sample was haemolysed`,
        `Cancel surgery for two weeks and refer to nephrology`,
        `Proceed but avoid suxamethonium`,
        `Repeat the sample urgently, obtain an ECG and inform the registrar and anaesthetist before proceeding`,
      ],
      correctAnswer: 4,
      explanation: `A sudden unexplained rise in potassium with a haemolysed sample is likely spurious, but true hyperkalaemia is dangerous under anaesthesia. Repeat the sample, check the ECG for hyperkalaemic changes and inform the team. Treating with calcium and insulin before confirmation exposes her to hypoglycaemia without need. Ignoring the result risks missing genuine hyperkalaemia. Cancellation and nephrology referral are excessive before confirmation. Proceeding without confirmation is unsafe even if suxamethonium is avoided.`,
    },
    {
      id: `q23`,
      question: `A 47-year-old man with a BMI of 38 kg/m² is listed for elective excision of a large back lipoma. His wife says he snores loudly and sometimes stops breathing in his sleep. He has hypertension and a neck circumference of 44 cm. What is his STOP-BANG score and its implication?`,
      options: [
        `3; low risk, no further action`,
        `4; intermediate risk, avoid all opioids postoperatively`,
        `6; high risk of obstructive sleep apnoea, inform the anaesthetist to plan airway management, opioid use and monitoring`,
        `8; diagnostic of severe obstructive sleep apnoea, surgery is contraindicated`,
        `2; low risk because he is under 50 years`,
      ],
      correctAnswer: 2,
      explanation: `He scores for Snoring, Observed apnoea, Pressure (hypertension), BMI over 35, Neck over 40 cm and male Gender, giving 6; he lacks the points for daytime tiredness and age over 50. A score of 5–8 indicates high risk of moderate to severe obstructive sleep apnoea, which affects airway planning, opioid dosing and postoperative monitoring. A score of 3 or 4 undercounts. STOP-BANG is a screening tool, not diagnostic, and a high score does not contraindicate surgery.`,
    },
    {
      id: `q24`,
      question: `A 38-year-old woman is booked for elective facelift. She takes no prescribed medicines but, when asked directly, uses ginkgo, garlic capsules and fish oil supplements daily. What is the most appropriate advice?`,
      options: [
        `Continue them, because natural products are safe`,
        `Stop them before surgery, commonly about two weeks beforehand, because they may increase bleeding`,
        `Stop them only on the morning of surgery`,
        `Replace them with aspirin to maintain the cardiovascular benefit`,
        `Continue them and give tranexamic acid as a routine replacement for stopping`,
      ],
      correctAnswer: 1,
      explanation: `Ginkgo, garlic and fish oil can impair platelet function, and haematoma after facelift is a serious complication. Many anaesthetists advise stopping herbal supplements about two weeks before elective surgery. Assuming natural products are safe ignores their pharmacological effects. Stopping only on the morning of surgery does not allow platelet function to recover. Aspirin adds antiplatelet effect. Tranexamic acid may be used for other reasons but does not justify continuing unnecessary supplements that increase bleeding.`,
    },
    {
      id: `q25`,
      question: `A 28-year-old man presents with a crush injury to the hand and established compartment syndrome of the forearm. He ate a heavy meal two hours ago. The registrar wants urgent fasciotomy. What is the most appropriate approach to his preoperative assessment?`,
      options: [
        `Delay surgery for 8 hours to complete fasting`,
        `Delay surgery until full blood count, clotting and ECG results are back`,
        `Proceed with surgery under general anaesthesia without informing the anaesthetist of the meal`,
        `Perform a focused AMPLE assessment, resuscitate, inform the anaesthetist that he has a full stomach and proceed urgently`,
        `Insert a nasogastric tube and wait until the aspirate is clear before surgery`,
      ],
      correctAnswer: 3,
      explanation: `Compartment syndrome is an immediate or urgent limb-saving condition in the NCEPOD classification, so surgery should not wait for fasting or routine results. A focused AMPLE history, resuscitation and clear communication that he has a full stomach allow the anaesthetist to plan a rapid sequence induction. Delaying 8 hours or waiting for routine tests risks muscle necrosis and limb loss. Concealing the recent meal risks aspiration. Waiting for clear nasogastric aspirate delays surgery and does not guarantee an empty stomach.`,
    },
  ],
};

export default article;
