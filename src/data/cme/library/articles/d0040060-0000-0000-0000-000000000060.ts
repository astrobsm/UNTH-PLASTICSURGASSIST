import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Postoperative Complications: Prevention, Recognition and Management`,

  overview: `Every operation is a controlled injury, and every surgeon will see complications. What separates good surgical units from poor ones is not the absence of complications but how often they are prevented, how early they are recognised, and how reliably they are rescued. Large international studies have shown that hospitals with similar complication rates can have very different death rates, because some hospitals detect and treat deterioration promptly while others do not. This concept, **failure to rescue**, is now one of the most important measures of surgical quality, and it is largely in the hands of the junior doctors and nurses on the ward at night.

The African Surgical Outcomes Study (ASOS), a seven-day prospective cohort across 25 African countries including Nigeria, found that roughly one in five surgical patients developed a postoperative complication and that in-hospital mortality was about twice the global average, even though the patients were younger and lower-risk than in comparable high-income cohorts. Most of these deaths followed complications, which points directly at prevention, ward surveillance and rescue as the levers that matter in our setting. The deficits are familiar to anyone who has worked at night in a Nigerian teaching hospital: too few nurses per patient, intermittent vital-sign recording, limited high-dependency and intensive-care beds, delayed laboratory and imaging results, scarce blood, and patients who present late with advanced disease, malnutrition, anaemia, HIV, diabetes or sickle cell disease.

This lecture takes a systems approach. It begins with definitions, the Clavien–Dindo classification and the biology of the surgical stress response; it then gives a framework for the daily postoperative review and for recognising the deteriorating patient. The main sections cover postoperative fever, haemorrhage, respiratory, cardiovascular and thromboembolic complications, wound complications, gastrointestinal complications including anastomotic leak and ileus, renal and urinary complications, and neurological, metabolic and skin complications. Final sections address special groups, practice in resource-limited settings, decisions about reoperation, and audit. Neighbouring library articles deal in more depth with venous thromboembolism, surgical site infection and fluid therapy; here the emphasis is on the postoperative patient as a whole, on timing, and on clinical judgement. Final-year students should come away with a safe, structured approach to the postoperative ward round; senior residents should be able to defend their decisions on investigation, escalation and return to theatre before a WACS or NPMCN examiner.`,

  learningObjectives: [
    `Define a postoperative complication, grade complications using the Clavien–Dindo classification, and explain the concept of failure to rescue and its relevance to surgical outcomes in Nigeria.`,
    `Describe the metabolic and inflammatory stress response to surgery and use it to distinguish expected physiological changes from early signs of a complication.`,
    `Conduct a systematic postoperative review, apply an early warning score and escalate the deteriorating patient appropriately.`,
    `Construct a time-based differential diagnosis of postoperative fever and select investigations that are justified by the clinical findings rather than by reflex.`,
    `Recognise and manage primary, reactionary and secondary haemorrhage, and decide when a patient must return to theatre.`,
    `Diagnose and manage postoperative respiratory, cardiovascular and venous thromboembolic complications, including myocardial injury after noncardiac surgery and new atrial fibrillation.`,
    `Recognise anastomotic leak, wound dehiscence, intra-abdominal sepsis and the difference between paralytic ileus and early postoperative obstruction.`,
    `Assess postoperative oliguria and acute kidney injury using KDIGO criteria, and manage urinary retention, delirium, pressure injury and common electrolyte disturbances.`,
    `Adapt prevention and rescue strategies to children, the elderly, pregnant women, patients with sickle cell disease and resource-limited hospitals.`,
  ],

  sections: [
    {
      title: `Definitions, Classification and Burden`,
      content: `A **postoperative complication** is any deviation from the expected postoperative course that is not inherent in the procedure and that is not a failure to cure. A residual tumour is a failure to cure; a fistula after bowel resection is a complication; the transient pain and fever of the first day are sequelae, not complications. Precise definitions matter because they drive audit, comparison between surgeons and units, and honest consent.

Complications can be described in several ways, and a good answer in an examination uses more than one axis:

- **By timing:** immediate (within 24 hours), early (within the admission or the first 30 days) and late (after discharge, often months or years later).
- **By system:** respiratory, cardiovascular, thromboembolic, wound, gastrointestinal, renal and urinary, neurological, metabolic and skin.
- **General versus specific:** general complications can follow any operation (atelectasis, deep vein thrombosis, urinary retention); specific complications belong to a particular procedure (recurrent laryngeal nerve palsy after thyroidectomy, bile leak after cholecystectomy).
- **By severity:** graded by the treatment the complication required, using the Clavien–Dindo system.`,
      subsections: [
        {
          title: `The Clavien–Dindo classification`,
          content: `The Clavien–Dindo classification, validated by Dindo, Demartines and Clavien in 2004, grades a complication by the therapy needed to treat it. It is simple, reproducible and now standard in surgical publications and audit.

| Grade | Definition | Example |
| --- | --- | --- |
| I | Any deviation from the normal course without the need for drugs (other than antiemetics, antipyretics, analgesics, diuretics, electrolytes), surgical, endoscopic or radiological intervention; includes physiotherapy and wound opening at the bedside | Superficial wound infection opened on the ward |
| II | Requires drugs beyond those allowed for grade I, blood transfusion or parenteral nutrition | Pneumonia treated with antibiotics; transfusion for anaemia |
| IIIa | Requires surgical, endoscopic or radiological intervention not under general anaesthesia | Ultrasound-guided drainage of a pelvic collection |
| IIIb | Requires intervention under general anaesthesia | Relaparotomy for anastomotic leak |
| IVa | Life-threatening single-organ dysfunction needing intensive care, including dialysis | Acute kidney injury requiring haemodialysis |
| IVb | Multi-organ dysfunction | Septic shock with respiratory and renal failure |
| V | Death of the patient | Death from intra-abdominal sepsis |

A suffix "d" (for disability) is added when the patient leaves hospital with a residual effect; for example, a recurrent laryngeal nerve palsy that needed no treatment but leaves the patient hoarse at discharge is graded I-d. Grade IV also includes central nervous system complications such as stroke and brain haemorrhage (but not transient ischaemic attack). The 2004 system was a revision of the classification Clavien first proposed in 1992, and a review of its first five years (Clavien and colleagues, 2009) documented its wide adoption across surgical specialties. The **Comprehensive Complication Index** sums all complications a patient suffers, weighted by grade, into a score from 0 to 100; it captures the burden of multiple minor events that a single worst grade misses.`,
        },
        {
          title: `Burden and the concept of failure to rescue`,
          content: `Global estimates suggest that major complications follow a substantial minority of inpatient operations, and that most deaths after surgery are preceded by a recognisable complication. Ghaferi and colleagues, studying American hospitals, showed that the hospitals with the highest mortality did not have more complications than the best hospitals; they had a far higher death rate among patients who developed a complication. Rescue depends on ward staffing, monitoring, access to intensive care, a culture that allows nurses and juniors to escalate, and a surgeon willing to return to theatre early.

ASOS reported a postoperative complication rate of about 18% and in-hospital mortality roughly twice the global average across African hospitals; infections were the commonest complications. Single-centre Nigerian studies consistently report wound infection, wound dehiscence, postoperative fever and enterocutaneous fistula as major contributors to morbidity after emergency laparotomy, particularly for typhoid perforation, perforated peptic ulcer and late intestinal obstruction. The lesson for our practice is that prevention bundles and dependable ward surveillance are likely to save more lives than new technology.`,
        },
      ],
    },
    {
      title: `The Surgical Stress Response and Risk Factors`,
      content: `Understanding what is normal after surgery is the first step in recognising what is abnormal. Tissue injury triggers a coordinated neuroendocrine, metabolic and inflammatory response whose magnitude is roughly proportional to the size of the operation, the degree of tissue damage, blood loss, hypothermia, pain and infection.

| Component | Main changes | Clinical consequence |
| --- | --- | --- |
| Sympathetic and adrenal medulla | Catecholamine surge | Tachycardia, hypertension, hyperglycaemia |
| Hypothalamic–pituitary–adrenal axis | Raised ACTH and cortisol | Protein catabolism, insulin resistance, sodium retention |
| Antidiuretic hormone and aldosterone | Water and sodium retention, potassium loss | Physiological oliguria for 24–48 hours, risk of hyponatraemia with hypotonic fluids |
| Cytokines (IL-6, TNF, IL-1) | Acute-phase response | Low-grade fever, raised CRP and white cell count for 2–3 days |
| Metabolic | Glycogenolysis, gluconeogenesis, lipolysis, proteolysis | Weight and muscle loss, delayed healing in the malnourished |

These changes explain why a temperature of 37.8 °C on the first evening, a urine output of 0.5 mL/kg/h and a CRP of 150 mg/L on the second day may all be within the expected range after a laparotomy. The clue to a complication is the **trajectory**: the stress response should peak within 48–72 hours and then settle. A CRP that is still rising on the third or fourth day after major abdominal surgery, a heart rate that climbs rather than falls, or a fever that appears after the second day demands an explanation.`,
      subsections: [
        {
          title: `Patient, disease and operative risk factors`,
          content: `Risk is the product of the patient, the disease and the operation. Preoperative assessment is covered in detail elsewhere in the library, but every postoperative reviewer should know the risk profile of the patient in front of them.

| Domain | Risk factors |
| --- | --- |
| Patient | Age, frailty, ASA grade III or more, obesity, smoking, diabetes, chronic lung disease, ischaemic heart disease, heart failure, chronic kidney disease, liver disease, malnutrition (albumin below 30 g/L), anaemia, HIV, sickle cell disease, steroids or immunosuppression |
| Disease | Emergency presentation, peritonitis, sepsis, malignancy, obstruction, late presentation with dehydration and electrolyte derangement |
| Operation | Emergency surgery, duration over 2–3 hours, upper abdominal or thoracic incision, contamination class, blood loss and transfusion, bowel anastomosis, hypothermia, inexperienced operator |
| Anaesthesia | General anaesthesia with long-acting opioids, residual neuromuscular blockade, aspiration, large fluid volumes, intraoperative hypotension |

Scoring systems help to quantify risk and to set the level of postoperative care. The **ASA physical status** grade is crude but universal. **P-POSSUM** estimates morbidity and mortality from physiological and operative variables; the **NELA risk calculator** is used for emergency laparotomy in the United Kingdom; the **Revised Cardiac Risk Index** estimates cardiac risk; **ARISCAT** estimates postoperative pulmonary complications; and the **Caprini** score estimates venous thromboembolic risk. A patient with a high predicted mortality should be cared for in a high-dependency setting after surgery, or at minimum be placed where nurses can record observations frequently.`,
        },
        {
          title: `A time-based framework`,
          content: `Many complications have a characteristic window. This is useful for prediction and examinations, but it is a guide, not a rule: an anastomotic leak can present on the second day or the fourteenth.

| Period | Typical complications |
| --- | --- |
| First 24 hours | Primary and reactionary haemorrhage, airway obstruction, hypoxaemia, hypotension, hypothermia, residual neuromuscular block, nausea and vomiting, urinary retention, malignant hyperthermia, transfusion reactions |
| Days 1–3 | Atelectasis, aspiration pneumonitis, myocardial injury and infarction, arrhythmias, delirium, acute kidney injury, electrolyte disturbance |
| Days 3–7 | Pneumonia, urinary tract infection, line infection, superficial SSI, anastomotic leak, prolonged ileus, Clostridioides difficile infection |
| Days 5–14 | Deep and organ-space SSI, intra-abdominal abscess, wound dehiscence, deep vein thrombosis, pulmonary embolism, secondary haemorrhage, enterocutaneous fistula |
| Weeks to years | Incisional hernia, adhesive obstruction, hypertrophic scars and keloids, stricture, chronic pain, recurrence of disease |`,
        },
      ],
    },
    {
      title: `The Postoperative Review and the Deteriorating Patient`,
      content: `Complications are found by looking for them. The postoperative ward round should follow the same order every day so that nothing is missed, and the junior doctor should know the operation note well enough to anticipate the specific complications of that procedure.

A structured daily review covers:

