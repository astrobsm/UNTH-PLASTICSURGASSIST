import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Building Competence for Surgical Residency: From House Officer to Surgical Trainee`,

  overview: `Every surgeon in this hospital was once a house officer who wondered whether they were good enough to become a surgeon. The answer to that question is almost never decided by talent alone. It is decided by what the house officer does with the twelve months of internship and the period that follows: whether they learn to look after surgical patients safely, whether they practise skills deliberately rather than casually, whether they lay down the basic science that every postgraduate examination demands, whether they behave in a way that makes seniors want to train them, and whether they arrive at residency rested, solvent and still curious rather than exhausted and cynical.

Surgical residency in Nigeria and West Africa is long, demanding and competitive. Entry usually requires full registration with the Medical and Dental Council of Nigeria (MDCN), completion or exemption from the National Youth Service Corps, a pass in the primary examination of the National Postgraduate Medical College of Nigeria (NPMCN) or the West African College of Surgeons (WACS) for most programmes, and success at a local selection interview. Once in, the resident must pass the membership (Part I) and fellowship (Part II) examinations, complete a logbook signed by consultants, carry out a research dissertation and survive years of heavy clinical work in hospitals that are short of staff, equipment and money. The departure of many trained doctors abroad has made the remaining residents busier and has made good trainees more valuable than ever.

This lecture treats preparation for residency as a clinical subject in its own right, with definitions, frameworks, evidence and practical algorithms. It begins with what residency is and how postgraduate surgical training is organised in Nigeria. It then sets out the competency frameworks used worldwide to describe what a good doctor does, the science of how surgical skill is acquired, and the specific clinical, operative and non-technical competencies a house officer should secure before applying. The middle sections deal with the academic foundation: the primary examination, research, audit and the logbook and portfolio. The final sections cover selection and interviews, professionalism and the hidden curriculum, wellbeing and burnout, and how to build a personal learning plan that works in a resource-limited hospital.

