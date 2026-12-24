import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Surgical Radiology: Imaging for the Surgeon',

  overview: `Very few surgical decisions are now made without an image. The surgeon who books a laparotomy for a perforated typhoid ileum, drains a liver abscess, stages a rectal cancer or decides that a stable patient with a lacerated spleen can be watched on the ward is acting on a picture as much as on the history and examination. Imaging has changed what we operate on, when we operate and how we operate; it has also created new hazards, including radiation exposure, contrast reactions, kidney injury, delayed treatment of the unstable patient and the cascade of investigations that follows an incidental finding.

This lecture is written for the surgeon, not the radiologist. Its aim is that the final-year student and the surgical resident can choose the right examination for the clinical question, request it properly, read the common plain films and ultrasound images themselves, understand what the radiologist's report means (including the classification systems that reports increasingly use), recognise the dangers of each modality and use imaging sensibly in a hospital where the CT scanner may be broken, the MRI waiting list is long and the patient is paying out of pocket.

We start with the principles of choosing and requesting an examination, then radiation protection and contrast media, which apply to everything that follows. Each modality is then covered in turn: plain radiography, ultrasound (including point-of-care and FAST), computed tomography, magnetic resonance imaging, contrast fluoroscopy, and nuclear medicine with PET-CT. Later sections take a problem-based view: imaging in trauma, imaging of the acute abdomen condition by condition, oncological staging and the radiological reporting systems (BI-RADS, TI-RADS, Bosniak, the adrenal incidentaloma), and interventional radiology as a partner to surgery. The lecture closes with special groups (pregnancy, children, the elderly) and with practice in resource-limited settings such as ours.

Three principles run through everything. First, the image answers a clinical question; if you cannot state the question, you are not ready to request the examination. Second, the unstable patient goes to the resuscitation room or the theatre, not the scanner. Third, the best imaging test is the one that is available, safe for this patient and likely to change management today.`,

  learningObjectives: [
    'Select the most appropriate imaging modality for common surgical problems, justifying the choice by diagnostic accuracy, radiation dose, availability, cost and the stability of the patient.',
    'Write a complete, clinically useful imaging request and explain the legal and ethical duties of the referrer under radiation protection principles (justification, optimisation, ALARA).',
    'Interpret the chest and abdominal radiograph systematically, recognising pneumoperitoneum, pneumothorax, bowel obstruction, volvulus and misplaced tubes and lines.',
    'Describe the windows, findings and limitations of FAST and eFAST, and of point-of-care ultrasound in the surgical patient.',
    'Explain the principles of CT (Hounsfield units, contrast phases) and MRI (T1, T2, diffusion, MRCP) well enough to choose the right protocol and read a report critically.',
    'Prevent, recognise and treat adverse reactions to iodinated and gadolinium contrast, including anaphylactoid reactions and contrast-associated acute kidney injury.',
    'Apply validated decision rules (Canadian CT head rule, NEXUS, Canadian C-spine rule) and organ injury grading to imaging in trauma.',
    'Use radiological classification systems (BI-RADS, ACR TI-RADS, Bosniak, revised Atlanta collections) to plan surgical management.',
    'Adapt imaging strategy for pregnant women, children and elderly patients, and for practice in hospitals with limited imaging resources.',
  ],

  sections: [
    {
      title: 'Principles of Imaging Selection and Requesting',
      content: `Imaging is a consultation with a colleague. The radiologist protocols the examination, decides whether contrast is needed, chooses the phases of a CT scan and the sequences of an MRI, and writes a report whose emphasis depends entirely on the question you asked. A request that says "abdominal pain ?cause" will produce a generic examination and a generic report. A request that says "two days of right iliac fossa pain, guarding, white cell count raised, 24-year-old woman, last menstrual period five weeks ago, pregnancy test negative: appendicitis or tubo-ovarian pathology?" allows the radiologist to choose ultrasound first, to look at the ovaries and to comment on the appendix specifically.`,
      subsections: [
        {
          title: 'The questions to ask before requesting',
          content: `Before any examination, the referrer should be able to answer five questions:

1. What is the clinical question, and will the answer change management?
2. Has the question already been answered by a previous study (check old films and reports)?
3. Is this the best test for this question, or would a simpler, cheaper, radiation-free test do?
4. Is the patient stable enough to leave the resuscitation area, and who will accompany them?
5. Are there contraindications: pregnancy, renal impairment, previous contrast reaction, metformin, implanted devices or metallic foreign bodies (for MRI), claustrophobia, inability to lie flat?

Evidence-based referral guidelines exist to help. The Royal College of Radiologists' iRefer guidance (UK) and the American College of Radiology Appropriateness Criteria grade each modality for each clinical scenario. Neither is written for a hospital with one CT scanner and intermittent power, but both are a useful starting point and are widely used in examinations.`,
        },
        {
          title: 'Writing a good request',
          content: `A complete request contains:

- Patient identity (two identifiers), age, sex, ward and the name and contact number of the requesting doctor.
- A concise clinical history with the relevant examination findings and results.
- The specific question to be answered.
- Pregnancy status for women of reproductive age (commonly taken as 12–55 years in UK practice; local policies vary) when the examination involves the abdomen or pelvis.
- Renal function and diabetes status when iodinated contrast is likely.
- Allergy history, especially previous contrast reactions.
- Infection-control status and mobility (needs a trolley, oxygen, escort).
- Urgency, honestly stated.

The request is a legal document. Under radiation protection legislation in most countries (the Ionising Radiation (Medical Exposure) Regulations in the UK; the Nigerian Nuclear Regulatory Authority regulates radiation practice in Nigeria) the referrer must supply enough clinical information for the practitioner to justify the exposure. An exposure that cannot be justified should not take place.`,
        },
        {
          title: 'Choosing between modalities',
          content: `The table compares the main modalities on the attributes that matter in surgical practice.

| Modality | Ionising radiation | Strengths | Limitations |
|---|---|---|---|
| Plain radiograph | Yes, low dose | Cheap, fast, portable, widely available; bone, chest, gas | Poor soft-tissue contrast; two-dimensional |
| Ultrasound | No | Portable, real-time, cheap, Doppler flow; fluid, gallbladder, solid organs, children, pregnancy | Operator dependent; limited by gas, bone, obesity |
| CT | Yes, moderate to high | Fast, reproducible, whole body; trauma, acute abdomen, staging | Radiation, contrast risks, cost, needs stable patient |
| MRI | No | Best soft-tissue contrast; rectum, liver, biliary tree, spine, perianal, pelvis | Slow, expensive, scarce; device and metal contraindications; claustrophobia |
| Fluoroscopy with contrast | Yes | Dynamic function (swallow, leak, reflux, reduction of intussusception) | Radiation; largely replaced by CT and endoscopy for diagnosis |
| Nuclear medicine and PET | Yes (internal) | Function and metabolism; occult bleeding, Meckel's, parathyroid, metastases | Poor anatomical detail without CT fusion; limited availability |

The modern sequence for many problems is ultrasound first, CT second and MRI for specific questions. In children and pregnancy the order is ultrasound, then MRI, then CT only if the answer is still needed.`,
        },
      ],
    },
    {
      title: 'Radiation Protection and Dose',
      content: `Ionising radiation (X-rays and gamma rays) damages DNA. Its effects are described as **deterministic** (tissue reactions with a threshold dose below which they do not occur, such as skin erythema, cataract, sterility and, in the fetus, malformation) and **stochastic** (probabilistic effects without a threshold, chiefly cancer and heritable effects, whose probability rises with dose). Diagnostic imaging almost never reaches deterministic thresholds, with the exception of long fluoroscopically guided interventional procedures, which can burn the skin. The concern in diagnostic imaging is the small stochastic cancer risk, which is greater in children because their tissues are more radiosensitive and they have more years in which a cancer can develop.`,
      subsections: [
        {
          title: 'Typical effective doses',
          content: `Effective dose is measured in millisieverts (mSv). Figures vary with equipment and technique; the values below are typical published approximations for adults and are best remembered as orders of magnitude compared with natural background radiation, which is roughly 2–3 mSv per year in most countries.

| Examination | Typical effective dose (mSv) | Equivalent background radiation |
|---|---|---|
| Chest radiograph (PA) | About 0.02 | A few days |
| Limb radiograph | Less than 0.01 | About a day |
| Abdominal radiograph | About 0.7 | About 3–4 months |
| CT head | About 2 | About 8–12 months |
| CT chest | About 5–7 | About 2–3 years |
| CT abdomen and pelvis | About 8–10 | About 3–4 years |
| Multiphase CT or trauma CT | 15–20 or more | 5–8 years or more |
| Bone scan (Tc-99m) | About 4–6 | About 2 years |
| FDG PET-CT | About 10–25 | Several years |

A single CT of the abdomen therefore gives roughly the dose of several hundred chest films. This is why repeated CT scanning in young patients (for example, repeated CT for recurrent abdominal pain or for follow-up of a stable lesion) needs a clear justification.`,
        },
        {
          title: 'Justification, optimisation and ALARA',
          content: `Radiation protection rests on three principles from the International Commission on Radiological Protection:

- **Justification**: the expected benefit of the exposure must outweigh its risk. A test that will not change management is not justified, however small the dose.
- **Optimisation**: the dose should be As Low As Reasonably Achievable (ALARA) consistent with answering the question: correct collimation, low-dose protocols (for example low-dose CT for renal colic), avoiding unnecessary phases and avoiding repeat exposures by getting the request right first time.
- **Dose limitation**: applies to staff and the public, not to patients, for whom justification and optimisation are the controls.

For theatre staff using an image intensifier (fluoroscopy during orthopaedic fixation, ERCP, on-table cholangiography, vascular and urological procedures) the protective measures are **time, distance and shielding**: minimise screening time, use pulsed fluoroscopy and last-image hold, stand as far from the tube as practical (dose falls with the square of the distance), keep the tube under the table, wear a lead apron and thyroid collar, and wear a personal dosimeter. Hands should never be in the primary beam.`,
        },
      ],
    },
    {
      title: 'Contrast Media: Choice, Reactions and the Kidney',
      content: `Contrast agents increase the difference between tissues on an image. Surgeons need to know four groups: iodinated contrast (for CT, angiography and fluoroscopy), gadolinium-based contrast (for MRI), barium sulphate (for gastrointestinal fluoroscopy) and gas (air or carbon dioxide, for example in air enema reduction of intussusception or CO2 angiography). Ultrasound contrast agents (microbubbles) are increasingly used for characterising liver lesions and have a very good safety profile.`,
      subsections: [
        {
          title: 'Iodinated, barium and water-soluble agents',
          content: `Modern intravenous iodinated contrast is non-ionic and low-osmolar (or iso-osmolar), which has made severe reactions much rarer than with the older high-osmolar ionic agents.

For the gastrointestinal tract the choice between barium and water-soluble contrast is a classic examination question:

| Situation | Preferred agent | Reason |
|---|---|---|
| Suspected perforation or anastomotic leak | Water-soluble iodinated (e.g. diatrizoate, Gastrografin, or non-ionic agents) | Barium in the peritoneum causes severe granulomatous peritonitis and adhesions |
| Risk of aspiration (swallow in a patient with dysphagia, tracheo-oesophageal fistula) | Non-ionic low-osmolar agent or dilute barium | Hyperosmolar Gastrografin aspirated into the lungs causes pulmonary oedema |
| Adhesive small bowel obstruction (diagnostic and therapeutic challenge) | Gastrografin | Hyperosmolar effect draws fluid into the lumen; transit to colon predicts resolution |
| Meconium ileus (uncomplicated) | Dilute water-soluble enema | Therapeutic: loosens inspissated meconium |
| Fine mucosal detail, no suspicion of perforation | Barium (double contrast) | Better coating; now largely replaced by endoscopy and CT |
| Suspected large bowel obstruction with possible perforation | Water-soluble enema or CT | Barium above an obstruction can inspissate and harden |

Hyperosmolar water-soluble agents in children and the elderly can cause significant fluid shifts and hypovolaemia, so they should be diluted and the patient kept hydrated.`,
        },
        {
          title: 'Hypersensitivity reactions and their treatment',
          content: `Acute reactions to intravenous contrast occur within an hour, most within the first few minutes. They are classified as mild (limited urticaria, pruritus, nausea, transient flushing), moderate (diffuse urticaria, bronchospasm without hypoxia, facial oedema without airway compromise, vasovagal reaction responding to treatment) and severe (anaphylactoid shock, laryngeal oedema, severe bronchospasm with hypoxia, seizures, cardiac arrest). Most are not IgE-mediated, which is why "seafood allergy" is not a specific risk factor for contrast reactions; the important risk factor is a **previous reaction to the same class of contrast**, followed by asthma and multiple allergies.

Management follows standard anaphylaxis principles:

- Stop the injection, call for help, assess airway, breathing and circulation.
- For anaphylaxis: adrenaline (epinephrine) 1 mg/mL (1:1000) **0.5 mg intramuscularly** into the anterolateral thigh in an adult (0.01 mg/kg in a child, maximum 0.5 mg), repeated every 5 minutes if needed.
- High-flow oxygen, lie the patient flat with legs raised (or sitting if breathless), intravenous crystalloid bolus for hypotension.
- Salbutamol by nebuliser for bronchospasm; atropine for a vasovagal reaction with bradycardia.
- Antihistamines and corticosteroids are second-line and do not replace adrenaline.

Every room where contrast is injected must have a resuscitation trolley, oxygen, suction and staff trained to use them. Premedication for patients with a previous moderate or severe reaction is practised in North America (the American College of Radiology describes an oral regimen of prednisolone or prednisone 50 mg at 13, 7 and 1 hour before injection with an antihistamine 1 hour before), whereas European guidance places less faith in premedication and emphasises choosing a different agent or a different test. Premedication reduces but does not abolish risk, and breakthrough reactions occur.`,
        },
        {
          title: 'Contrast-associated acute kidney injury',
          content: `The old term contrast-induced nephropathy has been revised. Large propensity-matched studies have shown that much of the creatinine rise once attributed to intravenous contrast reflects the patient's illness rather than the contrast itself, and the risk from modern intravenous agents in patients with normal or mildly reduced function is very low. The terms now used are **contrast-associated AKI** (a rise in creatinine after contrast, whatever the cause) and **contrast-induced AKI** (where contrast is judged causative).

Risk is concentrated in patients with an **eGFR below 30 mL/min/1.73 m²** or with established acute kidney injury; intra-arterial injection with first-pass renal exposure (coronary and renal angiography) carries more risk than intravenous injection. Diabetes, dehydration, sepsis, heart failure, myeloma and nephrotoxic drugs add to risk mainly in patients who already have reduced function.

Prevention:

- Check renal function before contrast in at-risk patients, but **never delay contrast for a life-threatening indication** (suspected aortic dissection, mesenteric ischaemia, major trauma) while waiting for a creatinine.
- Consider whether a non-contrast study, ultrasound or MRI without contrast will answer the question.
- Give intravenous isotonic fluid (0.9% saline or Hartmann's) before and after contrast in high-risk patients (eGFR below 30 or AKI); this is the intervention with the most support, although trials such as AMACING found no benefit from prophylactic hydration in moderate-risk patients, so routine hydration of everyone is not needed.
- Use the lowest dose that answers the question and avoid repeated studies within 48–72 hours.
- Withhold nephrotoxic drugs (NSAIDs, aminoglycosides) where possible.
- N-acetylcysteine and sodium bicarbonate have not shown benefit over saline in large trials and are not recommended routinely.

**Metformin**: the concern is lactic acidosis if contrast precipitates renal failure. Current ACR and European guidance is that patients with eGFR of 30 or more and no acute kidney injury may continue metformin. Those with eGFR below 30 or acute kidney injury (and, in European guidance, those with eGFR below 45 receiving intra-arterial contrast with first-pass renal exposure) should stop metformin at the time of the study and restart after 48 hours once renal function is confirmed stable. Local policies vary, so check your hospital's protocol.`,
        },
        {
          title: 'Gadolinium agents for MRI',
          content: `Gadolinium-based contrast agents are given in much smaller volumes than iodinated agents and acute reactions are rarer. Two safety issues matter:

- **Nephrogenic systemic fibrosis (NSF)**: a progressive, sometimes fatal fibrosing disorder of skin and internal organs, seen in patients with severe renal impairment (eGFR below 30) or on dialysis given the older, less stable linear agents. With the more stable agents classified by the ACR as group II (mostly macrocyclic) the risk is now considered extremely low, but gadolinium is still given to patients with severe renal impairment only when necessary, at the lowest dose.
- **Gadolinium retention**: small amounts are retained in the brain (dentate nucleus and globus pallidus) and bone after repeated doses, particularly of linear agents. No clinical harm has been proven, but it is a further reason for justification.

Gadolinium crosses the placenta and its use in pregnancy is avoided unless essential. Breastfeeding need not be interrupted after either iodinated or gadolinium contrast; the amount reaching the infant is negligible.`,
        },
      ],
    },
    {
      title: 'Plain Radiography: The Chest Film',
      content: `The plain chest radiograph remains the most commonly requested imaging test in surgical practice: preoperatively, in trauma, after central line and chest drain insertion, in suspected perforation and in the breathless postoperative patient. Every surgeon must be able to read it unaided at night.

A standard film is postero-anterior (PA), erect, in full inspiration. Portable films on the ward or in resuscitation are antero-posterior (AP) and often supine: the heart appears magnified, the mediastinum widened, and air and fluid behave differently, which leads to frequent errors.`,
      subsections: [
        {
          title: 'A systematic approach',
          content: `Use the same sequence every time:

1. Check patient details, date and time, projection (PA or AP, erect or supine) and side marker.
2. Assess quality: rotation (spinous processes midway between the medial ends of the clavicles), inspiration (about six anterior ribs or ten posterior ribs above the diaphragm), penetration (vertebrae just visible through the heart).
3. Tubes, lines and devices: endotracheal tube tip about 3–7 cm above the carina in an adult (ideally around 5 cm with the head neutral); central venous catheter tip at the cavo-atrial junction or low superior vena cava; nasogastric tube below the diaphragm in the stomach; chest drain within the thorax with all side holes inside.
4. Airway and mediastinum: tracheal position, mediastinal width and contour, aortic knuckle, hila.
5. Lungs and pleura: compare zones left with right, look for pneumothorax at the apices and lateral margins, effusion, consolidation, masses.
6. Heart: size (cardiothoracic ratio under 50% on a PA film), shape and borders.
7. Diaphragm and below: free gas under the diaphragm, gastric bubble position.
8. Bones and soft tissues: rib fractures, clavicles, surgical emphysema, breast shadows (a missing breast shadow means mastectomy).
9. Review areas: apices, behind the heart, below the diaphragm, hila.`,
        },
        {
          title: 'Pneumoperitoneum on the erect chest film',
          content: `The erect chest radiograph is the classic test for free intraperitoneal gas in suspected perforated viscus (perforated peptic ulcer, typhoid ileal perforation, perforated diverticulum or colonic tumour). The patient should be sitting or standing upright for about 10 minutes before the film so that gas can rise. Under ideal conditions very small volumes of gas can be detected, but in practice free gas is missed on a substantial proportion of perforations, particularly posterior duodenal and contained perforations. **A normal erect chest film does not exclude perforation**; if clinical suspicion remains, CT is far more sensitive.

Mimics of free gas include Chilaiditi sign (colon interposed between liver and diaphragm, with haustra visible), the normal gastric bubble under the left hemidiaphragm, subdiaphragmatic fat and a subphrenic abscess. Remember that free gas is expected for several days after laparotomy or laparoscopy, so it is not on its own evidence of an anastomotic leak in the early postoperative period.

If the patient cannot sit up, a **left lateral decubitus** abdominal film (right side up) shows gas collecting over the liver.`,
        },
        {
          title: 'Pneumothorax, haemothorax and the supine film',
          content: `On an erect film a pneumothorax shows as a visible visceral pleural line with no lung markings beyond it. On a supine film air collects anteriorly and inferiorly, producing a hyperlucent costophrenic recess that is abnormally deep (the **deep sulcus sign**), a sharp heart border and lucency over the upper abdomen.

**Tension pneumothorax is a clinical diagnosis.** Respiratory distress, hypotension, tracheal deviation, absent breath sounds and distended neck veins call for immediate needle or finger decompression, not a radiograph. A film taken in this situation documents an avoidable delay.

A haemothorax on an erect film blunts the costophrenic angle once roughly 200–300 mL has accumulated; on a supine film blood layers posteriorly and causes only a diffuse haze over the hemithorax, which is easily missed. Ultrasound detects both pneumothorax and haemothorax more sensitively than the supine film.

A widened mediastinum after deceleration injury, loss of the aortic knuckle, depression of the left main bronchus, deviation of the nasogastric tube to the right and an apical pleural cap suggest **blunt aortic injury** and demand CT angiography.`,
        },
      ],
    },
    {
      title: 'Plain Radiography: The Abdominal Film',
      content: `The abdominal radiograph has been displaced by CT for most acute abdominal problems because its sensitivity is low and a normal film rarely excludes serious disease. Most guidelines now advise against its routine use for non-specific abdominal pain. It remains useful, and widely available in Nigerian hospitals, for suspected bowel obstruction, sigmoid volvulus, toxic megacolon, radio-opaque foreign bodies, urinary calculi and the position of tubes, drains and stents. The standard film is supine; an erect abdominal film adds little and has largely been abandoned.`,
      subsections: [
        {
          title: 'Gas pattern and the 3–6–9 rule',
          content: `Normal maximum diameters are summarised by the **3–6–9 rule**: small bowel up to 3 cm, colon up to 6 cm and caecum up to 9 cm. Beyond these values, dilatation is present and the risk of caecal perforation rises sharply once the caecum exceeds about 9–12 cm, especially with a competent ileocaecal valve (closed-loop large bowel obstruction).

| Feature | Small bowel | Large bowel |
|---|---|---|
| Position | Central | Peripheral, framing the abdomen |
| Number of loops | Many | Few |
| Fold pattern | Valvulae conniventes cross the whole width (stack of coins) | Haustra cross only part of the width |
| Diameter | Abnormal above 3 cm | Abnormal above 6 cm (caecum above 9 cm) |
| Contents | Fluid and gas, rarely faeces | Faeces may be visible |

In small bowel obstruction, look for dilated central loops with a paucity of colonic gas; the **string of beads** sign (small gas bubbles trapped between valvulae in a fluid-filled bowel) is a useful clue when loops are fluid-filled and gasless. Gas in the bowel wall (pneumatosis intestinalis) or the portal vein suggests ischaemia, and gas in the biliary tree with small bowel obstruction and an ectopic calcified stone suggests **gallstone ileus** (Rigler's triad).`,
        },
        {
          title: 'Volvulus and free gas on the abdominal film',
          content: `**Sigmoid volvulus**, common in Nigerian and other African adults, produces a massively distended, haustra-less inverted U loop rising out of the pelvis (the **coffee bean** sign). The apex lies high in the abdomen, classically under the left hemidiaphragm, although a very large loop may extend toward the right upper quadrant; the two limbs converge toward the left iliac fossa, and the loop may overlap the liver shadow or the descending colon. A water-soluble contrast enema shows a smooth tapered **bird's beak** at the twist; CT shows the **whirl** sign of twisted mesentery.

**Caecal volvulus** produces a dilated caecum displaced to the left upper quadrant or centre of the abdomen, with the apex pointing to the left, often with small bowel dilatation and a collapsed distal colon.

On a supine abdominal film, free gas may show as:

- **Rigler's sign**: both sides of the bowel wall visible because gas lies inside and outside it.
- **Football sign**: a large oval lucency over the abdomen (typical in neonates and children with large perforations).
- Visible falciform ligament outlined by gas.
- Triangular pockets of gas between loops.

**Toxic megacolon** in severe colitis (ulcerative colitis, infective colitis, amoebic colitis) shows a transverse colon above 6 cm with loss of haustra and mucosal islands; serial films guide the decision for colectomy.`,
        },
        {
          title: 'Calcification and foreign bodies',
          content: `Abnormal calcification on an abdominal film includes renal and ureteric calculi (most calcium-containing stones are radio-opaque; pure uric acid stones are radiolucent on plain film but visible on CT), gallstones (only a minority are radio-opaque), pancreatic calcification in chronic pancreatitis (including tropical calcific pancreatitis), calcified lymph nodes, phleboliths (round, with a lucent centre, in the pelvis, a common mimic of ureteric stones), calcified aortic aneurysm wall, appendicolith and calcified fibroids or dermoid teeth.

Ingested foreign bodies in children are common. A coin in the oesophagus lies en face on the AP film (flat disc); a **button battery** shows a double-ring or halo outline and in the oesophagus is an emergency because it causes liquefactive necrosis within hours. Magnets, multiple or with another metal object, can trap bowel wall between them and cause perforation.`,
        },
      ],
    },
    {
      title: 'Ultrasound and Point-of-Care Ultrasound',
      content: `Ultrasound uses high-frequency sound waves (typically 2–15 MHz) reflected at tissue interfaces. Higher frequencies give better resolution but less penetration: linear high-frequency probes (7–15 MHz) are used for superficial structures (thyroid, breast, testis, vessels, soft-tissue lumps, lung pleura), and curvilinear low-frequency probes (2–5 MHz) for the abdomen and pelvis. Fluid is anechoic (black), with posterior acoustic enhancement; calcified stones and bone are echogenic with a posterior acoustic shadow; gas reflects almost all sound and causes reverberation artefact. Doppler shows the direction and velocity of flow.

Ultrasound is safe, cheap, portable, repeatable and free of radiation, which makes it the backbone of surgical imaging in Nigeria. Its weakness is operator dependence, and the surgeon who learns to scan gains a diagnostic tool that goes everywhere.`,
      subsections: [
        {
          title: 'FAST and eFAST in trauma',
          content: `Focused Assessment with Sonography in Trauma (FAST) is a rapid bedside examination for free fluid, performed as an adjunct to the primary survey. The four standard windows are:

1. Right upper quadrant: the hepatorenal space (Morison's pouch), the most dependent part of the upper abdomen in a supine patient and the commonest site of positive findings.
2. Left upper quadrant: the splenorenal space and the space between spleen and diaphragm.
3. Pelvis: the rectovesical pouch in males or the pouch of Douglas in females, best seen through a full bladder.
4. Subxiphoid or parasternal: the pericardium, for haemopericardium and tamponade.

The **extended FAST (eFAST)** adds both anterior chest walls to look for pneumothorax (absence of lung sliding, the barcode or stratosphere sign on M-mode, and the **lung point**, which is highly specific) and the lung bases for haemothorax.

Interpretation in context:

- An unstable patient with a positive FAST and no other explanation needs a laparotomy (or, in a pelvic fracture with a negative FAST, pelvic binder and angioembolisation or preperitoneal packing).
- A stable patient with a positive FAST needs CT to grade the organ injury and plan non-operative management.
- **A negative FAST does not exclude injury**: FAST does not reliably detect small volumes of blood, retroperitoneal haemorrhage (kidney, pancreas, duodenum, major vessels), hollow viscus injury or diaphragmatic injury. Repeat FAST if the condition changes.
- False positives include ascites, peritoneal dialysis fluid and physiological pelvic fluid in women.`,
        },
        {
          title: 'Ultrasound in the acute abdomen',
          content: `Ultrasound is the first-line test for many acute surgical conditions:

- **Acute cholecystitis**: gallstones (often impacted in the neck), gallbladder wall thickening above 3 mm, pericholecystic fluid and a **sonographic Murphy's sign** (maximal tenderness when the probe presses directly over the gallbladder). Common bile duct diameter above about 6 mm (larger in the elderly and after cholecystectomy) suggests obstruction; distal duct stones are often hidden by duodenal gas.
- **Acute appendicitis**: a non-compressible, blind-ending tubular structure with an outer diameter above 6 mm, with or without an appendicolith, surrounding echogenic inflamed fat and increased wall flow on Doppler. A normal appendix that is seen and compressible effectively excludes appendicitis; failure to see the appendix is not a normal result.
- **Intussusception** in infants: a target (doughnut) sign in transverse section and a pseudo-kidney sign in longitudinal section, usually in the right abdomen. Ultrasound sensitivity in experienced hands approaches 100%.
- **Hypertrophic pyloric stenosis**: pyloric muscle thickness of 3 mm or more and canal length of about 15–17 mm or more, with failure of gastric contents to pass.
- **Liver abscess** (amoebic or pyogenic, both common in our setting): a hypoechoic lesion with low-level internal echoes; ultrasound guides aspiration or catheter drainage.
- **Testicular torsion**: absent or reduced intratesticular flow on Doppler and the whirlpool sign of a twisted cord. Clinical suspicion of torsion should never wait for a scan; exploration within six hours gives the best chance of salvage.
- Ectopic pregnancy, ovarian torsion, tubo-ovarian abscess, hydronephrosis, abdominal aortic aneurysm and free fluid.`,
        },
        {
          title: 'Doppler and superficial ultrasound',
          content: `Duplex ultrasound (B-mode plus Doppler) is the first-line test for:

- **Deep vein thrombosis**: a non-compressible vein with intraluminal echoes. Two-point or whole-leg compression ultrasound is standard.
- **Peripheral arterial disease**: stenosis grading by peak systolic velocity ratio; surveillance of bypass grafts.
- **Carotid stenosis**: grading by velocity criteria before endarterectomy.
- **Arteriovenous fistula** planning and surveillance for haemodialysis access.
- **Varicose veins**: saphenofemoral and saphenopopliteal reflux mapping before treatment.

High-frequency ultrasound of the neck, breast, scrotum, groin and soft tissues characterises lumps, distinguishes solid from cystic, detects abscesses needing drainage, assesses hernias dynamically (with Valsalva) and guides fine-needle aspiration and core biopsy. Ultrasound-guided vascular access and regional nerve blocks are now standard of care where equipment is available.`,
        },
      ],
    },
    {
      title: 'Computed Tomography',
      content: `CT acquires a rotating fan of X-rays through the patient and reconstructs cross-sectional images. Modern multidetector scanners acquire the whole chest, abdomen and pelvis in a few seconds with thin slices that can be reformatted in any plane (coronal, sagittal, curved) and rendered in three dimensions. CT is fast, reproducible and less operator dependent than ultrasound, and it has become the default test for most acute surgical problems in adults in well-resourced hospitals.`,
      subsections: [
        {
          title: 'Hounsfield units and windows',
          content: `Each pixel is assigned an attenuation value in **Hounsfield units (HU)**, with water defined as 0 and air as about −1000.

| Tissue | Approximate HU |
|---|---|
| Air | −1000 |
| Lung | −900 to −500 |
| Fat | −100 to −50 |
| Water, simple fluid, bile, urine | 0 to 20 |
| Soft tissue, unenhanced | 20 to 60 |
| Unclotted (free) blood | About 30 to 45 |
| Clotted blood | About 45 to 70 or higher (the sentinel clot) |
| Active contrast extravasation | Usually above 85–90 on arterial or venous phase |
| Enhanced vessels in arterial phase | 150 to 400 |
| Cortical bone | Above 700, often above 1000 |
| Metal | Above 2000 (with streak artefact) |

Images are viewed with different **windows** (width and level) to show particular tissues: soft tissue window for abdomen, lung window for pneumothorax and nodules (and for free gas, which is easier to see on a lung window), bone window for fractures and brain window for the head. Free gas, small pneumothoraces and fractures are missed when only the soft tissue window is reviewed.

The highest-attenuation clot lies next to the bleeding organ (the **sentinel clot sign**), a useful pointer to the source of haemoperitoneum. A lesion measuring 10 HU or less on an unenhanced scan in the adrenal gland is diagnostic of a lipid-rich adenoma.`,
        },
        {
          title: 'Contrast phases and protocols',
          content: `The timing of a CT after intravenous contrast determines what it shows best:

| Phase | Approximate timing after injection | Best for |
|---|---|---|
| Unenhanced | Before contrast | Calculi, haemorrhage, calcification, baseline for enhancement, adrenal density |
| Arterial (CT angiography) | About 15–40 seconds (bolus-tracked) | Active bleeding, aneurysm, dissection, mesenteric ischaemia, hypervascular tumours (HCC, neuroendocrine) |
| Portal venous | About 60–70 seconds | Routine abdomen and pelvis, most staging, abscess, solid organ injury |
| Delayed or excretory | Several minutes (often 5–15 minutes) | Urinary tract injury and urothelial tumours (CT urography), washout of adrenal lesions, delayed extravasation |

Oral contrast is no longer routine for most acute abdominal CT because it delays the scan without improving diagnostic accuracy for conditions such as appendicitis; it remains useful in selected cases (suspected leak, fistula, postoperative collection, thin patients with little intra-abdominal fat). Rectal contrast is used occasionally to assess a low anastomosis.

Common protocols worth knowing by name: **CT KUB** (low-dose unenhanced for renal colic), **CT urography** (three phases including excretory), **CT angiography** (arterial phase for bleeding, aneurysm, ischaemia, trauma), **CT colonography** (insufflated colon, for screening or incomplete colonoscopy), **pancreatic protocol CT** (late arterial and portal venous for resectability), **triple-phase liver CT** and the **trauma pan-scan**.`,
        },
        {
          title: 'Reading a CT report critically',
          content: `Surgeons should look at the images themselves, not only read the report. Before theatre, review the images with the radiologist when the decision is difficult. Useful habits:

- Read the clinical question on the request and check the report answers it.
- Look for the words that drive decisions: "free gas", "active extravasation (contrast blush)", "closed loop", "transition point", "reduced mural enhancement", "pneumatosis", "portal venous gas", "collection suitable for drainage", "fat stranding".
- In obstruction, find the transition point and look for signs of strangulation (reduced wall enhancement, mesenteric oedema, free fluid, closed-loop configuration, whirl sign).
- Note incidental findings and decide who will act on them; an incidental finding left unaddressed in a discharge letter is a common medicolegal failure.
- Remember the limitations: early ischaemia, small bowel and hollow viscus injuries in trauma, small peritoneal deposits and isodense lesions can all be missed.`,
        },
      ],
    },
    {
      title: 'Magnetic Resonance Imaging',
      content: `MRI places the patient in a strong magnetic field (typically 1.5 or 3 tesla) and uses radiofrequency pulses to excite hydrogen nuclei, mainly in water and fat. The signal they emit as they relax depends on the tissue environment, giving soft-tissue contrast far superior to CT without ionising radiation. Its disadvantages are long scan times, motion artefact (bowel, breathing), cost, limited availability in Nigeria and strict safety requirements.`,
      subsections: [
        {
          title: 'Sequences the surgeon should recognise',
          content: `| Sequence | Fluid (water, CSF, bile, urine) | Fat | Main uses |
|---|---|---|---|
| T1-weighted | Dark | Bright | Anatomy; fat-containing lesions; methaemoglobin (subacute blood) bright; post-gadolinium enhancement |
| T2-weighted | Bright | Bright (unless fat-suppressed) | Pathology (oedema, inflammation, tumour, collections, fistula tracks) |
| STIR or fat-suppressed T2 | Bright | Dark | Oedema, inflammation, perianal fistula, bone marrow oedema |
| Diffusion-weighted (DWI) with ADC map | Restricted diffusion is bright on DWI and dark on ADC | Not applicable | Abscess, highly cellular tumour, acute stroke, lymph nodes |
| MRCP (heavily T2-weighted) | Very bright | Suppressed | Biliary and pancreatic ducts without contrast |
| Dynamic post-gadolinium T1 | Depends on enhancement | Usually fat-suppressed | Liver lesion characterisation, tumour vascularity |

A simple rule: on T2, water is white ("T2 = H2O"). Pus and highly cellular tumour restrict diffusion, which helps distinguish an abscess from a cystic tumour and helps find small liver metastases.`,
        },
        {
          title: 'Surgical indications for MRI',
          content: `MRI is the test of choice or a key test for:

- **Rectal cancer local staging**: T stage, mesorectal fascia (circumferential resection margin) involvement, extramural venous invasion (EMVI), nodal status and lateral pelvic nodes. A tumour within 1 mm of the mesorectal fascia predicts a threatened margin and drives the decision for neoadjuvant therapy.
- **Perianal fistula**: tracks, secondary extensions and abscesses classified by the Parks system and, on MRI, by the St James's University Hospital grades; essential for complex and recurrent fistulae and Crohn's disease.
- **Biliary tree**: MRCP detects common bile duct stones, strictures, choledochal cysts and pancreatic duct anomalies non-invasively, sparing patients a purely diagnostic ERCP.
- **Liver**: characterisation of focal lesions (haemangioma, focal nodular hyperplasia, adenoma, hepatocellular carcinoma, metastases), especially with liver-specific (hepatobiliary) contrast agents.
- **Pancreas**: cystic lesions (intraductal papillary mucinous neoplasm and other cystic neoplasms).
- **Musculoskeletal**: soft-tissue sarcoma staging, osteomyelitis (including the diabetic foot), spinal cord compression, ligament and meniscal injury.
- **Breast**: implant integrity, high-risk screening, problem solving and extent of disease.
- **Pelvis**: gynaecological malignancy staging, prostate cancer (multiparametric MRI with PI-RADS scoring).
- **Pregnancy**: appendicitis and other acute abdominal problems when ultrasound is inconclusive, without gadolinium.`,
        },
        {
          title: 'MRI safety',
          content: `The magnetic field is always on. Ferromagnetic objects become projectiles, and implanted devices can move, heat or malfunction. Every patient (and every staff member entering the scanner room) must complete a safety screening questionnaire. Important contraindications and cautions:

- Cardiac pacemakers and implantable defibrillators: traditionally absolute contraindications; many newer devices are **MR-conditional** and can be scanned under a specific protocol with cardiology support.
- Older ferromagnetic intracranial aneurysm clips: absolute contraindication.
- Cochlear implants and some neurostimulators: usually contraindicated or conditional.
- **Metallic foreign bodies in the orbit** (metalworkers, welders, gunshot or blast injury): obtain orbital radiographs first; movement can cause blindness.
- Retained bullets and shrapnel near vital structures.
- Most modern orthopaedic implants, sternal wires, surgical clips and coronary stents are safe, though they cause local artefact.
- Oxygen cylinders, monitors, infusion pumps and resuscitation equipment must be MR-conditional; resuscitation is carried out after removing the patient from the scanner room.

Critically ill and ventilated patients can be scanned only with MR-compatible equipment and experienced staff, which limits MRI in acute surgical emergencies.`,
        },
      ],
    },
    {
      title: 'Contrast Fluoroscopy and Nuclear Medicine',
      content: `Fluoroscopy produces real-time X-ray images and, combined with contrast, shows function and flow. Many diagnostic fluoroscopic studies have been replaced by endoscopy and CT, but several remain important in surgical practice, particularly in children and where CT is unavailable. Nuclear medicine uses radioactive tracers to image physiology rather than anatomy; fused with CT (SPECT-CT, PET-CT) it combines function with anatomical detail.`,
      subsections: [
        {
          title: 'Fluoroscopic studies still used by surgeons',
          content: `- **Water-soluble contrast swallow or meal**: suspected oesophageal perforation (Boerhaave syndrome, iatrogenic), postoperative leak after oesophagectomy or bariatric surgery, gastric outlet obstruction. CT with oral contrast is increasingly preferred.
- **Upper gastrointestinal contrast study in the infant with bilious vomiting**: the key test for **malrotation with midgut volvulus**. An abnormally placed duodenojejunal flexure (to the right of the left pedicle of the vertebra or below the duodenal bulb) and the **corkscrew** appearance of a twisted duodenum confirm the diagnosis. Bilious vomiting in a neonate is malrotation until proved otherwise and needs this study or surgery urgently.
- **Contrast enema**: Hirschsprung disease (transition zone with a reversed rectosigmoid ratio; do not give rectal washouts before the study; rectal biopsy confirms), meconium ileus, distal anastomotic leak before stoma closure, colonic strictures.
- **Gastrografin challenge in adhesive small bowel obstruction**: about 100 mL of water-soluble contrast is given orally or via the nasogastric tube; contrast reaching the colon on a film taken within 24 hours predicts resolution without surgery, and failure suggests the need to operate. The Bologna guidelines support this approach in patients without signs of strangulation, and it may also shorten hospital stay.
- **Retrograde urethrogram**: suspected urethral injury (blood at the meatus, pelvic fracture, high-riding prostate, perineal butterfly haematoma) before any attempt at catheterisation.
- **Cystogram**: bladder rupture. Retrograde CT cystography with adequate bladder distension (at least about 300–350 mL in an adult) is preferred; passive filling by excreted contrast is not sufficient to exclude rupture. Intraperitoneal rupture outlines bowel loops; extraperitoneal rupture shows flame-shaped extravasation around the bladder base.
- **Air or hydrostatic enema reduction of intussusception** under fluoroscopic or ultrasound guidance in the stable child without peritonitis or perforation.
- **Fistulography, sinography and T-tube cholangiography**, and intraoperative cholangiography during cholecystectomy.`,
        },
        {
          title: 'Nuclear medicine for the surgeon',
          content: `| Study | Tracer | Surgical use |
|---|---|---|
| Hepatobiliary scintigraphy (HIDA) | Tc-99m iminodiacetic acid derivatives | Acute cholecystitis (gallbladder not visualised because the cystic duct is obstructed), bile leak after cholecystectomy, biliary atresia in neonates |
| Meckel's scan | Tc-99m pertechnetate | Ectopic gastric mucosa in a Meckel's diverticulum in a child with painless rectal bleeding |
| Labelled red cell scan | Tc-99m labelled red cells | Intermittent lower GI bleeding; detects slower bleeding than angiography and allows delayed imaging |
| Bone scan | Tc-99m methylene diphosphonate | Skeletal metastases (prostate, breast), occult fractures, osteomyelitis |
| Parathyroid scan | Tc-99m sestamibi (often with SPECT-CT) | Localisation of a parathyroid adenoma before focused parathyroidectomy |
| Thyroid scintigraphy | Tc-99m pertechnetate or I-123 | Hot versus cold nodule, toxic nodular goitre, ectopic thyroid |
| Renogram | Tc-99m MAG3 (function and drainage) or DMSA (cortical scarring, split function) | Pelviureteric junction obstruction, split renal function before nephrectomy, reflux scarring |
| Sentinel lymph node mapping | Tc-99m labelled colloid, often with blue dye | Breast cancer and melanoma staging |
| FDG PET-CT | Fluorine-18 fluorodeoxyglucose | Staging and response assessment of lymphoma, lung, oesophageal and other cancers; recurrence; occult primary |

The detection thresholds commonly quoted for gastrointestinal bleeding are roughly 0.1–0.5 mL/min for a labelled red cell scan, about 0.3–0.5 mL/min for CT angiography and about 0.5–1.0 mL/min for catheter angiography; the exact figures vary between studies. CT angiography is now the first-line test in most centres because it is fast, widely available and shows the site and cause.

**FDG uptake is not specific for cancer.** Infection and inflammation (tuberculosis, abscess, sarcoidosis, recent surgery) and normal tissues (brain, heart, urinary tract, brown fat) take up FDG. In a country where tuberculosis is common, a PET-avid node is not proof of metastasis; tissue diagnosis matters.`,
        },
      ],
    },
    {
      title: 'Imaging in Trauma',
      content: `In trauma, imaging serves resuscitation and never the other way round. The ATLS approach places the chest radiograph, pelvic radiograph and FAST as **adjuncts to the primary survey**, performed in the resuscitation room without moving the patient. CT is a **secondary survey** investigation for haemodynamically stable or stabilised patients. The phrase to remember is that the CT scanner is the "doughnut of death" for the unstable patient: a patient who is hypotensive despite resuscitation needs the operating theatre or angiography suite, guided by clinical findings, chest and pelvic films and FAST.`,
      subsections: [
        {
          title: 'Head and cervical spine decision rules',
          content: `Validated clinical decision rules reduce unnecessary CT without missing important injuries.

**Canadian CT head rule** (adults with minor head injury, GCS 13–15 with witnessed loss of consciousness, amnesia or disorientation). CT is required for any of:

- High risk for neurosurgical intervention: GCS below 15 at 2 hours after injury, suspected open or depressed skull fracture, any sign of basal skull fracture (haemotympanum, raccoon eyes, Battle's sign, CSF otorrhoea or rhinorrhoea), two or more episodes of vomiting, age 65 years or older.
- Medium risk for brain injury on CT: amnesia before impact of 30 minutes or more, dangerous mechanism (pedestrian struck by a vehicle, ejection from a vehicle, fall from more than 3 feet or five stairs).

The rule does not apply to children, to patients taking anticoagulants or with a bleeding disorder, or to those who had a seizure after the injury; these patients were excluded from the derivation study and generally need CT. The UK NICE head injury guideline uses similar criteria and adds anticoagulant use and seizures, with time targets for scanning.

**Cervical spine.** The **NEXUS criteria** state that imaging is not required if all five are absent: posterior midline tenderness, focal neurological deficit, altered level of alertness, intoxication and a painful distracting injury. The **Canadian C-spine rule** is more specific: high-risk factors (age 65 years or more, dangerous mechanism, paraesthesia in the extremities) mandate imaging; if low-risk factors allow safe assessment, the patient who can actively rotate the neck 45 degrees left and right needs no imaging. In adults, CT has replaced plain radiographs for cervical spine imaging where available; MRI is used for neurological deficit or suspected ligamentous injury.`,
        },
        {
          title: 'Reading the trauma CT head',
          content: `Every surgeon on call must recognise the life-threatening findings on an unenhanced CT head, because the decision to refer, transfer or perform an emergency burr hole may rest on them. Acute blood is bright (hyperdense) on CT for the first few days, becomes isodense with brain at roughly one to three weeks, and then turns dark (hypodense) as it becomes chronic.

| Lesion | CT appearance | Typical cause and course |
|---|---|---|
| Extradural (epidural) haematoma | Biconvex (lentiform) hyperdensity; does not cross suture lines; may cross the midline and the tentorium | Temporal bone fracture tearing the middle meningeal artery; lucid interval in a minority; rapid deterioration |
| Acute subdural haematoma | Crescentic hyperdensity along the convexity; crosses sutures but not the falx | Torn bridging veins; often with underlying brain injury; worse prognosis than extradural |
| Chronic subdural haematoma | Crescentic hypodense or mixed-density collection | Elderly, alcohol, anticoagulants; weeks of confusion, headache or hemiparesis |
| Traumatic subarachnoid haemorrhage | Blood in sulci and cisterns | Common after trauma; may cause vasospasm |
| Contusion | Patchy hyperdensity, often frontal and temporal poles, may blossom over 24–48 hours | Coup and contrecoup injury |
| Diffuse axonal injury | CT often near normal; small haemorrhages at grey-white junction, corpus callosum, brainstem | Rotational acceleration; coma out of proportion to CT; MRI more sensitive |

Signs of mass effect that demand urgent neurosurgical discussion are midline shift, effacement of the basal cisterns and a thick collection. The Brain Trauma Foundation surgical management guidelines (2006) suggest evacuation of an extradural haematoma larger than 30 mL regardless of GCS, and of an acute subdural haematoma thicker than 10 mm or with midline shift above 5 mm. Always review the bone window for skull vault and base fractures, and the soft tissues for scalp haematoma, which marks the side of impact.`,
        },
        {
          title: 'Chest, abdomen and pelvis',
          content: `- **Chest**: the supine chest film identifies large haemothorax, pneumothorax, a widened mediastinum, rib fractures, flail segments and tube position. CT detects occult pneumothorax, pulmonary contusion, aortic injury and spinal fractures. Many occult pneumothoraces in stable patients can be observed, though a chest drain is advised before positive pressure ventilation in some protocols.
- **Abdomen**: contrast-enhanced CT (portal venous phase, often with an arterial phase) is the investigation for the stable patient. It grades solid organ injury, detects active extravasation (contrast blush) and guides non-operative management. Hollow viscus and mesenteric injuries are the classic CT misses; unexplained free fluid without solid organ injury in a male, bowel wall thickening and mesenteric stranding suggest them, and serial examination is essential.
- **Pelvis**: an AP pelvic radiograph in the resuscitation room identifies unstable pelvic fractures (open book, vertical shear) that need a pelvic binder; CT defines the fracture and active bleeding, which is treated by angioembolisation (arterial) or preperitoneal packing (largely venous) with external fixation.
- **Urinary tract**: delayed excretory phase CT for renal and ureteric injury; retrograde urethrogram before catheterisation when urethral injury is suspected; CT cystography for bladder injury.

Whole-body CT ("pan-scan") is widely used in severely injured stable patients. The REACT-2 randomised trial found no difference in in-hospital mortality between immediate total-body CT and conventional imaging with selective CT, so the decision should be made on clinical grounds and local resources rather than reflexively.`,
        },
        {
          title: 'Organ injury grading on CT',
          content: `The American Association for the Surgery of Trauma (AAST) Organ Injury Scale grades liver, spleen, kidney and other organ injuries from I to V. The spleen is a good example:

| AAST grade (spleen, simplified) | CT findings |
|---|---|
| I | Subcapsular haematoma under 10% of surface area; laceration under 1 cm deep |
| II | Subcapsular haematoma 10–50% of surface area; intraparenchymal haematoma under 5 cm; laceration 1–3 cm deep |
| III | Subcapsular haematoma over 50%; ruptured subcapsular or intraparenchymal haematoma 5 cm or more; laceration over 3 cm deep |
| IV | Any injury with splenic vascular injury or active bleeding confined to the capsule; laceration involving segmental or hilar vessels with over 25% devascularisation |
| V | Shattered spleen; any injury with active bleeding beyond the spleen into the peritoneum |

The 2018 revision of the AAST scale incorporated vascular injury (pseudoaneurysm, arteriovenous fistula and active bleeding) into the grades. **Haemodynamic stability, not the CT grade alone, determines whether the patient can be managed non-operatively.** A stable patient with a high-grade injury and a contrast blush is a candidate for angioembolisation where it is available; the same patient in a hospital without interventional radiology and with limited blood may be safer with splenectomy, particularly if monitoring and blood transfusion cannot be guaranteed overnight.`,
        },
      ],
    },
    {
      title: 'Imaging the Acute Abdomen Condition by Condition',
      content: `The table summarises the preferred first-line and confirmatory imaging for common acute surgical conditions in non-pregnant adults. In children and pregnant women, ultrasound is first-line for most of these and MRI replaces CT where available.

| Condition | First-line imaging | Key findings | Notes |
|---|---|---|---|
| Acute appendicitis | Ultrasound in children, young women and thin adults; contrast CT in most other adults | Appendix above 6 mm, non-compressible, periappendiceal fat stranding, appendicolith, abscess | Clinical scores (Alvarado, AIR) guide who needs imaging; a low-risk patient may need none |
| Acute cholecystitis | Ultrasound | Stones, wall above 3 mm, pericholecystic fluid, sonographic Murphy's | HIDA if equivocal; CT for complications (emphysematous, gangrenous, perforated) |
| Choledocholithiasis and cholangitis | Ultrasound, then MRCP or EUS | Dilated duct, stones | ERCP is therapeutic, not diagnostic, where MRCP or EUS is available |
| Acute pancreatitis | Ultrasound for gallstones; CT only if diagnosis uncertain or at 72–96 hours for complications | Peripancreatic fluid, necrosis, collections | Early CT underestimates necrosis and rarely changes management |
| Perforated viscus | Erect chest film; CT if negative and suspicion persists | Free gas, extraluminal contrast, fluid | CT shows site of perforation in most cases |
| Small bowel obstruction | Abdominal film; CT for cause and strangulation | Dilated loops, transition point, closed loop, reduced enhancement | Water-soluble contrast challenge in adhesive SBO |
| Large bowel obstruction and volvulus | Abdominal film; CT or water-soluble enema | Coffee bean, bird's beak, whirl; caecal diameter | Excludes pseudo-obstruction before laparotomy |
| Acute mesenteric ischaemia | CT angiography without delay | Arterial occlusion, bowel wall non-enhancement, pneumatosis, portal venous gas | Do not wait for lactate or creatinine |
| Diverticulitis | Contrast CT | Wall thickening, stranding, abscess, free gas | Hinchey staging guides drainage or surgery |
| Ruptured abdominal aortic aneurysm | Bedside ultrasound in the unstable; CT angiography in the stable | Aneurysm, retroperitoneal haematoma | The unstable patient with a known aneurysm goes to theatre |
| Renal colic | Low-dose unenhanced CT KUB; ultrasound in pregnancy, children and the young | Stone, hydronephrosis, perinephric stranding | An infected obstructed kidney needs urgent decompression |`,
      subsections: [
        {
          title: 'Acute pancreatitis and its collections',
          content: `The diagnosis of acute pancreatitis rests on two of three features: typical pain, serum lipase or amylase at least three times the upper limit of normal, and characteristic imaging. CT is therefore not required for diagnosis when the first two are present. Early CT, in the first 72 hours, underestimates necrosis, exposes the patient to radiation and contrast and seldom changes treatment. Contrast-enhanced CT is indicated for diagnostic uncertainty, for failure to improve after about 72–96 hours, and for suspected complications.

The revised Atlanta classification (2012) defines the collections by time and content, which is how radiology reports now describe them:

| Timing | Interstitial oedematous pancreatitis | Necrotising pancreatitis |
|---|---|---|
| Within 4 weeks | Acute peripancreatic fluid collection (APFC) | Acute necrotic collection (ANC) |
| After 4 weeks | Pseudocyst (encapsulated, fluid only) | Walled-off necrosis (WON) |

Gas within a necrotic collection suggests infection. Intervention for infected necrosis follows the step-up approach (percutaneous or endoscopic drainage, then minimally invasive necrosectomy if needed), ideally delayed until the collection is walled off.`,
        },
        {
          title: 'Small bowel obstruction on CT',
          content: `CT has a central role in adhesive and other small bowel obstruction because it identifies the cause (hernia, tumour, intussusception, gallstone, bezoar, tuberculous stricture) and, more importantly, the signs that demand urgent surgery:

- A **closed loop**: a C- or U-shaped dilated loop with two adjacent transition points, often with a whirl of mesenteric vessels.
- Reduced or absent mural enhancement, or increased unenhanced wall density from haemorrhage.
- Mesenteric oedema, engorged or fuzzy mesenteric vessels, and a moderate or large volume of free fluid.
- Pneumatosis intestinalis and portal venous gas, which are late signs of infarction.

In Nigeria, a significant proportion of intestinal obstruction in adults is caused by external hernias, which are a clinical diagnosis; imaging is not needed before repairing an obstructed groin hernia. Abdominal tuberculosis can produce strictures, matted bowel, necrotic mesenteric nodes and ascites, and should be considered when CT shows ileocaecal thickening with necrotic lymph nodes.`,
        },
        {
          title: 'Imaging the postoperative patient',
          content: `The patient who is not progressing after abdominal surgery (persistent ileus, fever, tachycardia, rising inflammatory markers, new organ dysfunction) is one of the commonest reasons a surgeon requests a CT. The questions are usually anastomotic leak, intra-abdominal collection, ischaemia, bleeding or obstruction, and pulmonary embolism.

- **Free gas** is normal for several days after laparotomy or laparoscopy and gradually decreases; an increasing volume, or new gas after it had cleared, suggests a leak.
- **Anastomotic leak**: CT with intravenous contrast (and oral or rectal water-soluble contrast for the relevant anastomosis) shows extraluminal contrast, gas and fluid next to the anastomosis. A CT without contrast leakage does not exclude a leak; clinical deterioration overrides a reassuring scan, and relaparotomy should not be delayed in the septic patient.
- **Collections**: rim-enhancing fluid collections, often with gas, are drained percutaneously under ultrasound or CT guidance when they are accessible and large enough (commonly above about 3–4 cm).
- **Postoperative haemorrhage**: CT angiography shows active extravasation and the source; a haemodynamically unstable patient returns to theatre.
- **Pulmonary embolism**: CT pulmonary angiography in the breathless or hypoxic postoperative patient.
- **Early postoperative small bowel obstruction** is usually adhesive and settles, but CT is needed to exclude internal hernia (especially after bariatric surgery), port-site hernia and intra-abdominal sepsis.
- After urological or gynaecological surgery, delayed-phase CT urography shows ureteric injury and urinoma.`,
        },
      ],
    },
    {
      title: 'Oncological Imaging and Radiological Reporting Systems',
      content: `Imaging in cancer has four jobs: detection and diagnosis, staging, guiding biopsy and treatment, and assessing response and recurrence. Radiologists increasingly report using structured categories that carry a recommended action, so the surgeon must know what each category means. Response to systemic therapy in trials and clinical practice is assessed by RECIST criteria (Response Evaluation Criteria in Solid Tumours), based on the sum of the longest diameters of target lesions.`,
      subsections: [
        {
          title: 'Staging principles by cancer',
          content: `- **Breast**: mammography and ultrasound for the breast and axilla (with ultrasound-guided core biopsy of the lesion and of abnormal nodes); CT chest, abdomen and pelvis and bone scan or PET-CT for locally advanced disease or symptoms, which is the majority of presentations in Nigeria.
- **Colon**: contrast CT of chest, abdomen and pelvis for distant disease. **Rectum**: MRI pelvis for local staging plus CT for distant disease.
- **Oesophagus and stomach**: CT for distant disease; endoscopic ultrasound for T and N stage; PET-CT before oesophagectomy where available; staging laparoscopy for gastric cancer to detect peritoneal disease that CT misses.
- **Pancreas and periampullary tumours**: pancreatic protocol CT to assess vascular involvement (superior mesenteric artery, coeliac axis, superior mesenteric and portal veins), classifying tumours as resectable, borderline resectable or locally advanced.
- **Liver**: triple-phase CT or MRI; hepatocellular carcinoma can be diagnosed on imaging alone (arterial phase hyperenhancement with washout) in a cirrhotic liver without biopsy under LI-RADS criteria.
- **Thyroid**: ultrasound with TI-RADS scoring and fine-needle aspiration; CT for retrosternal extension or invasion, though iodinated contrast delays radioiodine treatment for some weeks.
- **Soft-tissue sarcoma**: MRI of the primary before any biopsy, with CT chest for pulmonary metastases. A core biopsy track planned with the surgeon so it can be excised at definitive surgery.`,
        },
        {
          title: 'BI-RADS and ACR TI-RADS',
          content: `The Breast Imaging Reporting and Data System (BI-RADS) assessment categories apply to mammography, ultrasound and breast MRI:

| BI-RADS category | Meaning | Usual action |
|---|---|---|
| 0 | Incomplete | Further imaging needed |
| 1 | Negative | Routine screening |
| 2 | Benign | Routine screening |
| 3 | Probably benign (malignancy risk 2% or less) | Short-interval follow-up, usually 6 months |
| 4 | Suspicious (subdivided 4A, 4B, 4C with rising risk) | Tissue diagnosis |
| 5 | Highly suggestive of malignancy (95% or more) | Tissue diagnosis |
| 6 | Known biopsy-proven malignancy | Treatment |

The American College of Radiology TI-RADS scores thyroid nodules on ultrasound by points for composition, echogenicity, shape (taller than wide), margin and echogenic foci (microcalcifications). The total places the nodule in TR1 (benign) to TR5 (highly suspicious), and each level has a size threshold for fine-needle aspiration (TR5 nodules of 1 cm or more, TR4 of 1.5 cm or more and TR3 of 2.5 cm or more; TR1 and TR2 need no aspiration). Smaller TR3–TR5 nodules above a lower size threshold are followed with ultrasound rather than aspirated. The cytology of the aspirate is then reported by the Bethesda system, which is a separate, pathological classification.`,
        },
        {
          title: 'Bosniak cysts and the adrenal incidentaloma',
          content: `The **Bosniak classification** (updated in 2019 to include MRI) grades cystic renal masses by wall thickness, septa, calcification and enhancing nodules:

| Bosniak class | Description | Approximate management |
|---|---|---|
| I | Simple cyst, thin smooth wall, water density | No follow-up |
| II | Few thin septa, fine calcification, or uniformly high-density small cyst | No follow-up |
| IIF | Smooth, minimally thickened (3 mm) enhancing wall or septa, or four or more smooth thin septa | Imaging surveillance |
| III | Thick (4 mm or more) or irregular enhancing walls or septa | Surgery or active surveillance (roughly half are malignant) |
| IV | One or more enhancing soft-tissue nodules | Treat as malignant (surgery); most are malignant |

**Adrenal incidentaloma**: an adrenal mass found on imaging done for another reason. Every patient needs biochemical assessment for hormone excess: at least a 1 mg overnight dexamethasone suppression test for autonomous cortisol secretion, an aldosterone-renin ratio in those with hypertension or hypokalaemia, and plasma or urinary metanephrines. Guidelines differ on the last point: the 2023 European (ESE/ENSAT) guideline suggests that metanephrine testing can be omitted for a homogeneous lesion measuring 10 HU or less, whereas many surgical and North American guidelines still test every patient, and any patient with symptoms or a lesion above 10 HU must be tested before surgery or biopsy. On CT, an unenhanced attenuation of 10 HU or less indicates a benign lipid-rich adenoma. Lesions larger than about 4 cm, heterogeneous, irregular, or with high unenhanced density raise concern for adrenocortical carcinoma or phaeochromocytoma, and washout CT or MRI with chemical shift imaging is used to characterise them further. **Never biopsy an adrenal mass before excluding phaeochromocytoma**, because a hypertensive crisis can follow.`,
        },
      ],
    },
    {
      title: 'Interventional Radiology as a Surgical Partner',
      content: `Interventional radiology (IR) performs minimally invasive image-guided procedures that have replaced many open operations. In many Nigerian teaching hospitals IR services are developing, and surgeons, including those at UNTH, often perform ultrasound-guided drainage and other basic procedures themselves. Understanding what IR can offer changes surgical decisions: a stable patient with a bleeding spleen, a postoperative abscess or obstructive jaundice from an unresectable tumour may avoid a laparotomy altogether.`,
      subsections: [
        {
          title: 'Common procedures and indications',
          content: `| Procedure | Typical surgical indications |
|---|---|
| Percutaneous abscess drainage (ultrasound or CT guided) | Postoperative collections, diverticular abscess (Hinchey II), liver abscess, appendix mass with abscess, infected pancreatic collections |
| Percutaneous transhepatic biliary drainage and stenting | Malignant hilar obstruction, failed ERCP, cholangitis where endoscopy is not possible |
| Percutaneous cholecystostomy | Acute cholecystitis in a patient too unwell for cholecystectomy |
| Angioembolisation | Solid organ trauma, pelvic fracture bleeding, upper and lower GI bleeding not controlled endoscopically, haemoptysis, postoperative pseudoaneurysm |
| Percutaneous nephrostomy | Infected obstructed kidney, malignant ureteric obstruction, ureteric injury |
| Image-guided biopsy | Liver, lung, retroperitoneal masses, lymph nodes, bone, soft-tissue sarcoma (planned track) |
| Tumour ablation (radiofrequency, microwave) | Small hepatocellular carcinoma, colorectal liver metastases, renal tumours |
| Transarterial chemoembolisation | Intermediate-stage hepatocellular carcinoma |
| Endovascular aneurysm repair and angioplasty or stenting | Aortic aneurysm, peripheral arterial disease, haemodialysis access stenosis |
| Central venous access | Tunnelled lines, ports, dialysis catheters |
| Gastrostomy | Radiologically inserted gastrostomy when endoscopy is not possible |`,
        },
        {
          title: 'Principles and complications',
          content: `Most vascular procedures use the **Seldinger technique**: puncture the vessel with a needle, pass a guidewire through it, remove the needle, and pass sheaths, catheters or dilators over the wire. The common femoral artery is punctured over the femoral head so that it can be compressed afterwards; a puncture too high (above the inguinal ligament) risks retroperitoneal haemorrhage, and too low risks pseudoaneurysm or arteriovenous fistula.

Before any procedure, check coagulation (INR and platelet count, with thresholds depending on the bleeding risk of the procedure), manage anticoagulants and antiplatelet drugs according to published interventional guidance, obtain informed consent including the possibility of conversion to surgery, and plan for sedation and monitoring.

Complications include bleeding, haematoma, pseudoaneurysm, arterial dissection or thrombosis, contrast reactions and kidney injury, infection, non-target embolisation (for example, embolisation of the bowel or gallbladder), post-embolisation syndrome (pain, fever and nausea after embolisation, usually self-limiting), splenic abscess or infarction after splenic embolisation, and drain dislodgement or blockage. Drains placed percutaneously need daily review, flushing as instructed, and repeat imaging when output stops while the patient remains unwell.`,
        },
      ],
    },
    {
      title: 'Special Groups: Pregnancy, Children and the Elderly',
      content: `The same clinical problem needs a different imaging strategy depending on who the patient is. Pregnant women and children are more vulnerable to radiation; elderly patients are more vulnerable to contrast, more likely to have incidental findings and more likely to present atypically, so that imaging plays a greater role in their diagnosis.`,
      subsections: [
        {
          title: 'The pregnant patient',
          content: `Fear of radiation must not prevent necessary imaging in pregnancy; a missed appendicitis or perforation is far more dangerous to the fetus than the imaging used to diagnose it. The principles, consistent with the American College of Obstetricians and Gynecologists guidance:

- Confirm pregnancy status before abdominal or pelvic exposures in women of reproductive age.
- **Ultrasound** is first-line for most acute abdominal problems in pregnancy (appendicitis, cholecystitis, hydronephrosis, ovarian torsion, placental problems).
- **MRI without gadolinium** is the preferred second-line test (particularly for appendicitis when ultrasound is non-diagnostic) and has no known fetal risk at any gestation.
- **CT should not be withheld** if it is needed: fetal doses from most diagnostic CT examinations of the abdomen and pelvis are well below 50 mGy, the level below which no increase in fetal anomalies or loss has been demonstrated. Shielding and protocol optimisation reduce dose further.
- Chest radiographs, CT head and CT pulmonary angiography deliver very small fetal doses.
- Iodinated contrast may be given when needed; the neonate's thyroid function is checked as part of routine newborn screening where available.
- Gadolinium is avoided unless it significantly improves diagnosis and is expected to change outcome.
- Breastfeeding need not be interrupted after iodinated or gadolinium contrast.

In major trauma in pregnancy, the mother is resuscitated and imaged as any other trauma patient; the best treatment for the fetus is effective treatment of the mother. Displace the uterus to the left (manual displacement or left lateral tilt on a spinal board) after about 20 weeks to relieve aortocaval compression during imaging.`,
        },
        {
          title: 'Children',
          content: `Children are more radiosensitive than adults and have a longer life ahead in which a radiation-induced cancer can appear. A large cohort study published in The Lancet in 2012 (Pearce and colleagues) linked cumulative CT doses in childhood with a small but measurable increase in leukaemia and brain tumour risk. This does not forbid CT, but it does mean that the "Image Gently" principles apply: use ultrasound and MRI first where they answer the question, use paediatric-specific CT protocols with weight-based dosing, scan only the region needed, use a single phase and avoid repeat scanning.

Ultrasound is first-line for appendicitis, intussusception, pyloric stenosis, hydronephrosis, testicular and ovarian torsion, neonatal head (through the fontanelle) and many abdominal masses (Wilms tumour, neuroblastoma, hepatoblastoma). Fluoroscopic contrast studies remain central in neonatal surgery (malrotation, Hirschsprung disease, anorectal malformations, oesophageal atresia with or without fistula). In anorectal malformations, a prone cross-table lateral radiograph taken at about 24 hours of life shows the distance between the rectal gas and the perineum and helps decide between primary repair and colostomy.

In suspected non-accidental injury, a skeletal survey looking for multiple fractures of different ages, posterior rib fractures and metaphyseal corner fractures is part of child protection assessment.`,
        },
        {
          title: 'The elderly',
          content: `Elderly patients present with atypical and muted signs: perforated diverticulitis without peritonism, mesenteric ischaemia with pain out of proportion to examination, appendicitis without fever. Clinical examination is less reliable, so the threshold for CT is lower, and the radiation risk at this age is much smaller in lifetime terms.

At the same time, elderly patients are more likely to have chronic kidney disease, diabetes, heart failure and polypharmacy (including metformin and NSAIDs), increasing the risk of contrast-associated AKI. Hydration and medicine review are essential. Incidental findings (adrenal nodules, renal cysts, lung nodules, thyroid nodules, aortic aneurysms) are common, and the referring team must make sure that each is either explained to the patient and acted on, or deliberately and documented as needing no action. Frail patients may not tolerate lying flat, breath-holding or long MRI scans, and delirium can make cooperation difficult.`,
        },
      ],
    },
    {
      title: 'Imaging in Resource-Limited Settings',
      content: `The World Health Organization has repeatedly highlighted that access to basic diagnostic imaging is poor across much of the world, especially in sub-Saharan Africa. In Nigeria, CT and MRI scanners are concentrated in tertiary and private centres in cities, a proportion are out of service at any time because of maintenance, power and spare parts, and most patients pay for imaging out of pocket. The radiologist workforce is small relative to the population, and many hospitals have no radiologist at night. These are realities of practice that the surgical resident must plan around, not reasons for poor care.`,
      subsections: [
        {
          title: 'Making the most of what is available',
          content: `- **Clinical diagnosis first**: a careful history and examination diagnose most surgical emergencies (perforated typhoid ileum, sigmoid volvulus, obstructed hernia, intussusception, testicular torsion, tension pneumothorax). Imaging should refine, not replace, clinical judgement.
- **Ultrasound everywhere**: it is cheap, portable, available in most general hospitals and safe to repeat. Surgeons and residents who are trained in focused ultrasound (FAST, eFAST, gallbladder, appendix in children, abscesses, DVT, vascular access) extend diagnostic capacity to the bedside at night. Structured training and logging of scans, with review by radiologists, are essential to maintain quality.
- **Plain films still matter**: erect chest film for perforation, abdominal film for obstruction and volvulus, chest film after line and drain insertion, limb films in trauma. Learn to read them well.
- **Use CT when it changes management**: for trauma in the stable patient, staging cancer before major resection, complex sepsis, and diagnostic uncertainty in the elderly. Discuss cost honestly with the patient and family, and avoid ordering CT where the decision to operate has already been made on clinical grounds.
- **Teleradiology**: images shared securely with off-site radiologists can provide reports when no local radiologist is available, provided patient confidentiality is protected and the clinical team remains responsible for acting on the result.
- **Protect patients and staff**: functioning lead aprons, dosimeters and quality assurance of equipment are part of good practice even under resource pressure.`,
        },
        {
          title: 'Disease patterns in West African practice',
          content: `The case mix in West Africa shapes how imaging is used and interpreted:

- **Typhoid ileal perforation**: free gas on erect chest film in a febrile young patient with peritonitis is diagnostic; CT is rarely needed and should not delay surgery.
- **Amoebic and pyogenic liver abscess**: ultrasound diagnoses them and guides aspiration; left lobe abscesses near the pericardium warrant early drainage.
- **Abdominal tuberculosis**: ultrasound and CT may show ascites with fine septa, thickened ileocaecal region, necrotic mesenteric lymph nodes and omental thickening, mimicking peritoneal carcinomatosis and lymphoma. Tissue diagnosis is still needed.
- **Late-presenting cancers**: large breast, thyroid, colorectal and soft-tissue tumours often present at an advanced stage, and staging CT changes management by identifying metastatic disease that spares the patient a futile radical operation.
- **Trauma from road traffic crashes**, especially motorcycle injuries, and gunshot wounds: plain films locate bullets and fractures; CT angiography (where available) defines vascular injury.
- **Hydronephrosis and obstructive uropathy** from benign prostatic hyperplasia, urethral stricture, schistosomiasis-related disease and advanced cervical cancer: ultrasound is the key test, retrograde urethrography and micturating cystourethrography define strictures.
- **Childhood surgical conditions**: intussusception often presents late in our setting, which increases the proportion unsuitable for enema reduction; ultrasound remains the diagnostic test, and features of perforation or peritonitis mean laparotomy.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Every imaging request must state a specific clinical question; justification (benefit outweighs risk) is a legal duty of the referrer.',
    'The unstable patient is resuscitated and treated in the resuscitation room or theatre, using chest film, pelvic film and FAST as adjuncts; CT is for the stable or stabilised patient.',
    'A CT of the abdomen and pelvis delivers roughly 8–10 mSv, several years of natural background radiation and hundreds of chest radiographs.',
    'A normal erect chest film does not exclude perforation; CT is far more sensitive for free gas.',
    'The 3–6–9 rule gives upper normal diameters of small bowel, colon and caecum; a caecum beyond 9–12 cm risks perforation.',
    'A negative FAST does not exclude retroperitoneal, hollow viscus or diaphragmatic injury; repeat it when the clinical state changes.',
    'Risk of contrast-associated AKI is concentrated in patients with eGFR below 30 or AKI; never delay contrast for a life-threatening indication while waiting for a creatinine.',
    'Adrenaline 0.5 mg IM (1 mg/mL) is the first-line treatment of contrast anaphylaxis in adults; antihistamines and steroids are adjuncts only.',
    'Water-soluble contrast, never barium, is used when perforation or leak is suspected; hyperosmolar Gastrografin must not be aspirated.',
    'MRI is the test of choice for local staging of rectal cancer, complex perianal fistula and non-invasive biliary imaging (MRCP).',
    'In pregnancy, use ultrasound first and MRI without gadolinium second, but never withhold a needed CT; most diagnostic CT fetal doses are well below 50 mGy.',
    'Radiological categories (BI-RADS, TI-RADS, Bosniak, revised Atlanta collections) each carry a management action the surgeon must know.',
    'FDG PET uptake is not specific for cancer; tuberculosis and other infections take up FDG.',
  ],

  examTips: [
    'When a vignette describes an unstable trauma patient, the answer is resuscitation, FAST and theatre, not "CT abdomen"; the scanner is for the stable patient.',
    'Know the first-line imaging test for each common emergency (ultrasound for gallbladder and children, CT for most adult acute abdomens, CT KUB for renal colic, CT angiography for mesenteric ischaemia and GI bleeding).',
    'Learn the decision rules word for word: Canadian CT head rule, NEXUS and the Canadian C-spine rule appear repeatedly in Part I and Part II papers.',
    'Be ready to describe a plain film systematically in the clinical and viva examination: details, quality, lines and tubes, then the anatomy in order, and finish with a diagnosis and the next step.',
    'Classic signs examiners ask for: Rigler sign, football sign, coffee bean, bird\'s beak, whirl, target and pseudo-kidney, string of beads, deep sulcus, lung point, sentinel clot, corkscrew duodenum.',
    'Answer contrast questions with the current evidence: metformin may continue at eGFR 30 or above; saline hydration is the proven prophylaxis; N-acetylcysteine is not recommended routinely.',
    'For classification questions, give the category and the action it drives (for example, Bosniak III or IV to surgery, BI-RADS 4 or 5 to biopsy).',
  ],

  clinicalPearls: [
    'Look at the images yourself before reading the report; then read the report to see what you missed.',
    'Free gas is best seen on the lung window of a CT, not the soft tissue window.',
    'If the patient cannot sit up for an erect chest film, a left lateral decubitus film shows free gas over the liver.',
    'A non-visualised appendix on ultrasound is an indeterminate result, not a negative one.',
    'Before catheterising a patient with a pelvic fracture and blood at the meatus, do a retrograde urethrogram or place a suprapubic catheter.',
    'Never biopsy an adrenal mass until phaeochromocytoma has been excluded biochemically.',
    'Bilious vomiting in a neonate is malrotation with volvulus until an upper GI contrast study or laparotomy proves otherwise.',
    'In a patient with an incidental finding, record who is responsible for acting on it before discharge.',
    'Ask about metallic foreign bodies in the eye (welders, blast injuries) before sending a patient for MRI.',
  ],

  commonMistakes: [
    'Sending an unstable patient to the CT scanner, where monitoring and resuscitation are poor and deterioration is common.',
    'Taking a chest radiograph to confirm a clinically obvious tension pneumothorax instead of decompressing it.',
    'Accepting a normal erect chest film as proof that there is no perforation.',
    'Using barium when a perforation or anastomotic leak is possible.',
    'Delaying CT angiography for suspected mesenteric ischaemia or aortic dissection while waiting for a creatinine result.',
    'Writing vague requests ("abdominal pain ?cause") that give the radiologist no question to answer.',
    'Ordering CT for children with suspected appendicitis or intussusception before ultrasound has been tried.',
    'Relying on a negative FAST to exclude retroperitoneal or hollow viscus injury.',
    'Treating contrast anaphylaxis with hydrocortisone and chlorphenamine alone, without intramuscular adrenaline.',
  ],

  references: [
    'O\'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Adam A, Dixon AK, Gillard JH, Schaefer-Prokop CM, editors. Grainger and Allison\'s Diagnostic Radiology. 7th ed. Edinburgh: Elsevier; 2021.',
    'American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.',
    'ACR Committee on Drugs and Contrast Media. ACR Manual on Contrast Media. Reston, VA: American College of Radiology (current edition).',
    'Royal College of Radiologists. iRefer: Making the Best Use of Clinical Radiology. 8th ed. London: The Royal College of Radiologists; 2017.',
    'Stiell IG, Wells GA, Vandemheen K, et al. The Canadian CT Head Rule for patients with minor head injury. Lancet. 2001;357(9266):1391–1396.',
    'Hoffman JR, Mower WR, Wolfson AB, Todd KH, Zucker MI. Validity of a set of clinical criteria to rule out injury to the cervical spine in patients with blunt trauma (NEXUS). N Engl J Med. 2000;343(2):94–99.',
    'Stiell IG, Wells GA, Vandemheen KL, et al. The Canadian C-spine rule for radiography in alert and stable trauma patients. JAMA. 2001;286(15):1841–1848.',
    'Sierink JC, Treskes K, Edwards MJR, et al. Immediate total-body CT scanning versus conventional imaging and selective CT scanning in patients with severe trauma (REACT-2): a randomised controlled trial. Lancet. 2016;388(10045):673–683.',
    'Pearce MS, Salotti JA, Little MP, et al. Radiation exposure from CT scans in childhood and subsequent risk of leukaemia and brain tumours: a retrospective cohort study. Lancet. 2012;380(9840):499–505.',
    'American College of Obstetricians and Gynecologists. Committee Opinion No. 723: Guidelines for diagnostic imaging during pregnancy and lactation. Obstet Gynecol. 2017;130(4):e210–e216.',
    'Banks PA, Bollen TL, Dervenis C, et al. Classification of acute pancreatitis 2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102–111.',
    'ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the World Society of Emergency Surgery ASBO working group. World J Emerg Surg. 2018;13:24.',
    'Silverman SG, Pedrosa I, Ellis JH, et al. Bosniak classification of cystic renal masses, version 2019: an update proposal and needs assessment. Radiology. 2019;292(2):475–488.',
    'Tessler FN, Middleton WD, Grant EG, et al. ACR Thyroid Imaging, Reporting and Data System (TI-RADS): white paper of the ACR TI-RADS Committee. J Am Coll Radiol. 2017;14(5):587–595.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 28-year-old motorcyclist arrives after a high-speed collision. His airway is clear, pulse 138/min, blood pressure 76/40 mmHg after 1 litre of crystalloid and 2 units of blood. FAST shows a large volume of fluid in Morison's pouch. The pelvic radiograph is normal. What is the most appropriate next step?`,
      options: [
        `Contrast-enhanced CT of the abdomen and pelvis to grade the liver injury`,
        `Immediate laparotomy`,
        `Diagnostic peritoneal lavage to confirm haemoperitoneum`,
        `Repeat FAST in 30 minutes`,
        `CT angiography with a view to embolisation`,
      ],
      correctAnswer: 1,
      explanation: `A haemodynamically unstable patient who does not respond to resuscitation and has a positive FAST has intra-abdominal haemorrhage until proved otherwise and needs immediate laparotomy. CT and CT angiography are reserved for stable or stabilised patients; taking an unstable patient to the scanner wastes time in a poorly monitored environment. Diagnostic peritoneal lavage would add nothing because FAST has already shown blood. Repeating FAST delays definitive haemorrhage control.`,
    },
    {
      id: 'q2',
      question: `A 45-year-old man has severe epigastric pain that became generalised 6 hours ago. He has board-like rigidity. An erect chest radiograph taken after he sat up for 10 minutes shows no free gas under the diaphragm. What is the most appropriate interpretation and next step?`,
      options: [
        `Perforation is excluded; treat as acute pancreatitis`,
        `Repeat the erect chest film in 6 hours`,
        `Perform an upper gastrointestinal barium meal`,
        `Request CT of the abdomen, as free gas may be missed on plain film`,
        `Perform a supine abdominal film to look for Rigler's sign`,
      ],
      correctAnswer: 3,
      explanation: `Free gas is absent on the erect chest film in a substantial minority of perforated peptic ulcers, especially small, sealed or posterior perforations. When clinical suspicion is high, CT is far more sensitive and also shows the site and complications. A normal film never excludes perforation. Barium is contraindicated in suspected perforation because of barium peritonitis. A supine abdominal film is less sensitive than CT, and waiting six hours to repeat the film delays treatment of peritonitis.`,
    },
    {
      id: 'q3',
      question: `A 62-year-old man with type 2 diabetes on metformin needs a contrast-enhanced CT for suspected colonic cancer staging. His eGFR is 52 mL/min/1.73 m² and stable, and he has no acute kidney injury. Which is the most appropriate advice regarding metformin?`,
      options: [
        `Continue metformin; no interruption is needed`,
        `Stop metformin 48 hours before and restart 48 hours after the scan`,
        `Stop metformin permanently and start insulin`,
        `Give N-acetylcysteine and continue metformin`,
        `Cancel the contrast scan and perform a non-contrast CT`,
      ],
      correctAnswer: 0,
      explanation: `Current ACR and European guidance states that patients with an eGFR of 30 or more and no acute kidney injury may continue metformin when receiving intravenous contrast, because the risk of contrast-associated AKI, and therefore of lactic acidosis, is very low. Stopping it for 48 hours is reserved for eGFR below 30, AKI, or intra-arterial contrast with first-pass renal exposure. N-acetylcysteine has no proven benefit. A non-contrast CT would stage the cancer poorly.`,
    },
    {
      id: 'q4',
      question: `Two minutes after intravenous contrast for a CT, a 40-year-old woman develops generalised urticaria, wheeze, hoarseness and a blood pressure of 70/40 mmHg. Oxygen has been started. What is the most important immediate drug treatment?`,
      options: [
        `Hydrocortisone 200 mg intravenously`,
        `Chlorphenamine 10 mg intravenously`,
        `Salbutamol 5 mg by nebuliser`,
        `Adrenaline 1 mg intravenously as a bolus`,
        `Adrenaline 0.5 mg (1 mg/mL) intramuscularly`,
      ],
      correctAnswer: 4,
      explanation: `This is a severe anaphylactoid reaction with airway involvement and shock. The first-line drug is intramuscular adrenaline 0.5 mg of 1 mg/mL solution in an adult, repeated every 5 minutes if needed, with fluids and oxygen. Hydrocortisone and chlorphenamine are slow and second-line, and do not treat shock. Salbutamol treats bronchospasm only. A 1 mg intravenous bolus is the cardiac arrest dose and in a patient with a pulse risks arrhythmia; IV adrenaline infusions are for specialists.`,
    },
    {
      id: 'q5',
      question: `A 72-year-old woman from a rural area presents with 3 days of abdominal distension, absolute constipation and colicky pain. The abdominal radiograph shows a hugely distended inverted U-shaped loop of bowel arising from the pelvis and extending to the right upper quadrant, lacking haustra. Which diagnosis is most likely?`,
      options: [
        `Caecal volvulus`,
        `Acute colonic pseudo-obstruction`,
        `Sigmoid volvulus`,
        `Small bowel obstruction from adhesions`,
        `Toxic megacolon`,
      ],
      correctAnswer: 2,
      explanation: `The coffee bean sign, a massively distended, haustra-less inverted U loop rising from the pelvis towards the right upper quadrant, is characteristic of sigmoid volvulus, which is common in African adults. Caecal volvulus produces a dilated caecum displaced to the left upper or central abdomen. Pseudo-obstruction shows diffuse colonic dilatation without a single twisted loop. Small bowel obstruction shows central loops with valvulae conniventes. Toxic megacolon occurs in severe colitis with mucosal islands.`,
    },
    {
      id: 'q6',
      question: `A 6-year-old boy has had 24 hours of central abdominal pain that has moved to the right iliac fossa, with low-grade fever and localised tenderness. The surgical team is uncertain about the diagnosis. Which imaging investigation is most appropriate first?`,
      options: [
        `Graded-compression ultrasound of the right iliac fossa`,
        `Contrast-enhanced CT of the abdomen and pelvis`,
        `Supine abdominal radiograph`,
        `MRI of the abdomen with gadolinium`,
        `Water-soluble contrast enema`,
      ],
      correctAnswer: 0,
      explanation: `Ultrasound is the first-line imaging for suspected appendicitis in children: it involves no radiation, is highly specific when a non-compressible appendix over 6 mm is seen, and can show alternative diagnoses. CT is reserved for equivocal ultrasound because children are more radiosensitive. Plain films have low sensitivity. MRI is a second-line option in some centres but is rarely first and gadolinium is not needed. Contrast enema has no role in diagnosing appendicitis.`,
    },
    {
      id: 'q7',
      question: `A 35-year-old man was knocked off his motorcycle. He is alert, GCS 15, haemodynamically stable, with left upper quadrant tenderness. CT shows a splenic laceration over 3 cm deep with a focus of contrast blush confined within the splenic parenchyma and a small haemoperitoneum. He remains stable. Your hospital has an interventional radiology service. What is the most appropriate management?`,
      options: [
        `Discharge with outpatient review`,
        `Immediate splenectomy regardless of stability`,
        `Ward observation without further intervention`,
        `Splenic angioembolisation with close monitoring`,
        `Repeat CT in one week before deciding`,
      ],
      correctAnswer: 3,
      explanation: `A haemodynamically stable patient with a high-grade splenic injury and an arterial blush is a candidate for non-operative management with angioembolisation, which increases splenic salvage. Observation alone carries a high failure rate when active extravasation is present. Splenectomy is indicated if he becomes unstable or embolisation is unavailable and safe monitoring cannot be guaranteed. Discharge and delayed CT would be dangerous.`,
    },
    {
      id: 'q8',
      question: `A 46-year-old man has suspected obstructive jaundice. Ultrasound shows gallstones and a common bile duct of 10 mm, but the distal duct is obscured by bowel gas. He is afebrile and stable. What is the best next investigation to detect choledocholithiasis?`,
      options: [
        `Plain abdominal radiograph`,
        `Magnetic resonance cholangiopancreatography (MRCP)`,
        `Diagnostic ERCP`,
        `HIDA scan`,
        `Unenhanced CT of the abdomen`,
      ],
      correctAnswer: 1,
      explanation: `MRCP visualises the biliary tree non-invasively, without radiation or contrast, and has high sensitivity and specificity for common bile duct stones; endoscopic ultrasound is an equally good alternative. Diagnostic ERCP exposes the patient to pancreatitis and perforation risks and should be reserved for therapy. Most gallstones are not radio-opaque and are often missed on unenhanced CT. A HIDA scan assesses cystic duct patency and bile leak, not stones in the duct.`,
    },
    {
      id: 'q9',
      question: `A 25-year-old woman, 14 weeks pregnant, has right iliac fossa pain, fever and tenderness. Ultrasound is non-diagnostic and the appendix is not seen. She remains tender. What is the most appropriate next imaging investigation?`,
      options: [
        `Contrast-enhanced CT abdomen and pelvis`,
        `Repeat ultrasound in one week`,
        `Supine abdominal radiograph`,
        `Diagnostic laparoscopy without further imaging is mandatory`,
        `MRI of the abdomen and pelvis without gadolinium`,
      ],
      correctAnswer: 4,
      explanation: `In pregnancy, MRI without gadolinium is the preferred second-line test after a non-diagnostic ultrasound for appendicitis: it involves no ionising radiation and has good accuracy. CT may be used if MRI is unavailable and should not be withheld if needed, but it is not first choice. A week's delay risks perforation, which is far more dangerous to the fetus. Plain films are unhelpful. Laparoscopy is reasonable where MRI is unavailable but is not mandatory.`,
    },
    {
      id: 'q10',
      question: `A 4-day-old neonate presents with bilious vomiting. The abdomen is soft and not distended, and the baby is haemodynamically stable. The abdominal radiograph is unremarkable. Which investigation is most appropriate now?`,
      options: [
        `Contrast enema`,
        `Ultrasound of the pylorus`,
        `Upper gastrointestinal contrast study`,
        `CT of the abdomen with oral contrast`,
        `Observation and repeat radiograph in 24 hours`,
      ],
      correctAnswer: 2,
      explanation: `Bilious vomiting in a neonate is malrotation with midgut volvulus until proved otherwise. An urgent upper gastrointestinal contrast study shows the position of the duodenojejunal flexure and the corkscrew of volvulus; a baby who is unwell goes straight to laparotomy. Pyloric stenosis causes non-bilious vomiting in older infants. Contrast enema is for distal obstruction. CT exposes the neonate to radiation and is not standard. Observation risks loss of the whole midgut.`,
    },
    {
      id: 'q11',
      question: `A 68-year-old woman with atrial fibrillation presents with sudden severe abdominal pain out of proportion to the abdominal findings. Lactate is 4.2 mmol/L. Her creatinine result will take 3 hours. What is the most appropriate imaging?`,
      options: [
        `Abdominal ultrasound with Doppler of the superior mesenteric artery`,
        `Wait for creatinine and then perform contrast CT`,
        `Immediate CT angiography of the abdomen`,
        `Erect chest radiograph and supine abdominal radiograph`,
        `Unenhanced CT abdomen to avoid contrast nephropathy`,
      ],
      correctAnswer: 2,
      explanation: `Suspected acute mesenteric ischaemia demands immediate CT angiography, which shows arterial occlusion and bowel viability. Contrast must not be delayed for a creatinine result in a life-threatening condition; the risk from intravenous contrast is small compared with the mortality of delayed revascularisation. Doppler ultrasound is limited by gas and operator dependent. Plain films are usually normal early. An unenhanced CT cannot show the occluded vessel or bowel wall perfusion.`,
    },
    {
      id: 'q12',
      question: `A 55-year-old man with adhesive small bowel obstruction 3 days after admission has no fever, tachycardia, peritonism or raised lactate. CT shows a single transition point without signs of strangulation. Which strategy is best supported by current guidelines?`,
      options: [
        `Immediate laparotomy`,
        `Barium follow-through`,
        `Contrast enema`,
        `Continue nasogastric decompression indefinitely`,
        `Water-soluble contrast challenge with an abdominal film within 24 hours`,
      ],
      correctAnswer: 4,
      explanation: `In adhesive small bowel obstruction without signs of strangulation, the Bologna guidelines support a water-soluble (Gastrografin) challenge: contrast reaching the colon within 24 hours predicts resolution, while failure predicts the need for surgery and may shorten conservative management. Immediate laparotomy is for strangulation or peritonitis. Barium is avoided because of the possibility of perforation and inspissation. A contrast enema does not assess small bowel transit. Indefinite conservative management risks missed strangulation.`,
    },
    {
      id: 'q13',
      question: `A 22-year-old man has a pelvic fracture after a crash. There is blood at the urethral meatus and a scrotal haematoma. He is haemodynamically stable and needs bladder drainage. What is the most appropriate next step?`,
      options: [
        `Retrograde urethrogram`,
        `Insert a urethral Foley catheter gently`,
        `Intravenous urogram`,
        `CT cystogram via urethral catheter`,
        `Micturating cystourethrogram`,
      ],
      correctAnswer: 0,
      explanation: `Blood at the meatus with a pelvic fracture suggests urethral injury. A retrograde urethrogram must be performed before any attempt at urethral catheterisation, which can convert a partial tear into a complete one. If a urethral injury is confirmed or the study is unavailable, a suprapubic catheter is placed. CT cystography via a urethral catheter requires the catheter that is contraindicated. Intravenous urography and micturating studies do not assess the anterior urethra safely in this setting.`,
    },
    {
      id: 'q14',
      question: `A 60-year-old woman has a biopsy-proven adenocarcinoma 7 cm from the anal verge. Which investigation best determines whether her circumferential resection margin is threatened and whether neoadjuvant therapy is needed?`,
      options: [
        `Contrast CT of the abdomen and pelvis`,
        `High-resolution MRI of the pelvis`,
        `FDG PET-CT`,
        `Barium enema`,
        `Transabdominal ultrasound`,
      ],
      correctAnswer: 1,
      explanation: `High-resolution pelvic MRI is the standard for local staging of rectal cancer. It shows T stage, the distance to the mesorectal fascia (a margin of 1 mm or less predicts a threatened circumferential resection margin), extramural venous invasion and nodes, which together drive neoadjuvant therapy decisions. CT is used for distant staging but cannot reliably define the mesorectal fascia. PET-CT is for selected cases. Barium enema and transabdominal ultrasound cannot stage the mesorectum.`,
    },
    {
      id: 'q15',
      question: `A 40-year-old man has an adrenal mass of 2.5 cm discovered on CT for renal colic. The lesion is homogeneous and measures 8 HU on the unenhanced images. What is the most appropriate next step?`,
      options: [
        `CT-guided biopsy of the adrenal mass`,
        `Immediate laparoscopic adrenalectomy`,
        `FDG PET-CT`,
        `Biochemical evaluation for hormone excess`,
        `Discharge with no further evaluation`,
      ],
      correctAnswer: 3,
      explanation: `An unenhanced attenuation of 10 HU or less in a homogeneous adrenal mass under 4 cm indicates a benign lipid-rich adenoma, so further imaging is not required. However, every incidentaloma needs biochemical assessment, at least for autonomous cortisol secretion and, if hypertensive, aldosteronism, because functioning adenomas need treatment. Biopsy is not indicated and is dangerous before phaeochromocytoma is excluded. Adrenalectomy is for functional or suspicious lesions. Discharge without biochemistry misses functional tumours.`,
    },
    {
      id: 'q16',
      question: `A 45-year-old woman has a breast mass. Mammography and ultrasound are reported as BI-RADS 4C. What is the most appropriate next step?`,
      options: [
        `Repeat mammography in 6 months`,
        `Routine screening in 2 years`,
        `Wide local excision without a tissue diagnosis`,
        `Image-guided core needle biopsy`,
        `MRI of the breast before any further step`,
      ],
      correctAnswer: 3,
      explanation: `BI-RADS 4 is suspicious, with 4C indicating a high likelihood of malignancy, and the recommended action is tissue diagnosis, ideally by image-guided core needle biopsy, which provides histology and receptor status before planning treatment. Short-interval follow-up is for BI-RADS 3 (probably benign). Routine screening applies to categories 1 and 2. Surgery without a preoperative diagnosis prevents proper planning. MRI is a problem-solving tool and does not replace biopsy.`,
    },
    {
      id: 'q17',
      question: `A 30-year-old man with blunt trauma is haemodynamically stable. FAST is negative. He has upper abdominal pain from a handlebar injury. Which injury is a negative FAST least able to exclude?`,
      options: [
        `Massive haemoperitoneum from a liver laceration`,
        `Pancreatic and duodenal injury`,
        `Haemopericardium`,
        `Large splenic laceration with free intraperitoneal blood`,
        `Large haemothorax on eFAST`,
      ],
      correctAnswer: 1,
      explanation: `FAST detects free fluid in the peritoneum, pericardium and (with eFAST) the pleura. Retroperitoneal injuries, such as pancreatic and duodenal injuries typical of a handlebar mechanism, produce little or no free intraperitoneal fluid and are easily missed. Contrast CT is needed in this stable patient. Large haemoperitoneum from liver or splenic injury, haemopericardium and large haemothorax are all well detected by FAST or eFAST.`,
    },
    {
      id: 'q18',
      question: `A 34-year-old welder requires MRI of the lumbar spine for sciatica. During safety screening he reports that metal fragments flew into his eye some years ago. What should be done before MRI?`,
      options: [
        `Proceed with MRI as metal fragments become inert after a year`,
        `Proceed with MRI using a 3 tesla scanner`,
        `Perform CT of the lumbar spine instead without further assessment`,
        `Give prophylactic steroids before MRI`,
        `Obtain orbital radiographs to exclude a metallic intraocular foreign body`,
      ],
      correctAnswer: 4,
      explanation: `Ferromagnetic fragments in the orbit can move in the magnetic field and cause blindness. Metalworkers and welders with a history of ocular injury need orbital radiographs (or CT) to exclude a retained metallic foreign body before MRI. Fragments do not become safe with time, and a 3 tesla scanner increases the force. Switching to CT may be reasonable if the fragment is confirmed, but should not replace screening. Steroids have no role.`,
    },
    {
      id: 'q19',
      question: `A 50-year-old man has a cystic renal lesion on CT with thick, irregular enhancing septa but no discrete enhancing nodule. How should this be classified and managed?`,
      options: [
        `Bosniak III; surgery or active surveillance after counselling`,
        `Bosniak I; no follow-up`,
        `Bosniak II; no follow-up`,
        `Bosniak IIF; imaging surveillance only`,
        `Bosniak IV; immediate nephrectomy is mandatory`,
      ],
      correctAnswer: 0,
      explanation: `Thick or irregular enhancing walls or septa define a Bosniak III cyst, which carries a substantial risk of malignancy and is managed by surgical excision (often nephron-sparing) or, in selected patients, active surveillance. Bosniak I and II are benign and need no follow-up. IIF lesions have minimally thickened septa and need surveillance. Bosniak IV requires an enhancing soft-tissue nodule, which is absent here.`,
    },
    {
      id: 'q20',
      question: `A 67-year-old man has had a firm thyroid nodule for 4 months. Ultrasound shows a solid hypoechoic nodule, taller than wide, with irregular margins and punctate echogenic foci, measuring 1.4 cm. Which is the most appropriate management?`,
      options: [
        `No further action because the nodule is under 2.5 cm`,
        `Repeat ultrasound in 2 years`,
        `Ultrasound-guided fine-needle aspiration`,
        `Total thyroidectomy without cytology`,
        `Radioiodine scan as the first step`,
      ],
      correctAnswer: 2,
      explanation: `These features score highly on ACR TI-RADS (solid, hypoechoic, taller than wide, irregular margins and punctate echogenic foci), placing the nodule in TR5, for which fine-needle aspiration is recommended at 1 cm or more. The 2.5 cm threshold applies to TR3 nodules. Surveillance would delay diagnosis of a probable cancer. Thyroidectomy without cytology is premature. Scintigraphy is used mainly when TSH is suppressed to look for a hot nodule.`,
    },
    {
      id: 'q21',
      question: `A 3-year-old child has painless, heavy, dark red rectal bleeding. Haemoglobin has fallen, and upper endoscopy and colonoscopy are normal. Which investigation is most likely to identify the cause?`,
      options: [
        `Barium enema`,
        `Labelled red cell scan`,
        `Plain abdominal radiograph`,
        `Abdominal ultrasound`,
        `Technetium-99m pertechnetate scan`,
      ],
      correctAnswer: 4,
      explanation: `Painless rectal bleeding in a young child suggests a Meckel's diverticulum with ectopic gastric mucosa ulcerating adjacent ileum. A Tc-99m pertechnetate (Meckel's) scan detects the gastric mucosa. A labelled red cell scan localises active bleeding but does not identify gastric mucosa and requires bleeding during the scan. Barium enema, plain radiographs and ultrasound have low sensitivity for Meckel's diverticulum.`,
    },
    {
      id: 'q22',
      question: `A 47-year-old woman is admitted with gallstone pancreatitis. On day one, pain and lipase confirm the diagnosis, and ultrasound shows gallstones. She is improving. A resident requests a contrast-enhanced CT for that afternoon. What is the best response?`,
      options: [
        `Proceed; early CT is required to calculate the severity index`,
        `Proceed with MRI instead of CT`,
        `Not needed now; reserve CT for diagnostic doubt or failure to improve after 72–96 hours`,
        `Proceed; CT is needed to confirm the diagnosis`,
        `Perform ERCP urgently instead`,
      ],
      correctAnswer: 2,
      explanation: `The diagnosis is already established by pain and lipase. Early CT underestimates necrosis, adds radiation and contrast, and rarely changes management. Contrast CT is indicated for diagnostic uncertainty, clinical deterioration, or failure to improve after about 72–96 hours to look for necrosis and collections. MRI is also unnecessary at this point. Urgent ERCP is for cholangitis or persistent biliary obstruction, not uncomplicated improving gallstone pancreatitis.`,
    },
    {
      id: 'q23',
      question: `A 70-year-old man fell from standing height and hit his head. GCS is 15, he has no vomiting and no signs of skull fracture, and he had brief amnesia. He takes no anticoagulants. According to the Canadian CT head rule, does he need CT?`,
      options: [
        `No, because his GCS is 15`,
        `Yes, because he is 65 years or older`,
        `No, because the mechanism is low energy`,
        `Yes, only if he vomits twice`,
        `No, unless amnesia lasts more than 30 minutes`,
      ],
      correctAnswer: 1,
      explanation: `Under the Canadian CT head rule, age 65 or more is a high-risk criterion that alone mandates CT in a patient with minor head injury, regardless of GCS 15 and a low-energy fall. A normal GCS does not remove this risk because older patients have more intracranial haemorrhage. Vomiting twice or more and retrograde amnesia of 30 minutes or more are separate criteria, but they are not required when another criterion is already met.`,
    },
    {
      id: 'q24',
      question: `A 26-year-old woman, 30 weeks pregnant, is involved in a high-speed collision. She is stable after resuscitation but has chest and abdominal tenderness, and ultrasound is equivocal. The team is concerned about fetal radiation from CT. What is the best advice?`,
      options: [
        `CT is absolutely contraindicated in pregnancy`,
        `Delay CT until after delivery`,
        `Use only MRI with gadolinium`,
        `Proceed with indicated CT; fetal doses are usually well below harmful thresholds`,
        `Perform a diagnostic peritoneal lavage instead of any imaging`,
      ],
      correctAnswer: 3,
      explanation: `In major trauma the mother is imaged as any trauma patient, because the best care for the fetus is optimal care of the mother. Fetal doses from diagnostic CT are generally well below 50 mGy, below which no increase in anomalies or fetal loss has been shown. CT is not contraindicated and should not be delayed. Gadolinium is avoided in pregnancy and MRI is impractical in acute trauma. Diagnostic peritoneal lavage is invasive and rarely needed.`,
    },
    {
      id: 'q25',
      question: `A 38-year-old man with HIV has fever, weight loss and abdominal pain. Ultrasound shows ascites with fine septa, ileocaecal wall thickening and enlarged mesenteric lymph nodes with hypodense centres. FDG PET-CT shows intense uptake in these nodes. Which statement is most correct?`,
      options: [
        `Abdominal tuberculosis is likely, and tissue or fluid diagnosis is still needed`,
        `PET uptake confirms lymphoma, so chemotherapy can begin`,
        `Peritoneal carcinomatosis is certain`,
        `The findings are normal for HIV and need no further action`,
        `Immediate right hemicolectomy is indicated`,
      ],
      correctAnswer: 0,
      explanation: `Necrotic mesenteric nodes, septated ascites and ileocaecal thickening are classic for abdominal tuberculosis, which is common in our setting and in HIV. FDG uptake is not specific for cancer; infection and inflammation, particularly tuberculosis, take up FDG avidly. Lymphoma and carcinomatosis remain differentials, so diagnosis must be confirmed by ascitic fluid analysis, lymph node or peritoneal biopsy. Treatment without diagnosis and immediate resection are inappropriate.`,
    },
  ],
};

export default article;
