import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Postoperative Care: Early Recognition and Management of Complications`,

  overview: `It is 2 a.m. on a general surgical ward. A 46-year-old trader had an open right hemicolectomy for a caecal carcinoma four days ago. The night nurse calls the house officer because "the patient is restless and the pulse is fast". The chart shows a heart rate that has crept from 88 to 118 beats per minute over twelve hours, a respiratory rate of 26, a temperature of 38.3 °C and only 60 mL of urine in the last four hours. The patient says he is "just tired" and the abdomen is "sore as expected". Nothing in this picture is dramatic, yet every number is telling the same story: this man may have an anastomotic leak and early sepsis, and the next six hours will decide whether he walks out of hospital or dies in the intensive care unit.

**Postoperative care** is the organised observation, support and treatment of a patient from the end of an operation until full recovery, and the **early recognition and management of complications** is its most important purpose. The operation itself is a controlled injury. Most patients recover smoothly because the body's stress response, good anaesthesia and sound surgery carry them through. A substantial minority do not, and modern outcome research has shown that what separates good surgical units from poor ones is less the number of complications they have than how quickly they recognise and rescue patients who develop them.

This lecture is built around that idea. We start with the scale of the problem worldwide and in Africa, the physiology of the surgical stress response that explains much of what we see on the ward, and the standard ways of classifying complications. We then cover the routine care that prevents complications: monitoring and early warning scores, fluids, analgesia, nutrition, mobilisation, tubes and drains, and enhanced recovery. The larger part of the lecture is a system-by-system account of the complications every surgical trainee must recognise and manage: postoperative fever, respiratory and cardiovascular events, haemorrhage and shock, oliguria and acute kidney injury, ileus, anastomotic leak and intra-abdominal sepsis, wound complications, venous thromboembolism, and neurological and metabolic disturbances. We finish with special groups (children, the elderly, pregnant women, patients with sickle cell disease) and with the realities of practice in a resource-limited Nigerian hospital, where the nurse-to-patient ratio, the availability of a working pulse oximeter and the speed with which a patient can be taken back to theatre shape outcomes as much as any drug.

The pitch is MBBS final examination level, with the detail residents need for the WACS and NPMCN Part I and Part II examinations, where questions on postoperative fever, oliguria, burst abdomen, anastomotic leak and pulmonary embolism are perennial favourites.`,

  learningObjectives: [
    `Define a postoperative complication and failure to rescue, and grade complications using the Clavien–Dindo classification.`,
    `Explain the neuroendocrine, metabolic and inflammatory components of the surgical stress response and relate them to normal and abnormal postoperative findings.`,
    `Organise routine postoperative care, including observations, early warning scoring, fluid and electrolyte prescription, multimodal analgesia, nutrition, mobilisation and care of tubes and drains.`,
    `Apply a structured, time-based approach to postoperative fever, including the place of malaria testing in an endemic setting.`,
    `Recognise and initiate management of the major early complications: hypoxaemia, pulmonary embolism, myocardial injury, haemorrhage, shock, oliguria and acute kidney injury.`,
    `Distinguish paralytic ileus from early adhesive obstruction and recognise anastomotic leak and intra-abdominal collections early.`,
    `Classify and manage surgical site infection, wound dehiscence and burst abdomen.`,
    `Assess venous thromboembolism risk and prescribe appropriate mechanical and pharmacological prophylaxis and treatment.`,
    `Adapt postoperative care to children, the elderly, pregnant women and patients with sickle cell disease, and to the constraints of a resource-limited hospital.`,
  ],

  sections: [
    {
      title: `Definitions, Classification and Failure to Rescue`,
      content: `A **postoperative complication** is any deviation from the normal postoperative course, whether or not it needs treatment. This broad definition, used in the Clavien–Dindo system, deliberately includes minor events such as a wound haematoma treated with a dressing, because recording all deviations is the only honest way to measure quality. A **sequela** is an inherent consequence of the operation (a scar, the inability to eat a normal meal after total gastrectomy) and is not a complication. A **failure to cure** is persistence of the disease (residual tumour, recurrent hernia) and is recorded separately.

Complications are usefully grouped in three ways:

- **By timing**: immediate (within 24 hours, often related to anaesthesia, haemorrhage or technical error), early (within the hospital stay or 30 days) and late (after discharge or months later, such as incisional hernia or adhesive obstruction).
- **By type**: general complications that can follow any operation (atelectasis, pneumonia, venous thromboembolism, urinary infection, delirium) and specific complications that relate to the procedure (anastomotic leak after bowel resection, bile leak after cholecystectomy, recurrent laryngeal nerve palsy after thyroidectomy).
- **By severity**: graded by the treatment needed, as in Clavien–Dindo.`,
      subsections: [
        {
          title: `Global and African outcome data`,
          content: `Two large prospective cohort studies give us reliable modern figures. The **International Surgical Outcomes Study (ISOS)**, published in 2016, followed adults having elective inpatient surgery in 27 countries and found that about **one in six patients (16.8%) developed at least one complication** and **0.5% died in hospital**. Infectious complications were the commonest.

The **African Surgical Outcomes Study (ASOS)**, published in the Lancet in 2018, used the same methods in 25 African countries, including Nigeria. It found an in-hospital complication rate of **18.2%** and a mortality of **2.1%**, about twice the global average, even though the African patients were younger and had fewer risk factors. The crucial finding was that the great majority of deaths occurred **after** the operation, on the ward, not in theatre. The authors concluded that the problem in African hospitals was largely failure to recognise and rescue deteriorating patients, and recommended better postoperative surveillance.

The Lancet Commission on Global Surgery (2015) placed this in context: billions of people lack access to safe, affordable surgery and anaesthesia, and as access expands the quality of postoperative care must expand with it, or more operations will simply produce more postoperative deaths.`,
        },
        {
          title: `Failure to rescue`,
          content: `**Failure to rescue** is death after a complication that is treatable. The concept was popularised by work from the United States, including a widely cited analysis by Ghaferi, Birkmeyer and Dimick (New England Journal of Medicine, 2009), which showed that hospitals with very high and very low surgical mortality had **similar complication rates**; the difference was that patients in the high-mortality hospitals were much more likely to die once a complication occurred.

Failure to rescue has three components, each of which can be improved:

1. Failure to recognise: observations not done, not charted, or not interpreted.
2. Failure to escalate: the nurse or junior doctor sees the problem but does not call, or calls and is not heard.
3. Failure to act effectively: delayed resuscitation, antibiotics, imaging or return to theatre.

Every section of this lecture is, in the end, about reducing one of these three failures.`,
        },
        {
          title: `The Clavien–Dindo classification`,
          content: `The **Clavien–Dindo classification** (Dindo, Demartines and Clavien, Annals of Surgery, 2004) grades complications by the therapy needed to treat them. Because it is based on treatment rather than on the surgeon's opinion of severity, it is reproducible, and it is now the standard for audit, research and morbidity and mortality meetings.

| Grade | Definition | Example |
|---|---|---|
| I | Any deviation from normal course without need for drugs (other than antiemetics, antipyretics, analgesics, diuretics, electrolytes, physiotherapy), surgical, endoscopic or radiological intervention; includes wounds opened at the bedside | Wound infection opened on the ward |
| II | Requires drugs beyond those allowed in grade I, blood transfusion or total parenteral nutrition | Pneumonia treated with antibiotics; transfusion |
| IIIa | Requires surgical, endoscopic or radiological intervention not under general anaesthesia | Ultrasound-guided drainage of a collection |
| IIIb | Intervention under general anaesthesia | Relaparotomy for leak |
| IVa | Life-threatening, single organ dysfunction needing intensive care | Respiratory failure needing ventilation |
| IVb | Multiorgan dysfunction | Septic shock with kidney and respiratory failure |
| V | Death of the patient | Death from any complication |

The suffix **"d"** (for disability) is added when the patient leaves hospital with a continuing complication, for example a vocal cord palsy at discharge (grade I-d).`,
        },
        {
          title: `The Comprehensive Complication Index`,
          content: `A patient may suffer several complications. The **Comprehensive Complication Index (CCI)** combines all Clavien–Dindo grades in one patient into a single score from 0 (no complication) to 100 (death). It is more sensitive than reporting only the worst complication and is increasingly used in trials. For ward audit, recording every complication by Clavien–Dindo grade is sufficient and is the habit every resident should develop.`,
        },
        {
          title: `Classification by system and timing`,
          content: `For clinical work it is more practical to think of complications by system and by the day on which they typically appear. The table below is a guide, not a rule: any complication can occur at any time.

| Typical timing | Common complications |
|---|---|
| Recovery room to 24 hours | Airway obstruction, hypoxaemia, hypotension, primary and reactionary haemorrhage, PONV, urinary retention, residual neuromuscular block, malignant hyperthermia |
| Days 1–3 | Atelectasis, fluid imbalance, oliguria and AKI, hyponatraemia, delirium, myocardial injury, alcohol withdrawal |
| Days 3–7 | Pneumonia, urinary tract infection, line infection, anastomotic leak, prolonged ileus, early VTE |
| Days 5–10 | Surgical site infection, wound dehiscence and burst abdomen, intra-abdominal abscess, VTE, secondary haemorrhage |
| Weeks to years | Incisional hernia, adhesive obstruction, hypertrophic scar and keloid, stricture, chronic pain |`,
        },
      ],
    },
    {
      title: `The Surgical Stress Response`,
      content: `Surgery provokes a predictable systemic response whose size is roughly proportional to the size of the injury. Understanding it explains why a patient may have a low-grade fever, a raised white cell count, low urine output and high blood glucose on the first postoperative day without any complication, and why the same findings on the fifth day mean something quite different.

| Component | Main mediators | Clinical consequences |
|---|---|---|
| Neuroendocrine | Catecholamines, cortisol, ACTH, glucagon, growth hormone | Tachycardia, hyperglycaemia, insulin resistance, protein breakdown |
| Fluid and electrolyte | ADH (vasopressin), aldosterone, renin–angiotensin | Water and sodium retention, low urine output, potassium loss, dilutional hyponatraemia |
| Inflammatory | IL-6, IL-1, TNF-alpha, acute phase proteins (CRP) | Fever, leucocytosis, raised CRP, capillary leak |
| Metabolic | Catabolic hormones and cytokines | Muscle wasting, negative nitrogen balance, weight loss |
| Haematological | Increased fibrinogen, platelet activation, reduced fibrinolysis | Hypercoagulability and thrombosis |`,
      subsections: [
        {
          title: `Clinical implications on the ward`,
          content: `- **Urine output falls** in the first 24 hours because of ADH and aldosterone. A urine output of about 0.5 mL/kg/h is acceptable; chasing a "normal" output with large fluid volumes causes fluid overload and oedema of the gut and lungs.
- **Hyponatraemia is common** if hypotonic fluids such as 5% dextrose are given in large volume, because ADH prevents free water excretion. This is particularly dangerous in children and in women of reproductive age.
- **Fever up to about 38.5 °C in the first 48 hours** is usually a cytokine effect and does not on its own justify antibiotics.
- **CRP rises** after any major operation, peaking around the second to third day, then falls. A CRP that keeps rising, or fails to fall, after the third day is a warning sign for infection or leak.
- **Hyperglycaemia** follows insulin resistance and is worse in diabetic patients; it impairs wound healing and immune function.
- **Hypercoagulability** explains why the postoperative period is the highest-risk period for venous thromboembolism.`,
        },
        {
          title: `Modifying the response`,
          content: `Much of modern perioperative medicine aims to reduce the stress response rather than simply support it. Measures with good evidence include minimally invasive surgery, regional and neuraxial anaesthesia, avoidance of prolonged preoperative fasting (clear fluids up to two hours and carbohydrate drinks before surgery), normothermia, multimodal opioid-sparing analgesia, early feeding and early mobilisation. Together these form the core of enhanced recovery programmes, a concept championed by Kehlet in the 1990s, discussed later in this lecture.`,
        },
      ],
    },
    {
      title: `Postoperative Monitoring and Early Warning Systems`,
      content: `Monitoring begins in the **recovery room (post-anaesthesia care unit, PACU)**, where the immediate concerns are airway, breathing, circulation, pain, nausea and temperature. Patients leave the recovery room for the ward only when they meet discharge criteria. A commonly used tool is the **modified Aldrete score**, which scores activity, respiration, circulation, consciousness and oxygen saturation; a total of 9 or more out of 10 is usually required. Whatever tool is used, the principle is the same: the patient must be awake with a protected airway, breathing adequately, haemodynamically stable, with controlled pain and nausea and no active bleeding.

