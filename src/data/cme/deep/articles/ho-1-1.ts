import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Roles, Responsibilities and Limits of the House Officer`,

  overview: `The house officer, or intern, holds the most paradoxical post in medicine. You hold a medical degree and a registration number, you sign prescriptions and fluid charts, you are the first doctor most nurses call at night and the first doctor many patients meet. Yet you are, by law and by design, a doctor in supervised training whose judgement is still being formed. Most of the harm that befalls surgical patients on a ward does not come from a dramatic operative misadventure. It comes from small things done late, done wrongly or not done at all: an observation chart that nobody acted on, a potassium result that was never chased, a wrong dose of enoxaparin, a consent form signed by someone who could not explain the operation, a handover that omitted the patient who was quietly bleeding. The house officer stands at the centre of almost every one of these processes.

This lecture sets out, in practical detail, what a house officer in a Nigerian teaching hospital is for, what you are expected to do, what you must not do alone, and how to tell the difference at three o'clock in the morning. It starts with the legal position of the intern under the Medical and Dental Council of Nigeria (MDCN) and the structure of the internship year. It then reviews what is known about medical error and the junior doctor, the core duties of the surgical house officer, a framework for scope of practice based on graded supervision, and the hard limits that protect both patient and doctor. The central sections deal with escalation: when to call, whom to call, how to call using SBAR, and what to do when the senior does not come. The deteriorating surgical patient, documentation, prescribing, consent and confidentiality, handover, death and difficult conversations, professionalism and wellbeing, and practice in a resource-limited hospital each have their own section.

The governing idea throughout is simple. Your job is not to know everything. Your job is to make sure that nothing important about your patients goes unseen, unrecorded or unescalated, and to do the things within your competence safely, promptly and well. A house officer who knows the limits of their competence and acts on that knowledge is safe. A house officer who does not is dangerous, however clever.`,

  learningObjectives: [
    `Describe the legal and professional status of the house officer in Nigeria, including provisional registration and the structure and purpose of the internship year`,
    `List the core clinical, administrative and communication duties of a surgical house officer and organise a working day around them`,
    `Classify common ward tasks and procedures by the level of supervision they require, using an entrustment framework, and decline tasks beyond current competence safely`,
    `Recognise the clinical triggers for escalation, including NEWS2 thresholds and surgical red flags, and escalate using a structured SBAR call and graded assertiveness`,
    `Apply the legal and ethical principles of consent, capacity, confidentiality and documentation to everyday ward situations, including children, emergencies and refusal of blood`,
    `Conduct a safe structured handover and contribute effectively to the multidisciplinary team`,
    `Manage the first steps after a death, a medical error or an unexpected outcome, including candour, certification and referral to the coroner or police`,
    `Identify the effects of fatigue, stress and burnout on performance and use practical strategies to protect patients and yourself, especially in a resource-limited hospital`,
  ],

  sections: [
    {
      title: `Who the House Officer Is: Definition and Legal Status`,
      content: `A house officer is a medical or dental graduate who has passed the final professional examinations and is undertaking the compulsory period of supervised clinical practice that precedes full registration. In Nigeria this year is regulated by the Medical and Dental Council of Nigeria under the Medical and Dental Practitioners Act. The graduate receives provisional registration, which permits practice only in an approved training post and only under supervision. Full registration, and with it the right to practise independently, follows certification that the internship has been completed satisfactorily.

The word "house" is historical: the intern once lived in the hospital and was always available. The modern meaning is the same in spirit. You are the doctor who is physically present on the ward, who knows the patients in detail, and who turns the plans of the team into actions.`,
      subsections: [
        {
          title: `The structure of the internship year`,
          content: `The Nigerian internship lasts twelve months and is divided into rotations through the major clinical disciplines, typically surgery, internal medicine, obstetrics and gynaecology, and paediatrics, each lasting about three months. Some institutions add community health or other postings according to MDCN approval of the training centre. Each posting ends with an assessment by the supervising consultant, and an unsatisfactory posting must usually be repeated before full registration is granted.

The purpose of the year is not to make you a surgeon or a physician. It is to turn a graduate who knows medicine into a doctor who can safely look after patients: who can clerk, examine, investigate, prescribe, communicate, document, recognise sickness and ask for help at the right moment.`,
        },
        {
          title: `Where you sit in the surgical team`,
          content: `The surgical team in a Nigerian teaching hospital is hierarchical, and you need to know what each grade can be asked for.

| Grade | Typical role | What you should go to them for |
| --- | --- | --- |
| Consultant | Legally and clinically responsible for every patient under their name | Major decisions, disagreement that cannot be resolved below, serious incidents |
| Senior registrar | Runs the unit day to day, operates independently on most cases | Operative decisions, consent for major surgery, night emergencies |
| Registrar | Operates under supervision, assesses emergencies | First call for sick patients, procedures you are not signed off for |
| House officer | Ward care, clerking, prescribing, documentation, first response | You are the first link in the chain |
| Nurses and allied staff | Observation, drug administration, wound care, therapy | Information about the patient over the last shift; they often notice change first |

