import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Liver Tumours: Diagnosis and Surgical Approach to Benign and Malignant Lesions`,

  overview: `A mass in the liver is one of the most common reasons a patient is referred to a general or hepatobiliary surgeon, and one of the areas in which a correct diagnosis made without a knife matters most. The range is enormous. At one end lies the asymptomatic haemangioma found on an ultrasound scan done for dyspepsia, which needs nothing but reassurance. At the other lies the young Nigerian man with hepatitis B, a 12 cm hepatocellular carcinoma (HCC), ascites and wasting, who presents for the first time when the tumour has already ruptured. Between them sit the woman on the oral contraceptive pill with a hepatocellular adenoma that may bleed, the patient whose colorectal cancer has spread to the liver but who can still be cured by resection, and the child with a hepatoblastoma whose survival now exceeds that of most adult cancers because chemotherapy and surgery are combined well.

Three questions run through every case and through this lecture. First, what is the lesion? Modern multiphase computed tomography (CT), magnetic resonance imaging (MRI) and contrast-enhanced ultrasound (CEUS) allow most liver tumours to be characterised confidently without a biopsy, and HCC in a cirrhotic liver is one of the few cancers that can be diagnosed on imaging alone. Second, what is the state of the liver that carries it? The same 4 cm tumour may be removed safely from a healthy liver, may kill a patient with Child-Pugh B cirrhosis if resected, and may be best treated by ablation or transplantation. Third, how much liver will remain? Post-hepatectomy liver failure, not technical misadventure, is the main cause of death after major liver surgery, and it is prevented by measuring and, when necessary, enlarging the future liver remnant before operation.

The Nigerian context shapes every part of this subject. Hepatitis B is endemic, aflatoxin contamination of stored grains and groundnuts is widespread, and HCC is among the leading causes of cancer death in West African men. Patients present late, often with tumours beyond any curative option, and surveillance of people with chronic hepatitis B is patchy. Liver transplantation is not yet routinely available in the country, interventional radiology is concentrated in a few centres, and systemic therapies for HCC are costly. The surgeon must therefore know the international standard of care, recognise which elements can be delivered locally, and understand how prevention, early detection and careful selection for resection can change outcomes even where resources are limited. This lecture covers surgical anatomy, classification, evaluation, the benign tumours, HCC, metastases, intrahepatic cholangiocarcinoma, the principles and conduct of hepatectomy, complications, special groups and practice in resource-limited settings.`,

  learningObjectives: [
    `Describe the functional (Couinaud) anatomy of the liver and the Brisbane 2000 terminology of hepatic resections, and relate them to the planning of anatomical and non-anatomical resections.`,
    `Classify liver tumours as benign or malignant, primary or secondary, and by cell of origin, and outline their epidemiology globally and in Nigeria.`,
    `Interpret the clinical, biochemical and multiphase imaging features that distinguish haemangioma, focal nodular hyperplasia, hepatocellular adenoma, HCC, cholangiocarcinoma, metastases and their mimics, including when biopsy is and is not indicated.`,
    `Assess fitness for liver resection using performance status, Child-Pugh and MELD scores, portal hypertension, and volumetric measurement of the future liver remnant, and describe how portal vein embolisation and staged procedures enlarge the remnant.`,
    `Apply the BCLC staging system and transplant criteria (Milan, UCSF) to select resection, transplantation, ablation, transarterial therapy or systemic therapy for HCC.`,
    `Outline the multidisciplinary management of colorectal liver metastases, including resectability criteria, timing of resection with synchronous disease, perioperative chemotherapy and chemotherapy-associated liver injury.`,
    `Describe the operative principles of hepatectomy, including incision, mobilisation, intraoperative ultrasound, inflow and outflow control, parenchymal transection and low central venous pressure anaesthesia.`,
    `Recognise and manage the complications of liver resection, especially post-hepatectomy liver failure, haemorrhage and bile leak, and manage spontaneous rupture of liver tumours.`,
    `Adapt the evaluation and treatment of liver tumours to children, pregnant women, the elderly and resource-limited settings such as ours.`,
  ],

  sections: [
    {
      title: `Definitions, Classification and Epidemiology`,
      content: `A **liver tumour** is any space-occupying lesion of the liver arising from its own cells (primary) or reaching it from elsewhere (secondary). In surgical practice the term is often used loosely to include cysts, abscesses and regenerative nodules, which must be part of every differential diagnosis even though they are not neoplasms. The practical division is between **benign** lesions, most of which need no treatment, and **malignant** lesions, in which surgery offers the best chance of cure when the disease is localised and the liver can tolerate it.

Across all ages and settings, **metastases** are far more common than primary malignant tumours in a non-cirrhotic liver, because the portal venous system drains the gastrointestinal tract and the liver filters a large share of the cardiac output. In a cirrhotic liver, by contrast, a new solid nodule is HCC until proven otherwise.`,
      subsections: [
        {
          title: `Global burden of primary liver cancer`,
          content: `Primary liver cancer is among the most common cancers in the world and one of the leading causes of cancer death, because most patients are diagnosed at a stage where cure is no longer possible and incidence and mortality are therefore similar. HCC accounts for the large majority of primary liver cancers, and intrahepatic cholangiocarcinoma for most of the remainder.

- Incidence is highest in East Asia and sub-Saharan Africa, where chronic hepatitis B virus (HBV) infection acquired at birth or in early childhood and dietary aflatoxin exposure are common.
- In Europe and North America, hepatitis C virus (HCV), alcohol-related liver disease and, increasingly, metabolic dysfunction-associated steatotic liver disease (MASLD, formerly NAFLD) are the main causes.
- Men are affected two to four times more often than women in most series.
- HBV can cause HCC without cirrhosis because the virus integrates into the host genome; this is why HCC occurs in younger, non-cirrhotic Africans.`,
        },
        {
          title: `The picture in Nigeria and West Africa`,
          content: `In Nigeria, HCC is consistently reported among the commonest cancers in men in hospital-based series and registries. Several features distinguish West African HCC from that seen in high-income countries:

- **Hepatitis B is endemic.** National household survey data from the 2018 Nigeria HIV/AIDS Indicator and Impact Survey reported a hepatitis B surface antigen prevalence of about 8% in adults; hepatitis C was much less common, at around 1%. Most infections were acquired early in life, before infant HBV vaccination was introduced into the national programme.
- **Aflatoxin B1**, produced by Aspergillus flavus on poorly stored maize and groundnuts, causes a characteristic TP53 mutation (a G to T change at codon 249, R249S) and multiplies the risk conferred by HBV.
- **Younger age at presentation.** Many patients are in their thirties to fifties, in their most productive years.
- **Late presentation.** Patients typically present with a large, symptomatic mass, ascites, jaundice or rupture. The Africa Liver Cancer Consortium study (Yang and colleagues, 2017) found that most patients received no specific treatment and median survival from diagnosis was only a few months.
- **Limited access** to surveillance, multiphase imaging, interventional radiology, transplantation and systemic therapy.

Colorectal cancer is rising in Nigeria, and colorectal liver metastases are increasingly seen. Hydatid disease of the liver is seen sporadically, more in pastoral communities of the north, while amoebic liver abscess remains an important mimic of a liver tumour throughout the country.`,
        },
        {
          title: `Classification by cell of origin`,
          content: `Liver tumours are classified by behaviour (benign or malignant), origin (primary or secondary) and cell of origin. A working classification helps build a differential diagnosis from imaging.

| Cell of origin | Benign | Malignant |
|---|---|---|
| Hepatocyte | Hepatocellular adenoma, focal nodular hyperplasia (FNH), regenerative and dysplastic nodules | Hepatocellular carcinoma, fibrolamellar carcinoma, hepatoblastoma (children) |
| Biliary epithelium | Bile duct adenoma, biliary hamartoma (von Meyenburg complex), mucinous cystic neoplasm | Intrahepatic cholangiocarcinoma, cystadenocarcinoma |
| Mesenchymal | Haemangioma, angiomyolipoma, lipoma, infantile haemangioma, mesenchymal hamartoma | Angiosarcoma, epithelioid haemangioendothelioma, embryonal sarcoma |
| Secondary | None | Metastases (colorectal, neuroendocrine, breast, stomach, pancreas, lung, melanoma, sarcoma), lymphoma |

Non-neoplastic lesions that mimic tumours must always be considered: simple cyst, polycystic liver disease, hydatid cyst, amoebic and pyogenic abscess, focal fatty change or fatty sparing, and tuberculoma.`,
        },
        {
          title: `Differential diagnosis of a solid liver mass`,
          content: `| Clue | Most likely lesion | Key confirmatory feature |
|---|---|---|
| Young woman, incidental, normal liver | Haemangioma or FNH | Peripheral nodular enhancement (haemangioma); central scar and uniform arterial enhancement (FNH) |
| Woman on oral contraceptive, bleed | Hepatocellular adenoma | Heterogeneous lesion, haemorrhage, MRI subtype features |
| Cirrhosis or chronic HBV, new nodule | HCC | Arterial phase hyperenhancement with washout |
| Known colorectal cancer, raised CEA | Metastasis | Hypovascular target lesion on portal venous phase |
| Fever, tender liver, travel or poor sanitation | Amoebic or pyogenic abscess | Fluid density, rim enhancement, serology, response to metronidazole |
| Contact with dogs or sheep | Hydatid cyst | Daughter cysts, floating membranes, calcified wall |
| Child under 3 years, very high AFP | Hepatoblastoma | Large heterogeneous mass, PRETEXT staging |
| Jaundice, hilar stricture | Perihilar cholangiocarcinoma | Ductal dilatation with hilar mass, raised CA 19-9 |`,
        },
      ],
    },
    {
      title: `Surgical Anatomy of the Liver`,
      content: `Liver surgery became safe when surgeons stopped thinking of the liver as a right and left lobe divided by the falciform ligament and started to think of it as a set of functional units, each with its own portal pedicle (portal vein, hepatic artery and bile duct) and drained by hepatic veins that run between them. The liver weighs about 1.5 kg in an adult and receives about a quarter of the cardiac output: roughly 75% of its blood flow comes from the portal vein and 25% from the hepatic artery, although each provides about half of its oxygen. Most liver tumours, especially HCC, derive their blood supply mainly from the hepatic artery, which is the basis of both arterial phase imaging and transarterial therapy.`,
      subsections: [
        {
          title: `Couinaud segments and the hepatic veins`,
          content: `Couinaud described eight segments, numbered clockwise from the caudate lobe when the liver is viewed from the front.

- **Cantlie's line** runs from the gallbladder fossa to the inferior vena cava (IVC) and marks the plane of the **middle hepatic vein**, dividing the functional right and left hemilivers.
- The **right hepatic vein** separates the right anterior section (segments V and VIII) from the right posterior section (segments VI and VII).
- The **umbilical fissure** and falciform ligament separate segment IV (the left medial section) from segments II and III (the left lateral section). The left hepatic vein runs between segments II and III.
- **Segment I (caudate lobe)** lies against the IVC, receives portal branches from both sides and drains directly into the IVC through short hepatic veins; this is why it is spared in Budd-Chiari syndrome and why it is surgically demanding.
- The portal vein bifurcation divides superior segments (VII, VIII, IVa, II) from inferior ones (VI, V, IVb, III).

The hepatic veins are thin-walled, valveless and drain directly into the IVC at a pressure close to central venous pressure. This is why bleeding during transection is predominantly venous back-bleeding and why lowering central venous pressure reduces it.`,
        },
        {
          title: `Brisbane 2000 terminology of resections`,
          content: `The International Hepato-Pancreato-Biliary Association adopted the Brisbane 2000 terminology so that surgeons worldwide describe resections in the same way. Know it for examinations and use it in operation notes.

| Brisbane 2000 term | Segments removed | Older term |
|---|---|---|
| Right hemihepatectomy | V, VI, VII, VIII (± I) | Right hepatectomy or right lobectomy |
| Left hemihepatectomy | II, III, IV (± I) | Left hepatectomy |
| Right trisectionectomy | IV, V, VI, VII, VIII (± I) | Extended right hepatectomy or right trisegmentectomy |
| Left trisectionectomy | II, III, IV, V, VIII (± I) | Extended left hepatectomy |
| Left lateral sectionectomy | II, III | Left lateral segmentectomy or left lobectomy |
| Right posterior sectionectomy | VI, VII | Right posterior segmentectomy |
| Segmentectomy | Any single segment | Segmentectomy |

A **major hepatectomy** is conventionally the resection of three or more segments. **Anatomical** resections follow the portal territories and are preferred for HCC, which spreads along portal venous branches; **non-anatomical (wedge) resections** with a clear margin are acceptable and parenchyma-sparing for many metastases.`,
        },
        {
          title: `Hilar structures and common variations`,
          content: `At the hilum the bile duct lies anterior and to the right, the hepatic artery anterior and to the left, and the portal vein posterior. Within the liver the portal triads are wrapped in an extension of Glisson's capsule, which allows a whole pedicle to be clamped and divided en bloc (the Glissonian approach).

