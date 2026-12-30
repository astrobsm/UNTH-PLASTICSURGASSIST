import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Handling Critical Incidents and Resuscitation Scenarios`,

  overview: `Every house officer will, sooner rather than later, be the first doctor at the bedside of a patient who is dying. It may be a post-operative patient who has become quietly confused, a burns patient whose airway is closing, a woman bleeding after a caesarean section, a child fitting on the paediatric surgical ward, or a man found pulseless in the side room at three in the morning. What happens in the first five minutes, and very often in the hours before those five minutes, decides whether that patient lives.

A critical incident is any event that threatens life, organ or limb and demands an immediate, coordinated response. Cardiac arrest is the most dramatic of these, but it is usually the end of a long and visible road. Most in-hospital arrests are preceded by hours of abnormal, recorded and unanswered physiology. The single most important skill this lecture teaches is therefore not chest compression but recognition and escalation: noticing that a patient is deteriorating, assessing them systematically, starting treatment, and calling the right person early enough for it to matter.

This lecture is designed to be taught from. It begins with definitions, the epidemiology of in-hospital deterioration and arrest, and the physiology of compensation and decompensation that explains why vital signs change in the order they do. It then sets out the National Early Warning Score and structured escalation with SBAR, followed by a detailed ABCDE assessment that treats as it finds. The core sections cover adult basic and advanced life support, including the reversible causes, drug doses and defibrillation, and the management of peri-arrest arrhythmias. A long section deals with the critical incidents a surgical house officer actually meets: massive haemorrhage, anaphylaxis, sepsis, airway obstruction, tension pneumothorax, hypoglycaemia, seizures, opioid toxicity, local anaesthetic toxicity and hyperkalaemia. Later sections address the resuscitation team and human factors, care after return of spontaneous circulation, children, pregnancy and the elderly, decisions about whether and when to resuscitate, documentation, debriefing and incident reporting, and the realities of running a resuscitation in a Nigerian teaching hospital where the defibrillator may be locked away, the power may fail, and the relatives may be asked to buy the adrenaline.

By the end you should be able to recognise deterioration early, lead the first minutes of any emergency competently, work as a reliable member of a resuscitation team, and look after yourself and your colleagues afterwards.`,

  learningObjectives: [
    `Define critical incident, cardiac arrest, failure to rescue and the chain of prevention, and explain why most in-hospital arrests are predictable`,
    `Calculate the NEWS2 score, interpret its thresholds and escalate a deteriorating patient using SBAR`,
    `Perform a structured ABCDE assessment that treats life-threatening problems as they are found`,
    `Deliver high-quality adult basic life support and follow the adult advanced life support algorithm, including drugs, defibrillation and the reversible causes`,
    `Recognise and begin management of peri-arrest arrhythmias and the common surgical critical incidents: haemorrhage, anaphylaxis, sepsis, airway obstruction, tension pneumothorax, hypoglycaemia, seizures, opioid and local anaesthetic toxicity, and hyperkalaemia`,
    `Adapt resuscitation for children, pregnant women and the elderly, and describe the immediate care of the patient after return of spontaneous circulation`,
    `Function effectively as a team member or interim leader using closed-loop communication and crisis resource management principles`,
    `Apply ethical and legal principles to decisions about starting and stopping resuscitation, and document, debrief and report critical incidents appropriately`,
  ],

  sections: [
    {
      title: `Definitions and the Chain of Prevention`,
      content: `Precise language matters in emergencies because the words used on the telephone determine who comes and how fast. The terms below are used throughout this lecture.

| Term | Working definition |
| --- | --- |
| Critical incident | Any acute event that threatens life, organ or limb and needs an immediate coordinated response |
| Clinical deterioration | Movement of a patient to a worse physiological state that increases the risk of morbidity or death |
| Cardiac arrest | Cessation of effective cardiac mechanical activity, recognised clinically by unresponsiveness and absent or abnormal breathing |
| Peri-arrest | A state in which arrest is likely within minutes unless the cause is treated, such as severe bradycardia or tachycardia with adverse features |
| ROSC | Return of spontaneous circulation: a palpable pulse and measurable blood pressure after a period of arrest |
| Failure to rescue | Death after a complication that was recognisable and treatable; a marker of the quality of the response system |
| Patient safety incident | Any unintended or unexpected event that could have harmed or did harm a patient |

