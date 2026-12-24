import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Surgical Audit and Quality Improvement: Evidence-Based Practice for Safer Surgery`,

  overview: `On a Monday morning the general surgery unit meets for its weekly morbidity and mortality conference. Three cases are on the list: a 46-year-old woman who developed a deep wound infection with fascial dehiscence after an emergency laparotomy for typhoid perforation, a 70-year-old man who died on the second postoperative day after a Hartmann procedure for obstructed sigmoid volvulus, and a 9-year-old boy whose appendicectomy was delayed by 30 hours because no theatre slot and no anaesthetist were available. The senior registrar presenting the first case notices that this is the fourth fascial dehiscence in the unit this quarter. The consultant asks a simple question: "Is that more than we should expect, and how would we know?"

That question is the starting point of surgical audit and quality improvement. Every surgeon believes that his or her results are good. Few can prove it, and fewer still can show that their results are getting better. **Clinical audit** is the systematic comparison of what we actually do against an agreed standard of what we ought to do, followed by change and remeasurement. **Quality improvement (QI)** is the wider discipline of making care safer, more effective, more efficient and more patient-centred, using structured methods borrowed from engineering and management, such as the Plan–Do–Study–Act cycle, statistical process control and the design of reliable systems. **Evidence-based practice** supplies the standards: it is the conscientious use of the best available research evidence, integrated with clinical expertise and the values of the patient, to decide what good care looks like.

These three ideas belong together. Evidence tells us what should happen; audit tells us whether it does; quality improvement closes the gap. A unit that reads the literature but never measures itself has no idea whether its patients benefit. A unit that measures but never changes is merely counting. A unit that changes practice without evidence or measurement may make things worse and never notice.

Surgery is a particularly good field for these methods. Its outcomes are frequent, measurable and often visible within 30 days: wound infection, anastomotic leak, return to theatre, readmission and death. Its processes are well defined: consent, site marking, antibiotic prophylaxis, venous thromboembolism prophylaxis, swab and instrument counts, and handover. Its failures are often system failures rather than failures of individual skill, which means that they can be designed out. The global burden is large. The Lancet Commission on Global Surgery estimated that around five billion people lack access to safe, affordable surgical and anaesthesia care when needed, and the African Surgical Outcomes Study found that surgical patients in Africa were about twice as likely to die after surgery as the global average, despite being younger and having fewer risk factors. Much of that excess mortality occurs after a complication has been recognised, that is, in the failure to rescue, and failure to rescue is precisely the kind of problem that audit and quality improvement are designed to address.

This lecture covers the history and definitions of quality in surgery, the difference between audit, research and service evaluation, the audit cycle in practical detail, the measurement of quality with structure, process and outcome indicators, risk adjustment and the statistics of variation, the morbidity and mortality conference, surgical site infection surveillance, the science of patient safety and the WHO Surgical Safety Checklist, root cause analysis and other tools for investigating harm, the Model for Improvement and Lean methods, evidence-based practice and critical appraisal, national audits and registries, and the practical conduct of audit in a resource-limited Nigerian teaching hospital. It ends with a worked example that a resident could carry out on his or her own unit next month.`,

  learningObjectives: [
    `Define clinical audit, quality improvement, research and service evaluation, and distinguish them by purpose, method and ethical requirement.`,
    `Describe each stage of the clinical audit cycle, write measurable criteria and standards, and plan a valid re-audit that closes the loop.`,
    `Classify quality indicators using the Donabedian structure–process–outcome model and explain why outcome comparisons need risk adjustment with tools such as ASA, POSSUM and P-POSSUM.`,
    `Interpret run charts, statistical process control charts, CUSUM charts and funnel plots, and distinguish common-cause from special-cause variation.`,
    `Grade postoperative complications with the Clavien–Dindo classification and organise a non-punitive, educational morbidity and mortality conference.`,
    `Apply CDC surveillance definitions of surgical site infection and describe an evidence-based prevention bundle.`,
    `Explain the systems approach to error, the WHO Surgical Safety Checklist and the evidence behind it, and conduct a root cause analysis of an adverse event.`,
    `Use the Model for Improvement and PDSA cycles to design and test a change, and adapt audit and quality improvement methods to a resource-limited setting.`,
  ],

  sections: [
    {
      title: `History and Definitions of Quality in Surgery`,
      content: `The idea that surgeons should count and publish their results is older than modern surgery. In the 1850s Florence Nightingale used carefully collected mortality statistics and her famous polar area diagrams to show that most soldiers in the Crimean War died of preventable infection rather than battle wounds, and she argued that hospitals should publish uniform statistics of outcome. Ignaz Semmelweis in Vienna compared maternal mortality between two obstetric clinics, identified handwashing as the decisive difference and showed that mortality fell when the practice changed: an early example of measuring, changing and remeasuring.

The surgeon most associated with audit is Ernest Amory Codman of the Massachusetts General Hospital, who in the early twentieth century proposed the **"End Result Idea"**: every hospital should follow every patient long enough to determine whether treatment had succeeded, and if not, should ask why, so that similar failures could be prevented. He classified failures as due to errors of skill, judgement, equipment or diagnosis, and to the patient's disease or refusal of treatment. His colleagues were hostile, he lost his staff appointment and founded his own small "End Result Hospital", but his ideas became the foundation of the hospital standardisation movement and, eventually, of modern outcome registries.

In the 1960s Avedis Donabedian provided the framework that still organises quality measurement: the quality of care can be judged by its **structure** (the setting and resources), its **process** (what is actually done to and for the patient) and its **outcome** (the effect on the health of the patient). In the United Kingdom, medical audit was made a formal expectation of every doctor in the National Health Service by the reforms of 1989–1991, and later inquiries into excess deaths in paediatric cardiac surgery and in hospital care made the monitoring of outcomes a central concern of surgical professionalism.`,
      subsections: [
        {
          title: `What is quality of care?`,
          content: `The most widely used definition comes from the United States Institute of Medicine: quality is the degree to which health services for individuals and populations increase the likelihood of desired health outcomes and are consistent with current professional knowledge. Its report Crossing the Quality Chasm described six domains, which remain a useful checklist when choosing what to audit.

| Domain | Meaning | Surgical example |
|---|---|---|
| Safe | Avoiding harm from care intended to help | Correct-site surgery; no retained swabs |
| Effective | Care based on evidence, avoiding overuse and underuse | VTE prophylaxis given to high-risk patients |
| Patient-centred | Respecting preferences, needs and values | Informed consent with alternatives explained |
| Timely | Reducing harmful delays | Laparotomy for peritonitis within hours, not days |
| Efficient | Avoiding waste of equipment, supplies and energy | Day-case hernia repair instead of a three-day admission |
| Equitable | Quality not varying by sex, ethnicity, location or wealth | Emergency surgery not delayed until a deposit is paid |

