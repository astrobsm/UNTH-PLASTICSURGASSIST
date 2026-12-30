import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Surgery Board Review: High-Yield Topics for Finals and Fellowship',

  overview: `Every surgical examination, from the MBBS final clinical to the WACS and NPMCN fellowship examinations, returns again and again to a core of perhaps two hundred facts, classifications and decisions. These are the things a safe surgeon must know without looking them up: how much blood a patient has lost from the vital signs, when a distended abdomen needs the theatre tonight, which jaundiced patient will die without drainage in the next few hours, how much fluid a burned child needs, and which classification a pathologist or radiologist is using when they write a report. Examiners return to them not because they lack imagination but because these are the facts on which patients live or die.

This lecture is a structured review of that core. It is not a substitute for the detailed lectures on each subject elsewhere in the library; it is the revision framework that ties them together, written in the order a candidate meets problems on the ward and in the examination hall. Each section begins with the principle, then gives the classifications in tables, then the decision points that examiners test with clinical vignettes. Where Nigerian and West African practice differs from the textbook picture, and it often does, the local pattern is stated, because questions set by West African examiners expect it: typhoid ileal perforation, sigmoid volvulus, late-presenting breast cancer in young women, intussusception presenting after several days, tetanus, Fournier gangrene and childhood burns are the daily work of surgery here.

The sections cover examination technique, surgical physiology (fluids, electrolytes, acid–base and shock), trauma, surgical infection and sepsis, the acute abdomen, the hepatobiliary system and pancreas, the upper gastrointestinal tract and colorectum, hernia, breast and endocrine surgery, urology, vascular surgery with burns and wounds, paediatric surgery, perioperative care, and surgical oncology with tropical surgery. The key points, examination tips, pearls and common mistakes at the end gather the points most often missed. Twenty-five single-best-answer questions at the end test application rather than recall, which is how both the final MBBS and the Part I and Part II fellowship papers are now set.

A word on how to use this material. High-yield facts are worth learning by heart, but the examiner at the bedside and the vignette writer are both testing **judgement**: the ability to recognise which patient is sick, which investigation changes management, and what to do first. Wherever a table gives a classification, ask yourself what decision it drives. A classification you cannot turn into an action is of little use in the viva and of none at 3 a.m. in the emergency room.`,

  learningObjectives: [
    'Apply a structured approach (ABCDE, primary and secondary survey) to the acutely ill surgical patient and justify the order of priorities.',
    'Estimate blood loss, fluid deficit and burn resuscitation volumes from clinical findings, and prescribe safe maintenance and replacement fluids.',
    'Recall and apply the major surgical classification and scoring systems (GCS, haemorrhage class, Alvarado, Tokyo, revised Atlanta, Forrest, Glasgow-Blatchford, Bethesda, TNM, Wagner, Rutherford, ASA) to clinical decisions.',
    'Recognise the surgical emergencies that need operation within hours, including strangulation, perforation, cholangitis, torsion, compartment syndrome and necrotising soft tissue infection.',
    'Describe the high-yield features of common elective conditions in breast, endocrine, hernia, colorectal, urological, vascular and paediatric surgery.',
    'Explain the West African pattern of surgical disease, including typhoid perforation, sigmoid volvulus, tetanus, late-presenting cancers and childhood burns, and adapt management to limited resources.',
    'Plan perioperative care: risk assessment, antibiotic and thromboembolic prophylaxis, nutrition and recognition of postoperative complications.',
    'Use effective technique for single-best-answer questions, short and long cases, and the structured viva in the MBBS and fellowship examinations.',
  ],

  sections: [
    {
      title: 'Examination Formats and How to Revise',
      content: `Surgical examinations in Nigeria share a common structure even though the details differ. The final MBBS examination combines written papers (multiple choice and essays or short-answer questions) with clinical examination (long case, short cases and, increasingly, an objective structured clinical examination) and an oral examination. The fellowship examinations of the West African College of Surgeons (WACS) and the National Postgraduate Medical College of Nigeria (NPMCN) test basic sciences in the primary or Part I examination and clinical surgery, operative surgery and judgement in the Part II examination, with a dissertation or thesis in the final stage.

| Examination | Main emphasis | Format the candidate must master |
|---|---|---|
| Final MBBS surgery | Common conditions, emergencies, safe first actions | MCQs, short essays, long case, short cases, OSCE, viva |
| Primary or Part I fellowship | Applied anatomy, physiology, pathology | MCQs, short notes, practical and oral examinations |
| Part II fellowship | Clinical judgement, operative principles, complications | Essays, clinical cases, operative surgery viva, critical appraisal |`,
      subsections: [
        {
          title: 'Answering single-best-answer questions',
          content: `Modern papers use single-best-answer questions with five options built around a clinical vignette. The writer has hidden the decisive clue in the stem, usually a vital sign, an examination finding or a laboratory value. A reliable approach:

1. Read the last line first so that you know what is being asked: diagnosis, next step, most appropriate investigation, most likely complication or underlying mechanism.
2. Read the stem and underline the discriminating facts: age, timing, haemodynamic status, the sign that distinguishes one diagnosis from its neighbour.
3. Decide the answer before you read the options, then look for it.
4. When asked for the next step, remember that resuscitation precedes investigation, and that an unstable patient does not go to the CT scanner.
5. Beware of options that are true statements but do not answer the question asked.

Examiners like to test the exceptions: the commonest cause of obstruction in a virgin abdomen, the hernia most likely to strangulate, the thyroid cancer that spreads by blood, the stone that is radiolucent. Learn the rule and its exception together.`,
        },
        {
          title: 'Clinical cases and the viva',
          content: `In the long case the candidate is assessed on history, examination, a sensible list of differential diagnoses and a management plan that fits the patient in front of them, not the textbook patient. Present the positive findings and the important negatives, commit to a most likely diagnosis, and propose investigations in the order you would actually request them. In short cases, describe what you see systematically (site, size, shape, surface, edge, consistency, fixity, temperature, tenderness, transillumination, pulsatility, regional nodes) and examine the relevant system.

In the viva, examiners move from the common to the complicated until the candidate reaches the limit of their knowledge. It is better to say "I do not know, but I would find out by…" than to invent. Fellowship candidates are expected to discuss operative steps, consent, complications and how they would manage them, and to show awareness of the evidence base and of local constraints.`,
        },
        {
          title: 'Building a revision plan',
          content: `- Revise by system, but practise questions mixed, because the examination is mixed.
- Keep a single notebook of "errors made in practice questions"; it becomes the most valuable document you own in the final weeks.
- Learn classifications as tables and practise turning each row into an action.
- Present cases aloud to a colleague every week; fluency in presentation is a skill acquired only by repetition.
- Use the ward: every admission is a potential long case, and every theatre list is an operative surgery viva.`,
        },
      ],
    },
    {
      title: 'Surgical Physiology: Fluids, Electrolytes, Shock',
      content: `Total body water is about 60% of body weight in an adult man, somewhat less in women and the elderly, and up to about 75–80% in the newborn. Two-thirds is intracellular and one-third extracellular, of which roughly a quarter is plasma and three-quarters interstitial fluid. Sodium is the main extracellular cation and potassium the main intracellular cation; this distribution determines how infused fluids distribute. Isotonic saline and Hartmann's solution remain largely extracellular, while 5% dextrose, once the glucose is metabolised, distributes as free water throughout total body water and contributes little to intravascular volume.

| Fluid | Na (mmol/L) | K (mmol/L) | Cl (mmol/L) | Other | Main use |
|---|---|---|---|---|---|
| 0.9% sodium chloride | 154 | 0 | 154 | None | Resuscitation; vomiting with alkalosis |
| Hartmann's (compound sodium lactate) | 131 | 5 | 111 | Lactate 29, Ca 2 | Resuscitation; burns; most replacement |
| 5% dextrose | 0 | 0 | 0 | Glucose 50 g/L | Free water; never for resuscitation |
| 4% dextrose in 0.18% saline | 31 | 0 | 31 | Glucose 40 g/L | Maintenance in adults, with care |`,
      subsections: [
        {
          title: 'Maintenance requirements',
          content: `An adult needs roughly 25–30 mL/kg/day of water, about 1 mmol/kg/day each of sodium and potassium, and 50–100 g/day of glucose to limit starvation ketosis (UK NICE guidance for adult intravenous fluids). In children the Holliday–Segar method is still taught: 100 mL/kg/day for the first 10 kg, 50 mL/kg/day for the next 10 kg, and 20 mL/kg/day for each kilogram above 20 kg (the hourly equivalent is the 4–2–1 rule). Hypotonic fluids in sick children cause hospital-acquired hyponatraemia, and current paediatric guidance favours isotonic maintenance fluids with glucose added as needed.

Replacement is added on top of maintenance: nasogastric aspirate, fistula and stoma output, drains, and third-space losses into obstructed bowel or the inflamed peritoneum. Gastric losses are rich in hydrogen ion and chloride; small bowel and pancreatic losses are alkaline and rich in sodium and bicarbonate. Weigh, chart and examine the patient daily, and check electrolytes on any patient on intravenous fluids for more than a day or two.`,
        },
        {
          title: 'Sodium and potassium disorders',
          content: `**Hyponatraemia** after surgery is usually dilutional, from hypotonic fluid given while the stress response has raised antidiuretic hormone. Assess volume status: hypovolaemic (losses, treat with saline), euvolaemic (SIADH, restrict fluid) or hypervolaemic (cardiac, hepatic or renal failure). Severe symptomatic hyponatraemia (seizures, coma) is treated with small boluses of hypertonic saline, but chronic hyponatraemia must be corrected slowly. Most guidelines limit the rise to about 10 mmol/L in the first 24 hours, and many aim lower, because rapid correction causes osmotic demyelination.

**Hyperkalaemia** is dangerous because of arrhythmia. ECG changes progress from peaked T waves to loss of P waves, widening of the QRS and a sine-wave pattern. Management:

1. Protect the myocardium with intravenous calcium over several minutes when there are ECG changes: 10% calcium gluconate 10 mL is the traditional dose, while UK renal guidance (2020) recommends 30 mL of 10% calcium gluconate or 10 mL of 10% calcium chloride; repeat if the ECG changes persist.
2. Shift potassium into cells with soluble insulin 10 units in 50 mL of 50% glucose intravenously, with nebulised salbutamol as an adjunct, and monitor blood glucose.
3. Remove potassium from the body with potassium-binding resins, treatment of the cause and, when necessary, dialysis.

**Hypokalaemia** commonly follows vomiting, diarrhoea, fistula losses and diuretics, and causes ileus, weakness and arrhythmia. Intravenous potassium is given diluted, ordinarily at no more than 10 mmol/hour on a general ward, and never as an undiluted bolus.`,
        },
        {
          title: 'Acid–base disorders a surgeon meets',
          content: `| Disorder | Typical surgical cause | Clue |
|---|---|---|
| Metabolic acidosis, raised anion gap | Lactic acidosis from shock, ischaemic bowel; ketoacidosis; renal failure | Low bicarbonate, raised lactate, anion gap above about 12 |
| Metabolic acidosis, normal anion gap | Diarrhoea, pancreatic or small bowel fistula, ureterosigmoidostomy, excess saline | Hyperchloraemia |
| Metabolic alkalosis | Gastric outlet obstruction, pyloric stenosis, nasogastric losses | Hypochloraemia, hypokalaemia, paradoxical aciduria |
| Respiratory acidosis | Hypoventilation from opioids, chest injury, pain | Raised PaCO2 |
| Respiratory alkalosis | Pain, anxiety, early sepsis, pulmonary embolism | Low PaCO2 |

The anion gap is calculated as sodium minus the sum of chloride and bicarbonate. In a surgical patient with abdominal pain, an unexplained rising lactate and metabolic acidosis, mesenteric ischaemia must be excluded. The metabolic alkalosis of gastric outlet obstruction is a favourite examination topic: loss of hydrochloric acid causes hypochloraemic alkalosis, the kidney conserves sodium in exchange for potassium and then hydrogen ions, and the urine becomes paradoxically acidic. The treatment is 0.9% saline with added potassium, not acid.`,
        },
        {
          title: 'Shock: definition and types',
          content: `Shock is inadequate tissue perfusion and oxygen delivery for metabolic need. It is defined by its consequences (lactic acidosis, organ dysfunction) and not by the blood pressure alone, because young patients maintain their systolic pressure until late through tachycardia and vasoconstriction.

| Type | Mechanism | Examples | Key findings |
|---|---|---|---|
| Hypovolaemic | Loss of circulating volume | Haemorrhage, burns, vomiting, obstruction | Cold peripheries, tachycardia, low JVP |
| Cardiogenic | Pump failure | Myocardial infarction, contusion | Raised JVP, pulmonary oedema |
| Obstructive | Impaired filling or outflow | Tension pneumothorax, tamponade, massive embolus | Raised JVP, specific chest signs |
| Distributive | Vasodilatation | Sepsis, anaphylaxis, spinal cord injury | Warm peripheries early, bounding pulse |`,
        },
        {
          title: 'Classes of haemorrhage',
          content: `The Advanced Trauma Life Support (ATLS) classification estimates blood loss in a 70 kg adult from physiological signs. Its main value is to show that a patient who has become hypotensive has already lost about a third of the blood volume.

| Class | Blood loss | Heart rate | Systolic BP | Urine output | Mental state |
|---|---|---|---|---|---|
| I | Up to 15% (up to 750 mL) | Normal | Normal | Normal | Slightly anxious |
| II | 15–30% (750–1,500 mL) | Raised | Normal | Slightly reduced | Anxious |
| III | 31–40% (1,500–2,000 mL) | Markedly raised | Falling | Low | Confused |
| IV | Over 40% (over 2,000 mL) | Very high or failing | Low | Negligible | Lethargic |

Pitfalls: beta-blockers, pacemakers and athletic fitness blunt tachycardia; children compensate until they decompensate suddenly; elderly patients tolerate loss badly; and pregnant women can lose substantial volume before the mother shows signs, while the fetus is already compromised.`,
        },
        {
          title: 'Damage control resuscitation',
          content: `Modern management of the bleeding patient aims to stop bleeding while avoiding the lethal triad of **hypothermia, acidosis and coagulopathy**:

- Direct pressure, tourniquets for limb bleeding and pelvic binders for pelvic fractures.
- Limited crystalloid: a balanced crystalloid bolus of about 1 L in adults (20 mL/kg in children), with early transition to blood when the response is poor.
- Balanced blood product transfusion in massive haemorrhage, with red cells, plasma and platelets given in ratios approaching 1:1:1 where products exist; in many Nigerian hospitals fresh whole blood is the practical substitute.
- Permissive hypotension (a lower blood pressure target until bleeding is controlled) in penetrating trauma without head injury; it is contraindicated in traumatic brain injury.
- **Tranexamic acid** 1 g intravenously over 10 minutes within 3 hours of injury, followed by 1 g over 8 hours, as established by the CRASH-2 trial; when it was started more than 3 hours after injury it gave no benefit and was associated with more deaths from bleeding, so it is not started after that window.
- Early definitive haemorrhage control by surgery or angiographic embolisation, with damage control laparotomy (control bleeding and contamination, pack, temporary closure, return after correction in intensive care) for the physiologically exhausted patient.

Response to the initial fluid bolus classifies the patient as a rapid responder, a transient responder (ongoing bleeding, needs blood and usually intervention) or a non-responder (needs immediate operation).`,
        },
      ],
    },
    {
      title: 'Trauma: Primary Survey and Key Injuries',
      content: `Injury is a leading cause of death in young Nigerians, with road traffic crashes (cars, commercial motorcycles and tricycles), falls, assaults, gunshot wounds and burns the main mechanisms. Organised prehospital care is limited in most of the country, so patients arrive late, often after transport by bystanders, and the first doctor to see them is frequently a house officer or junior resident.

The ATLS primary survey is performed in strict order, treating each life threat as it is found:

1. **A**irway with cervical spine protection.
2. **B**reathing and ventilation.
3. **C**irculation with haemorrhage control.
4. **D**isability: GCS, pupils, blood glucose.
5. **E**xposure and environment: undress fully and prevent hypothermia.

Adjuncts to the primary survey include chest and pelvic X-rays, the extended focused assessment with sonography for trauma (eFAST), urinary and gastric catheters where safe, ECG and arterial gases. The secondary survey (head-to-toe examination and an AMPLE history: allergies, medications, past history, last meal, events) follows only when the patient is stable.`,
      subsections: [
        {
          title: 'Glasgow Coma Scale and head injury',
          content: `| Component | Score | Response |
|---|---|---|
| Eye opening | 4 | Spontaneous |
| Eye opening | 3 | To sound |
| Eye opening | 2 | To pressure |
| Eye opening | 1 | None |
| Verbal | 5 | Oriented |
| Verbal | 4 | Confused |
| Verbal | 3 | Words |
| Verbal | 2 | Sounds |
| Verbal | 1 | None |
| Motor | 6 | Obeys commands |
| Motor | 5 | Localises |
| Motor | 4 | Normal flexion (withdrawal) |
| Motor | 3 | Abnormal flexion |
| Motor | 2 | Extension |
| Motor | 1 | None |

The total ranges from 3 to 15, and head injury is graded as mild (13–15), moderate (9–12) or severe (3–8), and a patient with a GCS of 8 or less needs a definitive airway. Always report the components (for example E2 V3 M5) because the motor score carries most prognostic information.

| Feature | Extradural haematoma | Acute subdural haematoma |
|---|---|---|
| Vessel | Middle meningeal artery (usually) | Bridging veins |
| Association | Temporal bone fracture | Severe brain injury, elderly, anticoagulants |
| Classic course | Lucid interval then rapid deterioration | Often unconscious from the outset |
| CT shape | Biconvex (lentiform), limited by sutures | Crescentic, crosses sutures |
| Prognosis | Excellent if evacuated early | Worse, due to underlying brain injury |

A dilating pupil on the side of the lesion with contralateral weakness indicates uncal herniation. Cushing's response (hypertension, bradycardia, irregular breathing) is a late sign of raised intracranial pressure. The aim of early management is prevention of secondary brain injury: avoid hypoxia and hypotension, keep the head up, avoid hyperthermia and hypoglycaemia, and obtain neurosurgical help early.`,
        },
        {
          title: 'Life-threatening chest injuries',
          content: `| Injury | Diagnosis | Immediate action |
|---|---|---|
| Tension pneumothorax | Clinical: distress, hypotension, absent breath sounds, tracheal deviation late | Needle or finger decompression, then chest drain; do not wait for X-ray |
| Open pneumothorax | Sucking chest wound | Three-sided occlusive dressing, then chest drain |
| Massive haemothorax | Shock, dull percussion, large drain output | Chest drain, blood, consider thoracotomy |
| Flail chest | Paradoxical segment, underlying contusion | Analgesia, oxygen, ventilation if failing |
| Cardiac tamponade | Beck's triad: hypotension, raised JVP, muffled heart sounds; FAST | Pericardiocentesis as a bridge; thoracotomy |

ATLS (10th edition) recommends needle decompression in adults at the fourth or fifth intercostal space just anterior to the midaxillary line, because the chest wall in the second space is often too thick; the second intercostal space in the midclavicular line remains the site in children. Thoracotomy is indicated when the initial drain output exceeds about 1,500 mL, when drainage continues at about 200 mL per hour for 2–4 hours, or when the patient remains unstable. Most chest injuries (about 85% in commonly quoted series) are managed with a chest drain alone.`,
        },
        {
          title: 'Abdominal and pelvic trauma',
          content: `In blunt trauma the spleen and liver are the organs most often injured. Haemodynamically stable patients with solid organ injury are managed non-operatively in most centres with CT grading, monitoring and serial examination, provided theatre is immediately available; unstable patients with a positive FAST go to laparotomy. Hollow viscus injury (small bowel near the fixed points, especially the proximal jejunum) is easily missed: free fluid without solid organ injury on CT, a seat-belt sign or peritonitis developing over hours should prompt laparotomy.

Penetrating abdominal trauma with shock, peritonitis or evisceration requires laparotomy. Gunshot wounds of the abdomen are explored in most settings. Selected stable stab wounds may be observed with serial examination in centres with experience.

Pelvic fractures cause massive retroperitoneal bleeding. Apply a pelvic binder at the level of the greater trochanters, transfuse, and arrange external fixation, preperitoneal packing or angioembolisation. Blood at the urethral meatus, a high-riding prostate or perineal bruising suggests urethral injury: do not pass a urethral catheter; obtain a retrograde urethrogram or place a suprapubic catheter.`,
        },
      ],
    },
    {
      title: 'Surgical Infection, Sepsis and Tetanus',
      content: `Infection remains the commonest complication of surgery in Nigeria, aggravated by late presentation, contaminated wounds, malnutrition, diabetes, HIV infection, overcrowded wards and erratic supply of antibiotics and consumables. The surgeon controls three things: the timing and choice of prophylaxis, the technique of operation, and source control.

| Wound class | Definition | Example |
|---|---|---|
| Clean | No entry into respiratory, alimentary or genitourinary tract; no inflammation | Thyroidectomy, hernia repair |
| Clean-contaminated | Controlled entry into a hollow tract | Elective cholecystectomy, elective colectomy with preparation |
| Contaminated | Gross spillage, acute non-purulent inflammation, open fresh traumatic wounds | Spillage from bowel, acute appendicitis without pus |
| Dirty | Established infection, pus, perforated viscus, old traumatic wounds | Perforated viscus with faecal peritonitis, abscess |

The risk of surgical site infection rises across the four classes. Prophylactic antibiotics are indicated for clean-contaminated and contaminated operations and for clean operations that involve implants or where infection would be catastrophic; dirty operations need therapeutic, not prophylactic, antibiotics.`,
      subsections: [
        {
          title: 'Antibiotic prophylaxis principles',
          content: `- Give the first dose intravenously within the 60 minutes before incision, so that tissue concentrations are high when contamination occurs.
- Cefazolin 2 g intravenously is the standard agent for most clean and clean-contaminated operations (3 g for patients weighing 120 kg or more); add metronidazole 500 mg intravenously when anaerobes are expected, as in colorectal and appendiceal surgery.
- Redose during long operations (for cefazolin, about every 4 hours) and after major blood loss.
- Do not continue prophylaxis beyond the operation in most cases; WHO guidance recommends against prolonged postoperative prophylaxis, which promotes resistance without benefit.
- Prophylaxis does not replace sound technique: gentle tissue handling, haemostasis, removal of dead tissue, avoidance of excessive diathermy and dead space, and appropriate skin preparation.`,
        },
        {
          title: 'Sepsis and source control',
          content: `Sepsis-3 defines **sepsis** as life-threatening organ dysfunction caused by a dysregulated host response to infection, identified by an acute rise of 2 or more points in the SOFA score. **Septic shock** is sepsis requiring vasopressors to maintain a mean arterial pressure of at least 65 mmHg with a lactate above 2 mmol/L despite adequate fluid resuscitation. The quick SOFA (qSOFA) bedside prompt is positive with two of: respiratory rate of 22 or more per minute, altered mentation, and systolic blood pressure of 100 mmHg or less. The Surviving Sepsis Campaign (2021) no longer recommends qSOFA alone as a screening tool, because it is insensitive.

Management bundles emphasise early recognition, blood cultures before antibiotics, broad-spectrum intravenous antibiotics within an hour when shock is present, measurement of lactate, about 30 mL/kg of crystalloid in the first three hours for hypoperfusion, vasopressors (noradrenaline first-line) when hypotension persists, and **source control** as soon as practicable. For the surgeon, source control means draining the abscess, closing or exteriorising the perforation, debriding the necrotic tissue and removing the infected device. Antibiotics cannot sterilise a collection of pus.`,
        },
        {
          title: 'Necrotising soft tissue infection',
          content: `Necrotising fasciitis spreads along the fascial planes faster than the overlying skin changes suggest. The key features are **pain out of proportion to the signs**, tense oedema beyond the erythema, skin discolouration, bullae, crepitus, anaesthesia of the overlying skin and systemic toxicity. Fournier gangrene is necrotising fasciitis of the perineum and genitalia and is common in Nigerian practice, often in men with diabetes, urethral stricture or perianal sepsis.

The LRINEC score (based on C-reactive protein, white cell count, haemoglobin, sodium, creatinine and glucose) can support the diagnosis, but a low score never excludes it. The diagnosis is clinical and confirmed at operation (grey necrotic fascia, "dishwater" fluid, absent bleeding, fascia that separates easily with a finger). Treatment is **urgent radical debridement**, repeated every 24–48 hours until healthy tissue remains, with broad-spectrum antibiotics covering streptococci, staphylococci, Gram-negative bacilli and anaerobes (with clindamycin often added to suppress toxin production), resuscitation and nutrition. Delay to debridement is the most important modifiable determinant of death.`,
        },
        {
          title: 'Tetanus prevention and management',
          content: `Tetanus remains a cause of death in Nigeria, in neonates and in adults with neglected wounds, because vaccination coverage is incomplete. Clostridium tetani spores enter a wound, germinate in anaerobic conditions and produce tetanospasmin, which blocks inhibitory neurotransmission and produces trismus, risus sardonicus, opisthotonus and generalised spasms.

**Prevention** depends on the wound and on the immunisation history. A clean minor wound in a fully immunised person needs no further vaccine if the last booster was within ten years. Tetanus-prone wounds (contaminated, puncture, devitalised, delayed beyond 6 hours, burns, compound fractures) need a booster if the last dose was more than five years earlier, and human tetanus immunoglobulin as well when immunisation is incomplete or unknown, which is the usual situation in our adult patients.

**Treatment** of established tetanus: wound debridement, human tetanus immunoglobulin, metronidazole, sedation and muscle relaxation (diazepam, with magnesium sulphate as an adjunct in many units), a quiet dark room, airway protection with early tracheostomy for severe spasms, nutrition, and active immunisation after recovery because the disease does not confer immunity.`,
        },
      ],
    },
    {
      title: 'The Acute Abdomen',
      content: `The acute abdomen is abdominal pain of recent onset that may require urgent surgery. The essential skill is to decide quickly whether the patient has **peritonitis, obstruction, ischaemia or haemorrhage**, any of which may need an operation within hours, and to resuscitate while that decision is made.

| Pattern | Typical causes | Clinical hallmark |
|---|---|---|
| Generalised peritonitis | Perforated ulcer, typhoid perforation, perforated appendix, anastomotic leak | Board-like rigidity, guarding, silent abdomen |
| Localised peritonitis | Appendicitis, cholecystitis, diverticulitis, salpingitis | Localised tenderness and guarding |
| Intestinal obstruction | Hernia, adhesions, volvulus, intussusception, tumour | Colic, vomiting, distension, absolute constipation |
| Vascular catastrophe | Mesenteric ischaemia, ruptured aneurysm | Pain out of proportion to signs; shock |
| Intraperitoneal haemorrhage | Ruptured ectopic pregnancy, splenic rupture, ruptured hepatoma | Shock, abdominal distension, shoulder tip pain |

Always perform a pregnancy test in women of reproductive age, examine every hernia orifice and the genitalia, and perform a rectal examination where indicated. Erect chest X-ray detects free gas in most but not all perforations; CT is the most accurate test in adults where available, but must not delay an obviously required operation.`,
      subsections: [
        {
          title: 'Acute appendicitis',
          content: `Appendicitis is the commonest surgical emergency worldwide. Pain classically starts periumbilically (visceral, midgut) and migrates to the right iliac fossa when the parietal peritoneum is involved, accompanied by anorexia, nausea and low-grade fever. The position of the appendix modifies the signs: a retrocaecal appendix gives flank tenderness and a positive psoas sign, a pelvic appendix gives suprapubic pain, diarrhoea, urinary frequency and a positive obturator sign with tenderness on rectal examination.

The **Alvarado score** (MANTRELS) totals 10 points:

| Feature | Points |
|---|---|
| Migration of pain to the right iliac fossa | 1 |
| Anorexia | 1 |
| Nausea or vomiting | 1 |
| Tenderness in the right iliac fossa | 2 |
| Rebound tenderness | 1 |
| Elevated temperature (37.3 °C or more) | 1 |
| Leucocytosis | 2 |
| Shift of white cells to the left | 1 |

A score of 1–4 makes appendicitis unlikely, 5–6 is equivocal and calls for observation or imaging, and 7–10 makes it likely. Treatment is appendicectomy (open or laparoscopic) with antibiotic cover. Antibiotic-first management is an evidence-based option for selected adults with uncomplicated, imaging-confirmed appendicitis, but recurrence is common and it is unsuitable for an appendicolith or complicated disease. An appendix mass presenting after several days is usually managed with antibiotics and observation, with drainage of any abscess; interval appendicectomy is debated, but in older patients colonoscopy or imaging is needed to exclude caecal cancer.`,
        },
        {
          title: 'Perforated peptic ulcer and typhoid perforation',
          content: `**Perforated peptic ulcer** presents with sudden severe epigastric pain that becomes generalised, board-like rigidity and free gas under the diaphragm. Risk factors include NSAIDs (common, often bought over the counter in Nigeria), Helicobacter pylori and smoking. Management is resuscitation, nasogastric decompression, antibiotics, and laparotomy or laparoscopy with omental patch repair (Graham or Cellan-Jones patch) and peritoneal lavage, followed by H. pylori eradication and a proton pump inhibitor. Biopsy any gastric ulcer, because some are malignant.

**Typhoid ileal perforation** is a high-yield West African topic. Salmonella Typhi invades the Peyer's patches of the terminal ileum, which ulcerate along the long axis of the bowel on the antimesenteric border and perforate typically in the second or third week of illness. Patients, often children and young adults, present after days of fever and abdominal pain with peritonitis, and frequently arrive late, malnourished and septic. Management:

1. Vigorous resuscitation, correction of electrolytes, broad-spectrum antibiotics effective against Salmonella (ceftriaxone, a fluoroquinolone where susceptible, and metronidazole), with local resistance patterns guiding the choice.
2. Laparotomy after adequate resuscitation. Simple closure of a single perforation after debridement of its edges is the commonest procedure; segmental resection and anastomosis, or ileostomy, are used for multiple perforations or severe contamination; wedge excision is an alternative.
3. Copious peritoneal lavage. Delayed primary closure of the skin or secondary healing reduces wound infection, which is very common.

Mortality and morbidity (wound infection, burst abdomen, faecal fistula, residual abscess, reperforation) remain substantial in Nigerian series, and correlate with delay to operation and the number of perforations.`,
        },
        {
          title: 'Intestinal obstruction',
          content: `The commonest causes of small bowel obstruction worldwide are **adhesions** in patients with previous surgery and **obstructed or strangulated hernia** in the virgin abdomen; in many Nigerian series obstructed external hernia remains the leading cause overall. Large bowel obstruction is usually due to colorectal cancer or sigmoid volvulus.

Features suggesting **strangulation** (and therefore urgent operation): continuous rather than colicky pain, fever, tachycardia, localised tenderness or peritonism, leucocytosis, raised lactate and an irreducible tender hernia. No combination of signs reliably excludes strangulation, which is why the old surgical rule "never let the sun rise or set on a strangulated hernia" persists.

**Sigmoid volvulus** is common in the "volvulus belt", which includes much of Africa, and affects adult men, often with a long redundant sigmoid on a narrow mesentery. It presents with gross distension, absolute constipation and an abdominal X-ray showing a large dilated loop with the "coffee bean" or "bent inner tube" sign. If there are no signs of gangrene, decompression with a rigid sigmoidoscope and a flatus tube is the first step; because recurrence is common, elective sigmoid colectomy is planned in the same admission. Gangrenous volvulus requires resection, usually with a Hartmann's procedure or primary anastomosis in selected patients.

Adhesive small bowel obstruction without strangulation can be managed conservatively ("drip and suck") with water-soluble contrast as a diagnostic and possibly therapeutic test, provided the patient is reassessed regularly and taken to theatre if signs of strangulation develop or there is no resolution.`,
        },
      ],
    },
    {
      title: 'Hepatobiliary Surgery and the Pancreas',
      content: `Gallstone disease is less common in Nigeria than in Western populations but is being seen with increasing frequency, while pigment stones from haemolysis (notably in sickle cell disease) are relatively more common. Hepatocellular carcinoma, driven largely by hepatitis B and aflatoxin exposure, and carcinoma of the pancreatic head and periampullary region are important causes of obstructive jaundice. Amoebic and pyogenic liver abscess remain common.

| Condition | Pain | Fever | Jaundice | Key test |
|---|---|---|---|---|
| Biliary colic | Episodic, under 6 hours | No | No | Ultrasound: stones |
| Acute cholecystitis | Persistent RUQ, Murphy's sign | Yes | Usually no | Ultrasound: thick wall, pericholecystic fluid, sonographic Murphy's |
| Choledocholithiasis | Variable | No | Yes, fluctuating | Dilated duct, raised bilirubin and ALP |
| Acute cholangitis | RUQ | Yes, rigors | Yes | Charcot's triad, biliary dilatation |
| Malignant obstruction | Often painless | No | Progressive | CT; Courvoisier gallbladder |`,
      subsections: [
        {
          title: 'Acute cholangitis and the Tokyo Guidelines',
          content: `Charcot's triad (fever with rigors, jaundice and right upper quadrant pain) is specific but present in only a proportion of patients; Reynolds' pentad adds confusion and hypotension and signals severe suppurative cholangitis. The Tokyo Guidelines 2018 (TG18) diagnose cholangitis from evidence of systemic inflammation, cholestasis and imaging, and grade severity:

| Grade | Definition | Drainage |
|---|---|---|
| I (mild) | No organ dysfunction and not meeting grade II | Antibiotics; drain if no response or to treat the cause |
| II (moderate) | Any two of: white cell count over 12 or under 4 x10^9/L, fever 39 °C or more, age 75 or over, bilirubin 5 mg/dL or more, low albumin | Early biliary drainage |
| III (severe) | Organ dysfunction: cardiovascular, neurological, respiratory, renal, hepatic or haematological | Urgent drainage after resuscitation, with organ support |

Endoscopic retrograde cholangiopancreatography (ERCP) with sphincterotomy and stone extraction or stenting is the drainage of choice; percutaneous transhepatic drainage is the alternative. Where neither is available, as in many Nigerian hospitals, open exploration of the common bile duct with T-tube drainage is lifesaving, but it carries far higher risk in a septic patient and should be the simplest effective procedure.`,
        },
        {
          title: 'Cholecystectomy and bile duct injury',
          content: `Laparoscopic cholecystectomy is the standard operation for symptomatic gallstones. Early cholecystectomy (ideally within a week of symptom onset, and best within 72 hours) for acute cholecystitis is safe and shortens total hospital stay.

The **critical view of safety** (Strasberg) must be achieved before any structure is clipped or divided:

1. The hepatocystic triangle is cleared of fat and fibrous tissue.
2. The lower third of the gallbladder is separated from the liver bed (cystic plate).
3. Two and only two structures, the cystic duct and cystic artery, are seen entering the gallbladder.

When the critical view cannot be achieved because of severe inflammation, use a bail-out strategy: subtotal cholecystectomy, fundus-first dissection, cholecystostomy or conversion. Bile duct injury most often results from misidentifying the common bile duct as the cystic duct, and is classified by Strasberg (types A–E) or Bismuth (for strictures). Recognised injuries are best repaired by an experienced hepatobiliary surgeon, usually with a Roux-en-Y hepaticojejunostomy for major transections.`,
        },
        {
          title: 'Acute pancreatitis',
          content: `The main causes are gallstones and alcohol; others include hypertriglyceridaemia, hypercalcaemia, drugs, ERCP, trauma, infections and idiopathic disease ("I GET SMASHED" is a common mnemonic). The **revised Atlanta classification (2012)** requires two of three criteria for diagnosis: characteristic upper abdominal pain, serum lipase or amylase at least three times the upper limit of normal, and characteristic imaging findings.

| Severity | Definition |
|---|---|
| Mild | No organ failure and no local or systemic complications |
| Moderately severe | Transient organ failure (resolving within 48 hours) or local complications |
| Severe | Persistent organ failure lasting more than 48 hours |

Local complications are classified by time and content: acute peripancreatic fluid collection and pseudocyst (no necrosis; pseudocyst after 4 weeks) versus acute necrotic collection and walled-off necrosis (with necrosis; walled-off after 4 weeks). Ranson's criteria (five at admission and six at 48 hours) remain popular in examinations, but they cannot be completed for 48 hours; BISAP, APACHE II, CRP above 150 mg/L at 48 hours and the presence of SIRS are alternative predictors.

Management is supportive: goal-directed fluid resuscitation with a balanced crystalloid (aggressive fluid loading is no longer recommended), analgesia, early enteral feeding as tolerated, and organ support. Prophylactic antibiotics are not recommended; antibiotics are reserved for proven infection, including infected necrosis. Infected necrosis is managed by a step-up approach (percutaneous or endoscopic drainage, then minimally invasive necrosectomy) rather than early open necrosectomy. ERCP is needed urgently only when pancreatitis is accompanied by cholangitis. In gallstone pancreatitis, cholecystectomy is performed during the same admission for mild disease to prevent recurrence.`,
        },
        {
          title: 'Obstructive jaundice',
          content: `Obstructive jaundice causes pale stools, dark urine, pruritus and a raised conjugated bilirubin with a disproportionately raised alkaline phosphatase. **Courvoisier's law** states that in a jaundiced patient a palpable gallbladder is unlikely to be due to stones (because a stone-bearing gallbladder is usually fibrosed); it suggests malignant obstruction distal to the cystic duct, such as carcinoma of the head of the pancreas.

Preoperative concerns in the jaundiced patient are a favourite viva question: vitamin K malabsorption causing coagulopathy (give vitamin K 10 mg intravenously and check the INR), risk of hepatorenal syndrome and acute kidney injury (maintain hydration and urine output; avoid nephrotoxins), cholangitis and sepsis, impaired wound healing, and malnutrition. Ultrasound confirms duct dilatation and level; CT staging, endoscopic ultrasound and magnetic resonance cholangiopancreatography define the cause.`,
        },
      ],
    },
    {
      title: 'Upper GI Bleeding and Colorectal Disease',
      content: `Upper gastrointestinal bleeding presents with haematemesis or melaena; lower bleeding with fresh or altered blood per rectum, although brisk upper bleeding can present with fresh rectal blood. In Nigeria, peptic ulcer disease and variceal bleeding from portal hypertension (cirrhosis from viral hepatitis and, in some regions, schistosomal periportal fibrosis) are the major upper causes.`,
      subsections: [
        {
          title: 'Risk scoring and endoscopic findings',
          content: `The **Glasgow-Blatchford score** uses blood urea, haemoglobin, systolic blood pressure, pulse, melaena, syncope, hepatic disease and cardiac failure to predict the need for intervention before endoscopy. A score of 0 (and in some guidelines 1) identifies patients who can safely be managed as outpatients. The **Rockall score** combines clinical factors with endoscopic findings to predict rebleeding and death.

The **Forrest classification** describes ulcer stigmata at endoscopy and the risk of rebleeding:

| Forrest | Appearance | Rebleeding risk | Endoscopic therapy |
|---|---|---|---|
| Ia | Spurting arterial bleeding | Very high | Yes |
| Ib | Oozing bleeding | High | Yes |
| IIa | Non-bleeding visible vessel | High | Yes |
| IIb | Adherent clot | Intermediate | Consider removal and treatment |
| IIc | Flat pigmented spot | Low | No |
| III | Clean base | Very low | No |

Management of non-variceal bleeding: resuscitate, transfuse to a restrictive threshold (about 70 g/L, higher in cardiac disease), endoscopy within 24 hours (sooner if unstable), endoscopic dual therapy, then high-dose proton pump inhibitor. Surgery or angiographic embolisation follows failed endoscopic therapy. For suspected variceal bleeding, add terlipressin and prophylactic antibiotics, and use band ligation; a Sengstaken-Blakemore tube is a temporising bridge.`,
        },
        {
          title: 'Dysphagia, gastric cancer and outlet obstruction',
          content: `Dysphagia is an alarm symptom at any age and calls for endoscopy, or a contrast swallow where endoscopy is not available. The history usually points to the cause:

| Feature | Likely cause | Key investigation |
|---|---|---|
| Progressive dysphagia, solids then liquids, weight loss | Oesophageal carcinoma | Endoscopy and biopsy; CT staging |
| Dysphagia to solids and liquids from the outset, regurgitation | Achalasia | Barium swallow ("bird's beak"); manometry |
| Long-standing heartburn, slowly progressive dysphagia | Peptic stricture | Endoscopy and biopsy |
| Child or adult after drinking caustic soda or another corrosive | Caustic stricture | Endoscopy (early grading); later contrast study |
| Intermittent dysphagia, food bolus impaction | Eosinophilic oesophagitis, ring or web | Endoscopy with multiple biopsies |

**Oesophageal carcinoma** in sub-Saharan Africa is mostly squamous cell carcinoma of the middle and lower thirds, and most patients present with advanced, unresectable disease and severe malnutrition. Adenocarcinoma of the lower oesophagus, arising in Barrett's metaplasia, predominates in high-income countries. Curative treatment for fit patients with localised disease is neoadjuvant chemoradiotherapy or chemotherapy followed by oesophagectomy; for most of our patients palliation of dysphagia (self-expanding metal stent, dilatation, brachytherapy or a feeding gastrostomy or jejunostomy) is the realistic aim.

**Caustic ingestion** of locally sold caustic soda (lye) remains a preventable cause of oesophageal stricture in Nigerian children. Do not induce vomiting or pass blind tubes in the acute phase; assess the airway, perform early endoscopy to grade the injury where available, and plan serial dilatation or oesophageal replacement for established strictures.

**Achalasia** is failure of relaxation of the lower oesophageal sphincter with loss of peristalsis, from degeneration of the myenteric plexus. Treatment options are pneumatic dilatation, laparoscopic Heller cardiomyotomy with a partial fundoplication, or peroral endoscopic myotomy where expertise exists; botulinum toxin is a temporary option for the frail.

**Gastric cancer** presents late with dyspepsia, anaemia, weight loss, early satiety, an epigastric mass, gastric outlet obstruction or a left supraclavicular node (Virchow's node, Troisier's sign). Diagnosis is by endoscopy with multiple biopsies, and staging by CT, with staging laparoscopy for locally advanced tumours to detect peritoneal disease. Curative treatment is gastrectomy with D2 lymphadenectomy, combined with perioperative chemotherapy in fit patients with locally advanced disease.

**Gastric outlet obstruction** in adults follows scarring from chronic duodenal ulcer or an antral cancer. Patients vomit large volumes of undigested food without bile, are dehydrated and wasted, and have a succussion splash. As in pyloric stenosis, they develop hypochloraemic, hypokalaemic metabolic alkalosis, which is corrected with 0.9% saline and potassium before any operation. Endoscopy with biopsy distinguishes benign from malignant obstruction, and treatment is endoscopic balloon dilatation or gastrojejunostomy for benign disease, and resection, gastrojejunostomy or stenting for cancer.`,
        },
        {
          title: 'Colorectal cancer',
          content: `Colorectal cancer is increasing in Nigeria, and a notable proportion of patients in Nigerian series are younger than 40 years, present late with obstruction or advanced disease, and have rectal rather than colonic primaries. Rectal bleeding in a young adult must not be attributed to haemorrhoids without examination.

Most tumours arise through the adenoma–carcinoma sequence (APC, KRAS, TP53 mutations); a minority arise through mismatch repair deficiency (Lynch syndrome and sporadic microsatellite instability). Right-sided cancers present with iron-deficiency anaemia and a mass; left-sided cancers with change in bowel habit, bleeding and obstruction; rectal cancers with bleeding, tenesmus and mucus.

| Dukes (historical) | TNM equivalent | Description |
|---|---|---|
| A | T1–T2 N0 | Confined to the bowel wall |
| B | T3–T4 N0 | Through the muscularis propria, nodes negative |
| C | Any T, N1–N2 | Lymph node metastases |
| D | Any T, any N, M1 | Distant metastases (added later by Turnbull) |

Investigation: colonoscopy and biopsy, CT of the chest, abdomen and pelvis for staging, MRI of the pelvis for rectal cancer (circumferential resection margin, nodes, extramural venous invasion), and CEA as a baseline for follow-up. Treatment is surgical resection with en bloc lymphadenectomy; rectal cancer requires total mesorectal excision (Heald), with neoadjuvant chemoradiotherapy for locally advanced tumours. Adjuvant chemotherapy is given for node-positive colon cancer.`,
        },
        {
          title: 'Anorectal conditions',
          content: `| Condition | Key feature | First-line management |
|---|---|---|
| Haemorrhoids | Painless bright red bleeding, prolapse | Diet, fibre; banding; haemorrhoidectomy for grade III–IV |
| Anal fissure | Severe pain on defecation; posterior midline | Fibre, topical nitrates or diltiazem; sphincterotomy |
| Perianal abscess | Painful swelling, fever | Incision and drainage promptly |
| Fistula in ano | Recurrent discharge after abscess | Fistulotomy (low); seton or advancement flap (high) |
| Anal cancer | Ulcer, mass, inguinal nodes | Chemoradiotherapy (Nigro) as primary treatment |

Goodsall's rule predicts that fistulae with an external opening posterior to a transverse line through the anus open internally in the posterior midline by a curved track, while anterior openings run radially. Fissures away from the midline suggest Crohn's disease, tuberculosis, HIV-related disease, syphilis or malignancy and need biopsy.`,
        },
      ],
    },
    {
      title: 'Hernia and the Abdominal Wall',
      content: `External hernias are among the commonest elective operations in Nigerian hospitals and, when neglected, the commonest cause of intestinal obstruction. Many patients present with huge, long-standing inguinoscrotal hernias, and obstructed hernia is a frequent emergency.

The inguinal canal runs from the deep ring (a defect in the transversalis fascia above the midpoint of the inguinal ligament, lateral to the inferior epigastric vessels) to the superficial ring (in the external oblique aponeurosis, above and medial to the pubic tubercle).

| Feature | Indirect inguinal | Direct inguinal | Femoral |
|---|---|---|---|
| Origin | Through the deep ring, lateral to the inferior epigastric vessels | Through Hesselbach's triangle, medial to the vessels | Through the femoral canal |
| Relation to pubic tubercle | Above and medial (at exit) | Above and medial | Below and lateral |
| Control by deep ring pressure | Controlled | Not controlled | Not applicable |
| Descent into scrotum | Common | Uncommon | No |
| Risk of strangulation | Moderate | Low | Highest |
| Typical patient | Children and young men | Older men | Older women |

A favourite trap: femoral hernia is proportionately commoner in women than in men, but the commonest hernia in women is still the inguinal hernia.`,
      subsections: [
        {
          title: 'Repair principles',
          content: `Hesselbach's triangle is bounded by the inferior epigastric vessels laterally, the lateral border of rectus abdominis medially and the inguinal ligament inferiorly. Inguinal hernia in adults is repaired with mesh (Lichtenstein open tension-free repair, or laparoscopic TEP or TAPP), which has lower recurrence than suture repairs. Low-cost sterilised mosquito-net mesh has been shown in randomised trials in Africa and India to give results comparable to commercial mesh and is used in several low-resource settings. The Shouldice repair remains a valid non-mesh option in expert hands. In children, the defect is a patent processus vaginalis and the operation is herniotomy alone, without repair of the posterior wall.

Femoral hernias should be repaired soon after diagnosis because of the high risk of strangulation. The approaches are the low (Lockwood), high (McEvedy) and transinguinal (Lotheissen) routes; the high approach suits emergencies where bowel resection may be needed.`,
        },
        {
          title: 'Eponymous and unusual hernias',
          content: `| Hernia | Description |
|---|---|
| Richter's | Only part of the bowel wall circumference is trapped; can strangulate without obstruction |
| Littré's | Contains a Meckel's diverticulum |
| Amyand's | Contains the appendix within an inguinal hernia |
| Maydl's | Two loops in the sac (W shape); the strangulated loop lies within the abdomen |
| Spigelian | Through the linea semilunaris, usually below the umbilicus |
| Obturator | Through the obturator canal; elderly thin women; Howship–Romberg sign |
| Sliding | A viscus (colon, bladder) forms part of the wall of the sac |
| Pantaloon | Combined direct and indirect sac straddling the inferior epigastric vessels |

Umbilical hernia in African children is very common and most close spontaneously, usually by about 4–5 years of age; surgery is reserved for persistence beyond that age, very large defects or the rare complication. Paraumbilical hernias in adults do not close and should be repaired, especially as they are prone to incarceration.`,
        },
      ],
    },
    {
      title: 'Breast and Endocrine Surgery',
      content: `Breast cancer is the commonest cancer in Nigerian women. Compared with Western series, Nigerian patients are on average about a decade younger at diagnosis, most present with locally advanced or metastatic disease, and several series report a high proportion of hormone receptor-negative and triple-negative tumours. Barriers include fear, cost, belief in spiritual or herbal remedies and limited access to diagnosis and radiotherapy.

Every breast lump is evaluated by **triple assessment**: clinical examination, imaging (ultrasound below about 35–40 years, mammography with ultrasound in older women) and tissue diagnosis (core needle biopsy preferred to fine-needle aspiration, because it gives histological type, grade and receptor status). Concordance of all three is required before a lesion is called benign.`,
      subsections: [
        {
          title: 'Breast cancer staging and subtypes',
          content: `| Subtype | Receptor profile | Behaviour and treatment |
|---|---|---|
| Luminal A | ER and PR positive, HER2 negative, low proliferation | Best prognosis; endocrine therapy |
| Luminal B | ER positive, high proliferation or HER2 positive | Endocrine therapy plus chemotherapy, anti-HER2 if positive |
| HER2-enriched | ER and PR negative, HER2 positive | Chemotherapy with trastuzumab |
| Triple negative | ER, PR and HER2 negative | Aggressive; chemotherapy is the mainstay |

Staging follows the AJCC TNM system, which in its eighth edition adds grade and receptor status to anatomical stage. T4 disease includes extension to the chest wall or skin (ulceration, satellite nodules, peau d'orange) and inflammatory carcinoma. Locally advanced disease is treated with neoadjuvant chemotherapy followed by mastectomy and axillary surgery, then radiotherapy. Early disease may be treated with breast-conserving surgery plus radiotherapy, which gives survival equivalent to mastectomy, provided radiotherapy is accessible; where it is not, mastectomy is often the safer choice. Tamoxifen (premenopausal) or an aromatase inhibitor (postmenopausal) is given for five years or longer in receptor-positive disease.`,
        },
        {
          title: 'Thyroid nodules and cancer',
          content: `Goitre is common in Nigeria, historically linked to iodine deficiency. A thyroid nodule is assessed with thyroid function tests, ultrasound and fine-needle aspiration cytology reported by the **Bethesda system**:

| Bethesda category | Diagnosis | Usual management |
|---|---|---|
| I | Non-diagnostic | Repeat FNA under ultrasound |
| II | Benign | Clinical and ultrasound follow-up |
| III | Atypia of undetermined significance | Repeat FNA, molecular testing or lobectomy |
| IV | Follicular neoplasm | Molecular testing or diagnostic lobectomy |
| V | Suspicious for malignancy | Surgery |
| VI | Malignant | Surgery |

| Cancer | Proportion | Origin | Spread and features |
|---|---|---|---|
| Papillary | Most common (about 80%) | Follicular cells | Lymphatic; psammoma bodies, nuclear grooves; excellent prognosis |
| Follicular | Second commonest | Follicular cells | Haematogenous (bone, lung); diagnosis needs capsular or vascular invasion |
| Medullary | Small minority | Parafollicular C cells | Calcitonin and CEA; MEN2 and familial forms; RET mutation |
| Anaplastic | Rare | Follicular cells | Elderly, rapid growth, very poor prognosis |

The third edition of the Bethesda system (2023) keeps the same six categories, simplifies the category III name to "atypia of undetermined significance" and updates the quoted malignancy risks; the management logic is unchanged.

Because follicular carcinoma is defined by invasion, FNA cannot distinguish follicular adenoma from carcinoma. In some iodine-deficient regions, including parts of Africa, follicular carcinoma is relatively more frequent than in iodine-replete populations.

Complications of thyroidectomy: haemorrhage causing airway compromise (open the wound at the bedside), recurrent laryngeal nerve injury (unilateral causes hoarseness; bilateral can cause stridor), superior laryngeal nerve external branch injury (loss of high pitch), hypocalcaemia from parathyroid injury, and thyroid storm in inadequately prepared thyrotoxic patients.`,
        },
        {
          title: 'MEN syndromes and adrenal tumours',
          content: `| Syndrome | Gene | Components |
|---|---|---|
| MEN1 | MEN1 (menin) | Parathyroid hyperplasia, pancreatic neuroendocrine tumours, pituitary adenoma |
| MEN2A | RET | Medullary thyroid carcinoma, phaeochromocytoma, parathyroid hyperplasia |
| MEN2B | RET | Medullary thyroid carcinoma, phaeochromocytoma, mucosal neuromas, marfanoid habitus |

Phaeochromocytoma presents with episodic headache, sweating, palpitations and hypertension, diagnosed by plasma or urinary metanephrines. Before adrenalectomy the patient needs **alpha-blockade first** (phenoxybenzamine or doxazosin) for 10–14 days, with volume expansion, and a beta-blocker only after adequate alpha-blockade, because unopposed alpha stimulation can precipitate a hypertensive crisis. Always exclude phaeochromocytoma before operating on a patient with MEN2 or medullary thyroid cancer.`,
        },
      ],
    },
    {
      title: 'Urology High-Yield Topics',
      content: `Urological conditions fill a large part of Nigerian surgical practice: benign prostatic hyperplasia and prostate cancer in older men, urethral stricture (post-infective and traumatic), urolithiasis, bladder cancer and, in childhood, posterior urethral valves and undescended testes. Prostate cancer is the commonest cancer in Nigerian men and often presents with advanced, metastatic disease.`,
      subsections: [
        {
          title: 'Emergencies: retention, torsion and trauma',
          content: `**Acute urinary retention** is painful and is relieved by urethral catheterisation; if a catheter cannot be passed (stricture, false passage), suprapubic catheterisation is performed. Chronic retention is painless, with a large residual volume, overflow incontinence and sometimes renal impairment; after relief, watch for post-obstructive diuresis and electrolyte disturbance.

**Testicular torsion** affects mainly adolescents and presents with sudden severe scrotal pain, a high-riding horizontal testis and absent cremasteric reflex. It is a clinical diagnosis; Doppler ultrasound must not delay exploration. Testicular salvage is high when the cord is untwisted within about 6 hours and falls steeply thereafter. At exploration the viable testis is fixed, and the contralateral testis is fixed at the same operation because the bell-clapper anomaly is usually bilateral. Torsion of the testicular appendage (blue dot sign) and epididymo-orchitis are the main differentials.

**Urethral injury**: posterior urethral disruption accompanies pelvic fracture; anterior (bulbar) injury follows a straddle fall. Both forbid blind urethral catheterisation once blood is seen at the meatus.`,
        },
        {
          title: 'Prostate disease and urolithiasis',
          content: `Benign prostatic hyperplasia arises in the transition zone and causes lower urinary tract symptoms, assessed with the International Prostate Symptom Score. Treatment escalates from watchful waiting to alpha-blockers (tamsulosin) for rapid symptom relief and 5-alpha reductase inhibitors (finasteride) for large glands, to surgery: transurethral resection of the prostate, or open prostatectomy for very large glands, still common in Nigerian practice. Absolute indications for surgery include refractory retention, recurrent infection, bladder stones, haematuria from the prostate and obstructive renal impairment.

Prostate cancer arises mainly in the peripheral zone and may be felt as a hard, irregular nodule on rectal examination. Diagnosis is by PSA, multiparametric MRI where available and transrectal or transperineal biopsy, graded with the Gleason score (grade groups). Metastatic disease responds to androgen deprivation; bilateral subcapsular orchidectomy is an effective, affordable option widely used in Nigeria.

Urinary stones are mostly calcium oxalate (radio-opaque); uric acid stones are radiolucent; struvite stones form staghorn calculi with urease-producing organisms such as Proteus. Non-contrast CT is the most accurate imaging. Stones up to about 5 mm usually pass spontaneously, and medical expulsive therapy with an alpha-blocker helps distal stones. An **obstructed and infected kidney** is a urological emergency requiring urgent decompression by nephrostomy or ureteric stent, with antibiotics; definitive stone treatment waits until sepsis resolves.`,
        },
      ],
    },
    {
      title: 'Vascular Surgery, Burns and Wounds',
      content: `Peripheral arterial disease is less common in Nigeria than in Western populations but is increasing with diabetes, hypertension and smoking, and diabetic foot disease is one of the commonest reasons for major amputation in Nigerian hospitals. Burns, particularly scalds in children and flame burns from kerosene, petrol and gas explosions, are a major cause of injury.`,
      subsections: [
        {
          title: 'Limb ischaemia and compartment syndrome',
          content: `**Acute limb ischaemia** presents with the six Ps: pain, pallor, pulselessness, paraesthesia, paralysis and perishing cold (poikilothermia). Embolism (from atrial fibrillation or a mural thrombus after infarction) presents suddenly in a previously normal limb; thrombosis occurs on pre-existing atherosclerosis, often with a history of claudication. Sensory loss and paralysis indicate a threatened limb.

| Rutherford category | Sensory loss | Muscle weakness | Doppler signals | Action |
|---|---|---|---|---|
| I Viable | None | None | Arterial audible | Urgent investigation |
| IIa Marginally threatened | Minimal (toes) | None | Often inaudible | Prompt revascularisation |
| IIb Immediately threatened | More than toes, rest pain | Mild to moderate | Inaudible | Emergency revascularisation |
| III Irreversible | Profound, anaesthetic | Paralysis, rigor | Both inaudible | Amputation |

Give intravenous heparin promptly. After revascularisation, watch for reperfusion injury and **compartment syndrome**. Compartment syndrome also follows fractures (especially tibial), crush injury, tight casts and circumferential burns. Its earliest and most reliable sign is pain out of proportion to the injury and pain on passive stretch of the muscles in the compartment; loss of pulses is a late sign. Treatment is urgent fasciotomy (two-incision, four-compartment fasciotomy for the leg), not elevation and observation.

The ankle–brachial pressure index (ABPI) is normally 0.9–1.3: below 0.9 indicates arterial disease, below about 0.5 suggests critical ischaemia, and a value above 1.3 indicates incompressible calcified vessels, common in diabetes, which make the index falsely reassuring.`,
        },
        {
          title: 'Diabetic foot and venous thromboembolism',
          content: `The **Wagner classification** grades diabetic foot ulcers from 0 (at-risk foot without ulcer) through 1 (superficial ulcer), 2 (deep ulcer to tendon, capsule or bone), 3 (deep ulcer with abscess or osteomyelitis) and 4 (localised gangrene of the forefoot) to 5 (gangrene of the whole foot). The University of Texas classification adds infection and ischaemia. A diabetic foot with spreading infection, abscess or wet gangrene needs urgent drainage and debridement; delay costs limbs. Prevention (daily inspection, footwear, nail care, glycaemic control) prevents most amputations.

Deep vein thrombosis risk is assessed with the **Wells score**; a low score with a negative D-dimer excludes it, while a likely score needs compression ultrasound. Treatment is anticoagulation with low-molecular-weight heparin or a direct oral anticoagulant. Prophylaxis after surgery combines early mobilisation, mechanical methods and pharmacological prophylaxis (for example enoxaparin 40 mg subcutaneously once daily, adjusted for renal function and weight) according to a risk assessment such as the Caprini score.`,
        },
        {
          title: 'Aortic aneurysm and chronic venous disease',
          content: `An **abdominal aortic aneurysm** is a permanent dilatation of the infrarenal aorta to 3 cm or more. It is mainly a disease of older male smokers with hypertension, and is reported less often in West Africa than in Europe, but it is seen and must be recognised. Rupture risk rises steeply with diameter.

- Small aneurysms are kept under ultrasound surveillance, with smoking cessation and cardiovascular risk reduction.
- Elective repair is offered when the diameter reaches about 5.5 cm in men (lower, about 5.0 cm, in women in current European guidance), when it grows by more than about 1 cm a year, or when it becomes symptomatic or tender.
- Repair is by open inlay grafting or endovascular aneurysm repair (EVAR), chosen according to anatomy, fitness and availability.

**Ruptured aneurysm** presents with abdominal or back pain, a pulsatile mass and collapse, and is often misdiagnosed as renal colic in an older man. A haemodynamically unstable patient with a known or palpable aneurysm goes straight to theatre; CT is only for the stable patient. Permissive hypotension (keeping the patient conscious with a systolic pressure of roughly 70–90 mmHg) limits further bleeding until the aorta is clamped.

**Varicose veins and venous ulcers** result from valvular incompetence, most often at the saphenofemoral or saphenopopliteal junction, and are described with the CEAP classification (clinical, aetiological, anatomical and pathophysiological). Duplex ultrasound has replaced the tourniquet tests for mapping reflux. Symptomatic truncal reflux is treated by endovenous thermal ablation where available, then foam sclerotherapy, then open high ligation and stripping.

Venous ulcers lie in the gaiter area, classically above the medial malleolus, with surrounding haemosiderin pigmentation, eczema and lipodermatosclerosis. The cornerstone of treatment is graduated multilayer compression, applied only after the ABPI has excluded significant arterial disease (compression is generally avoided below an ABPI of about 0.8, or used at reduced pressure under specialist supervision), with leg elevation and correction of the underlying reflux to prevent recurrence. An ulcer that fails to heal or has a raised, rolled or everted edge must be biopsied to exclude malignant change.`,
        },
        {
          title: 'Burns: assessment and resuscitation',
          content: `Burn depth is classified as superficial (epidermal, red and painful without blisters), superficial partial-thickness (blisters, moist, painful, blanching), deep partial-thickness (mottled, reduced sensation, poor blanching) and full-thickness (white or leathery, insensate). Superficial epidermal erythema is not counted in the burn area.

The **total body surface area (TBSA)** is estimated in adults by the **rule of nines**: head and neck 9%, each upper limb 9%, anterior trunk 18%, posterior trunk 18%, each lower limb 18% and perineum 1%. In children the head is relatively larger and the legs smaller, so the **Lund and Browder chart** is used. The patient's palm with fingers is roughly 1% TBSA and is useful for scattered burns.

Formal fluid resuscitation is indicated for burns above about 15% TBSA in adults and 10% in children. The unit protocol is **ATLS (10th edition)**: 2 mL x weight (kg) x %TBSA of Hartmann's solution (lactated Ringer's) in adults with thermal burns, 3 mL/kg/%TBSA in children under 14 (or 30 kg or less when the age is unknown) and 4 mL/kg/%TBSA for high-voltage electrical injury, in the first 24 hours from the **time of injury**, half in the first 8 hours and the rest over the next 16 hours; children receive maintenance fluid with glucose in addition. The rate is only a starting estimate: titrate to a urine output of 0.5–1 mL/kg/hour in adults and 1–1.5 mL/kg/hour in children and in pigmenturia or high-voltage injury, and avoid excessive fluid ("fluid creep"), which causes compartment syndromes and pulmonary oedema. The historical **Parkland formula** (4 mL/kg/%TBSA for every thermal burn) is now replaced by ATLS 2 mL for adult thermal burns because it led to fluid creep; it is a starting point that the urine output then corrects, whichever is used.

Other priorities: assess the airway early for inhalation injury (facial burns, singed nasal hair, carbonaceous sputum, hoarseness, stridor, enclosed space) and intubate before oedema makes it impossible; perform escharotomy for circumferential full-thickness burns of the chest or limbs; give tetanus prophylaxis; start early enteral nutrition; and plan early excision and grafting of deep burns.`,
        },
      ],
    },
    {
      title: 'Paediatric Surgery High-Yield Topics',
      content: `Children are not small adults: their physiology, disease patterns and fluid requirements differ, and in Nigeria they frequently present late, with congenital anomalies diagnosed after the neonatal period and acquired conditions complicated by delay. Hypothermia, hypoglycaemia and sepsis kill neonates awaiting surgery, and their prevention is as important as the operation.

| Condition | Typical age | Hallmark | Key investigation | Treatment |
|---|---|---|---|---|
| Infantile hypertrophic pyloric stenosis | 2–8 weeks, usually first-born boys | Non-bilious projectile vomiting, palpable olive | Ultrasound; blood gas | Correct alkalosis, then Ramstedt pyloromyotomy |
| Intussusception | 3 months to 2 years | Colic, vomiting, red currant jelly stool, sausage mass | Ultrasound (target sign) | Air or hydrostatic reduction; surgery if failed or peritonitic |
| Hirschsprung disease | Neonate (may present later) | Delayed meconium beyond 48 hours, distension | Rectal suction biopsy | Washouts, then pull-through |
| Malrotation with volvulus | Neonate | Bilious vomiting | Upper GI contrast study | Emergency Ladd's procedure |
| Anorectal malformation | Neonate | Absent or abnormal anus | Perineal inspection; cross-table lateral X-ray at 24 hours | Colostomy or primary repair (PSARP) |
| Oesophageal atresia | Neonate | Drooling, choking with feeds | Nasogastric tube coils in pouch on X-ray | Repair after excluding cardiac anomalies |`,
      subsections: [
        {
          title: 'Bilious vomiting and pyloric stenosis',
          content: `**Bilious vomiting in a neonate is malrotation with volvulus until proven otherwise.** Midgut volvulus can infarct the whole small bowel within hours, so the child is resuscitated, decompressed and taken for an urgent contrast study or straight to laparotomy if unstable.

Pyloric stenosis causes hypochloraemic, hypokalaemic metabolic alkalosis. The operation is never an emergency: the child is resuscitated first with isotonic saline containing glucose and potassium (added once urine output is confirmed) until the chloride and bicarbonate are normal, because the alkalosis increases the risk of postoperative apnoea. Pyloromyotomy splits the hypertrophied muscle down to the submucosa, which bulges; a mucosal perforation must be recognised and repaired.`,
        },
        {
          title: 'Intussusception and Hirschsprung disease',
          content: `Intussusception is the commonest cause of intestinal obstruction in infants beyond the neonatal period. Most cases in infants are idiopathic ileocolic intussusceptions related to lymphoid hyperplasia; a pathological lead point (Meckel's diverticulum, polyp, lymphoma, duplication) is more likely in children older than about 2 years. In Nigerian series many children present after more than 24–48 hours with bloody stools, dehydration and peritonitis, so operative reduction or resection is far more frequent than in high-income settings. Non-operative reduction under ultrasound or fluoroscopic guidance is the first choice in a stable child without peritonitis or perforation.

Hirschsprung disease results from failure of neural crest cell migration, leaving an aganglionic distal segment that cannot relax. The rectosigmoid is affected in most cases. Delayed passage of meconium beyond 48 hours is the classic neonatal sign; older children present with chronic constipation and distension. Rectal suction biopsy shows absent ganglion cells with hypertrophied nerve trunks and increased acetylcholinesterase staining. Hirschsprung-associated enterocolitis is the main cause of death and presents with fever, explosive diarrhoea and distension. Definitive treatment is a pull-through procedure (Swenson, Duhamel or Soave), increasingly done transanally in one stage.`,
        },
        {
          title: 'Meckel diverticulum and the groin in children',
          content: `Meckel's diverticulum is the remnant of the vitellointestinal duct, on the antimesenteric border of the ileum. The "rule of twos" (about 2% of people, about 2 feet from the ileocaecal valve, about 2 inches long, two types of ectopic tissue: gastric and pancreatic) is a memory aid rather than exact data. In children the commonest complication is painless rectal bleeding from ulceration of adjacent ileum by acid from ectopic gastric mucosa, diagnosed by technetium-99m pertechnetate scan; in adults obstruction is commoner.

Inguinal hernia in infants, especially premature ones, carries a high risk of incarceration and should be repaired soon after diagnosis. A hydrocele that persists beyond about 1–2 years of age, or that varies in size (communicating), is treated by herniotomy. An undescended testis is repaired by orchidopexy, ideally between 6 and 12 months of age and by 18 months at the latest, to improve fertility potential and allow examination for malignancy.`,
        },
      ],
    },
    {
      title: 'Perioperative Care and Complications',
      content: `Safe surgery depends as much on what happens before and after the operation as on the operation itself. The WHO Surgical Safety Checklist (sign in, time out, sign out) reduces complications and deaths and should be used in every theatre.

| ASA class | Description | Example |
|---|---|---|
| I | Normal healthy patient | Fit young adult for hernia repair |
| II | Mild systemic disease | Controlled hypertension or diabetes |
| III | Severe systemic disease | Poorly controlled diabetes, stable angina, morbid obesity |
| IV | Severe systemic disease that is a constant threat to life | Recent myocardial infarction, sepsis with organ dysfunction |
| V | Moribund, not expected to survive without the operation | Ruptured aneurysm with shock |
| VI | Brain-dead organ donor | Organ retrieval |

The suffix E denotes an emergency operation.`,
      subsections: [
        {
          title: 'Preoperative preparation',
          content: `- **Cardiac**: assess functional capacity (inability to climb two flights of stairs is a warning), recent coronary events and heart failure; continue beta-blockers and statins; defer elective surgery after recent infarction.
- **Respiratory**: stop smoking, treat infection, and use physiotherapy and incentive spirometry to prevent atelectasis.
- **Diabetes**: aim for reasonable glycaemic control, place the patient first on the list, and use a variable-rate insulin infusion for long fasting or major surgery; omit or adjust oral hypoglycaemics.
- **Anticoagulants and antiplatelets**: plan interruption and bridging according to thrombotic and bleeding risk.
- **Sickle cell disease**: avoid hypoxia, dehydration, hypothermia and acidosis; preoperative transfusion to a haemoglobin of about 100 g/L is recommended before most moderate-risk operations in HbSS disease.
- **Nutrition**: screen for malnutrition and treat it, preferably enterally; enhanced recovery pathways shorten fasting (clear fluids until 2 hours before induction) and encourage early feeding and mobilisation.
- **Consent**: explain the procedure, its benefits, material risks and alternatives in language the patient understands, with an interpreter where needed.`,
        },
        {
          title: 'Postoperative fever and complications',
          content: `The timing of fever suggests its cause, although the sequence is a guide rather than a rule:

| Timing | Likely causes |
|---|---|
| First 48 hours | Inflammatory response to surgery, atelectasis, aspiration; early necrotising wound infection is rare but deadly |
| Third to fifth day | Pneumonia, urinary tract infection (catheter), line infection |
| Fifth to seventh day | Surgical site infection, anastomotic leak, intra-abdominal collection |
| After the first week | Deep vein thrombosis and pulmonary embolism, abscess, drug fever |

In Nigerian practice, malaria must also be considered and tested for, but a positive smear must not stop the search for a surgical cause.

**Anastomotic leak** typically presents on the fifth to eighth postoperative day with fever, tachycardia, ileus, abdominal pain, rising inflammatory markers or new atrial fibrillation; persistent tachycardia should never be dismissed. CT with contrast confirms it; a contained leak may be drained percutaneously, while generalised peritonitis needs relaparotomy and usually a stoma.

**Wound dehiscence** (burst abdomen) often heralded by serosanguinous discharge from the wound around the fifth to eighth day; cover the bowel with warm moist sterile packs, resuscitate and return to theatre for mass closure. Risk factors include malnutrition, sepsis, raised intra-abdominal pressure, poor technique and jaundice. A small-bite closure with a slowly absorbable suture and a suture-to-wound length ratio of at least 4:1 reduces dehiscence and incisional hernia.

**Refeeding syndrome** occurs when a starved patient is fed: insulin drives phosphate, potassium and magnesium into cells, causing hypophosphataemia, arrhythmia, respiratory failure and fluid overload. Start feeding slowly in at-risk patients, give thiamine before feeding, and monitor and replace electrolytes.`,
        },
      ],
    },
    {
      title: 'Surgical Oncology and Tropical Surgery',
      content: `Cancer in Nigeria is dominated by late presentation, limited pathology and radiotherapy services, and high costs borne by the patient. The surgeon is frequently the first and sometimes the only specialist the patient sees, and must know the principles of diagnosis, staging, multidisciplinary planning and palliation.

| Tumour marker | Main use | Note |
|---|---|---|
| CEA | Colorectal cancer follow-up | Also raised in smokers and other cancers; not a screening test |
| Alpha-fetoprotein (AFP) | Hepatocellular carcinoma; non-seminomatous germ cell tumours | Raised in pregnancy and some liver disease |
| Beta-hCG | Germ cell tumours, choriocarcinoma | Exclude pregnancy |
| CA 19-9 | Pancreatic and biliary cancer | Raised in obstructive jaundice; absent in Lewis-negative people |
| CA-125 | Ovarian cancer | Raised in many causes of peritoneal irritation |
| PSA | Prostate cancer | Raised in BPH, prostatitis, after instrumentation |
| Calcitonin | Medullary thyroid carcinoma | Screening in MEN2 families |
| Thyroglobulin | Follow-up of differentiated thyroid cancer after total thyroidectomy | Useless with an intact thyroid |`,
      subsections: [
        {
          title: 'Principles of cancer surgery',
          content: `- **Tissue diagnosis before radical surgery**: obtain a core or incisional biopsy placed so that its track can be excised with the definitive operation.
- **Stage before treatment**: TNM staging (AJCC/UICC, eighth edition) drives treatment and prognosis; clinical (cTNM), pathological (pTNM) and post-neoadjuvant (ypTNM) prefixes have different meanings.
- **Multidisciplinary planning**: surgery, chemotherapy and radiotherapy are sequenced by a team; neoadjuvant therapy downstages locally advanced tumours.
- **Oncological resection**: adequate margins, en bloc removal of involved structures and regional nodes, avoiding tumour rupture and spillage.
- **R classification**: R0 (no residual tumour), R1 (microscopic residual) and R2 (macroscopic residual) predict local recurrence.
- **Palliation**: relief of obstruction (stent, bypass, stoma), bleeding and pain, with honest communication and early referral to palliative care, matters greatly when cure is impossible, as it often is in our patients.`,
        },
        {
          title: 'High-yield tropical surgical conditions',
          content: `| Condition | Organism or cause | Surgical hallmark |
|---|---|---|
| Typhoid ileal perforation | Salmonella Typhi | Antimesenteric terminal ileal perforation in the second or third week |
| Amoebic liver abscess | Entamoeba histolytica | Usually single, right lobe; "anchovy sauce" pus; metronidazole first, aspiration if large or not responding |
| Pyomyositis | Usually Staphylococcus aureus | Abscess within large muscles (quadriceps, gluteal), drain |
| Buruli ulcer | Mycobacterium ulcerans | Painless undermined ulcer; antibiotics with excision and grafting |
| Burkitt lymphoma | EBV-associated, malaria belt | Jaw or abdominal mass in a child; highly chemosensitive, surgery for biopsy and complications |
| Hepatocellular carcinoma | Hepatitis B, aflatoxin | Hard irregular liver, bruit, raised AFP, late presentation |
| Chronic osteomyelitis | Staphylococcus aureus, Salmonella in sickle cell disease | Sequestrum, involucrum, sinus; sequestrectomy |
| Marjolin ulcer | Squamous carcinoma in chronic scar or ulcer | Everted edge in old burn scar; biopsy and wide excision |
| Ainhum | Unknown | Constriction band of the fifth toe leading to autoamputation |

Questions set by West African examiners frequently test these conditions, and a candidate who can discuss them in the context of the local patient, including late presentation and limited resources, will score well.`,
        },
        {
          title: 'Practice in resource-limited settings',
          content: `Many examination answers assume CT scanners, endoscopy around the clock, interventional radiology and intensive care beds. Candidates should be able to state the ideal and then the safe alternative:

- When CT is unavailable, careful clinical examination, serial assessment, plain radiographs and bedside ultrasound (including FAST) answer most acute abdominal questions.
- When ERCP is unavailable, cholangitis is drained by open common bile duct exploration or a simple cholecystostomy in the very sick, after resuscitation.
- When blood is scarce, use tranexamic acid, cell salvage where possible, careful haemostasis, preoperative optimisation of anaemia, and family-donated or fresh whole blood.
- When histology is slow, plan the definitive operation only after a tissue diagnosis wherever possible; operating on a presumed cancer that proves benign, or the reverse, is a recurring error.
- When radiotherapy is not accessible, surgical choices change (for example mastectomy rather than breast conservation).
- Simple measures matter most: the surgical safety checklist, timely antibiotic prophylaxis, early mobilisation, nutritional support and clear documentation save more lives than any expensive technology.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Hypotension in trauma means class III haemorrhage, roughly a third of the blood volume already lost; young patients and children compensate until they decompensate suddenly.',
    'Tranexamic acid 1 g IV over 10 minutes then 1 g over 8 hours helps bleeding trauma patients only when started within 3 hours of injury.',
    'Tension pneumothorax and massive haemothorax are clinical diagnoses treated before any X-ray; thoracotomy follows about 1,500 mL immediate drainage or about 200 mL per hour for 2–4 hours.',
    'In a virgin abdomen the commonest cause of small bowel obstruction is an external hernia; after previous surgery it is adhesions. Always examine every hernia orifice.',
    'Typhoid ileal perforation occurs on the antimesenteric border of the terminal ileum in the second or third week; resuscitate first, then operate.',
    'Severe cholangitis needs urgent biliary drainage once resuscitated; antibiotics alone do not drain pus.',
    'Revised Atlanta: severe acute pancreatitis means organ failure persisting beyond 48 hours; prophylactic antibiotics are not indicated.',
    'The critical view of safety must be achieved before clipping in cholecystectomy; when it cannot be, bail out rather than persist.',
    'Femoral hernias lie below and lateral to the pubic tubercle and carry the highest strangulation risk; repair them promptly.',
    'Testicular torsion is a clinical diagnosis: explore within about 6 hours without waiting for imaging, and fix both testes.',
    'Bilious vomiting in a neonate is malrotation with volvulus until proven otherwise.',
    'Pyloric stenosis causes hypochloraemic hypokalaemic metabolic alkalosis; correct it before pyloromyotomy, which is never an emergency.',
    'ATLS 10th edition (unit protocol) gives 2 mL/kg/%TBSA of Hartmann\'s in 24 hours from the time of burn for adult thermal burns (3 mL children, 4 mL high-voltage electrical), half in 8 hours, titrated to urine output; Parkland 4 mL is the historical formula it replaced.',
    'Compartment syndrome is diagnosed by pain out of proportion and pain on passive stretch; absent pulses are a late sign and fasciotomy must not wait for them.',
  ],

  examTips: [
    'When the stem asks for the "next step" in an unstable patient, the answer is almost always resuscitation or an intervention, not a CT scan.',
    'Learn every classification together with the decision it drives: Forrest grade to endoscopic therapy, Tokyo grade to timing of drainage, Rutherford category to revascularisation or amputation, Bethesda category to surgery.',
    'Examiners love exceptions: follicular thyroid cancer spreads by blood, uric acid stones are radiolucent, a virgin abdomen obstructs from hernia, ABPI is falsely high in diabetics.',
    'In the long case, state the most likely diagnosis with confidence, justify it from the findings, and adapt the management plan to the patient\'s means and the hospital\'s resources.',
    'In fellowship vivas, discuss complications under immediate, early and late headings, and always say how you would recognise and treat each one.',
    'Read the age carefully in paediatric questions: the same symptom (vomiting, rectal bleeding) points to different diagnoses at 3 weeks, 9 months and 4 years.',
    'For burns questions, always calculate from the time of injury, exclude simple erythema from the TBSA, and add maintenance fluid in children.',
  ],

  clinicalPearls: [
    'A persistent unexplained tachycardia after bowel surgery is an anastomotic leak until proven otherwise.',
    'Never pass a urethral catheter when there is blood at the meatus after pelvic trauma; obtain a urethrogram or place a suprapubic catheter.',
    'In a jaundiced patient a palpable, non-tender gallbladder points to malignancy, not stones (Courvoisier).',
    'A small amount of free fluid on CT with no solid organ injury after blunt trauma suggests a hollow viscus or mesenteric injury.',
    'Necrotising fasciitis hurts far more than it looks; a low LRINEC score does not exclude it, and only debridement treats it.',
    'Always exclude phaeochromocytoma before operating on a patient with medullary thyroid cancer, and alpha-block before beta-block.',
    'A fissure off the midline or a fistula that will not heal should prompt biopsy for Crohn\'s disease, tuberculosis, HIV-related disease or cancer.',
    'Rectal bleeding in a young Nigerian adult is not haemorrhoids until the rectum has been examined; colorectal cancer occurs in the young here.',
  ],

  commonMistakes: [
    'Sending an unstable trauma patient to the CT scanner instead of resolving the problem in the resuscitation room or theatre.',
    'Correcting chronic hyponatraemia too quickly, causing osmotic demyelination.',
    'Delaying exploration of a suspected testicular torsion to obtain a Doppler ultrasound.',
    'Treating cholangitis with antibiotics alone and postponing drainage in a patient who is not improving.',
    'Giving prophylactic antibiotics in acute pancreatitis or continuing surgical prophylaxis for days after a clean operation.',
    'Calculating burn fluids from the time of hospital arrival rather than the time of injury, or counting erythema in the TBSA.',
    'Operating on a child with pyloric stenosis before the metabolic alkalosis and hypokalaemia have been corrected.',
    'Waiting for loss of pulses before diagnosing compartment syndrome.',
  ],

  references: [
    'Williams NS, O\'Connell PR, McCaskie AW, editors. Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.',
    'Badoe EA, Archampong EQ, da Rocha-Afodu JT, editors. Principles and Practice of Surgery, Including Pathology in the Tropics. 4th ed. Accra: Ghana Publishing Corporation; 2009.',
    'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.',
    'CRASH-2 trial collaborators. Effects of tranexamic acid on death, vascular occlusive events, and blood transfusion in trauma patients with significant haemorrhage (CRASH-2): a randomised, placebo-controlled trial. Lancet. 2010;376(9734):23–32.',
    'Singer M, Deutschman CS, Seymour CW, et al. The Third International Consensus Definitions for Sepsis and Septic Shock (Sepsis-3). JAMA. 2016;315(8):801–810.',
    'Evans L, Rhodes A, Alhazzani W, et al. Surviving Sepsis Campaign: international guidelines for management of sepsis and septic shock 2021. Crit Care Med. 2021;49(11):e1063–e1143.',
    'Banks PA, Bollen TL, Dervenis C, et al. Classification of acute pancreatitis 2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102–111.',
    'Kiriyama S, Kozaka K, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis. J Hepatobiliary Pancreat Sci. 2018;25(1):17–30.',
    'Strasberg SM, Hertl M, Soper NJ. An analysis of the problem of biliary injury during laparoscopic cholecystectomy. J Am Coll Surg. 1995;180(1):101–125.',
    'Alvarado A. A practical score for the early diagnosis of acute appendicitis. Ann Emerg Med. 1986;15(5):557–564.',
    'Blatchford O, Murray WR, Blatchford M. A risk score to predict need for treatment for upper-gastrointestinal haemorrhage. Lancet. 2000;356(9238):1318–1321.',
    'Cibas ES, Ali SZ. The 2017 Bethesda System for Reporting Thyroid Cytopathology. Thyroid. 2017;27(11):1341–1346.',
    'World Health Organization. Global Guidelines for the Prevention of Surgical Site Infection. 2nd ed. Geneva: WHO; 2018.',
    'Löfgren J, Nordin P, Ibingira C, Matovu A, Galiwango E, Wladis A. A randomized trial of low-cost mesh in groin hernia repair. N Engl J Med. 2016;374(2):146–153.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old motorcyclist is brought in after a collision. He is alert but anxious and confused at times, pulse 132/min, blood pressure 88/60 mmHg, respiratory rate 30/min and cold peripheries. He has a closed femoral shaft fracture and a tender abdomen. Approximately what proportion of his blood volume has he lost?`,
      options: [
        `Less than 15%`,
        `15–30%`,
        `31–40%`,
        `About 50%`,
        `More than 60%`,
      ],
      correctAnswer: 2,
      explanation: `Tachycardia above 120, a falling systolic pressure, tachypnoea and confusion fit ATLS class III haemorrhage, a loss of about 31–40% of blood volume (1,500–2,000 mL in a 70 kg man). Class II (15–30%) causes tachycardia with a preserved systolic pressure, so hypotension excludes it. Class I produces minimal changes. Losses above 40% (class IV) cause marked hypotension, negligible urine output and lethargy. The key teaching point is that hypotension appears only after about a third of the volume has gone.`,
    },
    {
      id: 'q2',
      question: `A 25-year-old man is stabbed in the right chest. He is in respiratory distress with absent breath sounds on the right, distended neck veins, trachea deviated to the left and blood pressure 70/40 mmHg. What is the most appropriate immediate action?`,
      options: [
        `Decompress the right chest with a needle or finger thoracostomy`,
        `Request an urgent portable chest X-ray`,
        `Perform pericardiocentesis`,
        `Intubate and ventilate with positive pressure`,
        `Transfer immediately for emergency thoracotomy`,
      ],
      correctAnswer: 0,
      explanation: `Distress, absent breath sounds, distended neck veins, tracheal deviation away from the affected side and hypotension define tension pneumothorax, a clinical diagnosis treated immediately by decompression, followed by a chest drain. Waiting for an X-ray wastes minutes the patient does not have. Pericardiocentesis treats tamponade, which also raises the JVP but does not abolish breath sounds or shift the trachea. Positive pressure ventilation before decompression worsens the tension. Thoracotomy may follow but is not the first step.`,
    },
    {
      id: 'q3',
      question: `A 19-year-old student is struck on the right temple during a fight. He is briefly unconscious, then talks normally for two hours before becoming drowsy, with a dilating right pupil and left-sided weakness. What is the most likely CT finding?`,
      options: [
        `A crescentic hyperdense collection crossing the right suture lines`,
        `Diffuse cerebral oedema with effaced basal cisterns`,
        `Blood in the basal cisterns and sylvian fissure`,
        `A biconvex hyperdense collection limited by the right suture lines`,
        `Multiple small haemorrhages at the grey–white matter junction`,
      ],
      correctAnswer: 3,
      explanation: `A temporal blow, a lucid interval and then deterioration with an ipsilateral dilating pupil and contralateral weakness is the classic picture of an extradural haematoma, usually from the middle meningeal artery. On CT it is biconvex and does not cross sutures because the dura is attached at them. An acute subdural is crescentic, crosses sutures and usually follows severe brain injury without a lucid interval. Subarachnoid blood and diffuse axonal injury do not produce this pattern of focal deterioration.`,
    },
    {
      id: 'q4',
      question: `A 62-year-old woman who has never had abdominal surgery presents with colicky abdominal pain, bilious vomiting and distension for two days. She has a tender, irreducible lump below and lateral to the left pubic tubercle. What is the most likely diagnosis?`,
      options: [
        `Obstructed indirect inguinal hernia`,
        `Strangulated femoral hernia`,
        `Obturator hernia`,
        `Saphena varix`,
        `Inguinal lymphadenitis`,
      ],
      correctAnswer: 1,
      explanation: `A tender irreducible lump below and lateral to the pubic tubercle in an older woman with small bowel obstruction is a femoral hernia, the hernia with the highest strangulation risk; tenderness suggests strangulation and mandates urgent operation. Inguinal hernias emerge above and medial to the tubercle. An obturator hernia is rarely palpable in the groin and presents with the Howship–Romberg sign. A saphena varix is soft, compressible and has a cough thrill, and lymphadenitis would not cause intestinal obstruction.`,
    },
    {
      id: 'q5',
      question: `A 14-year-old boy has had fever for 2 weeks treated as malaria at a chemist. He now has severe generalised abdominal pain, abdominal rigidity, pulse 128/min and free gas under the diaphragm. After resuscitation, what operative finding is most likely?`,
      options: [
        `Perforated anterior duodenal ulcer`,
        `Perforated gangrenous appendix`,
        `Perforated Meckel's diverticulum`,
        `Perforated sigmoid colon`,
        `Perforation on the antimesenteric border of the terminal ileum`,
      ],
      correctAnswer: 4,
      explanation: `Two weeks of fever followed by peritonitis and pneumoperitoneum in a Nigerian adolescent is typical of typhoid ileal perforation, which occurs through ulcerated Peyer's patches on the antimesenteric border of the terminal ileum, usually in the second or third week. Perforated duodenal ulcer is uncommon at this age and is not preceded by prolonged fever. Appendicitis rarely causes significant free gas. Meckel's perforation and sigmoid perforation are much rarer and lack this preceding febrile illness.`,
    },
    {
      id: 'q6',
      question: `A 58-year-old woman has fever with rigors, jaundice and right upper quadrant pain. She is confused, blood pressure 80/50 mmHg despite 2 L of crystalloid, and ultrasound shows a dilated common bile duct with stones. After starting antibiotics and vasopressor support, what is the most appropriate next step?`,
      options: [
        `Continue antibiotics for 48 hours and reassess`,
        `Urgent biliary drainage, preferably by ERCP`,
        `Emergency open cholecystectomy`,
        `Magnetic resonance cholangiopancreatography`,
        `Elective laparoscopic cholecystectomy in 6 weeks`,
      ],
      correctAnswer: 1,
      explanation: `Charcot's triad with confusion and hypotension (Reynolds' pentad) indicates Tokyo grade III cholangitis with organ dysfunction. Management is resuscitation, organ support, antibiotics and urgent biliary drainage, preferably by ERCP, or percutaneous or simple open drainage if unavailable. Antibiotics alone cannot drain infected bile under pressure, and waiting 48 hours risks death. MRCP adds nothing when ultrasound already shows the cause. Cholecystectomy does not decompress the duct and is too much surgery for a shocked patient; it follows later.`,
    },
    {
      id: 'q7',
      question: `A 45-year-old man is admitted with acute alcohol-related pancreatitis. On day 1 he develops renal and respiratory failure requiring support, which persists at 72 hours. CT shows no necrosis. According to the revised Atlanta classification, how is his pancreatitis classified?`,
      options: [
        `Mild acute pancreatitis`,
        `Moderately severe acute pancreatitis`,
        `Acute necrotising pancreatitis`,
        `Severe acute pancreatitis`,
        `Infected pancreatitis`,
      ],
      correctAnswer: 3,
      explanation: `The revised Atlanta classification defines severe acute pancreatitis by persistent organ failure lasting more than 48 hours, regardless of necrosis. Moderately severe disease has transient organ failure that resolves within 48 hours, or local or systemic complications without persistent organ failure. Mild disease has no organ failure or complications. Necrotising pancreatitis is a morphological description, and CT here shows none, while infection requires evidence such as gas in a collection or positive cultures.`,
    },
    {
      id: 'q8',
      question: `During a laparoscopic cholecystectomy for acute cholecystitis, the hepatocystic triangle is densely inflamed and, after 40 minutes, the critical view of safety cannot be achieved. What is the most appropriate course of action?`,
      options: [
        `Perform a subtotal cholecystectomy or convert using a bail-out strategy`,
        `Clip and divide the most obvious tubular structure entering the gallbladder`,
        `Continue blunt dissection in the triangle until the anatomy becomes clear`,
        `Abandon the operation and give antibiotics only`,
        `Perform a hepaticojejunostomy`,
      ],
      correctAnswer: 0,
      explanation: `When the critical view of safety cannot be achieved, a bail-out strategy such as subtotal cholecystectomy, fundus-first dissection or conversion avoids bile duct injury, which most often results from misidentifying the common bile duct as the cystic duct. Clipping the most obvious structure is exactly the mechanism of classic injury. Persistent dissection in a densely inflamed triangle risks vascular and ductal injury. Simply abandoning may be reasonable only with drainage by cholecystostomy, and hepaticojejunostomy treats an injury that has not occurred.`,
    },
    {
      id: 'q9',
      question: `A 60-year-old man presents with haematemesis. At endoscopy a 1.5 cm duodenal ulcer has a non-bleeding visible vessel in its base. What is the most appropriate management?`,
      options: [
        `Proton pump inhibitor therapy alone and discharge the next day`,
        `Immediate laparotomy and under-running of the ulcer`,
        `Repeat endoscopy in 24 hours before deciding treatment`,
        `Helicobacter pylori eradication therapy alone`,
        `Endoscopic dual therapy followed by high-dose proton pump inhibitor`,
      ],
      correctAnswer: 4,
      explanation: `A non-bleeding visible vessel is Forrest IIa, which carries a high rebleeding risk and needs endoscopic haemostasis, best with dual therapy (adrenaline injection plus thermal or mechanical treatment), followed by high-dose proton pump inhibitor. PPI alone is suitable only for low-risk stigmata such as a flat spot or clean base (IIc and III). Surgery is reserved for failed endoscopic control. Waiting 24 hours without treatment exposes him to rebleeding, and H. pylori eradication is needed later but does not achieve haemostasis.`,
    },
    {
      id: 'q10',
      question: `A 70-year-old man from a rural community presents with 3 days of gross abdominal distension, absolute constipation and minimal tenderness. He has had two similar episodes that resolved. Abdominal X-ray shows a large inverted U-shaped loop arising from the pelvis. He has no peritonism and his lactate is normal. What is the most appropriate initial management?`,
      options: [
        `Immediate laparotomy and Hartmann's procedure`,
        `Barium enema`,
        `Rigid sigmoidoscopic decompression with a flatus tube, then elective sigmoid colectomy`,
        `Neostigmine infusion`,
        `Colonoscopic decompression with no further surgery`,
      ],
      correctAnswer: 2,
      explanation: `Sigmoid volvulus is common in Africa and shows the "coffee bean" loop described. In the absence of gangrene or peritonitis, endoscopic decompression with a rigid sigmoidoscope and flatus tube is the first step, followed by elective sigmoid colectomy in the same admission because recurrence is very frequent, as his history shows. Immediate laparotomy is for gangrene or failed decompression. Neostigmine treats pseudo-obstruction, not a mechanical twist. A contrast enema adds little here, and decompression without later resection invites recurrence.`,
    },
    {
      id: 'q11',
      question: `A 16-year-old boy wakes with sudden severe left scrotal pain and vomiting 3 hours ago. The left testis lies high and horizontally, is exquisitely tender, and the cremasteric reflex is absent. What is the most appropriate next step?`,
      options: [
        `Colour Doppler ultrasound before deciding on surgery`,
        `Antibiotics for epididymo-orchitis`,
        `Analgesia, scrotal support and review in 24 hours`,
        `Urinalysis and urine culture`,
        `Immediate scrotal exploration with bilateral orchidopexy`,
      ],
      correctAnswer: 4,
      explanation: `Sudden severe pain in an adolescent with a high, horizontal testis and absent cremasteric reflex is testicular torsion, a clinical diagnosis. Salvage is highest when the cord is untwisted within about 6 hours, so immediate exploration with fixation of both testes (because the bell-clapper anomaly is usually bilateral) is required. Doppler ultrasound may be falsely reassuring and costs time. Epididymo-orchitis is more gradual and often has urinary symptoms; treating it empirically or observing would lose the testis.`,
    },
    {
      id: 'q12',
      question: `A 3-week-old first-born boy has had projectile non-bilious vomiting for 5 days. He is dehydrated, and a small firm mass is palpable in the epigastrium during a test feed. Which blood gas and electrolyte pattern is most likely?`,
      options: [
        `Hyperchloraemic metabolic acidosis with hyperkalaemia`,
        `Normal anion gap acidosis with hyponatraemia`,
        `Hypochloraemic hypokalaemic metabolic alkalosis`,
        `Respiratory alkalosis with normal potassium`,
        `Raised anion gap acidosis with hypoglycaemia`,
      ],
      correctAnswer: 2,
      explanation: `Infantile hypertrophic pyloric stenosis causes loss of gastric hydrochloric acid, producing hypochloraemic metabolic alkalosis. The kidney conserves sodium in exchange for potassium and hydrogen ions, so hypokalaemia follows and the urine may become paradoxically acidic. Acidosis would suggest severe dehydration with shock or another diagnosis, such as sepsis. Respiratory alkalosis is not the primary disturbance. The alkalosis must be corrected with saline, glucose and potassium before pyloromyotomy to reduce the risk of postoperative apnoea.`,
    },
    {
      id: 'q13',
      question: `A 2-day-old neonate who passed meconium normally develops sudden bilious vomiting. The abdomen is not distended and the baby looks well. What is the most appropriate next step?`,
      options: [
        `Observe and continue feeds, as non-distended abdomen excludes obstruction`,
        `Urgent upper gastrointestinal contrast study to exclude malrotation`,
        `Rectal suction biopsy`,
        `Abdominal ultrasound for pyloric stenosis`,
        `Start formula feeds and review in 48 hours`,
      ],
      correctAnswer: 1,
      explanation: `Bilious vomiting in a neonate is malrotation with midgut volvulus until proven otherwise; the abdomen is often not distended because the obstruction is proximal, and the bowel can infarct within hours. An urgent upper GI contrast study confirms malrotation, or the baby goes straight to laparotomy if unstable. Observation or continued feeding risks loss of the entire midgut. Rectal biopsy investigates Hirschsprung disease, which presents with delayed meconium and distension. Pyloric stenosis produces non-bilious vomiting at several weeks.`,
    },
    {
      id: 'q14',
      question: `A 30-year-old 60 kg woman sustains flame burns at 08:00 and arrives at hospital at 12:00. She has partial- and full-thickness burns of the whole anterior trunk and the entire right upper limb, plus erythema of the face. No fluid was given before arrival. Using the ATLS 10th edition rate, how much Hartmann's solution should she receive between 12:00 and 16:00?`,
      options: [
        `810 mL`,
        `1,620 mL`,
        `2,160 mL`,
        `2,430 mL`,
        `3,240 mL`,
      ],
      correctAnswer: 1,
      explanation: `The burn is anterior trunk 18% plus right upper limb 9%, totalling 27%; facial erythema is excluded. ATLS gives 2 x 60 x 27, or 3,240 mL in 24 hours for an adult thermal burn, with half (1,620 mL) due in the first 8 hours from injury, ending at 16:00. Nothing was given before arrival, so all 1,620 mL must run over the remaining 4 hours. 810 mL spreads the first half over 8 hours from arrival, 2,160 mL counts the facial erythema as a 9% burn, 2,430 mL uses the child rate of 3 mL, and 3,240 mL is the whole day (it is also the first-8-hour figure of the historical Parkland 4 mL formula, now replaced by ATLS 2 mL for adult thermal burns).`,
    },
    {
      id: 'q15',
      question: `A 26-year-old man had a tibial shaft fracture placed in an above-knee cast 8 hours ago. He now has severe leg pain unrelieved by opioids and pain on passive extension of the toes. Pedal pulses are palpable. After splitting the cast, the pain persists. What is the most appropriate management?`,
      options: [
        `Urgent four-compartment fasciotomy`,
        `Elevate the leg above heart level and reassess in 4 hours`,
        `Increase the opioid dose and observe`,
        `Arrange an arterial duplex scan`,
        `Apply a new, looser cast`,
      ],
      correctAnswer: 0,
      explanation: `Pain out of proportion to the injury and pain on passive stretch after a tibial fracture indicate acute compartment syndrome; palpable pulses do not exclude it, because compartment pressure exceeds capillary perfusion pressure long before it occludes arteries. When splitting the cast fails, urgent fasciotomy decompressing all four leg compartments is required. Elevation above the heart reduces arterial inflow and is harmful. Escalating analgesia masks progression, and an arterial scan or recasting delays treatment while muscle dies.`,
    },
    {
      id: 'q16',
      question: `A 55-year-old diabetic man has a foul-smelling swollen foot with a plantar abscess, crepitus and gangrene of the fourth toe. He is febrile with a blood glucose of 22 mmol/L. What is the most appropriate management in addition to resuscitation, insulin and intravenous antibiotics?`,
      options: [
        `Urgent incision, drainage and debridement including toe amputation`,
        `Daily dressings and review in the diabetic clinic`,
        `Hyperbaric oxygen therapy before any surgery`,
        `Below-knee amputation within the next 6 weeks after glucose control`,
        `Magnetic resonance imaging of the foot before deciding on surgery`,
      ],
      correctAnswer: 0,
      explanation: `A diabetic foot with abscess, gas (crepitus) and gangrene is a limb- and life-threatening infection that needs urgent surgical source control: drainage of all pus, excision of necrotic tissue and amputation of the gangrenous toe, with relook debridement as needed. Antibiotics and glucose control alone cannot sterilise pus. Dressings and delayed decisions allow spread up the tendon sheaths. Hyperbaric oxygen is an unproven adjunct and must not delay surgery. MRI is unnecessary to decide on drainage, and major amputation is not the first step if the foot can be saved.`,
    },
    {
      id: 'q17',
      question: `A 38-year-old woman has a 2 cm thyroid nodule. Fine-needle aspiration is reported as Bethesda category IV (follicular neoplasm). Why can cytology not establish whether this lesion is benign or malignant?`,
      options: [
        `Follicular cells are too sparse in aspirates to be assessed`,
        `Follicular carcinoma lacks the nuclear features seen in benign nodules`,
        `Follicular carcinoma always secretes calcitonin, which FNA cannot measure`,
        `Follicular lesions are always hyperfunctioning and need isotope scanning`,
        `Malignancy is defined by capsular or vascular invasion, seen only on histology`,
      ],
      correctAnswer: 4,
      explanation: `Follicular adenoma and follicular carcinoma look identical cytologically; carcinoma is defined histologically by invasion of the tumour capsule or blood vessels, which requires examination of the whole capsule after excision. Hence Bethesda IV lesions undergo molecular testing or diagnostic lobectomy. The aspirates are often cellular, not sparse. Nuclear features (grooves, inclusions) characterise papillary, not follicular, carcinoma. Calcitonin is a marker of medullary carcinoma, and most follicular neoplasms are not hyperfunctioning.`,
    },
    {
      id: 'q18',
      question: `A 42-year-old man with medullary thyroid carcinoma and a family history of the disease is scheduled for total thyroidectomy. His blood pressure is 170/110 mmHg with episodic headaches and sweating. What is the most important step before thyroidectomy?`,
      options: [
        `Start a beta-blocker to control his tachycardia`,
        `Measure serum calcitonin to confirm the diagnosis`,
        `Measure plasma or urinary metanephrines`,
        `Arrange a radioiodine uptake scan`,
        `Proceed with surgery under general anaesthesia with arterial monitoring`,
      ],
      correctAnswer: 2,
      explanation: `Familial medullary thyroid carcinoma suggests MEN2, and episodic headache, sweating and hypertension point to a phaeochromocytoma. It must be excluded by plasma or urinary metanephrines and, if present, removed first after alpha-blockade, because operating on an unrecognised phaeochromocytoma can cause a lethal hypertensive crisis. A beta-blocker alone may precipitate crisis through unopposed alpha stimulation. Calcitonin is useful but does not address the immediate danger. Medullary tumours do not take up iodine, and proceeding without testing is unsafe.`,
    },
    {
      id: 'q19',
      question: `A 32-year-old Nigerian woman presents with a 4 cm hard, mobile breast lump discovered 3 months ago. There are no palpable axillary nodes. Which approach best establishes the diagnosis?`,
      options: [
        `Fine-needle aspiration cytology alone`,
        `Clinical examination, breast ultrasound and core needle biopsy`,
        `Mammography alone`,
        `Excision biopsy as the first investigation`,
        `Serum CA 15-3 and CEA`,
      ],
      correctAnswer: 1,
      explanation: `Every breast lump needs triple assessment: clinical examination, imaging appropriate to age (ultrasound in a woman of 32 because dense breast tissue limits mammography) and core needle biopsy, which gives histological type, grade and receptor status needed to plan treatment. FNA cannot distinguish invasive from in situ disease and does not reliably give receptor status. Mammography alone is insensitive in young women. Excision biopsy as the first test may compromise definitive surgery and delay neoadjuvant therapy. Tumour markers are not diagnostic.`,
    },
    {
      id: 'q20',
      question: `A 68-year-old man presents with acute urinary retention. A urethral catheter cannot be passed despite two careful attempts with a 14 Fr catheter. What is the most appropriate next step?`,
      options: [
        `Repeated forceful attempts with a metal catheter introducer`,
        `Start tamsulosin and attempt catheterisation tomorrow`,
        `Emergency transurethral resection of the prostate`,
        `Suprapubic catheterisation`,
        `Intravenous fluids and diuretics to promote voiding`,
      ],
      correctAnswer: 3,
      explanation: `When urethral catheterisation fails, the bladder should be drained by suprapubic catheterisation, which relieves the painful retention without traumatising the urethra. Forceful instrumentation by an inexperienced operator creates false passages and strictures. Alpha-blockers help a trial without catheter but do not relieve established retention today. Emergency TURP without bladder drainage and preparation is inappropriate, and diuretics in obstructed retention increase bladder distension and pain. After drainage, watch for post-obstructive diuresis.`,
    },
    {
      id: 'q21',
      question: `Six days after an anterior resection, a 56-year-old man has a pulse of 118/min, temperature 38.2 °C, new abdominal tenderness and his white cell count has risen. A malaria smear is positive with scanty parasites. What is the most likely cause of his deterioration?`,
      options: [
        `Clinical malaria`,
        `Atelectasis`,
        `Deep vein thrombosis`,
        `Anastomotic leak`,
        `Drug fever`,
      ],
      correctAnswer: 3,
      explanation: `Tachycardia, fever, abdominal tenderness and rising inflammatory markers on the fifth to eighth day after a colorectal anastomosis indicate an anastomotic leak until proven otherwise, and contrast CT is needed. Scanty parasitaemia is common in endemic areas and must not stop the search for a surgical cause. Atelectasis causes fever in the first 48 hours without abdominal signs. DVT usually appears later and does not explain new abdominal tenderness. Drug fever is a diagnosis of exclusion.`,
    },
    {
      id: 'q22',
      question: `A 50-year-old man with diabetes presents with severe perineal and scrotal pain, scrotal swelling with dusky skin and crepitus, temperature 39 °C and blood pressure 90/60 mmHg. He has a long-standing urethral stricture. What is the most important intervention after resuscitation and antibiotics?`,
      options: [
        `Ultrasound of the scrotum to exclude testicular torsion`,
        `Urgent radical surgical debridement of all necrotic tissue`,
        `Suprapubic catheterisation alone`,
        `Hyperbaric oxygen therapy`,
        `Daily saline dressings and review after 48 hours`,
      ],
      correctAnswer: 1,
      explanation: `Perineal pain, dusky scrotal skin, crepitus and shock in a diabetic man with a urethral stricture is Fournier gangrene, a necrotising fasciitis. Survival depends on urgent radical debridement, repeated until all necrotic tissue is removed, together with antibiotics and resuscitation; delay to debridement is the most important modifiable determinant of death. Suprapubic diversion may be added but does not treat the infection. Ultrasound for torsion delays treatment and fits neither the age nor the signs. Hyperbaric oxygen and dressings alone are inadequate.`,
    },
    {
      id: 'q23',
      question: `A 9-month-old boy has had intermittent screaming episodes with drawing up of the legs for 3 days, vomiting and red currant jelly stools. He is dehydrated with a tender sausage-shaped right upper quadrant mass, guarding and abdominal X-ray showing free gas. What is the most appropriate management after resuscitation?`,
      options: [
        `Laparotomy with operative reduction or resection`,
        `Air enema reduction under fluoroscopy`,
        `Hydrostatic reduction under ultrasound guidance`,
        `Nasogastric decompression and observation`,
        `Barium enema to confirm the diagnosis`,
      ],
      correctAnswer: 0,
      explanation: `This is intussusception presenting late, as is common in Nigeria. Free gas and peritonism indicate perforation, which is an absolute contraindication to enema reduction; the child needs resuscitation and laparotomy with manual reduction or resection of non-viable bowel. Air or hydrostatic reduction is first-line only in a stable child without peritonitis or perforation. Observation risks progression of sepsis, and a barium enema is both unnecessary for diagnosis and dangerous with a perforation.`,
    },
    {
      id: 'q24',
      question: `A 63-year-old man with diabetes has calf claudication at 100 metres. His ankle–brachial pressure index is 1.4 on both sides, and foot pulses are hard to feel. How should this result be interpreted?`,
      options: [
        `He has normal arterial circulation and his pain is musculoskeletal`,
        `He has mild peripheral arterial disease only`,
        `He has critical limb ischaemia requiring amputation`,
        `He has bilateral deep vein thrombosis`,
        `The index is falsely elevated by incompressible calcified arteries`,
      ],
      correctAnswer: 4,
      explanation: `An ABPI above about 1.3 indicates incompressible, calcified tibial arteries, common in diabetes and chronic kidney disease, and makes the index unreliable and falsely reassuring. Toe pressures, toe–brachial index or duplex imaging are needed. The normal range is about 0.9–1.3, so his result does not demonstrate normal flow, and claudication with weak pulses suggests significant arterial disease. Critical ischaemia cannot be diagnosed from this value, and the ABPI does not assess venous thrombosis.`,
    },
    {
      id: 'q25',
      question: `A 68-year-old man presents with progressive painless jaundice, pruritus, pale stools and weight loss. Examination reveals a smooth, non-tender, palpable gallbladder. What is the most likely diagnosis?`,
      options: [
        `Choledocholithiasis`,
        `Acute cholecystitis`,
        `Carcinoma of the head of the pancreas`,
        `Viral hepatitis`,
        `Mirizzi syndrome`,
      ],
      correctAnswer: 2,
      explanation: `Courvoisier's law states that in the presence of jaundice a palpable gallbladder is unlikely to be due to stones, because chronically inflamed stone-bearing gallbladders are fibrosed and cannot distend. Progressive painless jaundice with weight loss and a palpable gallbladder suggests malignant obstruction below the cystic duct, most commonly pancreatic head carcinoma. Choledocholithiasis gives fluctuating, often painful jaundice. Cholecystitis is painful and febrile. Hepatitis does not distend the gallbladder, and Mirizzi syndrome is stone-related.`,
    },
  ],
};

export default article;