The governing idea is simple. Competence is not something you either have or lack; it is something you build, deliberately, one supervised repetition, one honest reflection and one well-chosen chapter at a time. A house officer who understands how competence is built can start building it on the first day of internship rather than the first day of residency.`,

  learningObjectives: [
    `Define competence, competency, entrustment and residency, and explain the shift from time-based to competency-based surgical training`,
    `Describe the structure of postgraduate surgical training in Nigeria under the NPMCN and WACS, including the primary, membership and fellowship examinations`,
    `Apply competency frameworks (CanMEDS, Miller's pyramid, the Dreyfus model and entrustable professional activities) to plan and judge your own development`,
    `Explain how surgical motor skill is acquired and use deliberate practice, feedback and low-cost simulation to improve basic surgical skills during internship`,
    `List the clinical, perioperative, operative and non-technical competencies a house officer should secure before entering surgical residency`,
    `Construct an evidence-based study plan for the primary examination using retrieval practice and spaced repetition`,
    `Design and complete a clinical audit cycle and keep a logbook and reflective portfolio that will withstand scrutiny at selection`,
    `Prepare for residency selection, including choosing a specialty and programme, obtaining references and answering structured interview questions`,
    `Recognise the dimensions of burnout and the effects of fatigue, and use practical strategies to sustain wellbeing and professionalism through training`,
  ],

  sections: [
    {
      title: `What Residency Is and Why the Transition Matters`,
      content: `**Residency** is the period of structured, supervised, salaried postgraduate training in a recognised hospital that leads to specialist qualification. The term comes from the Johns Hopkins model of William Halsted in the late nineteenth century, in which young surgeons literally resided in the hospital and progressed through a pyramid of increasing responsibility until a few emerged as fully trained surgeons. The Halstedian apprenticeship gave surgery its enduring culture of graded responsibility, long hours and learning by doing, summarised in the old and now discredited saying "see one, do one, teach one".

Modern surgical education has moved away from the idea that time served equals competence. Patient safety concerns, limits on working hours in many countries and evidence that trainees progress at different speeds led to **competency-based medical education**, in which progression depends on demonstrated ability rather than on months completed. Nigerian colleges still organise training largely by time and examination, but the language and tools of competency-based training (logbooks with supervision levels, workplace-based assessments, structured feedback) are increasingly used, and you should understand them.`,
      subsections: [
        {
          title: `Key definitions`,
          content: `| Term | Meaning | Example |
|---|---|---|
| Competence | The ability to perform a task to a defined standard in a given context | Inserting a urinary catheter safely and aseptically |
| Competency | An observable ability that combines knowledge, skills and attitudes | Communicating risk during consent |
| Performance | What a doctor actually does in daily practice, not in an examination | Whether you check the potassium at 2 a.m. when tired |
| Capability | The capacity to adapt and keep improving in new situations | Managing a complication you have never seen before |
| Entrustment | A supervisor's decision that a trainee can perform a task with a given level of supervision | "You can close this wound; call me if anything is unusual" |
| Proficiency | Consistent, efficient performance without supervision | A senior resident performing a routine hernia repair |

The distinction between competence and performance matters. Examinations measure competence under ideal conditions. Patients experience your performance under real conditions: fatigue, interruption, poor light and a crying relative at the bedside. Selection panels and consultants judge you largely on performance, which they observe for months before they write your reference.`,
        },
        {
          title: `Why the transition is hard`,
          content: `The move from house officer to resident is one of the steepest transitions in a medical career. As a house officer you carry out plans made by others; as a resident you begin to make the plans. You move from being supervised closely to supervising house officers yourself, often within weeks. The volume of responsibility rises faster than confidence.

Studies of junior doctors in many countries describe a predictable pattern: initial anxiety, a period of rapid learning, a phase of overconfidence once routine tasks feel easy, and a later, more realistic understanding of the limits of one's ability. The dangerous phase is the middle one, when a trainee has learned enough to act but not enough to know what they do not know. The purpose of deliberate preparation during internship is to shorten the anxious phase, to reduce the risk of the overconfident phase, and to arrive at residency with habits that make you safe even before you are expert.`,
        },
      ],
    },
    {
      title: `Postgraduate Surgical Training in Nigeria and West Africa`,
      content: `Specialist surgical training in Nigeria is regulated by two postgraduate colleges whose qualifications are both recognised in the country. The **National Postgraduate Medical College of Nigeria (NPMCN)**, established by federal law, awards the Fellowship of the Medical College in Surgery (FMCS) and the corresponding fellowships in other surgical specialties. The **West African College of Surgeons (WACS)**, a sub-regional college serving English, French and Portuguese-speaking West African countries, awards the Fellowship of the West African College of Surgeons (FWACS). Many Nigerian residents sit the examinations of both colleges. Training hospitals must be accredited by the colleges for each specialty, and the number of residency posts depends on that accreditation and on funding.

The **Medical Residency Training Act** of 2017 provides a legal framework for residency in Nigeria and established the Medical Residency Training Fund to support residents' training costs. Details of funding, posting and bonding arrangements change with government policy, so always check current circulars from your hospital and the colleges rather than relying on what senior colleagues remember.`,
      subsections: [
        {
          title: `The general shape of surgical training`,
          content: `The exact requirements differ between colleges, specialties and years, and the colleges publish their own regulations. The general structure is as follows.

| Stage | Main purpose | Typical assessment |
|---|---|---|
| Primary examination | Tests the basic sciences that underpin surgery | MCQ and structured papers in anatomy, physiology and pathology, sometimes with orals |
| Junior residency | Broad training across general surgery and surgical specialties | Logbook, supervisor reports, membership or Part I examination |
| Senior residency | Training in the chosen specialty with increasing operative autonomy | Logbook, dissertation, fellowship or Part II examination |
| Post-fellowship | Consultant appointment, subspecialty training or further fellowships | Institutional appointment processes |

Most Nigerian programmes require a pass in the primary examination either before appointment as a resident or within a fixed period after appointment. Read the current regulations of the college and the advertisement of the hospital to which you are applying; do not assume.`,
        },
        {
          title: `The workforce context`,
          content: `The Lancet Commission on Global Surgery, published in 2015, estimated that about five billion people worldwide lack access to safe, affordable surgical and anaesthesia care when needed, and that the gap is greatest in low and lower-middle income countries, including sub-Saharan Africa. The Commission proposed a target of at least 20 surgical, anaesthetic and obstetric specialists per 100,000 population. Most countries in sub-Saharan Africa, Nigeria included, fall far short of this.

Two consequences matter for you. First, the need for well-trained surgeons in Nigeria is enormous, and a career in surgery here is a genuine public service. Second, emigration of trained doctors has left many departments thin, so residents carry heavy service loads and house officers are often given responsibility early. That responsibility is an opportunity to learn, but only if it is supervised and reflected upon. Responsibility without supervision is not training; it is risk.`,
        },
        {
          title: `The surgical specialties you may enter`,
          content: `Surgical residency in Nigerian teaching hospitals typically includes general surgery and its subspecialties, orthopaedics and trauma, urology, neurosurgery, cardiothoracic surgery, paediatric surgery, plastic, reconstructive and burns surgery, otorhinolaryngology, ophthalmology, and obstetrics and gynaecology, with anaesthesia as a closely related specialty. Some of these share a common junior residency in general surgery; others recruit directly. The choice of specialty shapes which primary examination you sit, which postings you seek during internship and which consultants you ask for references, so it is worth thinking about early, even if you change your mind later.`,
        },
      ],
    },
    {
      title: `Competency Frameworks: Describing a Good Doctor`,
      content: `Competency frameworks are structured descriptions of what a doctor should be able to do. They are not bureaucratic decoration. They give you a checklist against which to judge yourself, a vocabulary for asking for feedback, and a map of the areas that selection panels assess. Four frameworks are worth knowing.`,
      subsections: [
        {
          title: `CanMEDS roles`,
          content: `The CanMEDS framework of the Royal College of Physicians and Surgeons of Canada, revised in 2015, describes seven roles. It has been adopted or adapted by many colleges worldwide.

| Role | What it means | House officer example |
|---|---|---|
| Medical expert | Integrates all roles; applies knowledge and skills to patient care | Recognises an anastomotic leak on the fourth postoperative day |
| Communicator | Builds relationships with patients and families; shares information | Explains a delayed operation to an angry relative |
| Collaborator | Works effectively with other professionals | Agrees a plan with the ward nurse and the dietitian |
| Leader | Contributes to a high-quality system; manages time and resources | Organises the ward round list and investigations efficiently |
| Health advocate | Uses expertise to improve the health of patients and communities | Helps a poor patient access a hospital welfare fund |
| Scholar | Commits to lifelong learning, teaching and research | Runs an audit of VTE prophylaxis prescribing |
| Professional | Commits to ethics, accountability and self-care | Admits a drug error and reports it |

Notice that only one of the seven roles is purely technical. Selection panels know this. A candidate who has done many procedures but whom the nurses avoid is a weak candidate.`,
        },
        {
          title: `Miller's pyramid`,
          content: `George Miller, in 1990, described four levels of clinical ability, usually drawn as a pyramid.

1. Knows: factual knowledge, tested by written questions.
2. Knows how: applied knowledge, tested by clinical scenarios and problem-solving questions.
3. Shows how: demonstrated performance in a controlled setting, tested by OSCE stations and simulation.
4. Does: actual performance in practice, assessed by workplace observation, logbooks and supervisor reports.

The pyramid explains why reading alone cannot make you a surgeon, and why a logbook full of procedures without evidence of knowledge is equally incomplete. Primary examinations test the bottom two levels. Residency selection and your consultants judge the top two.`,
        },
        {
          title: `The Dreyfus model of skill acquisition`,
          content: `The Dreyfus brothers described five stages through which learners pass in any complex skill.

| Stage | Characteristic behaviour | Implication for supervision |
|---|---|---|
| Novice | Follows rules rigidly; no sense of context | Needs explicit steps and direct supervision |
| Advanced beginner | Recognises some situational features; still rule-bound | Needs supervision; can manage routine cases with help |
| Competent | Plans deliberately; copes with routine work; feels responsible | Can work with indirect supervision for familiar tasks |
| Proficient | Sees situations as wholes; recognises when the usual plan does not fit | Needs consultation for unusual cases |
| Expert | Acts intuitively and fluently; analyses only when something is unexpected | Supervises and teaches others |

Most house officers are novices or advanced beginners in surgical tasks. The aim of internship is to reach the competent stage in the core ward procedures and the advanced beginner stage in basic operative skills.`,
        },
        {
          title: `Entrustable professional activities`,
          content: `Olle ten Cate introduced **entrustable professional activities (EPAs)** in 2005: units of professional work that a supervisor can entrust to a trainee once sufficient competence has been shown. An EPA is something you do, such as "assess and initiate management of an acutely ill surgical patient" or "obtain informed consent for a minor procedure", rather than an abstract quality. Entrustment is usually graded.

| Level | Supervision | Example |
|---|---|---|
| 1 | Observes only | Watches a chest drain insertion |
| 2 | Acts under direct, proactive supervision | Inserts a chest drain with the registrar scrubbed beside you |
| 3 | Acts under indirect, reactive supervision | Sutures a laceration; registrar available on the phone |
| 4 | Acts unsupervised, with distant oversight | Cannulates and catheterises independently |
| 5 | Supervises others | Teaches a new house officer catheterisation |

Asking a consultant "which level would you trust me at for this?" is a mature request. It turns vague encouragement into specific feedback.`,
        },
      ],
    },
    {
      title: `How Surgical Skill Is Acquired`,
      content: `Surgical skill is a combination of motor skill, knowledge, judgement and decision-making under pressure. The motor component follows well-described laws of learning, and knowing them allows you to learn faster and more safely.`,
      subsections: [
        {
          title: `The three stages of motor learning`,
          content: `Fitts and Posner described three stages of motor learning in 1967.

| Stage | What happens | What the learner needs |
|---|---|---|
| Cognitive | Learner understands the task and thinks through each step; movements are slow and error-prone | Clear explanation, demonstration, breaking the task into steps |
| Associative | Steps are linked into a smooth sequence; fewer errors | Repeated practice with specific feedback |
| Autonomous | Task is performed automatically, freeing attention for other things | Practice in varied and more demanding conditions |

The practical lesson is that the cognitive stage should, wherever possible, be completed away from the patient. Learn the steps of a one-handed reef knot, an instrument tie or a subcuticular suture from a book, a video and a bench model, so that your time in theatre is spent in the associative stage rather than wasted in the cognitive one.`,
        },
        {
          title: `Deliberate practice`,
          content: `Ericsson and colleagues, studying expert performers, showed in 1993 that expertise is related not to the total time spent on an activity but to the amount of **deliberate practice**: effortful practice of specific weaknesses, with clear goals, immediate feedback and repetition, usually guided by a coach. Simply doing many procedures without attention to quality produces experienced practitioners, not expert ones. Later work has shown that deliberate practice explains only part of the difference between performers, with aptitude and other factors also contributing, but it remains the part of the equation that a trainee can control.

The features of deliberate practice applied to surgery are:

- **A specific goal**: "my knots slip when I tie on a deep vessel", not "get better at surgery".
- **Focused repetition**: tie fifty knots on a deep model rather than five on a flat one.
- **Immediate feedback**: from a supervisor, a video of yourself, or an objective measure such as knot security.
- **Work at the edge of ability**: practice should be difficult enough to produce errors you can correct.
- **Distributed sessions**: several short sessions spread over days are better than one long session.`,
        },
        {
          title: `Feedback: how to get it and use it`,
          content: `Feedback is the single most powerful driver of improvement, yet house officers often receive little of it and ask for less. Seniors are busy; if you want feedback you must make it easy to give.

1. Ask before the task: "Could you watch me close and tell me one thing to improve?"
2. Ask for something specific, not a general verdict.
3. Listen without defending yourself; write the feedback down.
4. Act on it at the next opportunity and tell the supervisor that you did.
5. Record it in your portfolio with the date and the supervisor's name.

Good feedback describes behaviour, not personality; is specific; is timely; and includes what to keep doing as well as what to change. When you start supervising house officers yourself, give feedback the same way.`,
        },
        {
          title: `Simulation on a small budget`,
          content: `Simulation allows the cognitive and early associative stages to be completed without risk to patients. Expensive simulators are not necessary for basic skills. Effective low-cost models include:

- Foam, sponge or folded cloth for interrupted and mattress sutures.
- Banana or orange peel, chicken skin or pig's trotters from the market for skin suturing and subcuticular closure.
- A cardboard box with a hole and a phone camera as a laparoscopic box trainer for hand–eye coordination.
- Rubber gloves stretched over a cup or a tube to practise tying deep knots.
- Chicken thighs or bovine tissue for dissection and handling of tissue planes.
- Cord or string tied to a chair leg for one-handed and two-handed knot practice.

Practise with real instruments: borrow a needle holder, forceps and scissors, and use expired suture material where your department permits. Handle the instruments correctly from the start; bad habits learned on a banana are carried into theatre.`,
        },
      ],
    },
    {
      title: `Core Clinical Competencies to Secure in Internship`,
      content: `The best preparation for surgical residency is to become an excellent house officer. Consultants select residents they have watched look after patients safely. The following competencies are expected of a house officer completing a surgical posting and of a resident on the first day of training.`,
      subsections: [
        {
          title: `Ward procedures and target entrustment`,
          content: `| Procedure | Target by end of internship | Points that distinguish a competent operator |
|---|---|---|
| Venepuncture and blood cultures | Unsupervised | Correct tubes and order of draw; aseptic culture technique |
| Peripheral cannulation | Unsupervised | Large bore for resuscitation; secures and documents site |
| Arterial blood gas sampling | Unsupervised | Checks collateral flow (the modified Allen test is widely taught, though its predictive value is debated); interprets result correctly |
| Urethral catheterisation, male and female | Unsupervised | Asepsis and lubrication; in men advances to the hilt and inflates the balloon only after urine flows; replaces the foreskin; documents residual |
| Nasogastric tube insertion | Unsupervised | Confirms position before any feed or drug, by aspirate pH of 5.5 or below or by chest X-ray; never by the "whoosh" test |
| Wound care and suture removal | Unsupervised | Recognises infection, dehiscence and collections |
| Suturing simple lacerations | Indirect supervision | Wound exploration, irrigation, appropriate suture and tension |
| Incision and drainage of a simple abscess | Indirect supervision | Adequate analgesia, breaks loculi, leaves wound open to drain |
| Chest drain insertion | Direct supervision | Safe triangle, blunt dissection, underwater seal management |
| Central venous access | Observed or direct supervision | Ultrasound guidance where available; checks position |

Your hospital's internship logbook and supervisors may set different targets. Use this table as a guide, not a substitute for local rules.`,
        },
        {
          title: `Clinical reasoning`,
          content: `Clinical reasoning is the ability to move from symptoms and signs to a working diagnosis, a differential and a plan. Experienced clinicians use two systems: fast pattern recognition and slower analytical reasoning. Novices rely on the slow system, which is accurate but tiring; experts use pattern recognition but switch to analysis when something does not fit.

You build pattern recognition by seeing many patients and, crucially, by finding out what happened to them. Follow up the patients you admit: read the operative note, see the histology, learn whether your diagnosis was right. Every unconfirmed diagnosis is a lost lesson. Present patients at handover and ward rounds in a structured way: one-line summary, key findings, working diagnosis, differential, plan and the question you need answered.

Learn the common cognitive errors so you can catch them in yourself:

- **Anchoring**: sticking with the first diagnosis despite new evidence.
- **Premature closure**: stopping the search once a plausible diagnosis is found.
- **Availability bias**: favouring diagnoses you have seen recently.
- **Diagnostic momentum**: accepting a label passed on at handover without checking it.
- **Search satisficing**: stopping after finding one abnormality, such as one fracture.`,
        },
        {
          title: `Perioperative care`,
          content: `The surgical resident is judged first on perioperative care, because that is what the resident does most. Before entering residency you should be able, without prompting, to:

- Assess a patient before surgery: history, examination, airway, functional capacity, comorbidities, drugs and allergies.
- Order and interpret preoperative investigations appropriate to the patient and operation rather than by habit.
- Prescribe intravenous fluids correctly for maintenance, replacement and resuscitation, adjusting for weight, losses and electrolytes.
- Prescribe VTE prophylaxis after risk assessment and know when it is contraindicated.
- Prescribe analgesia on a multimodal basis, including regular paracetamol and appropriate opioid dosing and monitoring.
- Manage perioperative diabetes, anticoagulants and antiplatelet drugs in line with local protocols.
- Recognise and act on early postoperative complications: bleeding, sepsis, ileus, urinary retention, atelectasis, wound infection and anastomotic leak.
- Use an early warning score and escalate deterioration promptly using SBAR.`,
        },
        {
          title: `Consent, documentation and handover`,
          content: `Three everyday tasks generate a large share of complaints, litigation and harm, and all three are learned in internship.

**Consent.** Valid consent requires that the patient has capacity, is given adequate information and decides voluntarily. Adequate information includes the nature and purpose of the procedure, its benefits, the risks a reasonable patient in that position would want to know (including serious risks even when rare), the alternatives (including doing nothing) and what will happen afterwards. Consent should be taken by someone able to perform the procedure or specifically trained to take consent for it; a house officer should not consent a patient for an operation they do not understand. Use the patient's language or a trained interpreter, allow time for questions, and record what was discussed, not only the signature. For children, consent normally comes from a parent or guardian, while the child's own views are sought and respected as maturity allows. In an emergency when the patient lacks capacity and no one can lawfully decide for them, treatment necessary to save life or prevent serious harm may proceed in the patient's best interests, with the reasons documented. Follow your hospital's consent policy and the MDCN code.

**Documentation.** Every entry should carry the date, time, your name, designation and signature, be legible, and record findings, the plan and who was informed. Write what you saw and did, contemporaneously. Never alter an earlier entry; add a dated correction. The record is the main evidence of your care if it is ever questioned.

**Handover.** Handover is a point of high risk because information is lost each time it is passed on. Hand over at a fixed time and place, face to face where possible, start with the sickest patients, use a structured format such as SBAR or ISBAR, state outstanding tasks and results to chase, and confirm that the receiving doctor has understood. Diagnostic labels passed on at handover should be checked, not simply accepted.`,
        },
      ],
    },
    {
      title: `Theatre Competence for the Future Trainee`,
      content: `Theatre is where house officers most want to learn and where they are most often wasted, standing at the back or holding a retractor without understanding what is happening. You can change that.`,
      subsections: [
        {
          title: `Before you scrub`,
          content: `Preparation turns an observer into a learner.

1. Know the patient: diagnosis, indication, investigations and consent.
2. Read the relevant anatomy and the steps of the operation the night before.
3. Know the likely complications and what the surgeon will be looking out for.
4. Arrive early, introduce yourself to the anaesthetist and the scrub nurse, and help with positioning.
5. Take part in the WHO Surgical Safety Checklist, which has been shown in a multinational study to reduce complications and deaths.
6. Ask the surgeon what you can do: "May I close the skin?" is a reasonable question once you have practised.`,
        },
        {
          title: `Basic surgical skills to master`,
          content: `| Skill | Standard to reach before residency |
|---|---|
| Scrubbing, gowning and gloving | Fluent, without breaching sterility; knows when to change gloves |
| Knot tying | One-handed and two-handed reef knots and instrument ties, square and secure, at depth |
| Instrument handling | Correct grip of needle holder, forceps and scissors; passes instruments safely |
| Skin closure | Interrupted, mattress and subcuticular sutures with even spacing and tension |
| Tissue handling | Grasps gently, avoids crushing skin edges, respects tissue planes |
| Haemostasis | Uses swab pressure, diathermy and ties appropriately |
| Assisting | Anticipates, retracts steadily, keeps the field visible, cuts sutures at the right length |
| Sharps safety | Uses a neutral zone; never recaps needles by hand |

The Objective Structured Assessment of Technical Skill (OSATS), described by Martin and colleagues in 1997, rates respect for tissue, time and motion, instrument handling, knowledge of instruments, flow of the operation, use of assistants and knowledge of the procedure. These headings are a useful self-assessment checklist even if no one formally scores you.`,
        },
        {
          title: `Learning from every case`,
          content: `After each operation take two minutes to write down what was done, why, the anatomy encountered, anything that went wrong and how it was handled, and one thing you learned. Record your role in the logbook honestly. Seek out the postoperative course of the patient. Over a posting, this habit converts dozens of passive hours into a structured record of learning that you can discuss at interview and draw on in examinations.`,
        },
      ],
    },
    {
      title: `Non-Technical Skills: The Hidden Determinants of Safety`,
      content: `Analyses of adverse events in surgery repeatedly show that many are caused not by lack of technical skill but by failures of communication, teamwork, situational awareness and decision-making. These are called **non-technical skills**. They can be described, observed and trained.`,
      subsections: [
        {
          title: `The NOTSS framework`,
          content: `The Non-Technical Skills for Surgeons (NOTSS) system, developed in Scotland by Yule, Flin and colleagues, describes four categories.

| Category | Elements | What it looks like on a ward or in theatre |
|---|---|---|
| Situation awareness | Gathering information, understanding it, projecting ahead | Noticing a rising heart rate before the blood pressure falls |
| Decision-making | Considering options, selecting and communicating, reviewing | Choosing to call the registrar rather than "wait and see" |
| Communication and teamwork | Exchanging information, establishing shared understanding, coordinating | Clear closed-loop handover of a sick patient |
| Leadership | Setting standards, supporting others, coping with pressure | Calmly organising a team at a cardiac arrest |

House officers can demonstrate all four. Selection panels and consultants notice them, often without naming them.`,
        },
        {
          title: `Communication skills that matter most`,
          content: `- **Structured escalation** using SBAR: situation, background, assessment, recommendation.
- **Closed-loop communication**: repeat back instructions, especially drug doses and urgent orders.
- **Graded assertiveness**: when a senior's plan worries you, escalate your concern step by step, from a question to a clear statement of risk.
- **Breaking bad news** using a structured approach such as SPIKES: setting, perception, invitation, knowledge, emotions, strategy and summary.
- **Communicating with families** in their own language or through an interpreter, avoiding jargon, and documenting what was said.
- **Speaking up for safety**: anyone in the team can stop a process they believe is unsafe.`,
        },
        {
          title: `Teamwork with nurses and others`,
          content: `Your relationship with the nursing staff is one of the best predictors of how consultants see you. Nurses spend more time with patients than any doctor, know the ward routines and will often be asked informally about you. Respond to calls promptly, explain your plans, write clear instructions, thank people and never shout. The same applies to anaesthetists, theatre staff, laboratory scientists, physiotherapists, dietitians and porters. Surgery is a team sport; residents who cannot work in teams do not become good surgeons.`,
        },
      ],
    },
    {
      title: `Academic Foundations and the Primary Examination`,
      content: `The primary examination of the NPMCN or WACS tests the basic sciences on which surgical practice rests: principally anatomy, physiology and pathology, with related topics such as microbiology, immunology and the principles of surgery depending on the college and faculty. It is a high-stakes examination with a reputation for difficulty, and many candidates need more than one attempt. Starting preparation during internship, rather than after, is one of the most important decisions a future surgeon can make.`,
      subsections: [
        {
          title: `What to study`,
          content: `| Subject | Focus for surgery | Commonly used resources |
|---|---|---|
| Anatomy | Regional and surgical anatomy, relations, blood supply, nerve supply, lymphatic drainage, embryology and applied anatomy | A standard regional anatomy text, an atlas, prosected specimens and surface anatomy on colleagues |
| Physiology | Fluids and electrolytes, acid–base, cardiovascular and respiratory physiology, renal function, the stress response, haemostasis, nutrition | A standard medical physiology textbook |
| Pathology | Inflammation, wound healing, infection, thrombosis and embolism, shock, neoplasia, specific system pathology | A standard general pathology text |
| Principles of surgery | Wound healing, sepsis, nutrition, trauma, surgical oncology | A standard surgical textbook such as Bailey and Love |

Always obtain the current syllabus and examination format from the college. Formats change, and advice from candidates of five years ago may be outdated.`,
        },
        {
          title: `How to study: the evidence`,
          content: `Cognitive psychology has identified study methods that reliably improve long-term retention, and some popular methods that do not. The ratings below follow a widely cited review of learning techniques by Dunlosky and colleagues in 2013.

| Method | Effectiveness | How to use it |
|---|---|---|
| Retrieval practice (testing yourself) | High | Answer questions, write out lists from memory, explain topics aloud without notes |
| Spaced repetition | High | Revisit each topic at increasing intervals over months rather than cramming |
| Interleaving | Moderate to high | Mix subjects and question types within a session |
| Elaboration and explanation | Moderate | Ask "why" and "how" and link facts to clinical cases |
| Rereading notes | Low | Feels productive but produces little durable learning |
| Highlighting | Low | Use sparingly, only as a prelude to self-testing |

The practical implication is to spend most of your study time answering questions and recalling information, not reading passively. Flashcard systems with built-in spacing can be helpful for anatomy facts. Study groups work best when members quiz and explain to each other, not when they read together.`,
        },
        {
          title: `A study plan that survives internship`,
          content: `Internship leaves little time, so the plan must be realistic.

1. Decide on the target sitting and work backwards; most candidates need many months of steady work.
2. Allocate a fixed minimum each day, even if only 45–60 minutes on busy days, and longer blocks on lighter days.
3. Divide the syllabus into units and schedule each unit at least three times: first learning, first review, final review.
4. Use clinical work as revision: read the anatomy of each operation you assist in and the pathology of each specimen you send.
5. Do timed practice questions regularly and analyse every error.
6. Take mock examinations under examination conditions in the final months.
7. Protect sleep in the last weeks; sleep consolidates memory and cramming through the night is counterproductive.`,
        },
        {
          title: `Examination technique`,
          content: `For single best answer questions, read the stem fully, decide what is being asked and form an answer before reading the options. Eliminate clearly wrong options. Beware of answering the question you expected rather than the one written. In structured and essay papers, answer the question asked, use headings, include diagrams in anatomy, and manage time strictly so that no question is left unanswered. In oral examinations, think before speaking, start with a definition or classification, say "I do not know" rather than guessing wildly, and treat examiners as senior colleagues, not enemies.`,
        },
      ],
    },
    {
      title: `Research, Audit and Evidence-Based Practice`,
      content: `Surgical residency in Nigeria requires a research dissertation for the fellowship examination, and selection panels value evidence that a candidate understands research. The house officer year is a good time to learn the difference between audit and research, to complete a small audit and to learn to read papers critically.`,
      subsections: [
        {
          title: `Audit, research and service evaluation`,
          content: `| Feature | Clinical audit | Research | Service evaluation |
|---|---|---|---|
| Question | Are we meeting an agreed standard? | What is the best practice, or is a new idea true? | What does this service currently achieve? |
| Comparison | Practice against a standard | Usually a hypothesis test | Describes current practice without a standard |
| Intervention | No new treatment given | May involve new treatment or randomisation | No new treatment |
| Ethics committee | Usually institutional audit approval | Formal research ethics approval required | Usually institutional approval |
| Output | Change in practice and re-audit | Generalisable new knowledge | Information for local planning |

Always check your hospital's rules. If a project involves any intervention, randomisation, extra tests or the publication of identifiable data, it needs research ethics approval before you start.`,
        },
        {
          title: `The audit cycle step by step`,
          content: `1. Choose a topic that matters to patients and that you can measure, such as VTE prophylaxis prescribing, timing of antibiotic prophylaxis, completeness of consent forms or fluid chart accuracy.
2. Identify a standard from a guideline or a local protocol.
3. Set a target, for example that every eligible patient has a documented VTE risk assessment.
4. Collect data on current practice from a defined sample.
5. Compare practice with the standard and identify the gap.
6. Present the findings at a departmental meeting and agree changes.
7. Implement the changes, for example a checklist or a teaching session.
8. Re-audit after a suitable interval to see whether practice improved.

A completed cycle with re-audit is worth far more than a single data collection. Present it at a departmental meeting or conference and record it in your portfolio.`,
        },
        {
          title: `Critical appraisal basics`,
          content: `Learn to read a paper with a structured set of questions:

- Is the research question clear and relevant?
- Is the study design appropriate for the question? Randomised trials answer questions about treatment; cohort studies answer questions about prognosis and risk; diagnostic accuracy studies need a reference standard.
- Were the participants similar to your patients?
- Were groups comparable at baseline and were outcomes measured without bias?
- Is the result statistically significant, and more importantly is it clinically important?
- Are the confidence intervals narrow enough to guide practice?
- Who funded the study and are there conflicts of interest?

Joining or starting a journal club during internship is the most efficient way to practise. Writing a case report under consultant supervision is a good first publication, provided the patient's consent and confidentiality are respected.`,
        },
      ],
    },
    {
      title: `The Logbook, Portfolio and Reflective Practice`,
      content: `A **logbook** is a contemporaneous record of the procedures and cases in which you took part, with your role and a supervisor's signature. A **portfolio** is a broader collection of evidence of learning: logbook, assessments, courses, audits, presentations, teaching, feedback and reflections. Both are required in residency; starting them in internship shows commitment and gives you material for selection.`,
      subsections: [
        {
          title: `Keeping an honest logbook`,
          content: `The college logbooks used in Nigerian surgical training record each case with the patient's details, diagnosis, operation, the trainee's role, complications and the consultant's signature. Develop the same discipline now.

- Record cases the same day, while details are fresh.
- Record your role accurately: observed, assisted, performed under supervision or performed independently.
- Note complications and outcomes, not only successes.
- Obtain signatures regularly; consultants will not sign a block of entries months later, and some colleges do not accept block signatures.
- Keep the logbook secure, as it may contain identifiable patient information, and follow your institution's data protection rules.

Inflating a logbook is a form of dishonesty. It is easily detected by experienced examiners, who will ask about the operations you claim, and it is a probity matter that can end a career.`,
        },
        {
          title: `Reflective practice`,
          content: `Reflection is the deliberate review of an experience to learn from it. It distinguishes professionals who improve with experience from those who simply repeat the same year many times. Gibbs' reflective cycle, from 1988, is a practical structure.

| Stage | Question to ask |
|---|---|
| Description | What happened? |
| Feelings | What was I thinking and feeling? |
| Evaluation | What was good and bad about the experience? |
| Analysis | What sense can I make of it? What does the literature or guidance say? |
| Conclusion | What else could I have done? |
| Action plan | If it arose again, what would I do? |

Kolb's experiential learning cycle makes the same point more briefly: concrete experience, reflective observation, abstract conceptualisation and active experimentation. Write reflections on significant events, both good and bad. Anonymise patients completely. Focus on learning, not blame.`,
        },
        {
          title: `Workplace-based assessments`,
          content: `Workplace-based assessments (WBAs) are structured observations of real practice, the "does" level of Miller's pyramid. They are used extensively in surgical curricula abroad, such as the United Kingdom's Intercollegiate Surgical Curriculum Programme, and increasingly in African programmes. Whether your college or hospital requires them, and in what form, varies, so check; but you can ask supervisors to use them informally at any time.

| Tool | What is observed | Typical use for a house officer |
|---|---|---|
| DOPS (direct observation of procedural skills) | A ward procedure from consent to aftercare | Catheterisation, chest drain, suturing a laceration |
| Mini-CEX (mini clinical evaluation exercise) | A focused clinical encounter: history, examination, explanation | Assessing an acute abdomen in the emergency room |
| CBD (case-based discussion) | Clinical reasoning and documentation, discussed from the notes | Reviewing your management of a septic postoperative patient |
| PBA (procedure-based assessment) | Steps of an operation, graded by supervision level | Skin closure or abscess drainage in theatre |
| MSF (multisource feedback) | Behaviour as seen by nurses, peers and seniors | Professionalism and teamwork over a posting |

The value of a WBA lies in the feedback conversation, not the form. A form signed without observation is worthless and, like an inflated logbook, a probity issue.`,
        },
        {
          title: `What a strong portfolio contains`,
          content: `- An up-to-date curriculum vitae.
- Logbook summaries by procedure and level of supervision.
- Workplace-based assessments or supervisor reports from each posting.
- Certificates of courses, for example basic life support, trauma care or basic surgical skills courses where available.
- Audit reports and evidence of presentation.
- Publications, abstracts and conference presentations.
- Evidence of teaching medical students or nurses, with feedback.
- Reflections on significant events.
- Letters of appreciation and evidence of service, such as outreach or surgical camps.

Organise it so that you can find any item within a minute. At interview, a candidate who can say "I have the audit report here" makes a strong impression.`,
        },
      ],
    },
    {
      title: `Choosing a Specialty and Preparing for Selection`,
      content: `Choosing a surgical specialty is a decision about the kind of work, patients, hours and life you want for the next three decades. It deserves the same careful thought you would give a major clinical decision.`,
      subsections: [
        {
          title: `Choosing a specialty and programme`,
          content: `Consider the following:

- **The work itself**: elective or emergency, operative or clinic-based, long or short operations, adult or paediatric patients.
- **Your aptitudes**: what you enjoy doing and what supervisors say you do well.
- **Lifestyle**: on-call frequency, emergency load and family commitments.
- **Opportunities**: number of training posts, examination pass rates, prospects after fellowship.
- **The programme**: accreditation status, case volume, consultant availability, teaching culture, research support and how residents describe their experience.

Talk to residents and consultants in the specialty, spend time in it during internship if you can, and attend departmental meetings. Do not choose solely on prestige or income, and do not let a single bad or good consultant decide for you.`,
        },
        {
          title: `References and demonstrated interest`,
          content: `Selection panels rely heavily on what consultants say about candidates. A reference from a consultant who has supervised you closely and can describe specific examples of your work carries far more weight than one from a senior figure who barely knows you.

To earn a strong reference: be reliable, be punctual, follow up your patients, communicate well, accept feedback, read around cases and show interest in the specialty. Ask for a reference politely, well in advance, and give the referee your CV and a summary of the cases and projects you did together. Thank them afterwards and tell them the outcome.`,
        },
        {
          title: `The selection interview`,
          content: `Interviews for residency commonly explore your motivation, knowledge of the specialty and programme, clinical judgement, ethics and professionalism, teamwork and communication, and academic activity. Prepare structured answers to common questions.

| Question type | Example | What the panel looks for |
|---|---|---|
| Motivation | Why surgery? Why this specialty? | Genuine, specific reasons drawn from your experience |
| Clinical scenario | A postoperative patient is hypotensive at night; what do you do? | Safe, structured ABCDE approach and early escalation |
| Ethics | A consultant asks you to falsify a record | Integrity, patient safety and appropriate escalation |
| Teamwork | Describe a conflict with a colleague | Insight, communication and resolution |
| Academic | Tell us about your audit | Understanding of the audit cycle and what changed |
| Insight | What is your main weakness? | Honest, specific answer with evidence of improvement |

Use a structured method for behavioural questions such as STAR: describe the situation, the task, the action you took and the result. Dress professionally, arrive early, know your CV and portfolio thoroughly, and answer honestly. Saying "I do not know, but I would find out by..." is better than inventing an answer.`,
        },
      ],
    },
    {
      title: `Professionalism, Ethics and the Hidden Curriculum`,
      content: `Professionalism is the set of values and behaviours that make patients and society trust doctors. It includes honesty, accountability, respect for patients and colleagues, commitment to competence, confidentiality and appropriate self-regulation. In Nigeria it is codified in the MDCN Code of Medical Ethics, and breaches are dealt with by the Medical and Dental Practitioners Disciplinary Tribunal.`,
      subsections: [
        {
          title: `The hidden curriculum`,
          content: `The **hidden curriculum** is what trainees learn from the culture and behaviour around them rather than from formal teaching, a concept developed in medical education by Hafferty and Franks. It can be positive, as when a consultant shows compassion to a poor patient, or negative, as when juniors learn that shouting at nurses, ignoring consent or covering up errors is normal.

You will see both. Part of becoming a professional is choosing which behaviours to adopt. Ask yourself whether you would be comfortable if the patient, the family or the disciplinary tribunal saw what was being done. If not, do not copy it, and escalate concerns about patient safety through appropriate channels.`,
        },
        {
          title: `Probity and honesty`,
          content: `Probity means being honest and trustworthy. For the future resident it covers:

- Accurate documentation and logbook entries.
- Honesty about mistakes, with prompt disclosure to the patient and the team.
- Accurate CVs and applications; never claim a publication, course or qualification you do not hold.
- Integrity in examinations.
- Avoiding conflicts of interest, including undisclosed private practice during training hours.
- Proper use of hospital resources.

Selection panels and the colleges treat dishonesty more seriously than lack of knowledge, because knowledge can be taught and honesty is much harder to repair.`,
        },
        {
          title: `Bullying, harassment and safe reporting`,
          content: `Surgery has historically had a culture of hierarchy in which bullying and harassment have sometimes been tolerated. Such behaviour harms trainees, damages teamwork and endangers patients, because juniors who are afraid do not speak up. If you experience or witness bullying or harassment, keep a written record, seek support from a trusted senior, the head of department or the residency coordinator, and use your institution's grievance procedures. Commit to never treating juniors this way when you become senior.`,
        },
      ],
    },
    {
      title: `Wellbeing, Fatigue and Burnout`,
      content: `Surgical training is long and the work is hard. Wellbeing is not a luxury; it is a condition of safe practice and of finishing training. Tired, burned-out doctors make more errors, show less empathy and leave the profession.`,
      subsections: [
        {
          title: `Burnout: definition and dimensions`,
          content: `Burnout is a syndrome resulting from chronic workplace stress that has not been successfully managed. This is the wording of the World Health Organization's ICD-11, which classifies burnout as an occupational phenomenon rather than a medical condition. The Maslach model describes three dimensions (ICD-11 calls the third one reduced professional efficacy).

| Dimension | Description | Warning signs |
|---|---|---|
| Emotional exhaustion | Feeling drained and depleted by work | Dread before shifts, irritability, constant tiredness |
| Depersonalisation or cynicism | Detached, negative attitude towards patients and work | Referring to patients as "beds" or "cases", loss of empathy |
| Reduced personal accomplishment | Feeling ineffective and that work does not matter | Loss of confidence, reduced motivation to learn |

Studies in many countries, including surveys of Nigerian resident doctors, have reported high rates of burnout symptoms among surgical trainees. Burnout overlaps with but is distinct from depression. Persistent low mood, loss of interest, hopelessness or any thoughts of self-harm need medical assessment, and you should seek help promptly, as you would advise a patient to do.`,
        },
        {
          title: `Fatigue and performance`,
          content: `Sleep deprivation impairs attention, reaction time, memory and judgement. Prolonged wakefulness produces impairment comparable to that caused by alcohol: in a well-known study by Dawson and Reid, performance after about 17 hours awake resembled that at a blood alcohol concentration of 0.05%, and after about 24 hours awake that at 0.10%. Tired doctors are also at risk on the road after long shifts.

Practical measures include:

- Use short naps during long calls when safe cover is available.
- Avoid driving home when severely fatigued; rest first or arrange transport.
- Use checklists and double-check high-risk tasks such as drug calculations when tired.
- Recognise your own warning signs and tell a colleague or senior if you are unsafe to continue.
- Protect sleep before examinations and important operating days.`,
        },
        {
          title: `Building sustainable habits`,
          content: `Resilience is not the ability to endure unlimited stress; it is the ability to recover and adapt, and it depends as much on the system as on the individual. Personal strategies that help include:

- Regular physical activity, even short sessions.
- Regular meals and hydration during shifts.
- Maintaining relationships with family and friends outside medicine.
- Faith, community or other sources of meaning, where these are important to you.
- Peer support: talking with colleagues who understand the work.
- Mentorship from a senior you trust.
- Basic financial planning: a budget, savings and avoiding debt, because financial stress adds to clinical stress.
- Taking leave when it is due.

Organisational problems such as unsafe rotas, unpaid salaries or lack of equipment should be raised through the appropriate channels, including resident doctors' associations, rather than borne in silence.`,
        },
      ],
    },
    {
      title: `Training in a Resource-Limited Setting and Your Learning Plan`,
      content: `Training in a Nigerian teaching hospital has particular challenges: shortages of staff and equipment, power and water interruptions, patients who pay out of pocket and may delay presentation, and limited library and internet access. It also has particular strengths: a large volume of advanced and varied pathology, early responsibility, and the need to develop clinical skills that do not depend on technology.`,
      subsections: [
        {
          title: `Turning constraints into learning`,
          content: `- **High case volume**: use it, but with supervision and reflection rather than as repetition alone.
- **Late presentations**: learn the natural history of disease and the full range of physical signs, which many trainees elsewhere rarely see.
- **Limited imaging**: strengthen clinical examination and bedside ultrasound skills where training is available.
- **Cost constraints**: learn to choose investigations and treatments that will change management, and to discuss costs honestly with families.
- **Limited library access**: use free, reputable resources, such as WHO publications, open-access journals and college materials, and share resources within study groups.
- **Surgical outreach and camps**: these provide supervised operative experience and service to communities.

Always maintain the same standards of asepsis, consent, documentation and safety regardless of resources. Lack of equipment is never a reason to abandon principles.`,
        },
        {
          title: `Building a personal learning plan`,
          content: `A personal learning plan turns intentions into action. Use SMART goals: specific, measurable, achievable, relevant and time-bound. Review the plan with a mentor every few months.

| Domain | Example goal | Evidence of completion |
|---|---|---|
| Clinical | Insert ten urinary catheters with documented supervision by the end of the surgical posting | Logbook entries signed |
| Operative | Tie secure one-handed knots at depth in under the target time by the end of the third month | Supervisor observation |
| Academic | Complete the anatomy of the upper limb and thorax with weekly self-testing | Practice question scores |
| Research | Complete an audit of VTE prophylaxis with re-audit within the internship year | Audit report and presentation |
| Professional | Ask for specific feedback after each theatre session | Feedback log in portfolio |
| Wellbeing | Exercise three times a week and keep one day free of study each week | Personal diary |`,
        },
        {
          title: `A practical algorithm for the internship year`,
          content: `1. In the first month, learn the ward routine, master the core procedures and identify a mentor.
2. In the first three months, decide on a provisional specialty interest and start a regular study plan for the primary examination.
3. During the surgical posting, attend theatre whenever ward work is safely covered, keep a logbook and practise basic skills on bench models.
4. Start an audit in a topic relevant to your posting and complete the first data collection.
5. In the middle of the year, review your learning plan with your mentor and adjust it.
6. Present your audit, complete the re-audit and record everything in your portfolio.
7. Towards the end of internship, obtain references, update your CV and research the programmes you will apply to.
8. Throughout, protect your sleep, health and relationships, and seek help early if you are struggling.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Competence is built by supervised, deliberate practice with feedback, not by time served alone`,
    `Postgraduate surgical training in Nigeria is regulated by the NPMCN and WACS through primary, membership and fellowship examinations, a logbook and a dissertation`,
    `Always check the current regulations of the college and the hospital advertisement; requirements change`,
    `CanMEDS describes seven roles, only one of which is purely technical; selection panels judge all seven`,
    `Miller's pyramid shows why knowledge alone is insufficient: consultants judge what you actually do on the ward`,
    `Entrustment levels give a precise language for asking for supervision and feedback`,
    `Complete the cognitive stage of motor learning on bench models so theatre time is used for refinement`,
    `Retrieval practice and spaced repetition are the most effective study methods for the primary examination; rereading and highlighting are weak`,
    `A complete audit cycle includes a standard, data collection, change and re-audit`,
    `An honest, contemporaneous logbook with regular signatures is essential; inflating it is a probity matter`,
    `Strong references come from consultants who have watched you work closely and reliably`,
    `Non-technical skills such as situation awareness, communication and teamwork are major determinants of patient safety`,
    `Burnout has three dimensions: emotional exhaustion, depersonalisation and reduced personal accomplishment; seek help early`,
  ],

  examTips: [
    `For the primary examination, obtain the current syllabus from the college and practise timed questions regularly; analyse every error`,
    `In anatomy answers, use labelled diagrams and include applied clinical relevance`,
    `In single best answer questions, form your answer before reading the options and eliminate clearly wrong options`,
    `In orals, begin with a definition or classification and say "I do not know" rather than guessing wildly`,
    `At selection interviews, answer clinical scenarios with a structured ABCDE approach and early escalation`,
    `Use the STAR structure (situation, task, action, result) for behavioural interview questions`,
    `Know the difference between audit and research and be ready to describe your audit cycle and what changed`,
  ],

  clinicalPearls: [
    `Ask "which entrustment level would you give me for this?" to turn vague encouragement into specific feedback`,
    `Read the anatomy and steps of tomorrow's operation tonight; an informed assistant is invited to do more`,
    `Follow up the patients you admit; every unconfirmed diagnosis is a lost lesson in pattern recognition`,
    `The nurses' view of you reaches the consultants; respond promptly, explain plans and stay courteous`,
    `Record logbook entries the same day and get signatures regularly; block signatures are often refused`,
    `Use clinical work as revision: read the anatomy of each operation and the pathology of each specimen you send`,
    `Bad habits learned on a bench model are carried into theatre; use real instruments correctly from the start`,
    `When tired, slow down and double-check high-risk tasks such as drug calculations`,
  ],

  commonMistakes: [
    `Delaying preparation for the primary examination until after internship`,
    `Spending study time rereading and highlighting rather than testing yourself`,
    `Standing passively in theatre without preparing anatomy or the steps of the operation`,
    `Inflating the logbook or CV, which is detectable and a serious probity issue`,
    `Collecting audit data once without implementing change or re-auditing`,
    `Asking a senior who hardly knows you for a reference instead of a consultant who has supervised you closely`,
    `Ignoring signs of burnout or depression and failing to seek help`,
    `Assuming entry requirements are the same as in previous years instead of reading current regulations`,
  ],

  references: [
    `Frank JR, Snell L, Sherbino J, editors. CanMEDS 2015 Physician Competency Framework. Ottawa: Royal College of Physicians and Surgeons of Canada; 2015.`,
    `Miller GE. The assessment of clinical skills/competence/performance. Acad Med. 1990;65(9 Suppl):S63–S67.`,
    `ten Cate O. Entrustability of professional activities and competency-based training. Med Educ. 2005;39(12):1176–1177.`,
    `Ericsson KA, Krampe RT, Tesch-Römer C. The role of deliberate practice in the acquisition of expert performance. Psychol Rev. 1993;100(3):363–406.`,
    `Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386(9993):569–624.`,
    `Yule S, Flin R, Paterson-Brown S, Maran N. Non-technical skills for surgeons in the operating room: a review of the literature. Surgery. 2006;139(2):140–149.`,
    `Martin JA, Regehr G, Reznick R, et al. Objective structured assessment of technical skill (OSATS) for surgical residents. Br J Surg. 1997;84(2):273–278.`,
    `Reznick RK, MacRae H. Teaching surgical skills: changes in the wind. N Engl J Med. 2006;355(25):2664–2669.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med. 2009;360(5):491–499.`,
    `Maslach C, Leiter MP. Understanding the burnout experience: recent research and its implications for psychiatry. World Psychiatry. 2016;15(2):103–111.`,
    `Gibbs G. Learning by Doing: A Guide to Teaching and Learning Methods. Oxford: Further Education Unit, Oxford Polytechnic; 1988.`,
    `Kolb DA. Experiential Learning: Experience as the Source of Learning and Development. Englewood Cliffs, NJ: Prentice Hall; 1984.`,
    `Fitts PM, Posner MI. Human Performance. Belmont, CA: Brooks/Cole; 1967.`,
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Dunlosky J, Rawson KA, Marsh EJ, Nathan MJ, Willingham DT. Improving students' learning with effective learning techniques: promising directions from cognitive and educational psychology. Psychol Sci Public Interest. 2013;14(1):4–58.`,
    `Dawson D, Reid K. Fatigue, alcohol and performance impairment. Nature. 1997;388(6639):235.`,
    `Hafferty FW, Franks R. The hidden curriculum, ethics teaching, and the structure of medical education. Acad Med. 1994;69(11):861–871.`,
    `World Health Organization. Burn-out an "occupational phenomenon": International Classification of Diseases (ICD-11). Geneva: WHO; 2019.`,
    `Federal Republic of Nigeria. Medical Residency Training Act, 2017.`,
    `Medical and Dental Council of Nigeria. Code of Medical Ethics in Nigeria. Abuja: MDCN; 2008.`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A house officer has inserted many urinary catheters with nobody watching. At the end of the posting, the consultant writes that he "could not judge her catheterisation because he never saw it". Using Miller's pyramid, which level of assessment is missing from her record?`,
      options: [
        `Knows, tested by written questions on urinary anatomy`,
        `Knows how, tested by clinical scenario questions`,
        `Does, assessed by observation of actual practice in the workplace`,
        `Shows how, assessed by an OSCE station on a manikin`,
        `Expert, assessed by her ability to teach others`,
      ],
      correctAnswer: 2,
      explanation: `Miller's top level, "does", refers to actual performance in real practice, judged by workplace observation, signed logbooks and supervisor reports. The consultant's comment shows that no one observed her real practice. "Shows how" is performance in a controlled setting such as an OSCE, which is not the same as real ward practice. "Knows" and "knows how" are knowledge levels. "Expert" is a Dreyfus stage, not a level of Miller's pyramid, so it does not answer the question.`,
    },
    {
      id: `q2`,
      question: `A house officer wants to improve his knot tying before his first general surgery list. He has three weeks and about 30 minutes each evening. Which practice plan is most consistent with the evidence on deliberate practice?`,
      options: [
        `Short daily sessions focused on his slipping deep knots, with self-video review and weekly feedback from a registrar`,
        `One four-hour session on the final weekend, tying as many knots as possible`,
        `Watching videos of expert surgeons each evening without physical practice`,
        `Practising only the knots he already ties well so as to build confidence`,
        `Waiting to learn in theatre, since real tissue is the only valid training medium`,
      ],
      correctAnswer: 0,
      explanation: `Deliberate practice is focused on specific weaknesses, distributed over time, and accompanied by feedback. Short daily sessions targeting deep knots, with video and supervisor feedback, meet all these criteria. A single long session is massed rather than distributed practice and is less effective for retention. Watching videos helps the cognitive stage but does not build motor skill alone. Practising existing strengths avoids the edge of ability, and waiting for theatre wastes patient time on the cognitive stage.`,
    },
    {
      id: `q3`,
      question: `A registrar tells a house officer: "You can close the skin on the next case; I'll be in the coffee room and you can call me if anything is unusual." In the entrustment scale used for entrustable professional activities, which level is this?`,
      options: [
        `Level 1, observation only`,
        `Level 2, direct proactive supervision`,
        `Level 5, supervising others`,
        `Level 4, unsupervised practice`,
        `Level 3, indirect reactive supervision`,
      ],
      correctAnswer: 4,
      explanation: `At level 3 the trainee acts with indirect, reactive supervision: the supervisor is not present but is quickly available on request. This matches a registrar in the coffee room who can be called. Level 2 would require the registrar to be scrubbed or physically present. Level 4 means unsupervised practice with only distant oversight. Level 1 is observation only, and level 5 means the trainee supervises others, neither of which applies here.`,
    },
    {
      id: `q4`,
      question: `A house officer is preparing for the primary examination. She spends most evenings rereading and highlighting her anatomy textbook and feels she "knows" the material, but she scores poorly on practice questions. Which change is most likely to improve her performance?`,
      options: [
        `Highlight in several colours to improve visual memory`,
        `Replace most rereading with self-testing and space her reviews of each topic over months`,
        `Read a second, larger anatomy textbook to gain more detail`,
        `Study only in the final two months before the examination to keep facts fresh`,
        `Rewrite her textbook notes in full to improve recall`,
      ],
      correctAnswer: 1,
      explanation: `Retrieval practice and spaced repetition are the methods with the strongest evidence for long-term retention. Rereading and highlighting produce a feeling of familiarity without durable recall, which explains her poor question scores. A larger textbook adds material without changing method. Cramming in the last two months is massed practice and leads to rapid forgetting. Copying notes in full is time-consuming and mostly passive unless done from memory.`,
    },
    {
      id: `q5`,
      question: `A house officer reviews the timing of antibiotic prophylaxis in 40 consecutive patients undergoing elective hernia repair, comparing practice with the hospital protocol that recommends administration within 60 minutes before incision. No change in treatment is made. What best describes this project?`,
      options: [
        `A randomised controlled trial requiring a data safety monitoring board`,
        `A case series requiring individual patient consent for publication`,
        `Service evaluation, because no standard is involved`,
        `Clinical audit, measuring practice against an agreed standard`,
        `Research requiring full research ethics approval before data collection`,
      ],
      correctAnswer: 3,
      explanation: `Clinical audit compares current practice with an agreed standard, here the protocol for antibiotic timing, without giving any new treatment. It usually requires institutional audit approval rather than full research ethics approval. It is not research because it tests no hypothesis and introduces no intervention. It is not service evaluation because there is a defined standard. It is not a trial or a case series. The audit should be completed with change and re-audit.`,
    },
    {
      id: `q6`,
      question: `A house officer completed an audit showing that only half of surgical inpatients had a documented VTE risk assessment. He presented the result at a departmental meeting. What is the most important next step to complete the audit cycle?`,
      options: [
        `Implement an agreed change, such as an admission checklist, then re-audit practice after a suitable interval`,
        `Publish the result immediately in an international journal`,
        `Collect data on a larger sample to confirm the finding`,
        `Seek research ethics approval to continue the project`,
        `Name the doctors who failed to complete assessments at the next meeting`,
      ],
      correctAnswer: 0,
      explanation: `An audit cycle is only complete when an agreed change is implemented and practice is re-audited to see whether it improved. Collecting a larger sample delays action and does not close the loop. Publication may follow, but improvement is the priority. Ethics approval is not usually needed for audit. Naming individuals creates a blame culture, discourages honest reporting and is contrary to the purpose of audit, which is system improvement.`,
    },
    {
      id: `q7`,
      question: `A house officer's logbook shows 40 appendicectomies recorded as "performed", but on questioning he can describe only the steps of the skin incision and closure. What is the most important concern about this logbook?`,
      options: [
        `It contains too few cases for a surgical posting`,
        `It omits patient names, making it invalid`,
        `It does not include any emergency procedures`,
        `It misrepresents his role, which is a probity issue that examiners will detect`,
        `It should have been signed in a single block at the end of the posting`,
      ],
      correctAnswer: 3,
      explanation: `Recording procedures as performed when one only assisted or did the skin incision misrepresents the trainee's role. This is dishonest, is a probity matter and is readily detected by examiners who ask about the operations. The number of cases and their emergency nature are not the issue. Block signatures at the end of a posting are often refused and do not validate inaccurate entries. The logbook must record roles accurately as observed, assisted, supervised or independent.`,
    },
    {
      id: `q8`,
      question: `At a residency selection interview, a candidate is asked: "A consultant asks you to alter the time on a fluid chart after a patient deteriorated." Which response best demonstrates professionalism?`,
      options: [
        `Agree to alter the record because the consultant carries overall responsibility`,
        `Decline politely, explain that records must not be falsified, document accurately and escalate the concern appropriately`,
        `Alter the record but write a private note of the true events`,
        `Refuse and immediately report the consultant to the police`,
        `Ignore the request and say nothing to anyone`,
      ],
      correctAnswer: 1,
      explanation: `Falsifying records is dishonest and harms patients and the legal process. The professional response is to decline politely, keep the records accurate and escalate the concern through appropriate channels such as the head of department. Agreeing or altering the record with a private note is still falsification. Saying nothing fails the duty to raise safety concerns. Going straight to the police is disproportionate as a first step and bypasses institutional procedures.`,
    },
    {
      id: `q9`,
      question: `A house officer notices that she now refers to patients as "the bed 12 hernia", feels drained before every call and believes nothing she does makes a difference. Which description best fits her state?`,
      options: [
        `Normal adaptation to surgery, requiring no action`,
        `Situational anxiety related to examination preparation`,
        `Impostor phenomenon, which affects only high-achieving trainees`,
        `Fatigue alone, which resolves with one night of rest`,
        `Burnout, with emotional exhaustion, depersonalisation and reduced personal accomplishment`,
      ],
      correctAnswer: 4,
      explanation: `These features match the three Maslach dimensions of burnout: emotional exhaustion (drained before calls), depersonalisation (referring to patients as bed numbers) and reduced personal accomplishment. Burnout needs recognition and action, not acceptance as normal. Simple fatigue would improve with rest. Impostor phenomenon is a feeling of being a fraud despite success, which is different. She should seek support and be screened for depression if mood symptoms persist.`,
    },
    {
      id: `q10`,
      question: `A house officer has been asked to assist at a thyroidectomy tomorrow. Which preparation is most likely to make her a useful assistant and increase her learning?`,
      options: [
        `Arrive on time and wait for instructions in theatre`,
        `Read about thyroid cancer survival statistics`,
        `Read the anatomy of the thyroid, including the recurrent laryngeal nerves and parathyroids, and the steps and complications of the operation`,
        `Prepare a presentation on the history of thyroid surgery`,
        `Read the operation note of the last thyroidectomy without studying the anatomy`,
      ],
      correctAnswer: 2,
      explanation: `An informed assistant understands the relevant anatomy, especially structures at risk such as the recurrent laryngeal nerves and parathyroid glands, and the operative steps and complications. This allows her to anticipate, retract usefully and learn. Waiting passively wastes the opportunity. Survival statistics and history are less relevant to the task. Reading an operation note without the anatomy gives limited understanding of what she will see and why.`,
    },
    {
      id: `q11`,
      question: `A house officer admits a patient with right iliac fossa pain diagnosed as appendicitis. Two days later the registrar tells her the patient had an ovarian torsion. Which habit best builds her clinical pattern recognition?`,
      options: [
        `Accept the outcome and move on to the next patient`,
        `Follow up her patients to learn their final diagnoses and reflect on what she missed`,
        `Avoid admitting patients with abdominal pain in future`,
        `Read about appendicitis only, since it is the commonest diagnosis`,
        `Ask for a CT scan on every patient with abdominal pain`,
      ],
      correctAnswer: 1,
      explanation: `Pattern recognition develops from seeing many cases and learning what happened to them. Following up patients and reflecting on missed diagnoses provides the feedback that builds expertise. Moving on discards the lesson. Avoiding such patients prevents learning. Reading only about appendicitis encourages anchoring. Routine CT for all patients is costly, unavailable in many settings and not a substitute for clinical reasoning.`,
    },
    {
      id: `q12`,
      question: `At handover, a patient is described as having "postoperative ileus". The house officer accepts this without examining the patient, who later proves to have an anastomotic leak. Which cognitive error is best illustrated?`,
      options: [
        `Availability bias`,
        `Confirmation bias in laboratory interpretation`,
        `Search satisficing`,
        `Representativeness restraint`,
        `Diagnostic momentum`,
      ],
      correctAnswer: 4,
      explanation: `Diagnostic momentum occurs when a diagnostic label, once attached, is passed on and accepted without critical review. Accepting "ileus" from handover without reassessment is a classic example. Availability bias is favouring diagnoses recently encountered. Search satisficing is stopping after one abnormality is found. Representativeness restraint is missing atypical presentations. Confirmation bias in laboratory interpretation is not the main problem here. Every handed-over label should be checked.`,
    },
    {
      id: `q13`,
      question: `A house officer interested in surgery has worked closely with Consultant A for three months and has rarely met Consultant B, a well-known professor. Whom should she ask for a reference for residency?`,
      options: [
        `Consultant A, who can give specific examples of her work`,
        `Consultant B, because his name carries more weight`,
        `Both, but only Consultant B's reference should be submitted`,
        `A family friend who is a senior surgeon elsewhere`,
        `A senior resident, because consultants are too busy`,
      ],
      correctAnswer: 0,
      explanation: `Selection panels value references from consultants who have supervised the candidate closely and can give specific examples of clinical performance, reliability and attitude. Consultant A meets these criteria. A reference from a well-known figure who barely knows her is generic and weak. A family friend may have a conflict of interest and lacks direct observation. Senior residents may contribute, but programmes usually require consultant references.`,
    },
    {
      id: `q14`,
      question: `At a selection interview, a candidate is asked to describe a time when he disagreed with a colleague. Which approach best structures his answer?`,
      options: [
        `Describe the colleague's faults in detail`,
        `Say he has never disagreed with anyone`,
        `Give a hypothetical answer about what he would do`,
        `Use the STAR method, describing the situation, task, action taken and result`,
        `Change the subject to his research achievements`,
      ],
      correctAnswer: 3,
      explanation: `Behavioural interview questions are best answered with a real example structured using STAR: the situation, the task, the action taken and the result, followed by reflection. This shows insight and communication skills. Criticising the colleague suggests poor teamwork. Claiming never to disagree is implausible. A hypothetical answer avoids the question's request for real experience. Changing the subject suggests evasiveness.`,
    },
    {
      id: `q15`,
      question: `A house officer is learning a subcuticular closure. In the first session he must think through each step, his movements are slow and he makes frequent errors. According to Fitts and Posner, which stage is he in, and what does he need most?`,
      options: [
        `Autonomous stage; he needs more demanding conditions`,
        `Associative stage; he needs varied practice in theatre`,
        `Cognitive stage; he needs clear explanation, demonstration and the task broken into steps`,
        `Expert stage; he needs to teach others`,
        `Proficient stage; he needs consultation for unusual cases`,
      ],
      correctAnswer: 2,
      explanation: `In the cognitive stage the learner understands the task and must think through each step; movements are slow and error-prone. The learner needs clear explanation, demonstration and breakdown into steps, ideally on bench models. The associative stage follows, with smoother sequences refined by feedback. The autonomous stage is automatic performance. Expert and proficient are Dreyfus stages, not Fitts and Posner stages, and do not fit his behaviour.`,
    },
    {
      id: `q16`,
      question: `A house officer in a hospital with few simulators wants to practise laparoscopic hand–eye coordination. Which is the most practical and effective option?`,
      options: [
        `Wait until residency when a virtual reality simulator may be available`,
        `Watch laparoscopic videos on a phone without physical practice`,
        `Practise only open surgical skills, since laparoscopy is not done in Nigeria`,
        `Ask to operate laparoscopically on a patient under supervision without prior practice`,
        `Build a box trainer from a cardboard box, a phone camera and simple instruments and practise regularly`,
      ],
      correctAnswer: 4,
      explanation: `Low-cost box trainers built from a cardboard box and a phone camera allow repeated practice of laparoscopic hand–eye coordination and are widely used where commercial simulators are unavailable. Waiting delays learning. Videos help understanding but not motor skill. Laparoscopic surgery is performed in a number of Nigerian centres, so the statement is untrue. Operating on a patient without completing the cognitive stage on a model exposes the patient to avoidable risk.`,
    },
    {
      id: `q17`,
      question: `A nurse calls a house officer about a postoperative patient whose heart rate has risen from 88 to 115 beats per minute over four hours, though the blood pressure is normal. The house officer reviews the patient, suspects early bleeding and calls the registrar. Which non-technical skill category is chiefly demonstrated?`,
      options: [
        `Leadership, by setting standards for the team`,
        `Communication with families`,
        `Situation awareness, by gathering information and projecting ahead`,
        `Technical skill in haemostasis`,
        `Teaching others`,
      ],
      correctAnswer: 2,
      explanation: `Situation awareness in the NOTSS framework involves gathering information, understanding its meaning and projecting what will happen next. Recognising a rising heart rate as a possible early sign of bleeding before hypotension develops is a clear example. Leadership involves setting standards and supporting the team, which is not the main feature. Communication with families and teaching are not described. Haemostasis is a technical skill not performed here.`,
    },
    {
      id: `q18`,
      question: `A house officer is worried that a senior's plan to discharge a postoperative patient with a fever and tachycardia is unsafe. Which approach best uses graded assertiveness?`,
      options: [
        `Raise the concern with increasing clarity, from a question to a clear statement of risk and a request to review, escalating further if needed`,
        `Discharge the patient as instructed, since the senior is responsible`,
        `Refuse loudly in front of the patient and family`,
        `Say nothing but document disagreement in the notes`,
        `Ask the patient to refuse discharge`,
      ],
      correctAnswer: 0,
      explanation: `Graded assertiveness means raising a concern in steps of increasing clarity: first a question, then a statement of the concern, then a clear statement of risk with a request for action, and finally escalation to a more senior person if needed. Silent compliance or documentation without action fails the patient. Confrontation in front of the patient damages trust and teamwork. Asking the patient to refuse discharge is manipulative and inappropriate.`,
    },
    {
      id: `q19`,
      question: `A house officer is debating whether to apply for orthopaedics or plastic surgery. Which approach to the decision is most sound?`,
      options: [
        `Choose the specialty with the highest perceived income`,
        `Follow the choice of her closest friend`,
        `Choose the specialty of the first consultant who was kind to her`,
        `Gain exposure to both, talk to residents and consultants, and consider the work, her aptitudes, lifestyle and programme quality`,
        `Delay the decision until after residency selection`,
      ],
      correctAnswer: 3,
      explanation: `Choosing a specialty should be based on exposure to the work, honest assessment of aptitudes and interests, lifestyle considerations, training opportunities and programme quality, informed by discussions with residents and consultants. Income, friends' choices or one consultant's kindness are poor bases for a decision lasting decades. Delaying the decision until after selection is impossible, because applications are specialty-specific and preparation, including the primary examination, depends on the choice.`,
    },
    {
      id: `q20`,
      question: `A house officer has finished a long night call and feels severely drowsy. She lives 40 minutes away and plans to drive home immediately. What is the most appropriate advice?`,
      options: [
        `Drive with the windows open and the radio loud to stay awake`,
        `Rest before driving or arrange alternative transport, because fatigue impairs driving like alcohol`,
        `Drink several strong coffees and drive immediately`,
        `Drive home as quickly as possible to minimise time on the road`,
        `Take a sedative to relax and then drive`,
      ],
      correctAnswer: 1,
      explanation: `Prolonged wakefulness impairs attention and reaction time, with effects comparable in some studies to alcohol intoxication. Severely fatigued doctors should rest before driving or arrange other transport. Open windows, loud music and coffee are unreliable countermeasures. Driving fast increases risk. A sedative would worsen impairment and is dangerous. Protecting yourself after calls is part of professional responsibility.`,
    },
    {
      id: `q21`,
      question: `A house officer wants to know whether a recent randomised trial of a new skin closure technique should change practice. The result is statistically significant, but the confidence interval for the difference in wound infection ranges from a tiny to a moderate benefit, and the trial population was mostly elective adult patients in a high-income country. What is the most important additional question?`,
      options: [
        `Was the trial published in a journal with a high impact factor?`,
        `Did the authors use complex statistics?`,
        `How many authors were there?`,
        `Are the trial patients similar to mine, and is the effect clinically important in my setting?`,
        `Was the abstract well written?`,
      ],
      correctAnswer: 3,
      explanation: `Critical appraisal asks whether results are valid, clinically important and applicable. A statistically significant result with an interval including a tiny benefit, in a different population, raises questions of applicability and clinical importance in the reader's own setting. Journal impact factor, statistical complexity, author numbers and abstract quality do not determine whether the findings should change practice for her patients.`,
    },
    {
      id: `q22`,
      question: `A newly appointed resident notices that seniors on his unit routinely shout at nurses and skip consent discussions when theatre is busy. He begins to do the same. What concept best explains this?`,
      options: [
        `The formal curriculum`,
        `The hidden curriculum, in which behaviours are learned from the culture around the trainee`,
        `Deliberate practice`,
        `The Dreyfus expert stage`,
        `Reflective practice`,
      ],
      correctAnswer: 1,
      explanation: `The hidden curriculum describes what trainees learn from the culture and behaviour of those around them, rather than from formal teaching. Unprofessional behaviours can be adopted this way. The formal curriculum is the explicit syllabus. Deliberate practice is focused skill improvement. Reflective practice would help him recognise and reject these behaviours. The Dreyfus expert stage concerns skill level, not learned culture.`,
    },
    {
      id: `q23`,
      question: `After a patient she cared for developed a pressure sore that might have been prevented, a house officer wants to write a reflection for her portfolio. Which structure is most appropriate?`,
      options: [
        `A detailed account naming the nurses responsible`,
        `A copy of the incident report without comment`,
        `A short statement that the event was not her fault`,
        `A description including the patient's name and hospital number for accuracy`,
        `Gibbs' cycle: description, feelings, evaluation, analysis, conclusion and action plan, with the patient anonymised`,
      ],
      correctAnswer: 4,
      explanation: `Gibbs' reflective cycle provides a structure that moves from description and feelings through evaluation and analysis to conclusions and an action plan. Reflections must be fully anonymised and focused on learning, not blame. Naming staff creates blame and may breach fairness. Copying an incident report adds no reflection. Denying responsibility prevents learning. Including identifiable patient details breaches confidentiality.`,
    },
    {
      id: `q24`,
      question: `A house officer intends to apply for surgical residency in a Nigerian teaching hospital next year. A senior tells her the primary examination is not required for entry because "it wasn't required in my time". What should she do?`,
      options: [
        `Accept the senior's advice and not register for the examination`,
        `Assume every programme has identical rules`,
        `Check the current regulations of the college and the advertisement of each hospital she will apply to`,
        `Wait until after the interview to find out`,
        `Ask a friend who applied to a different specialty`,
      ],
      correctAnswer: 2,
      explanation: `Entry requirements change and differ between colleges, specialties and hospitals. Many Nigerian programmes require a pass in the primary examination before or soon after appointment. The reliable source is the current college regulations and the hospital advertisement. A senior's memory from years ago may be outdated. Assuming identical rules or waiting until after the interview risks disqualification. A friend in another specialty may face different rules.`,
    },
    {
      id: `q25`,
      question: `A house officer is drawing up a personal learning plan. Which goal best meets the SMART criteria?`,
      options: [
        `Complete and present an audit of VTE prophylaxis, including re-audit, by the end of the internship year`,
        `Become a better surgeon`,
        `Read more anatomy`,
        `Improve communication skills at some point`,
        `Do research when time allows`,
      ],
      correctAnswer: 0,
      explanation: `SMART goals are specific, measurable, achievable, relevant and time-bound. Completing and presenting an audit with re-audit by the end of internship meets all five: it is specific, its completion can be verified, it is feasible for a house officer, it is relevant to surgical training and it has a deadline. The other options are vague, lack measurable outcomes and have no time frame, so they are unlikely to be achieved or reviewed.`,
    },
  ],
};

export default article;
