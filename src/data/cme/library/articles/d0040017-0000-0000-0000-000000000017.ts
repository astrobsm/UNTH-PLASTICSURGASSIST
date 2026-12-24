import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Pancreatic Cancer: Surgical Approach to Diagnosis, Staging and Resection`,

  overview: `Pancreatic ductal adenocarcinoma (PDAC) is one of the most lethal solid cancers in surgical practice. Most patients present late, most have unresectable or metastatic disease at diagnosis, and even after an apparently complete resection the majority develop recurrence. Yet surgery remains the only treatment that offers a realistic chance of long-term survival, and the outcome of the few patients who are resectable depends heavily on decisions made in the first weeks: whether the jaundice is drained or not, whether the CT scan was done properly, whether the patient is sent for neoadjuvant chemotherapy or straight to theatre, and whether the operation is done in a unit that can rescue complications.

The last two decades have transformed the field. Pancreaticoduodenectomy, once an operation with a mortality approaching one in four, now carries a mortality below 5% in high-volume centres. Adjuvant modified FOLFIRINOX has extended median survival after resection to more than four years in fit trial patients, compared with about three years for gemcitabine. Resectability is now defined precisely by the relationship of the tumour to the superior mesenteric artery, coeliac axis, common hepatic artery and the superior mesenteric and portal veins, and the borderline resectable category has given rise to neoadjuvant strategies that convert some patients to resection. Routine preoperative biliary stenting has been shown to cause harm, and the concepts of biological and conditional resectability have joined the purely anatomical one.

In Nigeria and much of West Africa the picture is different in important ways. Patients frequently present with deep jaundice, cachexia, ascites or a palpable mass; pancreas-protocol CT, endoscopic ultrasound and staging laparoscopy are concentrated in a few centres; CA 19-9 and chemotherapy are paid for out of pocket; and many surgeons will perform far more palliative bypasses than resections. A surgeon in this setting must therefore know both the modern evidence and the art of safe palliation.

This lecture covers the definitions, epidemiology, surgical anatomy, pathology, clinical features, investigation, staging and resectability assessment of pancreatic cancer, the preoperative preparation of the jaundiced patient, neoadjuvant and adjuvant therapy, the conduct of pancreaticoduodenectomy and distal pancreatectomy, the recognition and management of postoperative complications, palliation for unresectable disease, prognosis, special groups and practice in resource-limited settings. It is pitched for final-year medical students on Surgery 4, with the depth that senior residents need for the WACS and NPMCN Part II examinations.`,

  learningObjectives: [
    `Describe the epidemiology, risk factors, precursor lesions and molecular pathology of pancreatic ductal adenocarcinoma, and distinguish it from other periampullary and pancreatic neoplasms.`,
    `Recognise the clinical presentations of tumours of the pancreatic head, body and tail, and construct a differential diagnosis for painless obstructive jaundice.`,
    `Plan and interpret the investigation of suspected pancreatic cancer, including pancreas-protocol CT, MRI, endoscopic ultrasound with biopsy, CA 19-9 and staging laparoscopy.`,
    `Stage pancreatic cancer with the AJCC 8th edition TNM system and classify resectability as resectable, borderline resectable or locally advanced using NCCN and International Association of Pancreatology criteria.`,
    `Apply the evidence on preoperative biliary drainage, nutrition, prehabilitation and neoadjuvant therapy when preparing a patient for resection.`,
    `Outline the operative steps and principles of pancreaticoduodenectomy, distal pancreatectomy and venous resection, including the standard lymphadenectomy and margin assessment.`,
    `Diagnose and grade the major complications of pancreatic resection (postoperative pancreatic fistula, post-pancreatectomy haemorrhage and delayed gastric emptying) and manage them using a step-up approach.`,
    `Select appropriate surgical, endoscopic and medical palliation for unresectable disease, and adapt the pathway to resource-limited settings in Nigeria and West Africa.`,
  ],

  sections: [
    {
      title: `Definitions and Scope`,
      content: `"Pancreatic cancer" in everyday surgical use means **pancreatic ductal adenocarcinoma**, which accounts for about 85–90% of malignant pancreatic tumours. It arises from the ductal epithelium, is characterised by an intense desmoplastic stroma and a strong tendency to perineural and vascular invasion, and carries the poor prognosis that defines the disease.

Several other entities present in the same way, are investigated with the same tests and are often treated by the same operations, but behave very differently. A surgeon must keep them in mind because their prognosis is better and the threshold for resection is lower.`,
      subsections: [
        {
          title: `Periampullary Cancers`,
          content: `The term **periampullary cancer** covers four tumours that arise within about 2 cm of the ampulla of Vater and present with obstructive jaundice:

1. Adenocarcinoma of the head of the pancreas (the commonest, and the worst prognosis).
2. Ampullary carcinoma, arising from the ampulla itself.
3. Distal cholangiocarcinoma, arising in the intrapancreatic common bile duct.
4. Duodenal adenocarcinoma, arising from the periampullary duodenal mucosa.

All four are treated by pancreaticoduodenectomy when resectable. Ampullary and duodenal cancers produce jaundice early, when they are still small, and five-year survival after resection is considerably better than for PDAC. The final diagnosis often comes only from the resected specimen, which is one reason why a tissue diagnosis is not mandatory before resecting a mass that has the imaging features of a resectable periampullary cancer.`,
        },
        {
          title: `Other Pancreatic Neoplasms`,
          content: `| Neoplasm | Typical patient | Key features | Usual approach |
|---|---|---|---|
| Ductal adenocarcinoma | 60–80 years, smoker | Hypodense, ill-defined mass, duct dilatation | Resection if possible plus chemotherapy |
| Pancreatic neuroendocrine tumour | Any adult age | Hypervascular on arterial phase; may be functioning | Resection; better prognosis |
| Intraductal papillary mucinous neoplasm | Older adults | Duct dilatation with mucin; main or branch duct | Resect main duct or high-risk features |
| Mucinous cystic neoplasm | Middle-aged women | Body or tail cyst with ovarian-type stroma | Resection |
| Solid pseudopapillary neoplasm | Young women | Large mixed solid and cystic mass | Resection; excellent prognosis |
| Pancreatoblastoma | Children | Large mass, raised AFP in some | Resection plus chemotherapy |
| Lymphoma or metastasis | Variable | Bulky mass, no duct dilatation; renal cell metastases | Usually non-surgical; biopsy first |

Two benign conditions are classic mimics: **mass-forming chronic pancreatitis** and **autoimmune (IgG4-related) pancreatitis**. The latter produces a diffusely enlarged "sausage-shaped" pancreas, a raised serum IgG4 and a dramatic response to steroids; a Whipple operation for autoimmune pancreatitis is an avoidable disaster.`,
        },
      ],
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `Globally, pancreatic cancer is among the ten commonest causes of cancer death. GLOBOCAN 2020 estimated close to half a million new cases and almost as many deaths worldwide, which reflects how closely mortality tracks incidence. In high-income countries it has become the third or fourth leading cause of cancer death and is projected to rise further as populations age and as survival from other cancers improves. Overall five-year survival remains around 10%, although it is considerably higher for the minority who undergo resection and complete adjuvant chemotherapy.

The disease is rare before 40 years; the peak incidence is in the seventh and eighth decades, and men are slightly more often affected than women. In the United States, Black Americans have a higher incidence than White Americans, a difference attributed partly to smoking, diabetes and obesity.`,
      subsections: [
        {
          title: `The Nigerian and West African Picture`,
          content: `Reliable population-based incidence data for Nigeria and West Africa are limited. Cancer registries cover only parts of the population, many patients die without a tissue diagnosis, and deeply jaundiced patients are often labelled clinically as "obstructive jaundice" or "liver cancer" without further work-up. Recorded incidence is therefore lower than in high-income countries, but this almost certainly reflects under-ascertainment as well as a younger population structure.

Published hospital series from Nigerian teaching hospitals consistently describe the same pattern: presentation with advanced disease, deep jaundice, weight loss and often a palpable mass or ascites; a small proportion of patients considered for resection; and most patients managed with palliative surgical bypass or supportive care. As urbanisation, smoking, obesity and type 2 diabetes become more common, and as imaging improves, the number of recognised cases is expected to rise.`,
        },
        {
          title: `Risk Factors`,
          content: `| Category | Risk factor | Comment |
|---|---|---|
| Lifestyle | Cigarette smoking | Most important modifiable factor; roughly doubles risk |
| Lifestyle | Obesity, physical inactivity | Modest increase in risk |
| Lifestyle | Heavy alcohol use | Mainly through chronic pancreatitis |
| Medical | Long-standing type 2 diabetes | Modest increase in risk |
| Medical | New-onset diabetes after 50 years | May be an early sign of the cancer itself |
| Medical | Chronic pancreatitis | Risk rises with duration; highest in hereditary pancreatitis |
| Precursor lesion | IPMN, mucinous cystic neoplasm | Recognisable, resectable precursors |
| Genetic | Germline BRCA2, BRCA1, PALB2, ATM | Also relevant to PARP inhibitor therapy |
| Genetic | CDKN2A (familial atypical multiple mole melanoma) | High lifetime risk |
| Genetic | STK11 (Peutz–Jeghers syndrome) | Very high lifetime risk |
| Genetic | Lynch syndrome (mismatch repair genes) | Tumours may respond to immunotherapy |
| Genetic | PRSS1 (hereditary pancreatitis) | Very high risk by later life |
| Family history | Two or more first-degree relatives affected | Familial pancreatic cancer; consider surveillance |

Individuals at high inherited risk (for example, a germline mutation carrier with an affected relative) may be offered surveillance with MRI and endoscopic ultrasound in specialist centres, following the International Cancer of the Pancreas Screening (CAPS) Consortium recommendations. Population screening is not recommended because the disease is too uncommon and the tests are not accurate enough.`,
        },
      ],
    },
    {
      title: `Surgical Anatomy Relevant to Resection`,
      content: `The pancreas lies retroperitoneally across the first and second lumbar vertebrae. It is divided into the head (with the uncinate process), the neck, the body and the tail. The head sits in the C-loop of the duodenum; the neck lies directly anterior to the confluence of the superior mesenteric vein (SMV) and splenic vein, where they form the portal vein; the body crosses the aorta and the origin of the superior mesenteric artery (SMA); and the tail reaches the splenic hilum within the splenorenal ligament.

About 60–70% of ductal adenocarcinomas arise in the head and uncinate process, 15–20% in the body and the rest in the tail or diffusely. Head tumours obstruct the intrapancreatic common bile duct and the main pancreatic duct early (the "double duct sign"), which is why they present sooner and are more often resectable than body and tail tumours.`,
      subsections: [
        {
          title: `Arteries and Their Variants`,
          content: `The head is supplied by the anterior and posterior pancreaticoduodenal arcades, derived superiorly from the gastroduodenal artery (from the common hepatic artery) and inferiorly from the inferior pancreaticoduodenal artery (from the SMA). The body and tail are supplied by branches of the splenic artery, including the dorsal and great pancreatic arteries.

Arterial variants matter in every pancreatic resection:

- A **replaced or accessory right hepatic artery** arising from the SMA is found in roughly 10–20% of people. It runs behind the head of the pancreas and the portal vein, to the right of the bile duct, and is at risk during dissection of the hepatoduodenal ligament and uncinate process.
- A **replaced common hepatic artery** from the SMA is less common but even more dangerous.
- **Coeliac axis stenosis** from median arcuate ligament compression or atherosclerosis means that liver perfusion depends on retrograde flow from the SMA through the pancreaticoduodenal arcades and gastroduodenal artery. Ligating the gastroduodenal artery at pancreaticoduodenectomy can then cause hepatic ischaemia. The test clamp of the gastroduodenal artery, with palpation of a persisting hepatic artery pulse, is a standard intraoperative check.