The last domain deserves emphasis in Nigeria, where out-of-pocket payment means that the timing and completeness of surgical care often depend on the family's ability to pay. An audit of time from decision to incision that ignores payment delay will misidentify the cause of the problem.`,
        },
        {
          title: `Key terms used in this lecture`,
          content: `- **Clinical audit:** a quality improvement process that seeks to improve patient care and outcomes through systematic review of care against explicit criteria and the implementation of change.
- **Criterion:** a measurable statement of what should happen, for example "every patient undergoing elective colorectal resection receives prophylactic antibiotics within 60 minutes before incision".
- **Standard (target):** the proportion of cases expected to meet the criterion, for example 95%.
- **Quality indicator:** a measurable element of care for which there is evidence or consensus that it reflects quality.
- **Adverse event:** an injury caused by medical management rather than by the underlying disease, which prolongs admission, produces disability or causes death.
- **Near miss:** an error that could have caused harm but was intercepted or by chance did not.
- **Never event:** a serious, largely preventable patient safety incident that should not occur if available preventive measures are in place, such as wrong-site surgery or a retained foreign object.
- **Failure to rescue:** death after a complication that might have been treated successfully; it reflects the hospital's ability to recognise and manage complications rather than the rate of complications itself.
- **Clinical governance:** the framework through which organisations are accountable for continuously improving the quality of their services and safeguarding high standards of care; audit is one of its pillars, alongside risk management, education, research, staff management and patient involvement.`,
        },
      ],
    },
    {
      title: `Audit, Research, Service Evaluation and QI`,
      content: `Residents often call any collection of hospital data an "audit". Examiners and ethics committees do not. The distinction matters because it determines the question being asked, the method, and whether formal ethical approval and individual consent are needed.

| Feature | Research | Clinical audit | Service evaluation | Quality improvement project |
|---|---|---|---|---|
| Question | What is the best practice? | Are we doing what we should? | What standard does this service achieve? | How can we make this better, now? |
| Generates new knowledge | Yes, generalisable | No; measures against existing standard | No; describes current service | Locally useful learning |
| Standard | Hypothesis tested | Explicit, evidence-based | No external standard | Aim and measures set by the team |
| Intervention | May allocate patients to treatments, sometimes randomly | No; observes usual care | No | Tests small changes in usual care |
| Design | Trial, cohort, case–control | Cross-sectional measurement, repeated | Survey, descriptive data | Iterative PDSA cycles, time-series data |
| Ethics committee approval | Required | Usually not; register with audit or QI office | Usually not | Usually not, unless it departs from usual care |
| Individual consent | Usually required | Not usually | Not usually | Not usually |

The guiding rule is simple: if the project involves anything being done to patients that would not be part of their normal care, or random allocation, or collection of new data beyond what is needed for their care, it is research and needs ethical review. If it compares routine care with an established standard, it is audit. Many units ask the hospital's health research ethics committee to confirm that a project is audit, which protects the team if the results are later published. Most reputable journals now expect a statement that a published audit was registered locally or judged exempt from full review.

Audit and research are complementary. Research establishes, for example, that antibiotic prophylaxis given within 60 minutes before incision reduces surgical site infection; audit then asks what proportion of our patients actually receive it in that window. Audits frequently reveal questions that need research, and research frequently produces standards that need auditing.`,
      subsections: [
        {
          title: `Types of audit`,
          content: `- **Standards-based (criterion) audit:** the classic cycle; current practice is compared against explicit criteria. Example: the proportion of patients with acute appendicitis who undergo surgery within 24 hours of admission.
- **Outcome audit:** compares outcomes such as mortality, complication or readmission rates against national figures or predicted rates. Requires risk adjustment.
- **Adverse occurrence screening and critical incident review:** each case with a defined adverse event (return to theatre, unplanned ICU admission, death) is reviewed in detail. The morbidity and mortality conference is the commonest form.
- **Peer review:** a structured review of individual cases by colleagues, often external, to judge the appropriateness of care.
- **Confidential enquiry:** a national or regional review of deaths or serious events with anonymous data, such as the UK National Confidential Enquiry into Patient Outcome and Death (NCEPOD) or maternal death reviews.
- **Patient-reported audit:** surveys of patient experience or patient-reported outcome measures, such as pain, function or satisfaction after hernia repair.`,
        },
        {
          title: `Prospective versus retrospective audit`,
          content: `**Retrospective audit** uses records of care already delivered. It is quick and cheap but depends on the quality of documentation: "not documented" is not the same as "not done", and illegible or missing folders introduce bias, especially in hospitals where case notes are stored on paper and often cannot be retrieved. The cases with missing notes are frequently those with complications, deaths or medicolegal interest, so a high retrieval failure rate should itself be reported.

**Prospective audit** collects data as care is delivered, using a proforma completed in theatre or on the ward. It gives better data and can capture items rarely written in notes, such as the exact time antibiotics were given relative to incision. Its weakness is the Hawthorne effect: staff who know they are being watched improve their behaviour, so the first prospective cycle may overestimate compliance. In practice, prospective data collection with a short, simple proforma is the better choice for most surgical audits in a teaching hospital.`,
        },
      ],
    },
    {
      title: `The Clinical Audit Cycle Step by Step`,
      content: `The audit cycle is a loop, not a line. The classic description has six stages, though some authors merge or split them.

1. Select a topic that matters.
2. Set criteria and standards from the best available evidence.
3. Collect data on current practice.
4. Analyse the data and compare practice with the standard.
5. Implement change to close any gap.
6. Re-audit to find out whether the change produced improvement, and continue the cycle.

An audit that stops after the fourth stage is a survey. It may be interesting, but it has improved nothing. The re-audit, often called **closing the loop**, is what makes audit an improvement activity, and it is the stage most often omitted because residents rotate before it is done. Good units therefore assign each audit to the department rather than to one resident, keep a register of open audits and hand them over at rotation.`,
      subsections: [
        {
          title: `Choosing a topic`,
          content: `A good audit topic satisfies most of the following:

- It concerns a frequent problem (high volume) or a serious one (high risk or high cost).
- There is clear evidence or consensus about what good practice looks like.
- There is reason to suspect a gap between current practice and the standard, for example from complaints, incidents, M&M discussions or staff concern.
- The data needed are available or can be collected without excessive effort.
- The problem is amenable to change by the team doing the audit.

Topics that suit a Nigerian surgical unit include timing of antibiotic prophylaxis, VTE risk assessment and prophylaxis, completion of the WHO Surgical Safety Checklist, consent documentation, time from admission to surgery for emergencies, fasting times before surgery, blood availability for major cases, cancellation of elective operations on the day of surgery, postoperative pain scores, wound infection rates after clean surgery, and completeness of operation notes.`,
        },
        {
          title: `Writing criteria and standards`,
          content: `A criterion must be explicit, measurable and based on evidence. A standard (or target) states the level of compliance expected. Good criteria follow the SMART principle: specific, measurable, achievable, relevant and time-bound.

| Weak criterion | Better criterion | Standard | Source of evidence |
|---|---|---|---|
| Patients should get antibiotics | Patients undergoing clean-contaminated surgery receive prophylactic antibiotic within 60 minutes before incision | 95% | WHO and CDC SSI guidelines |
| Operation notes should be good | Operation notes record date, surgeon, assistant, procedure, findings, closure, and postoperative instructions | 100% | Royal College of Surgeons good surgical practice guidance |
| High-risk patients get DVT prophylaxis | Every surgical inpatient has a documented VTE risk assessment within 24 hours of admission | 95% | National VTE guidance (for example NICE) |
| Emergencies should not wait | Patients with generalised peritonitis reach theatre within 6 hours of the decision to operate | 90% | Consensus and national emergency laparotomy standards |

Standards of 100% are appropriate for critical safety measures such as correct-site marking, but for most processes a standard of 90–95% allows for legitimate clinical exceptions. Define exceptions before collecting data, for example "patients already on therapeutic antibiotics for an established infection are excluded", otherwise the analysis will be argued over afterwards.`,
        },
        {
          title: `Sampling and data collection`,
          content: `Define the population precisely: which patients, which operations, which wards and which time period. Then decide how many cases to include. For a single-unit audit, it is common to include all eligible consecutive patients over a defined period (for example, every elective laparotomy over three months) or a fixed number such as 30–50 consecutive cases. Consecutive sampling avoids the selection bias of choosing "easy" folders. Larger samples give more precise estimates; with only 20 cases, a compliance rate of 70% could plausibly reflect a true rate anywhere from about 50% to 85%, so small changes between cycles must be interpreted with caution.

The data collection form should be short, pilot-tested on five or ten cases, unambiguous (tick boxes rather than free text) and collect only the items needed to test the criteria plus a few variables that might explain non-compliance, such as day of week or grade of surgeon. Store forms securely and remove patient identifiers before analysis; in Nigeria, personal health data are protected under the Nigeria Data Protection Act of 2023, and audit data are no exception.`,
        },
        {
          title: `Analysis, change and re-audit`,
          content: `For most audits, simple descriptive statistics are enough: the proportion of cases meeting each criterion, compared with the standard. Present results clearly, for example as a bar chart of compliance for each criterion with the target line drawn across. Report each proportion with its denominator (for example 22 of 50, 44%) and, where possible, a 95% confidence interval. When two cycles are compared, a chi-squared test (or Fisher's exact test when any expected cell count is below five) indicates whether the difference is larger than chance would explain, though a run chart of the data over time is usually more informative than a single before-and-after test. Then ask why: the reasons for non-compliance are usually more useful than the numbers. Were antibiotics given late because they were not available in theatre, because the anaesthetist was not informed, or because the patient's relatives had not yet bought them?

Changes should address the identified causes. Effective changes usually alter the system rather than exhort individuals: a prophylactic antibiotic stock kept in theatre, a line added to the checklist time-out, a reminder on the theatre list, an agreed protocol, or a change in who is responsible. Education and posters alone tend to produce small, short-lived improvements.

Re-audit should use the same criteria, the same method of data collection and a similar sample, after enough time has passed for the change to be embedded, often three to six months. If compliance has improved, maintain the change and consider auditing again later to check that it has been sustained. If not, ask why and try a different change. Each completed cycle should be documented and presented, so that the unit learns from it.`,
        },
      ],
    },
    {
      title: `Measuring Quality: Indicators and Risk Adjustment`,
      content: `Donabedian's model remains the standard way to classify quality indicators. Each type has strengths and weaknesses, and a balanced set uses all three.

| Type | Definition | Surgical examples | Strengths | Weaknesses |
|---|---|---|---|---|
| Structure | Attributes of the setting where care is delivered | Number of consultant surgeons and anaesthetists; ICU beds; availability of pulse oximetry, blood bank and CT; 24-hour theatre | Easy to measure; prerequisite for good care | Good structure does not guarantee good care |
| Process | What is done to and for the patient | Antibiotic prophylaxis timing; checklist use; VTE prophylaxis; time to theatre; nutritional screening | Directly actionable; frequent events; little need for risk adjustment | Must be linked by evidence to outcome |
| Outcome | Change in the patient's health attributable to care | 30-day mortality; SSI; anastomotic leak; return to theatre; readmission; length of stay; patient-reported outcomes | What patients care about; integrates all care | Rare events; needs risk adjustment; influenced by case mix and chance |

Process measures are often the most useful for local improvement because they are frequent, quickly measured and directly within the team's control. Outcome measures are what matter to patients but require large numbers and careful adjustment before they can be compared.`,
      subsections: [
        {
          title: `Common surgical outcome indicators`,
          content: `- **Perioperative mortality rate (POMR):** deaths before discharge or within 30 days of a procedure, divided by the number of procedures. The Lancet Commission recommended POMR as one of six core global surgery indicators, with the aim that every country tracks it.
- **Morbidity:** complications graded by the Clavien–Dindo classification, or specific complications such as SSI, anastomotic leak, pneumonia and VTE.
- **Unplanned return to theatre:** a sensitive marker of technical complications.
- **Unplanned ICU admission and readmission within 30 days.**
- **Length of stay:** influenced by complications but also by social and financial factors, which in Nigeria often include inability to settle the bill.
- **Failure to rescue:** the proportion of patients with a major complication who die. Hospitals with similar complication rates can have very different failure-to-rescue rates, reflecting the speed of recognition and the availability of critical care.
- **Patient-reported outcome measures (PROMs):** function, pain and quality of life measured by validated questionnaires; widely used after hernia repair, joint replacement and varicose vein surgery.`,
        },
        {
          title: `Why risk adjustment is essential`,
          content: `Raw mortality rates mislead. A surgeon who operates on elderly patients with generalised peritonitis and septic shock will have a higher crude mortality than one who repairs inguinal hernias in fit young men, even if the first surgeon is the better clinician. Comparing crude rates punishes those who take on difficult cases and can encourage **risk aversion**, in which high-risk patients are refused surgery to protect the surgeon's figures. Risk adjustment calculates the expected outcome for each patient from preoperative and operative variables, so that observed outcomes can be compared with expected outcomes.

| Tool | Variables | Use | Notes |
|---|---|---|---|
| ASA physical status | Single clinical grade, I (healthy) to VI (brain-dead donor); suffix E for emergency | Universal, simple preoperative description | Subjective; not a full risk model; poor inter-observer agreement |
| POSSUM | 12 physiological and 6 operative variables | Predicts 30-day morbidity and mortality in general surgery | Overpredicts mortality in low-risk patients |
| P-POSSUM | Same variables, different equation | Predicts mortality; better calibrated than POSSUM | Widely used for audit of general and emergency surgery |
| NELA risk model | Age, physiology, ASA, urgency, findings and others | Emergency laparotomy risk in the UK national audit | Guides consultant presence and critical care admission |
| ACS NSQIP risk calculator | Many preoperative variables | Patient-specific risk estimates in the United States | Calibrated on high-income populations |
| Surgical Apgar score | Blood loss, lowest heart rate and lowest mean arterial pressure during surgery | Simple intraoperative predictor of complications | Validated in several low- and middle-income settings |

Because POSSUM uses operative findings, it can only be calculated after surgery, which suits audit but not preoperative decision-making. All risk models developed in high-income countries need recalibration before they are used to benchmark African hospitals; a model can rank patients correctly (good discrimination) but systematically over- or underestimate risk (poor calibration).`,
        },
        {
          title: `Observed to expected ratio`,
          content: `The commonest way to present risk-adjusted outcomes is the ratio of observed to expected events (O:E ratio), sometimes called the standardised mortality ratio when the outcome is death. If a unit performs 200 emergency laparotomies and P-POSSUM predicts 24 deaths, but 30 patients die, the O:E ratio is 30 divided by 24, which is 1.25: there were 25% more deaths than expected. Whether this is a real excess or chance depends on the confidence interval around the ratio, which is wide when numbers are small. Ratios near 1.0 based on a few dozen cases tell us very little, which is one reason why national audits pool data across many hospitals.`,
        },
        {
          title: `Volume, learning curves and outcome`,
          content: `For many complex operations, such as oesophagectomy, pancreatectomy and abdominal aortic aneurysm repair, large studies from high-income countries have shown lower mortality in hospitals and surgeons performing higher volumes (the volume–outcome relationship described by Birkmeyer and colleagues). Volume is a structure measure and only a proxy for what high-volume units actually do better: better critical care, more experienced teams, standardised pathways and better rescue of complications. It has been used to argue for centralisation of complex surgery, but centralisation can increase travel and delay, which matters greatly where patients pay for transport and accommodation.

The learning curve describes how outcomes improve as an individual surgeon or team gains experience with a new procedure. Audit of a new technique, such as the introduction of laparoscopic cholecystectomy in a unit that has previously performed only open surgery, should be prospective from the first case, with predefined outcome measures (conversion rate, bile duct injury, operative time) and monitoring with a CUSUM chart, so that the unit can show that patients are not being harmed while the team learns.`,
        },
      ],
    },
    {
      title: `Understanding Variation: Charts and Statistics`,
      content: `All processes vary. The number of wound infections each month will differ even if nothing in the unit has changed, simply because of chance. The central skill in quality measurement is to tell the difference between this **common-cause variation**, which is inherent in the system, and **special-cause variation**, which signals that something has changed. Reacting to common-cause variation as though it were special, for example by holding an inquiry every time a monthly rate rises, wastes effort and demoralises staff. Ignoring special-cause variation, for example a cluster of infections from a contaminated autoclave, harms patients.

Walter Shewhart developed statistical process control in industry in the 1920s, and W. Edwards Deming popularised it. These methods are now standard in healthcare improvement because they display data over time, which is how improvement happens, rather than as a single before-and-after comparison.`,
      subsections: [
        {
          title: `Run charts`,
          content: `A run chart plots a measure over time (for example weekly compliance with antibiotic timing) with the median drawn as a centre line, and annotations marking when changes were introduced. It needs no statistical software and can be drawn by hand on graph paper on the ward wall. Commonly used probability-based rules for detecting a non-random signal are:

- **Shift:** six or more consecutive points all above or all below the median.
- **Trend:** five or more consecutive points all going up or all going down.
- **Too many or too few runs:** a run is a series of points on one side of the median; tables give the expected number for a given number of points.
- **Astronomical data point:** a point obviously different from all others.

Points that fall exactly on the median are skipped when counting shifts and runs. At least ten to twenty data points are usually needed before these rules are reliable.`,
        },
        {
          title: `Statistical process control charts`,
          content: `A control chart (Shewhart chart) adds upper and lower control limits, usually set at three standard deviations from the mean, calculated from the data themselves. Different charts suit different data: a p-chart for proportions (such as the percentage of patients with SSI each month), a u-chart for rates (such as falls per 1,000 bed-days) and an XmR chart for continuous individual measurements (such as time from admission to theatre). Signals of special-cause variation include a single point outside the control limits, a run of eight consecutive points on one side of the centre line (some authors use seven), and six consecutive points steadily rising or falling.

A process with only common-cause variation is "in control", meaning it is stable and predictable. It may nevertheless be performing badly: a stable SSI rate of 20% is predictable but unacceptable. Improving such a process requires redesigning the system, not looking for individual causes.`,
        },
        {
          title: `CUSUM charts and funnel plots`,
          content: `**CUSUM (cumulative sum) charts** plot the cumulative difference between observed and expected outcomes case by case. For a learning curve or for continuous monitoring of a surgeon's results, each success moves the line one way and each failure moves it the other. Risk-adjusted CUSUM weights each case by the patient's predicted risk, so that a death in a very high-risk patient moves the line less than a death in a fit patient; the closely related variable life-adjusted display (VLAD) plots the cumulative difference between expected and observed deaths, which can be read as "statistical lives saved or lost". Crossing a predefined boundary alerts the unit that performance has drifted beyond what chance would explain. CUSUM is sensitive to small, sustained changes and is widely used to monitor training in procedures such as laparoscopic cholecystectomy, thyroidectomy and endoscopy.

**Funnel plots** compare many units or surgeons at one time. Each unit's outcome rate is plotted against its volume, with control limits that narrow as volume increases, forming a funnel. Units inside the funnel cannot be distinguished from the average; units outside the upper limit are outliers that warrant review. Funnel plots avoid the misleading "league table", in which ranking by crude rate places small-volume units at both extremes purely by chance.`,
        },
      ],
    },
    {
      title: `The Morbidity and Mortality Conference`,
      content: `The morbidity and mortality (M&M) conference is the oldest and most familiar quality activity in surgery and, in many Nigerian departments, the only regular one. It is a scheduled departmental meeting at which complications and deaths are presented and discussed, so that the whole team learns from them and system problems are identified and corrected. In training programmes it is also a key educational forum: postgraduate colleges expect residents to attend and present.

Its value depends entirely on its culture. A conference that humiliates the presenting resident or seeks a person to blame teaches staff to hide complications, which is the opposite of its purpose. A good M&M is **non-punitive, confidential, educational and action-oriented**. The question is not "who made the mistake?" but "what happened, why did it happen, and what will we change so that it does not happen again?" Many institutions protect M&M discussions from legal discovery, but the extent of such protection varies between jurisdictions and should not be assumed.`,
      subsections: [
        {
          title: `Structure of an effective M&M`,
          content: `- **Complete case capture:** every death, unplanned return to theatre, unplanned ICU admission and major complication should be listed, not just the cases the team wishes to discuss. A complication register kept on the ward, completed daily at the round, is the simplest way to achieve this.
- **Grading:** each complication is graded, ideally with the Clavien–Dindo classification, and attributed to disease, patient factors, error of judgement, error of technique or system failure.
- **Structured presentation:** brief history, indication, preoperative assessment, operation, complication, management and outcome, followed by a focused literature review of the key question.
- **Discussion led by a senior moderator:** who keeps the tone constructive and protects juniors.
- **Contributing factors:** patient, task, individual, team, environment, organisation.
- **Action points:** with a named person and a date, recorded and followed up at a later meeting.
- **Data summary:** monthly or quarterly totals so that trends become visible, such as the four fascial dehiscences in a quarter in the opening scenario.

Research on M&M conferences has repeatedly shown that, without structure, discussion tends to dwell on individual error and rarely produces system change. Adding explicit categorisation of contributing factors and a log of action items makes the conference more effective.`,
        },
        {
          title: `The Clavien–Dindo classification`,
          content: `Dindo, Demartines and Clavien published a revised classification of surgical complications in 2004, based on the therapy needed to treat the complication. It is simple, reproducible and widely accepted in surgical publications and audits.

| Grade | Definition | Example |
|---|---|---|
| I | Any deviation from the normal postoperative course without need for drugs (other than those allowed), surgical, endoscopic or radiological intervention. Allowed: antiemetics, antipyretics, analgesics, diuretics, electrolytes, physiotherapy; wound infections opened at the bedside | Superficial wound infection drained at the bedside |
| II | Requiring drugs other than those allowed for grade I, including blood transfusion and total parenteral nutrition | Pneumonia treated with antibiotics; transfusion for anaemia |
| IIIa | Requiring surgical, endoscopic or radiological intervention not under general anaesthesia | Ultrasound-guided drainage of a pelvic collection under local anaesthesia |
| IIIb | Intervention under general anaesthesia | Relaparotomy for anastomotic leak |
| IVa | Life-threatening complication requiring ICU care, single-organ dysfunction (including dialysis) | Acute kidney injury requiring haemodialysis |
| IVb | Multi-organ dysfunction | Septic shock with respiratory and renal failure |
| V | Death of the patient | Death from leak and sepsis |

The suffix "d" (for disability) is added when the patient leaves hospital with a continuing complication, such as a hoarse voice after recurrent laryngeal nerve injury. The Comprehensive Complication Index, derived from Clavien–Dindo, sums all complications in a patient into a single score from 0 to 100, which is useful when patients have several complications.`,
        },
        {
          title: `Morbidity and mortality data in practice`,
          content: `In many West African departments the M&M is held, but the data are not kept. Cases are discussed, lessons are learned, and the lessons are forgotten when the residents rotate. A simple departmental spreadsheet that records every case, its Clavien–Dindo grade, its contributing factors and the action agreed turns the conference into a long-term audit tool. Over a year it shows which complications are commonest, whether actions have been completed, and whether rates are changing. It also allows the unit to calculate its own perioperative mortality rate, which most Nigerian hospitals cannot currently report, and which the national surgical plan has identified as a priority indicator.`,
        },
      ],
    },
    {
      title: `Surgical Site Infection Surveillance`,
      content: `Surgical site infection (SSI) is one of the commonest complications of surgery and the most frequently audited outcome worldwide. In high-income countries it complicates a few per cent of operations; in low- and middle-income countries the rates are considerably higher. The GlobalSurg collaborative's international prospective cohort study of gastrointestinal surgery, published in 2018, found that SSI rates rose as the human development index of the country fell, and that the difference persisted after adjustment for patient and operative factors. A substantial proportion of the organisms isolated in low-income settings were resistant to the antibiotics commonly used for prophylaxis. SSI prolongs admission, increases cost (borne largely by Nigerian families out of pocket), causes wound dehiscence and incisional hernia, and contributes to death.

Surveillance means the systematic, continuous collection, analysis and feedback of SSI data using standard definitions. Surveillance with feedback to surgeons has been associated with falling SSI rates in many programmes, partly because measurement itself changes behaviour.`,
      subsections: [
        {
          title: `CDC/NHSN definitions of SSI`,
          content: `The US Centers for Disease Control and Prevention (through its National Healthcare Safety Network) definitions are the international standard for surveillance.

| Category | Depth | Time window | Diagnostic features (at least one) |
|---|---|---|---|
| Superficial incisional | Skin and subcutaneous tissue of the incision | Within 30 days of the procedure | Purulent drainage; organism isolated from aseptically obtained culture; incision deliberately opened with pain, tenderness, swelling, redness or heat; diagnosis by surgeon or attending physician |
| Deep incisional | Fascia and muscle layers | Within 30 or 90 days depending on procedure category (90 days for many implant procedures) | Purulent drainage from the deep incision; spontaneous dehiscence or deliberate opening with fever or localised pain; abscess on examination, imaging or reoperation |
| Organ/space | Any part of the anatomy deeper than the fascia that was opened or manipulated | Within 30 or 90 days depending on procedure category | Purulent drainage from a drain into the organ/space; organism from the organ/space; abscess on examination, imaging or reoperation; plus criteria for a specific site, such as intra-abdominal abscess or empyema |

Stitch abscesses (minimal inflammation and discharge confined to the points of suture penetration) are not counted as SSI. Because most SSIs now appear after discharge, post-discharge surveillance at the clinic, by telephone or through the patient's own photographs is needed; inpatient-only surveillance substantially underestimates the true rate. In settings where many patients do not return for follow-up, a telephone call on the thirtieth day is a practical solution.

An infection already present at the operative site at the time of surgery, such as the pus of a perforated appendix, is not itself an SSI. A new organ/space abscess at that site after the operation is still recorded as an SSI, but surveillance systems such as NHSN flag it as "present at time of surgery" so that it can be handled separately when hospitals are benchmarked.`,
        },
        {
          title: `Wound classification and risk`,
          content: `The traditional wound classification remains the basis of risk stratification and of decisions about prophylaxis. The infection rates shown are the approximate figures traditionally quoted from older series; modern rates with good practice are lower.

| Class | Description | Examples | Traditionally quoted SSI risk |
|---|---|---|---|
| I Clean | Uninfected wound, no inflammation, respiratory, alimentary, genital or urinary tract not entered | Hernia repair, thyroidectomy, breast surgery | Under about 2% |
| II Clean-contaminated | Hollow viscus entered under controlled conditions without unusual contamination | Elective cholecystectomy, elective colectomy with bowel preparation | Under about 10% |
| III Contaminated | Open, fresh accidental wounds; major break in sterile technique; gross spillage from the gut | Penetrating trauma less than 4 hours old; enterotomy with spillage | About 15–20% |
| IV Dirty-infected | Old traumatic wounds with devitalised tissue; existing clinical infection or perforated viscus | Perforated appendix with pus; typhoid perforation with faecal peritonitis | About 30–40% |

Other risk factors include diabetes, obesity, smoking, malnutrition, steroid therapy, prolonged operation, ASA grade III or above, hypothermia, hypoxia, transfusion and poor surgical technique. The NHSN risk index combines ASA score, wound class and operative duration above the 75th percentile for the procedure.`,
        },
        {
          title: `An evidence-based SSI prevention bundle`,
          content: `A care bundle is a small set of evidence-based practices that, performed together and reliably, improve outcome more than any one of them alone. Compliance is measured as all-or-none: a patient either received every element or did not. The WHO global guidelines for prevention of SSI (first published in 2016) and the CDC guideline of 2017 support the following elements, though they differ in some details.

- **Preoperative bathing** with plain or antimicrobial soap.
- **Hair removal only if necessary, by clipping**, never by razor shaving, which causes micro-abrasions that become colonised.
- **Prophylactic antibiotics only where indicated:** clean-contaminated surgery, clean surgery with insertion of a prosthesis or mesh, and clean surgery in which infection would be catastrophic or the patient is at high risk. Uncomplicated clean surgery without an implant (for example most thyroid, breast lump and non-mesh hernia operations) does not routinely need prophylaxis, although local policies differ. In contaminated and dirty-infected cases, antibiotics are treatment of established contamination or infection rather than prophylaxis, and their duration is set by the clinical picture.
- **Timing: within 120 minutes before incision according to WHO**, with most protocols aiming for within 60 minutes for cephalosporins (vancomycin and fluoroquinolones need longer infusions and are started within 120 minutes); for example, cefazolin 2 g intravenously in adults (3 g if weight is 120 kg or more), redosed if surgery exceeds about four hours or blood loss exceeds 1,500 mL. Prophylaxis should not be continued after the operation is complete; both WHO and CDC advise against postoperative continuation for the purpose of prophylaxis.
- **Alcohol-based chlorhexidine skin preparation**, allowed to dry before draping.
- **Surgical hand preparation** with an antimicrobial soap scrub or alcohol-based hand rub.
- **Perioperative normothermia**, glycaemic control (both WHO and CDC support control of blood glucose in diabetic and non-diabetic patients, though target values differ between guidelines) and adequate oxygenation.
- **Wound protection and good technique:** gentle tissue handling, haemostasis, obliteration of dead space, and delayed primary closure for heavily contaminated wounds.
- **Wound care:** sterile dressing for 24–48 hours; hand hygiene before any wound contact.

In Nigerian practice the commonest deviations found in audits are late or absent prophylaxis (often because the antibiotic must be bought by relatives), prolonged postoperative antibiotics for clean cases, razor shaving on the ward the night before, and unwarmed patients in cold theatres. Each is a system problem that the unit can solve.`,
        },
      ],
    },
    {
      title: `Patient Safety, Human Factors and the WHO Checklist`,
      content: `For most of the history of surgery, error was considered a personal failing: good surgeons did not make mistakes, and those who did should try harder or be disciplined. The patient safety movement, given impetus by the Harvard Medical Practice Study and the Institute of Medicine report To Err is Human published in 1999, showed that adverse events are common, that roughly half of surgical adverse events are judged preventable, and that most arise from flawed systems in which capable people work rather than from incompetent individuals.

James Reason's work on human error provided the framework. He distinguished two approaches. The **person approach** focuses on the unsafe acts of individuals (forgetfulness, inattention, carelessness) and responds with blame, retraining and discipline. The **system approach** accepts that humans are fallible and asks how the system can be designed to prevent errors and to catch them before they reach the patient. Errors are seen as consequences rather than causes, arising from upstream "latent conditions".`,
      subsections: [
        {
          title: `Reason's Swiss cheese model`,
          content: `In Reason's model, a system has many layers of defence (protocols, checks, alarms, skilled staff). Each layer is like a slice of Swiss cheese with holes in it. Holes arise from **active failures**, which are unsafe acts by people at the sharp end, such as a slip, a lapse or a mistake, and from **latent conditions**, which are weaknesses built into the system by designers, managers and policy, such as understaffing, fatigue, poor equipment, ambiguous protocols or look-alike drug packaging. Harm occurs when the holes in all the layers line up momentarily, allowing a trajectory of accident opportunity to pass through.

| Error type | Mechanism | Surgical example | Typical defence |
|---|---|---|---|
| Slip | Correct plan, wrong action (attention failure) | Picking up the wrong syringe | Labelling, standardised drug trays |
| Lapse | Memory failure, step omitted | Forgetting to give antibiotic prophylaxis | Checklists, forcing functions |
| Rule-based mistake | Applying a wrong rule or misapplying a good one | Using the adult heparin protocol for a child | Clear protocols, decision support |
| Knowledge-based mistake | Wrong plan in a novel situation | Misinterpreting unfamiliar anatomy | Supervision, consultation, training |
| Violation | Deliberate deviation from a rule | Skipping the count because the list is running late | Culture, removing incentives to cut corners |

The lesson is that adding more vigilance at the sharp end is weak; strong interventions remove the opportunity for error (forcing functions, standardisation, simplification), while weak interventions rely on memory and effort (warnings, retraining, new policies).`,
        },
        {
          title: `Human factors and teamwork`,
          content: `Human factors is the science of how people interact with each other, with equipment and with their environment. In surgery, many serious incidents trace back to failures of communication rather than of technical skill: the nurse who noticed the swab count was wrong but did not feel able to stop the surgeon, the handover that omitted the patient's anticoagulant, the anaesthetist who did not know the surgeon expected major blood loss.

Key non-technical skills, described in frameworks such as NOTSS (Non-Technical Skills for Surgeons), include situation awareness, decision-making, communication and teamwork, and leadership. Practical tools include structured handover (such as SBAR: situation, background, assessment, recommendation), briefing and debriefing, closed-loop communication, and an explicit culture in which any team member may stop the procedure when concerned. Steep hierarchy, common in many surgical cultures including our own, is a recognised safety hazard because it silences junior staff who notice problems. Fatigue, long unbroken shifts and production pressure from long lists are latent conditions that every audit of safety should consider.`,
        },
        {
          title: `Just culture and incident reporting`,
          content: `Organisations learn only from what they hear about. Incident reporting systems allow any staff member to report adverse events and near misses. Near misses are especially valuable because they reveal holes in the defences without harm having occurred. Reporting flourishes only in a **just culture**, which distinguishes between human error (to be consoled and the system fixed), at-risk behaviour (to be coached), and reckless behaviour (a conscious disregard of substantial risk, which warrants discipline). A just culture is not a blame-free culture: individuals remain accountable, but they are not punished for honest errors that the system made likely.

Closely linked is the **duty of candour**: the professional and, in some countries, legal obligation to tell patients and families openly and promptly when something has gone wrong, to apologise and to explain what will be done. Open disclosure is ethically required, and the limited evidence available suggests that it does not increase, and may reduce, litigation.`,
        },
        {
          title: `The WHO Surgical Safety Checklist`,
          content: `The World Health Organization launched the Safe Surgery Saves Lives programme in 2008 and introduced a 19-item Surgical Safety Checklist. Its purpose is to ensure that essential safety steps are performed reliably for every patient and to improve communication within the theatre team.

Haynes and colleagues tested the checklist in eight hospitals in eight cities spanning high-, middle- and low-income settings, and published their results in the New England Journal of Medicine in 2009; in this before-and-after study, the rate of death fell from 1.5% to 0.8% and the rate of inpatient complications fell from 11.0% to 7.0% after introduction of the checklist. Because the study was not randomised, part of the effect may reflect the Hawthorne effect and secular trends, and subsequent studies have shown variable results, with the greatest benefit where the checklist is genuinely used as a team communication tool rather than ticked as a form. Nevertheless, the checklist is now endorsed by surgical colleges worldwide and is a standard of care.`,
        },
        {
          title: `The three phases of the checklist`,
          content: `| Phase | When | Key items |
|---|---|---|
| Sign in | Before induction of anaesthesia | Patient identity, site, procedure and consent confirmed; site marked; anaesthesia machine and medication check complete; pulse oximeter on and working; known allergy; difficult airway or aspiration risk; risk of more than 500 mL blood loss (7 mL/kg in children) |
| Time out | Before skin incision | All team members introduced by name and role; surgeon, anaesthetist and nurse verbally confirm patient, site and procedure; anticipated critical events reviewed by each discipline; antibiotic prophylaxis given within the last 60 minutes; essential imaging displayed |
| Sign out | Before the patient leaves the operating room | Name of procedure recorded; instrument, swab and needle counts correct; specimen labelled; equipment problems to be addressed; key concerns for recovery and management |

The checklist is designed to be modified for local conditions. Many African hospitals have added items such as blood availability confirmed, consent fee paid or waived, and availability of a postoperative bed, which address local causes of harm.`,
        },
        {
          title: `Making the checklist work`,
          content: `Audits in many countries, including Nigeria, have found that the checklist is often available but incompletely used: the form is filled in after the operation, the time out is skipped in emergencies, or one person reads it to a team that is not listening. Implementation succeeds when senior surgeons and anaesthetists lead by example, the team is trained in its purpose, it is adapted locally, and compliance is audited by direct observation rather than by counting completed forms. Observation audits typically find lower compliance than document audits, because the presence of a ticked form does not mean the check was performed. A useful local QI project is to measure the proportion of operations in which the time out is performed aloud with the whole team pausing, and to improve it through PDSA cycles.`,
        },
        {
          title: `Never events and retained items`,
          content: `Never events are serious incidents that are wholly preventable because guidance and safety barriers exist. Lists vary between countries but typically include wrong-site surgery, wrong implant or prosthesis, retained foreign object after a procedure, misplaced nasogastric tube used for feeding, and wrong-route administration of medication. Each one should trigger a full investigation.

Retained surgical items are mostly swabs. In the best-known case–control study (Gawande and colleagues, 2003) the independent risk factors were emergency surgery, an unplanned change in the procedure and a higher body mass index; involvement of more than one surgical team and a change of nursing staff during the operation are also commonly cited contributors. Prevention relies on standardised counting procedures, radio-opaque marked swabs, counts at defined stages and at any change of staff, and a policy that an incorrect count is resolved (including by intraoperative radiograph if needed) before closure. The surgeon who closes despite an unresolved count, because the list is late, is committing a violation that a just culture would not excuse.`,
        },
      ],
    },
    {
      title: `Investigating Adverse Events: RCA and FMEA`,
      content: `When serious harm occurs, the organisation needs to understand why so that it can prevent recurrence. **Root cause analysis (RCA)** is a structured, retrospective method for identifying the underlying system causes of an adverse event. It is triggered by serious events: unexpected death, never events, permanent harm, or a cluster of similar incidents. Minor incidents are better handled by local review and trend analysis, because full RCA is time-consuming.

The term "root cause" is somewhat misleading, because serious events almost always have several contributing factors rather than one root. Modern frameworks such as the London Protocol therefore speak of a systems analysis of contributing factors. The aim is never to assign blame, and staff should be reassured of this from the start, otherwise they will not speak openly.`,
      subsections: [
        {
          title: `Steps in a root cause analysis`,
          content: `1. Identify the incident and decide that it needs investigation; secure records, equipment and specimens.
2. Assemble a multidisciplinary team, including someone trained in the method and someone not involved in the event.
3. Gather information: case notes, interviews with those involved, and inspection of the setting and equipment.
4. Build a detailed chronology or timeline of what happened.
5. Identify care delivery problems: points where care deviated from what was intended or expected.
6. For each problem, identify contributing factors, using tools such as the five whys and a fishbone diagram.
7. Identify the most important underlying causes and lessons.
8. Develop recommendations and an action plan, with responsible persons, deadlines and measures of success.
9. Report to the organisation, share learning, inform the patient or family, and monitor implementation.`,
        },
        {
          title: `Tools: five whys and fishbone diagrams`,
          content: `The **five whys** technique repeatedly asks "why?" until the answer is a system cause. For example, a patient developed a deep SSI after a hernia mesh repair. Why? The prophylactic antibiotic was not given. Why? It was not available in theatre at the time of incision. Why? Relatives had been sent to buy it but the hospital pharmacy was closed. Why? The pharmacy closes at 4 pm and the list overran. Why? Theatre lists are routinely overbooked and no stock of prophylactic antibiotics is held in theatre. The action is not to reprimand the anaesthetist but to establish a theatre stock with a cost-recovery mechanism.

The **fishbone (Ishikawa or cause-and-effect) diagram** places the problem at the head and groups possible causes along the bones. Healthcare versions use categories derived from the London Protocol framework of contributing factors:

| Category | Examples of contributing factors |
|---|---|
| Patient | Severity of illness, comorbidity, language, social and financial circumstances |
| Task and technology | Availability and clarity of protocols, test results, equipment design and maintenance |
| Individual staff | Knowledge, skills, fatigue, physical and mental health |
| Team | Communication, supervision, handover, structure of the team |
| Work environment | Staffing levels, workload, shift patterns, physical environment, power supply |
| Organisation and management | Financial resources, policies, safety culture, priorities |
| Institutional context | Regulation, funding, national policies |`,
        },
        {
          title: `Failure mode and effects analysis`,
          content: `RCA is reactive: it follows harm. **Failure mode and effects analysis (FMEA)** is proactive: it examines a process before harm occurs. A team maps each step of a high-risk process (for example, the transfusion of blood from request to bedside), lists the ways each step could fail (failure modes), and scores each failure for severity, likelihood of occurrence and likelihood of not being detected. Multiplying the three scores gives a risk priority number, and the highest-scoring failure modes are redesigned first. FMEA is particularly useful when introducing a new service, such as laparoscopic surgery or a new day-surgery unit, where there is no history of incidents to analyse.`,
        },
      ],
    },
    {
      title: `Quality Improvement Methods: PDSA and Lean`,
      content: `Audit identifies a gap; quality improvement methods provide a systematic way of closing it. The best known is the **Model for Improvement**, developed by Associates in Process Improvement and promoted by the Institute for Healthcare Improvement. It asks three questions and then tests changes in rapid cycles.

1. What are we trying to accomplish? (the aim)
2. How will we know that a change is an improvement? (the measures)
3. What change can we make that will result in improvement? (the change ideas)

The aim should be specific, measurable and time-bound, such as "within six months, 90% of patients undergoing emergency laparotomy will receive prophylactic antibiotic before incision". The measures are of three types:

| Measure | Purpose | Example for an antibiotic timing project |
|---|---|---|
| Outcome measure | The result that matters to patients | Superficial and deep SSI rate at 30 days |
| Process measure | Whether the change is being carried out | Percentage of patients with antibiotic given before incision |
| Balancing measure | Whether the change causes problems elsewhere | Delays to start of list; allergic reactions; antibiotic stock-outs |`,
      subsections: [
        {
          title: `The Plan–Do–Study–Act cycle`,
          content: `Changes are tested in small, rapid **Plan–Do–Study–Act (PDSA) cycles**, derived from the work of Shewhart and Deming.

- **Plan:** state the objective of the test, make a prediction, and plan who, what, where and when, including the data to collect.
- **Do:** carry out the test on a small scale, such as one theatre for one week; document problems and unexpected observations.
- **Study:** analyse the data, compare with the prediction and summarise what was learned.
- **Act:** adopt the change, adapt it and test again, or abandon it and try a different idea.

The power of PDSA lies in starting small. Testing a new process on one list with one team for one day is quick, cheap and low-risk; if it fails, little is lost and the team learns why. Successive cycles increase the scale and test the change under different conditions (night shifts, emergencies, different surgeons) before it is implemented throughout the hospital. Data are plotted on a run chart throughout, annotated with each cycle, so that the effect of each change can be seen.

A frequent error is to treat a single large implementation as a "PDSA cycle". Another is to perform cycles without data, which reduces improvement to opinion. A third is to fail to document the cycles, so that what was learned is lost.`,
        },
        {
          title: `Lean, Six Sigma and care bundles`,
          content: `**Lean** thinking, derived from the Toyota Production System, focuses on maximising value for the patient by eliminating waste. Wastes in surgery include waiting (patients waiting for theatre, theatre waiting for patients), unnecessary transport, overprocessing (duplicate history-taking or repeated tests), inventory problems (expired or missing stock), defects (complications and errors) and unused staff skills. Process mapping, which traces every step a patient goes through, often reveals that most of a patient's time in hospital adds no value. Day-of-surgery cancellations and delays in first-case start are classic Lean targets.

**Six Sigma** aims to reduce variation and defects using a structured cycle (define, measure, analyse, improve, control) and statistical tools. Lean Six Sigma combines both approaches.

**Care bundles** and **enhanced recovery after surgery (ERAS)** pathways are applications of the same principle: a set of evidence-based elements implemented reliably together. ERAS programmes combine preoperative counselling, avoidance of prolonged fasting, carbohydrate loading, opioid-sparing analgesia, goal-directed fluids, early feeding and early mobilisation; meta-analyses of randomised trials in colorectal surgery show reduced length of stay and complications. Audit of compliance with each element is an integral part of ERAS, because outcomes improve as compliance rises.`,
        },
        {
          title: `Sustaining and spreading improvement`,
          content: `Many improvements fade once the enthusiastic resident leaves. Sustainability is more likely when the change is built into the system (a stock cupboard, a standard order set, a checklist item) rather than dependent on memory; when ownership rests with permanent staff such as the theatre nurse manager; when monitoring continues at low intensity; and when results are regularly fed back to staff. Spreading a successful change to other units requires adapting it to local conditions rather than copying it exactly. Publishing the work using the SQUIRE guidelines (Standards for Quality Improvement Reporting Excellence) allows others to learn from it.`,
        },
      ],
    },
    {
      title: `Evidence-Based Practice: Setting the Standard`,
      content: `Audit is only as good as the standard against which practice is measured. Evidence-based medicine, as defined by David Sackett and colleagues, is "the conscientious, explicit and judicious use of current best evidence in making decisions about the care of individual patients". It integrates three elements: the best available research evidence, the clinician's expertise, and the patient's values and circumstances. It is not cookbook medicine, and it does not mean that only randomised trials count; it means using the best evidence available for the question.

The practice of evidence-based medicine follows five steps: ask a focused question, acquire the evidence, appraise it critically, apply it to the patient or service, and assess the result. The final step is, in effect, audit.`,
      subsections: [
        {
          title: `Framing the question with PICO`,
          content: `A focused clinical question has four components, remembered as PICO:

- **P (population or patient):** adults undergoing emergency laparotomy for perforated typhoid ileitis.
- **I (intervention):** delayed primary closure of the skin.
- **C (comparison):** primary skin closure.
- **O (outcome):** superficial SSI within 30 days.

Some add T for time frame or S for study design. A well-framed question makes searching efficient: the PICO terms become search terms in PubMed, the Cochrane Library or other databases. Free resources such as PubMed, the Cochrane Library abstracts and WHO guidelines are accessible from most Nigerian teaching hospitals, and the Research4Life programme provides free or low-cost access to many journals for institutions in eligible low-income countries.`,
        },
        {
          title: `Levels of evidence and GRADE`,
          content: `Study designs differ in their susceptibility to bias. A traditional hierarchy for questions of treatment is as follows.

| Level | Study type | Comment |
|---|---|---|
| 1a | Systematic review of randomised controlled trials | Highest level if trials are of good quality and consistent |
| 1b | Individual randomised controlled trial | Randomisation controls for known and unknown confounders |
| 2 | Cohort studies and their systematic reviews | Prospective cohorts preferred; confounding possible |
| 3 | Case–control studies | Efficient for rare outcomes; prone to recall and selection bias |
| 4 | Case series, poor-quality cohort and case–control studies | Common in surgery; no comparison group |
| 5 | Expert opinion, physiology, bench research | Lowest level, though sometimes the only evidence |

The **GRADE system** (Grading of Recommendations, Assessment, Development and Evaluation), now used by WHO and most guideline bodies, rates the certainty of evidence for each outcome as high, moderate, low or very low. Randomised evidence starts as high and is downgraded for risk of bias, inconsistency, indirectness, imprecision and publication bias; observational evidence starts as low and can be upgraded for a large effect or a dose–response gradient. Recommendations are then graded as strong or conditional, taking into account the balance of benefits and harms, values, resource use and feasibility. A conditional recommendation means that the best choice may vary with circumstances, which is often the case when applying high-income guidelines in Nigeria.`,
        },
        {
          title: `Critical appraisal and the surgical trial`,
          content: `Critical appraisal asks three questions of any study: are the results valid, what are the results, and will they help my patients? For a randomised trial, check that allocation was concealed, groups were similar at baseline, analysis was by intention to treat, follow-up was complete, outcomes were assessed blind where possible, and the trial was large enough. Express results in clinically useful terms: absolute risk reduction and number needed to treat are more informative than relative risk reduction alone. If an intervention reduces SSI from 20% to 15%, the absolute risk reduction is 5% and the number needed to treat is 100 divided by 5, which is twenty patients treated to prevent one infection.

Surgical trials face particular difficulties: blinding of surgeons is impossible, the learning curve affects results, technique varies between surgeons, and patients may refuse randomisation. The IDEAL framework (Idea, Development, Exploration, Assessment, Long-term study) describes the stages through which a surgical innovation should pass, from first-in-human reports to randomised trials and registries. Reporting checklists such as CONSORT for trials, STROBE for observational studies, PRISMA for systematic reviews and SQUIRE for improvement projects help both authors and readers.`,
        },
        {
          title: `From guideline to bedside`,
          content: `Evidence does not implement itself. It has been estimated that research findings take many years to become routine practice, and many never do. Clinical practice guidelines synthesise evidence into recommendations, but their uptake depends on the local barriers to change: lack of awareness, disagreement, inertia, lack of resources and organisational constraints. When a guideline written for a well-resourced health system is applied in a Nigerian hospital, the standard used for audit may need local adaptation. For example, a guideline that assumes routine CT for every patient with suspected appendicitis cannot be a fair audit standard where CT is unaffordable for most patients; a locally agreed standard based on clinical scoring and ultrasound is more appropriate. Adaptation should be explicit, documented and agreed by the department, not a convenient lowering of standards.`,
        },
      ],
    },
    {
      title: `National Audits, Registries and Global Surgery`,
      content: `Single-unit audits are limited by small numbers. National audits and registries pool data across many hospitals, allowing risk-adjusted comparison, detection of outliers and research on rare outcomes. Examples include the American College of Surgeons National Surgical Quality Improvement Program (ACS NSQIP), which uses trained clinical reviewers to collect risk-adjusted outcome data (participating hospitals have reported improving outcomes, although comparisons with non-participating hospitals have given mixed results, a reminder that measurement alone does not improve care); the UK National Emergency Laparotomy Audit (NELA), which reports process measures such as consultant presence and time to theatre alongside risk-adjusted mortality; national joint registries, which identify poorly performing prostheses; and confidential enquiries such as NCEPOD.

International collaborative cohort studies have shown that low- and middle-income countries can generate high-quality surgical outcome data. The GlobalSurg collaborative and the African Surgical Outcomes Study (ASOS), a prospective seven-day cohort study across 25 African countries published in The Lancet in 2018, both included Nigerian hospitals. ASOS found that complications after surgery in Africa were not more frequent than the global average, but that patients who developed complications were more likely to die, which points to failure to rescue, related to limited critical care, staffing and postoperative surveillance.`,
      subsections: [
        {
          title: `The Lancet Commission indicators`,
          content: `The Lancet Commission on Global Surgery, published in 2015, proposed six core indicators to measure the strength of national surgical systems. They provide a ready framework for national and institutional audit.

| Indicator | Target by 2030 |
|---|---|
| Access to timely essential surgery | At least 80% coverage of essential surgical and anaesthesia services per country, with access within 2 hours |
| Specialist surgical workforce density | At least 20 surgical, anaesthetic and obstetric physicians per 100,000 population |
| Surgical volume | At least 5,000 procedures per 100,000 population |
| Perioperative mortality rate | Tracked in 100% of countries |
| Protection against impoverishing expenditure | 100% protection from impoverishment caused by out-of-pocket payments for surgical and anaesthesia care |
| Protection against catastrophic expenditure | 100% protection from catastrophic expenditure caused by out-of-pocket payments |

The Commission also estimated that about 143 million additional procedures are needed each year in low- and middle-income countries to meet the need. Nigeria responded by adopting a National Surgical, Obstetric, Anaesthesia and Nursing Plan (NSOANP), which includes data and quality improvement among its domains and calls for routine collection of indicators such as perioperative mortality.`,
        },
        {
          title: `Collaborative audit by trainees`,
          content: `Trainee-led research collaboratives, which began in the United Kingdom and have spread worldwide, show how residents can generate large, high-quality multicentre audits. Many trainees in many hospitals collect a small, standard dataset on consecutive patients over a short period, using a shared protocol and secure online data collection, and all contributors are credited as collaborative authors. The approach suits Nigerian residents well: each unit's contribution is modest, but pooled data from many hospitals can answer questions about practice and outcomes across the country, such as the timing of surgery for typhoid perforation or the outcomes of emergency laparotomy. Participation also teaches protocol writing, data definitions and data governance.`,
        },
      ],
    },
    {
      title: `Audit in Resource-Limited Settings`,
      content: `Audit and quality improvement are sometimes regarded as luxuries for well-funded health systems. The reverse is true: when resources are scarce, wasted resources and avoidable complications cost proportionally more, and simple changes in process often produce large gains. Most of the effective changes described in this lecture, such as giving antibiotics before rather than after incision, clipping rather than shaving, using a checklist, or keeping a complication register, cost little or nothing.

The barriers in many Nigerian and West African hospitals are real but surmountable. They include poor record-keeping and loss of case folders; lack of a hospital information system or of dedicated audit staff; frequent rotation of residents; industrial action interrupting service; out-of-pocket payment that makes some delays outside the team's control; a hierarchical culture that discourages juniors from reporting problems; and fear that data will be used to blame or punish.`,
      subsections: [
        {
          title: `Practical strategies`,
          content: `- **Use what already exists.** The theatre register, the ward admission and discharge book, the ICU register and the mortuary register are underused data sources. Cross-checking them identifies deaths and returns to theatre that otherwise go unrecorded.
- **Keep a ward complication register.** One line per complication, completed at the daily round, provides the data for the M&M conference and for outcome audit.
- **Make data collection prospective and simple.** A one-page form attached to the folder at admission, or a simple form on a phone, is more reliable than retrospective folder retrieval.
- **Follow patients after discharge by telephone.** Most patients have mobile phones; a call at 30 days captures SSI and readmission elsewhere.
- **Measure processes as well as outcomes.** With small numbers, outcome rates fluctuate widely, but process measures such as checklist compliance can show change within weeks.
- **Assign audits to the department.** Keep an audit register, link projects to the departmental calendar, and hand over unfinished audits at rotation, so that loops are closed.
- **Protect the culture.** Agree publicly that audit data will be used for improvement, not discipline, and enforce that agreement.
- **Address the payment problem directly.** Where delays arise because families must buy consumables before surgery, emergency packs held in theatre and reimbursed later have been used to remove the delay; audit can provide the evidence to persuade hospital management.
- **Feed results back.** A graph on the theatre notice board showing monthly checklist compliance is a powerful motivator.`,
        },
        {
          title: `Ethics, confidentiality and governance`,
          content: `Audit data concern identifiable patients and sometimes identifiable clinicians. Store data securely, remove identifiers as early as possible, share only aggregate results outside the team, and comply with institutional policy and the Nigeria Data Protection Act. Results that identify an individual surgeon's outcomes should be handled through the department's clinical governance structure, with a supportive approach to any surgeon whose results appear to be outliers: first check the data and the case mix, then review the cases, and then provide support or retraining if needed. Publication of audit results requires institutional approval and, for journals, usually a statement from the ethics committee that the project was audit. Never alter or "clean" data to make results look better; this is research misconduct and defeats the purpose of measurement.`,
        },
      ],
    },
    {
      title: `Special Groups and a Worked Example`,
      content: `Audit methods apply to every surgical population, but some groups need specific indicators or adjustment.

| Group | Particular audit and quality concerns |
|---|---|
| Children | Weight-based drug dosing errors; fasting times (prolonged fasting causes hypoglycaemia and dehydration); paediatric equipment availability; presence of a parent at induction; separate paediatric risk models; perioperative mortality in neonatal surgery, which is high in sub-Saharan Africa |
| Elderly | Frailty assessment; delirium screening; time to surgery for hip fracture; functional outcome rather than survival alone; shared decision-making and treatment escalation plans |
| Pregnancy and obstetric surgery | Maternal and perinatal death surveillance and response (MPDSR), which in Nigeria is a national programme with standard review forms; caesarean section audit using the Robson ten-group classification; decision-to-delivery interval for emergency caesarean section |
| Trauma | Time to definitive care; preventable death review; trauma registries; audit against ATLS principles |
| Cancer surgery | Multidisciplinary team review before treatment; resection margins; lymph node yield; time from diagnosis to treatment; long-term survival |

For maternal deaths, the MPDSR approach adds a crucial element often missing from surgical audit: the "response". Each death review must produce actions, and a committee tracks whether those actions were implemented.`,
      subsections: [
        {
          title: `Worked example: antibiotic prophylaxis audit`,
          content: `A senior registrar suspects that antibiotic prophylaxis is often given late in the general surgery theatre. She registers an audit with the hospital audit committee.

**Topic and evidence.** SSI is the commonest complication in the unit; WHO and CDC guidelines recommend prophylaxis before incision, ideally within 60 minutes.

**Criterion and standard.** "Patients undergoing clean-contaminated, contaminated or prosthetic clean surgery receive the recommended prophylactic antibiotic intravenously within 60 minutes before skin incision"; standard 95%. Exceptions: patients already receiving therapeutic antibiotics.

**Data collection.** A prospective one-page form completed by the scrub nurse for 50 consecutive eligible operations, recording incision time, antibiotic time, drug and dose, and the reason for any delay.

**Results of cycle one.** Of 50 eligible patients, 22 (44%) received the antibiotic within the window; 18 received it after incision, mostly in the recovery room; 10 received none in theatre because relatives had not yet purchased the drug. Postoperative antibiotics were continued for a median of five days in clean cases.

**Changes, tested by PDSA.** First cycle: antibiotic timing added to the time out on one theatre list; compliance on that list rose but drug availability remained a problem. Second cycle: a small stock of cefazolin and metronidazole held in theatre and charged to the patient's bill afterwards, agreed with pharmacy and management. Third cycle: extension to all lists and to emergency theatre, with weekly compliance plotted on a run chart on the theatre notice board.

**Re-audit.** Four months later, 46 of 50 patients (92%) received timely prophylaxis, a shift on the run chart indicates a real change (a Fisher's exact or chi-squared test comparing 22 of 50 with 46 of 50 gives the same answer), and postoperative continuation in clean cases has fallen. The outcome measure, SSI at 30 days, will be tracked over the following year, and a balancing measure confirms no increase in delays to list start. The unit presents the cycle at its M&M meeting and plans a re-audit in one year to check sustainability.

The example shows every element of the lecture: evidence sets the standard, audit measures the gap, the reasons for the gap are explored, system changes are tested in small cycles, data are displayed over time, and the loop is closed.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Clinical audit compares actual practice with explicit, evidence-based criteria and standards, implements change, and re-audits; without re-audit the loop is not closed and no improvement has been shown.`,
    `Audit asks "are we doing what we should?"; research asks "what should we do?". Research usually needs ethics approval and consent; audit usually needs registration with the institution.`,
    `Donabedian classifies quality indicators as structure, process and outcome; process measures are most actionable locally, while outcome measures need large numbers and risk adjustment.`,
    `Crude mortality comparisons mislead; risk adjustment with ASA, POSSUM, P-POSSUM or national models allows observed-to-expected comparison and avoids penalising surgeons who take on high-risk patients.`,
    `Common-cause variation is inherent in a stable process; special-cause variation signals change. Run charts, control charts, CUSUM and funnel plots distinguish them.`,
    `The Clavien–Dindo classification grades complications by the treatment required, from grade I (no specific treatment) to grade V (death).`,
    `The M&M conference must capture all complications, analyse system factors, be non-punitive and educational, and produce tracked actions.`,
    `CDC definitions classify SSI as superficial incisional, deep incisional or organ/space, with surveillance for 30 or 90 days depending on the procedure; post-discharge surveillance is essential.`,
    `Reason's Swiss cheese model explains harm as the alignment of active failures and latent conditions; strong safety interventions change systems rather than exhort individuals.`,
    `The WHO Surgical Safety Checklist (sign in, time out, sign out) was associated with reduced mortality and complications in an eight-hospital study, and works best as a genuine team communication tool.`,
    `Root cause analysis investigates serious events retrospectively to identify contributing system factors; FMEA analyses a process prospectively before harm occurs.`,
    `The Model for Improvement uses an aim, outcome, process and balancing measures, and small, rapid PDSA cycles with data plotted over time.`,
    `Evidence-based practice integrates the best research evidence with clinical expertise and patient values; GRADE rates certainty of evidence and strength of recommendations.`,
    `In resource-limited settings, existing registers, simple prospective forms, telephone follow-up and departmental ownership make audit feasible and highly effective.`,
  ],

  examTips: [
    `When asked to "describe the audit cycle", draw it as a circle with six stages and stress that re-audit closes the loop; examiners mark down a linear description that stops at data collection.`,
    `Always distinguish audit from research in one sentence: audit measures practice against a known standard; research generates new generalisable knowledge. Then mention the different ethical requirements.`,
    `For any question on quality indicators, structure your answer with Donabedian's structure, process and outcome, give a surgical example of each, and mention the need for risk adjustment for outcomes.`,
    `Know the Clavien–Dindo grades exactly, including the split of grade III by anaesthesia and grade IV by number of failing organs; you may be asked to grade a described complication.`,
    `Learn the three phases of the WHO Surgical Safety Checklist and two or three items in each; viva examiners commonly ask what is checked at the time out.`,
    `For an adverse event question, describe the systems approach (Reason's model), root cause analysis with a fishbone diagram and five whys, and the duty of candour to the patient.`,
    `In Part II vivas, be ready to describe an audit you have personally completed, with its criterion, standard, results, change and re-audit; the examiners want evidence that you closed a loop.`,
  ],

  clinicalPearls: [
    `"Not documented" is not the same as "not done", but in audit and in court it is treated as not done; documentation is part of care.`,
    `If you change only one thing after an audit, change the system (stock, checklist, order set), not the poster on the wall.`,
    `Four complications in a quarter may be chance or a signal; plot the data over time before launching an inquiry, and before dismissing it.`,
    `The best predictor of a unit's mortality is often not its complication rate but how fast it recognises and rescues patients who develop complications.`,
    `A ticked checklist form is not a performed checklist; audit compliance by observing the time out, not by counting forms.`,
    `When antibiotics arrive after incision because relatives must buy them, the problem is procurement, not the anaesthetist; fix it with a theatre stock.`,
    `Present your own complications at M&M before someone else does; it builds trust, and it is how surgeons learn.`,
    `Choose a balancing measure for every improvement project; fixing one process often breaks another.`,
  ],

  commonMistakes: [
    `Calling a one-off data collection an audit and never re-auditing, so that no improvement is demonstrated.`,
    `Auditing without an explicit, evidence-based criterion and standard, which turns the audit into a description with no conclusion.`,
    `Comparing crude mortality or complication rates between surgeons or hospitals without risk adjustment or confidence intervals.`,
    `Reacting to every month-to-month fluctuation as if it were a real change, rather than using run or control charts to identify special-cause variation.`,
    `Running the M&M conference as a search for someone to blame, which drives under-reporting and destroys its educational value.`,
    `Counting only inpatient wound infections and so missing the majority of SSIs, which present after discharge.`,
    `Continuing "prophylactic" antibiotics for several days after clean surgery, which adds cost and resistance without reducing SSI.`,
    `Responding to an adverse event with retraining or a warning alone, rather than a systems analysis that addresses latent conditions.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapters on surgical audit, patient safety and surgical infection.`,
    `Donabedian A. Evaluating the quality of medical care. Milbank Memorial Fund Quarterly. 1966;44(3):166–206.`,
    `Institute of Medicine. Crossing the Quality Chasm: A New Health System for the 21st Century. Washington, DC: National Academy Press; 2001.`,
    `Kohn LT, Corrigan JM, Donaldson MS, editors. To Err is Human: Building a Safer Health System. Washington, DC: National Academy Press; 2000.`,
    `Reason J. Human error: models and management. BMJ. 2000;320(7237):768–770.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med. 2009;360(5):491–499.`,
    `Dindo D, Demartines N, Clavien PA. Classification of surgical complications: a new proposal with evaluation in a cohort of 6336 patients and results of a survey. Ann Surg. 2004;240(2):205–213.`,
    `Copeland GP, Jones D, Walters M. POSSUM: a scoring system for surgical audit. Br J Surg. 1991;78(3):355–360.`,
    `World Health Organization. Global guidelines for the prevention of surgical site infection. Geneva: WHO; 2016 (second edition 2018).`,
    `Berríos-Torres SI, Umscheid CA, Bratzler DW, et al. Centers for Disease Control and Prevention guideline for the prevention of surgical site infection, 2017. JAMA Surg. 2017;152(8):784–791.`,
    `GlobalSurg Collaborative. Surgical site infection after gastrointestinal surgery in high-income, middle-income, and low-income countries: a prospective, international, multicentre cohort study. Lancet Infect Dis. 2018;18(5):516–525.`,
    `Biccard BM, Madiba TE, Kluyts HL, et al. Perioperative patient outcomes in the African Surgical Outcomes Study: a 7-day prospective observational cohort study. Lancet. 2018;391(10130):1589–1598.`,
    `Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet. 2015;386(9993):569–624.`,
    `Langley GJ, Moen RD, Nolan KM, et al. The Improvement Guide: A Practical Approach to Enhancing Organizational Performance. 2nd ed. San Francisco: Jossey-Bass; 2009.`,
    `National Institute for Clinical Excellence. Principles for Best Practice in Clinical Audit. Oxford: Radcliffe Medical Press; 2002.`,
    `Sackett DL, Rosenberg WMC, Gray JAM, Haynes RB, Richardson WS. Evidence based medicine: what it is and what it isn't. BMJ. 1996;312(7023):71–72.`,
    `Guyatt GH, Oxman AD, Vist GE, et al. GRADE: an emerging consensus on rating quality of evidence and strength of recommendations. BMJ. 2008;336(7650):924–926.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A surgical registrar collects data on 40 consecutive emergency laparotomies and finds that only 45% had a documented VTE risk assessment. She presents the result at the departmental meeting and moves to another rotation. Which statement best describes this project?`,
      options: [
        `It is a completed clinical audit because data were compared with practice`,
        `It is an incomplete audit because no change was implemented and no re-audit was performed`,
        `It is research because new data were collected prospectively`,
        `It is a service evaluation because no standard was needed`,
        `It is a quality improvement project because the results were presented`,
      ],
      correctAnswer: 1,
      explanation: `The audit cycle requires implementing change and re-auditing to show whether care improved. Stopping after measurement and presentation leaves the loop open; it is effectively a survey. It is not research, because it measures routine care against an existing standard and generates no generalisable knowledge. A service evaluation has no external standard, whereas VTE assessment has a clear one. Presentation alone does not make a QI project, which requires tested changes and repeated measurement over time.`,
    },
    {
      id: 'q2',
      question: `A consultant wishes to compare two methods of skin closure after laparotomy for typhoid perforation by allocating alternate patients to delayed primary closure or primary closure and recording wound infection rates. He asks whether he can register this as an audit. What is the most appropriate advice?`,
      options: [
        `Register it as an audit because both methods are in routine use`,
        `Register it as a service evaluation because only routine outcomes are measured`,
        `Proceed without registration because skin closure is a minor change`,
        `Seek ethics committee approval and patient consent because allocation to treatment makes it research`,
        `Proceed as a PDSA cycle, testing the change on one list first`,
      ],
      correctAnswer: 3,
      explanation: `Any project that allocates patients to different treatments, whether randomly or alternately, is research, because patients receive a treatment chosen by the study rather than by usual clinical judgement and the aim is generalisable knowledge. It therefore needs ethics committee approval and informed consent. That both methods are used routinely does not change this. A service evaluation and an audit observe usual care without allocation. A PDSA cycle tests local process changes, not a comparison of two treatments for generalisable conclusions.`,
    },
    {
      id: 'q3',
      question: `A unit writes the following audit criterion: "Patients undergoing elective colorectal resection receive intravenous prophylactic antibiotic within 60 minutes before skin incision." What is the most appropriate standard to accompany this criterion?`,
      options: [
        `95% of eligible patients, with defined exceptions such as those already on therapeutic antibiotics`,
        `50% of eligible patients, since half is the national average`,
        `Whatever proportion the unit achieved last year`,
        `100% of patients including those already receiving treatment for infection`,
        `No numerical standard; the criterion alone is sufficient`,
      ],
      correctAnswer: 0,
      explanation: `A standard is the expected level of compliance; for most processes a target of 90–95% allows for legitimate exceptions, which should be defined before data collection. Setting the standard at last year's performance or at an arbitrary average does not reflect best practice. A 100% standard that includes patients already on therapeutic antibiotics ignores valid exceptions and will make the audit unfair. Without a numerical standard, there is nothing against which to judge the results.`,
    },
    {
      id: 'q4',
      question: `The hospital management proposes to rank its surgeons by crude 30-day mortality and publish the list. One surgeon performs most of the emergency laparotomies for generalised peritonitis in elderly patients. What is the most important objection to this plan?`,
      options: [
        `Mortality is a process measure and not an outcome measure`,
        `Thirty days is too short a period to measure mortality`,
        `Mortality should be measured by the anaesthetists rather than the surgeons`,
        `Publication of any outcome data breaches patient confidentiality`,
        `Crude rates ignore case mix and may encourage surgeons to avoid high-risk patients`,
      ],
      correctAnswer: 4,
      explanation: `Crude mortality reflects the case mix as much as the quality of care; a surgeon who takes on high-risk emergencies will appear worse unless outcomes are risk-adjusted, for example with P-POSSUM and observed-to-expected ratios, and presented with confidence intervals or funnel plots. Crude league tables encourage risk aversion. Mortality is an outcome, not a process, measure. Thirty-day mortality is the standard time window. Aggregated outcome data need not breach confidentiality.`,
    },
    {
      id: 'q5',
      question: `A hospital's quality committee lists the following as measures for its surgical service. Which one is a process measure in Donabedian's framework?`,
      options: [
        `Number of functioning anaesthetic machines`,
        `Thirty-day surgical site infection rate`,
        `Proportion of patients with a documented VTE risk assessment within 24 hours of admission`,
        `Patient-reported pain scores six weeks after hernia repair`,
        `Number of ICU beds per 100 surgical beds`,
      ],
      correctAnswer: 2,
      explanation: `Process measures describe what is done to and for the patient, such as risk assessment, prophylaxis and timing of surgery. Anaesthetic machines and ICU bed numbers are structural measures describing the setting and resources. SSI rate and patient-reported pain are outcome measures, reflecting the effect of care on the patient's health. Process measures are frequent, directly actionable and need little risk adjustment, which makes them valuable for local improvement.`,
    },
    {
      id: 'q6',
      question: `A unit performs 150 emergency laparotomies in a year. P-POSSUM predicts 15 deaths and 21 patients die. Which interpretation is most appropriate?`,
      options: [
        `The observed-to-expected ratio is 1.4, but the confidence interval should be examined before concluding that performance is poor`,
        `The unit is performing worse than expected and the surgeons should be investigated`,
        `The unit is performing better than expected because the ratio is greater than one`,
        `The result is meaningless because P-POSSUM cannot be used for emergency surgery`,
        `The crude mortality of 14% should be compared directly with a national figure instead`,
      ],
      correctAnswer: 0,
      explanation: `The observed-to-expected ratio is 21 divided by 15, which is 1.4: 40% more deaths than predicted. With these numbers the confidence interval is wide, and P-POSSUM may also be poorly calibrated for an African population, so the finding should prompt case review and continued monitoring rather than an immediate conclusion. A ratio above one indicates more deaths than expected, not fewer. P-POSSUM is widely used for emergency surgery. Comparing crude mortality ignores case mix.`,
    },
    {
      id: 'q7',
      question: `A run chart of weekly compliance with the surgical safety checklist time out shows the median at 60%. After a change is introduced, the next seven consecutive points lie above the median. What does this indicate?`,
      options: [
        `Common-cause variation; no action is needed`,
        `The change has had no effect because compliance has not reached 100%`,
        `A shift, signalling non-random change that is probably due to the intervention`,
        `A trend, because the points are rising`,
        `An astronomical point that should be excluded`,
      ],
      correctAnswer: 2,
      explanation: `Six or more consecutive points on one side of the median constitute a shift, a non-random signal suggesting real change, here coinciding with the intervention. A trend is five or more consecutive points each rising or each falling, which is a different rule; points above the median need not be steadily rising. An astronomical point is a single obviously different value. Reaching 100% is not required for a change to be an improvement, and dismissing seven points as chance ignores the probability rule.`,
    },
    {
      id: 'q8',
      question: `A quality lead plots monthly SSI rates for a surgical unit on a p-chart. All points lie within the control limits with no runs or trends, and the mean SSI rate is 18% after clean-contaminated surgery. What is the most appropriate conclusion?`,
      options: [
        `The process is out of control and each infection should be investigated individually`,
        `The rate is acceptable because the process is in control`,
        `A special cause is present and should be identified`,
        `The control limits should be narrowed until a signal appears`,
        `The process is stable but performing poorly, so the system itself needs redesign`,
      ],
      correctAnswer: 4,
      explanation: `A process showing only common-cause variation is stable and predictable, but stability does not mean good performance; an 18% SSI rate after clean-contaminated surgery is high. Improvement requires changing the system, for example introducing an SSI bundle, rather than hunting for special causes in individual cases. The process is in control, not out of control, and there is no special cause. Narrowing limits arbitrarily to create a signal is statistically invalid.`,
    },
    {
      id: 'q9',
      question: `A trainee's results in laparoscopic cholecystectomy are monitored case by case, with each conversion or complication moving a plotted line upward and each uncomplicated case moving it slightly downward, and an alarm boundary set in advance. Which method is being used?`,
      options: [
        `Funnel plot`,
        `CUSUM chart`,
        `Run chart`,
        `Fishbone diagram`,
        `Failure mode and effects analysis`,
      ],
      correctAnswer: 1,
      explanation: `A cumulative sum (CUSUM) chart plots the running total of differences between observed and expected outcomes for each consecutive case, with predefined boundaries; it is sensitive to small sustained changes and widely used to monitor learning curves. A funnel plot compares many units or surgeons at a single time against volume. A run chart plots a summary measure over time against the median. A fishbone diagram analyses causes, and FMEA prospectively analyses failure modes of a process.`,
    },
    {
      id: 'q10',
      question: `Three days after a sigmoid colectomy, a patient develops an anastomotic leak. He is taken back to theatre under general anaesthesia for a Hartmann procedure and recovers on the ward without needing ICU care. What is the Clavien–Dindo grade of this complication?`,
      options: [
        `Grade II`,
        `Grade IIIa`,
        `Grade IVa`,
        `Grade IIIb`,
        `Grade I`,
      ],
      correctAnswer: 3,
      explanation: `A complication requiring surgical, endoscopic or radiological intervention under general anaesthesia is grade IIIb. Grade IIIa would apply if the intervention, such as percutaneous drainage, was done without general anaesthesia. Grade IVa requires life-threatening single-organ dysfunction needing ICU care, which did not occur. Grade II covers complications treated with drugs, transfusion or parenteral nutrition, and grade I covers deviations requiring no specific treatment beyond the allowed drugs.`,
    },
    {
      id: 'q11',
      question: `At a departmental M&M conference the consultant chairing the meeting asks the presenting junior resident, in front of the whole department, why he "killed the patient". Over the following months the number of cases submitted to the conference falls. What is the most likely explanation?`,
      options: [
        `The unit's complication rate has fallen`,
        `Residents have become more skilled because of the criticism`,
        `A punitive culture has discouraged reporting of complications`,
        `The conference has become more confidential`,
        `Complications are now being managed by other departments`,
      ],
      correctAnswer: 2,
      explanation: `A punitive, blame-focused M&M teaches staff to hide complications, so reported cases fall while actual complications do not. Effective conferences are non-punitive, educational and focused on system factors. Assuming that fewer reports mean fewer complications is a classic error; complete case capture from a complication register would reveal the truth. Public humiliation does not make residents more skilled, and nothing suggests changes in confidentiality or referral patterns.`,
    },
    {
      id: 'q12',
      question: `Twenty-two days after an open inguinal hernia repair without mesh, a patient presents with pus discharging from the skin incision. The fascia is intact and there is no deeper collection on ultrasound. How should this be classified for surveillance?`,
      options: [
        `Superficial incisional SSI`,
        `Deep incisional SSI`,
        `Organ/space SSI`,
        `Not an SSI because it occurred after discharge`,
        `Stitch abscess, which is not counted`,
      ],
      correctAnswer: 0,
      explanation: `Infection involving only skin and subcutaneous tissue, with purulent discharge within 30 days of the procedure, meets the CDC definition of superficial incisional SSI. Deep incisional SSI involves fascia and muscle, and organ/space SSI involves anatomy deeper than the fascia; neither is present. Post-discharge infections are counted, and most SSIs present after discharge. A stitch abscess is minimal inflammation confined to suture points, not purulent discharge from the incision.`,
    },
    {
      id: 'q13',
      question: `Ten days after an emergency laparotomy for perforated appendicitis, a patient has fever and pain. CT shows a pelvic abscess, which is drained percutaneously and grows Escherichia coli. The laparotomy wound is healing well. How should this infection be classified?`,
      options: [
        `Superficial incisional SSI`,
        `Deep incisional SSI`,
        `Not an SSI because the original operation was for infection`,
        `Organ/space SSI`,
        `Remote infection unrelated to surgery`,
      ],
      correctAnswer: 3,
      explanation: `An abscess in a body space deeper than the fascia that was opened or manipulated at operation, diagnosed within the surveillance window by imaging and drainage, is an organ/space SSI. Superficial and deep incisional SSIs involve the incision itself, which is healing. A new abscess after an operation for infection is still recorded as an SSI; systems such as NHSN simply flag infection present at the time of surgery for benchmarking. A pelvic abscess after appendicectomy is clearly related to the operative site, not a remote infection.`,
    },
    {
      id: 'q14',
      question: `An audit of elective clean surgery in a Nigerian teaching hospital shows that most patients are shaved with a razor on the ward the evening before surgery and receive five days of postoperative intravenous antibiotics. Which change is best supported by current evidence?`,
      options: [
        `Continue postoperative antibiotics but switch to the oral route`,
        `Remove hair only when necessary using clippers, and limit prophylaxis to a single timed preoperative dose where indicated, without postoperative continuation`,
        `Shave in theatre immediately before incision and continue antibiotics for 24 hours`,
        `Stop all prophylaxis for clean surgery and shave as before`,
        `Use depilatory cream and continue antibiotics until suture removal`,
      ],
      correctAnswer: 1,
      explanation: `WHO and CDC guidelines advise against razor shaving, which causes micro-abrasions that increase SSI, recommending no hair removal or clipping when necessary. Both advise against continuing antibiotics after the operation for prophylaxis; where prophylaxis is indicated (for example mesh repair), one timed dose suffices. Oral postoperative antibiotics still prolong unnecessary therapy. Shaving in theatre still causes skin trauma. Option D keeps razor shaving and abandons prophylaxis even where an implant makes it indicated, and antibiotics until suture removal promote resistance.`,
    },
    {
      id: 'q15',
      question: `During an operation the scrub nurse reports that the swab count is one short. The surgeon, under pressure because the list is overrunning, closes the abdomen saying that he is sure nothing has been left. A swab is later found on radiograph. In Reason's terms, how is the surgeon's act best described?`,
      options: [
        `A slip, because the correct plan was executed incorrectly`,
        `A lapse, because a step was forgotten`,
        `A knowledge-based mistake in an unfamiliar situation`,
        `A latent condition built into the system`,
        `A violation, because a known safety rule was deliberately not followed`,
      ],
      correctAnswer: 4,
      explanation: `A violation is a deliberate deviation from a known rule or procedure; closing despite an unresolved count is such a deviation, influenced here by production pressure, which is the latent condition. Slips and lapses are unintentional failures of attention or memory, and the surgeon was told of the discrepancy. A knowledge-based mistake occurs when a person forms the wrong plan in a novel situation. The overbooked list is the latent condition; the surgeon's act is an active failure.`,
    },
    {
      id: 'q16',
      question: `A hospital introduces the WHO Surgical Safety Checklist. A month later, an audit of theatre records shows that 98% of operations have a completed checklist form, but direct observation of 30 operations finds that the time out was performed aloud with the whole team in only nine. What is the most appropriate conclusion?`,
      options: [
        `The checklist is well implemented because forms are completed`,
        `Compliance has been overestimated by document audit, and implementation needs leadership and team training`,
        `The observation audit is invalid because of the Hawthorne effect`,
        `The checklist should be abandoned because it is not used`,
        `The forms should be completed by the surgeon instead of the nurse`,
      ],
      correctAnswer: 1,
      explanation: `A completed form does not mean the check was performed; observation is the more valid measure of genuine use, and here shows poor compliance. Benefit comes from using the checklist as a team communication tool, which requires senior leadership, training and local adaptation. The Hawthorne effect would tend to raise, not lower, observed compliance. Abandoning an effective tool because of poor implementation is inappropriate. Changing who fills the form does not address the behaviour.`,
    },
    {
      id: 'q17',
      question: `At which phase of the WHO Surgical Safety Checklist does the team confirm that antibiotic prophylaxis has been given within the last 60 minutes and that essential imaging is displayed?`,
      options: [
        `Sign in, before induction of anaesthesia`,
        `Sign out, before the patient leaves theatre`,
        `During the preoperative ward round`,
        `At handover in the recovery room`,
        `Time out, before skin incision`,
      ],
      correctAnswer: 4,
      explanation: `The time out, performed immediately before skin incision, includes team introductions, verbal confirmation of patient, site and procedure, review of anticipated critical events, confirmation of antibiotic prophylaxis within the last 60 minutes and display of essential imaging. Sign in, before induction, covers identity, consent, site marking, anaesthetic safety check, pulse oximetry, allergy, airway and blood loss risk. Sign out covers counts, specimen labelling and concerns for recovery. Ward round and recovery handover are not checklist phases.`,
    },
    {
      id: 'q18',
      question: `A patient undergoes an operation on the wrong side. The hospital convenes a multidisciplinary team, reconstructs a timeline, interviews staff and identifies that site marking was not part of ward procedure and that the theatre list abbreviated "left" and "right". Which process is this?`,
      options: [
        `Root cause analysis`,
        `Failure mode and effects analysis`,
        `Clinical audit`,
        `Peer review for disciplinary action`,
        `Plan–Do–Study–Act cycle`,
      ],
      correctAnswer: 0,
      explanation: `Root cause analysis is a structured retrospective investigation after a serious event, using a multidisciplinary team, timeline reconstruction and analysis of contributing system factors, leading to an action plan. FMEA is prospective, analysing a process before harm occurs. Clinical audit measures practice against standards across many cases. RCA is explicitly not a disciplinary process. A PDSA cycle tests a change rather than investigating a past event, though it might be used to test the actions arising from the RCA.`,
    },
    {
      id: 'q19',
      question: `Before opening a new day-case surgery unit, the hospital team maps every step of the patient pathway, lists ways each step might fail, and scores each failure for severity, likelihood of occurrence and likelihood of not being detected. What is the main advantage of this approach over root cause analysis?`,
      options: [
        `It assigns responsibility for errors to individuals`,
        `It provides risk-adjusted outcome data`,
        `It identifies and redesigns high-risk steps before any patient is harmed`,
        `It replaces the need for a surgical safety checklist`,
        `It produces statistically significant results`,
      ],
      correctAnswer: 2,
      explanation: `This is failure mode and effects analysis, a proactive method that multiplies severity, occurrence and detectability scores into a risk priority number and redesigns the riskiest steps before harm occurs; root cause analysis is reactive, after an event. FMEA does not assign individual blame, does not produce risk-adjusted outcome data or statistical significance, and does not replace the checklist, which addresses a different stage of the pathway.`,
    },
    {
      id: 'q20',
      question: `A team aims to reduce day-of-surgery cancellations. They introduce a telephone call to every patient two days before surgery. Which of the following is the best balancing measure for this project?`,
      options: [
        `Percentage of elective operations cancelled on the day`,
        `Percentage of patients who received the telephone call`,
        `Patient satisfaction with the surgical outcome`,
        `Nursing time diverted from ward duties to make the calls`,
        `Thirty-day SSI rate`,
      ],
      correctAnswer: 3,
      explanation: `A balancing measure checks whether the change causes problems elsewhere in the system; here, nursing time spent on calls might reduce care on the ward. The cancellation rate is the outcome measure, and the proportion of patients called is the process measure. Satisfaction with surgical outcome and SSI rate are not plausibly affected by the change and therefore do not balance it. Every Model for Improvement project should define outcome, process and balancing measures.`,
    },
    {
      id: 'q21',
      question: `A resident wants to improve the timing of antibiotic prophylaxis. Which first step is most consistent with the PDSA method?`,
      options: [
        `Write a hospital-wide policy and circulate it to all departments`,
        `Wait until a full year of baseline data has been collected`,
        `Purchase an electronic prescribing system`,
        `Organise a lecture for all theatre staff and then re-audit in a year`,
        `Test adding antibiotic confirmation to the time out on one theatre list for one week, with a prediction and data collection`,
      ],
      correctAnswer: 4,
      explanation: `PDSA cycles start with small, rapid tests of change on a limited scale, with an explicit prediction and data, so that the team learns quickly with little risk before scaling up. A hospital-wide policy is a large untested implementation. Waiting a year for baseline data delays learning unnecessarily. An expensive electronic system is not a small test. A lecture relies on education alone, which typically produces small, short-lived change, and a year before remeasurement loses the rapid feedback that PDSA depends on.`,
    },
    {
      id: 'q22',
      question: `A randomised trial shows that a new wound dressing reduces SSI after laparotomy from 20% in the control group to 12% in the intervention group. What is the number needed to treat to prevent one SSI?`,
      options: [
        `5`,
        `8`,
        `40`,
        `13`,
        `12`,
      ],
      correctAnswer: 3,
      explanation: `The absolute risk reduction is 20% minus 12%, which is 8% (0.08), and the number needed to treat is 1 divided by 0.08, which is 12.5, rounded up to 13 patients treated to prevent one SSI. The value 8 confuses the absolute risk reduction with the NNT. The relative risk reduction is 40%, which is not the NNT. The value 5 is the NNT for the control risk alone, and 12 results from rounding down, which conventionally is not done for NNT.`,
    },
    {
      id: 'q23',
      question: `A guideline panel finds that the evidence for a surgical intervention comes from several randomised trials with serious risk of bias and inconsistent results. Using the GRADE system, how should the certainty of evidence be rated?`,
      options: [
        `Starts as high and is downgraded, probably to low`,
        `Starts as low and remains low because trials are rarely reliable in surgery`,
        `Remains high because all the studies were randomised`,
        `Starts as moderate and is upgraded for consistency`,
        `Cannot be rated because surgical trials are not blinded`,
      ],
      correctAnswer: 0,
      explanation: `In GRADE, evidence from randomised trials starts as high certainty and is downgraded for risk of bias, inconsistency, indirectness, imprecision and publication bias; two serious problems would usually reduce it by two levels, to low. Observational evidence, not randomised evidence, starts as low. Randomisation alone does not guarantee high certainty. Inconsistency leads to downgrading, not upgrading. Lack of blinding is assessed as part of the risk of bias, not a reason for refusing to rate.`,
    },
    {
      id: 'q24',
      question: `The African Surgical Outcomes Study found that patients in Africa were about twice as likely to die after surgery as the global average, although complication rates were similar. Which quality concept best explains this finding?`,
      options: [
        `Higher surgical site infection rates`,
        `Older and sicker surgical populations`,
        `Failure to rescue patients who develop complications`,
        `Poorer documentation of complications`,
        `Excessive use of the surgical safety checklist`,
      ],
      correctAnswer: 2,
      explanation: `Failure to rescue is death after a complication that might have been treated; similar complication rates with higher mortality point to weaknesses in recognising and managing complications, such as limited critical care, staffing and postoperative monitoring. The African cohort was in fact younger with fewer risk factors, so case mix does not explain the excess. SSI alone would raise complication rates. Under-documentation would lower, not raise, apparent mortality, and checklist use does not cause harm.`,
    },
    {
      id: 'q25',
      question: `A surgical department in a Nigerian teaching hospital wants to start measuring its perioperative mortality rate but has no electronic records and frequently loses case folders. Which approach is most practical and reliable?`,
      options: [
        `Wait until a hospital information system is installed`,
        `Keep a prospective ward complication and death register and cross-check it with the theatre, ICU and mortuary registers`,
        `Retrieve case folders retrospectively at the end of each year`,
        `Ask consultants to estimate their mortality from memory`,
        `Use the national average from published studies as the unit's rate`,
      ],
      correctAnswer: 1,
      explanation: `Prospective recording on the ward, cross-checked against existing theatre, ICU and mortuary registers, captures deaths reliably at almost no cost and does not depend on retrieving folders. Waiting for electronic systems delays improvement indefinitely. Retrospective folder retrieval suffers from missing notes, which are often those of patients who died. Recollection is biased and unreliable. A national average tells the unit nothing about its own performance and cannot detect change.`,
    },
  ],
};

export default article;