- **Operation note and anaesthetic chart:** procedure, findings, contamination, anastomoses, drains, blood loss, transfusion, intraoperative events and the surgeon's instructions.
- **Observation chart:** trends in heart rate, blood pressure, respiratory rate, oxygen saturation, temperature and conscious level, and the early warning score.
- **Fluid balance:** input, urine output per hour, drain output and character, nasogastric aspirate, stoma output and insensible losses.
- **Symptoms:** pain (is it proportionate and improving?), nausea, flatus, bowel opening, breathlessness, calf pain, confusion.
- **Examination:** chest, abdomen, wound, drain sites, cannula and catheter sites, calves, pressure areas.
- **Charts and results:** drug chart (analgesia, antibiotics, thromboprophylaxis, regular medicines restarted), blood tests and their trend.
- **Plan:** diet, fluids, mobilisation, lines and catheters to remove, discharge goals and what should trigger escalation.`,
      subsections: [
        {
          title: `Early warning scores and escalation`,
          content: `Patients usually deteriorate for hours before cardiac arrest or admission to intensive care, and the warning signs are recorded but not acted on. Track-and-trigger systems such as the **National Early Warning Score 2 (NEWS2)** assign points to respiratory rate, oxygen saturation, supplemental oxygen, systolic blood pressure, heart rate, level of consciousness (including new confusion) and temperature.

| NEWS2 aggregate | Clinical risk | Response |
| --- | --- | --- |
| 0–4 | Low | Ward-based care; nurse assesses frequency of monitoring |
| Single parameter scoring 3 | Low–medium | Urgent review by ward doctor |
| 5–6 | Medium | Urgent review by a clinician with competence in acute illness; consider higher level of care |
| 7 or more | High | Emergency assessment by critical-care competent team; usually transfer to HDU or ICU |

Respiratory rate is one of the most sensitive early signs of deterioration and the one most often left blank. A raised respiratory rate with a falling saturation, a rising heart rate or new confusion is sepsis, a leak, a pulmonary embolus or bleeding until proven otherwise. Escalation should follow a structured handover such as **SBAR** (situation, background, assessment, recommendation), and the senior surgeon must be told early. In units without electronic monitoring, the minimum standard is regular manual observations at a frequency set by the score, with a named nurse and doctor responsible.`,
        },
        {
          title: `Postoperative sepsis: the common pathway`,
          content: `Many complications end in sepsis, defined in the Sepsis-3 consensus as life-threatening organ dysfunction caused by a dysregulated host response to infection. On the ward, a qSOFA of two or more (respiratory rate 22/min or more, altered mentation, systolic blood pressure 100 mmHg or less) identifies patients at higher risk of death, although it is not a diagnostic test. The management of suspected postoperative sepsis follows the principles of the Surviving Sepsis Campaign:

1. Assess airway, breathing and circulation; give oxygen to target saturations of 94–98% (88–92% in chronic hypercapnic lung disease).
2. Obtain blood cultures and other relevant samples, then give broad-spectrum antibiotics within one hour when shock is present or sepsis is likely (the 2021 Surviving Sepsis guideline allows up to three hours for rapid assessment when sepsis is only possible and there is no shock).
3. Measure lactate; give balanced crystalloid in boluses of 250–500 mL with reassessment, guided by perfusion rather than a fixed formula.
4. Insert a urinary catheter and monitor hourly output when the patient is shocked.
5. Look for and control the source: the commonest sources after surgery are the abdomen, chest, wound, urinary tract and intravascular lines.
6. Escalate to intensive care if hypotension persists after fluid resuscitation or the lactate remains above 4 mmol/L.

The most important step is the fifth. Antibiotics do not cure an anastomotic leak or an undrained collection; **source control** does.`,
        },
      ],
    },
    {
      title: `Postoperative Fever`,
      content: `Fever, usually defined as a temperature of 38 °C or more, is common after surgery and most early fevers are not infective. The stress response itself releases pyrogenic cytokines, so a temperature in the first 48 hours after major surgery usually reflects tissue injury rather than infection. Indiscriminate investigation of every early fever wastes resources and leads to unnecessary antibiotics, while dismissal of a late fever as "atelectasis" may miss a leak.

The traditional mnemonic of the **five Ws** is a useful scaffold, extended here to include the causes that are commonly forgotten.

| Mnemonic | Cause | Usual timing | Key features |
| --- | --- | --- | --- |
| Wind | Atelectasis, aspiration, pneumonia | Atelectasis days 1–2; pneumonia days 3–5 | Reduced basal air entry, tachypnoea, falling saturation, purulent sputum in pneumonia |
| Water | Urinary tract infection | Days 3–5 | Indwelling catheter, cloudy urine, suprapubic pain |
| Wound | Surgical site infection | Days 5–7 onwards | Erythema, warmth, discharge, increasing pain |
| Walking | Deep vein thrombosis, pulmonary embolism | Days 5–10 | Calf swelling, unexplained tachycardia, hypoxaemia |
| Wonder drugs | Drug fever, transfusion reaction | Any time | Rash, eosinophilia, temporal link to a new drug |
| What did we do? | Intra-abdominal collection, anastomotic leak, line sepsis | Days 5–10 | Swinging fever, ileus, abdominal tenderness, rising CRP |

Other causes to remember are cannula phlebitis, acalculous cholecystitis in the critically ill, pseudomembranous colitis, parotitis in the dehydrated elderly, gout, alcohol withdrawal, thyroid storm, adrenal insufficiency, and in Nigeria, **malaria**, which can be precipitated by the stress of surgery and transfusion.`,
      subsections: [
        {
          title: `Fever in the first 48 hours`,
          content: `A low-grade fever in the first two days is usually inflammatory. The association between atelectasis and early fever is weaker than textbooks once taught, and atelectasis should be diagnosed by examination and saturation rather than presumed from the temperature. However, a fever in the first 48 hours can also be sinister:

- **Necrotising soft tissue infection**, typically from Clostridium perfringens or group A streptococci, can present within 24–48 hours with pain out of proportion to the wound appearance, bronze or dusky skin, crepitus, bullae and systemic toxicity. It requires immediate radical debridement.
- **Anastomotic or bowel injury** after a difficult adhesiolysis may declare itself early with peritonism and tachycardia.
- **Aspiration** during induction or emergence causes chemical pneumonitis within hours.
- **Transfusion reaction** occurs during or shortly after transfusion; stop the transfusion and check the identity of the unit and the patient.
- **Malignant hyperthermia**, a pharmacogenetic disorder triggered by volatile anaesthetics and suxamethonium, presents intraoperatively or in recovery with rising end-tidal carbon dioxide, muscle rigidity, tachycardia and a late rapid rise in temperature. Treatment is to stop the trigger agents, hyperventilate with 100% oxygen, give dantrolene 2.5 mg/kg intravenously, repeated up to about 10 mg/kg, cool actively, and treat hyperkalaemia and acidosis.`,
        },
        {
          title: `A rational fever work-up`,
          content: `Investigations should follow the history and examination. A reasonable approach is:

1. Read the operation note and ask what complication this operation is known for.
2. Examine the chest, abdomen, wound, every line and catheter site, the calves and the skin.
3. Check full blood count, CRP and its trend, urea, electrolytes and creatinine, and, in endemic areas, a malaria parasite test.
4. Take blood cultures when there are rigors, a high or persistent fever (many units use 38.5 °C or more) or suspected sepsis, ideally before antibiotics.
5. Send urine for microscopy and culture only if there is a catheter or urinary symptoms; asymptomatic bacteriuria in a catheterised patient does not need treatment.
6. Request a chest radiograph if there are respiratory signs or hypoxaemia.
7. Request ultrasound or contrast-enhanced CT of the abdomen when a collection or leak is suspected, generally after the fifth day or earlier if the patient is unwell.
8. Remove or change any line that is not needed or is inflamed, and send the tip for culture.

Do not start antibiotics for a fever alone in a well patient; treat a proven or strongly suspected source. A swinging fever with a persistently rising CRP after the third day is an intra-abdominal collection or leak until imaging proves otherwise.`,
        },
      ],
    },
    {
      title: `Postoperative Haemorrhage`,
      content: `Bleeding is the complication most likely to kill quickly and most likely to need return to theatre. It is classified by its timing:

| Type | Timing | Cause | Typical management |
| --- | --- | --- | --- |
| Primary | During the operation | Inadequate haemostasis, vessel injury | Recognised and controlled in theatre |
| Reactionary | Within 24 hours | Slipped ligature, dislodged clot as blood pressure recovers, vasodilatation on rewarming, coughing or vomiting | Resuscitation and usually re-exploration |
| Secondary | 7–14 days | Infection eroding a vessel, pressure necrosis from a drain, malignancy | Treat infection; packing, embolisation or ligation |

Reactionary haemorrhage is classically seen after thyroidectomy, tonsillectomy, haemorrhoidectomy and procedures on vascular organs such as the spleen and liver. A neck haematoma after thyroidectomy is an airway emergency: open the skin and strap muscle sutures at the bedside to decompress the trachea before returning to theatre. Secondary haemorrhage is typical of infected wounds, pancreatic necrosis with pseudoaneurysm formation, and amputations through infected tissue.`,
      subsections: [
        {
          title: `Recognising bleeding`,
          content: `The signs of bleeding are those of hypovolaemia, and the elderly, the beta-blocked and the well-analgesed patient may show them late:

- Rising heart rate, falling pulse pressure, then hypotension
- Rising respiratory rate, cool peripheries, prolonged capillary refill, falling urine output
- Restlessness, anxiety, pallor and thirst
- Blood in drains, through the wound or nasogastric tube, or as melaena; distension of the abdomen or a tense swelling under the wound

A drain is reassuring only when it is working. A blocked drain can coexist with massive intra-abdominal bleeding. The haemoglobin falls late, because haemodilution takes hours; a normal early haemoglobin does not exclude major blood loss. Point-of-care ultrasound to look for free fluid, and a lactate and base deficit, are useful adjuncts.`,
        },
        {
          title: `Managing postoperative bleeding`,
          content: `Management runs in parallel, not in sequence:

1. Call for senior help early; inform anaesthesia and theatre.
2. Two large-bore cannulae; send blood for full blood count, coagulation screen, fibrinogen, crossmatch and blood gas with lactate.
3. Resuscitate with blood products in preference to large volumes of crystalloid; in massive haemorrhage activate the major haemorrhage protocol with red cells, plasma and platelets in a balanced ratio, and correct fibrinogen and calcium.
4. Keep the patient warm; hypothermia, acidosis and coagulopathy form a lethal triad.
5. Review the drug chart: stop anticoagulants and antiplatelets, and reverse where indicated (protamine for heparin, vitamin K and prothrombin complex concentrate for warfarin, specific reversal agents for direct oral anticoagulants where available).
6. Consider tranexamic acid for surgical bleeding, recognising that evidence is strongest for trauma and obstetric haemorrhage and that it does not help gastrointestinal bleeding.
7. Decide on the method of control: return to theatre for a surgical bleed in an unstable patient; angiographic embolisation where interventional radiology is available and the patient can be stabilised; endoscopic therapy for anastomotic or staple-line bleeding in the gut.

The decision to re-explore should not wait for the haemoglobin to fall or for a coagulopathy to be corrected that is being caused by ongoing loss. A patient who needs continuing transfusion to maintain blood pressure after surgery needs the source controlled.`,
        },
      ],
    },
    {
      title: `Respiratory Complications`,
      content: `Postoperative pulmonary complications are among the commonest causes of morbidity and prolonged stay, especially after upper abdominal and thoracic surgery. General anaesthesia reduces functional residual capacity, causes dependent atelectasis within minutes of induction, impairs mucociliary clearance and blunts the response to hypoxia and hypercapnia. Upper abdominal incisions reduce diaphragmatic function and vital capacity for several days, and pain prevents deep breathing and coughing. Opioids depress ventilation and cough.

| Complication | Timing | Features | Management |
| --- | --- | --- | --- |
| Atelectasis | Hours to day 2 | Tachypnoea, reduced basal air entry, bronchial breathing, mild hypoxaemia | Analgesia, sitting up, deep breathing, incentive spirometry, physiotherapy |
| Aspiration pneumonitis | Hours | Sudden hypoxaemia, wheeze, infiltrates in dependent segments | Oxygen, suction, supportive care; antibiotics only if infection develops |
| Hospital-acquired pneumonia | Day 3 onwards | Fever, purulent sputum, new infiltrate, leucocytosis | Cultures, antibiotics per local protocol, physiotherapy |
| Acute respiratory distress syndrome | Often after sepsis | Bilateral infiltrates, severe hypoxaemia not explained by heart failure | Intensive care, lung-protective ventilation, treat the cause |
| Pulmonary embolism | Days 5–10 typically | Sudden dyspnoea, pleuritic pain, tachycardia, hypoxaemia | See venous thromboembolism section |
| Pneumothorax | After central line, thoracic or upper abdominal surgery | Unilateral reduced breath sounds, hyper-resonance | Aspiration or chest drain; immediate decompression if tension |
| Pleural effusion | Days 2–5 | Stony dullness; sympathetic after upper abdominal surgery or subphrenic collection | Treat cause; tap if large or infected |`,
      subsections: [
        {
          title: `Prevention of pulmonary complications`,
          content: `Prevention starts before the operation and is more effective than treatment:

- Stop smoking, ideally at least 4–8 weeks before elective surgery; even shorter abstinence reduces carboxyhaemoglobin.
- Optimise asthma and chronic obstructive pulmonary disease; treat chest infections before elective surgery.
- Teach deep-breathing exercises and coughing with the wound supported before surgery.
- Use regional anaesthesia and epidural or wound-catheter analgesia where appropriate, multimodal analgesia to reduce opioid requirements, and full reversal of neuromuscular blockade.
- Nurse the patient sitting up, mobilise from the first postoperative day and give chest physiotherapy to those at high risk.
- Avoid routine nasogastric tubes after abdominal surgery; they increase pulmonary complications and should be placed only for a clear indication.
- Prevent aspiration in emergency surgery with rapid-sequence induction and gastric decompression in obstruction.

Incentive spirometry is widely used and harmless, but trial evidence that it reduces pulmonary complications on its own is weak; it works best as part of a bundle with mobilisation, analgesia and physiotherapy.`,
        },
        {
          title: `Assessing the breathless postoperative patient`,
          content: `A structured approach separates the main causes quickly:

1. Look at the patient: respiratory rate, work of breathing, colour, conscious level, position of drains and tubes.
2. Give oxygen and check saturations and an arterial blood gas; a type 2 respiratory failure picture suggests opioid narcosis, residual neuromuscular block, exhaustion or chronic lung disease.
3. Examine the chest for unilateral signs (pneumothorax, collapse, effusion), bilateral crackles (pulmonary oedema, ARDS) or wheeze (aspiration, bronchospasm, anaphylaxis, heart failure).
4. Check the fluid balance; postoperative pulmonary oedema from fluid overload is common, especially in the elderly and those with renal or cardiac disease.
5. Request a chest radiograph, ECG and, where available, troponin and CT pulmonary angiography if embolism is possible.
6. Consider opioid toxicity (pinpoint pupils, slow respiratory rate, drowsiness) and reverse with naloxone 100–200 micrograms intravenously, titrated, remembering that its effect is shorter than that of most opioids.

Abdominal causes of breathlessness are easily missed: a subphrenic abscess, tense abdominal distension or abdominal compartment syndrome splints the diaphragm.`,
        },
      ],
    },
    {
      title: `Cardiovascular Complications`,
      content: `Cardiovascular events are a leading cause of death after noncardiac surgery. The surgical stress response increases myocardial oxygen demand through tachycardia and hypertension, while hypotension, anaemia, hypoxaemia and a hypercoagulable state reduce supply. Plaque rupture also occurs, but most postoperative myocardial ischaemia is due to supply–demand mismatch.`,
      subsections: [
        {
          title: `Myocardial injury and infarction`,
          content: `The VISION study showed that elevated postoperative troponin, even without symptoms, is strongly associated with 30-day mortality. **Myocardial injury after noncardiac surgery (MINS)** is defined as a troponin rise judged to be of ischaemic origin within 30 days of surgery, with or without symptoms or ECG changes. Most events occur within the first 48–72 hours, and most patients have no chest pain because of analgesia and sedation. The older teaching that infarction "peaks on the third day" reflects this early window; the practical point is that ischaemia is commonly silent and early.

Features that should prompt an ECG and troponin include unexplained tachycardia, hypotension, breathlessness, pulmonary oedema, new arrhythmia, confusion, or nausea and sweating. Management involves the cardiology team and includes:

- Oxygen if hypoxaemic, correction of anaemia, hypovolaemia, hypotension and pain
- Aspirin and a statin for most patients, balanced against bleeding risk
- Full anticoagulation and dual antiplatelet therapy only after discussion with the surgeon about bleeding risk
- Coronary angiography for ST-elevation infarction or ongoing ischaemia when available and when bleeding risk allows

Routine preoperative initiation of beta-blockers in high doses on the day of surgery is harmful (POISE trial: fewer infarctions but more strokes and deaths), and patients already taking beta-blockers should continue them.`,
        },
        {
          title: `Arrhythmias, hypotension and hypertension`,
          content: `**New atrial fibrillation** is the commonest postoperative arrhythmia, particularly after thoracic and oesophageal surgery and in the elderly. It is often a sign of something else: sepsis, an anastomotic leak, hypovolaemia, hypoxaemia, electrolyte disturbance (especially hypokalaemia and hypomagnesaemia), pain or fluid overload. Look for the cause first. Correct potassium to 4.0–5.0 mmol/L and magnesium; give a rate-controlling agent such as a beta-blocker if the blood pressure allows; amiodarone (300 mg intravenously over 20–60 minutes, then 900 mg over 24 hours through a central line where possible) is used when rhythm control is needed; and synchronised DC cardioversion is required for atrial fibrillation with shock. Anticoagulation for atrial fibrillation persisting beyond 48 hours is weighed against surgical bleeding risk using CHA2DS2-VASc.

**Hypotension** is usually hypovolaemia (bleeding or inadequate replacement), vasodilatation from epidural or sepsis, or cardiac failure. Assess perfusion, not just the blood pressure; a passive leg raise or small fluid challenge helps separate preload responsiveness from pump failure.

**Hypertension** after surgery is usually due to pain, anxiety, urinary retention, hypoxaemia or hypercapnia, or omission of regular antihypertensives. Treat the cause first; restart the patient's usual medicines as soon as possible.

**Heart failure** results from fluid overload, ischaemia or arrhythmia. Restrict fluids, give oxygen and a loop diuretic such as furosemide 40 mg intravenously, and look for the precipitant.`,
        },
      ],
    },
    {
      title: `Venous Thromboembolism`,
      content: `Deep vein thrombosis and pulmonary embolism are covered in depth in the dedicated library article on venous thromboembolism; this section highlights what every postoperative reviewer must do. Virchow's triad is fully expressed after surgery: venous stasis from immobility and anaesthesia, endothelial injury, and hypercoagulability from the stress response, malignancy, sepsis and dehydration. Without prophylaxis, the incidence of DVT after major general or orthopaedic surgery is high, and fatal pulmonary embolism remains a leading preventable cause of hospital death.

Risk assessment should be documented on admission and repeated after surgery. The **Caprini** score is widely used in surgical patients; NICE guidance uses a simpler checklist of patient and procedure factors balanced against bleeding risk. Major risk factors include malignancy, previous VTE, major abdominal or pelvic surgery, hip or knee arthroplasty, hip fracture, prolonged immobility, obesity, pregnancy and the puerperium, oestrogen therapy, sepsis and thrombophilia.`,
      subsections: [
        {
          title: `Prophylaxis`,
          content: `| Method | Details | Notes |
| --- | --- | --- |
| Early mobilisation and hydration | From the first postoperative day where possible | Applies to every patient |
| Graduated compression stockings | Correctly sized, worn day and night | Avoid in peripheral arterial disease, neuropathy and leg ulcers |
| Intermittent pneumatic compression | During and after surgery | Useful where anticoagulants are contraindicated |
| Low-molecular-weight heparin | Enoxaparin 40 mg subcutaneously once daily (20 mg in severe renal impairment); first dose usually 6–12 hours after surgery | Standard pharmacological agent; adjust for weight and renal function |
| Unfractionated heparin | 5,000 units subcutaneously 8–12 hourly | Preferred in severe renal impairment when monitoring is limited |
| Fondaparinux and direct oral anticoagulants | Used in orthopaedic practice | Follow product guidance and local protocols |

Duration is generally until the patient is fully mobile; extended prophylaxis for 28 days is recommended after major abdominal or pelvic surgery for cancer and after hip arthroplasty or hip fracture surgery. Guidelines differ slightly in the timing of the first dose and in duration for other operations, so follow the local protocol and document the decision.`,
        },
        {
          title: `Diagnosis and treatment`,
          content: `DVT presents with calf pain, swelling, warmth and pitting oedema, but many are clinically silent. Pulmonary embolism may present as sudden breathlessness, pleuritic pain, haemoptysis, unexplained tachycardia or new atrial fibrillation, hypoxaemia, collapse or cardiac arrest. Postoperative D-dimer is almost always raised and is therefore of little diagnostic value in the first weeks after surgery. Diagnosis relies on clinical probability (for example the Wells score), compression duplex ultrasound for DVT, and CT pulmonary angiography for PE; an ECG and echocardiogram help in the unstable patient.

Treatment is anticoagulation: enoxaparin 1 mg/kg subcutaneously twice daily or 1.5 mg/kg once daily, or unfractionated heparin infusion when bleeding risk is high or surgery may be needed, followed by an oral agent for at least three months for a provoked event. Massive PE with shock may need systemic thrombolysis, which carries a major bleeding risk in the early postoperative period; catheter-directed therapy or surgical embolectomy are alternatives where available. An inferior vena cava filter is reserved for proximal DVT or PE when anticoagulation is absolutely contraindicated.`,
        },
      ],
    },
    {
      title: `Wound Complications`,
      content: `Wound complications are the commonest complications in many Nigerian surgical series, particularly after emergency laparotomy for contaminated conditions. They range from a trivial seroma to a burst abdomen with evisceration.

| Complication | Timing | Features | Management |
| --- | --- | --- | --- |
| Haematoma | First 48 hours | Swelling, bruising, blood-stained discharge | Small: observe; large or expanding: evacuate and secure haemostasis |
| Seroma | Days 5–10 | Fluctuant painless swelling, clear yellow fluid; common after mastectomy, hernia repair and axillary dissection | Aspirate under aseptic technique if symptomatic; most resolve |
| Surgical site infection | Days 5–7 onwards | Erythema, warmth, induration, pus, pain | Open and drain; antibiotics if cellulitis or systemic features |
| Wound dehiscence | Days 5–10 typically | Serosanguinous discharge, sudden give in the wound | Cover, resuscitate, return to theatre for closure |
| Incisional hernia | Months to years | Bulge on straining | Elective repair, often with mesh |
| Hypertrophic scar and keloid | Weeks to months | Raised scar; keloid extends beyond the wound | Pressure, silicone, steroid injection, revision |`,
      subsections: [
        {
          title: `Surgical site infection`,
          content: `The CDC classifies SSI by depth:

- **Superficial incisional:** skin and subcutaneous tissue, within 30 days.
- **Deep incisional:** fascia and muscle, within 30 days, or 90 days if an implant was placed.
- **Organ or space:** any part of the anatomy opened or manipulated, such as an intra-abdominal abscess or empyema.

Risk rises with the wound contamination class.

| Class | Definition | Approximate SSI risk (classical figures) |
| --- | --- | --- |
| Clean | No hollow viscus entered, no inflammation (hernia repair, thyroidectomy) | About 1–2% |
| Clean-contaminated | Hollow viscus entered under controlled conditions (elective cholecystectomy, bowel resection) | Under 10% |
| Contaminated | Gross spillage, acute non-purulent inflammation, open fresh trauma | About 15–20% |
| Dirty | Pus, perforated viscus, old traumatic wounds | Up to 40% |

Prevention follows the WHO and CDC guidelines: treat remote infections, avoid hair removal or use clippers rather than razors, give prophylactic antibiotics before incision (WHO says within 120 minutes, and most protocols aim for the 60 minutes before incision for agents such as cefazolin or ceftriaxone, with a repeat dose for long operations or heavy blood loss) and do not continue them after the operation, prepare the skin with alcohol-based chlorhexidine, maintain normothermia and glycaemic control, change gloves and instruments before closure in contaminated cases, and consider delayed primary closure for dirty wounds. The main treatment of an established SSI is to open the wound, drain pus and allow healing by secondary intention or delayed closure; antibiotics are added for spreading cellulitis, systemic features or immunocompromise. Negative-pressure wound therapy is useful for large open wounds where available.`,
        },
        {
          title: `Abdominal wound dehiscence`,
          content: `Dehiscence is partial or complete separation of the layers of the abdominal wall; when the fascia fails completely and bowel protrudes it is a **burst abdomen**. It usually occurs between the fifth and tenth postoperative days. The classic warning sign is a serosanguinous, "salmon-pink" discharge from the wound, which represents peritoneal fluid tracking through a fascial defect. The patient may feel something "give" on coughing.

