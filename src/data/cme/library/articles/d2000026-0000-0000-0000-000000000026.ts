import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Basic Imaging in Surgery: X-ray, Ultrasound, CT and MRI`,

  overview: `Imaging has changed surgery more than almost any other development of the last fifty years. A generation ago the decision to open an abdomen rested on the history, the examination, a plain film and the surgeon's experience. Today an emergency surgeon can know, before the first incision, whether the appendix has perforated, where a bowel obstruction lies and whether it is strangulating, whether a splenic laceration is bleeding actively, and whether a cancer can be removed. Imaging has reduced negative laparotomy rates, made non-operative management of solid organ injury safe, and created a whole discipline of image-guided intervention that drains abscesses and stops bleeding without an operation.

Imaging has also created new ways to go wrong. Scans are requested without a clear question, reported without the clinical context, and acted on without the requesting doctor looking at the images. Unstable patients are wheeled to the CT suite and arrest on the table. Children and pregnant women receive radiation that an ultrasound scan could have avoided. Patients with a perforated viscus are given barium. Patients with impaired renal function are given contrast without thought, and patients with a pacemaker are placed in a magnet. In a resource-limited setting there is an additional danger: a scan that the family must pay for out of pocket, that takes three days to obtain, and that does not change management, is not merely wasteful but harmful.

This lecture is written for students on the Surgery 2 posting (general and emergency surgery), house officers and junior residents. It does not try to make you a radiologist. It aims to make you a safe and intelligent user of imaging: someone who chooses the right test for the clinical question, writes a request that a radiologist can justify and answer, recognises the important emergency findings on a plain film, an ultrasound scan and a CT scan, understands the strengths and blind spots of each modality, knows the hazards of radiation and contrast media, and adapts all of this to the realities of a Nigerian teaching hospital. It covers the physics you need (and no more), the systematic reading of the erect chest and supine abdominal radiographs, contrast studies, diagnostic and point-of-care ultrasound including the FAST examination, the principles and emergency uses of CT, the basics of MRI, contrast safety, interventional radiology and nuclear medicine, and imaging in children, pregnancy and the elderly.

