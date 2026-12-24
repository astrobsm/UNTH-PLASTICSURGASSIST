import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Communication and Teamwork in Surgery: Talking, Handing Over and Speaking Up Safely`,

  overview: `Most house officers arrive on a surgical firm believing that what keeps patients safe is knowledge and technical skill. Within a few weeks they discover that the patient who deteriorates unnoticed overnight, the drug given twice, the blood sample that was never sent, the wrong side marked for an amputation and the relative who storms the ward in anger rarely come from a lack of knowledge. They come from a message that was not sent, was sent to the wrong person, was sent at the wrong time, or was heard differently from the way it was meant. Communication is not a soft skill that sits beside clinical medicine; it is the medium through which every clinical decision reaches the patient.

Surgery magnifies this. A surgical patient is looked after by many people across many places in a short time: the admitting team in the emergency room, radiology, the laboratory, the blood bank, the anaesthetist, the scrub nurse, the recovery nurse, the ward nurse on three different shifts, the night house officer, the physiotherapist, the dietitian and the pharmacist. Every one of these transitions is a point at which information can be lost. Studies of surgical malpractice claims and incident reports from high-income countries have consistently found communication breakdown among the commonest contributing factors to harm, and handover between people and places is the single most dangerous moment within that.

This lecture treats communication and teamwork as clinical skills with a vocabulary, tools, an evidence base and standards that you can learn, practise and be assessed on. It starts with definitions and the human factors science that explains why capable people in good teams still make mistakes. It then works through the structured tools you will use daily as a house officer: SBAR for escalation, closed-loop communication and read-back for orders, I-PASS for handover, and graded assertiveness (CUS, PACE and the two-challenge rule) for speaking up across a hierarchy. It covers the WHO Surgical Safety Checklist and theatre briefings, written communication in notes, prescriptions, referrals and discharge summaries, and the use of phones and messaging applications. The second half deals with patients and families: informed consent within Nigerian law and practice, explaining things so that they are understood, breaking bad news with SPIKES, open disclosure when things go wrong, and handling anger and complaints. It closes with special groups (children, the elderly, pregnant women, patients who do not speak your language) and with practical adaptations for a busy teaching hospital where bleep systems may not exist, power and network fail, and a single house officer may cover several wards at night.