Risk factors are both patient-related (malnutrition, hypoalbuminaemia, anaemia, obesity, jaundice, uraemia, diabetes, malignancy, steroids, chronic cough, ascites) and technical (poor suture technique, too few or too tight bites, wound infection, emergency surgery, raised intra-abdominal pressure). The most important technical factor is the method of closure: a continuous mass closure with a slowly absorbable monofilament suture, with a suture length to wound length ratio of at least 4:1 and small bites of about 5 mm placed 5 mm apart, reduces incisional hernia (the STITCH trial) and is the standard recommended to prevent dehiscence.

Management of a burst abdomen:

1. Reassure the patient and lie them flat with knees flexed.
2. Cover the bowel with sterile moist saline packs or a sterile plastic bag.
3. Resuscitate, give analgesia and antibiotics, insert a nasogastric tube.
4. Return to theatre for washout and closure, using interrupted or continuous mass closure, with or without tension-relieving sutures; if the fascia cannot be closed safely, use a temporary abdominal closure or allow a planned ventral hernia.

Mortality is substantial because dehiscence often reflects underlying sepsis, a leak or profound malnutrition, which must be sought and treated at the same time.`,
        },
      ],
    },
    {
      title: `Gastrointestinal Complications`,
      content: `After abdominal surgery, the gut is both the organ operated upon and a frequent source of complications. The common problems are nausea and vomiting, ileus, early postoperative obstruction, anastomotic leak, intra-abdominal collections, enterocutaneous fistula, stoma complications, stress ulceration and Clostridioides difficile infection.

**Postoperative nausea and vomiting** affects a large minority of patients; risk factors include female sex, non-smoking, a history of motion sickness or previous postoperative vomiting, and postoperative opioids (the Apfel score). Prevention with multimodal antiemetics such as ondansetron and dexamethasone, and opioid-sparing analgesia, is more effective than treatment.`,
      subsections: [
        {
          title: `Ileus versus early postoperative obstruction`,
          content: `Some delay in return of gut function is normal after laparotomy: the small bowel recovers within hours, the stomach in about 24–48 hours and the colon in 48–72 hours. **Postoperative ileus** becomes prolonged when it lasts beyond about four or five days. It is a functional failure of peristalsis promoted by opioids, bowel handling, electrolyte disturbances (hypokalaemia, hypomagnesaemia, hyponatraemia), retroperitoneal haematoma and intra-abdominal sepsis.

| Feature | Paralytic ileus | Early mechanical obstruction |
| --- | --- | --- |
| Onset | Continuous from surgery | Often after initial return of function |
| Pain | Mild, diffuse discomfort | Colicky, may become constant if strangulated |
| Bowel sounds | Absent or reduced | Hyperactive, tinkling (may be absent late) |
| Distension | Generalised | Proximal to obstruction |
| Imaging | Gas throughout small and large bowel | Dilated loops with a transition point on CT |
| Usual cause | Opioids, electrolyte disturbance, sepsis | Adhesions, internal hernia, port-site or fascial herniation, anastomotic narrowing |

Management of ileus is supportive: nasogastric decompression only if vomiting, intravenous fluids, correction of potassium and magnesium, reduction of opioids, early mobilisation, and a search for underlying sepsis or a leak, which is the cause the clinician must not miss. Most early adhesive obstructions resolve with conservative management, but signs of strangulation (constant pain, peritonism, fever, tachycardia, rising lactate) or a closed-loop obstruction on CT demand early re-exploration.

**Acute colonic pseudo-obstruction** (Ogilvie syndrome) occurs in the elderly, after orthopaedic and pelvic surgery and in the critically ill. A caecal diameter above about 10–12 cm carries a risk of perforation. Treat the cause, decompress, and consider neostigmine 2 mg intravenously over several minutes with cardiac monitoring and atropine available; colonoscopic decompression is an alternative.`,
        },
        {
          title: `Anastomotic leak`,
          content: `Anastomotic leak is the most feared complication of gastrointestinal surgery, carrying high morbidity and mortality. Leak rates are higher for oesophageal and low rectal anastomoses than for small bowel or ileocolic anastomoses. Risk factors include malnutrition, anaemia, steroids, smoking, diabetes, emergency surgery, peritonitis, a low rectal anastomosis, preoperative radiotherapy, tension, poor blood supply and long operating time.

Leaks typically present between the fifth and eighth postoperative days, though early leaks within 48 hours usually reflect a technical failure. Features include:

- Failure to progress as expected, prolonged ileus, unexplained tachycardia or new atrial fibrillation
- Fever, abdominal pain, peritonism, rising CRP and white cell count
- Enteric content or pus in a drain or through the wound
- Confusion, oliguria, respiratory deterioration or frank septic shock

A CRP above about 150 mg/L on the third or fourth postoperative day after colorectal surgery should prompt evaluation; a low and falling CRP has a high negative predictive value and supports safe discharge in enhanced recovery programmes. Contrast-enhanced CT is the investigation of choice, showing free fluid, gas, collections or contrast extravasation.

Management depends on the patient's physiology, not just the image:

| Situation | Management |
| --- | --- |
| Small contained leak, patient stable | Antibiotics, bowel rest, nutritional support, percutaneous drainage of any collection |
| Generalised peritonitis or septic shock | Resuscitation, antibiotics and urgent relaparotomy: take down the anastomosis and exteriorise as a stoma (Hartmann procedure or end stoma with mucous fistula); defunctioning and drainage in selected cases |
| Low rectal leak with defunctioning stoma | Often managed with drainage, sometimes transanal or endoscopic vacuum therapy |
| Oesophageal leak | Specialist management: drainage, stenting or reoperation depending on size and sepsis |`,
        },
        {
          title: `Collections, fistulae and other gut complications`,
          content: `**Intra-abdominal abscesses** form in the pelvis, subphrenic and subhepatic spaces and between loops of bowel, especially after peritonitis. They present with swinging fever, persistent ileus, diarrhoea or tenesmus (pelvic abscess) and a rising CRP. Ultrasound or CT confirms the diagnosis; percutaneous drainage is the treatment of choice where expertise exists, with open drainage when it does not or when multiple loculations exist.

**Enterocutaneous fistula** is a common sequel of leaks and of typhoid perforation repair in our setting. The management follows the SNAP sequence: control of **S**epsis and skin protection, **N**utrition, definition of the **A**natomy, and a **P**lan for definitive surgery once the patient is well, usually after several months. This is covered in a separate library article.

**Stoma complications** are frequent after emergency surgery and should be checked at every review:

| Complication | Timing | Features and action |
| --- | --- | --- |
| Ischaemia and necrosis | First 24–72 hours | Dusky, dark or black mucosa; pass a lubricated test tube with a torch into the stoma to see how deep the ischaemia goes; necrosis below the fascia needs urgent refashioning |
| Retraction | Early or late | Stoma sinks below skin level, leakage and skin damage; often from tension or obesity |
| High output | Usually ileostomy, first weeks | Output above about 1.5–2 L/day causes dehydration, hypokalaemia, hypomagnesaemia and AKI; restrict hypotonic drinks, give oral rehydration solution, loperamide and a proton pump inhibitor |
| Peristomal skin injury | Any time | Leakage of effluent; refit the appliance and protect the skin |
| Parastomal hernia and prolapse | Months to years | Bulge or protrusion, appliance problems; repair if symptomatic |

**Stress ulceration** is prevented in high-risk critically ill patients (mechanical ventilation, coagulopathy) with a proton pump inhibitor or H2 antagonist, while routine use in low-risk ward patients should be avoided because it increases pneumonia and C. difficile risk. **Clostridioides difficile infection** follows antibiotic exposure and presents with diarrhoea, fever and abdominal pain; severe cases progress to toxic megacolon. Treat with oral vancomycin or fidaxomicin, stop unnecessary antibiotics and isolate the patient.`,
        },
      ],
    },
    {
      title: `Renal and Urinary Complications`,
      content: `Oliguria in the first 24 hours after surgery is common and partly physiological, as antidiuretic hormone and aldosterone are secreted in response to surgical stress. However, persistent oliguria may signal hypovolaemia, sepsis or acute kidney injury, and acute kidney injury after surgery is independently associated with higher mortality.`,
      subsections: [
        {
          title: `Acute kidney injury`,
          content: `The KDIGO definition and staging are used internationally.

| Stage | Serum creatinine | Urine output |
| --- | --- | --- |
| 1 | Rise of 26.5 µmol/L (0.3 mg/dL) or more within 48 hours, or 1.5–1.9 times baseline within 7 days | Below 0.5 mL/kg/h for 6–12 hours |
| 2 | 2.0–2.9 times baseline | Below 0.5 mL/kg/h for 12 hours or more |
| 3 | 3.0 times baseline or more, or creatinine 353.6 µmol/L (4.0 mg/dL) or more, or start of renal replacement therapy | Below 0.3 mL/kg/h for 24 hours or more, or anuria for 12 hours or more |

Causes are classified as prerenal (hypovolaemia, bleeding, sepsis, cardiac failure, abdominal compartment syndrome), renal (acute tubular injury from prolonged hypoperfusion, sepsis, nephrotoxins such as aminoglycosides, NSAIDs, contrast, rhabdomyolysis) and postrenal (catheter blockage, urinary retention, ureteric injury after pelvic surgery).

An approach to the oliguric patient:

1. Check the catheter: flush it or replace it if blocked; scan the bladder if there is no catheter.
2. Assess volume status: heart rate, blood pressure, capillary refill, mucous membranes, jugular venous pressure, fluid balance and drain losses.
3. If hypovolaemic, give a fluid challenge of 250–500 mL balanced crystalloid and reassess; do not give repeated boluses to a patient who is not fluid responsive.
4. Stop nephrotoxins (NSAIDs, ACE inhibitors, angiotensin receptor blockers, aminoglycosides) and adjust drug doses for renal function.
5. Measure urea, creatinine, potassium and bicarbonate, and perform urinalysis.
6. Look for an intra-abdominal cause: sepsis, a leak, or raised intra-abdominal pressure measured through the bladder.
7. Refer for renal replacement therapy for refractory hyperkalaemia, severe acidosis, fluid overload with pulmonary oedema, uraemic complications or certain toxins.

Furosemide may increase urine output but does not improve renal outcome and should not be used to "treat" oliguria in a hypovolaemic patient.`,
        },
        {
          title: `Hyperkalaemia: an emergency on the ward`,
          content: `Postoperative hyperkalaemia arises from AKI, tissue necrosis, reperfusion, massive transfusion, rhabdomyolysis and drugs. Potassium above 6.5 mmol/L or any hyperkalaemia with ECG changes (peaked T waves, broad QRS, loss of P waves) is an emergency:

- Protect the myocardium with calcium gluconate 10%, 30 mL intravenously over 5–10 minutes (some protocols use 10 mL, repeated as needed), or calcium chloride via a central line.
- Shift potassium into cells with 10 units of soluble insulin in 25 g of glucose intravenously (for example 50 mL of 50% glucose), with glucose monitoring for hypoglycaemia, and nebulised salbutamol 10–20 mg.
- Remove potassium from the body with treatment of the cause, potassium binders and dialysis where needed.

Guidelines differ in the calcium dose and glucose volume; follow the local protocol.`,
        },
        {
          title: `Urinary retention and catheter-associated infection`,
          content: `**Acute urinary retention** is common after spinal anaesthesia, hernia and anorectal surgery, in elderly men with prostatic enlargement, and with opioids and anticholinergic drugs. Pain, immobility and constipation contribute. It presents with suprapubic discomfort, restlessness, hypertension and an inability to void despite a full bladder; a bladder scanner, where available, confirms a volume above about 500–600 mL. Encourage voiding (sitting or standing, privacy, analgesia), then catheterise. An alpha-blocker such as tamsulosin 400 micrograms orally once daily may help a trial without catheter in men with prostatic symptoms.