The term **failure to rescue** deserves emphasis. Studies of surgical outcomes have shown that hospitals with high and low mortality after major surgery often have similar complication rates; what differs is how often a complication progresses to death. In other words, the difference between a safe and an unsafe hospital lies less in whether complications happen than in whether they are noticed and acted on in time. House officers are at the centre of this, because they make most of the ward observations decisions, receive most of the nurses' calls, and are first to the bedside.`,
      subsections: [
        {
          title: `The Chain of Prevention`,
          content: `The chain of survival familiar from out-of-hospital cardiac arrest teaching has an in-hospital counterpart, often called the chain of prevention. Its links are:

- **Education**: staff who know what normal and abnormal look like and what to do
- **Monitoring**: vital signs measured at a frequency matched to the patient's risk, recorded on a chart that makes abnormality obvious
- **Recognition**: a scoring system or set of triggers that turns abnormal numbers into a call
- **Call for help**: a clear escalation pathway with named responders and expected response times
- **Response**: a competent responder who arrives in time and has the skills, drugs and equipment to act

A break in any link breaks the chain. A perfectly calculated NEWS2 of 9 that sits on a chart unread is as useless as a skilled registrar who is never called. When you review an arrest afterwards, ask which link failed, not which person to blame.`,
        },
        {
          title: `Ward Emergencies Versus Arrest Calls`,
          content: `Many hospitals operate two levels of emergency call: a medical emergency or rapid response call for a patient who is deteriorating but still has a pulse, and a cardiac arrest call for a patient who is pulseless or apnoeic. The purpose of the first is to prevent the second. Where your hospital has no formal rapid response team, the equivalent is the on-call surgical registrar, the anaesthetist on call and the intensive care unit, and you must know how to reach each of them, including mobile numbers, before you start a night shift. Never hesitate to put out an arrest call when you are unsure whether there is a pulse; a team that arrives unnecessarily costs a few minutes of their time, while a team that arrives late costs a life.`,
        },
        {
          title: `Epidemiology: Who Deteriorates and Why`,
          content: `In-hospital cardiac arrest is common enough that every house officer will attend several. Data from the United Kingdom National Cardiac Arrest Audit reported an incidence of about 1.6 arrests per 1,000 hospital admissions, with survival to hospital discharge of under one in five. Survival is much better when the presenting rhythm is shockable (ventricular fibrillation or pulseless ventricular tachycardia) than when it is non-shockable (pulseless electrical activity or asystole), and in hospital wards the large majority of arrests are non-shockable. That fact alone tells you that most ward arrests are the end point of progressive hypoxia, hypovolaemia, sepsis or metabolic derangement rather than a sudden primary arrhythmia.

Classic studies of the hours before arrest found that most patients had documented abnormal physiology, most commonly a raised respiratory rate, altered mental state or hypotension, in the eight hours before they arrested, and that this was often recorded but not acted on. Similar patterns have been found before unplanned intensive care admission and unexpected death. This is the evidence base for early warning scores and rapid response systems.

Published data from Nigeria and other West African countries are limited and largely come from single-centre series. They consistently describe lower survival after in-hospital cardiopulmonary resuscitation than in high-income settings, and they identify recurring contributors: delayed recognition, infrequent vital-sign monitoring on crowded wards, shortage of defibrillators and monitoring equipment, few intensive care beds, delays in obtaining drugs and blood, and limited formal resuscitation training. You should not quote precise local survival figures without the primary source, but the direction of the evidence is clear: in our setting, the gains from earlier recognition and better organised first responses are large.`,
        },
        {
          title: `Surgical Patients at Particular Risk`,
          content: `On a surgical or plastic surgery ward, the patients most likely to deteriorate are predictable:

- Patients in the first 24–72 hours after major surgery, especially emergency laparotomy, free flap surgery and major burns excision
- Patients with major burns during the resuscitation phase, when fluid shifts, airway oedema and inhalation injury evolve
- Patients with sepsis from necrotising soft tissue infection, anastomotic leak, infected burns or pressure ulcers
- The elderly, the frail and those with diabetes, heart failure, chronic kidney disease or sickle cell disease
- Patients receiving opioid infusions, patient-controlled analgesia or large volumes of local anaesthetic
- Patients transferred back from theatre or intensive care at night, when staffing is thinnest

Knowing who is at risk allows you to target your attention. At the start of every shift, ask the nurses which patients worry them and look at those patients first.`,
        },
        {
          title: `The Common Final Pathways`,
          content: `Whatever the underlying disease, patients deteriorate through a small number of final pathways: failure of oxygenation, failure of ventilation, failure of circulation and failure of the brain. The ABCDE approach is simply a structured way of looking for these failures in the order in which they kill. Airway obstruction kills in minutes, inadequate breathing in minutes to tens of minutes, circulatory failure over minutes to hours, and many neurological and metabolic problems over hours. Treating in this order is logical, not arbitrary.`,
        },
      ],
    },
    {
      title: `Physiology of Deterioration and Compensation`,
      content: `Understanding compensation is what allows you to spot the patient who is about to collapse while the blood pressure is still normal. The body defends oxygen delivery to vital organs through a series of reflexes. Oxygen delivery is the product of cardiac output and arterial oxygen content, and arterial oxygen content depends mainly on haemoglobin concentration and its saturation. Cardiac output in turn depends on heart rate and stroke volume, and stroke volume on preload, contractility and afterload. Any critical illness attacks one or more of these components, and the body compensates through the others.

When circulating volume falls, baroreceptors in the carotid sinus and aortic arch detect reduced stretch and increase sympathetic outflow. Heart rate rises, peripheral and splanchnic vessels constrict, venous capacitance falls to push blood back to the heart, and the renin–angiotensin–aldosterone system and antidiuretic hormone conserve salt and water. The result is that blood pressure is maintained, often for a long time, while blood flow to skin, gut and kidney falls. Clinically you see tachycardia, cool peripheries, prolonged capillary refill, a narrowed pulse pressure and falling urine output, all before hypotension.`,
      subsections: [
        {
          title: `Why Respiratory Rate Is the Best Early Sign`,
          content: `The respiratory rate is the most sensitive single predictor of deterioration and the vital sign most often omitted or guessed. It rises in response to hypoxaemia, to metabolic acidosis from poor tissue perfusion, to sepsis, to pain and to anxiety. A patient compensating for a lactic acidosis will breathe faster long before the blood pressure falls. Count it properly for a full 30 seconds, or a full minute when it is irregular. A rate above 24 breaths per minute in an adult is abnormal and should prompt a full assessment; a rate falling from fast to slow in a tired patient is ominous, not reassuring, because it may mean exhaustion and impending respiratory arrest.`,
        },
        {
          title: `Decompensation and the Lethal Triad`,
          content: `Compensation has limits. When they are exceeded, blood pressure falls, the coronary circulation is compromised, myocardial function worsens, and a vicious circle begins. In haemorrhage the classic **lethal triad** of hypothermia, acidosis and coagulopathy develops: cold blood clots poorly, acidosis impairs clotting enzymes and myocardial contractility, and coagulopathy promotes further bleeding. Many authors now add hypocalcaemia from citrate in transfused blood. Each component worsens the others, and the window for effective intervention narrows quickly.

The serum lactate is a useful marker of global hypoperfusion. A lactate above 2 mmol/L suggests hypoperfusion and above 4 mmol/L indicates high risk in sepsis, but lactate can also rise with liver failure, metformin, adrenaline infusions and seizures, so it must be interpreted in context. Base deficit on a blood gas gives similar information and is widely available on point-of-care analysers.`,
        },
        {
          title: `Classes of Haemorrhagic Shock`,
          content: `The Advanced Trauma Life Support classification illustrates the sequence of compensation. It is a teaching model, not a precise calculator, and the young, the elderly, athletes and patients on beta-blockers do not follow it faithfully.

| Feature | Class I | Class II | Class III | Class IV |
| --- | --- | --- | --- | --- |
| Blood loss (% volume) | Up to 15% | 15–30% | 31–40% | Over 40% |
| Heart rate | Normal | Normal or raised | Raised | Markedly raised; bradycardia is pre-terminal |
| Systolic BP | Normal | Normal | Normal or reduced | Reduced |
| Pulse pressure | Normal | Reduced | Reduced | Reduced |
| Respiratory rate | Normal | Normal | Normal or raised | Raised |
| Urine output | Normal | Normal | Reduced | Minimal |
| Mental state | Normal | Mildly anxious | Anxious, confused | Confused, lethargic |
| Base deficit (mmol/L) | 0–2 | 2–6 | 6–10 | Over 10 |
| Blood products needed | Monitor | Possible | Yes | Massive transfusion protocol |

Notice that systolic pressure stays normal until about a third of the circulating volume has been lost. A normal blood pressure does not exclude major haemorrhage, particularly in a fit young adult or a child.`,
        },
      ],
    },
    {
      title: `Early Warning Scores and Escalation`,
      content: `Early warning scores convert a set of vital signs into a single number that summarises how far a patient has strayed from normal physiology and links that number to a required response. The National Early Warning Score 2 (NEWS2), published by the Royal College of Physicians of London in 2017, is the most widely used adult system and has been adopted or adapted by many hospitals outside the United Kingdom. It is not validated for children or for pregnant women, for whom paediatric and obstetric early warning charts should be used.

| Parameter | 3 | 2 | 1 | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Respiratory rate (per min) | 8 or less | – | 9–11 | 12–20 | – | 21–24 | 25 or more |
| SpO2 scale 1 (%) | 91 or less | 92–93 | 94–95 | 96 or more | – | – | – |
| Air or oxygen | – | Oxygen | – | Air | – | – | – |
| Systolic BP (mmHg) | 90 or less | 91–100 | 101–110 | 111–219 | – | – | 220 or more |
| Pulse (per min) | 40 or less | – | 41–50 | 51–90 | 91–110 | 111–130 | 131 or more |
| Consciousness | – | – | – | Alert | – | – | New confusion, V, P or U |
| Temperature (°C) | 35.0 or less | – | 35.1–36.0 | 36.1–38.0 | 38.1–39.0 | 39.1 or more | – |

A second oxygen saturation scale (scale 2, target 88–92%) is used only for patients with confirmed hypercapnic respiratory failure, such as some with chronic obstructive pulmonary disease, and only on the instruction of a competent clinician.`,
      subsections: [
        {
          title: `Interpreting the Score`,
          content: `The NEWS2 response thresholds are summarised below. Local policies vary in detail, so learn the version used in your hospital.

| Aggregate score | Clinical risk | Minimum monitoring | Response |
| --- | --- | --- | --- |
| 0 | Low | At least 12-hourly | Routine |
| 1–4 | Low | At least 4–6-hourly | Nurse assesses and decides on escalation |
| 3 in any single parameter | Low–medium | At least hourly | Urgent ward-based review by a doctor |
| 5–6 | Medium | At least hourly | Urgent review by a clinician competent in acute illness |
| 7 or more | High | Continuous | Emergency assessment by a critical care competent team |

New confusion scores 3 on its own, which reflects how important an acute change in mental state is. Do not dismiss a new confusion in an elderly post-operative patient as simply sundowning until you have excluded hypoxia, hypoglycaemia, sepsis, hypotension, urinary retention and drug toxicity.`,
        },
        {
          title: `Limits of Early Warning Scores`,
          content: `Scores support judgement; they do not replace it. Their main limitations are:

- They depend on accurate, complete and timely observations; a respiratory rate written as 18 for every patient renders the score meaningless
- Beta-blockers, pacemakers, spinal and epidural anaesthesia, and chronic hypotension alter the expected responses
- Some conditions kill with a low score, including early compartment syndrome, a compromised free flap, evolving spinal cord compression and early mesenteric ischaemia
- The trend matters more than a single value; a patient whose score rises from 1 to 4 over six hours is deteriorating even though no threshold has been crossed
- Nurse or relative concern is an independent and valid reason to review a patient, whatever the score

A patient who looks unwell to an experienced nurse is unwell until you have proved otherwise at the bedside.`,
        },
        {
          title: `Escalating With SBAR`,
          content: `When you call a senior, you have perhaps thirty seconds to convey urgency and the information they need. SBAR is a widely taught structure:

| Element | Content | Example |
| --- | --- | --- |
| Situation | Who you are, where you are, the patient and the immediate problem | House officer on the burns ward; Mr A, 45, day two after 30% burns, is hypotensive and confused |
| Background | Relevant history and treatment so far | Flame burns, fluids by the ATLS formula (2 mL/kg/%TBSA), catheterised, urine output falling for four hours |
| Assessment | Your ABCDE findings and what you think is happening | RR 28, SpO2 93% on air, pulse 132, BP 84/50, new confusion, NEWS2 at least 14; I think he is septic or under-resuscitated |
| Recommendation | What you need and by when | Please come and see him now; I have started oxygen, a fluid bolus and taken cultures and a gas |

End the call with closed-loop confirmation: repeat the plan back, agree a time to reassess, and state what you will do if the patient worsens before the senior arrives. If you are not satisfied with the response, escalate again, to the next level if necessary. Persistence in escalation is a professional duty, not insubordination.`,
        },
      ],
    },
    {
      title: `The ABCDE Assessment in Detail`,
      content: `The ABCDE approach is a structured method for assessing and treating any acutely ill patient, regardless of diagnosis. Its principles are simple. Approach safely, check the environment and personal protection. Get a first impression: speak to the patient; a patient who answers in full sentences has a patent airway, is breathing and is perfusing the brain. Then work through airway, breathing, circulation, disability and exposure in order, treating each life-threatening problem as you find it before moving on. Reassess after every intervention, call for help early, and use every member of the team: one person cannot assess, cannulate, give drugs and document at the same time.

The approach is deliberately diagnosis-free. You do not need to know whether the cause of hypoxia is pneumonia, pulmonary oedema or pulmonary embolism to give oxygen; you do need to give it now. Diagnosis comes from the history, focused examination and investigations once the patient is stabilised.`,
      subsections: [
        {
          title: `A: Airway`,
          content: `Look for signs of obstruction: see-saw (paradoxical) chest and abdominal movement, use of accessory muscles, central cyanosis as a late sign. Listen for noises: gurgling suggests liquid in the upper airway, snoring suggests partial obstruction by the tongue or soft palate, stridor suggests obstruction at or near the larynx, and wheeze suggests lower airway narrowing. Complete obstruction is silent. Feel for air movement at the mouth and nose.

Treatment follows a stepwise escalation: head tilt and chin lift, or jaw thrust if cervical spine injury is possible; suction of secretions, blood or vomit under direct vision with a wide-bore rigid sucker; an oropharyngeal airway in an unresponsive patient without a gag reflex, or a nasopharyngeal airway in a semiconscious patient (avoid in suspected base of skull fracture); and high-flow oxygen at 15 L/min through a non-rebreathing mask with reservoir. A supraglottic airway or tracheal intubation requires trained personnel. In burns patients, singed nasal hair, carbonaceous sputum, hoarseness, stridor or facial and neck burns signal a threatened airway that may close over hours; call the anaesthetist early, because intubation becomes progressively harder as oedema develops.`,
        },
        {
          title: `B: Breathing`,
          content: `Look at the respiratory rate, depth and pattern, chest expansion and symmetry, use of accessory muscles, cyanosis, and the position of the trachea. Count the rate properly. Measure SpO2 and record the oxygen being given. Percuss for dullness or hyper-resonance and auscultate for air entry, bronchial breathing, crackles and wheeze. Check that chest drains are swinging and that surgical wounds or burns eschar are not restricting expansion.

Give oxygen to achieve a target SpO2 of 94–98% in most acutely ill patients, or 88–92% in those at known risk of hypercapnic respiratory failure, but in a critically ill or peri-arrest patient give high-flow oxygen first and titrate later. Treat specific problems as found: needle or finger decompression and a chest drain for tension pneumothorax, bronchodilators for bronchospasm, and assisted ventilation with a bag-valve-mask for inadequate breathing. An arterial blood gas taken early gives oxygenation, ventilation, acid–base status, lactate, glucose, haemoglobin and potassium in a few minutes and is one of the most valuable investigations in acute care.`,
        },
        {
          title: `C: Circulation`,
          content: `Look at the colour of the hands and digits, feel their temperature, and measure capillary refill time by pressing on the fingertip at heart level for five seconds; refill beyond two seconds suggests poor peripheral perfusion, although a cold environment also prolongs it. Feel the pulse for rate, rhythm and volume. Measure blood pressure; a low diastolic suggests vasodilatation as in sepsis, a narrow pulse pressure suggests vasoconstriction as in hypovolaemia. Look for jugular venous distension, listen to the heart, examine wounds, drains and dressings for bleeding, and check the urine output.

Insert one or two large-bore cannulas (14G or 16G) in the antecubital fossae and take blood for full blood count, urea and electrolytes, glucose, clotting, cultures where infection is possible, and group and crossmatch. If peripheral access fails, intraosseous access is fast, safe and should not be delayed. In hypovolaemia without obvious cardiac failure, give a fluid bolus of 500 mL of warmed crystalloid over less than 15 minutes in an adult and reassess; in active haemorrhage, move early to blood products and surgical control. Record a 12-lead ECG and attach a cardiac monitor in any patient with chest pain, arrhythmia or shock. Catheterise to measure hourly urine output; a target of at least 0.5 mL/kg/h is a useful guide in adults.`,
        },
        {
          title: `D: Disability`,
          content: `Assess conscious level using AVPU (Alert, responds to Voice, responds to Pain, Unresponsive) or the Glasgow Coma Scale. A patient who responds only to pain has a GCS of about 8 or less and is at risk of losing the airway. Examine pupils for size, equality and reaction to light, and look for lateralising signs. **Check the capillary blood glucose in every patient with altered consciousness**; hypoglycaemia is common, easily missed and quickly reversible.

Review the drug chart for opioids, sedatives, insulin and other drugs that might explain the conscious level. Consider hypoxia, hypercapnia, hypotension, sepsis, electrolyte disturbance, alcohol withdrawal and intracranial events. Place an unconscious patient with a protected airway in the lateral position if they are not otherwise managed.`,
        },
        {
          title: `E: Exposure`,
          content: `Expose the patient fully to examine for rashes, bleeding, wound problems, compartment syndrome, pressure injuries, cellulitis or necrotising infection, swollen calves and other clues. Respect dignity and minimise heat loss, which is particularly important in burns patients, children and the elderly, who lose heat rapidly. Measure temperature. Then complete the picture: take a full history from the patient, relatives and notes, review the observation chart trends, fluid balance, drug chart and recent results, and make a working diagnosis. Communicate a clear plan with explicit triggers for escalation, and document what you found and did.`,
        },
      ],
    },
    {
      title: `Adult Basic Life Support in Hospital`,
      content: `In-hospital basic life support begins the moment you find a collapsed or unresponsive patient. The sequence below follows the Resuscitation Council UK 2021 in-hospital algorithm, which is consistent with the European and American guidelines in its essentials. Resuscitation guidelines are revised about every five years, and both the European Resuscitation Council and the American Heart Association issued new versions in 2025, so check the edition your hospital and your examiners use; the core principles of early recognition, high-quality compressions and early defibrillation have not changed.

1. Ensure your own safety and that of others, and put on gloves if they are immediately to hand.
2. Check for a response: speak loudly and gently shake the shoulders.
3. If there is no response, shout for help and open the airway with head tilt and chin lift, or jaw thrust if spinal injury is suspected.
4. Look, listen and feel for normal breathing for no more than ten seconds; trained staff may simultaneously feel for a carotid pulse.
5. If the patient is not breathing normally or has no signs of life, ask someone to call the resuscitation team and bring the defibrillator and resuscitation trolley; if alone, leave to do this yourself.
6. Start chest compressions at a ratio of 30 compressions to 2 ventilations, using a pocket mask or bag-valve-mask with oxygen as soon as available.
7. Apply defibrillator pads as soon as the defibrillator arrives, without stopping compressions, and analyse the rhythm.

Occasional gasping breaths, called agonal breathing, are common in the first minutes after arrest and must not be mistaken for normal breathing. Treat agonal breathing as absent breathing and start CPR.`,
      subsections: [
        {
          title: `High-Quality Chest Compressions`,
          content: `The quality of chest compressions is a major determinant of survival. The standards are:

- Hand position on the lower half of the sternum, in the centre of the chest
- Depth of 5–6 cm in an adult
- Rate of 100–120 compressions per minute
- Full recoil of the chest after each compression, without leaning on the chest
- Equal time for compression and relaxation
- Minimal interruptions, with the chest compression fraction (the proportion of time during which compressions are delivered) as high as possible
- Change of compressor about every two minutes, at the rhythm check, because fatigue degrades quality before the rescuer notices it
- A firm surface; use the CPR function of the bed or a backboard, and do not waste time moving the patient to the floor if this is difficult

Pauses before and after a shock should be as short as possible, ideally under five seconds. Every pause allows coronary perfusion pressure to fall, and it takes several compressions to restore it.`,
        },
        {
          title: `Ventilation During CPR`,
          content: `Give each breath over about one second with enough volume to produce visible chest rise, and avoid hyperventilation, which raises intrathoracic pressure and reduces venous return. Use a bag-valve-mask with oxygen and an oropharyngeal airway; two-person technique, with one person holding the mask with both hands, is far more effective than single-person technique. Once a supraglottic airway or tracheal tube is placed by a competent person, compressions continue without pause and ventilations are given at about 10 per minute. Waveform capnography should be used to confirm tube placement and to monitor the quality of CPR; a sudden rise in end-tidal carbon dioxide may be the first sign of ROSC.`,
        },
        {
          title: `Automated External Defibrillators`,
          content: `Where an automated external defibrillator (AED) is available and staff are not trained in manual rhythm recognition, switch it on, attach the pads to the bare chest (one below the right clavicle, one in the left mid-axillary line), and follow the voice prompts. Ensure nobody touches the patient during analysis and shock delivery. Resume compressions immediately after the shock without checking for a pulse. Every clinical area should be able to deliver a shock within three minutes of collapse; in our setting, knowing where the nearest working defibrillator is kept, and who holds the key, is part of starting a shift.`,
        },
      ],
    },
    {
      title: `Adult Advanced Life Support`,
      content: `Advanced life support builds on high-quality CPR by adding rhythm recognition, defibrillation, drugs, advanced airway management and the search for reversible causes. The algorithm divides rhythms into shockable (ventricular fibrillation and pulseless ventricular tachycardia) and non-shockable (pulseless electrical activity and asystole).

| Step | Shockable rhythm (VF or pVT) | Non-shockable rhythm (PEA or asystole) |
| --- | --- | --- |
| Immediate action | One shock, then resume CPR immediately for two minutes | Resume CPR immediately for two minutes |
| Adrenaline | 1 mg IV or IO after the third shock, then every 3–5 minutes (alternate cycles) | 1 mg IV or IO as soon as access is obtained, then every 3–5 minutes |
| Antiarrhythmic | Amiodarone 300 mg IV after three shocks; a further 150 mg after five shocks | Not indicated |
| Rhythm check | Every two minutes, as briefly as possible | Every two minutes, as briefly as possible |
| Reversible causes | Search and treat throughout | Search and treat throughout; usually the key to survival |

Adrenaline 1 mg is given as 10 mL of a 1 in 10,000 solution (100 micrograms per mL) and flushed with saline. Lidocaine (100 mg IV in an adult, about 1 mg/kg) is an alternative where amiodarone is unavailable. Atropine is no longer recommended routinely in asystole or PEA. Calcium, sodium bicarbonate and magnesium are given only for specific indications, such as hyperkalaemia, certain poisonings or torsades de pointes.`,
      subsections: [
        {
          title: `Defibrillation Technique`,
          content: `Use self-adhesive pads in preference to paddles, placed anterolaterally. For biphasic defibrillators, the first shock is usually at least 150 J (often 150–200 J depending on the manufacturer), with fixed or escalating energy for later shocks according to the device. Charge the defibrillator during compressions, then pause briefly to confirm the rhythm and deliver the shock, with a clear safety call such as "compressions continue, everyone else stand clear, oxygen away, shocking". Remove oxygen masks or open-circuit oxygen at least a metre from the chest, but leave a closed circuit attached to a tracheal tube. If the arrest is witnessed and monitored in a shockable rhythm, as in the cardiac catheter laboratory or ICU, up to three quick successive shocks may be given before starting compressions.`,
        },
        {
          title: `The Reversible Causes: 4 Hs and 4 Ts`,
          content: `Every arrest has a cause, and identifying it is often the only route to ROSC, especially in non-shockable rhythms. Surgical patients are particularly prone to hypovolaemia, hypoxia, electrolyte disturbance and thromboembolism.

| Cause | Clues in surgical patients | Treatment during CPR |
| --- | --- | --- |
| Hypoxia | Airway obstruction, aspiration, pneumonia, opioid excess | High-concentration oxygen, secure airway, confirm ventilation |
| Hypovolaemia | Bleeding from wounds or drains, concealed intra-abdominal bleeding, burns, sepsis | Rapid fluid and blood, surgical control of bleeding |
| Hypo- or hyperkalaemia and metabolic | Renal failure, crush injury, rhabdomyolysis, massive transfusion | Correct potassium, calcium, glucose; dialysis if needed |
| Hypothermia or hyperthermia | Prolonged surgery, burns, cold theatre, malignant hyperthermia | Active warming or cooling; dantrolene for malignant hyperthermia |
| Thrombosis (coronary or pulmonary) | Immobility after surgery, sudden collapse with hypoxia | Consider thrombolysis for suspected PE; continue CPR for 60–90 minutes afterwards |
| Tension pneumothorax | Central line insertion, ventilated patient, chest trauma | Needle or finger thoracostomy, then chest drain |
| Tamponade | Chest trauma, after cardiac surgery or central line | Pericardiocentesis or resuscitative thoracotomy by trained staff |
| Toxins | Opioids, local anaesthetics, overdose, drug errors | Specific antidotes: naloxone, lipid emulsion; seek poisons advice |

Point-of-care ultrasound by a trained operator can help identify tamponade, pneumothorax and hypovolaemia, but must not prolong pauses in compressions.`,
        },
        {
          title: `Airway and Monitoring During ALS`,
          content: `Start with basic airway manoeuvres and a bag-valve-mask. Tracheal intubation should be attempted only by those with high success rates and should not interrupt compressions for more than about five seconds; a supraglottic airway is an acceptable alternative. Waveform capnography is essential once an advanced airway is placed: a persistent waveform confirms tracheal placement, very low end-tidal CO2 suggests poor-quality compressions, and an abrupt rise may herald ROSC. Intravenous access is preferred; if it cannot be obtained quickly, use the intraosseous route through the proximal tibia or humerus. Do not give drugs down the tracheal tube.`,
        },
        {
          title: `Duration of Resuscitation`,
          content: `There is no fixed time after which resuscitation must stop. The decision is made by the team leader, taking into account the cause, the presenting rhythm, the time to CPR and defibrillation, the response to treatment, comorbidity and any known wishes of the patient. Resuscitation is usually continued while a shockable rhythm persists, and prolonged attempts are justified in hypothermia, drowning, poisoning, pulmonary embolism after thrombolysis and pregnancy. Asystole persisting for more than 20 minutes despite full ALS, in the absence of a reversible cause, is commonly accepted as a reason to stop. Before stopping, the leader should ask the team whether anyone has concerns or suggestions.`,
        },
      ],
    },
    {
      title: `Peri-Arrest Arrhythmias`,
      content: `Some arrhythmias are dangerous because they may progress to arrest or because they are already causing organ hypoperfusion. The key question is whether there are **adverse features**, which indicate that the patient is unstable and needs urgent treatment:

- Shock: hypotension (systolic below 90 mmHg), pallor, sweating, cold extremities, confusion or impaired consciousness
- Syncope: transient loss of consciousness due to reduced cerebral blood flow
- Myocardial ischaemia: typical chest pain or ischaemic changes on the ECG
- Severe heart failure: pulmonary oedema or raised jugular venous pressure

Assess every peri-arrest patient using ABCDE, give oxygen if SpO2 is below 94%, obtain IV access, record a 12-lead ECG when possible, and correct electrolytes, especially potassium, magnesium and calcium. Look for causes such as hypovolaemia, sepsis, pain, hypoxia and drugs, which are common in surgical patients and often explain a sinus tachycardia or new atrial fibrillation.`,
      subsections: [
        {
          title: `Tachycardia`,
          content: `In an unstable patient with tachycardia and adverse features, the treatment is synchronised DC cardioversion under sedation or anaesthesia by a skilled operator, up to three attempts, followed by amiodarone 300 mg IV over 10–20 minutes if unsuccessful. In a stable patient, assess the QRS width and regularity.

| QRS and rhythm | Likely rhythm | Initial treatment in a stable patient |
| --- | --- | --- |
| Narrow, regular | AV nodal re-entry or AV re-entry tachycardia, atrial flutter | Vagal manoeuvres (modified Valsalva), then adenosine |
| Narrow, irregular | Atrial fibrillation | Rate control with a beta-blocker or diltiazem; digoxin or amiodarone in heart failure |
| Broad, regular | Ventricular tachycardia (assume until proven otherwise) | Amiodarone 300 mg IV over 10–60 minutes; expert help |
| Broad, irregular | AF with bundle branch block, pre-excited AF, torsades de pointes | Expert help; magnesium 2 g IV for torsades |

Adenosine is given as a rapid IV bolus into a large proximal vein followed by a saline flush. The Resuscitation Council UK 2021 sequence is 6 mg, then 12 mg, then 18 mg if needed, whereas the American Heart Association recommends 6 mg then 12 mg; follow your local guideline. Warn the patient of transient chest discomfort and a sense of impending doom, and record the ECG during administration. Sinus tachycardia is not treated with antiarrhythmics; treat its cause.`,
        },
        {
          title: `Bradycardia`,
          content: `In bradycardia with adverse features, give atropine 500 micrograms IV, repeated every 3–5 minutes to a maximum of 3 mg. If there is no response, or if there is a risk of asystole (recent asystole, Mobitz type II block, complete heart block with broad QRS, or ventricular pause longer than three seconds), seek expert help for transvenous pacing. Interim measures include transcutaneous pacing, adrenaline infusion at 2–10 micrograms per minute or isoprenaline. Look for reversible causes: hypoxia, hypothermia, hyperkalaemia, beta-blocker or digoxin toxicity, raised intracranial pressure and, in surgical patients, vagal stimulation from bowel handling, bladder distension or peritoneal irritation. Bradycardia in a hypoxic child is a pre-arrest sign; treat the hypoxia first.`,
        },
      ],
    },
    {
      title: `Common Surgical Critical Incidents`,
      content: `Most critical incidents a surgical house officer manages are not cardiac arrests but conditions that will become arrests if not treated. Each is approached with ABCDE, a call for help and specific treatment directed at the cause. The table gives an overview; the subsections describe the first actions in more detail.

| Incident | Typical clues | First specific actions |
| --- | --- | --- |
| Massive haemorrhage | Tachycardia, falling BP, blood in drains or dressings, distension | Pressure, call senior, activate massive transfusion protocol, tranexamic acid |
| Anaphylaxis | Sudden airway, breathing or circulation problem with skin changes after a trigger | Stop trigger, IM adrenaline, oxygen, fluids |
| Sepsis and septic shock | Fever or hypothermia, tachypnoea, confusion, hypotension, raised lactate | Cultures, antibiotics within one hour, fluids, lactate, source control |
| Airway obstruction | Stridor, choking, burns to face and neck, haematoma after neck surgery | Airway manoeuvres, oxygen, call anaesthetist; open neck wound if haematoma |
| Tension pneumothorax | Hypoxia, hypotension, absent breath sounds, tracheal deviation | Immediate decompression, then chest drain |
| Hypoglycaemia | Confusion, sweating, seizures, reduced consciousness | Glucose IV or oral, glucagon IM |
| Status epilepticus | Seizure longer than five minutes or recurrent without recovery | Benzodiazepine, then second-line agent |
| Opioid toxicity | Pinpoint pupils, slow breathing, drowsiness | Oxygen, ventilate, naloxone titrated |
| Local anaesthetic toxicity | Perioral tingling, seizures, arrhythmia after infiltration | Stop injection, airway, lipid emulsion |
| Hyperkalaemia | Renal failure, crush injury, peaked T waves, broad QRS | Calcium, insulin and glucose, salbutamol |`,
      subsections: [
        {
          title: `Massive Haemorrhage`,
          content: `Recognise it early: rapid blood loss from drains or wounds, a tense abdomen, expanding haematoma, or tachycardia and agitation in a post-operative patient. Apply direct pressure to any visible bleeding point and elevate a bleeding limb; a tourniquet is appropriate for catastrophic limb haemorrhage. Call the surgical registrar immediately, because haemorrhage is a surgical problem that needs surgical control. Activate the massive haemorrhage protocol if your hospital has one, and inform the blood bank directly.

Insert two large-bore cannulas, send group and crossmatch, full blood count, clotting and fibrinogen, and use a blood gas for haemoglobin and lactate. In trauma, give tranexamic acid 1 g IV over 10 minutes followed by 1 g over 8 hours, started within three hours of injury, as established by the CRASH-2 trial. In postpartum haemorrhage, the WOMAN trial supports tranexamic acid 1 g IV as early as possible, repeated once if bleeding continues. Prefer blood products to large volumes of crystalloid, using a balanced ratio of red cells, plasma and platelets, warm all fluids, monitor and replace calcium, and accept a lower blood pressure (permissive hypotension) in trauma without head injury until bleeding is controlled. In our setting, where blood may be scarce, early communication with the blood bank, mobilisation of relatives as donors and fresh whole blood may all be life-saving.`,
        },
        {
          title: `Anaphylaxis`,
          content: `Anaphylaxis is a severe, life-threatening systemic hypersensitivity reaction characterised by rapidly developing airway, breathing or circulation problems, usually but not always with skin and mucosal changes. Common triggers in surgical patients are antibiotics (especially beta-lactams), neuromuscular blocking agents, chlorhexidine, latex, colloids and contrast media.

Stop the trigger, call for help, lie the patient flat (or sitting if breathing is difficult; never stand them up) and give **intramuscular adrenaline 1 mg/mL (1 in 1,000)** into the anterolateral thigh:

| Age | IM adrenaline dose |
| --- | --- |
| Adult and child over 12 years | 500 micrograms (0.5 mL) |
| Child 6–12 years | 300 micrograms (0.3 mL) |
| Child 6 months to 6 years | 150 micrograms (0.15 mL) |
| Infant under 6 months | 100–150 micrograms (0.1–0.15 mL) |

Repeat after five minutes if there is no improvement. Give high-flow oxygen and an IV fluid bolus (500–1000 mL crystalloid in adults, 10 mL/kg in children). If two doses of IM adrenaline fail, seek expert help for an adrenaline infusion. Intravenous adrenaline boluses are for experienced specialists with monitoring, because dosing errors cause fatal arrhythmias. Antihistamines and corticosteroids are no longer part of the initial emergency treatment in current UK guidance; they treat skin symptoms and are not life-saving. Take serial mast cell tryptase samples, document the reaction and report it.`,
        },
        {
          title: `Sepsis and Septic Shock`,
          content: `Sepsis is life-threatening organ dysfunction caused by a dysregulated host response to infection; septic shock is sepsis with persisting hypotension needing vasopressors to maintain a mean arterial pressure of 65 mmHg and a lactate above 2 mmol/L despite adequate fluid resuscitation. In surgical patients, look for anastomotic leaks, collections, infected wounds or burns, necrotising soft tissue infection, line infections, urinary infection and pneumonia.

The UK Sepsis Six bundle, to be delivered within one hour of recognition, is a practical checklist: give oxygen to target saturations, take blood cultures, give broad-spectrum IV antibiotics according to local guidance, give IV fluids, measure lactate and measure urine output. The Surviving Sepsis Campaign 2021 suggests 30 mL/kg of crystalloid within the first three hours for sepsis-induced hypoperfusion, while recognising that fluid should be given in boluses with reassessment. Early source control, such as drainage of an abscess, debridement of necrotising infection or laparotomy for a leak, is often the decisive treatment and must not be delayed by repeated fluid challenges.`,
        },
        {
          title: `Airway Emergencies on the Ward`,
          content: `For a conscious adult choking on a foreign body who cannot cough effectively, give up to five back blows followed by up to five abdominal thrusts, repeating the cycle; if the patient becomes unconscious, start CPR. After thyroid, parathyroid, carotid or other neck surgery, a rapidly expanding haematoma can compress the airway. The recognised immediate action is to cut the skin sutures and open the wound at the bedside (sometimes summarised as SCOOP: skin exposure, cut sutures, open skin, open muscles, pack the wound) while calling for anaesthetic and surgical help. In burns with signs of inhalation injury, early intubation by an experienced anaesthetist is safer than waiting for stridor. In a patient with an existing tracheostomy, know the emergency algorithm: assess patency, remove the inner tube, pass a suction catheter, deflate the cuff, and if the tube is blocked or displaced, remove it and oxygenate via the stoma or upper airway.`,
        },
        {
          title: `Tension Pneumothorax`,
          content: `Tension pneumothorax is a clinical diagnosis that must be treated before any X-ray is obtained. Suspect it in a patient with sudden respiratory distress and hypotension after central venous cannulation, chest trauma, positive pressure ventilation or a blocked chest drain. Signs include hypoxia, tachycardia, hypotension, reduced or absent breath sounds and hyper-resonance on the affected side, distended neck veins, and late tracheal deviation away from the affected side. Treat with immediate decompression: a large-bore cannula in the second intercostal space in the midclavicular line, or in the fourth or fifth intercostal space just anterior to the mid-axillary line (ATLS now favours this lateral site in adults because the chest wall is often thicker than the cannula is long). Follow with an intercostal chest drain. In a ventilated or arrested patient, finger thoracostomy is quicker and more reliable.`,
        },
        {
          title: `Hypoglycaemia and Seizures`,
          content: `In a conscious patient with hypoglycaemia (glucose below 4 mmol/L) who can swallow, give 15–20 g of quick-acting carbohydrate orally. If consciousness is impaired, give 150–200 mL of 10% glucose IV over about 15 minutes, or 75–100 mL of 20% glucose; avoid 50% glucose where possible because it is irritant and damages veins. If there is no IV access, give glucagon 1 mg IM, although it is less effective in starvation and liver disease. Recheck glucose after 10–15 minutes and find the cause: insulin dosing, missed meals during fasting for theatre, sepsis, renal failure or sulfonylureas.

For a convulsive seizure lasting more than five minutes, protect the patient from injury, give oxygen, check glucose and give a benzodiazepine: lorazepam 4 mg IV (0.1 mg/kg), repeated once after 5–10 minutes if needed, or buccal midazolam 10 mg or rectal diazepam 10–20 mg if there is no IV access. If seizures continue, a second-line agent is given with senior help, such as levetiracetam 60 mg/kg (maximum 4,500 mg), phenytoin 20 mg/kg with ECG monitoring, or sodium valproate 40 mg/kg (avoid in women of childbearing potential where possible). Refractory status needs anaesthesia and intensive care. In pregnancy beyond 20 weeks or in the weeks after delivery, consider eclampsia: the treatment is magnesium sulfate (commonly a 4 g IV loading dose over 5–15 minutes followed by 1 g per hour, as in the Collins regimen), with senior obstetric help, rather than repeated benzodiazepines.`,
        },
        {
          title: `Opioid and Local Anaesthetic Toxicity`,
          content: `Opioid toxicity presents with drowsiness, a falling respiratory rate and small pupils, often after an increase in dose, renal impairment or combination with sedatives. Stop the opioid, support the airway, give oxygen and ventilate if necessary. In a post-operative patient with respiratory depression, titrate naloxone IV in small increments (for example 100–200 micrograms every two minutes) to restore adequate breathing without abolishing analgesia; in apnoea or arrest a larger dose of 400 micrograms or more is given. Naloxone is shorter acting than most opioids, so observe closely and consider an infusion.

Local anaesthetic systemic toxicity (LAST) is particularly relevant to plastic surgery, where large volumes of lidocaine or bupivacaine are infiltrated. Warning features include perioral tingling, metallic taste, tinnitus, agitation, then seizures, bradycardia, ventricular arrhythmias and cardiovascular collapse. Stop injecting, call for help, maintain the airway with 100% oxygen, control seizures with a benzodiazepine, and give **20% lipid emulsion**: an initial bolus of 1.5 mL/kg over one minute, then an infusion of 15 mL/kg/h, with up to two further boluses and doubling of the infusion rate if instability persists, to a maximum cumulative dose of 12 mL/kg (Association of Anaesthetists guidance). CPR may need to be prolonged. Prevention matters most: calculate the maximum safe dose for every patient before infiltrating, aspirate before injecting and inject slowly. Do not use lidocaine as an antiarrhythmic in this situation.`,
        },
        {
          title: `Maximum Safe Doses of Local Anaesthetic`,
          content: `Because local anaesthetic toxicity is largely preventable, every house officer on a plastic surgery firm should be able to calculate a maximum dose at the bedside. The figures below are those most widely quoted; reference sources differ slightly, and the dose should be reduced in the elderly, in heart, liver or renal failure, in pregnancy and for injection into highly vascular areas.

| Drug | Plain (mg/kg) | With adrenaline (mg/kg) | Usual adult ceiling |
| --- | --- | --- | --- |
| Lidocaine | 3 | 7 | 200 mg plain, 500 mg with adrenaline |
| Bupivacaine | 2 | 2–2.5 | 150 mg |
| Levobupivacaine | 2 | 2–2.5 | 150 mg |
| Prilocaine | 6 | 8 (with felypressin) | 400 mg plain, 600 mg with felypressin |

A 1% solution contains 10 mg per mL and a 0.5% solution 5 mg per mL. For example, a 70 kg adult may receive up to about 200 mg of plain lidocaine, which is 20 mL of 1% solution; with adrenaline the limit rises to about 490 mg, or 49 mL of 1%. Doses of different local anaesthetics are additive, so a patient who has received both lidocaine and bupivacaine must have the combined fraction of each maximum counted. Dilute tumescent lidocaine used in liposuction is absorbed slowly and higher total doses are used under specialist protocols, but toxicity can then appear many hours after the procedure, often on the ward. A patient who becomes agitated, confused or develops perioral tingling the evening after liposuction should be assessed for local anaesthetic toxicity.`,
        },
        {
          title: `Hyperkalaemia`,
          content: `Severe hyperkalaemia (potassium of 6.5 mmol/L or more, or any hyperkalaemia with ECG changes) can cause sudden arrhythmia and arrest. It occurs in acute kidney injury, rhabdomyolysis, crush and electrical injuries, major burns, tissue necrosis, massive transfusion and with drugs such as spironolactone and ACE inhibitors. Suxamethonium given to a patient with burns, crush injury or prolonged immobilisation beyond the first day or so can cause a sudden, dangerous rise in potassium, so tell the anaesthetist about these patients. ECG changes progress from peaked T waves to flattened P waves, a prolonged PR interval, broad QRS complexes, a sine-wave pattern and finally VF or asystole, but the ECG may be normal even with dangerous levels.

Treatment follows the UK Kidney Association approach: protect the heart with 10% calcium gluconate 30 mL IV (or 10% calcium chloride 10 mL) over 5–10 minutes, repeated if ECG changes persist; shift potassium into cells with 10 units of soluble insulin in 25 g of glucose IV, monitoring glucose closely for hypoglycaemia over the next six hours, and nebulised salbutamol 10–20 mg as an adjunct; then remove potassium from the body through treatment of the cause, potassium binders and, when indicated, dialysis. Do not give calcium through the same line as sodium bicarbonate.`,
        },
      ],
    },
    {
      title: `Teamwork, Leadership and Human Factors`,
      content: `Technical skill is necessary but not sufficient. Analyses of failed resuscitations and of critical incidents repeatedly identify non-technical failures: no clear leader, poor communication, loss of situational awareness, fixation on one problem, and reluctance to speak up. Crisis resource management, adapted from aviation, gives a framework for avoiding these failures.

| Principle | What it looks like in practice |
| --- | --- |
| Know the environment | You know where the defibrillator, suction, oxygen, airway trolley and emergency drugs are kept, and that they work |
| Anticipate and plan | You call for help and blood before they are desperately needed |
| Call for help early | You do not wait until you are overwhelmed |
| Exercise leadership and followership | One leader; others accept roles and voice concerns |
| Distribute the workload | Tasks are allocated explicitly to named people |
| Use all available information | Monitors, charts, relatives, nurses and notes |
| Communicate effectively | Closed-loop, named, specific instructions |
| Prevent fixation | Leader stands back and periodically summarises |
| Re-evaluate repeatedly | The plan is reviewed after each intervention or rhythm check |`,
      subsections: [
        {
          title: `Roles in the Resuscitation Team`,
          content: `A typical in-hospital team includes a leader, an airway manager, two or more people taking turns at compressions, a person managing the defibrillator, a person obtaining access and giving drugs, and a scribe who records times and events. In a small team, people hold several roles. As a house officer you will most often be asked to do compressions, obtain IV or intraosseous access, draw up and give drugs, take blood, operate the defibrillator, keep time or record events. Announce yourself when you arrive ("I am Ada, house officer, I can do compressions or access"), accept a role, and stay in it until reassigned.

Until a more senior person arrives, the first doctor at the bedside is the leader. The leader should, where possible, stand back from hands-on tasks, so that they can see the whole picture, keep time, interpret the rhythm, direct the search for reversible causes and plan ahead. A good leader verbalises the plan ("At the next rhythm check, if this is still VF, we will shock and then give adrenaline and amiodarone") so that the team can prepare.`,
        },
        {
          title: `Closed-Loop Communication and Speaking Up`,
          content: `Closed-loop communication has three steps: the sender gives a clear instruction to a named person, the receiver repeats it back, and the receiver reports when it is done. For example: "Chidi, please give 1 mg of adrenaline IV." "Giving 1 mg adrenaline IV." Then "1 mg adrenaline given." This prevents drugs being given twice or not at all.

If you notice something the leader has missed, such as a rhythm change, a disconnected oxygen tube or an empty drip, say so clearly and directly. Structured phrases help junior staff overcome hierarchy: "I am concerned that…", "I am uncomfortable with…", "This is a safety issue." The graded assertiveness approach recommends escalating your language until the concern is addressed. Many fatal errors were noticed by someone who did not feel able to speak.`,
        },
        {
          title: `Cognitive Pitfalls Under Stress`,
          content: `Acute stress narrows attention, slows complex reasoning and promotes fixation. Common errors include anchoring on an early diagnosis, repeatedly attempting a failing procedure (such as intubation or cannulation) rather than moving to an alternative, overlooking simple causes such as a disconnected oxygen supply, and losing track of time. Practical defences include saying the plan aloud, using cognitive aids such as the printed ALS algorithm and checklists on the resuscitation trolley, assigning a timekeeper, and deliberately pausing at each two-minute cycle to ask, "What have we missed?" Simulation training is one of the best ways to rehearse these behaviours, and house officers should seize every opportunity to attend.`,
        },
      ],
    },
    {
      title: `Care After Return of Spontaneous Circulation`,
      content: `ROSC is the beginning of a new phase of critical illness, often called the post-cardiac arrest syndrome, which includes brain injury, myocardial dysfunction, a systemic ischaemia–reperfusion response and the persisting cause of the arrest. Many patients who achieve ROSC die in the following days, and the quality of early post-resuscitation care affects neurological outcome.

Immediately after ROSC, reassess using ABCDE. Secure the airway; patients who remain comatose usually need tracheal intubation and ventilation. Titrate oxygen to an SpO2 of 94–98% once it can be measured reliably, avoiding both hypoxaemia and hyperoxaemia, and ventilate to normocapnia (PaCO2 about 4.5–6.0 kPa, or 35–45 mmHg). Obtain a 12-lead ECG, an arterial blood gas and a chest X-ray. Maintain a mean arterial pressure of at least 65 mmHg and adequate urine output with fluids and, if needed, vasopressors or inotropes. Check glucose, potassium and other electrolytes, and treat the underlying cause.`,
      subsections: [
        {
          title: `Specific Post-ROSC Priorities`,
          content: `| Domain | Target or action |
| --- | --- |
| Oxygenation | SpO2 94–98%; avoid hyperoxia once reliable monitoring is in place |
| Ventilation | Normocapnia; avoid hyperventilation, which causes cerebral vasoconstriction |
| Blood pressure | Mean arterial pressure 65 mmHg or above; avoid hypotension |
| Coronary | Emergency coronary angiography if ST elevation or high suspicion of a coronary cause |
| Temperature | Prevent fever (above 37.7 °C) for at least 72 hours in comatose patients |
| Glucose | Avoid hypoglycaemia; treat hyperglycaemia above about 10 mmol/L |
| Seizures | Treat clinical seizures; do not give routine prophylaxis |
| Prognosis | Do not prognosticate early; formal multimodal assessment at 72 hours or later |

These targets follow the ERC and ESICM 2021 post-resuscitation guidelines; recommendations on temperature control have changed several times and may continue to evolve.`,
        },
        {
          title: `Transfer and Communication After ROSC`,
          content: `Most patients after ROSC need intensive care, and transfer within the hospital is a high-risk period. Before moving the patient, ensure the airway is secure, ventilation and oxygen supply are adequate for the journey, IV access is reliable, monitoring and a defibrillator accompany the patient, and enough trained staff travel with them. Telephone the receiving unit, give a structured handover, and document the events of the arrest, including timings, rhythms, shocks, drugs, airway management and suspected cause. Speak to the family early and honestly, explaining that the patient's heart has restarted but that they remain critically ill and the outcome is uncertain.`,
        },
      ],
    },
    {
      title: `Special Groups: Children, Pregnancy and the Elderly`,
      content: `Resuscitation principles are shared across ages, but the causes of arrest and the techniques differ. Most paediatric arrests are secondary to hypoxia or shock rather than primary cardiac events, so airway and breathing receive particular emphasis. Pregnancy changes anatomy and physiology in ways that make resuscitation harder and introduce a second patient. Elderly patients have less physiological reserve, atypical presentations and a higher burden of comorbidity, which also shapes decisions about whether resuscitation is appropriate.`,
      subsections: [
        {
          title: `Paediatric Basic and Advanced Life Support`,
          content: `For healthcare providers, the paediatric sequence begins with opening the airway and giving **five initial rescue breaths**, then checking for signs of life. If there are none, start compressions at a ratio of **15 compressions to 2 ventilations**. Compress the lower half of the sternum by at least one third of the anteroposterior depth of the chest (about 4 cm in an infant, 5 cm in a child) at 100–120 per minute; use the two-thumb encircling technique in infants when two rescuers are present.

| Item | Paediatric dose or setting |
| --- | --- |
| Adrenaline in arrest | 10 micrograms/kg IV or IO (0.1 mL/kg of 1 in 10,000), maximum 1 mg, every 3–5 minutes |
| Defibrillation | 4 J/kg (maximum per adult dose) |
| Amiodarone | 5 mg/kg after the third and fifth shocks |
| Fluid bolus | 10 mL/kg crystalloid, reassess after each bolus |
| Hypoglycaemia | 2 mL/kg of 10% glucose IV |

Weight can be estimated with a length-based tape or an age-based formula when the child cannot be weighed; the APLS formula for children aged 1–5 years is (2 × age in years) + 8 kg, so a 4-year-old weighs about 16 kg. Formulas derived from high-income populations may overestimate the weight of undernourished children, and every calculation should be checked aloud by a second person.

Fluid boluses need particular care in children. The FEAST trial in East African children with severe febrile illness and impaired perfusion, but without hypotension or dehydration from fluid loss, found higher mortality with fluid boluses than without them. This does not apply to children who are bleeding, burned or dehydrated from diarrhoea, who need volume, but it is a reason to give boluses in small aliquots, reassess after each, and follow WHO Emergency Triage Assessment and Treatment guidance and local paediatric protocols, which also use different regimens for severe acute malnutrition. Bradycardia in an infant or child is usually a sign of hypoxia; treat with oxygen and ventilation first, and start compressions if the heart rate is below 60 per minute with signs of poor perfusion despite adequate ventilation.`,
        },
        {
          title: `Cardiac Arrest in Pregnancy`,
          content: `Causes of maternal collapse include haemorrhage, thromboembolism, amniotic fluid embolism, eclampsia, sepsis, anaesthetic complications, cardiac disease and magnesium toxicity. After about 20 weeks of gestation, the gravid uterus compresses the inferior vena cava and aorta in the supine position, reducing venous return and the effectiveness of CPR.

Key modifications are: call for the obstetric, anaesthetic and neonatal teams immediately; perform **manual left uterine displacement** during CPR (or a left lateral tilt if displacement is not possible); place hands for compressions on the lower half of the sternum as usual (some guidelines suggest slightly higher in late pregnancy, if feasible); secure the airway early because of aspiration risk and difficult intubation; and obtain IV access above the diaphragm. If ROSC is not achieved within four minutes in a woman whose uterus is at or above the umbilicus, prepare for **resuscitative hysterotomy (perimortem caesarean section)**, aiming for delivery within five minutes of arrest. The purpose is primarily to improve maternal resuscitation, and it is performed where the arrest occurs, without moving the patient to theatre. If magnesium toxicity is suspected, give 10% calcium gluconate.`,
        },
        {
          title: `The Elderly and Frail Patient`,
          content: `Older patients may not mount a fever or tachycardia in sepsis, may present with confusion or falls rather than typical symptoms, and may decompensate suddenly from a small insult. Beta-blockers mask tachycardia, chronic hypertension makes a normal blood pressure relatively low, and reduced chest wall compliance and osteoporosis mean rib fractures are common during CPR. Survival after in-hospital arrest is lower in frail patients with multiple comorbidities, and good outcomes are less likely. This makes it all the more important to discuss treatment escalation and resuscitation preferences with patients and families early, while the patient can still take part, rather than at three in the morning in a crisis.`,
        },
      ],
    },
    {
      title: `Decisions About Resuscitation`,
      content: `CPR is a medical treatment, and like any treatment it can be appropriate or inappropriate. It is a brutal intervention with a low success rate in many groups of patients, and a successful resuscitation can leave a patient with severe brain injury. Good practice requires advance discussion, clear documentation and respect for the patient's values. In Nigeria there is no single national statute governing do-not-attempt-resuscitation decisions, and practice is shaped by hospital policy, the Code of Medical Ethics of the Medical and Dental Council of Nigeria, general principles of consent and capacity, and cultural and religious expectations that often place the family at the centre of decision-making.

A do-not-attempt-cardiopulmonary-resuscitation (DNACPR) decision applies only to CPR. It does not mean "do not treat", and patients with a DNACPR decision should still receive oxygen, antibiotics, fluids, analgesia, surgery where appropriate and good nursing care. Treatment escalation plans, such as the ReSPECT process used in the United Kingdom, record a broader set of recommendations about the ceiling of care and are a useful model.`,
      subsections: [
        {
          title: `Who Decides and How`,
          content: `The decision about whether CPR is clinically appropriate is ultimately the responsibility of the most senior clinician in charge of the patient's care, usually the consultant. House officers should not make DNACPR decisions on their own, but they are often the first to recognise that the question needs to be asked and should raise it with seniors. The decision should be discussed with a patient who has capacity, and with the family where appropriate and where the patient agrees. A patient cannot demand CPR that the team believes would not work, but where CPR might succeed, the patient's informed wishes carry great weight.

Documentation should record the decision, the reasons, who was involved in the discussion, and the date, and should be clearly visible in the notes. Decisions should be reviewed when the patient's condition changes. In emergencies where no decision has been made and the patient's wishes are unknown, the default is to start CPR, and it is reasonable to stop once it becomes clear that it will not succeed.`,
        },
        {
          title: `Family Presence and Breaking Bad News`,
          content: `Relatives may ask to be present during resuscitation. Evidence suggests that, with appropriate support, family presence does not harm the resuscitation and may help bereavement. If relatives are present, a named staff member should stay with them, explain what is happening and accompany them out if they wish.

When resuscitation is unsuccessful, the news should be broken by a senior team member in a private place, with the relatives seated and a nurse present. Use the word "died"; euphemisms such as "we lost him" are easily misunderstood. Allow silence, answer questions honestly, explain what will happen next, and offer the chance to see the body. Respect religious and cultural rites, which in our setting may include prayers at the bedside and rapid burial, and explain sensitively if the death must be reported to the coroner or police.`,
        },
        {
          title: `Legal Duties in Emergencies in Nigeria`,
          content: `The National Health Act 2014 states that a health care provider, health worker or health establishment shall not refuse a person emergency medical treatment for any reason. The Compulsory Treatment and Care for Victims of Gunshots Act 2017 requires every hospital, public or private, to receive and treat a person with a gunshot wound immediately, with or without police clearance; the hospital then reports the case to the nearest police station, within two hours under the Act. Read together, the two Acts mean that neither a police report nor payment may be made a condition of emergency care. In practice, this means that the absence of a deposit, a police report or a relative must never delay airway management, oxygen, haemorrhage control, CPR or emergency drugs. Where your hospital's systems create such delays, escalate to the consultant and the hospital management, document what happened, and report it as an incident.`,
        },
      ],
    },
    {
      title: `After the Incident: Documentation, Debrief and Reporting`,
      content: `The end of a resuscitation is not the end of your responsibilities. Accurate documentation, support for the team, communication with the family and learning from the event all follow. A house officer is usually well placed to complete the record because they were present throughout and often acted as scribe.

A good resuscitation record includes the time of the call and arrival, the time of collapse if known, the initial rhythm, the time of each rhythm check, shock and drug, airway interventions and who performed them, the reversible causes considered and tests performed, the time of ROSC or of the decision to stop and who made it, and the names and roles of the team. Write it as soon as possible after the event, sign and date it, and include the name of the senior who led. Complete any hospital resuscitation audit form, and inform the consultant and the general practitioner or referring doctor where relevant.`,
      subsections: [
        {
          title: `Hot and Cold Debriefs`,
          content: `A **hot debrief** takes place immediately after the event, usually for five to ten minutes, led by the team leader or another trained person. It checks that everyone is physically and emotionally all right, identifies urgent safety issues (equipment that failed, drugs that ran out), and gives the team a chance to say what went well and what could be improved. A useful structure asks what happened, what went well, what did not go well and what we will do differently.

A **cold debrief** takes place hours or days later, often as a facilitated meeting or a morbidity and mortality review, and looks at the event in more depth, including the period before the arrest. Did the observations show deterioration? Was escalation timely? Were the equipment and drugs available? The emphasis is on systems and learning, not blame. Debriefing has been associated with improvements in the quality of subsequent CPR performance.`,
        },
        {
          title: `Incident Reporting and the Second Victim`,
          content: `Any event in which something went wrong or nearly went wrong should be reported through the hospital's incident reporting system: an empty oxygen cylinder, a defibrillator with flat batteries, a delay in obtaining blood, a drug error or an observation chart that was not acted on. Reporting is not an accusation; it is how organisations find and fix the latent conditions that make errors likely. Where a patient has been harmed, the professional duty of candour requires an open and honest explanation to the patient or family.

Clinicians involved in a serious incident, particularly one where a patient died or an error occurred, often experience guilt, anxiety, sleep disturbance and self-doubt, a phenomenon described as the **second victim** effect. House officers are particularly vulnerable. Talk to a senior colleague, your educational supervisor or a trusted peer, use any available staff support services, and look out for colleagues who seem withdrawn after a difficult event. Seeking support is a sign of professional maturity, not weakness.`,
        },
      ],
    },
    {
      title: `Resuscitation in Resource-Limited Settings`,
      content: `Many of the recommendations above assume a well-equipped hospital with continuous monitoring, a resuscitation team and an intensive care unit with free beds. In Nigerian teaching and general hospitals the reality can be different: intermittent electricity, defibrillators locked in offices or without charged batteries, oxygen supplied by cylinders that run empty, few monitors on the wards, drugs that must be bought by relatives before they can be given, limited intensive care beds and scarce blood. The principles do not change, but the way you apply them must be adapted, and much of the adaptation happens before the emergency.`,
      subsections: [
        {
          title: `Preparation Before the Emergency`,
          content: `At the start of each posting and, ideally, each shift:

- Locate the nearest resuscitation trolley, defibrillator, suction, oxygen source and airway equipment, and check that they work
- Check the oxygen cylinder level and know where the spare is, and who changes it at night
- Confirm the emergency drug box is stocked with adrenaline, atropine, amiodarone, glucose, calcium, naloxone, benzodiazepines and fluids, and report shortages
- Know the telephone and mobile numbers of the registrar, anaesthetist, ICU and blood bank
- Identify high-risk patients and agree escalation plans with your senior before night falls
- Make sure every high-risk patient has working IV access and a recent set of observations

Many units have adopted a daily trolley check with a signed list; volunteer to own it on your ward. An empty adrenaline box or a dead suction machine discovered during an arrest is a preventable death.`,
        },
        {
          title: `Practical Adaptations During the Emergency`,
          content: `Where monitoring is limited, clinical examination becomes more important: count the respiratory rate, feel the pulse, assess capillary refill and conscious level, and repeat frequently. Use a handheld pulse oximeter and a glucometer, which are cheap and widely available. If there is no defibrillator, high-quality CPR and treatment of reversible causes remain the mainstay. Where drugs must be purchased, most units keep an emergency stock that can be used and replaced later; insist that it is used and never allow payment arrangements to delay life-saving treatment, in keeping with the National Health Act.

When intensive care beds are unavailable, a high-dependency area on the ward with closer nursing, frequent observations and clear escalation plans can bridge the gap. For haemorrhage, early mobilisation of donors and use of fresh whole blood may be necessary. Above all, call for senior help early, because the consultant or registrar may know how to unlock resources that a house officer cannot.`,
        },
        {
          title: `Building a Culture of Safety`,
          content: `Individual heroics cannot compensate for unreliable systems. House officers can contribute to improvement by keeping accurate observation charts, using early warning scores consistently, reporting equipment failures, attending and teaching basic life support, participating in simulation drills and audits of resuscitation outcomes, and modelling respectful teamwork. Small changes, such as a laminated algorithm on every trolley, a daily equipment check, a standard escalation phrase, or a weekly mock arrest on the ward, have been shown in many settings to improve the response to emergencies. In a resource-limited setting, the most powerful resource is a well-trained, well-organised team that recognises deterioration early.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Most in-hospital cardiac arrests are preceded by hours of abnormal, recorded physiology; recognition and escalation save more lives than CPR`,
    `Respiratory rate is the most sensitive early marker of deterioration and must be counted, not estimated`,
    `NEWS2 of 5–6 or a score of 3 in any single parameter needs urgent review; 7 or more needs an emergency critical care response; new confusion alone scores 3`,
    `A normal blood pressure does not exclude major haemorrhage; tachycardia, cool peripheries, narrow pulse pressure and low urine output come first`,
    `ABCDE is a treat-as-you-find approach: correct each life-threatening problem before moving on, and reassess after every intervention`,
    `Check capillary glucose in every patient with altered consciousness`,
    `High-quality CPR means 5–6 cm depth at 100–120 per minute, full recoil, 30:2 and minimal interruptions, with compressors swapping every two minutes`,
    `Shockable rhythms: shock, CPR two minutes, adrenaline 1 mg and amiodarone 300 mg after the third shock; non-shockable rhythms: adrenaline 1 mg as soon as possible`,
    `The 4 Hs and 4 Ts must be actively searched for in every arrest; in surgical patients hypovolaemia and hypoxia are the commonest`,
    `Anaphylaxis is treated with IM adrenaline 1 mg/mL (500 micrograms in adults) into the thigh, repeated after five minutes if needed`,
    `Local anaesthetic toxicity is treated with 20% lipid emulsion 1.5 mL/kg followed by an infusion; calculate maximum safe doses before infiltrating`,
    `In pregnancy over 20 weeks, perform manual left uterine displacement and prepare for resuscitative hysterotomy if there is no ROSC within four minutes`,
    `Closed-loop communication, one clear leader and a culture in which anyone can speak up prevent many resuscitation errors`,
    `A DNACPR decision means no CPR, not no treatment; emergency treatment must never be delayed for payment or documentation`,
  ],

  examTips: [
    `Memorise the NEWS2 parameter bands and the response thresholds; vignettes often ask for the score and the required action`,
    `Know the ALS drug timings precisely: adrenaline immediately in non-shockable rhythms but after the third shock in shockable rhythms, amiodarone 300 mg then 150 mg`,
    `Be able to list and give examples of the 4 Hs and 4 Ts, and match each to a specific treatment`,
    `Distinguish IM adrenaline for anaphylaxis (1 mg/mL, 500 micrograms) from IV adrenaline in cardiac arrest (1 mg of 1 in 10,000); dose and route errors are a favourite question`,
    `In OSCE stations, verbalise the ABCDE structure, state that you are calling for help early, and treat each problem before moving on; examiners mark the sequence`,
    `Know the paediatric differences: five rescue breaths, 15:2, adrenaline 10 micrograms/kg, 4 J/kg`,
    `Remember the adverse features of peri-arrest arrhythmias (shock, syncope, myocardial ischaemia, heart failure) because they determine whether cardioversion is needed`,
  ],

  clinicalPearls: [
    `When a nurse says "I am worried about this patient", go and see the patient; nurse concern predicts deterioration independently of the score`,
    `A respiratory rate falling from 30 to 12 in an exhausted patient is not improvement; it may be the prelude to respiratory arrest`,
    `In a young trauma or post-operative patient, a tachycardia with a normal blood pressure is haemorrhage until proved otherwise`,
    `The arterial blood gas is the fastest comprehensive investigation in an emergency: oxygen, CO2, acid–base, lactate, potassium, glucose and haemoglobin in minutes`,
    `In PEA on a surgical ward, think first of bleeding and of hypoxia; fluids, blood and airway control are more likely to restart the heart than any drug`,
    `Before infiltrating large volumes of local anaesthetic in a plastic surgery case, write the maximum safe dose in milligrams and millilitres on the board`,
    `A neck wound haematoma after thyroid or carotid surgery that compromises breathing needs the wound opened at the bedside, not a trip to theatre first`,
    `When you arrive at an arrest, state your name, grade and what you can do; then do that one job well`,
  ],

  commonMistakes: [
    `Waiting for a senior's permission, or for the blood pressure to fall, before escalating a deteriorating patient`,
    `Recording vital signs without calculating the early warning score or without acting on it`,
    `Mistaking agonal gasping for normal breathing and delaying CPR`,
    `Long pauses in chest compressions for pulse checks, intubation attempts or cannulation`,
    `Giving IV rather than IM adrenaline for anaphylaxis on the ward, or confusing 1 in 1,000 with 1 in 10,000 strengths`,
    `Forgetting to check the blood glucose in a confused, drowsy or fitting patient`,
    `Fixating on a single failing task and losing sight of the overall situation, especially as an interim leader`,
    `Treating a DNACPR decision as a reason to withhold other appropriate treatment`,
    `Failing to document timings during an arrest and failing to report equipment or drug failures afterwards`,
  ],

  references: [
    `Resuscitation Council UK. Resuscitation Guidelines 2021: Adult basic life support, in-hospital resuscitation, adult advanced life support, paediatric life support and post-resuscitation care. London: Resuscitation Council UK; 2021.`,
    `Soar J, Böttiger BW, Carli P, et al. European Resuscitation Council Guidelines 2021: Adult advanced life support. Resuscitation. 2021;161:115–151.`,
    `Nolan JP, Sandroni C, Böttiger BW, et al. European Resuscitation Council and European Society of Intensive Care Medicine Guidelines 2021: Post-resuscitation care. Resuscitation. 2021;161:220–269.`,
    `Panchal AR, Bartos JA, Cabañas JG, et al. Part 3: Adult basic and advanced life support: 2020 American Heart Association Guidelines for Cardiopulmonary Resuscitation and Emergency Cardiovascular Care. Circulation. 2020;142(16 Suppl 2):S366–S468.`,
    `Royal College of Physicians. National Early Warning Score (NEWS) 2: Standardising the assessment of acute-illness severity in the NHS. Updated report of a working party. London: RCP; 2017.`,
    `Nolan JP, Soar J, Smith GB, et al. Incidence and outcome of in-hospital cardiac arrest in the United Kingdom National Cardiac Arrest Audit. Resuscitation. 2014;85(8):987–992.`,
    `Schein RM, Hazday N, Pena M, Ruben BH, Sprung CL. Clinical antecedents to in-hospital cardiopulmonary arrest. Chest. 1990;98(6):1388–1392.`,
    `Ghaferi AA, Birkmeyer JD, Dimick JB. Variation in hospital mortality associated with inpatient surgery. New England Journal of Medicine. 2009;361(14):1368–1375.`,
    `CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.`,
    `Resuscitation Council UK. Emergency treatment of anaphylaxis: Guidelines for healthcare providers. London: Resuscitation Council UK; 2021.`,
    `Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: International guidelines for management of sepsis and septic shock 2021. Critical Care Medicine. 2021;49(11):e1063–e1143.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Association of Anaesthetists. Management of severe local anaesthetic toxicity: Safety guideline. London: Association of Anaesthetists.`,
    `Federal Republic of Nigeria. National Health Act, 2014. Federal Government Official Gazette.`,
    `Federal Republic of Nigeria. Compulsory Treatment and Care for Victims of Gunshots Act, 2017.`,
    `WOMAN Trial Collaborators. Effect of early tranexamic acid administration on mortality, hysterectomy, and other morbidities in women with post-partum haemorrhage (WOMAN): an international, randomised, double-blind, placebo-controlled trial. Lancet. 2017;389(10084):2105–2116.`,
    `Maitland K, Kiguli S, Opoka RO, et al. Mortality after fluid bolus in African children with severe infection (FEAST). New England Journal of Medicine. 2011;364(26):2483–2495.`,
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A 58-year-old man is on the ward on the second day after a laparotomy. Observations: respiratory rate 23 per minute, SpO2 95% on air, systolic BP 104 mmHg, pulse 112 per minute, alert, temperature 38.3 °C. What is his NEWS2 score and the appropriate response?`,
      options: [
        `Score 4; continue 4–6-hourly observations`,
        `Score 5; nurse to increase observations to 4-hourly only`,
        `Score 7; emergency assessment by a critical care competent team`,
        `Score 6; urgent review by a clinician competent in acute illness, observations at least hourly`,
        `Score 9; immediate cardiac arrest call`,
      ],
      correctAnswer: 2,
      explanation: `Scoring: respiratory rate 21–24 gives 2, SpO2 94–95% gives 1, air gives 0, systolic 101–110 gives 1, pulse 111–130 gives 2, alert gives 0 and temperature 38.1–39.0 gives 1, a total of 7. A score of 7 or more is high risk and requires emergency assessment by a team with critical care competencies and continuous monitoring. Undercounting to 5 or 6 would lead to a slower response, and a cardiac arrest call is inappropriate for a patient with a pulse who is talking.`,
    },
    {
      id: `q2`,
      question: `A 72-year-old woman two days after hip hemiarthroplasty is described by the nurse as "not herself". Her vital signs are all within normal limits except that she is newly confused about where she is. Which is the most appropriate next step?`,
      options: [
        `Review her at the bedside promptly and assess with ABCDE, including glucose, oxygen saturation and a search for sepsis and urinary retention`,
        `Prescribe haloperidol for post-operative delirium and review in the morning`,
        `Reassure the nurse that a NEWS2 of 3 needs only routine monitoring`,
        `Ask the relatives whether she is usually confused before deciding whether to review`,
        `Request a CT brain scan before seeing the patient`,
      ],
      correctAnswer: 0,
      explanation: `New confusion scores 3 by itself on NEWS2, triggering an urgent ward-based review, and nurse concern is an independent reason to attend. The commonest causes in elderly surgical patients are hypoxia, sepsis, hypoglycaemia, urinary retention, pain and drugs, all found by an ABCDE assessment. Sedating with haloperidol without assessment may mask a treatable cause. A single parameter score of 3 is not routine. Collateral history is useful but should not delay review, and imaging comes after clinical assessment.`,
    },
    {
      id: `q3`,
      question: `You are called to a 30-year-old man found unresponsive on the surgical ward. After shouting for help and opening his airway, you notice occasional slow, noisy gasps every 10–15 seconds. You cannot feel a carotid pulse confidently. What should you do next?`,
      options: [
        `Place him in the recovery position and wait for the team`,
        `Give two rescue breaths and recheck breathing for another ten seconds`,
        `Attach a pulse oximeter to confirm whether there is a pulse`,
        `Insert an oropharyngeal airway and give oxygen by face mask`,
        `Ask a colleague to call the arrest team and start chest compressions at 30:2`,
      ],
      correctAnswer: 4,
      explanation: `Occasional gasps are agonal breathing, which is common after cardiac arrest and must be treated as absent breathing. Combined with unresponsiveness, this is cardiac arrest: call the resuscitation team and start compressions immediately. The recovery position is for unresponsive patients who are breathing normally. In adult BLS, rescue breaths are not given first; that sequence is paediatric. A pulse oximeter is unreliable during arrest and delays CPR. Airway adjuncts and oxygen are helpful but do not replace compressions.`,
    },
    {
      id: `q4`,
      question: `During a cardiac arrest, the monitor shows ventricular fibrillation. The first and second shocks have been given with two minutes of CPR after each. At the third rhythm check the patient remains in VF and the third shock is given. What drug treatment is now indicated?`,
      options: [
        `Atropine 3 mg IV`,
        `Adrenaline 1 mg IV and amiodarone 300 mg IV`,
        `Adrenaline 1 mg IV alone; amiodarone is given after the fifth shock`,
        `Amiodarone 150 mg IV and magnesium 2 g IV`,
        `Sodium bicarbonate 50 mmol IV and calcium chloride 10 mL`,
      ],
      correctAnswer: 1,
      explanation: `In shockable rhythms, adrenaline 1 mg and amiodarone 300 mg IV are given after the third shock, with adrenaline repeated every 3–5 minutes and a further 150 mg of amiodarone after the fifth shock. Option C confuses the second amiodarone dose with the first. Atropine is not used in cardiac arrest. Magnesium is indicated for torsades de pointes or hypomagnesaemia, and bicarbonate and calcium only for specific causes such as hyperkalaemia or certain poisonings, not routinely.`,
    },
    {
      id: `q5`,
      question: `A 64-year-old woman collapses on the ward six hours after an abdominoplasty and liposuction. The monitor shows a narrow-complex rhythm at 90 per minute but there is no palpable pulse. Her abdominal drains contain 1.2 litres of fresh blood. What is the most important action after starting CPR?`,
      options: [
        `Give atropine 500 micrograms IV`,
        `Deliver a synchronised shock`,
        `Give amiodarone 300 mg IV`,
        `Give adrenaline 1 mg IV and rapid volume replacement with blood, and call the surgeon to control bleeding`,
        `Stop CPR because PEA after surgery is not survivable`,
      ],
      correctAnswer: 3,
      explanation: `This is pulseless electrical activity, a non-shockable rhythm, and the drains point to hypovolaemia from haemorrhage, one of the 4 Hs. Adrenaline 1 mg is given as soon as possible in PEA, but survival depends on treating the cause: rapid blood and fluid replacement and urgent surgical control. Atropine is no longer recommended in PEA, a shock is not indicated for an organised rhythm without a pulse, amiodarone is for shockable rhythms, and PEA from a reversible cause can be survivable.`,
    },
    {
      id: `q6`,
      question: `A 25-year-old woman develops wheeze, facial swelling, an urticarial rash and a blood pressure of 78/40 mmHg five minutes after starting an IV infusion of ceftriaxone before surgery. The infusion has been stopped. What is the most appropriate immediate drug treatment?`,
      options: [
        `Adrenaline 500 micrograms (0.5 mL of 1 mg/mL) intramuscularly into the anterolateral thigh`,
        `Adrenaline 1 mg (10 mL of 1 in 10,000) intravenously as a bolus`,
        `Chlorphenamine 10 mg IV and hydrocortisone 200 mg IV`,
        `Salbutamol 5 mg nebulised and observe`,
        `Adrenaline 500 micrograms (0.5 mL of 1 mg/mL) subcutaneously into the upper arm`,
      ],
      correctAnswer: 0,
      explanation: `This is anaphylaxis with airway, breathing and circulatory involvement. The first-line treatment is IM adrenaline 500 micrograms of 1 mg/mL into the anterolateral thigh, repeated after five minutes if needed, with oxygen and a fluid bolus. A 1 mg IV bolus is the cardiac arrest dose and can cause fatal arrhythmias in a patient with a pulse. Antihistamines and steroids are not first-line life-saving treatment. Salbutamol treats only the bronchospasm, and subcutaneous absorption is slower and less reliable.`,
    },
    {
      id: `q7`,
      question: `A 40-year-old man with 35% total body surface area flame burns sustained in an enclosed room has a hoarse voice, singed nasal hairs and carbonaceous sputum. He is talking and his SpO2 is 97% on 15 L/min oxygen. What is the most appropriate next step?`,
      options: [
        `Continue oxygen and reassess the airway in six hours`,
        `Perform a surgical tracheostomy on the ward`,
        `Call the anaesthetist urgently for early assessment and probable intubation`,
        `Give nebulised adrenaline and discharge to the general burns ward`,
        `Insert a nasopharyngeal airway and observe`,
      ],
      correctAnswer: 2,
      explanation: `Hoarseness, singed nasal hairs and carbonaceous sputum after a burn in an enclosed space indicate inhalation injury with a threatened airway. Oedema increases over hours, and intubation becomes progressively harder and more dangerous, so early senior anaesthetic assessment and intubation are indicated while the patient can still be intubated safely. Waiting six hours risks complete obstruction. A ward tracheostomy is not the first step. Nebulised adrenaline and a nasopharyngeal airway do not secure a threatened airway.`,
    },
    {
      id: `q8`,
      question: `Two hours after a total thyroidectomy, a 48-year-old woman becomes stridulous and distressed. Her neck is visibly swollen and tense beneath the dressing. You have called for anaesthetic and surgical help. What should you do while waiting?`,
      options: [
        `Give IV dexamethasone 8 mg and wait for the anaesthetist`,
        `Arrange an urgent CT scan of the neck`,
        `Attempt tracheal intubation yourself`,
        `Remove the dressing, cut the skin sutures and open the wound to evacuate the haematoma`,
        `Insert a large-bore needle into the swelling to aspirate blood`,
      ],
      correctAnswer: 3,
      explanation: `A tense neck haematoma after thyroid surgery compresses the airway and causes venous congestion and laryngeal oedema. The life-saving bedside action is to open the wound by cutting skin and subcutaneous sutures and evacuating the haematoma, while giving high-flow oxygen and awaiting help. Steroids act too slowly. CT delays treatment and moves an unstable airway away from help. Intubation by an inexperienced operator in a distorted airway is dangerous, and needle aspiration rarely decompresses clotted blood.`,
    },
    {
      id: `q9`,
      question: `A 35-year-old man is on the ward after insertion of a left subclavian central venous catheter. Twenty minutes later he is breathless, with SpO2 84% on oxygen, BP 76/40 mmHg, absent breath sounds and hyper-resonance on the left, and distended neck veins. What is the immediate management?`,
      options: [
        `Request an urgent portable chest X-ray`,
        `Perform needle or finger decompression of the left chest immediately, then insert a chest drain`,
        `Give a 1-litre fluid bolus and start noradrenaline`,
        `Remove the central venous catheter`,
        `Start therapeutic anticoagulation for presumed pulmonary embolism`,
      ],
      correctAnswer: 1,
      explanation: `The clinical picture is tension pneumothorax after subclavian cannulation: hypoxia, hypotension, absent breath sounds, hyper-resonance and distended neck veins. It is a clinical diagnosis and must be decompressed immediately, followed by a chest drain. Waiting for an X-ray can be fatal. Fluids and vasopressors do not relieve the obstruction to venous return. Removing the catheter does not treat the pneumothorax, and pulmonary embolism would not cause hyper-resonance and absent breath sounds.`,
    },
    {
      id: `q10`,
      question: `A 60-year-old man with type 2 diabetes on insulin is fasted for theatre. At 6 am he is found sweaty, confused and unable to swallow safely. Capillary glucose is 2.1 mmol/L. He has IV access. What is the most appropriate treatment?`,
      options: [
        `50 mL of 50% glucose IV as a rapid push`,
        `Glucagon 1 mg IM and recheck in an hour`,
        `Oral glucose gel between the cheek and gum`,
        `Hydrocortisone 100 mg IV`,
        `150–200 mL of 10% glucose IV over about 15 minutes, then recheck glucose`,
      ],
      correctAnswer: 4,
      explanation: `Hypoglycaemia with impaired consciousness and an unsafe swallow is treated with IV glucose. Current UK guidance favours 150–200 mL of 10% glucose over about 15 minutes, or 75–100 mL of 20%, with a recheck after 10–15 minutes. Fifty per cent glucose is hyperosmolar and damages veins, and is no longer preferred. Glucagon is the alternative when there is no IV access and is less effective in some patients. Oral gel risks aspiration when swallowing is unsafe, and hydrocortisone does not treat hypoglycaemia.`,
    },
    {
      id: `q11`,
      question: `A 29-year-old woman has been having a generalised tonic–clonic seizure for six minutes on the ward. Her airway is supported, she is on high-flow oxygen and her glucose is 5.8 mmol/L. IV access is in place. What is the most appropriate first drug?`,
      options: [
        `Phenytoin 20 mg/kg IV over 20 minutes`,
        `Diazepam 40 mg IV as a single bolus`,
        `Lorazepam 4 mg IV, repeated once after 5–10 minutes if seizures continue`,
        `Sodium valproate 40 mg/kg IV`,
        `Thiopental induction and intubation`,
      ],
      correctAnswer: 2,
      explanation: `A convulsive seizure lasting more than five minutes is treated as status epilepticus. First-line treatment is a benzodiazepine, and lorazepam 4 mg IV (0.1 mg/kg) repeated once is standard when IV access exists. Phenytoin and valproate are second-line agents used if seizures continue after benzodiazepines; valproate should also be avoided where possible in women of childbearing potential. Diazepam 40 mg is an excessive dose that risks respiratory arrest. Anaesthetic induction is reserved for refractory status.`,
    },
    {
      id: `q12`,
      question: `A 55-year-old man is receiving morphine by patient-controlled analgesia after a laparotomy. He is difficult to rouse, with a respiratory rate of 7 per minute, pinpoint pupils and SpO2 88% on air. He has a pulse. After stopping the PCA and giving oxygen with airway support, what is the best next step?`,
      options: [
        `Give naloxone IV in small increments, such as 100–200 micrograms, titrated to restore adequate breathing`,
        `Give naloxone 2 mg IV as a single bolus to ensure complete reversal`,
        `Give flumazenil 200 micrograms IV`,
        `Restart the PCA at a lower dose and observe hourly`,
        `Intubate and ventilate immediately without any reversal agent`,
      ],
      correctAnswer: 0,
      explanation: `This is opioid-induced respiratory depression. After supporting the airway and breathing, naloxone is titrated IV in small increments to restore adequate ventilation while preserving some analgesia, followed by close observation because naloxone is shorter acting than morphine. A large bolus may precipitate severe pain, agitation, hypertension and pulmonary oedema in a post-operative patient. Flumazenil reverses benzodiazepines, not opioids. Restarting the PCA is unsafe, and intubation is unnecessary when a reversible cause responds to naloxone.`,
    },
    {
      id: `q13`,
      question: `During excision of a large lipoma under local anaesthesia, after infiltration of a large volume of bupivacaine, a 45-year-old man reports a metallic taste and perioral tingling, then has a seizure followed by broad-complex bradycardia. Injection has stopped. Besides airway support and a benzodiazepine, which specific treatment should be given?`,
      options: [
        `Atropine 3 mg IV`,
        `Naloxone 400 micrograms IV`,
        `Sodium bicarbonate 8.4% 100 mL IV`,
        `20% lipid emulsion 1.5 mL/kg IV over one minute, followed by an infusion of 15 mL/kg/h`,
        `Amiodarone 300 mg IV over 20 minutes`,
      ],
      correctAnswer: 3,
      explanation: `Perioral tingling, metallic taste, seizures and cardiovascular instability after large-volume local anaesthetic infiltration indicate local anaesthetic systemic toxicity. The specific treatment is 20% lipid emulsion as a 1.5 mL/kg bolus followed by an infusion, with repeat boluses as needed. Atropine may be part of bradycardia management but does not treat the toxicity. Naloxone reverses opioids. Bicarbonate has a limited role in some poisonings but is not the antidote. Amiodarone is not first-line here and lidocaine must not be used as an antiarrhythmic.`,
    },
    {
      id: `q14`,
      question: `A 50-year-old man with acute kidney injury after crush injury to the leg has a potassium of 7.4 mmol/L. His ECG shows peaked T waves and a broad QRS complex. Which first treatment protects him most quickly against arrhythmia?`,
      options: [
        `Calcium resonium 15 g orally`,
        `Insulin 10 units with 25 g glucose IV`,
        `Furosemide 80 mg IV`,
        `Salbutamol 10 mg nebulised`,
        `10% calcium gluconate 30 mL IV over 5–10 minutes`,
      ],
      correctAnswer: 4,
      explanation: `With hyperkalaemia and ECG changes, IV calcium is given first because it stabilises the myocardial membrane within minutes, although it does not lower potassium. Insulin and glucose, and salbutamol, shift potassium into cells and follow immediately, with glucose monitoring for hypoglycaemia. Potassium binders and furosemide remove potassium too slowly to prevent an imminent arrhythmia, and furosemide is ineffective in oliguric acute kidney injury. Dialysis may ultimately be required.`,
    },
    {
      id: `q15`,
      question: `A 24-year-old man is brought in 90 minutes after a stab wound to the thigh. He has had a tourniquet applied. His pulse is 128 per minute, BP 96/60 mmHg, and he is anxious. Blood has been crossmatched and surgery is planned. Which additional drug is supported by randomised trial evidence to reduce death from bleeding in this setting?`,
      options: [
        `Recombinant factor VIIa`,
        `Tranexamic acid 1 g IV over 10 minutes, then 1 g over 8 hours`,
        `Vitamin K 10 mg IV`,
        `Desmopressin 0.3 micrograms/kg IV`,
        `Protamine sulfate 50 mg IV`,
      ],
      correctAnswer: 1,
      explanation: `The CRASH-2 trial showed that tranexamic acid, given as 1 g over 10 minutes then 1 g over 8 hours, reduces death from bleeding in trauma patients with significant haemorrhage when started within three hours of injury. Recombinant factor VIIa has not shown a mortality benefit in trauma. Vitamin K reverses warfarin, desmopressin is used in specific platelet disorders and von Willebrand disease, and protamine reverses heparin; none is indicated in this patient.`,
    },
    {
      id: `q16`,
      question: `You are the first doctor at a cardiac arrest on the ward. A nurse is doing compressions, a second nurse is ventilating with a bag-valve-mask, and a medical student is drawing up drugs. The defibrillator has just arrived. Which action best reflects effective interim leadership?`,
      options: [
        `Take over compressions yourself so that the nurse can document`,
        `Leave to telephone the registrar personally and return when the team arrives`,
        `Stand back, allocate the defibrillator and timekeeping to named people, verbalise the plan for the next rhythm check, and use closed-loop instructions`,
        `Attempt tracheal intubation immediately to secure the airway`,
        `Wait silently for the senior to arrive before making decisions`,
      ],
      correctAnswer: 2,
      explanation: `The first doctor is the interim leader. Effective leadership means standing back from hands-on tasks where possible to keep an overview, allocating tasks to named people, planning ahead and using closed-loop communication. Taking over compressions removes the person best placed to coordinate. Leaving the bedside to telephone abandons the team; someone else should be asked to call. Intubation by an inexperienced operator interrupts compressions, and passive waiting wastes the critical early minutes.`,
    },
    {
      id: `q17`,
      question: `A 68-year-old man on the surgical ward has a heart rate of 36 per minute, systolic BP 78 mmHg, cool peripheries and new confusion. The ECG shows complete heart block with broad QRS complexes. What is the most appropriate initial drug management while expert help is sought?`,
      options: [
        `Adenosine 6 mg rapid IV bolus`,
        `Metoprolol 5 mg IV`,
        `Amiodarone 300 mg IV over 20 minutes`,
        `Digoxin 500 micrograms IV`,
        `Atropine 500 micrograms IV, repeated to a maximum of 3 mg, while preparing for pacing`,
      ],
      correctAnswer: 4,
      explanation: `Bradycardia with adverse features (shock and confusion) needs treatment. Atropine 500 micrograms IV, repeated to 3 mg, is first-line, but complete heart block with broad complexes carries a high risk of asystole and often does not respond, so expert help for pacing is needed, with transcutaneous pacing or an adrenaline infusion as interim measures. Adenosine is for narrow-complex regular tachycardia. Metoprolol, amiodarone and digoxin would all slow the heart further and are contraindicated.`,
    },
    {
      id: `q18`,
      question: `A 34-year-old woman at 32 weeks' gestation collapses on the obstetric ward and is in cardiac arrest. CPR has been started with good-quality compressions. What modification is most important to improve the effectiveness of CPR?`,
      options: [
        `Manual left uterine displacement during compressions, with preparation for resuscitative hysterotomy if there is no ROSC within four minutes`,
        `Position the hands two inches higher on the sternum than in a non-pregnant adult`,
        `Withhold adrenaline because of its effect on uterine blood flow`,
        `Avoid defibrillation until the fetus has been delivered`,
        `Use a compression to ventilation ratio of 15:2`,
      ],
      correctAnswer: 0,
      explanation: `At 32 weeks the uterus compresses the inferior vena cava and aorta when the woman is supine, reducing venous return and making CPR ineffective. Manual left uterine displacement relieves this, and if ROSC is not achieved within four minutes, resuscitative hysterotomy should be performed to aid maternal resuscitation, ideally within five minutes. Hands stay on the lower half of the sternum; no guideline asks for a fixed two-inch shift. Adrenaline and defibrillation are given as for any adult, and the ratio remains 30:2.`,
    },
    {
      id: `q19`,
      question: `A 4-year-old child weighing 16 kg is in cardiac arrest on the paediatric surgical ward with asystole. Five rescue breaths have been given and CPR is in progress. Intraosseous access has been obtained. What is the correct dose of adrenaline?`,
      options: [
        `1 mg (10 mL of 1 in 10,000)`,
        `16 micrograms (0.16 mL of 1 in 10,000)`,
        `1.6 mg (16 mL of 1 in 10,000)`,
        `160 micrograms (1.6 mL of 1 in 10,000)`,
        `500 micrograms IM (0.5 mL of 1 in 1,000)`,
      ],
      correctAnswer: 3,
      explanation: `The paediatric adrenaline dose in cardiac arrest is 10 micrograms/kg IV or IO, which for 16 kg is 160 micrograms, or 1.6 mL of 1 in 10,000 solution (0.1 mL/kg), repeated every 3–5 minutes. One milligram is the adult dose and a tenfold overdose for this child. Sixteen micrograms is a tenfold underdose, and 1.6 mg confuses milligrams with micrograms. Intramuscular adrenaline is used for anaphylaxis, not cardiac arrest, where absorption is negligible.`,
    },
    {
      id: `q20`,
      question: `A 46-year-old woman is resuscitated after a cardiac arrest from VF on the ward and has ROSC after eight minutes. She remains comatose and has been intubated. Which post-resuscitation target is most appropriate?`,
      options: [
        `Maintain SpO2 at 100% with an FiO2 of 1.0 for at least 24 hours`,
        `Titrate oxygen to SpO2 94–98%, ventilate to normal PaCO2, maintain mean arterial pressure of at least 65 mmHg and prevent fever`,
        `Hyperventilate to a PaCO2 of 3.5 kPa to reduce intracranial pressure`,
        `Allow mean arterial pressure to settle at 50 mmHg to protect the myocardium`,
        `Formally decide prognosis and withdraw treatment if she has not woken within 12 hours`,
      ],
      correctAnswer: 1,
      explanation: `Post-resuscitation care aims for normoxaemia (SpO2 94–98%), normocapnia, a mean arterial pressure of at least 65 mmHg, prevention of fever for at least 72 hours, and treatment of the cause, with coronary angiography where appropriate. Hyperoxia may worsen reperfusion injury. Hyperventilation causes cerebral vasoconstriction and ischaemia. Hypotension worsens brain injury. Prognostication should be multimodal and generally not before 72 hours, so a decision at 12 hours is premature.`,
    },
    {
      id: `q21`,
      question: `A 70-year-old man with metastatic pancreatic cancer and a valid DNACPR decision develops fever, hypotension and a productive cough on the ward. He has capacity and wants treatment to make him comfortable and to continue if it may help. What is the most appropriate approach?`,
      options: [
        `Assess with ABCDE and give appropriate treatment such as oxygen, fluids and antibiotics, within his agreed ceiling of care`,
        `Withhold antibiotics and fluids because a DNACPR decision is in place`,
        `Cancel the DNACPR decision so that full treatment can be given`,
        `Transfer him immediately to intensive care for intubation`,
        `Wait for the consultant ward round in the morning before any treatment`,
      ],
      correctAnswer: 0,
      explanation: `A DNACPR decision applies only to cardiopulmonary resuscitation. It does not mean withholding other appropriate treatment such as oxygen, antibiotics, fluids and analgesia, especially when the patient with capacity wants them. Withholding treatment on the basis of DNACPR is a recognised error. The decision does not need to be cancelled to give ward-level treatment. Intensive care admission is not automatic and must fit his agreed ceiling of care. Delaying until morning risks preventable deterioration.`,
    },
    {
      id: `q22`,
      question: `A 28-year-old man with a gunshot wound to the abdomen arrives in the emergency department of a Nigerian hospital, hypotensive and bleeding. The relatives have not yet arrived, and the cashier insists on a deposit before blood or drugs can be released. What is the correct course of action?`,
      options: [
        `Wait for the relatives to pay before giving blood or drugs`,
        `Refer him to another hospital that may not require a deposit`,
        `Begin emergency resuscitation immediately using emergency stock, escalate to the consultant and management, and document the obstruction`,
        `Wait for a police report before starting treatment`,
        `Give crystalloid only, since it does not need payment, and await the relatives`,
      ],
      correctAnswer: 2,
      explanation: `The National Health Act 2014 forbids refusing emergency treatment for any reason, and the Compulsory Treatment and Care for Victims of Gunshots Act 2017 requires immediate treatment of gunshot victims with or without police clearance. Resuscitation must start immediately using available stock, with escalation to seniors and management and documentation of any delays. Transferring an unstable patient is dangerous. Waiting for payment or a police report is unlawful and unethical, and crystalloid alone does not treat haemorrhage.`,
    },
    {
      id: `q23`,
      question: `A patient in a ward has narrow-complex regular tachycardia at 190 per minute. He is alert, BP 124/78 mmHg, with no chest pain or breathlessness. A modified Valsalva manoeuvre has failed. What is the most appropriate next step?`,
      options: [
        `Synchronised DC cardioversion under sedation`,
        `Amiodarone 300 mg IV over 10 minutes`,
        `Unsynchronised defibrillation at 200 J`,
        `Verapamil 5 mg IV followed immediately by metoprolol 5 mg IV`,
        `Adenosine 6 mg rapid IV bolus into a large vein with a saline flush, with ECG recording`,
      ],
      correctAnswer: 4,
      explanation: `A stable narrow-complex regular tachycardia without adverse features is most likely a re-entry tachycardia. After vagal manoeuvres fail, adenosine 6 mg is given as a rapid bolus with a flush and ECG recording, followed by larger doses if needed according to local guidance. Cardioversion is reserved for patients with adverse features. Amiodarone is not first-line here. Unsynchronised shocks are for VF or pulseless VT. Combining IV verapamil with a beta-blocker risks profound hypotension and asystole.`,
    },
    {
      id: `q24`,
      question: `A post-operative patient on the surgical ward develops sepsis from an anastomotic leak, with a lactate of 4.5 mmol/L, hypotension and a rigid abdomen. Blood cultures have been taken. Which statement best describes management in the first hour?`,
      options: [
        `Delay antibiotics until a CT scan has confirmed the source`,
        `Give repeated fluid boluses until lactate normalises before calling the surgeon`,
        `Start vasopressors on the ward without giving any fluid`,
        `Give broad-spectrum IV antibiotics within the hour, fluid boluses with reassessment, oxygen and urine output monitoring, and urgent senior surgical review for source control`,
        `Give oral antibiotics and recheck the lactate in six hours`,
      ],
      correctAnswer: 3,
      explanation: `Sepsis management follows the Sepsis Six within one hour: oxygen, cultures, IV antibiotics, fluids, lactate and urine output. Fluid boluses are given with reassessment, and early senior surgical review is essential because a leak needs source control, which is often decisive. Delaying antibiotics for imaging increases mortality. Repeated fluid challenges should not delay calling the surgeon. Vasopressors usually follow initial fluid resuscitation, and oral antibiotics are inappropriate in septic shock.`,
    },
    {
      id: `q25`,
      question: `After an unsuccessful resuscitation on your ward, the team is upset, and you noticed during the arrest that the suction machine did not work and the oxygen cylinder was nearly empty. Which response is most appropriate?`,
      options: [
        `Say nothing, because reporting equipment failures will be seen as blaming the nurses`,
        `Take part in a hot debrief, check on team welfare, document the event accurately, and report the equipment failures through the incident reporting system`,
        `Write in the notes that the death was caused by nursing negligence`,
        `Postpone documentation until the morbidity meeting next month`,
        `Replace the cylinder quietly and avoid mentioning it to anyone`,
      ],
      correctAnswer: 1,
      explanation: `After a critical incident, a hot debrief supports the team and identifies immediate safety issues, accurate contemporaneous documentation is required, and equipment failures must be reported so that systems are fixed. Incident reporting focuses on systems, not blame. Staying silent or quietly replacing the cylinder leaves the latent hazard unaddressed for the next patient. Attributing blame in the clinical notes is inappropriate and unsupported, and delaying documentation makes the record unreliable.`,
    },
  ],
};

export default article;
