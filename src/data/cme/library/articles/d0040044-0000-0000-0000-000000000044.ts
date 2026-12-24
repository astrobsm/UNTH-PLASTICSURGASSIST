import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Acute Pancreatitis: Diagnosis, Severity Assessment and Management from Resuscitation to Intervention`,

  overview: `Acute pancreatitis is one of the commonest reasons a surgical registrar is called to the emergency room with "severe epigastric pain", and one of the conditions in which early decisions most clearly change outcome. Most patients have a mild, self-limiting illness that settles within a week with fluids, analgesia and early feeding. A minority, roughly one in five, develop necrosis of the gland or the surrounding fat, and a smaller group develop persistent organ failure. It is in this group that almost all deaths occur, either early, from a systemic inflammatory storm and multiple organ dysfunction in the first one to two weeks, or late, from infected necrosis and sepsis weeks into the illness.

Over the last two decades the management of acute pancreatitis has changed more than that of almost any other general surgical emergency. The old practice of early laparotomy and necrosectomy has been replaced by a deliberately conservative approach, built on landmark randomised trials: goal-directed rather than aggressive fluid resuscitation, enteral rather than parenteral nutrition, no prophylactic antibiotics, endoscopic retrograde cholangiopancreatography (ERCP) only for cholangitis or persisting obstruction, same-admission cholecystectomy for mild gallstone pancreatitis, and a "step-up" approach to infected necrosis in which drainage comes first and necrosectomy is postponed and performed by minimally invasive routes whenever possible. The language has also been standardised by the 2012 revision of the Atlanta classification, which every candidate must be able to use precisely.

This lecture covers definitions and diagnostic criteria, epidemiology and aetiology (with attention to causes that matter in West Africa, such as biliary ascariasis, alcohol and drug-related disease in people living with HIV), applied anatomy and pathophysiology, the revised Atlanta classification and its local collections, clinical features and differential diagnosis, investigations and their interpretation, severity prediction, the management of the first 72 hours, the management of gallstone pancreatitis, local and systemic complications and the principles of intervention, special groups (children, pregnant women and the elderly), prognosis and follow-up, and practice in a resource-limited setting where lipase assays, CT scanning, intensive care beds and interventional radiology may all be scarce.

The core is pitched at the MBBS final examination, where candidates are expected to diagnose acute pancreatitis, list its causes, assess severity and describe initial management. The additional material on the revised Atlanta classification, the evidence from the major trials, the management of necrotising pancreatitis and the step-up approach is what senior residents need for the Part II (fellowship) examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria, where long cases, vivas and essays on this subject are perennial.`,

  learningObjectives: [
    `Define acute pancreatitis and apply the two-of-three diagnostic criteria, recognising when imaging is and is not needed to make the diagnosis.`,
    `List the causes of acute pancreatitis, explain the mechanism of gallstone, alcohol, hypertriglyceridaemic and post-ERCP pancreatitis, and plan the investigation of an apparently idiopathic attack.`,
    `Classify an attack using the revised Atlanta classification, including the definitions of organ failure (modified Marshall score), the three severity grades and the four types of local collection.`,
    `Use clinical scores (Ranson, Glasgow-Imrie, BISAP, APACHE II), simple bedside markers and the CT severity index to predict and monitor severity, and state their limitations.`,
    `Manage the first 72 hours: goal-directed fluid resuscitation, analgesia, oxygen, early oral or enteral nutrition and appropriate use of antibiotics, and identify patients who need high-dependency or intensive care.`,
    `State the indications and timing of ERCP and cholecystectomy in gallstone pancreatitis.`,
    `Describe the natural history of necrotising pancreatitis and the step-up approach to infected necrosis, including the indications for and techniques of drainage and necrosectomy.`,
    `Recognise and manage local and systemic complications, including pseudocyst, walled-off necrosis, haemorrhage from pseudoaneurysm, splenic vein thrombosis and abdominal compartment syndrome.`,
    `Adapt management to children, pregnant women, the elderly and to practice in hospitals with limited laboratory, imaging and critical care facilities.`,
  ],

  sections: [
    {
      title: `Definitions and Diagnostic Criteria`,
      content: `**Acute pancreatitis** is an acute inflammatory process of the pancreas, with variable involvement of peripancreatic tissues and remote organ systems, in which the gland usually returns to normal structure and function once the cause is removed. This distinguishes it from **chronic pancreatitis**, in which there is progressive, irreversible fibrosis with permanent loss of exocrine and endocrine function. The two overlap: repeated attacks of acute pancreatitis can progress to chronic disease, and patients with chronic pancreatitis can suffer acute exacerbations.

The diagnosis is made when **two of the following three** criteria are met:

1. Abdominal pain consistent with acute pancreatitis: acute onset of persistent, severe epigastric pain, often radiating to the back.
2. Serum lipase (or amylase) activity at least three times the upper limit of normal.
3. Characteristic findings of acute pancreatitis on contrast-enhanced CT, MRI or transabdominal ultrasound.

In practice, a patient with typical pain and a lipase above three times normal has acute pancreatitis and does **not** need a CT scan to confirm it. Imaging is needed for diagnosis only when the pain is typical but the enzymes are below the threshold (for example, a patient who presents several days after onset, when amylase has already fallen), or when the enzymes are raised but the clinical picture is atypical and another surgical emergency must be excluded.`,
      subsections: [
        {
          title: `Related terms used in the revised Atlanta scheme`,
          content: `- **Interstitial oedematous pancreatitis**: diffuse (occasionally localised) enlargement of the gland due to inflammatory oedema, with homogeneous enhancement on contrast CT. It accounts for most cases and usually resolves within a week.
- **Necrotising pancreatitis**: necrosis of pancreatic parenchyma, peripancreatic tissue, or both. Peripancreatic necrosis alone is less common and carries a better prognosis than parenchymal necrosis, but a worse prognosis than interstitial disease.
- **Organ failure**: a score of 2 or more for one of three organ systems (respiratory, renal, cardiovascular) on the modified Marshall scoring system.
- **Transient organ failure** resolves within 48 hours; **persistent organ failure** lasts longer than 48 hours and defines severe acute pancreatitis.
- **Local complications**: peripancreatic fluid collections and necrosis, and the less common gastric outlet dysfunction, splenic and portal vein thrombosis and colonic necrosis.
- **Systemic complication**: exacerbation of pre-existing comorbidity (such as coronary disease or chronic lung disease) precipitated by the attack. This is distinguished from organ failure.`,
        },
        {
          title: `Phases of the disease`,
          content: `The revised Atlanta classification recognises two overlapping phases, and this concept explains why the causes of death and the decisions needed differ with time.

- The **early phase** usually lasts about the first week. It is driven by the host's systemic response to pancreatic injury: cytokine release, the systemic inflammatory response syndrome (SIRS), capillary leak and, in severe cases, organ failure. Severity in this phase is defined clinically, by the presence and duration of organ failure, not by the morphology seen on CT.
- The **late phase** occurs only in patients with moderately severe or severe disease and may last weeks to months. It is characterised by persisting systemic signs of inflammation or by local complications: maturation of collections, infection of necrosis, bleeding and fistulation. Decisions in this phase depend on morphology, so imaging becomes central.`,
        },
      ],
    },
    {
      title: `Epidemiology and Aetiology`,
      content: `Acute pancreatitis is one of the leading gastrointestinal causes of hospital admission worldwide. Population-based studies from Europe, North America and Asia report incidences in the order of 30–40 per 100 000 people per year, and the incidence has risen over recent decades, partly because of increasing obesity and gallstone disease and partly because enzyme testing is now routine in patients with abdominal pain. About four in five attacks are mild. Overall mortality is low (in most modern series in the low single figures per hundred admissions), but it rises steeply in patients with persistent organ failure and infected necrosis.

Reliable population-based figures for Nigeria and West Africa do not exist. Published hospital series from Nigerian and other West African teaching hospitals are small, and acute pancreatitis has traditionally been regarded as less common than in Western countries. Much of that apparent difference is probably under-diagnosis: serum lipase is not universally available, amylase may not be requested in a patient whose pain is attributed to "peptic ulcer disease" or typhoid, and CT is expensive and often delayed. Gallstone disease, once thought rare in Africans, is now diagnosed far more often since abdominal ultrasound became widely available, and alcohol (including locally brewed spirits and palm wine) is a recognised cause. The clinician in our setting should therefore keep a low threshold for requesting enzymes in any adult with severe upper abdominal pain.`,
      subsections: [
        {
          title: `Causes of acute pancreatitis`,
          content: `| Category | Examples | Comment |
| --- | --- | --- |
| Biliary | Gallstones, microlithiasis and biliary sludge | Commonest cause in most series; small stones (under 5 mm) are most dangerous because they pass into the common bile duct |
| Toxic | Alcohol; scorpion venom; organophosphates | Alcohol usually after years of heavy intake; a single binge rarely causes a first attack |
| Metabolic | Hypertriglyceridaemia (usually above 11.3 mmol/L, i.e. 1000 mg/dL); hypercalcaemia | Look for uncontrolled diabetes, alcohol, pregnancy, oestrogens; primary hyperparathyroidism |
| Iatrogenic | Post-ERCP; post-operative (upper abdominal and cardiac surgery) | Post-ERCP pancreatitis complicates a few per cent of ERCPs |
| Drugs | Azathioprine, 6-mercaptopurine, valproate, didanosine, pentamidine, L-asparaginase, thiazides, furosemide, oestrogens, tetracyclines, sulphonamides, corticosteroids | Diagnosis of exclusion; re-challenge is the only proof and is rarely justified |
| Mechanical or anatomical | Pancreas divisum, ampullary or pancreatic tumour, intraductal papillary mucinous neoplasm (IPMN), choledochal cyst, sphincter of Oddi dysfunction | Consider neoplasm in any patient over 40 with an unexplained first attack |
| Infective and parasitic | Mumps, coxsackie B, cytomegalovirus, HIV, hepatitis viruses; Ascaris lumbricoides in the biliary tree | Biliary ascariasis is an important cause in endemic tropical areas, especially in children |
| Trauma | Blunt epigastric trauma (bicycle handlebar, steering wheel, assault); penetrating injury | The neck of the pancreas is crushed against the vertebral column |
| Genetic | PRSS1, SPINK1, CFTR, CTRC mutations | Suspect in children and young adults with recurrent attacks or a family history |
| Autoimmune | Type 1 (IgG4-related) and type 2 autoimmune pancreatitis | Usually presents with a mass or obstructive jaundice rather than a classic acute attack |
| Vascular and other | Ischaemia after cardiopulmonary bypass, vasculitis, hypothermia, pregnancy | Often multifactorial |
| Idiopathic | No cause after full evaluation | Should fall to a minority of cases after thorough investigation |

The familiar mnemonic **GET SMASHED** (Gallstones, Ethanol, Trauma, Steroids, Mumps and other infections, Autoimmune, Scorpion venom, Hypercalcaemia and Hypertriglyceridaemia, ERCP, Drugs) is useful for recall, but it gives no sense of relative frequency. In examinations, always lead with gallstones and alcohol, which together account for most cases.`,
        },
        {
          title: `Mechanisms of the common causes`,
          content: `**Gallstones.** Opie's classical observations led to two theories that are still taught. The "common channel" theory proposes that a stone impacted at the ampulla allows bile to reflux into the pancreatic duct; the "duct obstruction" theory proposes that transient obstruction of pancreatic outflow, with continued secretion, raises intraductal pressure and triggers intracellular activation of enzymes. Most gallstone attacks are caused by small stones passing through the ampulla; the stone is often recovered from the stool or is no longer in the duct by the time imaging is performed. This is why most patients do not need ERCP.

**Alcohol.** Ethanol sensitises acinar cells to injury, increases the protein content and viscosity of pancreatic juice (with protein plugs in small ducts), causes sphincter of Oddi dysfunction, and generates toxic metabolites (acetaldehyde and fatty acid ethyl esters). Because only a minority of heavy drinkers ever develop pancreatitis, cofactors such as smoking and genetic susceptibility are important. Many patients labelled "acute alcoholic pancreatitis" already have underlying chronic pancreatitis.

**Hypertriglyceridaemia.** Pancreatic lipase hydrolyses excess triglyceride into free fatty acids, which are directly toxic to acinar and endothelial cells. The risk becomes substantial above 11.3 mmol/L. Serum may look lactescent, and very high triglyceride levels can interfere with amylase assays, giving a falsely normal result.

**Hypercalcaemia.** Calcium promotes premature trypsinogen activation and may cause calcium deposition in ducts. Primary hyperparathyroidism is the usual underlying cause.