**Catheter-associated urinary tract infection** is one of the commonest hospital-acquired infections. The risk increases with each day the catheter remains, so the single most effective prevention is to avoid unnecessary catheters and remove them promptly. Asymptomatic bacteriuria in a catheterised patient should not be treated; treat symptomatic infection after sending a sample taken from a newly inserted catheter or the sampling port.`,
        },
      ],
    },
    {
      title: `Neurological, Metabolic and Skin Complications`,
      content: `These complications receive less attention than leaks and bleeding but contribute greatly to prolonged stay, loss of independence and death, especially in older patients.`,
      subsections: [
        {
          title: `Postoperative delirium`,
          content: `Delirium is an acute, fluctuating disturbance of attention and cognition. It is common after emergency surgery and hip fracture in the elderly and is associated with increased mortality, longer stay, institutionalisation and long-term cognitive decline. It may be hyperactive (agitation), hypoactive (drowsy and withdrawn, the form most often missed) or mixed.

Screen with a validated tool such as the **Confusion Assessment Method (CAM)** or the 4AT. Then look for the precipitant, which is very often a complication in disguise:

- Hypoxaemia, hypercapnia, hypoglycaemia, hyponatraemia, hypercalcaemia
- Sepsis (including leak, pneumonia and urinary infection), dehydration, AKI
- Drugs: opioids, benzodiazepines, anticholinergics, steroids, and withdrawal from alcohol or sedatives
- Pain, urinary retention, constipation, sleep deprivation, sensory loss, unfamiliar surroundings
- Stroke and myocardial infarction

