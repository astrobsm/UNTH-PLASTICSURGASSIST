import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Clinical Documentation: Clerking, Progress Notes, Consent and Handover`,

  overview: `Every patient you look after as a house officer is cared for by a chain of people who will never all be in the same room at the same time. The consultant sees the patient on the morning ward round, the registrar operates, the night house officer answers the nurse's call at 2 a.m., the anaesthetist meets the patient in the theatre reception, and the general practitioner or referring doctor receives the patient back after discharge. The only thing that connects all of them is what has been written down and what has been said at handover. Clinical documentation is therefore not paperwork that competes with clinical care. It is clinical care, in the same way that a drug chart is part of giving a drug.

Documentation has three jobs. It is a communication tool that carries the patient's story, findings, decisions and plan from one clinician to the next. It is a clinical tool, because the act of writing a structured clerking or progress note forces you to think, to commit to a working diagnosis and to notice what you have not yet done. It is a legal and professional record that will be read by colleagues, auditors, the hospital's medical records committee, the Medical and Dental Council of Nigeria and, occasionally, a court, sometimes many years after you have forgotten the patient. An entry that is illegible, undated, unsigned or vague fails all three jobs at once.

This lecture covers the documents that a surgical house officer at a Nigerian teaching hospital writes every day: the admission clerking, admission orders and drug chart, investigation requests, daily progress notes, procedure and operation notes, consent records, handover sheets, escalation calls, discharge summaries, referral letters and documentation around death. For each one it sets out the purpose, the minimum content, a structure you can follow under pressure, and the traps that lead to harm or to complaints. Particular attention is given to informed consent, because the law has moved decisively towards patient-centred disclosure, and to handover, because structured handover is one of the few documentation interventions with good evidence that it reduces harm. The lecture closes with the realities of practice where folders go missing, results arrive by telephone, electricity fails and clinical images are shared on personal phones.

By the end of your first year you should be able to clerk a surgical emergency in a way that a registrar can act on without re-taking the history, write a progress note that tells the next doctor exactly what is happening and what to do, record a consent discussion that would stand up to scrutiny, and hand over a ward of patients so that nobody falls through the gap between shifts.`,

  learningObjectives: [
    `Explain the clinical, communication and medicolegal purposes of the medical record and the professional standards (MDCN Code of Medical Ethics, National Health Act 2014) that govern it`,
    `Take and record a complete, focused surgical clerking that ends with a summary, a ranked differential diagnosis and an explicit management plan`,
    `Write daily progress notes in SOAP or problem-oriented format, and accurate procedure, operation and post-operative orders that a colleague can follow without asking`,
    `Describe the elements of valid informed consent, assess and document decision-making capacity, and apply the rules for children, emergencies, refusal of blood and clinical photography`,
    `Perform structured verbal and written handover using SBAR or I-PASS, and escalate a deteriorating patient to a senior using the NEWS2 thresholds`,
    `Write discharge summaries, referral letters and death documentation that are accurate, complete and useful to the receiving clinician`,
    `Correct records, make late entries, protect confidentiality and handle electronic and phone-based clinical information lawfully and safely`,
    `Adapt documentation practice to resource-limited settings with paper records, intermittent power and delayed laboratory reporting`,
  ],

  sections: [
    {
      title: `Why Documentation Matters`,
      content: `The medical record is the shared memory of the team. A patient admitted on Friday night may be seen by six or more doctors before the consultant ward round on Monday. If the clerking is thorough, each of them starts from the same information and can see how the picture has changed. If it is thin, each starts from scratch, repeats questions, repeats investigations and may miss the one finding that mattered, such as an allergy, an anticoagulant or a previous difficult airway.

Good documentation is also good thinking. Writing "Impression: ?appendicitis" forces you to rank alternatives, and writing a plan forces you to decide what will happen next and who will do it. Many house officers discover a gap in their own assessment only when they try to write the plan and realise they have not examined the hernial orifices or checked a pregnancy test.`,
      subsections: [
        {
          title: `The five purposes of the record`,
          content: `1. Continuity of care: it tells the next clinician what has happened, what has been decided and what is outstanding.
2. Clinical reasoning: it records the basis for decisions so they can be reviewed, challenged and learned from.
3. Medicolegal evidence: it is the primary evidence of what was done, what was said and what the patient agreed to.
4. Audit, quality improvement and research: hospital audits, morbidity and mortality reviews and logbook data depend on accurate entries.
5. Administration and billing: health insurance claims, NHIA reimbursement and hospital statistics are drawn from the record.`,
        },
        {
          title: `The standards every entry must meet`,
          content: `Every entry in a patient's notes, paper or electronic, should meet these minimum standards, which are common to the MDCN Code of Medical Ethics, the Royal College of Surgeons' Good Surgical Practice and the record-keeping standards published by the Royal College of Physicians and the Professional Record Standards Body.

| Standard | What it means in practice |
| --- | --- |
| Identified | Patient's full name and hospital number on every sheet |
| Dated and timed | Date and 24-hour clock time of the entry, and of the event if different |
| Attributable | Your printed name, designation, signature and MDCN registration or staff number |
| Legible | Written in black ink in block letters if your handwriting is poor |
| Contemporaneous | Written at the time or as soon as possible afterwards |
| Factual | Observations and quotations, not opinions about character |
| Complete | Includes relevant negatives, decisions, and who was informed |
| Unaltered | Errors struck through with a single line, initialled and dated, never obliterated |

A useful test is to ask whether a doctor who has never met the patient could, from your entry alone, understand what you found, what you thought and what you did, and could continue the care at 3 a.m. without telephoning you.`,
        },
        {
          title: `The legal and professional framework in Nigeria`,
          content: `Several sources of law and guidance apply to documentation in Nigeria.

- **MDCN Code of Medical Ethics in Nigeria**: requires practitioners to keep adequate records, to maintain confidentiality, and to obtain consent; failure to keep proper records can amount to professional misconduct before the Medical and Dental Practitioners Investigating Panel and Disciplinary Tribunal.
- **National Health Act 2014**: contains provisions on the patient's right to full knowledge of their condition and treatment options, informed consent, the duty to create and maintain health records, confidentiality and protection of those records.
- **Nigeria Data Protection Act 2023**: treats health data as sensitive personal data, and its principles of lawful purpose, minimisation and security apply to clinical photographs, electronic records and messaging.
- **Common law of negligence**: in a claim, the court will rely heavily on the contemporaneous record to decide what happened; where the record is silent, the court may conclude that the step was not taken.
- **Hospital policies**: UNTH and other teaching hospitals have their own policies on consent forms, medical records, clinical photography and confidentiality, which you must follow.

