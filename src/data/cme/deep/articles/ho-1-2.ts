import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Patient Safety Principles in Surgical Practice`,

  overview: `Every surgical patient accepts a risk that the operation itself carries: bleeding, infection, anaesthetic complications, failure of the repair. What no patient accepts, and what no surgeon should accept on their behalf, is the additional risk created by the way care is organised and delivered: the wrong limb prepared, the swab left in the abdomen, the tenfold overdose of morphine written at three in the morning, the rising respiratory rate that nobody escalated, the result that was never chased. This is the territory of patient safety, and it is the territory in which the house officer works every day.

House officers write most of the prescriptions on a surgical ward, take most of the blood samples, receive most of the verbal handovers and most of the nursing calls at night, mark many of the operative sites and are often the first doctor to see a deteriorating patient. You are therefore not a bystander in the safety system; you are one of its most important layers. The habits you form in this first year, whether you check two identifiers before every blood sample, whether you write "units" in full, whether you speak up in the Time Out, whether you escalate a worrying patient rather than waiting until morning, will shape the outcomes of thousands of patients over your career.

This lecture moves from definitions and the size of the problem, through the science of human error and the systems approach that replaced blaming individuals, to the specific tools that make surgery safer: the WHO Surgical Safety Checklist, the Universal Protocol against wrong-site surgery, counting and the prevention of retained items, safe prescribing, infection prevention, recognition of the deteriorating patient, structured handover and incident reporting. It then considers children, the elderly and pregnant women, and closes with the realities of practising safely in a Nigerian teaching hospital, where power fails, oxygen runs short, investigations wait for payment and the team is stretched thin. The aim is practical: by the end, you should be able to describe exactly what you will do differently on your next ward round, your next night on call and your next list in theatre.`,

  learningObjectives: [
    `Define patient safety, adverse event, error, near miss, never event and sentinel event, and distinguish preventable from non-preventable harm`,
    `Summarise the global and African burden of surgical harm, including the evidence from the African Surgical Outcomes Study on failure to rescue`,
    `Explain Reason's model of active failures and latent conditions, classify errors as slips, lapses, mistakes or violations, and recognise the common cognitive biases in surgical decision making`,
    `Apply the WHO Surgical Safety Checklist and the Universal Protocol correctly, including patient identification, site marking and the Time Out, and describe their evidence base and limitations`,
    `Prescribe safely, with particular attention to high-alert medicines such as insulin, potassium, opioids, anticoagulants and local anaesthetics, and perform a safe bedside blood transfusion check`,
    `Recognise and escalate the deteriorating surgical patient using an early warning score and SBAR, and give a structured handover`,
    `Report incidents and near misses, take part in learning from harm, and disclose an adverse event honestly to a patient and family`,
    `Adapt safety practice to children, older adults, pregnant women and the resource constraints of a Nigerian teaching hospital`,
  ],

  sections: [
    {
      title: `Defining Patient Safety: The Language of Harm`,
      content: `The World Health Organization defines patient safety as the absence of preventable harm to a patient during the process of health care, and the reduction of the risk of unnecessary harm associated with health care to an acceptable minimum. Two ideas are contained in that definition. First, some harm is an unavoidable consequence of treatment that carries risk; a known anastomotic leak rate after low anterior resection is not, by itself, a safety failure. Second, a great deal of harm is avoidable, and the purpose of safety science is to find it and design it out.

Precise vocabulary matters, because the words we use shape how we respond. Calling every complication a "mistake" breeds defensiveness and silence; calling every avoidable error a "complication" hides it from learning. The table below sets out the terms you will meet in incident reports, morbidity and mortality meetings and the safety literature.

| Term | Meaning | Surgical example |
| --- | --- | --- |
| Adverse event | Harm caused by health care rather than by the underlying disease | Wound infection after hernia repair |
| Preventable adverse event | Harm that would have been avoided with accepted practice | Infection after prophylaxis omitted |
| Error | Failure of a planned action, or use of a wrong plan | Prescribing gentamicin by total body weight in an obese patient |
| Near miss | An error caught before it reached the patient | Wrong-side consent noticed at Sign In |
| No-harm incident | An error that reached the patient but caused no harm | Paracetamol given twice, no toxicity |
| Never event | Serious, largely preventable incident that should not occur if available safeguards are used | Wrong-site surgery, retained swab |
| Sentinel event | Unexpected death or serious harm prompting immediate investigation | Death after wrong blood transfusion |
| Complication | Undesired outcome of disease or treatment, preventable or not | Postoperative pneumonia |

Notice that error and harm are independent. Many errors cause no harm because they are caught or because the patient is resilient; many adverse events involve no identifiable error. Safety work attends to both: it studies near misses because they reveal the same weaknesses as disasters at no cost to patients, and it studies harm even when no individual erred, because the system may still have failed.`,
      subsections: [
        {
          title: `Never Events and Why the List Exists`,
          content: `The concept of the never event came from the United States National Quality Forum and was adopted by NHS England, which publishes a periodically revised framework. The surgical never events that recur in most lists are:

- wrong-site surgery, including wrong side, wrong level, wrong digit and wrong patient
- wrong implant or prosthesis
- retained foreign object after a procedure, such as a swab, instrument, needle or guidewire
- mis-selection of a strong potassium solution, or administration of a medicine by the wrong route (for example an intravenous drug given intrathecally)
- transfusion or transplantation of ABO-incompatible blood components or organs
- unintentional connection of a patient requiring oxygen to an air flowmeter

These events are labelled "never" not because they are impossible but because robust barriers exist that should prevent them every time. When one occurs, the question is not only who made the error but which barrier was absent, bypassed or defeated. A never event is therefore a powerful signal that a system safeguard has failed and must be investigated formally.`,
        },
        {
          title: `Preventable Versus Unavoidable Harm`,
          content: `Judging preventability is harder than it looks, and reviewers are prone to hindsight bias: once the outcome is known, the path to it appears obvious. A useful discipline is to ask what a reasonable, competent clinician with the information available at the time would have done, and whether the system gave that clinician the means to do it. A missed anastomotic leak on the fourth postoperative day may reflect an individual who did not examine the abdomen, a ward with no observation charts, a laboratory that did not return a white cell count, or a culture in which nurses did not feel able to call a doctor at night. Each implies a different remedy. In morbidity and mortality meetings, separate the unavoidable complication, which deserves explanation and audit of rates, from the avoidable event, which deserves system analysis and change.`,
        },
      ],
    },
    {
      title: `The Burden of Surgical Harm`,
      content: `Surgery is now one of the commonest interventions in medicine. Weiser and colleagues estimated in the Lancet in 2008 that roughly 234 million major operations were performed worldwide each year, and a later update in the Bulletin of the World Health Organization raised the figure to more than 310 million. The Lancet Commission on Global Surgery (2015) estimated that around five billion people lack access to safe, affordable surgical and anaesthesia care when needed, and that the gap is widest in sub-Saharan Africa and South Asia. Access and safety are linked: surgery that is delayed, performed in an under-resourced setting or followed by inadequate postoperative care is more dangerous.

Studies of hospital records in several countries show a consistent pattern. The Harvard Medical Practice Study found adverse events in about 3.7% of hospital admissions in New York State. A systematic review by de Vries and colleagues in Quality and Safety in Health Care (2008) found adverse events in about one in ten admissions; roughly 40% of these were related to surgery, and close to half of all adverse events were judged preventable. Surgical adverse events cluster around a small number of themes: technical complications, infection, medication errors, failures of diagnosis and failures to monitor and act on deterioration.`,
      subsections: [
        {
          title: `Evidence From Africa: Failure to Rescue`,
          content: `The African Surgical Outcomes Study (ASOS), published in the Lancet in 2018, prospectively followed more than 11,000 adults having inpatient surgery in 25 African countries, Nigeria among them, over a seven-day period. The patients were on average younger and had a lower baseline risk than comparable cohorts in high-income countries, yet the in-hospital mortality after surgery was about twice the global average. The striking finding was that most patients who died had first developed a complication; the complication rate itself was not dramatically higher than elsewhere, but patients in Africa were far more likely to die once a complication occurred.

This pattern is called failure to rescue. It means that the difference between a survivable and a fatal complication often lies not in the operating theatre but on the ward: in how often observations are taken, whether abnormal values are noticed, whether a doctor is called, whether that doctor attends promptly and whether escalation to a senior, to theatre or to critical care happens in time. In the United States, Ghaferi and colleagues (New England Journal of Medicine, 2009) showed the same thing between hospitals: high-mortality and low-mortality hospitals had similar complication rates, but the high-mortality hospitals rescued fewer patients. Failure to rescue is, to a large extent, house officer territory.`,
        },
        {
          title: `What We Know and Do Not Know Locally`,
          content: `Reliable national figures on surgical adverse events in Nigeria do not exist, because there is no national incident reporting system and many hospitals lack routine outcome audit. Published Nigerian studies are mostly single-centre audits of particular problems, such as surgical site infection, retained items, medication errors or delays to emergency surgery, and their figures cannot be generalised safely. What can be said honestly is that the conditions known to increase surgical risk are common here: late presentation, emergency rather than elective surgery, anaemia and malnutrition, delays caused by out-of-pocket payment, shortages of blood, oxygen and critical care beds, and high patient-to-staff ratios. The absence of local data is itself a safety problem, and audit of your own unit's outcomes is one of the most valuable projects a junior doctor can undertake.`,
        },
      ],
    },
    {
      title: `Human Factors and the Science of Error`,
      content: `Human factors is the discipline that studies how people interact with each other, with equipment and with their environment, and designs systems that fit human capabilities and limitations. It began in aviation and the military and entered medicine largely through the work of the psychologist James Reason and through the Institute of Medicine report To Err Is Human (1999), which concluded that most medical errors are made by competent people working in poorly designed systems.

Reason's Swiss cheese model pictures the defences of an organisation as a stack of slices of cheese: policies, training, equipment, checks, supervision and the vigilance of staff. Each slice has holes, and the holes move and change. Harm occurs when, briefly, the holes in several slices line up and allow a hazard to pass through all of them. Reason distinguished two kinds of hole:

- active failures, which are the unsafe acts of people at the sharp end (the surgeon who cuts the wrong side, the doctor who writes the wrong dose); their effects are immediate and usually short-lived
- latent conditions, which are built into the system by decisions made far from the bedside (understaffed night rotas, look-alike drug ampoules, no radiopaque swabs, a theatre list that always overruns); they can lie dormant for years until they combine with an active failure

The practical lesson is that removing the individual who made the active failure rarely prevents recurrence, because the latent conditions remain to trap the next person. Durable safety comes from finding and closing latent holes.`,
      subsections: [
        {
          title: `Classifying Errors`,
          content: `Reason and Rasmussen described a classification that helps match the remedy to the error. Errors differ according to whether the plan was right but the execution failed, or the plan itself was wrong.

| Type | Mechanism | Example | Typical remedy |
| --- | --- | --- | --- |
| Slip | Right plan, wrong action, attention failure | Picking up the adrenaline ampoule instead of lidocaine | Separate storage, labelling, read-back |
| Lapse | Right plan, step forgotten, memory failure | Forgetting to restart enoxaparin after surgery | Checklists, prompts in the drug chart |
| Rule-based mistake | Wrong rule applied, or good rule misapplied | Using an adult fluid regimen in a child | Teaching, protocols, decision aids |
| Knowledge-based mistake | Novel problem, faulty reasoning | Misreading an unusual ECG in hyperkalaemia | Supervision, escalation, second opinion |
| Violation | Deliberate deviation from a rule | Skipping the count because the list is late | Culture, leadership, removing the incentive |

Most violations are not malicious; they are routine shortcuts that have become normal because the rule is felt to be impractical and nothing bad has happened yet. Sociologists call this normalisation of deviance. A theatre in which the Time Out is routinely mumbled while the surgeon is already scrubbing is one in which deviance has been normalised.`,
        },
        {
          title: `Cognitive Biases in Surgical Decisions`,
          content: `Diagnostic and decision errors arise largely from fast, intuitive thinking (sometimes called System 1) that usually serves clinicians well but can be led astray. Recognising the common biases is the first step in guarding against them.

- Anchoring: fixing on the first impression ("this is just wound pain") and failing to adjust as new information arrives
- Confirmation bias: seeking information that supports the working diagnosis and discounting what contradicts it
- Premature closure: stopping the search once one explanation is found, so a second problem is missed
- Availability bias: overestimating the likelihood of conditions seen recently or memorably
- Framing: being influenced by how a case is presented at handover ("the anxious patient in bed 12")
- Sunk cost: persisting with a failing plan because much has already been invested in it
- Diagnostic momentum: a label attached early is carried forward by everyone without re-examination

Useful countermeasures include asking "what else could this be?", deliberately looking for the worst diagnosis that must not be missed, re-examining the patient rather than the notes, and taking a "diagnostic time out" when the picture does not fit.`,
        },
        {
          title: `Performance-Shaping Factors`,
          content: `The same doctor is more error-prone at some times than others. Fatigue after a long call impairs vigilance, reaction time and judgement to a degree comparable with alcohol intoxication in some laboratory studies. Hunger, dehydration, stress, interruptions, noise, unfamiliar equipment and working outside one's competence all increase the error rate. A simple self-check used in many hospitals is HALT: am I hungry, angry, late (some versions say lonely) or tired? If so, slow down at the critical steps, double-check calculations and ask a colleague to verify high-risk tasks.

Interruptions deserve special mention. Studies of nurses administering medicines have shown that each interruption increases the likelihood of a procedural or clinical error. When you are calculating a dose, checking blood or writing a discharge prescription, protect that task: finish it before answering the next question, or mark exactly where you stopped.`,
        },
      ],
    },
    {
      title: `The Systems Approach and Safety Culture`,
      content: `Two broad ways of thinking about error coexist in every hospital. The person approach sees errors as arising from carelessness, inattention or moral weakness, and responds with blame, retraining, disciplinary action and exhortations to be more careful. The systems approach accepts that humans are fallible and that errors are to be expected even among the best, and responds by building defences, redesigning tasks and learning from incidents. The person approach feels satisfying because it identifies a culprit, but it drives reporting underground, so the organisation stops learning. The systems approach does not abolish accountability; it places it where it belongs.

Organisations that operate in hazardous conditions yet have few accidents, such as air traffic control, nuclear power and aircraft carriers, have been studied as high-reliability organisations. They share five characteristics: preoccupation with failure (treating near misses as warnings), reluctance to simplify explanations, sensitivity to frontline operations, commitment to resilience (the ability to recover when things go wrong) and deference to expertise rather than rank when a problem arises. Each has a ward equivalent: taking a near-miss prescribing error seriously, not accepting "the patient is just old" as an explanation for confusion, listening to the nurse who says the patient "does not look right", and allowing the most knowledgeable person present to lead a crisis regardless of seniority.`,
      subsections: [
        {
          title: `Just Culture: Fair Accountability`,
          content: `A just culture is one in which staff are not punished for honest errors that arise from system weaknesses, but in which reckless behaviour is not tolerated. David Marx described three categories of behaviour and the appropriate response to each.

| Behaviour | Description | Appropriate response |
| --- | --- | --- |
| Human error | Inadvertent slip, lapse or mistake | Console the individual; fix the system |
| At-risk behaviour | A choice whose risk is not recognised or is believed justified | Coach; remove incentives for the shortcut |
| Reckless behaviour | Conscious disregard of a substantial, unjustifiable risk | Remedial or disciplinary action |

A further test is substitution: would another competent person with the same training, in the same circumstances, plausibly have done the same thing? If so, the problem is in the system. Working while impaired by alcohol, falsifying records and deliberately ignoring a safety alarm are examples of reckless behaviour that a just culture does not excuse.`,
        },
        {
          title: `Hierarchy and Speaking Up`,
          content: `Steep hierarchy is one of the most consistently identified contributors to surgical harm. Junior doctors and nurses often notice the error first but stay silent because they fear embarrassment, are unsure of themselves or assume the senior must know best. In many Nigerian hospitals, respect for seniority is a strong cultural value, and challenging a consultant can feel impossible. Yet patients have been harmed because a house officer noticed the wrong side was prepped, or the wrong blood was hanging, and said nothing.

Graded assertiveness gives you a structured way to escalate a concern politely but firmly. The PACE model rises in four steps:

1. Probe: "Sir, can I check which side we are operating on today?"
2. Alert: "I am concerned; the consent and the X-ray both say left."
3. Challenge: "I am not comfortable continuing; please can we stop and check the notes?"
4. Emergency: "Stop. This is the wrong side."

A similar tool, CUS, uses three phrases that many teams agree in advance will halt activity: "I am Concerned", "I am Uncomfortable", "This is a Safety issue". The two-challenge rule states that if a concern has been raised twice and not acknowledged, the person raising it should escalate to another senior. Good leaders make speaking up easy by inviting it explicitly at the start of a list: "If anyone sees anything that worries them today, please tell me immediately."`,
        },
      ],
    },
    {
      title: `The WHO Surgical Safety Checklist`,
      content: `The WHO Surgical Safety Checklist was launched in 2008 as part of the Safe Surgery Saves Lives campaign. It is a single page of items, read aloud by a checklist coordinator (usually the circulating nurse), at three points in the patient's journey through theatre. Its purpose is not only to verify facts but to make the team talk to one another at the moments when talking prevents harm.

The landmark evaluation by Haynes and colleagues (New England Journal of Medicine, 2009) studied eight hospitals in eight cities spanning high-, middle- and low-income settings, including one in Tanzania. After the checklist was introduced, the rate of death fell from 1.5% to 0.8% and the rate of inpatient complications from 11.0% to 7.0%; these are the source of the widely quoted 47% and 36% relative reductions. The Dutch SURPASS study (de Vries and colleagues, NEJM 2010), which used a broader checklist covering the whole surgical pathway, also showed fewer complications and deaths. However, a large population study in Ontario (Urbach and colleagues, NEJM 2014) found no significant fall in mortality after the checklist was made mandatory. The lesson drawn by most experts is that the checklist works when it is genuinely used as a team conversation with leadership support, and fails when it is reduced to ticking boxes.

| Phase | When | Key items |
| --- | --- | --- |
| Sign In | Before induction of anaesthesia | Identity, site, procedure and consent confirmed with the patient; site marked; anaesthesia machine and drug check complete; pulse oximeter on and working; known allergy; difficult airway or aspiration risk; risk of blood loss over 500 mL (7 mL/kg in children) with access and fluids planned |
| Time Out | Before skin incision | All team members introduce themselves by name and role; surgeon, anaesthetist and nurse confirm patient, site and procedure; anticipated critical events reviewed by each discipline; antibiotic prophylaxis given within the last 60 minutes; essential imaging displayed |
| Sign Out | Before the patient leaves theatre | Name of procedure recorded; instrument, swab and needle counts correct; specimen labelled, including patient name; equipment problems noted; key concerns for recovery and management handed over |`,
      subsections: [
        {
          title: `Sign In in Practice`,
          content: `Sign In happens with the patient awake whenever possible, because the patient is the most reliable source for name, procedure and side. Ask open questions ("Tell me your name and what you are having done today") rather than closed ones ("You are Mr Okafor having the left hernia, yes?"), since anxious or deferential patients often agree with whatever is suggested. Compare the answer with the wristband, the consent form, the notes and the site mark. For a patient who cannot communicate, use the wristband against the notes and confirm with a relative or the ward nurse who knows the patient.

The anaesthetic items matter to the house officer as well. A pulse oximeter is the single piece of monitoring that the WHO regards as essential for every anaesthetic; the Lifebox initiative was created to put affordable oximeters into theatres that lacked them. The blood loss question forces the team to confirm that blood has been grouped and cross-matched, that adequate intravenous access is in place and that fluids are available before an operation expected to bleed begins.`,
        },
        {
          title: `Time Out in Practice`,
          content: `The Time Out is the last opportunity to prevent a wrong-site, wrong-patient or wrong-procedure operation, and the moment when the team shares its mental model of the case. Everyone stops what they are doing. Introductions by name and role are not a courtesy; studies of team communication show that people who have been named and invited to speak are more likely to raise a concern later. The surgeon states the critical or unexpected steps, the expected duration and the anticipated blood loss; the anaesthetist states patient-specific concerns; the nursing team confirms sterility indicators and any equipment issues.

On antibiotic timing, guidelines differ slightly. The checklist asks whether prophylaxis was given within 60 minutes before incision, which most units follow for drugs such as cefazolin; the WHO global guidelines on surgical site infection (2016, updated 2018) recommend administration within 120 minutes before incision, allowing for the half-life of the antibiotic. Both agree that prophylaxis given after the incision, or many hours before, is less effective. For long operations or major blood loss, a repeat dose may be needed according to the local protocol.`,
        },
        {
          title: `Sign Out and Handover to Recovery`,
          content: `Sign Out occurs before any member of the team leaves the theatre, not after the surgeon has gone. The procedure performed is stated aloud and recorded, because it sometimes differs from the one planned. The counts are confirmed. Every specimen is labelled with the patient's name, hospital number, the site and the nature of the specimen in front of the patient's notes; unlabelled and mislabelled specimens are a recognised cause of wrong diagnoses and lost histology. Equipment faults are noted so that they are repaired rather than rediscovered on the next list. Finally, the surgeon and anaesthetist summarise the key concerns for recovery: analgesia, antibiotics, thromboprophylaxis, drains, fluid plan and the observations or results that should prompt a call. As house officer, write these instructions clearly in the operation note so the ward team can follow them.`,
        },
        {
          title: `Making the Checklist Work Locally`,
          content: `The WHO explicitly encourages local adaptation. Units have added items such as confirmation that the patient has paid for or obtained consumables, availability of a functioning suction, confirmation of a recent haemoglobin, pregnancy status for women of reproductive age, venous thromboembolism prophylaxis, the plan for the tourniquet and the presence of an implant. What must not happen is the removal of core items or the conversion of the checklist into paperwork completed afterwards. Common implementation failures include performing the Time Out while the surgeon is still scrubbing, missing team members, reading the checklist without pausing for answers, and the senior surgeon treating it as an insult. A house officer can strengthen it simply by stopping, listening and answering out loud.`,
        },
      ],
    },
    {
      title: `Wrong-Site, Wrong-Patient and Wrong-Procedure Surgery`,
      content: `Wrong-site surgery is rare per operation but devastating when it occurs, and analyses of reported cases show recurring contributing factors: no site mark or an ambiguous one, consent forms with abbreviations ("Lt", "Rt") or no side recorded, schedule changes and patient swaps, multiple procedures by multiple surgeons on one patient, unusual time pressure, imaging displayed reversed or for the wrong patient, emergency cases and communication failures in the Time Out. Surgery on digits, the spine, the eye, teeth and paired organs is over-represented.

In 2004 the Joint Commission in the United States introduced the Universal Protocol for preventing wrong-site, wrong-procedure and wrong-person surgery. It has three components, and they are consistent with the WHO checklist:

1. A pre-procedure verification process, in which the correct patient, procedure and site are confirmed against the consent, the notes, imaging and the patient at each transfer of care.
2. Marking of the procedure site by the person performing the procedure (or a delegated member of the team who will be present), with the patient involved, before the patient enters the operating room.
3. A Time Out immediately before the procedure starts, with active participation of all members.`,
      subsections: [
        {
          title: `Patient Identification`,
          content: `Correct identification is the foundation of every other safety step. Use at least two identifiers, typically full name and hospital number or date of birth, and never use the bed number or diagnosis as an identifier. Patients move between beds, and two patients on the same ward may share a surname, a first name or both; in Nigeria, common names such as Chukwuemeka, Ngozi, Mohammed or Adebayo increase the chance of this. Check the identity band against the request form or prescription at every blood sample, transfusion, drug administration and transfer.

Particular risks arise with unconscious or confused patients, those who do not speak the language of the doctor, neonates, unidentified trauma victims and patients registered under a relative's name. Use a structured temporary identity (for example "Unknown Male" with a unique emergency number) for unidentified patients and keep it until positive identification is confirmed. Never label blood sample tubes in advance or away from the patient; pre-labelled tubes are a leading cause of "wrong blood in tube" events, which can lead to fatal ABO-incompatible transfusion.`,
        },
        {
          title: `Site Marking: Rules and Special Situations`,
          content: `The mark should be made with a skin marker that survives skin preparation, at or adjacent to the incision site, so that it is visible after draping. Use an arrow or the operating surgeon's initials as agreed in your hospital; avoid an "X", which can be read either as "here" or "not here", and never mark the side that is not to be operated on. Mark before premedication, with the patient awake and involved, and confirm against the consent form and imaging.

| Situation | Safe practice |
| --- | --- |
| Laterality (limb, breast, kidney, hernia) | Mark the correct side; record the side in full words on the consent form |
| Digits | Mark the specific finger or toe; name it in words ("left ring finger"), not by number |
| Spine | Mark the level and side; confirm the level with intraoperative imaging |
| Multiple skin lesions | Photograph and measure; mark each lesion to be excised; refer to the photograph at Time Out |
| Midline or single organs | Marking may not be needed, but the procedure and any approach must still be verified |
| Patient refuses marking | Record the refusal; use an alternative verification such as a body diagram |
| Emergency surgery | Marking is still expected unless delay would harm the patient; verify at Time Out |

In plastic and reconstructive surgery, wrong-site risk extends beyond laterality: the wrong skin lesion excised, the wrong donor site used, the wrong tendon repaired or the wrong flap planned. Clinical photographs taken at the outpatient visit, labelled diagrams and careful measurement from anatomical landmarks are therefore part of site verification in this specialty.`,
        },
        {
          title: `Stop Before You Block`,
          content: `Wrong-side regional anaesthetic blocks, such as a femoral or brachial plexus block on the wrong limb, are a recognised never event in some frameworks. The Stop Before You Block campaign, developed by the Royal College of Anaesthetists and the Safe Anaesthesia Liaison Group, requires the anaesthetist and assistant to perform a brief check of the site mark immediately before inserting the block needle, even if the Sign In has already happened. The interval between Sign In and the block, during which the patient may be turned or sedated, is exactly when orientation errors occur. The same principle applies when you infiltrate local anaesthetic for a minor procedure on the ward or in the clinic: look at the mark and confirm the side immediately before the needle goes in.`,
        },
      ],
    },
    {
      title: `Retained Items and Other Intraoperative Hazards`,
      content: `A retained surgical item is any swab, instrument, needle, guidewire, drain fragment or other object unintentionally left in a patient at the end of a procedure. Swabs are the commonest retained items. They can present with abscess, fistula, bowel obstruction, a mass mimicking a tumour (a gossypiboma) or no symptoms at all, and the diagnosis is sometimes made years later. In a case-control study, Gawande and colleagues (New England Journal of Medicine, 2003) identified emergency surgery, an unplanned change in the operation and higher body mass index as significant risk factors; in many retained-item cases the count had been documented as correct.

Prevention rests on several overlapping layers:

- standardised counting of swabs, sharps and instruments by two people (usually the scrub and circulating nurses), aloud, before the procedure starts, before closure of a cavity, before skin closure and whenever staff change
- use of radiopaque swabs only within body cavities, and never cutting swabs or using small loose gauze inside a cavity
- a systematic wound exploration by the surgeon before closure
- documentation of any item deliberately left (for example packs in damage-control surgery), with a plan for removal recorded in the notes and handed over
- a policy for a discrepant count: stop closure, search the field, floor and bins, and obtain an intraoperative radiograph if the item is not found`,
      subsections: [
        {
          title: `Responding to a Count Discrepancy`,
          content: `When the nurse reports that the count is incorrect, the entire team must respond. Closure stops. The surgeon re-explores the wound systematically; the scrub nurse rechecks the sterile field and instruments; the circulating nurse searches the floor, bins, drapes and linen. If the item is still missing, an intraoperative radiograph is taken before the patient leaves theatre, provided the patient's condition allows. Everything is documented, including the outcome of the search and the radiograph, and an incident report is completed. If a patient has to leave theatre with an unresolved count, because of instability, the patient and family must be told and a plan made. Never pressure the nurse to "make the count right"; the count is a safety barrier, not an obstacle.`,
        },
        {
          title: `Diathermy, Fire and Positioning Injuries`,
          content: `Several other intraoperative injuries are preventable with simple routines that junior doctors often help with.

| Hazard | Mechanism | Prevention |
| --- | --- | --- |
| Diathermy burn at the return electrode | Poor plate contact, plate over bony prominence or scar | Plate on clean, dry, hair-free, well-perfused muscle mass close to the site |
| Alternate-site burn | Current through ECG electrodes or metal contact | Patient not touching metal; consider bipolar diathermy |
| Surgical fire | Alcohol prep pooling under drapes, oxygen-rich field, heat source | Allow alcohol prep to dry; avoid pooling; minimise oxygen near the head and neck field |
| Pressure injury | Prolonged immobility on hard surfaces | Padding of heels, sacrum and occiput; reposition during long cases |
| Nerve injury | Stretch or compression (ulnar, common peroneal, brachial plexus) | Arm abduction under 90 degrees; padding at the elbow and fibular head |
| Tourniquet injury | Excess pressure or duration, wrong cuff size | Record inflation time; agreed pressure; announce elapsed time |
| Hypothermia | Exposure, cold fluids, long surgery | Warm theatre, warmed fluids, covered patient, temperature monitoring |

Perioperative hypothermia is particularly relevant in children, the elderly and patients with large burns or long reconstructive operations, and it increases wound infection, bleeding and cardiac events.`,
        },
      ],
    },
    {
      title: `Medication Safety for the Surgical House Officer`,
      content: `Medicines are the commonest cause of preventable harm in hospital, and junior doctors write most hospital prescriptions. The WHO made medication safety its third Global Patient Safety Challenge, Medication Without Harm, in 2017, and errors can occur at every stage: prescribing, transcribing, dispensing, administration and monitoring. Prescribing errors by junior doctors typically involve omissions (forgetting regular medicines on admission), wrong doses, failure to adjust for renal function or weight, failure to check allergy status, illegible writing, ambiguous abbreviations and failure to stop medicines that are no longer needed.

A safe prescription is legible, written with the generic name, dated, signed with a printed name, and states the dose with units, route, frequency, indication and, for antibiotics, the planned duration or review date. Write "units" and "micrograms" in full; "U" can be misread as a zero, and "µg" as "mg", giving tenfold or thousandfold overdoses. Never use a trailing zero ("5.0 mg" can be read as 50 mg) and always use a leading zero ("0.5 mg", not ".5 mg"). Check allergies yourself, and record the nature of the reaction, because "penicillin allergy" may mean anything from a rash in childhood to anaphylaxis.`,
      subsections: [
        {
          title: `High-Alert Medicines`,
          content: `Some medicines carry a heightened risk of causing significant harm when used in error. Treat these with particular care, and when in doubt ask a pharmacist or a senior to check your calculation.

| Medicine | Typical error | Safe practice |
| --- | --- | --- |
| Insulin | "U" misread; doses omitted during fasting; sliding scales without glucose monitoring | Write "units"; use an agreed variable-rate protocol; regular glucose checks |
| Potassium chloride | Concentrated solution given as a bolus; fatal arrhythmia | Use premixed bags; never give undiluted; infusion rate limits per local policy |
| Opioids | Confusion between formulations; overdose in renal failure or the elderly | Prescribe by drug and dose; sedation and respiratory rate monitoring; naloxone available |
| Anticoagulants | Duplication (heparin plus enoxaparin); omitted renal adjustment; continued before surgery | Check renal function, weight and procedure timing; one anticoagulant at a time |
| Local anaesthetics | Cumulative toxicity across sites; inadvertent intravascular injection | Calculate maximum dose per kilogram; aspirate; know the treatment of toxicity |
| Aminoglycosides | Toxicity from dosing by wrong weight or without levels | Dose by local nomogram; monitor renal function and levels |
| Methotrexate | Daily instead of weekly dosing | Specify the day of the week; avoid on surgical charts unless essential |

For potassium, many guidelines advise that infusion through a peripheral line should generally not exceed 10 mmol per hour without cardiac monitoring, usually at a concentration no greater than 40 mmol per litre, and that faster rates or stronger solutions need a central line and ECG monitoring in a high-dependency setting; follow your hospital's policy, as limits vary. Potassium is never given as an intravenous bolus.`,
        },
        {
          title: `Venous Thromboembolism Prophylaxis`,
          content: `Hospital-acquired venous thromboembolism (VTE) is one of the commonest preventable causes of death after surgery, and thromboprophylaxis is a daily house officer responsibility. Every surgical patient should have a documented VTE and bleeding risk assessment on admission and again when the clinical situation changes, using a recognised tool such as the Caprini score or the NICE (NG89) risk assessment. Risk rises with major or prolonged surgery, pelvic and lower-limb orthopaedic surgery, cancer, immobility, obesity, previous VTE, pregnancy and the puerperium, oestrogen-containing medicines, sepsis and age over 60.

| Element | Typical practice | Safety point |
| --- | --- | --- |
| Mechanical | Early mobilisation; graduated stockings or intermittent pneumatic compression when available | Stockings are contraindicated in peripheral arterial disease and fragile skin |
| Pharmacological | Enoxaparin 40 mg subcutaneously once daily for most adults at moderate or high risk | Reduce (commonly to 20 mg daily) when creatinine clearance is below 30 mL/min; adjust in extremes of weight per local policy |
| Timing | Usually started 6–12 hours after surgery once haemostasis is secure | Coordinate with neuraxial anaesthesia; catheter insertion and removal must be timed away from doses |
| Duration | Until mobility is restored; extended courses (often 28 days) after major abdominal or pelvic cancer surgery and hip or knee replacement | Write the planned stop date on the chart |
| Contraindications | Active bleeding, recent intracranial haemorrhage, severe thrombocytopenia, uncorrected coagulopathy | Record the reason when prophylaxis is withheld and review it daily |

Common errors are omission (the patient was never assessed), duplication (therapeutic heparin started while prophylactic enoxaparin continues), failure to adjust for renal function and failure to restart prophylaxis after it was held for surgery. Dosing schedules and timings vary between guidelines, so follow your hospital's protocol and ask when in doubt.`,
        },
        {
          title: `Local Anaesthetic Systemic Toxicity`,
          content: `House officers frequently infiltrate local anaesthetic for wound repair, minor excisions, chest drains and nerve blocks, so local anaesthetic systemic toxicity (LAST) is a hazard you must be able to prevent and recognise. Maximum dose recommendations vary between sources and should be reduced in the elderly, in hepatic impairment and in highly vascular areas. Commonly quoted ceilings are lidocaine 3 mg/kg without adrenaline (some sources allow up to 4.5 mg/kg) and 7 mg/kg with adrenaline, and bupivacaine 2 mg/kg, with or without adrenaline. Remember that 1% lidocaine contains 10 mg per mL, so a 70 kg adult reaches 210 mg, or 21 mL of 1% plain lidocaine, at 3 mg/kg.

Early features include circumoral numbness, a metallic taste, tinnitus, light-headedness and agitation; these may progress to seizures, arrhythmias and cardiovascular collapse, which can occur without warning, especially with bupivacaine. Management, per the Association of Anaesthetists guideline, is to stop injecting, call for help, maintain the airway and give 100% oxygen, control seizures with a benzodiazepine (or small incremental doses of propofol or thiopental), start cardiopulmonary resuscitation if needed and give intravenous 20% lipid emulsion. The guideline dose for an adult is an initial bolus of 1.5 mL/kg over one minute, followed by an infusion of 15 mL/kg/h; up to two further boluses may be given at five-minute intervals and the infusion rate doubled if the circulation does not recover, with a maximum cumulative dose of 12 mL/kg. Resuscitation may need to continue for an hour or more, because recovery after LAST can be slow. Know where lipid emulsion is kept in your theatre and in any room where you infiltrate large volumes.`,
        },
        {
          title: `Safe Blood Transfusion`,
          content: `Transfusion of the wrong blood component remains a cause of avoidable death worldwide, and the commonest root cause is a failure of identification at the point of sampling or at the bedside. Safe practice follows the vein-to-vein chain:

1. Take the group and crossmatch sample from one patient at a time, and label the tube at the bedside immediately after drawing it, using the identity band.
2. Prescribe the component, the volume or number of units, the rate and any special requirements.
3. Collect the unit and check it against the compatibility label and the patient's details.
4. At the bedside, two trained staff (or one with an electronic system) check the patient's identity verbally and on the band against the compatibility label, the unit number, the blood group, the expiry date and the integrity of the bag.
5. Record baseline observations, observe closely in the first 15 minutes and repeat observations during and after the transfusion.

If a patient develops fever, rigors, hypotension, back pain, breathlessness or urticaria during transfusion, stop the transfusion immediately, keep the line open with saline, check the identity and the unit again, call a senior and follow the hospital's transfusion reaction protocol. Suspected acute haemolytic reaction is an emergency.`,
        },
      ],
    },
    {
      title: `Preventing Healthcare-Associated Infection`,
      content: `Healthcare-associated infections are among the most frequent adverse events in hospital, and surgical site infection (SSI) is the commonest healthcare-associated infection in many low- and middle-income countries according to WHO reviews. SSI prolongs admission, increases cost to patients who often pay out of pocket, threatens flaps, grafts and implants, and can kill. Much of it is preventable through hand hygiene, asepsis and a bundle of perioperative measures.

Hand hygiene is the cornerstone. The WHO Five Moments for Hand Hygiene identify when hands must be cleaned: before touching a patient, before a clean or aseptic procedure, after body fluid exposure risk, after touching a patient and after touching the patient's surroundings. Alcohol-based hand rub is preferred when hands are not visibly soiled, because it is faster, more effective against most organisms and kinder to skin; soap and water are needed when hands are visibly dirty and after contact with spore-forming organisms such as Clostridioides difficile. Hospitals that lack running water or hand rub can produce their own alcohol-based rub using the WHO local production formulation, which several African hospitals have done successfully.`,
      subsections: [
        {
          title: `Perioperative Measures Against SSI`,
          content: `The WHO global guidelines for the prevention of surgical site infection (2016, updated 2018) and the NICE guideline on surgical site infections set out evidence-based measures. Key recommendations relevant to the house officer include:

| Phase | Measure |
| --- | --- |
| Before surgery | Patient bathes or showers (plain or antimicrobial soap); do not remove hair routinely; if necessary, use clippers, never a razor |
| Before surgery | Screen for and treat remote infection where time allows; optimise glucose control; encourage stopping smoking |
| At induction | Give antibiotic prophylaxis when indicated, timed before incision; do not continue it after the operation solely to prevent SSI |
| In theatre | Alcohol-based chlorhexidine skin preparation where not contraindicated; surgical hand preparation; maintain normothermia |
| In theatre | Maintain adequate perfusion and oxygenation; change gloves when contaminated; use sterile instruments with verified processing |
| After surgery | Cover the wound with an appropriate dressing; aseptic technique for dressing changes; do not touch the wound unnecessarily |

For adults, cefazolin 2 g intravenously is a standard prophylactic dose for clean and clean-contaminated surgery in many guidelines, increasing to 3 g in patients weighing 120 kg or more; the choice of agent should follow local antibiotic policy and susceptibility patterns. Prolonging "prophylaxis" for days after clean surgery is common in Nigerian practice but does not reduce SSI and contributes to antimicrobial resistance and Clostridioides difficile infection.`,
        },
        {
          title: `Protecting Staff: Sharps and Exposure`,
          content: `Patient safety and staff safety are inseparable; a frightened, injured or infected doctor cannot care well for patients. Sharps injuries are common among junior doctors, particularly during suturing, venepuncture and cannulation at night. Never resheath needles by hand, dispose of sharps immediately into a puncture-resistant container at the point of use, and do not pass sharps hand to hand in theatre; use a neutral zone or kidney dish.

After a needlestick or splash: encourage the wound to bleed gently, wash with soap and running water (do not scrub or suck), irrigate mucous membranes with water, report immediately and attend the designated clinic. HIV post-exposure prophylaxis should start as soon as possible, ideally within hours and not beyond 72 hours, according to the national guideline. Hepatitis B vaccination status should be known before you start work; if you are not immune, get vaccinated.`,
        },
      ],
    },
    {
      title: `Recognising and Rescuing the Deteriorating Patient`,
      content: `Most patients who suffer cardiac arrest on a surgical ward show warning signs in the preceding hours: a rising respiratory rate, falling blood pressure, tachycardia, falling oxygen saturation, reduced urine output, new confusion or increasing pain. These signs are often recorded but not acted on. The respiratory rate is the single most sensitive early indicator of deterioration and the one most often not measured or estimated rather than counted.

Track-and-trigger systems aggregate observations into a score that prompts a defined response. The National Early Warning Score 2 (NEWS2), published by the Royal College of Physicians of London in 2017, scores respiratory rate, oxygen saturation, use of supplemental oxygen, systolic blood pressure, pulse rate, level of consciousness (including new confusion) and temperature. The thresholds are worth knowing exactly:

| NEWS2 score | Clinical risk | Minimum monitoring | Response |
| --- | --- | --- | --- |
| 0 | Low | At least 12-hourly | Continue routine care |
| 1–4 | Low | At least 4–6 hourly | Registered nurse decides whether to increase frequency or escalate |
| 3 in any single parameter | Low–medium | At least hourly | Urgent ward-based review by a clinician |
| 5–6 | Medium | At least hourly | Urgent review by a clinician competent in acute illness |
| 7 or more | High | Continuous | Emergency assessment by a team with critical care skills |

NEWS2 is validated for adults over 16 years; it is not used in children or, without adjustment, in pregnancy. Patients with chronic hypoxaemic lung disease are scored on a separate oxygen saturation scale (target 88–92%) when a clinician has documented that target. Even where a formal score is not used, the principle holds: agree triggers in advance, chart observations so trends are visible, and respond to the trigger rather than to reassurance.`,
      subsections: [
        {
          title: `The Assessment When Called`,
          content: `When a nurse calls about a surgical patient, go and see the patient. Assess using the ABCDE approach, treating problems as you find them:

- Airway: is it patent; is there stridor, gurgling or a reduced level of consciousness?
- Breathing: count the respiratory rate, check saturation, look for work of breathing and listen to the chest
- Circulation: pulse, blood pressure, capillary refill, peripheral temperature, urine output, drains and wound for bleeding
- Disability: level of consciousness, pupils, blood glucose, pain, recent sedatives or opioids
- Exposure: abdomen, wound, calves, pressure areas, cannula sites, temperature

Then think about the surgical causes that kill: bleeding, anastomotic leak or visceral perforation, sepsis from any source, pulmonary embolism, myocardial infarction, aspiration, opioid toxicity and fluid overload. Start oxygen, intravenous access and appropriate fluids, send blood tests including lactate and a blood culture if sepsis is suspected, and give antibiotics without delay when sepsis is likely. Then escalate.`,
        },
        {
          title: `Escalation With SBAR`,
          content: `Calling a senior is a safety skill, not an admission of weakness, and the most dangerous house officer is the one who never calls. SBAR (Situation, Background, Assessment, Recommendation) structures the call so that the essential information is transmitted in under a minute.

| Element | Content | Example |
| --- | --- | --- |
| Situation | Who you are, who the patient is, what the problem is | "I am the surgical house officer calling about Mrs A in Ward 6; she is hypotensive and tachycardic." |
| Background | Relevant history and operation | "She is day two after a laparotomy for typhoid ileal perforation." |
| Assessment | Observations, findings and your impression | "Pulse 128, BP 84/50, RR 30, SpO2 92% on air, rigid abdomen; I think she has a leak and septic shock." |
| Recommendation | What you need and by when | "I have started oxygen, fluids and antibiotics; I need you to review her within 15 minutes and consider theatre." |

End by reading back any instructions and agreeing when you will call again. If the senior does not respond or the response seems unsafe, escalate further. Document the time of the call, what was said and what was agreed.`,
        },
      ],
    },
    {
      title: `Communication, Handover and Documentation`,
      content: `Communication failure is among the commonest root causes found in serious incident investigations. Surgical patients are handed over many times: from clinic to ward, from ward to theatre, from theatre to recovery, from recovery to ward, from day team to night team and from one unit to another. Each transition is an opportunity for information to be lost.

Structured handover improves safety. The I-PASS study (Starmer and colleagues, New England Journal of Medicine, 2014), a multicentre study in paediatric residency programmes, found that introducing a structured handover bundle (Illness severity, Patient summary, Action list, Situation awareness and contingency planning, Synthesis by receiver) was associated with a 23% reduction in medical errors and a 30% reduction in preventable adverse events, without lengthening handover. Whatever tool your unit uses, a good handover is face to face where possible, protected from interruption, includes the sickest patients first, specifies outstanding tasks with deadlines and gives explicit if-then contingency plans ("if her urine output falls below 0.5 mL/kg/h for two hours, give a fluid challenge and call the registrar").`,
      subsections: [
        {
          title: `Closed-Loop Communication and Verbal Orders`,
          content: `In theatre and in emergencies, instructions are often given verbally. Closed-loop communication means the receiver repeats the instruction back and the sender confirms it: "Give adrenaline 1 mg IV." "Giving adrenaline 1 mg IV." "Correct." Direct instructions to a named person ("Nurse Ada, please bring the cross-matched blood") rather than to the room at large, where everyone assumes someone else will act. Telephone orders should be avoided except in emergencies; when unavoidable, write them down, read them back and have them countersigned promptly.`,
        },
        {
          title: `Documentation as a Safety Tool`,
          content: `The notes are a communication to the next clinician, who may see the patient at night with no other source of information. Each entry should be dated, timed, signed with a printed name and designation, and should record findings, the interpretation and the plan, including who was informed. The operation note should state the indication, findings, procedure, any complications, estimated blood loss, implants, closure and specific postoperative instructions. Results must be reviewed, signed and acted on; a result seen but not acted on is a common source of harm and of litigation. Never alter a previous entry; if a correction is needed, strike through with a single line, sign and date it, and add the correct information.`,
        },
        {
          title: `Consent as Part of Safety`,
          content: `Informed consent protects patients from unwanted interventions and is also a verification step. The consent form should state the procedure in plain words without abbreviations, the side and site written in full, the material risks that a reasonable patient in that position would want to know (the standard set in the United Kingdom by Montgomery v Lanarkshire Health Board, 2015, and increasingly reflected in professional guidance elsewhere), the alternatives including no treatment, and any additional procedures that may become necessary. The Medical and Dental Council of Nigeria code of ethics requires consent before examination and treatment. A house officer should not obtain consent for a procedure they do not understand well enough to explain, and should involve an interpreter rather than a relative when the patient does not share a language with the doctor, especially for sensitive issues.`,
        },
      ],
    },
    {
      title: `Reporting, Learning and Open Disclosure`,
      content: `A system cannot fix what it does not know about. Incident reporting systems collect information about errors, near misses and harm so that patterns can be identified and remedies designed. Reporting is most useful when it is easy, non-punitive, confidential, timely, analysed by people with expertise and followed by visible feedback. The most frequent reason staff give for not reporting is that nothing happens afterwards; the second is fear of blame.

Report near misses as well as harmful incidents. A near miss involving a look-alike ampoule or a mislabelled sample reveals a latent hazard while there is still time to remove it. In the absence of a formal reporting system, raise the incident with your consultant, at the morbidity and mortality meeting or with the hospital's quality or clinical governance unit, and keep a factual personal record.`,
      subsections: [
        {
          title: `Root Cause Analysis and M&M Meetings`,
          content: `Root cause analysis (RCA) is a structured investigation of a serious incident that asks what happened, why it happened and what can be done to prevent recurrence. Tools include a timeline of events, the "five whys" (repeatedly asking why until a system cause is found), fishbone diagrams grouping causes into categories such as patient, task, individual, team, environment and organisation, and the London Protocol, which provides a framework for systems analysis of clinical incidents. Good RCAs produce specific, strong actions: forcing functions and design changes (removing concentrated potassium from ward stock, introducing radiopaque swabs) are stronger than training or new policies, which are weaker because they depend on memory.

The morbidity and mortality (M&M) meeting is the surgical tradition of reviewing complications and deaths. It works when presentations are factual, focus on decisions and systems rather than on humiliating individuals, and end with clear actions and a named person responsible for each. House officers often prepare the case summaries; do so accurately, with a timeline, and include the system factors you observed.`,
        },
        {
          title: `Telling Patients When Things Go Wrong`,
          content: `When a patient is harmed by care, they and their family are entitled to an honest explanation. In the United Kingdom this is a statutory duty of candour; elsewhere it is a professional and ethical obligation. Open disclosure includes an acknowledgement that something went wrong, a sincere apology (which is not an admission of legal liability), an explanation of what is known so far, what will be done to put things right or mitigate harm, and how the event will be investigated and the findings shared.

Disclosure should usually be led by a senior clinician, in private, with the patient's chosen support present and with time for questions; the house officer may be present and should never give a contradictory or speculative account. Concealment destroys trust, increases anger and litigation, and prevents learning.

Staff involved in serious incidents often suffer significant distress, guilt, sleeplessness and loss of confidence. This has been called the second victim phenomenon. If you are involved, talk to a trusted senior, use available support, and remember that learning from the event, rather than hiding it, is the professional response. If a colleague is involved, offer support rather than gossip.`,
        },
      ],
    },
    {
      title: `Special Groups: Children, Older Adults and Pregnancy`,
      content: `Patients at the extremes of age and pregnant women are physiologically different, are often less able to communicate distress and are more vulnerable to the same error. Safety practices must be adjusted accordingly.

| Group | Particular hazards | Key safety practices |
| --- | --- | --- |
| Children | Weight-based dosing errors, including tenfold errors; hyponatraemia from hypotonic fluids; hypothermia; rapid decompensation; identification of neonates | Weigh every child and record weight in kilograms; double-check calculations; use isotonic maintenance fluids; consent from a parent or guardian with assent from the child |
| Older adults | Frailty, delirium, falls, pressure injuries, polypharmacy, renal impairment, atypical presentation of sepsis or perforation | Medicines reconciliation; renal dose adjustment; delirium screening; early mobilisation; pressure area care; capacity assessment |
| Pregnancy | Teratogenic drugs, aortocaval compression, aspiration risk, venous thromboembolism, missed diagnosis, two patients at risk | Pregnancy test in women of reproductive age before surgery or imaging; left lateral tilt after 20 weeks; obstetric input; avoid contraindicated drugs |`,
      subsections: [
        {
          title: `Children`,
          content: `Medication errors are more frequent and more harmful in children because nearly all doses are calculated from weight, preparations designed for adults must be diluted, and small children have little physiological reserve. The tenfold error, in which a decimal point is misplaced, is the classic paediatric prescribing catastrophe. Always prescribe in milligrams per dose with the calculation shown (for example "paracetamol 15 mg/kg = 180 mg"), check against the maximum adult dose, which a child's dose should never exceed, and have a second person verify high-risk calculations.

Children's vital signs vary with age, so adult early warning thresholds do not apply; use a paediatric early warning tool with age-specific ranges. Hypotonic maintenance fluids such as 0.18% saline with 4% dextrose have caused fatal hyponatraemic encephalopathy in children after surgery; current guidelines, including NICE NG29, recommend isotonic fluids for most children needing maintenance therapy. In the Nigerian setting, also consider sickle cell disease, malaria and malnutrition when planning anaesthesia and fluids.`,
        },
        {
          title: `Older Adults`,
          content: `Older surgical patients are at high risk of harm that is easy to overlook because it develops gradually. Postoperative delirium is common after emergency and major surgery, is associated with increased mortality, longer stays and long-term cognitive decline, and is often missed when the patient is quietly confused rather than agitated. Screen for it at every review, identify and treat precipitants (pain, infection, urinary retention, constipation, dehydration, hypoxia, drugs such as opioids, benzodiazepines and anticholinergics) and avoid sedatives where possible.

Falls, pressure ulcers and hospital-acquired pneumonia are largely preventable with mobilisation, nutrition, regular repositioning, chest physiotherapy and careful review of medicines. Renal function declines with age even when the creatinine appears normal, because muscle mass is reduced; estimate creatinine clearance before prescribing renally excreted drugs.`,
        },
        {
          title: `Pregnancy`,
          content: `Any woman of reproductive age may be pregnant, and the consequences of not knowing include fetal exposure to radiation or teratogenic drugs and the misinterpretation of abdominal pain. A pregnancy test should be part of the preoperative work-up unless the woman is clearly not at risk, and the result should be confirmed at Sign In where the local checklist includes it. In the pregnant patient, maternal resuscitation is the best fetal resuscitation: maintain oxygenation and perfusion, use left lateral tilt or manual uterine displacement after about 20 weeks to relieve aortocaval compression, and involve obstetric and anaesthetic colleagues early. Pregnancy increases the risk of venous thromboembolism and aspiration, and thromboprophylaxis should follow obstetric guidance.`,
        },
      ],
    },
    {
      title: `Safe Practice in Resource-Limited Settings`,
      content: `Safety principles are universal, but the hazards and the solutions are shaped by context. In many Nigerian hospitals, the house officer works with intermittent electricity, unreliable piped oxygen, limited monitoring, shortages of blood, consumables that must be bought by the family before an operation can proceed, few critical care beds, long delays in laboratory and imaging results, and a high ratio of patients to nurses and doctors. These are latent conditions in Reason's sense, and while a house officer cannot fix them alone, there is a great deal you can do to stop them combining with active errors.

| Constraint | Safety risk | Practical response |
| --- | --- | --- |
| Power failure | Monitors and suction stop; infusion pumps fail; theatre lighting lost | Know where the backup lights, manual suction and self-inflating bag are; check the generator changeover routine |
| Oxygen shortage | Hypoxia in recovery and on the ward | Check cylinder levels at the start of each shift; prioritise; titrate to target saturation |
| Payment before care | Delayed antibiotics, blood, imaging and surgery | Know the hospital's emergency waiver pathway; escalate delays as safety issues; give life-saving treatment first |
| Few nurses at night | Observations missed; deterioration unnoticed | Prioritise sick patients for frequent observations; teach relatives what to report, without delegating clinical duties |
| No pumps | Inaccurate infusion rates, especially for potassium and insulin | Use burettes and drip-rate calculations; dilute in larger volumes; check drip rate at each review |
| Delayed results | Abnormal results not acted on | Keep a task list of pending results; chase them; hand them over explicitly |
| Shortage of blood | Unsafe transfusion decisions; delays in haemorrhage | Group and crossmatch early; mobilise donors early; minimise blood loss; consider tranexamic acid where indicated |`,
      subsections: [
        {
          title: `Low-Cost, High-Value Safety Measures`,
          content: `Many of the most effective safety measures cost very little. The WHO checklist itself requires only a sheet of paper and a team willing to pause. Pulse oximetry, hand rub produced locally, standardised drug charts with allergy boxes, colour-coded identity bands, radiopaque swabs, separate storage of look-alike drugs, a laminated card of maximum local anaesthetic doses in every procedure room, a written observation chart with trigger thresholds and a daily safety huddle on the ward all reduce harm without major investment.

Families are often present at the bedside in Nigerian hospitals and frequently provide food, hygiene and company to the patient. They can also be partners in safety: they notice when a patient becomes confused, stops passing urine or breathes faster, and they know the patient's usual medicines and allergies. Explain to them what to look out for and how to call a nurse. However, families must never be asked to carry out clinical tasks such as adjusting infusions or transporting blood without supervision, and their presence must not replace professional observation.`,
        },
        {
          title: `A House Officer's Daily Safety Routine`,
          content: `Safety becomes reliable when it is habitual rather than heroic. A practical routine for each working day on a surgical unit includes:

1. Receive a structured handover and write down every outstanding task with its deadline.
2. See the sickest patients first; check observation charts and fluid balance for trends, not single values.
3. Review every drug chart daily: allergies, thromboprophylaxis, antibiotics (indication and stop date), analgesia, fluids, insulin and medicines that should be withheld or restarted.
4. Check every result that was sent yesterday, act on abnormal values and document the action.
5. Before theatre, confirm consent, site marking, fasting status, blood availability, pregnancy status, investigations and the patient's identity band.
6. In theatre, take part in Sign In, Time Out and Sign Out out loud.
7. Before leaving, hand over face to face with if-then contingency plans, and ensure the night team knows which patients worry you.
8. Report any incident or near miss you were involved in or witnessed, and take note of what you learned.

If you are too tired to work safely, tell your senior. Patient safety includes recognising your own limits.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Patient safety means preventing avoidable harm from health care; error and harm are separate, and near misses are as valuable for learning as harmful events`,
    `Roughly one in ten hospital admissions involves an adverse event, a large share related to surgery, and a substantial proportion are preventable`,
    `The African Surgical Outcomes Study showed postoperative mortality in Africa about twice the global average, driven largely by failure to rescue patients who develop complications`,
    `Reason's model teaches that harm occurs when active failures align with latent system conditions; durable safety comes from closing the latent holes, not only blaming individuals`,
    `Slips and lapses need design changes and checklists; mistakes need training and supervision; violations need culture change and removal of incentives`,
    `The WHO Surgical Safety Checklist has three phases (Sign In, Time Out, Sign Out); its benefit depends on genuine team conversation rather than box ticking`,
    `Prevent wrong-site surgery by two-identifier verification, unambiguous site marking by the operating team with the patient involved, and an active Time Out; confirm spinal levels with imaging`,
    `Counts, radiopaque swabs, systematic wound exploration and an intraoperative radiograph for unresolved discrepancies prevent retained surgical items`,
    `Write "units" and "micrograms" in full, never use trailing zeros, always use leading zeros, and treat insulin, potassium, opioids, anticoagulants and local anaesthetics as high-alert medicines`,
    `Every surgical patient needs a documented VTE and bleeding risk assessment, with prophylaxis adjusted for renal function and restarted after surgery once haemostasis is secure`,
    `Label blood samples at the bedside, never in advance, and perform the bedside transfusion check against the identity band every time`,
    `Respond to early warning triggers, assess with ABCDE, escalate with SBAR and document the call; failure to rescue is largely ward-based`,
    `Use structured handover with explicit if-then plans, report incidents and near misses, and support open disclosure when harm occurs`,
  ],

  examTips: [
    `Be able to list the items in each phase of the WHO checklist and the point at which each phase occurs; the blood loss threshold is over 500 mL in adults or 7 mL/kg in children`,
    `Distinguish active failures from latent conditions with examples, and classify an error scenario as a slip, lapse, mistake or violation`,
    `Know the Haynes 2009 headline figures (mortality 1.5% to 0.8%, complications 11.0% to 7.0%) and the caution from the Ontario study that mandatory adoption alone did not reduce mortality`,
    `Know the three components of the Universal Protocol and the rules for site marking, including that the mark must be visible after draping and that X marks are ambiguous`,
    `Questions on the deteriorating patient often test the first action: assess and treat with ABCDE and escalate, rather than ordering a test and waiting`,
    `Know the just culture categories (human error, at-risk behaviour, reckless behaviour) and the matching response (console, coach, sanction)`,
    `Expect calculation questions on maximum local anaesthetic doses; remember that 1% means 10 mg per mL`,
  ],

  clinicalPearls: [
    `Ask the patient to tell you their name and operation in their own words; a closed question invites a nod from an anxious patient`,
    `The respiratory rate is the earliest and most often neglected sign of deterioration; count it for a full 30–60 seconds yourself when called to a sick patient`,
    `A count documented as correct does not exclude a retained item; if a patient has unexplained sepsis or a mass after surgery, think of it`,
    `When you notice something unsafe in theatre and feel unable to speak, use a pre-agreed phrase such as "I am concerned" or "This is a safety issue"; it is easier than inventing words under pressure`,
    `Write the calculation next to every weight-based dose on a child's chart, so that the nurse and pharmacist can check it`,
    `Keep a running list of pending results and tasks on paper or your phone (without patient identifiers on personal devices); memory fails at the end of a long call`,
    `Before infiltrating local anaesthetic, write the maximum safe dose in millilitres on the procedure tray or in your notes; it prevents creeping overdose when more is "topped up"`,
    `For a returning patient with a complication, read your own operation and ward notes as though a stranger wrote them; this exposes gaps you would otherwise miss`,
  ],

  commonMistakes: [
    `Treating the WHO checklist as paperwork completed after the case, or carrying on with tasks while the Time Out is read`,
    `Labelling blood sample tubes in advance or away from the bedside, leading to wrong blood in tube and potentially fatal transfusion`,
    `Using abbreviations such as "U" for units, "Lt/Rt" on consent forms or trailing zeros, which convert into tenfold dosing or wrong-side errors`,
    `Continuing antibiotic "prophylaxis" for days after clean surgery, which adds resistance and side effects without reducing infection`,
    `Advising fluids or analgesia over the phone for a patient with a high early warning score instead of going to assess them and escalating`,
    `Staying silent when something seems wrong in theatre because of the hierarchy`,
    `Not reporting near misses because "nothing happened", so the latent hazard remains for the next patient`,
    `Applying adult observation thresholds and adult fluid regimens to children`,
  ],

  references: [
    `World Health Organization. WHO Guidelines for Safe Surgery 2009: Safe Surgery Saves Lives. Geneva: WHO; 2009.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med 2009;360:491–499.`,
    `Urbach DR, Govindarajan A, Saskin R, Wilton AS, Baxter NN. Introduction of surgical safety checklists in Ontario, Canada. N Engl J Med 2014;370:1029–1038.`,
    `de Vries EN, Prins HA, Crolla RM, et al. Effect of a comprehensive surgical safety system on patient outcomes (SURPASS). N Engl J Med 2010;363:1928–1937.`,
    `Biccard BM, Madiba TE, Kluyts HL, et al. Perioperative patient outcomes in the African Surgical Outcomes Study: a 7-day prospective observational cohort study. Lancet 2018;391:1589–1598.`,
    `Ghaferi AA, Birkmeyer JD, Dimick JB. Variation in hospital mortality associated with inpatient surgery. N Engl J Med 2009;361:1368–1375.`,
    `Reason J. Human error: models and management. BMJ 2000;320:768–770.`,
    `Kohn LT, Corrigan JM, Donaldson MS, eds. To Err Is Human: Building a Safer Health System. Washington, DC: National Academy Press; 2000.`,
    `Gawande AA, Studdert DM, Orav EJ, Brennan TA, Zinner MJ. Risk factors for retained instruments and sponges after surgery. N Engl J Med 2003;348:229–235.`,
    `Meara JG, Leather AJM, Hagander L, et al. Global Surgery 2030: evidence and solutions for achieving health, welfare, and economic development. Lancet 2015;386:569–624.`,
    `World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. 2nd ed. Geneva: WHO; 2018.`,
    `Royal College of Physicians. National Early Warning Score (NEWS) 2: Standardising the assessment of acute-illness severity in the NHS. London: RCP; 2017.`,
    `Starmer AJ, Spector ND, Srivastava R, et al. Changes in medical errors after implementation of a handoff program (I-PASS). N Engl J Med 2014;371:1803–1812.`,
    `de Vries EN, Ramrattan MA, Smorenburg SM, Gouma DJ, Boermeester MA. The incidence and nature of in-hospital adverse events: a systematic review. Qual Saf Health Care 2008;17:216–223.`,
    `World Health Organization. Global Patient Safety Action Plan 2021–2030. Geneva: WHO; 2021.`,
    `Association of Anaesthetists. Management of severe local anaesthetic toxicity (safety guideline). London: Association of Anaesthetists.`,
    `Weiser TG, Regenbogen SE, Thompson KD, et al. An estimation of the global volume of surgery: a modelling strategy based on available data. Lancet 2008;372:139–144.`,
    `National Institute for Health and Care Excellence. Venous thromboembolism in over 16s: reducing the risk of hospital-acquired deep vein thrombosis or pulmonary embolism (NG89). London: NICE; 2018.`,
    `The Joint Commission. Universal Protocol for Preventing Wrong Site, Wrong Procedure, and Wrong Person Surgery. Oakbrook Terrace, IL: The Joint Commission.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `During Sign In for an elective right inguinal hernia repair, you ask the patient, "You are having your right hernia repaired today, is that correct?" He nods. The consent form says "Lt inguinal hernia repair". What is the best next step?`,
      options: [
        `Proceed, since the patient has confirmed the right side`,
        `Stop, ask the patient an open question about the side, examine him and resolve the discrepancy with the surgeon before anaesthesia`,
        `Correct the consent form to "right" and initial the change`,
        `Proceed to anaesthesia and resolve the side at the Time Out`,
        `Mark both groins so the surgeon can decide intraoperatively`,
      ],
      correctAnswer: 1,
      explanation: `A closed question invites agreement, and a discrepancy between the patient's account and the consent form must stop the process. The correct step is to ask an open question, examine the patient, review the notes and resolve it with the operating surgeon before induction, while the patient can still take part. Amending the consent yourself is not appropriate because consent must be re-obtained by the operating team. Deferring to the Time Out removes the patient from the conversation. Marking both sides creates the very ambiguity that leads to wrong-site surgery.`,
    },
    {
      id: 'q2',
      question: `A house officer prescribes "Actrapid 10U" for a patient with diabetes. The nurse reads the dose as 100 units and the patient becomes profoundly hypoglycaemic. In Reason's terms and error classification, which description best fits the prescribing contribution to this event?`,
      options: [
        `A violation, because the doctor deliberately broke the prescribing policy`,
        `A knowledge-based mistake, because the doctor chose the wrong insulin`,
        `A latent condition only, with no active failure`,
        `An active failure in the form of an unsafe abbreviation, made possible by latent conditions such as handwritten charts`,
        `Reckless behaviour requiring disciplinary action`,
      ],
      correctAnswer: 3,
      explanation: `Writing "U" for units is a recognised unsafe abbreviation; it is an active failure at the sharp end, and it caused harm because latent conditions, such as handwritten charts without a units field and no second check, allowed it through. There is no evidence that the doctor deliberately broke a rule, so this is not a violation, and the insulin and dose were correct, so it is not a knowledge-based mistake. Reckless behaviour requires conscious disregard of a substantial risk. A just culture response is to coach the individual and redesign the chart.`,
    },
    {
      id: 'q3',
      question: `In the Haynes 2009 study of the WHO Surgical Safety Checklist in eight hospitals, which finding is correct?`,
      options: [
        `Inpatient mortality fell from 1.5% to 0.8% and complications from 11.0% to 7.0% after introduction of the checklist`,
        `The checklist reduced complications only in high-income hospitals`,
        `Mortality fell but complication rates were unchanged`,
        `The study was a randomised controlled trial of individual patients`,
        `Mandatory adoption across a whole province produced the observed benefit`,
      ],
      correctAnswer: 0,
      explanation: `Haynes and colleagues used a before-and-after design in eight hospitals in diverse income settings and found mortality fell from 1.5% to 0.8% and complications from 11.0% to 7.0%, the source of the 47% and 36% relative reductions. Benefit was seen across income settings, and both mortality and complications fell. It was not a patient-level randomised trial. The province-wide mandatory adoption was the Ontario study by Urbach and colleagues, which did not show a significant fall in mortality, a reminder that implementation quality matters.`,
    },
    {
      id: 'q4',
      question: `A patient with a body mass index of 41 undergoes an emergency laparotomy at night for a gunshot wound. The planned bowel resection is extended to a splenectomy. At the end, the swab count is documented as correct. Two weeks later she has a pelvic abscess. Which statement about retained surgical items applies most directly?`,
      options: [
        `A correct count excludes a retained swab, so another cause must be sought`,
        `Retained items occur mainly in elective, planned operations`,
        `Obesity protects against retained items because the cavity is deeper`,
        `Imaging is not useful because swabs are radiolucent`,
        `Emergency surgery, an unplanned change in procedure and high body mass index are recognised risk factors, so a retained item should be considered`,
      ],
      correctAnswer: 4,
      explanation: `Gawande and colleagues found that emergency surgery, an unplanned change in the operation and higher body mass index increased the risk of retained items, and that in many cases the count had been recorded as correct. This patient has all three risk factors, so a retained swab must be considered and imaging requested. A correct count lowers but does not exclude the risk. Surgical swabs used in body cavities contain a radiopaque marker, so radiography or CT can detect them. Elective surgery carries lower risk than emergency surgery.`,
    },
    {
      id: 'q5',
      question: `You are called at 02:00 to a patient on the second day after a laparotomy. The nurse reports respiratory rate 28 per minute, pulse 124, systolic blood pressure 92 mmHg and new confusion. What is the most appropriate immediate response?`,
      options: [
        `Ask the nurse to give paracetamol and repeat the observations in four hours`,
        `Prescribe a fluid bolus over the phone and review on the morning round`,
        `Attend immediately, assess and treat with ABCDE, start resuscitation and escalate to the registrar using SBAR`,
        `Request a chest radiograph and wait for the result before attending`,
        `Document the call and inform the consultant at the morning handover`,
      ],
      correctAnswer: 2,
      explanation: `These observations would generate a high early warning score, and the combination of tachypnoea, tachycardia, hypotension and new confusion suggests sepsis, an anastomotic leak or bleeding. The patient needs immediate bedside assessment with ABCDE, resuscitation and urgent senior escalation; failure to rescue in exactly this situation drives much of Africa's excess postoperative mortality. Telephone advice without assessment, waiting for imaging or deferring to the morning round all delay treatment of a potentially fatal complication.`,
    },
    {
      id: 'q6',
      question: `Which of the following is an example of a latent condition rather than an active failure?`,
      options: [
        `A hospital stocks concentrated potassium chloride ampoules on the open ward shelf beside sodium chloride flushes of similar appearance`,
        `A nurse draws up the wrong ampoule during a busy drug round`,
        `A surgeon incises the wrong side after the Time Out is skipped`,
        `A house officer miscalculates a paediatric paracetamol dose`,
        `An anaesthetist forgets to switch on the pulse oximeter alarm`,
      ],
      correctAnswer: 0,
      explanation: `Latent conditions are built into the system by decisions made away from the bedside and lie dormant until they combine with an error. Storing concentrated potassium beside look-alike flushes is such a condition; it sets a trap for anyone. The other options are active failures, unsafe acts committed by individuals at the sharp end whose effects are immediate. The strongest remedy for the latent condition is a design change, such as removing concentrated potassium from ward stock and using premixed bags.`,
    },
    {
      id: 'q7',
      question: `A 70 kg man needs a large laceration repaired under local infiltration. You have 1% lidocaine without adrenaline. Using a commonly quoted maximum of 3 mg/kg, what is the largest volume you should use?`,
      options: [
        `7 mL`,
        `14 mL`,
        `21 mL`,
        `30 mL`,
        `49 mL`,
      ],
      correctAnswer: 2,
      explanation: `A 1% solution contains 1 g per 100 mL, that is 10 mg per mL. At 3 mg/kg, a 70 kg man may receive 210 mg, which is 21 mL of 1% plain lidocaine. 49 mL corresponds to 7 mg/kg, the ceiling quoted for lidocaine with adrenaline, which does not apply to a plain solution. 30 mL (300 mg) exceeds the 3 mg/kg ceiling stated in the question, while 7 mL and 14 mL arise from errors in converting percentage to milligrams per millilitre. The dose should be reduced further in the elderly and in hepatic impairment.`,
    },
    {
      id: 'q8',
      question: `Ten minutes after starting a unit of packed red cells, a patient develops fever, rigors, loin pain and hypotension. What is the most important first action?`,
      options: [
        `Slow the transfusion and give paracetamol`,
        `Give chlorphenamine and continue the transfusion`,
        `Complete the unit quickly to avoid wasting blood`,
        `Change the giving set and continue with the same unit`,
        `Stop the transfusion immediately, keep the line open with saline, recheck the patient's identity against the unit and call for senior help`,
      ],
      correctAnswer: 4,
      explanation: `Fever, rigors, loin pain and hypotension early in a transfusion suggest an acute haemolytic reaction, most often from ABO incompatibility due to an identification error. The transfusion must be stopped at once, venous access maintained with saline, the identity and unit checked again, and the transfusion reaction protocol followed with senior help. Slowing the infusion, treating with antipyretics or antihistamines, or continuing the same unit risks giving more incompatible blood, worsening haemolysis, renal failure and disseminated intravascular coagulation.`,
    },
    {
      id: 'q9',
      question: `During a Time Out, you notice that the radiograph displayed shows a fracture of the left radius, while the site mark and consent are for the right. The consultant says, "We are running late; that is an old film, just carry on." What is the most appropriate response?`,
      options: [
        `Stay silent because the consultant has more experience`,
        `Clearly state your concern and ask the team to pause to confirm the correct film and side before incision`,
        `Leave the theatre and report the consultant afterwards`,
        `Quietly remove the radiograph from the viewer`,
        `Mark the left side as well so that either side can be operated on`,
      ],
      correctAnswer: 1,
      explanation: `The Time Out exists precisely to resolve discrepancies like this one, and everyone in theatre has the authority and duty to raise a concern. Graded assertiveness, such as the PACE or CUS approach, allows you to escalate respectfully but firmly and to ask for a pause to confirm the right images and side. Staying silent defers to hierarchy at the patient's expense. Leaving and reporting later allows harm to happen. Removing the film hides information, and marking both sides creates ambiguity.`,
    },
    {
      id: 'q10',
      question: `According to the just culture model, a house officer who, under pressure on a busy night, routinely skips the bedside check of a second identifier because "everyone does it and nothing has gone wrong" is showing which behaviour, and what is the appropriate response?`,
      options: [
        `Human error; console the doctor and change nothing`,
        `Reckless behaviour; immediate suspension`,
        `A knowledge-based mistake; formal examination`,
        `At-risk behaviour; coach the individual and address the system pressures that make the shortcut attractive`,
        `A latent condition; no individual response is needed`,
      ],
      correctAnswer: 3,
      explanation: `At-risk behaviour is a choice whose risk is not recognised or is believed to be justified, often a shortcut that has become normal; this is normalisation of deviance. The just culture response is to coach the individual and to remove the incentives, such as understaffing or workload, that encourage the shortcut. Human error is unintentional, which this is not. Reckless behaviour requires conscious disregard of a substantial risk. A latent condition describes the system, not the individual choice, though both need attention.`,
    },
    {
      id: 'q11',
      question: `A 4-year-old weighing 16 kg is prescribed paracetamol. The house officer writes "paracetamol 2400 mg oral six-hourly", having intended 240 mg. Which practice would most reliably have prevented this error reaching the child?`,
      options: [
        `Prescribing paracetamol only by the rectal route`,
        `Using the child's age rather than weight to calculate the dose`,
        `Rounding all paediatric doses to the nearest 100 mg`,
        `Prescribing paracetamol as required rather than regularly`,
        `Writing the weight and mg/kg calculation on the chart, checking the dose against the adult maximum and having a second person verify it`,
      ],
      correctAnswer: 4,
      explanation: `This is a tenfold error, the classic paediatric prescribing catastrophe. Showing the calculation (15 mg/kg multiplied by 16 kg gives 240 mg) lets the nurse and pharmacist check it, and comparing the dose with the adult maximum single dose immediately reveals that 2400 mg is impossible for a child. Independent double-checking adds a further barrier. Changing route or frequency does not correct the dose, and dosing by age is less accurate than by weight. Rounding to 100 mg introduces new errors.`,
    },
    {
      id: 'q12',
      question: `Which item belongs to the Sign Out phase of the WHO Surgical Safety Checklist?`,
      options: [
        `Confirmation that instrument, swab and needle counts are correct and that specimens are labelled`,
        `Confirmation that the pulse oximeter is on the patient and working`,
        `Introduction of all team members by name and role`,
        `Confirmation that antibiotic prophylaxis was given within the last 60 minutes`,
        `Assessment of difficult airway or aspiration risk`,
      ],
      correctAnswer: 0,
      explanation: `Sign Out takes place before the patient leaves theatre and includes recording the procedure performed, confirming counts, labelling specimens with the patient's details, noting equipment problems and handing over key concerns for recovery. Pulse oximetry and airway risk are Sign In items, checked before induction of anaesthesia. Team introductions and the confirmation of antibiotic prophylaxis belong to the Time Out before skin incision. Knowing the phase matters because each check is placed at the moment when it can still change what happens.`,
    },
    {
      id: 'q13',
      question: `A woman of 28 is booked for elective excision of a large keloid under general anaesthesia. She reports that her last menstrual period was "about six weeks ago". What is the most appropriate step before surgery?`,
      options: [
        `Proceed, as keloid excision is a superficial procedure`,
        `Ask her to sign a form accepting the risk of pregnancy`,
        `Postpone surgery for six months without further assessment`,
        `Perform a pregnancy test and discuss the result with the surgical and anaesthetic team before proceeding`,
        `Change to local anaesthesia without telling the anaesthetist`,
      ],
      correctAnswer: 3,
      explanation: `Any woman of reproductive age may be pregnant, and a late period makes it more likely. A pregnancy test should be done and the result shared with the surgeon and anaesthetist, because pregnancy affects anaesthetic drugs, thromboprophylaxis and the decision whether elective surgery should proceed. The superficial nature of the procedure does not remove anaesthetic and drug risks. A waiver form does not substitute for a test. Arbitrary postponement without testing is unjustified, and changing the anaesthetic plan without informing the team is unsafe.`,
    },
    {
      id: 'q14',
      question: `A patient's NEWS2 rises from 2 to 6 over six hours on the first night after a thyroidectomy. The nurse mentions a swelling in the neck and noisy breathing. Which is the most likely life-threatening complication and the correct immediate action?`,
      options: [
        `Hypocalcaemia; give oral calcium and recheck in the morning`,
        `Haematoma compressing the airway; call for senior help immediately and be prepared to open the wound to release the haematoma`,
        `Recurrent laryngeal nerve palsy; arrange laryngoscopy next week`,
        `Anxiety; reassure the patient and give a sedative`,
        `Wound infection; start oral antibiotics`,
      ],
      correctAnswer: 1,
      explanation: `A neck swelling with stridor after thyroidectomy indicates an expanding haematoma compressing the airway, a surgical emergency. Senior help must be called at once, and if the airway is compromised the skin and strap muscle sutures are opened at the bedside to evacuate the clot; a suture removal kit is kept at the bedside for this reason. Hypocalcaemia causes paraesthesia and tetany, usually later. Nerve palsy causes hoarseness. Sedation for presumed anxiety could be fatal, and infection does not present this early.`,
    },
    {
      id: 'q15',
      question: `You have just suffered a needlestick injury from a hollow needle used to take blood from a patient with known HIV infection who is not on treatment. What is the most appropriate sequence?`,
      options: [
        `Squeeze and scrub the wound vigorously with antiseptic, then await the patient's viral load before deciding on prophylaxis`,
        `Report the injury next week when the clinic is less busy`,
        `Encourage gentle bleeding, wash with soap and running water, report immediately and start post-exposure prophylaxis as soon as possible`,
        `Apply a tourniquet above the wound and attend the clinic after the shift`,
        `Take a single dose of antiretroviral drugs from the ward and continue working`,
      ],
      correctAnswer: 2,
      explanation: `After a percutaneous exposure the wound should be allowed to bleed gently and washed with soap and running water, without scrubbing or squeezing, which may damage tissue. The injury must be reported immediately, because HIV post-exposure prophylaxis is most effective when started within hours and is not recommended beyond 72 hours. Waiting for the source's viral load, delaying reporting, or attending after the shift wastes valuable time. A single dose of ward antiretrovirals is not a recognised regimen and bypasses risk assessment, baseline testing and follow-up.`,
    },
    {
      id: 'q16',
      question: `Which statement about surgical antibiotic prophylaxis is best supported by WHO guidance on surgical site infection?`,
      options: [
        `Prophylaxis should be continued for five days after clean surgery`,
        `Prophylaxis is most effective when given after skin closure`,
        `Prophylaxis should be given before incision and not continued after the operation solely to prevent surgical site infection`,
        `Razor shaving the night before reduces infection compared with no hair removal`,
        `Povidone-iodine in water is preferred to alcohol-based chlorhexidine for skin preparation`,
      ],
      correctAnswer: 2,
      explanation: `The WHO guidelines recommend prophylaxis before incision, within 120 minutes, and advise against postoperative continuation for the purpose of preventing surgical site infection; extended courses increase resistance and adverse effects without benefit. Antibiotics given after closure are ineffective as prophylaxis. Razor shaving increases infection through microabrasions; hair should not be removed, or should be clipped if necessary. WHO recommends alcohol-based chlorhexidine for skin preparation where not contraindicated, rather than aqueous povidone-iodine.`,
    },
    {
      id: 'q17',
      question: `A swab count is reported as incorrect during closure of a laparotomy. The patient is stable. What is the correct sequence of actions?`,
      options: [
        `Close the skin and arrange an abdominal radiograph on the ward next day`,
        `Record the count as correct to avoid delaying the next case`,
        `Close and inform the patient only if symptoms develop`,
        `Ask the scrub nurse to recount alone while the surgeon closes`,
        `Stop closure, re-explore the wound and search the field, floor and bins, and obtain an intraoperative radiograph if the swab is not found, documenting the outcome`,
      ],
      correctAnswer: 4,
      explanation: `An incorrect count requires the whole team to stop closure and search systematically: the surgeon re-explores the cavity, the scrub nurse checks the field and the circulating nurse searches the floor, drapes and bins. If the item is still missing and the patient is stable, a radiograph is taken before the patient leaves theatre, and everything is documented with an incident report. Closing first and imaging later risks a second operation. Falsifying the count is dishonest and dangerous, and concealing it from the patient breaches the duty of openness.`,
    },
    {
      id: 'q18',
      question: `At handover, which plan best demonstrates a structured handover with an explicit contingency?`,
      options: [
        `"Bed 8, day one after laparotomy; check potassium at 22:00; if potassium is under 3.0 mmol/L, give the prescribed replacement and repeat in the morning; if urine output is below 0.5 mL/kg/h for two hours, give a 500 mL fluid challenge and call the registrar"`,
        `"Bed 8 is fine; just keep an eye on her"`,
        `"Bed 8 has had a laparotomy; the notes have everything you need"`,
        `"Bed 8 may need something tonight; call me if worried"`,
        `"Bed 8 is the registrar's patient; leave her for the morning round"`,
      ],
      correctAnswer: 0,
      explanation: `Good handover specifies the patient, current state, outstanding tasks with times and explicit if-then contingency plans, as in the I-PASS framework, which was associated with fewer medical errors and preventable adverse events. The first option tells the receiving doctor exactly what to check, what thresholds matter and what to do. Vague reassurance, referral to the notes and calls to an off-duty doctor transfer uncertainty rather than information, and leaving a patient for the morning round removes the night team's responsibility.`,
    },
    {
      id: 'q19',
      question: `A patient on the ward has a NEWS2 aggregate score of 3, but one parameter, respiratory rate of 26 per minute, scores 3 on its own. According to NEWS2, what response is indicated?`,
      options: [
        `Routine observation every 12 hours`,
        `No change, as the aggregate score is below 5`,
        `Emergency call to the resuscitation team`,
        `An urgent review by a clinician, because a single parameter scoring 3 triggers escalation`,
        `Discharge planning, as the patient is stable`,
      ],
      correctAnswer: 3,
      explanation: `In NEWS2, a score of 3 in any single parameter triggers an urgent ward-based response by a clinician even when the aggregate is low, because an extreme value in one sign may signal serious illness. Routine observation or no change ignores that trigger. An emergency resuscitation call is reserved for scores of 7 or more or for an immediately life-threatening situation. Discharge planning is inappropriate for a patient breathing 26 times per minute; the cause, such as pain, atelectasis, sepsis or embolism, must be sought.`,
    },
    {
      id: 'q20',
      question: `A patient's consent form for excision of a basal cell carcinoma reads "excision of lesion, face". The patient has three pigmented lesions on the face. What is the safest preoperative step?`,
      options: [
        `Excise all three lesions to avoid missing the cancer`,
        `Identify the biopsy-proven lesion against the clinic photograph and measurements, mark it with the patient, and amend the consent to state the precise site`,
        `Allow the scrub nurse to choose the lesion at the Time Out`,
        `Ask the patient which one is most bothersome and excise that lesion`,
        `Rely on the histology request form completed after the operation`,
      ],
      correctAnswer: 1,
      explanation: `Wrong-site surgery in plastic surgery includes excising the wrong skin lesion. Clinic photographs, measurements from anatomical landmarks and marking with the patient involved identify the correct lesion, and the consent must state the site precisely, re-obtained by the operating team if necessary. Excising all lesions removes tissue without consent. Delegating the choice to the nurse or to the patient's preference abandons verification against the biopsy result. The histology form after surgery is too late to prevent the error.`,
    },
    {
      id: 'q21',
      question: `An 82-year-old woman becomes quietly withdrawn and disoriented on the second night after hip hemiarthroplasty. She has had no bowel action, is on regular morphine and has a urinary catheter. What is the most appropriate interpretation and action?`,
      options: [
        `Likely hypoactive delirium; assess for and treat precipitants such as opioids, infection, constipation, dehydration and hypoxia, and avoid sedatives`,
        `Normal ageing; no action is needed`,
        `Dementia; refer to the memory clinic after discharge`,
        `Anxiety; prescribe a benzodiazepine at night`,
        `Stroke; arrange urgent thrombolysis`,
      ],
      correctAnswer: 0,
      explanation: `Acute onset of withdrawn, disoriented behaviour after surgery in an older patient is hypoactive delirium until proven otherwise; it is often missed because the patient is quiet. Precipitants such as opioids, constipation, catheter-associated infection, dehydration, hypoxia and electrolyte disturbance should be sought and treated. Attributing it to ageing or dementia misses a treatable, dangerous condition. Benzodiazepines worsen delirium. Stroke should be considered if there are focal signs, but thrombolysis soon after major surgery is generally contraindicated.`,
    },
    {
      id: 'q22',
      question: `A unit investigates a near miss in which a vial of concentrated potassium chloride was almost given instead of sodium chloride flush. Which corrective action is likely to be most effective?`,
      options: [
        `A memo reminding staff to read labels carefully`,
        `Removing concentrated potassium from ward stock and supplying only premixed potassium infusion bags`,
        `A teaching session on hyperkalaemia for nurses`,
        `Adding a new policy requiring extra signatures`,
        `Disciplinary action against the nurse involved`,
      ],
      correctAnswer: 1,
      explanation: `In the hierarchy of corrective actions, forcing functions and design changes are strongest because they remove the hazard rather than relying on human memory and attention. Removing concentrated potassium from ward areas and using premixed bags makes the error almost impossible. Reminders, teaching sessions and new policies are weaker actions because they depend on vigilance, which fails under pressure. Disciplinary action against a nurse who made an honest slip in a poorly designed system contradicts just culture and discourages reporting.`,
    },
    {
      id: 'q23',
      question: `On a ward in a Nigerian teaching hospital, the power fails during the night and the only monitor stops working while a patient is recovering from a major operation. What is the most appropriate immediate response?`,
      options: [
        `Wait for the power to return before taking further observations`,
        `Ask a relative to watch the patient and call if anything changes`,
        `Move the patient to theatre recovery without informing anyone`,
        `Increase intravenous fluids empirically until the monitor returns`,
        `Take manual observations, including respiratory rate, pulse and blood pressure, use a portable pulse oximeter if available, and inform the nurse in charge so backup power is restored`,
      ],
      correctAnswer: 4,
      explanation: `A power failure is a latent condition; the safety response is to revert to manual monitoring immediately and to escalate so that backup power is restored. Manual counting of respiratory rate, pulse and blood pressure, with a battery-powered oximeter where available, maintains surveillance. Waiting removes monitoring when the patient may be deteriorating. Relatives can help notice changes but cannot replace professional observation. Moving the patient without communication creates new risks, and empirical fluid without assessment can cause harm.`,
    },
    {
      id: 'q24',
      question: `A patient was harmed when a contaminated instrument tray was used, and she developed a deep wound infection. The consultant asks you to attend the meeting with the family. Which approach reflects good practice in open disclosure?`,
      options: [
        `Tell the family the infection was due to her diabetes and avoid mentioning the tray`,
        `Let the house officer give the explanation alone to save the consultant's time`,
        `Acknowledge what happened, apologise sincerely, explain what is known and what will be done, and describe how the investigation will be shared`,
        `Advise the family that apologising would admit liability, so none will be offered`,
        `Wait until the investigation is complete before saying anything to the family`,
      ],
      correctAnswer: 2,
      explanation: `Open disclosure means acknowledging the event, apologising, explaining the known facts, describing the plan to manage the harm and committing to share the investigation findings. An apology is not an admission of legal liability, and withholding it increases anger and the likelihood of complaints. Blaming the patient's diabetes misleads the family. Disclosure should usually be led by a senior clinician, not delegated to a junior alone. Waiting until the investigation is complete leaves the family uninformed when they most need honesty.`,
    },
    {
      id: 'q25',
      question: `You are the house officer asked to take a group and crossmatch sample from "the patient in bed 14" for theatre. The ward is busy and the nurse offers you pre-labelled tubes. What should you do?`,
      options: [
        `Use the pre-labelled tubes, as the nurse knows the patients`,
        `Take samples from all patients due for theatre at once and label them at the nursing station`,
        `Identify the patient by bed number and diagnosis, then label the tube`,
        `Confirm identity with the patient using two identifiers and the wristband, draw the sample, and label the tube at the bedside immediately`,
        `Draw the sample and ask the porter to label it on the way to the laboratory`,
      ],
      correctAnswer: 3,
      explanation: `Wrong blood in tube is a leading cause of ABO-incompatible transfusion, and its main causes are pre-labelled tubes, batch sampling and labelling away from the patient. Positive identification with at least two identifiers against the wristband, followed by labelling the tube at the bedside immediately after drawing the sample, is the standard. Bed numbers and diagnoses are not identifiers because patients move and diagnoses are shared. Labelling at the nursing station or by a porter breaks the link between patient and sample.`,
    },
  ],
};

export default article;
