import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Quality Improvement and Patient Safety in Surgical Practice',
  overview: `Every surgeon wants to help the patient in front of them, and almost every surgeon has, at some point, been part of a chain of events that harmed one. A child receives ten times the intended dose of morphine because a decimal point was misplaced. A swab is left in an abdomen after a long night operation. The wrong finger is released in a busy hand list. A septic patient deteriorates on the ward for six hours because nobody escalated the rising respiratory rate. None of these events is usually caused by a bad doctor. They are caused by ordinary, competent people working inside systems that make error easy and detection difficult.

Patient safety is the discipline that studies how health care harms patients and how that harm can be prevented. Quality improvement (QI) is the set of methods by which a team measures what it does, changes it, and checks whether the change made things better. The two belong together: safety tells us where the dangers are, and improvement science gives us a structured way to reduce them. Both rest on a shift in thinking that began in aviation, nuclear power and the military and reached medicine in the 1990s: the recognition that human error is inevitable, that blaming individuals does not prevent recurrence, and that safety comes from designing systems that anticipate error, catch it early and limit its consequences.

For the surgical trainee these ideas are not abstract. The examiner in the WACS and NPMCN Part I examinations expects the candidate to define an adverse event and a near miss, to describe Reason's Swiss cheese model, to list the components of the WHO Surgical Safety Checklist and the evidence behind it, to explain the difference between clinical audit, research and quality improvement, to walk through a root cause analysis, and to describe the Plan–Do–Study–Act cycle with a realistic example from a Nigerian teaching hospital. In daily practice the junior resident is the person who writes most prescriptions, performs most handovers, consents many patients, marks operation sites and first sees the deteriorating patient. The resident is therefore at the sharp end of almost every safety system the hospital has.

This lecture covers the definitions and vocabulary of safety and quality, the global and African burden of harm, the science of human error and human factors, systems thinking and high-reliability organisations, safety culture and just culture, teamwork and communication tools, the WHO Surgical Safety Checklist, the specific hazards of surgical care, incident reporting and root cause analysis, the methods of quality improvement and clinical audit, measurement, special patient groups, practice in resource-limited settings, and the professional and ethical duties of the surgeon after harm has occurred.`,
  learningObjectives: [
    `Define quality of care, patient safety, error, adverse event, preventable adverse event, near miss and never event, and describe the six domains of quality.`,
    `Summarise the evidence on the burden of iatrogenic harm globally and in low- and middle-income countries, including the African Surgical Outcomes Study.`,
    `Explain Reason's classification of error, the distinction between active failures and latent conditions, and the Swiss cheese model.`,
    `Describe safety culture, just culture and psychological safety, and use structured communication tools such as SBAR and closed-loop communication.`,
    `Describe the WHO Surgical Safety Checklist, its three phases and the evidence for and against its effect on outcomes.`,
    `Conduct a structured root cause analysis using a timeline, fishbone diagram and the five whys, and rank actions by their strength.`,
    `Apply the Model for Improvement and Plan–Do–Study–Act cycles, choose outcome, process and balancing measures, and interpret a run chart.`,
    `Distinguish clinical audit, quality improvement and research, and complete an audit cycle against an explicit standard.`,
    `Adapt safety and improvement practice to resource-limited settings and to children, the elderly and pregnant women.`
  ],
  sections: [
    {
      title: 'Definitions and Core Concepts',
      content: `Precise vocabulary matters in safety work because the words we use shape how events are investigated. Calling an event a "mistake by Dr X" invites blame; calling it "a wrong-side block in which three checks failed" invites learning.

The World Health Organization defines **patient safety** as the absence of preventable harm to a patient during the process of health care and the reduction of the risk of unnecessary harm to an acceptable minimum. The Institute of Medicine (IOM, now the National Academy of Medicine) defines **quality of care** as the degree to which health services for individuals and populations increase the likelihood of desired health outcomes and are consistent with current professional knowledge.`,
      subsections: [
        {
          title: 'The vocabulary of harm',
          content: `| Term | Definition | Surgical example |
| --- | --- | --- |
| Error | Failure of a planned action to be completed as intended, or use of a wrong plan to achieve an aim | Prescribing gentamicin by the wrong weight |
| Adverse event | Injury caused by medical management rather than the underlying disease | Ureteric injury during hysterectomy |
| Preventable adverse event | Adverse event attributable to an error or a failure to follow accepted practice | Pressure ulcer in an immobile patient never turned |
| Near miss | An error that was intercepted before it reached the patient | Wrong-side marking noticed at the time-out |
| No-harm incident | Error reached the patient but caused no detectable harm | Cefuroxime given twice, no reaction |
| Never event | Serious, largely preventable event that should not occur if available preventive measures are in place | Wrong-site surgery, retained swab |
| Complication | An undesirable outcome of disease or treatment; may or may not be due to error | Anastomotic leak despite sound technique |

An important teaching point is that not all adverse events are due to error, and not all errors lead to adverse events. An anastomotic leak after a technically perfect operation is an adverse event but not necessarily a preventable one. Conversely, most errors are intercepted or cause no harm, and these near misses are the richest and cheapest source of learning, because they reveal the holes in our defences without a patient being injured.`
        },
        {
          title: 'The six domains of quality',
          content: `The IOM report Crossing the Quality Chasm (2001) described six aims for health care, still widely used as the domains of quality. Care should be:

- **Safe**: avoiding injury from the care that is meant to help.
- **Effective**: providing care based on evidence to those who will benefit and avoiding it in those who will not (avoiding underuse and overuse).
- **Patient-centred**: respectful of and responsive to the patient's preferences, needs and values.
- **Timely**: reducing waits and harmful delays for those who receive and give care.
- **Efficient**: avoiding waste of equipment, supplies, ideas and energy.
- **Equitable**: not varying in quality because of sex, ethnicity, location or socioeconomic status.

The mnemonic **STEEEP** (safe, timely, effective, efficient, equitable, patient-centred) helps in the examination. In Nigeria, timeliness and equity are often the domains most threatened: patients wait for funds to buy consumables before surgery, and the quality of care a patient receives may depend heavily on what the family can pay for.`
        },
        {
          title: 'Donabedian: structure, process, outcome',
          content: `Avedis Donabedian proposed in 1966 that quality can be assessed through three linked dimensions:

| Dimension | What it describes | Examples in surgery |
| --- | --- | --- |
| Structure | The setting in which care is delivered: buildings, equipment, staff, organisation | Number of functioning theatres, availability of pulse oximeters, consultant-to-patient ratio |
| Process | What is actually done to and for the patient | Proportion of patients given prophylactic antibiotic within 60 minutes before incision, VTE risk assessment completed |
| Outcome | The effect of care on health status | Surgical site infection rate, 30-day mortality, patient satisfaction |

Good structure makes good process more likely, and good process makes good outcomes more likely. Outcomes are what matter to patients, but they are slow to change, influenced by case mix and require risk adjustment. Process measures are quicker to collect and directly actionable, which is why most improvement projects track them alongside outcomes.`
        }
      ]
    },
    {
      title: 'The Burden of Harm',
      content: `Our knowledge of the scale of iatrogenic harm comes mainly from retrospective case-note review studies, in which trained reviewers screen a random sample of admissions for adverse events and judge their preventability. These studies have limitations: they depend on what was documented, reviewers disagree on preventability, and harm that is not recorded is missed. Even so, they have been repeated in many countries with remarkably consistent results.`,
      subsections: [
        {
          title: 'Landmark studies in high-income countries',
          content: `- **The Harvard Medical Practice Study** (Brennan and colleagues, New England Journal of Medicine, 1991) reviewed over 30,000 records from New York hospitals and found adverse events in 3.7% of admissions; about a quarter were due to negligence. A companion analysis by Leape showed that nearly half of all adverse events were related to an operation.
- **To Err Is Human** (IOM, published 1999 and in book form in 2000) extrapolated from such studies to estimate that between 44,000 and 98,000 Americans died each year from medical error. The report changed the public conversation and launched the modern patient safety movement.
- **British hospitals** (Vincent, Neale and Woloshynowych, BMJ, 2001) found adverse events in about one in ten admissions, around half of them judged preventable.
- Later estimates of deaths from error, such as the much quoted figure of about 250,000 deaths a year in the United States (Makary and Daniel, BMJ, 2016), are contested because of the methods used to extrapolate; the examiner values a candidate who knows that the exact figure is uncertain but that the burden is large.

The WHO now summarises the global evidence as roughly one in ten patients harmed during hospital care in high-income countries, with a large proportion of that harm preventable.`
        },
        {
          title: 'Low- and middle-income countries and Africa',
          content: `The burden is greater where resources are fewer. A WHO-supported case-note review in hospitals in eight countries of the Eastern Mediterranean and African regions (Wilson and colleagues, BMJ, 2012) found adverse events in about 8% of admissions; over 80% were judged preventable and about 30% were associated with death. Many of these events were related to therapeutic errors and to surgery.

The **African Surgical Outcomes Study** (ASOS; Biccard and colleagues, Lancet, 2018) was a seven-day prospective cohort study of adults undergoing inpatient surgery in 25 African countries, including Nigeria. Although the patients were younger and had a lower risk profile than comparable patients in high-income settings, about 18% developed complications and in-hospital mortality was about twice the global average reported in comparable international cohorts. Almost all deaths occurred after surgery rather than in theatre, which points to failures in postoperative surveillance and rescue: the patient develops a complication and nobody detects it or acts on it early enough. This "failure to rescue" is one of the most important safety themes for African surgery and is directly within the control of ward teams.

The **Lancet Commission on Global Surgery** (Meara and colleagues, 2015) estimated that around five billion people lack access to safe, affordable surgical and anaesthesia care when needed, and proposed core indicators including access within two hours, the surgical workforce density, surgical volume, the perioperative mortality rate and protection against impoverishing and catastrophic expenditure. Nigeria's National Surgical, Obstetrics, Anaesthesia and Nursing Plan (NSOANP), adopted in 2019, used this framework.

Robust national data on adverse events in Nigerian hospitals are limited. Published single-centre studies describe medication errors, surgical site infections, incomplete checklist use and retained foreign bodies, but there is no national incident reporting system that allows reliable national estimates. The candidate should say so honestly rather than quote figures that do not exist.`
        },
        {
          title: 'The global policy response',
          content: `Patient safety is now a formal global health priority. In 2019 the World Health Assembly adopted resolution WHA72.6 on global action on patient safety and established **World Patient Safety Day** on 17 September each year. The WHO then published the **Global Patient Safety Action Plan 2021–2030**, whose vision is a world in which no one is harmed in health care. Its seven strategic objectives are summarised below.

| Strategic objective | What it means for a surgical department |
| --- | --- |
| Policies to eliminate avoidable harm | Safety is an explicit priority of hospital management, with a budget |
| High-reliability systems | Standardised processes, checklists and escalation pathways |
| Safety of clinical processes | Safe surgery, medication safety, infection prevention, safe transfusion |
| Patient and family engagement | Families involved in identification, warning signs and disclosure |
| Health worker education, skills and safety | Training in safety and human factors; protection of staff from harm |
| Information, research and risk management | Incident reporting, mortality review, audit and learning systems |
| Synergy, partnership and solidarity | Networks between hospitals, colleges and professional bodies |

The WHO Global Patient Safety Challenges give focus to this work: **Clean Care is Safer Care** (hand hygiene, 2005), **Safe Surgery Saves Lives** (2008) and **Medication Without Harm** (2017), which aimed to reduce severe avoidable medication-related harm by half. Knowing these three challenges and the action plan allows the candidate to place local projects in the global context.`
        },
        {
          title: 'Why surgery is high risk',
          content: `Surgical patients are exposed to concentrated risk for several reasons:

- Interventions are invasive and often irreversible; an error in theatre can rarely be undone.
- Many professionals and handovers are involved: ward, theatre reception, anaesthesia, scrub team, recovery, intensive care and back to the ward.
- Work is time pressured and frequently done at night by tired teams.
- Hierarchy in theatre may discourage junior staff from speaking up.
- Equipment is complex and must work every time.
- Patients are physiologically stressed and their deterioration can be rapid.

The costs of harm are human (death, disability, prolonged pain), financial (longer stay, extra procedures, litigation) and reputational. In a system where most patients pay out of pocket, a complication can push a family into poverty, so prevention is also a matter of equity.`
        }
      ]
    },
    {
      title: 'Human Error and Human Factors',
      content: `Human factors (ergonomics) is the scientific discipline concerned with understanding interactions among humans and other elements of a system, and applying theory and methods to design systems that optimise human well-being and overall performance. In medicine it means designing tasks, equipment, environments and teams around the way real people actually think and behave, including when they are tired, distracted or rushed.

The starting point is the recognition that error is a normal by-product of human cognition. The same mental shortcuts that allow an experienced surgeon to work quickly and fluently also produce predictable types of error.`,
      subsections: [
        {
          title: 'Reason\'s classification of unsafe acts',
          content: `James Reason divided unsafe acts into errors, which are unintended, and violations, which are deliberate deviations from rules or procedures.

| Type | Mechanism | Example |
| --- | --- | --- |
| Slip | Attention failure; the right plan carried out wrongly | Picking up the potassium ampoule instead of saline because they look alike |
| Lapse | Memory failure; a step omitted or forgotten | Forgetting to restart the anticoagulant after surgery |
| Rule-based mistake | Wrong rule applied, or a good rule misapplied | Treating postoperative oliguria with furosemide when the patient is hypovolaemic |
| Knowledge-based mistake | Incorrect plan in a novel situation because of inadequate knowledge | Misreading an unfamiliar ECG pattern in a crisis |
| Routine violation | Habitual shortcut tolerated by the organisation | Skipping the swab count on "small cases" |
| Situational violation | Rule broken because the situation makes compliance hard | Working without a scrub nurse because none is available |
| Reckless violation | Conscious disregard of a substantial and unjustifiable risk | Operating while intoxicated |

Slips and lapses happen in skilled, automatic behaviour and are best prevented by design (checklists, forcing functions, distinct packaging). Mistakes need better knowledge, decision support and supervision. Violations need an understanding of why people break rules; often the rule is unworkable or the resources to follow it are missing.`
        },
        {
          title: 'Active failures and latent conditions',
          content: `Reason also distinguished:

- **Active failures**: unsafe acts by people at the "sharp end" (surgeons, nurses, anaesthetists) whose effects are felt immediately.
- **Latent conditions**: weaknesses built into the system by decisions made at the "blunt end" (managers, designers, regulators, procurement), which may lie dormant for years before combining with an active failure to cause harm. Examples are understaffing, look-alike drug packaging, absent protocols, broken equipment, poor theatre lighting and a culture that punishes reporting.

Active failures are hard to predict, but latent conditions can be identified and corrected before they cause harm. This is why investigations should look past the person who made the last error to the conditions that made the error likely.`
        },
        {
          title: 'The Swiss cheese model',
          content: `Reason's Swiss cheese model pictures the defences of a system as a stack of slices of cheese: protocols, checklists, alarms, staff training, supervision and the vigilance of individuals. Each slice has holes, some created by active failures and others by latent conditions, and the holes open, close and move. Harm occurs only when holes in several slices momentarily line up and allow a hazard to pass through every layer.

Consider a wrong-site tendon repair. The consent form recorded "left" but the referral letter said "right"; the site was not marked because the marker pen was missing; the time-out was hurried because the list was over-running; the junior nurse noticed the discrepancy but did not feel able to challenge the consultant. Four slices failed together. The lessons are that safety depends on multiple overlapping defences, that strengthening any one slice reduces risk, and that the individual who made the last error is rarely the sole cause.

The model has been criticised for being static and for implying that defences are independent, when in reality pressure on one layer (for example, an over-running list) often weakens several at once. It remains the most useful single picture for teaching and for examinations.`
        },
        {
          title: 'Performance-shaping factors',
          content: `Error rates rise predictably under certain conditions. Common performance-shaping factors include:

- **Fatigue and sleep deprivation**: prolonged wakefulness impairs reaction time, vigilance and judgement in ways comparable to alcohol intoxication, and tired people underestimate their own impairment.
- **Hunger, dehydration and illness** in the team.
- **Interruptions and distraction**, especially during prescribing, drug preparation and counts.
- **Time pressure and production pressure**.
- **Unfamiliarity** with a task, an item of equipment or a team.
- **Poor environment**: noise, poor lighting, heat, power interruptions.
- **Stress and high workload**, and conversely boredom and low arousal during long, routine tasks.

The **HALT** prompt (hungry, angry, late, tired) and the aviation **IM SAFE** checklist (illness, medication, stress, alcohol, fatigue, eating) are simple self-checks before a long list or a night on call.`
        },
        {
          title: 'Cognitive biases in surgical decisions',
          content: `Diagnostic and decision errors often arise from predictable biases in fast, intuitive (System 1) thinking.

| Bias | Description | Surgical example |
| --- | --- | --- |
| Anchoring | Fixing on the first impression and failing to adjust | Labelling abdominal pain as gastritis and missing a leaking ulcer |
| Confirmation bias | Seeking evidence that supports the working diagnosis | Attributing fever after surgery to atelectasis without examining the wound |
| Premature closure | Stopping the search once a plausible diagnosis is found | Stopping at a fractured femur in a trauma patient with a missed splenic injury |
| Availability | Judging likelihood by how easily cases come to mind | Over-diagnosing typhoid perforation after a recent case |
| Sunk cost | Continuing a failing plan because of what has been invested | Persisting with a dying flap rather than returning to theatre |
| Overconfidence | Overestimating one's own accuracy | Declining to call the senior for a difficult case |
| Framing | Being influenced by how information is presented | Accepting "known epileptic, just post-ictal" without checking glucose |

Debiasing strategies include deliberately asking "what else could this be?", using structured differentials and checklists for high-risk presentations, taking a diagnostic "time-out" when a patient is not responding as expected, and seeking a second opinion.`
        }
      ]
    },
    {
      title: 'Systems Thinking and High Reliability',
      content: `Systems thinking treats health care as a set of interacting parts: people, tasks, tools and technology, the physical environment and the organisation. Outcomes emerge from the interactions, and changing one part has effects on others. Patient safety therefore requires analysis of the whole system, not just the behaviour of individuals.`,
      subsections: [
        {
          title: 'The SEIPS model',
          content: `The Systems Engineering Initiative for Patient Safety (SEIPS) model, developed by Carayon and colleagues, describes a **work system** of five interacting components (person, tasks, tools and technology, organisation, environment) that shapes **processes** of care, which in turn produce **outcomes** for patients, staff and the organisation. It is a practical framework for investigating incidents and for designing change, because it reminds the team to ask, for every problem, what each component contributed.

For example, delayed antibiotic administration on a surgical ward may involve the person (a nurse covering 30 patients), the task (antibiotics drawn up individually), tools (no infusion pumps), organisation (pharmacy closes at 4 pm) and environment (no light in the treatment room during power failure).`
        },
        {
          title: 'High-reliability organisations',
          content: `High-reliability organisations (HROs) such as aircraft carriers, air traffic control and nuclear power plants operate in hazardous conditions yet have very few catastrophic failures. Weick and Sutcliffe described five characteristics:

1. **Preoccupation with failure**: treating every near miss as a warning sign.
2. **Reluctance to simplify**: resisting easy explanations and looking deeper.
3. **Sensitivity to operations**: constant awareness of what is happening at the front line.
4. **Commitment to resilience**: the ability to detect, contain and recover from errors.
5. **Deference to expertise**: decisions migrate to the person with the most knowledge of the situation, regardless of rank.

The last characteristic is particularly relevant to surgical hierarchy: the scrub nurse who knows the count is wrong has the relevant expertise at that moment, and the system should make it easy for the consultant to defer.`
        },
        {
          title: 'Safety-I and Safety-II',
          content: `Traditional safety management (Safety-I, as described by Hollnagel) defines safety as the absence of adverse events and learns mainly by investigating failures. Safety-II defines safety as the ability to succeed under varying conditions and learns also from the much larger number of things that go right. In surgery, Safety-II asks why most night-time emergency laparotomies go well despite fatigue and staff shortages, and how the adaptations that make success possible (an experienced nurse who anticipates needs, a registrar who calls early) can be supported. The two approaches are complementary rather than competing.`
        },
        {
          title: 'The hierarchy of intervention strength',
          content: `Not all safety actions are equally effective. Actions that depend on people remembering are weak; actions that change the system so that error is impossible or immediately visible are strong.

| Strength | Type of action | Examples |
| --- | --- | --- |
| Strong | Forcing functions and physical design | Connectors that cannot fit the wrong port, removing concentrated potassium from wards |
| Strong | Simplification and standardisation | One standard emergency drug tray in every theatre |
| Intermediate | Checklists and cognitive aids | WHO checklist, local anaesthetic dose charts |
| Intermediate | Redundancy and independent double checks | Two-person check of blood products |
| Intermediate | Increased staffing, reduced workload | Second on-call resident for busy nights |
| Weak | Warnings and labels | "Check the side" posters |
| Weak | Education and training alone | A lecture after an incident |
| Weak | New policy or rule alone | Circular telling staff to be careful |

A common failure of incident investigations is to conclude with "staff reminded to be more careful" or "training given". These actions feel satisfying but rarely prevent recurrence. An examiner will reward the candidate who proposes at least one strong or intermediate action.`
        }
      ]
    },
    {
      title: 'Safety Culture and Just Culture',
      content: `Safety culture is the product of individual and group values, attitudes, perceptions, competencies and patterns of behaviour that determine commitment to, and the style and proficiency of, an organisation's safety management. Put more simply, it is "the way we do things around here" when it comes to risk. The same checklist can transform outcomes in one hospital and be a meaningless box-ticking exercise in another; the difference is culture.`,
      subsections: [
        {
          title: 'Components of a safety culture',
          content: `Reason described an informed culture built on four sub-cultures:

- **Reporting culture**: people are willing to report errors and near misses.
- **Just culture**: there is an atmosphere of trust in which people are encouraged to report, but in which the line between acceptable and unacceptable behaviour is clear.
- **Flexible culture**: the organisation can shift from hierarchical to flatter decision making in a crisis, deferring to expertise.
- **Learning culture**: the organisation draws conclusions from its safety information and is willing to make major changes.

Safety culture can be measured with validated instruments such as the Safety Attitudes Questionnaire and the Hospital Survey on Patient Safety Culture. Repeated surveys show that perceptions of safety culture differ between professions; doctors often rate teamwork more highly than nurses in the same theatre, which is itself a finding worth discussing.`
        },
        {
          title: 'The just culture algorithm',
          content: `A blame culture punishes individuals for errors, which drives errors underground and prevents learning. A blame-free culture that never holds anyone to account is equally unacceptable, because some behaviour is genuinely reckless. A just culture, as described by Marx and Reason, distinguishes three kinds of behaviour:

| Behaviour | Description | Appropriate response |
| --- | --- | --- |
| Human error | Inadvertent slip, lapse or mistake | Console the individual; fix the system |
| At-risk behaviour | Choice in which the risk is not recognised or is believed justified, often a drifting shortcut | Coach; remove incentives for the shortcut; make the safe way the easy way |
| Reckless behaviour | Conscious disregard of a substantial and unjustifiable risk | Remedial or disciplinary action |

Useful questions in deciding which category applies are the **deliberate harm test** (did the person intend harm?), the **incapacity test** (were they impaired by illness or substances?), the **foresight test** (did they knowingly depart from an accepted, workable procedure?) and the **substitution test** (would three other people of similar training, in the same situation, have acted the same way?). If the answer to the substitution test is yes, the problem is the system, not the individual.`
        },
        {
          title: 'Psychological safety and speaking up',
          content: `Psychological safety, a concept developed by Amy Edmondson, is a shared belief in a team that it is safe to take interpersonal risks such as asking a question, admitting a mistake or challenging a senior. Teams with high psychological safety report more errors, not because they make more but because they talk about them, and they learn faster.

Steep hierarchy is a recognised hazard in surgery and is often marked in West African practice, where respect for seniority is deeply rooted culturally. Structured speaking-up tools give juniors permission and words to raise concerns:

- **CUS**: "I am **C**oncerned … I am **U**ncomfortable … this is a **S**afety issue."
- **Two-challenge rule**: a concern is voiced at least twice; if it is ignored, the person escalates or stops the process.
- **PACE** graded assertiveness: **P**robe ("Can I check the side?"), **A**lert ("I think this may be the wrong side"), **C**hallenge ("Please stop, the consent says left"), **E**mergency ("Stop now").

Senior surgeons have the greater responsibility: introducing themselves by first name at the briefing, explicitly inviting anyone to speak up, and thanking the person who raises a concern even when it proves unfounded. A consultant who dismisses a nurse's challenge sends a message to the entire theatre that will silence the next challenge, which may be the correct one.`
        },
        {
          title: 'The second victim',
          content: `Clinicians involved in a serious adverse event often suffer guilt, anxiety, sleep disturbance, loss of confidence and, in some cases, depression or suicidal thoughts. Wu coined the term **second victim** in 2000, although some now prefer "clinicians affected by adverse events" to avoid diminishing the patient's suffering. Departments should provide structured peer support after serious incidents, avoid public humiliation at morbidity meetings, and remind affected staff that seeking help is a sign of professionalism. A resident who has been involved in a serious event should speak with a trusted senior early.`
        }
      ]
    },
    {
      title: 'Teamwork and Communication',
      content: `Communication failures are among the commonest contributory factors in serious adverse events in every country that has studied them. They occur at handover, between professions, between ward and theatre, between doctors and patients, and in written records. Surgical teams are often formed for a single list and dissolve at the end of the day, so the skills of effective teamwork must be explicit and portable.`,
      subsections: [
        {
          title: 'SBAR and closed-loop communication',
          content: `**SBAR** structures an urgent communication, particularly a call for help:

- **Situation**: "This is Dr Okeke, surgical resident on Ward 6, and I am calling about Mr A, 58, day two after laparotomy, who is hypotensive."
- **Background**: "He had a sigmoid colectomy for volvulus; he was stable until two hours ago."
- **Assessment**: "His pulse is 124, blood pressure 84/50, respiratory rate 28, urine output 10 mL in the last two hours, and his abdomen is more tender. I think he may have an anastomotic leak with sepsis."
- **Recommendation**: "I have started fluids and taken cultures. I need you to review him within 30 minutes and I think theatre may be needed."

**Closed-loop communication** means that the receiver repeats back the instruction and the sender confirms it ("Give 1 g ceftriaxone IV now." "One gram ceftriaxone IV now." "Correct."). It is particularly important for verbal drug orders, blood product requests and instructions in a crisis, where people should be addressed by name rather than "someone get the defibrillator".`
        },
        {
          title: 'Handover',
          content: `Handover is a moment of high risk because responsibility is transferred and information is easily lost. Good handover is:

- **Structured**: using a consistent format such as I-PASS (**I**llness severity, **P**atient summary, **A**ction list, **S**ituation awareness and contingency planning, **S**ynthesis by the receiver), which was associated with fewer preventable adverse events in a multicentre study of paediatric residents (Starmer and colleagues, New England Journal of Medicine, 2014).
- **Face to face**, at a fixed time and place, protected from interruption where possible.
- **Written as well as verbal**, with a printed or electronic list that is updated.
- **Prioritised**: the sickest and most uncertain patients first, with explicit "if … then" plans.
- **Two-way**: the receiver summarises back and asks questions.

Handover from theatre to recovery and from recovery to ward deserves the same structure, including the operation performed, anaesthetic events, blood loss, drains, antibiotics given, analgesia plan, VTE prophylaxis and specific concerns such as flap monitoring.`
        },
        {
          title: 'Briefings, debriefings and non-technical skills',
          content: `A **team briefing** at the start of a list, with all members present, covers the order of cases, anticipated difficulties, equipment needs, allergies and staffing. A **debriefing** at the end asks three questions: what went well, what could have gone better, and what will we change. Both are associated with improved team climate and fewer equipment delays.

**Non-technical skills** are the cognitive and social skills that complement technical skill. The Non-Technical Skills for Surgeons (NOTSS) framework, developed in Aberdeen, groups them into four categories:

| Category | Elements |
| --- | --- |
| Situation awareness | Gathering information, understanding information, projecting and anticipating future state |
| Decision making | Considering options, selecting and communicating an option, implementing and reviewing decisions |
| Communication and teamwork | Exchanging information, establishing a shared understanding, coordinating team activities |
| Leadership | Setting and maintaining standards, supporting others, coping with pressure |

Anaesthetists have an equivalent framework (ANTS) and scrub practitioners another (SPLINTS). These skills can be taught and assessed in simulation, which is increasingly available in Nigerian training centres through low-cost scenario-based teaching.`
        },
        {
          title: 'Documentation',
          content: `The case note is a communication tool, a legal record and a source of data for audit. Unsafe documentation includes illegible handwriting, undated or untimed entries, unsigned entries, non-standard abbreviations ("U" for units, which can be read as zero; "QD"; trailing zeros such as "5.0 mg"), and missing plans. Every entry should carry the date, time, the writer's name, designation and signature, and a clear plan. Operation notes should record the indication, findings, procedure, closure, estimated blood loss, swab and instrument counts, specimens, and explicit postoperative instructions.`
        }
      ]
    },
    {
      title: 'The WHO Surgical Safety Checklist',
      content: `In 2008 the WHO launched the second Global Patient Safety Challenge, **Safe Surgery Saves Lives**, and with it the WHO Surgical Safety Checklist. The checklist is a short list of critical checks performed at three points in every operation, read aloud by a nominated coordinator (often the circulating nurse) with the participation of the surgeon, anaesthetist and nurse. It is deliberately brief, designed to be completed in about two minutes, and is meant to be adapted to local needs without removing core items.`,
      subsections: [
        {
          title: 'The three phases',
          content: `| Phase | Timing | Key checks |
| --- | --- | --- |
| Sign in | Before induction of anaesthesia | Patient identity, site, procedure and consent confirmed; site marked; anaesthesia machine and medication check complete; pulse oximeter on and functioning; known allergy; difficult airway or aspiration risk; risk of more than 500 mL blood loss (7 mL/kg in children) and adequate access and fluids planned |
| Time out | Before skin incision | All team members introduce themselves by name and role; surgeon, anaesthetist and nurse confirm patient, site and procedure; antibiotic prophylaxis given within the last 60 minutes; anticipated critical events reviewed by surgeon (critical steps, duration, blood loss), anaesthetist (patient-specific concerns) and nursing team (sterility confirmed, equipment issues); essential imaging displayed |
| Sign out | Before the patient leaves the operating room | Nurse confirms the name of the procedure recorded, instrument, swab and needle counts correct, specimen labelling (read aloud including patient name), any equipment problems; team reviews key concerns for recovery and management |

The time-out is a genuine pause: the knife is not passed until it is complete. The introductions are not a formality; they activate each team member and make it easier to speak up later.`
        },
        {
          title: 'The evidence',
          content: `The pivotal study was a before-and-after evaluation in eight hospitals in eight cities across the economic spectrum (Haynes and colleagues, New England Journal of Medicine, 2009). After introduction of the checklist, the rate of death fell from 1.5% to 0.8% and inpatient complications fell from 11.0% to 7.0%. The effect was seen in both high-income and low-income sites. A later study in Dutch hospitals using a broader surgical safety system (the SURPASS checklist; de Vries and colleagues, NEJM, 2010) also showed reductions in complications and mortality.

The evidence is not uniform. A population study of checklist introduction in Ontario, Canada (Urbach and colleagues, NEJM, 2014) found no significant reduction in mortality or complications after mandatory adoption. Likely explanations include low baseline complication rates, short follow-up after implementation, and the difference between introducing a form and changing team behaviour.

The balanced interpretation, which examiners expect, is that the checklist works through improved teamwork and communication, and that its benefit depends on how faithfully and thoughtfully it is used. A checklist completed retrospectively by one person after the operation, or "ticked" without speaking, provides little protection. Single-centre Nigerian studies have generally reported that the checklist is widely known about but inconsistently used, with individual phases or items often omitted or completed after the event.`
        },
        {
          title: 'Making the checklist work locally',
          content: `Practical steps that improve adoption:

1. Adapt the checklist to local practice (for example, adding confirmation that blood has been cross-matched and is physically available, that the family has bought the consumables, or that the generator has fuel), but never remove core items.
2. Gain visible support from senior surgeons and anaesthetists; if the consultant leads the time-out, the team follows.
3. Train the whole team together, with simulation or role play.
4. Nominate a checklist coordinator with explicit authority to stop the process.
5. Audit compliance by direct observation, not by counting ticked forms, and feed the results back.
6. Celebrate near misses caught by the checklist; they are evidence that it works.`
        }
      ]
    },
    {
      title: 'Specific Hazards in Surgical Care',
      content: `Certain hazards recur across surgical specialties and have well-established preventive measures. The junior resident should know them in detail, because many are part of daily ward and theatre work.`,
      subsections: [
        {
          title: 'Wrong-site surgery and identification',
          content: `Wrong-site, wrong-procedure and wrong-patient surgery are classic never events. Contributory factors include bilateral structures, multiple procedures by the same team, changes to the list, patients with similar names, absent or ambiguous marking, and failure to check imaging. The **Universal Protocol** (Joint Commission) has three components: a preoperative verification process, marking of the operative site, and a time-out immediately before the procedure.

Site marking should be done by the operating surgeon or a delegated member of the team who will be present at the operation, with the patient awake and involved where possible, using an indelible marker that remains visible after skin preparation and draping, with an arrow or initials at or next to the incision site. An "X" is ambiguous and should be avoided. Digits, levels of the spine and lesions on the skin require particular care; in hand surgery, the specific digit should be marked, and in skin cancer surgery, a photograph taken at the clinic visit is invaluable when the lesion is small or has healed after biopsy.

Patient identification uses at least two identifiers (such as full name and date of birth or hospital number), checked against the wristband and the consent, never by asking "Are you Mr Eze?" but by asking the patient to state their name.`
        },
        {
          title: 'Retained surgical items',
          content: `Retained swabs, instruments and needles cause abscesses, fistulae, bowel obstruction and medicolegal claims. A case–control study (Gawande and colleagues, NEJM, 2003) identified emergency operations, unplanned changes in procedure and high body mass index as risk factors, and found that counts had often been recorded as correct.

Prevention includes:

- Standardised counts of swabs, sharps and instruments before the operation, before closure of a cavity, before skin closure and when staff change.
- Use of only X-ray detectable swabs inside body cavities.
- Not cutting swabs and not using swabs as packs without recording them.
- A whiteboard record of packs placed.
- A formal procedure when a count is incorrect: stop, search the field and the floor, and obtain an intraoperative radiograph before the patient leaves theatre if the item is not found.
- Wound exploration and imaging whenever there is unexplained postoperative pain, sepsis or a mass after an operation in which a count discrepancy occurred.`
        },
        {
          title: 'Medication safety',
          content: `Medication errors occur at prescribing, transcribing, dispensing, administration and monitoring. High-risk medicines are often remembered with the acronym **A PINCH**: anti-infectives, potassium and other electrolytes, insulin, narcotics (opioids) and sedatives, chemotherapy, and heparin and other anticoagulants.

Safe prescribing practice includes writing legibly in generic names, using the patient's measured weight, avoiding dangerous abbreviations, writing "units" in full, never using a trailing zero and always using a leading zero ("0.5 mg", not ".5 mg"), checking allergies and interactions, and reviewing the chart daily. Concentrated potassium chloride should not be stocked in general ward areas; intravenous potassium should normally be given diluted, at a rate not usually exceeding 10 mmol per hour on a general ward without cardiac monitoring, according to local protocol.

**Local anaesthetic systemic toxicity** is a particular hazard in plastic and hand surgery. Commonly quoted maximum doses are lidocaine 3 mg/kg plain and 7 mg/kg with adrenaline, and bupivacaine 2 mg/kg; sources and guidelines differ slightly, and lower doses are prudent in the elderly, in children and in patients with cardiac or hepatic disease. Calculate the maximum dose in milligrams and convert it to millilitres before starting (1% solution contains 10 mg/mL). Recognise early toxicity (perioral tingling, tinnitus, confusion) and know where lipid emulsion is kept; the AAGBI (now Association of Anaesthetists) guideline recommends, in established toxicity, stopping the injection, calling for help, securing the airway with 100% oxygen, and giving 20% lipid emulsion 1.5 mL/kg intravenously over about one minute followed by an infusion of 15 mL/kg/h, with further boluses if the circulation does not recover. Seizures are treated with a benzodiazepine, and cardiopulmonary resuscitation may need to be prolonged.`
        },
        {
          title: 'Infection, VTE and other preventable harms',
          content: `| Hazard | Key preventive measures |
| --- | --- |
| Surgical site infection | Appropriate antibiotic prophylaxis before incision (within 60 minutes in the WHO checklist; WHO 2016 guidance allows up to 120 minutes, taking the drug's half-life into account), re-dosing in long operations, no routine prolongation after the operation; avoid razor shaving (clip if hair removal needed); alcohol-based chlorhexidine skin preparation; normothermia; glycaemic control; minimal theatre traffic; WHO 2016 global SSI guidelines |
| Venous thromboembolism | Risk assessment on admission (for example Caprini score), mechanical prophylaxis, pharmacological prophylaxis such as enoxaparin 40 mg subcutaneously once daily in suitable adults when bleeding risk allows, early mobilisation |
| Diathermy injury | Correct placement of the return electrode on dry, hairless, well-perfused skin; avoid alcohol pooling; bipolar near end arteries and in digits; holster the active electrode |
| Positioning injury | Padding of pressure points, avoidance of shoulder abduction beyond 90 degrees, eye protection, documentation of position |
| Tourniquet injury | Correct cuff size, recorded inflation pressure and time, padding, avoidance of alcohol under the cuff |
| Pressure injuries | Risk scoring (for example Braden), regular repositioning, pressure-relieving mattresses, nutrition |
| Transfusion errors | Bedside identity check by two people, correct labelling of samples at the bedside, observation during transfusion |
| Falls | Risk assessment, supervision of confused and postoperative patients, adequate lighting |
| Hospital-acquired infection | Hand hygiene at the WHO "five moments", catheter and line care bundles |

Hand hygiene is the single most important measure for preventing health care-associated infection, and the WHO five moments (before touching a patient, before a clean or aseptic procedure, after body fluid exposure risk, after touching a patient, after touching patient surroundings) are frequently examined.`
        },
        {
          title: 'Failure to rescue and the deteriorating patient',
          content: `Failure to rescue means death after a treatable complication. Studies in many countries have shown that hospitals with similar complication rates can have very different mortality rates, because some detect and treat complications earlier. As ASOS showed, this is the dominant pattern of surgical death in Africa.

Measures that improve rescue include:

- Regular, complete observations including respiratory rate, which is one of the most sensitive early signs of deterioration and the observation most often omitted.
- Early warning scores (such as the National Early Warning Score, NEWS2) with clear escalation triggers.
- A culture in which nurses are expected and empowered to call doctors, and residents to call consultants, without fear of rebuke.
- Rapid access to theatre, imaging and high-dependency care.
- Daily senior review of high-risk patients, including those on other wards ("outliers").`
        }
      ]
    },
    {
      title: 'Learning from Incidents',
      content: `Organisations learn when incidents are reported, analysed and acted upon, and when the results are shared. A hospital that records no incidents is not safe; it is simply not reporting.`,
      subsections: [
        {
          title: 'Incident reporting systems',
          content: `An effective reporting system is:

- **Non-punitive and confidential**, with reports used for learning rather than discipline.
- **Simple**: a short paper or electronic form that takes a few minutes.
- **Open to all staff**, including nurses, porters and students.
- **Responsive**: reporters receive feedback, and changes are visibly made.
- **Analysed by experts** who look for patterns across many reports.

Even in well-developed systems, reporting captures only a small fraction of incidents, and doctors report less than nurses. Reporting rates should therefore be interpreted as a measure of reporting culture rather than as a measure of harm. An increase in reports after a safety campaign is usually a good sign.

Other sources of safety information include morbidity and mortality meetings, complaints, litigation claims, structured case-note review (such as the Institute for Healthcare Improvement Global Trigger Tool), mortality reviews and direct observation.`
        },
        {
          title: 'Morbidity and mortality meetings',
          content: `The morbidity and mortality (M&M) meeting is the traditional forum for surgical learning, but too often it becomes a ritual in which the most junior person presents and the most senior person criticises. A modern M&M meeting should:

1. Review all deaths and serious complications systematically, not only selected cases.
2. Present cases in a structured format: summary, timeline, complication, contributory factors and lessons.
3. Classify complications using a standard system, such as the Clavien–Dindo classification.
4. Focus on systems as well as individual decisions, and avoid humiliation.
5. Assign actions with named owners and deadlines, and review them at a later meeting.
6. Keep minutes, and protect the confidentiality of the discussion.

The **Clavien–Dindo classification** grades complications by the treatment required:

| Grade | Definition |
| --- | --- |
| I | Any deviation from the normal postoperative course without need for pharmacological, surgical, endoscopic or radiological intervention (allowed: antiemetics, antipyretics, analgesics, diuretics, electrolytes, physiotherapy, bedside wound opening) |
| II | Requiring pharmacological treatment beyond grade I, including blood transfusion and total parenteral nutrition |
| IIIa | Requiring surgical, endoscopic or radiological intervention not under general anaesthesia |
| IIIb | Intervention under general anaesthesia |
| IVa | Life-threatening complication requiring intensive care, single-organ dysfunction |
| IVb | Multiorgan dysfunction |
| V | Death of the patient |

The suffix "d" (for disability) is added when the patient leaves hospital with a continuing complication.`
        },
        {
          title: 'Root cause analysis step by step',
          content: `Root cause analysis (RCA) is a structured, retrospective investigation of a serious incident to identify the underlying system factors and to design actions that prevent recurrence. Frameworks include the London Protocol (Vincent and colleagues) and the RCA2 approach from the United States National Patient Safety Foundation, which emphasises action rather than analysis alone.

1. **Report and secure**: ensure the patient is safe, preserve equipment and records, and inform the patient and family.
2. **Commission an investigation team**: people trained in RCA, from relevant disciplines, not directly involved in the incident, with a lead who has protected time.
3. **Gather information**: case notes, charts, policies, equipment logs, and interviews with staff conducted supportively and individually as soon as possible.
4. **Map the chronology**: a detailed timeline of what happened, compared with what should have happened.
5. **Identify care delivery problems**: points where care deviated from safe practice (for example, "observations not done for six hours").
6. **Identify contributory factors** for each care delivery problem using a structured framework.
7. **Ask why repeatedly**: the "five whys" technique drills down from the immediate problem to deeper causes.
8. **Agree root causes**: system factors which, if corrected, would have prevented the incident or reduced its harm.
9. **Develop actions** ranked by strength (see the hierarchy above), each with an owner, a deadline and a measure.
10. **Report, share and follow up**: write a clear report, share it with the patient and family where appropriate and with staff, and check that actions are implemented and effective.`
        },
        {
          title: 'Contributory factor frameworks',
          content: `The London Protocol groups contributory factors into levels, which form natural "bones" for a fishbone (Ishikawa) diagram:

| Level | Examples |
| --- | --- |
| Patient factors | Complexity, communication barriers, language, social circumstances |
| Individual staff factors | Knowledge, skills, fatigue, health |
| Task and technology factors | Protocol availability, test result availability, equipment design |
| Team factors | Verbal and written communication, supervision, help-seeking |
| Work environment | Staffing levels, skill mix, workload, power supply, equipment maintenance |
| Organisational and management factors | Financial resources, policies, priorities, safety culture |
| Institutional context | Regulatory framework, economic constraints, national policies |

A simple worked example: a patient receives a ceftriaxone dose despite a documented cephalosporin allergy. Asking "why" five times may reveal that the allergy was written in the clerking notes but not on the drug chart, because the drug chart has no allergy box; that the nurse administering the drug did not have access to the notes; that the patient was not asked because of a language barrier; and that the prescription was written by a locum unfamiliar with the ward. The strong action is to redesign the drug chart with a mandatory allergy section and allergy wristbands, not to tell staff to "check allergies".`
        },
        {
          title: 'Prospective risk analysis',
          content: `RCA looks backward after harm has occurred. **Failure modes and effects analysis (FMEA)** looks forward: a team maps a process (for example, the pathway from blood request to transfusion), identifies each way in which each step could fail, scores each failure mode for severity, likelihood and detectability, and redesigns the process to address the highest-risk failure modes before an incident occurs. Prospective analysis is especially useful when introducing a new service, such as a microsurgery programme or a new burns unit.`
        }
      ]
    },
    {
      title: 'Quality Improvement Methodology',
      content: `Quality improvement is a systematic, data-guided approach to making changes that lead to better patient outcomes, better system performance and better professional development. Its central idea is that every system is perfectly designed to get the results it gets; to get different results, the system must be changed, and the effect of the change measured.`,
      subsections: [
        {
          title: 'The Model for Improvement',
          content: `The Model for Improvement, developed by Associates in Process Improvement and promoted by the Institute for Healthcare Improvement (Langley and colleagues, The Improvement Guide), has two parts. The first is three fundamental questions:

1. **What are we trying to accomplish?** An aim that is specific, measurable, achievable, relevant and time-bound (SMART). For example: "Within six months, increase the proportion of elective plastic surgery patients receiving prophylactic antibiotic within 60 minutes before incision from the current baseline to at least 90%."
2. **How will we know that a change is an improvement?** The measures to be tracked.
3. **What changes can we make that will result in improvement?** Change ideas drawn from evidence, from other units, from staff and patients, and from analysis of the process.

The second part is the **Plan–Do–Study–Act (PDSA) cycle**, used to test changes on a small scale before wider implementation.`
        },
        {
          title: 'The PDSA cycle in practice',
          content: `| Stage | Activities |
| --- | --- |
| Plan | State the objective of the test, predict what will happen and why, and plan who, what, where and when, including the data to collect |
| Do | Carry out the test on a small scale, document problems and unexpected observations, and begin analysis |
| Study | Compare data with predictions, summarise what was learned |
| Act | Adopt, adapt or abandon the change, and plan the next cycle |

Successful projects run several rapid, small cycles, each building on the last. A realistic sequence for the antibiotic timing aim might be:

1. **Cycle one**: on one list, the anaesthetist gives the antibiotic at induction and records the time on the checklist. Finding: antibiotic often not available in theatre.
2. **Cycle two**: the ward nurse sends the patient's antibiotic with the patient in a labelled bag. Finding: improved, but missed when the family had not bought the drug.
3. **Cycle three**: the theatre keeps a small emergency stock of cefuroxime replenished from the patient's purchase afterwards. Finding: compliance high on test lists.
4. **Cycle four**: extended to all plastic surgery lists, with weekly run chart feedback at the departmental meeting.

Common pitfalls include testing on too large a scale too soon, failing to make predictions, collecting too much data, and stopping after one cycle.`
        },
        {
          title: 'Other improvement approaches',
          content: `| Approach | Origin | Core idea | Typical tools |
| --- | --- | --- | --- |
| Model for Improvement | Associates in Process Improvement, IHI | Rapid small-scale testing of change | Aim statement, driver diagram, PDSA cycles, run charts |
| Lean | Toyota Production System | Maximise value for the customer by eliminating waste | Value stream mapping, 5S workplace organisation, standard work |
| Six Sigma | Motorola | Reduce variation and defects | DMAIC (define, measure, analyse, improve, control), statistical process control |
| Total Quality Management | Deming and others | Organisation-wide commitment to continuous improvement | Quality circles, customer focus |
| Clinical audit | Professional self-regulation | Compare practice against standards | Audit cycle |

Lean describes several classes of waste, often remembered as **TIMWOODS**: transport, inventory, motion, waiting, overproduction, over-processing, defects and unused skills. A theatre in which the first case starts two hours late because the patient is still being shaved on the ward, the porter is unavailable and the consent is unsigned illustrates waiting, motion and defects, and is an ideal Lean project.

A **driver diagram** links the aim (on the left) to primary drivers (the main factors that influence it), secondary drivers and specific change ideas, providing a visual theory of change for the team.`
        },
        {
          title: 'Spread and sustainability',
          content: `Many successful projects fade when the enthusiastic resident rotates to another unit. Sustainability is more likely when the change is built into the system (a revised form, a standard stock, a protocol), when ownership rests with a permanent staff member such as a ward manager, when data continue to be collected and displayed, and when the change makes work easier rather than harder. Spread to other units benefits from sharing the story and the data, adapting rather than copying, and engaging local leaders.`
        }
      ]
    },
    {
      title: 'Measurement for Improvement',
      content: `Measurement for improvement differs from measurement for research. Research seeks new knowledge using large samples, fixed protocols and hypothesis testing; improvement seeks to know whether a change in a particular system is working, using small, frequent samples collected over time and displayed graphically.`,
      subsections: [
        {
          title: 'Types of measure',
          content: `A balanced set of measures for any project includes:

- **Outcome measures**: the effect on patients (for example, surgical site infection rate).
- **Process measures**: whether the system is working as planned (for example, the proportion of patients receiving timely antibiotic).
- **Balancing measures**: unintended effects elsewhere in the system (for example, theatre start delays caused by the new antibiotic routine, or increased antibiotic expenditure).

Each measure needs an operational definition: what exactly is counted, in whom, from what source, and how often. "Surgical site infection" might be defined by the CDC criteria within 30 days of surgery (90 days after some implant operations), identified at the first and second clinic visits.`
        },
        {
          title: 'Run charts and their rules',
          content: `A **run chart** plots a measure over time (for example, weekly) with the median as a centre line, and annotates when changes were made. It allows the team to see whether a change is followed by a real shift rather than random variation. Commonly used probability-based rules for detecting non-random signals (Perla, Provost and Murray) are:

| Rule | Signal of non-random variation |
| --- | --- |
| Shift | Six or more consecutive points all above or all below the median (points on the median are skipped) |
| Trend | Five or more consecutive points all going up or all going down |
| Too few or too many runs | The number of times the data line crosses the median is outside the expected range for the number of points |
| Astronomical point | A data point obviously different from the rest, agreed by people familiar with the process |

A run chart usually needs at least ten to twelve data points before these rules can be applied with confidence.

A **statistical process control (SPC) chart** adds upper and lower control limits, usually set at three standard deviations from the mean. Variation within the limits with no special pattern is **common cause variation**, inherent to the system; points outside the limits or specific patterns indicate **special cause variation**, from an identifiable source. Reacting to common cause variation as though it were special (for example, investigating every slightly worse week) is called tampering and usually makes performance worse.`
        },
        {
          title: 'Risk adjustment and outcome comparison',
          content: `Comparing outcomes between surgeons or hospitals is misleading unless case mix is taken into account; the surgeon who accepts the sickest patients will appear to have the worst results. Risk adjustment tools include the ASA physical status classification, the POSSUM and P-POSSUM scores, and the American College of Surgeons National Surgical Quality Improvement Program (ACS NSQIP), which collects risk-adjusted outcome data and has been associated with improvement in participating hospitals. The African Surgical Outcomes Study group derived the ASOS Surgical Risk Calculator, a simple tool intended for African settings. **Funnel plots** display each unit's outcome against its volume, with control limits that widen for small numbers, and are the preferred way to present comparative outcome data. **CUSUM charts** allow an individual surgeon to monitor cumulative outcomes during a learning curve.`
        }
      ]
    },
    {
      title: 'Clinical Audit, QI and Research',
      content: `Clinical audit is a quality improvement process that seeks to improve patient care and outcomes through systematic review of care against explicit criteria and the implementation of change. It is a professional obligation for surgeons and is required in most training programmes, including the dissertation and logbook expectations of the postgraduate colleges.`,
      subsections: [
        {
          title: 'The audit cycle',
          content: `1. **Choose a topic**: high volume, high risk, high cost, or an area of concern.
2. **Set standards**: explicit, evidence-based criteria and target levels, drawn from national or international guidelines (for example, "100% of patients undergoing clean-contaminated surgery should receive antibiotic prophylaxis within 60 minutes before incision", based on the WHO Surgical Safety Checklist; note that the WHO 2016 SSI guidelines set a wider window of up to 120 minutes, so the source of a standard must always be stated).
3. **Collect data**: on current practice, prospectively or retrospectively, using a pre-designed form and an adequate sample.
4. **Compare** performance with the standard.
5. **Implement change**: agree and introduce changes, often using PDSA cycles.
6. **Re-audit**: collect data again to see if practice has improved, closing the loop.

An audit that is never repeated is an incomplete audit; "closing the loop" is the step most often omitted and most often asked about.`
        },
        {
          title: 'Comparing audit, QI and research',
          content: `| Feature | Research | Clinical audit | Quality improvement |
| --- | --- | --- | --- |
| Question | What is the best practice? | Are we following best practice? | How can we improve our system? |
| Basis | Hypothesis | Standard | Aim and theory of change |
| Design | Fixed protocol, often comparison or randomisation | Measurement against standard | Iterative testing of changes |
| Sample | Calculated to give statistical power | Enough to reflect practice | Small, frequent samples over time |
| Generalisability | Intended to be generalisable | Local | Local, though lessons may spread |
| Treatment allocation | May allocate interventions | Never allocates | Changes apply to the whole system |
| Ethics | Formal ethics committee approval required | Usually institutional registration; ethics review not usually required | Usually local governance; ethics review if risk or publication intended, according to institutional policy |

Institutions differ on whether QI projects require formal ethics review, especially when publication is intended; the trainee should check the local research ethics committee's policy before starting. Projects can be reported using the SQUIRE 2.0 guidelines (Standards for Quality Improvement Reporting Excellence).`
        },
        {
          title: 'National confidential enquiries',
          content: `National confidential enquiries examine deaths or serious outcomes across a whole country to identify recurring system problems. Examples are the United Kingdom National Confidential Enquiry into Patient Outcome and Death (NCEPOD), which has produced influential reports on emergency surgery, out-of-hours operating and the deteriorating patient, and maternal death enquiries such as MBRRACE-UK. Nigeria has developed Maternal and Perinatal Death Surveillance and Response (MPDSR), which applies similar principles to maternal and perinatal deaths. Equivalent national structures for surgical deaths are not yet established, which makes departmental mortality review all the more important.`
        }
      ]
    },
    {
      title: 'Safety in Resource-Limited Settings',
      content: `The principles of safety are universal, but the hazards and the available defences differ. Much of the harm in Nigerian surgical care arises not from complex technology but from basic structural gaps, and many effective interventions are simple and inexpensive.`,
      subsections: [
        {
          title: 'Common structural hazards',
          content: `| Hazard | Effect on safety | Practical mitigations |
| --- | --- | --- |
| Erratic power supply | Loss of lighting, suction, monitoring and diathermy mid-operation; failure of blood bank and drug refrigeration | Uninterruptible power for monitors; head lamps; battery suction; checking generator fuel before lists; temperature logs for fridges |
| Shortage of monitoring equipment | Undetected hypoxia | Pulse oximetry for every anaesthetic (the Lifebox initiative supplies low-cost oximeters); manual observation charts |
| Out-of-pocket payment for consumables | Delays to surgery, omitted antibiotics, incomplete packs | Standard packs and emergency stock with later reimbursement; social work support; health insurance enrolment |
| Blood shortage | Delayed or cancelled surgery, death from untransfused haemorrhage | Preoperative anaemia correction, tranexamic acid where indicated, tourniquets and meticulous haemostasis, walking blood donor registers |
| Staff shortages and long hours | Fatigue errors, missed observations | Rota design limiting continuous duty, task sharing, prioritising observations of high-risk patients |
| Substandard and falsified medicines | Treatment failure, toxicity | Procurement from NAFDAC-registered suppliers, pharmacy verification, reporting suspected falsified products |
| Inadequate sterilisation | Surgical site infection, transmission of blood-borne infection | Autoclave validation with indicator tapes, documented cycles, adequate instrument sets |
| Paper records | Lost results, illegibility | Structured forms, carbon copies, results books, gradual digital adoption |

Many of these hazards are latent conditions created by funding and policy decisions. The resident cannot fix the national power grid, but can check that the generator has fuel before an emergency list, that a head lamp is available, and that a deteriorating patient's family has been told what to buy before night falls.`
        },
        {
          title: 'Affordable, high-yield interventions',
          content: `Interventions with good evidence and low cost include:

- Faithful use of the WHO Surgical Safety Checklist, with local additions.
- Pulse oximetry for every patient under anaesthesia and in recovery.
- Hand hygiene with locally produced alcohol-based hand rub, using the WHO formulation.
- Regular observations with a simple early warning score and escalation rules.
- Structured handover sheets.
- Standard antibiotic prophylaxis protocols.
- Morbidity and mortality meetings that lead to action.
- Simple audits with run charts displayed in the department.

Improvement in these settings depends heavily on local leadership and on engaging patients and families, who are often the most constant observers of a ward patient and can be taught to notice and report warning signs.`
        },
        {
          title: 'Traditional care and late presentation',
          content: `Patients frequently arrive after treatment by traditional bone setters, herbalists or patent medicine vendors, sometimes with complications such as gangrene from tight splints, infected scarification or delayed presentation of cancer. These are safety problems of the wider health system. Surgeons can contribute by documenting such cases systematically, engaging respectfully with communities and traditional practitioners, and advocating for referral pathways, while avoiding judgemental attitudes that discourage patients from coming to hospital at all.`
        }
      ]
    },
    {
      title: 'Special Patient Groups',
      content: `Some patients are at higher risk of harm because of physiology, communication barriers or the complexity of their care. The safety systems described above must be adapted for them.`,
      subsections: [
        {
          title: 'Children',
          content: `Children are particularly vulnerable to medication error because almost every dose is calculated from weight, many drugs are supplied in adult concentrations, and small absolute errors are large relative errors. Tenfold errors from misplaced decimal points are a classic and potentially fatal pattern, especially with opioids, paracetamol, gentamicin and intravenous fluids.

Safety measures include weighing every child on admission and recording the weight in kilograms on the chart, prescribing in milligrams per kilogram with the total dose also written, independent double checks for high-risk drugs and infusions, standard concentration tables, and paediatric-specific fluid protocols with careful monitoring of sodium and glucose. Paediatric early warning scores use age-specific normal ranges. The blood loss trigger in the WHO checklist for children is more than 7 mL/kg rather than 500 mL. Consent involves parents or guardians, with the child's assent where appropriate, and identification may rely on a parent because young children cannot state their name.`
        },
        {
          title: 'The elderly',
          content: `Older patients have less physiological reserve, more comorbidity and more medicines, and are at increased risk of postoperative delirium, falls, pressure injuries, dehydration, aspiration and adverse drug events. Safety measures include frailty assessment, structured medication review (including deprescribing where appropriate and checking for anticoagulants and antiplatelet agents before surgery), delirium screening and prevention (orientation, sleep, hydration, glasses and hearing aids, avoidance of unnecessary sedatives and catheters), early mobilisation and careful dosing of renally cleared drugs. Assessment of capacity for consent should be explicit and documented, without assuming incapacity on the basis of age.`
        },
        {
          title: 'Pregnancy',
          content: `Surgery in pregnancy carries risks to two patients. Every woman of reproductive age should have her pregnancy status established before surgery and before exposure to ionising radiation or teratogenic drugs, with a pregnancy test where there is doubt. Physiological changes in pregnancy (increased blood volume, physiological anaemia, tachycardia, reduced functional residual capacity and aspiration risk) can mask deterioration. Positioning with left lateral tilt after about 20 weeks' gestation avoids aortocaval compression. Obstetric input should be obtained, fetal monitoring planned according to gestation, and VTE prophylaxis considered because pregnancy is a prothrombotic state. Haemorrhage remains a leading cause of maternal death in Nigeria, and obstetric safety bundles and checklists apply the same principles described in this lecture.`
        },
        {
          title: 'Communication barriers and trainees',
          content: `Patients who do not speak the clinician's language, who have low health literacy, hearing impairment or cognitive impairment, are at greater risk of misidentification, invalid consent and missed warning symptoms. Trained interpreters are preferable to relatives, and consent discussions should use plain language and a "teach-back" check. Trainees themselves are a special group in safety terms: inexperience, fatigue and reluctance to call seniors are well-recognised contributors to error. Programmes should provide graded supervision, clear escalation expectations and limits on continuous duty hours.`
        }
      ]
    },
    {
      title: 'Professional, Ethical and Legal Duties',
      content: `Patient safety is not only a technical discipline but an ethical one. The surgeon has duties before, during and after harm.`,
      subsections: [
        {
          title: 'Consent as a safety process',
          content: `Valid consent requires that the patient has capacity, is adequately informed of the nature, purpose, benefits, material risks and alternatives (including no treatment), and gives consent voluntarily. The Montgomery judgement in the United Kingdom Supreme Court (2015) established that the surgeon must disclose risks that a reasonable person in the patient's position would consider significant, or that the particular patient would. Consent should be obtained by someone who can perform the procedure or has been trained to obtain consent for it, recorded clearly with the side and site written in full, and confirmed on the day of surgery. In Nigeria, the Code of Medical Ethics of the Medical and Dental Council of Nigeria sets out the duty to obtain informed consent and to respect patient autonomy.`
        },
        {
          title: 'Open disclosure and duty of candour',
          content: `When a patient has been harmed, the patient and family should be told honestly, promptly and compassionately. Open disclosure involves:

1. Acknowledging that something has gone wrong.
2. Apologising sincerely; an apology is not an admission of legal liability.
3. Explaining what happened as far as is known, without speculation or blame of colleagues.
4. Describing what is being done to treat the consequences.
5. Explaining what will be done to prevent recurrence and how the family will be kept informed.
6. Documenting the conversation in the notes.

Disclosure should be led by a senior clinician, in a private setting, with a nurse or colleague present and an interpreter where needed. In the United Kingdom, a statutory duty of candour applies; the ethical duty of honesty applies everywhere. Patients who are told the truth are generally less likely to pursue litigation than those who discover a concealed error later.`
        },
        {
          title: 'Responsibilities of the junior resident',
          content: `The junior resident contributes to safety daily by:

- Prescribing carefully and reviewing charts.
- Performing structured handover and documenting clearly.
- Checking identity, site and consent, and participating actively in the checklist.
- Recognising and escalating the deteriorating patient early.
- Knowing personal limits and calling for help without embarrassment.
- Reporting incidents and near misses.
- Participating in audit and QI projects, ideally completing at least one full cycle each year.
- Looking after personal health, rest and well-being, because a tired, burnt-out doctor is a latent condition in the system.`
        }
      ]
    }
  ],
  keyPoints: [
    `An adverse event is harm caused by medical management rather than disease; not every adverse event is due to error, and most errors do not cause harm.`,
    `Near misses are the most valuable and cheapest source of safety learning because they expose system weaknesses without a patient being injured.`,
    `Case-note review studies consistently show adverse events in roughly one in ten admissions in high-income countries, with a substantial proportion preventable; the burden in low- and middle-income countries is at least as great.`,
    `The African Surgical Outcomes Study found postoperative mortality about twice the global average, with almost all deaths after surgery, pointing to failure to rescue.`,
    `Reason distinguished errors (slips, lapses, mistakes) from violations, and active failures at the sharp end from latent conditions at the blunt end.`,
    `The Swiss cheese model explains harm as the alignment of weaknesses in several layers of defence; safety depends on multiple overlapping defences.`,
    `A just culture consoles human error, coaches at-risk behaviour and sanctions only reckless behaviour; the substitution test helps decide which applies.`,
    `SBAR, closed-loop communication, structured handover and briefings reduce communication failures, the commonest contributor to serious incidents.`,
    `The WHO Surgical Safety Checklist has three phases (sign in, time out, sign out); its benefit depends on genuine team engagement rather than ticking boxes.`,
    `Strong safety actions change the system (forcing functions, standardisation); education and reminders alone are weak actions.`,
    `The Model for Improvement asks three questions and tests change with small, rapid PDSA cycles, tracking outcome, process and balancing measures on run charts.`,
    `Clinical audit compares practice with an explicit standard and is incomplete until the loop is closed by re-audit.`,
    `In resource-limited settings, simple measures such as pulse oximetry, checklists, hand hygiene, early warning scores and functioning M&M meetings are high-yield.`
  ],
  examTips: [
    `When asked to define an adverse event, include the phrase "caused by medical management rather than the underlying disease", and contrast it with a near miss and a never event.`,
    `Draw the Swiss cheese model and illustrate it with a concrete surgical example in which several named defences failed; examiners reward application over recitation.`,
    `Quote the Haynes 2009 checklist figures accurately (deaths 1.5% to 0.8%, complications 11.0% to 7.0%) and mention the Ontario study that found no significant benefit, then explain why.`,
    `For any question on improving a service, structure the answer with the Model for Improvement: SMART aim, measures (outcome, process, balancing), change ideas and PDSA cycles.`,
    `In an RCA answer, always finish with actions ranked by strength, each with an owner and a deadline; avoid ending with "staff were retrained".`,
    `Be able to tabulate the differences between audit, QI and research, especially the basis (standard versus hypothesis versus aim) and ethics requirements.`,
    `Know the run chart rules (shift of six points, trend of five points) and the difference between common cause and special cause variation.`,
    `Do not invent Nigerian statistics; say that national data are limited and describe what single-centre studies and ASOS show.`
  ],
  clinicalPearls: [
    `A rising respiratory rate is one of the earliest and most sensitive signs of the deteriorating surgical patient, and it is the observation most often left blank.`,
    `If the count is wrong, the patient does not leave theatre until the item is found or a radiograph has excluded it.`,
    `Mark the site with an arrow or initials that remain visible after draping; an "X" can mean "this side" or "not this side".`,
    `Calculate the maximum local anaesthetic dose in milligrams and convert it to millilitres before you inject, especially in children and in large wound excisions.`,
    `Introduce yourself by name at every briefing and explicitly invite the team to speak up; you are lowering the barrier for the challenge that may save your patient.`,
    `When a patient is not following the expected course, take a diagnostic time-out and ask "what else could this be?" before attributing it to the obvious.`,
    `Write "units" in full, use a leading zero and never a trailing zero; tenfold errors kill children.`,
    `A rise in incident reports after a safety campaign usually reflects a better reporting culture, not more harm.`
  ],
  commonMistakes: [
    `Equating a complication with negligence, or assuming that an uneventful outcome means care was safe.`,
    `Ending an incident investigation by blaming the last person involved, without examining latent conditions.`,
    `Completing the WHO checklist retrospectively or silently, which turns a team communication tool into paperwork.`,
    `Running one large PDSA cycle across the whole hospital instead of small, rapid tests on one list or one ward.`,
    `Measuring only outcomes, which change slowly, without process measures or balancing measures.`,
    `Performing an audit without an explicit standard, or never re-auditing to close the loop.`,
    `Reacting to every point on a chart as though it were a signal (tampering with common cause variation).`,
    `Delaying the call to a senior because of fear of criticism, so that a treatable complication becomes a failure to rescue.`,
    `Avoiding disclosure after harm in the belief that apologising admits liability.`
  ],
  references: [
    `Kohn LT, Corrigan JM, Donaldson MS, eds. To Err Is Human: Building a Safer Health System. Washington, DC: National Academy Press; 2000.`,
    `Institute of Medicine. Crossing the Quality Chasm: A New Health System for the 21st Century. Washington, DC: National Academy Press; 2001.`,
    `Brennan TA, Leape LL, Laird NM, et al. Incidence of adverse events and negligence in hospitalized patients: results of the Harvard Medical Practice Study I. N Engl J Med. 1991;324(6):370–376.`,
    `Reason J. Human error: models and management. BMJ. 2000;320(7237):768–770.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med. 2009;360(5):491–499.`,
    `Urbach DR, Govindarajan A, Saskin R, Wilton AS, Baxter NN. Introduction of surgical safety checklists in Ontario, Canada. N Engl J Med. 2014;370(11):1029–1038.`,
    `Wilson RM, Michel P, Olsen S, et al. Patient safety in developing countries: retrospective estimation of scale and nature of harm to patients in hospital. BMJ. 2012;344:e832.`,
    `Biccard BM, Madiba TE, Kluyts HL, et al. Perioperative patient outcomes in the African Surgical Outcomes Study: a 7-day prospective observational cohort study. Lancet. 2018;391(10130):1589–1598.`,
    `Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386(9993):569–624.`,
    `World Health Organization. WHO Guidelines for Safe Surgery 2009: Safe Surgery Saves Lives. Geneva: WHO; 2009.`,
    `Langley GJ, Moen RD, Nolan KM, Nolan TW, Norman CL, Provost LP. The Improvement Guide: A Practical Approach to Enhancing Organizational Performance. 2nd ed. San Francisco: Jossey-Bass; 2009.`,
    `Vincent C. Patient Safety. 2nd ed. Chichester: Wiley-Blackwell; 2010.`,
    `Dindo D, Demartines N, Clavien PA. Classification of surgical complications: a new proposal with evaluation in a cohort of 6336 patients and results of a survey. Ann Surg. 2004;240(2):205–213.`,
    `Gawande AA, Studdert DM, Orav EJ, Brennan TA, Zinner MJ. Risk factors for retained instruments and sponges after surgery. N Engl J Med. 2003;348(3):229–235.`,
    `World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. Geneva: WHO; 2016.`,
    `World Health Organization. Global Patient Safety Action Plan 2021–2030: Towards Eliminating Avoidable Harm in Health Care. Geneva: WHO; 2021.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`
  ],
  selfAssessment: [
    {
      id: 'q1',
      question: `A man is listed for flexor tendon repair of the index finger. The theatre list states the left hand, but the consent form, the referral letter and the skin mark all indicate the right. At the time-out, before any skin preparation or incision, the scrub nurse notices the discrepancy; the team checks the notes and operates on the right hand. How is the theatre list error best classified?`,
      options: [
        `Adverse event`,
        `Near miss`,
        `No-harm incident`,
        `Never event`,
        `Complication`
      ],
      correctAnswer: 1,
      explanation: `A near miss is an error or hazard that is intercepted before it reaches the patient. Here the listing error was detected at the time-out before preparation or incision, so it never reached the patient. It is not an adverse event or complication because there is no injury. A no-harm incident means the error reached the patient without harm. It is not a never event because wrong-site surgery did not occur; the defences worked. It should still be reported, because near misses expose system weaknesses cheaply.`
    },
    {
      id: 'q2',
      question: `A resident intends to draw up 10 mL of normal saline flush but picks up an ampoule of potassium chloride stored in the same drawer, which has similar packaging. He realises before injecting it. In Reason's classification, what type of unsafe act was this?`,
      options: [
        `Knowledge-based mistake`,
        `Rule-based mistake`,
        `Routine violation`,
        `Slip`,
        `Lapse`
      ],
      correctAnswer: 3,
      explanation: `A slip is an attentional failure during a skilled, routine action: the plan (draw up saline) was correct but execution went wrong because of look-alike packaging. A lapse is a memory failure, such as omitting a step. Mistakes involve a wrong plan, either a misapplied rule or inadequate knowledge, which did not happen here. A violation is a deliberate departure from a rule. The strong system fix is to remove concentrated potassium from ward stock and separate look-alike products, not simply to tell staff to concentrate harder.`
    },
    {
      id: 'q3',
      question: `An investigation into a death from undetected postoperative haemorrhage finds that the ward had one nurse for 32 patients, the observation chart had no space for respiratory rate, the night resident covered three wards, and the blood bank refrigerator had been broken for four months. These findings are best described as:`,
      options: [
        `Latent conditions`,
        `Active failures`,
        `Routine violations`,
        `Knowledge-based mistakes`,
        `Special cause variation`
      ],
      correctAnswer: 0,
      explanation: `Latent conditions are weaknesses created by decisions at the blunt end of the system, such as staffing, design of forms and maintenance of equipment, which lie dormant until they combine with active failures. Active failures are unsafe acts by front-line staff with immediate effects. Violations are deliberate departures from rules, and knowledge-based mistakes are errors of planning by individuals. Special cause variation is a statistical concept from control charts. Identifying latent conditions is the purpose of root cause analysis because they can be corrected before the next patient is harmed.`
    },
    {
      id: 'q4',
      question: `A theatre nurse forgets to record a pack placed in the pelvis during an emergency laparotomy at 3 am. At review, three other experienced nurses state that they would probably have made the same omission under identical conditions of fatigue and staffing. Under a just culture approach, what is the most appropriate response?`,
      options: [
        `Formal disciplinary hearing for the nurse`,
        `Suspension pending a fitness-to-practise review`,
        `Written warning placed on the nurse's file`,
        `Mandatory retraining of the nurse in swab counts only`,
        `Console the nurse and redesign the counting system`
      ],
      correctAnswer: 4,
      explanation: `The substitution test is passed: peers in the same situation would likely have done the same, indicating human error arising from system conditions rather than recklessness. A just culture consoles human error and fixes the system, for example by introducing a whiteboard record of packs and protected counts at night. Disciplinary action, suspension or warnings are reserved for reckless behaviour and would discourage reporting. Retraining the individual alone is a weak action that ignores the fatigue and staffing factors identified.`
    },
    {
      id: 'q5',
      question: `In the study by Haynes and colleagues (2009) of the WHO Surgical Safety Checklist in eight hospitals worldwide, which result was reported after checklist introduction?`,
      options: [
        `No change in mortality but a fall in surgical site infection only`,
        `Mortality fell only in high-income hospitals`,
        `Mortality fell from 1.5% to 0.8% and complications from 11.0% to 7.0%`,
        `Complications fell but operating time increased by one hour`,
        `Mortality and complications both fell by more than 90%`
      ],
      correctAnswer: 2,
      explanation: `The Haynes study showed death rates falling from 1.5% to 0.8% and inpatient complications from 11.0% to 7.0%, with benefits seen in both high-income and low-income sites, so the option limiting benefit to high-income hospitals is wrong. The study did not report a mortality-neutral effect limited to infection, nor a one-hour increase in operating time; the checklist takes only a few minutes. A reduction above 90% would be implausible. Candidates should also know that later studies, such as Ontario 2014, were less positive.`
    },
    {
      id: 'q6',
      question: `A population study in Ontario found no significant fall in mortality after mandatory introduction of the surgical safety checklist. Which explanation best reconciles this with the earlier positive studies?`,
      options: [
        `The checklist increases mortality in high-income settings`,
        `The Ontario hospitals used a different anaesthetic technique`,
        `Benefit depends on genuine team engagement, and baseline rates were already low`,
        `Checklists only work in emergency surgery`,
        `The earlier studies were randomised and the Ontario study was not`
      ],
      correctAnswer: 2,
      explanation: `The checklist works through improved communication and teamwork; introducing a form by mandate does not guarantee behaviour change, and Ontario had low baseline complication rates and short follow-up after implementation. There is no evidence that the checklist increases mortality. Anaesthetic technique differences do not explain the finding. Benefit is not confined to emergency surgery. The Haynes study was a before-and-after design, not randomised, so the claim about design is factually wrong. The lesson is that how a checklist is used matters as much as whether it exists.`
    },
    {
      id: 'q7',
      question: `A day-two post-laparotomy patient becomes tachypnoeic and hypotensive. The junior resident calls the registrar. Which opening best follows the SBAR structure?`,
      options: [
        `"I am Dr Ade on Ward 6, calling about Mrs B, day two after laparotomy, who is hypotensive and tachypnoeic."`,
        `"Can you come quickly? Something is wrong with a patient."`,
        `"Mrs B had a colectomy two days ago for a volvulus that was diagnosed on a plain radiograph."`,
        `"I think she has an anastomotic leak; what antibiotic should I give?"`,
        `"Her blood pressure was 130/80 yesterday and 125/78 this morning."`
      ],
      correctAnswer: 0,
      explanation: `SBAR begins with the Situation: who is calling, from where, about which patient and what the immediate problem is. This orientates the receiver at once. A vague call for help gives no information to prioritise. Starting with background or with old observations delays the key message. Jumping to an assessment and a question omits situation and background, and does not make a clear recommendation about what is needed, such as a review within a stated time. After the situation, the caller gives background, assessment and a recommendation.`
    },
    {
      id: 'q8',
      question: `During the sign-out phase, the scrub nurse reports that one abdominal swab is unaccounted for. A search of the field, the floor and the bins does not find it. The abdomen has been closed. What is the most appropriate next step?`,
      options: [
        `Record the discrepancy and review the patient in clinic`,
        `Recount the swabs twice more and accept the second count`,
        `Transfer the patient to recovery and arrange ultrasound the next day`,
        `Reopen the abdomen immediately without imaging`,
        `Obtain an intraoperative radiograph before the patient leaves theatre`
      ],
      correctAnswer: 4,
      explanation: `When a count discrepancy is not resolved by searching, an intraoperative radiograph should be obtained before the patient leaves theatre; swabs used inside cavities should be radio-opaque. Simply recording the discrepancy or deferring to clinic risks a retained item with abscess or fistula. Repeated recounting does not locate a missing swab. Ultrasound the next day is unreliable and means a second anaesthetic. Reopening without imaging may be needed if the radiograph shows the swab, but imaging first localises it and avoids unnecessary re-exploration if it is elsewhere.`
    },
    {
      id: 'q9',
      question: `After an incident in which a patient with a documented penicillin allergy received amoxicillin–clavulanate, the review committee proposes several actions. Which is the strongest action according to the hierarchy of intervention effectiveness?`,
      options: [
        `A lecture on allergy checking at the next departmental meeting`,
        `A redesigned drug chart with a mandatory allergy box that must be completed before any prescription is valid`,
        `A poster in the treatment room reminding staff to check allergies`,
        `A memo from the medical director instructing doctors to be careful`,
        `A written warning to the prescribing doctor`
      ],
      correctAnswer: 1,
      explanation: `Redesigning the drug chart so that allergy status must be completed before prescribing is a form of standardisation and a forcing function, which changes the system and works regardless of individual memory. Lectures, posters and memos are weak actions because they depend on people remembering under pressure, and their effect fades. A written warning to the individual does nothing to prevent the next prescriber making the same error and discourages reporting. Strong actions should accompany any weaker educational measures in an action plan.`
    },
    {
      id: 'q10',
      question: `A resident wants to improve the proportion of emergency laparotomy patients who receive prophylactic antibiotics before incision. Which aim statement best follows the Model for Improvement?`,
      options: [
        `"To improve antibiotic use in surgery."`,
        `"To ensure all surgeons understand the importance of antibiotics."`,
        `"To prove that antibiotics reduce surgical site infection in our hospital."`,
        `"Within six months, at least 90% of emergency laparotomy patients will receive antibiotic within 60 minutes before incision."`,
        `"To eliminate all surgical site infections by next year."`
      ],
      correctAnswer: 3,
      explanation: `A good aim is specific, measurable, achievable, relevant and time-bound, stating how much, by when and for whom. The chosen option defines the population, the process measure, the target and the time frame. A general wish to improve antibiotic use is not measurable. Ensuring understanding is an educational intention rather than a measurable change in care. Proving that antibiotics reduce infection is a research question with an established answer. Eliminating all infections is unrealistic and therefore demotivating, and it ignores infections that are not preventable.`
    },
    {
      id: 'q11',
      question: `A team introduces a new preoperative antibiotic routine and tracks the proportion of patients receiving timely antibiotics and the surgical site infection rate. Which additional measure is the most appropriate balancing measure?`,
      options: [
        `Proportion of patients whose antibiotic time is recorded on the checklist`,
        `Proportion of patients with a documented allergy`,
        `Thirty-day surgical site infection rate`,
        `Delay to first-case start time in theatre`,
        `Number of residents attending the teaching session`
      ],
      correctAnswer: 3,
      explanation: `A balancing measure detects unintended consequences elsewhere in the system. If giving antibiotics in theatre delays the start of lists, the change may harm efficiency and access, so first-case start time is a sensible balancing measure. The infection rate is the outcome measure, already being tracked. Recording of antibiotic time and allergy documentation are process measures of the new routine itself rather than measures of harm elsewhere. Attendance at teaching is an activity measure that says nothing about the effects of the change. Balancing measures protect against improving one part of a system at the expense of another.`
    },
    {
      id: 'q12',
      question: `A run chart of weekly hand hygiene compliance has a median of 55%. After a new alcohol hand rub station is introduced, the next seven consecutive weekly points are all above the median. How should this be interpreted?`,
      options: [
        `Random common cause variation requiring no conclusion`,
        `A trend, because the points are above the median`,
        `An astronomical point requiring investigation`,
        `Too few runs, indicating poor data quality`,
        `A shift indicating non-random improvement`
      ],
      correctAnswer: 4,
      explanation: `Six or more consecutive points all on one side of the median is a shift, a signal of non-random variation; coinciding with the intervention, it suggests real improvement. It is not a trend, which requires five or more consecutive points all rising or all falling, irrespective of the median. An astronomical point is a single obviously different value. The runs rule concerns the number of crossings of the median and is not the best description of this pattern. Dismissing seven points above the median as random would ignore a recognised signal.`
    },
    {
      id: 'q13',
      question: `A statistical process control chart of monthly surgical site infection rates shows all points within the control limits with no pattern. The head of department wants an investigation every month the rate rises. What is the most appropriate advice?`,
      options: [
        `Investigate every rise because each indicates a special cause`,
        `The variation is common cause; improving the rate requires changing the system, not reacting to individual months`,
        `Stop collecting data because the process is stable`,
        `Narrow the control limits to one standard deviation to detect more problems`,
        `Report the surgeon operating in the worst month to the medical director`
      ],
      correctAnswer: 1,
      explanation: `Points within the control limits without special patterns represent common cause variation inherent to the system. Treating each fluctuation as a special cause is tampering, which wastes effort and often worsens performance. A stable process may still be performing at an unacceptable level, so the right response is system redesign, followed by continued monitoring. Stopping data collection would prevent recognition of future change. Narrowing limits artificially produces false alarms. Blaming the surgeon in the worst month ignores random variation and case mix.`
    },
    {
      id: 'q14',
      question: `A resident collects data on whether patients undergoing hernia repair received VTE risk assessment, compares the results with the hospital standard of 100%, presents the findings, introduces a sticker on the clerking sheet, and plans to collect data again in three months. This activity is best described as:`,
      options: [
        `A clinical audit cycle`,
        `A randomised controlled trial`,
        `A cohort study`,
        `A root cause analysis`,
        `A failure modes and effects analysis`
      ],
      correctAnswer: 0,
      explanation: `Clinical audit measures current practice against an explicit standard, implements change and re-audits to close the loop, exactly as described. A randomised trial allocates interventions to test a hypothesis. A cohort study follows exposed and unexposed groups to assess outcomes and generate generalisable knowledge. Root cause analysis investigates a specific incident retrospectively. Failure modes and effects analysis prospectively maps a process to anticipate failures. The planned re-audit is the step that distinguishes a complete audit from a single data collection exercise.`
    },
    {
      id: 'q15',
      question: `Which feature most reliably distinguishes research from clinical audit?`,
      options: [
        `Audit always requires a larger sample than research`,
        `Research is always retrospective and audit is always prospective`,
        `Research tests a hypothesis to generate generalisable knowledge, whereas audit measures practice against an existing standard`,
        `Audit always requires formal ethics committee approval, whereas research does not`,
        `Only research may be presented at a departmental meeting`
      ],
      correctAnswer: 2,
      explanation: `Research seeks new, generalisable knowledge by testing a hypothesis and may allocate treatments; audit asks whether practice meets an existing evidence-based standard. Audit samples are usually smaller and need only reflect practice. Either can be prospective or retrospective. Research requires formal ethics approval, while audit usually needs institutional registration but not full ethics review, so the ethics option reverses the truth. Both audit and research can be presented and published, so the last option is false.`
    },
    {
      id: 'q16',
      question: `A 60-year-old man dies on the second postoperative day after a laparotomy. Observations had shown a rising respiratory rate and falling urine output for eight hours before a doctor was called. In the African Surgical Outcomes Study, which pattern of mortality does this case best illustrate?`,
      options: [
        `Failure to rescue after a postoperative complication`,
        `Intraoperative death from anaesthetic error`,
        `Death from an unavoidable complication of disease`,
        `Death attributable to a wrong-site procedure`,
        `Death from a retained surgical item`
      ],
      correctAnswer: 0,
      explanation: `ASOS found that almost all deaths after surgery in African hospitals occurred postoperatively, suggesting that complications were not detected and treated early enough, which is failure to rescue. This case shows deterioration on observations for hours without escalation. Intraoperative death is uncommon in the ASOS data and does not fit this timeline. Labelling the death as unavoidable ignores the delay in response. Nothing suggests a wrong-site procedure or a retained item. Early warning scores and a culture of escalation are the targeted remedies.`
    },
    {
      id: 'q17',
      question: `A 5-year-old child weighing 18 kg is prescribed intravenous morphine. The order written is "morphine 1.8 mg IV", but the nurse reads it as 18 mg because the decimal point is faint. Which prescribing practice would most directly reduce this type of error?`,
      options: [
        `Prescribing all children's drugs by age rather than weight`,
        `Writing the dose per kilogram together with the total dose, and having high-risk doses independently double checked`,
        `Using only oral morphine in children`,
        `Prescribing morphine in micrograms with trailing zeros for clarity`,
        `Asking the parent to calculate the dose`
      ],
      correctAnswer: 1,
      explanation: `Tenfold errors are a classic paediatric hazard. Writing the dose per kilogram alongside the total dose makes an implausible total obvious, and an independent double check for opioids catches calculation and reading errors. Age-based dosing is less accurate than weight-based dosing. Restricting to oral morphine is clinically inappropriate for severe pain and does not address the error mechanism. Trailing zeros increase the risk of tenfold error ("1.0" read as "10"). Parents should be involved in care but not made responsible for dose calculation.`
    },
    {
      id: 'q18',
      question: `A plastic surgery resident plans to excise several lesions under local anaesthesia in a 50 kg woman using 1% lidocaine with adrenaline. Using the commonly quoted maximum dose of 7 mg/kg, what is the maximum volume she should inject?`,
      options: [
        `15 mL`,
        `20 mL`,
        `25 mL`,
        `35 mL`,
        `50 mL`
      ],
      correctAnswer: 3,
      explanation: `The maximum dose is 7 mg/kg multiplied by 50 kg, which equals 350 mg. A 1% solution contains 10 mg per mL, so 350 mg corresponds to 35 mL. The volume of 15 mL corresponds to 3 mg/kg, the commonly quoted limit for plain lidocaine without adrenaline. Twenty and 25 mL are below the limit and would be safe but are not the maximum. Fifty millilitres would deliver 500 mg, exceeding the limit and risking systemic toxicity. Lower doses are prudent in the elderly and in cardiac or hepatic disease.`
    },
    {
      id: 'q19',
      question: `During a root cause analysis of a wrong-site skin lesion excision, the team asks "why" repeatedly: the lesion was not marked; the marker pen was absent; theatre stock is ordered only monthly; the stores budget was cut. Which tool is being used?`,
      options: [
        `Failure modes and effects analysis`,
        `Statistical process control`,
        `Driver diagram`,
        `The five whys`,
        `Clavien–Dindo classification`
      ],
      correctAnswer: 3,
      explanation: `The five whys technique repeatedly asks why a problem occurred, moving from the immediate cause to deeper system causes, here reaching an organisational budget decision. Failure modes and effects analysis is prospective, mapping a process before failure. Statistical process control charts variation over time. A driver diagram links an aim to drivers and change ideas in improvement projects. The Clavien–Dindo system grades complications by severity. The five whys is often combined with a fishbone diagram in RCA to organise contributory factors.`
    },
    {
      id: 'q20',
      question: `A patient develops a postoperative wound infection that is treated by opening the wound at the bedside and daily dressings without antibiotics. According to the Clavien–Dindo classification, what grade is this complication?`,
      options: [
        `Grade I`,
        `Grade II`,
        `Grade IIIa`,
        `Grade IIIb`,
        `Grade IVa`
      ],
      correctAnswer: 0,
      explanation: `Clavien–Dindo grade I includes deviations from the normal course managed without pharmacological, surgical, endoscopic or radiological intervention; bedside opening of a wound infection is specifically allowed within grade I. Grade II would apply if antibiotics or transfusion were needed. Grade IIIa requires intervention without general anaesthesia beyond the bedside allowances, such as radiological drainage. Grade IIIb requires intervention under general anaesthesia. Grade IVa is a life-threatening complication requiring intensive care. Consistent grading allows comparison at morbidity meetings.`
    },
    {
      id: 'q21',
      question: `At the start of an operating list, the consultant introduces himself by first name, outlines the cases, and says: "If anyone sees anything that worries them, please say so; I would rather be stopped unnecessarily than make a mistake." Which concept is he primarily promoting?`,
      options: [
        `Production pressure`,
        `Deference to hierarchy`,
        `Situational violation`,
        `Normalisation of deviance`,
        `Psychological safety`
      ],
      correctAnswer: 4,
      explanation: `Psychological safety is the shared belief that it is safe to speak up, ask questions or admit mistakes. Explicitly inviting challenge and flattening hierarchy at the briefing increases the likelihood that a junior will raise a concern. Production pressure is the push to work faster, which this statement counters. Deference to hierarchy is what he is trying to reduce. A situational violation is a rule broken because circumstances make compliance difficult. Normalisation of deviance is the gradual acceptance of unsafe practice as normal, the opposite of what he is doing.`
    },
    {
      id: 'q22',
      question: `A junior nurse believes the wrong hand has been prepped. She says "Can I check the side?" and is ignored. Using the PACE graded assertiveness model, what should her next statement be?`,
      options: [
        `Remain silent and complete an incident report after the operation`,
        `"I think this may be the wrong side; the consent says left."`,
        `"Stop now, this is an emergency."`,
        `Leave theatre to call the hospital administrator`,
        `"Could the anaesthetist check the side when he has time?"`
      ],
      correctAnswer: 1,
      explanation: `PACE moves from Probe to Alert to Challenge to Emergency. Having probed without response, the next step is to Alert, stating the concern clearly with the evidence. Remaining silent allows a never event to proceed. Jumping straight to emergency language may be needed if the knife is about to be used, but the graded model escalates in steps and the alert usually comes first. Leaving theatre removes her from the situation at the critical moment. Deferring to the anaesthetist "when he has time" dilutes the concern and delays action.`
    },
    {
      id: 'q23',
      question: `A hospital introduces a new electronic incident reporting system and a campaign encouraging reporting. In the following six months the number of reported incidents doubles. What is the most likely interpretation?`,
      options: [
        `Patient safety has deteriorated markedly`,
        `Staff are making more errors because of the new system`,
        `Reporting culture has improved`,
        `The system is producing duplicate reports that should be deleted`,
        `The campaign should be stopped to reduce workload`
      ],
      correctAnswer: 2,
      explanation: `Incident reporting captures only a small fraction of actual incidents, so reporting rates mainly reflect willingness to report. A rise after a reporting campaign usually indicates a healthier reporting culture rather than more harm. Concluding that safety has deteriorated, or that staff make more errors, misreads the data in the absence of harm measures such as case-note review. Duplicate reports may occur but are unlikely to explain a doubling. Stopping the campaign would suppress learning. The hospital should also ensure feedback and visible action so reporting continues.`
    },
    {
      id: 'q24',
      question: `A unit's postoperative mortality rate is higher than the hospital average. The unit operates on the most comorbid, emergency patients referred from other states. What is the most appropriate method for comparing its outcomes fairly with other units?`,
      options: [
        `Rank units by crude mortality rate`,
        `Compare the number of deaths per year`,
        `Exclude emergency cases from the analysis`,
        `Use risk-adjusted outcomes displayed on a funnel plot`,
        `Compare length of stay only`
      ],
      correctAnswer: 3,
      explanation: `Fair comparison requires risk adjustment for case mix, for example using ASA grade or P-POSSUM, and a funnel plot shows each unit's outcome against its volume with control limits that widen for small numbers. Crude rates and absolute death counts penalise units that accept high-risk patients and large volumes. Excluding emergencies hides an important part of the workload and the highest-risk patients. Length of stay is a different outcome, also influenced by case mix, and does not address mortality.`
    },
    {
      id: 'q25',
      question: `A patient's ulnar nerve is injured during a surgical procedure because of an error in technique. Which response by the surgical team best reflects the principles of open disclosure?`,
      options: [
        `A senior surgeon meets the patient and family promptly in private, acknowledges what happened, apologises, explains the plan and documents the discussion`,
        `Tell the patient the numbness is a normal effect of anaesthesia and will settle`,
        `Avoid apologising because it would be an admission of legal liability`,
        `Ask the most junior resident to inform the patient at the next ward round`,
        `Wait until the patient asks directly before saying anything`
      ],
      correctAnswer: 0,
      explanation: `Open disclosure is prompt, honest and compassionate, led by a senior clinician in a private setting, with acknowledgement, a sincere apology, an explanation, a plan for treatment and prevention, and documentation. Misleading the patient about the cause is dishonest and unethical. An apology is not an admission of liability and is expected. Delegating disclosure to the most junior doctor is inappropriate and unsupportive. Waiting for the patient to ask places the burden on the injured person, and later discovery of concealment damages trust and increases the likelihood of complaint.`
    }
  ]
};

export default article;