These variants must be identified on the arterial phase of the preoperative CT and reported before the operation.`,
        },
        {
          title: `Veins, Nodes and the Mesopancreas`,
          content: `The SMV runs to the right of the SMA and receives the gastrocolic trunk of Henle anteriorly, the first jejunal vein (which often passes behind the SMA) and the inferior pancreaticoduodenal veins. Bleeding from the small, fragile tributaries draining the uncinate process into the right side of the SMV and portal vein is the main source of haemorrhage during pancreaticoduodenectomy. The inferior mesenteric vein joins the splenic vein or the SMV.

Lymphatic drainage of the head follows the arterial arcades to nodes around the pancreaticoduodenal arcades, the hepatoduodenal ligament, the common hepatic artery and the right side of the SMA. The fatty, nerve-rich and lymphatic tissue between the posterior surface of the head and uncinate process and the right side of the SMA is often called the **mesopancreas** or "SMA margin". It is the commonest site of a positive resection margin, because the tumour spreads along the neural plexus around the SMA. Complete clearance of this tissue down to the adventitia of the right side of the SMA, without stripping the plexus circumferentially, is a central principle of oncological pancreaticoduodenectomy.`,
        },
        {
          title: `Physiology Disturbed by Resection`,
          content: `The pancreas produces about 1.5 litres of alkaline, enzyme-rich juice a day, and its islets secrete insulin, glucagon and somatostatin. Resection and tumour-related duct obstruction cause:

- **Exocrine insufficiency**: steatorrhoea, weight loss and fat-soluble vitamin deficiency. It is present in most patients after pancreaticoduodenectomy and in many patients with unresected head tumours.
- **Endocrine insufficiency**: new or worsened diabetes, which after total pancreatectomy is a brittle "type 3c" diabetes because glucagon is also lost.
- Loss of the duodenum and its hormone production, which contributes to delayed gastric emptying and malabsorption of iron and calcium.

Pancreatic juice that leaks from a pancreatic anastomosis is activated by contact with bile and enteric contents, digests surrounding tissue and can erode arteries such as the gastroduodenal artery stump. This is the mechanism linking pancreatic fistula to late haemorrhage.`,
        },
      ],
    },
    {
      title: `Pathology and Molecular Biology`,
      content: `PDAC develops through recognisable precursor lesions. The commonest is **pancreatic intraepithelial neoplasia (PanIN)**, microscopic lesions in small ducts that are now graded as low-grade or high-grade. Cystic precursors, the intraductal papillary mucinous neoplasm (IPMN) and the mucinous cystic neoplasm, are visible on imaging and offer an opportunity for prevention by resection.

The macroscopic tumour is a firm, grey-white, poorly circumscribed mass. Microscopically it consists of infiltrating glands in a dense desmoplastic stroma that makes up most of the tumour volume, impairs drug delivery and helps explain the resistance to chemotherapy. Perineural invasion is found in the great majority of resected tumours and is the route by which the cancer reaches the coeliac and superior mesenteric plexuses, producing the characteristic back pain.`,
      subsections: [
        {
          title: `Genetic Progression`,
          content: `PDAC is driven by a consistent set of mutations:

| Gene | Type | Frequency in PDAC | Significance |
|---|---|---|---|
| KRAS | Oncogene | Over 90% | Early event, found even in low-grade PanIN |
| CDKN2A (p16) | Tumour suppressor | Most tumours | Loss in intermediate lesions |
| TP53 | Tumour suppressor | About three-quarters | Late event, high-grade lesions |
| SMAD4 (DPC4) | Tumour suppressor | About half | Associated with widespread metastasis |

A small but important subgroup has defects in DNA repair (germline or somatic BRCA1, BRCA2 or PALB2), which predict sensitivity to platinum agents and to the PARP inhibitor olaparib, and a smaller group has mismatch repair deficiency, which predicts a response to immune checkpoint inhibitors. Current guidelines therefore recommend germline genetic testing for every patient with PDAC where it is available, and molecular profiling of the tumour in patients fit for systemic therapy.`,
        },
        {
          title: `Patterns of Spread`,
          content: `The cancer spreads early and by several routes:

- **Local invasion** into the duodenum, common bile duct, SMV and portal vein, SMA, coeliac axis and retroperitoneum.
- **Perineural spread** along the nerve plexuses around the SMA and coeliac axis.
- **Lymphatic spread** to peripancreatic, hepatoduodenal and coeliac nodes, and later to para-aortic nodes, which are regarded as distant (M1) disease.
- **Haematogenous spread**, chiefly to the liver, then the lungs.
- **Transcoelomic spread** to the peritoneum and omentum, producing ascites and, rarely, an umbilical nodule (Sister Mary Joseph nodule) or a pelvic shelf (Blumer shelf).

Small liver and peritoneal deposits are frequently below the resolution of CT. This is why occult metastases are found at laparotomy or laparoscopy in a significant minority of patients thought to be resectable, and why systemic disease is assumed to be present at diagnosis even when it cannot be seen.`,
        },
      ],
    },
    {
      title: `Clinical Presentation`,
      content: `Symptoms are often vague at first and are commonly attributed to dyspepsia, so the diagnosis is delayed. The presentation depends mainly on the site of the tumour.`,
      subsections: [
        {
          title: `Tumours of the Head`,
          content: `The classic presentation is **painless progressive obstructive jaundice** with dark urine, pale stools and pruritus, often accompanied by anorexia and weight loss. In practice, many patients also have a dull epigastric or back pain, and pain does not exclude a resectable tumour, although severe constant back pain suggests retroperitoneal and neural invasion.

On examination the patient is jaundiced, often with scratch marks and wasting. A palpable, non-tender gallbladder in a jaundiced patient is **Courvoisier's sign**: in obstructive jaundice, a palpable gallbladder is unlikely to be due to gallstones, because a stone-bearing gallbladder is usually fibrosed and shrunken. The sign is a useful pointer to malignant distal obstruction, but it is not specific to pancreatic cancer and its absence does not exclude it. Hepatomegaly may be due to cholestasis or to metastases.

Other features include new-onset diabetes, steatorrhoea from duct obstruction, gastric outlet obstruction from duodenal invasion, and upper gastrointestinal bleeding from duodenal ulceration or splenic vein thrombosis with gastric varices.`,
        },
        {
          title: `Tumours of the Body and Tail`,
          content: `Body and tail tumours do not obstruct the bile duct, so they present late, usually with:

- Persistent epigastric pain radiating to the back, often eased by sitting forward.
- Marked weight loss and anorexia.
- An epigastric mass, ascites or hepatomegaly from metastases.
- Jaundice only from liver or hilar nodal metastases.

A body or tail tumour that is found because of jaundice is almost always unresectable.`,
        },
        {
          title: `Signs of Advanced or Systemic Disease`,
          content: `Look specifically for features that change management from resection to palliation:

- **Virchow's node** (left supraclavicular lymph node, Troisier's sign).
- Ascites, umbilical nodule, or a rectal shelf.
- Hepatomegaly with a hard, irregular edge.
- Migratory thrombophlebitis (**Trousseau's syndrome**) or unexplained deep vein thrombosis, reflecting the prothrombotic state of the disease.
- Severe cachexia with loss of muscle mass and performance status.

The ECOG performance status should be recorded at the first visit, because it determines eligibility for both major surgery and combination chemotherapy.`,
        },
        {
          title: `Differential Diagnosis of Obstructive Jaundice`,
          content: `| Cause | Typical features | Distinguishing investigation |
|---|---|---|
| Carcinoma of the pancreatic head | Elderly, weight loss, painless jaundice, Courvoisier gallbladder | CT: hypodense head mass, double duct sign |
| Ampullary carcinoma | Fluctuating jaundice, anaemia from occult bleeding | Endoscopy shows ampullary mass |
| Distal cholangiocarcinoma | Painless jaundice, no pancreatic mass | CT or MRCP: bile duct stricture, normal pancreatic duct |
| Choledocholithiasis | Pain, fever, fluctuating jaundice, shrunken gallbladder | Ultrasound or MRCP shows stones |
| Chronic pancreatitis with stricture | Long history of pain, alcohol, calcification | CT: calcification, smooth tapering stricture |
| Autoimmune pancreatitis | Diffuse enlargement, other IgG4 disease | Raised IgG4, steroid response |
| Hilar nodes or liver metastases | Known primary elsewhere | CT shows hilar obstruction rather than distal |
| Hepatocellular disease | Hepatitis B or C, stigmata of liver disease | Undilated ducts on ultrasound |

In Nigeria, hepatitis B related liver disease, hepatocellular carcinoma and drug-induced cholestasis (including herbal remedies) are common causes of jaundice. The first and most useful question is always whether the intrahepatic ducts are dilated on ultrasound.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigation has three aims, pursued in this order: confirm that the jaundice is obstructive and locate the obstruction; diagnose and stage the tumour; and assess the patient's fitness for treatment. The single most important rule is to obtain high-quality cross-sectional imaging **before** any biliary stent is inserted, because stent artefact and post-procedure inflammation make the assessment of the pancreatic head and vessels much less accurate.`,
      subsections: [
        {
          title: `Blood Tests and CA 19-9`,
          content: `Baseline tests include a full blood count, urea, electrolytes and creatinine, liver function tests (a predominantly cholestatic picture with raised bilirubin, alkaline phosphatase and gamma-glutamyl transferase), clotting profile (vitamin K malabsorption prolongs the prothrombin time), albumin, blood glucose or HbA1c, and hepatitis B and C serology.

**CA 19-9** is the standard tumour marker, but it has important limitations:

- It is not a screening test and is not diagnostic on its own.
- About 5–10% of people of European ancestry are Lewis antigen negative (Le a−b−) and cannot produce CA 19-9, however large the tumour. The Lewis-negative phenotype is reported to be considerably more frequent in people of African ancestry, so a normal CA 19-9 in a Nigerian patient with a typical mass is particularly weak evidence against cancer.
- It is falsely elevated by biliary obstruction and cholangitis from any cause, so a high value in a jaundiced patient should be repeated after biliary decompression.
- It is also raised in chronic pancreatitis, other gastrointestinal cancers and some benign conditions.

Its real value is prognostic and for monitoring. A very high value (many units use a threshold of about 500 U/mL after relief of jaundice) suggests occult metastatic disease and is a component of "biological" borderline resectability, and a fall during neoadjuvant chemotherapy suggests response. CEA and CA 125 add little but may help in Lewis-negative patients.`,
        },
        {
          title: `Ultrasound, CT and MRI`,
          content: `**Transabdominal ultrasound** is the first test in a jaundiced patient. It confirms dilated intrahepatic and extrahepatic ducts, may show a distended gallbladder, a head mass or liver metastases, and excludes gallstones. It is often limited by bowel gas over the pancreas.

**Pancreas-protocol multidetector CT** is the cornerstone of diagnosis and staging. It must include thin slices (3 mm or less) through the pancreas in a late arterial (pancreatic parenchymal) phase and a portal venous phase, with multiplanar and vessel reconstructions. PDAC typically appears as a hypoattenuating, ill-defined mass, with upstream dilatation of the pancreatic duct and atrophy of the gland, and common bile duct dilatation for head tumours. A small minority are isoattenuating and seen only through secondary signs such as an abrupt duct cut-off.

The radiology report should follow a structured template and state: the tumour size and site; the degree (in degrees of circumference) of contact with the SMA, coeliac axis, common hepatic artery, SMV and portal vein; any venous narrowing, contour deformity or thrombus; arterial variants; and the presence of liver lesions, ascites, peritoneal nodules or distant nodes. Chest CT is performed at the same time.

**MRI with diffusion-weighted imaging and MRCP** is more sensitive than CT for small liver metastases and is useful when CT shows indeterminate liver lesions, in patients with contrast allergy, and in characterising cystic lesions. **PET-CT** is not routine but may detect occult metastatic disease in patients with high CA 19-9 or equivocal findings before a major resection.`,
        },
        {
          title: `Endoscopic Ultrasound and Tissue Diagnosis`,
          content: `**Endoscopic ultrasound (EUS)** detects small tumours that are not seen on CT, assesses venous invasion and allows fine-needle aspiration or biopsy (FNA or FNB) with a low risk of needle-tract seeding. For head lesions sampled through the duodenum the needle passes through tissue that will be resected; for body and tail lesions sampled through the stomach wall the tract is not resected, and rare cases of gastric wall seeding have been reported.

Tissue diagnosis:

- Is **not required** before resection of a typical resectable periampullary mass in a fit patient, because a negative biopsy does not exclude cancer and delaying surgery to obtain one can be harmful.
- Is **required** before neoadjuvant chemotherapy or chemoradiotherapy, before palliative chemotherapy, and whenever the diagnosis is in doubt (suspected autoimmune pancreatitis, lymphoma, neuroendocrine tumour or metastasis).
- Should preferably be obtained by EUS. Percutaneous biopsy of a potentially resectable tumour should be avoided because of the small risk of peritoneal and tract seeding; biopsy of a liver lesion is entirely appropriate when it will confirm metastatic disease.

**ERCP** is now mainly therapeutic. It allows brush cytology of the bile duct (low sensitivity), biopsy of an ampullary tumour, and placement of a biliary stent when drainage is indicated.`,
        },
        {
          title: `Staging Laparoscopy`,
          content: `Despite good CT, a proportion of patients have small peritoneal or liver surface metastases that are only found at operation. Staging laparoscopy, with or without peritoneal washings for cytology and laparoscopic ultrasound, can detect these and spare the patient a non-therapeutic laparotomy.

It is used selectively, in patients at higher risk of occult metastases:

- Tumours of the body and tail.
- Large tumours (for example, more than 3 cm).
- Markedly raised CA 19-9 after biliary decompression.
- Equivocal findings on CT such as small-volume ascites or indeterminate peritoneal or liver lesions.
- Borderline resectable or locally advanced disease before or after neoadjuvant therapy.

Positive peritoneal cytology is regarded as M1 disease in most guidelines. Laparoscopy may be performed as a separate procedure or immediately before the planned resection under the same anaesthetic.`,
        },
      ],
    },
    {
      title: `Staging, Resectability and the Management Pathway`,
      content: `Two different classifications are used and must not be confused. The **TNM system** describes the extent of the tumour and is used for prognosis and for reporting the resected specimen. **Resectability criteria** describe the relationship of the tumour to the major vessels and determine whether the patient goes to theatre first, receives neoadjuvant therapy, or is treated as having locally advanced disease.`,
      subsections: [
        {
          title: `AJCC 8th Edition TNM Staging`,
          content: `The 8th edition simplified the T category, which is now based mainly on size, and divided nodal disease by the number of involved nodes.

| Category | Definition |
|---|---|
| T1 | Tumour 2 cm or less in greatest dimension (T1a, T1b and T1c subdivide this) |
| T2 | Tumour more than 2 cm but not more than 4 cm |
| T3 | Tumour more than 4 cm |
| T4 | Tumour involves the coeliac axis, SMA and/or common hepatic artery, regardless of size |
| N0 | No regional lymph node metastasis |
| N1 | Metastasis in one to three regional nodes |
| N2 | Metastasis in four or more regional nodes |
| M1 | Distant metastasis, including peritoneal deposits and positive cytology |

| Stage | Grouping |
|---|---|
| IA | T1 N0 M0 |
| IB | T2 N0 M0 |
| IIA | T3 N0 M0 |
| IIB | T1–T3 N1 M0 |
| III | T4 any N M0, or any T N2 M0 |
| IV | Any T any N M1 |

Accurate N staging requires adequate lymphadenectomy and examination of an adequate number of nodes; at least 12–15 nodes are commonly recommended for pancreaticoduodenectomy specimens.`,
        },
        {
          title: `Anatomical Resectability (NCCN)`,
          content: `The National Comprehensive Cancer Network (NCCN) criteria are the most widely used. Contact is measured in degrees of vessel circumference on CT.

| Category | Arterial criteria | Venous criteria |
|---|---|---|
| Resectable | No contact with coeliac axis, SMA or common hepatic artery | No contact with SMV or portal vein, or 180 degrees or less without contour irregularity |
| Borderline resectable (head) | Contact with common hepatic artery without extension to coeliac axis or hepatic bifurcation; SMA contact 180 degrees or less; variant artery contact | Contact over 180 degrees, or 180 degrees or less with contour irregularity or thrombosis, with vessel suitable for reconstruction; IVC contact |
| Borderline resectable (body or tail) | Coeliac contact 180 degrees or less; over 180 degrees without aortic involvement and with intact gastroduodenal artery (some classify as locally advanced) | As for head tumours |
| Locally advanced | SMA or coeliac contact over 180 degrees; first jejunal SMA branch contact; coeliac contact with aortic involvement | SMV or portal vein unreconstructable because of tumour or occlusion |

The broad logic is simple: **veins can be resected and reconstructed; arteries usually cannot**. Encasement of the SMA or coeliac axis means that a margin-negative resection is not possible without arterial resection, which carries high morbidity and is performed only in highly selected patients in expert centres after a good response to chemotherapy.`,
        },
        {
          title: `Biological and Conditional Resectability`,
          content: `The International Association of Pancreatology (IAP) consensus of 2017 added two further dimensions, often summarised as **ABC**:

- **A, anatomical**: the vessel-based criteria above.
- **B, biological**: features suggesting occult systemic disease even when the tumour is anatomically resectable, chiefly a CA 19-9 above about 500 U/mL or regional nodes that are clearly metastatic on imaging or biopsy.
- **C, conditional**: patient factors, chiefly an ECOG performance status of 2 or worse.

A patient who is anatomically resectable but biologically or conditionally borderline is increasingly offered neoadjuvant chemotherapy first. This allows time for occult metastases to declare themselves, so that the patient is spared an operation that would not help, and ensures that systemic therapy is delivered, which does not happen in a large proportion of patients whose recovery after a Whipple operation is complicated.`,
        },
        {
          title: `The Multidisciplinary Team Decision`,
          content: `Every patient with suspected pancreatic cancer should be discussed at a multidisciplinary team (MDT) meeting that includes a hepatopancreatobiliary surgeon, radiologist, gastroenterologist or endoscopist, medical and radiation oncologists, pathologist, palliative care specialist, dietitian and specialist nurse. The MDT decision rests on three questions: is there distant disease, what is the anatomical (and biological) resectability, and is the patient fit for treatment?`,
        },
        {
          title: `Stepwise Pathway`,
          content: `1. Confirm obstructive jaundice and duct dilatation on ultrasound.
2. Obtain pancreas-protocol CT of the abdomen and chest before any stent is placed.
3. Assess fitness: performance status, comorbidity, nutrition and frailty.
4. Stage the disease and classify resectability at the MDT.
5. If metastatic: obtain tissue (often from a liver lesion), palliate jaundice and gastric outlet obstruction, and refer for systemic therapy and palliative care.
6. If locally advanced: obtain tissue by EUS, give systemic chemotherapy, and restage after about 4–6 months; selected responders may be explored.
7. If borderline resectable: obtain tissue, drain the bile duct with a metal stent, give neoadjuvant chemotherapy (with or without chemoradiotherapy), restage, and resect if there is no progression.
8. If resectable and fit: proceed to surgery without routine biliary drainage, or consider neoadjuvant therapy if biological or conditional risk factors are present.
9. After resection: adjuvant chemotherapy, ideally modified FOLFIRINOX, started within about 12 weeks.
10. Surveillance and supportive care: pancreatic enzyme replacement, diabetes management and clinical follow-up.`,
        },
        {
          title: `Restaging After Neoadjuvant Therapy`,
          content: `CT after neoadjuvant chemotherapy is notoriously poor at distinguishing residual tumour from treatment-induced fibrosis, so the apparent vascular contact often does not regress even when the tumour has responded. Decisions to explore are therefore based on a combination of:

- Absence of new metastases or local progression on CT.
- A falling or normalising CA 19-9.
- Stable or improved performance status and nutrition.
- PET response in some centres.

Patients who meet these criteria are offered exploration, accepting that some will need venous resection or will be found to be unresectable at operation. Refusing to operate on the basis of persisting CT "contact" alone denies resection to many patients who would achieve a margin-negative resection.`,
        },
      ],
    },
    {
      title: `Preoperative Preparation`,
      content: `Pancreatic resection is a major operation in a patient who is often elderly, jaundiced, malnourished and diabetic. Careful preparation reduces complications.`,
      subsections: [
        {
          title: `Preoperative Biliary Drainage`,
          content: `Jaundice impairs immune function, renal function, coagulation and wound healing, so it was long assumed that routine preoperative stenting would reduce complications. The multicentre **DROP trial** (van der Gaag and colleagues, NEJM 2010) tested this in patients with a bilirubin of about 40–250 µmol/L and a cancer of the pancreatic head. Serious complications occurred in 74% of the routine drainage group and 39% of the early surgery group, mainly because of stent-related complications such as cholangitis, pancreatitis and stent occlusion, without any reduction in operative complications.

Current practice is therefore **not to stent routinely** when surgery can take place within about two weeks. Biliary drainage is indicated for:

- Cholangitis.
- Severe jaundice (many units use a bilirubin above about 250 µmol/L, roughly 15 mg/dL) or intractable pruritus.
- Renal impairment or severe malnutrition that needs correction before surgery.
- Neoadjuvant therapy, because chemotherapy cannot be given safely to a deeply jaundiced patient.
- An expected delay to surgery, which is common in resource-limited settings.

When drainage is needed, endoscopic placement of a **short fully covered self-expanding metal stent** is preferred, because it has a lower occlusion and cholangitis rate than a plastic stent and does not prevent subsequent pancreaticoduodenectomy. Percutaneous transhepatic drainage is used when ERCP fails or is unavailable. Bile cultures are taken at operation in stented patients, because their bile is usually colonised and perioperative antibiotics should cover the organisms grown.`,
        },
        {
          title: `Nutrition, Prehabilitation and Risk Assessment`,
          content: `Most patients have lost weight and many are sarcopenic. Preparation includes:

- Nutritional screening and assessment, with oral nutritional supplements for those at risk and enteral feeding for severe malnutrition.
- Pancreatic enzyme replacement therapy started preoperatively in patients with steatorrhoea or weight loss due to duct obstruction.
- Control of blood glucose.
- Correction of vitamin K dependent coagulopathy with intravenous vitamin K (phytomenadione 10 mg).
- Anaemia correction and blood group and crossmatch.
- Smoking cessation and alcohol abstinence.
- Prehabilitation: structured exercise, respiratory training and psychological preparation.
- Cardiopulmonary assessment proportionate to the patient's comorbidity, including cardiopulmonary exercise testing where available.
- Thromboprophylaxis planning, given the high venous thromboembolic risk.

Age itself is not a contraindication to resection; frailty and performance status matter more than the number of years.`,
        },
        {
          title: `Centralisation and Volume`,
          content: `There is a strong relationship between hospital and surgeon volume and outcome after pancreatic resection. High-volume centres achieve lower mortality mainly through better **rescue** from complications (interventional radiology, endoscopy, critical care and experienced nursing), rather than through fewer complications. This is the concept of "failure to rescue".

Where a well-equipped HPB unit is available, patients with potentially resectable disease should be referred to it. Where it is not, the surgeon must weigh honestly whether the resources needed to rescue a grade C pancreatic fistula or a sentinel bleed are present before embarking on a resection.`,
        },
      ],
    },
    {
      title: `Neoadjuvant and Adjuvant Therapy`,
      content: `Because pancreatic cancer is a systemic disease at diagnosis in most patients, chemotherapy is integral to curative treatment. Surgery alone cures very few.`,
      subsections: [
        {
          title: `Adjuvant Chemotherapy: The Evidence`,
          content: `| Trial | Comparison | Main finding |
|---|---|---|
| ESPAC-1 (2004) | Chemotherapy, chemoradiotherapy, both or neither after resection | 5-FU based chemotherapy improved survival; chemoradiotherapy did not |
| CONKO-001 (2007, 2013) | Gemcitabine versus observation | Gemcitabine improved disease-free and overall survival |
| ESPAC-3 (2010) | 5-FU with folinic acid versus gemcitabine | Similar survival; gemcitabine less toxic |
| ESPAC-4 (2017) | Gemcitabine plus capecitabine versus gemcitabine | Combination improved median survival (28.0 versus 25.5 months) |
| PRODIGE 24 (2018) | Modified FOLFIRINOX versus gemcitabine | Median survival 54.4 versus 35.0 months |

**Modified FOLFIRINOX** is now the standard adjuvant regimen for fit patients (ECOG 0–1). In PRODIGE 24 it was given every 14 days for 12 cycles: oxaliplatin 85 mg/m², irinotecan 150 mg/m², folinic acid 400 mg/m² and fluorouracil 2,400 mg/m² by continuous infusion over 46 hours, all intravenously, without the fluorouracil bolus of the original regimen. The trial began with irinotecan at 180 mg/m² and reduced it to 150 mg/m² after early diarrhoea; 150 mg/m² is the dose generally used today, with primary growth factor support or further reductions according to local protocols.

In Japan and parts of East Asia, adjuvant oral **S-1** was superior to gemcitabine in the JASPAC 01 trial and is a standard there; it is not widely used in African or Western practice.

For less fit patients, **gemcitabine plus capecitabine** (ESPAC-4: gemcitabine 1,000 mg/m² intravenously on days 1, 8 and 15 of a 28-day cycle with oral capecitabine 1,660 mg/m² a day for 21 of 28 days, for six cycles) or gemcitabine alone are used. Chemotherapy should start within about 12 weeks of surgery; ESPAC-3 data suggest that completing all cycles matters more than starting early. The routine use of adjuvant chemoradiotherapy differs between guidelines: it is used more in North America for margin-positive or node-positive disease and less in Europe.`,
        },
        {
          title: `Neoadjuvant Therapy`,
          content: `Neoadjuvant therapy is standard for **borderline resectable** disease and is increasingly used for resectable disease with adverse biological features. Its rationales are to treat micrometastatic disease early, to increase the rate of margin-negative resection, to select patients with favourable biology (those who progress during chemotherapy would not have benefited from surgery), and to guarantee that systemic therapy is delivered.

The Dutch **PREOPANC** trial of neoadjuvant gemcitabine-based chemoradiotherapy in resectable and borderline resectable disease showed a higher R0 rate and, on long-term follow-up, improved overall survival compared with upfront surgery. Regimens used in practice include FOLFIRINOX or gemcitabine with nab-paclitaxel, with or without chemoradiotherapy or stereotactic body radiotherapy. For clearly resectable disease, randomised trials of neoadjuvant FOLFIRINOX (such as the Scandinavian NORPACT-1 trial) have not shown a clear survival advantage over upfront surgery. Practice differs between guidelines and centres, and the optimal regimen and duration are the subject of ongoing trials; for clearly resectable disease with normal CA 19-9, upfront surgery followed by adjuvant mFOLFIRINOX remains an accepted standard.

Neoadjuvant therapy requires a tissue diagnosis, a reliable metal biliary stent and a centre able to monitor toxicity, and it carries a risk that cholangitis or stent occlusion during treatment will delay or derail the plan.`,
        },
      ],
    },
    {
      title: `Operative Surgery: Pancreatic Resections`,
      content: `Pancreaticoduodenectomy (the Kausch–Whipple operation) is the standard resection for tumours of the head, uncinate process and periampullary region. The classic operation includes a distal gastrectomy; the **pylorus-preserving pancreaticoduodenectomy** (PPPD, Traverso–Longmire) keeps the stomach and first 2–3 cm of duodenum. Randomised trials and meta-analyses have shown no consistent difference in survival, fistula rate or overall morbidity between the two, and the choice depends on tumour position and surgeon preference. A pylorus-resecting variant, which removes only the pyloric ring, is also used.

The operation has two phases: **resection**, which includes an assessment of resectability before any irreversible step, and **reconstruction**, which restores continuity of the pancreatic duct, bile duct and stomach to the jejunum.`,
      subsections: [
        {
          title: `Exploration and Assessment`,
          content: `The procedure begins with a careful search for contraindications to resection, often after a staging laparoscopy:

- Inspect and palpate the liver (with intraoperative ultrasound where available), peritoneum, omentum, root of the mesentery and pelvis.
- Sample any suspicious nodule for frozen section, and check the para-aortic (interaortocaval) nodes, whose involvement is regarded as distant disease by many surgeons.
- Perform an extended **Kocher manoeuvre** to mobilise the duodenum and pancreatic head off the IVC and aorta to the left renal vein, and assess the relationship of the head to the SMA by palpation from behind.
- Open the lesser sac, find the SMV below the neck of the pancreas, and confirm that a tunnel can be developed between the neck and the SMV and portal vein.

The **artery-first approach** describes a family of techniques (posterior, inferior, medial, left and uncinate approaches) that expose the SMA at its origin early in the procedure, before the point of no return, to confirm that the artery is not involved and that a margin-negative resection is possible. They also allow early control of a replaced right hepatic artery and the inferior pancreaticoduodenal arteries, reducing blood loss.`,
        },
        {
          title: `Resection Steps`,
          content: `Once resectability is established, the resection proceeds in a logical order:

1. Cholecystectomy, and division of the common hepatic duct above the cystic duct insertion, with a frozen section of the bile duct margin.
2. Dissection of the hepatoduodenal ligament with clearance of the nodes around the common hepatic artery and portal vein; identification, test clamping and ligation of the gastroduodenal artery after confirming hepatic arterial flow.
3. Division of the stomach (classic) or duodenum 2–3 cm beyond the pylorus (PPPD).
4. Division of the proximal jejunum about 10–15 cm beyond the duodenojejunal flexure, and delivery of the duodenum and jejunum beneath the mesenteric vessels to the right.
5. Transection of the pancreatic neck over the portal vein, with a frozen section of the pancreatic margin.
6. Dissection of the uncinate process off the SMV and SMA, ligating small venous tributaries and the inferior pancreaticoduodenal vessels, and clearing the tissue on the right side of the SMA to its adventitia.
7. Removal of the specimen, which is oriented and inked by the surgeon or pathologist.

**Standard lymphadenectomy** as defined by the International Study Group of Pancreatic Surgery (ISGPS, 2014) includes stations 5, 6, 8a, 12b1, 12b2, 12c, 13a, 13b, 14a, 14b, 17a and 17b. Extended lymphadenectomy including para-aortic and coeliac nodes has not improved survival in randomised trials and increases morbidity, particularly diarrhoea, so it is not recommended.`,
        },
        {
          title: `Venous and Arterial Resection`,
          content: `When the tumour involves the SMV or portal vein, venous resection is performed en bloc to achieve a clear margin. Perioperative mortality and long-term survival after venous resection in experienced hands are broadly similar to standard resection. The ISGPS classifies venous resection as:

| Type | Procedure |
|---|---|
| Type 1 | Partial venous excision with direct closure (venorrhaphy) |
| Type 2 | Partial venous excision with a patch (vein or synthetic) |
| Type 3 | Segmental resection with primary end-to-end anastomosis |
| Type 4 | Segmental resection with an interposition graft (internal jugular, left renal or synthetic) |

Division of the splenic vein, mobilisation of the root of the mesentery and the liver allow a tension-free primary anastomosis in many patients. Arterial resection and reconstruction, and distal pancreatectomy with coeliac axis resection (the modified Appleby procedure) for body tumours, are performed only in highly selected patients after a good response to neoadjuvant chemotherapy, in centres with the necessary expertise.`,
        },
        {
          title: `Reconstruction`,
          content: `The usual reconstruction (Child's method) brings a single jejunal limb up through the transverse mesocolon or retrocolic bed for three anastomoses in sequence:

1. **Pancreaticojejunostomy**, commonly a duct-to-mucosa anastomosis with an outer layer between the pancreatic capsule and jejunal seromuscular layer, or an invagination technique. A trans-anastomotic stent may be used for a small duct.
2. **Hepaticojejunostomy**, end-to-side, single layer, with absorbable sutures, placed about 10 cm downstream.
3. **Gastrojejunostomy** or duodenojejunostomy, about 40–50 cm further along, often antecolic.

**Pancreaticogastrostomy**, anastomosing the pancreatic remnant to the posterior wall of the stomach, is the main alternative. Randomised trials comparing pancreaticogastrostomy with pancreaticojejunostomy have given conflicting results for fistula rates, and no single technique has proved clearly superior; the surgeon's familiarity and the texture and duct size of the gland matter more.

Routine prophylactic drainage of the pancreatic anastomosis remains common, with early removal (for example, around the third day) when drain amylase is low. Somatostatin analogues to prevent fistula are used in some units; evidence is conflicting and guidelines differ.`,
        },
        {
          title: `Minimally Invasive Resection`,
          content: `Laparoscopic and robotic pancreaticoduodenectomy are performed in specialised high-volume centres. The Dutch LEOPARD-2 trial of laparoscopic pancreaticoduodenectomy was stopped early because of higher mortality in the laparoscopic arm during the learning phase, which underlines that this is not an operation to learn without structured training and high volume. Robotic approaches are expanding in selected centres. In contrast, laparoscopic distal pancreatectomy is well established, with randomised evidence showing faster functional recovery and non-inferior oncological resection compared with open surgery.`,
        },
        {
          title: `Distal Pancreatectomy for Body and Tail`,
          content: `Tumours of the body and tail are treated by **distal pancreatectomy with splenectomy**, because the splenic vessels run along the posterior surface of the gland and the splenic hilar nodes are part of the regional lymphatic field. The pancreas is transected to the left of the SMV and portal vein (or at the neck), and the stump is closed with a stapler or sutures; neither method has been shown to be superior for preventing fistula.`,
        },
        {
          title: `Radical Antegrade Modular Pancreatosplenectomy`,
          content: `**Radical antegrade modular pancreatosplenectomy (RAMPS)**, described by Strasberg, was designed to improve posterior margin clearance. The dissection proceeds from right to left (medial to lateral), dividing the pancreas at the neck first, ligating the splenic artery at its origin and the splenic vein at its junction with the SMV, and clearing nodes around the coeliac axis and SMA. The posterior plane is chosen according to tumour depth: anterior to the left adrenal gland (anterior RAMPS) or including the adrenal gland and Gerota's fascia (posterior RAMPS). The aim is a higher margin-negative rate.

Before splenectomy, patients should receive vaccines against pneumococcus, Haemophilus influenzae type b and meningococcus, ideally at least two weeks before an elective operation or, if not possible, at about two weeks after surgery.`,
        },
        {
          title: `Total Pancreatectomy`,
          content: `Total pancreatectomy is indicated when the tumour extends throughout the gland, when an IPMN involves the whole main duct, when a margin remains positive after re-resection, or occasionally as a planned alternative to a high-risk pancreatic anastomosis. It eliminates the risk of pancreatic fistula but causes complete exocrine insufficiency and brittle diabetes with a risk of severe hypoglycaemia because glucagon is also lost. Modern insulin regimens and continuous glucose monitoring have made the consequences more manageable, but in settings where patients cannot reliably obtain insulin and glucose monitoring, the decision must be made with great caution.`,
        },
      ],
    },
    {
      title: `Postoperative Care and Complications`,
      content: `Morbidity after pancreaticoduodenectomy remains high, around 30–50% even in expert hands, although mortality in high-volume centres is now below 5%. Postoperative care follows enhanced recovery principles: early mobilisation, early removal of the nasogastric tube, early oral intake, goal-directed fluids, multimodal analgesia (epidural or wound catheters), thromboprophylaxis with low-molecular-weight heparin, glycaemic control and early drain removal when drain amylase is low.

The complications specific to pancreatic surgery have been defined by the ISGPS, and every surgeon should use these definitions, because they standardise audit and research.`,
      subsections: [
        {
          title: `Postoperative Pancreatic Fistula`,
          content: `Postoperative pancreatic fistula (POPF) is the most important complication, because it drives abdominal sepsis and late haemorrhage. The 2016 ISGPS update defines it as drain output of any measurable volume with an amylase level more than three times the upper limit of normal serum amylase on or after the third postoperative day, **associated with a clinically relevant development or condition**.

| Grade | Definition | Typical management |
|---|---|---|
| Biochemical leak (formerly grade A) | Raised drain amylase with no clinical consequence | Drain removed in time; no change in management; not counted as a fistula |
| Grade B | Persistent drainage beyond three weeks, or a change in management: percutaneous or endoscopic drainage, angiographic treatment of bleeding, or signs of infection without organ failure | Antibiotics, nutritional support, image-guided drainage |
| Grade C | Reoperation, single or multiple organ failure, or death related to the fistula | Critical care, reoperation (drainage, completion pancreatectomy or disconnection) |

Risk factors are captured in the **Fistula Risk Score** (Callery and colleagues): soft gland texture, a small pancreatic duct (the score rises as the duct narrows below 5 mm and is highest at 1 mm or less), high-risk pathology (ampullary, duodenal, cystic or neuroendocrine rather than PDAC or chronic pancreatitis, because a normal soft gland leaks more readily) and high blood loss. Ironically, PDAC with a firm, fibrotic gland and dilated duct has a relatively low fistula risk.

Management follows a **step-up approach**: keep the drain, treat sepsis, CT-guided percutaneous drainage of collections, nutritional support (enteral where possible), and reoperation only for uncontrolled sepsis or haemorrhage.`,
        },
        {
          title: `Post-Pancreatectomy Haemorrhage`,
          content: `Post-pancreatectomy haemorrhage (PPH) is classified by timing (early, within 24 hours; late, after 24 hours), location (intraluminal or extraluminal) and severity, into grades A–C.

- **Early haemorrhage** is usually a technical problem (a slipped ligature, an unsecured vessel on the uncinate margin, or bleeding from an anastomosis) and is managed by endoscopy for intraluminal bleeding or prompt reoperation.
- **Late haemorrhage**, typically after the first week, is usually caused by erosion of a vessel (classically the gastroduodenal artery stump, hepatic artery or splenic artery) by a pancreatic fistula or abscess, producing a pseudoaneurysm.

A **sentinel bleed**, a small self-limiting bleed from the drain or into the bowel, often precedes a catastrophic haemorrhage by hours or days. It must prompt urgent CT angiography and, if a pseudoaneurysm is found, angiographic embolisation or a covered stent. Late PPH carries a high mortality, and interventional radiology is the first-line treatment where available; relaparotomy in an inflamed field is difficult and dangerous.`,
        },
        {
          title: `Delayed Gastric Emptying and Other Complications`,
          content: `**Delayed gastric emptying (DGE)** is one of the commonest complications. The ISGPS grades it by the duration of nasogastric decompression and the time to tolerate solid food:

| Grade | Nasogastric tube needed | Unable to tolerate solid oral intake by |
|---|---|---|
| A | 4–7 days, or reinsertion after the third day | Seventh postoperative day |
| B | 8–14 days, or reinsertion after the seventh day | Fourteenth postoperative day |
| C | More than 14 days, or reinsertion after the fourteenth day | Twenty-first postoperative day |

DGE is often secondary to an intra-abdominal complication such as a fistula or collection, so a CT scan is warranted when it occurs. Treatment is nasogastric decompression, nutritional support (nasojejunal feeding or parenteral nutrition if needed) and prokinetics such as erythromycin or metoclopramide.

Other complications include bile leak from the hepaticojejunostomy (usually managed with drainage), chyle leak (managed with a low-fat or medium-chain triglyceride diet and, if persistent, parenteral nutrition or somatostatin analogues), intra-abdominal abscess, wound infection, pneumonia, venous thromboembolism, cholangitis and anastomotic stricture later on, and marginal ulceration at the gastrojejunostomy (prevented with a proton pump inhibitor).`,
        },
        {
          title: `Long-Term Consequences`,
          content: `- **Exocrine insufficiency** is common and under-treated. Pancreatic enzyme replacement therapy (PERT) should be taken with food; a typical starting dose for adults is about 40,000–50,000 lipase units with each main meal and about half that with snacks, titrated to symptoms and weight. A proton pump inhibitor may improve efficacy.
- **Diabetes** develops or worsens in a proportion of patients and must be screened for.
- Fat-soluble vitamin deficiency and osteoporosis should be assessed during follow-up.
- **Recurrence** occurs in most patients, both locally (at the SMA margin and surgical bed) and distantly (liver, peritoneum, lungs), mostly within the first two years.

Follow-up typically involves clinical review, CA 19-9 and CT at intervals (for example, every 3–6 months for the first two years), although evidence that intensive surveillance improves survival is limited, and guidelines differ.`,
        },
      ],
    },
    {
      title: `Palliation of Unresectable Disease`,
      content: `Most patients are never resectable, and good palliation is as much part of the surgeon's craft as resection. The three main problems are **biliary obstruction**, **duodenal obstruction** and **pain**; the others are cachexia, depression, thrombosis and the need for honest communication with the patient and family.`,
      subsections: [
        {
          title: `Biliary and Duodenal Obstruction`,
          content: `| Problem | Endoscopic or radiological option | Surgical option | Comment |
|---|---|---|---|
| Biliary obstruction | ERCP with self-expanding metal stent; percutaneous transhepatic stent | Roux-en-Y hepaticojejunostomy or choledochojejunostomy | Metal stents are preferred if life expectancy exceeds about 3 months |
| Duodenal obstruction | Endoscopic enteral stent; EUS-guided gastroenterostomy in expert centres | Gastrojejunostomy (open or laparoscopic) | Surgery gives more durable relief when survival is expected to be longer |
| Both | Biliary and duodenal stents | Double bypass | Double bypass is reasonable if found unresectable at laparotomy |

When a patient is found to be unresectable at laparotomy, many surgeons perform a **double bypass**: a Roux-en-Y hepaticojejunostomy and a gastrojejunostomy. A prophylactic gastrojejunostomy reduces the later development of gastric outlet obstruction. Cholecystojejunostomy is quicker but less reliable, because tumour may soon obstruct the cystic duct junction; it should be used only when the cystic duct joins the common duct well above the tumour and is patent.

The Dutch SUSTENT trial compared duodenal stenting with gastrojejunostomy for malignant gastric outlet obstruction: stenting allowed faster return to eating, whereas gastrojejunostomy gave more durable relief and fewer re-interventions. The choice should therefore be guided by expected survival and local expertise.`,
        },
        {
          title: `Pain, Cachexia and Thrombosis`,
          content: `- **Pain** is managed by the World Health Organization analgesic approach, with regular strong opioids (oral morphine where available) and laxatives. **Coeliac plexus neurolysis**, by EUS guidance, percutaneous injection or at laparotomy, can reduce pain and opioid use. Palliative radiotherapy may help resistant pain.
- **Cachexia and malabsorption** are improved by pancreatic enzyme replacement, dietetic advice and treatment of depression.
- **Venous thromboembolism** is common; cancer-associated thrombosis is treated with low-molecular-weight heparin or, in selected patients, a direct oral anticoagulant.
- **Pruritus** that persists after biliary drainage may respond to cholestyramine or other agents.`,
        },
        {
          title: `Palliative Systemic Therapy`,
          content: `For fit patients with metastatic disease, **FOLFIRINOX** improved median survival compared with gemcitabine (11.1 versus 6.8 months in the ACCORD 11 trial, Conroy and colleagues, NEJM 2011), and **gemcitabine with nab-paclitaxel** also improved survival compared with gemcitabine alone in the MPACT trial (Von Hoff and colleagues, NEJM 2013). NALIRIFOX (liposomal irinotecan, oxaliplatin, fluorouracil and folinic acid) has also shown benefit in first-line treatment. Patients with a germline BRCA mutation whose disease is controlled on platinum-based chemotherapy may receive maintenance olaparib (POLO trial), and those with mismatch repair deficient tumours may benefit from immunotherapy.

Patients with poor performance status are best served by gemcitabine alone or best supportive care. Early referral to palliative care improves quality of life and should not wait until all treatment options are exhausted.`,
        },
      ],
    },
    {
      title: `Prognosis and Pathology Reporting`,
      content: `Survival depends on stage, completeness of resection and receipt of chemotherapy. Patients with metastatic disease usually survive less than a year even with chemotherapy, those with locally advanced disease about one year or somewhat longer, and those who undergo resection followed by modern adjuvant therapy have a median survival of several years in trial populations, although trial patients are fitter than the general population. Even after resection, most patients eventually die of recurrence. Periampullary cancers of ampullary, duodenal and distal bile duct origin have a better prognosis than PDAC.`,
      subsections: [
        {
          title: `Margins and Prognostic Factors`,
          content: `The definition of a clear margin matters. Many European pathologists, following the Royal College of Pathologists, define **R1** as tumour within 1 mm of a margin, whereas the traditional definition (still used in some American reports) is tumour at the inked margin itself. Using the 1 mm rule, R1 rates in carefully examined specimens are much higher than older series suggested. The surgeon should know which definition the pathologist is using.

The key margins to be reported are the SMA (mesopancreatic) margin, the SMV groove, the posterior surface, the anterior surface, the pancreatic transection margin, the bile duct and the enteric margins.

Adverse prognostic factors include:

- Positive margins (R1 or R2).
- Lymph node involvement, especially N2 disease.
- Large tumour size and poor differentiation.
- Perineural and lymphovascular invasion.
- A high CA 19-9 that does not normalise after resection.
- Failure to complete adjuvant chemotherapy.

Favourable factors include a major pathological response to neoadjuvant therapy, small node-negative tumours and periampullary origin other than the pancreas.`,
        },
      ],
    },
    {
      title: `Special Groups and Resource-Limited Practice`,
      content: `Pancreatic cancer occurs predominantly in older adults, but a surgeon will occasionally encounter it in other groups, and the setting in which care is delivered changes what is possible.`,
      subsections: [
        {
          title: `Elderly, Pregnant and Young Patients`,
          content: `- **Elderly patients**: chronological age alone is not a contraindication to pancreaticoduodenectomy. Selected fit patients over 75 years achieve acceptable outcomes in high-volume units, but they tolerate complications poorly. Frailty assessment, nutrition and performance status should guide the decision, and patient preferences about the trade-off between survival and quality of life must be explored.
- **Pregnancy**: pancreatic cancer in pregnancy is rare. Jaundice is more often caused by intrahepatic cholestasis of pregnancy, gallstones, acute fatty liver or hepatitis. MRI without gadolinium and EUS are the preferred investigations. Management requires a multidisciplinary team including obstetricians and neonatologists; surgery is generally safest in the second trimester, and timing of delivery and chemotherapy is individualised.
- **Children and adolescents**: ductal adenocarcinoma is exceptionally rare. The pancreatic tumours of childhood include **pancreatoblastoma** in young children and **solid pseudopapillary neoplasm** in adolescent girls and young women. Both are treated primarily by complete surgical resection (pancreaticoduodenectomy or distal pancreatectomy, using spleen preservation when oncologically safe) and have a much better prognosis than adult PDAC.
- **Young adults with PDAC**: consider a hereditary syndrome, offer germline testing and genetic counselling to the family.`,
        },
        {
          title: `Practice in Resource-Limited Settings`,
          content: `In many Nigerian and West African hospitals the ideal pathway must be adapted. Principles that preserve safety include:

1. **Image before you stent.** Even without a dedicated pancreas protocol, insist on a contrast CT with arterial and portal venous phases before ERCP or surgery, and ask the radiologist specifically about the SMA, SMV and liver.
2. **Recognise the patient who cannot benefit from resection.** Ascites, hepatic metastases, a palpable supraclavicular node, poor performance status and severe cachexia usually mean palliation only.
3. **Do not delay drainage in a patient who will wait.** Where surgery cannot occur within about two weeks, or the bilirubin is very high, biliary drainage (endoscopic, percutaneous or surgical) is justified.
4. **Refer potentially resectable patients** to a unit with HPB surgery, interventional radiology and critical care where possible; outcomes depend on rescue.
5. **Know a safe palliative operation well.** Where stents are unaffordable or unavailable, an open Roux-en-Y hepaticojejunostomy with gastrojejunostomy gives durable palliation with acceptable risk.
6. **Get a tissue diagnosis before chemotherapy**, and at laparotomy for unresectable disease take a biopsy (a node or liver deposit is safer than a deep pancreatic biopsy).
7. **Use available chemotherapy rationally.** Gemcitabine alone or gemcitabine plus capecitabine are feasible in many centres when FOLFIRINOX is unaffordable or too toxic for the patient.
8. **Integrate palliative care early**, including oral morphine, and communicate honestly with the family about prognosis and the cost of each option.

Financial toxicity is real: most patients pay out of pocket, and enrolment with the National Health Insurance Authority (NHIA) or a state health insurance scheme, or other social support, should be explored early. Prospective local audit of pancreatic resections, including complications graded by ISGPS definitions, is essential for any unit that undertakes this work.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Pancreatic ductal adenocarcinoma accounts for most pancreatic malignancies, presents late and has an overall five-year survival of about 10%; only 15–20% of patients are resectable at diagnosis.`,
    `Smoking is the main modifiable risk factor; chronic pancreatitis, diabetes, obesity, IPMN and inherited syndromes (BRCA2, PALB2, CDKN2A, STK11, Lynch, PRSS1) also increase risk.`,
    `About 60–70% of tumours arise in the head, presenting with painless obstructive jaundice; body and tail tumours present late with back pain and weight loss.`,
    `Pancreas-protocol CT, done before any biliary stent, is the key staging test; MRI helps with liver lesions and EUS provides tissue and detects small tumours.`,
    `CA 19-9 is not diagnostic, is raised by biliary obstruction and is absent in Lewis-negative patients; a high value after drainage suggests occult metastases.`,
    `Resectability depends on vascular contact: venous involvement can be resected and reconstructed, but SMA or coeliac encasement over 180 degrees means locally advanced disease.`,
    `Routine preoperative biliary drainage increases complications (DROP trial); stent only for cholangitis, very high bilirubin, neoadjuvant therapy or expected delay, preferably with a metal stent.`,
    `Pancreaticoduodenectomy (classic or pylorus-preserving) is the operation for head and periampullary tumours; distal pancreatectomy with splenectomy for body and tail tumours.`,
    `Adjuvant modified FOLFIRINOX is the standard for fit patients after resection; neoadjuvant therapy is standard for borderline resectable disease.`,
    `POPF, post-pancreatectomy haemorrhage and delayed gastric emptying are defined and graded by the ISGPS; a sentinel bleed demands urgent CT angiography.`,
    `Mortality after pancreatic resection is lowest in high-volume centres, largely because they rescue complications better.`,
    `Palliation of biliary and duodenal obstruction, pain, cachexia and thrombosis is a core surgical skill, especially where most patients present late.`,
  ],

  examTips: [
    `When asked about resectability, always structure the answer around three questions: distant metastases, vascular involvement (artery versus vein, degrees of contact) and patient fitness, then mention biological markers such as CA 19-9.`,
    `Quote the DROP trial accurately: routine preoperative stenting increased serious complications; know the specific indications for drainage and why metal stents are preferred.`,
    `Know the ISGPS definitions of pancreatic fistula (drain amylase more than three times upper limit of normal serum on or after day 3 with clinical relevance), with grades B and C, and the timing classification of haemorrhage.`,
    `Be able to draw the reconstruction after pancreaticoduodenectomy and name the three anastomoses in sequence, and to list the structures removed in a classic Whipple operation.`,
    `For the Courvoisier question, state the law correctly: in the presence of jaundice, a palpable gallbladder is unlikely to be due to stones; then note its limitations.`,
    `Distinguish TNM staging (size-based T, number-based N in the 8th edition) from resectability criteria; examiners penalise candidates who mix them.`,
    `In a viva on palliation, discuss both endoscopic and surgical options and justify the choice by expected survival, local resources and cost.`,
  ],

  clinicalPearls: [
    `A jaundiced patient with a double duct sign and no mass on CT still has pancreatic cancer until proven otherwise; ask for EUS.`,
    `Image first, stent later: a stent placed before CT degrades the assessment of the pancreatic head and the SMV.`,
    `Recheck CA 19-9 after biliary drainage; a value that remains very high suggests occult metastases and favours neoadjuvant therapy or staging laparoscopy.`,
    `Always look for a replaced right hepatic artery behind the portal vein on the preoperative CT, and test clamp the gastroduodenal artery before ligating it.`,
    `A small bleed from the drain a week after a Whipple operation is a sentinel bleed until proven otherwise; get CT angiography that day.`,
    `New-onset diabetes in a thin older adult with weight loss should raise suspicion of pancreatic cancer.`,
    `A diffusely enlarged, sausage-shaped pancreas with a raised IgG4 is autoimmune pancreatitis, not cancer; do not resect it.`,
    `Prescribe pancreatic enzymes at an adequate dose with meals; under-dosing is the commonest reason they "do not work".`,
  ],

  commonMistakes: [
    `Inserting a plastic biliary stent routinely in a patient who could have surgery within two weeks, increasing infective complications without benefit.`,
    `Interpreting a raised CA 19-9 in a deeply jaundiced patient as proof of cancer or of metastatic disease without repeating it after drainage.`,
    `Performing percutaneous biopsy of a potentially resectable pancreatic mass, or delaying resection to obtain a tissue diagnosis that is not needed.`,
    `Abandoning resection because of venous involvement alone, when venous resection and reconstruction would achieve a clear margin.`,
    `Proceeding to resection without checking for peritoneal and liver deposits, or without assessing the SMA before the point of no return.`,
    `Treating persistent "DGE" with prokinetics alone without imaging to exclude an underlying fistula or collection.`,
    `Ignoring a small sentinel bleed after pancreaticoduodenectomy.`,
    `Omitting enzyme replacement, vaccination before splenectomy or referral for adjuvant chemotherapy after resection.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, eds. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Pancreatic Adenocarcinoma. Current version. Plymouth Meeting, PA: NCCN.`,
    `Isaji S, Mizuno S, Windsor JA, et al. International consensus on definition and criteria of borderline resectable pancreatic ductal adenocarcinoma 2017. Pancreatology. 2018;18(1):2–11.`,
    `van der Gaag NA, Rauws EA, van Eijck CH, et al. Preoperative biliary drainage for cancer of the head of the pancreas. N Engl J Med. 2010;362(2):129–137.`,
    `Conroy T, Hammel P, Hebbar M, et al. FOLFIRINOX or gemcitabine as adjuvant therapy for pancreatic cancer. N Engl J Med. 2018;379(25):2395–2406.`,
    `Neoptolemos JP, Palmer DH, Ghaneh P, et al. Comparison of adjuvant gemcitabine and capecitabine with gemcitabine monotherapy in patients with resected pancreatic cancer (ESPAC-4): a multicentre, open-label, randomised, phase 3 trial. Lancet. 2017;389(10073):1011–1024.`,
    `Bassi C, Marchegiani G, Dervenis C, et al. The 2016 update of the International Study Group (ISGPS) definition and grading of postoperative pancreatic fistula: 11 years after. Surgery. 2017;161(3):584–591.`,
    `Wente MN, Bassi C, Dervenis C, et al. Delayed gastric emptying (DGE) after pancreatic surgery: a suggested definition by the International Study Group of Pancreatic Surgery (ISGPS). Surgery. 2007;142(5):761–768.`,
    `Wente MN, Veit JA, Bassi C, et al. Postpancreatectomy hemorrhage (PPH): an International Study Group of Pancreatic Surgery (ISGPS) definition. Surgery. 2007;142(1):20–25.`,
    `Bockhorn M, Uzunoglu FG, Adham M, et al. Borderline resectable pancreatic cancer: a consensus statement by the International Study Group of Pancreatic Surgery (ISGPS). Surgery. 2014;155(6):977–988.`,
    `Tol JA, Gouma DJ, Bassi C, et al. Definition of a standard lymphadenectomy in surgery for pancreatic ductal adenocarcinoma: a consensus statement by the International Study Group on Pancreatic Surgery (ISGPS). Surgery. 2014;156(3):591–600.`,
    `Callery MP, Pratt WB, Kent TS, Chaikof EL, Vollmer CM. A prospectively validated clinical risk score accurately predicts pancreatic fistula after pancreatoduodenectomy. J Am Coll Surg. 2013;216(1):1–14.`,
    `Conroy T, Desseigne F, Ychou M, et al. FOLFIRINOX versus gemcitabine for metastatic pancreatic cancer. N Engl J Med. 2011;364(19):1817–1825.`,
    `Von Hoff DD, Ervin T, Arena FP, et al. Increased survival in pancreatic cancer with nab-paclitaxel plus gemcitabine. N Engl J Med. 2013;369(18):1691–1703.`,
    `Golan T, Hammel P, Reni M, et al. Maintenance olaparib for germline BRCA-mutated metastatic pancreatic cancer. N Engl J Med. 2019;381(4):317–327.`,
    `Uesaka K, Boku N, Fukutomi A, et al. Adjuvant chemotherapy of S-1 versus gemcitabine for resected pancreatic cancer: a phase 3, open-label, randomised, non-inferiority trial (JASPAC 01). Lancet. 2016;388(10041):248–257.`,
    `Sung H, Ferlay J, Siegel RL, et al. Global cancer statistics 2020: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2021;71(3):209–249.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 64-year-old retired civil servant presents with three weeks of progressive painless jaundice, pruritus, pale stools and 6 kg weight loss. A non-tender mass is palpable in the right upper quadrant. Ultrasound shows dilated intrahepatic and extrahepatic ducts and a distended gallbladder without stones. What is the most appropriate next investigation?`,
      options: [
        `ERCP with plastic stent insertion`,
        `Serum CA 19-9 to confirm the diagnosis`,
        `Pancreas-protocol contrast-enhanced CT of the abdomen and chest`,
        `Percutaneous ultrasound-guided biopsy of the pancreatic head`,
        `Diagnostic laparotomy`,
      ],
      correctAnswer: 2,
      explanation: `The picture is a malignant distal biliary obstruction, most likely a periampullary or pancreatic head cancer. Pancreas-protocol CT is the key test for diagnosis, staging and resectability, and it must be done before any stent, which degrades image quality. ERCP and stenting are not routinely indicated and should follow imaging. CA 19-9 is neither diagnostic nor reliable in jaundice. Percutaneous biopsy risks seeding a resectable tumour, and laparotomy without staging is inappropriate.`,
    },
    {
      id: 'q2',
      question: `A 58-year-old man has a 2.5 cm hypodense mass in the pancreatic head on pancreas-protocol CT. There is a clear fat plane around the SMA, coeliac axis and common hepatic artery; the SMV has 90 degrees of tumour contact without contour irregularity. There are no metastases. His bilirubin is 180 µmol/L, there is no cholangitis, ECOG status is 0 and surgery can be performed in 10 days. What is the best management?`,
      options: [
        `Proceed to pancreaticoduodenectomy without preoperative biliary drainage`,
        `Preoperative ERCP and plastic stent, then surgery in 6 weeks`,
        `Neoadjuvant chemoradiotherapy for 6 months, then restage`,
        `Palliative double bypass`,
        `Palliative chemotherapy with gemcitabine and nab-paclitaxel`,
      ],
      correctAnswer: 0,
      explanation: `By NCCN criteria this tumour is resectable: no arterial contact and venous contact of 180 degrees or less without contour irregularity. The DROP trial showed that routine preoperative drainage in patients with bilirubin up to about 250 µmol/L increased serious complications; with surgery possible within two weeks, early surgery is preferred. Neoadjuvant therapy is standard for borderline resectable disease, not this case. Bypass and palliative chemotherapy deny a potentially curative resection.`,
    },
    {
      id: 'q3',
      question: `A 70-year-old woman with a pancreatic head mass has a serum CA 19-9 of 1,800 U/mL and a bilirubin of 320 µmol/L. CT shows no metastases. The surgical trainee concludes that she must have metastatic disease. What is the most appropriate interpretation?`,
      options: [
        `The value confirms metastatic disease and resection should be abandoned`,
        `The value confirms pancreatic adenocarcinoma rather than ampullary cancer`,
        `The value is irrelevant because CA 19-9 has no prognostic role`,
        `The value shows she is Lewis antigen negative`,
        `The value should be repeated after biliary decompression before conclusions are drawn`,
      ],
      correctAnswer: 4,
      explanation: `CA 19-9 is falsely raised by biliary obstruction and cholangitis, so a value measured in deep jaundice must be repeated after drainage. If it remains very high (above about 500 U/mL) it suggests occult metastatic disease and supports staging laparoscopy or neoadjuvant therapy. It cannot by itself confirm metastases or tumour type. It does have prognostic value. Lewis-negative individuals cannot produce CA 19-9 at all, so a high value excludes that state.`,
    },
    {
      id: 'q4',
      question: `CT in a 61-year-old man with a pancreatic head adenocarcinoma shows tumour contact of 270 degrees around the SMV with short-segment narrowing; the vein above and below is patent and suitable for reconstruction. There is no arterial contact and no metastasis. How is this tumour classified by NCCN criteria?`,
      options: [
        `Resectable`,
        `Borderline resectable`,
        `Locally advanced`,
        `Metastatic`,
        `Unresectable because venous resection is contraindicated`,
      ],
      correctAnswer: 1,
      explanation: `Venous contact of more than 180 degrees, or narrowing and contour irregularity, with a vein that can be safely reconstructed, defines borderline resectable disease. It is not resectable because the venous contact exceeds 180 degrees with deformity. Locally advanced disease requires SMA or coeliac encasement over 180 degrees or an unreconstructable vein. There are no distant metastases. Venous resection with reconstruction is an accepted, safe part of pancreaticoduodenectomy in experienced units, so it is not a contraindication.`,
    },
    {
      id: 'q5',
      question: `A 55-year-old woman has a pancreatic body adenocarcinoma encasing the SMA by 220 degrees, with no metastases on CT. Her performance status is ECOG 0. EUS biopsy confirms adenocarcinoma. What is the most appropriate initial management?`,
      options: [
        `Distal pancreatectomy with splenectomy`,
        `RAMPS with SMA resection`,
        `Coeliac plexus neurolysis alone`,
        `Systemic chemotherapy such as FOLFIRINOX, with restaging after several months`,
        `Total pancreatectomy`,
      ],
      correctAnswer: 3,
      explanation: `SMA encasement over 180 degrees defines locally advanced disease, which is not resectable upfront. Fit patients receive systemic combination chemotherapy, typically FOLFIRINOX or gemcitabine with nab-paclitaxel, and are restaged; a small number of responders may later be explored in expert centres. Distal pancreatectomy or RAMPS would leave tumour on the artery, and arterial resection is not a first-line option. Neurolysis treats pain but is not disease treatment. Total pancreatectomy does not address arterial encasement.`,
    },
    {
      id: 'q6',
      question: `A 66-year-old man with a resectable pancreatic head cancer was stented with a plastic stent elsewhere. Ten days later, while awaiting surgery, he develops rigors, fever of 39.4 °C and worsening jaundice. What is the most appropriate management?`,
      options: [
        `Intravenous antibiotics and urgent endoscopic stent exchange, preferably to a covered metal stent`,
        `Proceed to emergency pancreaticoduodenectomy`,
        `Oral antibiotics and surgery on the planned date`,
        `Percutaneous cholecystostomy and continue awaiting surgery`,
        `Start neoadjuvant chemotherapy immediately`,
      ],
      correctAnswer: 0,
      explanation: `This is cholangitis from stent occlusion, a recognised complication of plastic stents that drove the excess morbidity in the DROP trial. Treatment is resuscitation, intravenous antibiotics and urgent re-drainage, and a fully covered metal stent has a lower occlusion rate. Emergency resection in a septic patient is dangerous. Oral antibiotics alone are inadequate for obstructed cholangitis. Cholecystostomy may fail if the cystic duct is involved. Chemotherapy in sepsis and jaundice is contraindicated.`,
    },
    {
      id: 'q7',
      question: `During pancreaticoduodenectomy, the surgeon is about to ligate the gastroduodenal artery. On test clamping, the pulse in the proper hepatic artery disappears. Preoperative CT, reviewed again, shows a narrowed coeliac origin with a hooked appearance. What is the most likely explanation?`,
      options: [
        `A replaced right hepatic artery from the SMA`,
        `Iatrogenic dissection of the common hepatic artery`,
        `Coeliac axis stenosis with hepatic perfusion dependent on retrograde flow through the gastroduodenal artery`,
        `Tumour encasement of the proper hepatic artery`,
        `Portal vein thrombosis`,
      ],
      correctAnswer: 2,
      explanation: `In coeliac stenosis, often from median arcuate ligament compression with the characteristic hooked origin, the liver is supplied retrogradely from the SMA via the pancreaticoduodenal arcades and gastroduodenal artery. Clamping the gastroduodenal artery abolishes hepatic flow, and ligation could cause hepatic ischaemia; the options include dividing the median arcuate ligament or arterial reconstruction. A replaced right hepatic artery would not lose its pulse. Dissection and encasement would not fit the CT finding, and portal thrombosis does not affect arterial pulsation.`,
    },
    {
      id: 'q8',
      question: `On the fifth day after pancreaticoduodenectomy for an ampullary carcinoma with a soft gland and a 2 mm duct, the drain amylase is 2,500 U/L (serum upper limit 100 U/L). The patient is afebrile, eating, and the CT shows no collection. Management is unchanged and the drain is removed on the eighth day. How should this be classified under the 2016 ISGPS definitions?`,
      options: [
        `Grade C pancreatic fistula`,
        `Grade B pancreatic fistula`,
        `Delayed gastric emptying grade A`,
        `Post-pancreatectomy haemorrhage grade A`,
        `Biochemical leak, not a clinically relevant fistula`,
      ],
      correctAnswer: 4,
      explanation: `Drain amylase more than three times the upper limit of normal serum on or after day 3 without clinical consequence or change in management is a biochemical leak, formerly grade A, and is no longer counted as a fistula. Grade B requires persistent drainage beyond three weeks or a change in management such as percutaneous drainage, antibiotics for infection or angiographic intervention. Grade C involves reoperation, organ failure or death. Neither DGE nor haemorrhage is described.`,
    },
    {
      id: 'q9',
      question: `Nine days after pancreaticoduodenectomy complicated by a grade B pancreatic fistula, a patient has 80 mL of fresh blood in the drain, which then stops. Pulse is 96/min and blood pressure 118/74 mmHg. What is the most appropriate next step?`,
      options: [
        `Observe, as the bleeding has stopped`,
        `Transfuse two units and repeat haemoglobin in 24 hours`,
        `Upper endoscopy`,
        `Urgent CT angiography followed by angiographic embolisation or stenting if a pseudoaneurysm is found`,
        `Remove the drain to prevent further bleeding`,
      ],
      correctAnswer: 3,
      explanation: `A self-limiting bleed after the first few days in the setting of a pancreatic fistula is a sentinel bleed, typically from a pseudoaneurysm of the gastroduodenal artery stump or hepatic artery eroded by pancreatic juice. It often precedes catastrophic haemorrhage, so urgent CT angiography and endovascular treatment are needed. Observation or simple transfusion wastes the warning. Endoscopy is for intraluminal bleeding and will not treat an extraluminal pseudoaneurysm. Removing the drain discards the only monitor.`,
    },
    {
      id: 'q10',
      question: `A 60-year-old woman is recovering after an uncomplicated pancreaticoduodenectomy for a node-positive adenocarcinoma with an R0 resection. At six weeks she is ECOG 1 with normal renal and liver function. Which adjuvant treatment has the strongest evidence for improving survival?`,
      options: [
        `Gemcitabine alone for six months`,
        `Modified FOLFIRINOX for 12 cycles`,
        `Chemoradiotherapy with 5-FU alone`,
        `Observation with CA 19-9 surveillance`,
        `Gemcitabine plus capecitabine for 12 months`,
      ],
      correctAnswer: 1,
      explanation: `PRODIGE 24 showed that adjuvant modified FOLFIRINOX for 12 fortnightly cycles gave a median overall survival of 54.4 months compared with 35.0 months for gemcitabine, in fit patients with ECOG 0–1. Gemcitabine alone is inferior, and gemcitabine plus capecitabine (ESPAC-4) is given for six cycles over six months and is reserved for less fit patients. ESPAC-1 found no benefit from chemoradiotherapy, and observation omits a treatment of proven benefit.`,
    },
    {
      id: 'q11',
      question: `A 45-year-old man presents with obstructive jaundice. CT shows a diffusely enlarged, sausage-shaped pancreas with a peripheral low-attenuation halo and loss of lobulation, and a smooth distal bile duct stricture. There is no discrete mass. Which investigation is most useful in the next step?`,
      options: [
        `Serum CA 125`,
        `Serum IgG4 level`,
        `Staging laparoscopy`,
        `Serum alpha-fetoprotein`,
        `PET-CT`,
      ],
      correctAnswer: 1,
      explanation: `The appearance is classic for autoimmune (IgG4-related) pancreatitis, an important mimic of cancer. A raised serum IgG4, involvement of other organs and a response to steroids support the diagnosis, often with EUS biopsy, and avoid an unnecessary pancreaticoduodenectomy. CA 125 and alpha-fetoprotein are not helpful here. Staging laparoscopy is for staging a known cancer. PET-CT can show uptake in both inflammation and tumour, so it does not discriminate reliably.`,
    },
    {
      id: 'q12',
      question: `A 63-year-old man with a 4.5 cm pancreatic body tumour, no jaundice, a CA 19-9 of 900 U/mL and a trace of ascites on CT is being considered for distal pancreatectomy. What is the most appropriate next step before any resection?`,
      options: [
        `Proceed to open distal pancreatectomy immediately`,
        `Percutaneous biopsy of the pancreatic mass`,
        `Repeat CT in three months`,
        `ERCP and biliary stent`,
        `Staging laparoscopy with peritoneal washings`,
      ],
      correctAnswer: 4,
      explanation: `Body or tail location, size over 3 cm, markedly raised CA 19-9 and equivocal ascites all predict occult peritoneal or liver metastases, which CT frequently misses. Staging laparoscopy with cytology identifies these and spares a non-therapeutic laparotomy; positive cytology counts as M1. Proceeding directly ignores these warning features. Percutaneous biopsy risks seeding. Waiting three months without treatment is inappropriate. ERCP is not indicated because a body tumour without jaundice is not obstructing the bile duct.`,
    },
    {
      id: 'q13',
      question: `On day 10 after pylorus-preserving pancreaticoduodenectomy, a patient still needs a nasogastric tube, which was reinserted on day 8 for vomiting. He cannot tolerate solids. He has a low-grade fever. What is the most important next step?`,
      options: [
        `Contrast-enhanced CT of the abdomen to look for a collection or fistula`,
        `Start erythromycin and wait`,
        `Convert to a classic Whipple operation`,
        `Remove the nasogastric tube and encourage oral intake`,
        `Start total parenteral nutrition only`,
      ],
      correctAnswer: 0,
      explanation: `This is delayed gastric emptying (ISGPS grade B, given tube reinsertion after the seventh day), but with fever it is often secondary to an intra-abdominal complication such as a pancreatic fistula or collection. CT is needed to find and drain it. Prokinetics alone treat the symptom and miss the cause. Reoperation to change the type of resection is never indicated for DGE. Removing the tube in a vomiting patient risks aspiration. Nutrition is supportive but does not address the cause.`,
    },
    {
      id: 'q14',
      question: `Which component of the Fistula Risk Score after pancreaticoduodenectomy is associated with the HIGHEST risk of postoperative pancreatic fistula?`,
      options: [
        `A hard fibrotic gland with a 6 mm duct`,
        `Pathology of pancreatic ductal adenocarcinoma`,
        `Pathology of chronic pancreatitis`,
        `A soft gland with a 1 mm pancreatic duct`,
        `Blood loss under 400 mL`,
      ],
      correctAnswer: 3,
      explanation: `The Fistula Risk Score includes gland texture, pathology, duct diameter and blood loss. A soft gland and a very small duct (1 mm or less) each score highly, because a soft, normal gland with a narrow duct holds sutures poorly and secretes vigorously. A hard fibrotic gland with a dilated duct, typical of ductal adenocarcinoma or chronic pancreatitis, carries the lowest risk. Blood loss under 400 mL scores zero. Ampullary, duodenal, cystic and neuroendocrine pathologies are the higher-risk categories.`,
    },
    {
      id: 'q15',
      question: `A 68-year-old woman with jaundice is found at laparotomy to have a pancreatic head cancer with three small liver metastases on frozen section. She does not yet have vomiting, but the tumour indents the duodenum. Stents are not available in the hospital. What is the most appropriate procedure?`,
      options: [
        `Pancreaticoduodenectomy with metastasectomy`,
        `Cholecystojejunostomy alone`,
        `Roux-en-Y hepaticojejunostomy with gastrojejunostomy (double bypass) and a biopsy`,
        `Closure and referral for palliative care without bypass`,
        `Total pancreatectomy`,
      ],
      correctAnswer: 2,
      explanation: `Metastatic disease contraindicates resection. When unresectability is found at laparotomy, a double bypass gives durable relief of jaundice and prevents later gastric outlet obstruction, and a biopsy secures the diagnosis for chemotherapy. Resection with metastasectomy offers no survival benefit and adds risk. Cholecystojejunostomy alone is less reliable because tumour may soon obstruct the cystic duct junction, and it leaves the duodenum unprotected. Closing without bypass leaves her jaundiced and pruritic with no stent alternative.`,
    },
    {
      id: 'q16',
      question: `A 72-year-old man with metastatic pancreatic cancer, ECOG 1, has a germline BRCA2 mutation. After 16 weeks of FOLFIRINOX, his disease is stable. Which treatment has been shown in a randomised trial to prolong progression-free survival in this situation?`,
      options: [
        `Immediate pancreaticoduodenectomy`,
        `Pembrolizumab`,
        `Tamoxifen`,
        `Octreotide LAR`,
        `Maintenance olaparib`,
      ],
      correctAnswer: 4,
      explanation: `The POLO trial showed that maintenance olaparib, a PARP inhibitor, prolonged progression-free survival in patients with a germline BRCA mutation whose metastatic disease had not progressed on at least 16 weeks of platinum-based chemotherapy. Resection has no role in metastatic disease. Pembrolizumab benefits mismatch repair deficient tumours, not BRCA mutations specifically. Tamoxifen and octreotide have no established role in pancreatic adenocarcinoma, although somatostatin analogues are used for neuroendocrine tumours.`,
    },
    {
      id: 'q17',
      question: `A 22-year-old woman presents with vague abdominal discomfort. CT shows an 8 cm well-circumscribed mixed solid and cystic mass in the pancreatic tail with no metastases. Tumour markers are normal. What is the most likely diagnosis?`,
      options: [
        `Solid pseudopapillary neoplasm`,
        `Pancreatic ductal adenocarcinoma`,
        `Pancreatic pseudocyst`,
        `Serous cystadenoma`,
        `Pancreatoblastoma`,
      ],
      correctAnswer: 0,
      explanation: `A large, well-circumscribed, mixed solid and cystic mass in a young woman is typical of solid pseudopapillary neoplasm, which has an excellent prognosis after complete resection, here by distal pancreatectomy with spleen preservation where safe. Ductal adenocarcinoma is very rare at this age and is ill-defined. A pseudocyst follows pancreatitis and lacks solid components. Serous cystadenoma is usually microcystic in older women. Pancreatoblastoma occurs mainly in young children.`,
    },
    {
      id: 'q18',
      question: `A pathology report after pancreaticoduodenectomy states that tumour lies 0.6 mm from the SMA (mesopancreatic) margin but does not reach the ink. The report follows Royal College of Pathologists standards. How should the resection be classified?`,
      options: [
        `R0, because tumour does not touch the ink`,
        `R2, because there is macroscopic residual disease`,
        `R1, because tumour is within 1 mm of the margin`,
        `Rx, because the margin cannot be assessed`,
        `R0, because the SMA margin is not considered a true margin`,
      ],
      correctAnswer: 2,
      explanation: `Under the Royal College of Pathologists approach widely used in Europe, tumour within 1 mm of a resection margin is classified as R1. The traditional American definition of R1 as tumour at the ink would call this R0, which is why the surgeon must know the definition used. R2 means macroscopic residual tumour. Rx applies when the margin cannot be assessed. The SMA margin is the most important margin in pancreaticoduodenectomy, not an irrelevant surface.`,
    },
    {
      id: 'q19',
      question: `A 59-year-old man is to undergo distal pancreatectomy with splenectomy for a pancreatic tail adenocarcinoma in three weeks. Which preoperative measure is specifically indicated because of the planned splenectomy?`,
      options: [
        `Routine preoperative biliary stenting`,
        `Vaccination against pneumococcus, Haemophilus influenzae type b and meningococcus`,
        `Long-term prophylactic penicillin started six months before surgery`,
        `Preoperative splenic artery embolisation`,
        `Preoperative platelet transfusion`,
      ],
      correctAnswer: 1,
      explanation: `Asplenic patients are at risk of overwhelming post-splenectomy infection from encapsulated organisms, so vaccination against pneumococcus, Haemophilus influenzae type b and meningococcus is given, ideally at least two weeks before elective splenectomy. A tail tumour does not obstruct the bile duct, so stenting is not indicated. Antibiotic prophylaxis is considered after, not months before, splenectomy. Splenic artery embolisation is used in trauma or massive splenomegaly, not routine cancer resection. Platelets are not needed with a normal count.`,
    },
    {
      id: 'q20',
      question: `A 75-year-old woman with a borderline resectable pancreatic head cancer is to receive neoadjuvant FOLFIRINOX. Her bilirubin is 290 µmol/L. What is the most appropriate biliary management?`,
      options: [
        `No drainage, as the DROP trial showed drainage is harmful`,
        `Plastic biliary stent, as metal stents preclude surgery`,
        `Surgical choledochoduodenostomy`,
        `Endoscopic placement of a short fully covered self-expanding metal stent`,
        `Percutaneous cholecystostomy`,
      ],
      correctAnswer: 3,
      explanation: `Chemotherapy cannot be given safely to a deeply jaundiced patient, and neoadjuvant therapy takes months, so biliary drainage is required. A short fully covered metal stent remains patent longer than a plastic stent, reducing cholangitis and interruptions to treatment, and does not preclude later pancreaticoduodenectomy. DROP applied to patients going straight to early surgery, not to neoadjuvant pathways. Surgical bypass is unnecessary when endoscopy is available. Cholecystostomy is unreliable for distal obstruction.`,
    },
    {
      id: 'q21',
      question: `A 67-year-old man has had a pancreaticoduodenectomy. Three months later he has bulky, pale, offensive stools and continues to lose weight despite eating well. He takes pancreatin 10,000 lipase units once daily. What is the best next step?`,
      options: [
        `Stop the enzymes because they are ineffective`,
        `Start loperamide`,
        `Investigate for recurrence with PET-CT immediately`,
        `Increase enzymes to about 40,000–50,000 lipase units with each meal and half with snacks`,
        `Advise a strict fat-free diet`,
      ],
      correctAnswer: 3,
      explanation: `Steatorrhoea and weight loss after pancreaticoduodenectomy usually reflect exocrine insufficiency, and his dose is far too low and wrongly timed. Enzymes must be taken with food at an adequate dose, starting around 40,000–50,000 lipase units with main meals and half that with snacks, titrated to response; a proton pump inhibitor may help. Stopping them worsens malnutrition. Loperamide treats symptoms only. Recurrence should be considered if symptoms persist despite adequate treatment. Severe fat restriction is no longer recommended.`,
    },
    {
      id: 'q22',
      question: `During pancreaticoduodenectomy for a head adenocarcinoma, a 2 cm segment of the SMV is found to be involved; the SMA is free. After resection of the segment, the two ends can be brought together without tension after mobilising the root of the mesentery. According to the ISGPS classification, what type of venous resection is this?`,
      options: [
        `Type 1`,
        `Type 3`,
        `Type 2`,
        `Type 4`,
        `Not classified, as venous resection should not be performed`,
      ],
      correctAnswer: 1,
      explanation: `The ISGPS classifies venous resection as type 1 (partial excision with direct venorrhaphy), type 2 (partial excision with a patch), type 3 (segmental resection with primary end-to-end anastomosis) and type 4 (segmental resection with an interposition graft). A segment removed with direct end-to-end repair is type 3. If a graft such as internal jugular vein had been required, it would be type 4. Venous resection is an established part of pancreaticoduodenectomy in experienced units.`,
    },
    {
      id: 'q23',
      question: `A 62-year-old man with a resectable pancreatic head tumour asks why the surgeons do not plan a "radical" extended lymphadenectomy including the para-aortic nodes. What is the best explanation?`,
      options: [
        `Para-aortic nodes are never involved in pancreatic cancer`,
        `Extended lymphadenectomy is technically impossible with a Whipple operation`,
        `Lymph node status has no prognostic significance`,
        `Para-aortic nodes are resected only in tail tumours`,
        `Randomised trials showed no survival benefit and more morbidity, particularly diarrhoea`,
      ],
      correctAnswer: 4,
      explanation: `Randomised trials comparing standard and extended lymphadenectomy with pancreaticoduodenectomy found no survival benefit, with more morbidity including intractable diarrhoea from autonomic nerve clearance. The ISGPS therefore recommends a standard lymphadenectomy. Para-aortic nodes can be involved and are treated as distant disease, so the first statement is false. Extended clearance is technically feasible, which is why it was trialled. Nodal status is a strong prognostic factor. Tail tumours do not routinely include para-aortic clearance either.`,
    },
    {
      id: 'q24',
      question: `A 69-year-old man with a resectable pancreatic head cancer has had no imaging other than ultrasound. The endoscopist proposes ERCP and stenting tomorrow because CT will take a week. The bilirubin is 160 µmol/L with no cholangitis. What is the best advice?`,
      options: [
        `Obtain pancreas-protocol CT before any stent, as the stent will degrade staging accuracy`,
        `Proceed with ERCP, as stenting before CT improves image quality`,
        `Proceed with ERCP and stent, then do MRI only`,
        `Skip CT and proceed to surgery after stenting`,
        `Perform percutaneous transhepatic drainage instead of waiting`,
      ],
      correctAnswer: 0,
      explanation: `Without cholangitis or extreme bilirubin there is no urgency to drain. A stent causes artefact and inflammation around the pancreatic head that impair assessment of the tumour and its relation to the SMV and SMA, and may cause pancreatitis that further obscures staging. CT should therefore precede any biliary intervention. Stenting does not improve imaging. MRI is complementary, not a substitute for pancreas-protocol CT. Surgery without staging and percutaneous drainage without indication are inappropriate.`,
    },
    {
      id: 'q25',
      question: `In a district hospital in south-east Nigeria, a 71-year-old woman presents with deep jaundice, a palpable gallbladder, ascites, a hard irregular liver edge and a left supraclavicular node. ECOG status is 3. ERCP is not available locally. Which plan is most appropriate?`,
      options: [
        `Urgent referral for pancreaticoduodenectomy`,
        `Neoadjuvant FOLFIRINOX followed by restaging`,
        `Palliative approach: confirm metastatic disease (for example by node biopsy), relieve jaundice by the least invasive feasible means, provide analgesia and palliative care`,
        `Exploratory laparotomy with double bypass and wide para-aortic node clearance`,
        `Total pancreatectomy to relieve symptoms`,
      ],
      correctAnswer: 2,
      explanation: `Ascites, a hard irregular liver and a Virchow node indicate metastatic disease, and ECOG 3 precludes combination chemotherapy or major surgery. Care is palliative: confirm the diagnosis by the least invasive biopsy (a supraclavicular node), relieve distressing jaundice if feasible (percutaneous drainage by referral, or a limited bypass if she is fit enough), and provide analgesia, nutrition and family support. Resection and FOLFIRINOX are inappropriate. Para-aortic clearance and total pancreatectomy add harm without benefit.`,
    },
  ],
};

export default article;
