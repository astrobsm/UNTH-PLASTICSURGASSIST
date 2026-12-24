import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Hepatobiliary and Pancreatic Surgery: Principles and Practice',

  overview: `Hepatobiliary and pancreatic (HPB) surgery deals with the liver, the gallbladder and bile ducts, and the pancreas. These organs share a blood supply, a lymphatic drainage, an embryological origin from the foregut and a common final pathway at the ampulla of Vater, so a disease in one so often declares itself through another. A stone in the common bile duct causes pancreatitis; a carcinoma of the head of the pancreas presents as painless jaundice; a hepatocellular carcinoma decompensates a cirrhotic liver and the patient arrives with ascites rather than a mass. The surgeon who understands this shared anatomy and physiology makes better decisions at the bedside and in the theatre.

In Nigeria, and across West Africa, HPB disease presents a particular pattern. Hepatocellular carcinoma (HCC) driven by chronic hepatitis B virus (HBV) infection and dietary aflatoxin exposure is one of the commonest cancers in men and typically presents late, in younger patients than in Europe or North America, with a large tumour and little chance of cure. Obstructive jaundice is a daily problem on the general surgical wards of the University of Nigeria Teaching Hospital (UNTH), Enugu, and its causes range from gallstones to periampullary carcinoma. Liver abscess, amoebic and pyogenic, remains a surgical problem. Gallstone disease, once regarded as uncommon in Africans, appears to be increasingly common and is now seen regularly, and acute and chronic pancreatitis, including the tropical form, are part of practice.

This lecture is written for final-year medical students on Surgery 3 and for surgical residents preparing for the Part I and Part II examinations of the West African College of Surgeons (WACS) and the National Postgraduate Medical College of Nigeria (NPMCN). It begins with the applied anatomy and physiology that every later decision depends on, and the assessment of liver function and operative risk. It then covers primary and secondary liver tumours, liver infections, and the principles of liver resection. The biliary sections cover bile duct stones, cholangitis, bile duct injury, the structured approach to obstructive jaundice, cholangiocarcinoma, gallbladder cancer and choledochal cysts. The pancreatic sections cover acute and chronic pancreatitis, pancreatic ductal adenocarcinoma and periampullary tumours, pancreaticoduodenectomy and its complications, and cystic and neuroendocrine neoplasms. The lecture ends with special groups and with practice where endoscopic retrograde cholangiopancreatography (ERCP), interventional radiology and liver transplantation are scarce or absent, which is the reality for most patients in our region.

Separate library articles deal with gallstones and cholecystectomy, acute pancreatitis and surgical jaundice in more detail. Here those subjects are placed in the wider HPB context, with emphasis on the decisions that link them.`,

  learningObjectives: [
    'Describe the segmental (Couinaud) anatomy of the liver, the anatomy of the biliary tree and its common variants, and the relations of the pancreas, and apply them to resection and to safe cholecystectomy.',
    'Assess hepatic reserve and operative risk using the Child–Pugh score, the MELD score, the future liver remnant and clinical signs of portal hypertension.',
    'Outline the epidemiology, risk factors, diagnosis, BCLC staging and stage-appropriate treatment of hepatocellular carcinoma, including the Milan criteria for transplantation.',
    'Distinguish benign liver lesions, liver metastases and liver abscesses (pyogenic, amoebic and hydatid) on clinical and imaging grounds and plan their management.',
    'Apply a structured approach to the patient with obstructive jaundice, from ultrasound to definitive treatment, and manage the perioperative hazards of jaundice.',
    'Grade acute cholangitis using the Tokyo Guidelines 2018 and decide the timing and method of biliary decompression.',
    'Classify bile duct injury (Strasberg), hilar cholangiocarcinoma (Bismuth–Corlette) and choledochal cysts (Todani) and relate each class to management.',
    'Describe the management of acute pancreatitis complications using the revised Atlanta classification and the step-up approach, and the medical and surgical management of chronic pancreatitis.',
    'Stage pancreatic cancer by resectability, describe pancreaticoduodenectomy and its specific complications, and plan palliation for unresectable disease.',
    'Adapt HPB practice to resource-limited settings, including when to operate, when to refer and which simple procedures save lives.',
  ],

  sections: [
    {
      title: 'Scope, Definitions and Epidemiology',
      content: `HPB surgery is a subspecialty in high-income countries, practised in high-volume centres with hepatologists, interventional radiologists, advanced endoscopists and transplant units. In most of West Africa it remains part of general surgery. The general surgeon must therefore recognise HPB disease, resuscitate and stabilise the patient, perform the procedures that are safe in his or her hands, and refer appropriately for the rest.`,
      subsections: [
        {
          title: 'Key definitions',
          content: `- **Jaundice** is yellow discoloration of the skin, sclerae and mucous membranes from hyperbilirubinaemia; it is usually clinically visible when serum bilirubin exceeds about 35–50 µmol/L (2–3 mg/dL).
- **Surgical (obstructive) jaundice** is jaundice due to mechanical obstruction of bile flow, intrahepatic or extrahepatic, potentially correctable by surgery, endoscopy or radiology.
- **Periampullary tumours** arise within about 2 cm of the ampulla of Vater: carcinoma of the pancreatic head, distal bile duct, ampulla and periampullary duodenum.
- **Hepatectomy** means anatomical removal of liver segments along portal and hepatic venous planes; a **non-anatomical (wedge) resection** ignores these planes.
- **Future liver remnant (FLR)** is the volume of liver that will remain after resection, expressed as a percentage of the total functional liver volume.
- **Post-hepatectomy liver failure (PHLF)** is, in the International Study Group of Liver Surgery definition, a rise in INR and bilirubin on or after the fifth postoperative day.
- **Pseudocyst** is an encapsulated collection of fluid with a well-defined inflammatory wall and no epithelial lining, usually arising more than 4 weeks after interstitial oedematous pancreatitis.`,
        },
        {
          title: 'Global and West African burden',
          content: `Primary liver cancer, of which HCC is about 75–85%, was the sixth most commonly diagnosed cancer and the third leading cause of cancer death worldwide in GLOBOCAN 2020. The burden is concentrated in East Asia and sub-Saharan Africa, where chronic HBV infection is acquired at birth or in early childhood and where aflatoxin, produced by Aspergillus moulds on poorly stored grain and groundnuts, acts synergistically with HBV. Nigeria has one of the highest HBV prevalences in the world, and HCC is one of the leading cancers in Nigerian men.

In African patients HCC presents a decade or more earlier than in Western series, often in a non-cirrhotic or minimally cirrhotic liver, with a large tumour, raised alpha-fetoprotein (AFP), and survival measured in months from diagnosis. Hepatitis C, alcohol and, increasingly, metabolic dysfunction-associated steatotic liver disease contribute.

Pancreatic ductal adenocarcinoma (PDAC) is the most lethal common solid cancer: incidence and mortality are almost equal, and overall five-year survival remains around 10% in high-income registries. In Nigerian series, patients with periampullary and pancreatic cancer commonly present with advanced jaundice, weight loss and unresectable disease. Hospital series suggest that gallstone disease is becoming commoner in Nigeria with urbanisation, dietary change and obesity, and biliary tract disease contributes to the burden of pancreatitis. Precise local incidence figures for most HPB diseases are not available from population-based registries, which is itself a reason for careful hospital audit.`,
        },
      ],
    },
    {
      title: 'Surgical Anatomy and Applied Physiology',
      content: `HPB surgery is anatomical surgery. Every resection, every safe cholecystectomy and every interpretation of a CT scan depends on knowing the segmental anatomy of the liver, the variations of the biliary tree and hepatic arteries, and the relations of the pancreas to the mesenteric vessels.`,
      subsections: [
        {
          title: 'The liver: lobes and Couinaud segments',
          content: `The liver weighs about 1.5 kg in the adult and receives about 25% of the cardiac output, roughly 75% through the portal vein and 25% through the hepatic artery, although the artery supplies about half of the oxygen and almost all of the blood supply of the bile ducts.

The surface division by the falciform ligament into right and left lobes is anatomically misleading. The functional division is **Cantlie's line**, running from the gallbladder fossa to the left side of the inferior vena cava (IVC), along the plane of the **middle hepatic vein**. This divides the liver into functional right and left hemilivers of roughly 60% and 40%.

**Couinaud** divided the liver into eight functionally independent segments, each with its own portal pedicle (portal vein branch, hepatic artery branch and bile duct, enclosed in a Glissonian sheath) and its own hepatic venous drainage. The three hepatic veins run in the scissurae between sectors, and the portal pedicles run within segments.

| Segment | Location | Notes |
|---|---|---|
| I | Caudate lobe | Drains directly into the IVC by short veins; supplied from both portal branches |
| II and III | Left lateral section | Left of the falciform ligament; removed in left lateral sectionectomy and used in paediatric living donor grafts |
| IV (IVa and IVb) | Left medial section | Between the falciform ligament and Cantlie's line; IVb is adjacent to the gallbladder bed |
| V and VIII | Right anterior section | V inferior, VIII superior |
| VI and VII | Right posterior section | VI inferior, VII superior |

The segments are numbered clockwise from the caudate lobe when the liver is viewed from the front. The anatomical resections and their names follow the Brisbane 2000 terminology: right hepatectomy removes segments V–VIII, left hepatectomy removes II–IV, and extended (trisectionectomy) resections add the adjacent section.`,
        },
        {
          title: 'The biliary tree and its variants',
          content: `The right and left hepatic ducts join at the hilum, usually outside the liver, to form the common hepatic duct. The left hepatic duct has a long extrahepatic course beneath segment IV, which makes it accessible for a hepaticojejunostomy (the Hepp–Couinaud approach). The cystic duct joins the common hepatic duct to form the common bile duct (CBD), which runs in the free edge of the lesser omentum, passes behind the first part of the duodenum and through the head of the pancreas, and joins the pancreatic duct at the ampulla. The normal CBD diameter on ultrasound is up to about 6–7 mm, slightly larger in the elderly and after cholecystectomy.

The **hepatocystic triangle** (Calot's triangle in common usage) is bounded by the cystic duct, the common hepatic duct and the inferior surface of the liver, and contains the cystic artery and the cystic lymph node. Anatomical variants are common and are the root of most bile duct injuries:
- the right hepatic artery may arise from the superior mesenteric artery (about 10–15% of people) and run to the right of the CBD
- the right posterior sectoral duct may join the common hepatic duct low, or the cystic duct, and be mistaken for the cystic duct
- the cystic duct may run parallel to the common hepatic duct and join it low, or may be very short
- the cystic artery may arise from the left hepatic, common hepatic or gastroduodenal artery, or be double.

The bile duct blood supply runs along the duct at the 3 and 9 o'clock positions; excessive dissection of the duct devascularises it and leads to late strictures.`,
        },
        {
          title: 'The pancreas and its relations',
          content: `The pancreas lies retroperitoneally across the first and second lumbar vertebrae. The head sits in the C-loop of the duodenum, the uncinate process passes behind the superior mesenteric vein (SMV), the neck lies in front of the portal–SMV confluence, and the body and tail run to the splenic hilum with the splenic vein in a groove on the posterior surface.

These relations explain the surgery and the staging of pancreatic cancer. The plane between the neck of the pancreas and the portal vein is avascular and is developed during pancreaticoduodenectomy. The superior mesenteric artery (SMA) lies to the left of the SMV, and involvement of the SMA, coeliac axis or common hepatic artery usually makes a tumour unresectable. The head shares its blood supply with the duodenum through the pancreaticoduodenal arcades from the gastroduodenal and inferior pancreaticoduodenal arteries, which is why the head cannot be removed without the duodenum.

The main pancreatic duct (of Wirsung) joins the CBD at the ampulla in most people; the accessory duct (of Santorini) drains to the minor papilla. In **pancreas divisum**, the dorsal and ventral ducts fail to fuse and most of the gland drains through the minor papilla.`,
        },
        {
          title: 'Applied physiology',
          content: `- The liver synthesises albumin and the clotting factors II, V, VII, IX and X; factors II, VII, IX and X need vitamin K, which is absorbed only in the presence of bile salts. This is why obstructive jaundice causes a coagulopathy that corrects with parenteral vitamin K, whereas the coagulopathy of liver failure does not.
- The liver regenerates rapidly: a healthy remnant regains most of its volume within weeks of a major resection. Cirrhosis, steatosis, cholestasis and chemotherapy all reduce this capacity.
- Bile (about 500–1000 mL a day) contains bile salts, cholesterol and phospholipid; an imbalance in their proportions underlies cholesterol stone formation, and haemolysis (as in sickle cell disease) underlies pigment stones.
- The exocrine pancreas secretes about 1.5 litres a day of enzyme-rich alkaline juice; steatorrhoea appears only when more than about 90% of exocrine function is lost. The endocrine pancreas (islets) makes insulin, glucagon and somatostatin; its loss after extensive pancreatic disease or resection causes a brittle (type 3c) diabetes.`,
        },
      ],
    },
    {
      title: 'Assessment of the HPB Patient and Operative Risk',
      content: `Most HPB operations are major, and many patients are jaundiced, malnourished, anaemic or cirrhotic. Assessment must answer three questions: what is the diagnosis and stage, is the disease technically treatable, and can this patient survive the treatment?`,
      subsections: [
        {
          title: 'Hepatic reserve: Child–Pugh and MELD',
          content: `The **Child–Pugh score** remains the bedside standard for chronic liver disease:

| Parameter | 1 point | 2 points | 3 points |
|---|---|---|---|
| Bilirubin (µmol/L) | Below 34 | 34–50 | Above 50 |
| Albumin (g/L) | Above 35 | 28–35 | Below 28 |
| INR | Below 1.7 | 1.7–2.3 | Above 2.3 |
| Ascites | None | Mild or controlled | Moderate to severe |
| Encephalopathy | None | Grade 1–2 | Grade 3–4 |

Class A is 5–6 points, class B is 7–9 points and class C is 10–15 points. Major liver resection is generally confined to Child–Pugh A patients; elective abdominal surgery in Child–Pugh C cirrhosis carries a very high mortality and should be avoided wherever possible.

The **Model for End-Stage Liver Disease (MELD)** score uses bilirubin, INR and creatinine (with sodium in MELD-Na) and is used to prioritise transplantation and to estimate perioperative risk. **Clinically significant portal hypertension** (hepatic venous pressure gradient of 10 mmHg or more, or surrogates such as varices, splenomegaly with a platelet count below about 100 × 10⁹/L, or ascites) predicts liver failure after resection. Indocyanine green clearance, where available, adds a dynamic measure of function.`,
        },
        {
          title: 'The future liver remnant',
          content: `Volumetric CT estimates the FLR. Commonly quoted safe minimums are:
- about 20–25% of total liver volume in a normal liver
- about 30% after prolonged chemotherapy or with significant steatosis
- about 40% in a compensated cirrhotic liver.

When the predicted FLR is too small, **portal vein embolisation** of the side to be resected induces hypertrophy of the remnant over 4–8 weeks; failure to hypertrophy also identifies a liver that would not have tolerated resection. Associating liver partition and portal vein ligation for staged hepatectomy (ALPPS) produces faster hypertrophy at the cost of higher morbidity, and is confined to specialist units.`,
        },
        {
          title: 'The jaundiced patient: specific hazards',
          content: `Patients with obstructive jaundice are at risk of:
- **coagulopathy** from vitamin K malabsorption: give vitamin K (phytomenadione) 10 mg by slow intravenous injection daily for about 3 days and check the INR; fresh frozen plasma is for active bleeding or urgent surgery when the INR has not corrected
- **acute kidney injury** (renal failure associated with obstructive jaundice, not to be confused with the hepatorenal syndrome of cirrhosis) from endotoxaemia, dehydration and the nephrotoxic effect of bile pigments: ensure adequate hydration before and during surgery and contrast studies, monitor urine output with a catheter, and avoid nephrotoxic drugs; the routine use of mannitol is not supported by good evidence
- **sepsis** from bacterobilia, especially after instrumentation: give prophylactic antibiotics for ERCP, percutaneous drainage and surgery
- **impaired wound healing** and wound dehiscence, related to malnutrition and malignancy
- **malnutrition** and anaemia, common in late-presenting malignancy
- **drug toxicity**, because hepatic metabolism and biliary excretion are reduced.`,
        },
        {
          title: 'Imaging and endoscopy in HPB practice',
          content: `| Modality | Strengths | Limitations |
|---|---|---|
| Transabdominal ultrasound | First line; cheap, portable; shows duct dilatation, gallstones, liver masses, abscesses, ascites | Operator-dependent; distal CBD and pancreas often obscured by bowel gas |
| Contrast-enhanced multiphase CT | Staging of liver and pancreatic tumours; vascular involvement; pancreatitis severity after 72 hours | Radiation; contrast nephropathy risk in jaundice; less sensitive for small CBD stones |
| MRI with MRCP | Non-invasive cholangiography; characterises liver lesions; detects CBD stones; cystic pancreatic lesions | Cost and availability; claustrophobia; metal implants |
| Endoscopic ultrasound (EUS) | Small CBD stones, small pancreatic tumours, fine-needle biopsy, cyst fluid sampling | Specialist availability |
| ERCP | Therapeutic: stone extraction, stenting, sphincterotomy, brushings | Invasive; post-ERCP pancreatitis, bleeding, perforation, cholangitis |
| Percutaneous transhepatic cholangiography (PTC) | Hilar obstruction; failed ERCP; drainage (PTBD) | Bleeding, bile leak; needs dilated intrahepatic ducts for easy access |

Diagnostic ERCP has been largely replaced by MRCP and EUS; ERCP is now a therapeutic procedure.`,
        },
      ],
    },
    {
      title: 'Hepatocellular Carcinoma',
      content: `HCC is the commonest primary malignant tumour of the liver and, in our setting, the HPB cancer the surgeon meets most often. Most patients present late; the most important contribution the profession can make is prevention (HBV vaccination at birth) and surveillance of people at risk.`,
      subsections: [
        {
          title: 'Risk factors and pathogenesis',
          content: `- **Chronic HBV infection** is the dominant cause in sub-Saharan Africa. HBV is directly oncogenic through integration of viral DNA into the host genome, so HCC may arise without cirrhosis.
- **Aflatoxin B1** causes a characteristic mutation of codon 249 of the TP53 gene and multiplies the risk conferred by HBV.
- **Hepatitis C**, alcohol, metabolic dysfunction-associated steatotic liver disease, haemochromatosis and other causes of cirrhosis contribute.
- Cirrhosis of any cause is the strongest single risk factor in Western populations.

Surveillance with ultrasound every 6 months, with or without AFP, is recommended by the EASL and AASLD guidelines for patients with cirrhosis and for selected non-cirrhotic HBV carriers (including, in the guidelines, African carriers from a younger age than other groups). Universal birth-dose HBV vaccination, now part of the Nigerian national immunisation schedule, is the most effective preventive measure, and antiviral treatment of chronic HBV reduces but does not abolish HCC risk.`,
        },
        {
          title: 'Clinical features',
          content: `Small tumours found on surveillance are asymptomatic. Symptomatic HCC in our patients usually presents with:
- right upper quadrant pain or a dull ache, weight loss, anorexia and fatigue
- an enlarged, hard, irregular, sometimes tender liver, which may have an arterial bruit
- features of decompensation: ascites (which may be bloodstained), jaundice, encephalopathy, variceal bleeding
- **spontaneous rupture**, presenting as acute abdominal pain and haemoperitoneum with shock
- paraneoplastic features: hypoglycaemia, erythrocytosis, hypercalcaemia
- portal vein tumour thrombus, which worsens portal hypertension.

Any sudden decompensation in a known cirrhotic patient should prompt a search for HCC.`,
        },
        {
          title: 'Diagnosis and imaging',
          content: `HCC is unusual among cancers in that it can be diagnosed without biopsy in a cirrhotic liver. On multiphase contrast CT or MRI, a lesion of 1 cm or more showing **arterial phase hyperenhancement** with **washout** in the portal venous or delayed phase is diagnostic in the setting of cirrhosis. The Liver Imaging Reporting and Data System (LI-RADS) standardises these reports, with LR-5 meaning definite HCC.

- **AFP** is raised in many but not all patients; a very high level (for example above 400 ng/mL) with a typical mass is strongly suggestive, but a normal AFP does not exclude HCC. AFP is also useful for follow-up.
- **Biopsy** is needed when imaging is atypical, when the liver is non-cirrhotic, or before systemic therapy in some protocols. The risk of needle-track seeding is small.
- Staging requires CT of the chest and assessment of liver function and portal hypertension.

The **fibrolamellar variant** occurs in young patients without cirrhosis, usually with a normal AFP, and has a better prognosis after resection.`,
        },
        {
          title: 'BCLC staging and treatment allocation',
          content: `The Barcelona Clinic Liver Cancer (BCLC) system, updated in 2022, links tumour burden, liver function and performance status to treatment:

| BCLC stage | Description | Recommended treatment |
|---|---|---|
| 0 (very early) | Single tumour under 2 cm, preserved liver function, ECOG 0 | Ablation, or resection |
| A (early) | Single tumour, or up to 3 nodules each 3 cm or less, preserved function, ECOG 0 | Resection, transplantation or ablation |
| B (intermediate) | Multinodular, preserved function, ECOG 0 | Transplant if within extended criteria, TACE, or systemic therapy for diffuse disease |
| C (advanced) | Portal invasion or extrahepatic spread, or ECOG 1–2 | Systemic therapy |
| D (terminal) | End-stage liver function or ECOG 3–4 | Best supportive care |

**Treatment options in detail:**
- **Resection** is the treatment of choice for a solitary tumour in a non-cirrhotic liver or in Child–Pugh A cirrhosis without clinically significant portal hypertension and with an adequate FLR. Anatomical resection is preferred where feasible. Recurrence is common, mostly from new tumours in the diseased liver.
- **Thermal ablation** (radiofrequency or microwave) is equivalent to resection for tumours of 2–3 cm or less in suitable positions.
- **Transarterial chemoembolisation (TACE)** exploits the arterial supply of HCC and is the standard for intermediate disease.
- **Systemic therapy:** sorafenib (SHARP trial) and lenvatinib (REFLECT trial) were the first effective drugs; atezolizumab with bevacizumab (IMbrave150) and durvalumab with tremelimumab (HIMALAYA) are now preferred first-line in guidelines where available and affordable.
- **Liver transplantation** treats both the tumour and the underlying cirrhosis.`,
        },
        {
          title: 'Transplantation and the Milan criteria',
          content: `Mazzaferro and colleagues showed in 1996 that patients with cirrhosis and limited HCC had excellent survival after transplantation. The **Milan criteria** are:
- a single tumour of 5 cm or less, or
- up to three tumours, none larger than 3 cm, and
- no macrovascular invasion and no extrahepatic spread.

Patients within Milan have five-year survival comparable to transplantation for non-malignant disease. Expanded criteria (such as the University of California San Francisco criteria) and downstaging protocols using TACE or ablation are accepted in many programmes. Liver transplantation is not routinely available in Nigeria, so most curative-intent treatment here is resection or ablation, and referral abroad is out of reach for most patients.`,
        },
        {
          title: 'Ruptured HCC',
          content: `Spontaneous rupture has been reported to be relatively more frequent in African and Asian patients, especially with large, peripheral or subcapsular tumours. Management:
1. Resuscitate with blood and correct coagulopathy.
2. Confirm haemoperitoneum with ultrasound or CT.
3. Transarterial embolisation is the preferred first step where interventional radiology exists.
4. Where it does not, laparotomy with packing, suture or local haemostatic measures, or hepatic artery ligation controls bleeding; emergency major resection in a cirrhotic liver carries high mortality.
5. Stage the disease once stable; selected patients can undergo staged resection.

Prognosis after rupture is poor, partly because of peritoneal dissemination.`,
        },
      ],
    },
    {
      title: 'Benign Liver Lesions and Liver Metastases',
      content: `Liver lesions found incidentally on ultrasound are increasingly common. The first task is to decide whether the lesion is a simple cyst, a benign solid lesion, an abscess or a malignancy, and whether it needs treatment at all.`,
      subsections: [
        {
          title: 'Benign solid lesions compared',
          content: `| Feature | Haemangioma | Focal nodular hyperplasia | Hepatocellular adenoma |
|---|---|---|---|
| Frequency | Commonest benign liver tumour | Second commonest | Uncommon |
| Typical patient | Any age, female predominance | Young women | Young women on oral contraceptives; men on anabolic steroids; glycogen storage disease |
| Imaging | Peripheral nodular enhancement with centripetal fill-in | Homogeneous arterial enhancement; central scar | Variable; may contain fat or haemorrhage |
| Risk of bleeding | Very low | Negligible | Real, especially above 5 cm |
| Malignant change | None | None | Small but real, highest in men and beta-catenin-activated subtype |
| Management | Reassure; resect only if symptomatic or complicated | Reassure; no follow-up if diagnosis certain | Stop oestrogens; resect if over 5 cm after withdrawal, in all men, or if bleeding |

**Simple liver cysts** are common, thin-walled and anechoic; they need treatment only if large and symptomatic (laparoscopic deroofing). A septated or irregular cyst raises the possibility of a mucinous cystic neoplasm or a hydatid cyst.

Biopsy of a suspected haemangioma is avoided because of the bleeding risk; MRI usually provides the diagnosis.`,
        },
        {
          title: 'Colorectal liver metastases',
          content: `Metastases are the commonest malignant tumours in the liver in high-income countries. Colorectal liver metastases (CRLM) are the most important surgically, because resection offers long-term survival and cure in a proportion of patients who would otherwise die within a few years.

**Resectability** is now defined by what remains, not what is removed: the disease is resectable if all tumour can be removed with clear margins (R0) while leaving an adequate FLR (at least two contiguous segments with intact inflow, outflow and biliary drainage) and the patient is fit. The number of metastases is no longer an absolute barrier.

**Principles:**
- Stage with CT of chest, abdomen and pelvis and, where available, liver MRI; PET-CT for selected cases.
- Perioperative chemotherapy (FOLFOX) improved progression-free survival in the EORTC 40983 (EPOC) trial.
- Conversion chemotherapy can make initially unresectable disease resectable.
- Synchronous primary and liver disease may be resected together, primary first, or liver first, depending on symptoms and burden.
- Parenchymal-sparing resections preserve liver for future repeat resection.
- Chemotherapy-associated liver injury (steatohepatitis with irinotecan, sinusoidal obstruction syndrome with oxaliplatin) increases the risk of liver failure, so the number of preoperative cycles is limited.

The Fong clinical risk score (node-positive primary, disease-free interval under 12 months, more than one tumour, largest above 5 cm, CEA above 200 ng/mL) helps estimate prognosis. Selected neuroendocrine metastases are also resected; resection of metastases from most other primaries is rarely beneficial.`,
        },
        {
          title: 'Childhood and other tumours',
          content: `- **Hepatoblastoma** is the commonest primary liver malignancy in young children, usually under 3 years, with a very high AFP. Treatment is cisplatin-based chemotherapy and resection, with transplantation for unresectable tumours; cure rates are high in specialist centres.
- **Intrahepatic cholangiocarcinoma** is the second commonest primary liver malignancy in adults and is discussed with biliary tumours.
- **Angiosarcoma** is rare and associated with vinyl chloride, arsenic and Thorotrast exposure.`,
        },
      ],
    },
    {
      title: 'Liver Infections: Pyogenic, Amoebic and Hydatid',
      content: `Liver abscess remains a common reason for surgical referral in Nigeria. The two main types are pyogenic and amoebic, and the distinction matters because amoebic abscess usually responds to drugs alone. Hydatid disease is endemic in parts of East Africa and northern Africa and is seen occasionally in West Africa; another library article covers it more fully.`,
      subsections: [
        {
          title: 'Pyogenic versus amoebic abscess',
          content: `| Feature | Pyogenic abscess | Amoebic abscess |
|---|---|---|
| Source | Biliary (cholangitis), portal (appendicitis, diverticulitis), arterial, direct, cryptogenic | Entamoeba histolytica from the colon via the portal vein |
| Typical patient | Older; diabetes, biliary disease, malignancy | Young adult men; endemic areas |
| Organisms | Escherichia coli, Klebsiella pneumoniae, streptococci (Streptococcus anginosus group), anaerobes; often polymicrobial | Entamoeba histolytica (sterile pus unless secondarily infected) |
| Number | Often multiple | Usually single, right lobe, posterosuperior |
| Pus | Foul, purulent | Odourless, brown (anchovy sauce) |
| Serology | Negative for amoeba | Amoebic serology positive in most |
| Treatment | Drainage plus prolonged antibiotics | Metronidazole; drainage only for selected cases |

Invasive Klebsiella liver abscess syndrome, with metastatic infection of the eye and central nervous system, has been described particularly in diabetic patients of East Asian origin.`,
        },
        {
          title: 'Management of liver abscess',
          content: `**Pyogenic abscess:**
1. Blood cultures, then empirical broad-spectrum antibiotics covering Gram-negative bacilli, streptococci and anaerobes (for example a third-generation cephalosporin with metronidazole, adjusted to culture).
2. Percutaneous aspiration or catheter drainage under ultrasound guidance; aspiration alone is often enough for abscesses under about 5 cm, and a catheter is better for larger ones.
3. Treat the source: decompress the obstructed biliary tree, remove the inflamed appendix.
4. Continue antibiotics for about 4–6 weeks in total, guided by clinical and imaging response.
5. Surgical drainage is reserved for failed percutaneous drainage, multiloculated thick abscesses, rupture, or a coexisting surgical source.

**Amoebic abscess:**
- Metronidazole 750 mg orally three times a day for 7–10 days (intravenous if the patient cannot take oral drugs) cures most patients.
- Follow with a luminal amoebicide (for example diloxanide furoate or paromomycin) to clear intestinal cysts.
- Aspiration is indicated for diagnostic uncertainty, failure to respond within about 3–5 days, large left lobe abscesses (risk of rupture into the pericardium), or impending rupture.
- Rupture into the peritoneum, pleura or pericardium requires drainage; rupture into the pericardium is the most dangerous.

Resolution on imaging lags behind clinical recovery by months; a persisting cavity in a well patient is not a reason for further treatment.`,
        },
        {
          title: 'Hydatid disease in brief',
          content: `Echinococcus granulosus forms slowly growing cysts, mostly in the right lobe. The WHO Informal Working Group on Echinococcosis classifies cysts on ultrasound from CE1 (active, unilocular) to CE5 (inactive, calcified). Treatment options are albendazole alone (10–15 mg/kg/day, usually 400 mg twice daily in adults) for small cysts, PAIR (puncture, aspiration, injection of a scolicidal agent and re-aspiration) for suitable CE1 and CE3a cysts, and surgery for large, complicated or biliary-communicating cysts, always under albendazole cover and with protection of the field against spillage, which can cause anaphylaxis and secondary hydatidosis. Calcified inactive cysts are observed.`,
        },
      ],
    },
    {
      title: 'Principles of Liver Resection',
      content: `Liver resection has become safe in specialist units, with mortality of a few per cent for major resections in non-cirrhotic livers. The dangers are haemorrhage, bile leak and liver failure, and each is addressed by a specific principle.`,
      subsections: [
        {
          title: 'Types of resection',
          content: `| Resection (Brisbane terminology) | Segments removed |
|---|---|
| Right hepatectomy | V, VI, VII, VIII |
| Left hepatectomy | II, III, IV |
| Right trisectionectomy (extended right hepatectomy) | IV–VIII |
| Left trisectionectomy (extended left hepatectomy) | II, III, IV, V, VIII |
| Left lateral sectionectomy | II, III |
| Right posterior sectionectomy | VI, VII |
| Segmentectomy | Any single segment |
| Non-anatomical (wedge) resection | Variable |

The caudate lobe (segment I) may be added to any of these, and is routinely removed in resection for hilar cholangiocarcinoma because its ducts drain into the confluence.`,
        },
        {
          title: 'Operative steps and blood loss control',
          content: `1. Incision: a right subcostal (J-shaped or reverse L) or bilateral subcostal incision with a fixed retractor gives good access; laparoscopic resection is now standard for many minor and some major resections in experienced hands.
2. Assess: inspect and palpate the liver and peritoneum; intraoperative ultrasound defines tumour relation to vessels and detects new lesions.
3. Mobilise the liver by dividing the falciform, triangular and coronary ligaments.
4. Control inflow: hilar dissection with ligation of the relevant portal pedicle, or Glissonian pedicle stapling; the **Pringle manoeuvre** (clamping the hepatoduodenal ligament) reduces bleeding during transection, applied intermittently (for example 15 minutes on, 5 minutes off).
5. Control outflow: dissect and divide the relevant hepatic vein extrahepatically where safe.
6. Keep the **central venous pressure low** (below about 5 cmH₂O) during transection, which markedly reduces back-bleeding from hepatic veins.
7. Transect the parenchyma with clamp-crush, ultrasonic dissector or energy devices, ligating or clipping vessels and ducts.
8. Achieve haemostasis and check for bile leaks on the raw surface.

Drains are not routinely required after uncomplicated resection.`,
        },
        {
          title: 'Post-hepatectomy liver failure and other complications',
          content: `- **PHLF** presents with rising bilirubin, coagulopathy, ascites and encephalopathy after the fifth postoperative day. Prevention (adequate FLR, avoiding resection in significant portal hypertension, minimal blood loss) is far more effective than treatment, which is supportive: correct hypovolaemia and sepsis, nutrition, lactulose, and in extreme cases transplantation.
- **Haemorrhage**, early from the raw surface or a slipped ligature, may need re-laparotomy.
- **Bile leak** presents as bile in the drain or a collection; most settle with percutaneous drainage, with ERCP and stenting for persistent leaks.
- **Subphrenic collections**, pleural effusions and chest infection are common after right-sided resection.
- **Ascites** is common after resection in cirrhotic livers.`,
        },
        {
          title: 'Liver and pancreatic injury: HPB points',
          content: `Injury is covered in the abdominal trauma article; the HPB surgeon needs a few principles.
- The liver is the commonest solid organ injured in blunt trauma. The **AAST organ injury scale** grades liver injury from I (small haematoma or laceration) to V (major parenchymal disruption or juxtahepatic venous injury); the 2018 revision adds active bleeding seen on CT.
- **Non-operative management** succeeds in most haemodynamically stable patients, whatever the grade, provided there is no other indication for laparotomy and the patient can be watched closely with repeated examination, haemoglobin and imaging; angioembolisation helps where available.
- The unstable patient needs laparotomy and **damage control**: perihepatic packing, the Pringle manoeuvre to distinguish arterial and portal bleeding from hepatic venous bleeding, and a return to theatre after correction of acidosis, hypothermia and coagulopathy. Formal resection in the emergency is rarely wise.
- **Pancreatic injury** is easily missed. The key question is whether the main duct is disrupted: distal duct injury is treated by distal pancreatectomy; injury to the head is usually managed by drainage, with resection only in exceptional cases. Delayed presentations include pseudocyst and fistula.`,
        },
      ],
    },
    {
      title: 'Bile Duct Stones, Cholangitis and Bile Duct Injury',
      content: `Gallstones and cholecystectomy are covered in other library articles. Here the focus is on the complications that bring the HPB surgeon into the picture: stones in the bile duct, acute cholangitis, and injury to the bile duct.`,
      subsections: [
        {
          title: 'Choledocholithiasis',
          content: `CBD stones are found in roughly 10–15% of patients with symptomatic gallstones. Most are **secondary**, having passed from the gallbladder; **primary** stones form in the duct, usually brown pigment stones behind a stricture or in a dilated duct, and are commoner in Asia.

Presentations include biliary colic with obstructive liver function tests, obstructive jaundice that may fluctuate, acute cholangitis, and acute pancreatitis. Some stones are silent.

The risk of a CBD stone is estimated from ultrasound and liver tests. Current European (ESGE) and American (ASGE) guidelines broadly agree that a stone seen on ultrasound or clinical cholangitis indicates high risk and justifies proceeding to ERCP, whereas intermediate risk (abnormal liver tests or a dilated duct alone) is better investigated with MRCP or EUS first, sparing patients unnecessary ERCP.

**Management options:**
- ERCP with sphincterotomy and stone extraction, followed by laparoscopic cholecystectomy, is the commonest strategy.
- Laparoscopic CBD exploration at the time of cholecystectomy (transcystic or through a choledochotomy) is a single-stage alternative with equivalent clearance in trained hands.
- Open CBD exploration with T-tube drainage, or choledochoduodenostomy for a dilated duct full of stones, remains important where ERCP is not available.
- Large stones may need mechanical, laser or electrohydraulic lithotripsy.`,
        },
        {
          title: 'Acute cholangitis: Tokyo Guidelines 2018',
          content: `Acute cholangitis is infection in an obstructed biliary tree. **Charcot's triad** (fever with rigors, jaundice, right upper quadrant pain) is specific but insensitive: in the validation studies behind the Tokyo Guidelines it was present in only about a quarter of patients with cholangitis; **Reynolds' pentad** adds shock and confusion. The Tokyo Guidelines 2018 (TG18) diagnose cholangitis from systemic inflammation, cholestasis and imaging evidence of biliary dilatation or a cause, and grade severity:

| Grade | Definition | Management |
|---|---|---|
| Grade III (severe) | Dysfunction of at least one organ system: cardiovascular (needs vasopressor), neurological (confusion), respiratory (PaO₂/FiO₂ below 300), renal, hepatic (INR above 1.5), haematological (platelets below 100 × 10⁹/L) | Organ support plus urgent biliary drainage as soon as the patient is stabilised |
| Grade II (moderate) | Any two of: white cell count above 12 or below 4 × 10⁹/L, fever of 39 °C or more, age 75 years or more, bilirubin of 5 mg/dL or more, hypoalbuminaemia | Antibiotics plus early drainage (within about 24 hours) |
| Grade I (mild) | Neither of the above | Antibiotics; drainage if no response within 24 hours; treat the cause |

**Decompression** is by ERCP with stent or nasobiliary drain (preferred), by percutaneous transhepatic biliary drainage (PTBD) when ERCP fails or is unavailable, or by surgery. In the unstable patient, the operation should be the minimum needed to drain the duct: a choledochotomy with T-tube, without attempting complete stone clearance or definitive repair. Definitive treatment of the cause follows once sepsis has resolved.`,
        },
        {
          title: 'Bile duct injury',
          content: `Bile duct injury complicates about 0.3–0.5% of laparoscopic cholecystectomies, higher than in the open era, and is one of the most serious complications in general surgery. The commonest mechanism is misidentification of the CBD as the cystic duct. The **critical view of safety** (Strasberg) prevents most injuries: the hepatocystic triangle is cleared of fat and fibrous tissue, the lower third of the gallbladder is separated from the liver bed, and only two structures are seen entering the gallbladder. When this view cannot be achieved, the surgeon should convert, perform a subtotal (fenestrating or reconstituting) cholecystectomy, or abandon with a cholecystostomy.

**Strasberg classification:**

| Type | Injury |
|---|---|
| A | Leak from the cystic duct stump or a duct of Luschka in the liver bed |
| B | Occlusion of an aberrant right hepatic duct |
| C | Transection without ligation of an aberrant right hepatic duct (leak) |
| D | Lateral injury to the main duct |
| E1–E5 | Circumferential injury of the main duct, graded by level (Bismuth): E1 more than 2 cm below the confluence, E2 less than 2 cm, E3 at the confluence, E4 destroying the confluence, E5 involving an aberrant right duct as well |

**Principles of management:**
- Injury recognised at operation: if the surgeon lacks HPB experience, place a drain and refer; a primary repair over a T-tube is acceptable only for small lateral injuries without tissue loss.
- Injury recognised later (bile leak, collection, jaundice): control sepsis with percutaneous drainage, define the anatomy with MRCP, and treat type A and many type D injuries endoscopically with stenting.
- Major transections (type E) are repaired by **Roux-en-Y hepaticojejunostomy** in a specialist unit, ideally either immediately by an experienced HPB surgeon or after a delay of several weeks once sepsis and inflammation have settled. End-to-end repair of a transected duct has a high stricture rate.
- Always look for an associated right hepatic artery injury.`,
        },
      ],
    },
    {
      title: 'Obstructive Jaundice: A Structured Approach',
      content: `The jaundiced patient is a daily presentation on our surgical wards. The questions are, in order: is the jaundice obstructive, at what level is the obstruction, what is the cause, and what is the stage and fitness of the patient? A separate library article covers surgical jaundice in detail; this section gives the HPB framework.`,
      subsections: [
        {
          title: 'Causes by site',
          content: `| Site | Benign causes | Malignant causes |
|---|---|---|
| Intrahepatic | Primary biliary cholangitis, primary sclerosing cholangitis, hepatolithiasis | Intrahepatic cholangiocarcinoma, metastases |
| Hilar | Mirizzi syndrome, post-cholecystectomy stricture, hilar sclerosing disease | Hilar (Klatskin) cholangiocarcinoma, gallbladder cancer, nodal metastases |
| Common bile duct | Choledocholithiasis, benign stricture, choledochal cyst, parasites (Ascaris, liver flukes) | Distal cholangiocarcinoma |
| Ampulla and pancreas | Chronic pancreatitis, ampullary stenosis, pseudocyst | Carcinoma of pancreatic head, ampulla or duodenum |

**Courvoisier's law** states that a palpable, non-tender gallbladder in a jaundiced patient is unlikely to be due to stones, because a stone-bearing gallbladder is usually fibrotic and cannot distend. Exceptions include a double impaction (a stone in the cystic duct causing a mucocele together with a stone in the CBD) and a primary stone formed in the duct, as in recurrent pyogenic cholangitis, with a healthy gallbladder; and a gallbladder that is not palpable does not exclude malignancy. Even so, the sign remains a useful pointer towards periampullary malignancy.

**Mirizzi syndrome** is obstruction of the common hepatic duct by a stone impacted in the gallbladder neck or cystic duct, sometimes with a cholecystocholedochal fistula (Csendes classification). It is a trap at cholecystectomy: the dilated duct may be mistaken for the cystic duct.`,
        },
        {
          title: 'Investigation algorithm',
          content: `1. **History and examination:** pain (stones) versus painless progressive jaundice with weight loss (malignancy); pruritus, pale stools and dark urine (cholestasis); fever with rigors (cholangitis); a palpable gallbladder; stigmata of chronic liver disease; lymph nodes (Virchow's node) and a pelvic shelf.
2. **Blood tests:** bilirubin (conjugated predominant), alkaline phosphatase and gamma-glutamyl transferase raised more than transaminases, full blood count, INR, urea, creatinine and electrolytes, albumin, blood glucose, hepatitis B and C serology, HIV status.
3. **Ultrasound:** dilated intrahepatic ducts confirm obstruction; the level of dilatation localises the block (dilated CBD and gallbladder suggest a distal block; dilated intrahepatic ducts with a collapsed gallbladder suggest a hilar block); stones and masses may be seen.
4. **Cross-sectional imaging:** contrast-enhanced pancreatic-protocol CT for a suspected mass; MRCP for suspected stones, hilar lesions and when the cause is unclear.
5. **Tumour markers:** CA 19-9 supports a diagnosis of pancreatobiliary cancer but is falsely raised by cholestasis and cholangitis and is not produced by Lewis antigen negative people; interpret it after the jaundice has been relieved.
6. **Tissue:** EUS-guided fine-needle aspiration or biopsy, or ERCP brushings, when needed for treatment decisions, especially before neoadjuvant or palliative chemotherapy. Tissue is not required before resection of a typical resectable periampullary mass.`,
        },
        {
          title: 'Preoperative biliary drainage',
          content: `It seems intuitive that relieving jaundice before a Whipple operation would make surgery safer. The randomised trial by van der Gaag and colleagues (N Engl J Med, 2010) showed the opposite for patients with pancreatic head cancer and bilirubin up to about 250 µmol/L: routine preoperative ERCP stenting increased overall complications, mostly from stent-related events, without reducing surgical complications.

Preoperative drainage is therefore reserved for:
- acute cholangitis
- severe jaundice with symptoms (for example intolerable pruritus) or renal impairment
- a delay to surgery, including neoadjuvant chemotherapy, which requires a normal bilirubin
- hilar cholangiocarcinoma where a major hepatectomy is planned, when the FLR is drained to improve its function.

When stenting is done before a planned resection, a short self-expanding metal stent obstructs less often than a plastic one.`,
        },
      ],
    },
    {
      title: 'Biliary Tract Cancers and Choledochal Cysts',
      content: `Biliary tract cancers comprise cholangiocarcinoma (intrahepatic, perihilar and distal) and gallbladder carcinoma. They are aggressive adenocarcinomas, usually present late, and are curable only by complete resection.`,
      subsections: [
        {
          title: 'Cholangiocarcinoma',
          content: `**Risk factors** include primary sclerosing cholangitis (often with ulcerative colitis), choledochal cysts, hepatolithiasis, liver fluke infestation (Opisthorchis viverrini and Clonorchis sinensis in South East Asia), chronic HBV and HCV infection, and exposure to Thorotrast. Most patients have no identifiable risk factor.

**Perihilar (Klatskin) tumours** are the commonest type, accounting for about half or more of cases. They present with painless jaundice and a collapsed gallbladder. The **Bismuth–Corlette classification** describes the extent of ductal involvement:

| Type | Extent |
|---|---|
| I | Below the confluence of the hepatic ducts |
| II | Involving the confluence |
| IIIa | Confluence plus the right hepatic duct |
| IIIb | Confluence plus the left hepatic duct |
| IV | Both right and left second-order ducts, or multifocal |

Resection of perihilar tumours usually requires hepatectomy with caudate lobectomy, bile duct excision and hepaticojejunostomy, because bile duct excision alone leaves positive margins. Type IV tumours were traditionally considered unresectable, although extended resections are performed in some centres. Unresectable disease is palliated with endoscopic or percutaneous stenting and gemcitabine with cisplatin, to which durvalumab has been added on the basis of the TOPAZ-1 trial.

**Distal cholangiocarcinoma** behaves like other periampullary tumours and is treated by pancreaticoduodenectomy.`,
        },
        {
          title: 'Carcinoma of the gallbladder',
          content: `Gallbladder cancer is strongly associated with gallstones (particularly large stones), porcelain gallbladder, gallbladder polyps of 10 mm or more, anomalous pancreatobiliary duct junction and chronic Salmonella Typhi carriage. It is common in northern India, Chile and among some indigenous American populations.

Presentations:
- an **incidental finding** in a cholecystectomy specimen (an important reason to send every gallbladder for histology)
- symptoms indistinguishable from benign gallbladder disease
- advanced disease with jaundice from hilar invasion, a palpable mass and weight loss, which is usually unresectable.

**Management by T stage:**
- T1a (lamina propria): simple cholecystectomy is sufficient if the cystic duct margin is clear.
- T1b (muscle layer) and above: re-resection with segment IVb and V liver resection (or a non-anatomical bed resection) and portal lymphadenectomy, after staging CT to exclude metastases; port sites are not routinely excised.
- Jaundice from gallbladder cancer usually indicates hilar invasion and a very poor prognosis.

If gallbladder cancer is suspected before surgery, the cholecystectomy should be planned as a cancer operation, and gallbladder perforation and bile spillage must be avoided.`,
        },
        {
          title: 'Choledochal cysts',
          content: `Choledochal cysts are congenital dilatations of the biliary tree, much commoner in East Asia and in girls. Most are associated with an anomalous pancreatobiliary junction, which allows reflux of pancreatic juice into the bile duct. The classic triad of pain, jaundice and an abdominal mass is present in a minority; children often present with jaundice or a mass, adults with pain, cholangitis or pancreatitis.

**Todani classification:**

| Type | Description |
|---|---|
| I | Fusiform or cystic dilatation of the extrahepatic duct (commonest) |
| II | Diverticulum of the extrahepatic duct |
| III | Choledochocele (dilatation of the intraduodenal duct) |
| IVa | Multiple intrahepatic and extrahepatic cysts |
| IVb | Multiple extrahepatic cysts only |
| V | Multiple intrahepatic cysts only (Caroli disease) |

Because of the risk of cholangiocarcinoma in the cyst wall, the treatment of types I and IV is **complete excision of the cyst with Roux-en-Y hepaticojejunostomy**; internal drainage (cystenterostomy) without excision is obsolete because cancer develops in the retained cyst. Type III is often managed by endoscopic sphincterotomy, and localised Caroli disease by liver resection.`,
        },
      ],
    },
    {
      title: 'Acute and Chronic Pancreatitis',
      content: `Acute pancreatitis has its own library article. This section summarises the definitions the HPB surgeon uses when called to see a patient with complications, and covers chronic pancreatitis, which is managed largely by surgeons and gastroenterologists together.`,
      subsections: [
        {
          title: 'Acute pancreatitis: revised Atlanta 2012',
          content: `Diagnosis requires two of three: typical upper abdominal pain, serum amylase or lipase at least three times the upper limit of normal, and characteristic imaging. Gallstones and alcohol together cause most cases; others include hypertriglyceridaemia, hypercalcaemia, ERCP, drugs, trauma, viral infection and, in our setting, Ascaris lumbricoides in the duct.

**Severity (revised Atlanta):**
- **Mild:** no organ failure and no local or systemic complications.
- **Moderately severe:** transient organ failure (resolving within 48 hours) or local complications, or exacerbation of comorbidity.
- **Severe:** persistent organ failure for more than 48 hours.

**Local collections:**

| Timing | No necrosis | With necrosis |
|---|---|---|
| Under 4 weeks | Acute peripancreatic fluid collection | Acute necrotic collection |
| Over 4 weeks (encapsulated) | Pseudocyst | Walled-off necrosis |

Early management is supportive: goal-directed fluid resuscitation (the WATERFALL trial found that aggressive fluid loading caused more fluid overload without benefit), analgesia, early enteral feeding, and no prophylactic antibiotics. Urgent ERCP is indicated for biliary pancreatitis with cholangitis, not for biliary pancreatitis without it. After mild gallstone pancreatitis, cholecystectomy should be done during the same admission (PONCHO trial), because delay leads to recurrent biliary events.`,
        },
        {
          title: 'Infected necrosis and the step-up approach',
          content: `Infection of necrosis usually occurs after the second week and is suspected from new fever, rising inflammatory markers or clinical deterioration, sometimes confirmed by gas in the collection on CT. Open necrosectomy early in the illness carried a very high mortality.

The **PANTER trial** (van Santvoort, N Engl J Med, 2010) showed that a **step-up approach**, starting with antibiotics and percutaneous or endoscopic drainage and proceeding to minimally invasive necrosectomy only when needed, reduced major complications and new-onset organ failure compared with primary open necrosectomy, and about a third of patients needed drainage alone. Later trials (TENSION, POINTER) support endoscopic step-up where available and postponing intervention until the collection is walled off, ideally around 4 weeks.

**Pseudocysts** that are asymptomatic are observed, whatever their size; most resolve. Drainage (endoscopic cystgastrostomy, or surgical cystgastrostomy or cystjejunostomy) is indicated for symptoms, infection, gastric outlet or biliary obstruction, or enlargement. Exclude a cystic neoplasm before drainage, particularly when there is no history of pancreatitis. A pseudoaneurysm, usually of the splenic or gastroduodenal artery, may bleed into a pseudocyst; contrast CT is mandatory before drainage of any collection with a falling haemoglobin, and the treatment is angioembolisation.`,
        },
        {
          title: 'Chronic pancreatitis',
          content: `Chronic pancreatitis is progressive inflammation and fibrosis causing irreversible loss of exocrine and endocrine function, with pain as the dominant symptom. The TIGAR-O system groups causes as toxic-metabolic (alcohol, smoking, hypercalcaemia, hyperlipidaemia), idiopathic (including **tropical**), genetic (PRSS1, SPINK1, CFTR), autoimmune, recurrent and severe acute, and obstructive.

**Tropical chronic pancreatitis** occurs in young people in tropical countries, including Nigeria, India and others, and is characterised by large intraductal calculi, early onset, and diabetes (fibrocalculous pancreatic diabetes). Malnutrition and cassava consumption were once proposed as causes; genetic factors such as SPINK1 mutations are now thought important. It carries an increased risk of pancreatic cancer.

**Clinical features:** recurrent or constant epigastric pain radiating to the back, steatorrhoea and weight loss, diabetes. Complications include pseudocysts, biliary and duodenal obstruction, splenic vein thrombosis with left-sided (sinistral) portal hypertension and gastric varices, pancreatic ascites and pleural effusion, and pancreatic cancer.

**Investigations:** calcification on plain radiograph or CT is diagnostic; MRCP shows the ductal changes (chain of lakes in a dilated duct); faecal elastase measures exocrine function; HbA1c screens for diabetes.

**Medical management:**
- stop alcohol and smoking
- analgesia on a step-wise ladder, using opioids with caution because of dependence
- pancreatic enzyme replacement therapy for steatorrhoea or malnutrition, taken with meals; the United European Gastroenterology guidelines suggest a starting dose of about 40,000–50,000 lipase units with each main meal and half that with snacks
- treat diabetes, which is prone to hypoglycaemia because glucagon is also lost
- correct fat-soluble vitamin deficiencies.

**Interventional and surgical management:** pain from an obstructed, dilated main duct may be treated by endoscopic stone clearance with lithotripsy and stenting, or by surgery. Randomised trials (Cahen, N Engl J Med, 2007, and the ESCAPE trial) have shown that surgical drainage gives better and more durable pain relief than endoscopy in selected patients, and that early surgery is better than prolonged endoscopic treatment.

| Operation | Principle | Typical indication |
|---|---|---|
| Lateral pancreaticojejunostomy (Partington–Rochelle modification of Puestow) | Opens the duct along its length into a Roux loop | Dilated duct (above about 7 mm) without an inflammatory head mass |
| Frey procedure | Local excision of the pancreatic head core plus lateral pancreaticojejunostomy | Dilated duct with head disease |
| Beger procedure | Duodenum-preserving resection of the pancreatic head | Inflammatory head mass |
| Pancreaticoduodenectomy | Formal resection | Head mass where cancer cannot be excluded |
| Total pancreatectomy with islet autotransplantation | Removes the source of pain | Specialist centres; refractory small-duct disease |`,
        },
      ],
    },
    {
      title: 'Pancreatic Cancer and Periampullary Tumours',
      content: `Pancreatic ductal adenocarcinoma makes up about 90% of pancreatic cancers, and about two thirds arise in the head. Risk factors include smoking (the most important modifiable factor), long-standing diabetes and new-onset diabetes in older adults, chronic pancreatitis, obesity, family history and hereditary syndromes (BRCA2, Lynch syndrome, Peutz–Jeghers syndrome, familial atypical multiple mole melanoma). Periampullary tumours of the ampulla, distal bile duct and duodenum present earlier, because they obstruct the bile duct while small, and have a substantially better prognosis after resection.`,
      subsections: [
        {
          title: 'Clinical presentation',
          content: `- **Head tumours:** progressive painless obstructive jaundice with pruritus, pale stools and dark urine; weight loss; a palpable gallbladder (Courvoisier); epigastric or back pain, which usually indicates retroperitoneal invasion.
- **Body and tail tumours:** present later with pain, weight loss and metastases, rarely with jaundice.
- **Other:** new-onset diabetes, migratory thrombophlebitis (Trousseau sign), gastric outlet obstruction, steatorrhoea, depression.
- **Ampullary tumours:** jaundice, which may fluctuate as the tumour sloughs, occult gastrointestinal bleeding with anaemia (the "silver stool" of melaena mixed with acholic stool is classical but rare).

Signs of incurability include a Virchow node, an umbilical (Sister Mary Joseph) nodule, ascites, a rectal shelf and hepatomegaly with nodules.`,
        },
        {
          title: 'Staging and resectability',
          content: `Staging uses a pancreatic-protocol contrast CT (thin-slice, arterial and portal venous phases) and CT of the chest, with EUS, MRI and staging laparoscopy in selected patients. Resectability, as defined by NCCN and the International Association of Pancreatology, depends mainly on the relation of the tumour to the major vessels:

| Category | Arteries (coeliac, SMA, common hepatic) | Veins (SMV, portal vein) |
|---|---|---|
| Resectable | No contact | No contact, or contact of 180° or less without contour irregularity |
| Borderline resectable | Solid contact with SMA or coeliac axis of 180° or less; reconstructable short contact with common hepatic artery | Contact above 180°, or contour irregularity or thrombosis, but reconstructable |
| Locally advanced | SMA or coeliac contact above 180° | Unreconstructable SMV or portal vein involvement |
| Metastatic | Distant disease (liver, peritoneum, lung, distant nodes), whatever the arterial relations | Any venous relations |

Patients with resectable disease proceed to surgery followed by adjuvant chemotherapy. Patients with borderline resectable disease are increasingly treated with neoadjuvant chemotherapy first. Locally advanced disease is treated with chemotherapy, and a minority are later resected. Biological factors, such as a very high CA 19-9 after biliary drainage, and the patient's performance status also influence the decision.`,
        },
        {
          title: 'Pancreaticoduodenectomy',
          content: `The **Kausch–Whipple pancreaticoduodenectomy** removes the head and uncinate process of the pancreas, the duodenum, the first few centimetres of jejunum, the distal CBD and gallbladder, with regional lymph nodes, and either the gastric antrum (classical) or none of the stomach (pylorus-preserving). Outcomes of the two variants are similar.

**Steps:**
1. Staging laparotomy or laparoscopy to exclude liver and peritoneal metastases.
2. Kocher manoeuvre to mobilise the duodenum and head and assess the relation to the IVC, aorta and SMA.
3. Exposure of the SMV below the neck of the pancreas and the portal vein above it, developing the tunnel behind the neck.
4. Cholecystectomy and division of the common hepatic duct; ligation of the gastroduodenal artery after confirming flow in the hepatic artery (test clamping).
5. Division of the stomach or the duodenum, the jejunum, and the pancreatic neck.
6. Dissection of the uncinate process off the SMV and the right side of the SMA (the SMA margin is the commonest site of a positive margin).
7. Reconstruction, usually in the order pancreaticojejunostomy (or pancreaticogastrostomy), hepaticojejunostomy, then gastrojejunostomy or duodenojejunostomy.

Distal pancreatectomy, usually with splenectomy for cancer, is performed for tumours of the body and tail; patients need vaccination against encapsulated organisms.

Morbidity after pancreaticoduodenectomy is around 40% even in experienced hands, and mortality is lowest in high-volume centres. In Nigeria the operation is performed in a few teaching hospitals, and careful patient selection matters.`,
        },
        {
          title: 'Complications of pancreatic surgery',
          content: `The International Study Group of Pancreatic Surgery (ISGPS) has standardised the definitions of the main complications:
- **Postoperative pancreatic fistula (POPF):** drain amylase more than three times the upper limit of serum amylase on or after the third postoperative day, with clinical relevance. In the 2016 update, a biochemical leak without clinical consequences is no longer a fistula; grade B changes management (prolonged drainage, radiological drainage, antibiotics); grade C causes organ failure, re-operation or death. Risk factors are a soft gland, a small duct (under 3 mm), high-risk pathology (ampullary, duodenal, cystic) and high blood loss.
- **Post-pancreatectomy haemorrhage:** early (within 24 hours, usually technical) or late (often from a pseudoaneurysm eroded by a fistula, frequently preceded by a small sentinel bleed). Late bleeding is treated by angiography and embolisation or covered stenting where available.
- **Delayed gastric emptying:** one of the commonest complications, often secondary to a fistula or intra-abdominal collection, which should be sought; managed with nasogastric decompression and nutrition.
- **Bile leak** from the hepaticojejunostomy, chyle leak, intra-abdominal abscess, wound infection.
- **Late:** exocrine insufficiency (give pancreatic enzymes), diabetes, anastomotic stricture, marginal ulcer.`,
        },
        {
          title: 'Adjuvant therapy and prognosis',
          content: `Surgery alone rarely cures PDAC. Adjuvant chemotherapy for 6 months is standard:
- modified FOLFIRINOX gave a median overall survival of about 54 months versus about 35 months with gemcitabine in fit patients (PRODIGE 24, Conroy, N Engl J Med, 2018)
- gemcitabine with capecitabine (ESPAC-4) is the alternative for patients who cannot tolerate FOLFIRINOX
- gemcitabine alone remains an option for frailer patients.

Five-year survival after resection with adjuvant chemotherapy is around 20–30% for PDAC in most series; selected fit patients given mFOLFIRINOX in PRODIGE 24 did better (around 40% at five years on long-term follow-up). Outcomes are better for ampullary and duodenal cancers. Unresected, median survival is under a year, and only months with metastatic disease.`,
        },
        {
          title: 'Palliation of unresectable disease',
          content: `Most patients in our setting present with unresectable disease. Palliation addresses three problems:
1. **Jaundice:** endoscopic biliary stenting with a self-expanding metal stent is preferred because it lasts longer than a plastic stent; percutaneous stenting is the alternative. Where neither is available, surgical **hepaticojejunostomy or choledochojejunostomy** (preferred to cholecystojejunostomy, which fails if the cystic duct is involved) gives durable relief.
2. **Duodenal obstruction:** endoscopic duodenal stent or gastrojejunostomy; at palliative laparotomy for jaundice, many surgeons add a prophylactic gastrojejunostomy (double bypass) because a proportion of patients later develop gastric outlet obstruction.
3. **Pain:** a step-wise analgesic ladder with opioids, and coeliac plexus neurolysis, which can be done percutaneously, under EUS guidance or at laparotomy.

Palliative chemotherapy, nutrition, management of depression and early involvement of the palliative care team improve quality of life.`,
        },
      ],
    },
    {
      title: 'Cystic and Neuroendocrine Pancreatic Neoplasms',
      content: `Cystic lesions of the pancreas are found increasingly on cross-sectional imaging. The key questions are whether the cyst is a pseudocyst or a neoplasm, and whether a neoplasm is mucinous (with malignant potential) or not.`,
      subsections: [
        {
          title: 'Cystic neoplasms compared',
          content: `| Lesion | Typical patient | Features | Malignant potential | Management |
|---|---|---|---|---|
| Serous cystic neoplasm | Older women | Microcystic, honeycomb with central scar | Negligible | Observe unless symptomatic |
| Mucinous cystic neoplasm | Middle-aged women | Body or tail; ovarian-type stroma; no duct communication | Present | Resect in fit patients |
| Intraductal papillary mucinous neoplasm (IPMN) | Older men and women | Communicates with the duct; main-duct or branch-duct type | Main-duct high; branch-duct lower | Resect main-duct; survey branch-duct unless high-risk features |
| Solid pseudopapillary neoplasm | Young women | Mixed solid and cystic, may bleed | Low-grade malignant | Resect |
| Pseudocyst | History of pancreatitis | Thick wall, no septa, high amylase | None | Drain only if symptomatic or complicated |

For IPMN, the international (Fukuoka) and European consensus guidelines identify **high-risk stigmata** (obstructive jaundice from a cyst in the head, an enhancing solid component, main duct of 10 mm or more) that warrant resection, and **worrisome features** (cyst of 3 cm or more, thickened walls, main duct 5–9 mm, abrupt duct calibre change, rising CA 19-9) that warrant EUS. Cyst fluid CEA above about 192 ng/mL suggests a mucinous cyst, and a high fluid amylase suggests communication with the duct. The guidelines differ in detail, and decisions belong to a multidisciplinary team.`,
        },
        {
          title: 'Pancreatic neuroendocrine tumours',
          content: `Pancreatic neuroendocrine tumours (PanNETs) are uncommon; most are non-functioning, and some occur in multiple endocrine neoplasia type 1.
- **Insulinoma** is the commonest functioning tumour, usually small, solitary and benign. It presents with **Whipple's triad**: symptoms of hypoglycaemia, a low blood glucose at the time, and relief with glucose. The diagnosis is confirmed by a supervised fast showing inappropriately high insulin and C-peptide; treatment is enucleation or resection.
- **Gastrinoma** (Zollinger–Ellison syndrome) causes severe, recurrent or atypically placed peptic ulcers and diarrhoea; most lie in the gastrinoma triangle and many are malignant.
- **Glucagonoma** (necrolytic migratory erythema, diabetes, weight loss), **VIPoma** (watery diarrhoea, hypokalaemia, achlorhydria) and **somatostatinoma** are rare.

Non-functioning PanNETs over about 2 cm are generally resected; smaller ones may be observed in selected patients. Somatostatin analogues and peptide receptor radionuclide therapy are used for advanced disease. Prognosis is far better than for adenocarcinoma.`,
        },
      ],
    },
    {
      title: 'Special Groups and Resource-Limited Practice',
      content: `HPB disease affects children, pregnant women and the elderly differently, and most of our patients are treated without the full range of endoscopy, interventional radiology and transplantation that textbook algorithms assume. Good practice in these settings depends on early diagnosis, simple procedures done well, and honest decisions about referral.`,
      subsections: [
        {
          title: 'Children',
          content: `- **Biliary atresia** is the commonest surgical cause of persistent jaundice in infancy. Any infant jaundiced beyond 2 weeks of age (3 weeks if preterm) with pale stools and dark urine needs urgent investigation (conjugated bilirubin, ultrasound, and further studies). The **Kasai portoenterostomy** gives the best results when performed before about 60 days of age; late referral, common in Nigeria, greatly reduces the chance of bile drainage, and many children eventually need transplantation.
- **Choledochal cysts** present with jaundice, pain or a mass and are excised with hepaticojejunostomy.
- **Hepatoblastoma** presents as an abdominal mass in an infant or toddler with raised AFP.
- Gallstones in children in our setting are often pigment stones from **sickle cell disease**; elective cholecystectomy is advised for symptomatic stones, with careful perioperative care to avoid crisis.
- **Ascaris** may migrate into the bile duct or pancreatic duct, causing biliary colic, cholangitis or pancreatitis; most cases respond to anthelmintics and supportive care, with ERCP extraction or surgery for failures.`,
        },
        {
          title: 'Pregnancy',
          content: `- **Gallstone disease** is the commonest HPB problem in pregnancy, because oestrogen increases cholesterol saturation and progesterone slows gallbladder emptying. Recurrent symptoms are common with conservative management. Laparoscopic cholecystectomy is safe in all trimesters, though the second trimester is traditionally preferred.
- **Gallstone pancreatitis** in pregnancy carries risks to the fetus; ERCP can be done with abdominal shielding and minimal fluoroscopy when indicated.
- Pregnancy-specific liver disease (intrahepatic cholestasis of pregnancy, acute fatty liver, HELLP syndrome) must be distinguished from surgical jaundice. **Spontaneous hepatic rupture** in HELLP or pre-eclampsia is a rare obstetric and surgical emergency managed by delivery, resuscitation, packing or embolisation.
- Ultrasound and MRI without gadolinium are the preferred imaging methods.`,
        },
        {
          title: 'The elderly',
          content: `Older patients have more silent CBD stones, more severe cholangitis (age of 75 years or more is a TG18 moderate-grade criterion) and more periampullary cancer. Age alone is not a contraindication to pancreaticoduodenectomy or liver resection, but frailty, nutrition and comorbidity must be assessed formally. In the frail elderly with cholangitis or bile duct stones, ERCP with long-term stenting, or percutaneous cholecystostomy for acute cholecystitis, may be wiser than an operation.`,
        },
        {
          title: 'Practice where resources are limited',
          content: `Most patients with HPB disease in West Africa are seen in hospitals without round-the-clock ERCP, interventional radiology, MRCP or intensive care beds. Practical principles:
- **Ultrasound is the workhorse.** A careful scan by the surgeon or radiologist answers most first-line questions: is the duct dilated, at what level, are there stones, is there a liver mass or abscess.
- **Percutaneous aspiration of liver abscess** under ultrasound guidance can be done in any hospital with a portable scanner and saves many laparotomies.
- **Open CBD exploration with T-tube**, and **choledochoduodenostomy** for a grossly dilated duct with multiple stones, remain important operations and should be in the repertoire of every senior registrar.
- **Surgical biliary bypass** (hepaticojejunostomy or choledochojejunostomy with gastrojejunostomy) gives durable palliation of malignant obstruction where stenting is not available, and is not inferior to stenting in long-term relief.
- **Control sepsis first.** In cholangitis without ERCP, early surgical or percutaneous drainage of the duct, not definitive surgery, saves lives.
- **Do not start what you cannot finish.** A Whipple operation or a major hepatectomy without the necessary experience, blood bank support and postoperative care is dangerous; referral to an HPB centre is a responsible decision.
- **Prevention** matters most for HCC: support birth-dose HBV vaccination, screen and treat chronic HBV, and educate about safe grain storage to reduce aflatoxin.
- **Audit** local outcomes, because good local data are scarce and published foreign outcomes may not apply.`,
        },
        {
          title: 'Prognosis at a glance',
          content: `| Condition | Outlook |
|---|---|
| Amoebic liver abscess | Excellent with metronidazole; mortality rises with rupture, especially into the pericardium |
| Pyogenic liver abscess | Good with drainage and antibiotics; worse with biliary malignancy and delayed diagnosis |
| Early HCC treated by resection, ablation or transplant | Five-year survival of the order of 50–70% in selected series; recurrence common after resection |
| Symptomatic HCC in Africa | Median survival of months |
| Resected colorectal liver metastases | Long-term survival in a substantial minority |
| Resected PDAC with modern adjuvant chemotherapy | Five-year survival around 20–30% |
| Resected ampullary cancer | Better than PDAC |
| Severe acute cholangitis | High mortality without prompt drainage |`,
        },
      ],
    },
  ],

  keyPoints: [
    'Cantlie’s line, along the middle hepatic vein from the gallbladder fossa to the IVC, divides the functional right and left hemilivers; Couinaud’s eight segments each have their own portal pedicle and venous drainage.',
    'Hepatic reserve is assessed by the Child–Pugh score, MELD, signs of portal hypertension and the future liver remnant (about 20–25% normal liver, 30% after chemotherapy, 40% in cirrhosis).',
    'In Nigeria HCC is driven mainly by chronic hepatitis B and aflatoxin, presents young and late, and is best prevented by birth-dose HBV vaccination.',
    'In a cirrhotic liver, arterial hyperenhancement with portal venous washout in a lesion of 1 cm or more is diagnostic of HCC without biopsy.',
    'BCLC staging links tumour, liver function and performance status to treatment: ablation or resection for early disease, TACE for intermediate, systemic therapy for advanced, and supportive care for terminal disease.',
    'The Milan criteria (one tumour up to 5 cm, or up to three tumours each up to 3 cm, no vascular invasion or extrahepatic spread) select patients for transplantation with excellent survival.',
    'Amoebic liver abscess usually responds to metronidazole alone, followed by a luminal agent; pyogenic abscess needs drainage and prolonged antibiotics plus treatment of the source.',
    'Acute cholangitis is graded by the Tokyo Guidelines 2018; severe (grade III) disease needs organ support and urgent biliary drainage, and drainage, not definitive surgery, is the life-saving step.',
    'The critical view of safety prevents most bile duct injuries; major injuries are repaired by Roux-en-Y hepaticojejunostomy in a specialist unit, not by end-to-end repair.',
    'Routine preoperative biliary drainage before pancreaticoduodenectomy increases complications and is reserved for cholangitis, severe symptomatic jaundice, delayed surgery or neoadjuvant therapy.',
    'Resectability of pancreatic cancer is defined by tumour contact with the SMA, coeliac axis, common hepatic artery and SMV–portal vein on pancreatic-protocol CT.',
    'Postoperative pancreatic fistula is defined by the ISGPS as a clinically relevant leak of amylase-rich fluid; late haemorrhage after a fistula often comes from a pseudoaneurysm.',
    'Choledochal cysts must be excised with hepaticojejunostomy because the cyst wall carries a risk of cholangiocarcinoma.',
    'Surgical drainage gives more durable pain relief than endoscopy for chronic pancreatitis with a dilated duct, and tropical calcific pancreatitis is part of West African practice.',
  ],

  examTips: [
    'When asked about the anatomy of the liver, draw it: Cantlie’s line, the three hepatic veins, the eight segments numbered clockwise, and the caudate lobe draining directly into the IVC.',
    'In any jaundice case, structure your answer as: is it obstructive, at what level, what is the cause, what is the stage, and is the patient fit; then give the perioperative hazards of jaundice and how you prevent them.',
    'Quote named classifications accurately with their purpose: Child–Pugh and MELD (liver reserve), BCLC (HCC treatment), Milan (transplant), Tokyo 2018 (cholangitis), Strasberg (bile duct injury), Bismuth–Corlette (hilar tumours), Todani (choledochal cysts), revised Atlanta (pancreatitis), ISGPS (pancreatic fistula).',
    'Examiners like the Courvoisier sign; know its statement, the anatomical reason and its exceptions, and do not call it a law of certainty.',
    'Always mention resource-limited alternatives in the WACS and NPMCN clinicals: open CBD exploration, choledochoduodenostomy, surgical bypass, ultrasound-guided aspiration of liver abscess and percutaneous drainage.',
    'For pancreatic cancer, list the resectability categories with the vessels involved, then the operation, then adjuvant therapy, then palliation of jaundice, duodenal obstruction and pain.',
    'Know the evidence base by name: PANTER (step-up for infected necrosis), van der Gaag (no routine preoperative drainage), PRODIGE 24 (adjuvant mFOLFIRINOX), PONCHO (same-admission cholecystectomy), Mazzaferro (Milan criteria).',
  ],

  clinicalPearls: [
    'A sudden decompensation in a patient with known cirrhosis, such as new ascites or encephalopathy, is HCC until proved otherwise in our population.',
    'A jaundiced patient with dilated intrahepatic ducts and a collapsed gallbladder has a hilar obstruction; a distended gallbladder points below the cystic duct.',
    'Interpret CA 19-9 only after the jaundice has been relieved; cholestasis and cholangitis raise it, and Lewis antigen negative patients never produce it.',
    'In the unstable patient with cholangitis on the operating table, the right operation is the smallest one: open the duct, flush it, place a T-tube and leave.',
    'An anchovy-sauce aspirate with negative culture is amoebic; do not keep the patient on prolonged broad-spectrum antibiotics, but do add a luminal amoebicide after metronidazole.',
    'A small bleed from the drain or the gut a week or more after a Whipple operation is a sentinel bleed from a pseudoaneurysm until proved otherwise; arrange urgent CT angiography.',
    'When the critical view of safety cannot be achieved, a subtotal cholecystectomy is a sign of good judgement, not failure.',
    'A pancreatic cyst in a patient with no history of pancreatitis is a neoplasm until proved otherwise; draining a mucinous neoplasm into the stomach is a serious error.',
    'Give parenteral vitamin K to every patient with obstructive jaundice before any procedure, and recheck the INR; failure to correct suggests hepatocellular disease.',
  ],

  commonMistakes: [
    'Calling the falciform ligament the boundary between the right and left liver; the functional boundary is Cantlie’s line along the middle hepatic vein.',
    'Performing a biopsy of a suspected haemangioma, or of a resectable HCC or periampullary mass that will be resected anyway.',
    'Inserting a preoperative biliary stent in every jaundiced patient awaiting pancreaticoduodenectomy, which increases complications.',
    'Attempting complete stone clearance or definitive biliary surgery in a patient with septic shock from cholangitis instead of simple drainage.',
    'Repairing a transected common bile duct end to end at the time of injury, which has a high stricture rate, instead of draining and referring for hepaticojejunostomy.',
    'Draining an asymptomatic pseudocyst because of its size alone, or draining a collection with a falling haemoglobin without first excluding a pseudoaneurysm on contrast CT.',
    'Performing cystenterostomy for a choledochal cyst instead of excision, leaving the patient at risk of cholangiocarcinoma.',
    'Missing an incidental gallbladder cancer because the specimen was not sent for histology, or failing to re-stage and re-resect a T1b or deeper tumour.',
    'Relying on AFP alone to exclude HCC, when a normal AFP does not rule it out.',
  ],

  references: [
    'Williams NS, O’Connell PR, McCaskie AW (eds). Bailey and Love’s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.',
    'Jarnagin WR (ed). Blumgart’s Surgery of the Liver, Biliary Tract and Pancreas. 6th ed. Philadelphia: Elsevier; 2017.',
    'Reig M, Forner A, Rimola J, et al. BCLC strategy for prognosis prediction and treatment recommendation: the 2022 update. J Hepatol. 2022;76(3):681–693.',
    'European Association for the Study of the Liver. EASL Clinical Practice Guidelines: management of hepatocellular carcinoma. J Hepatol. 2018;69(1):182–236.',
    'Mazzaferro V, Regalia E, Doci R, et al. Liver transplantation for the treatment of small hepatocellular carcinomas in patients with cirrhosis. N Engl J Med. 1996;334(11):693–699.',
    'Kiriyama S, Kozaka K, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis. J Hepatobiliary Pancreat Sci. 2018;25(1):17–30.',
    'Strasberg SM, Hertl M, Soper NJ. An analysis of the problem of biliary injury during laparoscopic cholecystectomy. J Am Coll Surg. 1995;180(1):101–125.',
    'Banks PA, Bollen TL, Dervenis C, et al. Classification of acute pancreatitis 2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102–111.',
    'van Santvoort HC, Besselink MG, Bakker OJ, et al. A step-up approach or open necrosectomy for necrotizing pancreatitis. N Engl J Med. 2010;362(16):1491–1502.',
    'van der Gaag NA, Rauws EA, van Eijck CH, et al. Preoperative biliary drainage for cancer of the head of the pancreas. N Engl J Med. 2010;362(2):129–137.',
    'Conroy T, Hammel P, Hebbar M, et al. FOLFIRINOX or gemcitabine as adjuvant therapy for pancreatic cancer. N Engl J Med. 2018;379(25):2395–2406.',
    'Bassi C, Marchegiani G, Dervenis C, et al. The 2016 update of the International Study Group (ISGPS) definition and grading of postoperative pancreatic fistula: 11 years after. Surgery. 2017;161(3):584–591.',
    'Cahen DL, Gouma DJ, Nio Y, et al. Endoscopic versus surgical drainage of the pancreatic duct in chronic pancreatitis. N Engl J Med. 2007;356(7):676–684.',
    'Sung H, Ferlay J, Siegel RL, et al. Global cancer statistics 2020: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries. CA Cancer J Clin. 2021;71(3):209–249.',
    'Kew MC. Hepatocellular carcinoma in African Blacks: recent progress in etiology and pathogenesis. World J Hepatol. 2010;2(2):65–73.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `During a planned right hepatectomy, the surgeon explains to the residents that the plane of transection follows a line from the gallbladder fossa to the left side of the inferior vena cava. Which structure lies in this plane and must be preserved for the remnant?`,
      options: [
        `The right hepatic vein`,
        `The falciform ligament and ligamentum teres`,
        `The middle hepatic vein, which drains parts of both hemilivers`,
        `The left portal vein`,
        `The right posterior sectoral pedicle`,
      ],
      correctAnswer: 2,
      explanation: `Cantlie's line runs from the gallbladder fossa to the left side of the IVC and corresponds to the middle hepatic vein, which defines the functional right and left hemilivers. It drains segments IV, V and VIII, so its management during right hepatectomy affects remnant outflow. The right hepatic vein lies in the right scissura between anterior and posterior sections. The falciform ligament is a surface landmark separating segment IV from segments II and III, not the functional midline. The right posterior pedicle is removed with a right hepatectomy.`,
    },
    {
      id: 'q2',
      question: `A 38-year-old man from a rural community presents with 2 months of right upper quadrant pain and weight loss. He is hepatitis B surface antigen positive. Examination shows a hard, irregular, enlarged liver with a bruit. Triple-phase CT shows a 9 cm right lobe mass with arterial hyperenhancement and portal venous washout, a patent portal vein, no extrahepatic disease, and a non-cirrhotic background liver. He is fully active, bilirubin and albumin are normal, and platelets are normal. What is the most appropriate treatment?`,
      options: [
        `Right hepatectomy after confirming an adequate future liver remnant`,
        `Radiofrequency ablation of the lesion`,
        `Systemic therapy with atezolizumab and bevacizumab`,
        `Liver transplantation under the Milan criteria`,
        `Best supportive care, as the tumour is too large for curative treatment`,
      ],
      correctAnswer: 0,
      explanation: `A solitary HCC in a non-cirrhotic liver with preserved function, no portal hypertension, no vascular invasion and good performance status is best treated by resection, regardless of size, provided the future liver remnant is adequate. Ablation is effective only for small tumours of about 3 cm or less. Systemic therapy is for advanced disease with vascular invasion or spread. He is outside the Milan criteria (single tumour above 5 cm), and supportive care would deny a potentially curative operation.`,
    },
    {
      id: 'q3',
      question: `A 60-year-old woman with hepatitis C cirrhosis has a single 2.5 cm HCC in segment VI found on surveillance ultrasound. Bilirubin is 45 µmol/L, albumin 30 g/L, INR 1.5, she has mild ascites controlled with diuretics, and no encephalopathy. Endoscopy shows grade 2 oesophageal varices and her platelet count is 70 × 10⁹/L. Which statement best guides management?`,
      options: [
        `She is Child–Pugh A and should have an anatomical segment VI resection`,
        `She should have a right hepatectomy to reduce recurrence`,
        `TACE is the treatment of choice for a single small tumour`,
        `Clinically significant portal hypertension and Child–Pugh B function make resection hazardous; ablation or transplantation should be considered`,
        `Sorafenib is first-line because of the ascites`,
      ],
      correctAnswer: 3,
      explanation: `Her Child–Pugh score is 2 (bilirubin) plus 2 (albumin) plus 1 (INR) plus 2 (mild, controlled ascites) plus 1 (no encephalopathy), which is 8, class B. With varices, thrombocytopenia and ascites she has clinically significant portal hypertension, which predicts liver failure after resection. Ablation of a 2.5 cm tumour, or transplantation since she is within Milan, are appropriate. She is not Child–Pugh A, a right hepatectomy would be lethal, and TACE and systemic therapy are for intermediate and advanced disease respectively.`,
    },
    {
      id: 'q4',
      question: `A 32-year-old man presents with 10 days of fever, right upper quadrant pain and a tender liver. He has no jaundice. Ultrasound shows a single 7 cm hypoechoic lesion in the posterior right lobe. Amoebic serology is positive. He is haemodynamically stable. What is the most appropriate initial management?`,
      options: [
        `Urgent laparotomy and open drainage`,
        `Oral metronidazole 750 mg three times daily for 7–10 days, followed by a luminal amoebicide`,
        `Ultrasound-guided catheter drainage plus intravenous ceftriaxone for 6 weeks`,
        `Albendazole 400 mg twice daily and PAIR`,
        `CT-guided biopsy to exclude hepatocellular carcinoma`,
      ],
      correctAnswer: 1,
      explanation: `This is an uncomplicated amoebic liver abscess in a young man: single, right lobe, positive serology, stable. Metronidazole cures most patients without drainage, and a luminal agent such as diloxanide furoate or paromomycin eradicates intestinal cysts to prevent relapse. Aspiration is reserved for failure to respond within about 3–5 days, diagnostic doubt, large left lobe abscesses or impending rupture. Laparotomy is for rupture. Prolonged ceftriaxone is pyogenic abscess treatment, albendazole and PAIR treat hydatid disease, and biopsy is not indicated.`,
    },
    {
      id: 'q5',
      question: `A 70-year-old man is admitted with right upper quadrant pain, jaundice and rigors. Blood pressure is 85/50 mmHg despite 2 litres of crystalloid and he needs noradrenaline. He is confused. Ultrasound shows gallstones and a 12 mm common bile duct. ERCP is available. According to the Tokyo Guidelines 2018, what is the correct management?`,
      options: [
        `Antibiotics alone for 48 hours, then elective ERCP if he improves`,
        `Emergency open cholecystectomy and CBD exploration`,
        `MRCP to confirm the stone before any intervention`,
        `Laparoscopic cholecystectomy within 72 hours`,
        `Organ support, antibiotics and urgent endoscopic biliary drainage as soon as he is stabilised`,
      ],
      correctAnswer: 4,
      explanation: `He has grade III (severe) cholangitis: cardiovascular dysfunction requiring a vasopressor and neurological dysfunction. TG18 recommends organ support with antibiotics and urgent biliary drainage, preferably endoscopic, as soon as he can be stabilised. Waiting 48 hours on antibiotics is appropriate only for mild disease. Emergency cholecystectomy and definitive duct surgery in septic shock carry high mortality and do not drain the duct quickly. MRCP delays drainage and adds nothing when the duct is already dilated with stones. Cholecystectomy comes later.`,
    },
    {
      id: 'q6',
      question: `During a difficult laparoscopic cholecystectomy for chronic cholecystitis, the surgeon cannot clear the hepatocystic triangle because of dense fibrosis and cannot identify the cystic duct with confidence. What is the safest course of action?`,
      options: [
        `Clip and divide the largest tubular structure entering the gallbladder`,
        `Abandon the critical view and perform a subtotal cholecystectomy or convert to open`,
        `Dissect along the common bile duct to identify the cystic duct junction`,
        `Perform an intraoperative cholangiogram through the gallbladder fundus and proceed regardless`,
        `Use diathermy to divide the fibrous tissue in the triangle quickly`,
      ],
      correctAnswer: 1,
      explanation: `When the critical view of safety cannot be achieved, the surgeon should use a bail-out strategy: subtotal cholecystectomy, conversion, or cholecystostomy. Dividing the largest tubular structure is the classic mechanism of common bile duct transection. Dissecting along the common bile duct risks devascularisation and direct injury. Cholangiography can help define anatomy, but proceeding regardless of findings defeats its purpose. Uncontrolled diathermy in a fibrotic triangle risks thermal injury to the duct and right hepatic artery, which causes late strictures.`,
    },
    {
      id: 'q7',
      question: `Three days after a laparoscopic cholecystectomy, a 45-year-old woman develops increasing jaundice and abdominal pain. MRCP shows complete transection of the common hepatic duct about 1 cm below the confluence, with a bile collection in the subhepatic space. She is febrile. What is the most appropriate management?`,
      options: [
        `Immediate end-to-end repair of the duct over a T-tube`,
        `ERCP and insertion of a plastic stent across the gap`,
        `Observation and antibiotics, as the leak will close spontaneously`,
        `Percutaneous drainage of the collection and antibiotics, then delayed Roux-en-Y hepaticojejunostomy in an HPB unit`,
        `Choledochoduodenostomy at the next available list`,
      ],
      correctAnswer: 3,
      explanation: `This is a Strasberg E2 injury (transection less than 2 cm below the confluence) presenting late with sepsis. The priority is control of sepsis with percutaneous drainage and antibiotics, followed by Roux-en-Y hepaticojejunostomy by an experienced HPB surgeon, usually after the inflammation has settled. End-to-end repair has a high stricture rate and is technically unsuitable in an inflamed field. A stent cannot bridge a complete transection. Observation is unsafe, and choledochoduodenostomy is impossible with no distal duct continuity.`,
    },
    {
      id: 'q8',
      question: `A 64-year-old man has painless progressive jaundice, pruritus and weight loss. A non-tender gallbladder is palpable. CT shows a 2.5 cm mass in the pancreatic head with no vascular contact and no metastases. Bilirubin is 180 µmol/L; there is no fever. He is fit. What is the next step?`,
      options: [
        `Pancreaticoduodenectomy without preoperative biliary drainage`,
        `ERCP and plastic stent for 6 weeks before surgery`,
        `EUS-guided biopsy to confirm malignancy before any surgery`,
        `Palliative double bypass`,
        `Palliative chemotherapy`,
      ],
      correctAnswer: 0,
      explanation: `The tumour is resectable and the patient is fit, so he should proceed to pancreaticoduodenectomy without routine preoperative biliary drainage. The van der Gaag trial showed that routine stenting increased overall complications in patients with bilirubin up to about 250 µmol/L. Drainage is for cholangitis, severe symptoms, renal impairment or delayed surgery. Tissue diagnosis is not mandatory before resection of a typical resectable mass and delays treatment. Bypass and palliative chemotherapy are for unresectable disease.`,
    },
    {
      id: 'q9',
      question: `A pancreatic-protocol CT in a 58-year-old woman with a carcinoma of the pancreatic head shows the tumour in contact with 270° of the superior mesenteric artery circumference, with no distant metastases. How should her disease be categorised and managed?`,
      options: [
        `Resectable; proceed to pancreaticoduodenectomy`,
        `Borderline resectable; proceed to pancreaticoduodenectomy with arterial resection`,
        `Resectable; pylorus-preserving pancreaticoduodenectomy`,
        `Metastatic; best supportive care only`,
        `Locally advanced; systemic chemotherapy, with reassessment of response`,
      ],
      correctAnswer: 4,
      explanation: `Contact with more than 180° of the superior mesenteric artery defines locally advanced pancreatic cancer in the NCCN and international consensus definitions. These patients are treated with systemic chemotherapy, sometimes with chemoradiotherapy, and a minority become resectable after a good response. Borderline resectable disease involves arterial contact of 180° or less, or reconstructable venous involvement. Up-front resection would almost certainly leave a positive margin. Without distant spread, she is not metastatic, and chemotherapy should be offered if her performance status permits.`,
    },
    {
      id: 'q10',
      question: `On the eighth day after a pancreaticoduodenectomy for a soft pancreas with a 2 mm duct, a patient whose drain has been discharging cloudy amylase-rich fluid passes a small amount of fresh blood through the drain. His observations are stable and haemoglobin has fallen by 1 g/dL. What is the most appropriate next step?`,
      options: [
        `Reassure, as small bleeds are common after pancreatic surgery`,
        `Remove the drain to reduce irritation of the anastomosis`,
        `Urgent CT angiography, with angioembolisation or stenting of any pseudoaneurysm`,
        `Start a proton pump inhibitor infusion for a stress ulcer`,
        `Give tranexamic acid and repeat haemoglobin in 24 hours`,
      ],
      correctAnswer: 2,
      explanation: `A small bleed after a pancreatic fistula in the second week is a sentinel bleed, typically from a pseudoaneurysm of the gastroduodenal artery stump or hepatic artery eroded by pancreatic juice. Massive haemorrhage often follows within hours, so urgent CT angiography and endovascular treatment are needed. Reassurance or watchful waiting with tranexamic acid wastes the window before catastrophe. Removing the drain loses control of the fistula. A stress ulcer does not explain blood in the drain.`,
    },
    {
      id: 'q11',
      question: `A 26-year-old woman on a combined oral contraceptive for 8 years has an incidental 7 cm liver lesion. MRI suggests a hepatocellular adenoma. She is asymptomatic. The pill is stopped and repeat MRI after 6 months shows the lesion is still 6.5 cm. What is the most appropriate management?`,
      options: [
        `Resection of the adenoma`,
        `Observation with ultrasound every 5 years`,
        `Percutaneous biopsy and observe if benign`,
        `Restart the oral contraceptive, as withdrawal has failed`,
        `Reassure and discharge, as adenomas never bleed`,
      ],
      correctAnswer: 0,
      explanation: `Hepatocellular adenomas carry a risk of haemorrhage and a small risk of malignant transformation, both related to size. Guidelines advise stopping oestrogens and resecting lesions that remain above 5 cm after withdrawal, all adenomas in men, and any that bleed. Infrequent observation is appropriate for small adenomas that regress. Biopsy does not remove the bleeding risk and is often unnecessary when MRI is typical. Restarting oestrogen would promote growth, and adenomas can bleed, unlike focal nodular hyperplasia.`,
    },
    {
      id: 'q12',
      question: `A 55-year-old man presents with painless jaundice. Ultrasound shows dilated intrahepatic ducts in both lobes, a normal-calibre common bile duct and a collapsed gallbladder. Where is the obstruction most likely to be?`,
      options: [
        `In the ampulla of Vater`,
        `In the head of the pancreas`,
        `At the hepatic duct confluence`,
        `In the intrapancreatic common bile duct`,
        `In the cystic duct`,
      ],
      correctAnswer: 2,
      explanation: `Dilatation of the intrahepatic ducts with a normal common bile duct and a collapsed gallbladder places the obstruction at or above the hilum, typically a hilar cholangiocarcinoma or nodal compression. Obstruction at the ampulla, in the pancreatic head or in the intrapancreatic duct dilates the whole biliary tree including the CBD, and often distends the gallbladder (the basis of the Courvoisier sign). Cystic duct obstruction alone causes a mucocele or cholecystitis, not jaundice, unless it compresses the common hepatic duct as in Mirizzi syndrome.`,
    },
    {
      id: 'q13',
      question: `A 4-year-old girl presents with recurrent abdominal pain and episodes of jaundice. Ultrasound and MRCP show fusiform dilatation of the common bile duct to 25 mm, normal intrahepatic ducts and a long common pancreatobiliary channel. What is the definitive treatment?`,
      options: [
        `Endoscopic sphincterotomy`,
        `Cystoduodenostomy`,
        `Observation until adolescence`,
        `Cholecystectomy alone`,
        `Complete excision of the cyst with Roux-en-Y hepaticojejunostomy`,
      ],
      correctAnswer: 4,
      explanation: `This is a Todani type I choledochal cyst with an anomalous pancreatobiliary junction. The cyst wall carries a lifelong risk of cholangiocarcinoma, so definitive treatment is complete excision with Roux-en-Y hepaticojejunostomy. Cystoduodenostomy or other internal drainage leaves the cyst in place and is followed by cholangitis, stones and cancer. Endoscopic sphincterotomy suits a type III choledochocele, not type I. Observation exposes her to repeated cholangitis and pancreatitis, and cholecystectomy alone does not treat the duct.`,
    },
    {
      id: 'q14',
      question: `A cholecystectomy specimen from a 62-year-old woman operated for symptomatic gallstones shows adenocarcinoma invading the muscle layer (T1b), with a clear cystic duct margin. Staging CT shows no metastases. What is the most appropriate management?`,
      options: [
        `No further treatment, as the cystic duct margin is clear`,
        `Re-resection of segments IVb and V with portal lymphadenectomy`,
        `Excision of all laparoscopic port sites only`,
        `Pancreaticoduodenectomy`,
        `Palliative chemotherapy`,
      ],
      correctAnswer: 1,
      explanation: `Incidental gallbladder cancer invading the muscle layer (T1b) or deeper has a significant risk of residual disease in the gallbladder bed and regional nodes. After staging excludes metastases, re-resection of the liver bed (segments IVb and V) with portal lymphadenectomy improves survival. Simple cholecystectomy is adequate only for T1a tumours with clear margins. Routine port-site excision has not been shown to improve survival. Pancreaticoduodenectomy is not needed unless the distal duct is involved, and palliative chemotherapy is for unresectable or metastatic disease.`,
    },
    {
      id: 'q15',
      question: `A 50-year-old man has a hilar cholangiocarcinoma. MRCP shows tumour involving the confluence and extending into the right hepatic duct up to its second-order branches, with the left duct spared. What is its Bismuth–Corlette type and the usual operation?`,
      options: [
        `Type I; local bile duct excision`,
        `Type II; bile duct excision with hepaticojejunostomy alone`,
        `Type IIIb; extended left hepatectomy`,
        `Type IIIa; extended right hepatectomy with caudate lobectomy, bile duct excision and hepaticojejunostomy`,
        `Type IV; palliative stenting only`,
      ],
      correctAnswer: 3,
      explanation: `Involvement of the confluence with extension into the right hepatic duct is Bismuth–Corlette type IIIa. Curative resection requires right (often extended) hepatectomy with caudate lobectomy, because caudate ducts drain into the confluence, plus extrahepatic duct excision and hepaticojejunostomy to the left duct. Bile duct excision alone leaves positive margins for type II and III tumours. Type IIIb involves the left duct and needs left hepatectomy. Type IV involves both sides, which is not the case here.`,
    },
    {
      id: 'q16',
      question: `A 40-year-old man had severe alcohol-related acute pancreatitis 6 weeks ago. He now has early satiety but is otherwise well, eating and afebrile. CT shows a 9 cm well-encapsulated homogeneous fluid collection behind the stomach with no solid debris. Haemoglobin is stable. What is the best management?`,
      options: [
        `Immediate open cystgastrostomy because of the size`,
        `Percutaneous external drainage`,
        `Endoscopic or surgical internal drainage into the stomach, because he has symptoms of gastric compression`,
        `Distal pancreatectomy`,
        `Observation alone, since all pseudocysts resolve`,
      ],
      correctAnswer: 2,
      explanation: `A homogeneous encapsulated collection more than 4 weeks after pancreatitis is a pseudocyst. Size alone is not an indication for drainage, but symptoms of gastric outlet compression are, and internal drainage into the stomach, endoscopic where available or surgical cystgastrostomy otherwise, is the treatment of choice. The urgency implied by immediate drainage for size is wrong. Percutaneous external drainage risks a persistent external fistula. Resection is unnecessary, and many but not all pseudocysts resolve.`,
    },
    {
      id: 'q17',
      question: `A 52-year-old woman is in the third week of necrotising gallstone pancreatitis. She develops new fever, rising C-reactive protein and tachycardia. CT shows a large peripancreatic necrotic collection with gas bubbles and a partly formed wall. She is not in organ failure. According to current evidence, what is the best initial approach?`,
      options: [
        `Broad-spectrum antibiotics and, if she does not improve, percutaneous or endoscopic drainage as the first step of a step-up approach`,
        `Immediate open necrosectomy`,
        `Immediate total pancreatectomy`,
        `Fine-needle aspiration of the collection before any antibiotic`,
        `Urgent ERCP and sphincterotomy`,
      ],
      correctAnswer: 0,
      explanation: `Gas in a necrotic collection with clinical deterioration indicates infected necrosis. The PANTER trial showed that a step-up approach, starting with antibiotics and percutaneous or endoscopic drainage and proceeding to minimally invasive necrosectomy only if needed, reduces major complications compared with primary open necrosectomy, and intervention is best postponed until the collection is walled off. Early open necrosectomy and pancreatectomy carry high mortality. Fine-needle aspiration is rarely needed when gas is present. ERCP is indicated only for cholangitis.`,
    },
    {
      id: 'q18',
      question: `A 28-year-old non-alcoholic Nigerian man has had recurrent epigastric pain since adolescence, diabetes requiring insulin, and steatorrhoea. Plain abdominal radiograph shows large calcified stones in the line of the pancreas. MRCP shows a main pancreatic duct dilated to 10 mm without a head mass. Pain persists despite enzyme supplements and analgesia. Which operation is most appropriate?`,
      options: [
        `Total pancreatectomy`,
        `Coeliac plexus block alone`,
        `Pancreaticoduodenectomy`,
        `Lateral pancreaticojejunostomy (Partington–Rochelle procedure) with clearance of ductal stones`,
        `Distal pancreatectomy with splenectomy`,
      ],
      correctAnswer: 3,
      explanation: `This is tropical calcific pancreatitis with fibrocalculous diabetes and a dilated main duct without an inflammatory head mass. A longitudinal lateral pancreaticojejunostomy with stone clearance decompresses the whole duct, preserves parenchyma and gives durable pain relief; trials show surgical drainage outperforms endoscopy in such patients. A Frey procedure is preferred when there is head disease. Pancreaticoduodenectomy and total pancreatectomy remove functioning tissue unnecessarily. Coeliac block gives only temporary relief, and distal pancreatectomy does not drain the duct.`,
    },
    {
      id: 'q19',
      question: `A 66-year-old man with jaundice from a pancreatic head mass has a CA 19-9 of 1,800 U/mL. Bilirubin is 320 µmol/L, and he has had fever and rigors. Before planning, a resident suggests that the CA 19-9 level proves metastatic disease. What is the best interpretation?`,
      options: [
        `CA 19-9 above 1,000 U/mL confirms metastatic disease and excludes resection`,
        `CA 19-9 is a useful population screening test and confirms pancreatic cancer`,
        `CA 19-9 is specific for pancreatic cancer and should be used without imaging`,
        `A normal CA 19-9 would have excluded pancreatic cancer`,
        `Cholestasis and cholangitis raise CA 19-9, so it should be repeated after biliary drainage`,
      ],
      correctAnswer: 4,
      explanation: `CA 19-9 is falsely raised by biliary obstruction and cholangitis, so an elevated level in a jaundiced, febrile patient must be interpreted after drainage. This patient has cholangitis, which is itself an indication for drainage before surgery. Persistently very high levels after decompression suggest occult metastatic disease and may justify staging laparoscopy, but the marker alone does not exclude resection. It is not a screening test, is not specific, and is not produced by Lewis antigen negative people, so a normal level does not exclude cancer.`,
    },
    {
      id: 'q20',
      question: `A 47-year-old man with metastatic colorectal cancer had a sigmoid colectomy 18 months ago. He now has three metastases confined to the right hemiliver, the largest 4 cm. CEA is 30 ng/mL. CT of chest and pelvis shows no other disease. The left hemiliver, with segment I, is normal and volumetry predicts an FLR of 38%. What is the best management?`,
      options: [
        `Palliative chemotherapy only, as he has more than one metastasis`,
        `Perioperative chemotherapy and right hepatectomy`,
        `Liver transplantation`,
        `Radiotherapy to the liver`,
        `Observation and repeat imaging in 6 months`,
      ],
      correctAnswer: 1,
      explanation: `Colorectal liver metastases are resectable when all disease can be removed with clear margins, leaving an adequate remnant with intact inflow, outflow and drainage. Here the disease is confined to the right hemiliver and the predicted FLR of 38% is adequate. Perioperative FOLFOX with resection improved progression-free survival in the EPOC trial, and resection offers long-term survival in a substantial minority. The number of metastases is no longer a barrier. Transplantation, liver radiotherapy and observation are not standard options for resectable disease.`,
    },
    {
      id: 'q21',
      question: `A 35-year-old woman has recurrent episodes of sweating, confusion and palpitations before breakfast, relieved by eating. During one episode her capillary glucose is 2.1 mmol/L. A supervised fast provokes hypoglycaemia with inappropriately high insulin and C-peptide. EUS shows a 1.5 cm lesion in the pancreatic body away from the main duct. What is the most appropriate treatment?`,
      options: [
        `Enucleation of the tumour`,
        `Total pancreatectomy`,
        `Lifelong diazoxide without surgery`,
        `Pancreaticoduodenectomy`,
        `Somatostatin analogue and peptide receptor radionuclide therapy`,
      ],
      correctAnswer: 0,
      explanation: `Whipple's triad with high insulin and C-peptide during a supervised fast indicates an insulinoma, which is usually small, solitary and benign. A 1.5 cm lesion away from the main duct is ideally treated by enucleation, open or laparoscopic, preserving pancreatic tissue. Pancreaticoduodenectomy or total pancreatectomy is excessive and causes exocrine and endocrine insufficiency. Diazoxide controls symptoms in patients unfit for surgery. Somatostatin analogues and radionuclide therapy are for advanced or metastatic neuroendocrine tumours.`,
    },
    {
      id: 'q22',
      question: `A 59-year-old woman with no history of pancreatitis has a 4 cm multiloculated cyst in the pancreatic body. EUS shows thick septa, a 6 mm enhancing mural nodule and no communication with the main duct. Cyst fluid CEA is 650 ng/mL. A colleague proposes endoscopic cystgastrostomy. What is the best management?`,
      options: [
        `Endoscopic cystgastrostomy`,
        `Observation with annual ultrasound`,
        `Percutaneous drainage and sclerotherapy`,
        `Surgical cystjejunostomy`,
        `Distal pancreatectomy as an oncological resection`,
      ],
      correctAnswer: 4,
      explanation: `A septated cyst with an enhancing mural nodule and a very high fluid CEA in a patient without pancreatitis is a mucinous neoplasm with high-risk features, so oncological resection, here distal pancreatectomy with splenectomy, is indicated. Draining a mucinous neoplasm into the stomach or jejunum, as if it were a pseudocyst, leaves a premalignant or malignant lesion in place and is a serious error. Percutaneous drainage risks seeding. Observation is appropriate only for low-risk lesions such as small branch-duct IPMN or serous cystadenoma.`,
    },
    {
      id: 'q23',
      question: `A 6-week-old infant has been jaundiced since the second week of life, with pale stools and dark urine. Conjugated bilirubin is raised. Ultrasound shows a small, irregular gallbladder and no dilated ducts. What is the most important next step?`,
      options: [
        `Reassure the mother that this is breast-milk jaundice`,
        `Phototherapy and review in 4 weeks`,
        `Urgent referral to a paediatric surgical unit for confirmation and Kasai portoenterostomy`,
        `Start ursodeoxycholic acid and review at 6 months`,
        `Exchange transfusion`,
      ],
      correctAnswer: 2,
      explanation: `Persistent conjugated jaundice with pale stools beyond 2 weeks of age suggests biliary atresia, and a small irregular gallbladder supports it. The Kasai portoenterostomy gives the best chance of bile drainage when done before about 60 days, so investigation and surgery are urgent. Breast-milk jaundice is unconjugated and stools are normal in colour. Phototherapy and exchange transfusion treat unconjugated hyperbilirubinaemia. Ursodeoxycholic acid without diagnosis wastes the window for successful surgery.`,
    },
    {
      id: 'q24',
      question: `At a district hospital without ERCP, a 75-year-old woman has jaundice and recurrent cholangitis, now settled on antibiotics. Ultrasound shows gallstones and a common bile duct of 20 mm packed with multiple stones. She is fit for surgery. Which operation offers durable definitive treatment?`,
      options: [
        `Cholecystectomy alone`,
        `Cholecystostomy`,
        `Pancreaticoduodenectomy`,
        `Cholecystectomy with CBD exploration and choledochoduodenostomy`,
        `Percutaneous transhepatic drainage for life`,
      ],
      correctAnswer: 3,
      explanation: `In an elderly patient with a grossly dilated duct packed with multiple stones, cholecystectomy with CBD exploration and a side-to-side choledochoduodenostomy provides wide drainage, allows residual or recurrent stones to pass, and is the classic durable operation where ERCP is unavailable. Cholecystectomy alone leaves the duct stones. Cholecystostomy treats the gallbladder, not the duct. Pancreaticoduodenectomy is for periampullary tumours. Long-term percutaneous drainage is a poor-quality palliative option for a fit patient with benign disease.`,
    },
    {
      id: 'q25',
      question: `At laparotomy in a 63-year-old man with obstructive jaundice from a pancreatic head carcinoma, the surgeon finds several small liver metastases. The duodenum is not yet obstructed. Stenting is not available in the hospital. What is the most appropriate procedure?`,
      options: [
        `Pancreaticoduodenectomy and resection of the liver metastases`,
        `Hepaticojejunostomy with a prophylactic gastrojejunostomy (double bypass)`,
        `Cholecystojejunostomy alone`,
        `Biopsy only and close`,
        `External biliary drainage with a T-tube`,
      ],
      correctAnswer: 1,
      explanation: `Liver metastases make the disease incurable, and resection would add morbidity without survival benefit. Where stenting is unavailable, a surgical biliary bypass relieves jaundice durably, and hepaticojejunostomy or choledochojejunostomy is preferred to cholecystojejunostomy, which fails if tumour encroaches on the cystic duct. A prophylactic gastrojejunostomy is commonly added because many patients develop duodenal obstruction later. Biopsy alone leaves the patient jaundiced, and external T-tube drainage causes fluid and electrolyte loss and poor quality of life.`,
    },
  ],
};

export default article;