Arterial variants matter at every resection and are seen on preoperative CT angiography:

- A **replaced or accessory right hepatic artery** from the superior mesenteric artery, running behind the portal vein on the right, occurs in a substantial minority of patients.
- A **replaced or accessory left hepatic artery** from the left gastric artery runs in the lesser omentum and is divided inadvertently if not looked for.
- Biliary variations, especially a right posterior sectoral duct draining into the left hepatic duct, are a common cause of bile duct injury during left hemihepatectomy.

The **Pringle manoeuvre**, compression of the hepatoduodenal ligament, controls arterial and portal inflow but not hepatic venous back-bleeding, which is why persistent bleeding during a Pringle suggests a hepatic vein, IVC or aberrant arterial source.`,
        },
      ],
    },
    {
      title: `Clinical Evaluation of a Patient with a Liver Mass`,
      content: `The aim of the clinical assessment is to answer three questions: what is the lesion likely to be, is the background liver normal or diseased, and is the patient fit for treatment. Many benign lesions and early cancers are found incidentally; symptoms usually mean a large or complicated lesion.`,
      subsections: [
        {
          title: `History`,
          content: `- **Symptoms of the mass**: right upper quadrant pain or dragging discomfort, early satiety, a visible or palpable lump, shoulder tip pain from diaphragmatic irritation.
- **Systemic features**: weight loss, anorexia and fever are common with HCC and metastases; a sudden worsening of a known cirrhotic's condition (new ascites, encephalopathy, variceal bleed) may be the first sign of HCC.
- **Acute presentations**: sudden severe abdominal pain and collapse suggest rupture of HCC or adenoma with haemoperitoneum.
- **Risk factors for HCC**: hepatitis B or C, known cirrhosis, alcohol, family history of HCC, diabetes and obesity, aflatoxin exposure, blood transfusion or traditional scarification, injecting drug use.
- **Risk factors for adenoma**: oral contraceptive pill, anabolic steroids (bodybuilders), glycogen storage disease, obesity.
- **History of other cancers**: colorectal, breast, gastric, melanoma, neuroendocrine tumours; ask about altered bowel habit and rectal bleeding.
- **Paraneoplastic features of HCC**: hypoglycaemia, erythrocytosis, hypercalcaemia.
- **Fitness**: performance status, cardiorespiratory disease, previous abdominal surgery.`,
        },
        {
          title: `Examination`,
          content: `- **General**: wasting, pallor, jaundice, stigmata of chronic liver disease (palmar erythema, spider naevi, gynaecomastia, testicular atrophy, flapping tremor).