The goal is practical. By the end of your first year you should be able to hand over a ward safely in ten minutes, call a registrar at three in the morning with a message that gets the right response the first time, stop a procedure you believe is unsafe without destroying a working relationship, and sit with a family to explain that their father needs an amputation in a way they understand and remember.`,

  learningObjectives: [
    `Define communication failure, teamwork, situational awareness, shared mental model and psychological safety, and explain using the Swiss cheese model and Lingard's classification why communication failures cause surgical harm`,
    `Use SBAR (or ISBAR) to escalate a deteriorating surgical patient by telephone, including a clear request and an agreed time frame, and document the call`,
    `Give and receive a structured handover using I-PASS, including illness severity, an action list with owners and contingency plans, and receiver synthesis`,
    `Apply closed-loop communication, read-back and call-outs to verbal orders and emergencies, and explain their role in preventing medication and transfusion errors`,
    `Raise a safety concern across a hierarchy using graded assertiveness (PACE, CUS words, the two-challenge rule, DESC), and respond professionally when you are the one being challenged`,
    `Describe the three phases of the WHO Surgical Safety Checklist, the evidence for it, and the house officer's role in sign in, time out and sign out, team briefing and debriefing`,
    `Obtain and document informed consent consistent with the Nigerian National Health Act 2014 and the Medical and Dental Council of Nigeria code, and recognise when consent must be taken by someone more senior`,
    `Break bad news using SPIKES, disclose an adverse event openly, and de-escalate an angry patient or relative`,
    `Write clear clinical notes, prescriptions, referrals and discharge summaries, and use phones and messaging applications without breaching confidentiality`,
  ],

  sections: [
    {
      title: `Why Communication Is a Surgical Safety Issue`,
      content: `Every surgical intervention involves a chain of decisions and actions carried out by different people. A single broken link anywhere in that chain can harm the patient even when every individual is competent. Communication is how the links are joined.`,
      subsections: [
        {
          title: `Definitions You Need`,
          content: `- **Communication**: the transfer of information and meaning between people. It succeeds only when the receiver understands what the sender intended, not when the sender has spoken.
- **Communication failure**: information that is missing (never shared), misdirected (shared with the wrong person), mistimed (shared too late to act on), or misunderstood (shared but interpreted differently).
- **Team**: two or more people who interact dynamically and interdependently towards a shared goal, each with a defined role, for a limited time. A surgical team assembles and dissolves daily, often with members who have not worked together before.
- **Teamwork**: the knowledge, skills and attitudes that let a team perform as more than the sum of its members: communication, leadership, mutual support, situation monitoring and decision making.
- **Situational awareness**: perceiving what is happening, understanding what it means, and anticipating what will happen next.
- **Shared mental model**: a common understanding among team members of the patient, the plan, the roles and the likely problems.
- **Psychological safety**: a shared belief that it is safe to take interpersonal risks in the team, such as asking a question, admitting a mistake or raising a concern, without being humiliated or punished.
- **Human factors (ergonomics)**: the science of how people interact with each other, with equipment and with systems, and how to design work so that errors are less likely and less harmful.`,
        },
        {
          title: `What the Evidence Shows`,
          content: `The modern patient safety movement began with studies such as the Harvard Medical Practice Study and the Institute of Medicine report "To Err Is Human" (1999), which estimated that preventable adverse events caused tens of thousands of deaths a year in American hospitals and that most arose from faulty systems rather than bad individuals. Surgical patients account for a large share of adverse events, and roughly half of surgical adverse events are judged preventable in such studies.

Within surgery, the contribution of communication is well documented:

- Gawande and colleagues analysed errors reported by surgeons at three teaching hospitals and found communication breakdown to be a contributing factor in 43% of incidents.
- Greenberg and colleagues reviewed surgical malpractice claims and found that communication breakdowns contributed to a substantial proportion of harm; almost all were verbal, most involved just one sender and one receiver, and handovers and transfers of care were involved in a large share of them.
- Lingard and colleagues observed operating theatre conversations and found that about three in ten procedurally relevant exchanges failed in some way, and a third of these failures had immediately visible consequences such as delay, wasted resources or procedural error.
- Root cause analyses of sentinel events reported to the US Joint Commission have repeatedly listed communication among the leading contributing causes; the commonly quoted figure is around two thirds or more, although the exact proportion varies with year and method.

The lesson is not that surgeons talk badly. It is that complex care relies on many handoffs of information, and each handoff is vulnerable unless it is structured.`,
        },
        {
          title: `The Nigerian and West African Context`,
          content: `Reliable national data on communication-related adverse events in Nigeria do not exist, because incident reporting is not yet systematic in most hospitals and errors are often handled informally. You should not assume that the problem is smaller here; the conditions that make communication fail are, if anything, more common:

- High patient-to-doctor ratios and long continuous duty hours.
- A steep traditional hierarchy within medicine and between professions.
- Multiple languages on the same ward (English, Igbo, Hausa, Yoruba, Nigerian Pidgin and others) and variable health literacy.
- Paper records that are incomplete, illegible or physically elsewhere when needed.
- No hospital-wide bleep or paging system in many units, so juniors rely on personal mobile phones, airtime and network coverage.
- Results that travel by hand (porters, relatives or the house officer) rather than electronically.
- Families who are deeply involved in care and decisions, which is a strength but adds another audience for every message.

The WHO Surgical Safety Checklist pilot study included a low-income African site (Ifakara, Tanzania), and complications fell in the low- and middle-income sites as well as the high-income ones, which suggests that structured communication tools are at least as valuable in resource-limited settings as in wealthy ones.`,
        },
      ],
    },
    {
      title: `Human Factors: Why Good People in Good Teams Fail`,
      content: `Human factors science starts from an uncomfortable fact: errors are normal. Skilled, careful, well-meaning clinicians make predictable errors at predictable moments. Safety comes not from trying harder but from designing teams and systems that catch errors before they reach the patient.`,
      subsections: [
        {
          title: `The Swiss Cheese Model`,
          content: `James Reason described organisational accidents as the alignment of holes in several layers of defence. Each layer (a protocol, a checklist, a nurse's double check, a pharmacist's review, a senior's oversight) has weaknesses. Most of the time a hole in one layer is blocked by the next. Harm occurs when the holes line up.

Reason distinguished two kinds of failure:

- **Active failures**: unsafe acts by people at the sharp end, such as a slip, a lapse, a mistake or a violation of a rule.
- **Latent conditions**: problems built into the system, often long before, such as understaffing, confusing drug packaging, no handover time in the rota, or a culture in which juniors do not question seniors.

Communication tools are additional layers of cheese. A read-back catches the misheard dose; a time out catches the wrong side; a structured handover catches the forgotten potassium result. The point of a system approach is that when an error happens you ask "why did our defences fail?" rather than only "who made the mistake?"`,
        },
        {
          title: `Lingard's Four Types of Communication Failure`,
          content: `Lingard's observational study of theatre communication produced a simple classification that you can apply to any conversation on the ward.

| Failure type | What goes wrong | Surgical example |
|---|---|---|
| Occasion | Right information at the wrong time or place | Antibiotic prophylaxis is asked about after the incision has been made |
| Content | Information missing, inaccurate or ambiguous | "Give the usual dose of heparin" with no drug, dose or route |
| Audience | Key person absent or not addressed | Change of plan agreed without the anaesthetist in the room |
| Purpose | Aim of the exchange unclear or not achieved | Question asked "to the room" and nobody answers or acts |

When you notice a near miss, classify it. The classification points to the fix: occasion failures need fixed moments such as a time out; content failures need structured scripts; audience failures need named recipients; purpose failures need closed loops.`,
        },
        {
          title: `Situational Awareness and Its Loss`,
          content: `Endsley described three levels of situational awareness: perception (noticing the falling blood pressure), comprehension (understanding that it means haemorrhage) and projection (anticipating that the patient will arrest without intervention). Loss of situational awareness underlies many surgical disasters. Warning signs that you or your team are losing it include:

- Fixation on one task (the house officer struggling with a cannula while the patient's airway is obstructing).
- Confusion, or two people giving different instructions.
- Nobody flying the plane: everyone doing tasks, nobody watching the whole patient.
- Unexplained discrepancies (the monitor says one thing, the patient another) that are ignored.
- Violating a usual standard "just this once".
- Failure to meet an expected target (the urine output does not pick up, but the plan does not change).

The remedy is to step back, say aloud what you see ("Can I just summarise where we are?"), and re-establish the shared mental model.`,
        },
        {
          title: `Cognitive Bias, Fatigue and Stress`,
          content: `Human cognition takes shortcuts that are usually helpful and occasionally lethal.

| Bias | Description | Ward example |
|---|---|---|
| Anchoring | Sticking to the first impression | Post-operative tachycardia labelled "pain" despite falling urine output |
| Confirmation bias | Seeking evidence that supports your view | Reading the normal haemoglobin, ignoring that it was taken before the bleed |
| Authority gradient | Deferring to seniority over evidence | Nurse does not question a tenfold dose because a consultant wrote it |
| Diagnostic momentum | A label gains certainty as it is passed on | "Known alcoholic, just confused" repeated at every handover in a patient with hypoglycaemia |
| Premature closure | Stopping the search once one answer is found | Fracture found, the splenic injury missed |
| Framing effect | Decision changed by how information is presented | "Just a drain query" delays review of a haemorrhaging patient |

Fatigue impairs performance in ways similar to alcohol intoxication: sustained wakefulness degrades attention, memory and judgement, and tired people are poor judges of their own impairment. Acute stress narrows attention (tunnel vision) and makes people revert to habitual behaviour. Neither is a moral failing. A useful self-check before a shift or a difficult task is the TeamSTEPPS "I'M SAFE" mnemonic: Illness, Medication, Stress, Alcohol and drugs, Fatigue, Eating and elimination.`,
        },
      ],
    },
    {
      title: `Crew Resource Management and Teamwork Models`,
      content: `Crew Resource Management (CRM) arose in aviation in the late 1970s after investigations showed that most air crashes were due not to mechanical failure or poor flying skill but to failures of communication, leadership and decision making in the cockpit. Its core idea is that the whole crew is responsible for safety and that juniors have a duty, not merely a right, to speak up. Healthcare adapted CRM into several frameworks; the two you will meet most often are TeamSTEPPS and the Non-Technical Skills for Surgeons (NOTSS) system.`,
      subsections: [
        {
          title: `Core Principles of CRM in Surgery`,
          content: `1. Leadership that is explicit, inclusive and adaptable: the leader sets the plan, assigns roles and invites input.
2. Structured communication using standard scripts so that messages are complete and unambiguous.
3. A shared mental model, established at a briefing and updated when things change.
4. Situation monitoring and cross-checking: every team member watches the patient and each other.
5. Mutual support: offering and accepting help, redistributing workload, and giving feedback.
6. Assertive speaking up with a flattened hierarchy for safety matters.
7. Planning, briefing and debriefing as routine, not only after disasters.
8. Workload management, including recognising and declaring overload.

In the Veterans Health Administration in the United States, introduction of a structured Medical Team Training programme based on CRM (briefings, debriefings and checklists) across many hospitals was associated with a significant reduction in surgical mortality compared with hospitals that had not yet started the programme.`,
        },
        {
          title: `TeamSTEPPS Tools at a Glance`,
          content: `TeamSTEPPS (Team Strategies and Tools to Enhance Performance and Patient Safety) was developed by the US Agency for Healthcare Research and Quality with the Department of Defense. It organises teamwork into four teachable skills, each with practical tools.

| Skill | Purpose | Tools |
|---|---|---|
| Communication | Exchange information clearly and completely | SBAR, call-out, check-back (closed loop), I-PASS handover |
| Leadership | Organise the team, set goals, share the plan | Brief, huddle, debrief |
| Situation monitoring | Keep track of the patient, team, environment and progress | STEP review, cross-monitoring, I'M SAFE |
| Mutual support | Help each other and resolve conflict | Task assistance, feedback, CUS, two-challenge rule, DESC script |

You do not need to memorise the whole curriculum. You do need to use SBAR, check-back, handover, CUS and the two-challenge rule fluently.`,
        },
        {
          title: `Non-Technical Skills for Surgeons (NOTSS)`,
          content: `NOTSS was developed by Yule, Flin and colleagues at the University of Aberdeen with the Royal College of Surgeons of Edinburgh. It describes the behaviours that distinguish safe surgeons beyond their hand skills and is used for feedback and assessment.

| Category | Elements |
|---|---|
| Situation awareness | Gathering information, understanding information, projecting and anticipating future state |
| Decision making | Considering options, selecting and communicating an option, implementing and reviewing decisions |
| Communication and teamwork | Exchanging information, establishing a shared understanding, coordinating team activities |
| Leadership | Setting and maintaining standards, supporting others, coping with pressure |

Related tools exist for anaesthetists (ANTS) and scrub practitioners (SPLINTS). The value of these frameworks for a house officer is the vocabulary: when your registrar says your situational awareness slipped during the trauma call, you can ask which element and what you should have done.`,
        },
      ],
    },
    {
      title: `Structured Communication Tools for Daily Work`,
      content: `Structured communication tools work by making messages predictable. The receiver knows what is coming and in what order, so missing items are obvious and the important part (the request) is not lost. They feel artificial at first and quickly become natural.`,
      subsections: [
        {
          title: `SBAR and ISBAR`,
          content: `SBAR was adapted from US Navy submarine communication for healthcare by Kaiser Permanente. ISBAR adds an explicit "Identify" step, which matters on the telephone.

| Element | Content | Example (night call to surgical registrar) |
|---|---|---|
| Identify | Who you are, where you are, who the patient is | "This is Dr Okafor, house officer on Ward 4, calling about Mrs Eze, 64, bed 12." |
| Situation | Why you are calling, in one sentence | "She is hypotensive with a falling urine output, and I am worried she is bleeding." |
| Background | Relevant history only | "She had a right hemicolectomy this morning. She is on enoxaparin prophylaxis." |
| Assessment | Your findings and what you think is happening | "BP 86/50, pulse 124, NEWS2 score is high, abdomen distended, drain has 400 mL of fresh blood. I think this is intra-abdominal haemorrhage." |
| Recommendation | What you want and by when | "I have sent a crossmatch for four units and started fluid. I need you to review her within fifteen minutes." |

Key rules for using SBAR well:

- Prepare before you dial: have the chart, observations, drug chart and latest results in front of you.
- Lead with the situation. Seniors listening at night decide in the first fifteen seconds how worried to be.
- Give numbers, not adjectives: "systolic 86" not "a bit low".
- State your assessment even if you are unsure; "I don't know what is wrong, but I am worried" is a legitimate assessment.
- Always make a specific request with a time frame: come and see, advise on a drug, accept a transfer, or agree to a plan.
- Close the loop: read back the plan you have been given and agree when you will call back.
- Document the call: time, who you spoke to, what was said and the agreed plan.`,
        },
        {
          title: `Closed-Loop Communication and Read-Back`,
          content: `Closed-loop communication has three steps:

1. The sender gives a clear, specific message, addressed to a named person.
2. The receiver repeats it back (check-back).
3. The sender confirms that it is correct, or corrects it.

Example during a resuscitation: "Nurse Ada, please give 1 g of tranexamic acid intravenously over ten minutes." "Giving 1 g of tranexamic acid IV over ten minutes." "Correct." When the task is complete: "Tranexamic acid is in." This last step, reporting completion, is what turns a loop into a closed loop.

Closed loops are essential for verbal drug orders, transfusion, changes of plan in theatre and any emergency. They also prevent the commonest emergency failure, the instruction shouted to the room that nobody takes ownership of. Address people by name or role ("You in the blue scrubs, please call the blood bank and tell me when it is done").

Read-back is a related standard for receiving critical results by telephone: write the result down, read it back to the caller including the patient's name and hospital number, and document who called and when. Laboratory staff in many Nigerian hospitals will phone critical results directly to the ward; the person who answers must take ownership and pass the result to a doctor.`,
        },
        {
          title: `Call-Outs, Huddles and Thinking Aloud`,
          content: `- **Call-out**: stating critical information aloud to the whole team so that everyone hears it at once. "Airway is clear. Breath sounds equal. Pulse is 140, BP 70 systolic." Used in trauma, cardiac arrest and theatre.
- **Huddle**: a brief, focused regrouping in the middle of a task or shift to update the plan. On a ward, a two-minute huddle at the start of a night shift between the house officer and the nurse in charge to identify the sickest patients is one of the highest-yield habits you can form.
- **Thinking aloud**: when a leader verbalises reasoning ("I think the bleeding is from the spleen; if the pressure doesn't respond to two units, we are going to theatre"), team members can anticipate, prepare and correct errors in reasoning.
- **Summarising**: every few minutes in an emergency, the leader states the current position and plan. This catches the team member who missed a step.`,
        },
        {
          title: `Positive Patient Identification`,
          content: `Wrong-patient errors (the wrong blood given, the wrong result acted on, the wrong patient taken to theatre) are communication failures between you, the patient and the system. The WHO patient safety solutions recommend using at least two identifiers, such as full name and date of birth or hospital number, and never the bed number or ward location.

- Ask the patient to state their name and date of birth; do not ask "Are you Mr Okeke?", because a drowsy, deaf or anxious patient may simply say yes.
- Check the spoken identity against the wristband, the request form and the sample label at the bedside, every time.
- Label blood samples at the bedside, immediately after taking them, from the patient in front of you; never pre-label tubes or label a batch at the nurses' station.
- For unconscious or unidentified trauma patients, use the hospital's temporary identity system (for example "Unknown male" with a unique number) and keep it until formal identity is confirmed.
- Be especially careful with patients who share a surname or a similar name on the same ward; tell the nurses and flag it on the handover list.

Mislabelled or wrong-patient samples remain a leading cause of ABO-incompatible transfusion, which is almost always preventable.`,
        },
      ],
    },
    {
      title: `Clinical Handover`,
      content: `Handover (handoff) is the transfer of professional responsibility and accountability for some or all aspects of care for a patient, or group of patients, to another person or team on a temporary or permanent basis. In surgery, handovers happen between shifts, between doctors and nurses, between theatre and recovery, recovery and ward, emergency room and ward, ward and intensive care, and from hospital to home or a referring facility. Each one is a point of vulnerability.`,
      subsections: [
        {
          title: `What Goes Wrong at Handover`,
          content: `Common handover failures are predictable:

- Omission of pending results or tasks ("the potassium was never chased").
- No statement of how sick the patient is, so the incoming doctor triages wrongly.
- No contingency plan ("if her pressure drops, what then?").
- Handover done in a corridor, during a ward round, or by a brief note left on the nurses' station.
- Handover given to a doctor who is not the one actually on call.
- Patients missed because the list was out of date or patients were boarded on other wards.
- Handover of opinions as facts ("she's fine, just anxious"), which then propagates as diagnostic momentum.
- The receiver accepts handover passively, without asking questions or summarising.

The I-PASS study, a multicentre trial in American paediatric residency programmes published in 2014, found that introducing a structured handover bundle (mnemonic, training, a printed handover document and a faculty development programme) was associated with a 23% reduction in medical errors and a 30% reduction in preventable adverse events, without increasing handover time substantially.`,
        },
        {
          title: `The I-PASS Structure`,
          content: `| Element | Content | Example |
|---|---|---|
| Illness severity | Stable, "watcher" or unstable | "Watcher: first night after laparotomy for perforated typhoid ileum." |
| Patient summary | Diagnosis, operation, key events, current state | "Day one after repair; on ceftriaxone and metronidazole; tachycardic but improving; urine 40 mL per hour." |
| Action list | Tasks for the next shift, with owners and timings | "Check the 10 pm potassium; if under 3.0, give replacement per protocol." |
| Situation awareness and contingency | What might happen and what to do | "If urine output falls below 0.5 mL/kg/h for two hours, give a 500 mL Hartmann's bolus and call the registrar." |
| Synthesis by receiver | Receiver summarises and asks questions | "So I will check the potassium, watch urine output, and call if she is oliguric. Anything else?" |

The illness severity category drives the order: unstable and watcher patients are handed over first, in person, at the bedside where possible.`,
        },
        {
          title: `Running a Safe Handover Session`,
          content: `1. Fix a time and place, protected from interruption, with the same list for everyone.
2. Use a written or printed handover list that includes every inpatient, including outliers on other wards and patients in theatre or intensive care.
3. Start with unstable and watcher patients; walk to them if possible.
4. For each patient, give I-PASS. For stable patients with no tasks, a single line is enough.
5. Allocate every task to a named person with a time.
6. The receiver repeats back tasks and contingencies.
7. Finish by asking: "Is there anyone else I should know about? Any patient you are worried about who is not on the list?"
8. Update the list in the morning and hand back to the day team, including what happened overnight and what remains undone.

**Theatre to recovery to ward**: the anaesthetist and surgeon should hand over to the recovery nurse together, covering the procedure, findings, blood loss, fluids, drugs given (especially analgesia, antiemetics, antibiotics and anticoagulants), drains and catheters, and specific instructions. The post-operative note and orders must travel with the patient. Many post-operative errors come from instructions given verbally in theatre that never reached the ward.

**Interhospital transfers and referrals in**: when a patient arrives from another facility, ask for the referral letter, any images and the actual drug chart. Phone the referring clinician if anything is unclear. Never assume that a drug "was given before transfer" without documented evidence.`,
        },
      ],
    },
    {
      title: `Escalation: Calling for Help Effectively`,
      content: `A house officer's most important safety behaviour is recognising when a patient is beyond their competence and calling for help early and clearly. Most in-hospital cardiac arrests are preceded by hours of abnormal observations; the failure is usually not in detecting the abnormality but in escalating it and acting on it.`,
      subsections: [
        {
          title: `When to Call`,
          content: `Call a senior (registrar, or consultant where the system requires) when:

- An early warning score reaches the threshold set in your hospital's escalation policy. The Royal College of Physicians NEWS2 system asks for an urgent ward-based review when any single parameter scores 3, an urgent response by a clinician competent in acute illness when the aggregate score is 5 or more (the key threshold), and an emergency response, usually involving the critical care outreach or resuscitation team, when the aggregate score is 7 or more.
- You suspect a surgical complication needing a decision about re-operation: haemorrhage, anastomotic leak, compartment syndrome, flap compromise, limb ischaemia, wound dehiscence or bowel obstruction.
- The patient is not responding to your first-line treatment within the expected time.
- You are unsure, out of your depth, or being asked to do something beyond your competence.
- A nurse or relative is very worried, even if you are not. Their concern is a clinical sign.
- A patient wishes to leave against medical advice, or there is a significant complaint or safeguarding concern.

Some units in Nigerian hospitals do not use formal early warning scores. In that case use simple physiological triggers agreed with your unit, for example: respiratory rate above 24 or below 8, oxygen saturation below 92% on air in a patient without chronic lung disease, systolic pressure below 90, heart rate above 130, new confusion, or urine output below 0.5 mL/kg/h for two consecutive hours.`,
        },
        {
          title: `Barriers to Escalation and How to Overcome Them`,
          content: `| Barrier | What you think | Better response |
|---|---|---|
| Fear of looking incompetent | "They'll think I can't cope" | Seniors are far more troubled by juniors who did not call |
| Fear of disturbing a tired senior | "It's 3 am, maybe it can wait" | The rota exists for this; a short SBAR call takes two minutes |
| Previous bad reaction | "Last time I was shouted at" | Escalate anyway; report the behaviour later through the right channel |
| Uncertainty about the diagnosis | "I don't know what to say" | Say you are worried and describe the numbers; diagnosis is the senior's job too |
| Normalisation | "Post-op patients are always a bit tachycardic" | Explain every abnormal sign, or escalate it |
| Unclear on-call arrangements | "I don't know who is on" | Keep an updated call rota and phone list; ask the switchboard or nursing supervisor |

If the first senior you call does not respond, or gives advice you believe is unsafe, escalate further: to the next senior on call, then the consultant. This is not disloyalty; it is your professional duty under the Medical and Dental Council of Nigeria code and the principle that the patient's safety comes first.`,
        },
        {
          title: `After the Call`,
          content: `Document what you saw, whom you called, at what time, what advice was given and what you did. If you were told to wait or "observe", agree a specific review time and a threshold at which you will call again ("If the systolic stays below 90 after the bolus, I will call you back in thirty minutes"). Then do it. If the senior has said they will come, and has not arrived within the agreed time while the patient is worsening, call again.

When a patient deteriorates and the plan changes, tell the nurse looking after the patient directly, update the handover list and, where appropriate, tell the family.`,
        },
      ],
    },
    {
      title: `Speaking Up: Hierarchy and Psychological Safety`,
      content: `Hierarchy in surgery has a purpose. In an emergency someone must lead, and experience matters. The danger is the authority gradient: when the gap between the most senior and the most junior person is so steep that juniors cannot question decisions, errors that they see go uncorrected. Aviation investigations have documented crashes in which a junior officer noticed the problem and hinted at it but did not state it plainly. Surgical theatres have had the same experience with wrong-site surgery, retained swabs and drug errors.`,
      subsections: [
        {
          title: `Psychological Safety`,
          content: `Amy Edmondson's research on work teams showed that teams with higher psychological safety report more errors, not because they make more but because they talk about them, and they learn faster. In healthcare, psychologically safe teams are those in which a house officer can say "I don't understand" or "I think we may have the wrong side" without fear.

Leaders build psychological safety by:

- Introducing themselves and learning team members' names.
- Explicitly inviting concerns at the briefing: "If anyone sees anything they are not happy with, please say so; I would rather hear it."
- Thanking people who speak up, even when the concern turns out to be unfounded.
- Admitting their own uncertainty and mistakes.
- Responding to error with curiosity rather than blame.

Incivility destroys psychological safety and directly impairs clinical performance. A simulation study of neonatal intensive care teams found that teams exposed to mild rudeness from an outside "expert" performed worse in both diagnosis and procedures than teams that were not. Shouting at a nurse does not make a theatre safer; it makes the next error less likely to be reported.`,
        },
        {
          title: `Graded Assertiveness: PACE and CUS`,
          content: `Graded assertiveness frameworks give you escalating levels of challenge so that you can match the strength of your words to the seriousness of the risk.

| Level | PACE step | Example in theatre |
|---|---|---|
| 1 | Probe | "Can I check which side we are operating on? The marking is on the left." |
| 2 | Alert | "I'm concerned: the consent form and the X-ray both say right." |
| 3 | Challenge | "I'm not comfortable proceeding until we confirm the side." |
| 4 | Emergency | "Stop. This is a safety issue. We must not incise until the side is confirmed." |

The TeamSTEPPS CUS words are a short form of the same idea, recognised in many institutions as a signal that must not be ignored:

- **C**: "I am **concerned** about..."
- **U**: "I am **uncomfortable** with..."
- **S**: "This is a **safety** issue."

When "safety issue" is said, the team should stop and listen. A related phrase from some institutions is "stop the line", borrowed from manufacturing.`,
        },
        {
          title: `Two-Challenge Rule, DESC and Advocacy-Inquiry`,
          content: `**Two-challenge rule**: if you raise a concern and it is dismissed, state it a second time, clearly. If it is still ignored and you believe the patient is at risk, you are obliged to take stronger action: involve the next level of authority (the consultant, the anaesthetist in charge, the theatre manager). The person challenged has a duty to acknowledge the concern.

**DESC script** for resolving conflict, ideally in private and after the event if the risk is not immediate:

- **D**escribe the specific situation or behaviour, with facts.
- **E**xpress how it makes you feel or what your concern is.
- **S**uggest an alternative.
- **C**onsequences: state what will happen, framed in terms of team goals and patient safety.

**Advocacy-inquiry** combines a clear statement of your observation with genuine curiosity about the other person's reasoning: "I noticed the potassium is 2.6 and we're about to induce. I'm worried about arrhythmias. Can you help me understand the plan?" It invites explanation rather than defensiveness and is especially useful when you may be missing information that the senior has.`,
        },
        {
          title: `When You Are the One Being Challenged`,
          content: `As you become more senior, others will challenge you. How you respond determines whether they will do it again when it matters.

1. Stop and listen. Do not continue the task while the person is speaking.
2. Thank them: "Thank you for raising that."
3. Check the facts with them, out loud.
4. If they are right, correct the course and say so. If they are wrong, explain why without belittling them.
5. Afterwards, reinforce the behaviour: "That was the right thing to do."

Never punish a good-faith challenge, even if it caused delay. A culture in which juniors fear speaking up will eventually harm one of your patients.`,
        },
      ],
    },
    {
      title: `Theatre Communication: The WHO Checklist`,
      content: `The WHO Surgical Safety Checklist was introduced in 2008 as part of the "Safe Surgery Saves Lives" campaign. It is a communication tool before it is a list of checks: its purpose is to make sure that the whole team talks to each other at three critical moments, that every member knows the plan and each other's names, and that anyone can raise a concern.`,
      subsections: [
        {
          title: `The Evidence`,
          content: `In the pilot study published by Haynes and colleagues in the New England Journal of Medicine in 2009, the checklist was introduced in eight hospitals in eight cities, including high-income and low- and middle-income settings (Toronto, London, Seattle, Auckland, Amman, New Delhi, Manila and Ifakara in Tanzania). Across the sites, the rate of major complications in non-cardiac surgery fell from 11% to 7% and in-hospital mortality fell from 1.5% to 0.8% after introduction.

Later studies have been more mixed. A large population study from Ontario (Urbach and colleagues, 2014) found no significant change in outcomes after mandatory adoption, and the difference is widely attributed to how the checklist is used: when it is read out as a tick-box exercise without engagement, it does little; when it is used as a genuine team conversation led by the surgeon, it helps. Compliance and attitude matter more than the paper.`,
        },
        {
          title: `The Three Phases`,
          content: `| Phase | Timing | Key communication content |
|---|---|---|
| Sign in | Before induction of anaesthesia | Identity, site, procedure and consent confirmed with the patient; site marked; anaesthesia safety check done; pulse oximeter working; known allergy; difficult airway or aspiration risk; risk of blood loss over 500 mL (7 mL/kg in children) with IV access and blood available |
| Time out | Before skin incision | Team members introduce themselves by name and role; surgeon, anaesthetist and nurse confirm patient, site and procedure; antibiotic prophylaxis given within the last 60 minutes; anticipated critical events from surgeon, anaesthetist and nursing; essential imaging displayed |
| Sign out | Before the patient leaves theatre | Nurse confirms the name of the procedure recorded; instrument, swab and needle counts correct; specimen labelled (read aloud with the patient's name); equipment problems; key concerns for recovery and post-operative management |

Many hospitals, including Nigerian teaching hospitals, have locally modified checklists. The WHO encourages local adaptation, but the three pauses and the team conversation should remain.`,
        },
        {
          title: `The House Officer's Role in Theatre`,
          content: `- Make sure that the patient arrives in theatre with a completed and correctly filled consent form, a marked site where relevant, the case notes, imaging, the latest results and grouped and crossmatched blood when needed.
- Mark the site yourself only if you have been trained and authorised to do so, and only while the patient is awake and able to confirm.
- During the time out, introduce yourself by name and role. It sounds trivial; it is what allows the scrub nurse to address you directly later.
- If anything in the time out does not match what you know (side, procedure, allergy), say so immediately.
- At sign out, check that the operation note and post-operative instructions are written clearly and will travel with the patient.
- Know where the specimen is going and who will follow up the histology report. Unreported histology is a classic latent failure.`,
        },
        {
          title: `Briefings and Debriefings`,
          content: `A **team briefing** at the start of the theatre list lets the whole team discuss every patient on the list before the first patient arrives: the order, the expected difficulties, equipment needed, blood requirements, the likely duration, special positioning and any staffing issues. Briefings reduce delays from missing equipment and reduce unexpected surprises during cases.

A **debriefing** at the end of the list asks three questions: What went well? What could have gone better? What will we do differently next time? It should also capture equipment faults and incidents for reporting. Debriefing after a critical event, such as an intra-operative death or a massive haemorrhage, also supports staff wellbeing; a "hot" debrief immediately after and a more formal "cold" debrief days later are both useful.`,
        },
      ],
    },
    {
      title: `Written and Electronic Communication`,
      content: `Much of a house officer's communication is written: case notes, drug charts, request forms, referrals, operation notes dictated by seniors, and discharge summaries. Written communication outlasts you; the person reading it may be on another shift, in another hospital or in a court of law years later.`,
      subsections: [
        {
          title: `Clinical Notes`,
          content: `Every entry should state the date, time, your name and designation, and be signed. Use a recognisable structure (for example SOAP: subjective, objective, assessment, plan). Write the plan as specific actions with owners: "Repeat FBC at 6 pm; house officer to review result" rather than "monitor". Record conversations with seniors, nurses and families, including what was said and agreed. Do not write derogatory remarks about patients, relatives or colleagues; patients have a right to access their records and notes are used in disciplinary and legal proceedings.

If you make an error in the notes, draw a single line through it so that it is still legible, write the correction, and sign and date it. Never remove pages, use correction fluid or add retrospective entries without clearly labelling them as such with the actual time of writing.`,
        },
        {
          title: `Prescriptions and Dangerous Abbreviations`,
          content: `Prescribing errors are among the commonest communication errors in hospitals. Write legibly in capitals where handwriting is poor, use generic names, and avoid abbreviations that are known to cause harm.

| Avoid | Risk | Write instead |
|---|---|---|
| U or IU | Misread as 0 or 4, causing tenfold insulin errors | "units" in full |
| µg or mcg | Misread as mg (a thousandfold error) | "micrograms" in full |
| Trailing zero (5.0 mg) | Misread as 50 mg | 5 mg |
| Naked decimal (.5 mg) | Misread as 5 mg | 0.5 mg |
| OD or QD | Misread as other frequencies or "right eye" | "once daily" |
| SC or SQ | Misread as "SL" (sublingual) or "5 every" | "subcutaneous" |
| Drug name abbreviations (MS, MSO4) | Morphine or magnesium sulphate confusion | Full generic names |

Verbal orders should be avoided except in genuine emergencies; when used, they must be read back and written up by the prescriber as soon as possible.`,
        },
        {
          title: `Referrals, Requests and Discharge Summaries`,
          content: `A referral is an SBAR in writing. State who the patient is, why you are referring them, the relevant background, what you have found and done, and the specific question you want answered and how urgently. "Kindly see and manage" is not a question. Include your name and how to contact you.

Investigation request forms should carry clinical information that lets the radiologist or pathologist answer the real question: "Right iliac fossa pain, raised white cell count, query appendicitis; pregnancy test negative" is far more useful than "abdominal pain".

The discharge summary is the handover to the patient's next doctor, often a general practitioner, a referring hospital or the patient themselves. It should include the diagnosis, the operation and date, significant complications, drugs on discharge with any changes and the reasons, results pending at discharge and who will follow them up, wound and drain care, follow-up appointments, and warning signs that should prompt return. Give the patient a copy in plain language.`,
        },
        {
          title: `Phones, WhatsApp and Confidentiality`,
          content: `In many Nigerian hospitals, mobile phones and messaging applications such as WhatsApp have become the de facto communication system between team members. They are fast and convenient, and they carry real risks.

- **Confidentiality**: patient information and images on personal phones may be lost, forwarded or seen by others. The Nigeria Data Protection Act 2023 treats health information as sensitive personal data requiring a lawful basis and appropriate safeguards. Share only what is necessary, use initials or hospital numbers rather than full names where possible, never post identifiable images in large groups, and delete clinical images once they are in the official record. Obtain consent for clinical photography.
- **Urgency**: a message is not an escalation. Never send a deteriorating patient's details by text and assume they have been read. If it is urgent, call; if there is no answer, call again or escalate.
- **Documentation**: advice given by message must be transcribed into the notes with the time and name of the sender.
- **Ambiguity**: written messages lose tone. Avoid sarcasm, jokes and anything you would not want read aloud at a disciplinary hearing.
- **Professionalism**: do not discuss patients or colleagues on public social media, even anonymously.`,
        },
      ],
    },
    {
      title: `Communicating With Patients and Families`,
      content: `Good communication with patients improves adherence, satisfaction, recovery and trust, and reduces complaints and litigation. Patients judge doctors largely on whether they felt listened to and whether they understood what was happening. Surgical patients are often frightened, in pain and overwhelmed, and they may be meeting the house officer more often than any other doctor.`,
      subsections: [
        {
          title: `Core Consultation Skills`,
          content: `- **Prepare**: know the patient's name and history before you walk in; find a private space where possible; sit down.
- **Introduce yourself**: name and role every time. "I am Dr Bello, one of the doctors in Dr Nwosu's surgical team."
- **Open with questions**: "What do you understand about why you are here?" and listen without interrupting for the first minute.
- **Use plain language**: say "a tube into the bladder" rather than "catheter", "cancer" rather than "neoplasm", "the bowel leaked" rather than "anastomotic dehiscence".
- **Chunk and check**: give information in small pieces and check understanding after each.
- **Teach-back**: ask the patient to explain in their own words. "So that I know I explained properly, can you tell me what will happen tomorrow?" Teach-back tests your explanation, not the patient.
- **Summarise and plan**: agree next steps and when you will return.
- **Non-verbal communication**: eye contact appropriate to the culture, a calm posture, and attention to your own face when you see a frightening wound.`,
        },
        {
          title: `Language, Interpreters and Health Literacy`,
          content: `On a single ward at UNTH you may meet patients who speak Igbo only, Hausa only, Pidgin, or English with limited medical vocabulary. Using a relative as interpreter is common but problematic: relatives may filter information, answer for the patient, or be the very people the patient wishes to keep things from. For consent and bad news, a trained interpreter or a neutral member of staff who speaks the language is better. Speak to the patient, not the interpreter, use short sentences, and check understanding with teach-back through the interpreter.

Low health literacy is common and invisible. Patients may nod and agree without understanding. Diagrams, models, written instructions in the patient's language and demonstrations (for example of wound care) improve understanding. Ask about cultural and religious beliefs that may affect decisions, such as attitudes to blood transfusion, amputation or burial of an amputated limb, and address them respectfully.`,
        },
        {
          title: `The Family's Role in Nigerian Practice`,
          content: `Decision making in many Nigerian families is collective; patients may defer to spouses, elders or children, and families may expect to receive information first. Respect this, but remember that the competent adult patient is the person whose consent is required and who has a right to information about their own condition. Ask the patient early: "Who would you like us to talk to about your care? Is there anything you would prefer we did not share?"

Families also need a named contact, regular updates and a clear explanation of what they can do to help (buying drugs and consumables, donating blood, providing food). Financial constraints are a major barrier to surgical care in Nigeria; discussing costs openly and early, and involving the social welfare unit where available, prevents abandonment of treatment and conflict later.`,
        },
      ],
    },
    {
      title: `Informed Consent as a Communication Process`,
      content: `Consent is a process of communication, not a signature. The consent form is evidence that the conversation took place; it is not the consent itself. A signed form without understanding is not valid consent.`,
      subsections: [
        {
          title: `Legal and Ethical Framework in Nigeria`,
          content: `- The **National Health Act 2014** requires that health care providers inform users of their health status, the range of diagnostic procedures and treatment options available, the benefits, risks, costs and consequences of each option, and their right to refuse treatment, in a language the user understands where reasonably practicable.
- The **Medical and Dental Council of Nigeria Code of Medical Ethics** requires informed consent for examination and treatment and treats failure to obtain it as professional misconduct.
- Courts in many common-law jurisdictions have moved towards a patient-centred standard of disclosure. The UK Supreme Court in Montgomery v Lanarkshire Health Board (2015) held that doctors must disclose material risks: risks to which a reasonable person in the patient's position would attach significance, or to which this particular patient would. Nigerian courts are not bound by this decision, but it represents the international direction of good practice and is reflected in professional guidance.

For consent to be valid the patient must have capacity, be adequately informed and give it voluntarily, without coercion.`,
        },
        {
          title: `Who Should Take Consent`,
          content: `The person taking consent should be capable of performing the procedure or have been specifically trained to obtain consent for it, and must understand the indications, alternatives, risks and benefits well enough to answer the patient's questions. House officers are frequently asked to "get the consent form signed" for major operations they have never seen. That is unsafe. You may appropriately take consent for procedures you perform yourself (cannulation, catheterisation, simple wound suturing) and, where local policy allows and you have been trained, for common procedures. For major or complex operations, amputations, procedures with significant risk of disfigurement or death, and patients with difficult decisions, consent should be taken by the operating surgeon or a senior delegated member of the team. It is professional, not insubordinate, to say: "I do not know enough about this operation to consent the patient; could you speak to them, or go through it with me first?"`,
        },
        {
          title: `What the Conversation Must Cover`,
          content: `1. The diagnosis and the nature of the problem in plain language.
2. The proposed procedure, what it involves and the type of anaesthesia.
3. The intended benefits and the likelihood of achieving them.
4. Common risks and serious risks, including those specific to the patient, with numbers where known.
5. Reasonable alternatives, including doing nothing, and their risks and benefits.
6. What recovery will look like: hospital stay, drains, stoma, time off work, rehabilitation.
7. Additional procedures that may become necessary (for example a stoma, blood transfusion, conversion to open surgery) and whether the patient consents to them.
8. Costs where the patient will bear them.
9. The patient's right to ask questions, take time and change their mind.

Document the key points discussed, the risks explained and the patient's questions, not just "risks explained".`,
        },
        {
          title: `Consent in Special Situations`,
          content: `| Situation | Approach |
|---|---|
| Emergency, patient lacks capacity | Treat in the patient's best interests to save life or prevent serious harm; inform family; document reasons and involve seniors |
| Child (under 18 under the Child Rights Act 2003; not yet domesticated in every state, so follow hospital policy) | Consent from a parent or legal guardian; involve the child in discussion appropriate to age and maturity, and seek their assent |
| Emergency in a child with no parent available | Life- or limb-saving treatment in the child's best interests; document and inform seniors and hospital management |
| Refusal of blood (for example Jehovah's Witnesses) | Explore and document refusal in detail; competent adults may refuse; plan blood-sparing strategies; seek senior and legal advice for children |
| Patient with fluctuating capacity | Seek consent when capacity is best; involve family; document assessment |
| Pregnancy | The woman is the decision maker; discuss risks to both mother and fetus; involve obstetric team |
| Language barrier | Use an interpreter; document their name and that the explanation was interpreted |

Capacity is decision specific. A patient has capacity if they can understand the relevant information, retain it long enough to decide, weigh it in the balance, and communicate a decision.`,
        },
      ],
    },
    {
      title: `Difficult Conversations`,
      content: `Some conversations are hard for everyone: delivering a cancer diagnosis, explaining that a limb cannot be saved, telling a family that their relative has died, disclosing that a complication was caused by an error, or facing an angry relative at the nursing station. House officers are often present for, and sometimes lead, these conversations. Structured approaches make them safer for patients and less damaging for doctors.`,
      subsections: [
        {
          title: `Breaking Bad News: SPIKES`,
          content: `SPIKES was described by Baile, Buckman and colleagues for oncology and is now used widely.

| Step | What to do | Example phrases |
|---|---|---|
| Setting | Private room, sit down, phone silenced, nurse present, ask who the patient wants with them | "Would you like your wife to be here while we talk?" |
| Perception | Find out what the patient already knows or suspects | "What have you been told about the results so far?" |
| Invitation | Ask how much they want to know | "Would you like me to explain the results in detail?" |
| Knowledge | Give a warning shot, then the news in small pieces in plain language | "I'm afraid the news is not good. The biopsy shows cancer." |
| Emotions | Recognise and respond to emotion with empathy; allow silence | "I can see this is a shock. Take your time." |
| Strategy and summary | Agree a plan and next steps; check understanding | "Let's talk about what happens next." |

Practical tips: never deliver bad news in a corridor or on a ward round with the patient lying behind a curtain; avoid euphemisms (say "died", not "we lost him"); do not give false reassurance or precise survival times you cannot justify; and arrange follow-up so the patient knows when they will next see the team. In Nigerian practice families sometimes ask doctors to withhold a diagnosis from the patient; explore their concerns respectfully, but the competent patient's right to know their own diagnosis generally prevails unless they choose not to know.`,
        },
        {
          title: `Open Disclosure After an Adverse Event`,
          content: `When something goes wrong, patients want to know what happened, why, what is being done about it, and that it will not happen to someone else. Many litigation claims arise because patients felt deceived rather than because of the harm itself. Several jurisdictions now impose a statutory duty of candour; in all of them, professional guidance expects openness.

Steps in disclosure:

1. Make the patient safe first and tell your senior.
2. Agree with the consultant who will lead the conversation; it should usually be a senior clinician.
3. Meet the patient (and family if the patient wishes) promptly, in private.
4. Explain the facts known so far, in plain language, without speculation or blaming colleagues.
5. Say sorry. An apology is not an admission of legal liability; "I am sorry this has happened to you" is always appropriate.
6. Explain what will be done to put things right and to investigate.
7. Offer a named contact and further meetings.
8. Document the conversation and report the incident through the hospital's reporting system.

Never alter records after an adverse event. It turns a clinical incident into a disciplinary and possibly criminal matter.`,
        },
        {
          title: `Managing Anger and Complaints`,
          content: `Anger usually comes from fear, loss of control, perceived disrespect, delay or poor information. A simple memory aid (not a formally validated model) is CALM:

- **Contain** the situation: move to a private space, stay calm, sit down, keep a safe distance and an exit route, and involve a colleague or security if there is any threat.
- **Acknowledge** the emotion: "I can see you are very upset that the operation was cancelled again."
- **Listen** without interrupting or arguing; let the person finish.
- **Move forward**: explain what you can do, what you cannot, and agree next steps.

Do not become defensive or blame other departments. Apologise for the experience even if you were not responsible. If a formal complaint is made, inform your consultant, cooperate with the hospital's complaints process and write a factual statement promptly. If you are threatened or assaulted, your safety comes first; report it.`,
        },
      ],
    },
    {
      title: `Interprofessional Teamwork on the Surgical Ward`,
      content: `A surgical patient is cared for by nurses, anaesthetists, pharmacists, physiotherapists, dietitians, laboratory scientists, radiographers, porters, social workers and many others. Effective teams understand each other's roles, respect each other's expertise and share information routinely.`,
      subsections: [
        {
          title: `Working With Nurses`,
          content: `Nurses spend far more time with patients than doctors do, notice deterioration first, and are often the most experienced people on the ward at night. House officers who build good relationships with nurses get better information and earlier warnings.

- Introduce yourself to the nurse in charge at the start of every shift and agree how they will contact you.
- Do a joint ward safety huddle on night shifts: which patients are sickest, which tasks are pending.
- When a nurse calls with a concern, assume it is real until you have seen the patient.
- Tell the nurse looking after a patient about any change in plan, new drug or investigation directly; do not rely on the notes alone.
- Respect nursing expertise in wound care, pressure area care, fluid balance monitoring and stoma care.
- Resolve disagreements privately and professionally; escalate unresolved safety concerns through both medical and nursing lines.`,
        },
        {
          title: `Anaesthetists, Pharmacists and Laboratories`,
          content: `- **Anaesthetists**: involve early in sick, elderly or complex patients. Tell them about bleeding risk, anticoagulants, airway concerns, fasting status and comorbidities when booking a case. Emergency cases need direct conversation, not just a name on a list.
- **Pharmacists**: valuable for drug interactions, renal and hepatic dose adjustment, antibiotic stewardship and availability. A pharmacist's query about your prescription is a safety layer, not an insult.
- **Laboratory and blood bank**: label samples correctly at the bedside, fill request forms completely, and phone for urgent results rather than waiting. Mislabelled blood samples are a major cause of ABO-incompatible transfusion; the bedside identity check is a communication between you, the patient and the laboratory.
- **Radiology**: discuss urgent imaging directly with the radiologist and give the clinical question.
- **Physiotherapy, dietetics and social welfare**: involve early in major surgery, burns, amputations and long stays. Their plans should be part of the ward round discussion.`,
        },
        {
          title: `The Ward Round as a Team Event`,
          content: `The ward round is the main daily team communication event. A safe ward round has the nurse caring for each patient present, a clear structure for each review, decisions stated aloud and recorded, tasks allocated to named people, and a final review of the task list. The house officer usually documents the round and is responsible for completing tasks. Write the plan as the round proceeds, read back any changes to the drug chart, and before the round ends check the job list aloud with the team: "So the jobs are: CT for bed 4, chase the culture for bed 7, consent for bed 9 by the registrar, discharge bed 12." Daily goals sheets or checklists for each patient improve the reliability of rounds.`,
        },
      ],
    },
    {
      title: `Special Groups, Special Settings and Limited Resources`,
      content: `Communication must adapt to the patient in front of you and to the setting in which you work.`,
      subsections: [
        {
          title: `Children and Adolescents`,
          content: `Speak to the child as well as the parent, using words the child understands. Young children are reassured by the presence of a parent and by simple honest explanations ("This will feel like a pinch"). Adolescents should be offered time alone with the doctor and their views taken seriously; they may disclose information (pain, drug use, abuse, pregnancy) they would not reveal in front of parents. Safeguarding concerns, such as injuries inconsistent with the history, must be escalated to your senior and documented carefully; communication failures between professionals are a recurring finding in inquiries into child deaths from abuse.

Dosing errors are more common in children because doses are weight based. State the child's weight in every prescription and handover, and use read-back for any verbal order involving a paediatric dose.`,
        },
        {
          title: `Elderly Patients and Those With Cognitive Impairment`,
          content: `Older patients may have hearing or visual impairment, cognitive impairment or delirium, and may be accompanied by relatives with differing views. Face the patient, speak clearly at a moderate pace, make sure hearing aids and glasses are in place, and reduce background noise. Screen for delirium after surgery and tell the family that sudden confusion is a medical problem, not "old age". Assess capacity for each decision rather than assuming incapacity because of age. Involve the family in discharge planning early, because many older patients will need support at home.`,
        },
        {
          title: `Pregnant Women`,
          content: `Pregnant women with surgical problems (appendicitis, trauma, breast lumps, burns) need joint care with obstetrics. Communicate clearly between teams about who is leading care, fetal monitoring, drug safety and positioning. Tell the woman about the risks to her and to the pregnancy, including the risks of delaying necessary surgery and imaging; fear of radiation commonly leads to harmful delays. Remember that the mother's health is the best protection for the fetus.`,
        },
        {
          title: `Emergencies and Mass Casualty Situations`,
          content: `In emergencies communication must be short, structured and directed. The team leader should be clearly identified (ideally standing back, not doing procedures), roles assigned by name, findings called out, and orders given with closed loops. Noise must be controlled; only the leader and the person reporting should speak at once. In mass casualty events, such as road traffic crashes involving buses, building collapses and civil unrest, which are tragically frequent in Nigeria, the hospital major incident plan defines communication lines. Know your role, report to the designated area, use triage tags and written records, and avoid using personal phones for anything other than essential coordination.`,
        },
        {
          title: `Resource-Limited Settings: Practical Adaptations`,
          content: `Most communication tools were designed in well-resourced hospitals with bleep systems, electronic records and reliable power. They work just as well without them, with some adaptations.

| Problem | Practical solution |
|---|---|
| No paging system | Maintain an up-to-date, printed on-call phone list on every ward; agree a backup contact |
| Phone network failure or no airtime | Agree a fallback (switchboard, porter, nursing supervisor); some units fund a shared call phone |
| Power failure at night | Keep a torch and charged phone; written handover lists remain readable |
| Paper records that go missing | Keep a ward handover book; summarise key events in the patient-held record or folder |
| Results carried by hand | Record who collected the result and when; set a deadline to chase |
| Multiple languages | Keep a list of staff who speak each language; use them as interpreters |
| No formal incident reporting | Raise incidents at departmental morbidity and mortality meetings; document in the notes |
| Single house officer covering many wards | Prioritise by illness severity; ask nurses to batch non-urgent calls; escalate unmanageable workload |

The structured tools (SBAR, I-PASS, read-back, the WHO checklist) require no technology and no money. They are among the most cost-effective safety interventions available in any setting.`,
        },
        {
          title: `Learning From Incidents`,
          content: `A team that does not talk about its mistakes cannot learn from them. Morbidity and mortality meetings, held regularly in most Nigerian surgical departments, should focus on systems and communication, not individual blame. When presenting a case, ask: what information was available, who knew it, who needed it, and why did it not reach them in time? Introduce simple incident reporting on your ward if none exists, and close the loop by telling staff what changed as a result.

As a house officer you can contribute by reporting near misses, auditing handover quality, auditing checklist compliance, and proposing small improvements such as a standard handover sheet. These are also excellent starting points for your first audit or quality improvement project.`,
        },
        {
          title: `Looking After the Team`,
          content: `Burnout, depression and stress are common among house officers and impair communication, empathy and safety. Know your limits, take breaks when possible, eat and drink, and seek help early. Support colleagues who are struggling; a quiet word after a difficult shift matters. After a serious adverse event, the clinicians involved are often described as "second victims"; they benefit from support, debriefing and fair treatment. Many hospitals have counselling services; your consultant and the residency coordinator can also help.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Communication failures are among the commonest contributing factors in surgical adverse events; handovers and transfers of care are the most vulnerable moments.`,
    `Errors are normal human behaviour; safety comes from layered defences (Swiss cheese model) and system design, not from blaming individuals.`,
    `Lingard's four failure types (occasion, content, audience, purpose) point to specific fixes: fixed moments, structured scripts, named recipients and closed loops.`,
    `SBAR (or ISBAR) structures escalation: identify, situation, background, assessment and a specific recommendation with a time frame.`,
    `Closed-loop communication (message, check-back, confirmation, report of completion) prevents misheard and unowned orders, especially in emergencies.`,
    `I-PASS handover begins with illness severity, includes an action list with owners and contingency plans, and ends with synthesis by the receiver.`,
    `Graded assertiveness (PACE, CUS words, two-challenge rule) lets anyone stop unsafe practice; "this is a safety issue" must stop the team.`,
    `Psychological safety and civility improve performance; rudeness measurably degrades team clinical performance.`,
    `The WHO Surgical Safety Checklist (sign in, time out, sign out) is a team conversation; its benefit depends on genuine engagement rather than ticking boxes.`,
    `Consent is a process of communication; it must be taken by someone who understands the procedure, and include material risks and alternatives in language the patient understands.`,
    `Breaking bad news follows SPIKES; after an adverse event, open disclosure with an apology is expected and is not an admission of liability.`,
    `Written communication (notes, prescriptions, referrals, discharge summaries, messages) must be dated, signed, unambiguous and free of dangerous abbreviations; never alter records after an incident.`,
  ],

  examTips: [
    `In questions about a deteriorating patient, the best answer usually combines immediate assessment with escalation using a structured tool and a specific request; "continue to observe" without a review time is rarely correct.`,
    `Know the three phases of the WHO checklist and what belongs to each: antibiotic confirmation and team introductions are in the time out, counts and specimen labelling in sign out, airway and blood loss risk in sign in.`,
    `Be able to expand SBAR, I-PASS, SPIKES, CUS, PACE, DESC and I'M SAFE; examiners often ask for one element in the wrong order to test understanding.`,
    `For consent questions, focus on capacity, adequate information including material risks and alternatives, voluntariness, and who is competent to take consent; a signature alone is never the answer.`,
    `When asked about an error, the best response sequence is patient safety first, inform senior, open disclosure and apology, incident report, and learning; options that involve altering notes or concealing are always wrong.`,
    `In hierarchy scenarios, the correct option usually involves voicing the concern clearly and escalating if it is dismissed, not silence and not confrontation in front of the patient.`,
    `Remember the landmark evidence: Haynes 2009 for the WHO checklist and Starmer 2014 for I-PASS handover; know the direction of effect rather than over-precise numbers.`,
  ],

  clinicalPearls: [
    `Before any phone call to a senior, write the one-sentence situation statement and the specific request on paper; it focuses the call and prevents rambling.`,
    `A nurse saying "I'm worried about this patient" is a clinical sign as reliable as a vital sign; go and look.`,
    `The receiver of a handover owns the outcome; if the handover was incomplete, ask questions until it is not.`,
    `"Watcher" patients, who are not yet unstable but could become so, cause most overnight surprises; hand them over face to face with explicit contingency plans.`,
    `Introduce yourself by name at the time out; people who know your name will speak to you, and you to them, when something goes wrong.`,
    `Teach-back tests your explanation, not the patient's intelligence; if they cannot explain it back, explain it differently.`,
    `A message sent is not a message received; for anything urgent, phone and close the loop.`,
    `"I'm sorry this has happened" costs nothing, is not an admission of liability, and prevents many complaints from becoming lawsuits.`,
  ],

  commonMistakes: [
    `Calling a senior without a clear request, so the call ends with "keep an eye on it" and no time for re-review.`,
    `Handing over in a corridor from memory without a written list, leaving out pending results and outlying patients.`,
    `Taking consent for a major operation you do not understand, or treating the signed form as the consent itself.`,
    `Shouting instructions to the room in an emergency without naming who should act, so nobody does.`,
    `Staying silent when you notice something wrong in theatre because the surgeon is senior, or hinting instead of stating the concern clearly.`,
    `Using dangerous abbreviations such as "U" for units or "mcg" on drug charts.`,
    `Sending clinical photographs and identifiable details on large WhatsApp groups, or treating a message as an escalation.`,
    `Breaking bad news on a busy ward round, in a corridor or using euphemisms that leave the family unsure what was said.`,
    `Responding defensively to a complaint or an angry relative, or blaming another department.`,
    `Altering or adding to notes after an adverse event without clearly labelling the late entry.`,
  ],

  references: [
    `World Health Organization. WHO Guidelines for Safe Surgery 2009: Safe Surgery Saves Lives. Geneva: WHO; 2009.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med 2009;360:491–499.`,
    `Starmer AJ, Spector ND, Srivastava R, et al. Changes in medical errors after implementation of a handoff program. N Engl J Med 2014;371:1803–1812.`,
    `Gawande AA, Zinner MJ, Studdert DM, Brennan TA. Analysis of errors reported by surgeons at three teaching hospitals. Surgery 2003;133:614–621.`,
    `Greenberg CC, Regenbogen SE, Studdert DM, et al. Patterns of communication breakdowns resulting in injury to surgical patients. J Am Coll Surg 2007;204:533–540.`,
    `Lingard L, Espin S, Whyte S, et al. Communication failures in the operating room: an observational classification of recurrent types and effects. Qual Saf Health Care 2004;13:330–334.`,
    `Reason J. Human error: models and management. BMJ 2000;320:768–770.`,
    `Urbach DR, Govindarajan A, Saskin R, Wilton AS, Baxter NN. Introduction of surgical safety checklists in Ontario, Canada. N Engl J Med 2014;370:1029–1038.`,
    `Kohn LT, Corrigan JM, Donaldson MS, eds. To Err Is Human: Building a Safer Health System. Institute of Medicine. Washington, DC: National Academy Press; 2000.`,
    `Endsley MR. Toward a theory of situation awareness in dynamic systems. Hum Factors 1995;37:32–64.`,
    `Neily J, Mills PD, Young-Xu Y, et al. Association between implementation of a medical team training program and surgical mortality. JAMA 2010;304:1693–1700.`,
    `Edmondson A. Psychological safety and learning behavior in work teams. Administrative Science Quarterly 1999;44:350–383.`,
    `Baile WF, Buckman R, Lenzi R, et al. SPIKES: a six-step protocol for delivering bad news: application to the patient with cancer. Oncologist 2000;5:302–311.`,
    `Yule S, Flin R, Paterson-Brown S, Maran N, Rowley D. Development of a rating system for surgeons' non-technical skills. Med Educ 2006;40:1098–1104.`,
    `Riskin A, Erez A, Foulk TA, et al. The impact of rudeness on medical team performance: a randomized trial. Pediatrics 2015;136:487–495.`,
    `Royal College of Physicians. National Early Warning Score (NEWS) 2: Standardising the assessment of acute-illness severity in the NHS. London: RCP; 2017.`,
    `Agency for Healthcare Research and Quality. TeamSTEPPS: Team Strategies and Tools to Enhance Performance and Patient Safety. Rockville, MD: AHRQ.`,
    `Federal Republic of Nigeria. National Health Act, 2014. Official Gazette.`,
    `Medical and Dental Council of Nigeria. Code of Medical Ethics in Nigeria (Rules of Professional Conduct for Medical and Dental Practitioners). Abuja: MDCN.`,
    `Montgomery v Lanarkshire Health Board [2015] UKSC 11.`,
    `Williams NS, O'Connell PR, McCaskie AW, eds. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `You are the night house officer. A nurse calls you to a 58-year-old man six hours after an open right hemicolectomy. Pulse is 128, BP 88/54, respiratory rate 26, and the drain contains 350 mL of fresh blood. You have started oxygen and a fluid bolus and sent a crossmatch. When you phone the registrar, which opening statement is most appropriate?`,
      options: [
        `"Sorry to disturb you, I'm not sure if it's important, but there's a patient on Ward 4 whose drain is a bit bloody."`,
        `"This is Dr Ade, house officer on Ward 4, calling about Mr Obi in bed 6. He is hypotensive and tachycardic six hours after a right hemicolectomy and I think he is bleeding."`,
        `"Mr Obi is a 58-year-old man who was admitted last week with right iliac fossa pain and anaemia, and was investigated with colonoscopy."`,
        `"Can you come to Ward 4 when you have finished in theatre?"`,
        `"I've sent a message on the team WhatsApp group about Mr Obi; please read it when you can."`,
      ],
      correctAnswer: 1,
      explanation: `ISBAR starts by identifying yourself, the location and the patient, then stating the situation in one sentence, including what you think is happening. This tells the registrar immediately how worried to be. The apologetic opening minimises the problem and invites a delayed response. Starting with the admission history buries the urgent problem in background. A vague request without a time frame or reason is not an escalation, and a group message is not a reliable channel for an urgent, potentially life-threatening haemorrhage.`,
    },
    {
      id: `q2`,
      question: `During a trauma resuscitation the team leader says loudly, "Somebody give tranexamic acid." Five minutes later, it emerges that two nurses each thought the other had given it and it has not been given. Which communication principle would most directly have prevented this?`,
      options: [
        `A written order on the drug chart before administration`,
        `A pre-shift team briefing on the day's trauma protocols`,
        `Debriefing after the resuscitation`,
        `Closed-loop communication with the order addressed to a named person who repeats it and reports completion`,
        `Use of the CUS words by the nurses`,
      ],
      correctAnswer: 3,
      explanation: `The failure here is an unowned order: an instruction to the room that nobody takes responsibility for. Closed-loop communication addresses the order to a named person, who repeats it back and then reports when it is done, so the leader knows it has happened. A written order is important but in a resuscitation is usually done afterwards and would not have assigned the task. A briefing and a debriefing help team preparation and learning but do not fix this exchange. CUS words are for raising safety concerns, not for assigning tasks.`,
    },
    {
      id: `q3`,
      question: `At 8 pm a day house officer hands over to you. She says, "Bed 14 is the lady with the perforated typhoid ileum. She's a bit tachycardic but she's fine. Bed 15 is stable." She leaves before you can ask questions. Which element of a structured handover is most notably missing for bed 14?`,
      options: [
        `An explicit illness severity category and a contingency plan stating what to do if she deteriorates`,
        `Her hospital number and date of birth`,
        `The name of her consultant`,
        `Her past medical history`,
        `The time she was last reviewed by the day team`,
      ],
      correctAnswer: 0,
      explanation: `In I-PASS, the most important elements for an overnight doctor are the illness severity (stable, watcher or unstable) and the situation awareness and contingency plan: what might happen and what to do. A tachycardic patient after laparotomy for typhoid perforation is at least a "watcher", and "she's fine" is an opinion that risks diagnostic momentum. Identifiers, consultant name, history and review time are useful but less important than knowing how sick she is and what to do if she worsens. The handover also lacked receiver synthesis.`,
    },
    {
      id: `q4`,
      question: `During the time out before an above-knee amputation, you notice that the consent form says "left" but the skin marking is on the right leg. The consultant, who is known for a short temper, says "Let's get on, we're behind." What is the most appropriate response?`,
      options: [
        `Say nothing during the operation but report the discrepancy after the case`,
        `Mention it quietly to the scrub nurse and let her decide whether to raise it`,
        `Clearly state, "I'm concerned: the consent says left and the marking is right. We need to confirm the side before we start," and escalate if dismissed`,
        `Leave theatre and phone the head of department`,
        `Ask the anaesthetist to delay induction without explaining why`,
      ],
      correctAnswer: 2,
      explanation: `A discrepancy in side before amputation is a potential never event. Graded assertiveness requires a clear, direct statement of the concern at the time, using CUS language, and stopping until it is resolved; if dismissed, repeat it (two-challenge rule) and escalate. Reporting afterwards is too late. Hinting to a colleague delegates your duty and risks the concern never being raised. Leaving theatre removes you from the conversation where it matters. Asking for a delay without explanation is indirect and leaves the team without the information needed to correct the error.`,
    },
    {
      id: `q5`,
      question: `According to the WHO Surgical Safety Checklist, which of the following checks belongs to the "sign out" phase?`,
      options: [
        `Confirmation that prophylactic antibiotics were given within the last 60 minutes`,
        `Confirmation that the pulse oximeter is on the patient and functioning`,
        `Assessment of the risk of blood loss of more than 500 mL`,
        `Team members introducing themselves by name and role`,
        `Confirmation that instrument, swab and needle counts are correct and the specimen is correctly labelled`,
      ],
      correctAnswer: 4,
      explanation: `Sign out, before the patient leaves the operating room, includes the nurse's verbal confirmation of the procedure recorded, instrument, swab and needle counts, specimen labelling read aloud, equipment problems and key concerns for recovery. Antibiotic confirmation and team introductions occur at the time out, before skin incision. Pulse oximeter function and the risk of blood loss above 500 mL are part of sign in, before induction of anaesthesia. Knowing which phase each check belongs to is a common examination point.`,
    },
    {
      id: `q6`,
      question: `A consultant asks you, the house officer, to "get the consent signed" for a patient booked for a pancreaticoduodenectomy (Whipple procedure) tomorrow. You have never seen the operation and do not know its specific risks. What is the most appropriate action?`,
      options: [
        `Explain that you do not know enough about the operation to consent the patient properly, and ask the consultant or registrar to take consent or go through it with you first`,
        `Ask the patient to sign the form and tell them the surgeon will explain the details in theatre`,
        `Read about the operation on the internet for ten minutes and then take consent`,
        `Ask a relative to sign the form on the patient's behalf`,
        `Ask the nurse to witness the patient's signature, which makes the consent valid`,
      ],
      correctAnswer: 0,
      explanation: `Consent should be taken by someone who understands the procedure, its alternatives and risks well enough to answer questions, ideally the operating surgeon or a trained delegate. For a major, high-risk operation a house officer who has never seen it is not appropriate. Getting a signature without discussion is not valid consent. Brief internet reading does not give the necessary understanding of local outcomes and patient-specific risks. A relative cannot consent for a competent adult. A witness confirms only the signature, not that informed consent was obtained.`,
    },
    {
      id: `q7`,
      question: `You are about to start a night shift covering four surgical wards alone. Which single action at the start of the shift is most likely to reduce the risk of unrecognised deterioration overnight?`,
      options: [
        `Reviewing every patient's drug chart for errors`,
        `Writing up regular analgesia for every patient`,
        `Holding a brief huddle with each nurse in charge to identify the sickest and "watcher" patients and pending tasks`,
        `Asking the nurses not to call you before midnight unless there is a cardiac arrest`,
        `Reading every set of case notes in detail`,
      ],
      correctAnswer: 2,
      explanation: `A short safety huddle with the nurse in charge of each ward builds a shared mental model of which patients are at risk and which tasks are outstanding, allowing you to prioritise. Reviewing every drug chart or every set of notes is impossible for one doctor across four wards and does not target risk. Prescribing analgesia for everyone is neither necessary nor safe. Discouraging calls before midnight creates a barrier to escalation and is likely to delay recognition of deterioration.`,
    },
    {
      id: `q8`,
      question: `A 45-year-old woman has just been told by the registrar, on a crowded ward round, that her breast biopsy shows cancer. Afterwards she is crying and says she did not understand anything that was said. Using the SPIKES framework, which step was most obviously neglected?`,
      options: [
        `Knowledge`,
        `Strategy and summary`,
        `Emotions`,
        `Invitation`,
        `Setting`,
      ],
      correctAnswer: 4,
      explanation: `The first step of SPIKES is Setting: a private place, sitting down, phones silenced, a nurse present and the patient asked whom she wants with her. A crowded ward round is the wrong setting for bad news, and distress and lack of understanding are predictable results. Knowledge, Emotions, Invitation and Strategy were probably also handled poorly, but each depends on a suitable setting; the scenario specifically highlights the environment, which is the most obviously neglected and the first to correct.`,
    },
    {
      id: `q9`,
      question: `A nurse phones you to say that a patient's serum potassium, reported by the laboratory by phone, is 6.9 mmol/L. What is the best practice when receiving this critical result?`,
      options: [
        `Ask the nurse to write it in the notes and review the patient on your next round`,
        `Write the result down, read it back including the patient's name and hospital number, and go to assess the patient immediately`,
        `Ask the laboratory to send the paper report to the ward before acting`,
        `Repeat the test and act only if the second result is also high`,
        `Message the registrar on WhatsApp and wait for a reply`,
      ],
      correctAnswer: 1,
      explanation: `Critical results received by phone should be written down and read back with patient identifiers to avoid mishearing and misattribution, then acted on promptly; a potassium of 6.9 needs urgent assessment and an ECG. Delaying until a routine round or a paper report exposes the patient to arrhythmia. Repeating the test may be reasonable if haemolysis is suspected, but not before assessing the patient and ECG. A message is not a reliable escalation for an urgent problem.`,
    },
    {
      id: `q10`,
      question: `A recently qualified scrub nurse notices that a swab count is one short at the end of a laparotomy. She says quietly, "Maybe we should check again?" The surgeon replies, "It's fine, the count was right earlier," and starts closing. She says nothing more. Which concept best explains her failure to persist?`,
      options: [
        `Anchoring bias`,
        `Diagnostic momentum`,
        `Lack of situational awareness`,
        `A steep authority gradient with low psychological safety`,
        `Fatigue`,
      ],
      correctAnswer: 3,
      explanation: `The nurse noticed the problem (her situational awareness was intact) but hinted rather than stated it, and stopped when dismissed. This is the classic effect of a steep authority gradient and low psychological safety, where juniors feel unable to challenge seniors. The two-challenge rule would require her to state it again clearly and escalate. Anchoring may describe the surgeon's thinking, not her silence. Diagnostic momentum relates to labels passed between clinicians. Fatigue is not suggested in the scenario.`,
    },
    {
      id: `q11`,
      question: `You make an error and give a patient a second dose of intravenous gentamicin six hours after the first. The patient is well. What is the most appropriate next step after making sure the patient is safe?`,
      options: [
        `Say nothing, since no harm has occurred`,
        `Rewrite the drug chart so that the second dose appears as the scheduled one`,
        `Inform your senior, agree how and by whom the patient will be told, report the incident, and arrange monitoring of renal function and drug levels if available`,
        `Tell the patient that the nurse made the error`,
        `Wait to see whether renal function deteriorates before telling anyone`,
      ],
      correctAnswer: 2,
      explanation: `After making the patient safe, the correct sequence is to inform a senior, plan open disclosure with an apology, report the incident and arrange appropriate monitoring, such as renal function and drug levels where available. Concealing the error, even without immediate harm, breaches professional duties and prevents system learning. Altering the drug chart is falsification and a serious disciplinary matter. Blaming a colleague is dishonest and damages trust. Waiting for harm before disclosure is inappropriate.`,
    },
    {
      id: `q12`,
      question: `A pharmacist queries a drug chart on which a house officer has written "Insulin soluble 10U subcutaneously". What is the main danger of this prescription?`,
      options: [
        `"U" can be misread as a zero, leading to a tenfold overdose of insulin`,
        `Soluble insulin cannot be given subcutaneously`,
        `The prescription lacks a brand name`,
        `Insulin should always be prescribed in millilitres`,
        `The dose of 10 units is above the maximum single dose`,
      ],
      correctAnswer: 0,
      explanation: `"U" for units is a well-recognised dangerous abbreviation that can be misread as 0, turning 10U into 100 units, a potentially fatal insulin overdose. Units should always be written in full. Soluble insulin can be given subcutaneously as well as intravenously. Generic names are generally preferred for safety; a brand is not required. Insulin should be prescribed in units, never millilitres, because volume-based prescribing causes errors. Ten units is not above a maximum dose.`,
    },
    {
      id: `q13`,
      question: `A competent 34-year-old man with a crushed hand needs an operation. His elder brother, the head of the family, demands to be told everything first and says he will decide whether the patient should consent. What is the most appropriate approach?`,
      options: [
        `Allow the brother to decide, as family decision-making is the cultural norm`,
        `Refuse to speak to the brother under any circumstances`,
        `Ask the brother to sign the consent form, since he is next of kin`,
        `Delay all treatment until the family reaches a consensus`,
        `Ask the patient whom he wishes to involve, include the family if he agrees, but obtain consent from the patient himself`,
      ],
      correctAnswer: 4,
      explanation: `A competent adult is the only person who can consent to his own treatment, but family involvement is important in Nigerian practice. Asking the patient whom he wants involved respects both his autonomy and the family's role. Allowing the brother to decide, or sign, does not produce valid consent for a competent adult. Refusing to speak to the family at all, if the patient wants them involved, damages trust. Delaying urgent treatment for family consensus risks harm to the hand.`,
    },
    {
      id: `q14`,
      question: `An 82-year-old woman becomes confused and agitated on the second night after a hip hemiarthroplasty. Her daughter says, "She's just old, she gets like this." What is the most appropriate response in communicating with the daughter?`,
      options: [
        `Agree that confusion is normal in old age and reassure her`,
        `Explain that sudden confusion after surgery is often delirium, a medical problem that needs a search for causes such as infection, pain, drugs or retention`,
        `Tell her that her mother lacks capacity for all decisions from now on`,
        `Advise sedation and tell the daughter not to visit at night`,
        `Ask the daughter to decide whether her mother should be investigated`,
      ],
      correctAnswer: 1,
      explanation: `New confusion after surgery in an older patient should be treated as delirium until proven otherwise; it has treatable causes and carries risk. Explaining this to the family helps them recognise changes and support orientation. Accepting it as normal ageing risks missing sepsis, hypoxia, retention or drug toxicity. Capacity is decision specific and may fluctuate, so a blanket judgement is wrong. Routine sedation and excluding family visits can worsen delirium. Investigation is a clinical decision, not one to delegate to a relative.`,
    },
    {
      id: `q15`,
      question: `In the multicentre I-PASS study of resident handovers published in 2014, what was the main finding after introduction of the structured handover programme?`,
      options: [
        `Handover duration doubled with no change in errors`,
        `Errors fell only at the hospital with an electronic handover tool`,
        `Errors increased because residents spent less time with patients`,
        `Medical errors and preventable adverse events fell, without a substantial increase in handover time`,
        `Only nursing handovers improved`,
      ],
      correctAnswer: 3,
      explanation: `Starmer and colleagues reported that implementation of the I-PASS handover bundle (mnemonic, training, structured written document and faculty development) across multiple paediatric residency programmes was associated with a 23% reduction in medical errors and a 30% reduction in preventable adverse events, without a substantial increase in handover duration or reduction in time with patients. The study involved resident physicians, not nursing handover, and the benefit was not confined to one site's technology.`,
    },
    {
      id: `q16`,
      question: `A surgical registrar regularly shouts at house officers and nurses in theatre. Which effect on patient safety is best supported by evidence?`,
      options: [
        `It improves vigilance by keeping the team alert`,
        `It has no effect as long as the surgeon is technically skilled`,
        `It improves adherence to protocols through fear`,
        `It affects only staff morale, not patient outcomes`,
        `It impairs team performance and discourages staff from reporting concerns and errors`,
      ],
      correctAnswer: 4,
      explanation: `Incivility reduces psychological safety, so staff are less likely to speak up about concerns or report errors, and experimental evidence shows that even mild rudeness degrades diagnostic and procedural performance of clinical teams. Fear does not improve vigilance or protocol adherence in a sustainable way; it narrows attention and suppresses communication. Technical skill cannot compensate for a team that hides problems from the surgeon. The effect extends beyond morale to the quality of care.`,
    },
    {
      id: `q17`,
      question: `You phone the on-call registrar about a patient with a NEWS2 score of 5 after a laparotomy: pulse 112, systolic 96 and poor urine output. He says, "Give a fluid bolus and observe; I'm in theatre." Which response best closes the communication loop?`,
      options: [
        `"Okay, thank you," and end the call`,
        `"Fine, I'll call you in the morning ward round"`,
        `"So: a 500 mL Hartmann's bolus now, hourly observations, and I'll call you back in thirty minutes or sooner if the systolic stays below 90. Is that right?"`,
        `"Can you put that in writing on WhatsApp?"`,
        `"I'll ask the nurse to call you if anything changes"`,
      ],
      correctAnswer: 2,
      explanation: `Closing the loop means reading back the plan with specifics (fluid type and volume, monitoring) and agreeing a time and threshold for re-review or call-back. A NEWS2 score of 5 is the urgent-response threshold, so vague advice to "observe" needs a defined review point. Simply thanking and hanging up leaves the plan ambiguous. Waiting until the morning is unsafe for a patient with this score. Asking for written confirmation by message does not close the loop. Delegating the call-back to the nurse without agreed thresholds diffuses responsibility.`,
    },
    {
      id: `q18`,
      question: `Lingard classified operating theatre communication failures into four types. A surgeon asks about antibiotic prophylaxis twenty minutes after the incision has been made. Which type of failure is this?`,
      options: [
        `Occasion`,
        `Content`,
        `Audience`,
        `Purpose`,
        `Hierarchy`,
      ],
      correctAnswer: 0,
      explanation: `An occasion failure is a problem of timing or place: the right question asked at the wrong time. Antibiotic prophylaxis must be confirmed before incision, ideally at the time out, so asking afterwards is too late to be effective. Content failures involve missing or inaccurate information; audience failures involve the wrong people present or addressed; purpose failures occur when the aim of the exchange is unclear or unachieved. Hierarchy is not one of Lingard's four categories, although it contributes to many failures.`,
    },
    {
      id: `q19`,
      question: `A house officer posts a photograph of a patient's degloving injury, with the patient's face and name visible, to a 200-member medical WhatsApp group to ask for advice. What is the main problem?`,
      options: [
        `Photographs of wounds are never clinically useful`,
        `WhatsApp images are always too low in resolution`,
        `Only consultants may take clinical photographs`,
        `It breaches confidentiality: identifiable sensitive health data shared without consent beyond those who need it`,
        `It is acceptable because the group consists of doctors`,
      ],
      correctAnswer: 3,
      explanation: `Health information is sensitive personal data. Sharing an identifiable image with a large group, without consent and beyond those directly involved in care, breaches confidentiality, professional codes and data protection law, including the Nigeria Data Protection Act 2023. Clinical photographs can be very useful when taken with consent, anonymised and shared only with those who need them. Resolution is irrelevant to the ethical problem. Clinical photography is not restricted to consultants. Group membership by doctors does not justify disclosure.`,
    },
    {
      id: `q20`,
      question: `A son arrives on the ward shouting that his mother's operation has been cancelled for the third time. He is standing close to you at the nursing station. What should you do first?`,
      options: [
        `Explain loudly that the cancellation was the anaesthetist's fault`,
        `Invite him to a quiet room, with a colleague, acknowledge his frustration and listen before explaining`,
        `Tell him to come back when he has calmed down`,
        `Call security immediately even though he has not threatened anyone`,
        `Promise that the operation will definitely be done tomorrow`,
      ],
      correctAnswer: 1,
      explanation: `De-escalation begins by containing the situation (moving to a private space with a colleague present, keeping a safe exit), acknowledging the emotion and listening. Blaming another department is unprofessional and escalates conflict. Dismissing him increases anger and leaves the problem unresolved. Security is appropriate if there is threat or violence but not as a first response to verbal frustration. Making promises you cannot guarantee damages trust further if the operation is cancelled again.`,
    },
    {
      id: `q21`,
      question: `A day house officer hands over a patient using I-PASS. After she finishes, you say, "So, she's a watcher; I'll check the 10 pm haemoglobin and if it's under 8 I'll call the registrar for transfusion. Anything else?" What is this step called?`,
      options: [
        `Synthesis by the receiver`,
        `Situation awareness and contingency planning`,
        `Action list`,
        `Patient summary`,
        `Illness severity`,
      ],
      correctAnswer: 0,
      explanation: `The final step of I-PASS is synthesis by the receiver, in which the incoming clinician summarises what was heard, restates key actions and contingencies, and asks questions. It closes the loop on handover and reveals misunderstandings. The action list, contingency plan, patient summary and illness severity are given by the sender; here they are being restated by the receiver, which is what makes it synthesis. This step converts a passive handover into an active, checked transfer of responsibility.`,
    },
    {
      id: `q22`,
      question: `A 16-year-old girl needs an urgent appendicectomy. Her mother is travelling and cannot be reached for several hours; her aunt has brought her. She is septic but stable. What is the most appropriate approach to consent?`,
      options: [
        `Proceed with the aunt's signature as she is an adult relative`,
        `Wait until the mother can be reached, regardless of the delay`,
        `Discharge the patient on oral antibiotics until her mother returns`,
        `Ask the girl to sign alone because she is 16, without involving seniors`,
        `Involve the girl in the discussion, keep trying to reach the mother, involve the consultant, and if delay would cause serious harm, treat in her best interests and document fully`,
      ],
      correctAnswer: 4,
      explanation: `Under the Child Rights Act a 16-year-old is a minor, so a parent or legal guardian normally gives consent, but the child should be involved and her assent sought. When a parent cannot be reached and delay would risk serious harm, treatment may proceed in the child's best interests with senior involvement and careful documentation, while efforts to contact the parent continue. An aunt is not automatically a legal guardian. Waiting indefinitely or discharging a septic child is unsafe. Proceeding on the girl's signature alone without senior input bypasses the required process.`,
    },
    {
      id: `q23`,
      question: `After a difficult list during which a patient had a massive haemorrhage, the theatre team meets for ten minutes to discuss what went well, what could have gone better and what they will change. What is this activity, and what is its main purpose?`,
      options: [
        `A briefing, to plan the next day's list`,
        `A huddle, to reassign tasks mid-procedure`,
        `A debriefing, to learn from the event, identify system problems and support staff`,
        `A morbidity and mortality meeting, to assign blame`,
        `A time out, to confirm patient identity`,
      ],
      correctAnswer: 2,
      explanation: `A debriefing at the end of a list or after a critical event reviews what went well, what did not and what will change, captures equipment and system problems for reporting, and supports staff wellbeing. A briefing happens before the list, a huddle is a brief mid-task regrouping, and a time out is the pause before incision. Morbidity and mortality meetings are formal departmental reviews, and their purpose should be learning, not blame.`,
    },
    {
      id: `q24`,
      question: `A widely cited study published in 2009 reported that introduction of the WHO Surgical Safety Checklist across eight hospitals was associated with which change in outcomes?`,
      options: [
        `No change in mortality but more theatre delays`,
        `A reduction in major complications from about 11% to 7% and in-hospital mortality from about 1.5% to 0.8%`,
        `A reduction in surgical site infection only, with no change in mortality`,
        `Improvement only in high-income hospitals`,
        `A doubling of operating time per case`,
      ],
      correctAnswer: 1,
      explanation: `Haynes and colleagues reported a fall in major complications from about 11% to 7% and in in-hospital mortality from 1.5% to 0.8% after introduction of the checklist in eight hospitals across high-income and low- and middle-income countries, including Ifakara in Tanzania. Improvements were seen in both high- and lower-income sites. Surgical site infection fell, but it was not the only change. The checklist did not double operating time. Later studies have been more mixed, underlining that engaged use matters.`,
    },
    {
      id: `q25`,
      question: `You are asked to see a patient on the ward whose referral from the medical team reads: "Kindly see and manage. Thanks." Which change would most improve the quality of this referral?`,
      options: [
        `Adding the referring consultant's signature`,
        `Writing the referral on hospital letterhead`,
        `Copying the referral to the patient's family`,
        `Stating the clinical background, findings, the specific question to be answered, the urgency and a contact for the referrer`,
        `Sending the referral by WhatsApp rather than on paper`,
      ],
      correctAnswer: 3,
      explanation: `A good referral is a written SBAR: who the patient is, why they are being referred, the relevant background, findings and what has been done, the specific question and how urgent it is, and how to contact the referrer. "Kindly see and manage" contains none of these and leaves the receiving team to guess the question and urgency. A signature, letterhead, family copy or a different channel does not fix the missing content, which is the problem Lingard would classify as a content failure.`,
    },
  ],
};

export default article;