Two principles run through everything that follows. First, imaging answers questions; it does not replace clinical assessment. The best imaging request begins with a good history and examination and ends with a specific question. Second, the patient's physiology comes first. A haemodynamically unstable patient goes to the resuscitation room or the theatre, not the scanner, and the imaging that can be brought to the bedside (the chest film, the pelvic film and the FAST scan) is used to direct resuscitation, not to delay it.`,

  learningObjectives: [
    `Explain the physical basis, strengths, limitations and approximate radiation doses of plain radiography, fluoroscopy, ultrasound, CT and MRI, and choose the appropriate first investigation for common surgical presentations.`,
    `Write a justified imaging request that states the clinical question, and apply the ALARA principle and radiation protection rules, including the pregnancy check.`,
    `Interpret the erect chest radiograph and the supine abdominal radiograph systematically, recognising pneumoperitoneum, small and large bowel obstruction, volvulus, toxic megacolon, calculi and misplaced tubes and lines.`,
    `Describe the ultrasound features of acute cholecystitis, biliary obstruction, acute appendicitis, intussusception, hypertrophic pyloric stenosis, abscess and testicular torsion, and perform and interpret a FAST and eFAST examination.`,
    `Use Hounsfield units, windows and contrast phases to interpret CT scans in trauma and the acute abdomen, and describe the CT signs of strangulated obstruction, perforation, complicated diverticulitis and pancreatic necrosis.`,
    `Outline the main MRI sequences, the surgical indications for MRI and MRCP, and the safety screening required before a patient enters the scanner.`,
    `Recognise and manage adverse reactions to iodinated and gadolinium contrast media, and identify patients at risk of contrast-associated acute kidney injury.`,
    `Describe the role of interventional radiology and nuclear medicine in surgical practice, and adapt imaging strategy to children, pregnant women, the elderly and resource-limited settings.`,
  ],

  sections: [
    {
      title: `Imaging in Surgical Practice: First Principles`,
      content: `Imaging is a tool for answering clinical questions. Every request should be the result of a reasoning process: what is the most likely diagnosis, what are the dangerous alternatives, and which test will change what I do next? If the answer to the last question is "nothing", the test should not be requested.

The modern surgeon uses five broad families of imaging: plain radiography (and its moving form, fluoroscopy, used for contrast studies), ultrasound, computed tomography (CT), magnetic resonance imaging (MRI), and nuclear medicine. A sixth area, interventional radiology, uses these modalities to guide treatment rather than diagnosis.`,
      subsections: [
        {
          title: `Choosing the right test`,
          content: `The choice of modality depends on the clinical question, the patient, and what is available. The questions to ask are:

- What am I looking for? Free gas, free fluid, a stone, an abscess, a mass, a vascular occlusion or active bleeding each has a best test.
- How stable is the patient? Unstable patients are imaged at the bedside or not at all before treatment.
- Who is the patient? Children and pregnant women should be offered non-ionising imaging (ultrasound, MRI) first whenever it can answer the question.
- What will the result change? A test that cannot change management delays treatment and wastes money.
- What is available now? A CT scan that is the ideal test but is available only in two days may be worse than an ultrasound scan today.

International decision aids exist: the American College of Radiology Appropriateness Criteria and the Royal College of Radiologists iRefer guidance list the preferred investigations for hundreds of clinical scenarios. They are worth consulting when you are unsure, but they assume full access to imaging, and local adaptation is always needed.`,
        },
        {
          title: `The comparative strengths of each modality`,
          content: `| Modality | Main strengths | Main limitations | Ionising radiation |
| --- | --- | --- | --- |
| Plain radiograph | Cheap, fast, portable, good for gas, bone, calcification and lines | Poor soft tissue contrast; insensitive for many abdominal conditions | Yes, low dose |
| Fluoroscopy with contrast | Dynamic studies of swallowing, transit, leaks and fistulae | Operator dependent; contrast hazards | Yes, variable dose |
| Ultrasound | No radiation, portable, real time, cheap, excellent for fluid, gallbladder, solid organs, vessels with Doppler | Operator dependent; blocked by gas and bone; limited in obesity | No |
| CT | Fast, widely applicable, excellent anatomical detail, the workhorse of trauma and the acute abdomen | Radiation dose; contrast risks; cost; patient must be transferred | Yes, moderate to high dose |
| MRI | Superb soft tissue contrast, no radiation, functional sequences | Slow, expensive, limited access, many safety contraindications, motion sensitive | No |
| Nuclear medicine | Functional and physiological information | Poor anatomical detail; limited availability | Yes |`,
        },
        {
          title: `Writing an imaging request`,
          content: `An imaging request is a legal and clinical document. In many countries the law requires that every exposure to ionising radiation be justified by a practitioner, usually a radiologist, on the basis of the clinical information provided. A request that says only "abdominal pain, ? cause" cannot be justified properly and invites an unfocused report.

A good request contains:

1. Correct patient identification, location and the requesting doctor's name and contact number.
2. The relevant history and examination findings, including duration, vital signs and key signs such as peritonism.
3. Relevant results, especially creatinine or eGFR when contrast may be given.
4. The specific clinical question, for example "Is there free intraperitoneal gas?" or "Is the appendix inflamed and is there a collection?"
5. Pregnancy status for any woman of reproductive age.
6. Allergies, previous contrast reactions, diabetes on metformin, and implanted devices when MRI is requested.
7. The urgency, stated honestly.

After the report returns, look at the images yourself. Reports are written by people who did not examine the patient; when the image and the clinical picture disagree, discuss the case with the radiologist. The most useful habit a junior surgeon can develop is to walk to the radiology department and review scans with the reporting radiologist.`,
        },
      ],
    },
    {
      title: `Physics and Radiation Protection`,
      content: `You do not need to understand the physics in detail, but you must understand enough to know why each modality shows what it shows, and why ionising radiation must be used carefully.`,
      subsections: [
        {
          title: `How each modality makes an image`,
          content: `- Plain radiography: X-rays pass through the body and are attenuated in proportion to tissue density and atomic number. Five basic densities are seen: air (black), fat (dark grey), soft tissue and fluid (grey), bone and calcium (white), and metal or contrast (bright white). Structures are seen only where two different densities meet; this is why the outline of a solid organ is visible only when surrounded by fat or air.
- Fluoroscopy: continuous low-dose X-ray imaging displayed in real time, used with contrast media to study swallowing, gastric emptying, bowel transit, leaks, fistulae and the biliary tree, and to guide procedures.
- Ultrasound: a transducer emits high-frequency sound waves and listens for echoes from tissue interfaces. Fluid transmits sound without echoes and appears black (anechoic); stones and bone reflect almost all sound and cast a dark acoustic shadow behind them; gas scatters sound and blocks the view.
- CT: a rotating X-ray tube and detector ring measure attenuation from hundreds of angles, and a computer reconstructs cross-sectional images. Each pixel is assigned a Hounsfield unit (HU) value. Modern multidetector scanners acquire thin slices that can be reformatted in any plane.
- MRI: the patient lies in a strong magnetic field (usually 1.5 or 3 tesla). Radiofrequency pulses disturb hydrogen nuclei (mainly in water and fat), and the signals they emit as they relax are used to build images. Different pulse sequences weight the image towards different tissue properties.`,
        },
        {
          title: `Radiation dose and risk`,
          content: `Ionising radiation has deterministic effects (skin burns, cataract, which occur above a threshold and are rare in diagnostic imaging except in long interventional procedures) and stochastic effects (cancer induction, for which no safe threshold is assumed and risk rises with dose). Children are more radiosensitive than adults and have longer to live, so their lifetime risk per unit dose is higher.

Effective dose is measured in millisieverts (mSv). The figures below are approximate values commonly quoted by radiology bodies; actual doses vary with equipment, technique and patient size.

| Examination | Approximate effective dose | Equivalent background radiation |
| --- | --- | --- |
| Chest radiograph (PA) | about 0.02 mSv | a few days |
| Abdominal radiograph | about 0.4–0.7 mSv | a few months |
| CT head | about 1.5–2 mSv | about 8 months |
| CT chest | about 6–7 mSv | about 2–3 years |
| CT abdomen and pelvis | about 8–10 mSv | about 3–4 years |
| Ultrasound or MRI | none | none |

The practical message is that one CT of the abdomen and pelvis delivers roughly the dose of several hundred chest radiographs. This is entirely justified when the scan is needed, and unjustified when it is not.`,
        },
        {
          title: `Principles of radiation protection`,
          content: `Three principles underpin radiation protection, as set out by the International Commission on Radiological Protection:

- Justification: the benefit of the exposure must outweigh the risk. This is the requesting doctor's responsibility first.
- Optimisation: doses are kept as low as reasonably achievable (ALARA) consistent with a diagnostic image, by using appropriate protocols, limiting the scanned area and avoiding repeat or multiphase scans that add nothing.
- Dose limitation: limits apply to staff and the public, not to justified medical exposures of patients.

For staff, the three practical rules are time (minimise exposure time, especially in fluoroscopy), distance (radiation falls with the square of distance, so step back from a mobile film) and shielding (lead aprons, thyroid collars and screens in theatre when the image intensifier is used). Surgeons who use fluoroscopy in theatre for cholangiography, orthopaedic fixation or vascular work should wear protection and a dosimeter.`,
        },
      ],
    },
    {
      title: `The Chest Radiograph in Surgical Patients`,
      content: `The chest radiograph is the most frequently requested image in surgical practice: before operation, in the acute abdomen, in trauma and after operation to check tubes, lines and complications. Reading it systematically prevents the commonest error, which is to find the first abnormality and stop looking.`,
      subsections: [
        {
          title: `A systematic approach`,
          content: `Begin with the basics: correct patient, date, projection (PA or AP), position (erect, semi-erect or supine), rotation (the spinous processes should lie midway between the medial ends of the clavicles), inspiration (about six anterior ribs above the diaphragm in the midclavicular line) and penetration. AP and supine films magnify the heart and make free gas and fluid harder to see.

A widely taught sequence is ABCDE plus review areas:

- A: airway. Trachea central, carina, main bronchi.
- B: breathing. Both lungs zone by zone, the pleural edges for pneumothorax, the costophrenic angles for effusion.
- C: circulation. Heart size and borders, mediastinal width and contour, the hila.
- D: diaphragm. Both hemidiaphragms, and in every surgical patient the area beneath them for free gas.
- E: everything else. Bones, soft tissues, surgical emphysema, tubes, lines, clips and drains.
- Review areas: apices, behind the heart, below the diaphragm and the hila, where lesions are commonly missed.`,
        },
        {
          title: `Pneumoperitoneum on the erect chest film`,
          content: `Free intraperitoneal gas after a perforated peptic ulcer, perforated bowel or penetrating trauma rises to the highest point of the abdomen. In the erect patient this is under the diaphragm, where it appears as a crescent of lucency between the diaphragm and the liver or the stomach. Classic experimental work showed that very small volumes of gas can be detected on a well-performed erect film, but only if the patient has been sitting upright for about ten minutes before the exposure to allow the gas to rise.

Points of interpretation:

- A normal erect chest film does not exclude perforation. A substantial minority of perforated ulcers show no free gas, especially sealed posterior perforations. When clinical suspicion is high, CT is the more sensitive test.
- If the patient cannot sit up, a left lateral decubitus abdominal film (left side down, horizontal beam) shows gas rising over the liver.
- Normal postoperative pneumoperitoneum is common after laparotomy and laparoscopy and usually resolves over days, faster after laparoscopy because carbon dioxide is absorbed quickly. Increasing gas, or gas with deterioration, suggests an anastomotic leak.
- Mimics include gas in the stomach fundus under the left hemidiaphragm (look for a fluid level and rugae), and Chilaiditi sign, in which colon interposed between the liver and the right hemidiaphragm shows haustral folds.`,
        },
        {
          title: `Tubes, lines and postoperative complications`,
          content: `Checking device position is a core house officer task, and the consequences of error can be fatal.

| Device | Correct position on the chest film | Danger signs |
| --- | --- | --- |
| Nasogastric tube | Descends in the midline, bisects the carina, crosses the diaphragm and deviates to the left, tip in the stomach well below the diaphragm | Follows a bronchus, tip above the diaphragm, coiled in the oesophagus |
| Endotracheal tube | Tip roughly 3–7 cm (ideally about 5 cm) above the carina in an adult, with the head in neutral position | Tip in a main bronchus (usually the right), with collapse of the opposite lung |
| Central venous catheter | Tip in the lower superior vena cava near the cavoatrial junction, roughly at the level of the carina | Tip in the neck veins or right atrium; new pneumothorax after insertion |
| Intercostal chest drain | Tip directed towards the apex for air or the base for fluid, all side holes within the chest | Side hole outside the rib cage, kinked tube, tube in a fissure |

Many units now confirm nasogastric tube position with aspirate pH first and use the radiograph only when pH testing fails; follow your local protocol, but never start feeding through a tube whose position is uncertain.

After operation, the chest film helps diagnose atelectasis (linear or plate-like opacities, loss of volume), pneumonia, pleural effusion, pneumothorax (after central lines, thoracic and upper abdominal surgery), pulmonary oedema from fluid overload, and subphrenic collection (raised hemidiaphragm with a basal effusion).`,
        },
      ],
    },
    {
      title: `The Plain Abdominal Radiograph`,
      content: `The supine abdominal radiograph has become less central with the rise of CT, and it should not be requested routinely for every patient with abdominal pain: it is insensitive for appendicitis, pancreatitis, cholecystitis and most causes of pain. It remains useful for suspected bowel obstruction, volvulus, toxic megacolon, radio-opaque foreign bodies, ingested batteries, and the follow-up of renal stones, and in hospitals where CT is not readily available it is often still the first image obtained.`,
      subsections: [
        {
          title: `Reading the abdominal film`,
          content: `A practical sequence is:

1. Check the details and that the film covers from the diaphragm to the hernial orifices.
2. Assess the bowel gas pattern: where is the gas, how wide is the bowel, and is gas present in the rectum?
3. Look for gas outside the bowel lumen: free gas, gas in the bowel wall, gas in the biliary tree or portal vein.
4. Look for calcification and radio-opaque bodies: renal and ureteric stones, gallstones, pancreatic calcification, vascular calcification, phleboliths, foreign bodies.
5. Assess the solid organs, psoas outlines and soft tissues, and the bones (spine, pelvis, hips).

The supine film shows fluid levels poorly. Most units no longer request an erect abdominal film, because the erect chest film shows free gas better and the supine film shows the distribution of dilated bowel better.`,
        },
        {
          title: `Small versus large bowel obstruction`,
          content: `The upper limits of normal calibre are often remembered as the 3–6–9 rule: small bowel up to 3 cm, colon up to 6 cm, caecum up to 9 cm.

| Feature | Small bowel | Large bowel |
| --- | --- | --- |
| Position | Central | Peripheral, framing the abdomen |
| Folds | Valvulae conniventes cross the full width of the lumen, close together | Haustra are thicker, further apart and do not cross the full width |
| Number of loops | Many | Few |
| Calibre when obstructed | Above 3 cm | Above 6 cm; caecum above 9 cm is at risk of perforation |
| Solid faeces | Absent | May be present |

Points of interpretation:

- In small bowel obstruction, absent gas in the colon suggests complete obstruction. A gasless abdomen can occur when loops are completely fluid filled, so a near normal film does not exclude obstruction.
- In large bowel obstruction, the ileocaecal valve matters. If it is competent, the colon behaves as a closed loop and the caecum may perforate; if incompetent, gas refluxes into the small bowel and the picture can mimic small bowel obstruction.
- Pseudo-obstruction (Ogilvie syndrome) gives dilated colon without a mechanical cause, often in elderly, bedbound or postoperative patients. A water-soluble contrast enema or CT distinguishes it from a mechanical obstruction before any intervention.`,
        },
        {
          title: `Volvulus, toxic megacolon and other emergencies`,
          content: `Sigmoid volvulus is a common cause of large bowel obstruction in Nigeria and much of Africa, where it presents at a younger age than in Europe. The plain film shows a hugely distended inverted U loop of sigmoid colon, the "coffee bean" sign, arising from the pelvis with its apex usually towards the right upper quadrant, often reaching above the level of the transverse colon. Caecal volvulus produces a dilated caecum displaced towards the left upper quadrant with dilated small bowel. CT confirms the diagnosis and shows a whirl of twisted mesentery and signs of ischaemia.

Other important plain film signs:

- Toxic megacolon: a transverse colon dilated beyond about 6 cm with loss of haustra and mucosal islands in a patient with colitis who is systemically unwell.
- Rigler sign: both sides of the bowel wall are visible because gas lies on both sides of it, a sign of a large pneumoperitoneum on a supine film. The football sign (a large oval lucency) and visualisation of the falciform ligament are other supine signs.
- Pneumatosis intestinalis: gas in the bowel wall, which in an adult with pain and acidosis suggests ischaemia, and in a neonate is the hallmark of necrotising enterocolitis.
- Portal venous gas: branching lucencies extending to the periphery of the liver, an ominous sign of bowel ischaemia in adults. Pneumobilia, by contrast, collects centrally around the hilum and is commonly benign after sphincterotomy or biliary anastomosis, or occurs with gallstone ileus.
- Gallstone ileus: Rigler triad of small bowel obstruction, pneumobilia and an ectopic gallstone.

Calcification is also informative. About nine out of ten renal and ureteric stones contain calcium and are radio-opaque, but only around one in ten gallstones is visible on plain film. Pure uric acid stones are radiolucent on plain films but visible on CT.`,
        },
      ],
    },
    {
      title: `Contrast Studies and Fluoroscopy`,
      content: `Fluoroscopic contrast studies have been displaced in many indications by endoscopy and CT, but they remain valuable for showing function, transit, leaks and fistulous tracks, and they are often available when CT is not.`,
      subsections: [
        {
          title: `Choosing the contrast agent`,
          content: `| Agent | Advantages | Hazards | Typical use |
| --- | --- | --- | --- |
| Barium sulphate | Excellent mucosal detail, cheap | Causes severe peritonitis if it leaks into the peritoneum; can inspissate above an obstruction | Elective swallow, meal and enema when perforation is not suspected |
| Hyperosmolar water-soluble contrast (for example diatrizoate, Gastrografin) | Absorbed if it leaks; draws fluid into the bowel and may relieve adhesive obstruction | Causes severe chemical pneumonitis and pulmonary oedema if aspirated; may dehydrate children | Suspected leak or perforation of the bowel, small bowel obstruction challenge, contrast enema |
| Low-osmolar non-ionic iodinated contrast | Safer if aspirated | More expensive, less mucosal detail | Suspected oesophageal leak or perforation in patients at risk of aspiration |

The cardinal rule: never give barium when a perforation or leak is suspected, and never give hyperosmolar water-soluble contrast by mouth to a patient at risk of aspiration.`,
        },
        {
          title: `Common contrast studies in surgery`,
          content: `- Contrast swallow: dysphagia (strictures, achalasia, pharyngeal pouch), suspected oesophageal perforation (Boerhaave syndrome, post-dilatation), and to check an oesophageal anastomosis after operation in selected cases.
- Contrast meal and follow-through: gastric outlet obstruction, malrotation in children (the position of the duodenojejunal flexure is the key finding), small bowel strictures, and the water-soluble contrast challenge in adhesive small bowel obstruction.
- Contrast enema: suspected anastomotic leak, distinguishing pseudo-obstruction from mechanical obstruction, checking a distal anastomosis before stoma closure, Hirschsprung disease in infants, and reduction of intussusception in children.
- Sinogram and fistulogram: injection of contrast into an external opening defines the track and its connection to bowel or a cavity.
- Cholangiography: intraoperative cholangiography during cholecystectomy, T-tube cholangiography after bile duct exploration, and percutaneous transhepatic cholangiography in obstructive jaundice.
- Urological studies: intravenous urography has been largely replaced by CT urography but may still be the available test; retrograde urethrography is essential in suspected urethral injury before catheterisation is attempted; micturating cystourethrography is used in children with urinary tract infection and suspected reflux.`,
        },
        {
          title: `The water-soluble contrast challenge`,
          content: `In adhesive small bowel obstruction without signs of strangulation, oral water-soluble contrast has both diagnostic and therapeutic value. A typical protocol gives about 100 mL of diatrizoate orally or through the nasogastric tube after decompression, followed by an abdominal radiograph several hours later (protocols vary between about 4 and 24 hours).

- Contrast reaching the colon within the protocol time strongly predicts successful non-operative management.
- Failure of contrast to reach the colon suggests that operation will be needed.
- Meta-analyses and the World Society of Emergency Surgery (Bologna) guidelines support the challenge as safe, and it may shorten hospital stay.

The challenge must never delay surgery in a patient with peritonitis, fever, rising lactate, tachycardia or CT signs of strangulation. It is a tool for the stable patient only.`,
        },
      ],
    },
    {
      title: `Ultrasound: Principles and Language`,
      content: `Ultrasound is the most accessible cross-sectional imaging in Nigeria. It is cheap, portable and free of radiation, and in many district hospitals it is the only imaging beyond the plain film. It is also the most operator dependent of all modalities: the quality of the answer depends on the skill of the person holding the probe, and a scan that has not seen an organ has not excluded disease in it.`,
      subsections: [
        {
          title: `Probes, settings and Doppler`,
          content: `| Probe | Frequency | Depth | Uses |
| --- | --- | --- | --- |
| Linear | High (about 7–15 MHz) | Shallow, high resolution | Thyroid, breast, testis, soft tissue lumps, hernias, vascular access, appendix in thin patients and children |
| Curvilinear | Low (about 2–5 MHz) | Deep, lower resolution | Abdomen and pelvis, FAST |
| Phased array | Low | Deep through small windows | Heart, between ribs, lung in some protocols |

Higher frequency gives better resolution but less penetration. Doppler adds information about flow: colour Doppler shows the presence and direction of flow, and spectral Doppler measures velocity. Doppler is essential in suspected deep vein thrombosis, testicular torsion, vascular injury, arterial stenosis and the assessment of tumour vascularity.`,
        },
        {
          title: `Echogenicity and common artefacts`,
          content: `Ultrasound findings are described by their echogenicity relative to surrounding tissue:

- Anechoic: no echoes, black. Simple fluid such as bile, urine, a simple cyst or fresh free fluid.
- Hypoechoic: fewer echoes than surrounding tissue. Many tumours, inflamed tissue, lymph nodes.
- Isoechoic: similar to surrounding tissue, and therefore easily missed.
- Hyperechoic or echogenic: brighter. Fat, fibrous tissue, calcification, stones, gas.

Artefacts are usually seen as nuisances, but several are diagnostically useful:

- Posterior acoustic shadowing behind a bright focus indicates a stone or calcification, and is how gallstones and renal stones are recognised.
- Posterior acoustic enhancement behind a structure means sound has passed through it easily, which is typical of a fluid-filled cyst.
- Reverberation and comet-tail artefacts occur behind gas or small crystals, for example in adenomyomatosis of the gallbladder.
- Mirror image artefact can create a false image of the liver above the diaphragm, and its absence can indicate a pleural effusion.
- Gas blocks transmission: overlying bowel gas is the main cause of a non-diagnostic abdominal scan, and is a particular problem in obstruction and ileus.`,
        },
        {
          title: `Strengths and limitations in surgery`,
          content: `Ultrasound excels at gallstones and the gallbladder, the bile ducts, the liver, kidneys and bladder, free fluid, abscesses, the pelvis in women, superficial lumps, the thyroid and breast, the testis and scrotum, hernias, vessels and image-guided procedures. It is the first choice in children and pregnancy.

It struggles with the retroperitoneum (pancreas and aorta may be obscured by gas), the bowel in adults (though skilled operators can image the appendix and bowel wall well), obese patients, and the lungs and bones except for specific signs. Ultrasound reports should state what was seen and what was not: "the appendix was not visualised" is not the same as "the appendix is normal".`,
        },
      ],
    },
    {
      title: `Diagnostic Ultrasound in General Surgery`,
      content: `This section summarises the ultrasound features of the conditions a general and emergency surgical trainee will most often request scans for. It is not exhaustive, but these are the findings that examiners expect you to know and that change management.`,
      subsections: [
        {
          title: `Gallbladder and bile ducts`,
          content: `Ultrasound is the investigation of choice for suspected gallstone disease. Gallstones appear as mobile echogenic foci with posterior acoustic shadowing; sensitivity for gallbladder stones is high in experienced hands.

Features of acute calculous cholecystitis, which are central to the Tokyo Guidelines 2018 diagnostic criteria:

- Gallstones, often including a stone impacted in the neck.
- Gallbladder wall thickening, usually taken as above about 3–4 mm (wall thickening alone is non-specific and occurs with hypoalbuminaemia, heart failure, liver disease and ascites).
- Pericholecystic fluid.
- Sonographic Murphy sign: maximal tenderness when the probe presses directly over the gallbladder.
- Gallbladder distension.

Gas in the wall or lumen suggests emphysematous cholecystitis, and an irregular wall with intraluminal membranes suggests gangrene; both are indications for urgent intervention.

The common bile duct is usually under about 6 mm in diameter in adults, tending to increase with age and after cholecystectomy. A dilated duct in a jaundiced patient indicates extrahepatic obstruction; ultrasound often sees the dilated duct but frequently misses distal duct stones because the lower duct is obscured by duodenal gas. MRCP or endoscopic ultrasound then defines the cause.`,
        },
        {
          title: `Appendix and the right iliac fossa`,
          content: `In children, slim adults and pregnant women, graded compression ultrasound is the preferred first imaging test for suspected appendicitis. Features of acute appendicitis include:

- A blind-ending, non-compressible tubular structure arising from the caecum.
- Outer diameter above about 6 mm.
- A target appearance in cross section.
- Increased wall vascularity on colour Doppler, an appendicolith with shadowing, and inflamed echogenic surrounding fat.
- A periappendiceal collection in perforation.

A visualised normal appendix effectively excludes appendicitis, but an unvisualised appendix excludes nothing. Ultrasound also detects alternative diagnoses: ovarian cysts and torsion, ectopic pregnancy, tubo-ovarian abscess, mesenteric adenitis and ureteric obstruction.`,
        },
        {
          title: `Paediatric surgical emergencies`,
          content: `- Intussusception: a "target" or "doughnut" mass in transverse section and a "pseudokidney" in longitudinal section, usually in the right upper quadrant or across the upper abdomen. Ultrasound is the diagnostic test of choice, with very high sensitivity in experienced hands. Free fluid, trapped fluid within the intussusceptum and absent flow suggest a lower chance of successful enema reduction.
- Hypertrophic pyloric stenosis: a thickened, elongated pyloric canal that does not open. Commonly used thresholds are a single muscle wall thickness of 3 mm or more and a canal length of about 15–17 mm or more, though values vary between sources.
- Malrotation with midgut volvulus: reversal of the normal relationship of the superior mesenteric artery and vein, and the "whirlpool" sign of twisted vessels. An upper GI contrast study remains the reference test when ultrasound is inconclusive, and suspicion of volvulus is a surgical emergency.
- Testicular torsion: an enlarged, heterogeneous testis with absent or reduced flow and a twisted cord (whirlpool sign). Ultrasound must never delay exploration when the clinical picture is typical, because testicular salvage falls steeply after about 6 hours.`,
        },
        {
          title: `Abscesses, lumps, hernias and vessels`,
          content: `- Abscess: a collection with a thick irregular wall, internal debris or septations and a hyperaemic rim. Ultrasound can guide aspiration or drain insertion, and is useful for liver abscess, which is common in our setting (amoebic and pyogenic abscesses cannot reliably be distinguished by imaging alone).
- Soft tissue lumps: ultrasound distinguishes cystic from solid, defines the relationship to fascia, and assesses vascularity. Deep, large, growing or vascular lumps need further assessment before any excision because they may be sarcomas.
- Hernias: dynamic scanning with the patient straining shows reducible and irreducible hernias, and can identify occult inguinal, femoral, Spigelian and incisional hernias.
- Deep vein thrombosis: non-compressibility of the femoral or popliteal vein with the probe is the key sign. Compression ultrasound is the standard test.
- Abdominal aortic aneurysm: ultrasound is the screening and surveillance test of choice; an aorta of 3 cm or more is aneurysmal.`,
        },
        {
          title: `Thyroid and breast: risk stratification`,
          content: `Structured reporting systems help decide which lesions need tissue diagnosis. In the thyroid, the American College of Radiology TI-RADS scores nodules on composition, echogenicity, shape, margin and echogenic foci, and recommends fine-needle aspiration according to the score and size. Suspicious features include a solid hypoechoic nodule, a shape taller than wide, irregular margins and microcalcifications.

In the breast, ultrasound is the first-line imaging in women under about 35–40 years and in pregnancy and lactation, and complements mammography in older women. Findings are reported using the BI-RADS categories:

| BI-RADS | Meaning | Usual action |
| --- | --- | --- |
| 0 | Incomplete | Further imaging needed |
| 1 | Negative | Routine care |
| 2 | Benign | Routine care |
| 3 | Probably benign (malignancy risk 2% or less) | Short-interval follow-up or biopsy depending on circumstances |
| 4 | Suspicious | Biopsy |
| 5 | Highly suggestive of malignancy | Biopsy |
| 6 | Known biopsy-proven malignancy | Treatment |

Imaging is one leg of triple assessment (clinical examination, imaging and needle biopsy). A palpable lump that is clinically suspicious must be sampled even when imaging is reassuring.`,
        },
      ],
    },
    {
      title: `Point-of-Care Ultrasound and the FAST Examination`,
      content: `Point-of-care ultrasound is performed by the treating clinician at the bedside to answer a focused, usually binary, question: is there free fluid, is there a pneumothorax, is the bladder full, is the inferior vena cava collapsing? It is now part of the ATLS primary survey as an adjunct, and every surgical trainee should learn it under supervision.`,
      subsections: [
        {
          title: `The FAST windows`,
          content: `Focused assessment with sonography for trauma (FAST) looks for free fluid, which in trauma is assumed to be blood, in four dependent areas:

1. The right upper quadrant: the hepatorenal space (Morison pouch), the most dependent part of the upper abdomen in the supine patient and the most frequently positive window.
2. The left upper quadrant: the splenorenal space and the area around the spleen.
3. The pelvis: the rectovesical pouch in men and the pouch of Douglas in women, best seen through a full bladder.
4. The subxiphoid (or parasternal) view of the pericardium, looking for a pericardial effusion and tamponade.

Free fluid appears as an anechoic (black) stripe between organs. A few hundred millilitres of intraperitoneal fluid is usually needed before the scan becomes positive, which is one reason a negative scan does not exclude injury.`,
        },
        {
          title: `Extended FAST and lung ultrasound`,
          content: `The extended FAST (eFAST) adds views of both anterior chest walls to look for pneumothorax, and the lung bases for haemothorax.

- Normal lung: the pleural line shimmers as the lung slides beneath the chest wall ("lung sliding"), and on M-mode produces a granular "seashore" pattern.
- Pneumothorax: absent lung sliding, and on M-mode a pattern of parallel lines (the "barcode" or "stratosphere" sign). The "lung point", where sliding lung meets the non-sliding pneumothorax, is highly specific.
- Haemothorax: anechoic fluid above the diaphragm in the costophrenic recess.

In skilled hands, lung ultrasound is more sensitive than a supine chest radiograph for pneumothorax. However, tension pneumothorax is a clinical diagnosis treated by immediate decompression, never one that waits for imaging.`,
        },
        {
          title: `Acting on the FAST result`,
          content: `| Haemodynamic state | FAST result | Usual action |
| --- | --- | --- |
| Unstable, not responding to resuscitation | Positive abdomen | Laparotomy (or damage control surgery) without CT |
| Unstable | Negative abdomen | Look for other sources: chest, pelvis, long bones, external bleeding, retroperitoneum; consider repeat FAST |
| Unstable | Pericardial fluid | Treat as tamponade: immediate surgical decompression |
| Stable or responding | Positive or negative | CT with intravenous contrast to define injuries |

Limitations of FAST that every trainee must know:

- It does not reliably detect retroperitoneal bleeding, hollow viscus injury, diaphragmatic injury or small solid organ injuries without free fluid.
- It does not distinguish blood from ascites, urine or bowel content.
- It is operator dependent and can be difficult in obese patients and those with surgical emphysema.
- A negative FAST should be repeated if the clinical picture changes.

Diagnostic peritoneal lavage, the older alternative, is now rarely used where ultrasound is available, but it remains a valid bedside test in an unstable patient when ultrasound is unavailable or equivocal.`,
        },
      ],
    },
    {
      title: `Computed Tomography: Principles and Interpretation`,
      content: `CT is the workhorse of modern emergency surgery. In most centres it is the definitive test for the stable trauma patient and for most adults with a severe or undiagnosed acute abdomen. Understanding how CT images are made and displayed allows you to read them intelligently rather than just reading the report.`,
      subsections: [
        {
          title: `Hounsfield units`,
          content: `CT expresses the attenuation of each voxel on the Hounsfield scale, on which water is defined as 0 and air as about −1000. Approximate values are:

| Tissue | Approximate HU |
| --- | --- |
| Air | about −1000 |
| Fat | about −100 to −50 |
| Water, simple fluid, bile, urine | about 0–20 |
| Soft tissue and unenhanced organs | about 20–60 |
| Acute blood or haematoma | about 30–45 when unclotted, about 45–70 when clotted (falling as it ages) |
| Contrast-enhanced vessels and active extravasation | often above 100–150 |
| Bone and calcification | several hundred to over 1000 |
| Metal | very high, with streak artefact |

Measuring density helps characterise lesions: fat within a mass suggests a lipomatous lesion or angiomyolipoma; a fluid collection near water density suggests a simple cyst or seroma; high-density fluid near a solid organ suggests blood. The "sentinel clot" sign is the densest clotted blood, and it tends to lie next to the injured organ.`,
        },
        {
          title: `Windows and planes`,
          content: `The human eye can distinguish only a limited number of grey shades, so CT images are displayed with a "window" that maps a selected range of HU values across the grey scale.

- Soft tissue (abdominal) window: for organs, bowel, collections and vessels.
- Lung window: wide window for lung parenchyma, and crucially for detecting small amounts of free gas in the abdomen, which may be invisible on soft tissue settings.
- Bone window: for fractures and bone lesions.
- Liver window: narrow window to increase contrast between subtle liver lesions and normal parenchyma.

Always review abdominal CT on lung or bone windows as well. A tiny bubble of free gas next to the duodenum, the key sign of a contained duodenal perforation, may be seen only on a wide window. Thin slices can be reformatted into coronal and sagittal planes, which are particularly helpful for bowel obstruction, hernias and the spine.`,
        },
        {
          title: `Contrast phases`,
          content: `Intravenous iodinated contrast is given by a pump and the scanner is timed to image it at different points in its passage.

| Phase | Approximate timing after injection | Best for |
| --- | --- | --- |
| Non-contrast | Before injection | Stones, calcification, acute haemorrhage, baseline density |
| Arterial | About 25–35 seconds | Arterial injury, active arterial bleeding, mesenteric ischaemia, hypervascular tumours, CT angiography |
| Portal venous | About 60–70 seconds | Routine abdominal imaging, collections, solid organ injury, bowel wall |
| Delayed or excretory | Several minutes | Urinary tract injury and the collecting system, characterising some lesions |

Multiphase studies give more information but multiply radiation dose. Each phase should be justified by the clinical question. Oral contrast is used less than in the past; it delays the scan, can cause vomiting in obstructed patients, and is not needed for most emergency indications, though some radiologists still use it for suspected leaks and fistulae.`,
        },
        {
          title: `Reading an abdominal CT systematically`,
          content: `You should be able to scroll through an abdominal CT with a structured approach, even if you will not issue the formal report:

1. Check patient, date, phase and whether oral or rectal contrast was used.
2. Look at the lung bases (pneumonia, effusion, metastases) on lung windows.
3. Assess the solid organs: liver, spleen, pancreas, adrenals and kidneys.
4. Follow the bowel from the stomach to the rectum. Note calibre, wall thickness, enhancement and the surrounding fat.
5. Look for free fluid, collections and free gas (review again on lung window).
6. Follow the vessels: aorta, mesenteric arteries and veins, portal vein, inferior vena cava.
7. Examine the peritoneum, retroperitoneum, lymph nodes and hernial orifices.
8. Review the bones on bone window.
9. Answer the clinical question explicitly.`,
        },
      ],
    },
    {
      title: `CT in Trauma and the Acute Abdomen`,
      content: `In the stable patient, CT has transformed both trauma and emergency general surgery. It allows non-operative management of most splenic, liver and renal injuries, identifies the patients who need operation and defines what they need, and diagnoses conditions that were once found only at laparotomy.`,
      subsections: [
        {
          title: `CT in trauma`,
          content: `For the haemodynamically normal or responding trauma patient, contrast-enhanced CT of the chest, abdomen and pelvis (with head and cervical spine according to mechanism and validated rules) is the standard. Important findings include:

- Solid organ injury graded by the American Association for the Surgery of Trauma (AAST) Organ Injury Scale, on the basis of laceration depth, haematoma size and vascular injury.
- Active contrast extravasation (a blush), pseudoaneurysm or arteriovenous fistula, which predict failure of non-operative management and are indications for angioembolisation where available or operation where not.
- Free fluid without solid organ injury, which in a man raises the possibility of hollow viscus or mesenteric injury.
- Pneumoperitoneum, bowel wall thickening, mesenteric stranding or haematoma suggesting bowel and mesenteric injury.
- Pelvic fractures with arterial bleeding, aortic injury, and diaphragmatic rupture.

The rule that the unstable patient must not go to CT is absolute. "The doughnut of death" is the term trauma teams use for the CT gantry when an unstable patient is sent there; patients deteriorate in the scanner, away from resuscitation and theatre.`,
        },
        {
          title: `Head and cervical spine imaging in trauma`,
          content: `Road traffic crashes, particularly motorcycle crashes, make head and neck injury a daily problem in Nigerian emergency rooms, and the general surgical team often receives these patients first. Validated decision rules identify who needs imaging, and they protect both the patient who needs a scan and the family who cannot afford an unnecessary one.

- Head injury: non-contrast CT of the head is the test of choice; skull radiographs have no useful role in deciding management in adults. The Canadian CT Head Rule applies to alert adults (GCS 13–15) with loss of consciousness, amnesia or disorientation. High-risk features are a GCS below 15 two hours after injury, a suspected open or depressed skull fracture, any sign of a basal skull fracture, vomiting on two or more occasions and age 65 years or more. Medium-risk features are retrograde amnesia of 30 minutes or more and a dangerous mechanism. Patients on anticoagulants and those with seizures were excluded from the derivation and are usually scanned. National guidance, such as that from NICE, adapts these criteria.
- Acute blood on head CT is hyperdense (white). An extradural haematoma is biconvex (lentiform) and limited by the sutures; a subdural haematoma is crescentic and crosses sutures but not the midline falx. Midline shift and effaced basal cisterns indicate raised pressure and urgent neurosurgical referral.
- Cervical spine: the NEXUS criteria allow clinical clearance without imaging when all five are absent: midline posterior tenderness, focal neurological deficit, reduced alertness, intoxication and a painful distracting injury. The Canadian C-spine Rule is an alternative for alert, stable patients and treats age 65 years or more, a dangerous mechanism and limb paraesthesia as high risk.
- When imaging is needed in an adult, CT of the cervical spine is more sensitive than plain radiographs and is now preferred where available. Where only plain films exist, three views are taken (lateral including the C7–T1 junction, AP and open-mouth odontoid), and the lateral film is read for the four contour lines, the prevertebral soft tissue and the alignment of C7 on T1. MRI is used for neurological deficit, suspected ligamentous injury and cord compression.
- Keep the spine immobilised until it has been cleared clinically or by imaging, but do not let spinal precautions delay airway management or haemorrhage control.`,
        },
        {
          title: `Bowel obstruction on CT`,
          content: `CT confirms obstruction, finds the transition point, suggests the cause, and, most importantly, identifies strangulation and closed loop obstruction, which require urgent operation. Signs of strangulation and ischaemia include:

- Reduced or absent bowel wall enhancement (the most specific sign).
- Bowel wall thickening, or in late ischaemia thinning ("paper-thin" wall).
- Pneumatosis, mesenteric venous or portal venous gas.
- Mesenteric oedema, fluid and haziness, and free fluid.
- A closed loop: a U-shaped or C-shaped fluid-filled loop with two adjacent transition points and a whirl of mesenteric vessels.

Common causes are adhesions (the commonest cause of small bowel obstruction in countries with high rates of previous surgery), hernias (still a leading cause in Nigeria and many low and middle-income countries, where hernias often present late), malignancy, volvulus, intussusception in adults (usually with a lead point) and, in our setting, tuberculosis and Ascaris worm bolus in children.`,
        },
        {
          title: `Appendicitis, diverticulitis and perforation`,
          content: `In adults, CT is the most accurate test for appendicitis and its complications (appendix mass, abscess, perforation). Its use in young adults should be balanced against radiation; many guidelines recommend ultrasound first in women of reproductive age and in slim patients, with CT or MRI if equivocal. Low-dose CT protocols reduce dose substantially.

In acute left-sided colonic diverticulitis, CT confirms the diagnosis and stages severity. The modified Hinchey classification, which is a CT-era version of the original surgical classification, is widely used:

| Stage | Description |
| --- | --- |
| 0 | Mild clinical diverticulitis |
| Ia | Confined pericolic inflammation or phlegmon |
| Ib | Small pericolic or mesocolic abscess |
| II | Pelvic, distant intra-abdominal or retroperitoneal abscess |
| III | Generalised purulent peritonitis |
| IV | Generalised faecal peritonitis |

Small abscesses are usually treated with antibiotics; larger abscesses (often quoted as above about 3–4 cm) are drained percutaneously where possible; purulent and faecal peritonitis require operation.

For perforation of a hollow viscus, CT detects small amounts of free gas missed on plain film and often shows the site: gas and fluid next to the duodenum or gastric antrum suggests peptic ulcer perforation; gas around the sigmoid suggests diverticular perforation.`,
        },
        {
          title: `Pancreatitis, vascular catastrophes and cancer staging`,
          content: `- Acute pancreatitis: the diagnosis is usually made on clinical features and serum amylase or lipase, and early CT is not needed when the diagnosis is clear. CT is indicated for diagnostic doubt, or after about 72–96 hours in patients who fail to improve, to assess necrosis and collections. The Revised Atlanta Classification (2012) distinguishes interstitial oedematous pancreatitis from necrotising pancreatitis, and describes acute peripancreatic fluid collections, pseudocysts, acute necrotic collections and walled-off necrosis. CT performed too early underestimates necrosis.
- Ruptured abdominal aortic aneurysm: a stable patient with suspected rupture may undergo CT angiography to plan open or endovascular repair; an unstable patient with a known aneurysm goes straight to theatre.
- Acute mesenteric ischaemia: CT angiography in the arterial and portal venous phases is the investigation of choice. A normal lactate does not exclude it, and the CT should be done urgently whenever the pain is out of proportion to the signs.
- Cancer staging: CT of the chest, abdomen and pelvis is the standard staging test for most gastrointestinal cancers, defining local extent, nodes and distant metastases (liver, lung, peritoneum). Staging is reported using the TNM system and drives the multidisciplinary team's decisions.`,
        },
        {
          title: `CT KUB and renal masses`,
          content: `Non-contrast CT of the kidneys, ureters and bladder (CT KUB) is the reference test for suspected ureteric colic in adults. It detects nearly all stones regardless of composition (the classic exception is stones of the antiretroviral drug indinavir), gives stone size and position (which predict spontaneous passage), shows hydronephrosis, and detects alternative diagnoses including a leaking aortic aneurysm, which must always be excluded in an older man with "renal colic".

Renal cysts are common incidental findings and are classified on contrast-enhanced CT or MRI using the Bosniak classification:

| Bosniak class | Features | Management |
| --- | --- | --- |
| I | Simple cyst: thin (2 mm or less) smooth wall, water density (about −9 to 20 HU), no septa, calcification or enhancing soft tissue | No follow-up |
| II | One to three thin septa, or a homogeneous non-enhancing high-density cyst; calcification may be present | No follow-up |
| IIF | Minimally thickened smooth enhancing wall or septa, or many (four or more) thin enhancing septa | Imaging surveillance |
| III | Enhancing thick (4 mm or more) or irregular walls or septa | Surgery or active surveillance; roughly half are malignant |
| IV | Enhancing soft tissue nodule or nodules | Treat as malignant; most are malignant |

The 2019 update made the classes depend mainly on wall and septal thickness, enhancement and nodularity, and stopped treating calcification itself as a feature of concern. Malignancy rates by class vary between series, so treat the figures above as approximate.`,
        },
      ],
    },
    {
      title: `Magnetic Resonance Imaging`,
      content: `MRI provides the best soft tissue contrast of any imaging modality and uses no ionising radiation. In general surgery its main uses are in the biliary tree, liver, rectum and anal canal, pancreas, breast, and in pregnancy. Its main limitations are availability, cost, long scan times and the need for strict safety screening.`,
      subsections: [
        {
          title: `Basic sequences`,
          content: `Different sequences emphasise different tissue properties. A simple working guide is:

| Sequence | Fluid | Fat | Main uses |
| --- | --- | --- | --- |
| T1-weighted | Dark | Bright | Anatomy, fat, haemorrhage, contrast enhancement with gadolinium |
| T2-weighted | Bright | Bright (dark on fat-suppressed images) | Oedema, inflammation, collections, most tumours, fistulae |
| Fat-suppressed T2 or STIR | Bright | Dark | Oedema and inflammation, perianal sepsis, bone marrow |
| Diffusion-weighted (DWI) | Variable | Variable | Restricted diffusion in abscesses, cellular tumours and acute infarction |
| MRCP (heavily T2-weighted) | Very bright | Suppressed | Bile and pancreatic ducts without contrast |

A useful memory aid is that on T2-weighted images "water is white". On T1-weighted images fluid is dark and fat is bright.`,
        },
        {
          title: `Surgical indications for MRI`,
          content: `- MRCP: non-invasive imaging of the bile and pancreatic ducts. It is used to detect common bile duct stones before cholecystectomy in patients at intermediate risk, to investigate obstructive jaundice and strictures, and to plan endoscopic or surgical treatment. It avoids the risks of diagnostic ERCP, which should be reserved for therapy.
- Rectal cancer: high-resolution pelvic MRI is the standard local staging test. It defines tumour depth, nodal status, extramural venous invasion and, crucially, the relationship of the tumour to the mesorectal fascia (the potential circumferential resection margin), which determines whether neoadjuvant therapy is needed.
- Perianal fistula and sepsis: MRI shows the primary track, secondary extensions and abscesses, and its relationship to the sphincters, which is vital in complex and recurrent fistulae. Classification systems such as the St James's University Hospital MRI classification are used.
- Liver lesions: characterisation of incidental lesions (haemangioma, focal nodular hyperplasia, adenoma, metastases, hepatocellular carcinoma) and preoperative mapping of metastases.
- Pancreas: characterisation of cystic lesions and staging.
- Breast: high-risk screening, assessment of extent of disease in selected cancers and evaluation of implants.
- Pregnancy: suspected appendicitis when ultrasound is inconclusive, and other acute abdominal conditions.
- Soft tissue masses and suspected sarcoma: MRI is the investigation of choice before biopsy.`,
        },
        {
          title: `MRI safety screening`,
          content: `The magnet is always on. Ferromagnetic objects become projectiles, implanted devices can malfunction or heat, and serious injuries and deaths have occurred. Every patient, and every person accompanying them into the scanner room, must be screened with a checklist.

| Category | Examples |
| --- | --- |
| Usually absolute contraindications unless labelled MR conditional | Older cardiac pacemakers and defibrillators, older cochlear implants, ferromagnetic intracranial aneurysm clips, metallic foreign body in the eye |
| Need specialist assessment | MR conditional pacemakers, neurostimulators, insulin pumps, programmable shunts, recent vascular stents, retained shrapnel |
| Generally safe | Most modern orthopaedic implants, surgical clips and staples, sternal wires, most heart valves |
| Practical issues | Claustrophobia, inability to lie still, critically ill patients needing monitoring with MR-compatible equipment |

Patients with a history of metalworking or a penetrating eye injury may need orbital radiographs before MRI. Oxygen cylinders, trolleys, scissors and stethoscopes must never enter the scanner room; specific MR-safe equipment is needed for monitored and ventilated patients.`,
        },
      ],
    },
    {
      title: `Contrast Media: Safety and Adverse Reactions`,
      content: `Contrast media are among the most commonly administered drugs in hospital, and the surgical team is often the first to deal with their complications. You should know who is at risk, how to prevent problems, and how to treat a reaction.`,
      subsections: [
        {
          title: `Reactions to iodinated contrast`,
          content: `Modern low-osmolar and iso-osmolar non-ionic agents have much lower reaction rates than older high-osmolar ionic agents. Reactions can be classified as follows:

| Type | Features | Management |
| --- | --- | --- |
| Mild | Nausea, limited urticaria, itching, warmth | Observation; oral or intravenous antihistamine if needed |
| Moderate | Widespread urticaria, bronchospasm, facial oedema, vasovagal reaction | Oxygen, bronchodilator, antihistamine, fluids, close monitoring |
| Severe (anaphylaxis) | Hypotension, laryngeal oedema, severe bronchospasm, cardiac arrest | Stop the injection, call for help, airway and oxygen, intramuscular adrenaline, fluids, full anaphylaxis protocol |

For anaphylaxis in an adult, the standard first treatment is intramuscular adrenaline 0.5 mg (0.5 mL of 1 mg/mL, the 1 in 1000 solution) into the anterolateral thigh, repeated after about 5 minutes if there is no improvement, alongside oxygen and intravenous fluid. Antihistamines and corticosteroids are second-line and must never delay adrenaline.

A previous moderate or severe reaction to iodinated contrast is the strongest risk factor for another. Such patients should be considered for an alternative test, a different agent, or premedication according to local policy; premedication regimens differ between guidelines and do not prevent all reactions. Shellfish allergy is not a specific contraindication, though any history of severe allergy increases risk modestly.`,
        },
        {
          title: `Contrast-associated acute kidney injury`,
          content: `Contrast-associated acute kidney injury is a rise in creatinine after intravenous contrast. Recent evidence suggests that the risk from modern intravenous contrast has been overstated in the past, but patients with severely reduced renal function remain at risk.

- Identify risk: the ACR and the National Kidney Foundation consensus (2020) regard an eGFR below 30 mL/min/1.73 m² as the main risk group for intravenous contrast; some guidelines use higher thresholds, and acute kidney injury itself is a major risk factor.
- Prevent: use the lowest dose that answers the question, avoid repeat contrast within a short interval, ensure adequate hydration, and consider intravenous isotonic fluid (for example 0.9% sodium chloride) in at-risk patients who are not fluid overloaded. Hold nephrotoxic drugs where possible.
- Never deny a life-saving scan because of renal function. In suspected mesenteric ischaemia, aortic rupture or major trauma, the benefit of contrast outweighs the renal risk.

Metformin is not nephrotoxic, but it can accumulate if renal function falls. Most guidelines recommend withholding metformin for 48 hours after contrast in patients with an eGFR below 30 or with acute kidney injury, and restarting once renal function is confirmed stable; patients with normal function need not stop it.`,
        },
        {
          title: `Other contrast hazards`,
          content: `- Thyroid: iodinated contrast contains a large iodine load that can precipitate thyrotoxicosis in patients with untreated hyperthyroidism or multinodular goitre, and it interferes with radioactive iodine imaging and treatment for several weeks. This matters in our thyroid surgical practice: plan any contrast-enhanced CT in a thyroid cancer patient with the oncology team.
- Extravasation: contrast leaking into the tissues of the arm can cause pain, swelling and, rarely, compartment syndrome or skin necrosis. Elevate, apply cold compresses, observe, and seek a surgical opinion if there are signs of compartment syndrome.
- Gadolinium (MRI contrast): reactions are less common than with iodinated agents. Nephrogenic systemic fibrosis, a serious fibrosing condition, has been linked to older gadolinium agents in patients with severe renal impairment; with the newer macrocyclic agents the risk appears very low, but gadolinium should still be used only when needed in patients with an eGFR below 30.
- Pregnancy and lactation: iodinated contrast may be given in pregnancy when needed; neonatal thyroid function is checked according to local policy. Gadolinium is generally avoided in pregnancy unless essential. Breastfeeding need not usually be interrupted after either agent.`,
        },
      ],
    },
    {
      title: `Interventional Radiology and Nuclear Medicine`,
      content: `Interventional radiology uses imaging to guide minimally invasive treatment. It has changed the management of collections, biliary obstruction, bleeding and vascular disease, and where it is available it is often the first-line treatment rather than operation. Nuclear medicine adds physiological information that anatomical imaging cannot provide.`,
      subsections: [
        {
          title: `Common interventional procedures`,
          content: `- Percutaneous drainage of abscesses and collections under ultrasound or CT guidance: intra-abdominal abscesses after surgery, diverticular abscesses, liver abscesses, empyema of the gallbladder (percutaneous cholecystostomy in patients unfit for surgery) and infected pancreatic collections as part of a step-up approach.
- Image-guided biopsy: core biopsy of liver, breast, thyroid, soft tissue and lymph node lesions, often sparing the patient an open biopsy.
- Biliary drainage: percutaneous transhepatic cholangiography and biliary drainage or stenting when endoscopic drainage fails or is impossible.
- Angiography and embolisation: active bleeding from splenic, hepatic, renal and pelvic injury, gastrointestinal bleeding not controlled endoscopically, haemoptysis, and postoperative bleeding. Catheter angiography detects only relatively brisk bleeding (often quoted as about 0.5–1 mL/min), while CT angiography is more sensitive (about 0.3–0.5 mL/min) and is usually performed first to localise the source.
- Vascular procedures: angioplasty and stenting of arterial stenoses, endovascular aneurysm repair, inferior vena caval filters in selected patients, and central venous access.
- Nephrostomy: drainage of an obstructed infected kidney, a urological emergency.

Before any procedure, check coagulation and platelets, consent, and the indications for antibiotic prophylaxis, and ensure that someone will review the drain afterwards.`,
        },
        {
          title: `Nuclear medicine in surgery`,
          content: `| Study | Tracer principle | Surgical use |
| --- | --- | --- |
| Hepatobiliary (HIDA) scan | Tracer excreted in bile | Acute cholecystitis when ultrasound is equivocal (non-filling gallbladder), bile leak, biliary atresia in infants |
| Meckel scan | Technetium pertechnetate taken up by ectopic gastric mucosa | Painless rectal bleeding in a child |
| Labelled red cell scan | Patient's red cells labelled | Intermittent lower gastrointestinal bleeding; detects slower bleeding (about 0.1 mL/min) than angiography but localises it poorly |
| Bone scan | Uptake at sites of bone turnover | Bone metastases in breast and prostate cancer |
| Sestamibi scan | Uptake in hyperfunctioning parathyroid tissue | Localising a parathyroid adenoma before focused surgery |
| Thyroid scintigraphy | Uptake by thyroid tissue | Hot and cold nodules, thyrotoxicosis |
| PET-CT (FDG) | Uptake by metabolically active cells | Staging and recurrence in many cancers, though infection and inflammation also take up FDG |
| Sentinel lymph node mapping | Radiocolloid injected near the tumour | Breast cancer and melanoma staging |

Access to nuclear medicine is limited in Nigeria, with services concentrated in a few centres, so it is worth knowing which studies can be replaced by more available tests and which cannot.`,
        },
      ],
    },
    {
      title: `Imaging in Special Groups`,
      content: `Children, pregnant women and older patients each bring particular imaging considerations. The underlying principle is the same: choose the test that answers the question with the least harm, but do not withhold a necessary test out of fear.`,
      subsections: [
        {
          title: `Children`,
          content: `- Children are more radiosensitive and have a longer lifetime in which radiation-induced cancer could appear. The Image Gently campaign promotes child-sized protocols and the use of ultrasound and MRI wherever they can answer the question.
- Ultrasound is the first test for appendicitis, intussusception, pyloric stenosis, testicular and ovarian torsion, abdominal masses and many neonatal problems.
- Plain films remain central in necrotising enterocolitis (pneumatosis, portal venous gas, free gas), suspected foreign body ingestion (especially button batteries, which need urgent removal from the oesophagus), and neonatal obstruction (the "double bubble" of duodenal atresia).
- Intussusception can usually be reduced by air or hydrostatic enema under fluoroscopic or ultrasound guidance. Contraindications are peritonitis, perforation and shock that does not respond to resuscitation. A surgeon must be immediately available because perforation can occur during reduction.
- Sedation may be needed for CT and MRI, and brings its own risk.`,
        },
        {
          title: `Pregnancy`,
          content: `Every woman of reproductive age should be asked about pregnancy before ionising imaging of the abdomen or pelvis, and a pregnancy test should be done when there is doubt. If she is pregnant, the request should be reconsidered, not automatically cancelled.

- Ultrasound is first line for most acute abdominal and pelvic problems in pregnancy, and MRI without gadolinium is the next step, for example in suspected appendicitis when the appendix is not seen.
- Ionising radiation should be used when it is needed. According to the American College of Obstetricians and Gynecologists, fetal doses below 50 mGy have not been associated with an increase in fetal anomalies or pregnancy loss. Plain radiographs of the chest and limbs deliver negligible fetal dose, and the fetal dose from a single CT of the abdomen and pelvis is usually below that threshold (ACOG quotes a range of roughly 10–50 mGy for a pelvic CT), so multiphase scanning of the pregnant abdomen should be avoided unless each phase is needed.
- In major trauma the mother's life comes first: a pregnant trauma patient should receive the imaging she needs, including CT, with the obstetric team involved early.
- Iodinated contrast can be used when indicated. Gadolinium is generally avoided unless it is essential.

A missed diagnosis of appendicitis or ectopic pregnancy because imaging was withheld is a far greater danger to the fetus than the radiation of a justified scan.`,
        },
        {
          title: `The elderly`,
          content: `Older patients present atypically: the elderly patient with perforation may have few signs, and the one with mesenteric ischaemia may have a soft abdomen. A lower threshold for CT is appropriate, and the radiation risk is less important because of the long latency of radiation-induced cancer. Renal function, metformin use, dementia and difficulty lying flat or holding breath must all be considered. Atypical "renal colic" in an older patient should prompt imaging that excludes an aortic aneurysm. Incidental findings are more frequent and can lead to cascades of further tests; discuss them in the context of the patient's overall goals.`,
        },
      ],
    },
    {
      title: `Imaging in Resource-Limited Settings`,
      content: `Much of the surgical imaging literature assumes 24-hour CT, an on-site radiologist, and costs met by the health system. In Nigeria, as in much of sub-Saharan Africa, the reality is different. Radiologists are few and concentrated in cities and teaching hospitals, CT and MRI scanners are concentrated in tertiary and private centres and are subject to breakdowns and power supply interruptions, and most patients pay for imaging out of pocket before the examination is done. A surgeon trained here must be able to make sound decisions with less imaging, and to use the imaging available more intelligently.`,
      subsections: [
        {
          title: `Making the most of limited imaging`,
          content: `- Clinical assessment is the foundation. Serial examination by the same surgeon remains an excellent diagnostic tool for the acute abdomen, and clinical scores such as the Alvarado score can stratify patients with suspected appendicitis.
- The erect chest radiograph, the supine abdominal film and ultrasound will answer most emergency questions in general surgery when interpreted carefully.
- Surgeon-performed ultrasound, including FAST, is an achievable skill and has been promoted in low-resource settings because the equipment is portable and relatively affordable. Training and supervised practice are essential; an untrained operator's negative scan is dangerous.
- Prioritise CT for the questions only CT can answer: the stable trauma patient with suspected solid organ injury, suspected mesenteric ischaemia, complicated pancreatitis, an undiagnosed acute abdomen in the elderly, and cancer staging.
- Do not delay life-saving surgery for imaging. A patient with generalised peritonitis needs resuscitation and laparotomy; a CT scan will not change that decision but will delay it.
- Teleradiology, in which images are sent electronically for reporting, can bring specialist reporting to hospitals without radiologists, but it depends on reliable internet and clear clinical information on the request.`,
        },
        {
          title: `Cost, delay and the family`,
          content: `In a fee-for-service setting, the request for imaging is also a financial decision for the family. Explain why the test is needed, what it will show, and how it will change treatment. Avoid duplicate tests: a CT done elsewhere should be reviewed (ask the family to bring the images, not just the report) rather than repeated. Do not request a test simply because a senior may ask for it; request it because you can explain how it will change management.

When imaging is delayed, document the plan for the interval: observation, repeated examination, and clear triggers for proceeding to operation without the scan. A patient who deteriorates while waiting for a CT should be reassessed, and the scan should not become a reason to postpone a laparotomy that has become necessary on clinical grounds.`,
        },
        {
          title: `Common local imaging scenarios`,
          content: `| Clinical scenario | Practical first-line imaging | When to escalate |
| --- | --- | --- |
| Suspected perforated peptic ulcer | Erect chest radiograph | CT if the film is normal and suspicion remains, and the patient is stable |
| Suspected sigmoid volvulus | Supine abdominal radiograph | Water-soluble contrast enema or CT if doubtful; urgent operation if signs of gangrene |
| Typhoid ileal perforation | Erect chest radiograph and ultrasound for free fluid | Operation should follow resuscitation; do not wait for CT |
| Obstructed or strangulated hernia | Usually clinical | Imaging rarely needed before operation |
| Liver abscess | Ultrasound, which also guides aspiration | CT if complicated or rupture suspected |
| Blunt abdominal trauma, stable | FAST, then CT if available | Repeat FAST and close observation if CT is not available |
| Blunt abdominal trauma, unstable | FAST and chest and pelvic radiographs in the resuscitation room | Laparotomy without CT if FAST is positive |
| Obstructive jaundice | Ultrasound | MRCP or CT according to availability and suspected cause |

Typhoid perforation, late-presenting hernias, sigmoid volvulus and liver abscess are among the surgical conditions that present commonly in our hospitals, and the trainee should be confident in their imaging without relying on CT.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Imaging answers clinical questions; every request should state the question and the result should be expected to change management.`,
    `The unstable patient is imaged at the bedside (chest and pelvic radiographs and FAST) or not at all; the CT scanner is not a place for resuscitation.`,
    `A CT of the abdomen and pelvis delivers an effective dose of roughly 8–10 mSv, several hundred times that of a chest radiograph; justification and optimisation (ALARA) are the requesting doctor's responsibility too.`,
    `An erect chest radiograph after the patient has sat upright for about ten minutes is the first test for pneumoperitoneum, but a normal film does not exclude perforation.`,
    `Remember the 3–6–9 rule for bowel calibre: small bowel 3 cm, colon 6 cm and caecum 9 cm; a caecum beyond 9 cm is at risk of perforation.`,
    `Never give barium when perforation or leak is suspected, and never give hyperosmolar water-soluble contrast by mouth to a patient at risk of aspiration.`,
    `Ultrasound is the first test for gallbladder disease, and in children and pregnancy for appendicitis, intussusception, pyloric stenosis and torsion; an unvisualised appendix excludes nothing.`,
    `FAST looks for free fluid in four windows; a positive FAST in an unstable trauma patient means laparotomy, while a negative FAST does not exclude retroperitoneal or hollow viscus injury.`,
    `On CT, reduced bowel wall enhancement, a closed loop with a mesenteric whirl, pneumatosis and portal venous gas indicate strangulation and urgent operation.`,
    `Always review abdominal CT on lung windows to detect small volumes of free gas.`,
    `Every patient must be safety screened before MRI; non-conditional pacemakers, ferromagnetic aneurysm clips and intraocular metal are classic contraindications.`,
    `Intramuscular adrenaline 0.5 mg (1 mg/mL) is the first treatment for contrast anaphylaxis in adults; antihistamines and steroids must not delay it.`,
    `Never deny a life-saving contrast scan because of renal function; prevent contrast-associated kidney injury by risk assessment, minimal dosing and hydration.`,
    `In pregnancy, ultrasound and MRI come first, but a justified CT should not be withheld; fetal doses below 50 mGy are not associated with anomalies.`,
  ],

  examTips: [
    `In data interpretation stations, always state the projection and position of a radiograph first (for example "an erect PA chest radiograph"); examiners expect this before the findings.`,
    `When describing a dilated loop of bowel, give three features: position (central or peripheral), folds (valvulae conniventes or haustra) and calibre with reference to the 3–6–9 rule.`,
    `Questions on suspected perforation commonly test whether you know the patient must sit up for about ten minutes before an erect film, and that CT is the more sensitive test.`,
    `Know the four FAST windows by name (Morison pouch, splenorenal space, pelvis, pericardium) and what a negative FAST cannot exclude.`,
    `For Part I, be able to recite approximate Hounsfield values for air, fat, water, blood and bone, and the timing and uses of arterial and portal venous phases.`,
    `For contrast questions, the commonest tested facts are barium versus water-soluble contrast in suspected perforation, aspiration of hyperosmolar contrast, metformin and eGFR thresholds, and the adrenaline dose for anaphylaxis.`,
    `Remember named signs and what they mean: Rigler sign (pneumoperitoneum), coffee bean (sigmoid volvulus), target or doughnut (intussusception), double bubble (duodenal atresia), Rigler triad (gallstone ileus).`,
  ],

  clinicalPearls: [
    `Walk to the radiology department and look at the images with the radiologist; a two-minute conversation often changes the report and the plan.`,
    `Gas under the left hemidiaphragm may be gastric fundus gas: look for rugae and a fluid level before calling a perforation.`,
    `Pneumobilia collects centrally near the hilum and is often benign after sphincterotomy; portal venous gas extends to the liver periphery and in adults usually means bowel ischaemia.`,
    `In an older man with "renal colic", exclude a leaking aortic aneurysm before accepting the diagnosis.`,
    `In suspected testicular torsion, the scrotum is explored on clinical grounds; ultrasound that delays operation costs testes.`,
    `Pain out of proportion to signs plus atrial fibrillation or vascular disease means CT angiography now, whatever the lactate.`,
    `An ultrasound report that does not mention the organ you are worried about has not excluded disease in it; ask specifically.`,
    `When a family has had a scan elsewhere, ask for the images themselves; reports alone often omit the detail the surgeon needs, and repeat scans cost money and radiation.`,
  ],

  commonMistakes: [
    `Sending an unstable trauma or ruptured aneurysm patient to CT instead of to theatre.`,
    `Requesting imaging without a clinical question, or with no pregnancy status, eGFR or allergy history on the request.`,
    `Accepting a normal erect chest radiograph as proof that there is no perforation, or taking the film before the patient has sat upright long enough.`,
    `Giving barium to a patient with a suspected leak, or oral hyperosmolar water-soluble contrast to a patient at risk of aspiration.`,
    `Treating a negative FAST as excluding intra-abdominal injury, particularly retroperitoneal, pancreatic, duodenal and hollow viscus injuries.`,
    `Reviewing an abdominal CT on soft tissue windows only, and missing small bubbles of free gas.`,
    `Withholding a necessary CT in pregnancy or in renal impairment, leading to a missed life-threatening diagnosis.`,
    `Starting nasogastric feeding without confirming tube position.`,
    `Requesting early CT in acute pancreatitis when the diagnosis is already clear, which underestimates necrosis and adds cost without changing management.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery. 21st ed. Philadelphia: Elsevier; 2022.`,
    `American College of Surgeons Committee on Trauma. Advanced Trauma Life Support (ATLS) Student Course Manual. 10th ed. Chicago: American College of Surgeons; 2018.`,
    `Adam A, Dixon AK, Gillard JH, Schaefer-Prokop CM, editors. Grainger and Allison's Diagnostic Radiology. 7th ed. Elsevier; 2021.`,
    `American College of Radiology. ACR Appropriateness Criteria and ACR Manual on Contrast Media. Reston, VA: American College of Radiology (current versions).`,
    `Royal College of Radiologists. iRefer: Making the best use of clinical radiology. London: Royal College of Radiologists (current edition).`,
    `Banks PA, Bollen TL, Dervenis C, et al. Classification of acute pancreatitis 2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102–111.`,
    `Yokoe M, Hata J, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis. J Hepatobiliary Pancreat Sci. 2018;25(1):41–54.`,
    `Ten Broek RPG, Krielen P, Di Saverio S, et al. Bologna guidelines for diagnosis and management of adhesive small bowel obstruction (ASBO): 2017 update of the evidence-based guidelines from the World Society of Emergency Surgery ASBO working group. World J Emerg Surg. 2018;13:24.`,
    `Davenport MS, Perazella MA, Yee J, et al. Use of intravenous iodinated contrast media in patients with kidney disease: consensus statements from the American College of Radiology and the National Kidney Foundation. Radiology. 2020;294(3):660–668.`,
    `American College of Obstetricians and Gynecologists. Committee Opinion No. 723: Guidelines for diagnostic imaging during pregnancy and lactation. Obstet Gynecol. 2017;130(4):e210–e216.`,
    `Silverman SG, Pedrosa I, Ellis JH, et al. Bosniak classification of cystic renal masses, version 2019: an update proposal and needs assessment. Radiology. 2019;292(2):475–488.`,
    `Stiell IG, Wells GA, Vandemheen K, et al. The Canadian CT Head Rule for patients with minor head injury. Lancet. 2001;357(9266):1391–1396.`,
    `Hoffman JR, Mower WR, Wolfson AB, Todd KH, Zucker MI. Validity of a set of clinical criteria to rule out injury to the cervical spine in patients with blunt trauma. N Engl J Med. 2000;343(2):94–99.`,
    `ICRP. The 2007 Recommendations of the International Commission on Radiological Protection. ICRP Publication 103. Ann ICRP. 2007;37(2–4).`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 38-year-old man presents with sudden severe epigastric pain that began 4 hours ago. He has generalised guarding. He has been lying on a trolley and is brought straight to the X-ray room, where an erect chest radiograph is taken immediately and shows no free gas. What is the most important reason this film may be falsely reassuring?`,
      options: [
        `The film should have been a supine chest radiograph`,
        `Free gas under the diaphragm takes 24 hours to appear after perforation`,
        `The patient was not kept upright for about ten minutes before the exposure`,
        `Perforated peptic ulcers do not produce free gas`,
        `An AP film cannot show free gas`,
      ],
      correctAnswer: 2,
      explanation: `Free gas rises slowly to the highest point; the patient should sit upright for about ten minutes before an erect film so that small volumes collect under the diaphragm. A supine film is less sensitive, not more. Free gas does not take 24 hours to appear, and while some ulcers seal and show no gas, most produce it. An AP projection can show free gas if the patient is erect. If suspicion remains after a properly performed film, CT is the more sensitive test.`,
    },
    {
      id: 'q2',
      question: `A 65-year-old man with long-standing constipation presents with absolute constipation and massive abdominal distension. His abdominal radiograph shows a hugely dilated inverted U-shaped loop arising from the pelvis, with its apex under the right hemidiaphragm. He has no peritonism and normal lactate. What is the most likely diagnosis?`,
      options: [
        `Sigmoid volvulus`,
        `Caecal volvulus`,
        `Pseudo-obstruction`,
        `Toxic megacolon`,
        `Small bowel obstruction from adhesions`,
      ],
      correctAnswer: 0,
      explanation: `The coffee bean sign, a massively dilated inverted U loop arising from the pelvis with its apex towards the right upper quadrant, is classical for sigmoid volvulus, a common cause of large bowel obstruction in Nigeria. Caecal volvulus produces a dilated caecum displaced towards the left upper quadrant with small bowel dilatation. Pseudo-obstruction causes diffuse colonic dilatation without a twisted loop. Toxic megacolon occurs in colitis with systemic toxicity. Adhesive small bowel obstruction gives central loops with valvulae conniventes.`,
    },
    {
      id: 'q3',
      question: `A 24-year-old man is brought in after a motorcycle crash. His pulse is 136/min and blood pressure 74/40 mmHg despite 2 litres of crystalloid and 2 units of blood. The chest and pelvic radiographs are normal. FAST shows free fluid in the hepatorenal space. What is the most appropriate next step?`,
      options: [
        `Urgent contrast-enhanced CT of the abdomen and pelvis`,
        `Repeat FAST in 30 minutes`,
        `Diagnostic peritoneal lavage to confirm the FAST`,
        `Immediate laparotomy`,
        `Angioembolisation of the liver`,
      ],
      correctAnswer: 3,
      explanation: `A haemodynamically unstable patient who does not respond to resuscitation, with a positive FAST and no other bleeding source, needs immediate laparotomy (damage control surgery). Sending him to CT risks arrest away from resuscitation and theatre. Repeat FAST and diagnostic peritoneal lavage add nothing when the scan is already positive and only delay haemorrhage control. Angioembolisation is an option for selected stable or responding patients with an identified arterial blush, usually after CT, not for a patient in refractory shock.`,
    },
    {
      id: 'q4',
      question: `A 45-year-old woman with type 2 diabetes on metformin needs an urgent contrast-enhanced CT for suspected intra-abdominal sepsis after surgery. Her eGFR is 72 mL/min/1.73 m² and stable. What should be done about her metformin?`,
      options: [
        `Stop metformin 48 hours before the scan`,
        `Continue metformin; no change is needed`,
        `Cancel the scan and use ultrasound instead`,
        `Stop metformin for 48 hours after the scan and recheck creatinine before restarting`,
        `Give intravenous sodium bicarbonate before the scan`,
      ],
      correctAnswer: 1,
      explanation: `Metformin is not nephrotoxic; the concern is accumulation if contrast causes acute kidney injury. Major guidelines advise withholding metformin for 48 hours after contrast only in patients with an eGFR below 30 or acute kidney injury. With a stable eGFR of 72 she can continue it. Stopping it before the scan is unnecessary, and cancelling a needed scan because of metformin is wrong. Routine bicarbonate prophylaxis has not been shown to be superior to isotonic saline and is not indicated here.`,
    },
    {
      id: 'q5',
      question: `A 2-year-old boy has a 12-hour history of intermittent screaming episodes with drawing up of his legs, vomiting and one redcurrant jelly stool. He is pale but haemodynamically stable with no peritonism. What is the most appropriate first imaging investigation?`,
      options: [
        `CT of the abdomen with intravenous contrast`,
        `Plain abdominal radiograph only`,
        `Barium enema`,
        `MRI of the abdomen`,
        `Abdominal ultrasound`,
      ],
      correctAnswer: 4,
      explanation: `The history is classical for intussusception, and ultrasound is the investigation of choice: it shows a target or doughnut mass with very high sensitivity, involves no radiation, and can assess features that predict reduction failure. CT exposes a child to radiation unnecessarily. A plain film is insensitive and may be normal. Diagnostic barium enema has been replaced; therapeutic reduction now uses air or water-soluble contrast or saline. MRI is slow, often needs sedation and is not appropriate in an acute child.`,
    },
    {
      id: 'q6',
      question: `A 70-year-old woman with atrial fibrillation presents with severe central abdominal pain for 6 hours. Her abdomen is soft and only mildly tender. Her lactate is 1.8 mmol/L. Which investigation is most appropriate?`,
      options: [
        `Abdominal ultrasound`,
        `CT angiography of the abdomen in arterial and portal venous phases`,
        `Erect chest radiograph and observation`,
        `Non-contrast CT of the kidneys, ureters and bladder`,
        `MRI of the abdomen`,
      ],
      correctAnswer: 1,
      explanation: `Pain out of proportion to the signs in a patient with atrial fibrillation suggests acute mesenteric ischaemia, and CT angiography in arterial and portal venous phases is the test of choice. A normal lactate does not exclude early ischaemia. Ultrasound is limited by bowel gas and cannot reliably assess the mesenteric vessels in this setting. An erect film and observation would delay a time-critical diagnosis. Non-contrast CT cannot show vessel occlusion, and MRI is too slow and less available for this emergency.`,
    },
    {
      id: 'q7',
      question: `A 55-year-old man is 6 days after an anterior resection and develops fever, tachycardia and lower abdominal pain. The team wants to assess the anastomosis with a contrast enema. Which contrast agent is most appropriate?`,
      options: [
        `Barium sulphate suspension`,
        `Air only`,
        `Gadolinium`,
        `Water-soluble iodinated contrast`,
        `Technetium pertechnetate`,
      ],
      correctAnswer: 3,
      explanation: `When a leak is suspected, water-soluble iodinated contrast is used because it is absorbed if it escapes into the peritoneum. Barium causes severe barium peritonitis if it leaks and must be avoided. Air alone gives poor definition of a leak. Gadolinium is an MRI agent and is not used for fluoroscopic enemas. Technetium pertechnetate is a nuclear medicine tracer used in Meckel scans. In many centres CT with rectal contrast is now preferred because it also shows collections.`,
    },
    {
      id: 'q8',
      question: `A 34-year-old woman has right upper quadrant pain, fever of 38.4 °C and a raised white cell count. Ultrasound shows multiple gallstones, a gallbladder wall of 6 mm, pericholecystic fluid and maximal tenderness under the probe over the gallbladder. The common bile duct measures 4 mm. What is the most likely diagnosis?`,
      options: [
        `Acute calculous cholecystitis`,
        `Biliary colic without inflammation`,
        `Choledocholithiasis with cholangitis`,
        `Acute pancreatitis`,
        `Adenomyomatosis of the gallbladder`,
      ],
      correctAnswer: 0,
      explanation: `Gallstones with wall thickening, pericholecystic fluid and a sonographic Murphy sign, in a febrile patient with leucocytosis, meet the Tokyo Guidelines criteria for acute calculous cholecystitis. Biliary colic lacks inflammatory features. A normal 4 mm duct and no mention of jaundice make cholangitis unlikely. Pancreatitis would be suggested by epigastric pain and raised lipase, and the pancreas would be the focus. Adenomyomatosis causes wall thickening with comet-tail artefacts, but no fever or pericholecystic fluid.`,
    },
    {
      id: 'q9',
      question: `A 26-year-old woman who is 20 weeks pregnant presents with 24 hours of right-sided abdominal pain, fever and tenderness. Graded compression ultrasound does not visualise the appendix and shows no other cause. She remains tender. What is the most appropriate next imaging step?`,
      options: [
        `Discharge with analgesia, because the ultrasound was normal`,
        `MRI of the abdomen and pelvis with intravenous gadolinium`,
        `Plain abdominal radiograph`,
        `Repeat ultrasound in one week`,
        `MRI of the abdomen and pelvis without gadolinium`,
      ],
      correctAnswer: 4,
      explanation: `An unvisualised appendix excludes nothing, and appendicitis in pregnancy carries a high risk of fetal loss if perforation occurs. MRI without gadolinium is the recommended next step because it uses no ionising radiation and visualises the appendix well. Discharge is unsafe. Gadolinium is not needed to see the appendix and is generally avoided in pregnancy because it crosses the placenta. A plain film is insensitive. Waiting a week risks perforation. If MRI is unavailable, CT should not be withheld when it is needed.`,
    },
    {
      id: 'q10',
      question: `A CT scan of the abdomen in a man with blunt abdominal trauma shows a collection beside the spleen. The radiologist measures the densest part as about 60 HU. Which interpretation best fits this density?`,
      options: [
        `Fat`,
        `Simple fluid such as ascites`,
        `Clotted blood`,
        `Gas`,
        `Cortical bone`,
      ],
      correctAnswer: 2,
      explanation: `Clotted blood typically measures about 45–70 HU (unclotted blood about 30–45 HU), and the densest clot (the sentinel clot) usually lies next to the injured organ, here the spleen. Fat measures negative values around −100 to −50. Simple fluid such as ascites, bile or urine is about 0–20 HU. Gas is about −1000. Cortical bone is several hundred to over 1000 HU. Recognising haemoperitoneum by density helps localise the bleeding source even when the injury itself is subtle.`,
    },
    {
      id: 'q11',
      question: `A 60-year-old man with previous laparotomy has adhesive small bowel obstruction. He is stable, afebrile, with a soft abdomen and normal lactate, and CT shows a single transition point without signs of strangulation. After nasogastric decompression, 100 mL of oral water-soluble contrast is given. What finding on the follow-up abdominal radiograph best predicts successful non-operative management?`,
      options: [
        `Contrast in the colon within the protocol time`,
        `Contrast remaining in the stomach`,
        `Contrast in dilated proximal small bowel only`,
        `Air-fluid levels in the small bowel`,
        `Contrast in the peritoneal cavity`,
      ],
      correctAnswer: 0,
      explanation: `In the water-soluble contrast challenge, contrast reaching the colon within the protocol time strongly predicts resolution without surgery, and the hyperosmolar agent may also help resolve the obstruction. Contrast remaining in the stomach or confined to dilated small bowel suggests failure and the likely need for operation. Air-fluid levels are expected in obstruction and do not predict outcome. Contrast in the peritoneum indicates perforation, which requires urgent laparotomy. The challenge is only for patients without signs of strangulation.`,
    },
    {
      id: 'q12',
      question: `During a contrast-enhanced CT, a 48-year-old woman develops wheeze, facial swelling and a blood pressure of 70/40 mmHg. The injection is stopped and help is called. What is the most important immediate drug treatment?`,
      options: [
        `Intravenous chlorphenamine 10 mg`,
        `Intravenous hydrocortisone 200 mg`,
        `Nebulised salbutamol 5 mg`,
        `Intravenous adrenaline 1 mg as a bolus`,
        `Intramuscular adrenaline 0.5 mg (0.5 mL of 1 mg/mL)`,
      ],
      correctAnswer: 4,
      explanation: `Hypotension, bronchospasm and facial oedema after contrast indicate anaphylaxis. The first drug is intramuscular adrenaline 0.5 mg (1 mg/mL, 1 in 1000) in the anterolateral thigh, repeated after about 5 minutes if needed, with oxygen and intravenous fluid. Antihistamines and hydrocortisone are second-line and must not delay adrenaline. Salbutamol may help bronchospasm but does not treat shock. A 1 mg intravenous bolus is the cardiac arrest dose and can cause dangerous arrhythmias in a patient with a pulse.`,
    },
    {
      id: 'q13',
      question: `A 40-year-old man is booked for MRI of the pelvis to stage a rectal cancer. On safety screening he reports that he worked as a welder and had an injury to his right eye from a metal fragment several years ago. What is the most appropriate action?`,
      options: [
        `Proceed with MRI, because the injury was years ago`,
        `Obtain orbital radiographs to exclude a retained metallic foreign body before MRI`,
        `Perform MRI at 3 tesla to shorten the scan time`,
        `Proceed with MRI but cover the eye with a patch`,
        `Replace MRI with a barium enema`,
      ],
      correctAnswer: 1,
      explanation: `A ferromagnetic fragment in the orbit can move in the magnetic field and cause blindness. Patients with metalworking exposure and an eye injury should have orbital radiographs (or CT) before MRI. The time since injury does not remove the risk. A higher field strength increases rather than reduces the hazard, and an eye patch offers no protection. A barium enema cannot stage rectal cancer locally; MRI is the standard test for the mesorectal fascia and should proceed once the orbit is cleared.`,
    },
    {
      id: 'q14',
      question: `A 4-week-old first-born boy has a 5-day history of projectile non-bilious vomiting after feeds. He is hungry after vomiting. A firm olive-shaped mass is felt intermittently in the epigastrium. Which ultrasound finding would confirm the most likely diagnosis?`,
      options: [
        `A target lesion in the right upper quadrant`,
        `Reversal of the superior mesenteric artery and vein relationship`,
        `Pyloric muscle wall thickness of 4 mm with a long, non-opening canal`,
        `A double bubble with no distal gas`,
        `A dilated common bile duct`,
      ],
      correctAnswer: 2,
      explanation: `Projectile non-bilious vomiting in a hungry infant with a palpable olive suggests hypertrophic pyloric stenosis. Ultrasound confirms it with a thickened pyloric muscle (commonly 3 mm or more) and an elongated canal that does not open. A target lesion suggests intussusception. Reversal of the mesenteric vessel relationship suggests malrotation, which usually causes bilious vomiting. A double bubble is a plain film sign of duodenal atresia in a neonate. A dilated bile duct suggests a choledochal cyst.`,
    },
    {
      id: 'q15',
      question: `A 68-year-old man presents with left loin pain radiating to the groin and microscopic haematuria. He has hypertension and smokes. His blood pressure is 102/64 mmHg and pulse 104/min. Which statement about his imaging is most correct?`,
      options: [
        `A plain KUB film is sufficient to confirm ureteric colic`,
        `Ultrasound of the bladder alone will answer the question`,
        `MRI urography is the investigation of choice`,
        `Imaging must exclude a leaking abdominal aortic aneurysm`,
        `Imaging is unnecessary because haematuria confirms renal colic`,
      ],
      correctAnswer: 3,
      explanation: `In an older hypertensive smoker with loin pain and borderline shock, a leaking abdominal aortic aneurysm must be excluded; it is the classic dangerous mimic of renal colic, and haematuria does not rule it out. Bedside ultrasound of the aorta and CT (with contrast if stable) are appropriate. A plain KUB film is insensitive and does not assess the aorta. Bladder ultrasound alone is inadequate. MRI is slow and not the test of choice in an acute, possibly unstable patient.`,
    },
    {
      id: 'q16',
      question: `A CT scan in a woman with small bowel obstruction shows a C-shaped fluid-filled loop with two adjacent transition points, a whirl of mesenteric vessels, mesenteric oedema and poor enhancement of the loop wall. What is the most appropriate management?`,
      options: [
        `Nasogastric decompression and a water-soluble contrast challenge`,
        `Repeat CT in 24 hours`,
        `Colonoscopic decompression`,
        `Urgent laparotomy`,
        `Conservative management for 72 hours`,
      ],
      correctAnswer: 3,
      explanation: `The findings describe a closed loop obstruction with signs of strangulation, of which reduced wall enhancement is the most specific. This needs urgent operation to prevent or treat ischaemic bowel. A water-soluble contrast challenge and conservative management are appropriate only when there are no signs of strangulation. Repeat CT would delay treatment while the bowel dies. Colonoscopic decompression is used for sigmoid volvulus and pseudo-obstruction, not small bowel closed loop obstruction.`,
    },
    {
      id: 'q17',
      question: `A 50-year-old woman has acute pancreatitis diagnosed on typical pain and a lipase over three times normal on admission. She is stable and improving after 24 hours of fluids. The house officer requests a contrast-enhanced CT for the same day. What is the most appropriate response?`,
      options: [
        `CT is not needed now; reserve it for diagnostic doubt or failure to improve after about 72–96 hours`,
        `CT should be performed now to grade necrosis accurately`,
        `MRI should be done instead to diagnose the pancreatitis`,
        `An abdominal radiograph should be done to confirm the diagnosis`,
        `Endoscopic ultrasound should be arranged urgently`,
      ],
      correctAnswer: 0,
      explanation: `When the diagnosis is clear and the patient is improving, early CT adds cost and radiation without changing management, and it underestimates necrosis, which takes about 72–96 hours to declare. CT is reserved for diagnostic doubt or failure to improve. MRI is not needed to diagnose pancreatitis already confirmed clinically and biochemically. A plain film does not confirm pancreatitis. Ultrasound of the gallbladder is needed to look for gallstones, but urgent endoscopic ultrasound is not indicated here.`,
    },
    {
      id: 'q18',
      question: `A house officer reviews a chest radiograph after nasogastric tube insertion in a drowsy postoperative patient. The tube descends in the midline to the level of the carina and then follows the right main bronchus, with its tip in the right lower zone. What is the correct action?`,
      options: [
        `Start feeding at a low rate and monitor`,
        `Advance the tube by 10 cm and repeat the film`,
        `Remove the tube immediately and do not use it`,
        `Flush the tube with water to confirm patency`,
        `Leave it in place and recheck the pH of the aspirate`,
      ],
      correctAnswer: 2,
      explanation: `A tube that follows a main bronchus is in the airway, and feeding or flushing it can cause aspiration pneumonitis and death. It must be removed immediately and not used; a new tube can be passed and its position confirmed. Advancing it would push it deeper into the lung. Flushing with water introduces fluid into the bronchial tree. Rechecking the pH is pointless once the radiograph shows the tube in the airway; the film overrides any aspirate result.`,
    },
    {
      id: 'q19',
      question: `During eFAST in a stabbed patient, the left anterior chest shows no lung sliding, and M-mode shows parallel horizontal lines throughout. At one point laterally, normal sliding lung is seen alternating with the non-sliding pattern. What is the most likely diagnosis?`,
      options: [
        `Haemothorax`,
        `Pericardial tamponade`,
        `Normal lung`,
        `Pulmonary contusion`,
        `Pneumothorax`,
      ],
      correctAnswer: 4,
      explanation: `Absent lung sliding with the barcode (stratosphere) sign on M-mode indicates pneumothorax, and the lung point, where sliding and non-sliding patterns meet, is highly specific for it. Haemothorax appears as anechoic fluid above the diaphragm in the costophrenic recess. Tamponade is seen on the subxiphoid cardiac view. Normal lung shows sliding and a seashore pattern. Contusion produces B-lines and consolidation rather than absent sliding. Tension pneumothorax remains a clinical diagnosis needing immediate decompression.`,
    },
    {
      id: 'q20',
      question: `A 62-year-old man with left iliac fossa pain and fever has a CT showing sigmoid diverticulitis with a 6 cm pelvic abscess. There is no free gas or generalised free fluid. He is stable. What modified Hinchey stage is this, and what is the usual management?`,
      options: [
        `Stage Ia; oral antibiotics as an outpatient`,
        `Stage II; intravenous antibiotics and percutaneous drainage`,
        `Stage III; emergency laparotomy and Hartmann procedure`,
        `Stage IV; emergency laparotomy`,
        `Stage 0; no treatment needed`,
      ],
      correctAnswer: 1,
      explanation: `A pelvic abscess remote from the colon is modified Hinchey stage II. Abscesses larger than about 3–4 cm are usually drained percutaneously under CT or ultrasound guidance along with intravenous antibiotics, and many patients avoid emergency surgery. Stage Ia is confined pericolic inflammation without abscess. Stages III and IV are generalised purulent and faecal peritonitis, which need operation, but this patient has no generalised free fluid or gas. Stage 0 is mild clinical diverticulitis.`,
    },
    {
      id: 'q21',
      question: `A 45-year-old woman with jaundice, pale stools and dark urine has an ultrasound showing a dilated common bile duct of 11 mm with intrahepatic duct dilatation. The distal duct is obscured by bowel gas. She has a small stone in the gallbladder. Which is the most appropriate next imaging test?`,
      options: [
        `Plain abdominal radiograph`,
        `HIDA scan`,
        `Barium meal`,
        `Diagnostic ERCP`,
        `MRCP`,
      ],
      correctAnswer: 4,
      explanation: `Ultrasound has confirmed extrahepatic obstruction but missed the cause because the distal duct is obscured, a common limitation. MRCP non-invasively shows the ducts and can identify stones, strictures and masses, planning treatment. Diagnostic ERCP carries risks such as pancreatitis and should be reserved for therapy. A plain film rarely shows gallstones. A HIDA scan assesses gallbladder function and bile flow but gives poor anatomical detail. A barium meal does not image the bile duct.`,
    },
    {
      id: 'q22',
      question: `A 30-year-old man has a CT of the abdomen for suspected perforation. The soft tissue window images show some free fluid around the duodenum but no obvious gas. What is the most useful next step in reviewing the images?`,
      options: [
        `Request a repeat scan with oral contrast`,
        `Review the images on a bone window`,
        `Review the images on a lung window`,
        `Request MRI of the abdomen`,
        `Accept that there is no perforation`,
      ],
      correctAnswer: 2,
      explanation: `Small bubbles of free gas may be invisible on soft tissue windows and are best seen on a wide lung window, which displays gas clearly against fat. Fluid around the duodenum raises suspicion of a contained perforation, so this review should be done before any further test. Repeat scanning adds radiation and delay. A bone window is designed for fractures, not gas. MRI is slow and poor for gas. Accepting no perforation on soft tissue windows alone risks missing a duodenal perforation.`,
    },
    {
      id: 'q23',
      question: `A 25-year-old woman is involved in a road traffic crash. She is 28 weeks pregnant and haemodynamically stable after resuscitation, with abdominal tenderness and a seat-belt mark. The FAST is equivocal. The resident is reluctant to request CT because of the pregnancy. What is the most appropriate advice?`,
      options: [
        `Proceed with contrast-enhanced CT if needed to define injuries, involving the obstetric team`,
        `Avoid all imaging and observe until delivery`,
        `Perform plain abdominal radiographs instead of CT`,
        `Use MRI with gadolinium as the first trauma investigation`,
        `Perform diagnostic peritoneal lavage before any imaging`,
      ],
      correctAnswer: 0,
      explanation: `In major trauma the mother's life comes first, and the best way to protect the fetus is to resuscitate and diagnose the mother's injuries. A justified CT should not be withheld; fetal doses from a single CT are usually below the 50 mGy level not associated with anomalies, and the obstetric team should be involved early. Avoiding imaging risks missed injuries. Plain films cannot define solid organ injury. MRI is impractical in acute trauma and gadolinium is avoided in pregnancy. Lavage is less informative than CT.`,
    },
    {
      id: 'q24',
      question: `A 14-year-old boy presents 3 hours after the sudden onset of severe left testicular pain and vomiting. The testis is high-riding and lies horizontally, and the cremasteric reflex is absent. Ultrasound is available but will take 2 hours to arrange. What is the most appropriate action?`,
      options: [
        `Wait for ultrasound to confirm absent blood flow`,
        `Treat with antibiotics for epididymo-orchitis and review in 24 hours`,
        `Request a CT of the pelvis`,
        `Proceed to urgent scrotal exploration without waiting for imaging`,
        `Perform a nuclear medicine testicular scan`,
      ],
      correctAnswer: 3,
      explanation: `The clinical picture is classical for testicular torsion, and salvage falls steeply after about 6 hours. When the diagnosis is clinically clear, the scrotum should be explored urgently without waiting for imaging, with fixation of both testes. Waiting 2 hours for ultrasound wastes salvage time, and a scan showing some flow does not exclude intermittent torsion. Antibiotics for epididymo-orchitis would miss a torsion. CT adds radiation and delay. Nuclear scanning is slow and rarely available as an emergency.`,
    },
    {
      id: 'q25',
      question: `A 58-year-old man has an incidental renal lesion on CT. It has a thin wall, a few hairline septa, no measurable enhancement and water density. According to the Bosniak classification, what is the most appropriate management?`,
      options: [
        `Partial nephrectomy`,
        `No further imaging follow-up`,
        `Percutaneous biopsy`,
        `Radical nephrectomy`,
        `Annual MRI surveillance for life`,
      ],
      correctAnswer: 1,
      explanation: `A cyst with a thin wall, a few thin septa and no measurable enhancement is a Bosniak II lesion, which is benign and needs no follow-up. Partial or radical nephrectomy is reserved for Bosniak III and IV lesions with enhancing thickened walls, septa or nodules. Biopsy is rarely needed for a lesion with benign features. Lifelong surveillance is not required; IIF lesions, with more septa or minimal thickening, are the ones followed with imaging.`,
    },
  ],
};

export default article;
