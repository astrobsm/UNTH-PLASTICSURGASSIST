import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Gastrointestinal Bleeding: Diagnosis and Management',

  overview: `Acute gastrointestinal (GI) bleeding is one of the commonest emergencies that a surgeon on call will be asked to see, and one of the few in which a well-organised team can change the outcome within the first hour. The patient who vomits a basin of blood at night, the elderly woman who collapses on the toilet after passing maroon stool, and the young man with known portal hypertension who arrives pale and confused all need the same disciplined sequence: recognise shock, resuscitate, stratify risk, find the source, stop the bleeding, and then prevent it from happening again.

The emphasis of modern practice has shifted. Thirty years ago most patients with a bleeding duodenal ulcer who continued to bleed went to theatre for a gastrectomy or a vagotomy. Today the great majority are treated by flexible endoscopy, potent acid suppression and, when endoscopy fails, transcatheter arterial embolisation. Variceal bleeding is now treated with vasoactive drugs, antibiotics and band ligation, with transjugular intrahepatic portosystemic shunt (TIPS) reserved for selected patients. Lower GI bleeding is increasingly localised by CT angiography rather than by blind laparotomy. The surgeon has not been displaced, however. The surgeon remains the final safety net when other methods fail or are not available, and in many Nigerian hospitals, where endoscopy and interventional radiology are concentrated in a few tertiary centres and are often unavailable at night, operative haemostasis is still a skill that must be taught and practised.

Three ideas run through this lecture. First, resuscitation always comes before investigation: no endoscopy, CT scan or operation is safe in a patient who has not been resuscitated. Second, the source of bleeding is defined in relation to the ligament of Treitz, and the colour of the blood and the haemodynamic state of the patient are clues to that source but never proof of it. Third, the decisions in GI bleeding are risk-based: validated scores tell us who can go home, who needs urgent endoscopy and who is likely to die, and they should be used at the bedside, not merely learned for examinations.

This lecture covers definitions and terminology; epidemiology, including what is known from Nigeria and West Africa; the applied anatomy of the blood supply to the gut and the physiology of haemorrhage; the causes of upper, lower and small bowel bleeding; clinical assessment; risk stratification with the Glasgow-Blatchford, Rockall, Forrest, Child-Pugh and Oakland systems; resuscitation and transfusion; the endoscopic and pharmacological management of non-variceal and variceal upper GI bleeding; the investigation and management of lower GI and small bowel bleeding; the indications and techniques of surgery; complications and prognosis; and practice in children, the elderly, pregnancy and resource-limited settings. Peptic ulcer disease, portal hypertension and colorectal cancer are covered in more depth in companion articles in this library and are discussed here only as causes of bleeding.`,

  learningObjectives: [
    'Define upper, lower and small bowel GI bleeding in relation to the ligament of Treitz and the ampulla of Vater, and use the terms haematemesis, coffee-ground vomitus, melaena, haematochezia and occult bleeding correctly',
    'List the common causes of upper and lower GI bleeding in adults and children, and explain how the pattern of causes in Nigeria differs from that in high-income countries',
    'Assess a patient with GI bleeding clinically, estimate the volume of blood lost, and recognise compensated and decompensated haemorrhagic shock',
    'Calculate and interpret the Glasgow-Blatchford score, the Rockall score, the Forrest classification, the Child-Pugh score and the Oakland score, and use them to guide admission, timing of endoscopy and discharge',
    'Plan resuscitation, including restrictive transfusion thresholds, correction of coagulopathy and management of anticoagulant and antiplatelet drugs',
    'Describe the endoscopic, pharmacological, radiological and surgical management of bleeding peptic ulcer, including the management of rebleeding',
    'Outline the management of acute variceal haemorrhage according to the Baveno VII consensus, including vasoactive drugs, antibiotic prophylaxis, band ligation, balloon tamponade and pre-emptive TIPS',
    'Plan the investigation of lower GI and small bowel bleeding, choosing between colonoscopy, CT angiography, catheter angiography, scintigraphy, capsule endoscopy and enteroscopy',
    'State the indications for surgery in GI bleeding and describe the principles of the main operations, including under-running of a bleeding duodenal ulcer and subtotal colectomy for unlocalised colonic bleeding',
    'Adapt the management of GI bleeding to children, the elderly, pregnant women and hospitals with limited endoscopy, radiology and blood bank services',
  ],

  sections: [
    {
      title: 'Definitions and Terminology',
      content: `Precise terminology matters because it directs the first investigation. The gut is divided for the purposes of bleeding into three territories.

| Term | Anatomical definition | Usual first investigation |
|---|---|---|
| Upper GI bleeding (UGIB) | Source proximal to the ligament of Treitz (oesophagus, stomach, duodenum) | Oesophagogastroduodenoscopy (OGD) |
| Small bowel (mid-gut) bleeding | Source between the ampulla of Vater and the ileocaecal valve | Capsule endoscopy or CT enterography |
| Lower GI bleeding (LGIB) | Source in the colon, rectum or anus (classically distal to the ligament of Treitz) | Colonoscopy or CT angiography |

The classical definition of lower GI bleeding is any bleeding distal to the ligament of Treitz. Since capsule endoscopy and device-assisted enteroscopy have allowed the small bowel to be examined directly, the American College of Gastroenterology (ACG) has recommended that bleeding from between the ampulla and the ileocaecal valve be called **small bowel bleeding**, and that the older term obscure GI bleeding be kept for bleeding whose source remains unknown after OGD, colonoscopy and small bowel evaluation.`,
      subsections: [
        {
          title: 'Describing the bleeding',
          content: `- **Haematemesis** is vomiting of fresh red blood or clots. It almost always indicates a source proximal to the ligament of Treitz and suggests brisk bleeding.
- **Coffee-ground vomitus** is vomiting of blood that has been altered by gastric acid into dark brown granules. It suggests slower or stopped bleeding. Coffee-ground material should be seen by a clinician, because nurses and relatives often describe bile or food residue in the same words.
- **Melaena** is the passage of black, tarry, sticky, foul-smelling stool. It results from bacterial and acid degradation of haemoglobin and usually needs at least 50–100 mL of blood in the upper gut. It generally indicates an upper GI source, but can arise from the small bowel or right colon when transit is slow.
- **Haematochezia** is the passage of fresh red or maroon blood per rectum. It usually means a colonic or anorectal source, but in series of severe haematochezia up to about 10–15% of patients have an upper GI source bleeding so briskly that the blood is not altered.
- **Occult GI bleeding** is bleeding not visible to the patient, detected by a positive faecal occult blood test or iron deficiency anaemia.
- **Overt GI bleeding** is visible bleeding of any of the types above.`,
        },
        {
          title: 'Things that mimic GI bleeding',
          content: `Black stool is not always melaena. Oral iron, bismuth compounds, charcoal, liquorice and some local herbal preparations produce dark stool that is usually greenish-black, formed and not sticky, and tests negative for occult blood. Swallowed blood from epistaxis, dental extraction or haemoptysis can produce haematemesis and melaena without any gut lesion, so always examine the nose and mouth and ask about cough. In neonates, swallowed maternal blood during delivery or breastfeeding from cracked nipples is a classic mimic and can be distinguished from fetal blood by the Apt (alkali denaturation) test. Red discolouration of vomit or stool by beetroot, red drinks or zobo (hibiscus drink, widely consumed in Nigeria) is a common cause of a false alarm.`,
        },
      ],
    },
    {
      title: 'Epidemiology',
      content: `Acute upper GI bleeding is the more common form in most series worldwide. Reported annual incidences in high-income countries range roughly from 50 to 150 per 100,000 adults for UGIB and around 20–35 per 100,000 for LGIB in older series, rising steeply with age. More recent population studies suggest that UGIB is becoming less common while LGIB, driven by an ageing population on antithrombotic drugs, is becoming relatively more common. In-hospital mortality from UGIB in large national audits in the United Kingdom has been around 10%, and most deaths occur in elderly patients with serious comorbidity rather than from exsanguination itself. Patients who start bleeding while already in hospital for another illness have a mortality several times higher than those admitted because of the bleed.

Peptic ulcer disease remains the commonest single cause of UGIB worldwide, although its share has fallen with the decline of Helicobacter pylori infection in high-income countries and the widespread use of proton pump inhibitors (PPIs). Non-steroidal anti-inflammatory drugs (NSAIDs), low-dose aspirin and anticoagulants are now major contributors. Variceal bleeding accounts for a smaller proportion of all UGIB in Western series but carries the highest mortality. For LGIB, diverticular disease is the commonest cause in Western adults, followed by haemorrhoids, ischaemic colitis, angiodysplasia, post-polypectomy bleeding and colorectal neoplasia.`,
      subsections: [
        {
          title: 'Nigeria and West Africa',
          content: `Published endoscopy series from Nigerian teaching hospitals consistently identify peptic ulcer disease (duodenal more often than gastric), oesophageal varices and erosive gastroduodenal disease as the leading causes of UGIB, with gastric cancer an important cause in older patients. The precise proportions vary between centres and over time, so they are not quoted here. Several local features deserve emphasis:

- **Helicobacter pylori** infection is acquired in childhood and has a high prevalence in Nigerian adults, so peptic ulcer disease remains common.
- **NSAID use** is widespread and often unsupervised, including over-the-counter diclofenac, piroxicam and ibuprofen and combination analgesics bought from patent medicine stores.
- **Portal hypertension** in our patients is driven mainly by chronic hepatitis B (and, less often, hepatitis C) cirrhosis and alcohol. Hepatosplenic schistosomiasis causes non-cirrhotic periportal fibrosis in endemic areas of Nigeria and elsewhere in Africa; these patients bleed from varices but usually have well-preserved liver function.
- **Lower GI bleeding** in Nigerian practice is dominated by haemorrhoids, colorectal cancer (which often presents in patients younger than those seen in Western series), inflammatory and infective colitis, and anal fissure. Diverticular disease has traditionally been considered uncommon in Africa, but it is increasingly reported in colonoscopy series as urbanisation and dietary change progress.
- **Late presentation** after self-medication, use of herbal remedies or attendance at unorthodox healers is common, so patients often arrive with established anaemia.
- **Access** to emergency endoscopy, interventional radiology and blood products is uneven, which influences what is realistic and is discussed in a later section.`,
        },
      ],
    },
    {
      title: 'Applied Anatomy and Pathophysiology',
      content: `The surgeon who has to stop bleeding must know which artery is responsible. Most serious arterial upper GI bleeding comes from a handful of named vessels eroded by an ulcer, and most variceal bleeding comes from a predictable site at the gastro-oesophageal junction.`,
      subsections: [
        {
          title: 'Arterial supply relevant to bleeding',
          content: `- **Coeliac trunk** (foregut): the left gastric artery supplies the lesser curve and gives oesophageal branches; the common hepatic artery gives the gastroduodenal artery (GDA), which runs behind the first part of the duodenum; the splenic artery runs along the upper border of the pancreas and gives the short gastric and left gastroepiploic arteries.
- **Gastroduodenal artery**: a posterior duodenal bulb ulcer erodes into the GDA and produces the most dangerous peptic ulcer bleed. At operation the GDA must be controlled above and below the ulcer and its transverse pancreatic branch must also be secured, which is the basis of three-point ligation.
- **Left gastric artery**: a high lesser curve gastric ulcer erodes into the left gastric artery or its branches. A Dieulafoy lesion is most commonly found in this territory, within about 6 cm of the cardia.
- **Superior mesenteric artery** (midgut): supplies the small bowel, appendix, caecum, ascending colon and proximal two-thirds of the transverse colon.
- **Inferior mesenteric artery** (hindgut): supplies the distal transverse, descending and sigmoid colon and upper rectum; the middle and inferior rectal arteries from the internal iliac and internal pudendal arteries supply the lower rectum and anal canal.
- The rich collateral circulation of the stomach explains why the stomach rarely becomes ischaemic after embolisation, whereas the colon, with its marginal artery and watershed areas at the splenic flexure and rectosigmoid, is more vulnerable to ischaemia after embolisation.`,
        },
        {
          title: 'Portal hypertension and varices',
          content: `The portal vein is formed behind the neck of the pancreas by the union of the superior mesenteric and splenic veins. When resistance to portal flow rises, portosystemic collaterals open at sites where portal and systemic veins meet: at the gastro-oesophageal junction (left gastric and short gastric veins to the azygos system, producing oesophageal and gastric varices), at the anorectal junction (superior rectal to middle and inferior rectal veins, producing rectal varices, which are distinct from haemorrhoids), at the umbilicus (caput medusae) and in the retroperitoneum.

The hepatic venous pressure gradient (HVPG) is the wedged minus the free hepatic venous pressure and is normally 1–5 mmHg. Clinically significant portal hypertension is defined as an HVPG of 10 mmHg or more, and varices bleed when the gradient reaches about 12 mmHg. The tension in the variceal wall rises with the pressure inside it and the diameter of the varix and falls with the thickness of its wall, which is why large varices with red wale marks are at greatest risk. Overtransfusion and aggressive crystalloid infusion raise portal pressure and increase the risk of rebleeding, which is the physiological basis for restrictive transfusion in variceal bleeding.`,
        },
        {
          title: 'Physiology of haemorrhage',
          content: `Acute blood loss reduces venous return and cardiac output. Baroreceptor reflexes produce tachycardia and vasoconstriction, so the blood pressure is maintained in young patients until about 30% of the blood volume has been lost. Haemoglobin does not fall immediately after acute haemorrhage because whole blood is lost; it falls over the next 24–72 hours as interstitial fluid moves into the circulation and as intravenous fluid is given. A normal haemoglobin at presentation therefore does not exclude major bleeding.

Blood in the upper gut is digested and its protein absorbed, and with reduced renal perfusion this raises the blood urea out of proportion to the creatinine. A raised urea-to-creatinine ratio supports an upper GI source and the urea is a component of the Glasgow-Blatchford score. Elderly patients, those on beta-blockers or calcium channel blockers and those with pacemakers may not mount a tachycardia, and in them a "normal" pulse can be dangerously reassuring.`,
        },
      ],
    },
    {
      title: 'Causes of Upper GI Bleeding',
      content: `The causes of UGIB are best divided into non-variceal and variceal because the two are managed differently from the moment the patient arrives.

| Cause | Key features | Notes |
|---|---|---|
| Peptic ulcer (duodenal, gastric) | Epigastric pain, NSAID or aspirin use, H. pylori | Commonest cause; posterior DU erodes GDA |
| Erosive gastritis or duodenitis | NSAIDs, alcohol, critical illness | Usually self-limiting; rarely needs intervention |
| Oesophagitis | Reflux symptoms, bedridden or elderly | Usually minor, coffee-ground |
| Oesophageal and gastric varices | Liver disease, splenomegaly, ascites | High mortality; managed on a separate pathway |
| Mallory-Weiss tear | Haematemesis after repeated retching or vomiting | Stops spontaneously in most patients |
| Upper GI malignancy | Weight loss, dysphagia, anaemia | Gastric cancer, oesophageal cancer, lymphoma, GIST |
| Dieulafoy lesion | Massive, recurrent, painless bleeding | Large submucosal artery through a tiny mucosal defect |
| Angiodysplasia and GAVE | Elderly, chronic kidney disease, cirrhosis | Often chronic anaemia rather than acute bleeding |
| Portal hypertensive gastropathy | Cirrhosis | Usually chronic oozing |
| Haemobilia, haemosuccus pancreaticus | After liver trauma or biopsy; pancreatitis pseudoaneurysm | Blood from the ampulla at endoscopy |
| Aortoenteric fistula | Previous aortic graft | Herald bleed; a surgical emergency |
| Cameron lesions | Linear erosions in a large hiatus hernia | Iron deficiency anaemia |`,
      subsections: [
        {
          title: 'Peptic ulcer bleeding',
          content: `Bleeding occurs when an ulcer erodes into a vessel in its base. The two important risk factors are H. pylori infection and NSAID or aspirin use, and they are additive. Other contributors include anticoagulants, selective serotonin reuptake inhibitors given with NSAIDs, corticosteroids given with NSAIDs, smoking, alcohol and physiological stress in critically ill patients. Stress ulceration is most likely with prolonged mechanical ventilation and coagulopathy; the eponymous forms are the Curling ulcer after major burns and the Cushing ulcer after head injury or intracranial surgery.

The ulcers that cause the most dangerous bleeding are posterior duodenal bulb ulcers (GDA), high lesser curve gastric ulcers (left gastric artery) and giant ulcers more than 2 cm across. Large ulcers, active bleeding and a visible vessel predict failure of endoscopic therapy.`,
        },
        {
          title: 'Mallory-Weiss tear and Dieulafoy lesion',
          content: `A Mallory-Weiss tear is a longitudinal mucosal laceration at the gastro-oesophageal junction caused by a sudden rise in intragastric pressure during retching. The classic history is of several episodes of vomiting of gastric contents followed by haematemesis, often after alcohol, and in pregnant women with hyperemesis gravidarum. Most stop spontaneously; actively bleeding tears are treated with clips or adrenaline injection. It must be distinguished from Boerhaave syndrome (full-thickness rupture), which presents with chest pain, surgical emphysema and sepsis rather than with bleeding.

A Dieulafoy lesion is a large-calibre submucosal artery that protrudes through a small mucosal defect without surrounding ulceration. It can cause massive intermittent bleeding and is easily missed when it is not bleeding at the time of endoscopy. Endoscopic clips or band ligation are effective; if the lesion is lost, a tattoo or clip marks it for the surgeon or radiologist.

Two other uncommon sources should be remembered because they are missed so often. **Haemobilia** (bleeding into the biliary tree, usually after liver trauma, percutaneous biopsy or biliary drainage, or from a hepatic artery aneurysm) classically presents with Quincke's triad of upper abdominal pain, jaundice and GI bleeding; CT angiography and embolisation are the usual treatment. **Haemosuccus pancreaticus** is bleeding through the pancreatic duct, usually from a splenic artery pseudoaneurysm after pancreatitis, and is also treated by embolisation where available.`,
        },
      ],
    },
    {
      title: 'Causes of Lower and Small Bowel Bleeding',
      content: `Lower GI bleeding is more often self-limiting than upper GI bleeding, and the cause varies sharply with age.

| Cause | Typical patient | Features |
|---|---|---|
| Haemorrhoids | Any adult | Bright red blood on paper or dripping after defaecation; rarely causes shock |
| Anal fissure | Young adult, infant | Severe pain on defaecation, streak of blood on stool |
| Colorectal cancer | Usually over 50, but younger in Nigeria | Change in bowel habit, anaemia, weight loss, dark blood mixed with stool |
| Diverticular disease | Elderly | Sudden painless large-volume bleed; right-sided diverticula bleed more often relative to their number |
| Angiodysplasia | Elderly, aortic stenosis (Heyde syndrome), CKD | Recurrent painless bleeding, often caecum and right colon |
| Ischaemic colitis | Elderly, vascular disease, after aortic surgery | Crampy left-sided pain then bloody diarrhoea |
| Inflammatory bowel disease | Young adults | Bloody diarrhoea, urgency, extraintestinal features |
| Infective colitis | Any age | Bloody diarrhoea with fever; shigellosis, amoebiasis, Campylobacter, CMV in HIV |
| Post-polypectomy bleeding | After colonoscopy | Immediate or delayed up to about 2 weeks |
| Radiation proctitis | After pelvic radiotherapy (cervical, prostate cancer) | Chronic bleeding, telangiectasia on sigmoidoscopy |
| Rectal varices | Portal hypertension | Can be massive; not the same as haemorrhoids |
| Solitary rectal ulcer | Young adults with straining | Mucus and blood |`,
      subsections: [
        {
          title: 'Small bowel sources',
          content: `The small bowel accounts for a minority of GI bleeding but for most of the bleeding that remains unexplained after OGD and colonoscopy. The common causes differ with age:

- **Under 40 years**: Meckel's diverticulum, small bowel tumours (GIST, lymphoma, neuroendocrine tumour, adenocarcinoma), Crohn's disease, Dieulafoy lesion and polyposis syndromes such as Peutz-Jeghers.
- **Over 40 years**: angiodysplasia (the commonest), NSAID enteropathy and small bowel ulcers, small bowel tumours and, rarely, aortoenteric fistula.
- **Others**: typhoid ulceration of the terminal ileum (which more commonly perforates than bleeds), intestinal tuberculosis, Kaposi sarcoma in HIV infection, hookworm infestation (chronic occult loss producing iron deficiency) and haemobilia or haemosuccus pancreaticus presenting through the ampulla.

Meckel's diverticulum follows the "rule of twos": present in about 2% of people, about 2 feet (60 cm) from the ileocaecal valve, about 2 inches long, and often symptomatic before the age of 2 years. Bleeding comes from an ulcer in the adjacent ileal mucosa caused by acid from ectopic gastric mucosa within the diverticulum, which is why a technetium-99m pertechnetate scan (Meckel's scan) can detect it.`,
        },
      ],
    },
    {
      title: 'Clinical Assessment',
      content: `Assessment and resuscitation proceed together. In the shocked patient the history and examination are brief and focused, and the details are obtained once the circulation is restored.`,
      subsections: [
        {
          title: 'History',
          content: `- **The bleed**: haematemesis, coffee-ground vomitus, melaena or haematochezia; volume, frequency and duration; preceding retching (Mallory-Weiss); syncope or near-syncope (a marker of significant loss).
- **Symptoms of the cause**: dyspepsia or epigastric pain (peptic ulcer), dysphagia and weight loss (malignancy), jaundice, abdominal distension or previous variceal bleeds (portal hypertension), change in bowel habit (colorectal cancer), crampy pain then bloody diarrhoea (ischaemic colitis), painful defaecation (fissure).
- **Drugs**: NSAIDs including over-the-counter and herbal analgesics, aspirin, clopidogrel and other antiplatelet drugs, warfarin, direct oral anticoagulants (DOACs), corticosteroids, SSRIs, iron and bismuth.
- **Comorbidity**: ischaemic heart disease and heart failure (affect transfusion thresholds and the scores), chronic liver disease, chronic kidney disease, malignancy, previous aortic graft (aortoenteric fistula), previous GI surgery.
- **Social history**: alcohol intake, smoking, risk factors for viral hepatitis and HIV, residence in or travel through schistosomiasis-endemic areas.`,
        },
        {
          title: 'Examination',
          content: `- **Circulation**: pulse, blood pressure (including a postural drop if the patient is not shocked), capillary refill, peripheral temperature, conscious level and urine output.
- **Pallor**: conjunctival and palmar pallor suggest established or chronic anaemia.
- **Stigmata of chronic liver disease**: jaundice, spider naevi, palmar erythema, gynaecomastia, leuconychia, flapping tremor, ascites, splenomegaly and caput medusae. Splenomegaly with good liver function in a young adult from an endemic area should suggest schistosomal periportal fibrosis.
- **Abdomen**: epigastric tenderness, an epigastric mass, hepatomegaly, an abdominal aortic aneurysm or a laparotomy scar.
- **Digital rectal examination**: obligatory. It confirms melaena or fresh blood, and may reveal a low rectal cancer.
- **Proctoscopy and rigid or flexible sigmoidoscopy** for fresh rectal bleeding, to identify haemorrhoids, fissure, proctitis or low rectal tumours.
- **Skin and mouth**: telangiectasia of the lips and tongue (hereditary haemorrhagic telangiectasia), pigmented perioral macules (Peutz-Jeghers), purpura (coagulopathy).`,
        },
        {
          title: 'Estimating blood loss',
          content: `The Advanced Trauma Life Support classes of haemorrhage are a useful guide, though elderly patients and those on rate-limiting drugs may not follow them.

| Class | Blood loss (% of volume) | Pulse | Blood pressure | Mental state |
|---|---|---|---|---|
| I | Up to 15% | Normal | Normal | Normal or slightly anxious |
| II | 15–30% | Raised | Normal; pulse pressure narrowed | Anxious |
| III | 30–40% | Clearly raised | Falling | Confused |
| IV | Over 40% | Very high or bradycardic | Low | Drowsy or unconscious |

The shock index (heart rate divided by systolic blood pressure) is a simple bedside measure: a value above 1 indicates significant haemodynamic compromise and, in the British Society of Gastroenterology (BSG) LGIB guideline, is the trigger for CT angiography as the first investigation.`,
        },
        {
          title: 'Initial investigations',
          content: `- **Full blood count**: haemoglobin (a baseline, remembering the lag), platelet count, mean cell volume (a low MCV suggests chronic loss).
- **Urea, creatinine and electrolytes**: a raised urea with a normal creatinine supports an upper GI source.
- **Liver function tests and albumin**.
- **Coagulation profile**: prothrombin time and INR, activated partial thromboplastin time, fibrinogen in massive bleeding.
- **Group and crossmatch**: at least 2–4 units for significant bleeding; more for varices or massive haemorrhage.
- **Blood glucose, lactate and arterial or venous blood gas** in shocked patients.
- **ECG and troponin** in older patients, because myocardial ischaemia is a common consequence and a common cause of death.
- **Hepatitis B surface antigen, hepatitis C antibody and HIV serology** when relevant.

A nasogastric aspirate is no longer recommended as a routine test; a clear aspirate does not exclude a duodenal source and the tube adds discomfort without improving outcome.`,
        },
      ],
    },
    {
      title: 'Risk Stratification Scores',
      content: `Risk scores answer different questions and should be used for the question they were designed to answer.

| Score | When used | Question it answers |
|---|---|---|
| Glasgow-Blatchford (GBS) | Before endoscopy, UGIB | Does this patient need hospital intervention (transfusion, endoscopic therapy, surgery)? Who can be managed as an outpatient? |
| Pre-endoscopy (clinical) Rockall | Before endoscopy, UGIB | Crude estimate of mortality risk |
| Complete Rockall | After endoscopy, UGIB | Risk of death and rebleeding |
| AIMS65 | Before endoscopy, UGIB | In-hospital mortality |
| Forrest classification | At endoscopy, peptic ulcer | Risk of rebleeding; need for endoscopic therapy |
| Child-Pugh and MELD | Variceal bleeding | Severity of liver disease; candidacy for pre-emptive TIPS |
| Oakland score | LGIB | Who can be discharged safely |`,
      subsections: [
        {
          title: 'Glasgow-Blatchford score',
          content: `The GBS uses only clinical and laboratory data, so it can be calculated in the emergency department before endoscopy and in hospitals without endoscopy. Its components, as published by Blatchford and colleagues, are:

| Admission marker | Value | Points |
|---|---|---|
| Blood urea (mmol/L) | 6.5–7.9 | 2 |
| Blood urea (mmol/L) | 8.0–9.9 | 3 |
| Blood urea (mmol/L) | 10.0–24.9 | 4 |
| Blood urea (mmol/L) | 25 or more | 6 |
| Haemoglobin, men (g/L) | 120–129 | 1 |
| Haemoglobin, men (g/L) | 100–119 | 3 |
| Haemoglobin, men (g/L) | Under 100 | 6 |
| Haemoglobin, women (g/L) | 100–119 | 1 |
| Haemoglobin, women (g/L) | Under 100 | 6 |
| Systolic blood pressure (mmHg) | 100–109 | 1 |
| Systolic blood pressure (mmHg) | 90–99 | 2 |
| Systolic blood pressure (mmHg) | Under 90 | 3 |
| Pulse | 100 per minute or more | 1 |
| Presentation with melaena | Present | 1 |
| Presentation with syncope | Present | 2 |
| Hepatic disease | Present | 2 |
| Cardiac failure | Present | 2 |

Note that haematemesis itself scores nothing: a patient whose only feature is a single small haematemesis with normal observations and blood results scores zero, whereas melaena always adds a point.

The total ranges from 0 to 23 points, and a patient with a GBS of 0 or 1 has a very low risk of needing intervention or of dying; the ESGE and ACG guidelines support outpatient management for scores of 0–1, whereas NICE guidance in the United Kingdom specified a score of zero. Higher scores predict need for intervention but there is no single cut-off that mandates urgent endoscopy.`,
        },
        {
          title: 'Rockall score',
          content: `The complete Rockall score was derived from a large UK audit to predict mortality.

| Variable | 0 points | 1 point | 2 points | 3 points |
|---|---|---|---|---|
| Age | Under 60 | 60–79 | 80 or over | Not scored |
| Shock | Pulse under 100, SBP 100 or more | Pulse 100 or more, SBP 100 or more | SBP under 100 | Not scored |
| Comorbidity | No major comorbidity | Not scored | Cardiac failure, ischaemic heart disease, any major comorbidity | Renal failure, liver failure, disseminated malignancy |
| Diagnosis | Mallory-Weiss tear or no lesion and no stigmata | All other diagnoses | Upper GI malignancy | Not scored |
| Stigmata of recent haemorrhage | None or dark spot only | Not scored | Blood, adherent clot, visible or spurting vessel | Not scored |

The first three variables give the pre-endoscopy Rockall score (maximum of seven points); adding diagnosis and stigmata gives the complete score (maximum of eleven points). A complete score of 2 or less indicates a low risk of rebleeding and death, and a score of 8 or more indicates a high risk of death. The pre-endoscopy Rockall score is poor at identifying patients safe for discharge and should not replace the GBS for that purpose.

The **AIMS65** score gives one point each for albumin below 30 g/L, INR above 1.5, altered mental status, systolic pressure of 90 mmHg or less and age of 65 years or more. It predicts in-hospital mortality but, like the Rockall score, is not designed to select patients for outpatient care.`,
        },
        {
          title: 'Forrest classification',
          content: `The Forrest classification describes the endoscopic appearance of a peptic ulcer and predicts rebleeding without endoscopic therapy. The approximate rebleeding rates below are those summarised by Laine and Peterson; later series give lower figures with modern PPI therapy.

| Forrest class | Appearance | Approximate rebleeding without endoscopic therapy | Management |
|---|---|---|---|
| Ia | Active spurting bleeding | About 55% (with Ib) | Endoscopic therapy |
| Ib | Active oozing bleeding | About 55% (with Ia) | Endoscopic therapy |
| IIa | Non-bleeding visible vessel | About 43% | Endoscopic therapy |
| IIb | Adherent clot | About 22% | Consider clot removal and treatment of the underlying stigma |
| IIc | Flat pigmented spot | About 10% | No endoscopic therapy; oral PPI |
| III | Clean base | About 5% | No endoscopic therapy; early feeding, early discharge |`,
        },
        {
          title: 'Child-Pugh and Oakland scores',
          content: `The Child-Pugh score grades cirrhosis and is central to decisions in variceal bleeding.

| Parameter | 1 point | 2 points | 3 points |
|---|---|---|---|
| Bilirubin (µmol/L) | Under 34 | 34–50 | Over 50 |
| Albumin (g/L) | Over 35 | 28–35 | Under 28 |
| INR | Under 1.7 | 1.7–2.3 | Over 2.3 |
| Ascites | None | Mild or controlled | Moderate to severe or refractory |
| Encephalopathy | None | Grade I–II | Grade III–IV |

A total of 5–6 is class A, 7–9 class B and 10–15 class C. The MELD score, based on bilirubin, INR and creatinine (with sodium in MELD-Na), is used for transplant listing and is an alternative measure of severity.

The Oakland score for LGIB combines age, sex, previous LGIB admission, findings on rectal examination, heart rate, systolic blood pressure and haemoglobin. The BSG guideline recommends that patients with a score of 8 or less, and no other indication for admission, can be discharged for urgent outpatient investigation.`,
        },
      ],
    },
    {
      title: 'Resuscitation and Initial Management',
      content: `Resuscitation follows the ABC sequence and is the single most important part of the management. Many deaths attributed to GI bleeding are in fact deaths from delayed or inadequate resuscitation, aspiration, or myocardial ischaemia in elderly patients.

1. Protect the airway. A patient with ongoing haematemesis and a reduced conscious level (for example from hepatic encephalopathy, alcohol or profound shock) is at risk of aspiration and should be intubated before endoscopy.
2. Give oxygen and position the patient in the left lateral position if vomiting.
3. Insert two large-bore (14–16 G) intravenous cannulae and take blood for the tests listed earlier, including group and crossmatch.
4. Restore the circulation with a cautious crystalloid bolus followed by blood when indicated. Avoid large volumes of crystalloid, which dilute clotting factors and, in cirrhosis, raise portal pressure.
5. Insert a urinary catheter in shocked patients and aim for a urine output of at least 0.5 mL/kg/hour.
6. Stop NSAIDs, and hold anticoagulants and antiplatelet drugs pending the decisions described below.
7. Start the specific drug treatment appropriate to the suspected source: a PPI for suspected non-variceal bleeding, or a vasoactive drug and antibiotic for suspected variceal bleeding.
8. Calculate the risk scores, inform the endoscopist and the surgical team early, and decide where the patient should be nursed: a high-dependency or intensive care setting for patients with shock, active bleeding or variceal bleeding.`,
      subsections: [
        {
          title: 'Transfusion thresholds',
          content: `The landmark trial of Villanueva and colleagues (2013) compared a restrictive transfusion strategy (transfuse when haemoglobin falls below 70 g/L, aiming for 70–90 g/L) with a liberal strategy (threshold 90 g/L) in acute UGIB. The restrictive strategy reduced mortality and rebleeding, and the benefit was clearest in patients with cirrhosis, in whom liberal transfusion raised the portal pressure gradient.

Current practice from the ESGE, ACG and Baveno VII guidance is therefore:

- **Most patients**: transfuse at haemoglobin below 70 g/L, aiming for 70–90 g/L.
- **Patients with cardiovascular disease**: a higher threshold of about 80 g/L, aiming for 100 g/L or more (ESGE), because anaemia worsens myocardial ischaemia.
- **Variceal bleeding**: a restrictive threshold of 70 g/L with a target of 70–80 g/L.
- **Massive haemorrhage**: thresholds do not apply. Transfuse according to clinical state, activate the massive transfusion protocol, and give plasma, platelets and cryoprecipitate in a balanced ratio guided by laboratory or point-of-care tests.`,
        },
        {
          title: 'Coagulopathy, anticoagulants and antiplatelets',
          content: `- **Platelets**: transfuse if the count is below 50 × 10^9/L in an actively bleeding patient.
- **Warfarin**: withhold. In life-threatening bleeding give prothrombin complex concentrate (PCC) and vitamin K 5–10 mg intravenously; fresh frozen plasma is used where PCC is not available. Endoscopy need not be delayed until the INR is normal, provided it is not grossly prolonged; an INR below about 2.5 is generally acceptable for endoscopic therapy.
- **DOACs**: withhold, and remember that their short half-life means most effect disappears within 24–48 hours with normal renal function. Specific reversal agents (idarucizumab for dabigatran; andexanet alfa for factor Xa inhibitors) or PCC may be used in life-threatening bleeding where available.
- **Aspirin for secondary prevention** (for example after myocardial infarction or stroke): continue if possible, or restart as soon as haemostasis is secure, ideally within about 3–5 days. In the randomised trial by Sung and colleagues, continuing low-dose aspirin after endoscopic haemostasis was associated with a small, statistically non-significant increase in rebleeding but a significant reduction in mortality.
- **Aspirin for primary prevention only**: stop and reconsider whether it is needed at all.
- **Dual antiplatelet therapy after a coronary stent**: do not stop both drugs without discussion with a cardiologist, because stent thrombosis is often fatal.
- **Tranexamic acid**: the HALT-IT trial (2020) of over 12,000 patients found that high-dose intravenous tranexamic acid did not reduce death from GI bleeding and increased venous thromboembolic events. It should not be used routinely in GI bleeding.`,
        },
        {
          title: 'Pre-endoscopy drug treatment',
          content: `- **Proton pump inhibitor**: for suspected non-variceal UGIB, a high-dose intravenous PPI before endoscopy reduces the proportion of patients with high-risk stigmata at endoscopy and the need for endoscopic therapy, although it does not reduce mortality. It must not delay endoscopy. Guidelines differ on whether it is required (it is optional in ACG and ESGE guidance, and NICE advised against it before endoscopy).
- **Erythromycin**: 250 mg intravenously 30–120 minutes before endoscopy improves the view by promoting gastric emptying and is recommended by ESGE in the absence of contraindications such as QT prolongation.
- **Vasoactive drug and antibiotic**: started at presentation whenever variceal bleeding is suspected, as described in the section on variceal haemorrhage.`,
        },
      ],
    },
    {
      title: 'Non-variceal Upper GI Bleeding',
      content: `Endoscopy is both diagnostic and therapeutic in UGIB. It should be performed by an experienced endoscopist with an assistant trained in haemostatic techniques, in a setting where resuscitation can continue.`,
      subsections: [
        {
          title: 'Timing of endoscopy',
          content: `ESGE and ACG guidelines recommend endoscopy within 24 hours of presentation for patients with acute UGIB after haemodynamic resuscitation. In the randomised trial by Lau and colleagues (2020), patients with a GBS of 12 or more who underwent urgent endoscopy within 6 hours did not have lower 30-day mortality than those who underwent endoscopy at 6–24 hours. Very early endoscopy in an incompletely resuscitated patient may be harmful. Patients who remain unstable despite resuscitation need endoscopy as soon as it can be done safely, and some need to go directly to theatre or angiography. Variceal bleeding is the exception: Baveno VII recommends endoscopy within 12 hours.`,
        },
        {
          title: 'Endoscopic haemostasis techniques',
          content: `| Technique | Mechanism | Comments |
|---|---|---|
| Adrenaline injection (1:10,000) | Tamponade and vasoconstriction | Never used alone for high-risk stigmata; combine with a second modality |
| Thermal coagulation (bipolar or heater probe) | Coaptive coagulation of the vessel | Effective alone or after adrenaline |
| Through-the-scope clips | Mechanical closure of the vessel | Useful for visible vessels; can be difficult in fibrotic ulcer bases |
| Over-the-scope clip (OTSC) | Large clip grasps full thickness | First-line option for selected high-risk ulcers in ESGE guidance; rescue for recurrent bleeding |
| Haemostatic powder (TC-325) | Forms a mechanical barrier over the bleeding site | Temporary; useful in diffuse bleeding and malignant ulcers, or as a bridge |
| Sclerosant or thrombin injection | Thrombosis | Thrombin for gastric varices in some centres; sclerosants rarely used now in ulcers |

For an actively bleeding ulcer (Ia, Ib) or a non-bleeding visible vessel (IIa), the recommended treatment is thermal coagulation or clips, with or without adrenaline; adrenaline alone is inadequate because its effect is temporary. For an adherent clot (IIb) the clot can be removed by vigorous irrigation or cold snare and the underlying stigma treated. Low-risk ulcers (IIc, III) are not treated endoscopically.`,
        },
        {
          title: 'Management after endoscopic haemostasis',
          content: `- **High-risk stigmata treated endoscopically**: high-dose PPI for 72 hours, either as an intravenous bolus of 80 mg omeprazole or esomeprazole followed by an infusion of 8 mg/hour, or as intermittent high-dose intravenous or oral dosing (for example 40 mg twice daily), which meta-analyses suggest is equivalent. Then twice-daily oral PPI until about 14 days, then once daily for a total of 6–8 weeks or longer.
- **Low-risk stigmata**: standard oral PPI, early oral intake and early discharge if the patient is otherwise well.
- **H. pylori**: test all patients with bleeding peptic ulcer and give eradication therapy if positive, with confirmation of eradication afterwards. Biopsy tests taken during acute bleeding and tests taken while on PPI are prone to false negatives, so a negative result should be repeated later.
- **Gastric ulcers**: biopsy to exclude malignancy, and repeat endoscopy at about 6–8 weeks to confirm healing and obtain further biopsies.
- **Routine second-look endoscopy** is not recommended, but is used selectively when the first treatment was doubtful.
- **NSAIDs**: avoid in future; if essential, use the lowest dose with PPI cover.`,
        },
        {
          title: 'Rebleeding after endoscopic therapy',
          content: `Rebleeding is suspected when there is fresh haematemesis or melaena, a fall in haemoglobin of more than about 20 g/L, or recurrent haemodynamic instability after initial stabilisation. It is a major predictor of death. The approach is:

1. Resuscitate again and inform the surgeon and interventional radiologist.
2. Repeat the endoscopy and attempt further endoscopic haemostasis; an over-the-scope clip is a useful option at this stage.
3. If endoscopic therapy fails, proceed to transcatheter arterial embolisation (TAE) where available, or surgery.

Retrospective comparisons and meta-analyses suggest that TAE and surgery have similar mortality after failed endoscopy, while TAE has a higher rebleeding rate and surgery more complications. TAE is therefore preferred in elderly or high-risk patients where an interventional radiologist is available, and surgery remains the option where it is not, or when TAE fails.`,
        },
      ],
    },
    {
      title: 'Acute Variceal Haemorrhage',
      content: `Variceal haemorrhage is the most lethal cause of UGIB. The bleed itself, hepatic decompensation, infection and renal failure all contribute to death, and the mortality is closely related to the Child-Pugh class. The management summarised here follows the Baveno VII consensus (2022). Every patient with known or suspected cirrhosis who bleeds should be managed as a variceal bleed until endoscopy proves otherwise.`,
      subsections: [
        {
          title: 'Immediate management',
          content: `1. Resuscitate with care to avoid overexpansion: restrictive transfusion with a threshold of 70 g/L and a target of 70–80 g/L.
2. Start a vasoactive drug as soon as variceal bleeding is suspected, before endoscopy, and continue it for 2–5 days. Terlipressin is given as 2 mg intravenously every 4 hours until bleeding is controlled, then 1 mg every 4 hours; it is contraindicated or used with caution in ischaemic heart and peripheral vascular disease and can cause hyponatraemia. Octreotide is given as a 50 µg intravenous bolus followed by 50 µg/hour. Somatostatin is an alternative.
3. Give antibiotic prophylaxis: ceftriaxone 1 g intravenously every 24 hours for up to 7 days. Prophylactic antibiotics reduce infection, rebleeding and mortality in cirrhotic patients with GI bleeding.
4. Do not correct the INR with fresh frozen plasma routinely: the INR does not reflect the coagulation balance in cirrhosis, and plasma expands volume and raises portal pressure. Platelet transfusion and FFP are not recommended routinely.
5. Prevent and treat hepatic encephalopathy with lactulose, and protect the airway in patients with encephalopathy or massive haematemesis.
6. Perform endoscopy within 12 hours of presentation, once the patient is resuscitated.`,
        },
        {
          title: 'Endoscopic therapy',
          content: `- **Oesophageal varices**: endoscopic variceal ligation (EVL, banding) is the treatment of choice; it is more effective and has fewer complications than sclerotherapy. Injection sclerotherapy remains acceptable where banding is not possible or not available.
- **Gastric varices**: classified by Sarin into gastro-oesophageal varices (GOV1 along the lesser curve, GOV2 into the fundus) and isolated gastric varices (IGV1 in the fundus, IGV2 elsewhere). GOV1 are treated like oesophageal varices. Fundal varices (GOV2, IGV1) are best treated with cyanoacrylate glue injection, TIPS or, in some centres, balloon-occluded retrograde transvenous obliteration (BRTO).
- **Portal hypertensive gastropathy** usually causes chronic rather than acute bleeding and is treated with non-selective beta-blockers and iron, not endoscopic therapy.`,
        },
        {
          title: 'Pre-emptive TIPS and rescue therapy',
          content: `TIPS creates a stent between a hepatic vein and a portal vein branch through the liver, decompressing the portal system. In the trial by García-Pagán and colleagues (2010), patients at high risk of treatment failure who received TIPS within 72 hours of admission had better survival than those treated with drugs and endoscopy alone. Baveno VII recommends pre-emptive TIPS, ideally within 24 hours and no later than 72 hours, for patients with Child-Pugh class C cirrhosis with a score of 10–13, or class B with a score above 7 and active bleeding at the initial endoscopy (or, where it is measured, an HVPG above 20 mmHg), in the absence of contraindications.

When bleeding is not controlled despite drugs and endoscopy:

- **Balloon tamponade** with a Sengstaken-Blakemore (three-lumen) or Minnesota (four-lumen) tube is a bridge to definitive treatment. The gastric balloon is inflated with about 200–300 mL of air (follow the manufacturer's stated volume for the tube in use) (position checked by X-ray before full inflation), pulled up against the cardia with gentle traction; the oesophageal balloon is inflated only if bleeding continues. The tube should be removed within about 24 hours because of the risk of oesophageal necrosis and perforation. The airway must be protected.
- **Self-expanding oesophageal metal stent** (for example the Danis stent), where available, is an alternative bridge that Baveno VII considers at least as effective and safer than balloon tamponade.
- **Rescue TIPS** for refractory bleeding.
- **Surgery** (emergency portosystemic shunt or oesophageal transection or devascularisation) is now rarely needed where TIPS is available but remains relevant where it is not.`,
        },
        {
          title: 'Secondary prophylaxis',
          content: `After a variceal bleed the risk of rebleeding is high. Secondary prophylaxis combines a non-selective beta-blocker (propranolol or carvedilol) with repeated EVL every few weeks until the varices are eradicated, followed by surveillance endoscopy. The cause of the liver disease is treated (for example antiviral therapy for hepatitis B, abstinence from alcohol), and eligible patients are referred for transplant assessment, which remains largely unavailable to most Nigerian patients.

Patients with non-cirrhotic portal hypertension from schistosomal periportal fibrosis usually tolerate bleeding well because liver function is preserved. Praziquantel treats the infection, and endoscopic therapy with beta-blockers is first-line. In areas without endoscopy, surgical devascularisation with splenectomy (for example the Hassab operation) or a selective distal splenorenal shunt has been widely used for these patients.`,
        },
      ],
    },
    {
      title: 'Acute Lower GI Bleeding',
      content: `Most episodes of LGIB stop spontaneously, and the main tasks are to identify the minority who are unstable, to localise the source and to exclude colorectal cancer. The approach summarised here follows the BSG guideline (2019).`,
      subsections: [
        {
          title: 'Stratifying the patient',
          content: `1. Assess the haemodynamic state and calculate the shock index.
2. In a haemodynamically unstable patient (shock index above 1 after initial resuscitation), consider an upper GI source, since a brisk UGIB can present with haematochezia; a raised urea supports this and an OGD should be performed if it is suspected.
3. Stable patients with a minor self-terminating bleed (Oakland score of 8 or less) can be discharged for urgent outpatient colonoscopy.
4. Stable patients with a major bleed (Oakland score above 8) are admitted for colonoscopy on the next available list.
5. Unstable patients go first to CT angiography (CTA), then to catheter angiography and embolisation if a blush is seen, ideally within 60 minutes of a positive CTA in centres that provide this service.
6. Patients who continue to bleed and cannot be localised by these methods, or in whom embolisation fails or is not available, need emergency laparotomy.`,
        },
        {
          title: 'Choice of investigation',
          content: `| Investigation | Detection threshold | Strengths | Limitations |
|---|---|---|---|
| Colonoscopy | Not applicable | Diagnoses and treats; biopsies | Needs bowel preparation; view obscured by blood; not suitable for unstable patients |
| CT angiography | About 0.3–0.5 mL/min | Fast, widely available, localises the site | Contrast load (renal); radiation; diagnostic only |
| Catheter (mesenteric) angiography | About 0.5–1.0 mL/min | Diagnoses and allows embolisation | Invasive; needs an interventional radiologist; bleeding must be active |
| Technetium-99m-labelled red cell scintigraphy | About 0.1–0.5 mL/min | Detects slow and intermittent bleeding over hours | Poor anatomical localisation; not available in most Nigerian hospitals |
| Proctoscopy and sigmoidoscopy | Not applicable | Bedside; identifies anorectal causes | Does not exclude a more proximal source |

Colonoscopic treatment of diverticular bleeding (clips, band ligation, adrenaline) or angiodysplasia (argon plasma coagulation) is possible when the stigma is identified. Embolisation of colonic vessels must be superselective, because the colon has a poorer collateral supply than the stomach and ischaemia is a recognised complication.`,
        },
        {
          title: 'Surgery for lower GI bleeding',
          content: `Surgery is needed in only a small minority of patients with LGIB. The principles are:

- **Localise preoperatively if at all possible**, by CTA, angiography or colonoscopy, so that a segmental resection can be done.
- **Localised bleeding**: segmental colectomy of the bleeding segment, with primary anastomosis or a stoma depending on the patient's physiological state.
- **Unlocalised colonic bleeding at laparotomy**: on-table colonoscopy after lavage, or, if the source still cannot be found and is clearly colonic, a subtotal colectomy with ileostomy or ileorectal anastomosis.
- **Blind segmental resection** (for example a left hemicolectomy on the assumption that the bleeding comes from sigmoid diverticula) is condemned because of a high rate of rebleeding and death.
- **Exclude small bowel and upper GI sources** at laparotomy before removing the colon: blood in the small bowel lumen proximal to the colon indicates a more proximal source.
- **Anorectal bleeding** from haemorrhoids, rectal varices or tumours may need local measures such as under-running, haemorrhoidectomy or packing.`,
        },
      ],
    },
    {
      title: 'Small Bowel and Obscure Bleeding',
      content: `When OGD and colonoscopy are normal, the commonest explanations are a lesion missed at those examinations (for example a Cameron lesion, a Dieulafoy lesion, angiodysplasia or a right colonic lesion obscured by poor preparation) or a source in the small bowel. Repeat OGD and colonoscopy are often worthwhile before moving to small bowel investigation, especially when the first examinations were done during active bleeding or with poor preparation.`,
      subsections: [
        {
          title: 'Investigation of the small bowel',
          content: `- **Capsule endoscopy**: the first-line test for small bowel bleeding in stable patients after negative OGD and colonoscopy. Its diagnostic yield is highest when it is performed as soon as possible after the bleed, ideally within the first few days and certainly within about 14 days. It is contraindicated where there is a suspected stricture unless patency is first confirmed with a patency capsule.
- **Device-assisted enteroscopy** (single or double balloon, or spiral): allows biopsy and treatment of lesions found by capsule endoscopy or imaging.
- **CT enterography**: preferred where a small bowel tumour or Crohn's disease is suspected, and in patients at risk of capsule retention.
- **CT angiography and catheter angiography**: in active, haemodynamically significant bleeding.
- **Meckel's scan**: technetium-99m pertechnetate scintigraphy in children and young adults with painless bleeding.
- **Intraoperative enteroscopy**: the endoscope is passed through an enterotomy or orally while the surgeon telescopes the bowel over it. It is reserved for difficult cases, but in hospitals without capsule endoscopy it may be the only way to examine the whole small bowel.`,
        },
        {
          title: 'Treatment of small bowel lesions',
          content: `Angiodysplasia is treated by endoscopic argon plasma coagulation where accessible; recurrent lesions may need iron and transfusion support, and octreotide has been used for refractory cases. Tumours and Meckel's diverticulum are resected surgically. Bleeding Meckel's diverticulum is treated by excision of the diverticulum with the adjacent ileum (a short segmental resection or wedge excision that includes the base), because the ulcer that bleeds lies in the ileal mucosa next to the diverticulum. NSAID enteropathy is treated by stopping the drug.`,
        },
      ],
    },
    {
      title: 'Surgery for Upper GI Bleeding',
      content: `Surgery for non-variceal UGIB is now uncommon in hospitals with full endoscopy and interventional radiology services, but it remains life-saving when other methods fail and is still frequently necessary in Nigerian practice. The aim of emergency surgery is to stop the bleeding with the least physiological insult; definitive acid-reducing surgery has largely been replaced by PPIs and H. pylori eradication.`,
      subsections: [
        {
          title: 'Indications for surgery',
          content: `- Failure of endoscopic therapy, usually after a second attempt, where TAE is not available or has failed.
- Torrential bleeding that cannot be visualised or controlled endoscopically, with persistent shock despite resuscitation.
- Endoscopy or angiography not available and the patient continues to bleed or rebleeds.
- A complication requiring surgery in its own right, such as coexistent perforation.
- Aortoenteric fistula.
- Specific malignant lesions where resection is appropriate and feasible.

Factors favouring earlier surgery include age over 60 years, a large ulcer more than 2 cm, a posterior duodenal or high lesser curve location, a spurting vessel, rebleeding after endoscopic therapy and a large transfusion requirement. Delaying surgery in an elderly patient who has rebled carries a high mortality; the decision should be made by a senior surgeon in discussion with the endoscopist.`,
        },
        {
          title: 'Bleeding duodenal ulcer',
          content: `1. Make an upper midline incision and confirm the presence of blood in the stomach and duodenum.
2. Kocherise the duodenum and make a longitudinal duodenotomy (or pyloroduodenotomy) across the pylorus over the ulcer.
3. Control the bleeding with finger pressure, aspirate and identify the ulcer, which is usually on the posterior wall.
4. Under-run the vessel with non-absorbable or slowly absorbable sutures: two sutures placed superiorly and inferiorly across the gastroduodenal artery and a U-stitch medially to control the transverse pancreatic branch (three-point ligation). Avoid deep bites at the medial aspect, where the common bile duct lies.
5. Close the duodenotomy transversely as a Heineke-Mikulicz pyloroplasty to avoid narrowing the lumen.
6. Postoperatively, give high-dose PPI and eradicate H. pylori.

Truncal vagotomy with pyloroplasty, or a partial gastrectomy, is now reserved for rare cases such as a giant ulcer destroying the duodenum or recurrent bleeding despite under-running.`,
        },
        {
          title: 'Bleeding gastric ulcer and other lesions',
          content: `- **Gastric ulcer**: make a gastrotomy, under-run the bleeding vessel and, if possible, excise the ulcer (wedge excision) to obtain histology and exclude cancer. A large or high lesser curve ulcer may require partial gastrectomy.
- **Bleeding gastric cancer**: a palliative or radical gastrectomy depending on stage and fitness.
- **Mallory-Weiss tear**: rarely requires surgery; when it does, a high gastrotomy and oversewing of the tear.
- **Dieulafoy lesion**: wedge excision or under-running after the lesion has been marked endoscopically.
- **Aortoenteric fistula**: usually between the third or fourth part of the duodenum and an aortic graft; the herald bleed must not be ignored. Management is graft excision with extra-anatomical bypass or in-situ replacement, or endovascular stent grafting as a bridge.

When the source of massive bleeding cannot be found preoperatively, intraoperative endoscopy, a generous gastrotomy and careful inspection of the duodenum, proximal jejunum and colon are needed before any resection.`,
        },
        {
          title: 'Complications of treatment',
          content: `| Treatment | Important complications |
|---|---|
| Endoscopic therapy | Perforation (particularly thermal and repeated therapy), aspiration, precipitating further bleeding |
| Variceal banding | Post-banding ulcers with delayed bleeding, oesophageal stricture, chest pain |
| Balloon tamponade | Aspiration, oesophageal necrosis and rupture if left too long or misplaced, airway obstruction if the tube migrates |
| Terlipressin | Myocardial, mesenteric and peripheral ischaemia; hyponatraemia; fluid overload |
| Transcatheter embolisation | Bowel ischaemia (more often colon than stomach), contrast nephropathy, groin haematoma, rebleeding |
| TIPS | Hepatic encephalopathy, shunt stenosis or thrombosis, heart failure, liver failure |
| Surgery | Duodenal stump or suture-line leak, intra-abdominal sepsis, pancreatitis, common bile duct injury, cardiorespiratory complications, death |
| Massive transfusion | Hypothermia, coagulopathy, hypocalcaemia, hyperkalaemia, transfusion-related lung injury and circulatory overload |`,
        },
      ],
    },
    {
      title: 'Prognosis',
      content: `The outcome after GI bleeding depends far more on the patient than on the lesion. The main predictors of death are increasing age, comorbidity (especially liver, renal and cardiac failure and disseminated malignancy), shock at presentation, rebleeding, variceal or malignant cause, and onset of bleeding while already in hospital. Most patients with peptic ulcer bleeding who die do so from cardiovascular, respiratory or multiorgan failure rather than from exsanguination, which is why careful attention to the whole patient, including thromboprophylaxis once bleeding is controlled and early cardiac assessment, is part of the management.

In variceal bleeding, mortality at six weeks is closely related to the severity of liver disease: patients with Child-Pugh class A have a low mortality, whereas mortality in class C is substantial. LGIB has a lower overall mortality than UGIB, and deaths occur mainly in elderly patients with comorbidity and in those who begin to bleed while in hospital.

After the acute episode, prevention of recurrence is essential: eradication of H. pylori, avoidance of NSAIDs, review of antithrombotic drugs, secondary prophylaxis of varices, and investigation for colorectal cancer in patients with lower GI bleeding.`,
    },
    {
      title: 'Special Groups',
      content: `The principles of resuscitation, risk assessment and source control are the same in all patients, but children, the elderly and pregnant women differ in their causes, physiology and treatment priorities.`,
      subsections: [
        {
          title: 'Children',
          content: `| Age group | Upper GI causes | Lower GI causes |
|---|---|---|
| Neonate | Swallowed maternal blood, stress gastritis, vitamin K deficiency bleeding | Necrotising enterocolitis, cow's milk protein allergy, malrotation with volvulus, anal fissure |
| Infant (1 month–2 years) | Oesophagitis, gastritis, stress ulcer | Anal fissure (commonest), intussusception, Meckel's diverticulum, infective colitis |
| Child (2–12 years) | Varices (extrahepatic portal vein obstruction), peptic ulcer, Mallory-Weiss tear, ingestion | Juvenile polyps, Meckel's diverticulum, infective colitis, intussusception, IBD |
| Adolescent | Peptic ulcer, varices, Mallory-Weiss tear | IBD, polyps, infective colitis, haemorrhoids (uncommon) |

Key points for children:

- Children compensate well until late; hypotension is a pre-terminal sign. Tachycardia and prolonged capillary refill are the important early signs.
- Fluid boluses are 10–20 mL/kg of crystalloid (current paediatric life support teaching favours 10 mL/kg aliquots with reassessment after each, and early blood in haemorrhage), and blood is given at 10–15 mL/kg.
- Vitamin K deficiency bleeding in the neonate is prevented by vitamin K at birth and treated with intravenous vitamin K.
- Extrahepatic portal vein obstruction, often related to neonatal umbilical vein catheterisation or omphalitis, causes variceal bleeding with normal liver function.
- Juvenile polyps are a well-recognised cause of painless rectal bleeding in Nigerian children and are removed by colonoscopic or transanal snare polypectomy.
- Intussusception presents with colicky pain, vomiting and redcurrant jelly stool, and is treated by radiological reduction or surgery.
- Paediatric endoscopes and expertise are limited in many centres, so children with major bleeding may need early referral.`,
        },
        {
          title: 'The elderly',
          content: `- Elderly patients have the highest mortality, mostly from comorbidity.
- Beta-blockers, calcium channel blockers and pacemakers blunt tachycardia, so shock may be present with a normal pulse.
- Antithrombotic drugs are common; anticoagulant and antiplatelet decisions require weighing bleeding against thrombosis.
- Myocardial ischaemia during haemorrhage is common; consider an ECG and troponin, and a higher transfusion threshold.
- Diverticular disease, angiodysplasia, ischaemic colitis and colorectal cancer dominate LGIB.
- Elderly patients tolerate rebleeding and delayed surgery poorly; early senior decision-making, and TAE in preference to surgery where available, are important.`,
        },
        {
          title: 'Pregnancy',
          content: `- The commonest causes are Mallory-Weiss tears from hyperemesis gravidarum, reflux oesophagitis and peptic ulcer; haemorrhoids are the commonest cause of rectal bleeding.
- The physiological increase in blood volume masks hypovolaemia until a large loss has occurred, and fetal distress may be the first sign of maternal hypovolaemia.
- Resuscitate with the patient tilted to the left (or with manual uterine displacement) after about 20 weeks of gestation to relieve aortocaval compression.
- Endoscopy is safe in pregnancy when there is a clear indication, preferably in the second trimester if it can be timed, with obstetric involvement and fetal monitoring when the fetus is viable.
- PPIs are considered acceptable in pregnancy when indicated. Terlipressin is contraindicated because it can cause uterine contraction and placental ischaemia; octreotide has been used when variceal bleeding occurs.
- Variceal bleeding can occur in women with portal hypertension, particularly from the second trimester onwards as blood volume and portal pressure rise, and during the straining of the second stage of labour; it requires joint hepatology, surgical and obstetric care.`,
        },
      ],
    },
    {
      title: 'Practice in Resource-limited Settings',
      content: `Many hospitals in Nigeria and West Africa lack round-the-clock endoscopy, interventional radiology, a reliable supply of blood components or an intensive care bed. These constraints do not change the principles, but they change what must be done and when.`,
      subsections: [
        {
          title: 'Adapting the pathway',
          content: `- **Risk scores still work**: the GBS needs only urea, haemoglobin, pulse, blood pressure and history, so it can identify low-risk patients for discharge and high-risk patients for transfer without endoscopy.
- **Blood supply**: involve the blood bank early; voluntary donors and family replacement donors are often the main source, and walking blood donor schemes have been used in emergencies. Fresh whole blood supplies clotting factors and platelets where components are not available, but must still be screened.
- **Drugs**: oral or intravenous PPI is widely available and affordable. Octreotide is more often available than terlipressin. Ceftriaxone is cheap and should never be omitted in a cirrhotic patient who bleeds. Where neither vasoactive drug is available, a Sengstaken-Blakemore tube is a life-saving bridge to transfer or surgery.
- **Endoscopy**: where endoscopy is available only in office hours, stable patients can wait for the next list, but unstable patients need either transfer after resuscitation or surgery.
- **Surgery**: in the absence of endoscopy, a patient with suspected peptic ulcer bleeding who remains unstable or rebleeds needs a laparotomy, and the surgeon must be competent in under-running of the gastroduodenal artery and gastrotomy for gastric ulcers.
- **Variceal bleeding without endoscopy**: vasoactive drugs, antibiotics, restrictive transfusion and balloon tamponade, followed by referral; in schistosomal portal hypertension, devascularisation procedures have a role.
- **Lower GI bleeding without CT or angiography**: proctoscopy and sigmoidoscopy identify most anorectal causes; on-table colonoscopy and subtotal colectomy are the surgical fall-backs for continued unlocalised colonic bleeding.
- **Transfer**: stabilise first, with the airway secured if needed, blood running and a doctor or trained nurse in attendance; telephone the receiving team.`,
        },
        {
          title: 'Prevention in the community',
          content: `- Discourage unsupervised NSAID use, including over-the-counter combination analgesics sold by patent medicine vendors.
- Test for and eradicate H. pylori in patients with peptic ulcer disease.
- Promote hepatitis B vaccination (part of the national childhood immunisation schedule) and screening, and treat chronic hepatitis B to prevent cirrhosis.
- Control schistosomiasis in endemic areas through mass praziquantel treatment and clean water.
- Investigate rectal bleeding in adults promptly rather than attributing it to haemorrhoids, because colorectal cancer presents at a younger age in our population.`,
        },
      ],
    },
  ],

  keyPoints: [
    'The ligament of Treitz divides upper from lower GI bleeding; bleeding between the ampulla and the ileocaecal valve is now called small bowel bleeding.',
    'Haematochezia with shock may come from a brisk upper GI source; a raised urea supports this and an OGD should be considered first.',
    'Resuscitation comes before investigation: airway, two large-bore cannulae, blood tests and crossmatch, judicious fluids and blood.',
    'A restrictive transfusion threshold of 70 g/L (target 70–90 g/L) improves survival in UGIB, especially in cirrhosis; use about 80 g/L in cardiovascular disease.',
    'A Glasgow-Blatchford score of 0–1 (ESGE and ACG; zero in NICE guidance) identifies patients with UGIB who can safely be managed as outpatients.',
    'Endoscopy should be performed within 24 hours of presentation in non-variceal UGIB and within 12 hours in variceal bleeding, after resuscitation.',
    'Forrest Ia, Ib and IIa ulcers need endoscopic therapy with thermal coagulation or clips; adrenaline injection alone is inadequate.',
    'High-dose PPI for 72 hours after endoscopic haemostasis of high-risk ulcers reduces rebleeding; test and treat H. pylori in every bleeding ulcer.',
    'Variceal bleeding needs a vasoactive drug, ceftriaxone, restrictive transfusion and band ligation; pre-emptive TIPS benefits high-risk Child-Pugh B and C patients.',
    'Tranexamic acid does not reduce mortality in GI bleeding and increases venous thromboembolism (HALT-IT).',
    'Low-dose aspirin for secondary prevention should be continued or restarted early because stopping it increases mortality.',
    'In unstable LGIB, CT angiography localises the source before embolisation or surgery; blind segmental colectomy must never be performed.',
  ],

  examTips: [
    'In a long case or short case of GI bleeding, always state resuscitation first, before any investigation; examiners mark down candidates who start with endoscopy.',
    'Know the components of the Glasgow-Blatchford and Rockall scores and, above all, which question each score answers and when it is applied.',
    'Be able to draw the Forrest classification as a table with the management of each class, and to explain why a clean-based ulcer needs no endoscopic therapy.',
    'For the operative management of a bleeding duodenal ulcer, describe duodenotomy, three-point ligation of the gastroduodenal artery and its transverse pancreatic branch, and Heineke-Mikulicz closure, mentioning the common bile duct as the structure at risk.',
    'In variceal bleeding, list the four early measures in the order that matters to survival: resuscitation with restrictive transfusion, vasoactive drug, antibiotic prophylaxis and endoscopy within 12 hours.',
    'In Part II viva questions on LGIB, emphasise localisation before surgery and condemn blind segmental resection; know when subtotal colectomy is justified.',
    'Quote the landmark trials by name and finding: Villanueva (restrictive transfusion), HALT-IT (tranexamic acid), García-Pagán (early TIPS), Lau (timing of endoscopy) and Sung (continuing aspirin).',
  ],

  clinicalPearls: [
    'A normal haemoglobin at presentation does not exclude major haemorrhage, because haemodilution takes 24–72 hours.',
    'A disproportionately raised urea with a normal creatinine points to an upper GI source, even when the patient presents with fresh rectal bleeding.',
    'A normal pulse in an elderly patient on a beta-blocker is not reassuring; look at the capillary refill, conscious level, urine output and lactate.',
    'Treat every bleeding patient with signs of chronic liver disease as a variceal bleed until endoscopy proves otherwise, and give ceftriaxone and a vasoactive drug before the endoscope is passed.',
    'A herald bleed in a patient with a previous aortic graft is an aortoenteric fistula until proven otherwise; urgent CT angiography and a vascular surgeon are needed.',
    'Repeated "negative" endoscopies in a patient with recurrent massive bleeding should prompt a search for a Dieulafoy lesion, Cameron lesions in a hiatus hernia or haemobilia.',
    'In young adults from schistosomiasis-endemic areas with variceal bleeding, a large spleen and normal liver function, think of periportal fibrosis; they tolerate bleeding and surgery far better than cirrhotic patients.',
    'Always examine the nose and throat in apparent haematemesis; swallowed blood from epistaxis is a common and embarrassing pitfall.',
  ],

  commonMistakes: [
    'Rushing an unstable patient to endoscopy or theatre before adequate resuscitation and airway protection.',
    'Liberal transfusion to a "normal" haemoglobin, especially in variceal bleeding, which raises portal pressure and increases rebleeding.',
    'Giving fresh frozen plasma to correct a raised INR in a cirrhotic patient who is bleeding from varices.',
    'Treating a high-risk ulcer with adrenaline injection alone instead of combining it with thermal therapy or clips.',
    'Forgetting to test for and eradicate H. pylori after a bleeding peptic ulcer, or to biopsy and re-endoscope a gastric ulcer.',
    'Stopping low-dose aspirin indefinitely in a patient with established cardiovascular disease after a bleed, or stopping dual antiplatelet therapy after a recent stent without cardiology advice.',
    'Routinely giving tranexamic acid in GI bleeding despite the evidence of harm.',
    'Performing a blind left hemicolectomy for unlocalised colonic bleeding instead of localising the source or performing a subtotal colectomy.',
    'Attributing rectal bleeding in an adult to haemorrhoids without examining the rectum and colon, and missing a colorectal cancer.',
  ],

  references: [
    'Laine L, Barkun AN, Saltzman JR, Martel M, Leontiadis GI. ACG Clinical Guideline: Upper Gastrointestinal and Ulcer Bleeding. Am J Gastroenterol. 2021;116(5):899–917.',
    'Gralnek IM, Stanley AJ, Morris AJ, et al. Endoscopic diagnosis and management of nonvariceal upper gastrointestinal hemorrhage (NVUGIH): European Society of Gastrointestinal Endoscopy (ESGE) Guideline – Update 2021. Endoscopy. 2021;53(3):300–332.',
    'de Franchis R, Bosch J, Garcia-Tsao G, Reiberger T, Ripoll C; Baveno VII Faculty. Baveno VII – Renewing consensus in portal hypertension. J Hepatol. 2022;76(4):959–974.',
    'Oakland K, Chadwick G, East JE, et al. Diagnosis and management of acute lower gastrointestinal bleeding: guidelines from the British Society of Gastroenterology. Gut. 2019;68(5):776–789.',
    'Gerson LB, Fidler JL, Cave DR, Leighton JA. ACG Clinical Guideline: Diagnosis and Management of Small Bowel Bleeding. Am J Gastroenterol. 2015;110(9):1265–1287.',
    'Villanueva C, Colomo A, Bosch A, et al. Transfusion strategies for acute upper gastrointestinal bleeding. N Engl J Med. 2013;368(1):11–21.',
    'HALT-IT Trial Collaborators. Effects of a high-dose 24-h infusion of tranexamic acid on death and thromboembolic events in patients with acute gastrointestinal bleeding (HALT-IT): an international randomised, double-blind, placebo-controlled trial. Lancet. 2020;395(10241):1927–1936.',
    'Lau JYW, Yu Y, Tang RSY, et al. Timing of endoscopy for acute upper gastrointestinal bleeding. N Engl J Med. 2020;382(14):1299–1308.',
    'García-Pagán JC, Caca K, Bureau C, et al. Early use of TIPS in patients with cirrhosis and variceal bleeding. N Engl J Med. 2010;362(25):2370–2379.',
    'Blatchford O, Murray WR, Blatchford M. A risk score to predict need for treatment for upper-gastrointestinal haemorrhage. Lancet. 2000;356(9238):1318–1321.',
    'Rockall TA, Logan RF, Devlin HB, Northfield TC. Risk assessment after acute upper gastrointestinal haemorrhage. Gut. 1996;38(3):316–321.',
    'Laine L, Peterson WL. Bleeding peptic ulcer. N Engl J Med. 1994;331(11):717–727.',
    'Sung JJ, Lau JY, Ching JY, et al. Continuation of low-dose aspirin therapy in peptic ulcer bleeding: a randomized trial. Ann Intern Med. 2010;152(1):1–9.',
    'National Institute for Health and Care Excellence. Acute upper gastrointestinal bleeding in over 16s: management. Clinical guideline CG141. London: NICE; 2012 (updated 2016).',
    'O\'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 46-year-old male trader presents after a single small episode of coffee-ground vomiting. He takes diclofenac for back pain and has had no melaena. Pulse is 88 per minute, blood pressure 128/80 mmHg, haemoglobin 138 g/L and blood urea 5.8 mmol/L. He has no syncope, liver disease or cardiac failure. What is the most appropriate management?`,
      options: [
        `Admit to the high-dependency unit for urgent endoscopy within 6 hours`,
        `Admit for intravenous PPI infusion and endoscopy within 24 hours`,
        `Discharge with oral PPI and arrange early outpatient endoscopy`,
        `Transfuse 2 units of blood and perform endoscopy the next day`,
        `Arrange CT angiography to localise the source`,
      ],
      correctAnswer: 2,
      explanation: `Haematemesis scores nothing on the Glasgow-Blatchford score, and his urea, haemoglobin, pulse and blood pressure also score nothing, so his GBS is zero. NICE, ESGE and ACG guidance all support outpatient management at this score, with early outpatient endoscopy, stopping the NSAID and oral PPI. Urgent or inpatient endoscopy uses scarce resources without benefit. Transfusion is not indicated at this haemoglobin, and CT angiography is for active, haemodynamically significant bleeding.`,
    },
    {
      id: 'q2',
      question: `A 62-year-old man with ischaemic heart disease is admitted with haematemesis. After 1 litre of crystalloid his pulse is 96 per minute, blood pressure 118/72 mmHg and haemoglobin 76 g/L. He has no chest pain. What is the most appropriate transfusion decision?`,
      options: [
        `Transfuse red cells, aiming for a haemoglobin of 100 g/L or more`,
        `Withhold transfusion until the haemoglobin falls below 70 g/L`,
        `Transfuse fresh frozen plasma before red cells`,
        `Transfuse red cells only if he develops chest pain`,
        `Transfuse until the haemoglobin is above 130 g/L`,
      ],
      correctAnswer: 0,
      explanation: `For most patients with UGIB a restrictive threshold of 70 g/L applies, but patients with cardiovascular disease tolerate anaemia poorly because it worsens myocardial ischaemia. ESGE guidance recommends a threshold of about 80 g/L in these patients with a target of 100 g/L or more, so this man should be transfused. Waiting until 70 g/L ignores his coronary disease, and waiting for chest pain is unsafe. Plasma is not indicated without coagulopathy, and transfusing to a high normal haemoglobin is liberal and may increase rebleeding.`,
    },
    {
      id: 'q3',
      question: `At endoscopy, a 58-year-old woman with melaena has a 1.5 cm posterior duodenal ulcer with a raised, pigmented protuberance in its base that is not bleeding. How should this lesion be classified and managed?`,
      options: [
        `Forrest IIc; oral PPI and early discharge`,
        `Forrest III; no endoscopic therapy and early feeding`,
        `Forrest IIb; remove the clot and observe`,
        `Forrest IIa; endoscopic thermal therapy or clips, then high-dose PPI`,
        `Forrest Ib; adrenaline injection alone`,
      ],
      correctAnswer: 3,
      explanation: `A raised pigmented protuberance in the ulcer base is a non-bleeding visible vessel, Forrest IIa, which carries a high rebleeding risk without treatment. It requires endoscopic therapy with thermal coagulation or clips, with or without adrenaline, followed by high-dose PPI for 72 hours. A flat pigmented spot (IIc) or clean base (III) is low risk and is not treated endoscopically. IIb is an adherent clot, and Ib is active oozing; adrenaline injection alone is inadequate for any high-risk lesion.`,
    },
    {
      id: 'q4',
      question: `A 35-year-old man with hepatitis B cirrhosis arrives with massive haematemesis. Pulse is 124 per minute and blood pressure 88/50 mmHg. Two cannulae are in place and blood is being crossmatched. Endoscopy is available in 4 hours. Which drug combination should be started now?`,
      options: [
        `Tranexamic acid and intravenous omeprazole`,
        `Terlipressin and intravenous ceftriaxone`,
        `Propranolol and intravenous ceftriaxone`,
        `Fresh frozen plasma and vitamin K`,
        `Octreotide and tranexamic acid`,
      ],
      correctAnswer: 1,
      explanation: `Suspected variceal bleeding should be treated before endoscopy with a vasoactive drug (terlipressin, octreotide or somatostatin) and antibiotic prophylaxis such as ceftriaxone 1 g daily, which reduces infection, rebleeding and mortality. Tranexamic acid does not reduce mortality and increases venous thromboembolism. Propranolol is used for secondary prophylaxis, not in a hypotensive patient with acute bleeding. Fresh frozen plasma is not recommended because the INR does not reflect coagulation in cirrhosis and plasma raises portal pressure.`,
    },
    {
      id: 'q5',
      question: `A 54-year-old woman with Child-Pugh class C cirrhosis (score 11) is treated with terlipressin, ceftriaxone and band ligation for actively bleeding oesophageal varices. Bleeding stops after banding. She has no contraindications and the hospital offers TIPS. What is the best next step?`,
      options: [
        `Repeat band ligation in 4 weeks only`,
        `Continue terlipressin for 5 days and discharge on propranolol`,
        `Insert a Sengstaken-Blakemore tube for 24 hours`,
        `Refer for surgical portosystemic shunt`,
        `Pre-emptive TIPS within 72 hours of admission`,
      ],
      correctAnswer: 4,
      explanation: `Baveno VII recommends pre-emptive TIPS, ideally within 24 hours and no later than 72 hours, in patients with Child-Pugh C cirrhosis scoring 10–13, or Child B above 7 with active bleeding at endoscopy, because it improves survival in these high-risk patients (García-Pagán trial). Drugs and banding alone carry a high risk of treatment failure in her. Balloon tamponade is a bridge for uncontrolled bleeding, and her bleeding has stopped. Surgical shunts are now reserved for settings without TIPS.`,
    },
    {
      id: 'q6',
      question: `A 70-year-old man presents with large-volume fresh red blood per rectum. Pulse is 118 per minute and blood pressure 92/60 mmHg after resuscitation (shock index above 1). Blood urea is 18 mmol/L with a normal creatinine. Rectal examination shows fresh blood. What is the most important first step?`,
      options: [
        `Upper GI endoscopy to exclude an upper source`,
        `Bowel preparation and colonoscopy`,
        `Technetium-labelled red cell scan`,
        `Emergency subtotal colectomy`,
        `Capsule endoscopy`,
      ],
      correctAnswer: 0,
      explanation: `Haematochezia with shock may come from a brisk upper GI source, and a markedly raised urea with a normal creatinine strongly suggests blood being digested in the upper gut. An OGD should therefore be done first; if negative, CT angiography is the next step. Colonoscopy requires preparation and is unsuitable in an unstable patient. A red cell scan localises poorly and takes time. Surgery before localisation is premature, and capsule endoscopy has no role in acute haemodynamically unstable bleeding.`,
    },
    {
      id: 'q7',
      question: `A 38-year-old man who drank heavily at a party vomited food and bile several times and then vomited about a cupful of fresh blood. He is haemodynamically stable, with no stigmata of chronic liver disease and no chest pain. What is the most likely cause?`,
      options: [
        `Boerhaave syndrome`,
        `Oesophageal varices`,
        `Mallory-Weiss tear`,
        `Dieulafoy lesion`,
        `Posterior duodenal ulcer`,
      ],
      correctAnswer: 2,
      explanation: `Haematemesis that follows repeated non-bloody vomiting or retching is the classic history of a Mallory-Weiss tear at the gastro-oesophageal junction, and most stop spontaneously. Boerhaave syndrome is full-thickness rupture and presents with chest pain, surgical emphysema and sepsis rather than bleeding. Varices are unlikely without signs of liver disease. A Dieulafoy lesion causes massive painless bleeding without preceding retching, and a duodenal ulcer would usually present with melaena and a history of dyspepsia or NSAID use.`,
    },
    {
      id: 'q8',
      question: `A 66-year-old man had endoscopic clipping and adrenaline injection of a spurting posterior duodenal ulcer. Twenty hours later he has fresh melaena, his pulse rises to 120 per minute and haemoglobin falls by 25 g/L. He is resuscitated. What is the most appropriate next step?`,
      options: [
        `Increase the PPI infusion rate and observe`,
        `Start tranexamic acid infusion`,
        `Immediate partial gastrectomy`,
        `Insert a Sengstaken-Blakemore tube`,
        `Repeat endoscopy with a further attempt at haemostasis`,
      ],
      correctAnswer: 4,
      explanation: `This is rebleeding after endoscopic therapy. Guidelines recommend a second endoscopic attempt (for example with an over-the-scope clip) as the next step, proceeding to transcatheter embolisation or surgery if it fails. Increasing the PPI dose does not stop arterial bleeding, and tranexamic acid is ineffective and harmful. Surgery is not the first response to a single rebleed when endoscopy is available, and partial gastrectomy is rarely needed. Balloon tamponade is for variceal bleeding, not a duodenal ulcer.`,
    },
    {
      id: 'q9',
      question: `A 59-year-old woman with endoscopically proven bleeding from a gastric ulcer has had successful endoscopic haemostasis. Rapid urease testing of an antral biopsy taken during the bleed was negative while she was on intravenous PPI. Which statement about further management is correct?`,
      options: [
        `H. pylori is excluded and no further testing is required`,
        `She should have repeat H. pylori testing and repeat endoscopy with biopsies at about 6–8 weeks`,
        `She should have a partial gastrectomy because gastric ulcers rarely heal`,
        `She needs a second-look endoscopy within 24 hours routinely`,
        `She should start empirical eradication therapy and needs no further endoscopy`,
      ],
      correctAnswer: 1,
      explanation: `H. pylori tests taken during acute bleeding and on PPI are prone to false negatives, so a negative result must be repeated later. Gastric ulcers should be biopsied and re-endoscoped at about 6–8 weeks to confirm healing and exclude malignancy. A negative test does not exclude infection. Gastric ulcers usually heal with PPI, so elective gastrectomy is not indicated. Routine second-look endoscopy is not recommended. Empirical eradication without confirming infection, and without repeat endoscopy, risks missing a gastric cancer.`,
    },
    {
      id: 'q10',
      question: `A 72-year-old man who had a drug-eluting coronary stent 3 months ago presents with melaena from a duodenal ulcer, which is treated endoscopically. He takes aspirin and clopidogrel. What is the best plan for his antiplatelet drugs?`,
      options: [
        `Stop both drugs permanently`,
        `Stop both drugs for 6 weeks until the ulcer heals`,
        `Replace both drugs with warfarin`,
        `Continue aspirin and decide on clopidogrel with a cardiologist`,
        `Continue both and add tranexamic acid`,
      ],
      correctAnswer: 3,
      explanation: `A recent coronary stent carries a high risk of stent thrombosis if dual antiplatelet therapy is interrupted, and stent thrombosis is often fatal. Aspirin should be continued or restarted early, since continuing it reduced mortality in the Sung trial, and the management of the second antiplatelet drug must be agreed with a cardiologist. Stopping both drugs, permanently or for weeks, risks thrombosis. Warfarin does not protect a stent and increases bleeding. Tranexamic acid is ineffective in GI bleeding and increases thrombosis.`,
    },
    {
      id: 'q11',
      question: `A 64-year-old man on warfarin for atrial fibrillation presents with haematemesis and shock. His INR is 5.2, and he is still vomiting blood. Which treatment of his anticoagulation is most appropriate alongside resuscitation?`,
      options: [
        `Oral vitamin K 1 mg and repeat the INR tomorrow`,
        `Prothrombin complex concentrate and intravenous vitamin K`,
        `Protamine sulphate`,
        `Tranexamic acid infusion`,
        `Continue warfarin and proceed to endoscopy`,
      ],
      correctAnswer: 1,
      explanation: `Life-threatening bleeding on warfarin requires rapid reversal with prothrombin complex concentrate, which replaces the vitamin K-dependent factors within minutes, together with intravenous vitamin K 5–10 mg to sustain reversal. Fresh frozen plasma is used where PCC is unavailable. Oral low-dose vitamin K is for asymptomatic over-anticoagulation. Protamine reverses heparin, not warfarin. Tranexamic acid does not reduce mortality in GI bleeding, and continuing warfarin in a shocked patient with an INR above 5 is dangerous.`,
    },
    {
      id: 'q12',
      question: `A 28-year-old farmer from a schistosomiasis-endemic area presents with his second episode of haematemesis. He has a large spleen, no jaundice or ascites, normal albumin, bilirubin and INR, and ultrasound shows periportal fibrosis. Endoscopy shows large oesophageal varices. Which statement is correct?`,
      options: [
        `He has decompensated cirrhosis and should be listed for liver transplantation`,
        `He should be given fresh frozen plasma before banding`,
        `Splenectomy alone is the definitive treatment`,
        `Balloon tamponade is the first-line treatment`,
        `His liver function is preserved and he tolerates bleeding and surgery relatively well`,
      ],
      correctAnswer: 4,
      explanation: `Hepatosplenic schistosomiasis causes presinusoidal, non-cirrhotic portal hypertension with periportal fibrosis and preserved liver function, so these patients tolerate bleeding and surgery much better than cirrhotic patients. Management includes praziquantel, endoscopic therapy and beta-blockers, with devascularisation and splenectomy or a selective shunt where endoscopy fails or is unavailable. He does not have decompensated cirrhosis. His coagulation is normal, so plasma is not indicated. Splenectomy alone does not treat varices, and balloon tamponade is only a bridge.`,
    },
    {
      id: 'q13',
      question: `At laparotomy for a bleeding posterior duodenal ulcer after failed endoscopy, the surgeon has opened the duodenum and identified the bleeding vessel in the ulcer base. Which technique is most appropriate?`,
      options: [
        `Three-point ligation of the gastroduodenal artery, then Heineke-Mikulicz closure`,
        `Ligation of the left gastric artery at its origin`,
        `Truncal vagotomy and gastrojejunostomy without control of the ulcer`,
        `Packing of the ulcer and closure of the duodenotomy`,
        `Ligation of the common hepatic artery`,
      ],
      correctAnswer: 0,
      explanation: `A posterior duodenal ulcer bleeds from the gastroduodenal artery. The standard operation is under-running with sutures above and below the vessel and a U-stitch to control the transverse pancreatic branch, avoiding deep medial bites that may catch the common bile duct, followed by transverse (Heineke-Mikulicz) closure to avoid stenosis. The left gastric artery supplies the lesser curve, not the duodenum. Vagotomy without controlling the vessel leaves the bleeding untreated, packing is unreliable, and common hepatic ligation is unnecessary and risky.`,
    },
    {
      id: 'q14',
      question: `A 75-year-old woman has recurrent massive painless rectal bleeding. CT angiography is not available and colonoscopy could not identify a source because of blood throughout the colon. At laparotomy, the small bowel contains no blood and on-table colonoscopy fails to localise the source. She continues to bleed. What operation is most appropriate?`,
      options: [
        `Left hemicolectomy, assuming sigmoid diverticular bleeding`,
        `Right hemicolectomy, assuming angiodysplasia`,
        `Subtotal colectomy with end ileostomy`,
        `Closure of the abdomen and transfer for angiography`,
        `Defunctioning loop ileostomy`,
      ],
      correctAnswer: 2,
      explanation: `When colonic bleeding cannot be localised despite on-table colonoscopy, and the small bowel is clear, the correct operation in a continuing bleeder is subtotal colectomy, usually with end ileostomy in an unstable elderly patient. Blind segmental resection based on a presumed cause, left or right, carries unacceptably high rates of rebleeding and death. Closing and transferring a patient who is still bleeding is dangerous, and a defunctioning ileostomy does not stop colonic bleeding.`,
    },
    {
      id: 'q15',
      question: `A 14-year-old schoolboy has had three episodes of painless passage of maroon blood per rectum over a year, requiring transfusion. OGD and colonoscopy are normal each time. What is the most appropriate next investigation if available?`,
      options: [
        `Barium enema`,
        `Repeat colonoscopy after better bowel preparation only`,
        `Mesenteric catheter angiography when he is not bleeding`,
        `Technetium-99m pertechnetate scan`,
        `Laparotomy and right hemicolectomy`,
      ],
      correctAnswer: 3,
      explanation: `Recurrent painless maroon bleeding in a young person with normal OGD and colonoscopy is typical of a bleeding Meckel's diverticulum, whose ectopic gastric mucosa takes up technetium-99m pertechnetate. Capsule endoscopy or CT enterography are alternatives in small bowel bleeding. Barium enema does not examine the small bowel. Repeating colonoscopy alone is unlikely to help after three normal studies. Angiography needs active bleeding, and blind right hemicolectomy is inappropriate; the diverticulum and adjacent ileum are excised.`,
    },
    {
      id: 'q16',
      question: `A 2-year-old boy is brought with sudden passage of a large amount of painless dark red blood per rectum. He is pale, with a pulse of 160 per minute and capillary refill of 4 seconds; blood pressure is normal. What is the most important immediate action?`,
      options: [
        `Reassure the mother because his blood pressure is normal`,
        `Arrange an urgent barium meal and follow-through`,
        `Give tranexamic acid and observe`,
        `Give a 10–20 mL/kg fluid bolus, reassess and arrange blood for transfusion`,
        `Proceed immediately to laparotomy without resuscitation`,
      ],
      correctAnswer: 3,
      explanation: `Children maintain their blood pressure until very late, and hypotension is a pre-terminal sign. Marked tachycardia and prolonged capillary refill mean he is in shock and needs immediate resuscitation with a 10–20 mL/kg crystalloid bolus and blood at 10–15 mL/kg. A Meckel's diverticulum is the likely cause. Reassurance based on a normal blood pressure is a dangerous error. Barium studies are not appropriate in acute bleeding, tranexamic acid is not indicated, and surgery should follow resuscitation.`,
    },
    {
      id: 'q17',
      question: `A 47-year-old man with known alcoholic cirrhosis has uncontrolled variceal bleeding despite terlipressin and two attempts at band ligation. TIPS is not available on site, and transfer will take several hours. What is the best bridging measure?`,
      options: [
        `Sengstaken-Blakemore tube with the airway protected`,
        `Liberal transfusion to a haemoglobin above 120 g/L`,
        `High-dose intravenous PPI infusion`,
        `Fresh frozen plasma to normalise the INR`,
        `Emergency splenectomy`,
      ],
      correctAnswer: 0,
      explanation: `Balloon tamponade with a Sengstaken-Blakemore or Minnesota tube (or a self-expanding oesophageal stent where available) is the bridge to definitive treatment such as rescue TIPS when drugs and banding fail. It should be inserted with the airway protected and removed within about 24 hours. Liberal transfusion raises portal pressure and worsens rebleeding. PPIs do not control variceal bleeding. Plasma is not recommended, and splenectomy alone does not stop bleeding from oesophageal varices.`,
    },
    {
      id: 'q18',
      question: `A 68-year-old woman presents with crampy left iliac fossa pain followed a few hours later by passage of bloody diarrhoea. She has hypertension and peripheral vascular disease. She is haemodynamically stable with mild left-sided tenderness. What is the most likely diagnosis?`,
      options: [
        `Diverticular bleeding`,
        `Ischaemic colitis`,
        `Angiodysplasia of the caecum`,
        `Bleeding haemorrhoids`,
        `Meckel's diverticulum`,
      ],
      correctAnswer: 1,
      explanation: `Crampy abdominal pain followed by bloody diarrhoea in an elderly patient with vascular disease is the classic presentation of ischaemic colitis, which commonly affects the watershed areas at the splenic flexure and rectosigmoid. Diverticular bleeding and angiodysplasia are typically painless large-volume bleeds. Haemorrhoids cause bright red bleeding on defaecation without abdominal pain. A Meckel's diverticulum is a cause of painless bleeding in children and young adults, not of pain and bloody diarrhoea in a 68-year-old.`,
    },
    {
      id: 'q19',
      question: `A 65-year-old man with a ruptured abdominal aortic aneurysm repaired with a Dacron graft 5 years ago presents with a brief episode of haematemesis and melaena that has stopped. He is stable. What is the most appropriate next investigation?`,
      options: [
        `Discharge and outpatient endoscopy in 2 weeks`,
        `Barium meal`,
        `Abdominal ultrasound`,
        `Technetium-labelled red cell scan`,
        `Urgent endoscopy and CT angiography`,
      ],
      correctAnswer: 4,
      explanation: `GI bleeding in a patient with a previous aortic graft is an aortoenteric fistula until proven otherwise. The first, self-limiting herald bleed is often followed by catastrophic haemorrhage, so urgent investigation with endoscopy (examining as far as the third and fourth parts of the duodenum) and CT angiography is required, with early vascular surgical involvement. Delayed outpatient endoscopy risks death. A barium meal or ultrasound will not reliably show the fistula, and red cell scintigraphy needs active bleeding and localises poorly.`,
    },
    {
      id: 'q20',
      question: `A 60-year-old woman is admitted with acute UGIB. A junior doctor proposes giving 1 g of intravenous tranexamic acid followed by an infusion, citing its benefit in trauma. What does the current evidence show?`,
      options: [
        `It halves mortality from GI bleeding`,
        `It reduces rebleeding and should be given to all patients`,
        `It does not reduce death and increases venous thromboembolic events`,
        `It is beneficial only in variceal bleeding`,
        `It is safe and effective if given within 3 hours of onset`,
      ],
      correctAnswer: 2,
      explanation: `The HALT-IT trial randomised over 12,000 patients with GI bleeding to high-dose intravenous tranexamic acid or placebo. There was no reduction in death due to bleeding, and venous thromboembolic events (deep vein thrombosis and pulmonary embolism) increased. Tranexamic acid should therefore not be used routinely. The benefit within 3 hours seen in trauma (CRASH-2) did not translate to GI bleeding. No subgroup, including patients with suspected variceal bleeding, showed clear benefit, and it has no proven role in preventing rebleeding.`,
    },
    {
      id: 'q21',
      question: `A 45-year-old woman with acute UGIB has a GBS of 13 and is resuscitated and stable. The endoscopy unit offers a list in 5 hours or one at 16 hours from presentation. What does the best evidence suggest about timing?`,
      options: [
        `Endoscopy within 6 hours reduces 30-day mortality in this group`,
        `Endoscopy should be delayed for 48 hours to allow PPI to act`,
        `Endoscopy is unnecessary if she remains stable`,
        `Endoscopy must be performed within 1 hour of arrival`,
        `Endoscopy within 24 hours is appropriate; urgent endoscopy within 6 hours does not reduce mortality`,
      ],
      correctAnswer: 4,
      explanation: `In the trial by Lau and colleagues, patients with a GBS of 12 or more who had endoscopy within 6 hours had no lower 30-day mortality than those endoscoped at 6–24 hours. Guidelines therefore recommend endoscopy within 24 hours after resuscitation, so either list is acceptable, provided she stays stable. Delaying for 48 hours exceeds guidance, and a high GBS predicts the need for intervention, so endoscopy is required. Endoscopy within an hour risks scoping an incompletely resuscitated patient.`,
    },
    {
      id: 'q22',
      question: `A 71-year-old man with known sigmoid and right colonic diverticular disease is admitted with a moderate painless rectal bleed that has stopped. He is stable, with an Oakland score of 12, and needs a plan. What is the most appropriate investigation?`,
      options: [
        `Immediate mesenteric catheter angiography`,
        `Emergency laparotomy`,
        `Inpatient colonoscopy on the next available list`,
        `Discharge without investigation`,
        `Capsule endoscopy as the first test`,
      ],
      correctAnswer: 2,
      explanation: `The BSG guideline recommends that stable patients with a major LGIB (Oakland score above 8) are admitted for colonoscopy on the next available list. Colonoscopy can identify and treat diverticular stigmata and exclude neoplasia. Catheter angiography is for unstable patients with active bleeding shown on CTA, and his bleeding has stopped. Laparotomy is not indicated in a stable patient. Discharge is reserved for an Oakland score of 8 or less, and capsule endoscopy is used only after negative upper and lower examinations.`,
    },
    {
      id: 'q23',
      question: `A 34-year-old woman at 16 weeks of gestation with hyperemesis gravidarum develops haematemesis after a day of persistent vomiting. She is tachycardic but normotensive and the haematemesis continues. Which statement about her management is correct?`,
      options: [
        `Endoscopy is absolutely contraindicated in pregnancy`,
        `Endoscopy is safe when clearly indicated and should not be withheld because of pregnancy`,
        `Terlipressin is the drug of choice to control bleeding in pregnancy`,
        `She should be managed supine and flat throughout`,
        `PPIs are contraindicated throughout pregnancy`,
      ],
      correctAnswer: 1,
      explanation: `Endoscopy is safe in pregnancy when there is a clear indication, such as continuing haematemesis, and should be performed with obstetric involvement; the likely diagnosis is a Mallory-Weiss tear. Pregnancy is not an absolute contraindication. Terlipressin is contraindicated because it causes uterine contraction and placental ischaemia. Later in pregnancy the patient should be tilted to the left to avoid aortocaval compression rather than kept flat. PPIs are considered acceptable in pregnancy when indicated.`,
    },
    {
      id: 'q24',
      question: `A 58-year-old man on hydrochlorothiazide and atenolol presents with three episodes of melaena. His pulse is 78 per minute and blood pressure 104/66 mmHg; he is cool peripherally, his capillary refill is 4 seconds and his lactate is 4.2 mmol/L. Which interpretation is most appropriate?`,
      options: [
        `He is in significant shock masked by beta-blockade and needs urgent resuscitation`,
        `His normal pulse excludes significant blood loss`,
        `He has a GBS of 0 and can be discharged`,
        `He is dehydrated from the diuretic and needs only oral fluids`,
        `The raised lactate is due to atenolol`,
      ],
      correctAnswer: 0,
      explanation: `Beta-blockers blunt the tachycardic response to haemorrhage, so a normal pulse can be dangerously reassuring. Cool peripheries, prolonged capillary refill, a borderline systolic pressure and a raised lactate show tissue hypoperfusion from significant blood loss, and he needs urgent resuscitation and early endoscopy. His pulse does not exclude major bleeding. Melaena and a systolic pressure near 100 mmHg score points on the GBS, so his score is not zero. The lactate reflects hypoperfusion, not atenolol or simple dehydration.`,
    },
    {
      id: 'q25',
      question: `A 63-year-old man with recurrent melaena and iron deficiency anaemia has had normal OGD and colonoscopy twice. He has no obstructive symptoms. Capsule endoscopy shows several jejunal angiodysplasias, one with fresh blood. What is the most appropriate treatment?`,
      options: [
        `Segmental resection of the entire jejunum`,
        `Lifelong tranexamic acid`,
        `Repeat capsule endoscopy in 1 year only`,
        `Device-assisted enteroscopy with argon plasma coagulation`,
        `Truncal vagotomy and pyloroplasty`,
      ],
      correctAnswer: 3,
      explanation: `Angiodysplasia is the commonest cause of small bowel bleeding in patients over 40 years of age. When capsule endoscopy identifies the lesion, device-assisted (balloon) enteroscopy allows treatment with argon plasma coagulation, with iron replacement as supportive care. Resecting the whole jejunum is excessive for multiple small lesions treatable endoscopically. Tranexamic acid has no proven role and increases thrombosis. Surveillance alone leaves an actively bleeding lesion untreated, and vagotomy is an acid-reducing operation irrelevant to small bowel vascular lesions.`,
    },
  ],
};

export default article;