**Post-ERCP pancreatitis.** Mechanical and hydrostatic injury to the papilla and pancreatic duct during cannulation and contrast injection. Risk factors include female sex, younger age, suspected sphincter of Oddi dysfunction, difficult cannulation and pancreatic duct injection. Rectal indomethacin or diclofenac 100 mg given immediately before or after the procedure reduces the risk (shown for indomethacin in a landmark randomised trial in 2012), and a temporary pancreatic duct stent is used in high-risk cases. Generous peri-procedural hydration with Ringer's lactate, in patients who can tolerate it, gives further protection. The best prevention of all is to avoid diagnostic ERCP when MRCP or EUS can answer the question.`,
        },
        {
          title: `Investigating an apparently idiopathic attack`,
          content: `A label of "idiopathic" pancreatitis should be earned, not assumed. After a first attack with no obvious cause:

1. Repeat the abdominal ultrasound once the acute illness has settled, because oedema, ileus and gas commonly hide gallstones on the admission scan.
2. Measure fasting serum triglycerides (after recovery as well as at admission) and serum calcium corrected for albumin.
3. Take a careful drug history, including traditional and herbal remedies, and ask directly and repeatedly about alcohol.
4. In patients over 40 years, obtain pancreatic protocol CT or MRI to look for a small tumour or IPMN obstructing the duct.
5. Proceed to endoscopic ultrasound (EUS), the most sensitive test for microlithiasis, sludge and small ampullary or pancreatic lesions, and MRCP with secretin where available to assess duct anatomy (for example pancreas divisum).
6. In young patients with recurrent attacks, consider genetic testing and sweat testing for cystic fibrosis.

Many patients with "idiopathic" recurrent pancreatitis turn out to have biliary microlithiasis, which is why some surgeons offer cholecystectomy after recurrent unexplained attacks even when no stones are seen; this is a reasonable but debated practice.`,
        },
      ],
    },
    {
      title: `Applied Anatomy and Physiology`,
      content: `The pancreas is a retroperitoneal organ lying across the posterior abdominal wall at the level of the first and second lumbar vertebrae. It is divided into head (within the C-loop of the duodenum, with the uncinate process hooking behind the superior mesenteric vessels), neck (anterior to the portal vein confluence), body (crossing the aorta and left kidney behind the lesser sac) and tail (reaching the splenic hilum in the splenorenal ligament).

Several anatomical relationships explain the clinical behaviour of acute pancreatitis:

- The gland lies behind the **lesser sac**, so exudate and necrosis commonly collect there, displacing the stomach forwards; this is why large collections are drained through the posterior gastric wall.
- Inflammatory fluid tracks along retroperitoneal planes into the **anterior pararenal spaces**, the transverse mesocolon and the root of the small bowel mesentery, and down the paracolic gutters. Blood-stained fluid tracking to the flanks and around the umbilicus produces the Grey Turner and Cullen signs.
- The **splenic vein** runs along the posterior surface of the body and tail and is prone to thrombosis, causing left-sided (sinistral) portal hypertension and isolated gastric varices.
- The **splenic, gastroduodenal and pancreaticoduodenal arteries** are bathed in enzyme-rich exudate and may form pseudoaneurysms that bleed into collections, the gut or the peritoneum.
- The **left retroperitoneum** behind the descending colon provides an extraperitoneal route for percutaneous drainage and video-assisted retroperitoneal debridement.
- The **diaphragm** is close above, explaining left pleural effusions and basal atelectasis.
- The **common bile duct** runs through or behind the head of the pancreas to join the main pancreatic duct (of Wirsung) at the ampulla of Vater in most people, providing the "common channel".`,
      subsections: [
        {
          title: `Ductal anatomy and pancreas divisum`,
          content: `The dorsal and ventral pancreatic buds fuse in the seventh week of embryonic life. Normally the main duct (Wirsung) drains most of the gland through the major papilla with the bile duct, while the accessory duct (Santorini) drains part of the head through the minor papilla. In **pancreas divisum** the ducts fail to fuse, so most of the gland drains through the small minor papilla. It is the commonest congenital variant of pancreatic anatomy and is usually asymptomatic, but it may contribute to recurrent pancreatitis, particularly in combination with genetic mutations. **Annular pancreas**, in which a ring of pancreatic tissue encircles the second part of the duodenum, is a cause of duodenal obstruction in neonates and occasionally of pancreatitis in adults.`,
        },
        {
          title: `Exocrine physiology and its safeguards`,
          content: `Acinar cells synthesise digestive enzymes, most of them as inactive precursors (zymogens) stored in granules: trypsinogen, chymotrypsinogen, proelastase, procarboxypeptidase and prophospholipase A2, whereas amylase and lipase are secreted in active form. Duct cells secrete a bicarbonate-rich fluid under the control of secretin, while cholecystokinin stimulates enzyme release. Normally trypsinogen is activated only in the duodenum, by enterokinase on the brush border, and trypsin then activates the other zymogens.

The pancreas protects itself by several mechanisms: storage as zymogens, segregation of zymogens from lysosomal enzymes within the cell, the presence of **pancreatic secretory trypsin inhibitor** (encoded by SPINK1), autolysis of prematurely activated trypsin, low intracellular calcium, and rapid flushing of secretions through an unobstructed duct. Genetic mutations that weaken these safeguards (gain-of-function PRSS1 mutations, which make trypsin resistant to autolysis; loss-of-function SPINK1 mutations) explain hereditary pancreatitis and show that inappropriate trypsin activation lies at the heart of the disease.`,
        },
      ],
    },
    {
      title: `Pathophysiology`,
      content: `Whatever the initiating cause, acute pancreatitis follows a common pathway that can be thought of in three stages: injury within the acinar cell, local inflammation, and the systemic response.

1. Acinar cell injury. The trigger (duct obstruction, alcohol, hypertriglyceridaemia, hypercalcaemia, trauma) disturbs intracellular calcium signalling. Sustained rises in cytosolic calcium cause zymogen granules to fuse with lysosomes (co-localisation), and the lysosomal enzyme cathepsin B activates trypsinogen to trypsin inside the cell. Secretion is blocked at the apical membrane, so activated enzymes are released into the interstitium. Mitochondrial injury depletes ATP and pushes the cell towards necrosis rather than the less inflammatory process of apoptosis.
2. Local inflammation. Activated enzymes (trypsin, elastase, phospholipase A2 and lipase) digest the gland and surrounding fat. Damaged acinar cells release damage-associated molecular patterns and chemokines that recruit neutrophils and macrophages, which amplify the injury. Elastase damages vessel walls, causing haemorrhage; lipase digests peripancreatic fat, releasing fatty acids that bind calcium (saponification, seen at operation as chalky white fat necrosis). Microcirculatory failure, with vasospasm, microthrombosis and capillary leak, converts oedematous inflammation into necrosis.
3. The systemic response. Cytokines (interleukin-1, interleukin-6, tumour necrosis factor alpha, interleukin-8) and other mediators enter the circulation, producing SIRS. Endothelial injury causes massive capillary leak with third-space losses into the retroperitoneum, bowel wall and peritoneal cavity, resulting in hypovolaemia, haemoconcentration and pre-renal failure. Lung injury (acute respiratory distress syndrome) arises from circulating phospholipase A2 damaging surfactant, neutrophil sequestration and pulmonary capillary leak. Disseminated intravascular coagulation, myocardial depression and encephalopathy may follow.`,
      subsections: [
        {
          title: `Why necrosis becomes infected`,
          content: `Necrotic tissue is avascular, so it cannot be reached by host defences or antibiotics carried in the blood. Infection usually develops in the second to fourth weeks, mainly through **bacterial translocation** from the gut: ileus, mucosal ischaemia and loss of the gut barrier allow enteric organisms (Escherichia coli, Klebsiella, Enterococcus and other Gram-negative organisms) to reach the necrosis through lymphatics and the bloodstream, or by direct spread from the colon. Prolonged broad-spectrum antibiotic use and parenteral nutrition increase the risk of fungal and multidrug-resistant infection. This biology underpins three cornerstones of modern management: early enteral feeding to protect the gut barrier, avoidance of prophylactic antibiotics, and delayed intervention once necrosis has become walled off.`,
        },
        {
          title: `The two peaks of mortality`,
          content: `Deaths in acute pancreatitis cluster in two periods. **Early deaths**, in the first one to two weeks, result from SIRS and multiple organ failure, often in patients who arrive late and under-resuscitated. **Late deaths**, from the third week onwards, are mostly caused by infected necrosis, sepsis and its complications (bleeding, fistula, recurrent organ failure). Many recent series report a growing share of deaths in the early phase, as late septic deaths have fallen with better management of necrosis. The practical message is that the first 24–72 hours of resuscitation and monitoring matter as much as any later operation.`,
        },
      ],
    },
    {
      title: `Classification: The Revised Atlanta Scheme`,
      content: `The original Atlanta classification of 1992 was widely used but its terms (such as "phlegmon" and "pancreatic abscess") were applied inconsistently. An international consensus revised it in 2012, and the revised Atlanta classification is now the language of trials, guidelines and examinations. It classifies the attack in two ways: by **severity** (based on organ failure and complications) and by **morphology** (interstitial or necrotising, and the type of collection). An alternative, the determinant-based classification, uses local determinants (necrosis, sterile or infected) and systemic determinants (organ failure, transient or persistent) to grade disease as mild, moderate, severe or critical; "critical" pancreatitis is infected necrosis combined with persistent organ failure, the group with the highest mortality.`,
      subsections: [
        {
          title: `Severity grades`,
          content: `| Grade | Definition | Typical course |
| --- | --- | --- |
| Mild | No organ failure; no local or systemic complications | Usually discharged within a week; mortality very rare; imaging seldom needed |
| Moderately severe | Transient organ failure (resolving within 48 hours) and/or local complications and/or exacerbation of comorbid disease | Longer stay; may need intervention for collections; mortality low |
| Severe | Persistent organ failure (more than 48 hours), single or multiple | Prolonged critical care; high mortality, especially with infected necrosis |

Two points are commonly misunderstood. First, severity grade is assigned in retrospect: on admission you can only **predict** severity, because you do not know whether organ failure will resolve within 48 hours. Second, necrosis on CT does not by itself make the attack "severe"; a patient with necrosis but no organ failure has moderately severe pancreatitis.`,
        },
        {
          title: `The determinant-based classification`,
          content: `Published in the same year as the revised Atlanta scheme, the determinant-based classification grades severity on the two factors that most clearly determine death: necrosis (and whether it is infected) and organ failure (and whether it persists).

| Grade | Definition |
| --- | --- |
| Mild | No (peri)pancreatic necrosis and no organ failure |
| Moderate | Sterile necrosis and/or transient organ failure |
| Severe | Infected necrosis or persistent organ failure |
| Critical | Infected necrosis and persistent organ failure together |

The main difference from the revised Atlanta scheme is that infected necrosis on its own makes an attack severe, and the combination of infected necrosis with persistent organ failure is singled out as "critical", the group with the highest mortality. Fellowship candidates should know that both systems exist, that they agree closely in practice, and that the revised Atlanta classification is the one used in most trials and guidelines.`,
        },
        {
          title: `Organ failure: the modified Marshall score`,
          content: `| Organ system | Score 0 | Score 1 | Score 2 | Score 3 | Score 4 |
| --- | --- | --- | --- | --- | --- |
| Respiratory (PaO2/FiO2) | above 400 | 301–400 | 201–300 | 101–200 | 101 or less |
| Renal (serum creatinine, µmol/L) | 134 or less | 135–169 | 170–310 | 311–439 | above 439 |
| Cardiovascular (systolic BP, mmHg) | above 90 | below 90, fluid responsive | below 90, not fluid responsive | below 90, pH below 7.3 | below 90, pH below 7.2 |

A score of **2 or more** in any system defines organ failure. In patients with pre-existing chronic renal failure, the score reflects deterioration from baseline. Where arterial blood gases are not available, the guidance accompanying the classification allows the PaO2/FiO2 ratio to be estimated from the oxygen being given; in a ward without blood gas analysis, a rising oxygen requirement to keep saturation above 94% is a practical warning sign.`,
        },
        {
          title: `Pancreatic and peripancreatic collections`,
          content: `| Collection | Timing from onset | Content | Wall |
| --- | --- | --- | --- |
| Acute peripancreatic fluid collection (APFC) | Under 4 weeks | Fluid only, in interstitial pancreatitis | No defined wall |
| Pseudocyst | 4 weeks or more | Fluid only, no solid necrotic material | Well-defined inflammatory wall |
| Acute necrotic collection (ANC) | Under 4 weeks | Fluid and necrotic tissue, in necrotising pancreatitis | No defined wall |
| Walled-off necrosis (WON) | 4 weeks or more | Fluid and solid necrosis | Well-defined inflammatory wall |

Each type can be **sterile or infected**. Most APFCs resolve spontaneously and should be left alone; draining them introduces infection. A true pseudocyst after acute pancreatitis is uncommon, because most collections in necrotising disease contain solid debris and are therefore WON. The term "pancreatic abscess" is no longer used; such collections are infected necrosis. The distinction between pseudocyst and WON matters because WON may need debridement, not just drainage, and solid debris will block small drains. MRI or EUS shows solid content better than CT.`,
        },
      ],
    },
    {
      title: `Clinical Features and Differential Diagnosis`,
      content: `The cardinal symptom is **severe, constant epigastric pain** of fairly rapid onset, reaching its peak within an hour or so and lasting for days rather than hours. It radiates through to the back in about half of patients and may be partly relieved by sitting forwards. Nausea and repeated vomiting (which does not relieve the pain) are almost universal. In gallstone pancreatitis the pain often follows a heavy meal; in alcohol-related disease it typically begins one to three days after a bout of heavy drinking or after stopping.

Ask specifically about previous episodes, biliary colic, alcohol intake (quantity, type and the date of the last drink), drugs including herbal remedies, recent ERCP or abdominal surgery, trauma, known hyperlipidaemia or diabetes, and family history.`,
      subsections: [
        {
          title: `Examination findings`,
          content: `- **General**: distress, restlessness, sweating; fever is common in the first days and reflects inflammation rather than infection; jaundice suggests a stone in the common bile duct or cholangitis.
- **Haemodynamics**: tachycardia, tachypnoea and hypotension in proportion to fluid loss and SIRS; oliguria.
- **Abdomen**: epigastric tenderness and guarding, but rigidity is often less than the degree of pain would suggest, a disproportion that helps distinguish it from perforated peptic ulcer. Distension and reduced bowel sounds reflect ileus. A tender epigastric mass after a few weeks suggests a collection.
- **Chest**: reduced air entry at the left base (effusion, atelectasis), crackles or signs of acute respiratory distress syndrome.
- **Discoloration**: Grey Turner sign (flank ecchymosis), Cullen sign (periumbilical ecchymosis) and Fox sign (bruising below the inguinal ligament) indicate retroperitoneal haemorrhage; they appear after 24–48 hours, are uncommon, and are associated with severe disease. In dark skin they are easily missed, so look carefully in good light.
- **Hypocalcaemia**: Chvostek and Trousseau signs, tetany.
- **Hyperlipidaemia**: eruptive xanthomata, lipaemia retinalis.
- **Rare signs**: Purtscher retinopathy (sudden visual loss), subcutaneous fat necrosis (tender red nodules on the legs), and confusion from pancreatic encephalopathy or alcohol withdrawal.`,
        },
        {
          title: `Differential diagnosis`,
          content: `| Condition | Features that help distinguish it |
| --- | --- |
| Perforated peptic ulcer | Sudden onset, board-like rigidity, free gas under the diaphragm on erect chest X-ray or CT; amylase may be raised but usually less than three times normal |
| Acute cholecystitis and biliary colic | Right upper quadrant pain, Murphy sign, thick-walled gallbladder on ultrasound; normal or mildly raised enzymes |
| Acute mesenteric ischaemia | Pain out of proportion to signs, atrial fibrillation, rising lactate; amylase may be moderately raised; CT angiography |
| Ruptured abdominal aortic aneurysm | Elderly, shock, pulsatile mass, back pain; CT or bedside ultrasound |
| Inferior myocardial infarction | ECG changes and troponin; always perform an ECG in epigastric pain |
| High small bowel obstruction | Colicky pain, distension, fluid levels |
| Typhoid ileal perforation | Fever for one to two weeks before, peritonitis, free gas; common in our setting |
| Diabetic ketoacidosis | Hyperglycaemia and ketosis; amylase may be raised, and DKA can coexist with pancreatitis |
| Ruptured ectopic pregnancy | Woman of reproductive age, positive pregnancy test, haemoperitoneum |
| Sickle cell abdominal crisis | Known sickle cell disease, other features of crisis; pancreatitis can also complicate sickle cell disease |

When the diagnosis is in doubt in a patient with peritonitis, CT is the investigation of choice; a laparotomy performed for presumed perforation that discovers pancreatitis was historically associated with increased complications.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations in acute pancreatitis serve four purposes: to confirm the diagnosis, to find the cause, to assess severity and organ function, and later to detect complications. Requesting them with these purposes in mind avoids unnecessary tests, which matters greatly when patients pay out of pocket.`,
      subsections: [
        {
          title: `Pancreatic enzymes`,
          content: `**Serum lipase** rises within 4–8 hours of onset, peaks at about 24 hours and stays raised for 8–14 days. It is more sensitive and more specific than amylase and is the preferred test where available. **Serum amylase** rises within hours and returns to normal in 3–5 days, so a normal amylase does not exclude pancreatitis in a late presenter.

Important pitfalls:

- Enzyme levels confirm the diagnosis but do **not** correlate with severity, and daily measurement serves no purpose.
- Amylase is raised (usually less than three times normal) in perforated ulcer, mesenteric ischaemia, intestinal obstruction, ruptured ectopic pregnancy, salivary gland disease, renal failure, DKA and macroamylasaemia.
- Amylase may be falsely normal in hypertriglyceridaemia and in alcoholic patients with chronic pancreatitis whose gland can no longer produce much enzyme.
- Lipase is also raised in renal failure and some bowel disorders, but rarely above three times normal.
- **Urinary amylase** (or the amylase to creatinine clearance ratio) remains raised for longer than serum amylase and can be useful where lipase is unavailable.`,
        },
        {
          title: `Blood tests for cause, severity and organ function`,
          content: `- **Full blood count**: leucocytosis; haematocrit above about 44% at admission, or a rise over the first 24 hours, indicates haemoconcentration and predicts necrosis and organ failure.
- **Urea and creatinine**: a rising blood urea nitrogen in the first 24–48 hours is one of the best simple predictors of mortality; a falling urea indicates adequate resuscitation.
- **Liver function tests**: an alanine aminotransferase above three times normal in the first 48 hours strongly suggests a gallstone cause; rising bilirubin suggests a persisting duct stone.
- **Calcium** (corrected for albumin): low in severe disease; high calcium suggests hypercalcaemia as the cause.
- **Glucose**: hyperglycaemia is common and has prognostic value.
- **Triglycerides**: measure at presentation, because levels fall quickly with fasting.
- **C-reactive protein**: a level above 150 mg/L at 48 hours predicts severe disease; it is cheap and widely available, but lags behind the clinical picture in the first day.
- **Arterial blood gases and lactate**: hypoxaemia, metabolic acidosis and base deficit indicate severity.
- **Coagulation profile**: for DIC and before any intervention.
- **Blood cultures**: when cholangitis or infected necrosis is suspected.
- **Procalcitonin**: where available, helps to suggest infected necrosis and to guide antibiotic use.
- **HIV serology and pregnancy test** where appropriate, since both change drug choices and management.`,
        },
        {
          title: `Imaging: what, when and why`,
          content: `| Investigation | Main role | Timing and comments |
| --- | --- | --- |
| Erect chest X-ray | Exclude free gas; pleural effusion and ARDS | On admission in all patients with acute abdominal pain |
| Plain abdominal X-ray | Of limited value; may show sentinel loop, colon cut-off sign or pancreatic calcification | Not required routinely |
| Transabdominal ultrasound | Gallstones, bile duct dilatation, free fluid | On admission in every patient; repeat after recovery if negative |
| Contrast-enhanced CT | Diagnosis when uncertain; extent of necrosis; complications | Not for routine diagnosis; for severity staging best at 72–96 hours or later, when necrosis is established |
| MRI and MRCP | Bile duct stones, solid content of collections, duct disruption | Safe in pregnancy without gadolinium; preferred for characterising collections |
| Endoscopic ultrasound | Microlithiasis, small duct stones, small tumours | Before ERCP when duct stone probability is intermediate; for idiopathic cases |
| CT or conventional angiography | Bleeding pseudoaneurysm | Proceed to embolisation in the same session |

Early CT (within the first 72 hours) is overused. It may underestimate necrosis, which takes several days to demarcate, it rarely changes management in the early phase, and the contrast load may be undesirable in an under-resuscitated patient. The indications for early CT are diagnostic uncertainty and clinical deterioration where a complication such as perforation or bleeding is suspected. Later, CT is indicated for patients who fail to improve after the first week, who deteriorate, or in whom intervention is being planned.`,
        },
        {
          title: `CT severity index (Balthazar)`,
          content: `| Component | Finding | Points |
| --- | --- | --- |
| Balthazar grade A | Normal pancreas | 0 |
| Balthazar grade B | Focal or diffuse enlargement | 1 |
| Balthazar grade C | Pancreatic abnormality with peripancreatic inflammation | 2 |
| Balthazar grade D | Single peripancreatic fluid collection | 3 |
| Balthazar grade E | Two or more collections or gas in or around the pancreas | 4 |
| Necrosis | None | 0 |
| Necrosis | Less than 30% of the gland | 2 |
| Necrosis | 30–50% of the gland | 4 |
| Necrosis | More than 50% of the gland | 6 |

The CT severity index (0–10) is the sum of the grade and necrosis points; a score of 7–10 is associated with high morbidity and mortality. A modified index adds points for extrapancreatic complications such as ascites, pleural effusion and vascular or gastrointestinal involvement. Gas in a necrotic collection (in the absence of a previous intervention) is strong evidence of infection, but its absence does not exclude infection.`,
        },
      ],
    },
    {
      title: `Predicting and Monitoring Severity`,
      content: `Because the final severity grade depends on whether organ failure persists, the clinician at the bedside must predict which patients are at risk, so that they can be resuscitated and monitored intensively. No single score is accurate enough to be used alone: most have good negative predictive value (a low score is reassuring) but poor positive predictive value. **Persistent SIRS** beyond 48 hours and the presence of organ failure are the most useful practical markers, and repeated clinical assessment is more valuable than any number.`,
      subsections: [
        {
          title: `Clinical risk factors and SIRS`,
          content: `Patient factors associated with severe disease include age over 55–60 years, obesity (body mass index above 30 kg/m2), significant comorbidity, and long-term heavy alcohol use. Physiological warning signs include SIRS (two or more of: temperature above 38 °C or below 36 °C; heart rate above 90 per minute; respiratory rate above 20 per minute or PaCO2 below 4.3 kPa; white cell count above 12 or below 4 × 10^9/L), persisting or worsening over 48 hours; altered mental state; pleural effusions or pulmonary infiltrates on the chest X-ray; and laboratory markers of haemoconcentration and rising urea. These require nothing more than a thermometer, a watch, a full blood count and a urea, which makes them usable in any hospital.`,
        },
        {
          title: `Ranson and Glasgow-Imrie criteria`,
          content: `| Ranson (non-gallstone version) | Glasgow-Imrie (modified) |
| --- | --- |
| On admission: age above 55 years | Age above 55 years |
| White cell count above 16 × 10^9/L | White cell count above 15 × 10^9/L |
| Glucose above 11 mmol/L | Glucose above 10 mmol/L (no history of diabetes) |
| Lactate dehydrogenase above 350 IU/L | Lactate dehydrogenase above 600 IU/L |
| Aspartate aminotransferase above 250 IU/L | Urea above 16 mmol/L |
| Within 48 hours: haematocrit fall above 10 percentage points | PaO2 below 8 kPa |
| Urea rise above 1.8 mmol/L | Calcium below 2 mmol/L |
| Calcium below 2 mmol/L | Albumin below 32 g/L |
| PaO2 below 8 kPa; base deficit above 4 mmol/L; fluid sequestration above 6 litres | Scored once within 48 hours |

In both systems a score of **3 or more** predicts severe disease. The mnemonic PANCREAS (PaO2, Age, Neutrophils, Calcium, Renal urea, Enzymes, Albumin, Sugar) is used for the Glasgow criteria. Both require 48 hours to complete, which is their main weakness, and Ranson has a separate set of thresholds for gallstone pancreatitis.`,
        },
        {
          title: `BISAP, APACHE II and other systems`,
          content: `- **BISAP** (Bedside Index of Severity in Acute Pancreatitis) gives one point each for Blood urea nitrogen above 25 mg/dL (about 8.9 mmol/L), Impaired mental status, SIRS, Age above 60 years and Pleural effusion, all assessed in the first 24 hours. A score of 3 or more is associated with a markedly increased risk of death. It is simple and suited to the emergency room.
- **APACHE II** uses 12 physiological variables plus age and chronic health. A score of 8 or more predicts severe disease; it can be calculated at any time and repeated to monitor progress, but it is cumbersome and requires blood gases.
- **CRP** above 150 mg/L at 48 hours, and the CT severity index after 72 hours, add information.
- The **modified Marshall score** is not a predictive score but a definition of organ failure; repeated daily, it is the most useful monitoring tool.

For examinations, know at least one multiple-factor score in full (Glasgow-Imrie for those trained in the British tradition, or Ranson), BISAP, the significance of CRP and the definitions of SIRS and organ failure.`,
        },
      ],
    },
    {
      title: `Initial Management: The First 72 Hours`,
      content: `There is no specific drug treatment that halts the inflammatory process; numerous agents (aprotinin, octreotide, gabexate, lexipafant) have failed in trials. Management in the early phase is therefore supportive and aims to prevent and treat organ failure, while removing or treating the cause.

A practical algorithm for the admitting team:

1. Confirm the diagnosis using the two-of-three criteria and exclude other surgical emergencies (erect chest X-ray, ECG, and CT if in doubt).
2. Assess severity now: vital signs, SIRS, oxygen saturation, urine output, haematocrit, urea, creatinine, glucose, calcium and blood gases if available; record a predictive score.
3. Start goal-directed fluid resuscitation with Ringer's lactate, insert a urinary catheter in any patient who is unwell, and record a fluid balance chart.
4. Give adequate analgesia and oxygen to keep saturation above 94%.
5. Find the cause: ultrasound for gallstones, liver function tests, triglycerides, calcium, alcohol and drug history.
6. Decide the level of care: ward with close observation, high-dependency unit or intensive care unit.
7. Allow oral intake as soon as tolerated; in predicted severe disease plan enteral feeding.
8. Do not start prophylactic antibiotics; treat proven or strongly suspected infection (cholangitis, pneumonia, urinary or line infection).
9. Arrange urgent ERCP only for cholangitis or clear persisting biliary obstruction.
10. Reassess clinically every few hours in the first 24–48 hours, and repeat urea and haematocrit at 12–24 hours.`,
      subsections: [
        {
          title: `Fluid resuscitation`,
          content: `Hypovolaemia from capillary leak, vomiting and third-space loss reduces pancreatic perfusion and may convert oedematous pancreatitis into necrosis. Early adequate resuscitation is therefore essential, but recent evidence has shown that more fluid is not better.

The WATERFALL trial (2022) compared aggressive resuscitation (bolus of 20 mL/kg then 3 mL/kg/h) with moderate resuscitation (bolus of 10 mL/kg only if hypovolaemic, then 1.5 mL/kg/h) using Ringer's lactate. It was stopped early because aggressive resuscitation caused significantly more fluid overload without improving outcomes. Current practice, reflected in the 2024 update of the American College of Gastroenterology guideline, is **moderate, goal-directed resuscitation**:

- Use **Ringer's lactate** (Hartmann's solution) in preference to normal saline; it may reduce SIRS and avoids hyperchloraemic acidosis. Ringer's lactate contains calcium, so in pancreatitis caused by hypercalcaemia many clinicians use 0.9% saline instead. Ringer's lactate is also avoided in severe hyperkalaemia.
- In a hypovolaemic adult, give a bolus of about 10 mL/kg, then about 1.5 mL/kg/h, adjusted to response.
- Targets: heart rate below 120 per minute, mean arterial pressure 65–85 mmHg, urine output above 0.5 mL/kg/h, falling haematocrit and urea, and improving clinical state.
- Reassess at least every 4–6 hours in the first 24 hours and reduce the rate once targets are met; most patients need little extra fluid after 24–48 hours.
- Watch for fluid overload: rising respiratory rate, falling saturation, crackles, rising abdominal girth and intra-abdominal pressure. Elderly patients and those with cardiac or renal disease need especially careful titration.
- Correct hypokalaemia and hypomagnesaemia; treat symptomatic hypocalcaemia with intravenous calcium gluconate after checking magnesium.`,
        },
        {
          title: `Analgesia`,
          content: `Pain is severe and must be treated promptly; inadequate analgesia worsens tachycardia, splinting of the diaphragm and patient distress. There is no good evidence that opioids worsen outcome by causing sphincter of Oddi spasm, and the old preference for pethidine over morphine is no longer supported.

- Regular intravenous paracetamol 1 g 6-hourly (reduced in low body weight or liver disease) as a base.
- Titrated intravenous opioid: morphine in small increments (for example 2–3 mg) to effect, followed by regular dosing or patient-controlled analgesia where available; monitor sedation and respiratory rate.
- NSAIDs may be used in mild disease but should be avoided once there is any renal impairment or hypovolaemia.
- Thoracic epidural analgesia is used in some intensive care units for severe pain and may improve splanchnic perfusion, but requires expertise and normal coagulation.`,
        },
        {
          title: `Nutrition`,
          content: `Prolonged "nil by mouth" with nasogastric suction, to "rest the pancreas", was standard practice for decades but has no supporting evidence. Current guidance is:

- **Mild pancreatitis**: offer oral intake early (within 24 hours if the patient is hungry and nausea and vomiting have settled), starting with a low-fat solid or soft diet; there is no need to wait for pain to resolve completely or for enzymes to normalise, and clear liquids first are not required.
- **Predicted severe or severe pancreatitis**: enteral nutrition is preferred to parenteral nutrition, because it maintains the gut mucosal barrier and reduces infectious complications and organ failure. The PYTHON trial (2014) showed no advantage of starting nasoenteric tube feeding within 24 hours over an oral diet attempted at 72 hours with tube feeding only if not tolerated, so an "on-demand" approach is reasonable.
- **Nasogastric feeding** is as safe and effective as nasojejunal feeding in most patients and is far easier to establish; nasojejunal feeding is used when there is gastric outlet obstruction or intolerance.
- **Parenteral nutrition** is reserved for patients in whom enteral feeding is impossible or does not meet requirements after several days, such as those with prolonged ileus, high-output fistula or abdominal compartment syndrome.
- Nasogastric suction is used only for persistent vomiting or ileus.`,
        },
        {
          title: `Antibiotics`,
          content: `Several trials and meta-analyses have shown that **prophylactic antibiotics** given to all patients with necrosis or predicted severe disease do not reduce infected necrosis or mortality, and they encourage resistant bacteria and fungal infection. They are therefore not recommended. Fever and leucocytosis in the first week usually reflect SIRS, not infection.

Antibiotics **are** indicated for: cholangitis; extrapancreatic infection (pneumonia, urinary or line infection, bacteraemia); and suspected or proven infected necrosis. Infected necrosis should be suspected when a patient with necrotising pancreatitis deteriorates or fails to improve after 7–10 days, especially with new fever, rising CRP or procalcitonin, or gas in the collection on CT. Antibiotics that penetrate necrotic tissue are chosen: carbapenems (for example meropenem 1 g IV 8-hourly, adjusted for renal function), or a quinolone plus metronidazole. Routine fine-needle aspiration for Gram stain and culture is no longer required in most cases, because clinical and CT findings usually suffice. Antifungals are not given prophylactically.`,
        },
        {
          title: `Level of care and monitoring`,
          content: `Patients with persistent organ failure, or with organ failure not promptly responding to fluids, need intensive care. High-dependency care is appropriate for those with predicted severe disease, persistent SIRS, transient organ failure, significant comorbidity or a high risk score. Monitoring includes hourly vital signs and urine output, oxygen saturation, daily weight and fluid balance, daily blood tests (full blood count, urea and electrolytes, creatinine, glucose, calcium, CRP), and intra-abdominal pressure through the bladder in patients who are critically ill or receive large volumes of fluid. Thromboprophylaxis with low molecular weight heparin is appropriate once bleeding is not a concern. Proton pump inhibitors are often given to critically ill patients for stress ulcer prophylaxis; they have no effect on the pancreatitis itself.`,
        },
      ],
    },
    {
      title: `Gallstone Pancreatitis: ERCP and Cholecystectomy`,
      content: `Gallstone pancreatitis raises two separate questions: should the bile duct be cleared urgently with ERCP, and when should the gallbladder be removed to prevent recurrence? The answers are now well defined by trials and guidelines.`,
      subsections: [
        {
          title: `Who needs urgent ERCP`,
          content: `| Clinical situation | Recommended approach |
| --- | --- |
| Acute cholangitis (fever, jaundice, deranged liver tests) complicating pancreatitis | Urgent ERCP with sphincterotomy and stone extraction, ideally within 24 hours |
| Persistent biliary obstruction (rising or persistently high bilirubin, dilated duct, visible stone) without cholangitis | ERCP, timing less urgent; often after MRCP or EUS confirms a stone |
| Predicted severe gallstone pancreatitis without cholangitis | No routine urgent ERCP; conservative management with close monitoring (APEC trial) |
| Mild gallstone pancreatitis with improving liver tests | No ERCP; most stones have passed |
| Intermediate probability of a duct stone after recovery | MRCP or EUS first; ERCP only if a stone is shown, or intraoperative cholangiography at cholecystectomy |

The APEC trial (2020) randomised patients with predicted severe gallstone pancreatitis but no cholangitis to urgent ERCP with sphincterotomy or conservative treatment, and found no reduction in major complications or death with urgent ERCP. ERCP is an invasive procedure with its own risks, including post-ERCP pancreatitis, bleeding and duodenal perforation, so it should not be done "just in case". In patients who are unfit for cholecystectomy, ERCP with sphincterotomy alone reduces the risk of recurrent pancreatitis, although biliary colic and cholecystitis may still occur.`,
        },
        {
          title: `Timing of cholecystectomy`,
          content: `Without cholecystectomy, a substantial proportion of patients with gallstone pancreatitis will be readmitted with recurrent pancreatitis, cholecystitis or biliary colic, often within weeks, and the recurrent attack may be more severe than the first. The PONCHO trial (2015) randomised patients with mild gallstone pancreatitis to same-admission cholecystectomy or interval cholecystectomy about 25–30 days later. Same-admission cholecystectomy reduced readmission for recurrent gallstone-related complications substantially, without increasing operative difficulty.

- **Mild gallstone pancreatitis**: laparoscopic cholecystectomy during the same admission, once pain has settled and the patient is eating. Assess the bile duct by liver tests and, where indicated, MRCP, EUS or intraoperative cholangiography.
- **Moderately severe or severe pancreatitis with collections**: delay cholecystectomy until collections have resolved or, if they persist beyond about six weeks, combine cholecystectomy with any planned drainage procedure. Early operation in the presence of inflammatory collections is technically difficult and risks infecting sterile collections.
- **Patients unfit for surgery**: ERCP and sphincterotomy as definitive treatment.
- In our setting, where patients may live far away and may not return for interval surgery, the case for same-admission cholecystectomy is even stronger. If laparoscopy is unavailable, an open cholecystectomy in the same admission is preferable to discharge with the gallbladder in place and no realistic plan for return.`,
        },
      ],
    },
    {
      title: `Local Complications and the Principles of Intervention`,
      content: `Most local complications, sterile or infected, can be managed without surgery, and the guiding principle is to **delay, drain, then debride** only if needed. Sterile necrosis, however extensive, is not an indication for intervention in itself. The indications for intervention in necrotising pancreatitis are:

- Infected necrosis, suspected or proven, with clinical deterioration (the commonest indication).
- Persisting organ failure or "unwellness" for several weeks with walled-off necrosis, even without proven infection.
- Mechanical complications of walled-off collections: gastric outlet, biliary or intestinal obstruction caused by mass effect, or persistent pain.
- Disconnected pancreatic duct syndrome with persisting symptomatic collections.
- Emergencies: bleeding not controlled by embolisation, bowel ischaemia or perforation, and abdominal compartment syndrome not responding to conservative measures.`,
      subsections: [
        {
          title: `Why delay matters`,
          content: `In the first two weeks, necrosis is poorly demarcated, adherent and highly vascular; attempts to remove it cause bleeding, injury to the colon and adjacent viscera, and spread of infection, and the operation itself adds a "second hit" to an already inflamed patient. Early open necrosectomy was associated with very high mortality in historical series. By about four weeks, the necrosis has usually liquefied and become walled off, separating cleanly from viable tissue and allowing drainage or debridement through a small access route. Guidelines therefore recommend postponing intervention, where the patient's condition allows, until about four weeks, supporting the patient with antibiotics in the meantime. The POINTER trial (2021) found that, in patients with infected necrosis, immediate drainage offered no advantage over postponed drainage until walled-off necrosis had formed, and the postponed strategy required fewer interventions; many patients in the postponed arm were treated with antibiotics alone.`,
        },
        {
          title: `The step-up approach`,
          content: `The PANTER trial (2010) compared primary open necrosectomy with a **minimally invasive step-up approach** in infected necrotising pancreatitis. The step-up approach (percutaneous drainage first, followed if necessary by video-assisted retroperitoneal debridement) reduced the composite end point of major complications or death and reduced new-onset multiple organ failure and long-term diabetes. About a third of patients in the step-up arm needed percutaneous drainage only and never required necrosectomy.

The steps, applied in turn only if the previous step fails:

1. Antibiotics that penetrate necrosis, with supportive care, postponing intervention until walled off if possible.
2. Drainage: percutaneous catheter drainage, preferably by the left retroperitoneal route to avoid contaminating the peritoneal cavity, or endoscopic transluminal (transgastric or transduodenal) drainage, often with a lumen-apposing metal stent; catheters are upsized and flushed regularly.
3. Necrosectomy if drainage does not bring improvement within about 72 hours: video-assisted retroperitoneal debridement (VARD) along the tract of the percutaneous drain, or direct endoscopic necrosectomy through the stent.
4. Open or laparoscopic transperitoneal necrosectomy only when minimally invasive options fail or are not available.

The TENSION trial (2018) found that an endoscopic step-up approach was not superior to a surgical step-up approach for the major end point, but produced fewer pancreatic fistulas and a shorter hospital stay. The choice between endoscopic and percutaneous routes depends on the location of the collection (endoscopic suits collections abutting the stomach or duodenum; percutaneous suits collections extending into the paracolic gutters or pelvis) and on local expertise.`,
        },
        {
          title: `Open necrosectomy when it is still needed`,
          content: `Open necrosectomy remains part of every surgeon's repertoire, particularly where endoscopic and interventional radiology services are unavailable. Principles:

- Operate as late as the patient's condition allows, ideally after walling off.
- Access through a midline or bilateral subcostal incision; enter the lesser sac through the gastrocolic omentum or through the transverse mesocolon to the left of the middle colic vessels.
- Remove only loose, demarcated necrotic tissue by **blunt finger dissection** or gentle sponge-holder traction; never perform anatomical resection of the pancreas and never pull on adherent tissue, which tears vessels.
- Send tissue for culture; consider cholecystectomy only if the gallbladder is easily accessible and the patient is stable.
- Provide for continuing drainage of the cavity by one of three methods: closed continuous postoperative lavage through large-bore drains (the Beger technique), closed packing with drains, or planned re-laparotomy or open packing for extensive disease.
- Consider a feeding jejunostomy at the same operation.
- Be prepared for haemorrhage, colonic necrosis and later fistulas and incisional hernias.`,
        },
        {
          title: `Pancreatic pseudocyst`,
          content: `A pseudocyst is a collection of pancreatic fluid enclosed by a non-epithelialised wall of granulation and fibrous tissue, arising at least four weeks after an attack of interstitial pancreatitis or, more often, in chronic pancreatitis. Many resolve spontaneously. The old rule that pseudocysts larger than 6 cm or older than six weeks should be drained has been abandoned: **size alone is not an indication**.

Indications for intervention are symptoms (pain, early satiety, vomiting from gastric outlet obstruction, jaundice from bile duct compression), infection, bleeding, rupture and enlargement on serial imaging. Before draining, exclude a cystic neoplasm (mucinous cystic neoplasm, IPMN), which may mimic a pseudocyst; a cyst without a convincing history of pancreatitis needs careful imaging and often EUS with fluid analysis.

Options include endoscopic drainage (EUS-guided cystgastrostomy or cystduodenostomy with plastic or lumen-apposing stents; the preferred first-line approach where available), surgical internal drainage (open or laparoscopic cystgastrostomy for retrogastric cysts, Roux-en-Y cystojejunostomy for cysts not adherent to the stomach, with biopsy of the cyst wall), and percutaneous external drainage (useful for infected cysts in unfit patients, but risks a persistent external fistula, particularly when the main duct is disrupted).`,
        },
        {
          title: `Vascular and other local complications`,
          content: `- **Pseudoaneurysm and haemorrhage**: erosion of the splenic, gastroduodenal or pancreaticoduodenal arteries may cause sudden bleeding into a collection, the gut (through the pancreatic duct as haemosuccus pancreaticus) or the peritoneum. Sentinel bleeding, a falling haemoglobin or blood in a drain demands urgent CT angiography and angiographic embolisation, which is the first-line treatment. Surgery is reserved for failure of embolisation and is technically formidable.
- **Splenic vein thrombosis**: common in necrotising disease; may cause sinistral portal hypertension with isolated gastric varices. Anticoagulation is considered for acute thrombosis extending into the portal or mesenteric veins; splenectomy is the treatment for bleeding gastric varices from this cause.
- **Abdominal compartment syndrome**: sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction. It results from visceral oedema, ascites, ileus and over-resuscitation. Management begins with nasogastric and rectal decompression, sedation and analgesia, limiting fluids, and percutaneous drainage of large-volume ascites; decompressive laparotomy, with temporary abdominal closure, is used when these fail.
- **Disconnected pancreatic duct syndrome**: necrosis of the neck or body separates a viable tail from the main duct, causing recurrent collections and fistulas; it often needs long-term endoscopic transmural stents or distal pancreatectomy.
- **Pancreatic fistula and pancreatic ascites**: from duct disruption; managed with drainage, nutrition, and endoscopic duct stenting.
- **Gastric outlet and duodenal obstruction**, **colonic necrosis or stricture**, and **bile duct stricture** may occur in severe disease.`,
        },
      ],
    },
    {
      title: `Systemic Complications and Critical Care`,
      content: `Systemic complications arise mainly in the early phase from the inflammatory response, and again in the late phase from sepsis. Their management follows general critical care principles.

| Complication | Mechanism | Management principles |
| --- | --- | --- |
| Shock | Hypovolaemia from capillary leak; vasodilatation; myocardial depression | Goal-directed fluids; vasopressors (noradrenaline) when fluid responsiveness is exhausted |
| Acute respiratory distress syndrome | Phospholipase A2, cytokines, capillary leak; splinting; effusions | Oxygen; non-invasive or invasive ventilation with lung-protective settings; avoid fluid overload |
| Acute kidney injury | Hypovolaemia, abdominal hypertension, sepsis, contrast | Restore perfusion; avoid nephrotoxins and unnecessary contrast; renal replacement therapy when needed |
| Hypocalcaemia | Saponification, hypoalbuminaemia, hypomagnesaemia | Check ionised calcium and magnesium; IV calcium gluconate for symptomatic or severe hypocalcaemia |
| Hyperglycaemia | Islet injury, stress hormones | Insulin infusion to keep glucose in a moderate range; watch for later diabetes |
| Disseminated intravascular coagulation | Endothelial injury, sepsis | Treat the cause; blood products for bleeding |
| Pancreatic encephalopathy and delirium | Toxic, metabolic and alcohol withdrawal | Exclude hypoglycaemia, hyponatraemia, hypoxia; thiamine before glucose in alcohol users; benzodiazepines for withdrawal |
| Stress ulceration and gastrointestinal bleeding | Mucosal ischaemia | Enteral feeding; proton pump inhibitor in high-risk patients |
| Venous thromboembolism | Immobility, inflammation | Pharmacological prophylaxis when not bleeding |`,
      subsections: [
        {
          title: `Alcohol withdrawal on the surgical ward`,
          content: `Patients with alcohol-related pancreatitis often go into withdrawal 6–72 hours after their last drink, just as the pancreatitis is peaking. Withdrawal increases oxygen demand, causes agitation that is easily mistaken for sepsis or hypoxia, and may progress to seizures or delirium tremens. Give thiamine (parenterally, before any glucose-containing fluid) to prevent Wernicke encephalopathy, monitor withdrawal symptoms with a structured scale, and treat with a benzodiazepine according to a local protocol. The admission is also a valuable opportunity for a brief alcohol intervention, which reduces readmission for recurrent attacks.`,
        },
        {
          title: `Hypertriglyceridaemia-induced pancreatitis`,
          content: `Treatment of the attack follows the usual principles, plus urgent lowering of triglycerides. Fasting itself lowers triglycerides quickly. In patients with very high levels and especially with hyperglycaemia, an intravenous insulin infusion (commonly about 0.1 units/kg/h, with glucose infusion to prevent hypoglycaemia) activates lipoprotein lipase and lowers triglyceride levels. Plasmapheresis can lower levels faster but evidence that it improves outcome is limited and it is rarely available; guidelines differ on its role. After recovery, long-term control with diet, alcohol abstinence, control of diabetes, fibrates and omega-3 fatty acids, and review of causative drugs (oestrogens, retinoids, some antiretroviral and antipsychotic agents) is essential to prevent recurrence.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Acute pancreatitis in children, pregnant women and the elderly differs in its causes, in the reliability of severity scores and in the constraints on investigation and treatment.`,
      subsections: [
        {
          title: `Children`,
          content: `Acute pancreatitis in children is less common than in adults but is increasingly recognised. The causes are different: biliary disease (gallstones, often associated with haemolytic disorders such as sickle cell disease, and choledochal cyst), trauma (bicycle handlebar injury, non-accidental injury), drugs (valproate, L-asparaginase, azathioprine), systemic illness (sepsis, haemolytic uraemic syndrome, systemic lupus erythematosus), infections (mumps, other viruses), anatomical anomalies (pancreas divisum, anomalous pancreaticobiliary junction), metabolic and genetic causes, and, in endemic areas, **biliary ascariasis**.

The same two-of-three diagnostic criteria apply, but young children may not localise pain and may present with irritability, vomiting and abdominal distension, so the threshold for measuring enzymes should be low. Adult severity scores are not validated in children; paediatric-specific scores exist but are not widely used. The North American Society for Pediatric Gastroenterology, Hepatology and Nutrition recommends early adequate fluid resuscitation with crystalloid (of the order of 1.5–2 times maintenance in the first 24–48 hours, with close monitoring), early enteral feeding and avoidance of prophylactic antibiotics, mirroring adult practice. Children with recurrent attacks need evaluation for anatomical and genetic causes. Biliary ascariasis is diagnosed on ultrasound (a mobile tubular echogenic structure in the duct) and is treated with anthelmintics (albendazole) and, if the worm does not leave the duct, endoscopic extraction or surgery.`,
        },
        {
          title: `Pregnancy`,
          content: `Acute pancreatitis is uncommon in pregnancy and occurs most often in the third trimester and the early postpartum period. Gallstones are the leading cause, because pregnancy increases cholesterol saturation of bile and reduces gallbladder motility; hypertriglyceridaemia (physiological rises in triglycerides can be exaggerated in women with underlying lipid disorders) and alcohol are other causes. Pre-eclampsia and acute fatty liver of pregnancy must be considered in the differential diagnosis and may coexist.

- Diagnosis uses the same criteria; lipase is reliable in pregnancy.
- Ultrasound is the first imaging test; MRI and MRCP without gadolinium are safe when further imaging is needed. CT is avoided unless essential.
- Management is supportive, with fetal monitoring and joint care with obstetricians. Fluid resuscitation must account for the physiological changes of pregnancy and the risk of pulmonary oedema in pre-eclampsia.
- ERCP can be performed with fetal shielding and minimal fluoroscopy for cholangitis or a persisting duct stone.
- Cholecystectomy: because recurrent biliary events in pregnancy are common and harmful to mother and fetus, laparoscopic cholecystectomy during pregnancy is increasingly favoured, ideally in the second trimester, although it can be performed safely in any trimester by experienced surgeons. In the late third trimester, many teams defer surgery until after delivery.
- Hypertriglyceridaemic pancreatitis in pregnancy may require insulin, heparin-based or apheresis-based lipid lowering, and sometimes early delivery, decided by a multidisciplinary team.`,
        },
        {
          title: `The elderly`,
          content: `Age is an independent predictor of severity and death and is included in most severity scores. Older patients have less physiological reserve, more comorbidity, more drug-related causes, and a greater likelihood that a first unexplained attack is the presentation of a pancreatic or ampullary neoplasm or IPMN. They are particularly vulnerable to both under-resuscitation (pre-renal failure) and over-resuscitation (pulmonary oedema), so fluids must be titrated with frequent reassessment. Same-admission cholecystectomy is still appropriate in fit elderly patients with mild gallstone pancreatitis; in the frail, ERCP with sphincterotomy is a reasonable alternative. Delirium, falls and loss of function are common, and early mobilisation and nutrition matter.`,
        },
        {
          title: `People living with HIV`,
          content: `Pancreatitis in people living with HIV may result from antiretroviral drugs (historically didanosine and stavudine, now rarely used, and occasionally other agents), drugs used for opportunistic infections (pentamidine, co-trimoxazole), opportunistic infections of the pancreas or biliary tree (cytomegalovirus, cryptosporidium, mycobacteria), hypertriglyceridaemia associated with some antiretroviral regimens, and the usual causes of gallstones and alcohol. Management is the same, with review of the antiretroviral regimen in conjunction with the HIV care team; antiretroviral therapy should not be stopped without specialist advice.`,
        },
      ],
    },
    {
      title: `Prognosis, Follow-Up and Practice in Resource-Limited Settings`,
      content: `Most patients with mild disease recover fully within a week, and mortality in this group is very low. Mortality is concentrated in patients with persistent organ failure, rising further when multiple organs fail and when infected necrosis coexists; many series report mortality of the order of one in three in severe acute pancreatitis, although figures vary widely between centres and over time. Predictors of poor outcome include persistent organ failure, multiple organ failure, infected necrosis, extensive (more than 50%) necrosis, older age and comorbidity.

Survivors of necrotising pancreatitis face a long recovery. Many develop **diabetes mellitus** (sometimes called type 3c diabetes) or **exocrine insufficiency** with steatorrhoea and weight loss in the years after the attack, and quality of life may be reduced for a long time. About one in five patients has a recurrent attack, most often when the cause is not removed (gallbladder left in place, continued drinking, uncontrolled hypertriglyceridaemia), and a proportion of those with recurrent attacks progress to chronic pancreatitis, especially with alcohol and smoking.`,
      subsections: [
        {
          title: `Discharge and follow-up checklist`,
          content: `- Cause identified and treated: cholecystectomy performed or scheduled; alcohol intervention and referral; triglycerides controlled; calcium checked; causative drugs stopped.
- If no cause found: repeat ultrasound and lipid profile; consider CT or MRI in patients over 40, and EUS or MRCP.
- For necrotising pancreatitis: clinic review with imaging to follow collections; screen for diabetes (fasting glucose or HbA1c) and for exocrine insufficiency (symptoms, weight, faecal elastase where available); offer pancreatic enzyme replacement when indicated.
- Advise smoking cessation, which reduces progression to chronic pancreatitis.
- Give clear written advice on the warning symptoms of recurrence and of complications such as a collection or bleeding.`,
        },
        {
          title: `Managing pancreatitis with limited resources`,
          content: `Many of the principles of modern management are cheap and can be applied in any hospital. The expensive elements (CT, intensive care, endoscopic and radiological intervention) are needed only by a minority of patients and should be targeted. Practical adaptations:

- **Diagnosis**: if lipase is not available, use serum or urinary amylase, remembering their limitations. Ultrasound, often available at the bedside, identifies gallstones and free fluid. Erect chest X-ray excludes perforation. CT is reserved for diagnostic doubt and for patients who fail to improve after the first week.
- **Severity assessment**: SIRS, oxygen saturation, urine output, haematocrit and urea cost little and predict severity as well as complex scores; use Glasgow-Imrie or BISAP with whatever tests are available. A pulse oximeter can stand in for blood gases in monitoring respiratory failure.
- **Resuscitation and monitoring**: Ringer's lactate is cheap and widely available. A urinary catheter, hourly urine measurement and a fluid chart, kept by a well-briefed nurse, are the most valuable monitoring tools. Bladder pressure can be measured with a urinary catheter, a giving set and a manometer or ruler.
- **Nutrition**: nasogastric feeding with locally prepared blended feeds or available formula is safe and far cheaper and safer than parenteral nutrition, which is often unavailable or unaffordable.
- **Antibiotics**: avoiding prophylactic antibiotics saves money and preserves the effectiveness of carbapenems, which are costly and should be reserved for strongly suspected infected necrosis.
- **Gallstones**: perform cholecystectomy during the same admission for mild gallstone pancreatitis, because patients may not return. Where ERCP is not available, cholangitis from a persisting duct stone may require percutaneous transhepatic drainage or surgical exploration of the common bile duct, and referral should be considered early.
- **Necrosis**: postpone intervention as long as the patient's condition allows. Ultrasound-guided percutaneous drainage can be performed by a trained radiologist or surgeon in many hospitals. When open necrosectomy is the only option, it should be delayed until walling off, performed by blunt debridement and combined with closed continuous lavage.
- **Referral**: identify early those who will need intensive care, endoscopy or interventional radiology, and refer while they are still fit to travel, rather than after organ failure has developed.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Acute pancreatitis is diagnosed by two of three criteria: typical pain, lipase or amylase at least three times the upper limit of normal, and characteristic imaging; CT is not needed when the first two are present.`,
    `Gallstones and alcohol cause most attacks; hypertriglyceridaemia, hypercalcaemia, drugs, ERCP, trauma and, in the tropics, biliary ascariasis must also be considered.`,
    `Lipase is more sensitive and specific than amylase and stays raised longer; enzyme levels do not reflect severity.`,
    `The revised Atlanta classification grades severity as mild, moderately severe or severe; severe disease means organ failure persisting beyond 48 hours on the modified Marshall score.`,
    `Collections are classified by time (under or over four weeks) and content (fluid only or necrosis) into APFC, pseudocyst, ANC and WON.`,
    `No single score predicts severity well; persistent SIRS, haemoconcentration, rising urea, CRP above 150 mg/L at 48 hours and organ failure are practical markers.`,
    `Fluid resuscitation should be early and goal-directed with Ringer's lactate; aggressive fluid regimens increase fluid overload without benefit.`,
    `Feed early: oral diet as tolerated in mild disease and enteral (usually nasogastric) feeding in severe disease, rather than parenteral nutrition.`,
    `Prophylactic antibiotics are not indicated; antibiotics are for cholangitis, extrapancreatic infection and suspected infected necrosis.`,
    `Urgent ERCP is for cholangitis; routine ERCP in predicted severe gallstone pancreatitis without cholangitis does not improve outcome.`,
    `Mild gallstone pancreatitis needs cholecystectomy during the same admission; with collections, delay until they resolve or are treated.`,
    `Infected necrosis is managed by the step-up approach: antibiotics, postponement until walled off, drainage, then minimally invasive necrosectomy only if needed.`,
    `Pseudocysts are drained for symptoms or complications, not for size alone, and a cystic neoplasm must be excluded first.`,
  ],

  clinicalPearls: [
    `A patient with severe epigastric pain and a relatively soft abdomen should make you think of pancreatitis, mesenteric ischaemia or myocardial infarction rather than perforation; ask for lipase, an ECG and an erect chest X-ray together.`,
    `An ALT above three times normal in the first 48 hours points strongly to gallstones, even when the admission ultrasound is negative; repeat the scan once ileus settles.`,
    `The urine bag is your best monitor: a well-kept hourly urine chart and a falling haematocrit and urea tell you more about resuscitation than any score.`,
    `Fever in the first week of severe pancreatitis is usually inflammation; fever with deterioration in the third week, especially with gas in a collection, is infected necrosis until proven otherwise.`,
    `Lactescent serum and a normal amylase in a patient with typical pain should prompt triglyceride measurement; very high triglycerides can mask the amylase rise.`,
    `A sudden fall in haemoglobin or fresh blood in a drain in a patient with necrotising pancreatitis is a bleeding pseudoaneurysm until proven otherwise; get CT angiography and call the interventional radiologist before the surgeon reaches for the knife.`,
    `In a confused patient with alcohol-related pancreatitis, give thiamine before dextrose and think of withdrawal, hypoxia and hypoglycaemia before blaming "pancreatic encephalopathy".`,
    `In an apparently "idiopathic" first attack in someone over 40, image the pancreas properly after recovery: a small tumour or IPMN may be obstructing the duct.`,
  ],

  examTips: [
    `In an essay or viva on management, structure your answer as resuscitation, assessment of severity, identification and treatment of the cause, supportive care, management of complications, and prevention of recurrence.`,
    `Learn the revised Atlanta definitions word for word: the three severity grades, the 48-hour threshold for persistent organ failure, the Marshall score threshold of 2, and the four collections with the four-week cut-off.`,
    `Be able to list one multiple-factor score (Glasgow-Imrie or Ranson) completely, and state that a score of 3 or more predicts severe disease; mention BISAP and CRP as simpler alternatives.`,
    `Quote the landmark trials by name and conclusion: PANTER (step-up approach), WATERFALL (moderate fluids), PONCHO (same-admission cholecystectomy), APEC (no routine urgent ERCP), PYTHON (on-demand feeding) and POINTER (postponed drainage).`,
    `When asked about indications for surgery, distinguish the timing (early versus late), the indication (infected necrosis, bleeding, compartment syndrome, gallstones) and the technique (step-up, minimally invasive, open), and stress that sterile necrosis alone is not an indication.`,
    `Examiners in West Africa value an answer that adapts guidelines to local conditions: mention bedside markers, nasogastric feeding, same-admission cholecystectomy and early referral.`,
  ],

  commonMistakes: [
    `Requesting an early CT scan to "confirm" pancreatitis in a patient with typical pain and a raised lipase, which adds cost and contrast exposure without changing management.`,
    `Measuring amylase daily to monitor progress, or regarding a very high amylase as a sign of severe disease.`,
    `Giving prophylactic broad-spectrum antibiotics to every patient with severe pancreatitis or necrosis.`,
    `Keeping patients nil by mouth for days with a nasogastric tube "to rest the pancreas", or starting parenteral nutrition when enteral feeding is possible.`,
    `Pouring in very large fluid volumes without targets or reassessment, leading to pulmonary oedema and abdominal compartment syndrome.`,
    `Discharging a patient with mild gallstone pancreatitis without cholecystectomy and without a definite date, so that they return with a more severe recurrent attack.`,
    `Performing early open necrosectomy for sterile or poorly demarcated necrosis in the first two weeks.`,
    `Draining a pseudocyst on the basis of size alone, or draining a cystic neoplasm mistaken for a pseudocyst.`,
    `Calling a patient's disease "severe" because of necrosis on CT when there is no organ failure; this is moderately severe pancreatitis.`,
  ],

  references: [
    `Banks PA, Bollen TL, Dervenis C, Gooszen HG, Johnson CD, Sarr MG, et al. Classification of acute pancreatitis 2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102–111.`,
    `Working Group IAP/APA Acute Pancreatitis Guidelines. IAP/APA evidence-based guidelines for the management of acute pancreatitis. Pancreatology. 2013;13(4 Suppl 2):e1–e15.`,
    `Tenner S, Vege SS, Sheth SG, Sauer B, Yang A, Conwell DL, et al. American College of Gastroenterology guidelines: management of acute pancreatitis. Am J Gastroenterol. 2024;119(3):419–437.`,
    `Leppäniemi A, Tolonen M, Tarasconi A, Segovia-Lohse H, Gamberini E, Kirkpatrick AW, et al. 2019 WSES guidelines for the management of severe acute pancreatitis. World J Emerg Surg. 2019;14:27.`,
    `Crockett SD, Wani S, Gardner TB, Falck-Ytter Y, Barkun AN; American Gastroenterological Association Institute Clinical Guidelines Committee. American Gastroenterological Association Institute guideline on initial management of acute pancreatitis. Gastroenterology. 2018;154(4):1096–1101.`,
    `van Santvoort HC, Besselink MG, Bakker OJ, Hofker HS, Boermeester MA, Dejong CH, et al. A step-up approach or open necrosectomy for necrotizing pancreatitis. N Engl J Med. 2010;362(16):1491–1502.`,
    `de-Madaria E, Buxbaum JL, Maisonneuve P, García García de Paredes A, Zapater P, Guilabert L, et al. Aggressive or moderate fluid resuscitation in acute pancreatitis. N Engl J Med. 2022;387(11):989–1000.`,
    `da Costa DW, Bouwense SA, Schepers NJ, Besselink MG, van Santvoort HC, van Brunschot S, et al. Same-admission versus interval cholecystectomy for mild gallstone pancreatitis (PONCHO): a multicentre randomised controlled trial. Lancet. 2015;386(10000):1261–1268.`,
    `Schepers NJ, Hallensleben NDL, Besselink MG, Anten MGF, Bollen TL, da Costa DW, et al. Urgent endoscopic retrograde cholangiopancreatography with sphincterotomy versus conservative treatment in predicted severe acute gallstone pancreatitis (APEC): a multicentre randomised controlled trial. Lancet. 2020;396(10245):167–176.`,
    `Bakker OJ, van Brunschot S, van Santvoort HC, Besselink MG, Bollen TL, Boermeester MA, et al. Early versus on-demand nasoenteric tube feeding in acute pancreatitis. N Engl J Med. 2014;371(21):1983–1993.`,
    `van Brunschot S, van Grinsven J, van Santvoort HC, Bakker OJ, Besselink MG, Boermeester MA, et al. Endoscopic or surgical step-up approach for infected necrotising pancreatitis: a multicentre randomised trial. Lancet. 2018;391(10115):51–58.`,
    `Boxhoorn L, van Dijk SM, van Grinsven J, Verdonk RC, Boermeester MA, Bollen TL, et al. Immediate versus postponed intervention for infected necrotizing pancreatitis. N Engl J Med. 2021;385(15):1372–1381.`,
    `Dellinger EP, Forsmark CE, Layer P, Lévy P, Maraví-Poma E, Petrov MS, et al. Determinant-based classification of acute pancreatitis severity: an international multidisciplinary consultation. Ann Surg. 2012;256(6):875–880.`,
    `Elmunzer BJ, Scheiman JM, Lehman GA, Chak A, Mosler P, Higgins PD, et al. A randomized trial of rectal indomethacin to prevent post-ERCP pancreatitis. N Engl J Med. 2012;366(15):1414–1422.`,
    `Wu BU, Johannes RS, Sun X, Tabak Y, Conwell DL, Banks PA. The early prediction of mortality in acute pancreatitis: a large population-based study. Gut. 2008;57(12):1698–1703.`,
    `Abu-El-Haija M, Kumar S, Quiros JA, Balakrishnan K, Barth B, Bitton S, et al. Management of acute pancreatitis in the pediatric population: a clinical report from the NASPGHAN Pancreas Committee. J Pediatr Gastroenterol Nutr. 2018;66(1):159–176.`,
    `O'Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023 (chapter on the pancreas).`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 42-year-old woman presents with 10 hours of severe epigastric pain radiating to the back, with vomiting. She is tender in the epigastrium without rigidity. Serum lipase is five times the upper limit of normal. Pulse is 104 per minute and blood pressure 118/76 mmHg. Ultrasound shows gallstones. What is the most appropriate next step regarding imaging?`,
      options: [
        `Urgent contrast-enhanced CT to confirm the diagnosis`,
        `No further imaging now; begin resuscitation and monitoring`,
        `MRCP within 24 hours to stage severity`,
        `Urgent ERCP to clear the common bile duct`,
        `Plain abdominal X-ray to look for a sentinel loop`,
      ],
      correctAnswer: 1,
      explanation: `She meets two of the three diagnostic criteria (typical pain and lipase above three times normal), so the diagnosis is made and imaging adds nothing now. Early CT underestimates necrosis, rarely changes management and carries contrast risk; it is reserved for diagnostic doubt or deterioration. MRCP is used to look for duct stones when probability is intermediate, not to stage severity. ERCP is for cholangitis or persisting obstruction, neither of which is present. A plain film has little diagnostic value.`,
    },
    {
      id: 'q2',
      question: `A 50-year-old man is admitted with acute pancreatitis. On the second day he needs 40% oxygen to keep his saturation at 94%, and his PaO2/FiO2 ratio is 240; within 36 hours he is breathing room air with normal gases and remains well thereafter. CT on the seventh day shows 20% necrosis of the pancreatic body. According to the revised Atlanta classification, how should this attack be graded?`,
      options: [
        `Mild acute pancreatitis`,
        `Severe acute pancreatitis because of necrosis`,
        `Critical acute pancreatitis`,
        `Moderately severe acute pancreatitis`,
        `Severe acute pancreatitis because of respiratory failure`,
      ],
      correctAnswer: 3,
      explanation: `A PaO2/FiO2 ratio of 240 scores 2 on the modified Marshall score, so he had respiratory organ failure, but it resolved within 48 hours and was therefore transient. Transient organ failure and/or a local complication (here, necrosis) define moderately severe pancreatitis. Severe disease requires organ failure persisting beyond 48 hours; necrosis alone never makes an attack severe. Mild disease has no organ failure and no local complications. Critical is a determinant-based category requiring infected necrosis with persistent organ failure.`,
    },
    {
      id: 'q3',
      question: `A 35-year-old man with alcohol-related pancreatitis is admitted with pulse 118 per minute, blood pressure 96/60 mmHg, haematocrit 49% and urine output 15 mL in the first hour after catheterisation. He weighs 70 kg and has no cardiac or renal disease. Which initial fluid strategy is most appropriate?`,
      options: [
        `Ringer's lactate bolus of about 10 mL/kg, then about 1.5 mL/kg/h titrated to heart rate, blood pressure and urine output`,
        `Ringer's lactate bolus of 20 mL/kg, then 3 mL/kg/h fixed for 48 hours`,
        `5% dextrose at 125 mL/h to avoid sodium overload`,
        `Hydroxyethyl starch 500 mL followed by maintenance fluids`,
        `Fluid restriction to 1.5 litres per day to prevent abdominal compartment syndrome`,
      ],
      correctAnswer: 0,
      explanation: `He is hypovolaemic with haemoconcentration, so moderate goal-directed resuscitation with Ringer's lactate, as in the moderate arm of WATERFALL, is correct, with frequent reassessment against targets. The aggressive fixed regimen in the trial caused more fluid overload without benefit. Dextrose is not a resuscitation fluid. Starches are associated with kidney injury and are not recommended. Fluid restriction in a hypovolaemic patient risks renal failure and progression to necrosis; compartment syndrome is prevented by avoiding excess, not by withholding resuscitation.`,
    },
    {
      id: 'q4',
      question: `A 55-year-old woman with predicted severe gallstone pancreatitis is in the high-dependency unit on the second day. Temperature is 37.9 °C, bilirubin 32 µmol/L and stable, and she has no rigors. Ultrasound shows gallstones and a common bile duct of 6 mm without a visible stone. The gastroenterologist asks whether she needs ERCP. What is the best advice?`,
      options: [
        `Urgent ERCP within 24 hours because the attack is predicted to be severe`,
        `ERCP within 72 hours to prevent necrosis`,
        `ERCP with pancreatic duct stenting to reduce pancreatic pressure`,
        `Percutaneous transhepatic biliary drainage`,
        `No ERCP now; continue supportive care and monitor for cholangitis or rising bilirubin`,
      ],
      correctAnswer: 4,
      explanation: `The APEC trial showed that urgent ERCP with sphincterotomy in predicted severe gallstone pancreatitis without cholangitis did not reduce major complications or death. Her low-grade fever is consistent with inflammation, and the stable mildly raised bilirubin with a non-dilated duct does not indicate cholangitis or persistent obstruction. ERCP within 72 hours does not prevent necrosis. Pancreatic duct stenting is used to prevent post-ERCP pancreatitis, not to treat gallstone pancreatitis. Transhepatic drainage is for cholangitis when ERCP fails or is unavailable.`,
    },
    {
      id: 'q5',
      question: `A 38-year-old woman with mild gallstone pancreatitis is pain-free and eating on the fourth day. Liver tests have normalised and ultrasound shows a normal-calibre duct. She lives about 300 km from the hospital. What is the most appropriate plan for her gallbladder?`,
      options: [
        `Discharge and review in clinic in three months to decide on surgery`,
        `Interval cholecystectomy after six weeks once inflammation has settled`,
        `Laparoscopic cholecystectomy during the current admission`,
        `ERCP and sphincterotomy, with no cholecystectomy`,
        `Oral ursodeoxycholic acid and dietary fat restriction`,
      ],
      correctAnswer: 2,
      explanation: `The PONCHO trial showed that same-admission cholecystectomy for mild gallstone pancreatitis substantially reduces readmission for recurrent biliary complications compared with interval surgery, without increasing difficulty. Her distance from hospital strengthens the case. Delaying surgery for weeks or months exposes her to recurrent, possibly more severe, attacks. ERCP and sphincterotomy alone is reserved for patients unfit for surgery. Ursodeoxycholic acid does not reliably prevent recurrent pancreatitis and is not an alternative to cholecystectomy.`,
    },
    {
      id: 'q6',
      question: `A 47-year-old man with necrotising pancreatitis involving 40% of the gland has been improving on the ward. On the 18th day he develops fever of 39 °C, tachycardia and rising CRP. Chest X-ray, urine and line cultures are unremarkable. CT shows an acute necrotic collection containing gas bubbles, with no previous intervention. He is haemodynamically stable. What is the most appropriate management now?`,
      options: [
        `Start a carbapenem and continue supportive care, aiming to postpone drainage until the collection is walled off if he remains stable`,
        `Urgent laparotomy and open necrosectomy`,
        `Fine-needle aspiration for culture before any treatment is considered`,
        `Antifungal therapy and total parenteral nutrition`,
        `Immediate percutaneous drainage followed by necrosectomy within 24 hours`,
      ],
      correctAnswer: 0,
      explanation: `Gas in a necrotic collection without prior intervention, with clinical deterioration, indicates infected necrosis. In a stable patient, antibiotics that penetrate necrosis are started and intervention postponed until walling off, as supported by POINTER; some patients need no drainage. Early open necrosectomy at under three weeks is associated with high morbidity and mortality. FNA is no longer routinely required when clinical and CT findings are clear. Prophylactic antifungals and TPN are not indicated. Immediate drainage showed no advantage over postponement.`,
    },
    {
      id: 'q7',
      question: `A 29-year-old woman presents with typical pancreatitis pain. Her serum is milky in appearance and amylase is within the normal range. She has poorly controlled diabetes and takes a combined oral contraceptive. Which investigation is most likely to establish the cause?`,
      options: [
        `Serum corrected calcium`,
        `Endoscopic ultrasound`,
        `Serum IgG4`,
        `Serum triglycerides`,
        `Genetic testing for PRSS1 mutation`,
      ],
      correctAnswer: 3,
      explanation: `Lactescent serum, a falsely normal amylase, uncontrolled diabetes and oestrogen use all point to hypertriglyceridaemia-induced pancreatitis; triglycerides above about 11.3 mmol/L are typical, and very high levels interfere with the amylase assay. Lipase and triglycerides should be measured promptly because fasting lowers triglycerides quickly. Calcium should be checked in all patients but nothing here suggests hyperparathyroidism. EUS is for idiopathic cases after recovery. IgG4 is relevant to autoimmune pancreatitis, and genetic testing to recurrent disease in the young.`,
    },
    {
      id: 'q8',
      question: `A 60-year-old man is admitted with acute pancreatitis. Within 48 hours his results are: white cell count 17 × 10^9/L, glucose 8 mmol/L, urea 18 mmol/L, calcium 1.85 mmol/L, albumin 30 g/L, PaO2 9.5 kPa and LDH 450 IU/L. What is his modified Glasgow-Imrie score?`,
      options: [
        `4`,
        `5`,
        `3`,
        `6`,
        `2`,
      ],
      correctAnswer: 1,
      explanation: `The Glasgow criteria score one point each for age above 55 (yes), white cell count above 15 (yes), urea above 16 (yes), calcium below 2 (yes) and albumin below 32 (yes): five points. Glucose of 8 is below the threshold of 10, PaO2 of 9.5 kPa is above 8, and LDH of 450 is below 600, so these score nothing. A score of 3 or more predicts severe disease, so he should be managed in a high-dependency setting. The other options reflect common errors in applying thresholds.`,
    },
    {
      id: 'q9',
      question: `Six weeks after an attack of interstitial pancreatitis, a 44-year-old man has a 7 cm round retrogastric collection on CT with a thick enhancing wall and homogeneous fluid content. He is eating normally, has no pain and has gained weight. What is the most appropriate management?`,
      options: [
        `Endoscopic cystgastrostomy because the collection exceeds 6 cm`,
        `Percutaneous external drainage to prevent rupture`,
        `Open cystojejunostomy with biopsy of the cyst wall`,
        `Distal pancreatectomy`,
        `Observation with repeat imaging, intervening only if symptoms or complications develop`,
      ],
      correctAnswer: 4,
      explanation: `This is a pseudocyst: a fluid-only collection with a mature wall more than four weeks after interstitial pancreatitis. Modern guidelines have abandoned the 6 cm and six-week rule; size alone is not an indication, and many asymptomatic pseudocysts resolve or remain harmless. Drainage, endoscopic or surgical, is for symptoms, infection, bleeding, obstruction or enlargement. Percutaneous drainage risks an external fistula. Resection is reserved for special situations such as a disconnected tail or suspected neoplasm.`,
    },
    {
      id: 'q10',
      question: `A 52-year-old woman with severe necrotising pancreatitis is in intensive care on the fourth day. She has received large fluid volumes. Her abdomen is tense, urine output has fallen to 10 mL/h despite adequate filling, and ventilation pressures are rising. Bladder pressure is 26 mmHg. What is the most appropriate first step?`,
      options: [
        `Immediate open necrosectomy`,
        `A further fluid bolus of 1 litre`,
        `Nasogastric and rectal decompression, optimised sedation, fluid restriction and percutaneous drainage of any large ascites`,
        `Start a carbapenem for presumed infected necrosis`,
        `CT-guided drainage of the acute necrotic collection`,
      ],
      correctAnswer: 2,
      explanation: `Sustained intra-abdominal pressure above 20 mmHg with new organ dysfunction is abdominal compartment syndrome. The first steps are conservative: decompress the gut, improve abdominal wall compliance with sedation and analgesia, stop further positive fluid balance and drain ascites percutaneously. Decompressive laparotomy is used if these fail. More fluid worsens the problem. Necrosectomy on the fourth day is dangerous and does not address the cause. There is no evidence of infection to justify antibiotics, and drainage of an early necrotic collection is not indicated for this.`,
    },
    {
      id: 'q11',
      question: `A 33-year-old man is admitted with mild alcohol-related pancreatitis. On the second day his pain is controlled, he has no nausea or vomiting and he says he is hungry. Bowel sounds are present. What is the most appropriate nutritional plan?`,
      options: [
        `Keep nil by mouth until serum lipase normalises`,
        `Start a low-fat oral diet now as tolerated`,
        `Insert a nasojejunal tube and start enteral feeding`,
        `Start peripheral parenteral nutrition`,
        `Clear fluids only for 72 hours before any solids`,
      ],
      correctAnswer: 1,
      explanation: `In mild pancreatitis, early oral feeding once pain and nausea have settled is safe, shortens hospital stay and need not wait for enzymes to normalise. A low-fat solid diet is as well tolerated as clear liquids, so a stepwise clear-fluid period is unnecessary. Tube feeding is for patients with severe disease who cannot eat. Parenteral nutrition is reserved for those in whom enteral feeding fails and carries a higher risk of infection. Waiting for lipase to fall has no physiological basis.`,
    },
    {
      id: 'q12',
      question: `Five weeks into an attack of necrotising pancreatitis, a 49-year-old man has suspected infected walled-off necrosis. CT shows a 12 cm encapsulated collection with solid debris abutting the posterior wall of the stomach, not extending into the paracolic gutters. He fails to improve on antibiotics. Endoscopic ultrasound and an experienced endoscopist are available. What is the most appropriate intervention?`,
      options: [
        `EUS-guided transgastric drainage with a stent, followed by endoscopic necrosectomy if he does not improve`,
        `Open necrosectomy through a midline laparotomy`,
        `Percutaneous transperitoneal drainage through the anterior abdominal wall`,
        `Total pancreatectomy`,
        `Continue antibiotics for a further six weeks without intervention`,
      ],
      correctAnswer: 0,
      explanation: `A walled-off collection abutting the stomach is ideal for the endoscopic step-up approach: transluminal drainage, then direct endoscopic necrosectomy only if needed. TENSION showed similar major outcomes to the surgical step-up approach but fewer fistulas and shorter stay. Open necrosectomy is reserved for failure of minimally invasive methods. A transperitoneal percutaneous route risks contaminating the peritoneum; the retroperitoneal route is preferred when percutaneous drainage is used. Resection is never indicated, and continuing antibiotics in a patient who is not improving delays needed drainage.`,
    },
    {
      id: 'q13',
      question: `A 46-year-old woman, three weeks into necrotising pancreatitis, suddenly becomes tachycardic and hypotensive. Haemoglobin has fallen from 11 to 7.5 g/dL and there is fresh blood in her percutaneous drain. What is the most appropriate next step after starting resuscitation?`,
      options: [
        `Emergency laparotomy and packing of the lesser sac`,
        `Upper gastrointestinal endoscopy`,
        `Tranexamic acid and observation`,
        `Irrigate the drain with cold saline`,
        `CT angiography followed by angiographic embolisation`,
      ],
      correctAnswer: 4,
      explanation: `Sudden bleeding into a necrotic cavity or drain in the late phase is usually from a pseudoaneurysm of the splenic, gastroduodenal or pancreaticoduodenal artery. CT angiography localises it and angiographic embolisation is the first-line treatment, with surgery reserved for failure or unavailability. Laparotomy in an inflamed retroperitoneum is technically very difficult and carries high mortality. Endoscopy may be useful for haemosuccus or gastric bleeding but does not treat a pseudoaneurysm in a collection. Tranexamic acid and irrigation do not control arterial bleeding.`,
    },
    {
      id: 'q14',
      question: `A 25-year-old man presents with severe epigastric pain six days after onset. He was treated at a private clinic with analgesics. Serum amylase is 1.5 times the upper limit of normal; lipase is not available. He has epigastric tenderness and guarding. Which investigation is most appropriate to establish the diagnosis?`,
      options: [
        `Repeat serum amylase in 24 hours`,
        `Plain abdominal X-ray`,
        `Diagnostic peritoneal lavage`,
        `Contrast-enhanced CT of the abdomen`,
        `Endoscopic retrograde cholangiopancreatography`,
      ],
      correctAnswer: 3,
      explanation: `Amylase returns to normal within a few days, so a late presenter may have pancreatitis with only a modest rise. When pain is typical but enzymes are below three times normal, characteristic imaging is the third criterion; contrast CT also excludes alternative diagnoses such as perforation, and at six days will show necrosis if present. Urinary amylase, if available, is another option, but a repeat serum amylase will only fall further. Plain films and peritoneal lavage are non-specific. ERCP is not a diagnostic test for pancreatitis.`,
    },
    {
      id: 'q15',
      question: `A 9-year-old girl from a rural community presents with colicky right upper quadrant and epigastric pain, vomiting and raised lipase. She passed a worm in her stool last week. Ultrasound shows a mobile, tubular echogenic structure within a dilated common bile duct. What is the most appropriate initial treatment in addition to supportive care?`,
      options: [
        `Urgent laparotomy and choledochotomy`,
        `Emergency cholecystectomy`,
        `Oral albendazole, with endoscopic extraction if the worm remains in the duct`,
        `ERCP and pancreatic duct stenting`,
        `Broad-spectrum antibiotics alone`,
      ],
      correctAnswer: 2,
      explanation: `This is biliary ascariasis causing pancreatitis, important in endemic tropical areas. Most worms leave the duct spontaneously with conservative treatment and anthelmintics such as albendazole; endoscopic extraction is used if the worm persists in the duct or if cholangitis develops, with surgery reserved for failure. Laparotomy is unnecessary as first-line treatment. Cholecystectomy does not address a worm in the bile duct. Pancreatic duct stenting is not indicated, and antibiotics alone ignore the cause unless there is cholangitis.`,
    },
    {
      id: 'q16',
      question: `A 48-year-old man with severe pancreatitis has been in intensive care for six days. He has ileus with large nasogastric aspirates, but no abdominal compartment syndrome. He is receiving no nutrition. Which approach to feeding is most appropriate?`,
      options: [
        `Start total parenteral nutrition through a central line immediately`,
        `Continue nil by mouth until the ileus resolves completely`,
        `Give oral clear fluids only`,
        `Place a nasojejunal tube and start low-rate enteral feeding, using parenteral nutrition only if targets are not met`,
        `Wait until the CT severity index has been calculated`,
      ],
      correctAnswer: 3,
      explanation: `Enteral nutrition is preferred to parenteral nutrition in severe pancreatitis because it maintains the gut barrier and reduces infection and organ failure. With large gastric aspirates, nasojejunal feeding bypasses the stomach and is more likely to be tolerated; low-rate trophic feeding can be built up. Parenteral nutrition is reserved for those in whom enteral feeding fails to meet requirements. Prolonged starvation worsens outcomes. Oral fluids are unlikely to be tolerated, and CT findings should not delay nutrition.`,
    },
    {
      id: 'q17',
      question: `A 58-year-old woman is admitted with her first attack of acute pancreatitis. She does not drink alcohol, takes no relevant drugs, and two ultrasounds show no gallstones. Triglycerides and calcium are normal. She recovers within a week. What is the most important next investigation?`,
      options: [
        `Pancreatic protocol CT or MRI after recovery to look for a neoplasm`,
        `Genetic testing for SPINK1 mutation`,
        `Sweat chloride test`,
        `Serum IgG4 only`,
        `No further investigation; label as idiopathic`,
      ],
      correctAnswer: 0,
      explanation: `In patients over 40 with an unexplained first attack, a pancreatic or ampullary tumour or an IPMN obstructing the duct must be excluded, so dedicated pancreatic CT or MRI after recovery, followed by EUS if needed, is the priority. Genetic and sweat testing are appropriate in children and young adults with recurrent attacks. IgG4 may be part of the work-up, but alone is insufficient and autoimmune pancreatitis rarely presents this way. Labelling her idiopathic without imaging risks missing cancer.`,
    },
    {
      id: 'q18',
      question: `A 40-year-old man is admitted with acute pancreatitis and a predicted severe course. The registrar wishes to start imipenem prophylactically because CT on the fifth day shows 35% necrosis. The patient is clinically stable with no evidence of infection. What is the most appropriate response?`,
      options: [
        `Agree, because prophylaxis reduces mortality in necrosis over 30%`,
        `Agree, but use a cephalosporin instead`,
        `Advise against prophylactic antibiotics and reserve them for suspected or proven infection`,
        `Give antifungal prophylaxis instead`,
        `Arrange fine-needle aspiration of the necrosis to guide prophylaxis`,
      ],
      correctAnswer: 2,
      explanation: `Trials and meta-analyses have shown that prophylactic antibiotics in necrotising or predicted severe pancreatitis do not reduce infected necrosis or mortality, and they select resistant organisms and fungi. All major guidelines advise against them. Antibiotics are indicated for cholangitis, extrapancreatic infection and suspected infected necrosis. Cephalosporins penetrate necrosis poorly and are no better as prophylaxis. Antifungal prophylaxis is not recommended. Aspiration of sterile necrosis in a stable patient risks introducing infection.`,
    },
    {
      id: 'q19',
      question: `A 31-year-old woman at 24 weeks' gestation presents with acute gallstone pancreatitis, which settles over five days with supportive care. Liver tests are normal and the duct is not dilated. She has had two episodes of biliary colic earlier in the pregnancy. What is the most appropriate plan?`,
      options: [
        `Defer all surgery until six weeks after delivery`,
        `ERCP and sphincterotomy during this admission`,
        `Induction of labour at 34 weeks followed by cholecystectomy`,
        `Ursodeoxycholic acid until delivery`,
        `Laparoscopic cholecystectomy during the second trimester, with obstetric involvement`,
      ],
      correctAnswer: 4,
      explanation: `Recurrent biliary events in pregnancy are common and risk maternal and fetal harm. Laparoscopic cholecystectomy is safe in pregnancy and the second trimester is the ideal time; she is at 24 weeks with recurrent symptoms, so surgery now, with obstetric input and fetal monitoring, is preferred. Deferring until after delivery exposes her to further attacks. ERCP is for duct stones or cholangitis, which she does not have. Early delivery is not indicated. Ursodeoxycholic acid does not prevent recurrent pancreatitis.`,
    },
    {
      id: 'q20',
      question: `On the third day of an attack of alcohol-related pancreatitis, a 45-year-old man becomes agitated, tremulous and sweaty, with tachycardia and visual hallucinations. Oxygen saturation is 97% on air and capillary glucose is 6.2 mmol/L. His last drink was four days ago. Which treatment is most appropriate?`,
      options: [
        `Intravenous haloperidol alone`,
        `Parenteral thiamine and a benzodiazepine according to a withdrawal protocol`,
        `Urgent CT of the pancreas to look for infected necrosis`,
        `Start a carbapenem for presumed sepsis`,
        `Intravenous 50% dextrose`,
      ],
      correctAnswer: 1,
      explanation: `Agitation, tremor, sweating, tachycardia and hallucinations three to four days after the last drink, with normal oxygen and glucose, indicate alcohol withdrawal progressing towards delirium tremens. Benzodiazepines are the treatment, with parenteral thiamine to prevent Wernicke encephalopathy. Haloperidol alone lowers the seizure threshold and does not treat withdrawal. Infected necrosis is unlikely on the third day and CT is not the first response. Antibiotics are not indicated without infection, and dextrose is unnecessary with normal glucose and should follow thiamine.`,
    },
    {
      id: 'q21',
      question: `A 28-year-old woman develops severe epigastric pain four hours after a diagnostic ERCP in which the pancreatic duct was repeatedly cannulated. Lipase is ten times normal. Which measure, given at the time of the procedure, has the best evidence for reducing the risk of this complication?`,
      options: [
        `Intravenous octreotide`,
        `Intravenous hydrocortisone`,
        `Rectal indomethacin 100 mg`,
        `Oral proton pump inhibitor`,
        `Intravenous gabexate`,
      ],
      correctAnswer: 2,
      explanation: `This is post-ERCP pancreatitis, with risk factors of young female sex and pancreatic duct cannulation. Rectal indomethacin or diclofenac 100 mg around the time of ERCP reduces its incidence, as shown in a landmark randomised trial, and a temporary pancreatic duct stent is used in high-risk cases. Octreotide and gabexate have not shown consistent benefit. Corticosteroids are ineffective. Proton pump inhibitors have no role in preventing post-ERCP pancreatitis.`,
    },
    {
      id: 'q22',
      question: `A 63-year-old man is admitted with acute pancreatitis. On admission he is confused, his blood urea nitrogen is 30 mg/dL, he has SIRS and a left pleural effusion on chest X-ray. What is his BISAP score and what does it imply?`,
      options: [
        `3, indicating low risk of death`,
        `4, indicating the need for urgent ERCP`,
        `2, indicating mild disease`,
        `4, indicating a low risk of necrosis`,
        `5, indicating a markedly increased risk of death`,
      ],
      correctAnswer: 4,
      explanation: `BISAP scores one point each for blood urea nitrogen above 25 mg/dL, impaired mental status, SIRS, age above 60 and pleural effusion. He has all five, giving a score of five; a score of 3 or more is associated with a markedly increased risk of death, so he needs high-dependency or intensive care. The score does not indicate a need for ERCP, which depends on cholangitis or obstruction. Options suggesting low risk misinterpret a high score.`,
    },
    {
      id: 'q23',
      question: `In a district hospital without CT, intensive care or blood gas analysis, a 50-year-old woman is admitted with acute pancreatitis. Which set of observations is most useful for detecting developing organ failure in the first 48 hours?`,
      options: [
        `Daily serum amylase and abdominal girth`,
        `Hourly urine output, pulse, blood pressure, respiratory rate and oxygen saturation, with 12–24-hourly urea and haematocrit`,
        `Twice-daily temperature and white cell count`,
        `Daily abdominal ultrasound for fluid collections`,
        `Daily serum lipase and liver tests`,
      ],
      correctAnswer: 1,
      explanation: `Organ failure in pancreatitis is cardiovascular, renal or respiratory, so hourly urine output, haemodynamics, respiratory rate and pulse oximetry detect it early without sophisticated tests. Rising urea and haematocrit indicate inadequate resuscitation and predict poor outcome. Enzymes do not reflect severity and need not be repeated. Temperature and white count reflect inflammation but not organ function. Daily ultrasound adds little in the early phase and does not detect organ failure.`,
    },
    {
      id: 'q24',
      question: `A 54-year-old man had a successful percutaneous left retroperitoneal drain placed for infected walled-off necrosis four days ago. Despite upsizing and regular flushing, he remains septic, and CT shows a large amount of solid necrosis around the drain. Minimally invasive surgical expertise is available. What is the most appropriate next step?`,
      options: [
        `Video-assisted retroperitoneal debridement along the drain tract`,
        `Remove the drain and continue antibiotics alone`,
        `Open distal pancreatectomy and splenectomy`,
        `Insert a second transperitoneal drain and wait four more weeks`,
        `Total parenteral nutrition and antifungal therapy`,
      ],
      correctAnswer: 0,
      explanation: `In the step-up approach, when drainage fails to bring improvement within about 72 hours, the next step is minimally invasive necrosectomy. VARD uses the existing retroperitoneal drain tract as a guide, avoiding the peritoneal cavity; PANTER showed this approach reduced major complications and death compared with primary open necrosectomy. Removing the drain abandons source control. Resection is never part of necrosectomy. A transperitoneal drain risks peritoneal contamination and further delay. Nutrition changes and antifungals do not address undrained infected necrosis.`,
    },
    {
      id: 'q25',
      question: `A 41-year-old man recovered from necrotising pancreatitis with 60% necrosis three months ago. He now reports bulky, pale, offensive stools, weight loss of 6 kg despite a good appetite, and thirst. Which pair of investigations is most appropriate?`,
      options: [
        `Serum amylase and abdominal X-ray`,
        `Serum lipase and stool microscopy for ova`,
        `CT of the abdomen and serum calcium`,
        `Fasting glucose or HbA1c, and faecal elastase`,
        `Colonoscopy and thyroid function tests`,
      ],
      correctAnswer: 3,
      explanation: `After extensive necrosis, loss of pancreatic tissue commonly causes exocrine insufficiency (steatorrhoea, weight loss) and endocrine insufficiency (type 3c diabetes, suggested by thirst). Fasting glucose or HbA1c and faecal elastase test for both, and treatment with insulin and pancreatic enzyme replacement follows. Enzymes in serum do not assess pancreatic function. Stool microscopy and colonoscopy look for other causes that are less likely here. CT may be needed later for collections but does not diagnose functional insufficiency.`,
    },
  ],
};

export default article;