- **Abdomen**: hepatomegaly, its surface and edge; a hard, irregular, nodular liver suggests malignancy. An **arterial bruit** or friction rub over the liver is a classic sign of HCC. Look for splenomegaly, ascites and caput medusae (portal hypertension).
- **Rectal examination and breast examination** in a patient with suspected metastases.
- **Lymph nodes**: left supraclavicular (Virchow's) node.
- **Performance status** using the Eastern Cooperative Oncology Group (ECOG) scale, which enters directly into BCLC staging.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations serve three purposes: to characterise the lesion, to stage the disease, and to assess the function and volume of the liver that will remain. In a well-equipped centre the cornerstone is high-quality multiphase cross-sectional imaging reviewed in a multidisciplinary team (MDT) meeting.`,
      subsections: [
        {
          title: `Blood tests and tumour markers`,
          content: `- **Full blood count**: anaemia, thrombocytopenia (a platelet count below 100 × 10⁹/L is a surrogate for portal hypertension), leucocytosis in abscess.
- **Liver function tests and coagulation**: bilirubin, albumin and INR enter the Child-Pugh and MELD scores.
- **Renal function, glucose, calcium**.
- **Viral serology**: HBsAg, HBeAg, HBV DNA, anti-HCV and HCV RNA, HIV.
- **Alpha-fetoprotein (AFP)**: raised in roughly half to two-thirds of HCCs. Values persistently above about 400 ng/mL in an at-risk patient with a liver mass strongly suggest HCC, but AFP is also raised in active hepatitis, pregnancy, germ cell tumours and hepatoblastoma. A normal AFP does not exclude HCC, and AFP is no longer used alone for diagnosis. It is valuable for prognosis and follow-up, and AFP above 1000 ng/mL is an adverse feature for transplantation.
- **CEA** for colorectal metastases and **CA 19-9** for cholangiocarcinoma (CA 19-9 is falsely raised by cholangitis and biliary obstruction, and absent in Lewis antigen-negative individuals).
- **Chromogranin A** and 24-hour urinary 5-HIAA for neuroendocrine metastases.
- **Amoebic serology and hydatid serology** where these are in the differential diagnosis.`,
        },
        {
          title: `Ultrasound and contrast-enhanced ultrasound`,
          content: `Ultrasound is the first test in most patients and is the recommended surveillance test for HCC. It distinguishes cystic from solid lesions, shows bile duct dilatation, ascites and portal vein thrombosis, and with Doppler shows vascularity. Its limitations are operator dependence, obesity, and poor sensitivity for small nodules in a coarse cirrhotic liver.

**CEUS** uses microbubble contrast and shows arterial enhancement and washout in real time. It is particularly useful for characterising haemangioma (peripheral nodular enhancement with centripetal fill-in) and FNH (spoke-wheel arterial pattern), and in experienced hands for HCC. Intrahepatic cholangiocarcinoma also washes out on CEUS, so CEUS alone is less specific for HCC than CT or MRI.`,
        },
        {
          title: `Multiphase CT and MRI`,
          content: `A **liver protocol CT** includes a non-contrast phase, a late arterial phase (about 35–40 seconds after injection), a portal venous phase (about 70 seconds) and a delayed phase (3–5 minutes). Single-phase portal venous CT, the default for general abdominal imaging, misses arterial phase hyperenhancement and cannot diagnose HCC.

**MRI** offers better soft-tissue contrast, diffusion-weighted imaging and, with hepatobiliary contrast agents such as gadoxetate, a hepatobiliary phase in which lesions containing functioning hepatocytes and biliary drainage (such as FNH) retain contrast while HCC, adenoma (most subtypes) and metastases appear dark. MRI is the best single test for characterising indeterminate lesions and for detecting small metastases.

| Lesion | Arterial phase | Portal venous and delayed phases | Other features |
|---|---|---|---|
| Haemangioma | Peripheral, nodular, discontinuous enhancement | Progressive centripetal fill-in, follows blood pool | Very bright on T2 MRI ("light bulb") |
| FNH | Intense uniform enhancement | Becomes isodense; central scar enhances late | Retains hepatobiliary agent |
| Hepatocellular adenoma | Variable, often heterogeneous enhancement | Variable; may show haemorrhage or fat | Subtype-specific MRI features |
| HCC | Non-rim arterial phase hyperenhancement | Washout, enhancing capsule | Portal vein tumour thrombus, mosaic pattern |
| Colorectal metastasis | Rim enhancement or hypovascular | Hypodense target lesion | Often multiple, CEA raised |
| Neuroendocrine metastasis | Intense hypervascular | Washout or iso | Positive on somatostatin receptor imaging |
| Intrahepatic cholangiocarcinoma | Rim enhancement | Progressive delayed central enhancement (fibrosis) | Capsular retraction, peripheral duct dilatation |`,
        },
        {
          title: `LI-RADS and the non-invasive diagnosis of HCC`,
          content: `In a patient at high risk (cirrhosis, chronic HBV, or previous HCC), HCC can be diagnosed without biopsy when a nodule of 10 mm or more shows non-rim **arterial phase hyperenhancement** followed by **washout** in the portal venous or delayed phase, with or without an enhancing capsule and threshold growth. This combination reflects the shift from portal to arterial blood supply as a dysplastic nodule becomes HCC.

The American College of Radiology **Liver Imaging Reporting and Data System (LI-RADS)** standardises reports in at-risk patients:

| Category | Meaning | Usual action |
|---|---|---|
| LR-1 | Definitely benign | Return to routine surveillance |
| LR-2 | Probably benign | Surveillance, consider repeat imaging |
| LR-3 | Intermediate probability of malignancy | Repeat or alternative imaging in 3–6 months |
| LR-4 | Probably HCC | MDT discussion; repeat imaging, alternative imaging or biopsy |
| LR-5 | Definitely HCC | Treat as HCC without biopsy |
| LR-M | Probably or definitely malignant, not HCC specific | Biopsy usually needed (consider cholangiocarcinoma) |
| LR-TIV | Tumour in vein | Treat according to staging |

LI-RADS does not apply to patients without cirrhosis or chronic HBV, or to children. Guidelines differ on one important point: AASLD and LI-RADS accept the non-invasive diagnosis in chronic HBV carriers without cirrhosis, whereas the EASL 2018 guideline restricts it to patients with cirrhosis and recommends biopsy in the non-cirrhotic liver. In practice, when the liver is not cirrhotic or the imaging is atypical, obtain tissue.`,
        },
        {
          title: `When to biopsy, and when not to`,
          content: `Percutaneous biopsy carries risks of bleeding, of tumour seeding along the needle track (generally reported as uncommon, in the order of a few per cent or less for HCC) and of a false-negative result. The guiding principles are:

- **Do not biopsy** a lesion that is clearly resectable and whose imaging is typical of a malignancy that would be resected anyway, such as a solitary colorectal metastasis in a patient with known colorectal cancer.
- **Do not biopsy** a lesion with classical imaging features of haemangioma; it is unnecessary and may bleed.
- **Do not biopsy** a suspected hydatid cyst because of the risk of anaphylaxis and dissemination.
- **Do biopsy** when the diagnosis would change management: LR-4 or LR-M lesions, HCC in a non-cirrhotic liver when imaging is atypical, suspected cholangiocarcinoma or lymphoma before chemotherapy, unknown primary, and before systemic therapy for HCC when no tissue has ever been obtained (increasingly needed for molecular studies and trials).
- Use a coaxial technique, pass the needle through a cuff of normal liver, and correct coagulopathy beforehand.`,
        },
        {
          title: `Assessing liver function and reserve`,
          content: `The **Child-Pugh score** remains the most widely used bedside measure of hepatic reserve.

| Parameter | 1 point | 2 points | 3 points |
|---|---|---|---|
| Bilirubin (µmol/L) | Below 34 | 34–50 | Above 50 |
| Albumin (g/L) | Above 35 | 28–35 | Below 28 |
| INR | Below 1.7 | 1.7–2.3 | Above 2.3 |
| Ascites | None | Mild or controlled | Moderate to severe |
| Encephalopathy | None | Grade 1–2 | Grade 3–4 |

Class A is 5–6 points, class B 7–9 points and class C 10–15 points. Major resection is generally confined to Child-Pugh A patients; limited resection may be considered in selected Child-Pugh B7 patients in expert centres; Child-Pugh C is a contraindication to resection.

Other measures:

- **MELD score** (bilirubin, INR, creatinine, with sodium in MELD-Na) predicts mortality after resection; a MELD above about 9–10 is associated with higher risk.
- **Clinically significant portal hypertension** is defined as a hepatic venous pressure gradient (HVPG) of 10 mmHg or more. Surrogates are oesophageal varices, splenomegaly with a platelet count below 100 × 10⁹/L, or a raised liver stiffness on transient elastography. Portal hypertension predicts decompensation after resection.
- **ALBI grade** (albumin-bilirubin) is an objective alternative to Child-Pugh that avoids subjective ascites and encephalopathy grading.
- **Indocyanine green (ICG) clearance**, used widely in Asia; the retention rate at 15 minutes (ICG-R15) guides the safe extent of resection in the Makuuchi criteria.`,
        },
        {
          title: `Future liver remnant volumetry`,
          content: `The **future liver remnant (FLR)** is the volume of liver that will remain after resection, measured on CT by outlining it slice by slice and expressed as a percentage of the total functional (non-tumorous) liver volume or of a standardised volume calculated from body surface area. Widely used minimum thresholds are:

| Background liver | Minimum standardised FLR |
|---|---|
| Normal liver | About 20% |
| After prolonged chemotherapy, steatosis or cholestasis | About 30% |
| Compensated cirrhosis (Child-Pugh A, no significant portal hypertension) | About 40% |

When the predicted FLR is inadequate, it can be increased by **portal vein embolisation (PVE)** of the side to be resected, which diverts portal flow and causes hypertrophy of the remnant over 3–6 weeks; by **two-stage hepatectomy**; or by **ALPPS** (associating liver partition and portal vein ligation for staged hepatectomy). Combined portal and hepatic vein embolisation (liver venous deprivation) is a newer technique that produces faster hypertrophy in specialist centres. The degree of hypertrophy after PVE is itself a test of regenerative capacity: a liver that fails to grow should not be resected. Many centres also calculate the **kinetic growth rate** (the gain in standardised FLR per week after PVE); a rate below about 2% per week has been associated with a higher risk of liver failure even when the final FLR reaches the threshold.`,
        },
      ],
    },
    {
      title: `Benign Liver Tumours`,
      content: `Benign lesions are far more common than malignant ones in the healthy liver. The surgeon's main role is to make a confident diagnosis without biopsy and to avoid unnecessary operations. Resection is indicated only for a small number of situations: risk of bleeding or malignant change (selected adenomas), genuine symptoms clearly attributable to the lesion, or diagnostic uncertainty that cannot be resolved by imaging or biopsy.`,
      subsections: [
        {
          title: `Haemangioma`,
          content: `Cavernous haemangioma is the **most common benign liver tumour**, found in several per cent of adults in imaging and autopsy series and more often in women. It is a vascular malformation of endothelium-lined spaces fed by the hepatic artery.

- **Diagnosis** is by imaging: hyperechoic, well-defined lesion on ultrasound; peripheral nodular discontinuous enhancement with centripetal fill-in on CT, CEUS or MRI; markedly bright on T2-weighted MRI. Biopsy is unnecessary and may cause haemorrhage.
- **Natural history**: most remain stable. Lesions are called giant haemangiomas above a size that varies between authors (from over 4 cm to over 10 cm), but size alone is not an indication for surgery. Spontaneous rupture is very rare.
- **Kasabach-Merritt syndrome** (consumptive coagulopathy with thrombocytopenia) is rare in adults with giant hepatic haemangioma.
- **Indications for treatment** are few: persistent symptoms convincingly due to the lesion after other causes have been excluded, rapid growth, compression of adjacent structures, Kasabach-Merritt syndrome, or diagnostic doubt.
- **Treatment of choice**, when needed, is **enucleation** along the plane of compressed liver around the lesion, which preserves parenchyma and causes less blood loss and fewer bile leaks than formal resection. Pregnancy and the oral contraceptive pill are not contraindicated in patients with a haemangioma.`,
        },
        {
          title: `Focal nodular hyperplasia`,
          content: `FNH is the **second most common benign solid liver lesion**, typically found in women aged 20–50 years. It is a hyperplastic response of hepatocytes to an anomalous artery, not a true neoplasm, and has **no malignant potential** and negligible bleeding risk.

- **Imaging**: homogeneous intense arterial enhancement, becomes isodense in later phases, a **central stellate scar** with a feeding artery (spoke-wheel pattern), and retention of hepatobiliary contrast on gadoxetate MRI, which distinguishes it from adenoma.
- **Management**: reassurance. No follow-up is needed once the diagnosis is secure. The oral contraceptive pill need not be stopped and pregnancy is safe.
- **Surgery** is reserved for the rare symptomatic lesion or when adenoma or fibrolamellar carcinoma cannot be excluded.`,
        },
        {
          title: `Hepatocellular adenoma`,
          content: `Hepatocellular adenoma (HCA) is an uncommon benign proliferation of hepatocytes, strongly associated with **oestrogen** (oral contraceptives), anabolic androgenic steroids, obesity and glycogen storage disease. Its two important complications are **haemorrhage** (intralesional or into the peritoneum) and **malignant transformation** to HCC.

Molecular subtyping has changed management:

| Subtype | Approximate share | Key features | Risk |
|---|---|---|---|
| HNF1α-inactivated | 30–40% | Intralesional fat, women, adenomatosis | Low risk of malignancy |
| Inflammatory | 40–50% | Obesity, alcohol, raised CRP, atoll sign on MRI | Bleeding; malignant if also β-catenin mutated |
| β-catenin exon 3 mutated | 10–20% | Men, androgens, glycogen storage disease | Highest risk of malignant transformation |
| Sonic hedgehog | Small minority | Obesity | Bleeding |
| Unclassified | Small minority | No specific features | Uncertain |

Management, broadly following the 2016 EASL guideline on benign liver tumours:

1. Stop the oral contraceptive pill or anabolic steroids and advise weight loss.
2. Resect any adenoma in a **man**, whatever its size, and any adenoma shown to be **β-catenin mutated**, because of the risk of malignancy.
3. In women, re-image after about six months off hormones; resect lesions that remain **5 cm or more** or that grow; smaller lesions can be followed with periodic imaging.
4. Treat an actively bleeding adenoma by resuscitation and **transarterial embolisation** where available, with delayed resection of a residual lesion; emergency hepatectomy in a shocked patient carries much higher mortality.
5. Multiple adenomas (adenomatosis) are managed according to the largest lesion; transplantation is reserved for exceptional cases.

Pregnancy is discussed in the section on special groups.`,
        },
        {
          title: `Cystic lesions of surgical importance`,
          content: `- **Simple cysts** are common, thin-walled and contain clear fluid. Treat only if symptomatic, by laparoscopic deroofing (fenestration); aspiration alone almost always recurs.
- **Polycystic liver disease** may cause massive hepatomegaly; options include fenestration, resection with fenestration, somatostatin analogues and, in extreme cases, transplantation.
- **Mucinous cystic neoplasm** (formerly biliary cystadenoma) occurs almost exclusively in women, shows septations, mural nodules and ovarian-type stroma, and is premalignant. It requires **complete resection**, never fenestration or aspiration.
- **Hydatid cyst** (Echinococcus granulosus) shows daughter cysts, floating membranes and calcification. Management depends on the stage: albendazole (commonly 400 mg orally twice daily, adjusted for weight in children) before and after intervention, percutaneous aspiration-injection-reaspiration (PAIR) for suitable cysts, or surgery with scolicidal protection of the operative field. Avoid spillage, which causes anaphylaxis and recurrence.`,
        },
      ],
    },
    {
      title: `Hepatocellular Carcinoma: Pathogenesis, Surveillance and Staging`,
      content: `HCC usually arises in a liver damaged by chronic inflammation and fibrosis, through a stepwise progression from regenerative nodule to low-grade and high-grade dysplastic nodule to early and then progressed HCC. Along this path the nodule loses its portal supply and acquires unpaired arteries, which is why arterial hyperenhancement and washout define the radiological diagnosis. Vascular invasion, first microscopic and then macroscopic portal vein tumour thrombus, marks the transition to aggressive disease and is the strongest pathological predictor of recurrence after surgery.`,
      subsections: [
        {
          title: `Risk factors`,
          content: `- **Cirrhosis of any cause**, the single strongest risk factor.
- **Chronic hepatitis B**, which is oncogenic even without cirrhosis; risk rises with high viral load, HBeAg positivity, male sex, older age, family history and coinfection with hepatitis D, C or HIV.
- **Chronic hepatitis C**, almost always through cirrhosis; risk persists after cure if cirrhosis is established.
- **Alcohol-related liver disease** and **MASLD**, with diabetes and obesity as independent risk factors.
- **Aflatoxin B1**, acting synergistically with HBV.
- **Haemochromatosis**, alpha-1 antitrypsin deficiency, tyrosinaemia and glycogen storage disease.

Antiviral treatment of HBV with nucleos(t)ide analogues such as **tenofovir disoproxil 300 mg orally once daily** or **entecavir 0.5 mg orally once daily** (in treatment-naive patients) reduces the risk of HCC and of recurrence after resection, and every patient with HBV-related HCC who is a candidate for treatment should receive antiviral therapy.`,
        },
        {
          title: `Surveillance of at-risk patients`,
          content: `Surveillance aims to detect HCC when it is small enough to be cured. International guidelines (EASL, AASLD) recommend **ultrasound every six months**, with or without AFP, for:

- All patients with cirrhosis who would be candidates for treatment.
- Non-cirrhotic HBV carriers at high risk, defined by age, sex, ethnicity, family history and viral activity. African HBV carriers are traditionally offered surveillance from a younger age than other groups.

A new nodule of 1 cm or more on surveillance ultrasound, or a rising AFP, triggers multiphase CT or MRI. Nodules under 1 cm are followed with ultrasound every 3–4 months, since most are not HCC and cannot be characterised reliably at that size. In Nigeria, most HCCs are still diagnosed outside surveillance, which is one of the main reasons so few are curable; surgeons should insist that every HBV carrier they encounter is linked to a hepatology or gastroenterology clinic.`,
        },
        {
          title: `BCLC staging and treatment allocation`,
          content: `HCC staging must account for the tumour, the liver and the patient. The **Barcelona Clinic Liver Cancer (BCLC)** system, endorsed by EASL and AASLD and updated in 2022, integrates tumour burden, liver function and ECOG performance status and links each stage to a recommended first-line treatment.

| BCLC stage | Definition | First-line treatment options |
|---|---|---|
| 0, very early | Single tumour 2 cm or less, preserved liver function, ECOG 0 | Ablation or resection (resection when portal pressure and bilirubin are normal); transplantation for selected patients with portal hypertension |
| A, early | Single tumour of any size, or up to 3 nodules each 3 cm or less; preserved liver function; ECOG 0 | Resection (no portal hypertension, adequate remnant), transplantation, ablation |
| B, intermediate | Multinodular disease beyond A; preserved liver function; ECOG 0 | Transplantation if within extended criteria, TACE for well-defined nodules, systemic therapy for diffuse infiltrative disease |
| C, advanced | Portal vein invasion and/or extrahepatic spread, preserved liver function, ECOG 0–2 (ECOG 1–2 alone also places a patient here) | Systemic therapy |
| D, terminal | End-stage liver function not eligible for transplant, or ECOG 3–4 | Best supportive care |

The 2022 update introduced **treatment stage migration**: when the recommended treatment for a stage is not feasible or fails, the next most effective option is offered. It also acknowledges that selected patients outside the strict stage, especially in Asian practice, may benefit from resection. The TNM (AJCC eighth edition) system describes pathological extent after resection but does not account for liver function and is less useful for treatment allocation.`,
        },
        {
          title: `Fibrolamellar carcinoma and other variants`,
          content: `**Fibrolamellar carcinoma** is a distinct variant affecting adolescents and young adults with **non-cirrhotic livers**, without viral or other risk factors and usually with normal AFP. It typically presents as a large solitary mass with a central calcified scar, which must be distinguished from FNH (whose scar does not calcify and which retains hepatobiliary contrast). It carries a characteristic DNAJB1-PRKACA gene fusion. Treatment is aggressive resection including regional lymphadenectomy, because nodal spread is common; outcomes after complete resection are better than for conventional HCC in cirrhosis, though recurrence is frequent.`,
        },
      ],
    },
    {
      title: `Treatment of Hepatocellular Carcinoma`,
      content: `Curative options for HCC are **resection, transplantation and ablation**. Palliative but life-prolonging options are **transarterial chemoembolisation (TACE)**, **transarterial radioembolisation (TARE)**, **stereotactic body radiotherapy** and **systemic therapy**. Decisions should be made in an MDT that includes a hepatobiliary surgeon, hepatologist, radiologist, interventional radiologist, oncologist and pathologist, because the best option depends as much on the liver as on the tumour.`,
      subsections: [
        {
          title: `Liver resection for HCC`,
          content: `Resection is the treatment of choice for a solitary HCC in a **non-cirrhotic liver** of any size, and for a solitary tumour in a **Child-Pugh A** cirrhotic liver with **no clinically significant portal hypertension**, normal bilirubin and an adequate FLR.

Selection criteria:

- ECOG performance status 0.
- Child-Pugh A, normal bilirubin, MELD under about 10.
- No clinically significant portal hypertension (HVPG below 10 mmHg or absence of its surrogates); limited resection may be considered when portal hypertension is mild in expert centres.
- FLR of at least 40% in cirrhosis, 20% in a normal liver.
- No extrahepatic disease. Limited macrovascular invasion (segmental or sectoral portal branch) may be resected in selected patients, particularly in Asian practice.

Technical principles:

- **Anatomical resection** of the tumour-bearing portal territory is preferred, because HCC spreads through portal venous branches to form satellite nodules.
- Aim for a clear margin; a wider margin (around 2 cm) has been associated with lower recurrence than a narrow one in randomised data from Asia, but parenchymal preservation is paramount in cirrhosis.
- Minimise blood loss and transfusion, which are associated with recurrence and complications.
- Laparoscopic resection reduces postoperative decompensation (ascites) in cirrhotic patients and is preferred for peripheral lesions in experienced hands.

Outcomes: five-year survival after resection in well-selected patients is commonly reported in the range of 50–70%, but **recurrence occurs in up to 70% at five years**, mostly new tumours arising in the diseased liver. Adjuvant antiviral therapy for HBV reduces recurrence. Recurrence can often be treated again by repeat resection, ablation or salvage transplantation.`,
        },
        {
          title: `Liver transplantation`,
          content: `Transplantation treats both the tumour and the underlying cirrhosis, and gives the best long-term results for patients with early HCC and impaired liver function or portal hypertension. The landmark study by Mazzaferro and colleagues (1996) defined the **Milan criteria**:

- A single tumour of 5 cm or less, **or** up to three tumours each of 3 cm or less.
- No macrovascular invasion and no extrahepatic spread.

In that cohort, four-year overall survival was about 75%, and higher (about 85%) in patients whose explanted tumours met the criteria on final pathology, comparable to transplantation for non-malignant disease. Expanded criteria include the **UCSF criteria** (a single tumour up to 6.5 cm, or two to three tumours none above 4.5 cm with a total diameter not exceeding 8 cm), the **up-to-seven** criteria (the sum of the largest tumour diameter in centimetres and the number of tumours not exceeding seven), and composite scores that incorporate AFP. **Downstaging** with locoregional therapy to within Milan criteria, followed by transplantation, gives acceptable results in selected patients.

**Bridging therapy** (ablation or TACE) is used while patients wait for a graft to prevent progression beyond the criteria. Living donor liver transplantation expands access where deceased donation is limited. Liver transplantation is not yet routinely available in Nigeria, and the occasional patient who could benefit must be referred abroad, at great cost.`,
        },
        {
          title: `Local ablation`,
          content: `**Radiofrequency ablation (RFA)** and **microwave ablation (MWA)** destroy the tumour by heat, delivered percutaneously under ultrasound or CT guidance, laparoscopically or at open operation. They are first-line for **BCLC 0** tumours (2 cm or less) and are comparable to resection for tumours up to about 3 cm in several randomised trials, with fewer complications. Microwave ablation is less affected by the heat-sink effect of adjacent vessels and can treat larger zones.

- Ablation is less effective for tumours over 3 cm and for lesions adjacent to large vessels (heat sink), the gallbladder, bowel or main bile ducts (risk of injury).
- Percutaneous ethanol injection is cheap and widely available, and remains useful for small tumours where thermal ablation is unavailable, although it needs repeated sessions and has higher local recurrence.
- Irreversible electroporation and cryoablation are alternatives in special locations.`,
        },
        {
          title: `Transarterial and radiation therapies`,
          content: `Because HCC is supplied mainly by the hepatic artery, chemotherapy and embolic agents delivered into the feeding artery concentrate in the tumour while the non-tumorous liver is supplied by the portal vein.

- **Conventional TACE** delivers an emulsion of lipiodol and chemotherapy (commonly doxorubicin) followed by embolisation; **drug-eluting bead TACE** uses beads loaded with doxorubicin. TACE improves survival in BCLC B patients with preserved liver function compared with supportive care. Contraindications include decompensated liver disease, main portal vein thrombosis without collateral flow, and impaired renal function. **Post-embolisation syndrome** (pain, fever, nausea, raised transaminases) is common and self-limiting.
- **Bland transarterial embolisation** is the first-line treatment for a ruptured HCC or a bleeding adenoma.
- **TARE** (selective internal radiation therapy, SIRT) with yttrium-90 microspheres is an option for selected patients, including some with segmental portal vein invasion, and can induce hypertrophy of the contralateral liver ("radiation lobectomy").
- **Stereotactic body radiotherapy** is an alternative for small tumours unsuitable for ablation and for portal vein tumour thrombus.`,
        },
        {
          title: `Systemic therapy for advanced HCC`,
          content: `For BCLC C disease, and for BCLC B disease unsuitable for TACE, systemic therapy prolongs survival in patients with preserved liver function (Child-Pugh A) and good performance status.

| Regimen | Usual adult dosing | Key evidence |
|---|---|---|
| Atezolizumab plus bevacizumab | Atezolizumab 1200 mg IV plus bevacizumab 15 mg/kg IV, every 3 weeks | IMbrave150 (2020): superior overall survival to sorafenib |
| Durvalumab plus tremelimumab (STRIDE) | Single priming dose of tremelimumab with durvalumab, then durvalumab every 4 weeks | HIMALAYA (2022): superior to sorafenib |
| Sorafenib | 400 mg orally twice daily | SHARP (2008): first agent to prolong survival |
| Lenvatinib | 12 mg orally daily if 60 kg or more, 8 mg if under 60 kg | REFLECT (2018): non-inferior to sorafenib |

Immunotherapy combinations are now preferred first line where available and affordable, and further combinations (for example nivolumab plus ipilimumab) have since shown benefit over a tyrosine kinase inhibitor in phase 3 trials. Patients receiving bevacizumab must have **varices screened and treated** before starting, because of the bleeding risk. Second-line options include regorafenib, cabozantinib and ramucirumab (for AFP of 400 ng/mL or more). Guidelines differ on sequencing and are updated frequently. Cost is the major barrier in Nigeria, and many patients can access only sorafenib, if any systemic therapy. Adjuvant systemic therapy after resection or ablation is not standard: sorafenib failed in the STORM trial, and the early recurrence-free survival benefit of atezolizumab plus bevacizumab in the IMbrave050 trial was not sustained on longer follow-up.`,
        },
      ],
    },
    {
      title: `Colorectal Liver Metastases`,
      content: `About half of patients with colorectal cancer develop liver metastases, either at presentation (synchronous) or later (metachronous). Unlike metastases from most other primaries, **colorectal liver metastases (CRLM) can be cured by resection**: five-year survival after hepatectomy is commonly reported around 40–50%, and some patients survive ten years or more, compared with very few long-term survivors with chemotherapy alone. Surgery for CRLM is the most common indication for liver resection in Western practice and is increasingly relevant in Nigeria as colorectal cancer incidence rises.`,
      subsections: [
        {
          title: `The modern definition of resectability`,
          content: `Resectability is no longer defined by the number or size of metastases, or by a 1 cm margin. CRLM are considered **resectable** when all of the following can be achieved:

- **Complete (R0) resection** of all liver disease with a clear margin, even if narrow.
- Preservation of at least **two contiguous segments** with adequate inflow, outflow and biliary drainage.
- An adequate **FLR** (at least 20% in a normal liver, 30% after prolonged chemotherapy).
- **Control of the primary tumour** and of any extrahepatic disease, which is not an absolute contraindication when limited and treatable (for example a few resectable lung metastases).
- A patient fit for the operation.

Lesions that are not resectable at presentation may become resectable after chemotherapy (**conversion therapy**), and every patient with CRLM should be discussed by a liver MDT rather than being labelled inoperable by a non-specialist.`,
        },
        {
          title: `Prognostic scoring`,
          content: `The **Fong clinical risk score** (1999) assigns one point for each of five adverse factors:

| Factor | Adverse finding |
|---|---|
| Primary tumour nodal status | Node-positive |
| Disease-free interval from primary to metastases | Less than 12 months |
| Number of liver metastases | More than one |
| Preoperative CEA | Above 200 ng/mL |
| Size of largest metastasis | Above 5 cm |

A score of 0–2 predicts a favourable outcome; 3–5 predicts a high risk of recurrence, and such patients are often offered chemotherapy first to test tumour biology. Newer scores add **RAS and BRAF mutation** status: BRAF V600E and RAS mutations predict earlier recurrence and poorer survival after resection.`,
        },
        {
          title: `Synchronous disease and the timing of surgery`,
          content: `When the primary and the liver metastases present together, three strategies are used:

1. **Classical (bowel-first) approach**: resect the primary, give chemotherapy, then resect the liver. Preferred when the primary is symptomatic (obstruction, bleeding, perforation).
2. **Simultaneous resection** of the primary and the liver at one operation: suitable when the primary resection is straightforward (for example a right hemicolectomy) and the liver resection is minor; combining a major hepatectomy with a low anterior resection increases morbidity.
3. **Liver-first (reverse) approach**: chemotherapy, then liver resection, then treatment of the primary. Useful when the liver disease is extensive and is the main threat to life, especially with rectal cancer, where chemoradiotherapy for the primary can be given during the interval.

No strategy has been proven superior in randomised trials; the choice depends on symptoms, the relative burden of disease and local expertise.`,
        },
        {
          title: `Perioperative chemotherapy and liver injury`,
          content: `The EORTC 40983 (EPOC) trial (Nordlinger and colleagues, 2008) randomised patients with up to four resectable CRLM to surgery alone or to perioperative FOLFOX4 (six cycles before and six after surgery). Chemotherapy improved progression-free survival, although a later analysis did not show a significant overall survival difference. Practice varies: some centres give perioperative chemotherapy to all, others resect upfront and give adjuvant chemotherapy, especially for low-risk disease. For unresectable disease, doublet or triplet chemotherapy combined with anti-EGFR antibodies (in RAS wild-type, left-sided primaries) or bevacizumab achieves conversion in a proportion of patients. Biologics do not help every setting: in the New EPOC trial, adding cetuximab to perioperative chemotherapy for **resectable** KRAS wild-type CRLM shortened progression-free survival, so anti-EGFR antibodies are reserved for conversion of unresectable disease.

Chemotherapy is not harmless to the liver:

- **Oxaliplatin** causes sinusoidal obstruction syndrome ("blue liver"), with increased bleeding and post-hepatectomy morbidity.
- **Irinotecan** causes steatohepatitis ("yellow liver"), associated with increased post-hepatectomy mortality in obese patients.
- **Bevacizumab** impairs wound healing and liver regeneration; it is stopped at least about six weeks before major surgery.
- Prolonged chemotherapy (more than about six cycles) raises complication rates, so resection should be performed as soon as the disease becomes resectable.
- **Disappearing metastases**: lesions that vanish on imaging after chemotherapy often contain viable tumour. Mark them (fiducial or ablation planning) before treatment and resect their sites where possible, because many recur if left.`,
        },
        {
          title: `Techniques for extensive bilobar disease`,
          content: `- **Parenchyma-sparing resections**: multiple wedge or segmental resections guided by intraoperative ultrasound preserve liver volume and allow repeat hepatectomy for recurrence.
- **Combined resection and ablation**: ablate small deep lesions in the remnant and resect the rest.
- **Two-stage hepatectomy**: clear the FLR of tumour at the first operation (usually the left liver), perform right portal vein embolisation or ligation, then perform the major resection after hypertrophy; about a quarter to a third of patients do not complete the second stage because of progression.
- **ALPPS**: portal vein ligation combined with in situ splitting of the liver at the first operation produces rapid hypertrophy within 1–2 weeks, but at the cost of higher morbidity and mortality than conventional two-stage approaches. It is used in highly selected patients in specialist centres.
- **Repeat hepatectomy** for recurrent CRLM achieves survival similar to the first resection in selected patients.`,
        },
        {
          title: `Non-colorectal liver metastases`,
          content: `- **Neuroendocrine tumour metastases**: resection, including debulking when most of the tumour burden can be removed (traditionally at least 90%, though some centres now accept a lower threshold of about 70%), relieves carcinoid syndrome and prolongs survival in selected patients. Somatostatin analogues, peptide receptor radionuclide therapy, ablation and embolisation are also used, and transplantation is an option in highly selected cases.
- **Non-colorectal, non-neuroendocrine metastases** (breast, gastric, renal, melanoma, sarcoma, gastrointestinal stromal tumour): resection is considered only for isolated, stable disease after systemic therapy, after a long disease-free interval and with no extrahepatic disease, and only after MDT discussion. Most such patients are not surgical candidates.`,
        },
      ],
    },
    {
      title: `Intrahepatic Cholangiocarcinoma and Other Primary Malignancies`,
      content: `Cholangiocarcinoma arising within the liver parenchyma (intrahepatic) behaves differently from perihilar (Klatskin) and distal tumours, which are covered in other library articles on biliary malignancy. Intrahepatic cholangiocarcinoma (iCCA) is the second most common primary liver malignancy. Risk factors include primary sclerosing cholangitis, hepatolithiasis, choledochal cysts, liver fluke infestation in East Asia, viral hepatitis and cirrhosis, but most patients have none.`,
      subsections: [
        {
          title: `Diagnosis and staging of iCCA`,
          content: `- Typically a large mass in a non-cirrhotic liver with **rim arterial enhancement and progressive delayed central enhancement**, capsular retraction and peripheral bile duct dilatation; satellite nodules and lymphadenopathy are common.
- CA 19-9 may be raised; CEA occasionally.
- **Biopsy** is required to distinguish iCCA from metastatic adenocarcinoma when no other primary is evident, and upper and lower GI endoscopy and breast and gynaecological assessment are needed to exclude a primary elsewhere.
- Staging CT of the chest, abdomen and pelvis; PET-CT may help detect nodal and distant disease.`,
        },
        {
          title: `Treatment of iCCA`,
          content: `- **Resection with a clear margin and portal (hepatoduodenal) lymphadenectomy** is the only potentially curative option. Lymphadenectomy is both staging and therapeutic; at least six nodes are recommended for adequate staging.
- Major hepatectomy is often needed because tumours are large and central at presentation, so FLR assessment and PVE are frequently required.
- **Adjuvant capecitabine** for six months after resection is supported by the BILCAP trial.
- Advanced disease is treated with **gemcitabine and cisplatin**, now combined with an immune checkpoint inhibitor (durvalumab, TOPAZ-1). Molecular profiling identifies targetable alterations (FGFR2 fusions, IDH1 mutations) in a proportion of patients.
- Five-year survival after resection is commonly reported around 25–40%, and recurrence is common.`,
        },
        {
          title: `Rare primary malignancies`,
          content: `- **Angiosarcoma**: associated historically with vinyl chloride, arsenic and thorotrast; aggressive, haemorrhagic, poor prognosis.
- **Epithelioid haemangioendothelioma**: multifocal, peripheral, often with capsular retraction; intermediate behaviour; transplantation is effective for unresectable disease.
- **Primary hepatic lymphoma**: treated with chemotherapy; resection is rarely needed, which is why biopsy of an atypical mass matters.
- **Undifferentiated embryonal sarcoma**: children aged 6–10 years, treated with chemotherapy and resection.`,
        },
      ],
    },
    {
      title: `Principles and Conduct of Liver Resection`,
      content: `Mortality after elective hepatectomy in specialist centres is now low (a few per cent or less for major resections in normal livers) because of better selection, anaesthesia and technique. The principles that follow apply whether the operation is open or minimally invasive.`,
      subsections: [
        {
          title: `Preoperative preparation`,
          content: `- **MDT decision** documenting the indication, planned resection and FLR.
- **Optimise the patient**: nutrition, glycaemic control, cessation of alcohol and smoking, antiviral therapy for HBV, correction of anaemia.
- **Biliary drainage** of the FLR before major hepatectomy in a jaundiced patient (bilirubin significantly raised), most often for perihilar cholangiocarcinoma; resecting a cholestatic liver increases liver failure.
- **Crossmatch blood** and arrange cell salvage where available (avoid cell salvage in cancer surgery unless a leucocyte filter is used and local policy allows).
- **Thromboprophylaxis**, antibiotic prophylaxis at induction, and an enhanced recovery (ERAS) pathway.
- **Informed consent** including bleeding, bile leak, liver failure, conversion, and the possibility that the tumour proves unresectable.`,
        },
        {
          title: `Anaesthesia and low central venous pressure`,
          content: `- Maintain a **low central venous pressure** (commonly a target below about 5 mmHg; definitions vary between centres) during parenchymal transection through fluid restriction, reverse Trendelenburg (head-up) tilt, and vasodilators or diuretics where needed, then restore volume once haemostasis is secured. This reduces back-bleeding from hepatic veins and is one of the most effective measures to reduce blood loss.
- Low CVP increases the risk of **air embolism** from an opened hepatic vein; recognise a sudden fall in end-tidal CO2 and blood pressure, flood the field, tilt head down (Trendelenburg, with left side down if possible) and close the venotomy.
- Arterial line, central venous access, adequate large-bore peripheral access, warming, and epidural or other regional analgesia according to coagulation status.`,
        },
        {
          title: `Operative steps of a hepatectomy`,
          content: `1. **Incision**: a right subcostal incision extended vertically in the midline (J-shaped or Makuuchi incision), a bilateral subcostal (rooftop) incision, or an upper midline incision for left-sided resections. Use a fixed costal retractor.
2. **Laparotomy and staging**: inspect the peritoneum, nodes and the whole liver; exclude extrahepatic disease that would change the plan.
3. **Intraoperative ultrasound (IOUS)**: mandatory. It identifies additional lesions, defines the relationship of the tumour to hepatic veins and portal pedicles, and marks the transection line.
4. **Mobilisation**: divide the falciform, triangular and coronary ligaments; for right-sided resections rotate the liver to the left and ligate short hepatic veins on the IVC. The anterior approach or hanging manoeuvre avoids rotating a large tumour.
5. **Inflow control**: either extrahepatic hilar dissection, ligating the hepatic artery and portal vein branch to the side being removed, or the intrahepatic Glissonian pedicle approach. A demarcation line appears on the liver surface.
6. **Intermittent Pringle manoeuvre** when needed, typically 15 minutes of clamping followed by 5 minutes of reperfusion. Intermittent clamping is better tolerated than continuous clamping, and cumulative times of an hour or more are generally safe in a normal liver; the cirrhotic or chemotherapy-injured liver tolerates less, so keep total ischaemia as short as possible.
7. **Outflow control**: isolate the hepatic vein extrahepatically where safe, or divide it within the parenchyma with a vascular stapler near the end of transection.
8. **Parenchymal transection** along the planned line using crush-clamp technique, ultrasonic dissector (CUSA), water jet, bipolar or energy sealing devices, with clips or ties for larger structures and staplers for major pedicles and veins.
9. **Haemostasis and bile leak check** of the raw surface; some surgeons inject saline or methylene blue through the cystic duct to reveal leaks.
10. **Closure**: drains are not routinely required after uncomplicated resections and are used selectively. Record segments removed, margin status and blood loss.`,
        },
        {
          title: `Minimally invasive liver surgery`,
          content: `Laparoscopic and robotic hepatectomy have become standard for many resections in experienced centres. Laparoscopic left lateral sectionectomy and resections of anterolateral segments (II, III, IVb, V, VI) are the easiest; posterosuperior segments and major hepatectomies are more difficult. Benefits include less blood loss, shorter stay, less pain and, in cirrhosis, less postoperative ascites, with comparable oncological outcomes in randomised and matched studies (for example the OSLO-COMET trial for CRLM). Difficulty scores such as the Iwate criteria guide case selection during the learning curve.`,
        },
      ],
    },
    {
      title: `Complications of Liver Surgery and Their Management`,
      content: `Complications after hepatectomy are common, especially after major resection and in a diseased liver. Prompt recognition and a low threshold for imaging save lives.

| Complication | Typical timing | Key features | Management |
|---|---|---|---|
| Haemorrhage | First 24–48 hours | Tachycardia, falling Hb, blood in drain | Correct coagulopathy; return to theatre or angioembolisation |
| Post-hepatectomy liver failure | From the third to fifth postoperative day | Rising bilirubin and INR, ascites, encephalopathy | Organ support, exclude treatable causes |
| Bile leak | Days to weeks | Bile in drain, collection, fever | Drainage, ERCP with stent, rarely reoperation |
| Perihepatic collection or abscess | Second week | Fever, pain, raised inflammatory markers | Percutaneous drainage, antibiotics |
| Pleural effusion | Early | Reactive, especially after right resections | Physiotherapy, aspiration if large |
| Ascites | Early | Especially in cirrhosis | Diuretics, albumin, salt restriction |
| Hypophosphataemia | First days | Regeneration consumes phosphate | Replace intravenously |
| Venous thromboembolism | Any time | A raised INR after hepatectomy does not protect against thrombosis | Prophylaxis from the first postoperative day |`,
      subsections: [
        {
          title: `Post-hepatectomy liver failure`,
          content: `Post-hepatectomy liver failure (PHLF) is the leading cause of death after major hepatectomy. The **International Study Group of Liver Surgery (ISGLS)** defines it as an increased INR and hyperbilirubinaemia on or after the **fifth postoperative day**, graded by its clinical consequences:

| ISGLS grade | Definition |
|---|---|
| A | Abnormal laboratory values only; no change in clinical management |
| B | Deviation from the normal course needing non-invasive treatment (fresh frozen plasma, albumin, diuretics) |
| C | Requiring invasive treatment: ventilation, dialysis, vasopressors, or rescue transplantation |

The **50-50 criteria** of Balzan and colleagues (prothrombin time below 50%, roughly INR above 1.7, and bilirubin above 50 µmol/L on the fifth postoperative day) predict a high mortality. A peak bilirubin above about 120 µmol/L is another widely used predictor.

**Prevention** is everything: adequate FLR, PVE when needed, avoidance of resection in portal hypertension, minimising blood loss and ischaemia, and avoiding prolonged chemotherapy.

**Management**: exclude and treat reversible causes (sepsis, bile leak, outflow obstruction, portal vein thrombosis on Doppler ultrasound, bleeding, drugs); support the circulation, kidneys and nutrition; give lactulose for encephalopathy; correct glucose and phosphate; avoid sedatives and nephrotoxins; and in a transplant centre, consider rescue transplantation.`,
        },
        {
          title: `Bile leak and haemorrhage`,
          content: `**Bile leak** is graded by the ISGLS according to its management (A: no change in management; B: needs intervention without relaparotomy, such as percutaneous drainage or ERCP; C: needs relaparotomy). Most leaks arise from small ducts on the raw surface and close with drainage. Persistent high-output leaks suggest a leak from a major duct or from an isolated segment; ERCP with sphincterotomy and stenting lowers the pressure gradient and promotes closure.

**Postoperative haemorrhage** in the first hours is usually surgical and needs return to theatre if the patient is unstable; later bleeding from a pseudoaneurysm is managed by angioembolisation. Always correct coagulopathy, but remember that a modest INR rise after hepatectomy reflects lost synthetic function and does not protect against thrombosis.`,
        },
        {
          title: `Spontaneous rupture of a liver tumour`,
          content: `Rupture of HCC is more common in Africa and Asia than in the West and is a recognised presentation in Nigerian practice; it also occurs with hepatocellular adenoma and, rarely, metastases. It presents with sudden abdominal pain, distension and shock, often in a patient not previously known to have a tumour.

1. Resuscitate following damage control principles, with blood and correction of coagulopathy.
2. Confirm with ultrasound (free fluid) or CT if the patient is stable enough (haemoperitoneum, peripheral tumour with contrast extravasation).
3. **Transarterial embolisation** is the first-line haemostatic treatment where available.
4. Where embolisation is unavailable, or the patient is too unstable, perform laparotomy with **perihepatic packing** and haemostasis (suture plication, haemostatic agents, hepatic artery ligation as a last resort); emergency major resection in a shocked cirrhotic patient carries a very high mortality.
5. After stabilisation, restage the disease. Selected patients with good liver function can undergo **staged elective resection**, although peritoneal dissemination is a risk.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Age, pregnancy and comorbidity change both the differential diagnosis and the risk-benefit balance of treatment.`,
      subsections: [
        {
          title: `Children`,
          content: `Liver tumours are uncommon in children, and about two-thirds are malignant.

- **Hepatoblastoma** is the commonest primary liver malignancy in children, usually under 3 years of age, and is associated with prematurity, very low birth weight, Beckwith-Wiedemann syndrome and familial adenomatous polyposis. AFP is markedly raised and is the key tumour marker for response and relapse. Staging uses the **PRETEXT** system (number of liver sections involved, with annotation factors for vascular involvement, extrahepatic disease, rupture and metastases). Treatment is **cisplatin-based chemotherapy** followed by complete resection, or liver transplantation for unresectable disease confined to the liver. Overall survival in modern trials exceeds 80%, so early referral to a paediatric oncology and surgical centre is essential.
- **HCC in children** occurs in older children and adolescents, often on a background of HBV or metabolic disease, and has a poorer prognosis than hepatoblastoma.
- **Infantile hepatic haemangioma** presents in the first months of life with hepatomegaly, high-output cardiac failure or hypothyroidism (from tumour deiodinase); it is treated medically with propranolol, and most involute.
- **Mesenchymal hamartoma** is a benign cystic lesion of young children, treated by resection.
- Children tolerate major hepatectomy well, and the liver regenerates rapidly.`,
        },
        {
          title: `Pregnancy`,
          content: `- **Hepatocellular adenoma** may grow under the influence of pregnancy hormones and is at risk of rupture. Small adenomas (under 5 cm) are monitored with ultrasound during pregnancy. Larger adenomas are ideally treated before conception; when discovered in pregnancy, resection or embolisation is considered, preferably in the second trimester, after MDT discussion with obstetricians.
- **Haemangioma and FNH** are not contraindications to pregnancy.
- **HCC in pregnancy** is rare but occurs in HBV-endemic regions, and AFP is uninterpretable because it rises physiologically. MRI without gadolinium and ultrasound are the preferred imaging modalities. Resection can be performed in the second trimester; treatment must be individualised with the patient and the obstetric team.
- **Spontaneous hepatic haemorrhage in pregnancy** is more often due to HELLP syndrome and pre-eclampsia than to a tumour, and is managed in that context.
- Pregnant HBV carriers with high viral load should receive tenofovir in the third trimester to prevent vertical transmission, and every infant should receive the birth dose of HBV vaccine: this is the most powerful long-term prevention of HCC available.`,
        },
        {
          title: `The elderly and the frail`,
          content: `Chronological age alone is not a contraindication to liver resection; well-selected patients over 70 years achieve oncological outcomes similar to younger patients. However, the elderly have less physiological reserve, more cardiopulmonary disease and slower regeneration. Assess frailty, cognition and nutrition, consider parenchyma-sparing and laparoscopic approaches, and offer ablation or stereotactic radiotherapy as less invasive alternatives where they give comparable control.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `At UNTH and in most Nigerian centres, the surgeon who treats liver tumours works without some of the tools that international guidelines assume. Good outcomes are still possible if effort is concentrated where it makes the most difference.`,
      subsections: [
        {
          title: `Prevention and earlier diagnosis`,
          content: `- **HBV vaccination**, including the birth dose within 24 hours, is the most effective cancer-prevention intervention for HCC in Africa.
- **Screening for HBV and HCV** in adults, linkage to antiviral therapy, and six-monthly ultrasound surveillance of high-risk carriers can shift diagnosis to treatable stages. Ultrasound is cheap and widely available.
- **Aflatoxin reduction**: proper drying and storage of grains and groundnuts.
- Public and professional education to present early with right upper quadrant symptoms, and to avoid delays caused by herbal remedies and repeated non-specific treatment.`,
        },
        {
          title: `Making the diagnosis with limited imaging`,
          content: `- Insist on a properly timed **multiphase (triphasic) CT**; a single portal venous phase scan cannot diagnose HCC or haemangioma confidently. Work with radiologists to protocol scans correctly.
- **Ultrasound-guided core biopsy** is reasonable when multiphase imaging is unavailable or atypical and when the result will change treatment, provided coagulation is corrected.
- AFP, HBV and HCV serology, and assessment of liver function cost little and give much of the information needed for BCLC staging.
- Exclude **amoebic liver abscess** in every febrile patient with a liver mass; it is treatable with metronidazole and must not be resected or mistaken for an inoperable tumour.`,
        },
        {
          title: `Adapting treatment to available resources`,
          content: `- **Resection** of solitary HCC in Child-Pugh A patients and of CRLM is feasible in Nigerian teaching hospitals with careful selection, low CVP anaesthesia, intermittent Pringle manoeuvre and crush-clamp transection, which requires no expensive devices.
- Where volumetry software is unavailable, FLR can be estimated by manual outlining on CT slices, and resection planned conservatively.
- **Percutaneous ethanol injection** is a low-cost ablative option for small HCCs where thermal ablation is unavailable.
- **TACE** is available in a few Nigerian centres; establishing referral pathways matters.
- Systemic therapy is expensive; patients should be informed honestly of costs, benefits and alternatives. Access programmes, insurance and generic agents may help.
- For the many patients with advanced disease, **palliative care** is the main need: adequate analgesia including oral morphine, management of ascites, nutrition, psychological and spiritual support, and avoidance of futile, costly interventions.
- **Data**: a hospital liver tumour registry documenting presentation, treatment and outcomes is invaluable for audit and research, because reliable local figures remain scarce.`,
        },
      ],
    },
    {
      title: `Prognosis, Follow-up and Recurrence`,
      content: `Prognosis depends on tumour type, stage, liver function and treatment received.

| Condition and treatment | Approximate outcome reported in the literature |
|---|---|
| HCC within Milan criteria, transplanted | About 70–75% survival at 4–5 years |
| HCC, resection in well-selected patients | About 50–70% at 5 years, with recurrence in most |
| HCC, ablation of tumours 2 cm or less | Comparable to resection in selected series |
| HCC, intermediate stage with TACE | Median survival of a few years in selected trial populations |
| HCC, advanced, systemic therapy | Median survival of the order of 1–2 years in recent trials |
| HCC, untreated, late presentation in Africa | Median survival of a few months |
| Colorectal liver metastases, resected | About 40–50% at 5 years |
| Intrahepatic cholangiocarcinoma, resected | About 25–40% at 5 years |
| Hepatoblastoma, modern multimodal therapy | Above 80% overall survival |

These figures come from selected series in high-income settings and should not be quoted as local outcomes.`,
      subsections: [
        {
          title: `Follow-up after treatment`,
          content: `- **HCC**: multiphase CT or MRI and AFP every 3–4 months for the first two years, then every six months. Continue antiviral therapy and management of the underlying liver disease. Recurrence is treated again by resection, ablation, TACE or salvage transplantation according to the BCLC framework.
- **CRLM**: CEA and CT of the chest, abdomen and pelvis every 3–6 months for the first two to three years, then less often to five years; repeat resection of recurrence where feasible.
- **Benign lesions**: haemangioma and FNH need no follow-up once diagnosed confidently; adenomas under observation need periodic imaging until stable or regressed.`,
        },
      ],
    },
  ],

  keyPoints: [
    `In a non-cirrhotic liver, metastases are far more common than primary malignancy; in a cirrhotic liver or a chronic HBV carrier, a new solid nodule is HCC until proven otherwise.`,
    `Haemangioma is the most common benign liver tumour and FNH the second; both are diagnosed on imaging, need no biopsy, and rarely need treatment.`,
    `Hepatocellular adenoma risks bleeding and malignant change: stop hormones, resect in men, in β-catenin mutated lesions, and in women when 5 cm or larger after hormone withdrawal.`,
    `In at-risk patients, HCC is diagnosed without biopsy when a nodule of 1 cm or more shows arterial phase hyperenhancement and washout on multiphase CT or MRI (LI-RADS LR-5).`,
    `AFP is useful for prognosis and follow-up but is neither sensitive nor specific enough to diagnose HCC on its own.`,
    `BCLC staging integrates tumour burden, liver function and performance status, and links each stage to a recommended treatment.`,
    `Resection for HCC requires Child-Pugh A function, no clinically significant portal hypertension and an adequate FLR (about 40% in cirrhosis, 20% in a normal liver, 30% after chemotherapy).`,
    `The Milan criteria (one tumour up to 5 cm, or up to three tumours each up to 3 cm, with no vascular invasion or extrahepatic spread) select patients whose survival after transplantation matches that for benign disease.`,
    `Colorectal liver metastases are resectable when all disease can be removed with a clear margin, leaving two contiguous segments with adequate inflow, outflow, drainage and volume; five-year survival after resection is about 40–50%.`,
    `Portal vein embolisation, two-stage hepatectomy and ALPPS enlarge an inadequate remnant; failure of the liver to grow after PVE is itself a contraindication to resection.`,
    `Post-hepatectomy liver failure is the main cause of death after major hepatectomy; it is prevented by selection and volumetry, and predicted by the 50-50 criteria on the fifth postoperative day.`,
    `Ruptured HCC or adenoma is treated first by resuscitation and transarterial embolisation or perihepatic packing, not by emergency major resection.`,
    `In Nigeria, HBV vaccination at birth, antiviral treatment and ultrasound surveillance of carriers are the interventions most likely to reduce deaths from HCC.`,
  ],

  examTips: [
    `When asked to manage a liver mass, structure your answer around three questions: what is it, what is the state of the liver, and how much liver will remain. Examiners reward this framework.`,
    `Be able to draw the Couinaud segments and name the Brisbane 2000 resections; "right lobectomy" is outdated and loses marks in fellowship vivas.`,
    `Know the BCLC table, the Milan criteria and the FLR thresholds exactly; they are asked in almost every hepatobiliary viva.`,
    `In a short case or long case with hepatomegaly, always look for stigmata of chronic liver disease, listen for a hepatic bruit, examine for ascites and splenomegaly, and ask about HBV risk factors.`,
    `For colorectal liver metastases, state the modern definition of resectability rather than old rules about numbers of lesions or 1 cm margins, and mention the Fong score and RAS/BRAF status.`,
    `Mention amoebic liver abscess in the differential diagnosis of a liver mass in a Nigerian patient; examiners expect local relevance.`,
    `Define post-hepatectomy liver failure using the ISGLS definition and name the 50-50 criteria; describe prevention before treatment.`,
  ],

  clinicalPearls: [
    `A single portal venous phase CT cannot diagnose HCC; ask for a properly timed multiphase liver protocol before labelling a lesion indeterminate.`,
    `A tumour in a young man on anabolic steroids that looks like an adenoma should be resected: male sex and β-catenin mutation carry the highest risk of malignant change.`,
    `Never biopsy a lesion that looks like a haemangioma or a hydatid cyst, or a solitary resectable colorectal metastasis; the biopsy adds risk without changing management.`,
    `Thrombocytopenia with splenomegaly in a patient with HCC signals portal hypertension; resection of such a liver invites decompensation, so consider ablation or transplantation instead.`,
    `If bleeding continues during a Pringle manoeuvre, think of hepatic vein back-bleeding (lower the CVP) or an aberrant left hepatic artery in the lesser omentum.`,
    `Metastases that disappear on imaging after chemotherapy are rarely cured; mark them before treatment so their sites can be resected or ablated.`,
    `A cirrhotic patient whose ascites, encephalopathy or variceal bleeding suddenly worsens should be imaged for HCC and portal vein thrombosis.`,
    `In the child with an abdominal mass and a very high AFP, think of hepatoblastoma and refer early: chemotherapy before resection turns many unresectable tumours into curable ones.`,
  ],

  commonMistakes: [
    `Labelling a large HCC "inoperable" without assessing liver function, performance status and remnant volume, or without MDT discussion; some large solitary tumours in non-cirrhotic livers are resectable.`,
    `Resecting an HCC in a patient with Child-Pugh B cirrhosis or clinically significant portal hypertension because the tumour is technically removable, leading to fatal liver failure.`,
    `Relying on AFP alone, either to diagnose HCC when it is mildly raised from active hepatitis, or to exclude it when it is normal.`,
    `Operating on asymptomatic haemangiomas or FNH because of their size or because the patient is anxious, exposing them to unnecessary risk.`,
    `Mistaking an amoebic liver abscess for a necrotic tumour, or a hydatid cyst for a cystic tumour and puncturing it.`,
    `Giving prolonged chemotherapy beyond the point of resectability in colorectal liver metastases, causing sinusoidal obstruction or steatohepatitis that increases liver failure after hepatectomy.`,
    `Forgetting antiviral therapy for HBV-related HCC after resection, which increases recurrence and the risk of hepatitis flares.`,
    `Attempting emergency major hepatectomy for a ruptured HCC in a shocked cirrhotic patient instead of embolisation or packing.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD, eds. Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Jarnagin WR, ed. Blumgart's Surgery of the Liver, Biliary Tract and Pancreas. 6th ed. Philadelphia: Elsevier; 2017.`,
    `European Association for the Study of the Liver. EASL Clinical Practice Guidelines: Management of hepatocellular carcinoma. J Hepatol. 2018;69(1):182–236.`,
    `Reig M, Forner A, Rimola J, et al. BCLC strategy for prognosis prediction and treatment recommendation: the 2022 update. J Hepatol. 2022;76(3):681–693.`,
    `Singal AG, Llovet JM, Yarchoan M, et al. AASLD Practice Guidance on prevention, diagnosis, and treatment of hepatocellular carcinoma. Hepatology. 2023;78(6):1922–1965.`,
    `Llovet JM, Ricci S, Mazzaferro V, et al. Sorafenib in advanced hepatocellular carcinoma (SHARP). N Engl J Med. 2008;359(4):378–390.`,
    `Balzan S, Belghiti J, Farges O, et al. The "50-50 criteria" on postoperative day 5: an accurate predictor of liver failure and death after hepatectomy. Ann Surg. 2005;242(6):824–828.`,
    `European Association for the Study of the Liver. EASL Clinical Practice Guidelines on the management of benign liver tumours. J Hepatol. 2016;65(2):386–398.`,
    `Mazzaferro V, Regalia E, Doci R, et al. Liver transplantation for the treatment of small hepatocellular carcinomas in patients with cirrhosis. N Engl J Med. 1996;334(11):693–699.`,
    `Nordlinger B, Sorbye H, Glimelius B, et al. Perioperative chemotherapy with FOLFOX4 and surgery versus surgery alone for resectable liver metastases from colorectal cancer (EORTC Intergroup trial 40983): a randomised controlled trial. Lancet. 2008;371(9617):1007–1016.`,
    `Fong Y, Fortner J, Sun RL, Brennan MF, Blumgart LH. Clinical score for predicting recurrence after hepatic resection for metastatic colorectal cancer: analysis of 1001 consecutive cases. Ann Surg. 1999;230(3):309–318.`,
    `Rahbari NN, Garden OJ, Padbury R, et al. Posthepatectomy liver failure: a definition and grading by the International Study Group of Liver Surgery (ISGLS). Surgery. 2011;149(5):713–724.`,
    `Strasberg SM. Nomenclature of hepatic anatomy and resections: a review of the Brisbane 2000 system. J Hepatobiliary Pancreat Surg. 2005;12(5):351–355.`,
    `Finn RS, Qin S, Ikeda M, et al. Atezolizumab plus bevacizumab in unresectable hepatocellular carcinoma. N Engl J Med. 2020;382(20):1894–1905.`,
    `Yang JD, Mohamed EA, Aziz AOA, et al. Characteristics, management, and outcomes of patients with hepatocellular carcinoma in Africa: a multicountry observational study from the Africa Liver Cancer Consortium. Lancet Gastroenterol Hepatol. 2017;2(2):103–111.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 34-year-old woman has a 4 cm lesion in segment VI found on ultrasound done for dyspepsia. Multiphase CT shows peripheral nodular discontinuous enhancement in the arterial phase with progressive centripetal fill-in on delayed images. Liver function is normal. What is the most appropriate management?`,
      options: [
        `Percutaneous core biopsy to confirm the diagnosis`,
        `Laparoscopic enucleation`,
        `Reassurance with no further follow-up or treatment`,
        `Stop her oral contraceptive pill and repeat imaging in six months`,
        `Transarterial embolisation`,
      ],
      correctAnswer: 2,
      explanation: `These are the classic features of a cavernous haemangioma, the commonest benign liver tumour. A confident imaging diagnosis needs no follow-up, and an asymptomatic 4 cm lesion needs no treatment. Biopsy is unnecessary and risks haemorrhage. Enucleation is reserved for symptomatic lesions or diagnostic doubt. Stopping the oral contraceptive and re-imaging is the strategy for hepatocellular adenoma, not haemangioma. Embolisation is occasionally used for complicated giant haemangiomas, never for small incidental ones.`,
    },
    {
      id: 'q2',
      question: `A 42-year-old man with chronic hepatitis B and compensated cirrhosis has surveillance ultrasound showing a new 2.5 cm nodule. Multiphase MRI shows non-rim arterial phase hyperenhancement with washout in the portal venous phase and an enhancing capsule. AFP is 18 ng/mL. What is the most appropriate next step?`,
      options: [
        `Accept the diagnosis of HCC and proceed to staging and MDT treatment planning`,
        `Percutaneous biopsy because AFP is normal`,
        `Repeat MRI in three months to assess growth`,
        `Measure CA 19-9 to exclude cholangiocarcinoma before deciding`,
        `Start sorafenib while awaiting further tests`,
      ],
      correctAnswer: 0,
      explanation: `In a high-risk patient, a nodule of 1 cm or more with arterial phase hyperenhancement and washout is LI-RADS LR-5 and diagnostic of HCC without biopsy. A normal AFP does not exclude HCC, since many tumours do not secrete it. Delaying with repeat imaging risks progression of a potentially curable tumour. CA 19-9 adds little when imaging is typical of HCC. Sorafenib is for advanced disease and has no role in an early, potentially curable tumour.`,
    },
    {
      id: 'q3',
      question: `A 26-year-old male bodybuilder who has used anabolic steroids for three years has a 3.5 cm hepatic lesion. MRI and biopsy are consistent with hepatocellular adenoma, and immunohistochemistry shows β-catenin activation. What is the best management?`,
      options: [
        `Stop steroids and repeat MRI in six months`,
        `Annual ultrasound surveillance because the lesion is under 5 cm`,
        `Radiofrequency ablation only if it grows`,
        `Transarterial embolisation`,
        `Surgical resection`,
      ],
      correctAnswer: 4,
      explanation: `Adenomas in men and β-catenin mutated adenomas carry the highest risk of malignant transformation to HCC, so resection is recommended regardless of size. The 5 cm threshold and a six-month trial of hormone withdrawal apply to women with non-β-catenin adenomas. Surveillance alone leaves a premalignant lesion in place. Ablation is an alternative only for selected small lesions in poor surgical candidates. Embolisation is used mainly for bleeding adenomas, not as definitive treatment for one with malignant potential.`,
    },
    {
      id: 'q4',
      question: `A 55-year-old man with HBV cirrhosis has a single 4 cm HCC in segment VI. He is ECOG 0, bilirubin is normal and he is Child-Pugh class A with 5 points. Endoscopy shows grade 2 oesophageal varices and his platelet count is 72 × 10⁹/L with splenomegaly. Transplantation is not accessible. Which treatment is most appropriate?`,
      options: [
        `Right hemihepatectomy`,
        `TACE or ablation-based locoregional therapy chosen by the MDT`,
        `Atezolizumab plus bevacizumab`,
        `Best supportive care`,
        `Right portal vein embolisation followed by right hemihepatectomy`,
      ],
      correctAnswer: 1,
      explanation: `Varices, splenomegaly and thrombocytopenia indicate clinically significant portal hypertension, which predicts decompensation and death after resection, especially major hepatectomy. With transplantation unavailable, the BCLC algorithm directs him to locoregional therapy (ablation, possibly combined with TACE for a 4 cm lesion). PVE improves volume but not portal hypertension and would worsen it. Systemic therapy is for advanced disease. Supportive care alone would deny a well-functioning patient effective treatment.`,
    },
    {
      id: 'q5',
      question: `A 58-year-old man with alcohol-related cirrhosis has three HCC nodules measuring 2.8 cm, 2.0 cm and 1.5 cm, with no vascular invasion or extrahepatic disease. He has refractory ascites and a MELD score of 19, and you work where all options are available. Which treatment offers the best long-term outcome?`,
      options: [
        `Resection of all three nodules`,
        `TACE alone`,
        `Sorafenib`,
        `Radiofrequency ablation of all three nodules`,
        `Liver transplantation`,
      ],
      correctAnswer: 4,
      explanation: `He is within the Milan criteria (up to three nodules, none above 3 cm) but has decompensated cirrhosis. Transplantation treats both the cancer and the liver disease and gives survival comparable to non-malignant indications. Resection is contraindicated by decompensation. Ablation and TACE may serve as bridging therapy but leave the failing liver in place and risk further decompensation. Sorafenib requires preserved liver function and is for advanced-stage disease.`,
    },
    {
      id: 'q6',
      question: `A surgeon plans a right hemihepatectomy for a large colorectal metastasis in a patient who has received eight cycles of FOLFOX. CT volumetry shows the standardised future liver remnant (segments I–IV) is 22%. What is the most appropriate next step?`,
      options: [
        `Right portal vein embolisation and repeat volumetry after 3–6 weeks`,
        `Proceed with right hemihepatectomy because the remnant exceeds 20%`,
        `Abandon surgery and continue palliative chemotherapy indefinitely`,
        `Add bevacizumab and operate within one week`,
        `Perform a right trisectionectomy to obtain wider margins`,
      ],
      correctAnswer: 0,
      explanation: `After prolonged chemotherapy, the liver may have sinusoidal injury and a remnant of about 30% is recommended. At 22%, the risk of post-hepatectomy liver failure is high. Right PVE induces hypertrophy of the remnant and tests its capacity to regenerate. The 20% threshold applies only to a normal liver. Abandoning surgery denies a potential cure. Bevacizumab impairs regeneration and should be stopped weeks before surgery. A trisectionectomy would shrink the remnant further.`,
    },
    {
      id: 'q7',
      question: `A 50-year-old man had a sigmoid colectomy for a T3N1 cancer eight months ago. He now has three liver metastases, the largest 6 cm, and a CEA of 260 ng/mL. All three are technically resectable with an adequate remnant. Which statement about his management is most accurate?`,
      options: [
        `He is unresectable because he has more than one metastasis`,
        `He should undergo immediate hepatectomy without chemotherapy because his disease is technically resectable`,
        `His Fong score is 5, so chemotherapy before resection is reasonable to test tumour biology`,
        `He should be offered liver transplantation`,
        `A 1 cm margin is mandatory, so wedge resection is contraindicated`,
      ],
      correctAnswer: 2,
      explanation: `He scores on all five Fong factors: node-positive primary, disease-free interval under 12 months, more than one lesion, CEA above 200 ng/mL and largest lesion above 5 cm. A high score predicts early recurrence, and many MDTs give chemotherapy first to assess biology before committing to resection. Multiplicity alone does not make disease unresectable. Transplantation is not standard for CRLM outside trials. A clear margin of any width is acceptable, and parenchyma-sparing resection is encouraged.`,
    },
    {
      id: 'q8',
      question: `On the fifth day after an extended right hepatectomy, a 62-year-old patient has a bilirubin of 96 µmol/L, an INR of 2.1, new ascites and confusion. Doppler ultrasound shows patent vessels and no collection. What best describes this situation?`,
      options: [
        `Expected postoperative changes that need no action`,
        `A bile leak requiring ERCP`,
        `Portal vein thrombosis requiring thrombectomy`,
        `ISGLS grade A liver failure`,
        `Post-hepatectomy liver failure meeting the 50-50 criteria, with a high risk of death`,
      ],
      correctAnswer: 4,
      explanation: `Prothrombin time below 50% (INR above about 1.7) with bilirubin above 50 µmol/L on the fifth postoperative day meets the 50-50 criteria, which predict high mortality. With ascites and encephalopathy needing treatment, this is at least ISGLS grade B, not grade A, which has laboratory changes only. Doppler excludes portal vein thrombosis and ultrasound shows no collection to suggest bile leak. These values are never normal after hepatectomy and require active support and search for reversible causes.`,
    },
    {
      id: 'q9',
      question: `A 38-year-old Nigerian trader with known chronic hepatitis B collapses at the market with sudden severe abdominal pain. He has a pulse of 128/min, blood pressure 80/50 mmHg and a distended abdomen. Ultrasound shows free fluid and a 9 cm mass in segment VII. Interventional radiology is not available in the hospital that night. After resuscitation, what is the most appropriate surgical step?`,
      options: [
        `Emergency right hemihepatectomy`,
        `Diagnostic peritoneal lavage before deciding`,
        `Ultrasound-guided percutaneous ablation`,
        `Laparotomy with perihepatic packing and haemostasis, with staged definitive treatment later`,
        `Conservative management with blood transfusion and observation only`,
      ],
      correctAnswer: 3,
      explanation: `Spontaneous rupture of HCC is a recognised presentation in Africa. Transarterial embolisation is first-line, but when unavailable and the patient is unstable, damage control laparotomy with perihepatic packing and local haemostasis is the safest choice. Emergency major hepatectomy in a shocked patient with possible cirrhosis carries very high mortality. Diagnostic lavage adds nothing once ultrasound shows haemoperitoneum. Ablation cannot control active haemorrhage, and observation alone fails a patient in persistent shock.`,
    },
    {
      id: 'q10',
      question: `A 29-year-old woman has a 6 cm hepatic lesion. Gadoxetate-enhanced MRI shows uniform arterial enhancement, a central stellate scar, isointensity in later phases and retention of contrast in the hepatobiliary phase. She takes the oral contraceptive pill and wishes to become pregnant. What advice is most appropriate?`,
      options: [
        `Resection before pregnancy because of rupture risk`,
        `No treatment or follow-up; pregnancy and the oral contraceptive pill are safe`,
        `Stop the oral contraceptive pill and re-image in six months`,
        `Biopsy to exclude fibrolamellar carcinoma`,
        `Transarterial embolisation before conception`,
      ],
      correctAnswer: 1,
      explanation: `Uniform arterial enhancement, a central scar and retention of hepatobiliary contrast are diagnostic of focal nodular hyperplasia, which has no malignant potential and negligible bleeding risk. No follow-up is needed, and neither pregnancy nor hormonal contraception is contraindicated. Resection and embolisation are not indicated. Stopping the pill and re-imaging is appropriate for adenoma, which typically does not retain hepatobiliary contrast. Fibrolamellar carcinoma has a calcified scar and does not show this hepatobiliary retention.`,
    },
    {
      id: 'q11',
      question: `A 47-year-old woman with no liver disease has a 7 cm mass in segment IV with rim arterial enhancement, progressive delayed central enhancement, capsular retraction and dilated peripheral ducts. CA 19-9 is raised. Upper and lower endoscopy are normal. Biopsy confirms adenocarcinoma consistent with a biliary origin. Which operation is most appropriate if her remnant is adequate?`,
      options: [
        `Non-anatomical wedge resection without lymphadenectomy`,
        `Liver transplantation`,
        `Radiofrequency ablation`,
        `Neoadjuvant TACE followed by observation`,
        `Hepatectomy with a clear margin and portal lymphadenectomy`,
      ],
      correctAnswer: 4,
      explanation: `The imaging and biopsy indicate intrahepatic cholangiocarcinoma. The only potentially curative treatment is resection with a clear margin together with hepatoduodenal lymphadenectomy, which stages the disease and may be therapeutic; adjuvant capecitabine is then given. Wedge resection without nodal clearance under-stages and under-treats. Transplantation is not standard for iCCA outside protocols. Ablation is unsuitable for a 7 cm tumour, and TACE is not a curative treatment for resectable disease.`,
    },
    {
      id: 'q12',
      question: `During a right hemihepatectomy, brisk bleeding continues from the transection plane despite an effective Pringle manoeuvre. The anaesthetist reports a central venous pressure of 14 cmH2O. What is the most appropriate immediate action?`,
      options: [
        `Release the Pringle manoeuvre to allow reperfusion`,
        `Ligate the common hepatic artery`,
        `Ask the anaesthetist to lower the central venous pressure while compressing the plane`,
        `Transfuse fresh frozen plasma and continue transection`,
        `Convert to a left trisectionectomy`,
      ],
      correctAnswer: 2,
      explanation: `The Pringle manoeuvre controls arterial and portal inflow but not hepatic venous back-bleeding. A high central venous pressure distends the hepatic veins and is the most likely cause, so pressure should be applied while the CVP is lowered by fluid restriction, positioning and vasodilators. Releasing the clamp increases inflow bleeding. Hepatic artery ligation will not stop venous bleeding. Plasma does not address the mechanism, and a more extensive resection is inappropriate and dangerous.`,
    },
    {
      id: 'q13',
      question: `A 2-year-old boy presents with abdominal distension and a large right upper quadrant mass. Serum AFP is markedly raised for his age. CT shows a solitary heterogeneous mass occupying three sections of the liver without metastases. What is the most appropriate initial treatment?`,
      options: [
        `Cisplatin-based neoadjuvant chemotherapy followed by assessment for resection`,
        `Immediate right trisectionectomy`,
        `Propranolol and observation`,
        `Transarterial chemoembolisation`,
        `Radiotherapy to the liver`,
      ],
      correctAnswer: 0,
      explanation: `A large liver mass with very high AFP in a child under 3 years is hepatoblastoma. Staged by PRETEXT, extensive tumours are treated first with cisplatin-based chemotherapy, which shrinks most tumours and allows safer complete resection, or transplantation if still unresectable. Immediate major resection of an extensive tumour risks incomplete excision. Propranolol treats infantile haemangioma, which does not cause a markedly raised AFP for age. TACE and radiotherapy are not standard first-line treatments.`,
    },
    {
      id: 'q14',
      question: `A 45-year-old man presents with fever, right upper quadrant pain and a tender liver. Ultrasound shows an 8 cm hypoechoic lesion in the right lobe. He lives in an area with poor sanitation and has no history of hepatitis. Which investigation or step should come first before labelling this a necrotic tumour?`,
      options: [
        `Percutaneous core biopsy of the lesion wall`,
        `Liver protocol CT and referral for resection`,
        `Serum AFP and CEA only`,
        `Amoebic serology and a therapeutic trial of metronidazole`,
        `Diagnostic laparoscopy`,
      ],
      correctAnswer: 3,
      explanation: `Fever, a tender liver and a hypoechoic lesion in a patient from an area of poor sanitation suggest an amoebic liver abscess, which is common in Nigeria and must be excluded before a tumour is assumed. Amoebic serology and metronidazole usually produce a rapid response. Biopsy of an abscess is unnecessary and potentially harmful. Proceeding directly to resection risks operating on a curable infection. Tumour markers alone do not distinguish an abscess, and laparoscopy is invasive and rarely needed.`,
    },
    {
      id: 'q15',
      question: `A 60-year-old man has advanced HCC with a right portal vein tumour thrombus. He is Child-Pugh A, ECOG 1, and has no extrahepatic disease. Endoscopy has not yet been performed. The oncologist plans atezolizumab and bevacizumab. What must be done before starting treatment?`,
      options: [
        `Liver biopsy to confirm HCC in every case`,
        `Upper GI endoscopy to screen and treat varices`,
        `TACE to reduce tumour bulk`,
        `Right portal vein embolisation`,
        `Measurement of ICG clearance`,
      ],
      correctAnswer: 1,
      explanation: `Bevacizumab increases the risk of bleeding, and patients with portal vein tumour thrombus often have varices. Guidelines and the IMbrave150 protocol require upper endoscopy, with treatment of high-risk varices, before starting. Biopsy is not mandatory if imaging is diagnostic, though tissue is increasingly encouraged. TACE is relatively contraindicated with major portal vein invasion. Portal vein embolisation is a preparation for resection, not systemic therapy. ICG clearance guides resection extent and is irrelevant here.`,
    },
    {
      id: 'q16',
      question: `A 31-year-old woman, 18 weeks pregnant, is found on ultrasound to have a 7 cm hepatocellular adenoma that was not known before conception. She is well and the lesion is not bleeding. What is the most appropriate management?`,
      options: [
        `Termination of pregnancy followed by resection`,
        `MDT discussion with obstetricians, considering resection or embolisation in the second trimester`,
        `Observation alone until after delivery, as adenomas regress in pregnancy`,
        `Immediate caesarean section`,
        `Start tamoxifen to block oestrogen effects`,
      ],
      correctAnswer: 1,
      explanation: `Adenomas can enlarge in pregnancy under hormonal stimulation, and lesions of 5 cm or more risk rupture, which is dangerous to mother and fetus. An MDT with obstetric input should consider intervention, preferably resection or embolisation in the second trimester when surgery is safest. Termination is not required. Adenomas do not reliably regress during pregnancy, so observation alone of a 7 cm lesion is risky. Early caesarean section is unjustified, and tamoxifen has no role.`,
    },
    {
      id: 'q17',
      question: `A 52-year-old woman with synchronous liver metastases from a rectal cancer has six bilobar metastases. The rectal primary is not obstructing or bleeding. After chemotherapy the liver disease responds well and appears resectable, while the primary requires chemoradiotherapy. Which strategy best fits her situation?`,
      options: [
        `Abdominoperineal resection first, then reassess the liver`,
        `Simultaneous major hepatectomy and low anterior resection`,
        `Palliative chemotherapy only, because bilobar disease is unresectable`,
        `Liver transplantation`,
        `Liver-first approach: hepatectomy, then chemoradiotherapy and rectal resection`,
      ],
      correctAnswer: 4,
      explanation: `When the liver disease is extensive and is the main threat to life, and the primary is asymptomatic, the liver-first approach removes the metastases while they are responsive, and chemoradiotherapy for the rectal primary can follow. Rectal surgery first delays liver treatment while metastases may progress. Combining major hepatectomy with low anterior resection increases morbidity. Bilobar disease is not unresectable by definition. Transplantation is not standard treatment for colorectal metastases.`,
    },
    {
      id: 'q18',
      question: `A 63-year-old man with HBV cirrhosis (Child-Pugh A, no portal hypertension) has a single 1.8 cm HCC deep in segment VIII, away from major vessels and bile ducts. His ECOG performance status is zero. What is the most appropriate first-line treatment?`,
      options: [
        `Percutaneous thermal ablation`,
        `Right hemihepatectomy`,
        `TACE`,
        `Sorafenib`,
        `Ultrasound surveillance for growth`,
      ],
      correctAnswer: 0,
      explanation: `A single HCC of 2 cm or less with preserved function and ECOG 0 is BCLC stage 0, for which thermal ablation (radiofrequency or microwave) is first-line, with outcomes comparable to resection and lower morbidity, particularly for a deep lesion that would otherwise need a major resection. Right hemihepatectomy sacrifices much liver for a small tumour. TACE and sorafenib are for intermediate and advanced stages. Surveillance alone allows a curable tumour to progress.`,
    },
    {
      id: 'q19',
      question: `A 40-year-old woman has a 12 cm cystic lesion in segment IV causing upper abdominal fullness. CT shows internal septations and a 1 cm enhancing mural nodule. What is the most appropriate treatment?`,
      options: [
        `Laparoscopic deroofing`,
        `Percutaneous aspiration and sclerotherapy`,
        `Complete surgical resection`,
        `Albendazole and PAIR`,
        `Observation with annual ultrasound`,
      ],
      correctAnswer: 2,
      explanation: `Septations and an enhancing mural nodule indicate a mucinous cystic neoplasm (formerly biliary cystadenoma), which is premalignant and may contain cystadenocarcinoma. Complete resection is required. Deroofing and aspiration-sclerotherapy are appropriate for simple cysts but leave neoplastic epithelium behind, leading to recurrence and possible malignancy. Albendazole and PAIR are for hydatid cysts, which have daughter cysts and floating membranes rather than an enhancing mural nodule. Observation is unsafe given the malignant potential.`,
    },
    {
      id: 'q20',
      question: `After a left hemihepatectomy, a patient's drain produces 350 mL of bile daily on the seventh postoperative day. He is afebrile and well, and CT shows no undrained collection. What is the most appropriate management?`,
      options: [
        `Immediate relaparotomy and suture of the leak`,
        `Remove the drain to encourage closure`,
        `Start somatostatin and wait four weeks`,
        `ERCP with sphincterotomy and biliary stent while keeping the drain`,
        `Percutaneous transhepatic cholangiography and external drainage of both ducts`,
      ],
      correctAnswer: 3,
      explanation: `A persistent high-output bile leak with good external drainage and no collection is ISGLS grade B. ERCP with sphincterotomy and stenting lowers the pressure gradient across the papilla and promotes closure, while the drain controls the leak. Relaparotomy is for uncontrolled leaks or peritonitis. Removing the drain risks a bile collection. Somatostatin has no proven role in bile leaks. Percutaneous transhepatic drainage is more invasive and reserved for failure of endoscopic treatment or inaccessible anatomy.`,
    },
    {
      id: 'q21',
      question: `In planning a right hemihepatectomy, the surgeon reviews CT angiography and notices the left hepatic artery arises from the left gastric artery. Where is this vessel at risk during the operation?`,
      options: [
        `Behind the portal vein in the hepatoduodenal ligament`,
        `In the falciform ligament`,
        `Within the right triangular ligament`,
        `In the lesser omentum (gastrohepatic ligament)`,
        `Alongside the IVC at the short hepatic veins`,
      ],
      correctAnswer: 3,
      explanation: `A replaced or accessory left hepatic artery from the left gastric artery runs through the lesser omentum toward the umbilical fissure. It is at risk when the lesser omentum is divided, and it is not controlled by the Pringle manoeuvre, which may explain continued arterial bleeding. A replaced right hepatic artery from the superior mesenteric artery runs behind the portal vein on the right of the hepatoduodenal ligament. The other sites do not carry this variant.`,
    },
    {
      id: 'q22',
      question: `Which liver resection, by Brisbane 2000 terminology, removes segments IV, V, VI, VII and VIII?`,
      options: [
        `Right trisectionectomy`,
        `Right hemihepatectomy`,
        `Extended left hemihepatectomy`,
        `Right posterior sectionectomy`,
        `Left trisectionectomy`,
      ],
      correctAnswer: 0,
      explanation: `A right trisectionectomy removes the right hemiliver (V–VIII) plus segment IV, leaving segments II and III (and usually I). Right hemihepatectomy removes only V–VIII. Right posterior sectionectomy removes VI and VII. Left trisectionectomy removes II, III, IV, V and VIII, leaving the right posterior section. Extended left hemihepatectomy is not a standard Brisbane term for this resection. Precise terminology avoids errors in planning, documentation and communication.`,
    },
    {
      id: 'q23',
      question: `A 37-year-old HBsAg-positive man undergoes successful anatomical resection of a 6 cm HCC in a non-cirrhotic liver. His HBV DNA is 25,000 IU/mL. Which postoperative measure most reduces his risk of recurrence and hepatic decompensation?`,
      options: [
        `Adjuvant sorafenib for one year`,
        `Long-term nucleos(t)ide analogue therapy such as tenofovir`,
        `Adjuvant whole-liver radiotherapy`,
        `Six cycles of adjuvant doxorubicin`,
        `Hepatitis B vaccination`,
      ],
      correctAnswer: 1,
      explanation: `Antiviral therapy with tenofovir or entecavir suppresses HBV replication and reduces late recurrence and hepatitis flares after resection of HBV-related HCC. Adjuvant sorafenib did not improve recurrence-free survival in the STORM trial. Whole-liver radiotherapy and systemic doxorubicin have no proven adjuvant benefit and are toxic. Vaccination is useless in someone already chronically infected, although it protects household contacts and the next generation.`,
    },
    {
      id: 'q24',
      question: `A 58-year-old man has a single 6 cm HCC in the right liver. He is Child-Pugh A with no portal hypertension and an ECOG status of 0; CT volumetry predicts a remnant of 32% of standardised liver volume after right hemihepatectomy, and the background liver is cirrhotic on imaging. What should be done next?`,
      options: [
        `Proceed directly to right hemihepatectomy`,
        `Offer sorafenib because the tumour is over 5 cm`,
        `Perform radiofrequency ablation of the 6 cm tumour`,
        `Liver transplantation under the Milan criteria`,
        `Right portal vein embolisation, with resection if the remnant hypertrophies adequately`,
      ],
      correctAnswer: 4,
      explanation: `In cirrhosis, a remnant of about 40% is recommended; 32% is inadequate and risks liver failure. Right portal vein embolisation (often combined with prior TACE in HCC) increases the remnant and tests regeneration; resection follows if the liver grows sufficiently. A single tumour of any size with preserved function is BCLC A, so sorafenib is inappropriate. Ablation is unreliable for tumours above 3 cm. A single 6 cm tumour is outside the Milan criteria.`,
    },
    {
      id: 'q25',
      question: `A 54-year-old man has completed eight cycles of FOLFOX and bevacizumab for initially unresectable colorectal liver metastases. Two small lesions in segment III have disappeared on MRI, and the remaining disease is now resectable. Which statement best guides surgery?`,
      options: [
        `Continue chemotherapy until all lesions disappear, then observe`,
        `Operate within one week of the last dose of bevacizumab`,
        `Plan to resect or ablate the sites of the disappeared lesions as well as the visible disease`,
        `Resect only the visible disease because vanished lesions are cured`,
        `Delay surgery for six months to allow the liver to recover`,
      ],
      correctAnswer: 2,
      explanation: `Metastases that disappear on imaging after chemotherapy frequently contain viable tumour and often recur if left, so their sites should be resected or ablated where feasible. Continuing chemotherapy beyond resectability increases chemotherapy-associated liver injury without improving outcome. Bevacizumab should be stopped about six weeks before major hepatectomy because it impairs healing and regeneration, so operating within a week is unsafe. A six-month delay risks progression and is not necessary.`,
    },
  ],
};

export default article;