The phrase "if it was not documented, it was not done" is not strictly a rule of law, because a doctor can give evidence of usual practice, but in practice a missing entry is very difficult to overcome when memory and the patient's account disagree.`,
        },
      ],
    },
    {
      title: `Communication Failure and Patient Harm`,
      content: `Communication failure is one of the most consistently identified contributors to serious adverse events in hospitals. The World Health Organization included communication during patient handovers among its first patient safety solutions in 2007, and root-cause analyses of sentinel events by accrediting bodies in the United States have repeatedly listed communication breakdown among the leading root causes. In surgical patients, the typical stories are familiar: an allergy recorded in one place but not on the drug chart, an anticoagulant not stopped before surgery, a deteriorating patient whose early warning score was charted but not escalated, a pending result that nobody was told to chase, and a patient discharged without the general practitioner knowing about a new diagnosis.

The strongest evidence that structured documentation reduces harm comes from handover research. In the multicentre I-PASS study published in 2014, introducing a structured handover bundle in paediatric residency programmes was associated with a reduction in medical errors of about 23% and in preventable adverse events of about 30%, without lengthening handover time. Structured communication tools such as SBAR, adapted from the military, have been widely adopted for nurse-to-doctor and doctor-to-doctor calls.

Published Nigerian and West African data on documentation quality come mostly from single-centre audits of case notes, consent forms and death certificates. These audits have repeatedly reported incomplete entries, missing times and signatures, poor legibility and incomplete consent documentation, and they generally show improvement after education and the introduction of templates. The figures vary between hospitals and over time, so you should look for and contribute to the audits in your own department rather than rely on a single number.`,
      subsections: [
        {
          title: `Where information is lost`,
          content: `Information is most likely to be lost at transitions:

- Between the emergency room and the ward, when the patient arrives before the notes or the notes arrive without the results.
- Between day and night teams, at shift handover.
- Between the ward and theatre, and from theatre back to the ward.
- Between specialties, when a referral is made verbally or by phone message without a written entry.
- Between hospital and community, at discharge.

Each of these transitions has its own document (emergency clerking, handover sheet, theatre checklist, referral note, discharge summary). Treat each one as a safety barrier, not a formality.`,
        },
        {
          title: `Human factors behind poor records`,
          content: `Poor documentation is rarely laziness alone. Contributing factors include high workload, interruptions, fatigue at the end of a long call, unfamiliar forms, lack of templates, missing folders, and a culture where senior decisions are made verbally on the ward round and nobody is assigned to write them down. The practical answers are simple: one named person writes the ward round entry; templates prompt the essential items; handover happens at a fixed time and place; and the house officer is protected from avoidable interruptions while writing.`,
        },
      ],
    },
    {
      title: `The Surgical Clerking`,
      content: `The admission clerking is the foundation of the record. It is the baseline against which every later change is judged, and the document most often read in reviews of what went wrong. A surgical clerking follows the familiar medical sequence but places particular emphasis on the presenting problem, on anything that affects fitness for anaesthesia and surgery, and on the examination of the relevant system.

Start every clerking with the header: date, time, place of clerking (emergency room, ward, clinic), your name and grade, and the source of the history (patient, relative, referral letter). If the patient cannot give a history, say who did and how reliable they appear.`,
      subsections: [
        {
          title: `Structure of the clerking`,
          content: `| Section | Content to record |
| --- | --- |
| Biodata | Name, age, sex, hospital number, address, occupation, religion, next of kin and phone number |
| Presenting complaint | One to three complaints in the patient's words, each with duration |
| History of presenting complaint | Chronological story, SOCRATES for pain, relevant positives and negatives |
| Past surgical history | Operations, dates, where, complications, anaesthetic problems |
| Past medical history | Diabetes, hypertension, sickle cell disease, asthma, HIV, TB, epilepsy, bleeding disorders |
| Drug history | Every drug with dose, route and frequency, including herbal and over-the-counter remedies |
| Allergies | Agent and the actual reaction, or "no known drug allergies" |
| Family history | Bleeding disorders, anaesthetic problems, malignancy, sickle cell disease |
| Social history | Smoking, alcohol, occupation, home support, who will pay for care |
| Systems review | Brief review of each system, recording relevant negatives |
| Examination | General, vital signs, cardiorespiratory, the system of interest in detail |
| Summary | Two or three sentences that capture the case |
| Impression | Working diagnosis and ranked differential |
| Plan | Investigations, treatment, monitoring, referrals, who has been informed |

In Nigerian practice, "who will pay" is a genuine clinical question, because it determines whether investigations and drugs will be obtained on time. Record it tactfully and involve the social welfare unit early when needed.`,
        },
        {
          title: `History of presenting complaint and SOCRATES`,
          content: `The history of presenting complaint should read as a story in time order. For pain, SOCRATES is the standard checklist.

| Letter | Element | Example of a good entry |
| --- | --- | --- |
| S | Site | Started periumbilical, now right iliac fossa |
| O | Onset | Gradual over 6 hours, began at 22:00 yesterday |
| C | Character | Constant dull ache, now sharp |
| R | Radiation | None; no shoulder tip pain |
| A | Associations | Anorexia, two episodes of non-bilious vomiting, low-grade fever |
| T | Timing | Progressive, no relief since onset |
| E | Exacerbating or relieving | Worse on walking and coughing, better lying still |
| S | Severity | 8 out of 10 on a numeric rating scale |

Record relevant negatives explicitly: "no haematuria, no dysuria, last menstrual period 2 weeks ago, no vaginal discharge". A negative that was not asked cannot be assumed. For a lump use the equivalent structure (onset, growth, pain, discharge, change in colour, systemic symptoms). For a wound or ulcer record the mechanism, time of injury, contamination, first aid and tetanus status.`,
        },
        {
          title: `Drug and allergy history`,
          content: `The drug history is one of the most safety-critical parts of the clerking. Ask specifically about anticoagulants and antiplatelet agents, insulin and oral hypoglycaemics, antihypertensives, steroids, antiretroviral therapy, anticonvulsants, the oral contraceptive pill, and traditional or herbal preparations, which are commonly used and rarely volunteered. Write each drug with dose, route and frequency, and note when the last dose was taken, because this decides timing of surgery for anticoagulated and diabetic patients.

For allergies, record the agent and the nature of the reaction. "Penicillin allergy" is far less useful than "penicillin: generalised urticaria and lip swelling in 2019", which tells the prescriber that this was a true immediate-type reaction. Transfer every allergy to the front of the folder, the drug chart and the wristband if your hospital uses one. If the patient has no known allergies, write "NKDA" in full the first time ("no known drug allergies").`,
        },
        {
          title: `Examination: positives and relevant negatives`,
          content: `Begin with general appearance (ill or well, pallor, jaundice, cyanosis, dehydration, oedema, lymphadenopathy) and a complete set of vital signs with the time taken. Then examine the cardiovascular and respiratory systems briefly, and the system of interest in full. For the abdomen, record inspection (distension, scars, visible peristalsis), palpation (site of tenderness, guarding, rebound, masses, organomegaly), percussion, auscultation, the hernial orifices, external genitalia and a digital rectal examination when indicated, with a chaperone recorded by name.

Use diagrams freely. A labelled sketch of an abdomen, a hand or a body chart for burns or wounds is quicker and clearer than a paragraph. Measure lumps and wounds in centimetres with a ruler rather than comparing them with fruit. When a finding is uncertain, say so ("?mass in right iliac fossa, for senior review") rather than recording a definite finding you are unsure of.`,
        },
        {
          title: `Summary, impression and plan`,
          content: `The last part of the clerking is the one seniors read first. A good summary in two or three sentences captures age, sex, the key symptoms with duration, the critical examination findings and the most important background. For example: "24-year-old woman with 18 hours of periumbilical pain migrating to the right iliac fossa, anorexia and vomiting; febrile 37.9 °C, tachycardic 108, localised tenderness and guarding in the right iliac fossa; negative urine pregnancy test."

The impression lists the working diagnosis first, then the differentials ranked by likelihood and danger. The plan should be numbered and specific: investigations with the reason, fluids and drugs (cross-referenced to the chart), monitoring frequency, nil by mouth status, referrals, and the senior to whom the patient was presented, with the time. End with your name, grade, signature and registration number.`,
        },
      ],
    },
    {
      title: `Clerking in Special Situations`,
      content: `Not every patient can be clerked in the standard order. In the acutely ill, injured, very young, very old or pregnant patient, the structure changes to fit the situation, but the principle remains: record what you found, what you did and when.`,
      subsections: [
        {
          title: `Emergency and trauma documentation`,
          content: `In major trauma the primary survey comes before the history, and the documentation follows the same order: airway with cervical spine control, breathing, circulation with haemorrhage control, disability and exposure. Record findings and interventions against the time they occurred, for example "14:05 two 16G cannulae, 1 L warmed Ringer's lactate started", because the sequence and timing will matter at review. Use the AMPLE history (allergies, medications, past history, last meal, events) when time is short.

Record the Glasgow Coma Scale by component rather than as a total alone (for example E3 V4 M6), pupil size and reactivity, and neurovascular status distal to any limb injury, with the time. For wounds, record site, size, depth, contamination, tissue loss, and exposed structures. For hand injuries, record hand dominance, occupation, and the function of each flexor tendon and each digital nerve, because a missed tendon or nerve injury is a common cause of complaint and its absence from the first note cannot later be proved.`,
        },
        {
          title: `Burns documentation`,
          content: `Burns clerking needs specific content because it drives resuscitation:

- Time of injury (fluid calculations start from this time, not from arrival).
- Mechanism: flame, scald, contact, chemical, electrical, and whether in an enclosed space.
- Features of inhalation injury: facial burns, singed nasal hair, hoarse voice, carbonaceous sputum, stridor.
- Total body surface area on a Lund and Browder chart, excluding simple erythema, with the depth shaded.
- Circumferential burns and the state of distal circulation.
- Weight (measured or estimated), fluid formula used, volume given before arrival, and the target urine output.
- Tetanus status and any suspicion of non-accidental injury in a child, recorded factually.`,
        },
        {
          title: `Children`,
          content: `For children, record who gave the history and their relationship to the child. Include birth history where relevant, immunisation status, growth and weight (measured, because drug and fluid doses depend on it), feeding, and developmental milestones in younger children. Record the weight on the drug chart in kilograms. When the injury pattern or story raises the possibility of abuse, record the history exactly as given, in quotation marks, with the names of who was present, document injuries on a body chart with measurements, and inform the senior and the paediatric or social welfare team; do not confront the family or write conclusions you cannot support.`,
        },
        {
          title: `The elderly, pregnancy and the unconscious`,
          content: `In the elderly, record baseline function and cognition (what the patient could do before this illness), a full medication list, falls history, and a collateral history from family. Delirium is common; an abbreviated mental test score or similar screen at admission gives a baseline against which later confusion can be judged.

In any woman of reproductive age, record the last menstrual period and the result of a pregnancy test before imaging, anaesthesia or prescribing. In pregnancy, record gestation, and recognise that normal physiological changes (tachycardia, lower blood pressure, raised white cell count) alter the interpretation of vital signs.

For the unconscious or confused patient, record the source of each piece of information, the GCS components, and the attempts made to contact the next of kin, with the time and the number called.`,
        },
      ],
    },
    {
      title: `Admission Orders, Drug Charts and Requests`,
      content: `Orders are the part of the record that other staff act on directly, often without speaking to you. A nurse will give exactly what you write on the drug chart, and a laboratory will perform exactly what you request. Ambiguity in these documents translates directly into error.`,
      subsections: [
        {
          title: `Writing safe prescriptions`,
          content: `Each prescription on the drug chart should include the patient's identifiers and weight, the generic drug name in capitals, the dose with unit, the route, the frequency or exact times, the start date, the indication and review or stop date for antibiotics, and your signature and printed name. Write "micrograms" and "units" in full. Record allergies on every chart.

| Unsafe practice | Why it is dangerous | Write instead |
| --- | --- | --- |
| "U" or "IU" for units | Misread as 0 or 4, tenfold overdose | units |
| "µg" or "mcg" | Misread as mg, thousandfold overdose | micrograms |
| Trailing zero "5.0 mg" | Misread as 50 mg | 5 mg |
| Missing leading zero ".5 mg" | Misread as 5 mg | 0.5 mg |
| "OD" or "QD" | Confused with right eye or four times daily | once daily |
| Brand names only | Duplication with generic, unfamiliar to staff | generic name |
| "PRN" without indication or limit | Unlimited, unfocused dosing | indication and maximum in 24 hours |

When you change a prescription, do not overwrite the old one. Cross it out with a single line, sign and date the cancellation, and write the new prescription as a new entry.`,
        },
        {
          title: `Fluid, monitoring and nursing orders`,
          content: `Admission orders should state nil by mouth or diet status, intravenous fluid type, volume and rate, the frequency of observations (for example hourly for the first 4 hours, then 4-hourly), fluid balance charting, urine output targets with the threshold for calling a doctor, wound and drain care, positioning, and venous thromboembolism prophylaxis decisions with the risk assessment. A good order includes the trigger for escalation, for example "call the doctor if urine output is below 0.5 mL/kg/h for 2 consecutive hours or the NEWS2 score is 5 or more".`,
        },
        {
          title: `Investigation requests`,
          content: `Request forms are clinical documents. A request that says only "FBC, E/U/Cr" with no clinical details may be processed, but a request for imaging without clinical information may be rejected or reported poorly. Include the patient's identifiers, ward, the clinical question ("? free air under diaphragm, suspected perforated peptic ulcer"), relevant history such as pregnancy, renal function before contrast, and your name and contact number. Record in the notes what was requested, and when results return, write them in the notes with the date and time and your interpretation. A result that is filed without an entry has not been acted on.`,
        },
      ],
    },
    {
      title: `Progress Notes and Ward Round Entries`,
      content: `Progress notes record the trajectory of the illness. Each day, and whenever anything significant happens, there should be an entry that tells the reader how the patient is, what has changed, what the team thinks and what will happen next. The most widely used structure is SOAP, which derives from Lawrence Weed's problem-oriented medical record described in 1968.`,
      subsections: [
        {
          title: `The SOAP structure`,
          content: `| Component | Content | Example |
| --- | --- | --- |
| Subjective | Symptoms and concerns in the patient's words | "Pain much better, passed flatus overnight" |
| Objective | Vital signs, examination, charts, results | T 36.8 °C, HR 82, BP 124/78, NEWS2 0; abdomen soft, wound dry; urine 1.2 L/24 h; Hb 11.8 g/dL |
| Assessment | Your interpretation of the data | Day 2 after open appendicectomy, recovering as expected |
| Plan | Specific actions, who and when | Free fluids then light diet; stop IV fluids once drinking; oral analgesia; review wound tomorrow; discharge if tolerating diet |

The assessment is the part most often missing. A list of observations without an interpretation leaves the reader to do your thinking. State clearly whether the patient is improving, stable or deteriorating, and why.`,
        },
        {
          title: `Problem-oriented notes for complex patients`,
          content: `When a patient has several active problems, a single SOAP block becomes confusing. Use a numbered problem list and write a short assessment and plan for each, for example:

1. Necrotising fasciitis of the left thigh, day 3 after debridement: wound clean, no further necrosis; plan dressing change under analgesia, relook in theatre if new necrosis.
2. Type 2 diabetes: capillary glucose 9–14 mmol/L on sliding scale; plan convert to basal insulin, diabetic team review.
3. Acute kidney injury: creatinine falling from 210 to 160 micromol/L; plan continue fluids, repeat in 24 hours, avoid nephrotoxins.
4. Nutrition: eating poorly; plan dietitian referral, high-protein supplements.

This format ensures that the background problems, which are often what kill surgical patients, are reviewed every day rather than only when they become an emergency.`,
        },
        {
          title: `The ward round entry`,
          content: `On the consultant or registrar ward round, one person should write the entry while the senior examines and decides. Head the entry with the date, time, and the name and grade of the senior leading the round ("WR Dr A, consultant"). Record the key findings, the senior's assessment and the decisions, including decisions not to do something, and end with a numbered list of tasks. After the round, convert this list into your job list and tick off each task in the notes as it is done, with the time.

If a senior gives an instruction you are unsure about, ask for clarification on the round and record the clarified version. If you disagree with a plan on safety grounds, discuss it respectfully and record the discussion factually.`,
        },
        {
          title: `Event notes and out-of-hours reviews`,
          content: `When you are called to see a patient, write an entry even if nothing needs to change. State who called you and why, the time you saw the patient, your findings including the NEWS2 score, your assessment, what you did, who you discussed the patient with, and the plan including when the patient should be reviewed again. A note that says only "seen, for observation" gives no protection to you or the patient. A note that says "Called 02:10 by nurse for HR 118. Seen 02:20. Alert, pain 7/10, wound dry, abdomen soft, no bleeding, NEWS2 score 2 (heart rate alone). Impression: uncontrolled pain. Plan: IV paracetamol 1 g given, morphine as charted, repeat observations at 03:00, call if HR above 120 or NEWS2 5 or more" shows clear reasoning.`,
        },
      ],
    },
    {
      title: `Operation and Procedure Notes`,
      content: `The operation note is written by the operating surgeon or a delegated member of the team immediately after the procedure, before the patient leaves the theatre suite where possible. It guides the immediate post-operative care and is the only permanent record of what was found and done. House officers often write the note when assisting, and must therefore know its contents; the operating surgeon remains responsible for checking and countersigning it.`,
      subsections: [
        {
          title: `Contents of the operation note`,
          content: `The Royal College of Surgeons of England's Good Surgical Practice sets out the minimum content, which is widely used as a standard:

| Item | Notes |
| --- | --- |
| Date and time | Start and finish times |
| Personnel | Operating surgeon, assistant(s), anaesthetist |
| Procedure | Name of the operation performed, and whether elective or emergency |
| Anaesthesia | Type: general, spinal, regional block, local |
| Incision | Site and type |
| Findings | Operative diagnosis and relevant findings |
| Procedure detail | What was done, including any problems or complications |
| Extra procedures | Any additional procedure and the reason |
| Tissue | Tissue removed, added or altered, and specimens sent |
| Implants | Identification of prostheses or implants used, with serial numbers |
| Closure | Technique and suture material |
| Blood loss | Estimated blood loss and transfusion given |
| Prophylaxis | Antibiotic and thromboembolism prophylaxis where applicable |
| Post-operative care | Detailed instructions |
| Signature | Name and signature of the person writing the note |

For plastic surgery cases, add the flap or graft type, donor site and its dressing, positioning instructions, flap monitoring instructions and the frequency of checks.`,
        },
        {
          title: `Pre-operative checklist and the WHO checklist`,
          content: `Before a patient goes to theatre, the house officer is usually responsible for making sure the folder is complete. A missing item discovered in the anaesthetic room causes cancellation or, worse, an unsafe operation. A practical pre-operative check, recorded in the notes or on the ward checklist, covers:

- Identity: the wristband or label matches the folder, and the patient confirms name and date of birth.
- Consent: form signed by the patient and by a person competent to perform the procedure, with the procedure written in full without abbreviations and the side written as a word ("left", never "L").
- Site marking: the operative site marked by the operating surgeon, or a delegated member of the team who will be present, for any procedure with laterality, multiple structures or levels.
- Fasting time, and the time of the last dose of any anticoagulant, antiplatelet, insulin or oral hypoglycaemic.
- Investigations and blood: results filed and written in the notes, blood group and crossmatch or group-and-save, and the number of units available.
- Allergies, a pregnancy test where relevant, the VTE risk assessment and the anaesthetic review.

In theatre, the WHO Surgical Safety Checklist (sign in before induction, time out before incision, sign out before the patient leaves the room) is completed by the whole team and filed in the folder. In the eight-hospital study reported by Haynes and colleagues in 2009, which included hospitals in low- and middle-income countries, introduction of the checklist was associated with a fall in in-hospital deaths from 1.5% to 0.8% and in major complications from 11.0% to 7.0%, although later work has shown that the benefit depends on how faithfully the checklist is used. A checklist ticked without the team actually pausing gives false reassurance and a misleading record.`,
        },
        {
          title: `Post-operative orders`,
          content: `Post-operative orders translate the operation into ward care. They should state observation frequency, fluid prescription, analgesia, antiemetics, antibiotics with duration, thromboprophylaxis with timing relative to any neuraxial block, drain and catheter management, diet, mobilisation, wound care, investigations needed (for example haemoglobin the next morning), and specific warning signs that should prompt a call. For free and pedicled flaps, specify colour, capillary refill, temperature and Doppler checks with frequency and the person to call if they change.`,
        },
        {
          title: `Procedure notes for ward procedures`,
          content: `Every invasive ward procedure deserves a short note. For urethral catheterisation, record the indication, consent, aseptic technique, catheter type and size, balloon volume, residual volume drained and any difficulty. For a chest drain, record indication, consent, site, ultrasound guidance if used, local anaesthetic and dose, drain size, what drained, whether it swings and bubbles, the check radiograph, and complications. For a peripheral cannula, many hospitals use a sticker or chart with the date of insertion, site and size, which supports daily review and timely removal. For lumbar puncture, arterial blood gas, nasogastric tube insertion and wound suturing, the same principle applies: indication, consent, technique, outcome, complications and plan.`,
        },
      ],
    },
    {
      title: `Informed Consent: Principles`,
      content: `Consent is the legal and ethical expression of the patient's right to decide what happens to their own body. Touching a patient without valid consent, outside an emergency, can amount to battery in civil law, and failing to give adequate information can amount to negligence. More importantly, consent is a process of shared decision-making in which the clinician brings knowledge of the condition and treatments and the patient brings knowledge of their own values, circumstances and priorities. The signed form is only evidence that this process happened; it is not the consent itself.`,
      subsections: [
        {
          title: `Elements of valid consent`,
          content: `For consent to be valid, three conditions must be met.

| Element | Meaning | How to document it |
| --- | --- | --- |
| Capacity | The patient can make this particular decision at this time | Record your capacity assessment if there is any doubt |
| Information | The patient has been given the information a reasonable person in their position, and this particular patient, would want | Record what was discussed: diagnosis, procedure, benefits, material risks, alternatives including no treatment |
| Voluntariness | The decision is free from coercion or undue pressure | Record that the patient had time to ask questions and was not pressured |

Consent may be expressed (written or verbal) or implied (a patient holding out an arm for a blood sample). Written consent is expected for surgery, anaesthesia, procedures with significant risk, research, and clinical photography for teaching or publication.`,
        },
        {
          title: `What information must be given`,
          content: `The legal standard of disclosure has moved from what a responsible body of doctors would tell the patient (the Bolam approach) to what this patient would want to know. In Montgomery v Lanarkshire Health Board (2015), the UK Supreme Court held that a doctor must take reasonable care to ensure that the patient is aware of any material risks and of reasonable alternatives. A risk is material if a reasonable person in the patient's position would attach significance to it, or if the doctor knows or should know that this particular patient would. Nigerian courts are not bound by English decisions, but they are often persuasive, and the National Health Act 2014 and the MDCN Code both emphasise the patient's right to full information.

In practice, the discussion should cover:

- The diagnosis and its likely course without treatment.
- The proposed procedure, what it involves, and the type of anaesthesia.
- The expected benefits and the likelihood of success.
- Common risks, even if minor, and serious risks, even if rare (death, disability, need for further surgery).
- Reasonable alternatives, including non-operative management and doing nothing.
- Who will perform the procedure, and the likely recovery and time off work.
- Any additional procedures that might become necessary, and the patient's wishes about them.
- The cost and payment arrangements, which in the Nigerian setting materially affect many decisions.`,
        },
        {
          title: `Autonomy and refusal in Nigerian law`,
          content: `An adult with capacity may refuse any treatment, even life-saving treatment, for reasons that seem irrational to the doctor. The Nigerian Supreme Court affirmed this principle in Medical and Dental Practitioners Disciplinary Tribunal v Okonkwo (2001), a case concerning an adult Jehovah's Witness patient who refused blood transfusion, holding that a competent adult's refusal must be respected.

When a patient refuses a recommended treatment, record that capacity was present, the information given including the likely consequences of refusal, the patient's reasons if offered, the alternatives offered, that the patient may change their mind, and the senior who was informed. Ask the patient to sign a refusal form if your hospital uses one, but the note is the essential record.`,
        },
        {
          title: `Who should obtain consent`,
          content: `Consent should be obtained by the person performing the procedure, or by someone who is trained and competent to perform it, or who has been specifically trained to obtain consent for it and knows its risks and alternatives in detail. A house officer may obtain consent for procedures within their own competence, such as cannulation, catheterisation and simple wound suturing, but should not take consent for operations such as hernia repair, laparotomy or flap reconstruction that they cannot perform. If you are asked to "go and consent the patient for theatre", politely explain that you cannot answer the patient's questions adequately and ask the registrar or consultant to do it, or to supervise you directly. Consent taken by someone who cannot answer the patient's questions may not be valid.`,
        },
      ],
    },
    {
      title: `Capacity and Consent in Special Groups`,
      content: `Capacity is the ability to make a specific decision at a specific time. Every adult is presumed to have capacity until shown otherwise. Capacity is decision-specific (a patient may be able to consent to a blood test but not to an amputation) and time-specific (it may fluctuate with sepsis, hypoglycaemia, drugs or alcohol). Nigeria has no single statute that sets out a capacity test in the detail of England's Mental Capacity Act 2005, and teaching hospitals generally apply the same functional common-law approach.`,
      subsections: [
        {
          title: `Assessing and recording capacity`,
          content: `The functional test asks whether the patient can:

1. Understand the information relevant to the decision.
2. Retain that information long enough to make the decision.
3. Use or weigh that information as part of the decision-making process.
4. Communicate the decision by any means.

Before concluding that capacity is absent, take all practicable steps to help the patient: use their own language and an interpreter, treat reversible causes such as hypoxia or hypoglycaemia, choose the time of day when they are most alert, and use simple explanations and diagrams. Record each limb of the test, the steps taken to help, and your conclusion. An unwise decision is not, by itself, evidence of lack of capacity.`,
        },
        {
          title: `Patients who lack capacity`,
          content: `If an adult lacks capacity and the matter is urgent, treatment necessary to save life or prevent serious deterioration may be given in the patient's best interests under the common-law doctrine of necessity. Limit treatment to what cannot reasonably wait until capacity returns. In Nigerian culture, families expect to be involved and are often essential sources of information about the patient's values, and their views should be sought and recorded; but in law a relative does not automatically have the power to consent for another adult. Record who was consulted, the reasoning behind the best-interests decision, and the senior who agreed. A known, valid advance refusal of a specific treatment, such as blood by a Jehovah's Witness, should be respected.`,
        },
        {
          title: `Children and young people`,
          content: `Under the Child Rights Act 2003, which most but not all states have domesticated, a child is a person under 18 years of age, and consent for treatment of a child is normally given by a parent or legal guardian. Even so, explain the procedure to the child in terms they can understand and record their assent or objection. English law recognises that a sufficiently mature child under 16 may consent (Gillick competence), but the position in Nigerian law is less settled, so involve a senior and the hospital's legal or ethics advisers when an older child's wishes conflict with the parents'.

In an emergency where delay would endanger the child's life or health and no parent can be found, give the treatment needed and document the urgency and the attempts to contact the parents. When parents refuse life-saving treatment such as blood for a child, the senior should be involved immediately, and the hospital may seek a court order; record every discussion carefully.`,
        },
        {
          title: `Pregnancy, interpreters and literacy`,
          content: `A pregnant woman with capacity makes her own decisions about her own body, including decisions that affect the fetus; consent discussions in pregnancy should cover risks to both mother and fetus and be recorded fully.

Many patients in Enugu are more comfortable in Igbo or Pidgin than in English, and some cannot read the consent form. Use a trained interpreter where possible rather than a child or a person with an interest in the decision, record the interpreter's name and relationship, and record that the form was read to the patient in their language. A thumbprint is an acceptable mark for a patient who cannot sign, provided a witness confirms that the content was explained.`,
        },
        {
          title: `Clinical photography and recordings`,
          content: `Clinical photographs are part of the medical record, and in plastic surgery they are essential for planning, monitoring wounds and flaps, and teaching. Consent for photography should specify the purpose: the clinical record only, teaching within the hospital, or publication. Consent for one purpose does not cover another, and publication requires explicit written consent, with extra care for identifiable faces, genitalia and children.

Photographs should be stored on hospital systems or approved secure applications, not left indefinitely on personal phones or shared in group chats. If you must take a photograph on a personal device for urgent clinical advice, obtain consent, send it only to the clinician who needs it, transfer it to the record, and delete it from your device and the chat. The Nigeria Data Protection Act 2023 treats such images as sensitive personal data.`,
        },
      ],
    },
    {
      title: `Clinical Handover`,
      content: `Handover is the transfer of professional responsibility and accountability for some or all aspects of a patient's care to another person or team. It happens at every shift change, at every transfer between areas, and whenever you call a senior or another team. Poor handover is a recognised cause of delayed diagnosis, missed results and failure to rescue the deteriorating patient. Structured handover tools work because they impose a predictable order, so the receiver knows what is coming and notices when something is missing.`,
      subsections: [
        {
          title: `SBAR, ISBAR and I-PASS`,
          content: `| Tool | Components | Best use |
| --- | --- | --- |
| SBAR | Situation, Background, Assessment, Recommendation | Calling a senior or another team about one patient |
| ISBAR | Identify (yourself and the patient), then SBAR | Telephone calls where the receiver does not know you |
| I-PASS | Illness severity, Patient summary, Action list, Situation awareness and contingency planning, Synthesis by receiver | Shift-to-shift handover of a list of patients |

I-PASS adds two features that SBAR lacks: an explicit statement of how sick the patient is (stable, watcher or unstable) and a synthesis step in which the receiver summarises back what they have heard. The read-back catches misunderstandings before they cause harm.`,
        },
        {
          title: `Shift-to-shift handover`,
          content: `A safe shift handover has four features.

- **A fixed time and place**: the whole team meets, ideally face to face, away from distractions.
- **A written or printed list**: each patient's name, hospital number, ward and bed, age, diagnosis, operation and day, resuscitation status, and outstanding tasks.
- **Prioritisation**: unstable patients first, then "watchers", then new admissions, then stable patients.
- **Contingency plans**: "if her urine output stays below 30 mL/h after a 500 mL bolus, start a catheter output chart and call the registrar", rather than "please keep an eye on her".

Hand over specific tasks, not vague hopes: "chase the 18:00 potassium on bed 12; if 6.0 mmol/L or above, do an ECG, inform the registrar and treat as per the hyperkalaemia protocol" is a task; "check bloods" is not. The receiver should confirm the list and ask questions. Record in the notes of any patient whose care plan changes overnight.`,
        },
        {
          title: `Calling a senior: escalation with SBAR`,
          content: `Plan the call before you dial. Have the notes, the observation chart, the drug chart and the latest results in front of you. An example of a well-structured call:

- **Situation**: "This is Dr B, house officer on the surgical ward. I am calling about Mrs C, 58, bed 4, day 1 after laparotomy. I am worried she is becoming septic. Her NEWS2 score is 13."
- **Background**: "She had a laparotomy for perforated duodenal ulcer yesterday. She has been stable until 2 hours ago."
- **Assessment**: "Temperature 38.9 °C, heart rate 124, blood pressure 92/58, respiratory rate 26, saturation 93% on air, new confusion. The abdomen is more distended. Urine output 10 mL in 2 hours."
- **Recommendation**: "I have started oxygen, taken cultures and lactate, and given a fluid bolus. I need you to come and review her within 30 minutes. Should I start broad-spectrum antibiotics now?"

Then record the call: time, who you spoke to, what you said, the advice given and the agreed time of review. If the senior does not come and the patient worsens, call again and escalate further up the chain; record each call.`,
        },
        {
          title: `NEWS2 and red flags at handover`,
          content: `The Royal College of Physicians' National Early Warning Score 2 aggregates respiratory rate, oxygen saturation, supplemental oxygen, temperature, systolic blood pressure, heart rate and level of consciousness (including new confusion).

| NEWS2 | Clinical risk | Response |
| --- | --- | --- |
| 0–4 | Low | Ward-based response by the nurse; observations 12-hourly at a score of 0, at least 4–6-hourly at 1–4 |
| Single parameter scoring 3 | Low to medium | Urgent ward-based review by a doctor |
| 5–6 | Medium | Urgent review by a clinician competent in acute illness |
| 7 or more | High | Emergency assessment by a critical care competent team, consider transfer |

At handover, specifically name every patient with a score of 5 or more, any score that is rising, new confusion, low urine output, uncontrolled bleeding, a pending critical result, a patient awaiting theatre or a senior review, and any patient whose resuscitation status has been discussed. Many units in resource-limited settings chart observations less often than ideal, so a stable score on infrequent observations should be interpreted cautiously.`,
        },
      ],
    },
    {
      title: `Discharge, Referral and Death Documentation`,
      content: `The episode of care ends with documents that will be read by people who were not involved in it: the patient, the referring doctor, the general practitioner, other hospitals, insurers and, after a death, the family, the registrar of births and deaths and sometimes the police or coroner. These documents carry the hospital's account of what happened into the outside world.`,
      subsections: [
        {
          title: `The discharge summary`,
          content: `A discharge summary should be completed on the day of discharge and given to the patient, with a copy in the notes and to the referring clinician. It should include:

- Dates of admission and discharge, the consultant and specialty.
- Diagnosis, and the operation or procedures performed with dates.
- Key findings, investigations and histology, or a statement that histology is pending and who will follow it up.
- Complications during admission.
- Medicines on discharge, with changes from admission medicines clearly explained, including drugs stopped and why.
- Allergies and adverse reactions identified.
- Follow-up arrangements: clinic, date, wound review, removal of sutures or drains, dressing changes.
- Information given to the patient, including warning symptoms and how to seek help.
- Actions required of the receiving doctor, such as blood tests or dose adjustments.

A pending result at discharge is a known danger point. Name the person responsible for chasing it and record it in the summary.`,
        },
        {
          title: `Discharge against medical advice`,
          content: `Discharge against medical advice, often recorded as DAMA, is common in Nigerian hospitals, usually because of cost, a preference for traditional or spiritual treatment, or dissatisfaction with care. It is also a frequent source of later dispute, because the patient may return sicker or die at home. When a patient with capacity insists on leaving:

1. Find out the reason; a financial or social problem can sometimes be solved by the social welfare unit or a senior.
2. Assess and record capacity, as for any refusal of treatment.
3. Explain, in the patient's language, the diagnosis, the treatment still needed and the specific risks of leaving, and record what was said.
4. Inform the senior and record their involvement.
5. Reduce harm: give a discharge summary, prescriptions, wound care instructions, the warning signs and an open invitation to return.
6. Ask the patient, or the parent of a child, to sign the hospital's DAMA form; if they decline to sign, record that, witnessed by a nurse.

When parents want to remove a child against advice and the child's life or health is at serious risk, involve the senior at once, as for refusal of treatment. Never detain a competent adult against their will, and never withhold the discharge summary or prescriptions as a penalty for leaving.`,
        },
        {
          title: `Referral letters and inter-unit consults`,
          content: `When you refer a patient to another unit, the request should be written and specific. State who you are, the patient's identifiers and location, the relevant background, the reason for referral and the question you want answered, and the urgency. "Kindly review" does not tell the receiving team what you need. A better request is: "Kindly review this 45-year-old man with type 2 diabetes, day 2 after below-knee amputation, glucose 18–22 mmol/L despite sliding scale; we would be grateful for advice on a basal-bolus regimen." Record in the notes when the referral was made and how, and when the patient was seen.`,
        },
        {
          title: `Documentation around death`,
          content: `When a patient dies, the doctor who confirms death writes a note with the time of the call, the time of examination, the absence of a central pulse, heart sounds, respiratory effort and pupillary response over a period of observation (commonly at least 5 minutes), the time death was confirmed, who was present and whether the family has been informed. Record any implanted devices, and whether the death is likely to require reporting to the police or coroner, for example after trauma, violence, an unexplained death, or a death related to surgery or anaesthesia where local rules require it.

The medical certificate of cause of death follows the WHO international format: Part I lists the sequence of conditions leading directly to death, from the immediate cause (Ia) back to the underlying cause (the lowest line completed), and Part II lists other significant conditions contributing to death but not part of the sequence. Do not write modes of dying such as "cardiac arrest" or "cardiorespiratory failure" as the cause. Write "perforated duodenal ulcer" as the underlying cause, with "generalised peritonitis" and "septic shock" above it.`,
        },
        {
          title: `Do-not-attempt-resuscitation decisions`,
          content: `Decisions about cardiopulmonary resuscitation should be made by a senior clinician, discussed with the patient where possible and with the family, and recorded on the hospital's form and in the notes with the reasons, the people involved, the date and a review date. A DNACPR decision applies only to cardiopulmonary resuscitation; it does not mean withdrawing other treatment, and the notes should say which treatments continue. Make sure the decision is handed over explicitly at every shift change.`,
        },
      ],
    },
    {
      title: `Medicolegal Aspects of Records`,
      content: `Assume that every entry you make will one day be read aloud, by someone who wants to know whether the care was reasonable. Write factual, objective entries in professional language. Record what you saw, what the patient said (in quotation marks where it matters), what you did and why. Never write comments about patients' character, colleagues' competence or blame in the notes. If you disagree with a colleague's management, discuss it and use the appropriate reporting route, not the case notes.`,
      subsections: [
        {
          title: `Corrections, late entries and retrospective changes`,
          content: `Errors happen. Correct them openly:

- Draw a single line through the error so it remains legible, write "error" or "written in error", and add your initials, date and time.
- Never use correction fluid, overwrite, tear out pages or black out text.
- If you remember something after the event, write a new entry headed "Late entry", with the date and time of writing and the date and time of the event it refers to.
- Never alter or add to an existing entry after a complaint or adverse event has occurred, except as a clearly dated additional note.

Altering records to conceal what happened is professional misconduct, can be a criminal offence, and destroys the credibility of the whole record. Electronic systems keep an audit trail of every change, so any alteration can be detected.`,
        },
        {
          title: `Confidentiality and access`,
          content: `Information in the record is confidential. Share it with those involved in the patient's care on a need-to-know basis, and with others only with the patient's consent or where the law requires or allows it (for example a court order, notifiable diseases, or a serious risk of harm to others). Do not discuss patients in lifts, corridors or on social media, and do not leave folders open at the nurses' station.

Patients have a right to information about their health under the National Health Act 2014, and hospitals have procedures for releasing copies of records. Requests from lawyers, police and insurers should be directed through the medical records department and the hospital's legal unit, not answered informally by the house officer.`,
        },
        {
          title: `When something goes wrong`,
          content: `After an adverse event, first secure the patient's safety and inform your senior. Write a factual entry in the notes promptly: what happened, when, what was done, who was informed and the patient's condition. Do not speculate about causes or assign blame in the notes. Be open with the patient and family, guided by your senior, about what happened and what is being done; this duty of candour is consistent with the MDCN Code's emphasis on honesty. Complete the hospital's incident report form, which is a separate document from the case notes. If asked to write a statement for a review or a legal process, seek advice from your consultant and your medical defence organisation, base it on the record, and keep a copy.`,
        },
        {
          title: `Electronic records and messaging`,
          content: `Electronic records improve legibility and access but bring their own risks. Never share passwords or write in the record under another person's login. Log out when you leave a terminal. Be cautious with copy-and-paste and templates, which can propagate outdated findings ("abdomen soft, non-tender" copied forward for five days after the patient developed peritonitis). Every copied entry must be re-checked against today's findings.

Messaging applications are widely used for clinical communication in Nigerian hospitals because they are fast and free. If you use them, use the minimum identifying information, avoid sending identifiable photographs to group chats, transfer any decision made by message into the notes with the time and the sender, and never rely on a message being read as a substitute for a phone call in an emergency.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Many Nigerian hospitals still use paper folders, with records split between the emergency room, the ward, outpatients and theatre. Folders are lost, results come back on slips of paper or by telephone, and the electricity supply is intermittent. None of this reduces the standard of documentation expected; it increases the importance of simple, robust habits.`,
      subsections: [
        {
          title: `Paper records that work`,
          content: `- Put the patient's name and hospital number on every sheet, including continuation sheets and observation charts, so that a loose page can be refiled.
- Use a pre-printed clerking proforma or a stamp for common admissions (acute abdomen, trauma, burns, diabetic foot); proformas improve completeness, especially for negatives and allergies.
- Keep a results sheet at the front of the folder with dates and key values, so trends can be seen at a glance.
- File operation notes, consent forms and anaesthetic charts in the same place in every folder.
- When the folder cannot be found, start a temporary record clearly marked as such and merge it when the original is found; never delay urgent care for the folder.`,
        },
        {
          title: `Results by telephone and delayed reporting`,
          content: `When the laboratory telephones a critical result, write it in the notes immediately with the time, the name of the person who called, the value and units, and the action you took, and read the value back to the caller to confirm it. Where results take a day or more, record when samples were sent and check for results at a fixed time each day; a "results pending" list on the handover sheet prevents results from being forgotten. When a test cannot be done because the patient cannot pay or the reagent is unavailable, record this, because it explains a gap that might otherwise look like an omission.`,
        },
        {
          title: `Power cuts, night work and fatigue`,
          content: `Keep a pen and a torch. Write observations and decisions as you go rather than relying on memory at the end of a long call. If electronic systems are down, use paper downtime forms and transfer the information when systems return, marking the entries as transcribed. Fatigue degrades both handwriting and judgement; a short structured note written immediately is better than a long note written hours later from memory.`,
        },
        {
          title: `Audit and continuous improvement`,
          content: `Documentation is easily audited and improves when audited. Simple audits suitable for a house officer include the proportion of entries that are dated, timed and signed, completeness of allergy recording, completeness of operation notes against the RCS standard, the quality of consent forms, and the accuracy of death certificates. Present the results at the departmental audit meeting, agree changes such as a proforma or a sticker, and re-audit after a few months to close the loop.`,
        },
      ],
    },
  ],

  keyPoints: [
    `The medical record is clinical care, not paperwork: it carries the patient's story and plan across every change of doctor, and it is the main evidence of what was done.`,
    `Every entry must identify the patient and be dated, timed (24-hour clock), legible, signed, and include your printed name, grade and registration number.`,
    `A surgical clerking ends with a concise summary, a ranked differential and a numbered, specific plan, including the senior to whom the patient was presented.`,
    `Record allergies as agent plus reaction, and transfer them to the front of the folder and the drug chart; record anticoagulants and last doses explicitly.`,
    `Progress notes must contain an assessment: state whether the patient is improving, stable or deteriorating, and why; use a numbered problem list for complex patients.`,
    `Avoid dangerous abbreviations on drug charts: write "units" and "micrograms" in full, never use a trailing zero, always use a leading zero.`,
    `Valid consent needs capacity, adequate information including material risks and reasonable alternatives, and voluntariness; the form is evidence of the process, not the consent itself.`,
    `Capacity is decision-specific and time-specific; record each limb of the functional test, and remember that an unwise decision is not proof of incapacity.`,
    `A competent adult may refuse any treatment, including blood, as affirmed by the Nigerian Supreme Court in MDPDT v Okonkwo (2001); record the refusal and the information given.`,
    `House officers should take consent only for procedures they are competent to perform.`,
    `Use SBAR for escalation calls and a structured tool such as I-PASS for shift handover, with explicit contingency plans and a read-back by the receiver.`,
    `NEWS2 of 5–6 needs urgent review and 7 or more needs emergency assessment; name these patients and any pending critical results at handover.`,
    `Correct errors with a single line, initials, date and time; mark late entries as such; never alter records after an adverse event.`,
    `Clinical photographs are part of the record and sensitive personal data; consent must specify the purpose, and images must not remain on personal phones or group chats.`,
    `When a competent patient insists on discharge against medical advice, record capacity, the specific risks explained, the senior informed and the harm-reduction steps; never withhold the discharge summary.`,
  ],

  examTips: [
    `Be able to list the three elements of valid consent (capacity, information, voluntariness) and the four limbs of the functional capacity test (understand, retain, use or weigh, communicate).`,
    `Know the Montgomery test of materiality: what a reasonable person in the patient's position would consider significant, or what this particular patient would.`,
    `Know the minimum contents of an operation note and of a discharge summary; examiners like candidates who mention implants, specimens and post-operative instructions.`,
    `In SBAR questions, the "Recommendation" is what you want the receiver to do, often with a time frame, not a summary of the history.`,
    `Death certificate questions test whether you can distinguish the underlying cause (lowest line of Part I) from the mode of dying, which should not be written as the cause.`,
    `For questions on correcting records, the correct answer always preserves the original entry legibly and adds a dated, signed correction or late entry.`,
    `When a vignette describes a house officer asked to consent for a major operation, the safe answer is to decline and involve someone competent to perform the procedure.`,
  ],

  clinicalPearls: [
    `Write the summary before the plan: if you cannot summarise the case in three sentences, you have not yet understood it.`,
    `Record negatives that change management: "no anticoagulants", "LMP 2 weeks ago, pregnancy test negative", "no previous anaesthetic problems".`,
    `When a senior makes a decision by phone, write it in the notes immediately with the time and the senior's name; this protects both of you.`,
    `Before handing over, ask yourself which of your patients you would worry about if you were at home; make sure the night team knows those names first.`,
    `Draw it: a quick diagram of a wound, a hand injury or a burn on a body chart is clearer than a paragraph and is easy to compare the next day.`,
    `For hand injuries, test and record every flexor tendon and digital nerve at the first visit; a missed injury that was never recorded cannot be defended.`,
    `A result in the folder without a note means nobody has acted on it; write every important result and your response in the progress notes.`,
    `When taking consent through an interpreter, record the interpreter's name and relationship to the patient, and avoid using children as interpreters.`,
  ],

  commonMistakes: [
    `Writing undated, untimed or unsigned entries, or signing without printing a name and registration number.`,
    `Recording "allergic to penicillin" without the reaction, or recording an allergy in the clerking but not on the drug chart.`,
    `Progress notes that list observations without any assessment or plan, or that copy forward yesterday's examination without re-examining the patient.`,
    `Taking consent for an operation the house officer cannot perform, and recording only "risks explained" without stating which risks.`,
    `Asking a relative to "consent" for a competent adult, or treating an incapacitated adult on a relative's signature alone without a documented best-interests decision.`,
    `Handover that says "keep an eye on bed 7" instead of a specific contingency plan, and forgetting to hand over pending critical results.`,
    `Using correction fluid or overwriting an entry, or adding to notes after a complaint without marking the addition as a late entry.`,
    `Writing "cardiorespiratory arrest" as the cause of death, or leaving the underlying cause off the certificate.`,
    `Sharing identifiable clinical photographs in WhatsApp groups and leaving them on a personal phone.`,
  ],

  references: [
    `Medical and Dental Council of Nigeria. Code of Medical Ethics in Nigeria. Abuja: MDCN; 2008.`,
    `Federal Republic of Nigeria. National Health Act, 2014. Official Gazette.`,
    `Federal Republic of Nigeria. Nigeria Data Protection Act, 2023.`,
    `Royal College of Surgeons of England. Good Surgical Practice. London: RCS England; 2014.`,
    `General Medical Council. Decision making and consent. London: GMC; 2020.`,
    `Montgomery v Lanarkshire Health Board [2015] UKSC 11.`,
    `Medical and Dental Practitioners Disciplinary Tribunal v Okonkwo (2001) 7 NWLR (Pt 711) 206, Supreme Court of Nigeria.`,
    `Weed LL. Medical records that guide and teach. N Engl J Med 1968;278:593–600 and 652–657.`,
    `Starmer AJ, Spector ND, Srivastava R, et al. Changes in medical errors after implementation of a handoff program. N Engl J Med 2014;371:1803–1812.`,
    `Haynes AB, Weiser TG, Berry WR, et al. A surgical safety checklist to reduce morbidity and mortality in a global population. N Engl J Med 2009;360:491–499.`,
    `Haig KM, Sutton S, Whittington J. SBAR: a shared mental model for improving communication between clinicians. Jt Comm J Qual Patient Saf 2006;32:167–175.`,
    `World Health Organization Collaborating Centre for Patient Safety Solutions. Communication during patient hand-overs. Patient Safety Solutions, volume 1, solution 3. Geneva: WHO; 2007.`,
    `Royal College of Physicians. National Early Warning Score (NEWS) 2: standardising the assessment of acute-illness severity in the NHS. London: RCP; 2017.`,
    `Royal College of Physicians Health Informatics Unit and Professional Record Standards Body. Standards for the clinical structure and content of patient records. London: RCP; 2013.`,
    `World Health Organization. International Statistical Classification of Diseases and Related Health Problems, 10th revision, volume 2: instruction manual (rules for certification of cause of death). Geneva: WHO.`,
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
  ],

  selfAssessment: [
    {
      id: `q1`,
      question: `A house officer reviews a post-operative patient at 03:00 for tachycardia, finds uncontrolled pain, gives analgesia and returns to bed without writing anything. The patient deteriorates later in the morning and the consultant asks what happened overnight. Which statement best describes the significance of the missing entry?`,
      options: [
        `It does not matter, because the nursing observation chart records the heart rate`,
        `It removes the main evidence of the assessment and reasoning, and the next team cannot know what was found, done or planned`,
        `It matters only if the patient later makes a formal complaint`,
        `It can be fully corrected by adding the note into the 03:00 space the next day without comment`,
        `It is acceptable because verbal handover to the morning team will cover it`,
      ],
      correctAnswer: 1,
      explanation: `An event note records who called, what was found, the assessment, what was done and the plan, so the next clinician can judge change and continue care. Without it, the reasoning is lost and the review cannot be evidenced. The observation chart records numbers, not assessment or decisions. Documentation is a clinical duty, not just a defence against complaints. Inserting the note into the old time slot without marking it as a late entry is an improper retrospective alteration. Verbal handover is easily forgotten and is no substitute for the record.`,
    },
    {
      id: `q2`,
      question: `A 34-year-old man is admitted with acute cholecystitis. When asked about allergies he says he "reacts to penicillin". Which entry is most useful and safe?`,
      options: [
        `"Allergies: penicillin" in the clerking only`,
        `"NKDA" because the reaction is uncertain`,
        `"Penicillin allergy: avoid all antibiotics" on the drug chart`,
        `"Penicillin: generalised itchy rash and lip swelling within an hour of oral amoxicillin, 2021" in the clerking, on the front of the folder and on the drug chart`,
        `"Penicillin intolerance" in the nursing notes, to be clarified later`,
      ],
      correctAnswer: 3,
      explanation: `Recording the agent, the nature of the reaction and its timing tells prescribers that this was probably a true immediate-type allergy, and transferring it to the folder front and drug chart makes it visible wherever drugs are prescribed. Writing the allergy in the clerking alone hides it from the person prescribing. Writing NKDA is false and dangerous. Avoiding all antibiotics is incorrect and could deny necessary treatment. "Intolerance" in nursing notes understates the reaction and will not be seen by prescribers.`,
    },
    {
      id: `q3`,
      question: `A house officer writes the following progress note: "Day 3 post laparotomy. T 38.4 °C, HR 112, RR 22, abdomen distended, wound red, urine 400 mL in 24 hours. Continue current management." What is the most important deficiency?`,
      options: [
        `There is no assessment of what the abnormal findings mean, and the plan does not respond to them`,
        `The temperature should be written in Fahrenheit`,
        `The subjective section is missing, which makes the note invalid`,
        `It should not mention the urine output, which belongs on the fluid chart`,
        `It should be written by the nurse rather than the doctor`,
      ],
      correctAnswer: 0,
      explanation: `The note records fever, tachycardia, distension, an inflamed wound and oliguria, which together suggest sepsis such as wound infection or anastomotic leak, yet there is no assessment and the plan is "continue". The assessment is the most frequently missing and most important part of the SOAP note. A missing subjective section is a weakness but does not invalidate the note and is less dangerous than an absent assessment. Units in Celsius are standard. Urine output belongs in the note as well as on the chart.`,
    },
    {
      id: `q4`,
      question: `On a drug chart a house officer writes "Insulin soluble 10 U subcut" and "Morphine 5.0 mg IV". Which is the safest correction?`,
      options: [
        `Leave both, because nurses are familiar with these conventions`,
        `Change "U" to "IU" and leave the morphine unchanged`,
        `Overwrite the existing entries carefully in darker ink`,
        `Use correction fluid and rewrite both lines`,
        `Cancel both entries with a single line, sign and date, and rewrite them as "10 units" and "5 mg" with route and frequency`,
      ],
      correctAnswer: 4,
      explanation: `"U" can be misread as 0, turning 10 U into 100, and the trailing zero in "5.0 mg" can be misread as 50 mg; both are classic causes of tenfold overdose. The safe correction is to cancel each entry with a single line, sign and date the cancellation, and write new prescriptions with "units" in full and no trailing zero. "IU" carries a similar misreading risk. Overwriting and correction fluid obscure the original and create further ambiguity. Relying on familiarity ignores well-documented error mechanisms.`,
    },
    {
      id: `q5`,
      question: `A registrar asks a house officer to "go and consent bed 6 for a laparotomy tomorrow". The house officer has never performed a laparotomy and cannot explain the specific risks of the planned anastomosis. What is the most appropriate response?`,
      options: [
        `Obtain the signature on the form, since the registrar will explain details in theatre`,
        `Ask the patient's husband to sign the form on her behalf`,
        `Explain to the registrar that they cannot answer the patient's questions adequately, and ask the registrar to take consent or supervise directly`,
        `Give the patient the hospital leaflet and ask her to sign once she has read it`,
        `Defer consent until the patient is in the anaesthetic room`,
      ],
      correctAnswer: 2,
      explanation: `Consent should be taken by someone who can perform the procedure or is trained to explain its risks, benefits and alternatives and answer questions. A house officer who cannot do this should decline politely and involve someone competent. A signature without an adequate discussion is not valid consent. A husband cannot consent for a competent adult woman. A leaflet supports, but does not replace, the discussion. Consent in the anaesthetic room is rushed and pressured, undermining voluntariness and the opportunity to reflect.`,
    },
    {
      id: `q6`,
      question: `A 52-year-old woman needs a split-thickness skin graft to a leg ulcer. She asks whether there is a chance she will need another operation. The surgeon knows that graft loss requiring regrafting occurs in a minority of cases. Under the Montgomery approach, why must this risk be discussed?`,
      options: [
        `Because a reasonable person in her position would attach significance to it, and she has specifically asked about further surgery`,
        `Because all risks above 1% must be disclosed regardless of the patient's circumstances`,
        `Because a responsible body of surgeons would always mention it`,
        `Because disclosure of every possible risk, however trivial, is legally required`,
        `Because the consent form lists it as a standard risk`,
      ],
      correctAnswer: 0,
      explanation: `Montgomery defines a material risk as one to which a reasonable person in the patient's position would attach significance, or which the doctor knows or should know this patient would consider significant. Her direct question makes this risk plainly material. There is no fixed percentage threshold in law. The Bolam test of what a responsible body of doctors would say no longer governs disclosure in the UK. Disclosing every trivial risk is not required and may confuse. A pre-printed list does not replace a tailored discussion.`,
    },
    {
      id: `q7`,
      question: `A 40-year-old Jehovah's Witness with full capacity, booked for excision of a large vascular soft-tissue tumour, refuses blood transfusion under any circumstances. What is the correct course of action?`,
      options: [
        `Ask the family to override the refusal by signing a separate consent`,
        `Proceed and transfuse if life is threatened, as necessity overrides refusal`,
        `Respect the refusal, document capacity, the information given including risks of refusal, the alternatives discussed and the senior involved`,
        `Cancel the operation, because surgery without the option of transfusion is unlawful`,
        `Refer to the police for a court order before proceeding`,
      ],
      correctAnswer: 2,
      explanation: `A competent adult may refuse any treatment, including life-saving blood, and the Nigerian Supreme Court affirmed this in MDPDT v Okonkwo (2001). The team should respect the refusal, document capacity, the consequences explained, blood-sparing alternatives and the senior's involvement. Relatives cannot override a competent adult. Necessity applies only where the patient lacks capacity and has no valid advance refusal. Surgery without transfusion is lawful if the risk is accepted and the team agrees to proceed. Police involvement is inappropriate.`,
    },
    {
      id: `q8`,
      question: `A 68-year-old man with sepsis from a diabetic foot is confused and keeps saying he does not want his leg cut, then forgets the conversation within minutes. His capillary glucose is 2.6 mmol/L. What is the most appropriate first step in relation to the amputation decision?`,
      options: [
        `Record that he lacks capacity and proceed with amputation in his best interests`,
        `Ask his eldest son to sign the consent form`,
        `Record that he has refused, and stop all treatment of the foot`,
        `Arrange a psychiatric review before any further management`,
        `Treat the hypoglycaemia and sepsis, then reassess capacity, documenting each step of the functional test`,
      ],
      correctAnswer: 4,
      explanation: `Capacity is time-specific, and before concluding that a patient lacks it all practicable steps must be taken, including treating reversible causes such as hypoglycaemia. Reassessment should document whether he can understand, retain, weigh and communicate the decision. Declaring incapacity and amputating ignores a reversible cause. A son cannot legally consent for an adult. Accepting a refusal from a patient who cannot retain information is unsafe. Psychiatric review is not required to assess capacity and would delay urgent correction of hypoglycaemia.`,
    },
    {
      id: `q9`,
      question: `A 15-year-old girl with a deep facial laceration from a road crash needs repair under general anaesthesia. Her parents are travelling and can be reached by phone. The injury is not life-threatening and can wait several hours. What is the best approach to consent?`,
      options: [
        `Proceed on the girl's own signature, since she is over 14`,
        `Contact the parents, obtain and document their consent by telephone with a witness, and record the girl's assent`,
        `Ask the ward sister to consent as the girl's temporary guardian`,
        `Proceed immediately under the doctrine of necessity`,
        `Delay repair until the parents can attend in person, however long that takes`,
      ],
      correctAnswer: 1,
      explanation: `Under the Child Rights Act 2003 a person under 18 is a child, and consent is normally given by a parent or guardian. As the parents are reachable and the repair can wait hours, telephone consent witnessed and documented, together with the girl's assent, is appropriate. Her own signature alone is not settled law in Nigeria. A ward sister is not a legal guardian. Necessity applies only when delay would endanger life or health and parents cannot be found. Indefinite delay is unnecessary and could harm the wound outcome.`,
    },
    {
      id: `q10`,
      question: `At 21:00 a house officer realises that the morning ward round entry omitted the consultant's decision to start enoxaparin. The decision was made at 09:30. What is the correct way to record it?`,
      options: [
        `Squeeze the decision into the 09:30 entry in the same ink`,
        `Ask the consultant to rewrite the whole ward round entry`,
        `Leave it out, because the drug chart will show the prescription`,
        `Write a new entry headed "Late entry", dated and timed 21:00, stating that it refers to the 09:30 ward round decision, and sign it`,
        `Tear out the page and rewrite the ward round entry in full`,
      ],
      correctAnswer: 3,
      explanation: `A late entry should be written as a new, clearly labelled note with the date and time of writing and the time of the event it refers to. This keeps the record honest and the sequence transparent. Squeezing text into the original entry looks like retrospective alteration and undermines credibility. Rewriting or tearing out pages destroys the original record and may amount to misconduct. Relying on the drug chart alone loses the reasoning and the fact that a senior made the decision.`,
    },
    {
      id: `q11`,
      question: `A nurse telephones the house officer about a patient on the second day after a mastectomy. Which opening best follows the SBAR structure for the Situation component when the house officer then calls the registrar?`,
      options: [
        `"She is a 47-year-old teacher who was diagnosed with breast cancer three months ago"`,
        `"I think she is bleeding and I need you to come"`,
        `"This is Dr D, house officer on Ward 3; I am calling about Mrs E, bed 9, day 2 after left mastectomy, who has a rapidly enlarging tense swelling of the chest wall and a heart rate of 120"`,
        `"Her haemoglobin was 12.1 g/dL before surgery"`,
        `"Could you please review her when you finish in theatre?"`,
      ],
      correctAnswer: 2,
      explanation: `The Situation identifies the caller, the patient, where they are and the immediate concern in one or two sentences, so the receiver knows at once why they are being called. Option A is background. Option B mixes assessment and recommendation without identifying anyone. Option D is a background fact. Option E is a recommendation, and a weak one given a likely haematoma with tachycardia. Starting with the situation lets the registrar prioritise immediately.`,
    },
    {
      id: `q12`,
      question: `A post-operative patient has respiratory rate 25, saturation 94% on air, temperature 38.2 °C, systolic blood pressure 98 mmHg, heart rate 115 and is alert. Her NEWS2 score is calculated as 9. What response does NEWS2 recommend?`,
      options: [
        `Emergency assessment by a clinical team with critical care competencies and consideration of transfer to a higher level of care`,
        `Repeat observations in 4 hours`,
        `Increase observations to 12-hourly and inform the doctor at the next ward round`,
        `Urgent ward-based review by the nurse in charge only`,
        `No change, because she is alert`,
      ],
      correctAnswer: 0,
      explanation: `In NEWS2, an aggregate score of 7 or more (hers is 9) is a high clinical risk and triggers an emergency response by a team with critical care competencies, with continuous monitoring and consideration of transfer to a higher level of care. Repeating observations in 4 hours or reviewing at the next ward round would delay rescue. A nurse-only response is for low scores. Being alert does not remove the risk shown by abnormal respiratory rate, heart rate, blood pressure and temperature, which point towards sepsis.`,
    },
    {
      id: `q13`,
      question: `At evening handover the day house officer says, "Bed 14 is a bit off, keep an eye on him." Which revision would most improve the safety of this handover?`,
      options: [
        `Adding the patient's full past medical history`,
        `Asking the night house officer to read the whole folder`,
        `Repeating the handover by WhatsApp message`,
        `Saying "Bed 14 is very sick" without further detail`,
        `Stating his illness severity, diagnosis, the concern, a specific action and a contingency plan such as "if urine output is below 30 mL/h after the 500 mL bolus, call the registrar", then asking the receiver to summarise back`,
      ],
      correctAnswer: 4,
      explanation: `I-PASS elements improve handover: illness severity, patient summary, action list, contingency planning, and synthesis by the receiver. A specific "if this, then that" plan and read-back turn a vague worry into a safe instruction. A full past history buries the concern. Reading the folder is impractical and does not convey the day team's judgement. A WhatsApp message repeats the vagueness and may not be read. "Very sick" adds severity but still gives no actions or triggers.`,
    },
    {
      id: `q14`,
      question: `An operation note for a 30-year-old woman who had a breast implant inserted is reviewed at audit. Which omission is most significant for future patient safety?`,
      options: [
        `The name of the scrub nurse`,
        `The identification and serial number of the implant`,
        `The theatre number`,
        `The colour of the skin preparation solution`,
        `The anaesthetist's grade`,
      ],
      correctAnswer: 1,
      explanation: `Implant identification allows the patient to be traced if a product is recalled or a problem emerges with a particular batch, and RCS guidance lists implants and their serial numbers among the required contents of an operation note. The scrub nurse's name, theatre number and anaesthetist's grade are recorded elsewhere and rarely affect later care. The colour of the skin preparation is irrelevant; the agent used may matter for allergy, but its colour does not.`,
    },
    {
      id: `q15`,
      question: `A 70-year-old man dies on the third day after emergency laparotomy for perforated duodenal ulcer with generalised peritonitis, having developed septic shock. How should Part I of the medical certificate of cause of death be completed?`,
      options: [
        `Ia Cardiorespiratory arrest`,
        `Ia Old age`,
        `Ia Septic shock; Part II Perforated duodenal ulcer`,
        `Ia Septic shock; Ib Generalised peritonitis; Ic Perforated duodenal ulcer`,
        `Ia Perforated duodenal ulcer; Ib Generalised peritonitis; Ic Septic shock`,
      ],
      correctAnswer: 3,
      explanation: `Part I records the causal sequence from the immediate cause at the top to the underlying cause on the lowest line used. The ulcer caused peritonitis, which caused septic shock, so the ulcer belongs on the lowest line. Cardiorespiratory arrest is a mode of dying, not a cause. Old age is inappropriate when a specific cause is known. Placing the ulcer in Part II wrongly treats the underlying cause as a contributing condition. Reversing the sequence puts the underlying cause at the top.`,
    },
    {
      id: `q16`,
      question: `A house officer is asked by a consultant to photograph a child's burn on her personal phone and send it to the department WhatsApp group for teaching. Which action is most appropriate?`,
      options: [
        `Send the photograph as requested, since the group is restricted to doctors`,
        `Obtain the parent's written consent specifying teaching use, use the hospital's approved system, and avoid storing or sharing the image on personal devices`,
        `Crop the child's face out and send it without consent`,
        `Take the photograph but keep it on her phone until the end of the rotation`,
        `Refuse to photograph the burn under any circumstances`,
      ],
      correctAnswer: 1,
      explanation: `Clinical photographs are part of the record and sensitive personal data under the Nigeria Data Protection Act 2023. Consent must specify the purpose, and for a child a parent consents; images should be stored on approved hospital systems. Sending to a group chat, even of doctors, risks wide uncontrolled sharing. Cropping does not remove the need for consent. Keeping images on a personal phone is insecure. Refusing outright is unnecessary, because photography with proper consent and storage is valuable.`,
    },
    {
      id: `q17`,
      question: `A woman is brought to the emergency room after a motorcycle crash with a scalp laceration and a deformed forearm. Which documentation is most important to complete at the first assessment of the injured limb?`,
      options: [
        `The brand of the motorcycle`,
        `The patient's income`,
        `A detailed family history of fractures`,
        `The time the X-ray was requested, without examination findings`,
        `Distal pulses, capillary refill, sensation and motor function, with the time of examination`,
      ],
      correctAnswer: 4,
      explanation: `Neurovascular status distal to a limb injury, recorded with the time, is essential because it establishes a baseline. If ischaemia or nerve palsy develops later, for example after reduction or splinting, the first record shows whether it was present on arrival. The motorcycle brand, income and family history are irrelevant to immediate limb safety. Recording only the time of the X-ray request without examination findings gives no clinical baseline and cannot show that the limb was assessed.`,
    },
    {
      id: `q18`,
      question: `A laboratory scientist telephones at 01:15 with a potassium of 6.8 mmol/L for a patient with acute kidney injury. What is the best immediate documentation practice?`,
      options: [
        `Read the value back to the caller, write it in the notes with the time, caller's name and units, and record the action taken`,
        `Wait for the printed result before writing anything`,
        `Write the value on a scrap of paper and transfer it at the ward round`,
        `Tell the nurse and rely on her to chart it`,
        `Record the value only on the handover sheet`,
      ],
      correctAnswer: 0,
      explanation: `Read-back confirms that the value was heard correctly, and immediate documentation with time, source, units and action creates a reliable record and prompts treatment. Waiting for the printed slip delays treatment of dangerous hyperkalaemia and leaves no record of the call. Scraps of paper are lost. Relying on another person breaks the chain of responsibility. A handover sheet is a working document, not the permanent record, and is often discarded.`,
    },
    {
      id: `q19`,
      question: `A house officer uses an electronic record and copies forward the examination section, "abdomen soft, non-tender", for four consecutive days. On the fourth day the patient has peritonitis from an anastomotic leak. What is the main problem?`,
      options: [
        `Electronic records should never be used for surgical patients`,
        `Copying forward is acceptable if the original entry was accurate`,
        `The problem lies only with the nursing observations`,
        `Copied text recorded findings that were no longer true, so the record is inaccurate and may have delayed recognition`,
        `The entry should have been printed and signed by hand`,
      ],
      correctAnswer: 3,
      explanation: `Copy-and-paste propagates old findings, so the record states that the abdomen was soft when it was not; this is inaccurate, misleading, and may have contributed to delayed diagnosis. Every copied entry must be checked against today's examination. Electronic records are useful when used properly. An accurate original does not make a copy accurate days later. Blaming the nurses ignores the doctor's own entry. Printing and signing does not cure inaccurate content.`,
    },
    {
      id: `q20`,
      question: `A patient is discharged after excision of a neck lump. Histology is not yet available. Which feature of the discharge summary most reduces the risk that a malignant result will be missed?`,
      options: [
        `A statement that the operation went well`,
        `A list of all drugs given during admission`,
        `A clear statement that histology is pending, naming who will chase it and when the patient will be seen to receive it`,
        `The date the patient was admitted`,
        `A copy of the anaesthetic chart`,
      ],
      correctAnswer: 2,
      explanation: `Pending results at discharge are a recognised danger point. Stating that histology is pending, who is responsible for following it up, and when the patient will be told ensures someone acts on a malignant result. A statement that the operation went well gives no follow-up information. In-hospital drugs, the admission date and the anaesthetic chart are relevant to other questions but do not prevent a pending result from being forgotten.`,
    },
    {
      id: `q21`,
      question: `A day after an inadvertent wrong-dose drug error, a house officer is asked by a colleague to "tidy up" the notes so the drug chart matches what should have been given. What should the house officer do?`,
      options: [
        `Alter the chart, as long as the patient was not harmed`,
        `Rewrite the whole drug chart neatly`,
        `Use correction fluid on the erroneous dose`,
        `Remove the page and file a new one`,
        `Decline, leave the original entries intact, write a factual dated note of what happened, inform the senior and complete an incident report`,
      ],
      correctAnswer: 4,
      explanation: `Records must never be altered to conceal an error; doing so is professional misconduct and may be criminal, and electronic audit trails or handwriting analysis can reveal it. The right course is to keep the original entries, add a factual dated note, tell the senior and the patient as appropriate, and complete an incident report. Altering, rewriting, using correction fluid or removing pages are all forms of falsification, whatever the outcome for the patient.`,
    },
    {
      id: `q22`,
      question: `A house officer refers a patient to the cardiology team by writing on a consult sheet: "Kindly review. Thanks." Which revision would make the referral most useful?`,
      options: [
        `Adding "urgent" in capital letters`,
        `Stating the patient's details, relevant background, the specific clinical question, the urgency and a contact number`,
        `Attaching the whole folder to the consult sheet`,
        `Asking the patient to go to the cardiology clinic`,
        `Sending a WhatsApp message to a cardiology resident instead`,
      ],
      correctAnswer: 1,
      explanation: `A useful referral identifies the patient and location, summarises the relevant background, asks a specific question, states the urgency and gives a contact. This lets the receiving team prioritise and answer the question. "Urgent" alone conveys no clinical information. Sending the whole folder risks losing it and still asks no question. Sending an inpatient to clinic is inappropriate. An informal message is not a documented referral and may not reach the right person.`,
    },
    {
      id: `q23`,
      question: `A 25-year-old man presents with a glass injury to the palm. The house officer records: "Laceration right palm, 3 cm, sutured, for review." Two weeks later he cannot flex his ring finger. Which omission at the first visit is most significant?`,
      options: [
        `The colour of the glass`,
        `The suture material used for skin closure`,
        `Hand dominance, occupation, and documented testing of each flexor tendon and digital nerve`,
        `The patient's family history`,
        `The size of the dressing applied`,
      ],
      correctAnswer: 2,
      explanation: `Flexor tendon and digital nerve injuries are often missed after glass lacerations to the palm. Recording hand dominance, occupation, and the function of each tendon and nerve at the first visit is essential for diagnosis and for showing that the assessment was done. Without it, there is no evidence that the injury was looked for. The suture material, glass colour, family history and dressing size do not identify or exclude tendon injury.`,
    },
    {
      id: `q24`,
      question: `A woman who speaks only Igbo is to undergo release of a burn contracture. Her 12-year-old son offers to interpret. A trained Igbo-speaking nurse is available on the ward. What is the best approach to the consent discussion?`,
      options: [
        `Use the nurse as interpreter, record her name and role, and document that the information was explained in Igbo and the patient's questions answered`,
        `Use the son, because he is family and the patient trusts him`,
        `Proceed in English, because the form is in English`,
        `Ask the patient to sign or thumbprint after the son reads the form aloud`,
        `Postpone surgery until a professional interpreter from outside the hospital is found`,
      ],
      correctAnswer: 0,
      explanation: `An appropriately skilled interpreter without a personal stake should be used where available; the interpreter's name and role, and the fact that information was given in the patient's language, should be recorded. A child may misunderstand medical terms, may filter information and is placed in an unfair position. Proceeding in English means she cannot understand, so consent is invalid. Reading the form aloud is not a discussion. Postponement is unnecessary when a suitable interpreter is present.`,
    },
    {
      id: `q25`,
      question: `During a weekend, a registrar gives a telephone instruction to stop a patient's intravenous antibiotics. On Monday the consultant asks who stopped them and why. What should the house officer have done at the time of the call?`,
      options: [
        `Stopped the antibiotics and told the nurse, without writing anything`,
        `Asked the registrar to come in to write the instruction personally`,
        `Waited until Monday to confirm the instruction with the consultant before acting`,
        `Written an entry with the time, the registrar's name, the instruction and its rationale, and amended the drug chart accordingly`,
        `Written "antibiotics stopped" on the drug chart without a note`,
      ],
      correctAnswer: 3,
      explanation: `Telephone decisions should be recorded immediately with the time, the senior's name, the instruction and the reason, and the drug chart amended with a signed, dated cancellation. This shows who decided, when and why. Acting without writing leaves no trace of the decision. Requiring the registrar to attend for a simple instruction is impractical. Waiting until Monday delays a decision the registrar was entitled to make. A chart annotation alone does not record who authorised it or why.`,
    },
  ],
};

export default article;