Non-drug measures are the mainstay: orientation, glasses and hearing aids, family presence, sleep hygiene, mobilisation, hydration and avoidance of unnecessary lines and catheters. Low-dose haloperidol (0.5–1 mg orally or intramuscularly) may be used for distressed patients who pose a risk to themselves, but it should be avoided in Parkinson's disease and Lewy body dementia. Alcohol withdrawal is treated with a benzodiazepine regimen and parenteral thiamine.`,
        },
        {
          title: `Electrolyte and glucose disturbances`,
          content: `**Hyponatraemia** is common after surgery because antidiuretic hormone secretion is increased; it is made worse by hypotonic fluids such as 5% dextrose given in large volumes, and children and premenopausal women are especially vulnerable to hyponatraemic encephalopathy. Use isotonic balanced crystalloid for replacement and monitor sodium daily in patients on intravenous fluids. Correct chronic hyponatraemia slowly, by no more than about 8–10 mmol/L in 24 hours, to avoid osmotic demyelination.

**Hypokalaemia** results from gastrointestinal losses (nasogastric aspirate, vomiting, diarrhoea, fistula, high-output stoma) and diuretics; it prolongs ileus and causes arrhythmias. Replace with potassium chloride, intravenously at no more than 10 mmol/h through a peripheral line in a ward setting, and check magnesium.

**Hyperglycaemia** follows the stress response and is common in diabetics and non-diabetics; poor glycaemic control increases SSI and other infections. Target a capillary glucose of about 6–10 mmol/L (some guidelines accept up to 12 mmol/L) using a variable-rate insulin infusion or subcutaneous basal-bolus regimen. Patients on long-term corticosteroids may develop **adrenal insufficiency** with hypotension that does not respond to fluids; give hydrocortisone and continue perioperative steroid cover.

**Refeeding syndrome** is a real risk in the malnourished patients common in our practice: those who present late with obstruction, fistula, malignancy or long periods of starvation. When feeding restarts, insulin drives phosphate, potassium and magnesium into cells, causing hypophosphataemia, arrhythmias, respiratory muscle weakness, heart failure, confusion and death, typically in the first few days of feeding. NICE guidance (CG32) advises giving thiamine and a vitamin B complex before and during the first days of feeding, starting at no more than about 10 kcal/kg/day in high-risk patients (5 kcal/kg/day in the extreme cases) and increasing slowly over 4–7 days, and checking and replacing phosphate, potassium and magnesium daily during that period.`,
        },
        {
          title: `Pressure injuries`,
          content: `Pressure injuries develop over bony prominences (sacrum, heels, trochanters, occiput in children) when tissue is compressed between bone and a surface. Risk factors are immobility, long operations, sedation, paralysis, malnutrition, moisture from incontinence, low blood pressure and old age. Risk assessment tools such as the Braden or Waterlow scores guide prevention.

| Stage (NPIAP) | Description |
| --- | --- |
| Stage 1 | Intact skin with non-blanchable erythema; may be hard to see in dark skin, so feel for warmth, firmness or pain |
| Stage 2 | Partial-thickness skin loss with exposed dermis |
| Stage 3 | Full-thickness skin loss; fat visible, no bone, tendon or muscle exposed |
| Stage 4 | Full-thickness skin and tissue loss with exposed fascia, muscle, tendon, ligament, cartilage or bone |
| Unstageable | Full-thickness loss obscured by slough or eschar |
| Deep tissue injury | Persistent non-blanchable deep red, maroon or purple discolouration |

Prevention includes regular repositioning (traditionally every two hours; NICE advises at least every 4 hours for those at high risk and every 6 hours for those at risk), pressure-redistributing mattresses, heel offloading, skin care, nutrition and padding in theatre. Established deep injuries need debridement, infection control, nutrition and, for selected patients, flap reconstruction.`,
        },
        {
          title: `Nerve injury, stroke and compartment syndrome`,
          content: `Peripheral nerve injury can follow positioning (ulnar nerve at the elbow, common peroneal nerve at the fibular neck in lithotomy, brachial plexus with arm abduction beyond 90 degrees) or direct operative damage. Document a neurological examination early so that new deficits are recognised. **Perioperative stroke** is uncommon after noncardiac surgery but more frequent after cardiac and carotid surgery and in patients with atrial fibrillation; a new focal deficit requires urgent imaging and stroke-team input. **Compartment syndrome** may follow lithotomy positioning in long pelvic operations, vascular reperfusion or limb trauma; pain out of proportion and pain on passive stretch are early signs, and the treatment is urgent fasciotomy.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Some patients have a different pattern of complications or present them differently, and the reviewer must adjust expectations accordingly.`,
      subsections: [
        {
          title: `Children and neonates`,
          content: `Children compensate for hypovolaemia with tachycardia and vasoconstriction until they suddenly decompensate; hypotension is a late, pre-arrest sign. Paediatric early warning scores use age-specific normal ranges. Neonates and infants are prone to hypothermia, hypoglycaemia and apnoea (especially ex-premature infants after general anaesthesia, who need apnoea monitoring overnight). Fluid prescriptions must be weight-based, using isotonic fluids with added glucose where needed, with daily electrolytes, because hyponatraemic encephalopathy after hypotonic fluids has caused preventable deaths. Wound dehiscence and incisional hernia are uncommon in children, while adhesive obstruction after laparotomy remains an important late complication.`,
        },
        {
          title: `The elderly and the frail`,
          content: `Older patients have reduced physiological reserve and present complications atypically: a leak may present as confusion or atrial fibrillation, and pneumonia as a fall. Frailty, measured with a tool such as the Clinical Frailty Scale, predicts complications and death better than age alone. Delirium, pressure injury, falls, urinary retention, constipation, aspiration and functional decline are particularly common. Prevention relies on comprehensive geriatric assessment, medicine review, early mobilisation, nutrition, and early discussion of goals of care, including ceilings of treatment, with the patient and family before complications arise.`,
        },
        {
          title: `Pregnancy and the puerperium`,
          content: `Pregnant women undergoing non-obstetric surgery (most often appendicectomy or cholecystectomy) face the combined risks of surgery and pregnancy. Physiological changes alter the picture: resting tachycardia, lower blood pressure, raised white cell count, dilutional anaemia and lower urea and creatinine. Pregnancy and the puerperium are strongly prothrombotic, so thromboprophylaxis with low-molecular-weight heparin is usually indicated. Left lateral tilt after 20 weeks prevents aortocaval compression; fetal monitoring and obstetric input are needed; and aspiration risk is increased because of delayed gastric emptying and reduced lower oesophageal sphincter tone. Preterm labour may complicate intra-abdominal sepsis.`,
        },
        {
          title: `Sickle cell disease, HIV and malnutrition`,
          content: `Patients with **sickle cell disease** risk vaso-occlusive crises, acute chest syndrome and stroke after surgery, precipitated by hypoxaemia, dehydration, hypothermia, acidosis and pain. Preoperative transfusion to a haemoglobin of about 100 g/L reduces complications before medium-risk surgery (the TAPS trial). Postoperative care requires oxygen, generous hydration, warmth, good analgesia, incentive spirometry and early mobilisation; new chest pain, fever, hypoxaemia and infiltrates suggest acute chest syndrome, which needs urgent escalation, antibiotics and often transfusion.

Patients with **HIV**, particularly with low CD4 counts, have higher rates of wound infection and delayed healing; antiretroviral therapy should be continued through the perioperative period. **Malnutrition** is common in patients who present late with obstruction, malignancy or chronic sepsis; it increases dehiscence, leak and infection rates. Screen every patient (for example with MUST) and start enteral feeding early whenever the gut works.`,
        },
      ],
    },
    {
      title: `Prevention Systems, Reoperation and Resource-Limited Practice`,
      content: `Most of the measures that prevent complications are simple, cheap and evidence-based. Their failure is usually a failure of systems rather than of knowledge.

- **The WHO Surgical Safety Checklist** reduced major complications and deaths across eight hospitals in high-, middle- and low-income countries in the study by Haynes and colleagues. It ensures that antibiotic prophylaxis is given on time, that blood loss is anticipated, that the correct patient and site are operated on and that swab and instrument counts are complete.
- **Enhanced recovery after surgery (ERAS)** pathways combine preoperative education, avoidance of prolonged fasting, carbohydrate loading, goal-directed fluids, normothermia, opioid-sparing analgesia, avoidance of routine drains and nasogastric tubes, early feeding and early mobilisation. They reduce complications and length of stay, and many components cost nothing.
- **Care bundles** for SSI, central lines, catheter-associated infection, ventilator-associated pneumonia and VTE convert evidence into routine.
- **Morbidity and mortality meetings and audit** close the loop: every death and every grade III or higher complication should be reviewed in a no-blame forum, graded with Clavien–Dindo, and lessons fed back into practice.`,
      subsections: [
        {
          title: `When to return to theatre`,
          content: `Delay in returning to theatre is a recurring theme in surgical deaths. Indications for relaparotomy include:

- Haemorrhage with haemodynamic instability or ongoing transfusion requirement
- Generalised peritonitis from leak or perforation
- Septic shock with a suspected abdominal source that cannot be drained percutaneously
- Strangulated or closed-loop obstruction
- Burst abdomen
- Abdominal compartment syndrome (intra-abdominal pressure above 20 mmHg with new organ dysfunction) not responding to medical measures
- Ischaemia of a stoma extending below the fascia

Two strategies exist for severe secondary peritonitis: **relaparotomy on demand**, in which the patient returns to theatre only when clinical deterioration warrants it, and **planned relaparotomy** every 36–48 hours. A Dutch randomised trial (the RELAP trial) found no difference in mortality or major morbidity, with fewer relaparotomies and lower costs in the on-demand group; on demand is now preferred where the patient can be closely monitored. Where monitoring is unreliable, the surgeon's threshold for planned re-look may reasonably be lower. **Damage control surgery** (abbreviated operation, temporary abdominal closure, resuscitation in intensive care, then definitive surgery) is used for the physiologically exhausted patient with acidosis, hypothermia and coagulopathy.`,
        },
        {
          title: `Practice in resource-limited settings`,
          content: `In many Nigerian and West African hospitals, the rescue capacity assumed by international guidelines is not available. Practical adaptations that save lives include:

- **Triage the level of care:** identify high-risk patients before surgery and place them in the nursing area with the best staffing, near the nursing station, with a documented observation frequency.
- **Make observations count:** a manual early warning score on a paper chart, with clear triggers and named responsibility, works well provided it is completed and acted on every time.
- **Use clinical examination and serial CRP or white cell count:** where CT is unavailable or delayed, a deteriorating patient with abdominal signs after laparotomy should be re-explored on clinical grounds rather than waiting for imaging that may never come.
- **Use bedside ultrasound:** point-of-care ultrasound can identify free fluid, collections, pleural effusions, a distended bladder and DVT.
- **Conserve blood:** meticulous haemostasis, tranexamic acid where indicated, correction of preoperative anaemia, and walking-donor protocols in emergencies.
- **Prevent SSI cheaply:** timely single-dose prophylaxis, clipping rather than shaving, alcoholic chlorhexidine, glove change before closure, delayed primary closure in dirty wounds and avoidance of prolonged postoperative antibiotics, which also limit antimicrobial resistance.
- **Treat malaria and malnutrition:** screen febrile patients for malaria and start nutritional support early.
- **Refer early:** for complications needing intensive care, dialysis or interventional radiology, transfer before the patient becomes too unstable to move.`,
        },
        {
          title: `Prognosis and communication`,
          content: `The prognosis of a complication depends on the patient's reserve, the speed of recognition and the adequacy of source control. Minor complications (Clavien–Dindo I–II) usually prolong stay without lasting harm; grade IV complications carry substantial mortality, especially in elderly or malnourished patients and in hospitals with limited intensive care. Complications also have long-term effects: patients who suffer a major complication have reduced long-term survival and quality of life even after recovering from the acute event.

When a complication occurs, open and honest communication (the duty of candour) is an ethical and professional obligation. The patient and family should be told what has happened, what is being done, and what the likely course is, by a senior member of the team. Clear documentation of the timeline, findings and decisions protects both the patient and the surgeon, and discussing the complication at the morbidity and mortality meeting helps the whole unit improve.`,
        },
      ],
    },
  ],

  keyPoints: [
    `A postoperative complication is a deviation from the expected course that is not inherent in the operation; grade it with Clavien–Dindo, which classifies by the treatment required.`,
    `Mortality after surgery is driven by failure to rescue: units differ less in complication rates than in how reliably they recognise and treat complications.`,
    `ASOS showed that African surgical patients have about twice the global average postoperative mortality, mostly after complications, despite being younger and lower-risk.`,
    `The stress response causes a fever, tachycardia, oliguria and raised CRP in the first 48–72 hours; it is the trajectory, not a single value, that signals a complication.`,
    `Respiratory rate is among the most sensitive and the most neglected of the vital signs; use an early warning score and escalate with SBAR.`,
    `Early postoperative fever is usually inflammatory; a fever after the third day with a rising CRP is a collection or leak until proven otherwise.`,
    `Reactionary haemorrhage occurs within 24 hours and usually needs re-exploration; secondary haemorrhage occurs at 7–14 days and is usually due to infection.`,
    `Most postoperative myocardial injury is silent and occurs in the first 48–72 hours; elevated troponin after noncardiac surgery predicts death.`,
    `New atrial fibrillation after surgery is often a marker of sepsis, leak, hypovolaemia or electrolyte disturbance; look for the cause.`,
    `A salmon-pink serosanguinous wound discharge around the fifth to tenth day heralds abdominal wound dehiscence.`,
    `Anastomotic leak typically presents on the fifth to eighth day; source control, not antibiotics alone, is the definitive treatment for generalised peritonitis.`,
    `Oliguria needs a structured assessment: check the catheter, assess volume, stop nephrotoxins, and do not give furosemide to the hypovolaemic patient.`,
    `Hypoactive delirium is common in older surgical patients and is the form most often missed; it is frequently the first sign of sepsis.`,
    `Prevention bundles (WHO checklist, ERAS, SSI and VTE bundles) and audit through morbidity and mortality meetings are cheap and effective.`,
  ],

  examTips: [
    `When asked to classify complications, give several axes: timing (immediate, early, late), general versus specific, system, and severity by Clavien–Dindo. Examiners reward structure.`,
    `Know the Clavien–Dindo grades precisely, including the distinction between IIIa (no general anaesthesia) and IIIb (under general anaesthesia), and IVa versus IVb.`,
    `For postoperative fever, present a time-based differential diagnosis and say which early fevers are dangerous (necrotising infection, early leak, transfusion reaction, malignant hyperthermia).`,
    `In a long case or viva on a patient deteriorating after laparotomy, state that you would resuscitate and look for a leak or collection, and say clearly when you would return the patient to theatre without waiting for imaging.`,
    `Be ready to compare paralytic ileus and early mechanical obstruction in a table, and to explain why most early adhesive obstruction is managed conservatively.`,
    `Know the technique of mass closure (suture length to wound length ratio of at least 4:1, small bites) and the immediate bedside management of a burst abdomen.`,
    `For Part II candidates, know the landmark evidence: Dindo 2004, VISION (troponin and mortality), POISE (beta-blockers), Haynes 2009 (WHO checklist), RELAP (on-demand relaparotomy) and ASOS.`,
  ],

  clinicalPearls: [
    `A heart rate that is higher on the third postoperative day than on the first is a warning sign; in a patient with an anastomosis, think of a leak.`,
    `Do not be reassured by a quiet drain: drains block, and they may sit away from the collection or the bleeding point.`,
    `New confusion in an elderly patient after abdominal surgery is a complication until proven otherwise; check oxygen, glucose, sodium and the abdomen before prescribing a sedative.`,
    `A CRP that is low and falling on the third or fourth day after colorectal surgery makes a leak unlikely and supports discharge; a CRP that is rising demands a search.`,
    `After thyroidectomy, a tense neck swelling with stridor is relieved by opening the wound at the bedside; do not wait for theatre.`,
    `In Nigeria, check for malaria in the febrile postoperative patient, but do not let a positive film stop you looking for a surgical cause.`,
    `Pain disproportionate to the appearance of a wound in the first 48 hours, with systemic toxicity, is necrotising infection; take the patient to theatre for debridement.`,
    `If you are wondering whether the patient needs to go back to theatre, discuss it with the consultant now; regret in surgery is more often about delay than about an unnecessary re-look.`,
  ],

  commonMistakes: [
    `Treating every early postoperative fever with antibiotics instead of examining the patient and identifying a source.`,
    `Attributing a fever after the third day to atelectasis and so missing an anastomotic leak or collection.`,
    `Waiting for the haemoglobin to fall before acting on a tachycardic, hypotensive patient after surgery; the haemoglobin lags behind blood loss.`,
    `Giving furosemide to an oliguric patient without assessing volume status and checking the catheter.`,
    `Prescribing large volumes of 5% dextrose or other hypotonic fluids after surgery, causing hyponatraemia, particularly in children.`,
    `Relying on CT to decide on relaparotomy in an unstable patient with peritonitis, or delaying re-exploration because imaging is not available.`,
    `Failing to record respiratory rate, or recording observations without calculating and acting on the early warning score.`,
    `Continuing prophylactic antibiotics for days after a clean or clean-contaminated operation, which increases resistance and C. difficile without reducing SSI.`,
    `Leaving urinary catheters and intravenous lines in place without a daily review of their need.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Dindo D, Demartines N, Clavien PA. Classification of surgical complications: a new proposal with evaluation in a cohort of 6336 patients and results of a survey. Ann Surg. 2004;240(2):205–213.`,
    `Clavien PA, Barkun J, de Oliveira ML, et al. The Clavien–Dindo classification of surgical complications: five-year experience. Ann Surg. 2009;250(2):187–196.`,
    `Deerenberg EB, Harlaar JJ, Steyerberg EW, et al. Small bites versus large bites for closure of abdominal midline incisions (STITCH): a double-blind, multicentre, randomised controlled trial. Lancet. 2015;386(10000):1254–1260.`,
    `Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Intensive Care Med. 2021;47(11):1181–1247.`,
    `National Institute for Health and Care Excellence. Nutrition support for adults: oral nutrition support, enteral tube feeding and parenteral nutrition (CG32). London: NICE; 2006.`,
    `Biccard BM, Madiba TE, Kluyts HL, et al. Perioperative patient outcomes in the African Surgical Outcomes Study: a 7-day prospective observational cohort study. Lancet. 2018;391(10130):1589–1598.`,
    `Ghaferi AA, Birkmeyer JD, Dimick JB. Variation in hospital mortality associated with inpatient surgery. N Engl J Med. 2009;361(14):1368–1375.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med. 2009;360(5):491–499.`,
    `Writing Committee for the VISION Study Investigators. Association of postoperative high-sensitivity troponin levels with myocardial injury and 30-day mortality among patients undergoing noncardiac surgery. JAMA. 2017;317(16):1642–1651.`,
    `POISE Study Group. Effects of extended-release metoprolol succinate in patients undergoing non-cardiac surgery (POISE trial): a randomised controlled trial. Lancet. 2008;371(9627):1839–1847.`,
    `van Ruler O, Mahler CW, Boer KR, et al. Comparison of on-demand vs planned relaparotomy strategy in patients with severe peritonitis: a randomized trial. JAMA. 2007;298(8):865–872.`,
    `World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. 2nd ed. Geneva: WHO; 2018.`,
    `Berríos-Torres SI, Umscheid CA, Bratzler DW, et al. Centers for Disease Control and Prevention guideline for the prevention of surgical site infection, 2017. JAMA Surg. 2017;152(8):784–791.`,
    `Kidney Disease: Improving Global Outcomes (KDIGO) Acute Kidney Injury Work Group. KDIGO Clinical Practice Guideline for Acute Kidney Injury. Kidney Int Suppl. 2012;2(1):1–138.`,
    `National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018, updated 2019.`,
    `Royal College of Physicians. National Early Warning Score (NEWS) 2: Standardising the assessment of acute-illness severity in the NHS. London: RCP; 2017.`,
    `Gustafsson UO, Scott MJ, Hubner M, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations: 2018. World J Surg. 2019;43(3):659–695.`,
    `Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.`,
    `Howard J, Malfroy M, Llewelyn C, et al. The Transfusion Alternatives Preoperatively in Sickle Cell Disease (TAPS) study: a randomised, controlled, multicentre clinical trial. Lancet. 2013;381(9870):930–938.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 52-year-old man undergoes laparotomy for a perforated duodenal ulcer. On the fifth postoperative day he develops pneumonia confirmed on chest radiograph and is treated with intravenous antibiotics on the ward, recovering fully. How should this complication be graded on the Clavien–Dindo classification?`,
      options: [`Grade I`, `Grade IIIa`, `Grade II`, `Grade IVa`, `Grade IIIb`],
      correctAnswer: 2,
      explanation: `Clavien–Dindo grades by the treatment required. Pharmacological treatment beyond antiemetics, antipyretics, analgesics, diuretics and electrolytes, such as antibiotics for pneumonia, is grade II. Grade I would apply if no such drugs were needed, for example a wound opened on the ward. Grade III requires a surgical, endoscopic or radiological intervention (IIIa without and IIIb with general anaesthesia). Grade IVa denotes single-organ failure needing intensive care, which did not occur here.`,
    },
    {
      id: 'q2',
      question: `A 34-year-old woman has a total thyroidectomy. Four hours later the nurse calls because she is restless with stridor and a tense, enlarging swelling in the neck. Her saturation is 91% on oxygen. What is the most appropriate immediate action?`,
      options: [
        `Open the skin and strap muscle sutures at the bedside to evacuate the haematoma`,
        `Arrange an urgent CT scan of the neck to confirm the diagnosis`,
        `Give intravenous calcium gluconate for suspected hypocalcaemia`,
        `Give nebulised adrenaline and intravenous dexamethasone and observe`,
        `Call the anaesthetist to attempt endotracheal intubation through the swollen neck before doing anything else`,
      ],
      correctAnswer: 0,
      explanation: `A tense neck swelling with stridor within hours of thyroidectomy is reactionary haemorrhage compressing the airway and venous drainage, causing laryngeal oedema. The immediate life-saving step is to open the wound, including the strap muscles, at the bedside to decompress, then return to theatre for haemostasis. Imaging wastes time. Hypocalcaemia causes perioral tingling and tetany, usually later, not a swelling. Nebulised adrenaline does not treat the cause, and intubation is harder and more dangerous before decompression.`,
    },
    {
      id: 'q3',
      question: `A 60-year-old man is on the ward 36 hours after an uncomplicated open inguinal hernia repair under general anaesthesia. His temperature is 37.9 °C, pulse 84/min, respiratory rate 16/min and saturation 97% on air. The wound is clean and his chest and calves are normal on examination. What is the most appropriate management?`,
      options: [
        `Start intravenous co-amoxiclav for presumed wound infection`,
        `Send blood cultures, urine culture and a chest radiograph`,
        `Request duplex ultrasound of both legs`,
        `Arrange CT of the abdomen and pelvis`,
        `Reassure, encourage mobilisation and deep breathing, and continue observation`,
      ],
      correctAnswer: 4,
      explanation: `A low-grade fever in the first 48 hours after surgery in a well patient with normal examination usually reflects the cytokine-mediated stress response. The appropriate response is observation, mobilisation and breathing exercises. Antibiotics without a source are inappropriate and promote resistance. A full septic screen is not justified by a temperature below 38 °C with no localising signs. Duplex scanning and CT are reserved for clinical signs of thrombosis or intra-abdominal complications, which are absent.`,
    },
    {
      id: 'q4',
      question: `A 64-year-old woman has an anterior resection with primary anastomosis for rectosigmoid cancer. On the sixth postoperative day she has a temperature of 38.6 °C, pulse 118/min, new atrial fibrillation and generalised abdominal tenderness. CRP has risen from 140 mg/L on day 3 to 290 mg/L. Blood pressure is 95/60 mmHg after a fluid bolus. What is the most likely diagnosis?`,
      options: [
        `Hospital-acquired pneumonia`,
        `Anastomotic leak`,
        `Pulmonary embolism`,
        `Clostridioides difficile colitis`,
        `Myocardial infarction with cardiogenic shock`,
      ],
      correctAnswer: 1,
      explanation: `A fever, tachycardia, new atrial fibrillation, abdominal tenderness and a rising CRP on the sixth day after a colorectal anastomosis is anastomotic leak until proven otherwise; this is the typical window. Pneumonia would give chest signs and would not explain peritonism. Pulmonary embolism causes tachycardia and AF but not generalised tenderness or such a high CRP. C. difficile colitis causes diarrhoea. Myocardial infarction may cause AF, but the abdominal findings point to a surgical source.`,
    },
    {
      id: 'q5',
      question: `The patient in the previous question has CT confirmation of a leak with free fluid and gas throughout the abdomen. She remains hypotensive despite 2 litres of crystalloid and is now on a low-dose vasopressor. What is the most appropriate definitive management?`,
      options: [
        `Broad-spectrum antibiotics and observation in intensive care`,
        `CT-guided percutaneous drainage of the largest collection`,
        `Endoscopic stenting of the anastomosis`,
        `Relaparotomy with washout, taking down the anastomosis and forming an end colostomy`,
        `Insertion of a loop ileostomy laparoscopically without abdominal washout`,
      ],
      correctAnswer: 3,
      explanation: `Generalised peritonitis with septic shock from an anastomotic leak needs urgent source control. A Hartmann-type procedure, taking down the anastomosis, washing out and forming an end colostomy, is the safest approach in an unstable patient. Antibiotics alone do not control the source. Percutaneous drainage suits a small contained collection in a stable patient, not diffuse contamination. Endoscopic stenting is not appropriate for a colorectal leak with shock. Defunctioning without washout leaves faecal contamination in place.`,
    },
    {
      id: 'q6',
      question: `A 45-year-old woman with a BMI of 38 and a serum albumin of 24 g/L underwent emergency laparotomy for typhoid ileal perforation. On the eighth postoperative day the nurse notes a large amount of salmon-pink serosanguinous fluid soaking the dressing. The skin sutures are intact. What is the most likely diagnosis?`,
      options: [
        `Impending abdominal wound dehiscence`,
        `Superficial surgical site infection`,
        `Wound seroma`,
        `Enterocutaneous fistula`,
        `Reactionary haemorrhage`,
      ],
      correctAnswer: 0,
      explanation: `Serosanguinous, salmon-pink discharge between the fifth and tenth days is the classic warning sign of fascial dehiscence, as peritoneal fluid tracks through the defect even when the skin is intact. Obesity, hypoalbuminaemia, emergency surgery and contamination are major risk factors. Superficial SSI produces erythema and pus. A seroma gives clear straw-coloured fluid and is uncommon in midline laparotomy wounds. A fistula discharges enteric content. Reactionary haemorrhage occurs within 24 hours.`,
    },
    {
      id: 'q7',
      question: `A 70-year-old man is 48 hours after an open right hemicolectomy. His heart rate is 118/min and irregular; ECG shows atrial fibrillation. Blood pressure is 128/76 mmHg, saturation 96% on air. He is comfortable with a soft abdomen. Potassium is 3.1 mmol/L. What is the most appropriate first step?`,
      options: [
        `Immediate synchronised DC cardioversion`,
        `Start therapeutic low-molecular-weight heparin`,
        `Correct potassium and magnesium and look for a precipitating cause`,
        `Give intravenous digoxin loading and discharge when rate controlled`,
        `Arrange urgent coronary angiography`,
      ],
      correctAnswer: 2,
      explanation: `New postoperative atrial fibrillation in a haemodynamically stable patient should prompt correction of electrolytes (potassium to 4.0–5.0 mmol/L and magnesium) and a search for triggers such as sepsis, leak, hypovolaemia or hypoxaemia. Rate control can then follow. DC cardioversion is reserved for haemodynamic instability. Full anticoagulation at 48 hours after bowel surgery carries bleeding risk and is considered only if AF persists. Digoxin alone is a weak rate-control agent, and angiography is not indicated without ischaemia.`,
    },
    {
      id: 'q8',
      question: `A 68-year-old diabetic man is 36 hours after open repair of a perforated sigmoid diverticulum. He has no chest pain but is tachycardic and slightly breathless. ECG shows new ST depression in the lateral leads and high-sensitivity troponin is markedly elevated. Which statement about this situation is most accurate?`,
      options: [
        `The absence of chest pain makes myocardial ischaemia unlikely`,
        `Troponin is unreliable after surgery and should be ignored`,
        `Postoperative myocardial infarction typically occurs around the second week`,
        `Immediate thrombolysis is the treatment of choice`,
        `Most postoperative myocardial injury is silent and is associated with increased 30-day mortality`,
      ],
      correctAnswer: 4,
      explanation: `The VISION study showed that most myocardial injury after noncardiac surgery occurs within the first 48–72 hours, is usually asymptomatic because of analgesia and sedation, and is independently associated with 30-day mortality. Absence of chest pain therefore does not exclude ischaemia. A raised troponin with ECG changes must be acted on, not ignored. The second week is too late for the typical window. Thrombolysis is contraindicated so soon after major surgery because of bleeding risk.`,
    },
    {
      id: 'q9',
      question: `A 58-year-old woman is 12 hours after a laparotomy for small bowel obstruction. Her heart rate has risen from 90 to 128/min, blood pressure is 88/54 mmHg, she is pale and restless, and the abdomen is increasingly distended. The single drain has produced only 30 mL. Haemoglobin is 112 g/L, compared with 118 g/L preoperatively. What is the most appropriate interpretation and plan?`,
      options: [
        `The small drain output and stable haemoglobin exclude significant bleeding; continue observation`,
        `Probable reactionary haemorrhage; resuscitate with blood products and prepare for re-exploration`,
        `Probable septic shock; start broad-spectrum antibiotics and repeat bloods in 6 hours`,
        `Probable paralytic ileus; insert a nasogastric tube and restrict fluids`,
        `Probable pulmonary embolism; start therapeutic heparin`,
      ],
      correctAnswer: 1,
      explanation: `Tachycardia, hypotension, pallor, restlessness and increasing distension within 24 hours of surgery indicate reactionary haemorrhage. The haemoglobin falls late because haemodilution takes hours, and drains block or sit away from the bleeding point, so neither is reassuring. Septic shock is unlikely so early and with this picture. Ileus does not cause shock. Anticoagulation for presumed embolism would be catastrophic in a bleeding patient; the right plan is resuscitation with blood products and early re-exploration.`,
    },
    {
      id: 'q10',
      question: `A 74-year-old man is 24 hours after a laparoscopic cholecystectomy. He has passed only 90 mL of urine in the last 6 hours (weight 70 kg). He has no catheter. His pulse is 92/min, blood pressure 138/84 mmHg, and he reports lower abdominal discomfort. What is the most appropriate first step?`,
      options: [
        `Give furosemide 40 mg intravenously`,
        `Give a 1 litre bolus of 0.9% sodium chloride over 15 minutes`,
        `Stop any nephrotoxic drugs and repeat creatinine in 24 hours`,
        `Assess the bladder by examination or bladder scan and catheterise if it is distended`,
        `Refer to the renal team for dialysis`,
      ],
      correctAnswer: 3,
      explanation: `In an elderly man with low urine output and lower abdominal discomfort after surgery, without signs of hypovolaemia, urinary retention must be excluded first by palpation or bladder scan, then relieved by catheterisation. A postrenal cause is easily treated and commonly missed. Furosemide is inappropriate before volume status and obstruction are assessed. A large rapid saline bolus risks fluid overload in an elderly patient without signs of hypovolaemia. Stopping nephrotoxins is sensible later, and dialysis is not indicated.`,
    },
    {
      id: 'q11',
      question: `A 55-year-old woman is on the fifth day after an open total abdominal hysterectomy. She has not passed flatus since surgery, has mild generalised abdominal discomfort and a distended, tympanic abdomen with absent bowel sounds. She is receiving morphine by patient-controlled analgesia. Potassium is 3.0 mmol/L. Abdominal radiograph shows gas in dilated small and large bowel down to the rectum. What is the most likely diagnosis?`,
      options: [
        `Early adhesive small bowel obstruction`,
        `Prolonged postoperative paralytic ileus`,
        `Acute colonic pseudo-obstruction with impending perforation`,
        `Strangulated incisional hernia`,
        `Ureteric injury with urinary ascites`,
      ],
      correctAnswer: 1,
      explanation: `Continuous absence of flatus from the time of surgery, absent bowel sounds, mild diffuse discomfort and gas distributed through small and large bowel down to the rectum indicate paralytic ileus, here promoted by opioids and hypokalaemia. Mechanical obstruction usually follows initial return of function, with colicky pain and a transition point. Colonic pseudo-obstruction affects the colon predominantly with caecal distension. Strangulation causes constant pain and peritonism. Urinary ascites is possible after hysterectomy but would not produce this gas pattern.`,
    },
    {
      id: 'q12',
      question: `A 40-year-old man is on the seventh day after laparotomy and repair of a typhoid ileal perforation. He has a swinging fever up to 39 °C, diarrhoea with tenesmus, and the CRP is rising. The wound looks healthy and his chest is clear. Malaria test is negative. What is the most likely diagnosis?`,
      options: [
        `Clostridioides difficile infection`,
        `Recurrent typhoid enteritis`,
        `Urinary tract infection`,
        `Deep vein thrombosis`,
        `Pelvic abscess`,
      ],
      correctAnswer: 4,
      explanation: `A swinging fever with diarrhoea, tenesmus and a rising CRP about a week after laparotomy for peritonitis is classic for a pelvic abscess irritating the rectum. Rectal examination may reveal a tender boggy mass, and ultrasound or CT confirms it. C. difficile causes diarrhoea but not tenesmus with a swinging fever pattern, although stool testing is reasonable. Recurrent typhoid would not explain tenesmus. A UTI and DVT do not cause these bowel symptoms. Treatment is drainage, percutaneous or transrectal.`,
    },
    {
      id: 'q13',
      question: `A 62-year-old woman is 3 days after an open right hemicolectomy for caecal cancer. She is not on extended thromboprophylaxis. In planning her discharge on the seventh day, what is the most appropriate thromboprophylaxis recommendation?`,
      options: [
        `Continue low-molecular-weight heparin for a total of 28 days after surgery`,
        `Stop all prophylaxis on discharge because she will be mobile`,
        `Graduated compression stockings alone for 6 weeks`,
        `Aspirin 75 mg daily for 3 months`,
        `Warfarin with a target INR of 2–3 for 6 months`,
      ],
      correctAnswer: 0,
      explanation: `Patients who undergo major abdominal or pelvic surgery for cancer are at high risk of VTE that persists after discharge. NICE and other guidelines recommend extended pharmacological prophylaxis with low-molecular-weight heparin for 28 days after surgery. Stopping at discharge ignores the persistent risk. Stockings alone are inferior to pharmacological prophylaxis in this group. Aspirin is not the recommended agent after cancer surgery. Therapeutic warfarin is treatment, not prophylaxis, and carries unnecessary bleeding risk.`,
    },
    {
      id: 'q14',
      question: `A 66-year-old man is on the eighth day after a radical cystectomy. He suddenly becomes breathless with pleuritic chest pain. Heart rate is 124/min, blood pressure 112/70 mmHg, saturation 88% on air. The chest is clear. Which investigation is most appropriate to confirm the likely diagnosis?`,
      options: [
        `D-dimer`,
        `Chest radiograph alone`,
        `Serial troponin`,
        `CT pulmonary angiography`,
        `Arterial blood gas alone`,
      ],
      correctAnswer: 3,
      explanation: `Sudden breathlessness, pleuritic pain, tachycardia and hypoxaemia with a clear chest a week after major pelvic surgery strongly suggests pulmonary embolism. CT pulmonary angiography is the confirmatory test in a stable patient. D-dimer is almost always raised after major surgery and therefore cannot rule PE in or out here. A chest radiograph is useful to exclude other causes but cannot confirm PE. Troponin and blood gases support the assessment of severity but are not diagnostic.`,
    },
    {
      id: 'q15',
      question: `A 30-year-old woman, 18 hours after an open appendicectomy for a gangrenous appendix, complains of severe pain around the wound. The wound edges are dusky with a few bullae and there is crepitus on palpation. Temperature is 39.2 °C, heart rate 130/min and blood pressure 90/55 mmHg. What is the most appropriate management?`,
      options: [
        `Remove a few skin sutures and pack the wound on the ward`,
        `Start oral flucloxacillin and review in 24 hours`,
        `Resuscitate, give broad-spectrum antibiotics and perform urgent radical surgical debridement`,
        `Arrange ultrasound of the abdominal wall to look for an abscess`,
        `Apply a negative-pressure dressing and continue observation`,
      ],
      correctAnswer: 2,
      explanation: `Severe pain, dusky skin, bullae, crepitus and systemic toxicity within 48 hours of a contaminated operation indicate necrotising soft tissue infection, a rare but lethal cause of early postoperative fever. Treatment is resuscitation, high-dose broad-spectrum antibiotics and urgent radical debridement, repeated as needed. Opening a few sutures on the ward is inadequate. Oral antibiotics are dangerously insufficient. Imaging delays surgery, and negative-pressure therapy has no role until the infection has been fully debrided.`,
    },
    {
      id: 'q16',
      question: `A 79-year-old woman is on the second day after hemiarthroplasty for a fractured neck of femur. The nurse reports that she has been unusually quiet and drowsy, has eaten little and is muddled about where she is. She was fully orientated before surgery. What is the most appropriate initial approach?`,
      options: [
        `Prescribe lorazepam at night to improve her sleep`,
        `Document that she has dementia and continue the current plan`,
        `Start haloperidol 5 mg intramuscularly regularly`,
        `Assess for hypoactive delirium with a validated tool and search for a precipitating cause`,
        `Increase her opioid dose because she may be in pain`,
      ],
      correctAnswer: 3,
      explanation: `An acute change in attention and cognition with drowsiness and withdrawal is hypoactive delirium, the commonest and most often missed form. Screening with CAM or 4AT and a search for precipitants (hypoxaemia, sepsis, urinary retention, hyponatraemia, drugs, constipation) is the right first step. Benzodiazepines worsen delirium except in alcohol withdrawal. Labelling her as demented ignores the acute change. Regular high-dose haloperidol is inappropriate. Increasing opioids may worsen confusion and should follow a pain assessment.`,
    },
    {
      id: 'q17',
      question: `A 48-year-old man is in recovery after a laparoscopic hernia repair under general anaesthesia with sevoflurane and suxamethonium. He develops masseter rigidity, a rising end-tidal carbon dioxide, tachycardia and a temperature rising rapidly to 39.5 °C. What is the most appropriate specific treatment?`,
      options: [
        `Intravenous paracetamol and surface cooling`,
        `Intravenous dantrolene 2.5 mg/kg, repeated as required`,
        `Intravenous neostigmine to reverse neuromuscular block`,
        `Intravenous broad-spectrum antibiotics for sepsis`,
        `Intravenous chlorpromazine to control temperature`,
      ],
      correctAnswer: 1,
      explanation: `Rigidity, rising end-tidal carbon dioxide, tachycardia and hyperthermia after exposure to a volatile agent and suxamethonium are diagnostic of malignant hyperthermia. The specific treatment is dantrolene 2.5 mg/kg intravenously, repeated up to about 10 mg/kg, with removal of triggers, 100% oxygen, active cooling and treatment of hyperkalaemia and acidosis. Paracetamol does not address the muscle hypermetabolism. Neostigmine has no role. Antibiotics treat sepsis, which is not the cause. Chlorpromazine is not a treatment.`,
    },
    {
      id: 'q18',
      question: `A 36-year-old woman undergoes elective open cholecystectomy. Which measure is most strongly supported by WHO guidance to reduce her risk of surgical site infection?`,
      options: [
        `Shaving the abdomen with a razor the night before surgery`,
        `Continuing intravenous antibiotics for 5 days after surgery`,
        `A single dose of prophylactic antibiotic within 60 minutes before incision`,
        `Routine placement of a subhepatic drain`,
        `Irrigating the wound with povidone-iodine and leaving it open`,
      ],
      correctAnswer: 2,
      explanation: `WHO recommends a single prophylactic dose before incision (within 120 minutes; most protocols aim for the last 60) for clean-contaminated procedures, without postoperative continuation. Shaving with a razor increases SSI by causing skin microabrasions; if hair must be removed, clippers are used. Prolonged postoperative antibiotics do not reduce SSI and promote resistance and C. difficile. Routine drains do not prevent infection and may increase it. Leaving a clean-contaminated wound open is unnecessary and slows recovery.`,
    },
    {
      id: 'q19',
      question: `A 60-year-old man is on the second day after an emergency laparotomy for perforated peptic ulcer. Potassium is 6.9 mmol/L and the ECG shows peaked T waves and a widened QRS. He is oliguric. What is the most appropriate immediate treatment?`,
      options: [
        `Intravenous calcium gluconate to stabilise the myocardium`,
        `Oral calcium resonium and repeat potassium in 6 hours`,
        `Intravenous furosemide 80 mg`,
        `Intravenous potassium-free 0.9% sodium chloride at 200 mL/h`,
        `Intravenous sodium bicarbonate 8.4% as the first agent`,
      ],
      correctAnswer: 0,
      explanation: `Severe hyperkalaemia with ECG changes is an emergency, and the first step is intravenous calcium to stabilise the myocardium within minutes. Insulin with glucose and nebulised salbutamol then shift potassium into cells, and the cause is treated, with dialysis if needed. Oral binders act too slowly. Furosemide is unreliable in an oliguric patient and does not protect the heart. Saline does not lower potassium quickly. Bicarbonate is not the first-line agent and works poorly without severe acidosis.`,
    },
    {
      id: 'q20',
      question: `A 4-year-old child, weighing 16 kg, is on the second day after laparotomy for intussusception. She has been receiving 5% dextrose intravenously. She becomes drowsy, vomits and has a brief generalised seizure. What is the most likely cause?`,
      options: [
        `Hypoglycaemia from inadequate glucose intake`,
        `Febrile convulsion from a wound infection`,
        `Hypocalcaemia from massive transfusion`,
        `Meningitis secondary to bacteraemia`,
        `Hyponatraemic encephalopathy from hypotonic fluid`,
      ],
      correctAnswer: 4,
      explanation: `Children have high antidiuretic hormone levels after surgery, and hypotonic fluids such as 5% dextrose provide free water, causing acute hyponatraemia with cerebral oedema; drowsiness, vomiting and seizures are typical. Postoperative maintenance fluids for children should be isotonic, with glucose added if needed, and sodium monitored. Hypoglycaemia is unlikely when 5% dextrose is running. A febrile convulsion requires a fever. Massive transfusion did not occur, and meningitis is far less likely than this preventable iatrogenic cause.`,
    },
    {
      id: 'q21',
      question: `A 67-year-old man is on the third day after an open repair of a large incisional hernia with mesh. He becomes oliguric and breathless. The abdomen is tense and distended, and intra-abdominal pressure measured through the bladder catheter is 25 mmHg. Creatinine has doubled. What is the most likely diagnosis?`,
      options: [
        `Prerenal acute kidney injury from hypovolaemia`,
        `Paralytic ileus`,
        `Mesh infection`,
        `Hospital-acquired pneumonia`,
        `Abdominal compartment syndrome`,
      ],
      correctAnswer: 4,
      explanation: `Intra-abdominal pressure above 20 mmHg with new organ dysfunction, here renal and respiratory, defines abdominal compartment syndrome. It is a recognised risk after closure of a large hernia under tension, as well as after massive resuscitation and damage control surgery. Treatment includes decompression of the gut, sedation and, if refractory, surgical decompression. Hypovolaemia does not produce a tense abdomen or high bladder pressure. Ileus alone does not cause organ failure. Mesh infection and pneumonia do not explain the bladder pressure.`,
    },
    {
      id: 'q22',
      question: `A 25-year-old woman with sickle cell anaemia (HbSS) is on the second day after an open cholecystectomy for symptomatic gallstones. She develops fever of 38.7 °C, chest pain, tachypnoea and a saturation of 89% on air. Chest radiograph shows a new left lower zone infiltrate. What is the most likely diagnosis?`,
      options: [
        `Acute chest syndrome`,
        `Simple postoperative atelectasis`,
        `Left subphrenic abscess`,
        `Pulmonary embolism`,
        `Aspiration pneumonitis`,
      ],
      correctAnswer: 0,
      explanation: `In a patient with sickle cell disease, new chest pain, fever, hypoxaemia and a new pulmonary infiltrate after surgery define acute chest syndrome, a leading cause of death in sickle cell disease. It is precipitated by hypoxaemia, pain, splinting, hypothermia and dehydration, and needs oxygen, antibiotics, analgesia, incentive spirometry and often transfusion. Atelectasis does not usually cause this degree of hypoxaemia with fever. A subphrenic abscess develops later. PE and aspiration are possible but less likely in this context.`,
    },
    {
      id: 'q23',
      question: `A 50-year-old man has severe secondary peritonitis from a perforated sigmoid colon. After the index Hartmann procedure, the surgical team debates the strategy for further surgery. He will be cared for in an intensive care unit with daily consultant review. Which strategy is best supported by randomised evidence?`,
      options: [
        `Planned relaparotomy every 24 hours until the abdomen is clean`,
        `Laparostomy with daily washout for 7 days`,
        `Relaparotomy on demand, guided by clinical deterioration`,
        `Routine CT every 48 hours with relaparotomy if any fluid is seen`,
        `Planned relaparotomy at 48 hours for all patients regardless of progress`,
      ],
      correctAnswer: 2,
      explanation: `The RELAP randomised trial compared on-demand with planned relaparotomy in severe secondary peritonitis and found no significant difference in mortality or major morbidity, but fewer relaparotomies, less healthcare use and lower costs with the on-demand strategy. It is preferred where close monitoring is available, as in this patient. Routine planned re-looks, whether every 24 or 48 hours, expose patients to unnecessary operations. Routine CT detects postoperative fluid that is often insignificant and should not by itself trigger surgery.`,
    },
    {
      id: 'q24',
      question: `In the African Surgical Outcomes Study, which finding best characterises postoperative outcomes in African hospitals compared with global data?`,
      options: [
        `Complication rates were very much higher, but mortality was similar to the global average`,
        `Mortality was about twice the global average despite a younger, lower-risk patient population`,
        `Mortality was lower than the global average because most surgery was elective`,
        `Most deaths occurred during the operation rather than after a complication`,
        `Outcomes were explained entirely by the higher rate of emergency surgery`,
      ],
      correctAnswer: 1,
      explanation: `ASOS was a seven-day prospective cohort across 25 African countries. It found a complication rate of roughly one in five and in-hospital mortality about twice the global average, despite the patients being younger and lower-risk than in comparison cohorts. Most deaths followed postoperative complications, pointing to failure to rescue rather than intraoperative death. The authors emphasised improved postoperative surveillance. Mortality was not lower or similar, and case mix alone did not account for the difference.`,
    },
    {
      id: 'q25',
      question: `A 46-year-old woman has her abdominal fascia closed after a midline laparotomy. Which closure technique is most likely to reduce both wound dehiscence and incisional hernia?`,
      options: [
        `Interrupted figure-of-eight sutures with rapidly absorbable braided material`,
        `Layered closure of peritoneum, posterior and anterior rectus sheath separately`,
        `Continuous closure with large bites placed 2 cm apart under maximal tension`,
        `Continuous mass closure with slowly absorbable monofilament, small bites and a suture to wound length ratio of at least 4:1`,
        `Routine use of retention sutures through all layers in every patient`,
      ],
      correctAnswer: 3,
      explanation: `A continuous mass closure using a slowly absorbable monofilament suture, small tissue bites (about 5 mm from the edge and 5 mm apart) and a suture length to wound length ratio of at least 4:1 reduces dehiscence and incisional hernia. Rapidly absorbable braided material loses strength too early. Layered closure offers no benefit over mass closure. Large bites under tension cut through and strangulate tissue. Retention sutures are reserved for selected high-risk cases and cause pain and skin injury.`,
    },
  ],
};

export default article;
