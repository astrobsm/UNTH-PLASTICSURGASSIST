import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Liver Surgery: Surgical Anatomy, Resection Principles and the Management of Liver Tumours',

  overview: `A 38-year-old trader from Abakaliki presents to the surgical outpatient clinic with three months of dull right upper abdominal pain, early satiety and loss of about 8 kg. He was told years ago at a blood donation drive that he "has hepatitis B" but was never followed up. On examination there is a firm, irregular, slightly tender mass in the epigastrium and right hypochondrium, extending 8 cm below the costal margin, with a bruit audible over it. Ultrasound shows a 10 cm heterogeneous mass in the right liver on a background of a coarse, nodular liver. His serum alpha-fetoprotein is several thousand ng/mL. Within minutes the surgeon must ask the questions that define liver surgery: what is the lesion, how much liver is involved, how good is the liver that is left behind, and can this patient survive an operation that would remove the tumour?

**Liver surgery** (hepatic or hepatobiliary surgery) is the operative management of disease of the liver parenchyma, its vessels and its intrahepatic bile ducts. Its central operation is **hepatectomy** (liver resection), the removal of part of the liver, which is possible because the liver is built of functionally independent segments and because the healthy liver regenerates after partial removal. Around resection sit the other tools of the modern hepatobiliary surgeon: ablation, drainage, deroofing, packing and repair of the injured liver, and in centres that offer it, transplantation.

Liver surgery was once feared because of uncontrollable haemorrhage. Three developments changed that: understanding of the **segmental anatomy** described by Couinaud, which allows resection along bloodless planes; **vascular control** techniques such as the Pringle manoeuvre and low central venous pressure anaesthesia; and the ability to measure **functional reserve** and the volume of the **future liver remnant** before operation. In experienced units the mortality of major hepatectomy in a normal liver is now low, but the operation remains unforgiving when the remnant is too small or the background liver is diseased.

In Nigeria and much of West Africa the surgeon's daily experience of the liver is dominated by hepatocellular carcinoma arising in livers damaged by chronic hepatitis B, often presenting late in young adults, by liver abscesses, and by blunt and penetrating liver trauma from road traffic crashes and violence. Colorectal liver metastases, the commonest indication for hepatectomy in high-income countries, are seen increasingly as colorectal cancer becomes more frequent. This lecture covers the surgical anatomy and physiology of the liver, assessment of liver function and remnant volume, the approach to a liver mass, benign tumours and cysts, hepatocellular carcinoma, liver metastases and other primary malignancies, the technical principles of resection, postoperative care and complications, liver trauma, special patient groups, and practice where resources are limited.`,

  learningObjectives: [
    'Describe the surgical anatomy of the liver, including the Couinaud segments, the Brisbane 2000 nomenclature, the hepatic inflow and outflow, and the common vascular and biliary variants',
    'Assess hepatic functional reserve and the future liver remnant using Child-Pugh and MELD scores, signs of portal hypertension, indocyanine green clearance where available, and CT volumetry',
    'Construct a structured diagnostic approach to a solid or cystic liver mass, interpreting ultrasound, multiphase CT or MRI and tumour markers, and state when biopsy is and is not appropriate',
    'Outline the management of haemangioma, focal nodular hyperplasia, hepatocellular adenoma and hepatic cysts, including the indications for resection',
    'Apply the BCLC staging system to select resection, transplantation, ablation, transarterial chemoembolisation, systemic therapy or best supportive care for hepatocellular carcinoma',
    'Explain the multidisciplinary management of colorectal liver metastases, including resectability criteria, perioperative chemotherapy, and strategies that increase the remnant',
    'Describe the operative principles of liver resection: incision and mobilisation, intraoperative ultrasound, inflow and outflow control, parenchymal transection and haemostasis',
    'Recognise, grade and manage post-hepatectomy liver failure, bile leak and haemorrhage, and manage blunt and penetrating liver trauma including non-operative management and damage control',
  ],

  sections: [
    {
      title: 'Definitions, Scope and Epidemiology',
      content: `Liver surgery covers a wide range of disease. The surgeon needs a shared vocabulary before discussing individual conditions.

| Term | Meaning |
|---|---|
| Hepatectomy | Removal of part of the liver; "major" usually means three or more Couinaud segments |
| Anatomical resection | Removal of one or more segments along their portal territories and venous boundaries |
| Non-anatomical (wedge) resection | Removal of a lesion with a margin of normal liver, ignoring segmental boundaries |
| Future liver remnant (FLR) | The liver expected to remain after resection, expressed as a percentage of total functional liver volume |
| R0 resection | No tumour at the microscopic resection margin |
| Post-hepatectomy liver failure | Failure of the remnant to maintain synthetic, excretory and detoxifying function after resection |
| Ablation | Destruction of a tumour in place by heat (radiofrequency, microwave) or chemicals |

Liver tumours fall into three broad groups: benign tumours and tumour-like lesions, primary malignant tumours (hepatocellular carcinoma, intrahepatic cholangiocarcinoma, hepatoblastoma and rarer sarcomas), and secondary (metastatic) tumours. Across the world, **metastases are far commoner than primary liver cancer** in most populations, and the liver is the commonest site of blood-borne metastasis from gastrointestinal cancers because of portal venous drainage.`,
      subsections: [
        {
          title: 'Global burden of liver cancer',
          content: `Primary liver cancer, about three quarters of which is hepatocellular carcinoma (HCC), is one of the commonest cancers in the world and one of the leading causes of cancer death, because most patients present when cure is no longer possible and because the underlying liver disease limits treatment. Incidence is highest in East Asia and sub-Saharan Africa, where chronic hepatitis B virus (HBV) infection acquired at birth or in early childhood is the dominant cause. In high-income countries hepatitis C, alcohol and, increasingly, metabolic dysfunction-associated steatotic liver disease account for most cases.

Mortality from liver cancer is close to its incidence. That single fact explains why surveillance of at-risk patients, early diagnosis and correct selection for treatment matter so much.`,
        },
        {
          title: 'The Nigerian and West African picture',
          content: `West Africa lies within the zone of high HBV endemicity defined by the World Health Organization, and chronic HBV infection is the leading cause of HCC in Nigeria. Dietary aflatoxin, a mycotoxin produced by Aspergillus flavus contaminating poorly stored groundnuts, maize and other grains, acts synergistically with HBV. Hepatitis C, alcohol and, more recently, metabolic liver disease contribute.

Hospital series from Nigeria consistently describe HCC presenting in men in their third to fifth decades, with large tumours, ascites, jaundice or cachexia at first presentation, and a median survival measured in months. Few patients are diagnosed at a stage when resection or ablation is possible. The surgical consequence is clear: the greatest gains are likely to come from HBV vaccination at birth, treatment of chronic HBV, surveillance of known carriers, and earlier referral, rather than from more extensive operations on advanced disease.

Liver trauma is common in Nigerian practice because of road traffic crashes, assaults and gunshot injuries, and the liver is among the organs most frequently injured in abdominal trauma. Amoebic and pyogenic liver abscesses remain frequent causes of a tender liver mass and must always be in the differential diagnosis.`,
        },
      ],
    },
    {
      title: 'Surgical Anatomy of the Liver',
      content: `The liver weighs about 1.2–1.5 kg in the adult, roughly 2% of body weight, and lies mostly under the right costal margin. It receives about a quarter of the cardiac output through a **dual blood supply**: the portal vein carries about 75% of the inflow and the hepatic artery about 25%, each providing roughly half of the oxygen delivered. The bile ducts depend almost entirely on arterial blood, which is why arterial injury causes ischaemic biliary strictures.

The surface anatomy described in older textbooks (right, left, caudate and quadrate lobes separated by the falciform ligament) does not match the internal vascular anatomy and is of limited surgical value. Surgery is planned on **functional anatomy**, defined by the distribution of the portal pedicles and the position of the hepatic veins.`,
      subsections: [
        {
          title: 'Peritoneal attachments and relations',
          content: `The liver is held in place by the falciform ligament anteriorly, the coronary and left and right triangular ligaments superiorly, and the lesser omentum, whose free edge (the hepatoduodenal ligament) contains the portal triad. The **bare area** on the posterior surface of the right liver lies directly on the diaphragm and the inferior vena cava (IVC) without peritoneum. The right adrenal gland and the retrohepatic IVC are intimately related to the posterior right liver, and the short hepatic veins from the caudate lobe drain directly into the IVC.

Mobilisation of the right liver means dividing the right triangular and coronary ligaments and lifting the liver off the bare area, the adrenal and the IVC, ligating the short hepatic veins from below upwards. The hepatocaval ligament, a fibrous and sometimes parenchymal band behind the right hepatic vein, must be divided to expose the right hepatic vein. Mobilisation of the left liver divides the left triangular ligament, taking care of the left phrenic vein and the left hepatic vein.

The **foramen of Winslow** (epiploic foramen) lies behind the hepatoduodenal ligament, and passing a finger or a tape through it allows the whole portal triad to be encircled for the Pringle manoeuvre.`,
        },
        {
          title: 'Couinaud segments',
          content: `The three main hepatic veins run in the scissurae (portal fissures) between sectors, and the portal pedicles run within the sectors. Couinaud described eight segments, each supplied by its own portal pedicle (portal vein, hepatic artery and bile duct within a Glissonean sheath) and drained by hepatic veins at its borders. Because each segment is functionally independent, a segment or combination of segments can be removed without compromising the rest.

| Segment | Location | Section (Brisbane 2000) |
|---|---|---|
| I | Caudate lobe, behind the hilum, in front of the IVC | Separate; drains directly to the IVC |
| II | Left lateral, posterior superior | Left lateral section |
| III | Left lateral, anterior inferior | Left lateral section |
| IV (IVa, IVb) | Left medial, between umbilical fissure and middle hepatic vein | Left medial section |
| V | Right anterior inferior | Right anterior section |
| VI | Right posterior inferior | Right posterior section |
| VII | Right posterior superior | Right posterior section |
| VIII | Right anterior superior | Right anterior section |

The segments are numbered clockwise when the liver is viewed from the front. The **principal plane** (Cantlie's line), running from the gallbladder fossa to the left side of the IVC, contains the middle hepatic vein and divides the right hemiliver (V–VIII) from the left hemiliver (II–IV). The **right portal scissura** contains the right hepatic vein and separates the right anterior from the right posterior section. The **umbilical fissure**, marked by the falciform ligament and ligamentum teres, separates segment IV from segments II and III. The left hepatic vein runs between segments II and III.

The caudate lobe (segment I) is special. It receives portal branches from both the right and left portal veins and drains through short veins directly into the IVC. In Budd-Chiari syndrome it is spared and hypertrophies, and it is often involved in hilar cholangiocarcinoma because its ducts join the hilar confluence.`,
        },
        {
          title: 'Hepatic inflow: portal vein and artery',
          content: `The **portal vein** forms behind the neck of the pancreas by union of the superior mesenteric and splenic veins, runs up the hepatoduodenal ligament posterior to the bile duct and artery, and divides at the hilum into a short, more vertical right branch and a long, horizontal left branch. The left portal vein runs in the transverse hilar fissure, then turns forward into the umbilical fissure (the umbilical portion), giving branches to segments II, III and IV.

The **common hepatic artery** usually arises from the coeliac trunk, gives the gastroduodenal artery, and continues as the proper hepatic artery, which divides into right and left hepatic arteries. The right hepatic artery usually passes behind the common hepatic duct. Arterial variation is common (Michels described many patterns): a **replaced or accessory right hepatic artery from the superior mesenteric artery**, running behind the portal vein on the right side of the hepatoduodenal ligament, and a **replaced or accessory left hepatic artery from the left gastric artery**, running in the lesser omentum, are each found in a substantial minority of people. These must be identified on preoperative CT angiography and protected or deliberately controlled.

The **middle hepatic artery** to segment IV may arise from the right or left artery. Ligation of the wrong vessel produces ischaemia of the remnant, a serious and avoidable error.`,
        },
        {
          title: 'Hepatic venous outflow',
          content: `The **right hepatic vein** drains segments V–VIII (mainly VI and VII) and enters the IVC separately. The **middle and left hepatic veins** usually join to form a common trunk before entering the IVC. The middle hepatic vein drains segments IV, V and VIII; the left hepatic vein drains II and III. An **inferior right hepatic vein**, draining segment VI directly into the IVC, is present in a significant proportion of people and can preserve segment VI drainage when the right hepatic vein must be sacrificed.

Hepatic veins have thin walls, no valves and lie directly on the IVC. Tearing them during mobilisation can cause torrential bleeding and air embolism, and back-bleeding from the hepatic veins is **not** controlled by the Pringle manoeuvre. Lowering central venous pressure reduces this back-bleeding.`,
        },
        {
          title: 'Biliary anatomy and the hilar plate',
          content: `Segmental ducts unite to form the right anterior and right posterior sectoral ducts, which form the short right hepatic duct; the left hepatic duct is longer and runs extrahepatically under segment IV, which makes it accessible for biliary-enteric anastomosis. The two join at the hilar confluence, outside the liver, to form the common hepatic duct.

Biliary variants are frequent; the commonest is drainage of the right posterior sectoral duct into the left hepatic duct. An unrecognised variant is a common cause of bile leak or ductal injury during right or left hepatectomy.

The Glissonean sheaths fuse at the hilum into the **plate system**: the hilar plate above the confluence, the cystic plate under the gallbladder and the umbilical plate. **Lowering the hilar plate**, by dividing the tissue between it and the base of segment IV, exposes the left hepatic duct and the confluence. Glissonean pedicles can be encircled and divided en bloc within the liver substance (the Glissonean or intrahepatic pedicle approach) as an alternative to dissecting each structure at the hilum.`,
        },
      ],
    },
    {
      title: 'Liver Physiology, Regeneration and Functional Reserve',
      content: `The liver synthesises albumin and clotting factors (II, V, VII, IX, X, fibrinogen), produces and excretes bile, metabolises glucose, lipids, drugs and ammonia, and clears bacteria and endotoxin from the portal circulation through its Kupffer cells. Whenever hepatectomy is planned, the question is whether the remnant can do all of these things while it regenerates.

After resection of normal liver, the remnant enlarges rapidly. Hepatocyte proliferation begins within a day, driven by cytokines (interleukin-6, tumour necrosis factor) and growth factors (hepatocyte growth factor, epidermal growth factor), and most volume is recovered within weeks. Regeneration is impaired by **cirrhosis, steatosis, cholestasis, chemotherapy-associated liver injury, advanced age, diabetes and malnutrition**. A cirrhotic remnant may never regenerate adequately, which is why resections that are routine in a normal liver are lethal in a cirrhotic one.`,
      subsections: [
        {
          title: 'Child-Pugh score',
          content: `The Child-Pugh score remains the bedside tool for grading chronic liver disease.

| Parameter | 1 point | 2 points | 3 points |
|---|---|---|---|
| Bilirubin (µmol/L) | Less than 34 | 34–50 | More than 50 |
| Albumin (g/L) | More than 35 | 28–35 | Less than 28 |
| INR | Less than 1.7 | 1.7–2.3 | More than 2.3 |
| Ascites | None | Mild, controlled | Moderate to severe |
| Encephalopathy | None | Grade 1–2 | Grade 3–4 |

A total of 5–6 is class A, 7–9 is class B and 10–15 is class C. In general, resection of HCC is considered in **Child-Pugh A** (and very selectively in early B for minor resections); class C is a contraindication to resection. Child-Pugh alone underestimates risk, because a patient can be class A and still have clinically significant portal hypertension.`,
        },
        {
          title: 'MELD, ALBI and portal hypertension',
          content: `The **MELD score** (Model for End-stage Liver Disease), calculated from bilirubin, INR and creatinine, predicts short-term mortality in cirrhosis and is used to allocate liver transplants. A MELD above about 9–10 has been associated with increased risk of liver failure after resection in cirrhosis. The **ALBI grade**, derived from albumin and bilirubin only, is an objective alternative to Child-Pugh in HCC.

**Clinically significant portal hypertension**, formally a hepatic venous pressure gradient of 10 mmHg or more, predicts decompensation after resection. In practice it is inferred from oesophageal varices on endoscopy, splenomegaly, a platelet count below about 100 × 10⁹/L, collaterals or ascites on imaging, or raised liver stiffness on transient elastography. Its presence makes major resection hazardous and shifts the decision towards transplantation, ablation or minor resection.`,
        },
        {
          title: 'Indocyanine green clearance',
          content: `Indocyanine green (ICG) is a dye cleared almost entirely by hepatocytes and excreted unchanged in bile. The **retention rate at 15 minutes (ICG-R15)** is a dynamic test of hepatocyte function and hepatic blood flow, widely used in Asian centres. A normal value is under about 10%. The Makuuchi criteria, developed in Japan, combine ascites, bilirubin and ICG-R15 to decide the extent of resection allowed in a diseased liver: the higher the retention, the smaller the permitted resection, from hemihepatectomy down to limited resection or enucleation.

Most Nigerian hospitals do not have ICG clearance testing, and decisions rest on clinical scores, platelet count, imaging and endoscopy. This makes conservative judgement even more important.`,
        },
        {
          title: 'Future liver remnant volumetry',
          content: `Contrast CT (or MRI) allows the volume of the planned remnant to be measured slice by slice and expressed as a fraction of the total functional liver volume (total liver minus tumour), or as a ratio to body weight or to standardised liver volume calculated from body surface area.

| Background liver | Minimum safe FLR (commonly quoted) |
|---|---|
| Normal liver | About 20–25% |
| After prolonged chemotherapy, steatosis or cholestasis | About 30% |
| Cirrhosis (well compensated, selected) | About 40% |

An alternative is an FLR to body weight ratio above about 0.5%. These thresholds are guides, not absolute laws; function matters as much as volume, and a technically perfect operation that leaves too little liver kills the patient. When the remnant is too small, the options are to increase it (portal vein embolisation, two-stage hepatectomy, ALPPS, discussed later), to spare parenchyma, or to choose a non-surgical treatment.`,
        },
      ],
    },
    {
      title: 'Approach to a Liver Mass',
      content: `Liver masses present in four ways: as a palpable mass or right upper quadrant pain; as an incidental finding on ultrasound done for another reason; during staging or surveillance of a known cancer; or through surveillance of a patient with cirrhosis or chronic HBV. The goal is a confident diagnosis with the least invasive pathway, because many lesions can be diagnosed by imaging alone and needle biopsy carries real risks.`,
      subsections: [
        {
          title: 'History and examination',
          content: `The history is tailored to the likely causes:

- Age and sex: young women with oral contraceptive use (adenoma, focal nodular hyperplasia); young men with HBV (HCC); children under three (hepatoblastoma).
- Risk factors for chronic liver disease: known HBsAg positivity, blood transfusion, alcohol, family history of liver disease or liver cancer, diabetes and obesity.
- Previous cancer, especially colorectal, breast, stomach, pancreas or melanoma, and change in bowel habit or rectal bleeding.
- Fever, rigors and travel or dysentery (pyogenic or amoebic abscess); contact with dogs and sheep in pastoral areas (hydatid disease).
- Constitutional symptoms: weight loss, anorexia, fever, which point to malignancy or infection.

Examination looks for hepatomegaly, the character of the edge and surface, tenderness, a bruit over the liver (suggesting HCC or a vascular lesion), stigmata of chronic liver disease, ascites, splenomegaly, jaundice, lymphadenopathy (including the left supraclavicular node), and a rectal examination for a primary colorectal tumour.`,
        },
        {
          title: 'Imaging the liver mass',
          content: `**Ultrasound** is the first test: cheap, widely available and good at separating cystic from solid lesions, showing biliary dilatation, assessing the portal vein with Doppler and guiding drainage or biopsy. Contrast-enhanced ultrasound improves characterisation where available.

**Multiphase contrast CT** (arterial, portal venous and delayed phases) or **MRI** characterises solid lesions by their enhancement pattern and also stages the disease and plans surgery. MRI with a hepatocyte-specific agent such as gadoxetic acid is the most accurate test for small lesions and distinguishes focal nodular hyperplasia from adenoma.

| Lesion | Typical enhancement pattern |
|---|---|
| Haemangioma | Peripheral nodular, discontinuous enhancement with progressive centripetal fill-in; very bright on T2 MRI |
| Focal nodular hyperplasia | Intense homogeneous arterial enhancement, central scar that enhances late; iso- or hyperintense in hepatobiliary phase |
| Hepatocellular adenoma | Arterial enhancement, often fat or haemorrhage; usually hypointense in hepatobiliary phase |
| Hepatocellular carcinoma | Arterial phase hyperenhancement with washout in portal venous or delayed phase, often a capsule |
| Colorectal metastasis | Hypovascular, rim enhancement, "target" appearance in portal venous phase |
| Intrahepatic cholangiocarcinoma | Peripheral rim enhancement with progressive central fill-in, capsular retraction, peripheral ductal dilatation |
| Abscess | Fluid centre, enhancing rim, surrounding oedema; gas in some pyogenic abscesses |

Chest CT completes staging for malignancy. PET-CT is used selectively before resection of colorectal metastases to exclude extrahepatic disease.`,
        },
        {
          title: 'Tumour markers and laboratory tests',
          content: `- **Alpha-fetoprotein (AFP)**: raised in many HCCs and in hepatoblastoma, and in germ cell tumours and pregnancy. A very high value (above about 400 ng/mL) in a patient with a liver mass and chronic liver disease strongly supports HCC, but a normal AFP does not exclude it, and modest rises occur in active hepatitis.
- **CEA**: raised in colorectal metastases and useful for follow-up.
- **CA 19-9**: raised in cholangiocarcinoma and pancreatic cancer, but also in cholestasis of any cause.
- Liver function tests, full blood count and platelet count, INR, renal function, HBsAg and anti-HCV antibody, and HBV DNA if HBsAg is positive.
- Amoebic serology and hydatid serology where clinically suspected.`,
        },
        {
          title: 'When to biopsy, and when not to',
          content: `Biopsy is **not** routinely needed for a lesion that will be resected anyway, for HCC that meets non-invasive imaging criteria in a cirrhotic liver, or for a typical haemangioma or focal nodular hyperplasia. Needle biopsy of a potentially resectable HCC or metastasis risks bleeding and **needle-tract seeding**, and a negative biopsy does not exclude malignancy.

Biopsy is appropriate when imaging is inconclusive and the result will change management, when systemic therapy is planned for unresectable disease, when HCC is suspected in a non-cirrhotic liver, or when an unknown primary is suspected. **Never aspirate a suspected hydatid cyst** outside a planned PAIR procedure with scolicidal precautions, because of anaphylaxis and spillage.`,
        },
      ],
    },
    {
      title: 'Benign Liver Tumours',
      content: `Benign lesions are common, usually asymptomatic and mostly need no treatment. The surgeon's job is to make a confident diagnosis, identify the few that carry a risk of bleeding or malignancy, and avoid unnecessary operations.

| Feature | Haemangioma | Focal nodular hyperplasia | Hepatocellular adenoma |
|---|---|---|---|
| Nature | Vascular malformation | Hyperplastic response to an arterial malformation | True benign neoplasm of hepatocytes |
| Typical patient | Any adult, more in women | Young and middle-aged women | Young women on oral contraceptives; men on anabolic steroids; glycogen storage disease |
| Bleeding risk | Very low | Negligible | Real, especially above 5 cm |
| Malignant potential | None | None | Present, especially beta-catenin activated subtype and in men |
| Usual management | Reassurance | Reassurance | Stop oestrogen; resect if at least 5 cm, in men, or if beta-catenin activated |`,
      subsections: [
        {
          title: 'Haemangioma',
          content: `Cavernous haemangioma is the commonest benign liver tumour. Most are small, single and found by chance. Lesions above about 10 cm are often called giant haemangiomas and may cause pain, early satiety or, rarely, consumptive coagulopathy with thrombocytopenia (often loosely called Kasabach-Merritt syndrome, although strictly the **Kasabach-Merritt phenomenon** describes a different vascular tumour of infancy, kaposiform haemangioendothelioma). Spontaneous rupture is very rare.

Diagnosis is by imaging (characteristic peripheral nodular enhancement with centripetal fill-in). **Biopsy should be avoided** because of bleeding risk and because it is rarely needed. Asymptomatic haemangiomas need no follow-up regardless of size, and pregnancy and oral contraceptive use are not contraindications. Surgery is reserved for clearly attributable symptoms, complications or diagnostic doubt. **Enucleation** along the compressed liver plane around the lesion is usually possible and preserves parenchyma; anatomical resection is used for centrally placed or ill-defined lesions. Arterial embolisation is a temporising measure only.`,
        },
        {
          title: 'Focal nodular hyperplasia',
          content: `Focal nodular hyperplasia (FNH) is the second commonest benign solid lesion. It consists of normal hepatocytes arranged around a central stellate scar containing a dystrophic artery. It has **no malignant potential**, rarely bleeds, and is not caused by oral contraceptives, which therefore need not be stopped.

Diagnosis rests on typical imaging, especially gadoxetic acid MRI, where FNH retains contrast in the hepatobiliary phase while most adenomas do not. When imaging is typical, no treatment or follow-up is needed. Resection is reserved for the rare symptomatic large lesion or when an adenoma or malignancy cannot be excluded.`,
        },
        {
          title: 'Hepatocellular adenoma',
          content: `Hepatocellular adenoma is a benign neoplasm strongly associated with oestrogen exposure, anabolic androgenic steroids, obesity and glycogen storage disease. Molecular subtypes guide management:

| Subtype | Key features |
|---|---|
| HNF1A-inactivated | Steatotic on MRI; low malignant risk |
| Inflammatory | Associated with obesity and alcohol; bleeding risk; commonest subtype |
| Beta-catenin activated | Highest risk of malignant transformation to HCC; more common in men |
| Sonic hedgehog activated | Associated with haemorrhage |
| Unclassified | No specific marker |

The EASL guideline approach is: stop oral contraceptives and encourage weight loss in women, then reassess with imaging after about six months; **resect lesions that remain 5 cm or more**, any adenoma in a man, and any beta-catenin activated adenoma regardless of size. Smaller lesions in women are followed with imaging.

An adenoma presenting with **haemorrhage** is first resuscitated and, if bleeding continues, treated by selective arterial embolisation; resection is then considered electively once the haematoma has resolved, which is safer than emergency hepatectomy in a shocked patient. In pregnancy, small adenomas are followed by ultrasound; larger ones are ideally treated before conception.`,
        },
      ],
    },
    {
      title: 'Cystic and Infective Mass Lesions',
      content: `Cystic lesions of the liver range from trivial simple cysts to premalignant neoplasms and parasitic cysts. Infective lesions are covered in more depth elsewhere in the library, but they must always enter the differential diagnosis of a liver mass in West Africa because the management is completely different from that of a tumour.

| Lesion | Key features | Management |
|---|---|---|
| Simple cyst | Thin wall, no septa, anechoic | None unless symptomatic; laparoscopic deroofing |
| Polycystic liver disease | Many cysts, often with polycystic kidneys | Deroofing, fenestration or resection for symptoms; transplant in extreme cases |
| Mucinous cystic neoplasm | Septated cyst, mural nodules, ovarian-type stroma, women | Complete resection (premalignant) |
| Hydatid cyst | Daughter cysts, "water lily" sign, calcified wall; pastoral exposure | Albendazole plus PAIR or surgery depending on stage |
| Amoebic abscess | Single, right lobe, young men, tender liver | Metronidazole; aspiration selectively |
| Pyogenic abscess | Fever, often multiple, biliary or portal source | Antibiotics plus percutaneous drainage; treat the source |`,
      subsections: [
        {
          title: 'Simple cysts and polycystic disease',
          content: `Simple cysts are common and almost always asymptomatic. Large ones can cause pain or early satiety. **Aspiration alone is followed by recurrence** in most patients and should not be used as definitive treatment; laparoscopic deroofing (wide excision of the exposed cyst wall) is the treatment of choice for symptomatic cysts. Any septation, wall nodularity or thickening raises the possibility of mucinous cystic neoplasm, which requires complete excision rather than deroofing, because incomplete removal leads to recurrence and possible malignancy.`,
        },
        {
          title: 'Hydatid disease',
          content: `Echinococcus granulosus is transmitted from dogs to humans, with sheep and cattle as intermediate hosts. It is seen in pastoral communities, including in northern Nigeria. The WHO Informal Working Group on Echinococcosis classification (CE1–CE5) stages cysts on ultrasound from active to inactive, and guides treatment: albendazole alone for small early cysts, **PAIR** (puncture, aspiration, injection of scolicide, re-aspiration) under albendazole cover for suitable CE1 and CE3a cysts, surgery for large, complicated, multivesicular or biliary-communicating cysts, and "watch and wait" for inactive calcified cysts.

Albendazole is given at 10–15 mg/kg/day orally in two divided doses (commonly 400 mg twice daily in adults), starting before intervention and continuing afterwards. At operation, the field is packed with scolicide-soaked swabs, the cyst is evacuated, the cavity inspected for bile leaks, and the residual cavity managed by partial pericystectomy, omentoplasty or capitonnage. Spillage risks anaphylaxis and secondary hydatidosis.`,
        },
        {
          title: 'Liver abscess in the differential',
          content: `A young man with fever, a tender enlarged liver and a single right-lobe cavity is more likely to have an amoebic abscess than a tumour. Metronidazole 750 mg orally three times daily for 7–10 days, followed by a luminal agent (such as diloxanide furoate or paromomycin) to clear intestinal cysts, cures most. Aspiration is reserved for diagnostic doubt, failure to respond, large abscesses at risk of rupture, and left lobe abscesses that may rupture into the pericardium.

Pyogenic abscesses, often from biliary disease, portal pyaemia from appendicitis or diverticulitis, or a necrotic tumour, need blood cultures, broad-spectrum antibiotics and percutaneous drainage, plus investigation of the source. An abscess that does not resolve, or that appears in an older patient with weight loss, must raise suspicion of an underlying necrotic tumour, including colorectal cancer and HCC.`,
        },
      ],
    },
    {
      title: 'Hepatocellular Carcinoma: Pathogenesis and Diagnosis',
      content: `HCC is the commonest primary malignancy of the liver. Most cases arise in cirrhosis, but **HBV is directly oncogenic**: viral DNA integrates into the host genome, and HCC frequently develops in HBV carriers whose livers are not cirrhotic. This is one reason why African patients with HCC are younger and why their tumours are often large at diagnosis.`,
      subsections: [
        {
          title: 'Risk factors',
          content: `- Chronic HBV infection, the dominant cause in Africa and East Asia; risk rises with high viral load and HBeAg positivity.
- Chronic hepatitis C, especially once cirrhosis develops.
- Aflatoxin B1, which causes a characteristic mutation in the TP53 gene and acts synergistically with HBV.
- Alcohol-related cirrhosis.
- Metabolic dysfunction-associated steatotic liver disease, linked with obesity and type 2 diabetes, increasingly important worldwide.
- Haemochromatosis, alpha-1 antitrypsin deficiency and other causes of cirrhosis.
- Male sex, older age, and co-infection with HIV or hepatitis D.`,
        },
        {
          title: 'Pathology and spread',
          content: `HCC may be a single mass, a dominant mass with satellite nodules, multifocal, or diffusely infiltrating. It is hypervascular, supplied mainly by the hepatic artery, which is the basis of both its imaging appearance (arterial hyperenhancement) and of transarterial therapy. It characteristically invades the portal vein and sometimes the hepatic veins and IVC, producing **tumour thrombus**. Spread is intrahepatic through portal venous branches, then to the lungs, bones, adrenals and lymph nodes. Spontaneous rupture with haemoperitoneum occurs and is a recognised presentation in African series.

**Fibrolamellar carcinoma** is a distinct variant affecting adolescents and young adults without cirrhosis or viral hepatitis. AFP is usually normal, and imaging may show a central calcified scar. It is treated by resection, often with lymphadenectomy, and has a better prognosis than conventional HCC when resectable.`,
        },
        {
          title: 'Clinical features',
          content: `Small tumours found on surveillance are asymptomatic. Symptomatic HCC presents with right upper quadrant pain, a mass, weight loss, anorexia and fever, or with decompensation of previously stable cirrhosis (new ascites, jaundice, variceal bleeding or encephalopathy). A hard, irregular liver with a bruit, in a patient known to be HBsAg positive, is HCC until proved otherwise. Paraneoplastic features include hypoglycaemia, erythrocytosis and hypercalcaemia. Sudden severe pain with shock suggests rupture.`,
        },
        {
          title: 'Surveillance and diagnostic criteria',
          content: `International guidelines (AASLD, EASL) recommend **ultrasound every six months**, with or without AFP, for patients with cirrhosis and for defined groups of HBV carriers without cirrhosis, including those with a family history of HCC; older AASLD guidance specifically included HBV carriers of African origin from a young age. Surveillance detects smaller tumours that are more often curable.

In a patient with cirrhosis (or chronic HBV, depending on the guideline), a nodule of at least 1 cm that shows **arterial phase hyperenhancement and washout** on multiphase CT or MRI can be diagnosed as HCC **without biopsy**. LI-RADS (Liver Imaging Reporting and Data System) categorises such nodules from LR-1 (definitely benign) to LR-5 (definitely HCC), with LR-M for probable non-HCC malignancy and LR-TIV for tumour in vein. Nodules under 1 cm are followed at short intervals. Biopsy is used for atypical lesions and for any mass in a non-cirrhotic liver.`,
        },
      ],
    },
    {
      title: 'Hepatocellular Carcinoma: Staging and Treatment',
      content: `Treatment of HCC depends on three things at once: the **tumour burden**, the **liver function** and the patient's **performance status**. The Barcelona Clinic Liver Cancer (BCLC) system, updated in 2022, links these to a recommended treatment and is endorsed by EASL and widely used. Other systems (for example the Hong Kong system) recommend surgery more widely, and practice differs between East and West.

| BCLC stage | Definition | Recommended treatment |
|---|---|---|
| 0 (very early) | Single tumour up to 2 cm, preserved liver function, performance status 0 | Ablation; resection if no portal hypertension; transplant candidacy considered |
| A (early) | Single tumour, or up to 3 nodules each up to 3 cm, preserved function, PS 0 | Resection, transplantation or ablation |
| B (intermediate) | Multinodular, preserved function, PS 0 | TACE; transplant if within extended criteria; systemic therapy if diffuse |
| C (advanced) | Portal vein invasion or extrahepatic spread, or PS 1–2 | Systemic therapy |
| D (terminal) | End-stage liver function or PS 3–4 | Best supportive care (transplant only if within criteria and otherwise eligible) |`,
      subsections: [
        {
          title: 'Liver resection for HCC',
          content: `Resection is the treatment of choice for a solitary HCC in a **non-cirrhotic liver** of any size if it can be removed with an adequate remnant, and in a cirrhotic liver for a solitary tumour in a patient with **Child-Pugh A function, normal bilirubin and no clinically significant portal hypertension**. Anatomical resection removing the portal territory of the tumour is preferred where function allows, because HCC spreads along portal branches and anatomical resection removes micro-satellites. Where the remnant allows, a wider margin is preferred; a randomised trial from China found lower recurrence when a margin of about 2 cm was aimed for rather than about 1 cm, although a clear (R0) margin is the non-negotiable minimum.

Recurrence is the main problem: most patients develop new tumours in the remnant within five years. **Early recurrence** (within about two years) usually reflects intrahepatic metastasis from the original tumour, and is predicted by microvascular invasion, satellite nodules, large size and high AFP; **late recurrence** usually reflects new (de novo) tumours in the diseased liver. Antiviral therapy for HBV after resection reduces recurrence and improves survival, and every HBsAg-positive patient should be assessed for nucleos(t)ide analogue treatment (entecavir or tenofovir).

No adjuvant drug is standard after resection or ablation. Adjuvant sorafenib did not improve recurrence-free survival in the STORM randomised trial (2015). Adjuvant atezolizumab plus bevacizumab (IMbrave050) improved recurrence-free survival at its first analysis, but the benefit was not sustained on longer follow-up, so it is not routine; check current guidance before quoting either in an examination.`,
        },
        {
          title: 'Follow-up after curative treatment of HCC',
          content: `Because recurrence is common and often treatable, follow-up is an active part of treatment, not an afterthought.

- Multiphase CT or MRI with AFP every 3–6 months for the first two years, then every 6 months; the exact interval varies between guidelines.
- Continue antiviral therapy for HBV indefinitely and treat HCV with direct-acting antivirals.
- Manage the underlying liver disease: abstinence from alcohol, weight and diabetes control, and screening for varices.
- Treat recurrence by the same principles as the first tumour: repeat resection or ablation for limited intrahepatic recurrence, TACE for multinodular recurrence, transplantation ("salvage transplantation") where available, and systemic therapy for advanced recurrence.

In Nigerian practice, where CT may be expensive, ultrasound with AFP every 3 months is a reasonable pragmatic alternative when cross-sectional imaging is not affordable, with CT reserved for suspicious findings.`,
        },
        {
          title: 'Liver transplantation',
          content: `Transplantation treats both the tumour and the underlying cirrhosis. The **Milan criteria** (single tumour up to 5 cm, or up to three tumours each up to 3 cm, with no macrovascular invasion or extrahepatic spread), established by Mazzaferro and colleagues in 1996, defined the group with excellent post-transplant survival, comparable to transplantation for non-malignant disease. Expanded criteria (such as UCSF, and AFP-based models) are used in many programmes, and downstaging with locoregional therapy can bring some patients within criteria.

Liver transplantation is not routinely available in Nigeria, and patients who travel abroad face great cost. The Nigerian surgeon must therefore be realistic about which patients might benefit from referral and must not delay effective local treatment while hoping for transplant.`,
        },
        {
          title: 'Ablation',
          content: `Percutaneous **radiofrequency ablation (RFA)** or **microwave ablation (MWA)** under ultrasound or CT guidance destroys tumours by heat. For tumours up to 2–3 cm, ablation gives results comparable to resection in many series with lower morbidity, and it is first-line for BCLC stage 0 in many guidelines. It is less effective for tumours above 3 cm and near large vessels (the "heat-sink" effect, more marked with RFA than MWA), and dangerous next to the hilum, gallbladder, bowel or diaphragm. Percutaneous ethanol injection is cheaper and still useful where thermal ablation is not available, but has higher local recurrence.`,
        },
        {
          title: 'TACE, radioembolisation and radiotherapy',
          content: `**Transarterial chemoembolisation (TACE)** delivers chemotherapy (commonly doxorubicin with lipiodol, or drug-eluting beads) into the tumour-feeding arteries followed by embolisation, exploiting the arterial supply of HCC. It improves survival compared with supportive care in selected intermediate-stage patients with preserved liver function, as shown in randomised trials including that of Llovet and colleagues (2002). It is contraindicated in decompensated cirrhosis and generally in main portal vein thrombosis. Post-embolisation syndrome (pain, fever, nausea, rising transaminases) is common and self-limiting; liver failure, abscess and cholecystitis are serious complications.

Transarterial radioembolisation with yttrium-90 and stereotactic body radiotherapy are alternatives in specialised centres. TACE is also used to control bleeding from ruptured HCC.`,
        },
        {
          title: 'Systemic therapy',
          content: `For advanced (BCLC C) disease with preserved liver function, systemic therapy prolongs survival. **Sorafenib**, a multikinase inhibitor, was the first drug to do so (SHARP trial, 2008). **Atezolizumab plus bevacizumab** improved overall survival compared with sorafenib (IMbrave150, 2020) and is a preferred first-line option; durvalumab plus tremelimumab is another immunotherapy regimen. Lenvatinib is an alternative first-line tyrosine kinase inhibitor. Before bevacizumab, varices must be assessed and treated because of bleeding risk.

Access to these drugs is limited by cost in Nigeria, and surgeons should involve oncology early. For patients with decompensated cirrhosis or poor performance status (BCLC D), palliative care, analgesia, management of ascites and support for the family are the priorities.`,
        },
        {
          title: 'Ruptured HCC',
          content: `Rupture presents with sudden abdominal pain, distension and shock in a patient with a known or unsuspected liver mass. Management follows trauma principles: resuscitation with blood and correction of coagulopathy, then **transarterial embolisation** where available, which controls bleeding in most cases. Where interventional radiology is unavailable, laparotomy with perihepatic packing, suture or hepatic artery ligation is used; emergency hepatectomy carries high mortality, especially in cirrhosis. A staged resection may later be possible in selected patients with preserved function, but peritoneal seeding and the background liver limit long-term survival.`,
        },
      ],
    },
    {
      title: 'Colorectal Liver Metastases and Other Secondaries',
      content: `About half of patients with colorectal cancer develop liver metastases at some stage, and a substantial minority have them at diagnosis (synchronous). Colorectal liver metastases (CRLM) are unusual among metastases in that **resection offers long-term survival and cure** to a significant proportion of patients, with five-year survival around 40–50% in large series after complete resection, compared with very few long-term survivors without it. All patients with CRLM should therefore be discussed by a multidisciplinary team that includes a liver surgeon.`,
      subsections: [
        {
          title: 'Modern definition of resectability',
          content: `Old exclusion rules (more than three metastases, bilobar disease, margins under 1 cm) have been abandoned. Disease is now considered resectable if:

1. All liver disease can be removed with a negative margin (R0), or treated by resection plus ablation.
2. At least two contiguous segments with adequate inflow, outflow and biliary drainage can be preserved.
3. The future liver remnant is adequate for the condition of the liver, usually at least 20–30%.
4. Any extrahepatic disease (for example limited lung metastases) is also treatable.
5. The patient is fit for the operation.

The **Fong clinical risk score** (1999) gives one point each for node-positive primary, disease-free interval under 12 months, more than one metastasis, preoperative CEA above 200 ng/mL and largest metastasis above 5 cm; higher scores predict earlier recurrence but do not by themselves exclude surgery. RAS and BRAF mutation status also carries prognostic weight.`,
        },
        {
          title: 'Chemotherapy and liver injury',
          content: `Perioperative FOLFOX chemotherapy improved progression-free survival in resectable CRLM in the EORTC 40983 trial (Nordlinger, 2008), although overall survival was not clearly improved, and practice varies. For initially unresectable disease, **conversion chemotherapy** (FOLFOX or FOLFIRI, with anti-EGFR antibodies for RAS wild-type tumours or bevacizumab) makes a proportion resectable, and those patients should be re-presented for surgery promptly.

Prolonged chemotherapy damages the liver: **oxaliplatin causes sinusoidal obstruction syndrome** (the "blue liver"), and **irinotecan causes steatohepatitis**, particularly in obese patients; both increase complications after major resection. Surgery should usually follow within a few cycles of the best response, and complete radiological response must not lead to abandoning the operation, because "disappearing" metastases frequently contain viable tumour. Marking lesions (fiducials) before chemotherapy helps.`,
        },
        {
          title: 'Synchronous disease and strategies',
          content: `With synchronous liver metastases there are three strategies, chosen by the multidisciplinary team according to symptoms from the primary and the extent of liver disease:

- **Classic (bowel-first)**: resect the primary, then chemotherapy, then the liver.
- **Simultaneous**: resect primary and liver in one operation, suitable when both are of limited extent.
- **Liver-first (reverse)**: chemotherapy, then liver resection, then the primary; useful for advanced liver disease with an asymptomatic primary, especially rectal cancer having chemoradiotherapy.

**Parenchymal-sparing resection**, removing metastases with a clear margin rather than whole hemilivers, preserves remnant volume and allows repeat resection for recurrence, which is common and often treatable.`,
        },
        {
          title: 'Increasing the remnant',
          content: `When the remnant is too small:

- **Portal vein embolisation (PVE)**: percutaneous embolisation of the portal branches to the liver to be removed, inducing hypertrophy of the remnant, typically over 3–6 weeks. Failure to hypertrophy identifies patients at high risk of liver failure.
- **Two-stage hepatectomy**: clear the remnant of tumour first (often by minor resections), then perform PVE or portal ligation, then remove the diseased hemiliver after hypertrophy.
- **ALPPS** (associating liver partition and portal vein ligation for staged hepatectomy), described in 2012: portal ligation and parenchymal partition at a first operation, then completion within one to two weeks after very rapid hypertrophy. It achieves rapid growth but early series reported higher morbidity and mortality, and patient selection is critical.
- Combined portal and hepatic vein embolisation (liver venous deprivation) is a newer technique in specialised centres.`,
        },
        {
          title: 'Non-colorectal metastases',
          content: `**Neuroendocrine tumour** metastases are often resected or debulked, because symptom control and long survival are possible even with incomplete clearance. Resection of metastases from other primaries (breast, sarcoma, melanoma, gastric, pancreatic) is considered only in highly selected patients with limited disease, a long disease-free interval and good response to systemic therapy, because most such patients have widespread micrometastatic disease. Liver metastases from pancreatic adenocarcinoma are not resected outside trials.`,
        },
      ],
    },
    {
      title: 'Other Primary Liver Malignancies',
      content: `Although HCC dominates, the surgeon will meet other primary malignant tumours.

| Tumour | Key features | Surgical management |
|---|---|---|
| Intrahepatic cholangiocarcinoma | Mass-forming, raised CA 19-9, capsular retraction, nodal spread | Resection with negative margin and regional lymphadenectomy |
| Perihilar cholangiocarcinoma | Painless obstructive jaundice, hilar stricture | Hepatectomy with caudate and bile duct resection in selected cases (covered in the biliary article) |
| Hepatoblastoma | Children usually under 3 years, very high AFP | Neoadjuvant cisplatin-based chemotherapy, then resection or transplantation |
| Angiosarcoma | Vinyl chloride or arsenic exposure; aggressive | Rarely resectable; poor prognosis |
| Gallbladder cancer invading liver | Segment IVb and V involvement | Extended cholecystectomy with liver resection in selected cases |`,
      subsections: [
        {
          title: 'Intrahepatic cholangiocarcinoma',
          content: `Intrahepatic cholangiocarcinoma arises from small intrahepatic ducts and often presents as a large mass with vague pain rather than jaundice. Risk factors include primary sclerosing cholangitis, hepatolithiasis, liver fluke infestation in Asia, and chronic viral hepatitis. Biopsy may be required to separate it from HCC and from metastatic adenocarcinoma (when colonoscopy, mammography and gastroscopy may also be needed to exclude a primary elsewhere).

Resection with a negative margin and **regional lymphadenectomy** (hepatoduodenal ligament nodes) is the only potentially curative treatment; node involvement and multifocal disease carry a poor prognosis. Adjuvant capecitabine is commonly given after resection of biliary cancers, and gemcitabine with cisplatin, now often with an immune checkpoint inhibitor, is used for advanced disease.`,
        },
        {
          title: 'Hepatoblastoma in children',
          content: `Hepatoblastoma is the commonest primary liver malignancy of childhood, usually presenting under three years of age with an abdominal mass and markedly raised AFP. It is associated with prematurity, very low birth weight, Beckwith-Wiedemann syndrome and familial adenomatous polyposis. The **PRETEXT** system stages the tumour on imaging before treatment by the number of contiguous liver sections that are free of tumour (PRETEXT I: three free sections; IV: none), with annotation factors for venous, portal, extrahepatic and metastatic involvement. Management, coordinated through international paediatric oncology protocols such as those of SIOPEL and its successors, uses neoadjuvant cisplatin-based chemotherapy followed by complete resection, with transplantation for unresectable tumours confined to the liver. Survival is good when complete resection is achieved. Cisplatin ototoxicity requires audiological monitoring.`,
        },
      ],
    },
    {
      title: 'Principles and Technique of Liver Resection',
      content: `A safe hepatectomy depends on three things: removing the tumour with a clear margin, leaving a remnant with adequate volume, inflow, outflow and biliary drainage, and minimising blood loss. The Brisbane 2000 terminology of the International Hepato-Pancreato-Biliary Association standardises the names of the operations.

| Brisbane 2000 term | Segments removed | Older or alternative term |
|---|---|---|
| Right hemihepatectomy | V, VI, VII, VIII (± I) | Right hepatectomy, right lobectomy |
| Left hemihepatectomy | II, III, IV (± I) | Left hepatectomy |
| Right trisectionectomy | IV, V, VI, VII, VIII (± I) | Extended right hepatectomy, right trisegmentectomy |
| Left trisectionectomy | II, III, IV, V, VIII (± I) | Extended left hepatectomy |
| Left lateral sectionectomy | II, III | Left lateral segmentectomy, left lobectomy |
| Right posterior sectionectomy | VI, VII | Right posterior sectorectomy |
| Right anterior sectionectomy | V, VIII | Right anterior sectorectomy |
| Segmentectomy | Any single segment | Named by number (for example segmentectomy VII) |`,
      subsections: [
        {
          title: 'Preoperative preparation',
          content: `1. Confirm the diagnosis and stage, and review all imaging at a multidisciplinary meeting.
2. Assess fitness: cardiorespiratory reserve, nutrition, diabetes, renal function.
3. Assess liver function and portal hypertension (Child-Pugh, MELD, platelet count, endoscopy for varices in cirrhosis).
4. Perform CT volumetry and plan the remnant; arrange PVE if the remnant is insufficient.
5. Define the vascular and biliary anatomy on CT angiography and, if needed, MRCP.
6. Drain the obstructed biliary tree of the remnant when there is jaundice before major resection (mainly for hilar tumours).
7. Treat HBV with antivirals; correct anaemia; crossmatch blood and arrange plasma and platelets.
8. Counsel the patient and family honestly about risks, including liver failure and death, and obtain informed consent.
9. Use enhanced recovery after surgery pathways adapted to liver surgery, and thromboprophylaxis once haemostasis is secure.`,
        },
        {
          title: 'Anaesthesia and low CVP',
          content: `Blood loss during transection comes largely from back-bleeding of the hepatic veins, and its volume depends on central venous pressure (CVP). **Low CVP anaesthesia**, keeping CVP at about 5 cmH2O or below during transection by fluid restriction, head-up tilt and vasodilators, reduces blood loss and transfusion. Fluid is replaced once the resection is complete. The trade-off is a risk of air embolism through an opened hepatic vein and of renal hypoperfusion, so close cooperation with the anaesthetist, arterial line monitoring and good venous access are mandatory. Tranexamic acid and cell salvage (not in malignant cases in many units) are used according to local protocol.`,
        },
        {
          title: 'Incision, exploration and ultrasound',
          content: `Common incisions are the **J-shaped (Makuuchi)** incision, a midline with a right transverse extension; the **reverse L**; and the **bilateral subcostal (rooftop)** with an upper midline extension (Mercedes) for very large tumours. A fixed costal retractor is essential.

Exploration looks for peritoneal disease, nodal involvement and extrahepatic spread. **Intraoperative ultrasound (IOUS)** is mandatory in modern liver surgery: it finds lesions missed on preoperative imaging, defines the relationship of tumours to hepatic veins and portal pedicles, marks segmental boundaries (with dye injection into a portal branch if needed) and guides the transection plane.`,
        },
        {
          title: 'Vascular control',
          content: `- **Pringle manoeuvre**: clamping the hepatoduodenal ligament occludes the portal vein and hepatic artery, reducing inflow bleeding. It is usually applied intermittently, in cycles of 15–20 minutes of clamping and about 5 minutes of reperfusion. Normal liver tolerates long cumulative clamping in this way; cirrhotic and chemotherapy-injured livers tolerate less. It does **not** control back-bleeding from the hepatic veins or bleeding from an accessory or replaced left hepatic artery in the lesser omentum, which must be clamped separately.
- **Selective inflow control**: hilar dissection and division of the right or left portal vein and hepatic artery before transection demarcates the ischaemic hemiliver; the Glissonean pedicle approach achieves the same within the liver.
- **Outflow control**: extrahepatic control of the right hepatic vein, or of the common trunk of the middle and left veins, before transection, using a vascular stapler or clamps; the **hanging manoeuvre** passes a tape along the anterior surface of the IVC to guide transection.
- **Total vascular exclusion**: clamping the inflow and the IVC above and below the liver, reserved for tumours involving the hepatic vein confluence or IVC; it causes haemodynamic instability and needs a test clamp.`,
        },
        {
          title: 'Parenchymal transection',
          content: `Transection divides the liver along the planned plane, ligating, clipping or sealing vessels and ducts as they are exposed. Techniques include:

| Technique | Notes |
|---|---|
| Clamp-crush (Kellyclasia) and finger fracture | Crushes parenchyma between clamp jaws to expose vessels; cheap and as effective as newer devices in randomised trials |
| Ultrasonic aspirator (CUSA) | Fragments and aspirates hepatocytes, leaving vessels and ducts to be ligated; precise near major veins |
| Energy devices (bipolar sealers, ultrasonic shears) | Seal small vessels; useful in laparoscopic surgery |
| Staplers | Divide major pedicles, hepatic veins and sometimes parenchyma |
| Water-jet dissection | Precise, less widely available |

After transection, the raw surface is inspected for bleeding and bile leaks, with a white test (fat emulsion injected into the cystic duct) or careful inspection for bile staining. Haemostatic agents are an adjunct, never a substitute for ligation. Routine drainage after uncomplicated resection is not necessary in many units, but drains are commonly used after major resection, biliary reconstruction or in cirrhosis.`,
        },
        {
          title: 'Minimally invasive liver surgery',
          content: `Laparoscopic, and increasingly robotic, liver resection is established for minor resections of anterolateral segments (II, III, IVb, V, VI), particularly left lateral sectionectomy, and is performed for major resections in expert centres. International consensus meetings (Louisville 2008, Morioka 2014, Southampton 2017) have guided its adoption. Benefits include less pain, shorter stay and fewer complications; the OSLO-COMET randomised trial (2018) showed fewer complications after laparoscopic than open parenchyma-sparing resection of colorectal metastases with similar oncological outcomes. Conversion to open surgery for bleeding must be a planned, rehearsed manoeuvre.`,
        },
      ],
    },
    {
      title: 'Postoperative Care and Complications',
      content: `Patients are monitored in high dependency or intensive care after major hepatectomy. Daily checks include vital signs, urine output, lactate in the early hours, haemoglobin, bilirubin, INR, glucose, electrolytes (especially phosphate, which falls during regeneration) and renal function, plus drain output and its character. Early mobilisation, early oral intake and multimodal analgesia (avoiding high-dose paracetamol after major resection or in cirrhosis, and avoiding non-steroidal anti-inflammatory drugs in cirrhosis) follow enhanced recovery principles.

| Complication | Key features | Management principles |
|---|---|---|
| Haemorrhage | Shock, falling haemoglobin, blood in drain | Correct coagulopathy; return to theatre or angioembolisation |
| Post-hepatectomy liver failure | Rising INR and bilirubin on or after the fifth postoperative day, ascites, encephalopathy | Supportive care; exclude correctable causes |
| Bile leak | Bile in drain, biloma, sepsis | Drainage; ERCP and stent for persistent leaks |
| Ascites | Especially in cirrhosis | Salt restriction, diuretics, albumin, avoid drain-induced losses |
| Pleural effusion and chest infection | Right-sided after right liver mobilisation | Physiotherapy, drainage if large |
| Subphrenic collection or abscess | Fever, ileus | Percutaneous drainage and antibiotics |
| Venous thromboembolism | Leg swelling, hypoxia | Prophylaxis once haemostasis assured; treat if established |`,
      subsections: [
        {
          title: 'Post-hepatectomy liver failure',
          content: `Post-hepatectomy liver failure (PHLF) is the leading cause of death after major resection. The International Study Group of Liver Surgery (ISGLS, 2011) defines it as **an increased INR and hyperbilirubinaemia on or after postoperative day 5**, compared with preoperative values, and grades it:

| ISGLS grade | Definition |
|---|---|
| A | Abnormal values but no change in clinical management |
| B | Deviation from routine management without invasive treatment (for example plasma, albumin, diuretics) |
| C | Invasive treatment needed (for example ventilation, dialysis, vasopressors) |

The earlier **50-50 criteria** (prothrombin index below 50% and bilirubin above 50 µmol/L on the fifth postoperative day) identify patients with very high mortality.

Management is supportive: correct hypovolaemia, hypoglycaemia and hypophosphataemia; treat sepsis aggressively (it is a frequent trigger and consequence); give lactulose for encephalopathy; use plasma for bleeding rather than to correct numbers; and exclude correctable causes such as **outflow obstruction** (kinking or thrombosis of the hepatic vein), portal vein thrombosis, hepatic artery thrombosis and bile duct obstruction with Doppler ultrasound. Prevention, by respecting remnant volume and function, is far more effective than treatment.`,
        },
        {
          title: 'Bile leak and haemorrhage',
          content: `ISGLS defines a **bile leak** as bilirubin in the drain fluid at least three times the serum level on or after the third postoperative day, or the need for intervention for a biloma or biliary peritonitis. Most leaks from the cut surface close with drainage alone. Persistent leaks respond to ERCP, sphincterotomy and stenting, which lower biliary pressure; leaks from a major duct or a disconnected segment may need reoperation.

**Postoperative haemorrhage** within the first day usually means a technical bleeding point, a slipped ligature on a hepatic vein, or coagulopathy. Correct clotting, but do not delay re-exploration in an unstable patient. Late bleeding suggests a pseudoaneurysm, best treated by angioembolisation.`,
        },
      ],
    },
    {
      title: 'Liver Trauma',
      content: `The liver is the most commonly injured solid organ in penetrating abdominal trauma and is frequently injured in blunt trauma because of its size, fixed position and friable parenchyma. Management has changed from routine laparotomy to **selective non-operative management** for stable patients, with damage control surgery for those who are unstable. Detailed trauma resuscitation is covered elsewhere; this section focuses on decisions and techniques specific to the liver.

The American Association for the Surgery of Trauma (AAST) organ injury scale, updated in 2018, grades liver injury on imaging, operative or pathological findings:

| AAST grade | Haematoma | Laceration | Vascular injury |
|---|---|---|---|
| I | Subcapsular, less than 10% of surface area | Capsular tear, less than 1 cm deep | — |
| II | Subcapsular 10–50% of surface; intraparenchymal less than 10 cm | 1–3 cm deep and up to 10 cm long | — |
| III | Subcapsular more than 50% or ruptured; intraparenchymal more than 10 cm | More than 3 cm deep | Vascular injury or active bleeding contained within the liver |
| IV | — | Parenchymal disruption of 25–75% of a hepatic lobe | Active bleeding beyond the liver into the peritoneum |
| V | — | Parenchymal disruption of more than 75% of a hepatic lobe | Juxtahepatic venous injury (retrohepatic IVC, central major hepatic veins) |

Grade is advanced by one for multiple injuries up to grade III. The older scale included a grade VI (hepatic avulsion), which was removed in the 2018 revision. The World Society of Emergency Surgery (2020) also classifies liver trauma by physiology, emphasising that the haemodynamic state, not the anatomical grade, determines management.`,
      subsections: [
        {
          title: 'Non-operative management',
          content: `**Haemodynamically stable** patients (or those who respond to resuscitation) with blunt liver injury of any grade, without peritonitis or another indication for laparotomy, are managed non-operatively, and most succeed. Requirements are a contrast CT to grade the injury and look for other injuries, a setting where the patient can be monitored closely with serial examination and haemoglobin, and immediate access to theatre if the patient deteriorates.

**Angioembolisation** is used for contrast extravasation (a "blush") or pseudoaneurysm on CT. Selected stable patients with penetrating injury confined to the right upper quadrant can also be managed non-operatively in experienced centres with CT.

Failure is signalled by haemodynamic instability, ongoing transfusion requirement or peritonitis, and mandates laparotomy. Complications of non-operative management include delayed bleeding, **biloma** (drained percutaneously, with ERCP stenting for persistent leaks), bile peritonitis (laparoscopic washout and drainage), abscess, and **haemobilia** from an arteriobiliary fistula, presenting with Quincke's triad of right upper quadrant pain, jaundice and gastrointestinal bleeding, best treated by angioembolisation.

Where CT is not available around the clock, which is common in Nigerian hospitals, non-operative management must be applied more cautiously, relying on repeated ultrasound (FAST and formal), close clinical review by the same senior clinician, and a low threshold for laparotomy.`,
        },
        {
          title: 'Operative management and damage control',
          content: `The unstable patient goes to theatre for laparotomy through a long midline incision. The sequence is:

1. Evacuate blood and clot, and pack all four quadrants.
2. Compress the liver manually between the hands, restoring its shape, while the anaesthetist catches up with resuscitation.
3. Apply the **Pringle manoeuvre**: if bleeding stops, it is from the hepatic artery or portal vein; if it continues despite clamping, suspect a hepatic vein or retrohepatic IVC injury.
4. Use **perihepatic packing**, placing packs above, below and behind the liver to compress it against the diaphragm and ribs, never stuffing packs into the laceration itself.
5. For bleeding that packing does not control, open the laceration by finger fracture (**hepatotomy**) and ligate or clip bleeding vessels and ducts directly; use resectional debridement of clearly devitalised liver rather than formal anatomical resection.
6. Consider selective hepatic artery ligation for arterial bleeding uncontrolled by other means, accepting the risk of ischaemia (cholecystectomy is needed if the right hepatic artery is tied).
7. Drain widely, perform a temporary abdominal closure, and transfer to intensive care for correction of the "lethal triad" of hypothermia, acidosis and coagulopathy.
8. Return to theatre for pack removal when the patient is physiologically restored, usually after about 24–48 hours.

Deep "blind" mattress sutures through the liver (hepatorrhaphy) may control surface bleeding but risk intrahepatic haematoma, necrosis and abscess, and are best limited to shallow lacerations. Retrohepatic IVC and juxtahepatic venous injuries carry very high mortality; if packing controls the bleeding, the packs should be left in place. Atriocaval shunting and total vascular exclusion are rarely successful outside experienced centres. Postoperative angioembolisation complements packing where available.`,
        },
      ],
    },
    {
      title: 'Special Groups and Resource-Limited Practice',
      content: `Liver surgery must be adapted to the patient in front of you and to the hospital you work in. Good outcomes in a resource-limited setting come from selecting the right patients for the operations the team can do safely, rather than attempting what can be done only in a specialised centre.`,
      subsections: [
        {
          title: 'Children',
          content: `Children with liver masses need a paediatric surgical and oncology team. The differential includes hepatoblastoma (very high AFP, under three years), infantile haemangioma (often regresses; may cause high-output cardiac failure or hypothyroidism in diffuse forms), mesenchymal hamartoma, undifferentiated embryonal sarcoma in older children, and HCC in older children, often HBV-related in Africa. Blunt liver injury in children is managed non-operatively in the great majority. Blood volume is small, so modest blood loss is significant, and doses and fluid volumes are by weight. Universal HBV vaccination, including the birth dose, is the most important intervention for the next generation.`,
        },
        {
          title: 'Pregnancy',
          content: `Liver masses in pregnancy include adenoma (which may enlarge and bleed under oestrogen and progesterone), haemangioma (usually unaffected), and HCC (rare, often diagnosed late because symptoms are attributed to pregnancy, and AFP is physiologically raised). Ultrasound and MRI without gadolinium are the imaging tests of choice. **Spontaneous hepatic haematoma or rupture in HELLP syndrome or pre-eclampsia** presents with right upper quadrant or epigastric pain, shock and abnormal liver enzymes; management is prompt delivery, resuscitation, and either angioembolisation or laparotomy with perihepatic packing. Elective liver resection, when unavoidable, is best timed in the second trimester.`,
        },
        {
          title: 'The elderly',
          content: `Chronological age alone is not a contraindication to hepatectomy. Older patients have reduced regenerative capacity and more cardiovascular, renal and pulmonary comorbidity, so assessment of frailty and fitness matters more than age. Parenchymal-sparing resection, ablation and minimally invasive approaches are especially attractive in older patients.`,
        },
        {
          title: 'Resource-limited settings',
          content: `In many Nigerian hospitals the constraints are late presentation, limited multiphase CT and MRI, lack of interventional radiology, ICG testing and transplantation, limited blood and plasma, few high dependency beds, and patients paying out of pocket. Practical principles:

- **Prevention and early detection**: HBV vaccination, screening of family members of HBV carriers, antiviral treatment, and ultrasound surveillance of carriers and cirrhotics in liver clinics.
- **Careful selection**: resect HCC mainly in non-cirrhotic livers or well-compensated cirrhosis with no signs of portal hypertension; favour minor and anatomical resections; do not operate on Child-Pugh C disease.
- **Good use of what is available**: high-quality ultrasound with Doppler, a good-quality CT with arterial and portal phases, platelet count and endoscopy to infer portal hypertension, and simple volumetry on CT software.
- **Safe technique**: clamp-crush transection, the Pringle manoeuvre, low CVP anaesthesia, and sutures or ties are effective without expensive devices.
- **Blood planning**: crossmatched blood, plasma and the means to give it before starting a major resection; cell salvage where appropriate.
- **Trauma**: perihepatic packing and early transfer of a packed, stabilised patient to a hepatobiliary or trauma centre are life-saving where expertise is not on site.
- **Honest counselling and palliative care** for the many patients with advanced HCC, including analgesia, paracentesis and support for families who may otherwise spend their savings on futile treatment.
- **Networks and referral**: regional hepatobiliary units and multidisciplinary meetings, including virtual ones, improve decisions.`,
        },
        {
          title: 'Prognosis',
          content: `Outcome depends more on the disease and the liver than on the operation. Resected FNH, haemangioma and adenoma have excellent outcomes. After resection of CRLM, a substantial proportion of patients are alive at five years and many are cured. After resection or transplantation of early HCC, survival is good, but recurrence in the diseased liver is common, so lifelong surveillance and antiviral therapy are needed. Advanced HCC as commonly seen in West Africa has a survival of months without systemic therapy. After liver trauma, mortality is concentrated in patients with juxtahepatic venous injuries and in those who arrive in profound shock.`,
        },
      ],
    },
  ],

  keyPoints: [
    'Liver surgery is planned on Couinaud functional anatomy: eight segments, each with its own portal pedicle, separated by planes containing the three hepatic veins.',
    'Cantlie\'s line, from the gallbladder fossa to the IVC, contains the middle hepatic vein and divides the right hemiliver (V–VIII) from the left (II–IV); the caudate lobe drains directly into the IVC.',
    'Replaced right hepatic artery from the superior mesenteric artery and replaced left hepatic artery from the left gastric artery are common and must be identified on preoperative imaging.',
    'Safety depends on the remnant: aim for at least about 20–25% in a normal liver, 30% after chemotherapy and 40% in cirrhosis, and consider portal vein embolisation if it is too small.',
    'Child-Pugh A with no portal hypertension is the usual requirement for resecting HCC in cirrhosis; Child-Pugh C is a contraindication.',
    'In a cirrhotic or high-risk liver, a nodule of at least 1 cm with arterial hyperenhancement and washout is diagnostic of HCC without biopsy.',
    'BCLC staging integrates tumour burden, liver function and performance status to choose ablation, resection, transplantation, TACE, systemic therapy or supportive care.',
    'Colorectal liver metastases are potentially curable by resection; resectability is defined by what can be left behind, not by the number of lesions.',
    'Haemangioma and FNH rarely need treatment; adenomas of 5 cm or more, adenomas in men and beta-catenin activated adenomas should be resected.',
    'The Pringle manoeuvre controls inflow bleeding but not hepatic vein back-bleeding, which is reduced by low CVP anaesthesia.',
    'Post-hepatectomy liver failure is defined by rising INR and bilirubin on or after the fifth postoperative day and is best prevented by respecting remnant volume and function.',
    'Stable patients with blunt liver injury of any grade are managed non-operatively; unstable patients need damage control laparotomy with perihepatic packing.',
    'In West Africa most HCC is linked to hepatitis B and aflatoxin and presents late; vaccination, antivirals and surveillance of carriers offer the greatest gains.',
  ],

  examTips: [
    'Be able to draw the Couinaud segments, number them clockwise, and place the three hepatic veins and the portal bifurcation on the drawing; examiners ask this in every format.',
    'Use Brisbane 2000 terms correctly: right hemihepatectomy removes V–VIII; right trisectionectomy adds segment IV; left lateral sectionectomy removes II and III.',
    'For any liver mass viva, structure the answer as: what is it, how much liver is involved, how good is the remaining liver, and is the patient fit.',
    'Quote the Child-Pugh components and class boundaries accurately, and remember that Child-Pugh A can still hide clinically significant portal hypertension.',
    'Know the BCLC stages and their treatments, and the Milan criteria for transplantation, with the year and the principal investigator.',
    'In trauma questions, state that haemodynamic status, not CT grade, decides operative versus non-operative management, and describe perihepatic packing step by step.',
    'Mention HBV vaccination, antiviral therapy and surveillance when discussing HCC in Nigeria; examiners reward context-aware answers.',
  ],

  clinicalPearls: [
    'If bleeding continues despite a good Pringle manoeuvre, think of hepatic vein or retrohepatic IVC injury, or an unclamped replaced left hepatic artery in the lesser omentum.',
    'A bruit over a hard, irregular liver in a young HBsAg-positive man is HCC until proved otherwise.',
    'Never stuff packs into a liver laceration: packs work by compressing the liver against the diaphragm and ribs from above, below and behind.',
    'An adenoma that has bled should be embolised and resected later when the patient is stable, not removed in an emergency hepatectomy.',
    'Platelets below about 100 × 10⁹/L and splenomegaly in a cirrhotic patient are a cheap warning of portal hypertension when hepatic venous pressure measurement is not available.',
    'A liver abscess that will not resolve in an older patient with weight loss may be a necrotic tumour; image again and consider colonoscopy.',
    'Rising bilirubin after hepatectomy with a normal-looking remnant on ultrasound should prompt Doppler of the hepatic veins: kinking of the remnant\'s outflow is treatable.',
    'Every HBsAg-positive patient undergoing liver surgery or chemotherapy needs assessment for antiviral treatment, both to reduce HCC recurrence and to prevent HBV reactivation.',
  ],

  commonMistakes: [
    'Biopsying a potentially resectable HCC or metastasis, risking needle-tract seeding and bleeding when the result would not change the decision to resect.',
    'Judging resectability by the tumour rather than by the remnant, and performing a major hepatectomy in cirrhosis without assessing portal hypertension and remnant volume.',
    'Aspirating a simple cyst as definitive treatment, or deroofing a septated cyst that is actually a mucinous cystic neoplasm.',
    'Abandoning resection of colorectal liver metastases that have "disappeared" on imaging after chemotherapy, or continuing chemotherapy so long that the liver is injured.',
    'Taking a stable patient with blunt liver injury to laparotomy because of a high CT grade, or persisting with non-operative management in a patient who is becoming unstable.',
    'Attempting formal anatomical resection or deep hepatorrhaphy in an exsanguinating trauma patient instead of packing and damage control.',
    'Resecting focal nodular hyperplasia or a typical haemangioma that needed only a confident diagnosis and reassurance.',
    'Ignoring the background liver disease and HBV status after a successful resection, so that recurrence is detected late.',
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, editors. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on the liver.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Chapter on the liver.`,
    `Jarnagin WR, editor. Blumgart's Surgery of the Liver, Biliary Tract and Pancreas. 6th ed. Philadelphia: Elsevier; 2017.`,
    `Strasberg SM. Nomenclature of hepatic anatomy and resections: a review of the Brisbane 2000 system. J Hepatobiliary Pancreat Surg. 2005;12(5):351–355.`,
    `Reig M, Forner A, Rimola J, et al. BCLC strategy for prognosis prediction and treatment recommendation: the 2022 update. J Hepatol. 2022;76(3):681–693.`,
    `European Association for the Study of the Liver. EASL Clinical Practice Guidelines: management of hepatocellular carcinoma. J Hepatol. 2018;69(1):182–236.`,
    `European Association for the Study of the Liver. EASL Clinical Practice Guidelines on the management of benign liver tumours. J Hepatol. 2016;65(2):386–398.`,
    `Mazzaferro V, Regalia E, Doci R, et al. Liver transplantation for the treatment of small hepatocellular carcinomas in patients with cirrhosis. N Engl J Med. 1996;334(11):693–699.`,
    `Rahbari NN, Garden OJ, Padbury R, et al. Posthepatectomy liver failure: a definition and grading by the International Study Group of Liver Surgery (ISGLS). Surgery. 2011;149(5):713–724.`,
    `Fong Y, Fortner J, Sun RL, Brennan MF, Blumgart LH. Clinical score for predicting recurrence after hepatic resection for metastatic colorectal cancer: analysis of 1001 consecutive cases. Ann Surg. 1999;230(3):309–318.`,
    `Nordlinger B, Sorbye H, Glimelius B, et al. Perioperative chemotherapy with FOLFOX4 and surgery versus surgery alone for resectable liver metastases from colorectal cancer (EORTC Intergroup trial 40983): a randomised controlled trial. Lancet. 2008;371(9617):1007–1016.`,
    `Llovet JM, Ricci S, Mazzaferro V, et al. Sorafenib in advanced hepatocellular carcinoma. N Engl J Med. 2008;359(4):378–390.`,
    `Bruix J, Takayama T, Mazzaferro V, et al. Adjuvant sorafenib for hepatocellular carcinoma after resection or ablation (STORM): a phase 3, randomised, double-blind, placebo-controlled trial. Lancet Oncol. 2015;16(13):1344–1354.`,
    `Finn RS, Qin S, Ikeda M, et al. Atezolizumab plus bevacizumab in unresectable hepatocellular carcinoma. N Engl J Med. 2020;382(20):1894–1905.`,
    `Kozar RA, Crandall M, Shanmuganathan K, et al. Organ injury scaling 2018 update: spleen, liver, and kidney. J Trauma Acute Care Surg. 2018;85(6):1119–1122.`,
    `Coccolini F, Coimbra R, Ordonez C, et al. Liver trauma: WSES 2020 guidelines. World J Emerg Surg. 2020;15:24.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `During a planned right hemihepatectomy the surgeon wants to identify the plane between the right and left hemilivers on the liver surface. Which structure lies within this plane?`,
      options: [
        `The right hepatic vein`,
        `The middle hepatic vein`,
        `The left hepatic vein`,
        `The falciform ligament`,
        `The ligamentum venosum`,
      ],
      correctAnswer: 1,
      explanation: `The principal plane (Cantlie's line) runs from the gallbladder fossa to the left side of the IVC and contains the middle hepatic vein; it separates segments V–VIII from II–IV and is the transection plane of a hemihepatectomy. The right hepatic vein lies in the right portal scissura between the anterior and posterior sections. The left hepatic vein runs between segments II and III. The falciform ligament marks the umbilical fissure between segment IV and the left lateral section, a common source of confusion with the old lobar anatomy.`,
    },
    {
      id: 'q2',
      question: `A 56-year-old woman has a 6 cm colorectal metastasis occupying segments IV, V and VIII. Preoperative CT shows the remaining segments are free of disease. The surgeon plans to remove segments IV, V, VI, VII and VIII. Using Brisbane 2000 terminology, what is this operation called?`,
      options: [
        `Right hemihepatectomy`,
        `Extended left hemihepatectomy`,
        `Central hepatectomy`,
        `Right trisectionectomy`,
        `Right anterior sectionectomy`,
      ],
      correctAnswer: 3,
      explanation: `Removal of segments IV–VIII is a right trisectionectomy (formerly extended right hepatectomy), leaving segments II, III and the caudate. A right hemihepatectomy removes only V–VIII. A left trisectionectomy removes II, III, IV, V and VIII. A central hepatectomy removes IV, V and VIII but preserves the right posterior section, and would be a parenchyma-sparing alternative worth considering here. A right anterior sectionectomy removes only V and VIII. The remnant after trisectionectomy is small, so volumetry is essential.`,
    },
    {
      id: 'q3',
      question: `A 45-year-old man is scheduled for left hemihepatectomy. Preoperative CT angiography shows an artery arising from the superior mesenteric artery and running behind the portal vein on the right side of the hepatoduodenal ligament. What is the most important implication for the operation?`,
      options: [
        `It is probably a replaced right hepatic artery supplying the remnant and must be identified and preserved`,
        `It is the gastroduodenal artery and can be ligated safely`,
        `It is a replaced left hepatic artery and should be divided first`,
        `It will be occluded by a standard Pringle manoeuvre, so no special care is needed`,
        `It indicates that the operation should be converted to a right hemihepatectomy`,
      ],
      correctAnswer: 0,
      explanation: `A vessel from the superior mesenteric artery running posterolateral to the portal vein is a replaced or accessory right hepatic artery, which will supply the right liver remnant after left hemihepatectomy; injury would cause remnant ischaemia and biliary necrosis. A replaced left hepatic artery arises from the left gastric artery and runs in the lesser omentum. The gastroduodenal artery arises from the common hepatic artery. The vessel lies within the hepatoduodenal ligament, so Pringle occludes it, but that does not remove the need to protect it. Anatomy does not change the indicated resection.`,
    },
    {
      id: 'q4',
      question: `A 52-year-old man with HBV-related cirrhosis has a 4 cm HCC in segment VI. Bilirubin is 22 µmol/L, albumin 38 g/L, INR 1.2, with no ascites or encephalopathy. Platelets are 65 × 10⁹/L, the spleen is 16 cm and endoscopy shows grade 2 oesophageal varices. Why is right hemihepatectomy inappropriate?`,
      options: [
        `He is Child-Pugh class B`,
        `HCC of 4 cm is beyond the Milan criteria`,
        `Segment VI tumours cannot be resected anatomically`,
        `HCC should always be biopsied before resection`,
        `He has clinically significant portal hypertension despite Child-Pugh A function`,
      ],
      correctAnswer: 4,
      explanation: `His Child-Pugh score is 5 (class A), but thrombocytopenia, splenomegaly and varices indicate clinically significant portal hypertension, which predicts decompensation and liver failure after resection, particularly a major one. Options include transplantation assessment, ablation or TACE, or at most a limited segmental resection in a specialist centre. A single 4 cm tumour is within Milan criteria (up to 5 cm). Segment VI can be removed anatomically. Typical imaging in cirrhosis is diagnostic and biopsy is not routinely needed.`,
    },
    {
      id: 'q5',
      question: `A 60-year-old man needs an extended right hepatectomy for colorectal metastases after eight cycles of oxaliplatin-based chemotherapy. CT volumetry shows the future liver remnant (segments II and III) is 22% of the total functional liver volume. What is the most appropriate next step?`,
      options: [
        `Proceed with resection, because 22% exceeds the safe threshold for a normal liver`,
        `Abandon surgery and continue palliative chemotherapy`,
        `Perform portal vein embolisation of the liver to be resected and repeat volumetry after several weeks`,
        `Perform a non-anatomical wedge resection of the largest lesion only`,
        `Refer for liver transplantation`,
      ],
      correctAnswer: 2,
      explanation: `After prolonged chemotherapy, especially oxaliplatin which causes sinusoidal obstruction syndrome, the liver is not normal and a remnant of about 30% is usually required. At 22% the risk of post-hepatectomy liver failure is high, so portal vein embolisation to induce hypertrophy, with repeat volumetry, is the right step; failure to hypertrophy also identifies high-risk biology. Proceeding now ignores chemotherapy injury. Wedge resection of one lesion leaves disease behind. Transplantation is not standard for colorectal metastases, and abandoning curative intent is premature.`,
    },
    {
      id: 'q6',
      question: `A 29-year-old woman on the combined oral contraceptive pill has an incidental 3.5 cm liver lesion. Gadoxetic acid MRI shows intense homogeneous arterial enhancement, a central scar enhancing in the delayed phase, and retention of contrast in the hepatobiliary phase. She is asymptomatic. What is the best management?`,
      options: [
        `Reassurance with no treatment or routine follow-up`,
        `Stop the contraceptive pill and repeat MRI in six months`,
        `Percutaneous core biopsy to confirm the diagnosis`,
        `Laparoscopic resection`,
        `Transarterial embolisation`,
      ],
      correctAnswer: 0,
      explanation: `The features are typical of focal nodular hyperplasia: central scar and hepatobiliary-phase contrast retention, which distinguishes it from most adenomas. FNH has no malignant potential, rarely bleeds and is not caused by oestrogen, so reassurance without follow-up is appropriate and the pill need not be stopped. Stopping the pill and reimaging is the approach for adenoma. Biopsy is unnecessary when imaging is typical. Resection and embolisation are reserved for symptomatic lesions or diagnostic doubt.`,
    },
    {
      id: 'q7',
      question: `A 34-year-old woman who has taken oral contraceptives for 12 years presents with sudden right upper quadrant pain. She is pale, pulse 118/min, blood pressure 90/60 mmHg after 2 litres of crystalloid. CT shows a 7 cm liver lesion with acute haemorrhage and haemoperitoneum. Interventional radiology is available. What is the best immediate management?`,
      options: [
        `Emergency right hemihepatectomy`,
        `Observation and repeat CT in 24 hours`,
        `Percutaneous drainage of the haemoperitoneum`,
        `Blood transfusion and selective transarterial embolisation`,
        `Stop the contraceptive pill and discharge with follow-up`,
      ],
      correctAnswer: 3,
      explanation: `This is a bleeding hepatocellular adenoma in a shocked patient. Resuscitation with blood and selective arterial embolisation controls haemorrhage in most cases and avoids the high risk of emergency hepatectomy in an unstable patient; elective resection of this 7 cm adenoma follows once she recovers. Emergency resection is reserved for failure of embolisation or where it is unavailable, when packing may be safer. Observation is inappropriate in shock. Draining blood does not stop the bleeding. Stopping the pill is necessary but not sufficient.`,
    },
    {
      id: 'q8',
      question: `A 41-year-old HBsAg-positive man has a single 6 cm HCC in segments VII and VIII. He has no cirrhosis on imaging or elastography, normal bilirubin and platelets, performance status 0, and no vascular invasion. The FLR after right hemihepatectomy is 38%. What is the treatment of choice?`,
      options: [
        `Transarterial chemoembolisation`,
        `Right hemihepatectomy with antiviral therapy for HBV`,
        `Radiofrequency ablation`,
        `Atezolizumab plus bevacizumab`,
        `Best supportive care`,
      ],
      correctAnswer: 1,
      explanation: `A solitary HCC in a non-cirrhotic liver with good function and an adequate remnant should be resected, ideally anatomically, regardless of size; HBV is oncogenic even without cirrhosis, so antiviral therapy reduces recurrence. TACE is for intermediate multinodular disease or patients unfit for curative therapy. Ablation is effective for tumours up to about 3 cm but not 6 cm. Systemic therapy is for advanced disease with vascular invasion or extrahepatic spread. Supportive care is for end-stage disease.`,
    },
    {
      id: 'q9',
      question: `A 58-year-old woman with HCV cirrhosis (Child-Pugh A, performance status 0) has five HCC nodules of 2–4 cm in both hemilivers, with no vascular invasion or extrahepatic spread. Which treatment is recommended by the BCLC system?`,
      options: [
        `Right hemihepatectomy and ablation of the left-sided nodules`,
        `Liver transplantation under the Milan criteria`,
        `Sorafenib`,
        `Best supportive care`,
        `Transarterial chemoembolisation`,
      ],
      correctAnswer: 4,
      explanation: `Multinodular HCC with preserved function and performance status 0, without vascular invasion or extrahepatic spread, is BCLC stage B (intermediate), for which TACE is the standard treatment. Five nodules exceed the Milan criteria (up to three tumours each up to 3 cm), though some programmes consider extended criteria or downstaging. Major resection of bilobar multifocal disease in cirrhosis risks liver failure. Systemic therapy is for stage C or for disease unsuitable for TACE. Supportive care is for stage D.`,
    },
    {
      id: 'q10',
      question: `Which set of criteria correctly describes the Milan criteria for liver transplantation in HCC?`,
      options: [
        `Single tumour up to 8 cm, or up to five tumours each up to 3 cm`,
        `Any tumour size with AFP below 1000 ng/mL`,
        `Single tumour up to 5 cm, or up to three tumours each up to 3 cm, without macrovascular invasion or extrahepatic spread`,
        `Single tumour up to 2 cm with Child-Pugh A function`,
        `Up to three tumours of any size confined to one hemiliver`,
      ],
      correctAnswer: 2,
      explanation: `Mazzaferro and colleagues (1996) showed that patients with a single HCC up to 5 cm, or up to three nodules each up to 3 cm, without macrovascular invasion or extrahepatic disease, had excellent survival after transplantation. Larger limits resemble expanded criteria such as UCSF or "up-to-seven", used by some programmes. AFP is incorporated in newer models but is not the Milan rule. A single tumour up to 2 cm defines BCLC stage 0. Confinement to one hemiliver is not a transplant criterion.`,
    },
    {
      id: 'q11',
      question: `A 44-year-old man with HBV cirrhosis has a single 2.5 cm HCC deep in segment VIII, well away from the hilum and major vessels. He is Child-Pugh A with platelets of 85 × 10⁹/L and small varices. What is the most appropriate treatment in a centre with the necessary equipment?`,
      options: [
        `Right hemihepatectomy`,
        `Sorafenib`,
        `Transarterial radioembolisation`,
        `Percutaneous thermal ablation`,
        `Surveillance ultrasound in three months`,
      ],
      correctAnswer: 3,
      explanation: `A single HCC under 3 cm in a patient with portal hypertension is ideally treated by percutaneous radiofrequency or microwave ablation, which gives results comparable to resection for small tumours with much lower risk; its deep position favours ablation over a difficult segment VIII resection. Right hemihepatectomy in portal hypertension risks liver failure. Sorafenib and radioembolisation are for more advanced disease. Surveillance alone wastes the window for cure. Transplant assessment can proceed in parallel where available.`,
    },
    {
      id: 'q12',
      question: `During a left hemihepatectomy, bleeding from the transection surface continues despite a correctly applied Pringle clamp. CVP is 14 cmH2O. Which measure is most likely to reduce the bleeding?`,
      options: [
        `Asking the anaesthetist to lower central venous pressure`,
        `Applying a second clamp to the hepatoduodenal ligament`,
        `Increasing the rate of intravenous crystalloid`,
        `Ligating the common hepatic artery`,
        `Releasing the Pringle clamp permanently`,
      ],
      correctAnswer: 0,
      explanation: `Bleeding that continues despite inflow occlusion is back-bleeding from the hepatic veins, which is driven by central venous pressure. Lowering CVP to about 5 cmH2O or less by fluid restriction, head-up tilt and vasodilators reduces it. A second clamp adds nothing if the first is effective, although an unclamped replaced left hepatic artery in the lesser omentum should also be considered. More fluid raises CVP and worsens bleeding. Ligating the common hepatic artery risks remnant ischaemia without addressing venous bleeding. Releasing the clamp increases inflow.`,
    },
    {
      id: 'q13',
      question: `A 63-year-old man is drowsy on the seventh day after right hemihepatectomy. Bilirubin has risen from 15 µmol/L before surgery to 110 µmol/L, INR is 2.1, and he has new ascites. He has needed plasma and albumin but no ventilation, dialysis or vasopressors. What is the ISGLS grade of this complication?`,
      options: [
        `Bile leak grade A`,
        `Post-hepatectomy liver failure grade A`,
        `Post-hepatectomy liver failure grade B`,
        `Post-hepatectomy liver failure grade C`,
        `Post-hepatectomy haemorrhage grade B`,
      ],
      correctAnswer: 2,
      explanation: `ISGLS defines post-hepatectomy liver failure as increased INR and bilirubin on or after the fifth postoperative day. Grade A needs no change in management, grade B requires deviation from routine care without invasive treatment, such as plasma, albumin or diuretics, and grade C requires invasive treatment such as ventilation, dialysis or vasopressors. He needed plasma and albumin only, so this is grade B. A bile leak is defined by drain bilirubin, and nothing suggests haemorrhage.`,
    },
    {
      id: 'q14',
      question: `A 55-year-old woman develops rising bilirubin and new ascites three days after a right hemihepatectomy that was technically straightforward, with an FLR of 40% and a normal background liver. What is the most important first investigation?`,
      options: [
        `MRCP to look for a bile duct stricture`,
        `Liver biopsy of the remnant`,
        `Repeat CT volumetry`,
        `Measurement of serum ammonia`,
        `Doppler ultrasound of the hepatic veins, portal vein and hepatic artery`,
      ],
      correctAnswer: 4,
      explanation: `Liver dysfunction after resection with an adequate remnant in a normal liver should prompt a search for a correctable vascular cause: kinking or thrombosis of the hepatic vein outflow, portal vein thrombosis, or hepatic artery thrombosis. Doppler ultrasound is quick, bedside and identifies these, allowing re-exploration or intervention. MRCP looks for biliary problems, which are less likely to cause ascites so early. Biopsy and ammonia do not change management. Volumetry already showed an adequate remnant.`,
    },
    {
      id: 'q15',
      question: `On the fourth day after left hemihepatectomy, a 48-year-old man's drain produces 300 mL/day of bile-stained fluid with a bilirubin concentration five times the serum level. He is afebrile and comfortable, and ultrasound shows no collection. What is the best management?`,
      options: [
        `Immediate relaparotomy and suture of the cut surface`,
        `Keep the drain in place, observe, and arrange ERCP with stenting if the leak persists`,
        `Remove the drain to allow the leak to seal`,
        `Start octreotide and keep him nil by mouth`,
        `Percutaneous transhepatic biliary drainage immediately`,
      ],
      correctAnswer: 1,
      explanation: `Drain bilirubin at least three times serum on or after the third postoperative day defines a bile leak (ISGLS). In a well patient with a controlled leak and no collection, the drain is kept and most cut-surface leaks close spontaneously; persistent leaks respond to ERCP, sphincterotomy and stenting, which lower biliary pressure. Relaparotomy is for uncontrolled leaks, peritonitis or major duct injury. Removing the drain risks biloma and peritonitis. Octreotide has no established role. Transhepatic drainage is not needed with a normal-calibre biliary tree.`,
    },
    {
      id: 'q16',
      question: `A 25-year-old man is brought in after a motorcycle crash. Pulse is 96/min and blood pressure 124/78 mmHg after 1 litre of crystalloid, and he remains stable on repeat assessment. CT shows an AAST grade IV liver laceration with no contrast extravasation, a moderate haemoperitoneum and no hollow viscus injury. What is the best management?`,
      options: [
        `Non-operative management in a monitored bed with serial examination and haemoglobin`,
        `Immediate laparotomy because of the grade IV injury`,
        `Diagnostic peritoneal lavage`,
        `Laparoscopic washout of the haemoperitoneum`,
        `Elective right hemihepatectomy once stable`,
      ],
      correctAnswer: 0,
      explanation: `Haemodynamic status, not anatomical grade, determines management. A stable patient with blunt liver injury of any grade, without peritonitis or other indication for laparotomy, should have non-operative management with close monitoring and immediate access to theatre; most succeed. Laparotomy for a grade alone risks non-therapeutic surgery and loss of tamponade. DPL adds nothing after a diagnostic CT. Washout is not indicated for blood alone. Anatomical resection has no routine role in trauma. Angioembolisation is added if a blush appears.`,
    },
    {
      id: 'q17',
      question: `Ten days after successful non-operative management of a grade IV blunt liver injury, a 30-year-old woman presents with colicky right upper quadrant pain, jaundice and melaena. What is the most likely diagnosis and appropriate management?`,
      options: [
        `Bile duct stricture; ERCP and stenting`,
        `Duodenal ulcer; proton pump inhibitor and endoscopy`,
        `Liver abscess; percutaneous drainage`,
        `Delayed rupture of a subcapsular haematoma; laparotomy and packing`,
        `Haemobilia from an arteriobiliary fistula; hepatic angiography and embolisation`,
      ],
      correctAnswer: 4,
      explanation: `Right upper quadrant pain, jaundice and gastrointestinal bleeding (Quincke's triad) after liver trauma indicate haemobilia, usually from a pseudoaneurysm communicating with a bile duct. Angiography with selective embolisation is diagnostic and therapeutic and is the treatment of choice. A stricture causes jaundice without bleeding. A duodenal ulcer does not explain jaundice or the setting. An abscess presents with fever and sepsis. Delayed haematoma rupture presents with shock and peritoneal blood rather than melaena and jaundice.`,
    },
    {
      id: 'q18',
      question: `A 22-year-old man with a gunshot wound to the right upper quadrant is taken to theatre in shock. There is a deep laceration through segments VII and VIII with brisk bleeding that continues despite a Pringle manoeuvre. He is cold, acidotic and coagulopathic. What is the best next step?`,
      options: [
        `Formal right hemihepatectomy`,
        `Deep mattress sutures through the laceration`,
        `Ligation of the right hepatic artery`,
        `Perihepatic packing, temporary abdominal closure and transfer to intensive care`,
        `Insertion of an atriocaval shunt`,
      ],
      correctAnswer: 3,
      explanation: `Bleeding that persists despite Pringle suggests hepatic vein or retrohepatic IVC injury. In a patient with the lethal triad, damage control with perihepatic packing, compressing the liver against diaphragm and ribs, followed by resuscitation in intensive care and planned re-look, is life-saving. Formal resection in this physiology carries prohibitive mortality. Deep sutures do not control venous bleeding and cause necrosis. Arterial ligation does not address venous bleeding. Atriocaval shunts rarely succeed outside expert centres.`,
    },
    {
      id: 'q19',
      question: `A 57-year-old man had an anterior resection for node-positive rectal cancer two years ago. Surveillance CT shows four metastases in segments II, III, VI and VII, the largest 3 cm, with no extrahepatic disease. Liver function is normal. Which statement best guides management?`,
      options: [
        `More than three metastases makes the disease unresectable`,
        `Bilobar metastases are a contraindication to resection`,
        `Resectability depends on achieving R0 clearance while leaving an adequate remnant with intact inflow, outflow and drainage`,
        `Palliative chemotherapy alone is standard because the primary was node-positive`,
        `Resection should only follow a complete radiological response to chemotherapy`,
      ],
      correctAnswer: 2,
      explanation: `Modern resectability for colorectal liver metastases is defined by what remains: complete removal of all disease with a negative margin, preserving at least two contiguous segments with adequate inflow, outflow and biliary drainage and enough volume. Number and bilobar distribution are no longer contraindications, and parenchyma-sparing resections can clear this disease. Node-positive primary is a prognostic factor in the Fong score, not a contraindication. Waiting for complete response risks "disappearing" metastases that still contain viable tumour.`,
    },
    {
      id: 'q20',
      question: `A 50-year-old woman had 12 cycles of oxaliplatin-based chemotherapy for colorectal liver metastases. At laparotomy for right hemihepatectomy the liver looks bluish, congested and friable. What pathological change is most likely?`,
      options: [
        `Steatohepatitis`,
        `Sinusoidal obstruction syndrome`,
        `Biliary cirrhosis`,
        `Portal vein thrombosis`,
        `Diffuse metastatic infiltration`,
      ],
      correctAnswer: 1,
      explanation: `Oxaliplatin causes sinusoidal obstruction syndrome, producing the "blue liver" seen at operation, with sinusoidal dilatation and congestion that increase bleeding and impair regeneration after major resection. Steatohepatitis is the typical injury associated with irinotecan, particularly in obese patients. Biliary cirrhosis results from chronic cholestasis. Portal vein thrombosis does not produce this surface appearance. Diffuse infiltration would be seen on imaging. The lesson is to limit preoperative cycles and plan a larger remnant.`,
    },
    {
      id: 'q21',
      question: `A 40-year-old woman has a 9 cm simple cyst in segment IV causing early satiety. It is thin-walled, anechoic and has no septa or nodules. Serology for hydatid disease is negative. What is the best treatment?`,
      options: [
        `Ultrasound-guided aspiration alone`,
        `Formal left hemihepatectomy`,
        `Albendazole for three months`,
        `Annual ultrasound surveillance only`,
        `Laparoscopic deroofing of the cyst`,
      ],
      correctAnswer: 4,
      explanation: `Symptomatic simple cysts are best treated by laparoscopic deroofing, wide excision of the exposed cyst wall, which has low recurrence. Aspiration alone is followed by recurrence in most patients and is used only diagnostically or to confirm that symptoms come from the cyst. Hemihepatectomy is excessive for a benign simple cyst. Albendazole treats hydatid disease, which serology and imaging make unlikely. Surveillance does not relieve her symptoms. Septation or nodularity would suggest a mucinous cystic neoplasm requiring complete excision.`,
    },
    {
      id: 'q22',
      question: `A 2-year-old boy presents with a large right upper quadrant mass. His serum AFP is markedly raised for age, and CT shows a solitary tumour occupying most of the right liver. What is the most appropriate initial management after biopsy confirms the diagnosis?`,
      options: [
        `Neoadjuvant cisplatin-based chemotherapy, then reassessment for resection`,
        `Immediate right trisectionectomy`,
        `Transarterial chemoembolisation`,
        `Radiotherapy to the liver`,
        `Sorafenib`,
      ],
      correctAnswer: 0,
      explanation: `A liver mass with very high AFP in a child under three is hepatoblastoma. International protocols stage it with PRETEXT and give neoadjuvant cisplatin-based chemotherapy, which shrinks the tumour and makes complete resection safer and more often possible; transplantation is used for unresectable tumours confined to the liver. Upfront major resection of a large tumour carries higher risk. TACE, radiotherapy and sorafenib are not standard first-line treatments for hepatoblastoma. Audiological monitoring is needed because of cisplatin ototoxicity.`,
    },
    {
      id: 'q23',
      question: `A 46-year-old herdsman from northern Nigeria has a 10 cm cyst in the right liver with daughter cysts on ultrasound. He is to undergo surgery. Which perioperative measure is most important to prevent recurrence?`,
      options: [
        `Preoperative percutaneous aspiration to decompress the cyst`,
        `Postoperative metronidazole for 10 days`,
        `Albendazole before and after surgery with scolicide-soaked packs protecting the field`,
        `Avoidance of any cavity management after evacuation`,
        `Immediate cholecystectomy`,
      ],
      correctAnswer: 2,
      explanation: `Hydatid recurrence and secondary hydatidosis follow spillage of viable protoscolices. Albendazole, typically 10–15 mg/kg/day in divided doses, is given before and after intervention, and the operative field is protected with scolicide-soaked swabs before evacuation. Uncontrolled aspiration outside a planned PAIR procedure risks spillage and anaphylaxis. Metronidazole treats amoebic abscess. The cavity must be inspected for biliary communications and managed by omentoplasty, capitonnage or partial pericystectomy. Cholecystectomy is irrelevant.`,
    },
    {
      id: 'q24',
      question: `A 31-year-old woman at 34 weeks' gestation with severe pre-eclampsia develops sudden severe epigastric pain and hypotension. Platelets are 45 × 10⁹/L, transaminases are markedly raised, and ultrasound shows a large subcapsular liver haematoma with free fluid. What is the best management?`,
      options: [
        `Continue the pregnancy with magnesium sulphate and observation`,
        `Percutaneous drainage of the haematoma`,
        `Formal right hemihepatectomy`,
        `Resuscitation, correction of coagulopathy, delivery, and control of bleeding by embolisation or packing`,
        `High-dose corticosteroids and platelet transfusion alone`,
      ],
      correctAnswer: 3,
      explanation: `This is rupture of a subcapsular haematoma in HELLP syndrome, a life-threatening emergency for mother and fetus. Management combines resuscitation with blood and products, prompt delivery, and control of liver bleeding by angioembolisation or laparotomy with perihepatic packing. Expectant management is inappropriate with haemorrhage. Draining the haematoma risks uncontrolled bleeding. Formal resection carries high mortality in this setting. Steroids and platelets alone do not stop haemorrhage from a ruptured haematoma.`,
    },
    {
      id: 'q25',
      question: `A 37-year-old HBsAg-positive man had a successful segmentectomy for a 4 cm HCC in a non-cirrhotic liver. His HBV DNA is detectable. Which intervention most reduces his risk of recurrence and liver-related death?`,
      options: [
        `Adjuvant sorafenib for one year`,
        `Long-term nucleos(t)ide analogue therapy such as tenofovir or entecavir`,
        `Prophylactic TACE every six months`,
        `Completion right hemihepatectomy`,
        `Annual CT scan only`,
      ],
      correctAnswer: 1,
      explanation: `In HBV-related HCC, suppression of viral replication with nucleos(t)ide analogues after resection reduces recurrence and improves survival, and also prevents HBV reactivation and progression of liver disease. Adjuvant sorafenib did not improve recurrence-free survival in the STORM trial. Prophylactic TACE and completion hemihepatectomy are not standard. Surveillance is needed, but typically with imaging and AFP every 3–6 months initially rather than annual CT alone, and it does not reduce recurrence by itself.`,
    },
  ],
};

export default article;
