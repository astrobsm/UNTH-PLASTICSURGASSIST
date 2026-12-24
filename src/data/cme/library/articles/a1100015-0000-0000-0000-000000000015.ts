import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `TPR Charts and Patient Monitoring in Surgical Care: Vital Signs, Early Warning and Escalation`,

  overview: `Every surgical patient on a ward is watched through a small set of numbers: temperature, pulse, respiration, blood pressure, oxygen saturation, level of consciousness, pain and urine output. The traditional TPR (temperature, pulse and respiration) chart that hung at the foot of the bed has grown into the modern observation chart, the fluid balance chart, the drain chart and a family of specialised charts for neurological, neurovascular and flap observations. These charts are not paperwork. They are the main instrument by which a ward detects that a patient is bleeding, leaking, becoming septic, retaining carbon dioxide or sliding into kidney failure, usually hours before the patient collapses.

The central problem in postoperative care is not that complications happen: they happen in every unit in the world. The problem is that complications are recognised late and treated late. Hospitals with high and low surgical mortality often have similar complication rates; what separates them is how reliably they rescue patients once a complication begins. Failure to rescue is, at its heart, a failure of monitoring and of the response to monitoring. In much of sub-Saharan Africa, where nurse staffing is thin, equipment is shared and power supply is unreliable, getting the basics of observation right is one of the cheapest and most effective ways to save surgical lives.

This lecture builds the subject from first principles for the medical student on the first surgery posting and adds the practical depth a house officer needs on the ward at night. It starts with why monitoring matters and the physiology that makes vital signs change, then takes each vital sign in turn: how to measure it properly, what is normal, what abnormal values mean in a surgical patient, and the pitfalls that mislead. It then describes the observation chart itself, how often observations should be done and how they should be recorded, and explains early warning scores, especially NEWS2, with their response thresholds and their limitations. Later sections cover fluid balance, urine output and drains, specialised postoperative monitoring (including the flap and neurovascular observations that are central to plastic and orthopaedic surgery), the structured response to the deteriorating patient using ABCDE and SBAR, special groups (children, older people and pregnant women) and the realities of monitoring in a resource-limited hospital.

The recommendations draw on standard textbooks and on guidance from the Royal College of Physicians (NEWS2), the National Institute for Health and Care Excellence (NICE), the British Thoracic Society, KDIGO, the Advanced Trauma Life Support programme and the Advanced Paediatric Life Support group. Where these differ, the lecture says so. The message to carry away is simple: **an observation is only useful if it is measured accurately, recorded completely, interpreted as a trend and acted on.**`,

  learningObjectives: [
    `Explain why systematic monitoring of vital signs reduces failure to rescue after surgery, and describe the physiological basis of the changes seen in hypovolaemia, sepsis and respiratory failure.`,
    `Measure temperature, pulse, blood pressure, respiratory rate and oxygen saturation correctly, state the normal adult ranges, and recognise the common technical errors and device limitations, including pulse oximetry bias in darker skin.`,
    `Interpret patterns on a TPR chart, including fever patterns, the timing of postoperative fever, rising pulse with falling blood pressure, and relative bradycardia.`,
    `Calculate a NEWS2 score from a set of observations, state its response thresholds, and explain when the score must be overridden by clinical judgement.`,
    `Complete and interpret a fluid balance chart, urine output record and drain chart, and apply the KDIGO urine output criteria for acute kidney injury.`,
    `Describe the specialised postoperative observations used after major abdominal, orthopaedic, vascular, head and neck, and free flap surgery.`,
    `Assess a deteriorating surgical patient using the ABCDE approach and escalate using SBAR, documenting the event clearly.`,
    `Adapt normal values and monitoring to children, older people and pregnant women, and organise safe monitoring in a ward with limited staff and equipment.`,
  ],

  sections: [
    {
      title: `Why Monitoring Matters: Failure to Rescue`,
      content: `Monitoring means the repeated, structured measurement and recording of physiological variables so that change can be detected early and acted upon. On a surgical ward the core variables are the vital signs, supplemented by fluid balance, wound and drain observations and any procedure-specific checks. A single set of observations tells you how the patient is now; a series tells you where the patient is going, and that direction is usually more important than any single number.`,
      subsections: [
        {
          title: `From Nightingale to the Track-and-Trigger Chart`,
          content: `Florence Nightingale's work in the Crimean War is usually cited as the beginning of systematic bedside observation and record keeping, and she showed that careful nursing observation and sanitation changed outcomes. For most of the twentieth century the ward chart was a graph of temperature and pulse, with respiration written underneath, recorded four-hourly by the nurse. Blood pressure, pulse oximetry, conscious level, pain scores and urine output were added piecemeal.

The modern chart is designed as a **track-and-trigger** tool. Tracking means plotting observations so trends are visible. Triggering means that particular values, or a combined score, automatically require a defined action: more frequent observations, a doctor's review or a call to the critical care team. The idea is to remove reliance on any one person noticing that something is wrong.`,
        },
        {
          title: `Deterioration Is Usually Visible in Advance`,
          content: `Cardiac arrest on a general ward is rarely a bolt from the blue. In a frequently cited study by Schein and colleagues, most patients who had an in-hospital cardiac arrest had documented evidence of physiological deterioration or new complaints in the hours before the arrest. Later studies of unplanned intensive care admissions and ward deaths have found the same pattern: abnormal respiratory rate, rising heart rate, falling blood pressure or new confusion were present and often recorded, but were not acted upon, or were acted upon too slowly.

These patients are said to have suffered a **failure to rescue**: they developed a potentially treatable complication and died because it was not recognised and managed in time. Ghaferi and colleagues, studying inpatient surgery in the United States, found that hospitals with very high and very low mortality had broadly similar rates of major complications; the difference lay in how many of those complications ended in death. Rescue, not prevention alone, separated good hospitals from poor ones.`,
        },
        {
          title: `The African Surgical Picture`,
          content: `The African Surgical Outcomes Study (ASOS), a seven-day prospective cohort of adults having surgery in hospitals across 25 African countries including Nigeria, found that postoperative mortality was about twice the global average even though the patients were younger and had fewer risk factors than patients in comparable high-income cohorts. The investigators argued that a substantial part of this excess reflects failure to rescue patients after complications on the ward, and recommended improved postoperative surveillance as a priority.

The reasons are familiar to anyone who has worked on a Nigerian surgical ward at night: one nurse for many patients, shared thermometers and blood pressure machines, few pulse oximeters, intermittent electricity, junior doctors covering several wards, and patients who present late with advanced disease. None of these problems can be solved by a chart alone, but a well-designed chart used properly makes the most of the staff and equipment available. Monitoring is a low-technology intervention with high returns.`,
        },
        {
          title: `What Monitoring Is For`,
          content: `Observation charts serve several purposes at once:

- **Detection**: picking up complications such as haemorrhage, sepsis, anastomotic leak, pulmonary embolism, respiratory depression from opioids and acute kidney injury early.
- **Titration**: guiding fluids, oxygen, analgesia, vasoactive drugs and insulin against a measured response.
- **Communication**: allowing nurses, doctors and the next shift to see the same picture without relying on memory.
- **Decision support**: early warning scores convert observations into a recommended response.
- **Medico-legal record**: in a complaint or inquiry, the chart is the contemporaneous evidence of what was seen and done.
- **Audit and quality improvement**: completed charts allow a unit to measure its own performance, for example how often a high score led to timely review.`,
        },
      ],
    },
    {
      title: `The Physiology Behind the Numbers`,
      content: `Vital signs change because the body is defending its oxygen delivery. Oxygen delivery depends on cardiac output (heart rate multiplied by stroke volume), the haemoglobin concentration and its saturation with oxygen. When any of these falls, or when the tissues need more oxygen (fever, sepsis, shivering, pain), compensatory mechanisms are recruited in a predictable order. Understanding that order explains why some signs change early and others late.`,
      subsections: [
        {
          title: `Compensation in Hypovolaemia`,
          content: `When circulating volume falls, for example from postoperative bleeding, venous return and stroke volume fall. Baroreceptors in the carotid sinus and aortic arch sense the reduced stretch and increase sympathetic outflow. The result is:

- **Tachycardia**, to maintain cardiac output despite a smaller stroke volume.
- **Vasoconstriction** of skin, gut and kidney, giving cool peripheries, prolonged capillary refill, pallor and a falling urine output.
- **Narrowing of the pulse pressure**, because diastolic pressure is held up by vasoconstriction while systolic pressure starts to fall.
- **Tachypnoea**, driven partly by anxiety and partly by developing lactic acidosis.
- **Anxiety, restlessness and later confusion** as cerebral perfusion falls.

Systolic blood pressure is defended by these mechanisms and often stays normal until a large part of the blood volume has been lost. Hypotension in a bleeding patient is therefore a late sign that compensation is failing, not an early warning. The young, fit patient and the pregnant woman compensate especially well, and may look deceptively stable until shortly before collapse.`,
        },
        {
          title: `Why Respiratory Rate Rises Early`,
          content: `Respiratory rate is controlled by central and peripheral chemoreceptors that respond to carbon dioxide, hydrogen ion concentration and, less strongly, to hypoxaemia. Almost every serious illness produces either hypoxaemia or metabolic acidosis: sepsis and hypoperfusion produce lactic acid, kidney injury produces retained acids, diabetic ketoacidosis produces ketoacids, and pneumonia, atelectasis, pulmonary oedema and pulmonary embolism produce hypoxaemia. The respiratory centre responds by increasing ventilation, often before heart rate or blood pressure change.

This is why respiratory rate is regarded as one of the most sensitive single markers of a sick patient, and why the review by Cretikos and colleagues called it the neglected vital sign: it is the observation most often estimated, guessed or left blank. A respiratory rate of 25 or more per minute in an adult on a surgical ward should always be explained.`,
        },
        {
          title: `The Systemic Response to Sepsis`,
          content: `Infection triggers release of inflammatory mediators that cause fever (via prostaglandin E2 resetting the hypothalamic set point), vasodilatation, capillary leak and increased metabolic demand. The patient becomes tachycardic and tachypnoeic, the peripheries may be warm early and cold later, blood pressure falls as vascular tone is lost, and organ dysfunction appears as confusion, oliguria and rising lactate. Older, immunosuppressed and malnourished patients, and those on steroids, may not mount a fever at all; hypothermia in sepsis signals a worse prognosis.

The Sepsis-3 definitions describe sepsis as life-threatening organ dysfunction caused by a dysregulated host response to infection. The bedside qSOFA prompt (respiratory rate of 22 or more, altered mentation, systolic pressure of 100 mmHg or less) was proposed to identify patients outside intensive care who are at higher risk of a poor outcome, but it is a prognostic tool rather than a screening test, and many guidelines now prefer NEWS2 for ward screening.

Serum lactate adds information the chart cannot give. A lactate above 2 mmol/L in a patient with suspected infection indicates tissue hypoperfusion or metabolic stress, and a value of 4 mmol/L or more marks high risk even when the blood pressure is normal. Sepsis-3 defines **septic shock** as sepsis needing vasopressors to keep the MAP at 65 mmHg or more, with a lactate above 2 mmol/L despite adequate fluid resuscitation. A falling lactate after treatment is reassuring; a rising one means the response is not working. Where a point-of-care analyser is available, measure it in every septic or shocked surgical patient.`,
        },
      ],
    },
    {
      title: `Temperature`,
      content: `Core body temperature is held within a narrow range by the hypothalamus, with a normal diurnal variation of roughly half a degree Celsius: lowest in the early morning and highest in the late afternoon. Most adult reference ranges put normal core temperature at about 36.1–37.5 °C depending on site and method. Fever is usually defined in surgical practice as a temperature of 38.0 °C or more; NEWS2 scores 38.1–39.0 °C as 1 point and 39.1 °C or above as 2 points. Hypothermia is a core temperature below 35.0 °C.`,
      subsections: [
        {
          title: `Measurement Sites and Their Accuracy`,
          content: `| Site | Method | Strengths | Pitfalls |
|---|---|---|---|
| Oral (sublingual) | Electronic or mercury-free glass thermometer, 1–3 minutes | Simple, reasonably accurate in cooperative adults | Falsely low after cold drinks or mouth breathing; unsafe in confused patients and young children |
| Axillary | Probe high in the dry axilla, arm held against the chest | Safe, widely used in children and on Nigerian wards | Reads lower than core; misleading if the probe is badly placed or the axilla is wet |
| Tympanic | Infrared probe in the ear canal | Fast, close to core when the technique is right | Ear wax, a small canal and poor probe angle give low readings |
| Rectal | Probe 2–3 cm into the rectum in adults | Close to core temperature | Uncomfortable, undignified, lags behind rapid change; avoid in neutropenia and after rectal surgery |
| Oesophageal, bladder or pulmonary artery | Probes in theatre and intensive care | True core values for anaesthesia and critical care | Invasive, need equipment |

Record the site used and use the same site for serial readings, so that a change in the number reflects a change in the patient rather than a change in method. Adding a fixed amount to an axillary reading to "convert" it to core is a crude habit that guidelines do not support; record what was measured.`,
        },
        {
          title: `Fever Patterns on the TPR Chart`,
          content: `Before modern investigations the shape of the temperature curve was a diagnostic tool, and it still carries useful information when charted carefully.

| Pattern | Description | Classic associations |
|---|---|---|
| Continuous (sustained) | Elevated throughout, daily fluctuation under 1 °C | Lobar pneumonia, typhoid in the second week |
| Remittent | Elevated throughout, fluctuation over 1 °C, never normal | Many bacterial infections, infective endocarditis |
| Intermittent | Spikes with return to normal between them | Abscess, cholangitis, malaria, line sepsis |
| Hectic (swinging) | Wide daily swings with rigors | Undrained pus: subphrenic, pelvic or wound abscess, empyema |
| Relapsing | Days of fever alternating with afebrile days | Borreliosis, some lymphomas (Pel-Ebstein pattern) |
| Step-ladder rise | Temperature climbs a little higher each day | Typhoid (enteric) fever in the first week |

A swinging fever after abdominal surgery is a classical sign of a collection until proved otherwise. In Nigeria and much of West Africa, malaria remains an important cause of postoperative fever, and enteric fever with typhoid ileal perforation is a common surgical emergency; both should be in the differential of a febrile surgical patient. Relative bradycardia (a pulse lower than expected for the degree of fever) is a classical, though inconsistent, feature of typhoid.`,
        },
        {
          title: `Timing of Postoperative Fever`,
          content: `Timing narrows the differential diagnosis, although no rule replaces examination.

| Time after surgery | Common causes | Think also of |
|---|---|---|
| Within 24–48 hours | Physiological inflammatory response to tissue injury, transfusion reaction, pre-existing infection | Malignant hyperthermia (in theatre or recovery), early necrotising infection, aspiration |
| Days 2–5 | Pneumonia, urinary tract infection (especially with a catheter), intravenous cannula phlebitis | Malaria in endemic areas, drug reaction |
| Days 5–10 | Surgical site infection, anastomotic leak, intra-abdominal or pelvic collection | Deep vein thrombosis and pulmonary embolism, cholecystitis |
| After day 10 | Deep collection, prosthetic or line infection, venous thromboembolism | Drug fever, Clostridioides difficile colitis |

Atelectasis is traditionally blamed for early postoperative fever, but the evidence linking the two is weak; most early fevers reflect the inflammatory response to surgery and settle without treatment. The practical point is that an early mild fever in a well patient needs examination and chest physiotherapy, not reflex antibiotics, while fever with tachycardia, tachypnoea or a rising early warning score needs a full sepsis assessment at any time after surgery.`,
        },
        {
          title: `Hypothermia and Hyperthermia`,
          content: `Perioperative hypothermia is common after long operations, open body cavities, cold theatres, large volumes of unwarmed fluid and massive transfusion, and in small children and the elderly. It impairs clotting, increases wound infection and cardiac events, delays drug metabolism and causes shivering, which raises oxygen consumption sharply. Postoperative temperature must be recorded on arrival in recovery and on the ward, and active warming (warm blankets, forced-air warmers if available, warmed fluids) used when it is low.

Hypothermia in a septic patient is an ominous sign. Very high temperatures with rigidity soon after a volatile anaesthetic or suxamethonium should raise the possibility of malignant hyperthermia, a rare anaesthetic emergency recognised by rising end-tidal carbon dioxide, tachycardia, muscle rigidity and later hyperthermia; it is managed by the anaesthetist, who stops the volatile agent and gives intravenous dantrolene (initially 2.5 mg/kg) where available. Other causes of extreme temperature include heat stroke, thyroid storm, neuroleptic malignant syndrome and severe transfusion reactions.`,
        },
      ],
    },
    {
      title: `Pulse and Heart Rate`,
      content: `The normal adult resting heart rate is about 60–100 beats per minute; NEWS2 treats 51–90 as normal and scores values outside that band. Fit young adults may be lower, and anxiety, pain and fever raise it. The pulse should be palpated, usually at the radial artery, and assessed for **rate, rhythm, volume and character**. Count for a full 30 seconds if regular and 60 seconds if irregular. A pulse oximeter's displayed rate is a useful check, but it can undercount in atrial fibrillation and with poor perfusion.`,
      subsections: [
        {
          title: `Tachycardia in the Surgical Patient`,
          content: `Unexplained tachycardia is the commonest early sign that something is going wrong after surgery. The causes can be grouped:

| Group | Examples |
|---|---|
| Volume loss | Haemorrhage (wound, drain, concealed intra-abdominal or retroperitoneal), dehydration, high stoma or nasogastric losses, third-space losses |
| Sepsis and inflammation | Anastomotic leak, collection, pneumonia, urinary or line infection, pancreatitis |
| Cardiorespiratory | Pulmonary embolism, myocardial ischaemia, atrial fibrillation, hypoxaemia, pneumothorax after central line insertion |
| Pain and distress | Uncontrolled pain, urinary retention, anxiety, alcohol withdrawal |
| Drugs and metabolic | Beta-agonists, missed beta-blocker, thyrotoxicosis, hypoglycaemia, anaemia |

A heart rate that creeps from 80 to 110 over 12 hours in a patient after bowel anastomosis is a leak until shown otherwise, even if the temperature and blood pressure are normal. "He is just in pain" should be the last explanation accepted, not the first, and should be tested by giving analgesia and re-measuring.`,
        },
        {
          title: `Bradycardia, Irregularity and Masking Drugs`,
          content: `Bradycardia below 50 per minute may be normal in athletes but in a surgical patient suggests drugs (beta-blockers, digoxin, opioids, neostigmine), heart block, hypothermia, hypoxaemia in children (a pre-arrest sign), vagal stimulation (for example during bladder or bowel distension) or raised intracranial pressure. **Cushing's response** of bradycardia, hypertension and irregular respiration in a head-injured patient indicates impending brainstem herniation and needs immediate neurosurgical action.

An irregularly irregular pulse is usually atrial fibrillation, which is common after thoracic, oesophageal and major abdominal surgery and is often triggered by sepsis, hypovolaemia, electrolyte disturbance (especially low potassium or magnesium) or pain. New postoperative atrial fibrillation is a sign to look for a cause, not only to slow the rate.

Remember that **beta-blockers, calcium channel blockers and pacemakers blunt the tachycardic response** to bleeding and sepsis. In such patients a heart rate of 85 may represent significant stress, and other signs (respiratory rate, perfusion, urine output, lactate) carry more weight.`,
        },
      ],
    },
    {
      title: `Blood Pressure and Perfusion`,
      content: `Blood pressure is the product of cardiac output and systemic vascular resistance. It is one of the most frequently measured and most frequently misinterpreted signs. A normal blood pressure does not mean normal perfusion, and a single low reading on a faulty machine does not mean shock. Always interpret blood pressure with the heart rate, peripheral perfusion, conscious level and urine output, and against the patient's own baseline.`,
      subsections: [
        {
          title: `Measuring Blood Pressure Properly`,
          content: `Common errors in measurement are avoidable:

- **Cuff size**: the bladder should encircle about 80% of the upper arm. A cuff that is too small over-reads (a frequent problem in obese patients); one that is too large under-reads.
- **Position**: the arm should be supported at heart level, with the patient seated or lying and rested for a few minutes where possible.
- **Technique**: with a manual sphygmomanometer, palpate the systolic pressure first, inflate 20–30 mmHg above it, deflate at about 2–3 mmHg per second, and record the appearance (phase I) and disappearance (phase V) of the Korotkoff sounds.
- **Automated machines**: oscillometric devices are convenient but can be inaccurate in arrhythmias, shivering, very low pressures and with movement. If a reading is unexpectedly low or high, repeat it manually.
- **Recording**: write the actual figures; do not round, and note the arm used if pressures differ between arms.

Know the patient's preoperative blood pressure. A systolic of 110 mmHg is unremarkable in a young woman but may represent significant relative hypotension in a man whose usual systolic is 170 mmHg.`,
        },
        {
          title: `Derived Values: MAP, Pulse Pressure, Shock Index`,
          content: `**Mean arterial pressure (MAP)** approximates the average perfusion pressure and is estimated as diastolic pressure plus one third of the pulse pressure. A MAP of at least 65 mmHg is the usual initial target in septic shock (Surviving Sepsis Campaign), but patients with chronic hypertension may need more to maintain kidney and brain perfusion.

**Pulse pressure** (systolic minus diastolic) is normally about 40 mmHg. It narrows in early hypovolaemia and cardiac tamponade, and widens in early sepsis (vasodilatation), aortic regurgitation, thyrotoxicosis and raised intracranial pressure.

**Shock index** is heart rate divided by systolic pressure. A value above about 0.9–1.0 in an adult suggests significant hypovolaemia or shock even when each number looks only mildly abnormal; for example, a pulse of 110 with a systolic of 105 gives a shock index above 1.0.

**Capillary refill time** (press on the nail bed or sternum for 5 seconds and release) is normally 2 seconds or less in a warm environment, although up to 3 seconds is often accepted in adults and older people. It is affected by ambient temperature and age, but a prolonged refill with cool peripheries in a postoperative patient is a valuable sign of poor perfusion that needs no equipment.`,
        },
        {
          title: `Estimating Blood Loss: ATLS Classes`,
          content: `The Advanced Trauma Life Support classification of haemorrhagic shock is a teaching framework for the expected physiological response to blood loss in a healthy 70 kg adult. It applies equally to postoperative bleeding.

| Feature | Class I | Class II | Class III | Class IV |
|---|---|---|---|---|
| Blood loss (% of volume) | Under 15% | 15–30% | 31–40% | Over 40% |
| Heart rate | Normal | Normal to raised | Raised | Markedly raised |
| Systolic pressure | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Respiratory rate | Normal | Normal | Normal or raised | Raised |
| Urine output | Normal | Normal | Reduced | Minimal |
| Mental state | Normal or slightly anxious | Anxious | Anxious or confused | Confused or lethargic |

The tenth edition of the ATLS manual emphasises that these classes are a guide, that individual patients vary widely, and that base deficit and the response to initial fluid or blood are more useful in practice. The important lesson remains that **a patient can lose up to 30% of the blood volume before systolic pressure falls**. Hypotension after surgery should therefore be treated as a sign of major loss until proved otherwise.`,
        },
        {
          title: `Hypotension and Hypertension After Surgery`,
          content: `Causes of postoperative hypotension include hypovolaemia (bleeding, inadequate replacement, high losses), the vasodilatation of epidural or spinal anaesthesia, sepsis, anaphylaxis, cardiogenic causes (myocardial infarction, arrhythmia, tamponade), obstructive causes (pulmonary embolism, tension pneumothorax) and drugs (antihypertensives, opioids, sedatives). The first step is always to assess the whole patient using ABCDE, and to consider bleeding first in a surgical patient.

Postoperative hypertension is most often due to pain, anxiety, a full bladder, hypoxaemia, hypercapnia, or omitted regular antihypertensive medication. Treat the cause before treating the number; giving an antihypertensive to a patient whose hypertension is due to urinary retention or hypoxia is dangerous. Severe hypertension with headache, confusion or bradycardia in a neurosurgical or head-injured patient raises concern about intracranial pressure, and new hypertension in a pregnant or recently delivered woman suggests pre-eclampsia.`,
        },
      ],
    },
    {
      title: `Respiratory Rate and Oxygen Saturation`,
      content: `Respiratory rate and oxygen saturation are complementary. Respiratory rate tells you how hard the patient is working to maintain gas exchange and acid–base balance. Oxygen saturation tells you whether that work is succeeding at oxygenating the blood, but says nothing about carbon dioxide clearance. A patient can have a normal saturation on oxygen while hypoventilating to death from opioids, and a patient can maintain a normal saturation by breathing at 35 breaths per minute while developing metabolic acidosis from sepsis.`,
      subsections: [
        {
          title: `Counting the Respiratory Rate`,
          content: `The normal adult respiratory rate is 12–20 breaths per minute. NEWS2 scores 21–24 as 2 points and 25 or more, or 8 or fewer, as 3 points. The rate should be counted, not estimated, for a full 60 seconds, ideally while appearing to take the pulse so that the patient does not alter breathing. Audits repeatedly show clusters of recorded rates at 18 or 20, which suggests that the number was written rather than counted.

While counting, observe the **pattern and work of breathing**: use of accessory muscles, recession, nasal flaring, inability to complete sentences, abdominal paradox, and noisy breathing (stridor, gurgling, wheeze). Kussmaul breathing (deep, sighing respiration) suggests metabolic acidosis; slow shallow breathing suggests opioid or sedative effect, exhaustion or a central cause; Cheyne-Stokes breathing suggests severe heart failure or brain injury.`,
        },
        {
          title: `How Pulse Oximetry Works and Fails`,
          content: `A pulse oximeter shines red (about 660 nm) and infrared (about 940 nm) light through a pulsatile vascular bed and calculates the ratio of oxygenated to deoxygenated haemoglobin from the different absorption of the two wavelengths during the pulsatile part of the signal. The displayed value is the peripheral saturation, SpO2, an estimate of arterial saturation (SaO2).

| Limitation | Effect | What to do |
|---|---|---|
| Poor perfusion, cold fingers, shock | Weak or absent signal, falsely low or erratic readings | Warm the hand, try the ear lobe, trust the waveform only if it is clean |
| Movement and shivering | Artefactual readings | Check the displayed pulse rate against the palpated pulse |
| Nail varnish, henna, dirt | Falsely low readings | Remove or use another site |
| Carbon monoxide poisoning | Falsely normal SpO2 (carboxyhaemoglobin read as oxyhaemoglobin) | Arterial co-oximetry |
| Methaemoglobinaemia | Readings tend towards about 85% regardless of true value | Co-oximetry, consider dapsone or local anaesthetic causes |
| Darker skin pigmentation | Tendency to overestimate saturation, especially at lower values | Interpret borderline readings with caution, use blood gases when decisions depend on them |
| Severe anaemia | Saturation may be normal while oxygen content is very low | Measure haemoglobin; saturation is not oxygen delivery |
| Hypoventilation on supplemental oxygen | Normal SpO2 despite rising carbon dioxide | Count respiratory rate, assess sedation, blood gas |

Sjoding and colleagues reported that occult hypoxaemia (arterial saturation below 88% despite an oximeter reading of 92–96%) was about three times as frequent in Black patients as in White patients. This matters directly to practice in Nigeria: a reading of 92% should not be accepted as reassuring in a breathless patient, and an arterial blood gas should be obtained when available and when the decision depends on the number.`,
        },
        {
          title: `Oxygen Targets and the Two NEWS2 Scales`,
          content: `The British Thoracic Society guideline recommends a target saturation of **94–98%** for most acutely ill adults and **88–92%** for those at risk of hypercapnic (type 2) respiratory failure, such as patients with severe chronic obstructive pulmonary disease, morbid obesity with hypoventilation, neuromuscular disease or severe chest wall deformity. Oxygen is a drug: it should be prescribed with a target range, and the device and flow rate recorded on the chart with each set of observations.

NEWS2 has two oxygen saturation scales. **Scale 1** is used for most patients. **Scale 2** is used only for patients with confirmed hypercapnic respiratory failure for whom a clinician has documented a target of 88–92%; on scale 2, high saturations on supplemental oxygen score points because they risk worsening carbon dioxide retention. Using scale 2 for a patient without a documented decision is a common error that falsely lowers the score.

Any patient who needs supplemental oxygen scores 2 points in NEWS2 simply for being on oxygen, because a normal saturation achieved with oxygen means that the lungs are not coping alone. An increasing oxygen requirement is itself a sign of deterioration and should be escalated even if the saturation number is unchanged.`,
        },
      ],
    },
    {
      title: `Consciousness, Pain and Sedation`,
      content: `A change in conscious level is one of the most important and most frequently overlooked signs of serious illness. In a surgical patient, new confusion is caused by hypoxaemia, hypotension, sepsis, hypoglycaemia, electrolyte disturbance (especially hyponatraemia), drugs (opioids, sedatives, anticholinergics), alcohol withdrawal, urinary retention and intracranial events, until each has been considered. It must never be dismissed as "just old age" or "sundowning" without assessment.`,
      subsections: [
        {
          title: `AVPU, ACVPU and the Glasgow Coma Scale`,
          content: `For routine ward observations a simple scale is used. **AVPU** records whether the patient is Alert, responds to Voice, responds to Pain or is Unresponsive. NEWS2 added **new Confusion** to create **ACVPU**, because new-onset confusion, disorientation or agitation is an important marker of deterioration; any score other than A scores 3 points in NEWS2. Roughly, a response only to pain corresponds to a GCS of about 8 or less, at which point the airway may not be protected.

The Glasgow Coma Scale, described by Teasdale and Jennett, gives a more detailed assessment and is used for head injury, neurosurgical patients and anyone with depressed consciousness.

| Component | Response | Score |
|---|---|---|
| Eye opening | Spontaneous | 4 |
| Eye opening | To sound | 3 |
| Eye opening | To pressure | 2 |
| Eye opening | None | 1 |
| Verbal | Orientated | 5 |
| Verbal | Confused | 4 |
| Verbal | Words | 3 |
| Verbal | Sounds | 2 |
| Verbal | None | 1 |
| Motor | Obeys commands | 6 |
| Motor | Localising | 5 |
| Motor | Normal flexion | 4 |
| Motor | Abnormal flexion | 3 |
| Motor | Extension | 2 |
| Motor | None | 1 |

Record the components separately (for example E3 V4 M6), not just the total, and record pupil size and reaction. Any sustained fall in the score needs prompt medical review, with most weight given to a fall in the motor score; a fall of two or more points overall, or a new pupil asymmetry, is an emergency that needs senior review and usually urgent imaging.`,
        },
        {
          title: `Pain as an Observation`,
          content: `Pain should be scored with each set of observations, both at rest and on movement (deep breathing, coughing, turning), using a numerical rating scale (0–10), a verbal rating scale (none, mild, moderate, severe) or, in children and those who cannot self-report, a faces or behavioural scale. Record the score, the intervention and the score after the intervention.

Pain is a diagnostic sign as well as a symptom. Pain that is increasing rather than settling, pain out of proportion to the operation, new pain in a different site, or pain that breaks through good analgesia should prompt a search for a complication: compartment syndrome, limb or bowel ischaemia, anastomotic leak, haematoma under a flap, urinary retention or a tight cast or dressing. Uncontrolled pain also causes tachycardia, hypertension and shallow breathing, so it confounds the other observations and must be treated before they can be interpreted.`,
        },
        {
          title: `Sedation and Opioid Safety`,
          content: `Patients receiving opioids, especially by infusion, patient-controlled analgesia or the epidural or spinal route, need a sedation score with each set of observations. A simple scale grades patients from awake (0), through mildly drowsy and easy to rouse (1), to frequently drowsy and difficult to keep awake (2), to unrousable (3). **Sedation precedes respiratory depression**: a patient who is increasingly drowsy is at risk even if the respiratory rate is still acceptable.

A respiratory rate below 8–10 per minute, a sedation score of 2 or more, or pinpoint pupils in a drowsy patient should lead to stopping the opioid, giving oxygen, supporting the airway and breathing, and giving naloxone. A common adult regimen is 100–200 micrograms intravenously, repeated every 2–3 minutes to effect; some guidelines titrate smaller increments (for example 40 micrograms) to avoid abrupt reversal of analgesia. Naloxone has a shorter duration of action than many opioids, so monitoring must continue after the patient wakes.`,
        },
      ],
    },
    {
      title: `The Observation Chart: Design, Frequency, Records`,
      content: `A good observation chart makes abnormal values hard to miss. Modern charts follow the human-factors principles used in the NEWS2 chart: each parameter has its own row, the normal range is unshaded, abnormal ranges are shaded in progressively stronger colours, and the scoring and escalation instructions are printed on the chart itself. Whatever chart your hospital uses, learn its layout and its key.`,
      subsections: [
        {
          title: `Anatomy of the Chart`,
          content: `A complete adult observation chart includes:

1. Patient identifiers on every page: name, hospital number, date of birth or age, ward.
2. Date and 24-hour time of each set of observations.
3. Respiratory rate.
4. Oxygen saturation, the scale used (1 or 2), and whether the patient is on air or oxygen, with device and flow.
5. Blood pressure, systolic and diastolic.
6. Pulse rate (and rhythm if irregular).
7. Level of consciousness (ACVPU) and new confusion.
8. Temperature and the site used.
9. The aggregate early warning score and the escalation action taken.
10. Pain score and sedation score where relevant.
11. The initials of the person taking the observations.

Supplementary charts sit alongside it: fluid balance, drains and stoma, blood glucose, neurological observations, neurovascular or flap observations, pressure area and fall risk assessments, and the prescription chart. Weight on admission and, where fluid balance matters, daily weight, should be recorded.`,
        },
        {
          title: `Plotting and Reading Trends`,
          content: `Graphical charts are designed for trend recognition. Plot each value as a dot or symbol at the intersection of the value and the time, and join consecutive points so that the slope is visible. Do not write numbers in the boxes of a graph-style chart unless the value is off the scale, in which case write it and flag it.

The traditional TPR graph puts temperature and pulse on the same grid with different scales, so that a rising pulse and a rising temperature run together. **Crossing of the lines** (pulse climbing above a falling blood pressure plotted on the same grid) is a classic picture of developing shock. Read the chart from left to right every time you see the patient: the question is not only "is this value normal?" but "what has happened since this morning?"`,
        },
        {
          title: `How Often to Observe`,
          content: `Frequency should be set by the patient's condition and the score, not by the routine of the ward. NEWS2 sets minimum frequencies: at least every 12 hours for a score of 0, every 4–6 hours for a score of 1–4, at least hourly for a score of 5–6 or a single parameter scoring 3, and continuous monitoring for a score of 7 or more. Surgical practice adds procedure-specific requirements.

| Situation | Typical frequency |
|---|---|
| Recovery room | Continuous SpO2 and ECG; blood pressure every 5–15 minutes |
| Return to ward after major surgery | Every 15–30 minutes for the first 1–2 hours, then hourly for several hours, reducing if stable |
| First 24 hours after major surgery | At least 1–4 hourly according to the operation and score |
| Stable postoperative patient after 24 hours | At least every 4–6 hours |
| Epidural or opioid infusion | At least hourly initially, then per local protocol, including sedation score |
| Free flap | Hourly flap checks for the first 24–48 hours, then reducing |
| Blood transfusion | Before starting, 15 minutes after starting, and within 60 minutes of completing each unit, as a minimum |
| Rising score or clinical concern | Increase immediately; at least hourly until reviewed and improving |

The decision to reduce frequency should be documented by a clinician. When a patient is worrying, observations should be increased at once rather than waiting for the next scheduled round.`,
        },
        {
          title: `Standards of Documentation`,
          content: `- **Measure, do not estimate.** If a value cannot be obtained, write why (for example "patient in theatre" or "no working oximeter on ward"), and escalate the equipment problem.
- **Record a complete set.** A set without a respiratory rate cannot be scored, and incomplete sets are a common finding in reviews of ward deaths.
- **Record in real time.** Never pre-chart or fill in missing observations later from memory.
- **Record the action.** Write the score, who was informed, at what time, and what was decided. "Doctor aware" without a name and time is of little value.
- **Make it legible and signed.** Use 24-hour times and the chart's own symbols.
- **Electronic systems** calculate scores automatically, generate alerts and make trends visible across the hospital, but they depend on accurate data entry, working devices and staff who act on alerts. An alert acknowledged and ignored is no safer than a missed paper score.`,
        },
      ],
    },
    {
      title: `Early Warning Scores`,
      content: `Early warning scores combine several vital signs into a single number that reflects the severity of physiological disturbance. Each parameter receives 0 points when normal and up to 3 points as it becomes more abnormal; the total is linked to a required clinical response. The first aggregate score was described in the late 1990s, the Modified Early Warning Score (MEWS) was validated by Subbe and colleagues in 2001, and the UK National Early Warning Score was introduced by the Royal College of Physicians in 2012 and updated as NEWS2 in 2017. NEWS2 is now used in many countries and is the standard taught in this lecture.`,
      subsections: [
        {
          title: `The NEWS2 Scoring Table`,
          content: `| Parameter | Score 3 | Score 2 | Score 1 | Score 0 | Score 1 | Score 2 | Score 3 |
|---|---|---|---|---|---|---|---|
| Respiratory rate (per min) | 8 or less | None | 9–11 | 12–20 | None | 21–24 | 25 or more |
| SpO2 scale 1 (%) | 91 or less | 92–93 | 94–95 | 96 or more | None | None | None |
| SpO2 scale 2 (%) | 83 or less | 84–85 | 86–87 | 88–92, or 93 or more on air | 93–94 on oxygen | 95–96 on oxygen | 97 or more on oxygen |
| Air or oxygen | None | Oxygen | None | Air | None | None | None |
| Systolic BP (mmHg) | 90 or less | 91–100 | 101–110 | 111–219 | None | None | 220 or more |
| Pulse (per min) | 40 or less | None | 41–50 | 51–90 | 91–110 | 111–130 | 131 or more |
| Consciousness | None | None | None | Alert | None | None | New confusion, V, P or U |
| Temperature (°C) | 35.0 or less | None | 35.1–36.0 | 36.1–38.0 | 38.1–39.0 | 39.1 or more | None |

Worked example: a man on the second day after laparotomy has a respiratory rate of 23 (2 points), SpO2 95% on room air (1 point), systolic pressure 104 (1 point), pulse 112 (2 points), is alert (0) and has a temperature of 38.3 °C (1 point). His NEWS2 score is 7, a high-risk score requiring an emergency response, even though no single value looks dramatic.`,
        },
        {
          title: `NEWS2 Thresholds and Responses`,
          content: `| NEWS2 score | Clinical risk | Minimum monitoring | Response |
|---|---|---|---|
| 0 | Low | Every 12 hours | Continue routine monitoring |
| 1–4 | Low | Every 4–6 hours | Registered nurse assesses and decides whether to increase frequency or escalate |
| 3 in any single parameter | Low to medium | At least hourly | Nurse informs the medical team, who review and decide whether escalation is needed |
| 5–6 | Medium | At least hourly | Urgent review by a clinician competent in acute illness; consider critical care outreach |
| 7 or more | High | Continuous | Emergency assessment by a team with critical care skills, usually including airway skills; consider transfer to a higher level of care |

A score of 5 or more is the key threshold for an urgent clinical response and is also the level at which the RCP advises considering sepsis in a patient with possible infection. These are minimum standards: a clinician may always increase monitoring or escalate below the threshold, and must do so when worried.`,
        },
        {
          title: `MEWS, qSOFA and Paediatric Scores`,
          content: `Many hospitals in Nigeria and elsewhere still use a local Modified Early Warning Score. MEWS versions vary in their cut-offs and usually include respiratory rate, heart rate, systolic pressure, temperature and AVPU, but not oxygen saturation or oxygen use. A score of about 5 or more is commonly used to trigger urgent review. Whichever system your hospital uses, apply it consistently; mixing systems on the same ward causes confusion.

qSOFA (respiratory rate of 22 or more, altered mentation, systolic pressure of 100 mmHg or less; 2 or more points is positive) identifies patients with suspected infection at higher risk of death, but it is less sensitive than NEWS2 for ward screening. Children need paediatric early warning scores (PEWS) with age-specific bands, and pregnant and recently delivered women need obstetric scores (modified early obstetric warning scores), because adult NEWS2 thresholds are not valid in either group.`,
        },
        {
          title: `Limitations of Early Warning Scores`,
          content: `Early warning scores are aids to judgement, not substitutes for it.

- They depend on accurate, complete observations; a guessed respiratory rate gives a meaningless score.
- They do not include urine output, lactate, blood glucose, pain, bleeding from a drain or the surgical context. A patient with a score of 2 and a drain filling with fresh blood is an emergency.
- They are less reliable in patients on beta-blockers, with chronic abnormal baselines, with spinal cord injury, and at the extremes of age.
- A persistently high score in a patient with chronic disease may lead to alarm fatigue. Documented, patient-specific adjustments should be made only by a senior clinician and reviewed regularly.
- A low score does not exclude serious illness. The concern of a nurse, a relative or the patient ("something is wrong") is a valid trigger for review even when the score is low.`,
        },
      ],
    },
    {
      title: `Fluid Balance, Urine Output and Drains`,
      content: `Fluid balance charts record everything that goes into and comes out of the patient, so that the clinician can judge whether the patient is becoming dry or overloaded and can match replacement to losses. They are among the most important and least accurately completed charts on any surgical ward. A fluid chart is only as good as the measuring jug: every volume should be measured, not guessed.`,
      subsections: [
        {
          title: `Completing the Fluid Balance Chart`,
          content: `| Input | Output |
|---|---|
| Oral fluids (measure cups and bottles) | Urine (measured hourly if catheterised and sick) |
| Intravenous fluids, including drug infusions and flushes | Nasogastric aspirate and free drainage |
| Blood and blood products | Vomit (estimate if it cannot be measured, and say so) |
| Enteral or parenteral nutrition | Surgical drains, recorded separately |
| Irrigation fluid (with return recorded) | Stoma and fistula output; diarrhoea |
| Fluid given in theatre (from the anaesthetic chart) | Insensible losses (estimated, not usually charted) |

Sum the totals at fixed times, usually every 24 hours with interim totals per shift, and carry the cumulative balance forward. Insensible losses from skin and lungs are often estimated at several hundred millilitres per day in a temperate climate, and are considerably higher in hot wards, with fever, sweating, tachypnoea and open wounds or burns. Because they are not measured, a "balanced" chart usually means a patient who is slightly negative.

Expected patterns: after major surgery, a positive balance is usual in the first 24–48 hours as fluid moves into injured tissues (third-space losses), followed by a spontaneous diuresis and negative balance as the patient recovers. A balance that stays strongly positive with weight gain, oedema and rising respiratory rate suggests overload; a persistently negative balance with tachycardia and falling urine output suggests under-replacement or ongoing loss.`,
        },
        {
          title: `Urine Output and Acute Kidney Injury`,
          content: `Urine output is a window on renal perfusion and, indirectly, on cardiac output. The minimum acceptable output in an adult is about 0.5 mL/kg/hour; in children 1 mL/kg/hour, and in infants about 1–2 mL/kg/hour. Before concluding that a catheterised patient is oliguric, check for a blocked, kinked or displaced catheter; flush or change it, and scan or palpate the bladder in a patient without a catheter.

The KDIGO guideline defines and stages acute kidney injury using serum creatinine or urine output; the higher stage reached by either criterion applies.

| KDIGO stage | Serum creatinine | Urine output |
|---|---|---|
| 1 | Rise of 26.5 micromol/L (0.3 mg/dL) or more within 48 hours, or 1.5–1.9 times baseline within 7 days | Less than 0.5 mL/kg/h for 6–12 hours |
| 2 | 2.0–2.9 times baseline | Less than 0.5 mL/kg/h for 12 hours or more |
| 3 | 3.0 times baseline or more, or 353.6 micromol/L (4.0 mg/dL) or more, or start of renal replacement therapy | Less than 0.3 mL/kg/h for 24 hours or more, or anuria for 12 hours or more |

Postoperative oliguria is most often due to hypovolaemia, but it is also caused by sepsis, nephrotoxic drugs (non-steroidal anti-inflammatory drugs, aminoglycosides, contrast media), abdominal compartment syndrome, obstruction and the normal antidiuretic stress response to surgery. Assess the whole patient: give a fluid challenge if there are signs of hypovolaemia and no signs of overload, review drugs, check electrolytes and creatinine, and escalate if output does not respond. Diuretics do not treat oliguria due to hypovolaemia and can worsen kidney injury.`,
        },
        {
          title: `Drains, Nasogastric Tubes and Stomas`,
          content: `For each drain record the **volume** per shift and per 24 hours, the **character** (serous, serosanguinous, frank blood, bile, enteric content, chyle, pus, urine) and the **trend**. Label drains by site when there are several, and record them in separate columns.

Warning signs include:

- Fresh blood at more than about 100 mL per hour, or a rising rate of bloody drainage after an initial fall, suggesting active bleeding.
- A change in character to bile, faeculent or turbid fluid, suggesting an anastomotic or biliary leak.
- Milky fluid after neck or thoracic surgery, suggesting a chyle leak.
- A drain that suddenly stops draining in a patient who is becoming unwell; the drain may be blocked or kinked while bleeding or collection continues.

Nasogastric output is recorded as a loss and replaced, typically with sodium chloride 0.9% with added potassium; large volumes cause hypochloraemic, hypokalaemic metabolic alkalosis. Ileostomy output above about 1.5–2 litres per day is considered high and causes rapid dehydration, hypokalaemia and hypomagnesaemia, so stoma output should be measured and charted, not described as "working".`,
        },
        {
          title: `Daily Weight and Maintenance Requirements`,
          content: `Daily weight, measured on the same scale at the same time each morning in similar clothing, is one of the most reliable measures of net fluid change, because 1 kg of acute weight change corresponds to about 1 litre of fluid. It is particularly useful in heart failure, kidney injury, burns and patients on prolonged intravenous therapy. Weight should be recorded on admission for every patient, because it is needed for drug dosing, fluid calculations and urine output targets.

For adults, NICE guidance (CG174) suggests routine maintenance of about 25–30 mL/kg/day of water with about 1 mmol/kg/day each of sodium, potassium and chloride and 50–100 g/day of glucose; lower volumes are advised for older, frail, cardiac and renal patients. For children, the Holliday–Segar method (100 mL/kg/day for the first 10 kg, 50 mL/kg/day for the next 10 kg and 20 mL/kg/day thereafter) is widely used, with isotonic fluids now preferred. Replacement of measured losses (drains, nasogastric aspirate, stoma) is calculated separately from maintenance. The fluid chart is the tool that makes these calculations possible.`,
        },
      ],
    },
    {
      title: `Postoperative and Specialty Monitoring`,
      content: `The general observation chart is supplemented by monitoring tailored to the operation. The first hours after surgery are the period of highest risk for airway problems, bleeding and the effects of anaesthesia; the following days bring the risks of infection, leak, thromboembolism and organ dysfunction. Knowing the specific complications of each operation tells you what to look for.`,
      subsections: [
        {
          title: `Recovery Room and Return to the Ward`,
          content: `In the post-anaesthesia care unit, patients have continuous pulse oximetry, ECG as indicated, frequent blood pressure, respiratory rate and conscious level, pain and nausea scores, temperature, and inspection of the wound and drains. The WHO Surgical Safety Checklist includes the use of pulse oximetry during anaesthesia, and the same principle extends into recovery.

Discharge criteria from recovery to the ward commonly include: a patient who is awake or easily rousable with protective airway reflexes; adequate breathing and stable saturation on air or a defined oxygen prescription; stable heart rate and blood pressure close to baseline; controlled pain and nausea; normal temperature or active warming in progress; no unexpected bleeding; and clear written postoperative instructions, including observation frequency, fluid and analgesia prescriptions and the specific things to watch for. The handover from recovery nurse to ward nurse is a high-risk moment and should be structured.`,
        },
        {
          title: `Monitoring by Type of Surgery`,
          content: `| Surgery | Specific observations | Complications being sought |
|---|---|---|
| Major abdominal | Abdominal examination, drains, nasogastric output, return of bowel function, urine output | Bleeding, anastomotic leak (often around days 3–7), ileus, collection, abdominal compartment syndrome, AKI |
| Thyroid and neck | Airway, voice, neck swelling, drain, symptoms of hypocalcaemia | Neck haematoma causing airway obstruction, recurrent laryngeal nerve injury, hypocalcaemia |
| Orthopaedic and limb trauma | Neurovascular observations of the limb, cast checks, pain | Compartment syndrome, nerve or vascular injury, fat embolism, VTE |
| Vascular | Distal pulses (palpable or Doppler), limb colour, temperature, sensation and movement, groin wounds | Graft thrombosis, distal embolism, bleeding, reperfusion injury |
| Neurosurgical and head injury | GCS components, pupils, limb power | Raised intracranial pressure, haematoma, seizures |
| Urological | Urine colour, catheter drainage, irrigation balance | Clot retention, bleeding, TURP syndrome (hyponatraemia) |
| Burns | Hourly urine output, fluid balance, temperature, perfusion of circumferential burns | Under- or over-resuscitation, sepsis, compartment syndrome |

The house officer should write the specific observations required in the postoperative instructions, not assume that the ward will know them.`,
        },
        {
          title: `Neurovascular Observations of a Limb`,
          content: `After limb surgery, fractures, casts, tourniquet use and vascular procedures, the limb distal to the injury is checked for **colour, warmth, capillary refill, pulses, sensation and movement**, together with pain, at a frequency set by the surgeon (often hourly for the first 24 hours). Always compare with the other limb and with the previous recording.

Acute compartment syndrome is the complication most often missed. The earliest and most reliable sign is **pain out of proportion to the injury, and pain on passive stretching of the muscles** in the compartment, with a tense compartment and increasing analgesic requirement. Loss of pulses and paralysis are late signs; a palpable pulse does not exclude compartment syndrome. If it is suspected, split the cast and dressings down to skin, keep the limb at heart level (not elevated), call the senior surgeon immediately, and prepare for fasciotomy. Regional anaesthetic blocks can mask the pain, so these patients need especially careful observation.`,
        },
        {
          title: `Flap Monitoring in Plastic Surgery`,
          content: `Free tissue transfer and pedicled flaps can fail from arterial insufficiency or, more often, venous congestion, usually within the first 24–72 hours. Early detection and return to theatre can salvage many compromised flaps, so flap observations are as important as vital signs on a plastic surgery ward.

| Sign | Healthy flap | Arterial insufficiency | Venous congestion |
|---|---|---|---|
| Colour | Similar to donor site, pink | Pale, white or mottled | Purple or blue, dusky |
| Capillary refill | About 2 seconds | Slow (over 3 seconds) or absent | Brisk (under 1 second) |
| Temperature | Warm | Cool | Initially warm, later cool |
| Turgor | Soft, normal | Flat, shrunken | Tense, swollen |
| Pinprick bleeding | Bright red after a short delay | Little or none | Rapid dark blood |
| Hand-held Doppler | Clear pulsatile arterial signal | Signal lost | Arterial signal may persist; venous signal altered |

Hourly checks for the first 24–48 hours, then 2–4 hourly, are common practice, but units differ. Systemic factors matter too: keep the patient warm, well filled, pain-free and normotensive, avoid tight dressings, ties or tracheostomy tapes over the pedicle, and position the patient to avoid pressure on the flap. Any change must be reported to the plastic surgery team at once; a flap salvage decision is time-critical.`,
        },
        {
          title: `Blood Glucose and Other Charts`,
          content: `Blood glucose should be monitored in patients with diabetes, those on parenteral nutrition or steroids, those on insulin infusions and any patient with unexplained confusion. Surgical stress causes hyperglycaemia even in non-diabetic patients. Both hypoglycaemia (a reversible cause of coma and seizures) and sustained hyperglycaemia (which increases wound infection) must be recognised and treated. Pressure area assessments, venous thromboembolism risk assessment and nutritional screening are also part of routine surgical monitoring and should be documented on admission and reviewed.`,
        },
      ],
    },
    {
      title: `Recognising and Responding to Deterioration`,
      content: `Recognition is the first half of rescue; response is the second. A ward that records a NEWS2 score of 8 and then waits until the morning round has monitored perfectly and rescued no one. Every house officer must be able to assess a deteriorating patient systematically, start treatment, call for help early and communicate clearly.`,
      subsections: [
        {
          title: `Patterns of Deterioration`,
          content: `**Gradual deterioration** develops over hours or days and is detected by trends. An example of developing sepsis after bowel surgery:

| Time | Pulse | RR | Temp (°C) | Systolic BP | Urine (mL/h) |
|---|---|---|---|---|---|
| Day 2, 08:00 | 86 | 16 | 37.2 | 128 | 60 |
| Day 3, 08:00 | 98 | 20 | 37.9 | 122 | 40 |
| Day 4, 08:00 | 112 | 24 | 38.6 | 106 | 25 |
| Day 4, 20:00 | 128 | 30 | 39.2 | 88 | 10 |

Each day's observations were only slightly worse than the day before, and the NEWS2 score crossed the urgent threshold on the morning of the fourth day. That was the moment for urgent review, a sepsis screen and imaging for a leak, not the evening.

**Sudden deterioration**, for example postoperative haemorrhage, pulmonary embolism or aspiration, produces rapid change over minutes to hours and needs an immediate response. **Compensated deterioration** is the most dangerous pattern: the young patient whose pulse is rising, who is anxious and restless, with a normal blood pressure, is using all of their reserve and may collapse suddenly.`,
        },
        {
          title: `The ABCDE Assessment`,
          content: `Approach the patient using the ABCDE sequence, treating each problem as you find it before moving on.

1. Airway: is the patient talking? Look for obstruction, stridor, secretions or vomit, and neck swelling after thyroid or neck surgery. Use positioning, suction, airway adjuncts and call anaesthesia early. A neck haematoma compressing the airway after thyroidectomy is relieved by opening the wound at the bedside.
2. Breathing: count the respiratory rate, measure saturation, look at chest movement, percuss and auscultate. Give oxygen to the target range. Think of pneumonia, atelectasis, pulmonary oedema, pneumothorax, embolism and opioid toxicity.
3. Circulation: pulse, blood pressure, capillary refill, skin temperature, jugular venous pressure, urine output, drains and wounds. Insert two large-bore cannulae, send blood (full blood count, urea and electrolytes, clotting, group and crossmatch, lactate and cultures if infection is possible), and give a fluid bolus, for example 500 mL of balanced crystalloid over 15 minutes in an adult, reassessing after each bolus. Bleeding patients need blood and surgical control.
4. Disability: ACVPU or GCS, pupils, and a bedside glucose in every deteriorating patient. Review the drug chart for opioids and sedatives.
5. Exposure: examine the whole patient, including the abdomen, wounds, drains, calves, cannula sites and back, maintaining dignity and warmth. Check the temperature.

Then review the charts, results and operation note, form a working diagnosis, and decide on definitive treatment and the level of care needed.`,
        },
        {
          title: `Escalation and SBAR Communication`,
          content: `Escalation should follow a defined chain: the nurse to the ward doctor, the house officer to the senior resident and consultant, and the critical care or rapid response team when the score or the clinical picture demands it. Hierarchy, fear of disturbing a senior at night and the belief that "I should be able to manage this" all delay escalation; good units make it clear that calling early is expected and never criticised.

**SBAR** is the standard structure for an escalation call:

- **Situation**: who you are, where you are, which patient, and the problem in one sentence. "I am the house officer on the male surgical ward. I am calling about Mrs A, day 3 after anterior resection, who has a NEWS2 score of 7."
- **Background**: the operation, relevant history and what has happened so far.
- **Assessment**: the observations, examination findings, what you have done, and what you think is happening. "I think she may have an anastomotic leak with sepsis."
- **Recommendation**: what you need, and by when. "I would like you to review her within 30 minutes; I have started fluids and antibiotics and requested a CT scan."

Close the loop: read back the plan, agree when the patient will be reassessed, and document the call.`,
        },
        {
          title: `Documenting the Deterioration Event`,
          content: `The notes of a deterioration event should record the time the problem was recognised, the observations at that time, the findings of the ABCDE assessment, the treatment given and the response, who was called, when they were called and when they arrived, the agreed plan and the agreed observation frequency, and any decisions about ceilings of care or resuscitation status. Write the note as soon as the patient is stable, with the actual times. Clear documentation protects the patient at the next handover and protects you if the care is later reviewed.`,
        },
      ],
    },
    {
      title: `Special Groups: Children, Elderly, Pregnancy`,
      content: `Adult normal ranges and adult early warning scores do not apply to children or pregnant women, and they are less reliable in older people. Applying the wrong ranges is a common cause of missed deterioration in all three groups.`,
      subsections: [
        {
          title: `Children`,
          content: `Normal values change with age. The following ranges are approximate guides based on the Advanced Paediatric Life Support approach; published tables differ slightly, so use the chart adopted by your hospital.

| Age | Respiratory rate (per min) | Heart rate (per min) | Systolic BP (mmHg) |
|---|---|---|---|
| Under 1 year | 30–40 | 110–160 | 70–90 |
| 1–2 years | 25–35 | 100–150 | 80–95 |
| 2–5 years | 25–30 | 95–140 | 80–100 |
| 5–12 years | 20–25 | 80–120 | 90–110 |
| Over 12 years | 15–20 | 60–100 | 100–120 |

Children compensate for hypovolaemia with tachycardia and vasoconstriction very effectively, and **hypotension is a pre-terminal sign** in a child. Look instead for tachycardia, tachypnoea, prolonged capillary refill, cool peripheries, reduced urine output (less than 1 mL/kg/hour) and altered behaviour (irritability, lethargy, poor feeding). Bradycardia in a sick child usually means hypoxia and impending arrest. Children are also prone to hypothermia and hypoglycaemia after surgery and fasting. Use age-appropriate cuffs and pain scales, involve parents in noticing change, and use a paediatric early warning score.`,
        },
        {
          title: `Older People`,
          content: `Older patients have less physiological reserve and blunted responses. They may not develop a fever with serious infection, and their heart rate response is often limited by age, conduction disease or beta-blockers. Delirium is a common and frequently the first presentation of sepsis, hypoxaemia, urinary retention, constipation, pain or drug toxicity, and it is independently associated with worse outcomes; it should be screened for actively (for example with the 4AT tool) and new confusion scored in NEWS2.

A systolic pressure that is "normal" may be relative hypotension in someone with long-standing hypertension. Older people are vulnerable to both dehydration and fluid overload, so fluid charts and daily weights matter. They are also at high risk of pressure injury, falls and hypothermia, all of which need documented monitoring.`,
        },
        {
          title: `Pregnancy and the Puerperium`,
          content: `Normal pregnancy changes the vital signs: heart rate rises by about 10–20 beats per minute, blood pressure falls in the second trimester and returns towards baseline near term, respiratory rate changes little but minute ventilation rises, and plasma volume expands considerably. A pregnant woman can lose a large volume of blood before showing hypotension, and the fetus may already be compromised by the time the mother's observations change.

For these reasons, pregnant and recently delivered women should be monitored with an obstetric early warning chart rather than NEWS2. Key concerns for the surgeon include haemorrhage, sepsis, pre-eclampsia (rising blood pressure, proteinuria, headache, epigastric pain) and thromboembolism. From about 20 weeks, the gravid uterus compresses the inferior vena cava when the woman lies supine, causing hypotension; nurse and resuscitate her with left lateral tilt or manual uterine displacement. Surgical emergencies in pregnancy, such as appendicitis, should be managed jointly with the obstetric team.`,
        },
      ],
    },
    {
      title: `Monitoring in Resource-Limited Settings`,
      content: `Most of what makes monitoring effective costs little: counting, writing, looking at the chart and acting on it. In many Nigerian hospitals the main constraints are staff numbers, equipment and electricity rather than knowledge. The aim is to concentrate scarce resources on the patients at highest risk and to make sure that the observations that are taken are accurate and acted upon.`,
      subsections: [
        {
          title: `Making the Most of Limited Staff and Equipment`,
          content: `Practical measures that work in many low-resource surgical units include:

- **Triage the ward.** At each handover identify the patients who are fresh postoperative, septic, bleeding, on opioid infusions or with a high score, and place them nearest the nursing station for more frequent observation.
- **Use a simple, shared score.** A consistent early warning chart with printed triggers helps nurses escalate confidently and helps junior doctors prioritise calls.
- **Protect basic equipment.** A ward needs working thermometers, a manual sphygmomanometer with cuffs of several sizes, a watch with a second hand, and at least one pulse oximeter. Battery-powered or rechargeable oximeters reduce dependence on mains power. The Lifebox initiative was developed to bring affordable, robust pulse oximeters to theatres in low-resource settings.
- **Clinical signs do not need electricity.** Respiratory rate, capillary refill, skin temperature, conscious level, urine output and abdominal examination remain available when monitors are not.
- **Measure urine.** A graduated jug and a catheter bag with marked volumes make hourly urine output possible anywhere.
- **Involve relatives with care.** In many Nigerian hospitals relatives stay at the bedside. They can be taught to report breathlessness, confusion, bleeding or reduced urine and to keep oral intake records, but they must never be made responsible for clinical observations or decisions.
- **Plan for the night.** Most rescue failures happen out of hours. Clear written instructions, a defined escalation pathway and a senior who expects to be called are essential.`,
        },
        {
          title: `Higher Levels of Care and Their Limits`,
          content: `High-dependency and intensive care beds are scarce in most Nigerian teaching hospitals, and transfer may be delayed or impossible. This makes the decision about the level of care, and the use of ward-based enhanced monitoring, especially important. Where an HDU bed is not available, a sick patient can still be nursed with one-to-one or small-group observation, continuous oximetry, hourly urine output and a named senior responsible for review. The decision about ceilings of treatment should be made early, with the patient and family, and documented.`,
        },
        {
          title: `Audit, Training and Medico-Legal Aspects`,
          content: `Monitoring improves when it is measured. Simple audits include the proportion of observation sets that are complete, the proportion with a counted respiratory rate, the time from a score of 5 or 7 to medical review, and the outcomes of patients who met the trigger. Morbidity and mortality meetings should ask, for every ward death or unplanned ICU admission, whether deterioration was visible on the chart and how long it took to act.

Simulation and short ward-based teaching on taking observations, scoring NEWS2 and using SBAR are inexpensive and effective. From the medico-legal point of view, the observation chart is a contemporaneous legal document. Entries must be accurate, timed, attributable and never altered retrospectively; a correction should be made with a single line through the error, initialled and dated. Missing or fabricated observations are indefensible in any review.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Failure to rescue, not the complication rate alone, distinguishes high-mortality from low-mortality surgical units; monitoring and the response to it are the main tools of rescue.`,
    `Respiratory rate is among the most sensitive markers of deterioration and the most often guessed; count it for a full 60 seconds.`,
    `Tachycardia is usually the earliest sign of trouble after surgery; an unexplained rising pulse is bleeding, leak or sepsis until proved otherwise.`,
    `Hypotension is a late sign of hypovolaemia: a healthy adult may lose up to 30% of blood volume before systolic pressure falls, and children and pregnant women compensate even longer.`,
    `NEWS2 scores respiratory rate, oxygen saturation, oxygen use, systolic pressure, pulse, consciousness (ACVPU) and temperature; 5–6 needs urgent review, 7 or more an emergency response, and any single parameter scoring 3 needs medical review.`,
    `Supplemental oxygen scores 2 points in NEWS2; a normal saturation on oxygen does not mean normal lungs, and SpO2 says nothing about carbon dioxide.`,
    `Pulse oximeters can overestimate saturation in darker skin; treat borderline readings with caution in Nigerian patients and use blood gases when the decision depends on the number.`,
    `The minimum adult urine output is about 0.5 mL/kg/hour; check the catheter before diagnosing oliguria, and stage AKI with the KDIGO criteria.`,
    `Fluid balance charts must be measured, totalled and interpreted with clinical examination and daily weight; 1 kg of acute weight change is about 1 litre of fluid.`,
    `Procedure-specific observations (neurovascular, flap, neurological, drain character) must be written in the postoperative instructions; pain out of proportion is the earliest sign of compartment syndrome.`,
    `Assess the deteriorating patient with ABCDE, escalate early with SBAR, and document times, findings, actions and the agreed plan.`,
    `Adult ranges and NEWS2 do not apply to children or pregnant women; use age-specific paediatric and obstetric charts.`,
  ],

  examTips: [
    `When given a set of observations in an exam, calculate the NEWS2 score aloud parameter by parameter, then state the risk band and the required response; examiners reward the structure as much as the number.`,
    `In viva questions on postoperative fever, organise your answer by timing after surgery and by system, and always mention malaria and the surgical site in a West African context.`,
    `Know the ATLS haemorrhage classes and be ready to explain why systolic pressure is maintained until Class III.`,
    `For any "deteriorating patient" OSCE station, start with ABCDE, treat as you go, check glucose under D, and finish with an SBAR handover to your senior.`,
    `Be able to list the limitations of pulse oximetry, including carbon monoxide, methaemoglobin, poor perfusion and skin pigmentation, and explain why SpO2 does not measure ventilation.`,
    `Remember the KDIGO urine output criteria (less than 0.5 mL/kg/h for 6 hours for stage 1) and that a blocked catheter must be excluded first.`,
    `For flap monitoring, contrast arterial insufficiency (pale, cool, slow refill) with venous congestion (purple, tense, brisk refill, dark pinprick bleeding).`,
  ],

  clinicalPearls: [
    `Count the respiratory rate while appearing to feel the pulse; patients breathe differently when they know they are being watched.`,
    `If the heart rate and blood pressure lines on the TPR chart are converging or crossing, the patient is going into shock.`,
    `A drain that suddenly stops draining in a patient who is getting worse is not reassuring; it may be blocked while bleeding or leakage continues.`,
    `Shock index (heart rate divided by systolic pressure) above 1.0 picks up hidden hypovolaemia when each number looks only mildly abnormal.`,
    `Increasing drowsiness on opioids comes before a falling respiratory rate; score sedation and act at a score of 2.`,
    `New confusion in an older surgical patient is sepsis, hypoxia, hypoglycaemia, retention or drugs until each has been checked at the bedside.`,
    `A palpable distal pulse does not exclude compartment syndrome; pain on passive stretch is the sign that matters.`,
    `In a patient on beta-blockers, a heart rate of 85 can be the equivalent of 120 in someone else; give more weight to respiratory rate, perfusion and urine output.`,
    `When a nurse says "I am worried about this patient", go and see the patient, whatever the score.`,
  ],

  commonMistakes: [
    `Writing a respiratory rate of 18 or 20 without counting it, which makes the early warning score meaningless.`,
    `Accepting a normal blood pressure as proof that a tachycardic postoperative patient is not bleeding.`,
    `Using NEWS2 scale 2 for oxygen saturation without a documented clinical decision that the patient has hypercapnic respiratory failure, which falsely lowers the score.`,
    `Diagnosing oliguria and prescribing furosemide without first flushing the catheter and assessing volume status.`,
    `Treating an early postoperative fever with reflex antibiotics without examining the patient, or ignoring fever with a rising score on the assumption that it is "just atelectasis".`,
    `Documenting "doctor informed" without the name, the time and the plan, and failing to increase observation frequency after a high score.`,
    `Applying adult normal ranges to a child, or adult NEWS2 to a pregnant woman, and missing compensated shock.`,
    `Reassuring yourself with a pulse oximeter reading of 92–94% in a breathless Black patient without considering occult hypoxaemia.`,
  ],

  references: [
    `Royal College of Physicians. National Early Warning Score (NEWS) 2: Standardising the assessment of acute-illness severity in the NHS. Updated report of a working party. London: RCP; 2017.`,
    `Smith GB, Prytherch DR, Meredith P, Schmidt PE, Featherstone PI. The ability of the National Early Warning Score (NEWS) to discriminate patients at risk of early cardiac arrest, unanticipated intensive care unit admission, and death. Resuscitation. 2013;84(4):465–470.`,
    `Subbe CP, Kruger M, Rutherford P, Gemmel L. Validation of a modified Early Warning Score in medical admissions. QJM. 2001;94(10):521–526.`,
    `Cretikos MA, Bellomo R, Hillman K, Chen J, Finfer S, Flabouris A. Respiratory rate: the neglected vital sign. Med J Aust. 2008;188(11):657–659.`,
    `Schein RM, Hazday N, Pena M, Ruben BH, Sprung CL. Clinical antecedents to in-hospital cardiopulmonary arrest. Chest. 1990;98(6):1388–1392.`,
    `Ghaferi AA, Birkmeyer JD, Dimick JB. Variation in hospital mortality associated with inpatient surgery. N Engl J Med. 2009;361(14):1368–1375.`,
    `Biccard BM, Madiba TE, Kluyts HL, et al. Perioperative patient outcomes in the African Surgical Outcomes Study: a 7-day prospective observational cohort study. Lancet. 2018;391(10130):1589–1598.`,
    `Sjoding MW, Dickson RP, Iwashyna TJ, Gay SE, Valley TS. Racial bias in pulse oximetry measurement. N Engl J Med. 2020;383(25):2477–2478.`,
    `O'Driscoll BR, Howard LS, Earis J, Mak V. BTS guideline for oxygen use in adults in healthcare and emergency settings. Thorax. 2017;72(Suppl 1):ii1–ii90.`,
    `National Institute for Health and Care Excellence. Acutely ill adults in hospital: recognising and responding to deterioration (CG50). London: NICE; 2007.`,
    `National Institute for Health and Care Excellence. Intravenous fluid therapy in adults in hospital (CG174). London: NICE; 2013, updated.`,
    `Kidney Disease: Improving Global Outcomes (KDIGO) Acute Kidney Injury Work Group. KDIGO clinical practice guideline for acute kidney injury. Kidney Int Suppl. 2012;2(1):1–138.`,
    `Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Advanced Life Support Group. Advanced Paediatric Life Support: A Practical Approach to Emergencies. 6th ed. Chichester: Wiley-Blackwell; 2016.`,
    `Teasdale G, Jennett B. Assessment of coma and impaired consciousness: a practical scale. Lancet. 1974;2(7872):81–84.`,
    `World Health Organization. WHO Guidelines for Safe Surgery 2009: Safe Surgery Saves Lives. Geneva: WHO; 2009.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A 45-year-old man is 6 hours after an open splenectomy for trauma. His pulse has risen from 84 to 118 per minute over 2 hours, blood pressure is 124/96 mmHg (previously 128/78), respiratory rate 22, and he is restless. The abdominal drain contains 150 mL of blood. What is the most likely explanation?`,
      options: [
        `Uncontrolled postoperative pain`,
        `Early sepsis from a contaminated wound`,
        `Compensated haemorrhagic shock`,
        `Fluid overload from intraoperative crystalloid`,
        `Anxiety on emergence from anaesthesia`,
      ],
      correctAnswer: 2,
      explanation: `Rising pulse, narrowing pulse pressure (diastolic held up by vasoconstriction), tachypnoea, restlessness and blood in the drain describe compensated haemorrhage, likely ATLS Class II, after splenectomy. Systolic pressure is maintained until much larger losses. Pain causes tachycardia but would not narrow the pulse pressure or explain the drain. Sepsis is unlikely at 6 hours. Fluid overload causes crackles and raised venous pressure, not this picture, and anxiety should never be the first explanation.`,
    },
    {
      id: `q2`,
      question: `A 60-year-old woman on the second day after laparotomy has a respiratory rate of 23, SpO2 95% on room air, systolic pressure 104 mmHg, pulse 112, is alert, and has a temperature of 38.3 °C. What is her NEWS2 score?`,
      options: [
        `7`,
        `5`,
        `6`,
        `8`,
        `4`,
      ],
      correctAnswer: 0,
      explanation: `Respiratory rate 21–24 scores 2, SpO2 94–95% on scale 1 scores 1, room air scores 0, systolic 101–110 scores 1, pulse 111–130 scores 2, alert scores 0, and temperature 38.1–39.0 scores 1, giving a total of 7. This is a high-risk score requiring emergency assessment and continuous monitoring. Answers of 5 or 6 come from miscounting the pulse or respiratory bands, the usual error, and 4 ignores most bands. Scoring 8 usually means the temperature was wrongly given 2 points; she is on room air, so the oxygen parameter scores 0.`,
    },
    {
      id: `q3`,
      question: `A patient on a morphine PCA after hip surgery is found difficult to keep awake. Respiratory rate is 9 per minute, SpO2 96% on 4 L/min nasal oxygen, and pupils are pinpoint. What is the most appropriate immediate action?`,
      options: [
        `Increase the oxygen to 15 L/min by reservoir mask and observe`,
        `Reassure the nurse because the saturation is normal`,
        `Reduce the PCA bolus dose and reassess in 4 hours`,
        `Request an arterial blood gas and wait for the result`,
        `Stop the PCA, support the airway and breathing, and give titrated naloxone`,
      ],
      correctAnswer: 4,
      explanation: `Sedation with a low respiratory rate and pinpoint pupils is opioid toxicity. Saturation is normal only because of supplemental oxygen, which masks hypoventilation and rising carbon dioxide. The opioid must be stopped, the airway and breathing supported, and naloxone given in titrated intravenous doses with continued monitoring, since naloxone wears off before many opioids. More oxygen alone treats the number, not the problem; reducing the dose or waiting for a gas delays treatment.`,
    },
    {
      id: `q4`,
      question: `A 30-year-old Black woman with pneumonia after abdominal surgery is breathless with a respiratory rate of 28. Her pulse oximeter reads 93% on room air. Which statement best guides interpretation of the saturation?`,
      options: [
        `The reading is accurate because she is young and well perfused`,
        `Oximetry may overestimate her arterial saturation, so an arterial gas is warranted`,
        `Darker skin causes oximeters to underestimate saturation, so she is better than she appears`,
        `Saturation of 93% is within the target range and needs no action`,
        `The reading should be corrected by adding 3% for skin pigmentation`,
      ],
      correctAnswer: 1,
      explanation: `Studies, notably Sjoding and colleagues, found that pulse oximeters overestimate arterial saturation more often in Black patients, so occult hypoxaemia can hide behind readings of 92–96%. With a respiratory rate of 28 she is clearly unwell, and an arterial blood gas should guide oxygen therapy. The bias is towards overestimation, not underestimation. There is no validated correction factor. A saturation of 93% is below the usual target of 94–98%.`,
    },
    {
      id: `q5`,
      question: `A man with severe COPD and documented chronic hypercapnia is on NEWS2 scale 2 with a target of 88–92%. After surgery, nurses have increased his oxygen to 6 L/min and his SpO2 is 98%. He is drowsy. What is the most important concern?`,
      options: [
        `Hypoxaemia from inadequate oxygen delivery`,
        `Pulmonary embolism`,
        `Opioid-induced pruritus`,
        `Worsening hypercapnia caused by excessive oxygen`,
        `Postoperative atelectasis`,
      ],
      correctAnswer: 3,
      explanation: `In a patient at risk of type 2 respiratory failure, excessive oxygen can worsen carbon dioxide retention, mainly by worsening ventilation–perfusion mismatch and through the Haldane effect, causing drowsiness. This is why scale 2 scores high saturations on oxygen. His SpO2 is high, so he is not hypoxaemic. Embolism and atelectasis would lower saturation. The response is to titrate oxygen down to the 88–92% target and obtain an arterial blood gas urgently.`,
    },
    {
      id: `q6`,
      question: `A catheterised 70 kg man on the first day after a Whipple procedure has passed 15 mL, 10 mL and 5 mL of urine in the last 3 hours. Pulse is 102 and blood pressure 110/70. What is the first step?`,
      options: [
        `Check and flush the catheter for blockage or kinking`,
        `Give intravenous furosemide 40 mg`,
        `Start a dopamine infusion at a renal dose`,
        `Send urine for culture`,
        `Arrange urgent haemodialysis`,
      ],
      correctAnswer: 0,
      explanation: `A falling urine output in a catheterised patient must first be checked for a mechanical cause: a blocked, kinked or displaced catheter is common and simply fixed. After that, the likely cause is hypovolaemia, to be assessed and treated with a fluid challenge. Furosemide does not treat hypovolaemic oliguria and may worsen kidney injury. Low-dose dopamine has no proven renal benefit. Dialysis and urine culture are not first steps.`,
    },
    {
      id: `q7`,
      question: `On the fifth day after a low anterior resection, a woman has a pulse that has risen from 80 to 116 over 24 hours, temperature 38.4 °C, respiratory rate 24 and new lower abdominal pain. The drain fluid has become turbid and brown. What is the most likely diagnosis?`,
      options: [
        `Atelectasis`,
        `Urinary tract infection`,
        `Anastomotic leak`,
        `Drug fever`,
        `Paralytic ileus`,
      ],
      correctAnswer: 2,
      explanation: `Anastomotic leak typically presents around days 3–7 with rising pulse, fever, tachypnoea, increasing abdominal pain and a change in drain character to turbid or faeculent fluid. This needs urgent senior review, resuscitation, antibiotics and imaging or return to theatre. Atelectasis and drug fever would not explain the drain. A urinary infection does not cause abdominal pain with brown drain fluid. Ileus causes distension and vomiting without sepsis or drain change.`,
    },
    {
      id: `q8`,
      question: `Two hours after a thyroidectomy, a patient becomes anxious and complains of difficulty breathing. Her neck is visibly swollen and tense, and there is soft stridor. What is the most appropriate immediate action?`,
      options: [
        `Give nebulised salbutamol and reassess`,
        `Send her for an urgent neck ultrasound`,
        `Check serum calcium and give intravenous calcium gluconate`,
        `Give intravenous dexamethasone and observe`,
        `Remove the skin and muscle sutures at the bedside to evacuate the haematoma, and call for help`,
      ],
      correctAnswer: 4,
      explanation: `A tense swelling with stridor after thyroidectomy is an expanding haematoma compressing the airway. The immediate treatment is to open the wound at the bedside, including the strap muscle layer, to release the clot, while calling the surgeon and anaesthetist. Imaging delays life-saving treatment. Hypocalcaemia presents later, with paraesthesia and tetany rather than swelling. Steroids and bronchodilators do not relieve compression, and waiting risks complete obstruction.`,
    },
    {
      id: `q9`,
      question: `A 25-year-old man had a closed tibial fracture treated with a cast 10 hours ago. He now has severe pain despite opioids, worse when his toes are passively extended. The foot is warm and the dorsalis pedis pulse is palpable. What is the most appropriate action?`,
      options: [
        `Elevate the limb high and increase the opioid dose`,
        `Split the cast and dressings to skin and call the senior surgeon urgently`,
        `Reassure him because the pulse is palpable`,
        `Arrange a Doppler ultrasound for deep vein thrombosis`,
        `Apply ice packs and review in the morning`,
      ],
      correctAnswer: 1,
      explanation: `Pain out of proportion and pain on passive stretch are the earliest reliable signs of compartment syndrome; a palpable pulse does not exclude it, as loss of pulses is late. The cast and padding must be split to skin, the limb kept at heart level rather than elevated, and the senior surgeon called for possible fasciotomy. More opioids mask the diagnosis. DVT does not cause this picture, and delay risks muscle necrosis.`,
    },
    {
      id: `q10`,
      question: `Six hours after a free anterolateral thigh flap to the leg, the nurse reports that the flap is purple, tense and swollen, with capillary refill under 1 second and dark blood on pinprick. What is the most likely problem?`,
      options: [
        `Arterial thrombosis`,
        `Normal postoperative appearance`,
        `Flap infection`,
        `Venous congestion`,
        `Haematoma at the donor site`,
      ],
      correctAnswer: 3,
      explanation: `A purple, tense, swollen flap with brisk refill and rapid dark bleeding on pinprick indicates venous congestion, the commonest cause of early free flap compromise. It needs urgent return to theatre to explore the venous anastomosis. Arterial thrombosis produces a pale, cool, flat flap with slow or absent refill and little bleeding. Infection appears later. A healthy flap is pink with normal refill. Donor site haematoma does not change the flap itself.`,
    },
    {
      id: `q11`,
      question: `On the third day after appendicectomy in Enugu, a 19-year-old has a temperature of 38.8 °C with rigors, headache and myalgia. The wound is clean, the abdomen is soft, and the chest is clear. What investigation should be done early?`,
      options: [
        `CT scan of the abdomen`,
        `Blood film or rapid diagnostic test for malaria`,
        `Wound swab culture`,
        `Chest radiograph`,
        `Doppler ultrasound of the legs`,
      ],
      correctAnswer: 1,
      explanation: `In a malaria-endemic area, a febrile surgical patient with rigors, headache and myalgia but a clean wound, soft abdomen and clear chest should be tested for malaria early, because it is common, treatable and dangerous if missed. A CT is reasonable if abdominal signs develop, but nothing currently suggests a collection. A swab of a clean wound is unhelpful. The chest is clear, and there are no features of venous thrombosis.`,
    },
    {
      id: `q12`,
      question: `A 68-year-old man on bisoprolol is 2 days after a colectomy. His pulse is 82, blood pressure 98/60 (usual 150/90), respiratory rate 26, urine output 20 mL/h for 4 hours, and he is newly confused. Which statement is most accurate?`,
      options: [
        `He is stable because his heart rate is normal`,
        `The confusion is due to age and needs no further action`,
        `His low blood pressure is a side effect of bisoprolol and should be ignored`,
        `NEWS2 overestimates illness in older people, so it should be disregarded`,
        `Beta-blockade is masking tachycardia, and his other signs suggest shock needing urgent review`,
      ],
      correctAnswer: 4,
      explanation: `Beta-blockers blunt the tachycardic response to bleeding or sepsis, so a pulse of 82 is falsely reassuring. Relative hypotension against his usual pressure, tachypnoea, oliguria and new confusion indicate shock, probably sepsis or bleeding, and new confusion alone scores 3 in NEWS2. Attributing confusion to age, or hypotension to the drug, misses the diagnosis. NEWS2 has limitations but is not overestimating illness here; this patient needs urgent ABCDE review.`,
    },
    {
      id: `q13`,
      question: `A 4-year-old child weighing 16 kg is 12 hours after surgery for intussusception. Heart rate is 165, respiratory rate 36, systolic pressure 92 mmHg, capillary refill 4 seconds, and urine output 8 mL in the last 2 hours. What is the best interpretation?`,
      options: [
        `Compensated shock; normal blood pressure is falsely reassuring`,
        `Normal postoperative findings for a 4-year-old`,
        `Pain only, because the blood pressure is normal`,
        `Fluid overload from intraoperative fluids`,
        `Hypertension requiring treatment`,
      ],
      correctAnswer: 0,
      explanation: `For a child aged 2–5 years, a heart rate of 165 and respiratory rate of 36 are well above normal, capillary refill is prolonged and urine output (0.25 mL/kg/h) is far below 1 mL/kg/h. This is compensated shock; children maintain blood pressure until late, and hypotension is pre-terminal. Pain contributes but cannot explain oliguria and poor perfusion. Fluid overload would not cause poor perfusion. A systolic of 92 is normal for age.`,
    },
    {
      id: `q14`,
      question: `A woman at 30 weeks' gestation has an appendicectomy. In recovery she becomes light-headed while lying flat, with blood pressure 86/50 and pulse 110. There is no external bleeding. What should be done first?`,
      options: [
        `Give a vasopressor infusion`,
        `Return her to theatre for exploration`,
        `Place her in left lateral tilt or displace the uterus manually`,
        `Give intravenous furosemide`,
        `Elevate the head of the bed to 45 degrees`,
      ],
      correctAnswer: 2,
      explanation: `After about 20 weeks the gravid uterus compresses the inferior vena cava in the supine position, reducing venous return and causing hypotension. The first manoeuvre is left lateral tilt or manual uterine displacement, followed by reassessment and fluids; bleeding must still be considered if she does not respond. Vasopressors and re-exploration are premature before this simple step. Furosemide worsens hypovolaemia. Head elevation further reduces venous return.`,
    },
    {
      id: `q15`,
      question: `Which change on a postoperative observation chart is most specifically suggestive of an undrained intra-abdominal abscess?`,
      options: [
        `A single temperature of 38.1 °C on the first postoperative night`,
        `A steady low-grade fever of 37.6 °C on days 1–2`,
        `Relative bradycardia with a step-ladder rise in temperature`,
        `A hectic, swinging fever with rigors from about the fifth postoperative day`,
        `Hypothermia on arrival in recovery`,
      ],
      correctAnswer: 3,
      explanation: `A hectic or swinging fever with rigors, typically from around days 5–10, is the classic pattern of undrained pus such as a subphrenic, pelvic or intra-abdominal collection. A single early fever, or low-grade fever on days 1–2, usually reflects the inflammatory response to surgery. A step-ladder rise with relative bradycardia is the classical pattern of typhoid fever. Hypothermia in recovery reflects heat loss during the operation, not infection.`,
    },
    {
      id: `q16`,
      question: `A nurse reports a NEWS2 score of 2 in a patient 1 day after inguinal hernia repair, but the only abnormal finding is a respiratory rate of 7 per minute. What is the correct response?`,
      options: [
        `Routine 12-hourly observations because the total score is low`,
        `Observations every 4–6 hours as for a score of 1–4`,
        `Recheck in the morning`,
        `No action because one parameter alone is not significant`,
        `Recognise that the score is wrong, as a rate of 7 scores 3, and arrange urgent medical review`,
      ],
      correctAnswer: 4,
      explanation: `A respiratory rate of 8 or less scores 3 points in NEWS2, so the score was calculated wrongly. A single parameter scoring 3 requires at least hourly observations and urgent medical review regardless of the total, and a rate of 7 suggests opioid toxicity or another serious cause. Accepting the low total, routine observations or waiting until morning would all miss a potentially life-threatening problem.`,
    },
    {
      id: `q17`,
      question: `A house officer is called at 02:00 about a patient with a NEWS2 score of 7 after a bowel resection. She assesses the patient, starts fluids and wants her registrar to come. Which opening statement best follows SBAR?`,
      options: [
        `"I am the house officer on Ward 3 calling about Mrs A, day 3 after anterior resection, who has a NEWS2 score of 7."`,
        `"Sorry to disturb you, I am not sure if this is important."`,
        `"Mrs A had an anterior resection three days ago and has a long history of hypertension."`,
        `"Could you come and see someone on Ward 3 when you have time?"`,
        `"I have given her a fluid bolus and some paracetamol."`,
      ],
      correctAnswer: 0,
      explanation: `SBAR opens with the Situation: who is calling, from where, about which patient, and the problem in one sentence, here a NEWS2 score of 7. Background, Assessment and a clear Recommendation with a time follow. Apologising and expressing uncertainty undermines the urgency. Starting with history is Background. A vague request without urgency gives the registrar no reason to come quickly. Describing treatment first skips the problem.`,
    },
    {
      id: `q18`,
      question: `A postoperative patient's chart shows a blood pressure recorded every hour by an automated machine. The latest reading is 78/40 mmHg, but the patient is alert, warm, with a pulse of 76 and capillary refill under 2 seconds. What should be done first?`,
      options: [
        `Give 2 litres of crystalloid rapidly`,
        `Start a noradrenaline infusion`,
        `Call the cardiac arrest team`,
        `Repeat the blood pressure manually with a correctly sized cuff`,
        `Document the reading and continue hourly observations`,
      ],
      correctAnswer: 3,
      explanation: `A reading that is inconsistent with the clinical picture of a warm, alert patient with normal pulse and refill should first be repeated manually, with a correctly sized cuff, because automated oscillometric devices can be inaccurate with movement, arrhythmia and wrong cuff size. If the low reading is confirmed, the patient needs urgent ABCDE assessment and treatment. Giving large fluid volumes or vasopressors on an unverified number is unsafe, and simply documenting it ignores a possible emergency.`,
    },
    {
      id: `q19`,
      question: `A 75-year-old woman is admitted with a fractured neck of femur. On the first night after surgery she becomes agitated, pulls at her cannula and does not know where she is. Observations are otherwise unchanged. What is the most appropriate first step?`,
      options: [
        `Give intramuscular haloperidol and review in the morning`,
        `Assess her with ABCDE, including glucose, saturation, bladder, pain and drug chart`,
        `Record the confusion as baseline for her age`,
        `Apply physical restraints for her safety`,
        `Request a CT head before any other assessment`,
      ],
      correctAnswer: 1,
      explanation: `New confusion is a sign of deterioration, scoring 3 in NEWS2, and has many reversible causes after surgery: hypoxaemia, hypotension, hypoglycaemia, sepsis, urinary retention, pain and opioids or anticholinergic drugs. A full ABCDE assessment must come first. Sedation without assessment can mask a serious cause and worsen delirium. Calling it baseline ignores a new change. Restraint increases harm. A CT head may be needed but is not the first step.`,
    },
    {
      id: `q20`,
      question: `On a busy night with one nurse for 24 patients and one working pulse oximeter, which approach is most likely to prevent failure to rescue?`,
      options: [
        `Record observations on all patients 12-hourly at fixed times`,
        `Leave the oximeter with the patient nearest the door`,
        `Identify high-risk patients at handover, observe them more often, and use clinical signs where devices are lacking`,
        `Ask relatives to record the vital signs`,
        `Defer observations until the morning shift arrives`,
      ],
      correctAnswer: 2,
      explanation: `With scarce staff and equipment, risk stratification at handover concentrates monitoring on fresh postoperative, septic, bleeding or high-scoring patients, who are placed near the nursing station and observed more often. Respiratory rate, perfusion, conscious level and urine output need no devices. Uniform 12-hourly checks waste observation time on low-risk patients. Relatives can report concerns but must not be responsible for observations. Deferring observations invites missed deterioration.`,
    },
    {
      id: `q21`,
      question: `A 70 kg man has had a urine output below 0.5 mL/kg/h for 13 hours after a laparotomy. His creatinine has risen from 90 to 160 micromol/L. What is his KDIGO stage?`,
      options: [
        `Not AKI, because creatinine has not doubled`,
        `Stage 1 on both criteria`,
        `Stage 3`,
        `Stage 2`,
        `Pre-renal azotaemia, not AKI`,
      ],
      correctAnswer: 3,
      explanation: `Urine output below 0.5 mL/kg/h for 12 hours or more meets stage 2. The creatinine rise (about 1.8 times baseline) meets stage 1. KDIGO applies the higher stage reached by either criterion, so he has stage 2 AKI. Stage 3 needs three times baseline, creatinine of at least 353.6 micromol/L, or output below 0.3 mL/kg/h for 24 hours or anuria for 12 hours. Pre-renal causes still count as AKI.`,
    },
    {
      id: `q22`,
      question: `A man returns from theatre after a long laparotomy with a temperature of 34.6 °C. Which consequence of untreated perioperative hypothermia is most important to prevent?`,
      options: [
        `Coagulopathy and increased bleeding`,
        `Hypoglycaemia from increased insulin sensitivity`,
        `Polyuria from increased renal blood flow`,
        `Faster recovery from neuromuscular blockade`,
        `Reduced risk of wound infection`,
      ],
      correctAnswer: 0,
      explanation: `Hypothermia impairs platelet function and the enzymatic clotting cascade, increasing surgical bleeding; it also increases wound infection, cardiac events and oxygen consumption from shivering, and prolongs drug action. Active warming is therefore needed. It does not reduce wound infection, it delays rather than speeds recovery from neuromuscular blockers, and it does not cause hypoglycaemia through insulin sensitivity. Cold diuresis can occur but is not the main danger.`,
    },
    {
      id: `q23`,
      question: `A man is 8 hours after a gastrectomy. His drain produced 50 mL of blood-stained fluid in the first 4 hours, then nothing for 3 hours. His pulse has risen from 90 to 124 and he is pale and restless. What is the best interpretation?`,
      options: [
        `The bleeding has stopped because the drain is dry`,
        `The drain should be removed because it is no longer needed`,
        `He has postoperative ileus`,
        `He is in pain and needs more analgesia only`,
        `The drain may be blocked while bleeding continues internally`,
      ],
      correctAnswer: 4,
      explanation: `A drain that stops abruptly while the patient develops tachycardia, pallor and restlessness is not reassuring. Clot can block a drain while intra-abdominal bleeding continues, and his signs are those of ongoing haemorrhage. He needs ABCDE assessment, blood tests, crossmatch, resuscitation and urgent senior review. Assuming the bleeding has stopped, removing the drain or blaming pain risks missing a return-to-theatre bleed. Ileus does not cause shock.`,
    },
    {
      id: `q24`,
      question: `A 35-year-old woman after hysterectomy has a pulse of 115 and systolic pressure of 100 mmHg. Each number alone appears only mildly abnormal. Which derived value best highlights the risk of hidden hypovolaemia?`,
      options: [
        `Mean arterial pressure`,
        `Pulse pressure`,
        `Shock index`,
        `Modified Alvarado score`,
        `Glasgow Coma Scale`,
      ],
      correctAnswer: 2,
      explanation: `Shock index is heart rate divided by systolic pressure; here it is 1.15, and values above about 0.9–1.0 suggest significant hypovolaemia even when each value looks only mildly abnormal. Mean arterial pressure would be near 75–80 mmHg and could reassure falsely. Pulse pressure narrows in hypovolaemia but needs the diastolic value. The Alvarado score is for appendicitis, and the GCS assesses consciousness rather than circulation.`,
    },
    {
      id: `q25`,
      question: `An audit of a surgical ward finds that 60% of recorded respiratory rates are exactly 18 or 20 per minute. What is the most important implication?`,
      options: [
        `The ward has an unusually healthy patient population`,
        `Respiratory rates are probably being estimated rather than counted, making early warning scores unreliable`,
        `The ward should stop recording respiratory rate`,
        `Respiratory rate should be replaced by oxygen saturation`,
        `The NEWS2 normal range for respiratory rate is set too low`,
      ],
      correctAnswer: 1,
      explanation: `Clustering of recorded respiratory rates at 18 or 20 is a recognised sign that rates are being guessed or written by habit rather than counted for 60 seconds. Because respiratory rate is a sensitive marker of deterioration and a key NEWS2 parameter, guessing makes scores unreliable and deterioration easy to miss. The remedy is training and audit. Saturation cannot replace rate because it does not reflect ventilation, and dropping the parameter would worsen safety.`,
    },
  ],
};

export default article;