The **handover** from theatre to the ward is a frequent point of failure. A good handover states the operation done, anaesthetic events, blood loss and fluids given, drains and tubes with their expected output, analgesic plan, antibiotics, thromboprophylaxis, specific things to watch for, and when the patient may drink and mobilise. The operating surgeon's postoperative instructions should be written legibly in the notes, not left to memory.`,
      subsections: [
        {
          title: `Frequency of observations`,
          content: `After a major operation a typical regimen is observations every 15 minutes for the first hour, every 30 minutes for the next two hours, hourly for four hours, then four-hourly if stable. Frequency should increase whenever the early warning score rises. Observations include respiratory rate, oxygen saturation (and whether on oxygen), blood pressure, pulse, level of consciousness, temperature, pain score, urine output, drain output and wound appearance.

The **respiratory rate** is the single most neglected and most valuable sign. A rising respiratory rate is often the earliest sign of sepsis, pulmonary embolism, metabolic acidosis or a leak, and it is frequently recorded as "20" without being counted. Count it for a full minute, or at the very least for 30 seconds and double it.`,
        },
        {
          title: `The National Early Warning Score 2`,
          content: `The **National Early Warning Score 2 (NEWS2)** of the Royal College of Physicians (2017) aggregates seven physiological parameters into a single score that triggers a graded response.

| Parameter | Score 3 | Score 2 | Score 1 | Score 0 | Score 1 | Score 2 | Score 3 |
|---|---|---|---|---|---|---|---|
| Respiratory rate (per min) | 8 or less | – | 9–11 | 12–20 | – | 21–24 | 25 or more |
| SpO2 scale 1 (%) | 91 or less | 92–93 | 94–95 | 96 or more | – | – | – |
| Air or oxygen | – | Oxygen | – | Air | – | – | – |
| Systolic BP (mmHg) | 90 or less | 91–100 | 101–110 | 111–219 | – | – | 220 or more |
| Pulse (per min) | 40 or less | – | 41–50 | 51–90 | 91–110 | 111–130 | 131 or more |
| Consciousness | – | – | – | Alert | – | – | New confusion, V, P or U |
| Temperature (°C) | 35.0 or less | – | 35.1–36.0 | 36.1–38.0 | 38.1–39.0 | 39.1 or more | – |

| Total score | Clinical risk | Response |
|---|---|---|
| 0 | Low | Routine observations, at least twelve-hourly |
| 1–4 | Low | Ward-based response by the registered nurse; observations at least four- to six-hourly |
| 3 in any single parameter | Low–medium | Urgent ward-based response; review by the ward doctor |
| 5–6 | Medium | Urgent review by a clinician competent in acute illness; consider critical care |
| 7 or more | High | Emergency assessment by critical care team; continuous monitoring |

A separate SpO2 scale (scale 2) is used for patients with hypercapnic respiratory failure whose target saturation is 88–92%. The house officer's patient in the opening scenario already scores 6 on three parameters alone (pulse 118 scores 2, respiratory rate 26 scores 3, temperature 38.3 °C scores 1), and the respiratory rate alone is a red (single-parameter) score. Any supplemental oxygen, a saturation below 96%, a systolic pressure of 110 mmHg or less, or restlessness that is in fact new confusion takes him to 7 or more. Either way he needs an urgent review by a clinician competent in acute illness now, not at the morning ward round.`,
        },
        {
          title: `Recognising sepsis`,
          content: `**Sepsis** is defined (Sepsis-3, 2016) as life-threatening organ dysfunction caused by a dysregulated host response to infection. At the bedside, the **qSOFA** criteria (respiratory rate 22 per minute or more, altered mentation, systolic blood pressure 100 mmHg or less) identify infected patients at higher risk of death, but qSOFA is insensitive and should not be used to rule sepsis out; a raised NEWS2 is a better ward trigger. **Septic shock** is sepsis needing vasopressors to keep mean arterial pressure at 65 mmHg or more, with a lactate above 2 mmol/L despite adequate fluid.

In surgical patients sepsis usually has a **source that needs control**: a leak, an abscess, infected necrosis, an obstructed infected biliary or urinary tract, or a necrotising wound infection. Antibiotics buy time; they do not substitute for drainage or reoperation.`,
        },
      ],
    },
    {
      title: `Routine Care That Prevents Complications`,
      content: `Most complications are prevented, not treated. The routine postoperative orders written by the resident should cover each of the following domains every day: observations and escalation, fluids and electrolytes, analgesia, antiemesis, nutrition, mobilisation and physiotherapy, thromboprophylaxis, antibiotics (and their stop date), care of tubes, lines and drains, wound care, glucose control in diabetics, regular medications (restarted or deliberately withheld), and the plan for discharge.`,
      subsections: [
        {
          title: `Fluid and electrolyte prescription`,
          content: `Postoperative fluids should be prescribed as three separate components: **maintenance**, **replacement of ongoing losses** and **resuscitation** when needed. NICE guidance (CG174) for adults suggests routine maintenance of about **25–30 mL/kg/day of water** with approximately **1 mmol/kg/day each of sodium, potassium and chloride**, and 50–100 g/day of glucose to limit starvation ketosis. For a 70 kg adult this is roughly 2–2.5 litres a day. Reduce the volume (for example to 20–25 mL/kg/day) in the elderly, the frail, and those with heart or kidney failure.

Practical rules:

- **Stop intravenous fluids as soon as the patient can drink.** Most patients after uncomplicated surgery do not need more than 24 hours of drip.
- **Replace measured losses** (nasogastric aspirate, high stoma output, fistula output) volume for volume with an isotonic crystalloid containing potassium. Gastric losses are rich in hydrogen and chloride, and prolonged vomiting or aspiration causes hypochloraemic hypokalaemic metabolic alkalosis.
- **Do not use 5% dextrose alone as maintenance** in large volumes; it causes hyponatraemia.
- **Weigh the patient daily** where possible; weight is the best guide to fluid balance in a stable patient. Fluid charts are often incomplete.
- **Check urea, electrolytes and creatinine** daily while on intravenous fluids, and potassium and magnesium in patients with ileus or high losses.

Resuscitation fluid for hypovolaemia is given as boluses of balanced crystalloid (Hartmann's or Ringer's lactate, or 0.9% saline), typically 500 mL over 15 minutes in adults, with reassessment after each bolus.`,
        },
        {
          title: `Multimodal analgesia`,
          content: `Poor pain control causes shallow breathing and atelectasis, immobility and VTE, tachycardia and myocardial ischaemia, sleep loss and delirium, and chronic postsurgical pain. **Multimodal analgesia** combines drugs acting at different sites so that each is used at a lower dose with fewer side effects.

| Step | Agents | Notes |
|---|---|---|
| Foundation | Paracetamol 1 g 6-hourly orally or IV in adults (15 mg/kg in children; reduce in low weight or liver disease), maximum 4 g/day | Give regularly, not only as needed |
| Add | NSAID such as ibuprofen 400 mg 8-hourly orally or diclofenac 50 mg 8-hourly | Avoid in AKI, hypovolaemia, peptic ulcer, severe asthma sensitive to NSAIDs, late pregnancy; caution in the elderly |
| Regional | Wound infiltration, transversus abdominis plane block, nerve blocks, epidural, spinal opioid | Greatly reduces opioid needs |
| Opioid rescue | Morphine titrated (for example 2–3 mg IV boluses or PCA), tramadol, pentazocine where used | Monitor sedation and respiratory rate; prescribe an antiemetic and laxative |
| Adjuncts | Ketamine, gabapentinoids, dexamethasone, lidocaine infusion | Specialist use; evidence varies |

Monitor pain with a numerical or visual scale (or a faces scale in children) together with sedation. An increasing sedation score with a falling respiratory rate is the warning sign of opioid toxicity; naloxone is given in small titrated IV doses (for example 100–200 micrograms, repeated) to reverse respiratory depression without abolishing analgesia. Pain that is disproportionate or escalating after the first day is a symptom to explain, not just to treat: it may be the first sign of a leak, ischaemia, compartment syndrome or a tight cast.`,
        },
        {
          title: `Nutrition and early feeding`,
          content: `After most operations, including bowel anastomosis, **early oral intake** (within 24 hours) is safe and reduces infectious complications and length of stay; the old practice of waiting for flatus before feeding is not supported by evidence. Patients who will not eat adequately for more than about five to seven days, or who are malnourished before surgery, need nutritional support, preferably **enteral** (oral supplements, nasogastric, nasojejunal or feeding jejunostomy) because it maintains gut barrier function. Parenteral nutrition is reserved for patients whose gut cannot be used, and in our setting its cost and line infection risk are major limitations.

Malnourished patients restarting feeding are at risk of **refeeding syndrome**: falls in phosphate, potassium and magnesium with fluid retention, causing arrhythmias, heart failure, respiratory failure and confusion. Start at a low calorie intake, give thiamine before feeding, and check and replace phosphate, potassium and magnesium daily for the first several days.`,
        },
        {
          title: `Mobilisation, physiotherapy, tubes and drains`,
          content: `Patients should sit out of bed on the day of surgery or the first day and walk within 24–48 hours where possible. Deep breathing exercises, coughing with wound support and incentive spirometry help prevent atelectasis in high-risk patients.

Every tube should have an indication and a removal date:

- **Urinary catheters** should be removed as early as possible (often within 24–48 hours) because catheter-associated urinary infection rises with every day the catheter stays.
- **Nasogastric tubes** are no longer routine after laparotomy; they are used for vomiting, gastric distension or specific operations, and removed when output falls.
- **Drains** are monitored for volume and character (blood, bile, enteric content, chyle, pus, urine). A sudden increase in fresh blood, or a change to bilious or faeculent fluid, is a red flag. Drains do not prevent leaks and can give false reassurance when blocked.
- **Intravenous cannulae** should be inspected daily and replaced or removed if there is phlebitis.`,
        },
        {
          title: `Enhanced recovery after surgery`,
          content: `**Enhanced recovery after surgery (ERAS)** programmes bundle evidence-based measures across the whole pathway. The ERAS Society guidelines for elective colorectal surgery (2018 update) are the best developed.

| Phase | Key elements |
|---|---|
| Preoperative | Counselling, optimisation of anaemia, nutrition and comorbidity, stopping smoking and alcohol, clear fluids up to 2 hours, carbohydrate loading, no routine sedative premedication |
| Intraoperative | Minimally invasive approach where possible, short-acting anaesthesia, goal-directed or balanced fluids, normothermia, PONV prophylaxis, avoidance of routine drains and nasogastric tubes, regional analgesia |
| Postoperative | Early oral feeding, early mobilisation, early removal of catheter and drip, multimodal opioid-sparing analgesia, glucose control, VTE prophylaxis, clear discharge criteria |

The benefit of ERAS comes from compliance with the whole bundle rather than from any single item. Most elements cost little and are achievable in Nigerian hospitals; the main barriers are culture and staffing, not money.`,
        },
      ],
    },
    {
      title: `Postoperative Fever`,
      content: `Fever (a temperature of 38 °C or more) is one of the commonest reasons a resident is called to the ward. The key principle is that **fever in the first 48 hours is usually due to the inflammatory response to surgery**, whereas fever starting later is more likely to be due to infection or thromboembolism. The decision to investigate and treat depends on the timing, the operation, the trend, and above all the clinical examination.`,
      subsections: [
        {
          title: `Timing and causes`,
          content: `The traditional "five Ws" (wind, water, wound, walking, wonder drugs) is a memory aid, not a law. Its weakest link is "wind": **atelectasis is common after surgery, but good studies have not shown it to cause fever**, and the early fever is better explained by cytokine release. Use the mnemonic, but do not stop thinking.

| Time after surgery | Likely causes |
|---|---|
| During surgery or within hours | Malignant hyperthermia, transfusion reaction, drug reaction, bacteraemia from manipulation of an infected focus (for example urinary or biliary tract), pre-existing infection |
| First 48 hours | Inflammatory response to tissue injury, early aspiration pneumonia, necrotising soft tissue infection (rare but lethal), leak from a missed bowel injury |
| Days 3–7 | Pneumonia, urinary tract infection, IV line infection and phlebitis, anastomotic leak, DVT |
| Days 5–10 | Surgical site infection, intra-abdominal abscess, DVT and PE |
| Any time | Malaria, drug fever, transfusion reaction, Clostridioides difficile colitis, acalculous cholecystitis, gout, adrenal insufficiency, alcohol withdrawal, thyroid storm |

**Malaria** deserves special emphasis in Nigeria. Surgery and the stress response can precipitate clinical malaria in semi-immune adults, and malaria is a common cause of postoperative fever in endemic areas. It should be confirmed with a rapid diagnostic test or blood film before treatment, rather than assumed; treating every fever as malaria delays the diagnosis of a leak or abscess.`,
        },
        {
          title: `Assessing the febrile patient`,
          content: `1. Review the chart: trend of temperature, pulse, respiratory rate, blood pressure, urine output and NEWS2. An isolated fever with otherwise normal and improving observations on the first day needs little more than examination.
2. Ask about cough, sputum, dyspnoea, urinary symptoms, wound pain, calf pain, diarrhoea, and recent transfusion or new drugs.
3. Examine systematically: chest, abdomen (tenderness beyond that expected, distension, peritonism), wound, drain fluid, all cannula sites and lines, calves, catheter and urine, skin for rash, and conscious level.
4. Investigate according to the findings: full blood count, CRP, urea and electrolytes, malaria test, blood cultures (before antibiotics if the patient is unwell), urine microscopy and culture, sputum culture, chest radiograph, wound swab, and imaging (ultrasound or CT) when intra-abdominal sepsis is suspected.
5. Treat the cause. Antipyretics are for comfort; antibiotics are for proven or strongly suspected infection, with a defined duration and review at 48–72 hours.

**Malignant hyperthermia** is a rare inherited pharmacogenetic disorder of skeletal muscle triggered by volatile anaesthetics and suxamethonium. It presents during or soon after anaesthesia with rising end-tidal carbon dioxide, tachycardia, muscle rigidity, hyperthermia, hyperkalaemia and acidosis. Management is to stop the trigger, hyperventilate with 100% oxygen, give **dantrolene 2.5 mg/kg IV** repeated as needed, cool the patient actively and treat hyperkalaemia and acidosis.`,
        },
      ],
    },
    {
      title: `Cardiorespiratory Complications`,
      content: `Pulmonary complications are among the commonest and most lethal after surgery. Risk factors include **upper abdominal and thoracic incisions**, long operations, general anaesthesia, emergency surgery, smoking, chronic lung disease, obesity, obstructive sleep apnoea, advanced age, poor nutrition, nasogastric tubes and poorly controlled pain. Upper abdominal incisions reduce the functional residual capacity by a substantial proportion for several days, and diaphragmatic dysfunction persists for up to a week.`,
      subsections: [
        {
          title: `Approach to the hypoxaemic patient`,
          content: `A falling oxygen saturation or rising respiratory rate requires immediate bedside assessment using an **ABCDE** approach: give oxygen, check the airway, count the respiratory rate, examine the chest, check pulse and blood pressure, and look for sedation.

| Cause | Typical timing | Key features | First steps |
|---|---|---|---|
| Airway obstruction, residual anaesthesia, opioid excess | Recovery room, first hours | Snoring, paradoxical breathing, sedation, small pupils with opioids | Airway manoeuvres, oxygen, naloxone if opioid, anaesthetic review |
| Atelectasis | Days 1–3 | Basal crackles or reduced breath sounds, low-grade hypoxaemia | Analgesia, sitting up, physiotherapy, incentive spirometry |
| Aspiration | Early, often after vomiting | Sudden hypoxaemia, wheeze, right lower zone shadowing | Suction, oxygen, supportive care; antibiotics if pneumonia develops |
| Pneumonia | Days 3–7 | Fever, purulent sputum, consolidation, leucocytosis | Cultures, antibiotics for hospital-acquired pneumonia, physiotherapy |
| Pulmonary oedema | Any time, often after fluid overload or myocardial ischaemia | Orthopnoea, crackles, raised JVP, positive fluid balance | Sit up, oxygen, stop IV fluids, furosemide, look for MI |
| Pulmonary embolism | Usually after day 3 | Sudden dyspnoea, pleuritic pain, tachycardia, clear chest | Oxygen, anticoagulation, CTPA or bedside echo |
| Pneumothorax | After central line, thoracic or upper abdominal surgery, ventilation | Reduced breath sounds, hyper-resonance | Chest radiograph; decompress if tension |
| ARDS | Usually 24–72 hours after a major insult (sepsis, pancreatitis, transfusion) | Severe hypoxaemia, bilateral infiltrates | Intensive care, lung-protective ventilation, treat source |

Arterial blood gas analysis, if available, distinguishes hypoventilation (raised carbon dioxide) from ventilation–perfusion mismatch (low oxygen with normal or low carbon dioxide).`,
        },
        {
          title: `Prevention of pulmonary complications`,
          content: `- Stop smoking before elective surgery; even a short stop helps, and longer periods help more.
- Optimise asthma and COPD before surgery.
- Use regional anaesthesia and analgesia where suitable, and avoid excessive opioids.
- Sit the patient up, mobilise early and teach deep breathing and coughing with the wound supported by a pillow.
- Avoid routine nasogastric tubes.
- Manage obstructive sleep apnoea: continue CPAP and monitor oxygen saturation closely when opioids are needed.`,
        },
        {
          title: `Cardiovascular risk in surgical patients`,
          content: `Cardiovascular events are a leading cause of postoperative death, particularly in older patients and those with hypertension, diabetes, ischaemic heart disease, heart failure or chronic kidney disease. Hypertension is very common in Nigerian surgical patients and is frequently undiagnosed or poorly controlled before surgery.`,
        },
        {
          title: `Myocardial injury and infarction`,
          content: `Most postoperative myocardial ischaemia is **silent**, because analgesics mask chest pain and patients are sedated. It typically occurs in the first 48–72 hours, when tachycardia, hypotension, anaemia, hypoxaemia and the hypercoagulable state coincide. The term **myocardial injury after noncardiac surgery (MINS)** describes a postoperative troponin rise of ischaemic origin, with or without symptoms; it is associated with higher 30-day mortality.

Suspect it in any patient with unexplained hypotension, new arrhythmia, pulmonary oedema, breathlessness or confusion. Investigate with a 12-lead ECG and troponin. Management is shared with cardiology: oxygen if hypoxaemic, treat the precipitant (pain, anaemia, hypovolaemia, sepsis), aspirin and a statin where bleeding risk allows, and cautious beta-blockade. Full anticoagulation and thrombolysis are usually contraindicated in the early postoperative period because of bleeding risk.`,
        },
        {
          title: `Arrhythmias, hypertension and hypotension`,
          content: `**Atrial fibrillation** is the commonest postoperative arrhythmia, especially after thoracic and oesophageal surgery. A new onset should prompt a search for a trigger: hypoxaemia, sepsis (including anastomotic leak), electrolyte disturbance (especially low potassium and magnesium), fluid overload, pain, or myocardial ischaemia. Correct the cause; control the rate (beta-blocker or, in selected patients, amiodarone or digoxin); use synchronised cardioversion if the patient is haemodynamically unstable.

**Postoperative hypertension** usually reflects pain, anxiety, urinary retention, hypoxaemia, hypercapnia or omission of regular antihypertensives. Treat the cause and restart usual medication before reaching for intravenous agents.

**Hypotension** must always be explained. The causes can be grouped as:

| Type of shock | Postoperative causes |
|---|---|
| Hypovolaemic | Haemorrhage, inadequate replacement, third-space losses, high drain or stoma output |
| Distributive | Sepsis, anaphylaxis, epidural or spinal sympathetic block, adrenal insufficiency |
| Cardiogenic | Myocardial infarction, arrhythmia, heart failure |
| Obstructive | Pulmonary embolism, tension pneumothorax, cardiac tamponade (after cardiac or thoracic surgery or central line insertion) |

Do not assume hypotension is "just the epidural" until bleeding and sepsis have been excluded.`,
        },
      ],
    },
    {
      title: `Haemorrhage and Postoperative Shock`,
      content: `Postoperative haemorrhage is classically divided by timing:

| Type | Timing | Usual cause | Typical example |
|---|---|---|---|
| Primary | During the operation | Inadequate haemostasis, vessel injury | Bleeding from the cystic artery at cholecystectomy |
| Reactionary | Within 24 hours | Slipped ligature, dislodged clot as blood pressure rises and vasoconstriction wears off, coughing, coagulopathy | Neck haematoma after thyroidectomy |
| Secondary | Usually 7–14 days | Infection eroding a vessel, pressure necrosis from drains | Bleeding from an infected wound or erosion after anastomotic leak |

Bleeding may be **revealed** (wound, drain, vomit, stool, urine) or **concealed** (intraperitoneal, retroperitoneal, thigh after hip surgery). Drains can block with clot, so a dry drain does not exclude bleeding.`,
      subsections: [
        {
          title: `Recognising hypovolaemia early`,
          content: `Young fit patients compensate for considerable blood loss by vasoconstriction and tachycardia, so **blood pressure is a late sign**. The earlier signs are rising pulse rate, rising respiratory rate, cool peripheries, prolonged capillary refill, falling urine output, anxiety and restlessness. The classic ATLS classes of haemorrhagic shock remain a useful teaching framework:

| Class | Blood loss (% volume) | Pulse | Blood pressure | Urine output | Mental state |
|---|---|---|---|---|---|
| I | Up to 15% | Normal or slightly raised | Normal | Normal | Slightly anxious |
| II | 15–30% | Raised | Normal; narrowed pulse pressure | Normal or mildly reduced | Anxious |
| III | 31–40% | Markedly raised | Decreased | Markedly reduced | Confused |
| IV | More than 40% | Very raised or thready | Severely decreased | Negligible | Lethargic |

Elderly patients and those on beta-blockers may not mount a tachycardia, and haemoglobin concentration may be normal in acute bleeding because haemodilution takes hours.`,
        },
        {
          title: `Management of postoperative bleeding`,
          content: `1. Call for senior help early and inform the operating surgeon and anaesthetist.
2. Give oxygen, insert two large-bore cannulae, and send blood for full blood count, coagulation screen, fibrinogen if available, and cross-match (activate the massive haemorrhage protocol if bleeding is major).
3. Resuscitate with warmed crystalloid initially and blood as soon as available; in major haemorrhage, give red cells, plasma and platelets in a balanced ratio and give tranexamic acid where appropriate.
4. Once bleeding is controlled, use a restrictive transfusion threshold (haemoglobin about 7 g/dL in most stable patients, higher with active coronary disease), as supported by trials of restrictive versus liberal transfusion. During active bleeding, transfuse to the clinical picture, not the haemoglobin.
5. Correct coagulopathy, hypothermia and acidosis; stop or reverse anticoagulants and antiplatelet drugs where safe.
6. Decide on the route to haemostasis: return to theatre, endoscopy (for upper GI anastomotic bleeding) or interventional radiology embolisation where available.

A patient who responds only transiently to fluid, or who needs continuing transfusion, should go back to theatre: **"if in doubt, look"**. Delay in re-exploration is a classic cause of avoidable death.

**Neck haematoma after thyroidectomy** is a specific emergency: an expanding haematoma beneath the strap muscles compresses the airway and causes laryngeal oedema. If the patient is stridulous or distressed, the wound must be opened at the bedside (cut the skin sutures and the strap muscle sutures, the "SCOOP" approach: skin exposure, cut sutures, open skin, open muscles, pack) before transfer to theatre. Stitch-cutters or a clip remover should be at the bedside of every thyroidectomy patient.`,
        },
      ],
    },
    {
      title: `Oliguria, Acute Kidney Injury and Urinary Retention`,
      content: `**Oliguria** in an adult is a urine output below about **0.5 mL/kg/h** for several consecutive hours. It is a common early postoperative finding, and the cause is usually **prerenal**: hypovolaemia from inadequate replacement, bleeding or third-space losses, sometimes compounded by the antidiuretic effect of the stress response. The first step, however, is always to exclude a blocked or misplaced catheter.`,
      subsections: [
        {
          title: `A stepwise approach to oliguria`,
          content: `1. Check the catheter: flush it or replace it. In a patient without a catheter, examine for a distended bladder or use a bladder scanner.
2. Assess volume status: pulse, blood pressure, capillary refill, JVP, skin turgor, mucous membranes, lung bases, fluid balance chart, drain and nasogastric losses, and daily weight.
3. If the patient is hypovolaemic, give a fluid challenge (for example 250–500 mL of balanced crystalloid over 15 minutes) and reassess the response.
4. Look for causes of intrinsic AKI: sepsis, nephrotoxins (aminoglycosides, NSAIDs, contrast), rhabdomyolysis, prolonged hypotension, abdominal compartment syndrome.
5. Look for postrenal causes: ureteric injury after pelvic surgery, bilateral ureteric obstruction, clot retention.
6. Send urea, creatinine and electrolytes (especially potassium) and a venous or arterial gas.

**Do not give furosemide to "make urine"** in a hypovolaemic patient. It worsens hypovolaemia and does not prevent or treat AKI; diuretics have a role only in fluid overload once volume status is clear.`,
        },
        {
          title: `KDIGO staging of acute kidney injury`,
          content: `| Stage | Serum creatinine | Urine output |
|---|---|---|
| 1 | 1.5–1.9 times baseline, or a rise of at least 26.5 µmol/L (0.3 mg/dL) within 48 hours | Less than 0.5 mL/kg/h for 6–12 hours |
| 2 | 2.0–2.9 times baseline | Less than 0.5 mL/kg/h for 12 hours or more |
| 3 | 3.0 times baseline, or creatinine of 353.6 µmol/L (4.0 mg/dL) or more, or start of renal replacement therapy | Less than 0.3 mL/kg/h for 24 hours or more, or anuria for 12 hours or more |

Management of established AKI is to restore perfusion, stop nephrotoxins, adjust drug doses, avoid fluid overload, and treat complications. Urgent indications for dialysis are refractory hyperkalaemia, severe metabolic acidosis, pulmonary oedema resistant to diuretics, uraemic complications (pericarditis, encephalopathy) and certain poisonings. Hyperkalaemia with ECG changes is treated with **10% calcium gluconate IV** to stabilise the myocardium (traditionally 10 mL; current UK Kidney Association guidance uses 30 mL, repeated if the ECG does not improve), **10 units of soluble insulin with 25 g of glucose IV** to shift potassium into cells, and nebulised salbutamol, while definitive removal is arranged.`,
        },
        {
          title: `Postoperative urinary retention`,
          content: `Urinary retention is common after hernia repair, anorectal surgery, spinal anaesthesia, and in elderly men with prostatic enlargement. Contributing factors include pain, opioids, anticholinergic drugs, large volumes of intravenous fluid, immobility and constipation. The patient may be restless, hypertensive and tachycardic with a palpable bladder, or may pass small frequent amounts (overflow). Management is analgesia, mobilisation and privacy; if these fail, catheterise. An alpha-blocker such as tamsulosin may help a trial without catheter in men.`,
        },
      ],
    },
    {
      title: `Gastrointestinal Complications`,
      content: `After abdominal surgery the resident must distinguish the expected, self-limiting slowing of the bowel from complications that require intervention: early adhesive obstruction, anastomotic leak, intra-abdominal collection and, less often, mesenteric ischaemia or abdominal compartment syndrome.`,
      subsections: [
        {
          title: `Nausea and vomiting`,
          content: `**Postoperative nausea and vomiting (PONV)** affects a large proportion of patients without prophylaxis. Risk factors in the simplified Apfel score are female sex, non-smoking, a history of PONV or motion sickness, and postoperative opioids. Prophylaxis with one or more antiemetics of different classes (for example ondansetron 4 mg IV, dexamethasone 4–8 mg IV at induction) is given according to risk. Persistent vomiting beyond the first day after abdominal surgery should not simply be treated with more antiemetics: think of ileus, obstruction, gastric outlet problems, leak, electrolyte disturbance or drugs.`,
        },
        {
          title: `Paralytic ileus versus early obstruction`,
          content: `**Postoperative ileus** is a temporary impairment of coordinated bowel motility after surgery. The small bowel usually recovers within about 24 hours, the stomach within 24–48 hours and the colon within 48–72 hours. Ileus is considered **prolonged** when it persists beyond about four or five days. Contributing factors include extent of handling, opioids, hypokalaemia, hypomagnesaemia, hypothyroidism, intra-abdominal infection, retroperitoneal haematoma and electrolyte disturbance.

| Feature | Paralytic ileus | Early adhesive (mechanical) obstruction |
|---|---|---|
| Timing | Immediately after surgery, gradual resolution | Often after a period of recovery with flatus and diet |
| Pain | Mild, diffuse discomfort | Colicky pain |
| Bowel sounds | Absent or reduced | Hyperactive, tinkling (may become absent late) |
| Radiograph | Gas throughout small and large bowel | Dilated small bowel loops with paucity of distal gas |
| Water-soluble contrast | Contrast reaches colon | Contrast hold-up |
| Management | Supportive | Usually conservative initially; surgery if strangulation or failure to resolve |

Management of ileus is supportive: nasogastric decompression if the patient vomits or is distended, intravenous fluids, correction of potassium and magnesium, minimising opioids with multimodal analgesia, mobilisation, and a search for an underlying cause when ileus is prolonged. Chewing gum is a simple, cheap adjunct with some supporting evidence. **Prolonged ileus is a symptom**: in a patient with tachycardia, fever or a rising CRP, it is a leak or abscess until proven otherwise.`,
        },
        {
          title: `Anastomotic leak`,
          content: `Anastomotic leak is the most feared specific complication of gastrointestinal surgery. It typically declares itself between the **fifth and eighth postoperative days**, although early leaks (within 48 hours) usually indicate a technical failure. Risk factors include low colorectal and oesophageal anastomoses, emergency surgery, contamination, malnutrition and low albumin, anaemia, smoking, steroid use, diabetes, prolonged operation, blood transfusion, tension and poor blood supply, and in our practice late presentation with advanced disease such as perforated typhoid ileitis.

Early signs are often subtle and non-specific: **unexplained tachycardia**, new atrial fibrillation, rising respiratory rate, low-grade fever, oliguria, confusion, failure to progress, prolonged ileus, abdominal pain beyond what is expected, and change in drain fluid. A CRP that is high or rising on the third to fifth day has good negative predictive value: a low and falling CRP makes a major leak unlikely and supports discharge.

Diagnosis is clinical, supported by imaging. **CT with intravenous (and if possible rectal or oral) contrast** is the investigation of choice; ultrasound may show a collection where CT is unavailable. Management depends on the patient's physiology:

- A **contained leak in a stable patient** may be managed with antibiotics, percutaneous drainage and nutritional support.
- **Generalised peritonitis or sepsis** demands resuscitation, broad-spectrum antibiotics and urgent relaparotomy, with washout and usually takedown of the anastomosis and creation of a stoma (or a defunctioning proximal stoma with drainage in selected cases).

The resident who is called to a patient with tachycardia on the fifth day after a bowel anastomosis should not accept "pain" or "malaria" as the explanation without a senior review and a plan to exclude a leak.`,
        },
        {
          title: `Intra-abdominal collections and fistulae`,
          content: `Intra-abdominal abscesses typically present after the fifth day with swinging fever, rigors, localised tenderness, prolonged ileus, diarrhoea (pelvic abscess) or shoulder-tip pain and hiccups (subphrenic abscess). Rectal examination may reveal a boggy pelvic mass. Ultrasound or CT confirms the diagnosis, and the mainstay of treatment is **drainage** (percutaneous, transrectal or surgical) plus antibiotics.

An **enterocutaneous fistula** may follow a leak or an unrecognised enterotomy, and is a particular problem after surgery for typhoid perforation and abdominal tuberculosis in our setting. Management follows the **SNAP** principles: control of **S**epsis and skin protection, **N**utrition, definition of the **A**natomy of the fistula, and a **P**lan or procedure for definitive closure once the patient is well, usually months later. Output is usually described as low (under 200 mL/day), moderate (200–500 mL/day) or high (over 500 mL/day); high-output proximal fistulas cause dehydration, electrolyte loss and malnutrition and rarely close on their own. Most low-output fistulas close spontaneously with good care unless something keeps them open: a foreign body, previous radiation, ongoing infection or inflammatory bowel disease, an epithelialised tract, neoplasm, distal obstruction, or a short tract (the "FRIEND" factors).`,
        },
        {
          title: `Stress ulceration and abdominal compartment syndrome`,
          content: `Critically ill patients (on ventilators, with coagulopathy, shock or burns) are at risk of stress-related mucosal bleeding; prophylaxis with a proton pump inhibitor or H2 antagonist is used selectively in high-risk patients rather than routinely.

**Abdominal compartment syndrome** is sustained intra-abdominal hypertension (bladder pressure above about 20 mmHg) with new organ dysfunction. It follows massive resuscitation, tight closure of a distended abdomen, bleeding or severe pancreatitis. Signs are a tense abdomen, rising ventilatory pressures, oliguria and hypotension. Treatment includes decompression of the stomach and colon, sedation, fluid restriction where possible and, if these fail, decompressive laparotomy with a temporary abdominal closure.`,
        },
      ],
    },
    {
      title: `Wound Complications`,
      content: `Wound complications are the commonest complications after general surgery in most African series, and surgical site infection is among the leading healthcare-associated infections in low- and middle-income countries. The wound is also the complication the patient and family can see, and it shapes their view of the whole operation.`,
      subsections: [
        {
          title: `Surgical site infection: definitions`,
          content: `The CDC classification defines **surgical site infection (SSI)** as infection occurring within 30 days of the operation (or 90 days for some procedures with an implant) and divides it by depth:

| Category | Tissue involved | Features |
|---|---|---|
| Superficial incisional | Skin and subcutaneous tissue | Pus, cellulitis, deliberately opened by surgeon |
| Deep incisional | Fascia and muscle | Pus from the deep incision, spontaneous dehiscence, abscess |
| Organ/space | Any part of the anatomy opened or manipulated other than the incision | Intra-abdominal abscess, empyema, infected joint, purulent drain fluid |

The risk of SSI depends on the **wound class**: clean (for example hernia repair), clean-contaminated (elective bowel or biliary surgery), contaminated (spillage from the bowel, fresh trauma) and dirty or infected (perforated viscus, established pus). Other risk factors are diabetes, obesity, malnutrition, smoking, prolonged operation, hypothermia, hair removal by shaving, and remote infection.`,
        },
        {
          title: `Prevention and treatment of SSI`,
          content: `Prevention follows WHO (2018) and CDC (2017) guidance: treat remote infections before elective surgery, bathe before surgery, avoid shaving (use clippers if hair must be removed), use alcohol-based chlorhexidine skin preparation, give **prophylactic antibiotics within 60 minutes before incision** (WHO allows up to 120 minutes, depending on the drug's half-life; re-dosed for long operations, and generally **not continued after the operation** for clean and clean-contaminated procedures), maintain normothermia and glucose control, handle tissues gently, and leave heavily contaminated skin wounds open for delayed primary closure.

Treatment of a superficial SSI is to **open the wound and drain the pus**, with dressings; antibiotics are added for cellulitis, systemic signs or immunosuppression. Deep infections and organ/space infections need imaging and drainage. Always send pus for culture, given the rising prevalence of resistant organisms in Nigerian hospitals.

**Necrotising soft tissue infection** may follow surgery, particularly in contaminated abdominal and perineal wounds. Warning signs are pain out of proportion to the appearance, rapidly spreading erythema, dusky or blistered skin, crepitus, thin grey "dishwater" discharge and systemic toxicity. This is a surgical emergency: resuscitation, broad-spectrum antibiotics and radical debridement without delay.`,
        },
        {
          title: `Seroma, haematoma and dehiscence`,
          content: `A **seroma** is a collection of serous fluid under skin flaps, common after mastectomy, axillary dissection and abdominoplasty; most are managed by aspiration. A **haematoma** presents as swelling and bruising, may become infected, and may need evacuation if large or expanding.

**Wound dehiscence** is separation of the wound edges. Superficial dehiscence involves skin and subcutaneous tissue. **Fascial dehiscence (burst abdomen)** is separation of all layers of the abdominal wall, typically between the **fifth and tenth days**. The classic warning sign is a **serosanguinous ("pink") discharge** from an apparently intact wound, often preceding evisceration, sometimes after coughing or straining.

Risk factors include:

| Patient factors | Technical and postoperative factors |
|---|---|
| Malnutrition and hypoalbuminaemia | Poor closure technique, short suture length to wound length ratio |
| Anaemia, uraemia, jaundice | Wound infection |
| Diabetes, steroids, malignancy | Raised intra-abdominal pressure (ileus, coughing, vomiting, ascites) |
| Obesity, advanced age | Emergency surgery, contaminated surgery |

Immediate management of a burst abdomen: reassure the patient, lay them flat with knees flexed, cover the exposed bowel with sterile saline-soaked packs, give analgesia, start intravenous fluids and antibiotics, keep nil by mouth, and arrange **return to theatre for closure** (usually mass closure with non-absorbable or slowly absorbable sutures, or a temporary abdominal closure when the abdomen cannot be closed). Prevention relies on correct closure technique, with continuous mass closure using a **suture length at least four times the wound length** and small bites, and correction of nutritional deficits.`,
        },
        {
          title: `Late wound problems`,
          content: `**Incisional hernia** follows a significant proportion of midline laparotomies, especially after wound infection or dehiscence. **Hypertrophic scars and keloids** are common in people of African descent; keloids extend beyond the original wound and recur after simple excision, so wounds in keloid-prone patients and sites (sternum, shoulders, earlobes) need planning and early pressure or steroid treatment. Chronic postsurgical pain affects a meaningful minority after hernia repair, mastectomy and thoracotomy, and is less likely when acute pain is well controlled.`,
        },
      ],
    },
    {
      title: `Venous Thromboembolism`,
      content: `Surgery activates all three components of **Virchow's triad**: stasis (immobility, anaesthesia), endothelial injury (operative trauma, pelvic and lower limb surgery) and hypercoagulability (the stress response, malignancy, sepsis, dehydration, pregnancy, oestrogen therapy). Without prophylaxis, deep vein thrombosis (DVT) is common after major surgery, particularly hip and knee arthroplasty, hip fracture surgery, major pelvic and cancer surgery. Pulmonary embolism (PE) remains a leading preventable cause of in-hospital death. VTE is often assumed to be uncommon in Africans, but African series show it is under-diagnosed rather than rare, and prophylaxis is under-used.`,
      subsections: [
        {
          title: `Risk assessment and prophylaxis`,
          content: `Every surgical patient should have a documented VTE risk assessment on admission, using a tool such as the **Caprini score** or the NICE risk assessment, balanced against bleeding risk.

| Category | Examples | Prophylaxis |
|---|---|---|
| Low risk | Young, mobile, minor day-case surgery | Early mobilisation and hydration |
| Moderate to high risk | Major abdominal or pelvic surgery, age over 60, malignancy, obesity, previous VTE, prolonged immobility | Mechanical prophylaxis plus LMWH (for example enoxaparin 40 mg SC once daily) or unfractionated heparin 5,000 units SC 8–12 hourly |
| Very high risk | Major orthopaedic lower limb surgery, major cancer surgery | Pharmacological prophylaxis, often extended (for example up to 28 days after major abdominal or pelvic cancer surgery, and 4–5 weeks after hip arthroplasty according to guideline) |

Mechanical methods include graduated compression stockings (contraindicated in peripheral arterial disease and some skin conditions) and intermittent pneumatic compression. Doses must be adjusted for renal impairment and extremes of weight, and timing around neuraxial anaesthesia follows anaesthetic guidance. Guidelines (NICE, ACCP, ASH) differ in detail on duration and choice of agent, so follow your unit's protocol.`,
        },
        {
          title: `Diagnosis and treatment`,
          content: `**DVT** presents with calf or thigh pain, swelling, warmth and dilated superficial veins, but most postoperative DVTs are clinically silent. Duplex ultrasound is the investigation of choice. D-dimer is almost always raised after surgery and is therefore of little diagnostic value in the early postoperative period.

**PE** presents with sudden dyspnoea, pleuritic chest pain, tachycardia, tachypnoea, hypoxaemia, haemoptysis, syncope or sudden collapse. The ECG most commonly shows sinus tachycardia; the "S1Q3T3" pattern is uncommon. The chest radiograph is often normal. **CT pulmonary angiography** is the definitive investigation; in an unstable patient where CT is unavailable, bedside echocardiography showing right ventricular dilatation supports the diagnosis.

Treatment:

1. Oxygen and haemodynamic support.
2. Therapeutic anticoagulation, for example enoxaparin 1 mg/kg SC 12-hourly (or 1.5 mg/kg once daily), or unfractionated heparin infusion when bleeding risk is high or surgery may be needed, because it is short-acting and reversible with protamine. Then transition to warfarin or a direct oral anticoagulant for at least three months for provoked VTE.
3. In massive PE with shock, systemic thrombolysis is considered, but recent major surgery is a relative contraindication; alternatives are catheter-directed therapy or surgical embolectomy where available.
4. An inferior vena cava filter is reserved for patients with proven VTE who cannot be anticoagulated.

The balance between thrombosis and bleeding must be discussed with the operating surgeon before starting therapeutic anticoagulation in the first few days after surgery.`,
        },
      ],
    },
    {
      title: `Neurological, Metabolic and Endocrine Complications`,
      content: `Many postoperative deaths in older patients begin with a change in behaviour that is dismissed. Confusion, drowsiness or agitation after surgery is a sign of organ dysfunction until proven otherwise.`,
      subsections: [
        {
          title: `Postoperative delirium`,
          content: `**Delirium** is an acute, fluctuating disturbance of attention and cognition. It is common in the elderly after hip fracture surgery and major surgery, and is associated with longer stay, falls, functional decline and higher mortality. **Hypoactive delirium** (a quiet, withdrawn patient) is the commonest form and the most often missed. The **Confusion Assessment Method (CAM)** or the 4AT tool can be used at the bedside.

Causes are multiple and often combined: hypoxaemia, sepsis (including urinary and chest infection and leak), hypoglycaemia, electrolyte disturbance (hyponatraemia, hypercalcaemia), drugs (opioids, benzodiazepines, anticholinergics), urinary retention, constipation, pain, alcohol or benzodiazepine withdrawal, stroke, sleep deprivation and sensory deprivation (missing glasses or hearing aids).

Management is to find and treat the cause, review drugs, reorientate the patient (family presence is invaluable), ensure a quiet environment with normal sleep, and mobilise. Low-dose haloperidol is reserved for distressing agitation that endangers the patient; avoid benzodiazepines except in alcohol withdrawal.`,
        },
        {
          title: `Glucose, sodium, adrenal and calcium problems`,
          content: `**Glucose**: insulin resistance raises blood glucose after surgery. In diabetic patients, aim for a blood glucose of roughly 6–10 mmol/L (acceptable range up to about 12 mmol/L in many guidelines), using a variable-rate intravenous insulin infusion with glucose-containing fluid while the patient is nil by mouth, and return to the usual regimen when eating. Check glucose regularly; hypoglycaemia in a drowsy patient is easily mistaken for sedation and is treated with 10% or 20% dextrose IV (avoid 50% where possible because of vein injury).

**Sodium**: postoperative hyponatraemia usually results from hypotonic fluids in the presence of ADH secretion. Symptoms include headache, nausea, confusion, seizures and coma. Severe symptomatic hyponatraemia is treated with small boluses of hypertonic saline under senior supervision; chronic hyponatraemia must not be corrected too quickly because of the risk of osmotic demyelination, and the rise in serum sodium is usually limited to about 8–10 mmol/L in the first 24 hours. **Hypernatraemia** follows inadequate water intake or high insensible losses and is common in elderly and febrile patients.

**Adrenal insufficiency**: patients on long-term corticosteroids may fail to mount a cortisol response and develop refractory hypotension after surgery. Peri-operative steroid cover is given according to the size of the operation (for example hydrocortisone 100 mg IV at induction followed by 200 mg over 24 hours for major surgery, per recent UK guidance). Unexplained hypotension, hyponatraemia, hyperkalaemia and hypoglycaemia in such a patient should prompt immediate IV hydrocortisone.

**Calcium after neck surgery**: hypocalcaemia from parathyroid stunning or removal is common after total thyroidectomy and parathyroidectomy, usually within the first 24–72 hours. Perioral tingling, carpopedal spasm, and positive Chvostek and Trousseau signs are the clues; laryngospasm and seizures are the danger. Check serum calcium (corrected for albumin) and, where available, parathyroid hormone the morning after surgery. Symptomatic or severe hypocalcaemia is treated with 10 mL of 10% calcium gluconate IV over about 10 minutes followed by an infusion, then oral calcium with alfacalcidol or calcitriol; check magnesium, because hypomagnesaemia makes hypocalcaemia refractory.`,
        },
        {
          title: `Alcohol withdrawal and stroke`,
          content: `**Alcohol withdrawal** typically begins 6–24 hours after the last drink, with tremor, sweating, agitation and tachycardia, and may progress to seizures and delirium tremens at 48–72 hours. A careful alcohol history before surgery identifies at-risk patients. Treatment is with a benzodiazepine on a symptom-triggered or fixed reducing schedule, and **parenteral thiamine before glucose** to prevent Wernicke encephalopathy.

**Perioperative stroke** is uncommon after general surgery but more frequent after cardiac, carotid and major vascular surgery and in patients with atrial fibrillation. Any new focal neurological deficit demands urgent assessment and imaging.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `The principles of postoperative care are universal, but their application differs for children, older adults, pregnant women and patients with common Nigerian comorbidities, and they must be adapted to the resources available.`,
      subsections: [
        {
          title: `Children`,
          content: `Children have smaller physiological reserves and decompensate suddenly. Normal vital signs vary with age, so use paediatric early warning tools with age-specific ranges. Key points:

- **Fluids**: maintenance is calculated with the Holliday–Segar formula (4 mL/kg/h for the first 10 kg, 2 mL/kg/h for the next 10 kg, 1 mL/kg/h for each kg thereafter), but postoperative children should receive **isotonic** fluids (for example 0.9% saline with 5% dextrose, or a balanced solution with dextrose) because hypotonic fluids cause hyponatraemic encephalopathy. Many guidelines restrict maintenance to about two thirds of the calculated volume in the early postoperative period.
- **Hypoglycaemia and hypothermia** are common in neonates and infants; monitor glucose and temperature.
- **Pain** is assessed with age-appropriate tools (FLACC, faces scales). Paracetamol and ibuprofen are the foundation; morphine doses are calculated per kilogram and given with monitoring.
- **Urine output** targets are higher: about 1 mL/kg/h in children and 1–2 mL/kg/h in infants.
- Drug doses must be calculated and double-checked by weight; dosing errors are a leading cause of harm.`,
        },
        {
          title: `Older adults`,
          content: `Older patients have reduced cardiac, respiratory and renal reserve, are prone to delirium, falls, pressure injuries and drug toxicity, and often present atypically: an older patient with an anastomotic leak may be confused rather than febrile. A **frailty assessment** before surgery predicts complications better than age alone. Postoperatively, attention to hydration, early mobilisation, nutrition, bowel and bladder function, reorientation and careful drug choice (avoiding long-acting sedatives and anticholinergics, and reducing renally cleared drugs) prevents many complications. Discharge planning must begin early.`,
        },
        {
          title: `Pregnancy`,
          content: `Non-obstetric surgery in pregnancy (most often for appendicitis, cholecystitis, trauma or adnexal torsion) requires joint care with obstetricians. Physiological changes alter interpretation: heart rate rises, blood pressure falls in the second trimester, white cell count is raised, and haemoglobin is lower. Avoid aortocaval compression by positioning in left lateral tilt after mid-pregnancy. Monitor the fetus as advised by the obstetric team. Pregnancy is a hypercoagulable state, so VTE prophylaxis with LMWH is usually indicated. NSAIDs are avoided, particularly in the third trimester, and paracetamol and opioids are the mainstays of analgesia. Watch for preterm labour after abdominal surgery.`,
        },
        {
          title: `Sickle cell disease, HIV and other comorbidities`,
          content: `**Sickle cell disease** is common in Nigeria and has major perioperative implications. Hypoxaemia, dehydration, hypothermia, acidosis, infection and pain all precipitate sickling. Postoperatively, keep the patient warm, well hydrated and well oxygenated, give good analgesia, mobilise early and use incentive spirometry, because **acute chest syndrome** (new pulmonary infiltrate with fever, chest pain or hypoxaemia) is a leading cause of postoperative death in these patients. Preoperative transfusion to a haemoglobin of about 10 g/dL before medium-risk surgery is recommended by many centres, following the TAPS trial (Howard and colleagues, Lancet, 2013), but practice varies and should be guided by haematology.

**HIV infection** with a low CD4 count is associated with more wound infection and poorer healing; antiretroviral therapy should be continued without interruption. **Hypertension and diabetes** are common, often under-treated, and must be controlled before elective surgery and managed actively after it. **Chronic malnutrition and anaemia** are frequent in patients presenting late with cancer or chronic infection and increase the risk of leak, dehiscence and infection.`,
        },
        {
          title: `Practice in a resource-limited hospital`,
          content: `ASOS showed that postoperative surveillance, not surgical technique alone, is the main deficit in many African hospitals. Practical steps that cost little:

- **Assign the sickest patients to a high-visibility bed** near the nursing station, and use a simple paper early warning chart with clear escalation thresholds and a named doctor to call.
- **Count the respiratory rate**, and use a pulse oximeter on every postoperative ward round; inexpensive oximeters are among the highest-value equipment in surgery.
- **Agree a "call criteria" list** so that nurses can escalate without fear of rebuke.
- **Daily senior-led ward rounds** with a structured checklist: observations trend, fluids in and out, drains, wound, mobilisation, nutrition, VTE prophylaxis, antibiotics, catheter, plan.
- **Prioritise return to theatre** for patients with suspected leak or bleeding; delays waiting for theatre space, anaesthetist or blood are a major cause of death, and should be escalated to the head of unit.
- **Antibiotic stewardship**: prophylaxis as a single dose or for 24 hours, not "until discharge"; prolonged empirical antibiotics drive resistance and mask leaks.
- **Blood availability**: encourage family donors early for major cases, and use tranexamic acid and meticulous haemostasis to reduce need.
- **Financial barriers** often delay investigations and drugs. Advocacy, emergency funds and clear communication with families prevent avoidable delay.
- **Morbidity and mortality meetings** should grade every complication with Clavien–Dindo and focus on systems, not blame.`,
        },
      ],
    },
    {
      title: `Discharge, Follow-Up and Prognosis`,
      content: `A patient is ready for discharge when pain is controlled with oral analgesia, they are eating and drinking, bowel and bladder function are adequate for the operation, they are mobile to their baseline level or have support, observations are normal, and there are no unresolved complications. Patients and families must be told clearly which **warning symptoms** should prompt urgent return (fever, increasing pain, wound discharge or redness, vomiting, breathlessness, calf swelling, bleeding) and how to reach the team.

The outcome of a complication depends on its nature, the patient's reserve and above all the speed of rescue. Minor (Clavien–Dindo grade I and II) complications rarely threaten life but prolong stay and cost. Major complications (grade III and IV) carry a substantial mortality, especially in elderly patients and after emergency surgery, and survivors may have long-term functional decline. Patients who suffer a major complication have reduced long-term survival even after apparent recovery, which is one more reason to invest in prevention.`,
      subsections: [
        {
          title: `A summary algorithm for the deteriorating patient`,
          content: `1. Recognise: rising NEWS2, nurse concern, new confusion, unexplained tachycardia or tachypnoea, falling urine output.
2. Resuscitate: ABCDE, oxygen, intravenous access, fluid challenge, blood tests including lactate, glucose and cultures.
3. Review: read the operation note, the charts and the drain output; examine the whole patient, including the wound and calves.
4. Reason: generate a differential based on operation, timing and findings; ask "Could this be a leak, bleeding, sepsis, PE or myocardial injury?"
5. Refer and escalate: call the registrar or consultant; involve anaesthesia and critical care when the score is high.
6. Rescue: source control, return to theatre, anticoagulation or specific therapy without delay.
7. Record and reassess: document findings, plan and timing of review; reassess after each intervention and hand over clearly.`,
        },
      ],
    },
  ],

  keyPoints: [
    `ASOS found that African surgical patients have about twice the global postoperative mortality despite lower risk, with most deaths occurring on the ward after surgery: failure to rescue is the main target.`,
    `The Clavien–Dindo classification grades complications by the treatment required (I to V, with a "d" suffix for disability) and should be used for audit and M&M meetings.`,
    `The stress response explains low urine output, mild fever, raised CRP, hyperglycaemia and hypercoagulability in the first 48 hours; similar findings after the third day suggest a complication.`,
    `NEWS2 aggregates seven parameters; a score of 5–6 needs urgent review and 7 or more needs an emergency critical care response. Counting the respiratory rate is essential.`,
    `Prescribe fluids as maintenance, replacement and resuscitation; about 25–30 mL/kg/day of water with 1 mmol/kg/day of sodium and potassium suffices for maintenance, and drips should stop once the patient drinks.`,
    `Multimodal opioid-sparing analgesia, early feeding and early mobilisation are the core of enhanced recovery and prevent many complications.`,
    `Fever in the first 48 hours is usually inflammatory; later fever needs a systematic search for pneumonia, UTI, line infection, leak, abscess, wound infection and VTE, and in Nigeria a confirmed test for malaria.`,
    `Unexplained tachycardia, tachypnoea, prolonged ileus or new atrial fibrillation five to eight days after a bowel anastomosis suggests anastomotic leak until proven otherwise.`,
    `Postoperative haemorrhage is primary, reactionary (within 24 hours) or secondary (7–14 days, infection); transient responders to fluid need re-exploration.`,
    `Oliguria is usually prerenal: check the catheter, assess volume and give a fluid challenge; do not give furosemide to a hypovolaemic patient.`,
    `A pink serosanguinous wound discharge around the fifth to tenth day heralds burst abdomen; cover the bowel with moist sterile packs and return to theatre.`,
    `Every surgical patient needs a documented VTE risk assessment with mechanical and pharmacological prophylaxis as indicated; D-dimer is not useful early after surgery.`,
  ],

  examTips: [
    `For "postoperative fever" questions, structure your answer by timing and always add malaria, transfusion and drug causes for a Nigerian examiner; mention that atelectasis as a cause of fever is not supported by good evidence.`,
    `When asked about oliguria, start with "check the catheter" and the fluid challenge before any mention of diuretics or dialysis.`,
    `Draw the Clavien–Dindo table from memory, including the IIIa/IIIb and IVa/IVb splits and the "d" suffix; it is frequently examined in Part I and Part II.`,
    `In the clinical (long case or short case) examination, present postoperative patients with the day after surgery, the operation, the trend of vital signs and the specific complications expected for that day.`,
    `For burst abdomen, examiners expect the warning sign (serosanguinous discharge), the risk factors grouped as patient and technical, immediate ward management, and the suture length to wound length ratio of at least 4:1.`,
    `In anastomotic leak questions, emphasise that physiology decides management: contained leak in a stable patient can be drained; peritonitis needs relaparotomy and usually a stoma.`,
  ],

  clinicalPearls: [
    `The respiratory rate is the vital sign most often invented and most often predictive; a rate above 24 is a red flag in any postoperative patient.`,
    `A patient who "is not right" to an experienced nurse is not right; nursing concern is a legitimate trigger for review even when the score is low.`,
    `A low and falling CRP on the third to fifth day after bowel surgery is reassuring; a high or rising CRP should not be explained away.`,
    `Hypotension in a patient with an epidural is bleeding or sepsis until proven otherwise; treat the epidural last.`,
    `A dry drain does not exclude bleeding or leak: drains block, and they sit where the surgeon put them, not where the problem is.`,
    `Prolonged ileus is a symptom, not a diagnosis; look for a leak, abscess, hypokalaemia or opioid excess.`,
    `In the elderly, confusion may be the only sign of a leak, pneumonia or urinary retention.`,
    `Keep stitch-cutters at the bedside after thyroidectomy; an expanding neck haematoma with stridor must be opened on the ward.`,
  ],

  commonMistakes: [
    `Treating every postoperative fever as malaria without a test, and so delaying the diagnosis of anastomotic leak or abscess.`,
    `Giving furosemide to an oliguric, hypovolaemic patient, or chasing a "normal" urine output with excessive fluid, causing pulmonary and gut oedema.`,
    `Recording a respiratory rate of "20" without counting, and missing the earliest sign of sepsis or pulmonary embolism.`,
    `Continuing prophylactic antibiotics for days after a clean or clean-contaminated operation, which promotes resistance and Clostridioides difficile without reducing infection.`,
    `Using large volumes of 5% dextrose or hypotonic fluids as maintenance, especially in children, leading to hyponatraemia and seizures.`,
    `Waiting for hypotension before acting on haemorrhage, and delaying re-exploration in a transient responder.`,
    `Requesting a D-dimer to "rule out" PE on the third postoperative day, when it is almost always raised after surgery.`,
    `Forgetting to restart (or deliberately withhold) regular medications such as antihypertensives, steroids, antiretrovirals and anticonvulsants after surgery.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on postoperative care and surgical complications.`,
    `Townsend CM Jr, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Chapter on surgical complications.`,
    `Dindo D, Demartines N, Clavien PA. Classification of surgical complications: a new proposal with evaluation in a cohort of 6336 patients and results of a survey. Ann Surg. 2004;240(2):205–213.`,
    `Biccard BM, Madiba TE, Kluyts HL, et al. Perioperative patient outcomes in the African Surgical Outcomes Study: a 7-day prospective observational cohort study. Lancet. 2018;391(10130):1589–1598.`,
    `International Surgical Outcomes Study group. Global patient outcomes after elective surgery: prospective cohort study in 27 low-, middle- and high-income countries. Br J Anaesth. 2016;117(5):601–609.`,
    `Ghaferi AA, Birkmeyer JD, Dimick JB. Variation in hospital mortality associated with inpatient surgery. N Engl J Med. 2009;361(14):1368–1375.`,
    `Royal College of Physicians. National Early Warning Score (NEWS) 2: Standardising the assessment of acute-illness severity in the NHS. London: RCP; 2017.`,
    `Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.`,
    `Gustafsson UO, Scott MJ, Hubner M, et al. Guidelines for perioperative care in elective colorectal surgery: Enhanced Recovery After Surgery (ERAS) Society recommendations: 2018. World J Surg. 2019;43(3):659–695.`,
    `National Institute for Health and Care Excellence. Intravenous fluid therapy in adults in hospital (CG174). London: NICE; 2013, updated.`,
    `Kidney Disease: Improving Global Outcomes (KDIGO) Acute Kidney Injury Work Group. KDIGO clinical practice guideline for acute kidney injury. Kidney Int Suppl. 2012;2(1):1–138.`,
    `World Health Organization. Global guidelines for the prevention of surgical site infection. 2nd ed. Geneva: WHO; 2018.`,
    `Berríos-Torres SI, Umscheid CA, Bratzler DW, et al. Centers for Disease Control and Prevention guideline for the prevention of surgical site infection, 2017. JAMA Surg. 2017;152(8):784–791.`,
    `National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018.`,
    `Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386(9993):569–624.`,
    `Kehlet H. Multimodal approach to control postoperative pathophysiology and rehabilitation. Br J Anaesth. 1997;78(5):606–617.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 35-year-old woman is reviewed 14 hours after an open cholecystectomy. Her temperature is 38.2 °C, pulse 92 per minute, respiratory rate 16 per minute, SpO2 97% on air and blood pressure 124/78 mmHg. She is comfortable, the wound is clean and the chest is clear. What is the most appropriate management?`,
      options: [
        `Start intravenous ceftriaxone and metronidazole`,
        `Continue routine care with regular observations, analgesia and mobilisation`,
        `Request an urgent abdominal ultrasound scan`,
        `Request a chest radiograph to confirm atelectasis`,
        `Start artemether–lumefantrine empirically`,
      ],
      correctAnswer: 1,
      explanation: `A low-grade fever within the first 48 hours with otherwise normal observations and examination is usually the cytokine-mediated inflammatory response to surgery and needs no antibiotics or imaging. Empirical antibiotics are unjustified without a focus. A chest radiograph would not change management, and atelectasis has not been shown to cause fever. Ultrasound is for suspected collections later. Malaria should be confirmed by a test rather than treated blindly, and is not the leading cause here.`,
    },
    {
      id: 'q2',
      question: `A 58-year-old man is six days after an anterior resection for rectal cancer. He has had no flatus, feels unwell and has a pulse of 116 per minute, respiratory rate 24 per minute, temperature 37.9 °C and urine output 20 mL/h for three hours. The abdomen is distended and tender in the lower quadrants. CRP has risen from 140 mg/L on day 3 to 260 mg/L. What is the most likely diagnosis?`,
      options: [
        `Prolonged paralytic ileus due to opioids`,
        `Clostridioides difficile colitis`,
        `Hospital-acquired pneumonia`,
        `Anastomotic leak with sepsis`,
        `Early adhesive small bowel obstruction`,
      ],
      correctAnswer: 3,
      explanation: `Tachycardia, tachypnoea, oliguria, abdominal tenderness and a rising CRP on the sixth day after a low colorectal anastomosis point to anastomotic leak with sepsis. Prolonged ileus is a symptom of the leak, not an explanation for the systemic signs and rising CRP. Adhesive obstruction causes colicky pain without such inflammatory markers. Pneumonia would usually show chest signs. C. difficile causes diarrhoea rather than absent flatus. He needs resuscitation, antibiotics, senior review and CT or relaparotomy.`,
    },
    {
      id: 'q3',
      question: `In a surgical audit, a patient developed a pelvic abscess after a sigmoid colectomy that was drained by a radiologist under ultrasound guidance with local anaesthetic. How should this complication be graded using the Clavien–Dindo classification?`,
      options: [
        `Grade IIIa`,
        `Grade II`,
        `Grade IIIb`,
        `Grade IVa`,
        `Grade I`,
      ],
      correctAnswer: 0,
      explanation: `Clavien–Dindo grades complications by the treatment needed. A radiological intervention not under general anaesthesia is grade IIIa; the same drainage under general anaesthesia would be IIIb. Grade II covers drug therapy, transfusion or parenteral nutrition alone, such as antibiotics without drainage. Grade I covers deviations needing no specific treatment beyond simple measures. Grade IVa implies single organ failure needing intensive care, which is not described here.`,
    },
    {
      id: 'q4',
      question: `A 42-year-old man has an oliguria of 15 mL/h for three hours, eight hours after a laparotomy for a perforated duodenal ulcer. His pulse is 108 per minute and blood pressure 108/70 mmHg. A urinary catheter is in place. What is the most appropriate first step?`,
      options: [
        `Give furosemide 40 mg IV`,
        `Start dopamine at a renal dose`,
        `Flush or replace the catheter and assess volume status`,
        `Request urgent haemodialysis`,
        `Restrict fluids to 1 litre per day`,
      ],
      correctAnswer: 2,
      explanation: `The first step in postoperative oliguria is to exclude a blocked catheter and then assess volume status, followed by a fluid challenge if the patient is hypovolaemic, as his tachycardia suggests. Furosemide worsens hypovolaemia and does not prevent AKI. Low-dose dopamine has no proven renal protective benefit. Dialysis is for specific indications such as refractory hyperkalaemia, acidosis or fluid overload, none of which is present. Fluid restriction is wrong in a hypovolaemic patient.`,
    },
    {
      id: 'q5',
      question: `On the seventh day after an emergency midline laparotomy for typhoid perforation, a 25-year-old malnourished man notices a sudden pink, watery discharge soaking his dressing after coughing. The skin sutures are intact. What is the most likely diagnosis?`,
      options: [
        `Superficial surgical site infection`,
        `Wound seroma`,
        `Enterocutaneous fistula`,
        `Reactionary haemorrhage`,
        `Impending fascial dehiscence (burst abdomen)`,
      ],
      correctAnswer: 4,
      explanation: `A serosanguinous pink discharge from an apparently intact laparotomy wound between the fifth and tenth day is the classic warning of fascial dehiscence, particularly with risk factors such as emergency contaminated surgery, malnutrition and coughing. A superficial SSI produces pus and erythema. A seroma is uncommon in a midline laparotomy and is clear. A fistula discharges enteric content. Reactionary haemorrhage occurs within 24 hours and produces frank blood.`,
    },
    {
      id: 'q6',
      question: `A 64-year-old woman has a total abdominal hysterectomy for a large fibroid uterus. She is obese and has varicose veins. Which thromboprophylaxis regimen is most appropriate, assuming no bleeding contraindication?`,
      options: [
        `Early mobilisation only`,
        `Aspirin 75 mg orally daily for 7 days`,
        `Graduated compression stockings plus enoxaparin 40 mg SC once daily`,
        `Therapeutic enoxaparin 1 mg/kg SC 12-hourly`,
        `Warfarin started on the day of surgery`,
      ],
      correctAnswer: 2,
      explanation: `Major pelvic surgery in an older obese patient carries moderate to high VTE risk, so combined mechanical prophylaxis and prophylactic low molecular weight heparin is indicated. Early mobilisation alone is for low-risk patients. Aspirin is not a standard agent for general surgical prophylaxis in most guidelines. Therapeutic doses are for established VTE and increase bleeding. Warfarin takes days to work, is hard to control and is not a prophylactic choice in this setting.`,
    },
    {
      id: 'q7',
      question: `A 50-year-old man is 5 hours after total thyroidectomy. The nurse reports increasing neck swelling and he is now stridulous and anxious, with SpO2 of 91% on oxygen. What is the most appropriate immediate action?`,
      options: [
        `Open the skin and strap muscle sutures at the bedside to evacuate the haematoma`,
        `Give nebulised adrenaline and IV dexamethasone and observe`,
        `Arrange an urgent ultrasound of the neck`,
        `Check serum calcium and give calcium gluconate`,
        `Perform a laryngoscopy to assess vocal cord movement`,
      ],
      correctAnswer: 0,
      explanation: `An expanding neck haematoma causing stridor after thyroidectomy threatens the airway through compression and laryngeal oedema; the wound must be opened at the bedside to release the haematoma, then the patient taken to theatre. Nebulised adrenaline and steroids do not treat compression. Imaging wastes time. Hypocalcaemia causes tetany and laryngospasm usually after 24 hours, not neck swelling. Laryngoscopy assesses nerve palsy but delays decompression.`,
    },
    {
      id: 'q8',
      question: `A 70-year-old man is 4 days after a right hemicolectomy. He is quiet, withdrawn and disorientated to time and place, which his family say is new. His observations show pulse 104 per minute, respiratory rate 22 per minute, temperature 37.6 °C. What is the most appropriate next step?`,
      options: [
        `Give haloperidol to settle him`,
        `Give diazepam at night to restore sleep`,
        `Reassure the family that confusion is normal after major surgery`,
        `Request urgent brain CT before any other assessment`,
        `Perform a full assessment for an underlying cause, including leak, infection, hypoxaemia and electrolytes`,
      ],
      correctAnswer: 4,
      explanation: `This is hypoactive delirium, the commonest and most missed form, and in combination with tachycardia and tachypnoea on the fourth day after a colonic anastomosis it may be the first sign of leak or sepsis. Delirium demands a search for the cause: hypoxaemia, infection, leak, metabolic disturbance, drugs and retention. Haloperidol is only for dangerous agitation, and benzodiazepines worsen delirium. Reassurance alone ignores a warning sign. CT is for focal signs, not first-line here.`,
    },
    {
      id: 'q9',
      question: `A 68-year-old woman develops sudden breathlessness and pleuritic chest pain on the fifth day after a hip hemiarthroplasty. Pulse is 118 per minute, SpO2 89% on air, blood pressure 118/76 mmHg, and the chest is clear. Which investigation is most appropriate to confirm the likely diagnosis?`,
      options: [
        `Serum D-dimer`,
        `CT pulmonary angiography`,
        `Chest radiograph alone`,
        `Serum troponin`,
        `Arterial blood gas analysis`,
      ],
      correctAnswer: 1,
      explanation: `Sudden dyspnoea, pleuritic pain, tachycardia and hypoxaemia with a clear chest after lower limb orthopaedic surgery strongly suggest pulmonary embolism; CTPA is the definitive test. D-dimer is almost always raised after surgery and cannot confirm or exclude PE in this setting. A chest radiograph is often normal and helps exclude alternatives only. Troponin and blood gases may be abnormal in PE but are not diagnostic. Anticoagulation should usually begin while awaiting imaging if bleeding risk allows.`,
    },
    {
      id: 'q10',
      question: `A 52-year-old man, 3 days after a laparotomy, has been vomiting and has had 2 litres of nasogastric aspirate per day. Blood results show potassium 2.9 mmol/L, chloride 88 mmol/L and bicarbonate 34 mmol/L. Which fluid strategy best corrects this disturbance?`,
      options: [
        `5% dextrose 3 litres daily`,
        `Sodium bicarbonate 8.4% infusion`,
        `Hartmann's solution without potassium`,
        `0.9% sodium chloride with added potassium chloride`,
        `Restrict all intravenous fluid`,
      ],
      correctAnswer: 3,
      explanation: `Large gastric losses cause hypochloraemic hypokalaemic metabolic alkalosis. Treatment is replacement of volume, chloride and potassium, best achieved with 0.9% sodium chloride containing potassium chloride. 5% dextrose provides free water and risks hyponatraemia without correcting chloride. Bicarbonate worsens alkalosis. Hartmann's contains lactate, which is metabolised to bicarbonate, and little potassium. Restricting fluid worsens hypovolaemia, which perpetuates the alkalosis through renal bicarbonate retention.`,
    },
    {
      id: 'q11',
      question: `A 40-year-old woman is 6 hours after a laparoscopic cholecystectomy. Her pulse has risen from 80 to 124 per minute, blood pressure is 96/60 mmHg, she is pale and restless, and the subhepatic drain has 50 mL of blood. Haemoglobin is unchanged from before surgery. After 1 litre of crystalloid her pulse falls briefly and then rises again. What is the most appropriate management?`,
      options: [
        `Continue crystalloid and repeat haemoglobin in 6 hours`,
        `Request an abdominal ultrasound and review in the morning`,
        `Give tranexamic acid and observe because the drain output is small`,
        `Resuscitate with blood and return her to theatre for re-exploration`,
        `Start an infusion of noradrenaline`,
      ],
      correctAnswer: 3,
      explanation: `This is reactionary haemorrhage with class III features and only a transient response to fluid, which mandates re-exploration. A normal haemoglobin is expected early because haemodilution takes hours, and a low drain output can be falsely reassuring if the drain blocks or bleeding is elsewhere. Waiting for repeat tests or imaging overnight risks death. Tranexamic acid is an adjunct, not a substitute for haemostasis. Vasopressors in hypovolaemic shock mask, rather than treat, bleeding.`,
    },
    {
      id: 'q12',
      question: `On the second day after an open inguinal hernia repair under spinal anaesthesia, a 72-year-old man is restless and hypertensive. He has passed only small amounts of urine frequently since surgery. What is the most likely cause?`,
      options: [
        `Acute kidney injury`,
        `Acute urinary retention with overflow`,
        `Urinary tract infection`,
        `Inadequate intravenous fluids`,
        `Postoperative delirium`,
      ],
      correctAnswer: 1,
      explanation: `Frequent small voids, restlessness and hypertension in an elderly man after hernia repair under spinal anaesthesia suggest acute retention with overflow; a palpable bladder or bladder scan confirms it, and catheterisation relieves it. AKI and dehydration cause reduced output without the frequency pattern of overflow. UTI may coexist but does not explain overflow. Delirium is a possible consequence of retention, which must be excluded before attributing restlessness to delirium.`,
    },
    {
      id: 'q13',
      question: `A 30-year-old woman develops a temperature of 39.0 °C with rigors on the fourth day after an uncomplicated open appendicectomy in Enugu. The wound is clean, the abdomen is soft, the chest is clear and urinalysis is normal. Her cannula site is clean. What is the most appropriate next step?`,
      options: [
        `Start broad-spectrum antibiotics for presumed intra-abdominal sepsis`,
        `Treat with artemether–lumefantrine without testing`,
        `Request a CT of the abdomen`,
        `Remove the wound sutures to look for pus`,
        `Perform a malaria rapid diagnostic test or blood film and blood cultures`,
      ],
      correctAnswer: 4,
      explanation: `In a malaria-endemic area, fever with rigors and no surgical focus after an uncomplicated operation commonly reflects malaria precipitated by surgical stress, but it must be confirmed with an RDT or film; blood cultures are taken because bacteraemia is also possible. Treating without testing risks missing other causes. Empirical antibiotics or CT are not justified with a soft abdomen and clean wound, though she must be reassessed if she fails to improve. Opening a clean wound is unnecessary.`,
    },
    {
      id: 'q14',
      question: `A 4-year-old boy weighing 16 kg needs intravenous maintenance fluid after a laparotomy for intussusception. Which prescription is most appropriate?`,
      options: [
        `0.9% saline with 5% dextrose at a rate based on the Holliday–Segar formula, often reduced initially`,
        `0.18% saline with 4% dextrose at 52 mL/h`,
        `5% dextrose at 80 mL/h`,
        `Hartmann's solution at 100 mL/h`,
        `No fluids until bowel sounds return`,
      ],
      correctAnswer: 0,
      explanation: `The Holliday–Segar formula gives 40 mL/h for the first 10 kg plus 12 mL/h for the next 6 kg, totalling 52 mL/h; postoperative children should receive isotonic fluid with dextrose, and many guidelines restrict to about two thirds early because of ADH secretion. Hypotonic 0.18% saline and plain 5% dextrose cause hyponatraemic encephalopathy. 100 mL/h of Hartmann's is nearly double the requirement. Withholding fluids risks dehydration and hypoglycaemia.`,
    },
    {
      id: 'q15',
      question: `A 55-year-old man on the surgical ward three days after a Whipple procedure has the following observations: respiratory rate 26 per minute, SpO2 93% on 2 L/min oxygen, blood pressure 104/66 mmHg, pulse 122 per minute, alert, temperature 38.4 °C. What is the appropriate response according to NEWS2?`,
      options: [
        `Continue four-hourly observations`,
        `Inform the nurse in charge and repeat observations in 12 hours`,
        `Emergency assessment by a clinical team with critical care competencies`,
        `Urgent ward-based review only, without further escalation`,
        `Give paracetamol and recheck the temperature in one hour`,
      ],
      correctAnswer: 2,
      explanation: `His NEWS2 is high: respiratory rate 26 scores 3, SpO2 93% scores 2, supplemental oxygen 2, systolic 104 scores 1, pulse 122 scores 2 and temperature 38.4 °C scores 1, a total of 11. A score of 7 or more requires emergency assessment by a team with critical care skills and continuous monitoring. Routine or delayed observations and a ward-only response are dangerously inadequate. Antipyretics treat the number, not the patient, who may have a pancreatic leak.`,
    },
    {
      id: 'q16',
      question: `A 60-year-old woman has a mean arterial pressure of 58 mmHg after an epidural top-up, 12 hours after an anterior resection. Pulse is 120 per minute and drain output has increased with fresh blood. What is the most important consideration?`,
      options: [
        `Hypotension must be attributed to bleeding until proven otherwise and assessed urgently`,
        `The hypotension is due to epidural sympathetic block and needs only a vasopressor`,
        `The epidural should be removed immediately and the patient observed`,
        `She should be given a bolus of morphine for pain`,
        `She needs furosemide because of reduced urine output`,
      ],
      correctAnswer: 0,
      explanation: `Tachycardia and fresh blood in the drain suggest haemorrhage; epidural block typically causes hypotension with a normal or slow heart rate. Attributing hypotension to the epidural is a classic error that delays recognition of bleeding or sepsis. A vasopressor alone or epidural removal does not address the cause. Extra morphine may worsen hypotension. Furosemide is harmful in hypovolaemia. She needs resuscitation, bloods, cross-match and senior surgical review.`,
    },
    {
      id: 'q17',
      question: `A patient with diabetes on insulin is nil by mouth after a major laparotomy. Capillary blood glucose is 17 mmol/L. Which approach is most appropriate?`,
      options: [
        `Withhold all insulin until he eats`,
        `Give his usual long-acting insulin dose plus oral hypoglycaemic tablets`,
        `Start a variable-rate intravenous insulin infusion with glucose-containing fluid and hourly glucose monitoring`,
        `Give 50% dextrose to prevent hypoglycaemia`,
        `Give a single dose of 20 units of soluble insulin subcutaneously`,
      ],
      correctAnswer: 2,
      explanation: `An insulin-treated patient who is nil by mouth after major surgery is best managed with a variable-rate intravenous insulin infusion plus glucose-containing fluid, adjusting to a target of roughly 6–10 mmol/L. Withholding insulin risks ketoacidosis. Oral agents are useless while nil by mouth and some are harmful. 50% dextrose is for treating hypoglycaemia, not prevention, and injures veins. A large single subcutaneous dose is unpredictable and risks hypoglycaemia.`,
    },
    {
      id: 'q18',
      question: `A 45-year-old woman had a clean inguinal hernia repair with mesh. The resident proposes to continue intravenous ceftriaxone for five days. What is the most appropriate advice?`,
      options: [
        `Continue for five days because mesh is in place`,
        `A single prophylactic dose given shortly before incision is sufficient`,
        `Switch to oral amoxicillin–clavulanate for seven days`,
        `Give antibiotics only after the wound swab is positive`,
        `Continue antibiotics until the sutures are removed`,
      ],
      correctAnswer: 1,
      explanation: `For clean and clean-contaminated procedures, WHO and CDC guidelines recommend a single prophylactic dose timed shortly before incision (usually within 60 minutes), with re-dosing only for long operations; postoperative continuation does not reduce SSI and promotes resistance and C. difficile, even when mesh is used. Prolonged intravenous or oral courses are unnecessary. Waiting for a positive swab is about treatment, not prophylaxis, and swabs from clean wounds often grow contaminants.`,
    },
    {
      id: 'q19',
      question: `A 23-year-old man with sickle cell anaemia (HbSS) develops fever, chest pain, SpO2 of 88% on air and a new right lower zone infiltrate two days after a splenectomy. What is the most likely diagnosis?`,
      options: [
        `Pulmonary embolism`,
        `Subphrenic abscess`,
        `Simple atelectasis`,
        `Aspiration pneumonitis`,
        `Acute chest syndrome`,
      ],
      correctAnswer: 4,
      explanation: `A new pulmonary infiltrate with fever, chest pain and hypoxaemia in a patient with sickle cell disease is acute chest syndrome, a leading cause of postoperative death in these patients, precipitated by hypoventilation after upper abdominal surgery. It needs oxygen, analgesia, incentive spirometry, antibiotics and often transfusion. Atelectasis is the precursor but does not account for the full picture. PE rarely causes infiltrate with fever this early. A subphrenic abscess appears later. Aspiration needs a history.`,
    },
    {
      id: 'q20',
      question: `Four days after a laparotomy for adhesive small bowel obstruction, a 60-year-old patient still has abdominal distension and no flatus. He is not tachycardic, afebrile, and the abdomen is not tender. He is receiving regular morphine. Serum potassium is 3.0 mmol/L. What is the most appropriate management?`,
      options: [
        `Immediate relaparotomy`,
        `Start neostigmine infusion`,
        `Commence total parenteral nutrition`,
        `Correct potassium and magnesium, reduce opioids, decompress if vomiting and mobilise`,
        `Give a stimulant laxative and enema`,
      ],
      correctAnswer: 3,
      explanation: `Without signs of sepsis or peritonism, this is prolonged ileus with reversible contributors: hypokalaemia and opioids. Management is supportive: correct electrolytes, use opioid-sparing analgesia, nasogastric decompression if vomiting, and mobilise, while watching for signs of leak. Relaparotomy is not indicated without evidence of obstruction or sepsis. Neostigmine is used for colonic pseudo-obstruction, not small bowel ileus after laparotomy. TPN is premature on the fourth day. Stimulant laxatives are inappropriate in a fresh laparotomy.`,
    },
    {
      id: 'q21',
      question: `A 34-year-old man has a laparotomy for a ruptured spleen and receives large volumes of crystalloid and blood. Eighteen hours later his abdomen is tense, urine output is 5 mL/h, peak airway pressures on the ventilator are rising and bladder pressure is 28 mmHg. What is the most likely diagnosis?`,
      options: [
        `Prerenal acute kidney injury due to hypovolaemia`,
        `Paralytic ileus`,
        `Transfusion-related acute lung injury`,
        `Reactionary haemorrhage alone`,
        `Abdominal compartment syndrome`,
      ],
      correctAnswer: 4,
      explanation: `Sustained intra-abdominal pressure above about 20 mmHg with new organ dysfunction (oliguria, rising airway pressures) after massive resuscitation is abdominal compartment syndrome. It may coexist with bleeding, but the elevated bladder pressure and multiorgan effects define it. Management is medical decompression and, if unresponsive, decompressive laparotomy. Simple prerenal AKI does not cause a tense abdomen or rising ventilator pressures. Ileus alone does not cause organ failure. TRALI causes hypoxaemia without abdominal signs.`,
    },
    {
      id: 'q22',
      question: `A 66-year-old man develops new atrial fibrillation at 140 per minute on the fifth day after an oesophagectomy. He is mildly febrile and his blood pressure is 118/70 mmHg. What should be the priority after initial rate control?`,
      options: [
        `Start warfarin and plan elective cardioversion`,
        `Discharge to a cardiology clinic once rate controlled`,
        `Give digoxin and continue routine care`,
        `Search for an anastomotic leak and other precipitants such as sepsis and hypokalaemia`,
        `Arrange urgent synchronised DC cardioversion`,
      ],
      correctAnswer: 3,
      explanation: `New atrial fibrillation after oesophageal or major abdominal surgery is often a sign of an underlying problem, most importantly anastomotic leak and sepsis, and also hypoxaemia and electrolyte disturbance. Treating the rhythm alone misses the cause. Warfarin in the early postoperative period carries bleeding risk and does not address the trigger. DC cardioversion is for haemodynamic instability, which is absent. Routine care or discharge ignores a red flag.`,
    },
    {
      id: 'q23',
      question: `A 48-year-old woman is breathless 36 hours after a laparotomy. She received 7 litres of intravenous fluid in 24 hours, has orthopnoea, bibasal crackles, a raised JVP and SpO2 of 90% on air. ECG shows sinus tachycardia only. What is the most appropriate management?`,
      options: [
        `Further fluid boluses for presumed sepsis`,
        `Start therapeutic heparin for presumed pulmonary embolism`,
        `Sit her up, give oxygen, stop intravenous fluids and give IV furosemide, and check troponin`,
        `Start broad-spectrum antibiotics for pneumonia`,
        `Arrange urgent bronchoscopy`,
      ],
      correctAnswer: 2,
      explanation: `A large positive fluid balance with orthopnoea, crackles and raised JVP indicates pulmonary oedema from fluid overload. Management is to sit her up, give oxygen, stop fluids and give a loop diuretic, and to look for myocardial ischaemia as a contributor. More fluid would worsen her. PE causes a clear chest and does not raise the JVP with crackles. Pneumonia is unlikely at 36 hours with these signs. Bronchoscopy is for mucus plugging or lobar collapse.`,
    },
    {
      id: 'q24',
      question: `A 37-year-old man has a temperature of 39.5 °C, rapidly spreading purplish discoloration and severe pain around his laparotomy wound 36 hours after surgery for a perforated colon. There is thin grey discharge and crepitus. What is the most appropriate management?`,
      options: [
        `Resuscitation, broad-spectrum antibiotics and urgent radical surgical debridement`,
        `Open the skin sutures and dress the wound on the ward`,
        `Oral antibiotics and review in 48 hours`,
        `Wound swab and wait for culture results before starting antibiotics`,
        `Hyperbaric oxygen therapy as primary treatment`,
      ],
      correctAnswer: 0,
      explanation: `Pain out of proportion, spreading dusky skin, grey discharge, crepitus and systemic toxicity early after contaminated surgery indicate necrotising soft tissue infection, a surgical emergency. Treatment is resuscitation, broad-spectrum antibiotics and immediate radical debridement, repeated as needed. Simple wound opening on the ward is insufficient. Oral antibiotics or waiting for culture would allow rapid fatal spread. Hyperbaric oxygen is an adjunct at most, never a substitute for debridement.`,
    },
    {
      id: 'q25',
      question: `A 26-year-old woman at 20 weeks of gestation is recovering after an open appendicectomy. Which analgesic regimen is most appropriate?`,
      options: [
        `Regular diclofenac with paracetamol as needed`,
        `Regular paracetamol with titrated opioid for breakthrough pain`,
        `Regular ibuprofen and codeine`,
        `High-dose aspirin`,
        `No analgesia, to avoid any fetal drug exposure`,
      ],
      correctAnswer: 1,
      explanation: `In pregnancy, paracetamol is the foundation of postoperative analgesia, with opioids titrated for breakthrough pain under obstetric guidance. NSAIDs such as diclofenac, ibuprofen and high-dose aspirin are generally avoided in pregnancy, particularly from 20 weeks and in the third trimester, because of risks such as oligohydramnios and premature closure of the ductus arteriosus. Withholding analgesia is harmful: uncontrolled pain causes maternal stress, immobility, atelectasis and VTE risk, and may increase the risk of preterm labour.`,
    },
  ],
};

export default article;