Every patient on the ward has a named consultant. You act as part of that consultant's team, and everything you do is done on their behalf and under their responsibility, but this does not remove your own personal accountability for what you do.`,
        },
        {
          title: `Personal accountability`,
          content: `Provisional registration is still registration. You can be named in a complaint, investigated by the hospital, called before the Medical and Dental Practitioners Investigating Panel and Disciplinary Tribunal, and sued. The standard against which you will be judged is that of a reasonably competent doctor at your level of training, which is why the safest defence is not to have acted beyond your level in the first place. "I was told to do it" is not a defence if you knew, or should have known, that you were not competent to do it safely. Equally, "nobody told me" is not a defence when you failed to escalate something any reasonable house officer would have recognised.`,
        },
      ],
    },
    {
      title: `Why the Role Matters: Error, Harm and the Junior Doctor`,
      content: `Modern patient safety began with the recognition that hospitals harm patients often, and that most of that harm comes from systems rather than from wicked or incompetent individuals. The United States Institute of Medicine report To Err Is Human estimated that between 44,000 and 98,000 Americans died each year from preventable medical error. Later studies using different methods have produced both lower and higher figures, but no serious study has found the problem to be small. The World Health Organization regards unsafe care as one of the leading causes of death and disability worldwide and has noted that much of this burden falls on low- and middle-income countries, where the systems that catch errors (pharmacists, electronic prescribing, reliable laboratories, enough nurses) are thinner.

Robust national data on adverse events in Nigerian hospitals are limited, and you should be sceptical of any single figure quoted. What every Nigerian surgeon recognises is the pattern: patients who deteriorate on a ward overnight without review, prescriptions written illegibly or for the wrong patient, results that return and are never acted on, and patients who cannot afford a drug or test that was ordered and simply go without, unnoticed.`,
      subsections: [
        {
          title: `Where junior doctors contribute to error`,
          content: `Junior doctors are not more careless than seniors, but they work at the point where errors are made and discovered. The common categories are predictable.

| Category | Typical house officer example |
| --- | --- |
| Failure to recognise deterioration | Tachycardia and falling urine output after laparotomy attributed to pain |
| Failure to escalate | Abnormal observations noted but the registrar not called because "he was busy in theatre" |
| Prescribing error | Wrong dose, wrong frequency, missed allergy, drug omitted when fasting |
| Communication failure | Incomplete handover, unclear instructions to nurses, results not passed on |
| Procedural harm | Pneumothorax from an unsupervised central line, misplaced nasogastric tube |
| Documentation failure | No record of an assessment or a conversation, making care impossible to reconstruct |

These categories overlap. A missed deterioration is usually also a communication failure and a documentation failure.`,
        },
        {
          title: `Changeover, fatigue and the July effect`,
          content: `In many countries mortality and efficiency worsen slightly when new interns start, a pattern called the July effect in North America and the August effect in the United Kingdom. Systematic reviews show that the effect is inconsistent and generally modest, and that it is greatest where supervision is weakest. The lesson is not that new doctors are dangerous. It is that new doctors in a system that does not supervise them are dangerous, and that the first weeks of each posting deserve extra checking by you and by your seniors.

Fatigue is the other recurring factor. The death of Libby Zion in a New York hospital in 1984, attributed in part to overworked and unsupervised residents, led to the first regulation of resident duty hours in the United States. Long continuous duty impairs vigilance, reaction time and the ability to spot one's own mistakes in ways that resemble alcohol intoxication.`,
        },
        {
          title: `The surgical context`,
          content: `The Lancet Commission on Global Surgery estimated that about five billion people lack access to safe, affordable surgical and anaesthesia care when needed, with the greatest gap in sub-Saharan Africa and South Asia. Where surgical capacity is scarce, the ward care around each operation matters even more: an operation that is technically perfect is wasted if the patient then dies of an unrecognised anastomotic leak, a pulmonary embolus without prophylaxis or a missed hypoglycaemia. The house officer controls much of this perioperative care. Haynes and colleagues showed in a multinational study, which included hospitals in low-income settings, that introducing the WHO Surgical Safety Checklist was associated with substantial reductions in complications and death, which demonstrates that simple, reliable team processes save lives.`,
        },
      ],
    },
    {
      title: `Core Duties of the Surgical House Officer`,
      content: `Your duties fall into five groups: clinical assessment, ward management, perioperative preparation, communication and documentation. A good house officer is not the one who does the most procedures but the one whose patients are always known, always reviewed, always prepared and never lost.

| Duty | What it involves | Common failure |
| --- | --- | --- |
| Clerking | Full history, examination, problem list and initial plan for each admission | Copying the referral letter instead of examining |
| Ward rounds | Preparing for, attending and recording the round; generating the jobs list | Arriving late, not knowing results |
| Jobs | Investigations, prescriptions, referrals, procedures, chasing results | Jobs not prioritised; urgent tasks lost among routine ones |
| Perioperative care | Preoperative workup, theatre list preparation, postoperative review | Patient arrives in theatre without blood, consent or marking |
| Communication | Nurses, seniors, other teams, patients and relatives | Relatives informed by nobody, or inconsistently |
| Documentation | Notes, charts, request forms, discharge summaries | Unsigned, untimed or illegible entries |
| Discharge | Discharge summary, medications, follow-up, patient education | Patient sent home without clinic date or wound plan |`,
      subsections: [
        {
          title: `Clerking a surgical admission`,
          content: `The admission clerking is the foundation of the whole hospital stay. It must include the presenting complaint and its history, past medical and surgical history, previous anaesthetics and their complications, drug history with doses, allergies with the nature of the reaction, social history including who will look after the patient at home, a systems review, and a complete examination including the relevant surgical site. It ends with a problem list, a differential diagnosis, and an initial plan that you have discussed with a senior.

For an emergency admission you should also record the time you saw the patient, the observations at that time, the early warning score, and the time and name of the senior you discussed with. The clerking is often the only contemporaneous record of the patient's state on arrival, and it is the document most often examined when something goes wrong.`,
        },
        {
          title: `The ward round and the jobs list`,
          content: `Arrive before the round and see every patient, or at least read every chart, so that you can present each one in a few sentences: diagnosis, day of admission or day after operation, how they are now, observations, fluid balance, results and outstanding issues. During the round write the entry for each patient as decisions are made, then convert the decisions into a jobs list.

Prioritise jobs explicitly:

1. Anything that affects a sick patient now, such as a deteriorating patient, a critical result or a missing drug dose.
2. Anything with a deadline, such as preparing patients on tomorrow's list, blood cross-match or a radiology slot.
3. Discharges, because each discharge frees a bed for a patient waiting in the emergency room.
4. Routine tasks, such as repeat bloods, letters and updating records.

At the end of the day, go back through the list. A job that was not done must be handed over by name, not left for someone to discover.`,
        },
        {
          title: `Perioperative preparation`,
          content: `For each patient on the next operating list you are usually responsible for confirming that the workup is complete. This means checking fitness for anaesthesia with the relevant investigations for the patient's age and comorbidities, arranging cross-matched or grouped and saved blood according to the unit's blood ordering schedule, ensuring the consent has been taken by an appropriate person, ensuring site marking where laterality or level applies, writing fasting and medication instructions (for example, withholding metformin or anticoagulants according to local protocol), prescribing venous thromboembolism prophylaxis where indicated, and confirming that the patient and family understand when and where to go.

After the operation you review the operation note, the anaesthetic chart and the postoperative instructions, prescribe analgesia, fluids, antibiotics and thromboprophylaxis as instructed, and review the patient the same day. A postoperative patient you have not seen is a postoperative patient you do not know.`,
        },
      ],
    },
    {
      title: `Scope of Practice: Graded Supervision`,
      content: `Scope of practice describes what you may do and how closely you must be supervised while doing it. It is not fixed by your job title but by your demonstrated competence in each specific task. A house officer who has inserted twenty supervised urethral catheters and been signed off may catheterise independently. The same house officer has never inserted a chest drain and must not attempt one alone, however urgent the situation seems, unless no more competent person can possibly arrive in time and the alternative is death.

A useful framework comes from the concept of entrustable professional activities described by ten Cate, in which a supervisor decides how much supervision a trainee needs for a particular task.

| Level | Description | Example for a new house officer |
| --- | --- | --- |
| 1 | Observes only | Watches an incision and drainage of an abscess |
| 2 | Performs with the supervisor in the room | First chest drain, first suturing of a facial laceration |
| 3 | Performs with the supervisor available quickly | Male urethral catheterisation after sign-off, arterial blood gas |
| 4 | Performs unsupervised, supervisor reviews later | Venepuncture, cannulation, routine clerking |
| 5 | Supervises others | Usually beyond the internship year |

The level is specific to the task and the trainee, and it moves upwards only through observed, documented practice.`,
      subsections: [
        {
          title: `Typical procedures and their supervision`,
          content: `The table below is a guide. Your unit's policy and your own sign-off record take precedence.

| Procedure | Usual level once trained | Key safety step |
| --- | --- | --- |
| Venepuncture and blood culture | Independent | Correct patient labelling at the bedside |
| Peripheral cannulation | Independent | Date the cannula; review daily for phlebitis |
| Urethral catheterisation | Indirect supervision after sign-off, then independent | No force; stop and call if resistance in a male |
| Nasogastric tube | Independent after sign-off | Confirm position before any feed or drug |
| Arterial blood gas | Indirect supervision | Assess collateral circulation; apply pressure |
| Simple wound closure | Indirect supervision | Exclude tendon, nerve and vessel injury first |
| Incision and drainage of a small abscess | Direct, then indirect | Adequate analgesia; send pus for culture |
| Chest drain insertion | Direct supervision | Safe triangle, imaging where possible |
| Lumbar puncture | Direct supervision | Exclude raised intracranial pressure first |
| Central venous access | Direct supervision, ideally ultrasound guided | Check position and exclude pneumothorax |

Before any procedure ask yourself four questions: Is it indicated? Have I been trained and signed off? Is the supervision I need actually available now? Have I obtained valid consent and prepared for its complications?`,
        },
        {
          title: `Competence is not the same as confidence`,
          content: `New doctors often confuse the feeling of confidence with competence. Confidence can rise after a few successful attempts, while competence requires enough experience to recognise and handle the complication when it comes. The psychological literature on self-assessment shows that the least experienced tend to overestimate their ability. Treat your own sense of being "ready" with suspicion, and let a supervisor who has watched you decide when you move from one level to the next. Keep a simple logbook of procedures with dates, supervision level and complications. It protects you, guides your seniors, and helps you see your own progress.`,
        },
      ],
    },
    {
      title: `Limits of Practice: What You Must Not Do Alone`,
      content: `Some activities lie outside the house officer's scope regardless of how competent you feel, because they require knowledge, authority or accountability that belongs to a more senior doctor. These limits protect the patient, and they protect you.

| Activity | Why it is outside your scope | What to do instead |
| --- | --- | --- |
| Deciding to operate or not to operate | Requires surgical judgement and operative accountability | Assess, resuscitate, call the registrar |
| Consent for a major operation | Consent must be taken by someone able to perform the procedure or specifically trained to consent for it | Prepare the patient, inform the registrar, attend if you wish to learn |
| Discharging a patient without senior agreement | Discharge is a clinical decision of the team | Confirm on the round or by call, document who agreed |
| Changing a consultant's plan in a major way | You lack the overview and the authority | Raise your concern with the senior who made the plan |
| Do-not-attempt-resuscitation decisions | Must involve senior clinicians and, where possible, the patient and family | Escalate; document the discussion when the decision is made |
| Breaking very bad news alone | Needs experience and clinical information | Join a senior, learn, and support the family afterwards |
| Procedures you have not been signed off for | Risk of harm without the skill to manage complications | Arrange supervision or ask the competent doctor |
| Acting on verbal orders for high-risk drugs without confirmation | Risk of mishearing doses | Prescribe in writing, read back, document the source |`,
      subsections: [
        {
          title: `How to decline safely`,
          content: `You will sometimes be asked by a senior, a nurse or a relative to do something beyond your competence. Declining is a professional skill, not insubordination. A good refusal has three parts: a clear statement that you are not yet competent or authorised, a reason linked to the patient's safety, and an alternative that keeps the patient's care moving.

For example: "I have not yet been signed off for chest drains, and I don't want to risk a complication on Mr Okafor. I'll prepare everything, get the chest X-ray and set up the trolley, and can you come and supervise me or do it yourself?" This keeps the patient safe, keeps you learning, and leaves no ambiguity about who decided what. Document the conversation briefly if the request was unusual or the patient came to harm.`,
        },
        {
          title: `The emergency exception`,
          content: `There is one exception to the rule of not acting beyond your competence: when a patient will die or suffer serious harm in the minutes before anyone more competent can arrive, and the intervention is one you understand. Examples include needle decompression of a tension pneumothorax, direct pressure on a bleeding vessel, opening a surgical wound in the neck when a post-thyroidectomy haematoma is obstructing the airway, or bag-valve-mask ventilation during respiratory arrest. In such circumstances, act, call for help at the same time, and document what you did and why. The law and the profession judge emergency actions taken in good faith to save life very differently from elective procedures taken to save time.`,
        },
      ],
    },
    {
      title: `Supervision and Escalation`,
      content: `Escalation is the single most important safety behaviour of the house officer. It means passing information about a patient, or a decision about a patient, to someone with greater experience or authority, early enough for them to act. Failures to escalate are rarely due to ignorance of the abnormal finding. They are due to fear of disturbing a senior, fear of looking incompetent, uncertainty about whether the finding is "bad enough", or a belief that someone else has already called.

The professional norm is unambiguous: no senior has ever been reprimanded for being called about a patient who turned out to be well, while many juniors have been reprimanded, and some patients have died, because a call was not made. A good senior will never punish you for an appropriate call. If one does, the problem lies with that senior, not with your judgement.`,
      subsections: [
        {
          title: `When to call: the triggers`,
          content: `Call a senior when any of the following is present:

- An early warning score at or above the local trigger threshold
- A single severely abnormal vital sign, even if the aggregate score is low
- New confusion or a fall in the level of consciousness
- Suspected bleeding, sepsis, anastomotic leak, compartment syndrome, flap compromise or airway compromise
- A critical laboratory result, such as potassium above 6.5 mmol/L or haemoglobin that has fallen sharply
- A patient or relative who is seriously concerned, or a nurse who says "I am worried about this patient"
- Any situation in which you do not know what to do next

The last trigger is the most important. You do not need to have made a diagnosis before you call.`,
        },
        {
          title: `NEWS2 and its response thresholds`,
          content: `The National Early Warning Score 2, published by the Royal College of Physicians, aggregates respiratory rate, oxygen saturation, supplemental oxygen, systolic blood pressure, pulse, level of consciousness or new confusion, and temperature. Many Nigerian hospitals use NEWS2 or a local adaptation.

| Score | Clinical risk | Response |
| --- | --- | --- |
| 0 | Low | Routine monitoring, at least every twelve hours |
| 1–4 | Low | Nurse informs registered nurse in charge; monitoring at least four to six hourly |
| 3 in any single parameter | Low to medium | Urgent ward-based review by a doctor |
| 5–6 | Medium | Urgent review by a clinician competent in acute illness; at least hourly observations |
| 7 or more | High | Emergency assessment by a critical care competent team; continuous monitoring |

The score is a trigger to look, not a substitute for looking. A young, fit patient can compensate for considerable blood loss with a near normal score, and beta-blockers can blunt tachycardia. A score that is rising over several sets of observations deserves attention even if no single set crosses the threshold. NEWS2 is designed for adults; it is not validated for children or pregnant women, who need a paediatric or obstetric early warning chart.`,
        },
        {
          title: `How to call: SBAR`,
          content: `A structured call is quicker, more complete and more persuasive. SBAR stands for Situation, Background, Assessment and Recommendation. Some hospitals add Identify at the start (ISBAR).

- **Identify**: who you are, where you are, and which patient
- **Situation**: what is happening now, in one sentence
- **Background**: diagnosis, operation and day, relevant history
- **Assessment**: your examination findings, observations, results and what you think is going on
- **Recommendation**: what you want, stated clearly, such as "please come and see her now"

An example: "This is Dr Eze, house officer on the female surgical ward. I'm calling about Mrs Nwosu in bed twelve, who has become tachycardic at 128 with a blood pressure of 86 over 50, and she is on her first day after a total abdominal hysterectomy, transferred to us for a bowel injury repair. She looks pale and her drain has 600 mL of fresh blood. I think she is bleeding. I've given a litre of Hartmann's, sent a full blood count and cross-match. I need you to come and see her now."

End every call by confirming what will happen next and when, and document the time, the person called and the advice given.`,
        },
        {
          title: `When the senior does not come`,
          content: `Escalation is a chain, not a single link. If your registrar does not answer, does not come in a time appropriate to the urgency, or gives advice that you believe is unsafe, you must continue up the chain. A practical rule used in many units is: if two attempts to obtain help at one level fail, or your concern persists after the advice, go to the next level.

Use graded assertiveness. The CUS words are a useful ladder: "I am **concerned**", "I am **uncomfortable**", "this is a **safety** issue". The two-challenge rule means that if a concern you have voiced twice is not addressed, you are entitled and obliged to take it to someone else. Calling the consultant at night about a sick patient is never wrong when the registrar cannot be reached. Throughout, continue resuscitation and document each call with its time.`,
        },
      ],
    },
    {
      title: `The Deteriorating Surgical Patient: First Response`,
      content: `When you are called to a sick patient, your duties are to assess rapidly, start resuscitation, call for help early and keep a record. The ABCDE approach, taught in all life support courses, keeps you from fixing on one abnormality while missing another.

1. Airway: is the patient talking? Look for obstruction, stridor, vomitus, a neck haematoma after thyroid or neck surgery. Open and protect the airway; call anaesthesia early.
2. Breathing: count the respiratory rate, check saturation, look for unequal expansion and listen to the chest. Give oxygen titrated to target saturation.
3. Circulation: pulse, blood pressure, capillary refill, urine output, wound and drains. Insert two large-bore cannulas, send blood including cross-match, and give a fluid bolus if hypovolaemic.
4. Disability: level of consciousness, pupils, capillary blood glucose. Treat hypoglycaemia at once.
5. Exposure: examine the whole patient, including wounds, calves, pressure areas and the abdomen, while preserving dignity and warmth.

Reassess after each intervention. Call the registrar as soon as you recognise a sick patient, not after you have finished your assessment.`,
      subsections: [
        {
          title: `Surgical red flags you must not miss`,
          content: `| Problem | Clues | Immediate house officer action |
| --- | --- | --- |
| Postoperative haemorrhage | Tachycardia, hypotension, pallor, distended abdomen, rising drain output | Two cannulas, cross-match, fluid, call registrar now |
| Anastomotic leak | Days three to seven after bowel surgery, fever, tachycardia, ileus, peritonism | Bloods, cultures, fluids, keep nil by mouth, urgent senior review |
| Sepsis | New fever or hypothermia, tachycardia, tachypnoea, confusion, hypotension | Cultures, lactate if available, antibiotics within the hour, fluids |
| Compartment syndrome | Pain out of proportion, pain on passive stretch, after fracture, burns or reperfusion | Release dressings and casts, elevate to heart level, call senior immediately |
| Free flap or graft compromise | Colour change, altered capillary refill, swelling, temperature change | Check position, dressings and pressure; call the plastic surgery team immediately |
| Neck haematoma after neck surgery | Swelling, stridor, distress | Call for help, open the skin and muscle sutures if obstructing the airway |
| Pulmonary embolus | Sudden breathlessness, tachycardia, pleuritic pain, hypoxia | Oxygen, ECG, call senior; anticoagulation is a senior decision |
| Urinary retention | Suprapubic discomfort, no urine output, palpable bladder | Bladder scan or examination, catheterise if trained |

Oliguria after surgery is the most commonly misread sign. Low urine output in the first hours after a major operation is usually due to hypovolaemia, and catheter blockage must be excluded first, but furosemide given to "get the urine going" in a hypovolaemic patient is a classic and dangerous mistake.`,
        },
        {
          title: `Common emergency treatments in the first minutes`,
          content: `Some treatments are within your competence from the first day because delay kills, and they are well standardised.

| Situation | First treatment |
| --- | --- |
| Hypoglycaemia in a conscious adult who can swallow | 15–20 g of quick-acting carbohydrate by mouth, recheck glucose in 15 minutes |
| Hypoglycaemia in an adult who cannot swallow | Intravenous glucose, for example 150–200 mL of 10% glucose over about 15 minutes, per local protocol |
| Anaphylaxis in an adult | Adrenaline 0.5 mg (0.5 mL of 1 mg/mL, that is 1 in 1,000) intramuscularly into the anterolateral thigh, repeated after 5 minutes if needed |
| Hypovolaemia | Crystalloid bolus, typically 500 mL in adults, then reassess |
| Hyperkalaemia with ECG changes | Intravenous calcium to protect the heart (for example 10% calcium gluconate, 10–30 mL slowly), then 10 units of soluble insulin with 25 g of glucose intravenously, while calling a senior and monitoring glucose |

Guidelines differ in detail between countries and between editions, so learn your hospital's protocol, but never delay these first treatments while waiting for a senior.`,
        },
      ],
    },
    {
      title: `Documentation, Records and Safe Prescribing`,
      content: `The medical record is a clinical tool, a communication tool and a legal document. Its first purpose is to allow the next doctor or nurse to continue care safely without having to speak to you. Its second is to provide evidence of what was done and why. Courts, panels and hospital investigations treat a contemporaneous, clear record as strong evidence and treat its absence as evidence that the care was not given. Hence the maxim, crude but useful: if it is not written, it was not done.

Every entry must carry the date and the time, your name in capitals, your designation, and your signature. Write legibly. Record what you were told, what you found, what you think and what you plan. Record who you discussed the patient with and what they advised.`,
      subsections: [
        {
          title: `What a good ward entry contains`,
          content: `A structured format makes entries quicker and more complete. Many units use a variant of SOAP (Subjective, Objective, Assessment and Plan).

| Element | Content |
| --- | --- |
| Heading | Date, time, type of entry (ward round, on-call review, procedure), who led the round |
| Subjective | Symptoms, pain, nausea, bowels, mobility, the patient's concerns |
| Objective | Observations and trend, early warning score, fluid balance, examination, drains, wound, results |
| Assessment | Diagnosis or problem list and how each problem is progressing |
| Plan | Numbered, specific actions with who will do them and when |
| Signature block | Name in capitals, grade, signature, contact number |

For a procedure, record indication, consent, supervision, technique, findings, complications and the plan for checking the result, such as a chest X-ray after a chest drain.`,
        },
        {
          title: `Corrections, late entries and things never to write`,
          content: `Never obliterate, overwrite or remove an entry. Correct an error by striking through it with a single line so that it remains legible, then write the correction with the date, time and your signature. If you write an entry later than the events it describes, label it clearly as a retrospective entry with the time of writing and the time of the events. Altering records after an adverse event is a serious professional offence and has ended careers that the original error would not have.

Do not write personal comments about colleagues, speculation about blame, or remarks about patients that you would not wish them to read. Patients increasingly have access to their records. Avoid abbreviations that are ambiguous, especially for drug units, and do not use "U" for units or "µg" when "micrograms" can be written in full.`,
        },
        {
          title: `Request forms, results and the loop`,
          content: `Every investigation you request creates an obligation to see the result and act on it. A large share of ward errors are not wrong decisions but unclosed loops: a request sent and never followed up, a result returned and never read, a critical value telephoned to the ward and written on a scrap of paper. Keep a results list for your patients, check it at fixed times every day, sign each result you have seen, and record the action taken. If a result arrives after your shift, hand it over by name with the action that it needs.`,
        },
        {
          title: `Prescribing: the written order`,
          content: `The prescription chart is the part of the record most likely to harm a patient directly. The house officer writes most of the prescriptions on a surgical ward. Prescribing errors are among the most frequent errors in hospital practice at every grade, and the house officer is the first line of defence. A prescription must be legible, written in generic names, and specify drug, dose with units, route, frequency, start date and, where relevant, duration or stop date and indication. Every prescription chart must record the patient's allergy status, including "no known drug allergies" when that is true, before any drug is prescribed.`,
        },
        {
          title: `High-risk drugs on the surgical ward`,
          content: `A small number of drugs cause most serious harm. Double-check these every time.

| Drug or group | Main risk | Safeguard |
| --- | --- | --- |
| Insulin | Hypoglycaemia; tenfold errors from "U" written for units | Write "units" in full; check glucose plan; continue basal insulin when fasting per protocol |
| Potassium chloride | Fatal arrhythmia if given too fast or concentrated | Use premixed bags where possible; never give as a bolus; on a general ward usually no faster than 10 mmol per hour |
| Anticoagulants (heparins, warfarin) | Bleeding, especially around surgery and neuraxial anaesthesia | Weight and renal function based dosing; timing around surgery agreed with seniors |
| Opioids | Respiratory depression, especially in the elderly and in renal impairment | Start low; prescribe naloxone and antiemetic alongside |
| Aminoglycosides | Nephrotoxicity and ototoxicity | Dose by weight and renal function; check levels where available |
| Paracetamol in low body weight | Hepatotoxicity | Reduce the dose in adults under 50 kg and in malnutrition |
| Methotrexate and other once weekly drugs | Fatal toxicity if prescribed daily | Specify the day of the week; confirm the regimen |

Know your hospital's antibiotic policy. Surgical prophylaxis is usually a single dose given within an hour before incision, and continuing "prophylactic" antibiotics for days without an indication drives resistance without benefit.`,
        },
        {
          title: `Verbal orders, controlled drugs and reconciliation`,
          content: `Verbal orders should be exceptional, limited to emergencies, read back in full, and written up as soon as possible. Controlled drugs such as morphine and pethidine are subject to legal requirements for prescription and record keeping, and you should follow your hospital's controlled drug procedures exactly.

Medication reconciliation means comparing the drugs the patient was taking before admission with the drugs prescribed in hospital, and making a deliberate decision about each one: continue, withhold with a reason and restart date, or stop. Antihypertensives, antidiabetic drugs, anticoagulants, antiepileptics, steroids and herbal or traditional preparations are the classes most often missed. Ask specifically about herbal remedies, because many Nigerian patients use them and some affect bleeding, glucose or liver function.`,
        },
        {
          title: `Blood transfusion: the house officer's part`,
          content: `On a surgical ward the house officer usually takes the sample for grouping and cross-match, prescribes the transfusion and is called when a reaction occurs. Most serious transfusion harm comes from wrong-patient errors, not from the blood itself, so the safeguards are about identity.

- Take and label the cross-match sample at the bedside, from one patient at a time, checking identity against the wristband or by asking the patient to state their name
- Prescribe the component, the volume or number of units, the rate and the indication; record that the patient was told why blood is needed and agreed to it
- Before each unit is started, two staff check the patient's identity, the unit number, the blood group and the expiry date at the bedside
- Record temperature, pulse, blood pressure and respiratory rate before the unit starts, about 15 minutes after it starts and at the end

If a patient develops fever, rigors, breathlessness, hypotension, loin pain or urticaria during a transfusion, stop the transfusion at once, keep the line open with saline, recheck the identity of patient and unit, assess with ABCDE, treat anaphylaxis if present, call a senior and inform the blood bank, returning the bag and giving sets for investigation. A severe reaction in the first minutes is a wrong-blood (ABO-incompatible) transfusion until proven otherwise.`,
        },
      ],
    },
    {
      title: `Consent, Capacity and Confidentiality`,
      content: `Consent is the legal and ethical expression of the patient's right to decide what happens to their body. Treatment without valid consent, outside an emergency, may amount to battery and is a breach of professional duty. For consent to be valid, three conditions must be met: the patient must have capacity, must be adequately informed, and must give consent voluntarily, without coercion from staff or family.

The required level of information has moved from what a responsible body of doctors would disclose, the Bolam standard, towards what a reasonable patient in this patient's position would want to know, the standard set by the UK Supreme Court in 2015 in Montgomery v Lanarkshire Health Board. Nigerian courts often draw on English common law, and the MDCN Code of Medical Ethics emphasises informed consent. In practice: explain the nature of the procedure, its purpose, its material risks including rare but serious ones, the alternatives including doing nothing, and the likely outcome, in language the patient understands, and check understanding.`,
      subsections: [
        {
          title: `Who should take consent`,
          content: `Consent should be taken by a doctor who can perform the procedure, or one who has been specifically trained to obtain consent for it and who understands its risks and alternatives. For a house officer this means that you may obtain consent for procedures you yourself perform, such as cannulation, catheterisation or a blood transfusion, but not for operations such as appendicectomy, laparotomy, skin grafting or flap surgery. Signing a form on behalf of the surgeon because "the patient has already agreed" does not create valid consent and leaves you exposed.

A signature on a form is evidence that a conversation took place, not the consent itself. The conversation is the consent. Record the key risks discussed, the questions the patient asked, and any interpreter used.`,
        },
        {
          title: `Capacity, children and special situations`,
          content: `An adult is presumed to have capacity unless shown otherwise. To have capacity for a decision a patient must be able to understand the relevant information, retain it, weigh it in reaching a decision, and communicate that decision. Capacity is decision specific and can fluctuate, for example in delirium.

| Situation | Approach |
| --- | --- |
| Child under 18 years | Consent from a parent or legal guardian, involving the child as far as maturity allows; the Child's Rights Act defines a child as a person under 18 |
| Adult without capacity in an emergency | Give necessary treatment in the patient's best interests; record the reasons; involve family |
| Unconscious trauma patient | Treat what is needed to preserve life and prevent serious deterioration |
| Pregnant woman | Her consent alone is required for her own treatment; involve the obstetric team early |
| Refusal of blood by a Jehovah's Witness | A competent adult's refusal must be respected; seniors must be involved at once |
| Patient who refuses advice | Explain consequences, check capacity, document, involve seniors and offer alternatives |

The Supreme Court of Nigeria, in Medical and Dental Practitioners Disciplinary Tribunal v Okonkwo, upheld the right of a competent adult to refuse blood transfusion on religious grounds. Treatment of children of parents who refuse life-saving treatment raises different questions, and such cases must be escalated to consultants and, where necessary, the hospital's legal advisers.`,
        },
        {
          title: `Confidentiality and privacy`,
          content: `Information about a patient belongs to the patient. Disclose it only with consent, to those directly involved in care on a need-to-know basis, or when law or a serious public interest requires it. The National Health Act of 2014 and the Nigeria Data Protection Act of 2023 both protect personal health information.

Common breaches by junior doctors include discussing patients in lifts and corridors, leaving notes open on the nurses' station, sharing clinical photographs on WhatsApp groups without consent or de-identification, and telling relatives or employers more than the patient has agreed to. Before photographing a patient, obtain consent, use a hospital-approved system where available, avoid identifying features unless they are clinically necessary, and do not keep images on your personal phone longer than needed. Never post patient images or stories on social media; even "anonymised" cases are often recognised by patients and families, and educational or publication use needs specific written consent and institutional approval.`,
        },
      ],
    },
    {
      title: `Handover and Teamwork`,
      content: `Every handover is a moment of risk. Information that exists in your head and not on paper disappears when you go home. Studies of handover have repeatedly linked unstructured handover to missed deterioration, duplicated tests and errors. Starmer and colleagues showed in a multicentre study of paediatric residents that introducing the I-PASS handover bundle was associated with a significant reduction in medical errors and preventable adverse events, without lengthening handover.

A good handover is structured, takes place face to face where possible, uses a written list, happens in a protected time and place, and allows the receiving doctor to ask questions.`,
      subsections: [
        {
          title: `The I-PASS structure`,
          content: `| Element | Meaning | Example |
| --- | --- | --- |
| I | Illness severity: stable, watcher or unstable | "Bed 8 is a watcher" |
| P | Patient summary: diagnosis, operation, current state | "Day two after Hartmann's procedure for a sigmoid volvulus, stable observations" |
| A | Action list: what needs doing, by when | "Check the 10 pm potassium; replace if under 3.5" |
| S | Situation awareness and contingency: what might go wrong and what to do | "If urine output falls below 30 mL per hour for two hours, examine and call the registrar" |
| S | Synthesis by receiver: the receiving doctor summarises back | "So the potassium and urine output on bed 8 are mine to watch" |

Hand over the sickest patients first, and hand over patients who are not sick but who have pending tasks. Do not hand over routine work that could have been done during the day.`,
        },
        {
          title: `Working with nurses and the wider team`,
          content: `Nurses spend far more time with patients than you do. They notice when a patient "doesn't look right" before the observations change, and experienced ward nurses know more practical surgery than any new house officer. Treat their concerns as clinical data. When a nurse calls you about a patient, go and see the patient, or give a clear plan and a time when you will come.

Pharmacists, physiotherapists, dietitians, laboratory scientists, radiographers and porters are all part of the safety system. Learn their names. Respectful, prompt communication with them prevents more errors than any protocol. Clear, closed-loop instructions, in which the receiver repeats back what they will do, are as important on the ward as in theatre.`,
        },
        {
          title: `Speaking up within a hierarchy`,
          content: `Surgical teams in West Africa, as in many places, carry a strong respect for seniority. That respect is valuable, but it becomes dangerous when it prevents a junior from saying "I think something is wrong". In theatre the WHO Surgical Safety Checklist deliberately gives every team member a moment to speak, including at the sign-in and time-out. On the ward you must create that moment yourself. Use facts, state your concern, and suggest an action. Raising a safety concern respectfully is a professional duty, and a good senior will thank you even when you are wrong.`,
        },
      ],
    },
    {
      title: `Death, Bad News and Difficult Conversations`,
      content: `House officers are often the first doctor called when a patient dies, and frequently the first to speak with a frightened family. These are among the most emotionally demanding tasks of the year, and they carry legal duties.

Confirmation of death requires a careful examination: absence of a central pulse and of heart sounds on auscultation, absence of breath sounds and respiratory effort, pupils fixed and unresponsive to light, absent corneal reflexes, and no motor response to a painful stimulus. These findings must be observed continuously over a defined period; many protocols, following the UK Academy of Medical Royal Colleges, require at least five minutes of observation, so follow your hospital's protocol. Record the time of confirmation, the findings, the presence or absence of a pacemaker or implanted device, and who was informed.`,
      subsections: [
        {
          title: `Certification and deaths that must be reported`,
          content: `A medical certificate of cause of death should be completed only by a doctor who attended the patient and is able to state the cause of death to the best of their knowledge and belief. Write the sequence from the immediate cause back to the underlying disease, avoid modes of dying such as "cardiac arrest" as the cause, and avoid abbreviations.

Some deaths must be reported to the police and coroner rather than certified by the team. These typically include deaths from violence, trauma, suspected poisoning, deaths in custody, deaths where the cause is unknown, deaths that may be related to medical treatment or an operation, and sudden unexpected deaths. Coroner laws vary between Nigerian states, so learn your state's requirements and, when in doubt, discuss with your consultant before issuing any certificate.`,
        },
        {
          title: `Breaking bad news: the SPIKES framework`,
          content: `The SPIKES protocol, described by Baile and colleagues, offers a structure for difficult conversations.

1. Setting: a private room, sit down, phones silenced, the right people present.
2. Perception: find out what the patient or family already understand.
3. Invitation: ask how much they want to know.
4. Knowledge: give the information in plain language, in small amounts, warning that bad news is coming.
5. Emotions: acknowledge and respond to emotion with empathy; allow silence.
6. Strategy and summary: agree what happens next and when you will speak again.

As a house officer you should not deliver major diagnoses such as cancer or a decision to withdraw treatment without a senior. You can and should keep families updated on day-to-day progress, answer their questions honestly within your knowledge, and say "I don't know, but I will find out" when that is true. Be mindful of cultural expectations about who in a Nigerian family should receive news first, but remember that the competent adult patient's own right to information and to confidentiality comes first.`,
        },
        {
          title: `When you have made a mistake`,
          content: `Every doctor makes errors. What matters is what you do next. Make the patient safe first, tell your senior immediately, and record the facts in the notes without speculation or blame. Patients are entitled to an honest explanation and an apology when something has gone wrong in their care. This duty of candour is recognised in professional codes internationally, and an apology is not an admission of legal liability. Report the incident through your hospital's reporting system so that the system can learn. Concealment turns a forgivable error into a disciplinary matter. Afterwards, seek support: the "second victim" effect of serious errors on doctors is real.`,
        },
      ],
    },
    {
      title: `Professionalism, Fatigue and Wellbeing`,
      content: `Professionalism is not a set of good manners. It is the set of behaviours that allow patients and colleagues to trust you: reliability, honesty, respect, accountability, confidentiality and continuous learning. The MDCN Code of Medical Ethics sets out the standards expected of Nigerian doctors, and breaches can lead to sanctions ranging from admonition to suspension or removal from the register.

The behaviours that most commonly bring house officers to disciplinary attention are not clinical. They are absence from duty without arrangement, leaving a call without handover, dishonesty in records or logbooks, disrespect to patients or staff, sexual misconduct and misuse of drugs or alcohol.`,
      subsections: [
        {
          title: `Fatigue and its effects`,
          content: `Long continuous duty periods and accumulated sleep debt degrade attention, memory, decision making and mood. Tired doctors miss abnormal results, make more prescribing errors, and are more likely to be injured, for example through needlestick injuries or road traffic collisions when driving home after a night on call.

Practical countermeasures include:

- Brief strategic naps when the workload allows, even 20 minutes, during long calls
- Regular food and water; hypoglycaemia and dehydration worsen fatigue
- Checklists for high-risk tasks such as prescribing insulin, potassium and anticoagulants at night
- Asking a colleague to check a calculation when you notice you are struggling
- Not driving when severely sleep deprived; rest first or use other transport

Recognise your own warning signs: rereading the same line, irritability, microsleeps, forgetting a task you started. When you notice them, slow down and double check.`,
        },
        {
          title: `Sharps injuries and occupational safety`,
          content: `House officers do more venepuncture, cannulation and suturing than anyone else on the ward, often at night and when tired, so they carry the highest risk of needlestick injury. In settings where HIV, hepatitis B and hepatitis C are common, this is a real occupational hazard.

Prevention comes first: confirm that you have completed hepatitis B vaccination and know your antibody response, never resheath needles, dispose of sharps yourself into a sharps container at the point of use, and wear gloves for every procedure involving blood.

If you sustain an injury:

1. Encourage the wound to bleed gently, wash it with soap and running water, and do not scrub or suck it; rinse splashes to the eyes or mouth with plenty of water.
2. Report immediately to your senior and to the designated occupational health or post-exposure prophylaxis service; do not wait until the end of the shift.
3. Have the source patient's risk assessed and, with their consent, tested, and have your own baseline blood taken.
4. If HIV post-exposure prophylaxis is advised, start it as soon as possible, ideally within hours; it is not usually offered after 72 hours.

Record the incident through the hospital system. Exposure is not a personal failing, but hiding it denies you protection that works only when started early.`,
        },
        {
          title: `Burnout, mental health and support`,
          content: `Burnout, characterised by emotional exhaustion, depersonalisation and a reduced sense of accomplishment, is common among junior doctors worldwide and has been reported in studies of Nigerian doctors in training. It is associated with more errors, poorer communication and leaving the profession. Contributing factors in Nigeria include heavy workloads, staff shortages, delayed salaries, insecurity and the emotional burden of patients who cannot afford care.

Protecting yourself is part of protecting patients. Keep connections with family, friends and faith communities; take leave; talk to trusted seniors; and seek professional help early if you experience persistent low mood, anxiety, sleep disturbance or thoughts of self-harm. Self-prescribing, especially of sedatives or opioids, is unsafe and unprofessional. If a colleague appears to be struggling, a quiet private conversation can matter a great deal.`,
        },
        {
          title: `Bullying and raising concerns`,
          content: `Humiliation and bullying in teaching are not "part of training", and they harm patient safety by making juniors afraid to speak up. If you experience or witness behaviour that undermines safety or dignity, keep a factual record, seek advice from a trusted consultant, the head of department, the chief medical director's office or your house officer representatives, and use the hospital's formal channels if needed. Similarly, if you have concerns about unsafe practice by any colleague, you have a professional duty to raise them through appropriate routes rather than ignore them or spread them informally.`,
        },
      ],
    },
    {
      title: `Practice in a Resource-Limited Setting`,
      content: `Many of the safety principles in this lecture were developed in well-resourced systems. In a Nigerian teaching or general hospital you will often work with fewer nurses per patient, intermittent electricity and water, laboratories that cannot process urgent samples at night, limited imaging out of hours, and a population that pays for most care out of pocket. These conditions do not lower the standard of care you owe your patient. They change how you meet it.`,
      subsections: [
        {
          title: `Emergency care and the law in Nigeria`,
          content: `The National Health Act of 2014 (section 20) provides that no health care provider, health worker or health establishment shall refuse a person emergency medical treatment for any reason. The Compulsory Treatment and Care for Victims of Gunshots Act of 2017 requires that a person with a gunshot wound be received and treated immediately, without first demanding a police report or payment, while the hospital notifies the police within a set time. As a house officer you may be the first doctor to see such a patient in the emergency room. Start resuscitation; financial and police processes must not delay life-saving care. Know who in your hospital handles emergency funding and police notification so that you can pass the issue on without delaying treatment.`,
        },
        {
          title: `When the patient cannot afford what you order`,
          content: `A prescription or request that the family cannot pay for is an order that will not be carried out. Ask openly and kindly whether the family can obtain what you are requesting. Prioritise: discuss with your senior which investigations will change management and which can wait. Check daily that ordered drugs have actually been bought and given; the drug chart may show a prescription that was never administered because the family had no money. Involve the hospital social welfare unit early, and make sure the team knows when cost is driving a patient's care. Never document a drug as given or a test as done when it was not.`,
        },
        {
          title: `Working around gaps safely`,
          content: `Some practical habits help:

- Use clinical examination and bedside tests well: capillary glucose, urine dipstick, packed cell volume, bedside clotting time and careful serial examination remain powerful
- Keep manual observation charts and fluid balance charts accurate when monitors fail or electricity goes off
- Plan blood products early, because donor recruitment by the family can take days
- Learn which laboratory tests your hospital can run at night and which must wait for morning, and time your requests accordingly
- Build relationships with the laboratory, blood bank and pharmacy staff, whose cooperation is often what makes urgent care possible

Improvisation is part of surgery in low-resource settings, but it has limits. Improvising a dressing is acceptable; improvising a procedure you have never been trained to perform is not. When the right resource is not available, the correct action is often to escalate and, where necessary, to arrange transfer to a centre that has it.`,
        },
        {
          title: `Special groups on the surgical ward`,
          content: `Certain patients need particular vigilance.

| Group | Particular risks | House officer emphasis |
| --- | --- | --- |
| Children | Rapid decompensation, dosing by weight, hypoglycaemia, fluid overload | Weigh every child; double-check doses; involve paediatrics early |
| Elderly | Delirium, atypical presentation of sepsis or peritonitis, falls, polypharmacy | Screen for confusion; review drugs; mobilise early; involve family |
| Pregnant women | Physiological tachycardia and haemodilution mask bleeding; aortocaval compression; fetal wellbeing | Left lateral tilt; early obstetric input; check drugs for pregnancy safety |
| Patients with diabetes | Perioperative hypoglycaemia and hyperglycaemia, wound infection | Clear glucose plan written before fasting |
| Patients with sickle cell disease | Crisis provoked by dehydration, hypothermia, hypoxia and pain | Keep warm, hydrated and oxygenated; plan transfusion with haematology |
| Patients with HIV or other chronic infections | Drug interactions, opportunistic infection, confidentiality | Continue antiretrovirals; protect status confidentiality |

In each group, the principle is the same: anticipate the predictable problem, write a plan for it, and lower your threshold for calling for senior help.`,
        },
      ],
    },
    {
      title: `Putting It Together: A Safe Day and a Safe Night`,
      content: `The house officer's working day can be organised so that safety becomes habit rather than heroics.

1. Before the round: review every patient's observations, fluid balance, drug chart and new results; identify anyone who is unwell and see them first.
2. During the round: present concisely, write decisions as they are made, ask about anything you do not understand, and confirm who is responsible for each action.
3. After the round: build a prioritised jobs list; do the urgent jobs first; book investigations and theatre preparation early.
4. During the afternoon: chase and act on results; review postoperative patients; update families; prepare tomorrow's list.
5. Before leaving: review sick patients again; complete documentation; hand over in a structured way with clear contingencies.

At night, the priorities shift. Respond to calls in order of clinical urgency, not order of arrival; see any patient about whom a nurse is worried; and when you are called with a problem by phone, decide whether the safe answer requires you to see the patient. It usually does. Escalate early and keep a written log of calls, assessments and advice so that the morning team receives an accurate picture.`,
      subsections: [
        {
          title: `A worked example`,
          content: `At 1 a.m. you are called to a 62-year-old man on the second day after a right hemicolectomy. The nurse reports that he is "restless". His respiratory rate is 26, saturation 93% on air, pulse 118, blood pressure 102 over 64, temperature 38.4 °C, and he is newly confused. His NEWS2 is well above the emergency threshold.

You attend at once. Airway is patent. You start oxygen and count the respiratory rate yourself. Circulation shows cool peripheries and only 60 mL of urine in four hours. Capillary glucose is normal. The abdomen is distended and tender. You insert a second cannula, send a full blood count, electrolytes, urea, creatinine, blood cultures and a lactate if available, start a fluid bolus, and call the registrar with an SBAR message: "I am worried he has sepsis, possibly an early anastomotic leak. Please come now." Following the sepsis protocol and your registrar's advice, you give the first antibiotic dose promptly after cultures. You catheterise to monitor output, document every step with times, and inform the family that he is unwell and that the surgical team is reviewing him.

You did not decide whether he needs a return to theatre. That was not your decision. But because you recognised, resuscitated, escalated and documented, the person whose decision it was could make it quickly.`,
        },
        {
          title: `The house officer's safety checklist`,
          content: `A short personal checklist, carried on a card or in your phone, helps on difficult days.

- Do I know every one of my patients and who is the sickest?
- Has every abnormal observation and result been seen and acted on?
- Has every drug been prescribed correctly, reconciled and actually given?
- Does every patient on tomorrow's list have workup, blood, consent and marking where needed?
- Have I escalated every concern, and documented every call?
- Has every family who needed an update received one?
- Is every outstanding job handed over to a named person?
- Am I fit to keep working safely, and if not, who have I told?

If the answer to any question is no, that is your next job.`,
        },
      ],
    },
  ],

  keyPoints: [
    `The house officer is a provisionally registered doctor in supervised training; you are personally accountable for what you do, and judged against a reasonably competent doctor at your level`,
    `Your central role is to know every patient, recognise deterioration early, act within your competence and escalate promptly`,
    `Scope of practice depends on demonstrated competence in each specific task, not on job title; let supervisors decide when you move from direct to indirect supervision`,
    `Operative decisions, consent for major surgery, unsupervised discharge, resuscitation decisions and procedures you are not signed off for lie outside your scope`,
    `Escalate on objective triggers such as NEWS2 thresholds, single severely abnormal parameters, surgical red flags, critical results, nurse concern or your own uncertainty`,
    `Use SBAR to call, graded assertiveness when concerns are not heard, and go up the chain if help does not arrive`,
    `Consent requires capacity, adequate information on material risks and alternatives, and voluntariness; it should be taken by someone able to perform the procedure`,
    `Documentation must be timed, dated, signed, legible and contemporaneous; never alter records after the event`,
    `High-risk drugs such as insulin, potassium, anticoagulants and opioids cause most serious prescribing harm and must be double-checked`,
    `Structured face-to-face handover using a tool such as I-PASS reduces errors; hand over named tasks and contingencies, not just a list of names`,
    `When something goes wrong, make the patient safe, tell your senior, document facts, be honest with the patient and report the incident`,
    `Nigerian law requires emergency treatment without refusal, including for gunshot victims, regardless of payment or police report`,
  ],

  examTips: [
    `In "what should the house officer do next" questions, the correct answer usually involves assessing the patient and escalating to the immediate senior, not making a definitive surgical decision or doing nothing`,
    `Know the four elements of capacity (understand, retain, weigh, communicate) and the three elements of valid consent (capacity, information, voluntariness)`,
    `Learn the NEWS2 response bands: 5–6 urgent review, 7 or more emergency response, and a score of 3 in any single parameter triggers an urgent ward-based review`,
    `Remember Montgomery for the reasonable patient standard of disclosure, and Okonkwo for the Nigerian right of a competent adult to refuse blood`,
    `Distinguish direct supervision (supervisor in the room) from indirect supervision (supervisor quickly available) and know which common procedures fall into each`,
    `For questions about errors, the expected answer is candour, senior notification, factual documentation and incident reporting, never concealment or altering notes`,
  ],

  clinicalPearls: [
    `A patient who "doesn't look right" to an experienced nurse is sick until proven otherwise; go and see them`,
    `Postoperative oliguria is hypovolaemia or a blocked catheter until proven otherwise; furosemide is almost never the first answer`,
    `A normal blood pressure does not exclude significant bleeding in a young patient; tachycardia, narrowing pulse pressure and falling urine output come first`,
    `When you phone a senior, always say clearly what you want them to do, such as "please come and see the patient now"`,
    `Check that prescribed drugs were actually bought and given; in out-of-pocket systems the chart can show treatment the patient never received`,
    `Write the time on every entry and every call; the timeline is what reconstructs events later`,
    `New confusion in an elderly postoperative patient is a symptom of sepsis, hypoxia, hypoglycaemia, retention or drugs until shown otherwise, not "just old age"`,
  ],

  commonMistakes: [
    `Delaying escalation to "complete the assessment" or because the senior is in theatre, instead of calling early and continuing resuscitation`,
    `Signing or taking consent for operations the house officer cannot perform`,
    `Giving telephone advice about a sick patient without going to see them`,
    `Requesting investigations and failing to follow up the results`,
    `Prescribing insulin, potassium or anticoagulants without checking dose, units, renal function and timing around surgery`,
    `Handing over a list of names without the pending tasks, the sickest patients and the contingency plans`,
    `Altering or adding to notes after an adverse event without labelling the entry as retrospective`,
    `Sharing identifiable patient photographs on social media or messaging groups without consent`,
  ],

  references: [
    `Medical and Dental Council of Nigeria. Code of Medical Ethics in Nigeria (Rules of Professional Conduct for Medical and Dental Practitioners). Abuja: MDCN; 2008 edition.`,
    `Medical and Dental Practitioners Act, Cap M8, Laws of the Federation of Nigeria 2004.`,
    `Federal Republic of Nigeria. National Health Act, 2014.`,
    `Federal Republic of Nigeria. Compulsory Treatment and Care for Victims of Gunshots Act, 2017.`,
    `Federal Republic of Nigeria. Nigeria Data Protection Act, 2023.`,
    `World Health Organization. Patient Safety Curriculum Guide: Multi-professional Edition. Geneva: WHO; 2011.`,
    `Kohn LT, Corrigan JM, Donaldson MS, editors. To Err Is Human: Building a Safer Health System. Washington, DC: National Academy Press, Institute of Medicine; 2000.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med. 2009;360(5):491–499.`,
    `Starmer AJ, Spector ND, Srivastava R, et al. Changes in medical errors after implementation of a handoff program. N Engl J Med. 2014;371(19):1803–1812.`,
    `Royal College of Physicians. National Early Warning Score (NEWS) 2: Standardising the assessment of acute-illness severity in the NHS. London: RCP; 2017.`,
    `ten Cate O. Entrustability of professional activities and competency-based training. Med Educ. 2005;39(12):1176–1177.`,
    `Baile WF, Buckman R, Lenzi R, et al. SPIKES: a six-step protocol for delivering bad news. Oncologist. 2000;5(4):302–311.`,
    `Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386:569–624.`,
    `Montgomery v Lanarkshire Health Board [2015] UKSC 11.`,
    `Medical and Dental Practitioners Disciplinary Tribunal v Okonkwo (2001) 7 NWLR (Pt 711) 206, Supreme Court of Nigeria.`,
    `General Medical Council. Good Medical Practice. London: GMC; 2024.`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A newly graduated doctor begins internship at a Nigerian teaching hospital. Which statement best describes her legal status during the internship year?`,
      options: [
        `She is fully registered but restricted to hospital practice by her contract`,
        `She is a medical student until full registration and is not personally accountable`,
        `She holds provisional registration permitting practice only in an approved post under supervision`,
        `She may practise independently in emergencies and in private clinics at weekends`,
        `She is accountable only to her consultant, who carries all legal liability for her acts`,
      ],
      correctAnswer: 2,
      explanation: `Interns in Nigeria hold provisional registration with the MDCN, which permits practice only in an approved training post under supervision. Full registration follows satisfactory completion of internship. She is not a student and remains personally accountable for her own actions; the consultant's overall responsibility does not transfer all liability. Independent private or locum practice is not permitted on provisional registration, which is a common cause of disciplinary action against interns.`,
    },
    {
      id: `q2`,
      question: `At 10 p.m. the registrar, scrubbed in theatre, asks you by phone to consent a 24-year-old man on the ward for an emergency appendicectomy so the list is not delayed. You have watched two appendicectomies. What is the most appropriate response?`,
      options: [
        `Explain that you cannot consent for an operation you cannot perform, prepare the patient fully, and ask the registrar or another competent surgeon to take consent`,
        `Take consent yourself, since you have watched the operation twice and know the main risks`,
        `Ask the patient to sign the form now and let the registrar explain the risks in theatre`,
        `Ask the staff nurse to witness the patient's signature so that the consent is valid`,
        `Ask a relative to sign the consent form because the operation is an emergency`,
      ],
      correctAnswer: 0,
      explanation: `Consent should be taken by someone able to perform the procedure or specifically trained to consent for it. Watching two operations does not provide the knowledge to explain material risks and alternatives. A signature obtained first with explanation later is not informed consent, and a nurse witness does not make an inadequate discussion valid. A competent adult consents for himself; relatives cannot consent on his behalf. Declining while preparing the patient keeps care moving safely.`,
    },
    {
      id: `q3`,
      question: `A house officer has inserted several urethral catheters under direct supervision and has now been signed off by his registrar, who is in the hospital and reachable by phone. Which level of entrustment best describes his position for male catheterisation?`,
      options: [
        `Observation only`,
        `Performing with the supervisor physically in the room`,
        `Supervising other trainees performing the procedure`,
        `Performing without any supervisor available in the hospital`,
        `Performing with the supervisor quickly available if needed`,
      ],
      correctAnswer: 4,
      explanation: `After sign-off, a procedure moves from direct supervision, where the supervisor is in the room, to indirect supervision, where the supervisor is quickly available. This matches the third level of the entrustment framework. Observation only applies before any hands-on practice. Supervising others requires much greater experience, and practising with no supervisor available in the hospital is not appropriate for a new intern, particularly for a procedure such as male catheterisation, which can cause urethral injury.`,
    },
    {
      id: `q4`,
      question: `A 45-year-old woman is on the first day after a mastectomy. Her observations: respiratory rate 18, saturation 97% on air, pulse 96, systolic blood pressure 112, alert, temperature 37.4 °C, but respiratory rate rises to 25 on the next set. The nurse asks whether she needs a doctor's review. Which feature of NEWS2 is most relevant to your decision?`,
      options: [
        `NEWS2 only triggers review when the aggregate score reaches 7`,
        `A score of 3 in a single parameter triggers urgent ward-based review regardless of the total`,
        `Respiratory rate is excluded from NEWS2 in surgical patients`,
        `Review is needed only if the temperature exceeds 38.5 °C`,
        `NEWS2 is designed for medical patients and should not be used after surgery`,
      ],
      correctAnswer: 1,
      explanation: `In NEWS2 a respiratory rate of 25 or more scores 3, and a score of 3 in any single parameter triggers an urgent ward-based review even if the aggregate is low. A total of 7 triggers an emergency response, but review is required well before that. Respiratory rate is one of the most sensitive early markers of deterioration and is included for all adults. NEWS2 is validated for adult inpatients generally, including surgical patients, and there is no temperature threshold of 38.5 °C for review.`,
    },
    {
      id: `q5`,
      question: `You are called to a 58-year-old man six hours after a laparotomy. Pulse is 124, blood pressure 92/60, and his drain contains 500 mL of fresh blood. You have inserted a second cannula and started fluids. Which telephone message to the registrar best follows SBAR?`,
      options: [
        `"Can you come to Ward 4 when you have a moment? One of the laparotomy patients is not quite right."`,
        `"Mr Obi is bleeding; I need you to take him back to theatre immediately."`,
        `"Mr Obi's pulse is 124; what dose of tranexamic acid should I give?"`,
        `"I'm the house officer on Ward 4 about Mr Obi, six hours after laparotomy; he is tachycardic at 124, BP 92/60, with 500 mL fresh blood in his drain; I think he is bleeding; I've started fluids and sent cross-match; please come now."`,
        `"Mr Obi had a laparotomy this morning for a perforated duodenal ulcer, his past history includes hypertension, and his drugs are amlodipine and omeprazole."`,
      ],
      correctAnswer: 3,
      explanation: `SBAR delivers Situation, Background, Assessment and Recommendation in a short, complete message. The correct option identifies the caller and patient, states the abnormal findings, gives an assessment of bleeding, reports what has been done and makes a clear request. The vague request lacks urgency and data. Demanding theatre oversteps a house officer's decision-making role. The drug question omits the assessment, and the history-only message gives background without the situation or a request.`,
    },
    {
      id: `q6`,
      question: `At 2 a.m. you have twice phoned your registrar about a hypotensive postoperative patient who is not responding to fluids. He said "give another bag" and has not come. Your concern persists. What should you do next?`,
      options: [
        `Continue resuscitation and call the consultant on call, documenting the times of all calls`,
        `Wait for the morning ward round, as the registrar has already given advice`,
        `Arrange a return to theatre yourself and inform the anaesthetist`,
        `Call the registrar a third time and stop the fluids until he arrives`,
        `Ask the nurse to call the registrar so that the responsibility is shared`,
      ],
      correctAnswer: 0,
      explanation: `Escalation is a chain. When two attempts to obtain help at one level fail and the concern persists, go to the next level, here the consultant, while continuing resuscitation and documenting the time of each call. Waiting for the morning risks death. Arranging a return to theatre is a senior surgical decision. Stopping fluids in a hypotensive patient is harmful, and asking a nurse to call simply delays the escalation that is your own duty.`,
    },
    {
      id: `q7`,
      question: `A 30-year-old man is brought to the emergency room with a gunshot wound to the thigh and active bleeding. His companions have no money and no police report. The records clerk says that treatment cannot begin until a police report is produced. What is the correct action?`,
      options: [
        `Wait for the police report but apply a pressure dressing meanwhile`,
        `Refer him to the nearest police hospital as required by law`,
        `Begin resuscitation and treatment immediately; payment and police notification must not delay care`,
        `Treat him only after the family has paid a deposit for blood and drugs`,
        `Discharge him with a referral letter because the hospital is not a designated trauma centre`,
      ],
      correctAnswer: 2,
      explanation: `The Compulsory Treatment and Care for Victims of Gunshots Act of 2017 requires immediate treatment of gunshot victims without a police report or prior payment, with the hospital notifying the police. The National Health Act also forbids refusal of emergency treatment. A pressure dressing alone while waiting delays definitive care. Referral, deposits and discharge all breach the duty to provide emergency treatment and could cost the patient his life.`,
    },
    {
      id: `q8`,
      question: `A 35-year-old Jehovah's Witness with full capacity is bleeding after a myomectomy, with haemoglobin of 6 g/dL. She clearly refuses blood transfusion after a full explanation, and her husband demands that she be transfused. What is the correct approach?`,
      options: [
        `Transfuse because haemoglobin of 6 g/dL is life threatening`,
        `Transfuse because the husband's consent overrides hers in an emergency`,
        `Transfuse only after she becomes unconscious, as consent is then implied`,
        `Discharge her because she has refused treatment`,
        `Respect her refusal, document it, involve seniors immediately and use all acceptable blood-sparing measures`,
      ],
      correctAnswer: 4,
      explanation: `A competent adult may refuse any treatment, including life-saving transfusion, and the Supreme Court of Nigeria upheld this right in MDPDT v Okonkwo. Her husband cannot override her decision. Transfusing after loss of consciousness would disregard a clear, informed prior refusal. Discharging her abandons care. The right course is to document her decision, involve consultants, and use every acceptable alternative such as haemostasis, volume replacement and haematinics.`,
    },
    {
      id: `q9`,
      question: `Which set of elements must all be present for a patient to have capacity to make a specific treatment decision?`,
      options: [
        `Age over 18, literacy and the presence of a relative`,
        `Ability to understand, retain and weigh the relevant information, and to communicate a decision`,
        `Orientation in time, place and person, and a normal Glasgow Coma Scale`,
        `Agreement with the medical recommendation after explanation`,
        `A psychiatrist's assessment and a signed consent form`,
      ],
      correctAnswer: 1,
      explanation: `Capacity is decision specific and requires the ability to understand, retain and weigh the relevant information and to communicate a decision. Age, literacy and the presence of relatives do not determine capacity. Orientation and a normal Glasgow Coma Scale are not sufficient, as an oriented patient may be unable to weigh information. Disagreeing with medical advice does not indicate incapacity, and a psychiatrist is needed only in complex cases.`,
    },
    {
      id: `q10`,
      question: `A 70-year-old man had a total hip replacement yesterday. At midnight the nurse reports he has passed 40 mL of urine in the last three hours. Pulse is 108 and blood pressure 104/66; what is the most appropriate first step?`,
      options: [
        `Give intravenous furosemide 40 mg to increase urine output`,
        `Reassure the nurse that low urine output is normal after surgery`,
        `Reduce the intravenous fluid rate to prevent fluid overload`,
        `Assess the patient, check the catheter for blockage, look for bleeding and give a fluid bolus if hypovolaemic`,
        `Order an urgent renal ultrasound scan`,
      ],
      correctAnswer: 3,
      explanation: `Postoperative oliguria with tachycardia most often reflects hypovolaemia or a blocked catheter. The first step is bedside assessment, flushing or checking the catheter, examining for bleeding and giving a fluid bolus if he is hypovolaemic, then reassessing. Furosemide in a hypovolaemic patient worsens renal perfusion. Oliguria with tachycardia is not normal, and reducing fluids would deepen hypovolaemia. Imaging is premature before correcting the obvious prerenal causes.`,
    },
    {
      id: `q11`,
      question: `During your handover at 8 p.m., which item is most important to include for a patient on the second day after an anterior resection with a borderline potassium level?`,
      options: [
        `A list of the patient's previous admissions`,
        `The pending repeat potassium result, the action to take if it is low, and when to call the registrar`,
        `The patient's occupation and next of kin`,
        `The name of the consultant who will operate on him next month`,
        `The date of the patient's original referral letter`,
      ],
      correctAnswer: 1,
      explanation: `A safe handover, as structured in I-PASS, includes the action list and contingency plans: what is pending, what to do with the result and when to escalate. The pending potassium with a clear plan is exactly the kind of task that is lost when handover is unstructured. Previous admissions, occupation, future operations and referral dates may be relevant elsewhere but do not help the night doctor keep the patient safe tonight.`,
    },
    {
      id: `q12`,
      question: `You realise that you prescribed 10 times the intended dose of morphine for a patient two hours ago. The nurse gave one dose and the patient is drowsy with a respiratory rate of nine. After making the patient safe with naloxone and oxygen, what should you do?`,
      options: [
        `Correct the prescription chart quietly and say nothing, as the patient recovered`,
        `Rewrite the original prescription with the correct dose so that the notes are accurate`,
        `Tell the patient that the drowsiness was an expected side effect`,
        `Ask the nurse to record that the dose was a nursing error`,
        `Inform your senior, document the facts, explain and apologise to the patient, and report the incident`,
      ],
      correctAnswer: 4,
      explanation: `After making the patient safe, the duty of candour requires an honest explanation and apology to the patient, senior notification, factual documentation and an incident report so the system can learn. Concealing the error, rewriting the original prescription or misleading the patient turns an error into dishonesty, a serious professional offence. Blaming the nurse is both untrue and unprofessional. An apology is not an admission of legal liability.`,
    },
    {
      id: `q13`,
      question: `A nurse calls at 3 a.m. saying that an 80-year-old woman two days after hemiarthroplasty for a hip fracture has become confused and agitated. She asks for a prescription of haloperidol. What is the most appropriate response?`,
      options: [
        `Go and assess the patient for causes of delirium such as hypoxia, sepsis, hypoglycaemia, urinary retention, pain and drugs before deciding on treatment`,
        `Prescribe haloperidol by phone and review her on the morning round`,
        `Prescribe diazepam because it is safer than haloperidol in the elderly`,
        `Ask the nurse to restrain her to prevent a fall`,
        `Advise the nurse that confusion is expected in the elderly after surgery`,
      ],
      correctAnswer: 0,
      explanation: `New confusion in an elderly postoperative patient is delirium until proven otherwise, and delirium has treatable causes including hypoxia, sepsis, hypoglycaemia, retention, pain and drugs. She must be assessed in person. Sedation by phone may mask a serious cause and cause falls. Benzodiazepines often worsen delirium in the elderly. Physical restraint increases harm and agitation, and accepting confusion as normal ageing misses treatable illness.`,
    },
    {
      id: `q14`,
      question: `A medical certificate of cause of death is requested for a 40-year-old man who died on the ward 12 hours after admission with injuries from a road traffic collision. What should the house officer do?`,
      options: [
        `Complete the certificate, giving the cause as cardiac arrest`,
        `Complete the certificate, giving the cause as multiple injuries`,
        `Ask the family to obtain a certificate from their own general practitioner`,
        `Discuss with the consultant, as deaths from trauma should be reported to the police and coroner rather than certified by the team`,
        `Delay any action until the next working day`,
      ],
      correctAnswer: 3,
      explanation: `Deaths from violence or trauma, including road traffic collisions, are typically reportable to the police and coroner, and the team should not simply issue a certificate. Coroner laws vary by state, so discuss with the consultant. Cardiac arrest is a mode of dying, not a cause. Writing multiple injuries without referral bypasses the legal process. A general practitioner who did not attend cannot certify, and unnecessary delay distresses the family.`,
    },
    {
      id: `q15`,
      question: `A 55-year-old diabetic woman is fasting for surgery tomorrow. She normally takes metformin, insulin glargine at night and amlodipine. Which action best reflects safe medication reconciliation?`,
      options: [
        `Omit all her usual medications from the time she starts fasting`,
        `Continue all her usual medications unchanged, including metformin on the morning of surgery`,
        `Make a deliberate, documented decision for each drug according to the perioperative diabetes protocol and senior advice, with a glucose monitoring plan`,
        `Leave her medications for the anaesthetist to decide in theatre`,
        `Stop insulin and rely on a sliding scale only if glucose exceeds 20 mmol/L`,
      ],
      correctAnswer: 2,
      explanation: `Medication reconciliation means a deliberate, documented decision about each drug: continue, withhold with a reason and restart plan, or stop, guided by local perioperative protocols and seniors, together with a glucose monitoring plan. Omitting all drugs risks hyperglycaemia and uncontrolled blood pressure. Continuing everything unchanged risks hypoglycaemia, because many protocols reduce the basal insulin dose before fasting. Leaving decisions to theatre is too late, and stopping basal insulin entirely risks ketosis.`,
    },
    {
      id: `q16`,
      question: `You notice a mistake in yesterday's ward round entry, in which you recorded the drain output as 50 mL instead of 500 mL. What is the correct way to correct it?`,
      options: [
        `Use correction fluid to cover the wrong figure and write the correct one`,
        `Tear out the page and rewrite the whole entry neatly`,
        `Ignore it because the nurse's chart has the correct figure`,
        `Strike through the error with a single line so it remains legible, write the correction with today's date and time, and sign`,
        `Write over the figure so that 50 becomes 500`,
      ],
      correctAnswer: 3,
      explanation: `Corrections must leave the original legible, with a single strike-through and a dated, timed, signed correction, so the record shows what was changed and when. Correction fluid, removing pages and overwriting obscure the original and look like falsification, a serious offence even when innocent. Ignoring the error leaves a misleading record that could mislead other clinicians about bleeding and influence later decisions.`,
    },
    {
      id: `q17`,
      question: `A 26-year-old woman, 28 weeks pregnant, is admitted under surgery with right-sided abdominal pain. On the ward her pulse is 110 and blood pressure 100/62; how should these findings be interpreted?`,
      options: [
        `They may reflect significant pathology such as haemorrhage or sepsis because pregnancy physiology can mask early signs; assess fully and involve seniors and obstetrics early`,
        `They are normal for pregnancy and need no further action`,
        `They indicate dehydration only, and oral fluids are sufficient`,
        `They require immediate delivery of the baby`,
        `They mean she should lie supine to improve venous return`,
      ],
      correctAnswer: 0,
      explanation: `Pregnancy raises heart rate and lowers blood pressure modestly, but a pulse of 110 with a systolic of 100 can signal haemorrhage or sepsis that the physiological reserve of pregnancy masks until late. She needs full assessment, left lateral tilt and early senior and obstetric input. Dismissing the findings, assuming simple dehydration, or deciding on delivery are unsafe, and supine positioning causes aortocaval compression, worsening hypotension.`,
    },
    {
      id: `q18`,
      question: `Which of the following behaviours by a house officer is most likely to lead to disciplinary action by the hospital and the MDCN?`,
      options: [
        `Calling the consultant at night about a sick patient when the registrar is unavailable`,
        `Declining to insert a chest drain unsupervised before being signed off`,
        `Leaving the hospital during a call without handing over or arranging cover`,
        `Asking the registrar to repeat an instruction to be sure it was understood`,
        `Reporting a near-miss medication error through the incident system`,
      ],
      correctAnswer: 2,
      explanation: `Abandoning duty without handover or cover is a serious breach of professional responsibility that endangers patients and is a common reason for disciplinary action. Calling the consultant when the registrar is unavailable, declining a procedure outside one's competence, checking instructions and reporting incidents are all examples of safe, professional behaviour that the profession expects and should encourage, not punish.`,
    },
    {
      id: `q19`,
      question: `A senior registrar asks you to share photographs of a patient's facial burns on the unit WhatsApp group so the team can see them before the morning round. What is the most appropriate approach?`,
      options: [
        `Post the photographs with the patient's name so the team can identify the case`,
        `Post the photographs on your public social media to raise awareness of burns`,
        `Refuse to take any photographs because clinical photography is never permitted`,
        `Ask the relatives' permission and post the images with the patient's hospital number`,
        `Obtain the patient's consent, use the hospital's approved system where available, share only with the treating team, and delete images from personal devices once used`,
      ],
      correctAnswer: 4,
      explanation: `Clinical photographs are part of the medical record and need consent, secure handling and sharing only with the treating team, with deletion from personal devices afterward. Facial burns are highly identifiable, so extra care is essential. Posting names or hospital numbers breaches confidentiality and data protection law. Public social media is never appropriate. A blanket refusal is wrong because photography is valuable clinically, and relatives cannot consent for a competent adult.`,
    },
    {
      id: `q20`,
      question: `Four hours after free flap reconstruction of the lower leg, the nurse reports that the flap has become dusky and swollen with brisk capillary refill. What is the most appropriate immediate action by the house officer?`,
      options: [
        `Prescribe additional analgesia and review the flap in the morning`,
        `Check for external compression from dressings or positioning, relieve it, and call the plastic surgery registrar immediately`,
        `Apply a tight compression bandage to reduce swelling`,
        `Elevate the leg as high as possible and apply ice packs`,
        `Start an intravenous heparin infusion at a therapeutic dose`,
      ],
      correctAnswer: 1,
      explanation: `A dusky, swollen flap with brisk capillary refill suggests venous congestion, a surgical emergency in which salvage depends on rapid return to theatre. The house officer should relieve any compression from dressings, sutures or position and call the plastic surgery team at once. Waiting until morning loses the flap. Tight bandages worsen congestion and ice causes vasospasm; modest elevation is reasonable but is no substitute for urgent senior review. Therapeutic heparin is a senior decision.`,
    },
    {
      id: `q21`,
      question: `A family cannot afford the intravenous antibiotics prescribed for their son with an infected leg wound. The drug chart shows the antibiotic prescribed three days ago. What should the house officer do first?`,
      options: [
        `Assume the antibiotic has been given because it is on the chart`,
        `Discharge the patient because he cannot pay for treatment`,
        `Prescribe a more expensive antibiotic in case the first has failed`,
        `Document that the antibiotic was given to avoid embarrassment to the family`,
        `Confirm whether doses were actually given, inform the senior and social welfare unit, and agree a prioritised affordable plan`,
      ],
      correctAnswer: 4,
      explanation: `In out-of-pocket systems a prescription may never be filled, so the house officer must check whether doses were actually given, inform seniors, involve the social welfare unit and agree an affordable, prioritised plan. Assuming the drug was given risks missing treatment failure that is really non-treatment. Discharge for inability to pay is unethical. Escalating to a costlier antibiotic is irrational, and documenting a dose not given is falsification.`,
    },
    {
      id: `q22`,
      question: `Which statement best reflects the reasonable patient standard of disclosure established in Montgomery v Lanarkshire Health Board?`,
      options: [
        `Doctors need only disclose risks that a responsible body of medical opinion would disclose`,
        `Doctors must disclose material risks that a reasonable person in the patient's position would consider significant, and any risk this patient would attach significance to`,
        `Doctors must disclose every possible risk regardless of frequency`,
        `Doctors may withhold risks that would make the patient decline surgery`,
        `Doctors need only disclose risks that occur in more than 1 in 100 cases`,
      ],
      correctAnswer: 1,
      explanation: `Montgomery replaced the Bolam doctor-centred standard for disclosure with a patient-centred one: material risks are those a reasonable person in the patient's position would consider significant, or that the doctor knows this patient would. The responsible-body test is the older Bolam approach. Listing every possible risk is impractical and unhelpful. Withholding risks to secure agreement destroys valid consent, and no fixed percentage threshold defines materiality.`,
    },
    {
      id: `q23`,
      question: `It is your first week as a house officer. A ward nurse asks you to insert a central venous catheter in a patient with poor peripheral access because "the last intern always did them". You have never inserted one. What should you do?`,
      options: [
        `Attempt the procedure using a video you have watched, because peripheral access has failed`,
        `Refuse and leave the patient without access until the morning round`,
        `Ask the nurse to attempt it, since she has watched many insertions`,
        `Explain that you are not trained, try alternatives within your competence, and ask a competent senior to insert or supervise the line`,
        `Insert the line in the femoral vein, as that site is safe for beginners`,
      ],
      correctAnswer: 3,
      explanation: `Central venous access carries risks such as pneumothorax, arterial puncture and haemorrhage and requires direct supervision until competence is shown. The right response is to decline clearly, try alternatives within competence, such as another peripheral attempt, and arrange a competent senior. Attempting from a video, delegating to an untrained nurse or choosing the femoral site do not remove the risk. Simply refusing without an alternative abandons the patient's need for access.`,
    },
    {
      id: `q24`,
      question: `A 4-year-old boy weighing 16 kg is admitted after a scald burn. The registrar asks you to prescribe paracetamol. Which approach to prescribing is safest?`,
      options: [
        `Prescribe the standard adult dose divided by two`,
        `Prescribe a dose based on his estimated age without weighing him`,
        `Weigh the child, calculate the dose per kilogram using the hospital paediatric formulary, and ask a colleague to check the calculation`,
        `Prescribe the dose the mother usually gives at home`,
        `Prescribe a syrup without stating the strength, since the nurse will know`,
      ],
      correctAnswer: 2,
      explanation: `Children must be weighed and dosed per kilogram using an approved paediatric formulary, and a second check reduces calculation errors, which can be tenfold in children. Halving an adult dose has no physiological basis. Estimating weight from age is less accurate when a scale is available. A home dose may be wrong, and a liquid prescription without strength is ambiguous and dangerous because several concentrations exist.`,
    },
    {
      id: `q25`,
      question: `After 30 hours on duty you notice that you have read the same potassium result three times without taking it in. You still need to prescribe overnight insulin and potassium for two patients. What is the safest course of action?`,
      options: [
        `Recognise fatigue, ask a colleague or senior to check or take over the high-risk prescriptions, and rest when safely relieved`,
        `Drink strong coffee and continue alone, since stopping would leave work undone`,
        `Postpone both prescriptions until the morning team arrives`,
        `Prescribe standard doses without checking the results to save time`,
        `Ask the patients to remind the nurses if they feel unwell`,
      ],
      correctAnswer: 0,
      explanation: `Fatigue impairs attention and error detection, and insulin and potassium are high-risk drugs. The safest response is to recognise impairment and ask a colleague or senior to check or take over the prescriptions, resting once safely relieved. Caffeine does not restore error checking reliably. Postponing essential treatment may harm patients. Prescribing without checking results is reckless, and shifting monitoring to patients abdicates responsibility.`,
    },
  ],
};

export default article;
