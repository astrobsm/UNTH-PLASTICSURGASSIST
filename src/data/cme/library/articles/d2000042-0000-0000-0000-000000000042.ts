import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Gallstones and Biliary Disease: Cholelithiasis, Cholecystitis, Bile Duct Stones and Cholangitis',

  overview: `Gallstone disease is one of the commonest reasons for admission to a general surgical ward anywhere in the world, and it is becoming steadily more common in Nigeria. A gallstone can sit silently in the gallbladder for a lifetime, or it can cause a spectrum of illness that runs from a few hours of epigastric pain after a meal to septic shock from obstructed, infected bile. The same stone can cause biliary colic one month, acute cholecystitis the next, and then pass into the common bile duct to cause obstructive jaundice, cholangitis or acute pancreatitis. A surgeon who understands where the stone is, and what it is doing, can predict the clinical picture, choose the right investigation and pick the right operation.

This lecture is written for students on Surgery 2, for house officers who will clerk these patients at night, and for junior residents preparing for the Part I (membership) examinations of the West African College of Surgeons and the National Postgraduate Medical College of Nigeria. It starts with definitions, epidemiology and the surgical anatomy of the biliary tree, because almost every serious complication of cholecystectomy is an error of anatomy. It then explains how stones form, why some patients are at higher risk, and what happens to stones left alone. The core of the lecture is a structured approach to each clinical syndrome: biliary colic, acute cholecystitis and its variants, choledocholithiasis, acute cholangitis, gallstone pancreatitis, Mirizzi syndrome and gallstone ileus. For each, the diagnostic criteria, severity grading and step-by-step management are set out using the Tokyo Guidelines and the American and British guidance on bile duct stones.

The operative section explains laparoscopic and open cholecystectomy, the critical view of safety, what to do when the anatomy cannot be defined (the "bail-out" options), and the recognition and management of bile duct injury. Shorter sections deal with gallbladder polyps, porcelain gallbladder, acalculous cholecystitis and the post-cholecystectomy syndrome. Special groups matter a great deal in our setting: children and adults with sickle cell disease, pregnant women, the elderly and patients with cirrhosis. The final section deals honestly with practice where ERCP, MRCP and laparoscopic equipment are not always available, as is still the case in many Nigerian hospitals.

Three ideas run through the whole lecture. First, **the pain of a gallstone is a symptom of obstruction, and the danger of a gallstone is infection behind that obstruction**. Second, **the ultrasound scan is the workhorse of biliary diagnosis**, and a house officer who can read an ultrasound report and a liver function profile together can localise most stones. Third, **the safest cholecystectomy is the one in which the surgeon refuses to divide anything until the anatomy is certain**.`,

  learningObjectives: [
    `Describe the surgical anatomy of the gallbladder, cystic duct, hepatocystic triangle and extrahepatic bile ducts, including the common anatomical variants that predispose to bile duct injury.`,
    `Explain the pathogenesis of cholesterol, black pigment and brown pigment stones and relate each to its clinical risk factors, including sickle cell disease.`,
    `Distinguish biliary colic, acute cholecystitis, choledocholithiasis, acute cholangitis and gallstone pancreatitis on clinical, biochemical and ultrasound grounds.`,
    `Apply the Tokyo Guidelines 2018 diagnostic criteria and severity grading for acute cholecystitis and acute cholangitis to plan antibiotics, drainage and timing of surgery.`,
    `Stratify the risk of common bile duct stones and choose appropriately between ERCP, MRCP, endoscopic ultrasound, intraoperative cholangiography and surgical bile duct exploration.`,
    `Outline the steps of laparoscopic and open cholecystectomy, define the critical view of safety and list the bail-out options when it cannot be achieved.`,
    `Classify bile duct injuries using the Strasberg system and describe their recognition and initial management.`,
    `Adapt the management of gallstone disease to children, pregnancy, the elderly, sickle cell disease and resource-limited hospitals.`,
  ],

  sections: [
    {
      title: 'Definitions and the Spectrum of Biliary Disease',
      content: `Precise language prevents confusion in the ward round and in the examination hall. Most of the terms below describe where a stone is, or what inflammation or infection it has caused.

| Term | Definition |
|---|---|
| Cholelithiasis | Stones within the gallbladder |
| Choledocholithiasis | Stones within the common bile duct (or common hepatic duct) |
| Hepatolithiasis | Stones within the intrahepatic ducts |
| Biliary colic | Pain from transient obstruction of the gallbladder outlet, without inflammation |
| Acute cholecystitis | Acute inflammation of the gallbladder, usually from persistent cystic duct obstruction |
| Chronic cholecystitis | A fibrosed, thick-walled, often contracted gallbladder after repeated attacks |
| Acute cholangitis | Bacterial infection of an obstructed bile duct |
| Gallstone pancreatitis | Acute pancreatitis caused by a stone passing through or impacting at the ampulla |
| Mucocele (hydrops) | A distended gallbladder filled with clear mucus behind an impacted stone, without infection |
| Empyema | A gallbladder filled with pus |
| Mirizzi syndrome | Obstruction of the common hepatic duct by a stone impacted in Hartmann's pouch or the cystic duct |
| Gallstone ileus | Mechanical bowel obstruction by a large gallstone that has eroded into the gut through a fistula |

**Symptomatic versus asymptomatic.** Most gallstones are found by chance on an ultrasound scan done for something else. These asymptomatic stones behave very differently from stones that have caused even one attack of typical pain, and the decision to operate rests largely on that distinction.

**Uncomplicated versus complicated.** Biliary colic is uncomplicated gallstone disease. Cholecystitis, bile duct stones, cholangitis, pancreatitis, fistula and ileus are complications. Complicated disease is the reason gallstones still kill, and the reason a symptomatic patient should usually be offered cholecystectomy rather than repeated admissions.`,
    },
    {
      title: 'Epidemiology and Risk Factors',
      content: `Gallstones are present in roughly 10–15% of adults in Europe and North America, with higher rates in some populations such as Native Americans and lower rates in much of Asia and sub-Saharan Africa. The prevalence rises with age and is two to three times higher in women than in men during the reproductive years.

In Nigeria and West Africa, gallstone disease was for many years described as uncommon. Hospital series from Nigerian teaching hospitals over the past few decades report a clear rise in the number of patients diagnosed and operated upon. Several factors probably contribute: wider availability of abdominal ultrasound, an ageing population, urbanisation with more refined and fatty diets, and rising rates of obesity and diabetes. Reliable population prevalence figures for Nigeria are not available, and the student should not quote any. What is well established is that **sickle cell disease is a major cause of gallstones in Nigerian children and young adults**, because chronic haemolysis produces black pigment stones, often from childhood.

### The classic risk factors

The mnemonic "fat, female, fertile, forty and fair" describes the typical patient with cholesterol stones in a Western population. It is a reminder, not a rule. In our setting many patients are lean, male, young or black, and a large proportion have pigment stones.

| Category | Risk factor | Mechanism |
|---|---|---|
| Demographic | Female sex, increasing age, family history | Oestrogen increases cholesterol secretion; age reduces bile acid pool |
| Metabolic | Obesity, metabolic syndrome, type 2 diabetes | Increased hepatic cholesterol secretion |
| Weight change | Rapid weight loss, bariatric surgery, very low calorie diets | Mobilised cholesterol, gallbladder stasis |
| Hormonal | Pregnancy, multiparity, oestrogen therapy, combined oral contraceptives | Cholesterol supersaturation, reduced gallbladder emptying |
| Stasis | Prolonged fasting, total parenteral nutrition, spinal cord injury, octreotide | Gallbladder hypomotility and sludge |
| Ileal | Crohn's disease of the ileum, ileal resection | Loss of bile acids, increased bilirubin absorption |
| Haemolytic | Sickle cell disease, hereditary spherocytosis, thalassaemia, malaria with haemolysis, mechanical heart valves | Excess unconjugated bilirubin, black pigment stones |
| Hepatic | Cirrhosis | Altered bilirubin metabolism, black pigment stones |
| Infective | Recurrent biliary infection, parasites, strictures | Bacterial deconjugation of bilirubin, brown pigment stones |
| Drugs | Ceftriaxone, octreotide, fibrates | Biliary precipitation (ceftriaxone); gallbladder hypomotility (octreotide); increased biliary cholesterol secretion (fibrates) |

Ceftriaxone deserves a special note because it is widely used in Nigerian hospitals. It is excreted in bile and can precipitate as a calcium salt, producing "biliary pseudolithiasis" on ultrasound, especially in children on high doses. This sludge usually resolves when the drug is stopped and should not prompt cholecystectomy on its own.`,
    },
    {
      title: 'Surgical Anatomy of the Biliary Tree',
      content: `Bile duct injury during cholecystectomy is almost always caused by misidentification: the surgeon divides the common bile duct or common hepatic duct believing it to be the cystic duct. Knowledge of normal anatomy and its variants is therefore the first safety measure in biliary surgery.`,
      subsections: [
        {
          title: 'The gallbladder and cystic duct',
          content: `The gallbladder is a pear-shaped sac of about 30–50 mL capacity lying in the gallbladder fossa on the inferior surface of the liver, at the junction of segments IVb and V. It has a fundus, which projects beyond the inferior margin of the liver at the tip of the right ninth costal cartilage (where Murphy's sign is elicited), a body, and a neck. A pouch at the neck, **Hartmann's pouch**, is a common site of stone impaction and lies close to the common hepatic duct, which is why a stone there can cause Mirizzi syndrome.

The cystic duct is usually 2–4 cm long and contains the spiral valves of Heister. It joins the common hepatic duct to form the common bile duct, but the junction varies: the cystic duct may run parallel to the common hepatic duct for some distance, spiral behind it, or join the right hepatic duct. A short or absent cystic duct is a trap, because traction on the gallbladder can tent the common duct into the position where the cystic duct is expected.

The gallbladder wall has a mucosa, a muscular layer and a serosa but no muscularis mucosae and no submucosa. Rokitansky–Aschoff sinuses are outpouchings of mucosa into the muscle layer and are prominent in chronic inflammation and adenomyomatosis.`,
        },
        {
          title: 'The hepatocystic triangle and cystic artery',
          content: `The **cystohepatic triangle of Calot** was originally described as bounded by the cystic duct, the common hepatic duct and the cystic artery. The modern surgical term, the **hepatocystic triangle**, is bounded by the cystic duct below, the common hepatic duct medially and the inferior surface of the liver above. It contains the cystic artery, the cystic lymph node (Lund's node) and often a right hepatic artery or an aberrant duct.

The cystic artery usually arises from the right hepatic artery within the triangle and divides into superficial and deep branches. Variations are common: it may arise from the left hepatic, common hepatic or gastroduodenal artery, pass in front of the common hepatic duct, or be double. The right hepatic artery itself may loop close to the gallbladder neck (the "caterpillar hump") and be mistaken for the cystic artery.

**Rouviere's sulcus** is a cleft on the inferior surface of the right lobe that marks the plane of the bile duct. Dissection should stay above (ventral to) a line drawn from the sulcus to the base of segment IV. Staying in this zone keeps the surgeon away from the common bile duct.`,
        },
        {
          title: 'The bile ducts and their blood supply',
          content: `The right and left hepatic ducts join at the hilum to form the common hepatic duct. After the cystic duct joins it, the common bile duct runs about 6–8 cm in the free edge of the lesser omentum, anterior to the portal vein and to the right of the hepatic artery. It then passes behind the first part of the duodenum and through the head of the pancreas to join the pancreatic duct at the ampulla of Vater, where the sphincter of Oddi controls flow into the second part of the duodenum.

The normal common bile duct diameter on ultrasound is up to about 6 mm. It increases slightly with age and may be up to about 8–10 mm after cholecystectomy, so a "dilated" duct must be interpreted in context.

The blood supply of the supraduodenal bile duct comes mainly from fine axial arteries running at the 3 and 9 o'clock positions, fed from below by the gastroduodenal and retroduodenal arteries and from above by the right hepatic artery. Stripping the duct of its surrounding tissue, or using diathermy close to it, can cause ischaemic stricture weeks after an apparently uneventful operation.

Important variants include an **aberrant (accessory) right sectoral duct** draining into the common hepatic duct or cystic duct, which may be clipped or divided in Strasberg type B and C injuries, and **ducts of Luschka**, small ducts in the gallbladder bed that can leak bile after cholecystectomy.`,
        },
        {
          title: 'Physiology of bile',
          content: `The liver secretes about 500–1,000 mL of bile a day. Bile contains water, electrolytes, bile acids, phospholipids (mainly lecithin), cholesterol, conjugated bilirubin and proteins. Between meals the sphincter of Oddi is closed and bile is diverted into the gallbladder, which concentrates it up to ten-fold by absorbing water and electrolytes.

After a fatty meal, **cholecystokinin** released from the duodenal mucosa causes gallbladder contraction and relaxation of the sphincter of Oddi. This is why biliary pain typically follows a heavy or fatty meal. About 95% of bile acids are reabsorbed in the terminal ileum and returned to the liver in the enterohepatic circulation, which recirculates the bile acid pool several times a day. Loss of the terminal ileum breaks this circulation and predisposes to gallstones.`,
        },
      ],
    },
    {
      title: 'Pathogenesis and Types of Gallstones',
      content: `Gallstones form when a component of bile comes out of solution, aggregates and grows. Three conditions usually act together: **supersaturation** of bile, **accelerated nucleation** (precipitation of crystals) and **gallbladder hypomotility** that allows the crystals to stay and grow. Biliary sludge, a mixture of cholesterol crystals, calcium bilirubinate and mucus, is often the precursor stage.

| Feature | Cholesterol stones | Black pigment stones | Brown pigment stones |
|---|---|---|---|
| Composition | More than half cholesterol | Calcium bilirubinate polymer, calcium carbonate and phosphate | Calcium bilirubinate, calcium soaps of fatty acids, cholesterol |
| Appearance | Yellow-white, often large, solitary or faceted | Small, black, hard, multiple, spiculated | Brown-orange, soft, greasy, laminated |
| Site of formation | Gallbladder | Gallbladder | Bile ducts (also intrahepatic) |
| Radio-opacity on plain film | Usually radiolucent | Often radio-opaque (about half) | Radiolucent |
| Main associations | Obesity, female sex, diabetes, rapid weight loss | Haemolysis (sickle cell disease, spherocytosis), cirrhosis, ileal disease | Biliary infection, stasis, strictures, parasites, previous biliary surgery |
| Mechanism | Cholesterol supersaturation | Excess unconjugated bilirubin | Bacterial beta-glucuronidase deconjugates bilirubin |

Mixed stones, with a cholesterol core and layers of pigment and calcium, are common in practice. Only about 10–15% of gallstones are visible on plain abdominal radiographs, so a normal plain film never excludes them.

### Cholesterol stones and the bile triangle

Cholesterol is insoluble in water and is carried in bile in mixed micelles with bile acids and lecithin, and in phospholipid vesicles. The **Admirand–Small triangle** plots the relative proportions of these three components: only a small zone represents bile in which cholesterol stays in solution. Anything that increases cholesterol secretion (oestrogen, obesity, rapid weight loss) or reduces bile acid secretion (ileal disease, age) pushes bile out of that zone. Gallbladder hypomotility, as in pregnancy, fasting and parenteral nutrition, then lets crystals accumulate.

### Pigment stones and haemolysis

In chronic haemolysis the liver excretes more bilirubin than it can keep in solution. Some is deconjugated in the bile and precipitates as calcium bilirubinate, forming black stones. In sickle cell disease stones can appear in early childhood and are present in a large proportion of patients by adolescence and early adulthood.

**Brown stones** form in the ducts themselves when bile is infected and stagnant. They are typical of recurrent pyogenic cholangitis in East Asia and are seen in any patient with a biliary stricture, a previous biliary-enteric anastomosis or parasitic infestation. They are the classic **primary** bile duct stone, in contrast to **secondary** duct stones that have passed from the gallbladder.`,
    },
    {
      title: 'Natural History and Clinical Presentation',
      content: `Understanding what happens to untreated stones is essential for deciding whom to operate on.`,
      subsections: [
        {
          title: 'Asymptomatic gallstones',
          content: `About 70–80% of people with gallstones never develop symptoms. Population studies suggest the risk of developing symptoms is in the region of 1–2% per year (estimates vary between studies), the risk of a serious complication is lower still, and most patients who develop complications have a warning episode of biliary pain first. For this reason **prophylactic cholecystectomy is not recommended for most asymptomatic patients**.

Cholecystectomy is reasonable for asymptomatic stones in selected groups:

- Patients with sickle cell disease, in whom an attack of cholecystitis is hard to distinguish from a sickle crisis and emergency surgery carries much higher risk (many surgeons offer planned cholecystectomy, though practice varies)
- A porcelain gallbladder, or a gallbladder polyp of 10 mm or more alongside stones
- Very large stones (often quoted as more than 3 cm), because of a possible association with gallbladder cancer
- Patients undergoing another abdominal operation where cholecystectomy adds little risk, at the surgeon's judgement
- Patients about to have bariatric surgery or organ transplantation, in some centres`,
        },
        {
          title: 'Biliary colic',
          content: `Biliary colic is the commonest presentation. The term is a misnomer: the pain is **constant**, not colicky. It is felt in the epigastrium or right upper quadrant, often radiates to the right scapula or interscapular region, builds over minutes, plateaus and lasts from about 30 minutes to several hours. It frequently starts in the evening or at night, sometimes after a heavy or fatty meal, and is often accompanied by nausea and vomiting. The patient is restless during the attack, unlike the patient with peritonitis who lies still.

Pain lasting more than about 6 hours, or associated with fever, persistent tenderness or a raised white cell count, suggests that the obstruction has progressed to acute cholecystitis.

Between attacks examination is normal and blood tests are normal. "Flatulent dyspepsia" (bloating, belching and fatty food intolerance) is common in the general population and is **not** reliably caused by gallstones. Patients whose main complaint is dyspepsia rather than true biliary pain are the group most likely to be disappointed by cholecystectomy.`,
        },
        {
          title: 'The complications of gallstones',
          content: `It helps to think of complications according to the position of the stone.

| Position of stone | Consequence |
|---|---|
| Gallbladder (free) | Asymptomatic; chronic inflammation; association with carcinoma |
| Gallbladder neck or cystic duct (transient) | Biliary colic |
| Gallbladder neck or cystic duct (persistent) | Acute cholecystitis, mucocele, empyema, gangrene, perforation |
| Hartmann's pouch compressing or eroding the hepatic duct | Mirizzi syndrome, cholecystobiliary fistula |
| Common bile duct | Obstructive jaundice, acute cholangitis, liver abscess, secondary biliary cirrhosis |
| Ampulla of Vater | Acute pancreatitis |
| Through a cholecystoenteric fistula into the gut | Gallstone ileus (terminal ileum), Bouveret syndrome (duodenum or pylorus) |`,
        },
        {
          title: 'Non-operative treatment of gallstones',
          content: `Examiners often ask why tablets or shock waves are not used for gallstones. The answer is that they work only for a small, selected group and the stones usually come back.

- **Oral dissolution with ursodeoxycholic acid** (about 10–15 mg/kg/day by mouth) reduces cholesterol saturation of bile. It can dissolve only small, radiolucent, cholesterol-rich stones in a gallbladder that still fills and empties. Treatment takes many months, success is partial, and stones recur in a large proportion of patients after the drug is stopped. Pigment stones, which are common in our setting, do not dissolve.
- **Prevention**: ursodeoxycholic acid is used in some centres to reduce stone formation during rapid weight loss, for example after bariatric surgery.
- **Extracorporeal shock wave lithotripsy** of gallbladder stones has been largely abandoned because of high recurrence and the need for adjuvant dissolution therapy.
- **Watchful waiting** is reasonable for asymptomatic stones, and for patients with one mild episode of pain who prefer to wait after counselling, accepting the risk of further attacks.

For the patient with true biliary symptoms who is fit, cholecystectomy is the only definitive treatment.`,
        },
      ],
    },
    {
      title: 'Investigations and Their Interpretation',
      content: `The aims of investigation are to confirm gallstones, identify the complication, assess severity and look for bile duct stones before surgery.`,
      subsections: [
        {
          title: 'Blood tests',
          content: `- **Full blood count**: leucocytosis suggests cholecystitis or cholangitis. A very high count (above about 18,000 per cubic mm) suggests gangrene, empyema or abscess. Anaemia and reticulocytosis point to haemolysis.
- **Liver function tests**: a **cholestatic pattern** (raised bilirubin, alkaline phosphatase and gamma-glutamyl transferase) suggests duct obstruction. A sharp early rise in transaminases, sometimes into the hundreds, can occur within hours of a stone impacting in the duct and then falls quickly, so do not mistake it for hepatitis. Mildly abnormal liver tests are common in uncomplicated cholecystitis.
- **Serum lipase or amylase**: always measure in a patient with epigastric pain and gallstones, to detect gallstone pancreatitis. A rise of three times the upper limit of normal supports the diagnosis.
- **C-reactive protein**: part of the Tokyo criteria; high values support severe inflammation.
- **Urea, electrolytes, creatinine, clotting profile and blood glucose**: for severity grading, organ dysfunction and fitness for intervention. The prothrombin time is often prolonged in obstructive jaundice because vitamin K absorption depends on bile.
- **Blood cultures**: in all febrile patients and all patients with suspected cholangitis, before antibiotics if possible.
- **Haemoglobin genotype**: in every Nigerian patient with gallstones who does not already know it, and essential before surgery.`,
        },
        {
          title: 'Ultrasound: the first-line test',
          content: `Transabdominal ultrasound is cheap, portable, free of radiation and highly accurate for gallbladder stones, with sensitivity and specificity well above 90%. A stone appears as a bright (echogenic) focus that casts an acoustic shadow and moves with change of posture.

Ultrasound features of **acute cholecystitis** are:

- Gallbladder wall thickening (more than 4 mm in the Tokyo criteria; many texts quote more than 3 mm)
- Pericholecystic fluid
- Gallbladder distension (enlargement)
- A sonographic Murphy's sign (maximal tenderness when the probe presses on the gallbladder)
- An impacted stone in the neck
- Debris or sludge in the lumen; intraluminal membranes or wall irregularity suggest gangrene

Wall thickening on its own is non-specific. It occurs in hypoalbuminaemia, heart failure, cirrhosis with ascites, hepatitis and renal failure, which is why thickening without stones or tenderness should not be called cholecystitis.

Ultrasound is much less sensitive for **bile duct stones**, especially in the distal common bile duct, which is obscured by duodenal gas. A dilated duct is a useful indirect sign, but a normal-calibre duct does not exclude a stone. Ultrasound may also show intrahepatic duct dilatation, liver abscess, a mass in the pancreatic head or a gallbladder tumour.`,
        },
        {
          title: 'Cross-sectional and biliary imaging',
          content: `| Test | Best use | Advantages | Limitations |
|---|---|---|---|
| CT abdomen (contrast) | Complications: perforation, abscess, emphysematous cholecystitis, pancreatitis, malignancy, gallstone ileus | Widely available, shows surrounding organs | Misses many non-calcified stones; radiation; contrast |
| MRCP | Non-invasive imaging of the bile ducts for stones and strictures | No radiation, no contrast needed, high accuracy for stones above about 5 mm | Cost; limited availability; poor for very small stones; contraindicated with some implants |
| Endoscopic ultrasound (EUS) | Small duct stones, microlithiasis, ampullary lesions | Most sensitive test for small distal duct stones | Invasive, operator-dependent, limited availability |
| ERCP | Treatment of duct stones and drainage in cholangitis | Diagnostic and therapeutic in one session | Risk of pancreatitis, bleeding, perforation; should not be used only for diagnosis |
| HIDA (cholescintigraphy) | Equivocal acute cholecystitis; bile leak; functional disorders | Non-filling of the gallbladder is highly specific for cystic duct obstruction | Rarely available; takes hours |
| Intraoperative cholangiography | Duct stones and anatomy during cholecystectomy | Real-time; clarifies anatomy | Needs C-arm and expertise |
| Plain abdominal radiograph | Gallstone ileus, emphysematous cholecystitis, porcelain gallbladder | Cheap | Most stones are invisible |

The modern principle is that **ERCP is a treatment, not a diagnostic test**. Where there is doubt about duct stones, a less invasive test (MRCP or EUS) should be done first, and ERCP reserved for those who need stones removed or bile drained.`,
        },
      ],
    },
    {
      title: 'Acute Cholecystitis',
      content: `Acute calculous cholecystitis begins with persistent obstruction of the cystic duct or gallbladder neck by a stone. The trapped bile becomes concentrated, lysolecithin and other mediators injure the mucosa, and prostaglandin-driven inflammation causes oedema, wall thickening and distension. Bacterial infection is **secondary** and is present in only a proportion of early cases, but becomes more common as the disease progresses. Rising pressure in the wall can compromise its blood supply, leading to gangrene, perforation and abscess.`,
      subsections: [
        {
          title: 'Clinical features',
          content: `The patient describes biliary-type pain that does not settle after a few hours, becoming localised to the right upper quadrant as the parietal peritoneum is involved. Fever, anorexia, nausea and vomiting are common. On examination there is right upper quadrant tenderness and guarding. A tender mass may be palpable, representing the distended gallbladder wrapped in omentum.

**Murphy's sign**: with the examiner's fingers placed below the right costal margin at the tip of the ninth costal cartilage, the patient is asked to breathe in. As the inflamed gallbladder descends onto the fingers, the patient catches their breath in pain. The sign should be negative on the left side. It is less reliable in the elderly and in diabetics.

Mild jaundice can occur in cholecystitis without duct stones, from oedema or Mirizzi compression, but deep jaundice should prompt a search for duct stones or cholangitis.

The differential diagnosis of right upper quadrant pain is wide:

| Condition | Distinguishing features |
|---|---|
| Perforated peptic ulcer | Sudden onset, generalised peritonitis, free gas under diaphragm |
| Acute pancreatitis | Epigastric pain radiating to the back; raised lipase or amylase |
| Acute appendicitis (high or retrocaecal) | Migration of pain; ultrasound shows normal gallbladder |
| Right lower lobe pneumonia | Cough, crackles, chest radiograph changes |
| Acute hepatitis or liver abscess | Tender hepatomegaly, very high transaminases, ultrasound findings |
| Right pyelonephritis or ureteric colic | Loin pain, urinary symptoms, urinalysis |
| Sickle cell hepatic crisis | Known sickle cell disease; tender liver; may coexist with stones |
| Myocardial infarction (inferior) | Risk factors, ECG and troponin |
| Fitz-Hugh–Curtis syndrome | Young woman, pelvic inflammatory disease |`,
        },
        {
          title: 'Tokyo Guidelines 2018: diagnosis',
          content: `The Tokyo Guidelines (TG18) provide internationally used criteria.

| Group | Criteria |
|---|---|
| A. Local signs of inflammation | Murphy's sign; right upper quadrant mass, pain or tenderness |
| B. Systemic signs of inflammation | Fever; raised C-reactive protein; raised white cell count |
| C. Imaging findings | Imaging findings characteristic of acute cholecystitis |

A **suspected** diagnosis requires one item in A plus one item in B. A **definite** diagnosis requires one item in A, one in B and confirmation by C. Remember that these criteria are a guide; a clinician with a typical history and a positive ultrasound should not withhold treatment because the patient is afebrile.`,
        },
        {
          title: 'Tokyo Guidelines 2018: severity grading',
          content: `| Grade | Definition |
|---|---|
| Grade III (severe) | Cholecystitis with dysfunction of any one organ system: cardiovascular (hypotension requiring dopamine of 5 micrograms/kg/min or more, or any dose of noradrenaline); neurological (reduced level of consciousness); respiratory (PaO2/FiO2 ratio below 300); renal (oliguria or creatinine above 2.0 mg/dL); hepatic (PT-INR above 1.5); haematological (platelets below 100,000 per cubic mm) |
| Grade II (moderate) | Any one of: white cell count above 18,000 per cubic mm; palpable tender right upper quadrant mass; symptoms for more than 72 hours; marked local inflammation (gangrenous or emphysematous cholecystitis, pericholecystic or hepatic abscess, biliary peritonitis) |
| Grade I (mild) | Acute cholecystitis in a healthy patient that meets neither Grade II nor Grade III criteria |

The grade is combined with the patient's fitness (assessed by the Charlson comorbidity index and ASA physical status in TG18) to decide between early cholecystectomy, drainage and delayed surgery.`,
        },
        {
          title: 'Initial management',
          content: `1. Resuscitate: intravenous fluids, correct electrolytes, monitor urine output.
2. Give analgesia. NSAIDs such as diclofenac are effective for biliary pain and may reduce progression from colic to cholecystitis; opioids are acceptable when needed. Avoid NSAIDs in renal impairment, dehydration, peptic ulcer disease and in pregnancy from about 20 weeks.
3. Keep the patient nil by mouth or on clear fluids while pain and vomiting persist.
4. Start antibiotics. In community-acquired Grade I and II disease a common regimen is intravenous ceftriaxone 1–2 g once daily plus metronidazole 500 mg every 8 hours. For Grade III or healthcare-associated infection, a broader agent such as piperacillin–tazobactam 4.5 g IV every 6–8 hours is used, guided by local antibiograms. Adjust to blood or bile culture results.
5. Obtain bloods (including haemoglobin genotype, lipase and liver tests) and an ultrasound.
6. Grade the severity and decide on the definitive plan.

Under TG18, antibiotics for Grade I and II cholecystitis can be stopped within 24 hours of cholecystectomy unless there is perforation, gangrene or abscess, in which case 4–7 days are usual.`,
        },
        {
          title: 'Definitive management and timing',
          content: `**Early laparoscopic cholecystectomy** during the index admission is the treatment of choice for most fit patients. Randomised trials and meta-analyses show that early cholecystectomy reduces total hospital stay and cost compared with initial antibiotics and interval surgery weeks later. In the ACDC trial, laparoscopic cholecystectomy within 24 hours of admission had lower morbidity, a shorter total stay and lower cost than antibiotics followed by delayed surgery at 7–45 days. Most guidelines advise operating as early as possible, ideally within 72 hours of admission. A significant minority of patients treated conservatively are readmitted with further attacks before their planned operation. Many surgeons now accept operation up to about a week from symptom onset in experienced hands, although the operation becomes harder as inflammation matures.

| Grade | TG18 management principle |
|---|---|
| Grade I | Early laparoscopic cholecystectomy if fit; otherwise antibiotics and observation |
| Grade II | Early laparoscopic cholecystectomy in experienced centres if fit; if severe local inflammation or unfit, antibiotics with gallbladder drainage and delayed surgery |
| Grade III | Organ support and antibiotics; early cholecystectomy only in selected patients with reversible organ failure in advanced centres; otherwise urgent gallbladder drainage |

**Percutaneous cholecystostomy** (an ultrasound-guided drain into the gallbladder) is a valuable rescue in the critically ill or very frail patient. The CHOCOLATE trial showed that in high-risk patients who could tolerate surgery, laparoscopic cholecystectomy led to fewer major complications and reinterventions than percutaneous drainage, so drainage should be reserved for patients who genuinely cannot undergo operation. Where interventional radiology is not available, an open cholecystostomy under local anaesthesia through a small right subcostal incision, with removal of stones and placement of a Foley catheter, is a life-saving alternative.`,
        },
        {
          title: 'Variants and local complications',
          content: `- **Empyema**: the gallbladder fills with pus; the patient is septic with a tender mass. Needs urgent drainage or cholecystectomy.
- **Gangrenous cholecystitis**: ischaemic necrosis of the wall, more common in the elderly, diabetics and males. Pain may paradoxically lessen as nerves die.
- **Perforation**: localised (pericholecystic abscess, the commonest), free (biliary peritonitis, high mortality) or into a viscus (cholecystoenteric fistula).
- **Emphysematous cholecystitis**: gas in the wall or lumen from gas-forming organisms such as Clostridium species and Escherichia coli. Typical in older diabetic men and may occur without stones. Gangrene and perforation are common, so it requires urgent cholecystectomy or drainage and broad-spectrum antibiotics.
- **Mucocele**: a distended, non-tender or mildly tender gallbladder full of mucus behind an impacted stone. It can become infected (empyema).
- **Acute acalculous cholecystitis**: see below.`,
        },
        {
          title: 'Acute acalculous cholecystitis',
          content: `About 5–10% of acute cholecystitis occurs without stones. It typically affects critically ill patients: after major trauma, burns, major surgery, sepsis, prolonged parenteral nutrition and mechanical ventilation. The mechanism is a combination of bile stasis and ischaemia of the gallbladder wall. In our setting it also complicates typhoid fever, HIV-related infections and sickle cell crises.

The diagnosis is easily missed because the patient is often sedated and cannot localise pain. Unexplained fever or rising inflammatory markers in an intensive care patient should prompt a bedside ultrasound. Gangrene and perforation are common, and mortality is high. Treatment is antibiotics with urgent percutaneous cholecystostomy, or cholecystectomy if the patient is fit and the gallbladder is gangrenous.`,
        },
      ],
    },
    {
      title: 'Common Bile Duct Stones',
      content: `Stones are found in the common bile duct in roughly 10–20% of patients with symptomatic gallstones. Most are secondary stones that have migrated from the gallbladder. Primary duct stones (usually brown pigment) form in the duct because of stasis or infection and are suggested by stones appearing more than about two years after cholecystectomy, a dilated duct, or a stricture.

Clinical presentations include:

- Asymptomatic, found on imaging or intraoperative cholangiography
- Biliary pain with transient abnormality of liver tests
- **Obstructive jaundice**: yellow eyes, dark urine, pale stools, pruritus; usually fluctuating and accompanied by pain, which helps to distinguish it from the painless progressive jaundice of malignancy
- **Acute cholangitis**
- **Acute pancreatitis**

**Courvoisier's law** states that in the presence of jaundice a palpable gallbladder is unlikely to be due to stones. The reason is that a gallbladder that has contained stones is usually fibrosed and cannot distend, whereas a malignant distal obstruction (carcinoma of the pancreatic head or ampulla) produces a distended, healthy gallbladder. Exceptions exist (for example a stone in the duct with a mucocele from a second stone in the cystic duct), but the law remains a useful bedside clue.`,
      subsections: [
        {
          title: 'Risk stratification before cholecystectomy',
          content: `Every patient scheduled for cholecystectomy should be assessed for the likelihood of duct stones, using liver tests and ultrasound. The American Society for Gastrointestinal Endoscopy (ASGE) 2019 guideline uses three risk groups.

| Risk group | Criteria | Recommended approach |
|---|---|---|
| High | Duct stone seen on ultrasound or cross-sectional imaging; or total bilirubin above 4 mg/dL with a dilated duct; or ascending cholangitis | ERCP (preoperative) or laparoscopic bile duct exploration with cholecystectomy |
| Intermediate | Abnormal liver tests; or age above 55 years; or a dilated duct on ultrasound | EUS or MRCP before surgery, or intraoperative cholangiography or laparoscopic ultrasound |
| Low | None of the above | Cholecystectomy without further duct imaging |

The British Society of Gastroenterology (2017) guidance takes a similar approach, recommending MRCP or EUS when the diagnosis is uncertain and emphasising that ERCP should be reserved for treatment.`,
        },
        {
          title: 'Treatment options for duct stones',
          content: `There are two broad strategies, and both are acceptable where expertise exists.

1. **Endoscopic first**: ERCP with sphincterotomy and stone extraction (balloon or basket), followed by laparoscopic cholecystectomy, ideally in the same admission or within about two weeks.
2. **Single-stage surgery**: laparoscopic cholecystectomy with laparoscopic bile duct exploration, either transcystic (for small stones in a small duct) or via a choledochotomy (for larger stones in a dilated duct). This has similar clearance rates and a shorter overall hospital stay in expert hands but needs equipment and skill.

**Large or difficult stones** may need mechanical lithotripsy, cholangioscopy-guided lithotripsy, or sphincterotomy followed by large balloon dilatation. When stones cannot be cleared endoscopically in a frail patient, a plastic biliary stent relieves obstruction and prevents cholangitis while definitive treatment is planned.

**Open bile duct exploration** remains essential where ERCP is unavailable or has failed. The duct is opened longitudinally (supraduodenal choledochotomy), stones are removed with Desjardins forceps, scoops, irrigation and, if available, a choledochoscope, and the duct is closed over a **T-tube** or, if clearance is certain and the duct is healthy, closed primarily. A cholangiogram through the T-tube at about 7–10 days confirms clearance before the tube is clamped and later removed. Retained stones can be extracted through the mature T-tube tract.

**Biliary-enteric drainage** (choledochoduodenostomy or Roux-en-Y hepaticojejunostomy) is indicated for a grossly dilated duct with multiple or primary stones, impacted distal stones, or a distal stricture, especially in the elderly. A side-to-side choledochoduodenostomy can lead to the "sump syndrome", in which debris collects in the distal duct below the anastomosis.

**Pre-ERCP prophylaxis**: guidelines from the ESGE recommend a single rectal dose of 100 mg diclofenac or indometacin around the time of ERCP, unless contraindicated, to reduce post-ERCP pancreatitis. Other complications of ERCP that must be included in consent are bleeding after sphincterotomy, duodenal or bile duct perforation, and cholangitis.`,
        },
        {
          title: 'Preparing the jaundiced patient for intervention',
          content: `Obstructive jaundice is not only a diagnostic problem. The jaundiced patient is at higher risk of bleeding, acute kidney injury, infection and poor wound healing, and a standard preoperative routine prevents most of these.

| Problem | Reason | Preventive measure |
|---|---|---|
| Coagulopathy | No bile in the gut, so vitamin K is poorly absorbed | Check PT/INR; phytomenadione 10 mg IV daily for about three days; fresh frozen plasma if the INR stays high before intervention |
| Acute kidney injury | Endotoxaemia from the gut, dehydration, bilirubin toxicity to the tubules | Generous IV hydration before and after the procedure; catheter and hourly urine output; avoid nephrotoxins such as aminoglycosides and NSAIDs |
| Sepsis | Stagnant bile, instrumentation of an obstructed duct | Prophylactic antibiotics before ERCP or surgery on an obstructed duct; blood cultures if febrile |
| Hypoglycaemia and malnutrition | Poor intake, hepatic dysfunction | Monitor glucose; nutritional support, preferably enteral |
| Poor wound healing and wound failure | Jaundice, malnutrition | Careful closure; nutritional optimisation |
| Pruritus | Retained bile salts | Cholestyramine or antihistamines for comfort until drainage |

Routine preoperative biliary drainage before surgery for benign stones is not needed if definitive treatment can be done promptly; drainage is indicated for cholangitis or when definitive treatment must be delayed.`,
        },
      ],
    },
    {
      title: 'Acute Cholangitis',
      content: `Acute cholangitis is a surgical emergency. It requires two conditions: **obstruction** of the bile duct and **bacterial infection** of the stagnant bile. Raised intraductal pressure drives bacteria and endotoxin from bile into the hepatic veins and lymphatics (cholangiovenous reflux), producing bacteraemia and septic shock. The commonest causes are duct stones, malignant strictures, benign strictures, blocked biliary stents and, after ERCP, manipulation of an obstructed duct. The common organisms are Escherichia coli, Klebsiella species, Enterococcus species and anaerobes such as Bacteroides; Pseudomonas and resistant organisms appear after instrumentation.

**Charcot's triad** (fever with rigors, jaundice and right upper quadrant pain) is specific but insensitive: the full triad is absent in many patients, and the TG18 review found it in only a minority of confirmed cases, which is why the Tokyo criteria were developed. **Reynolds' pentad** adds hypotension and confusion and indicates severe disease. The elderly may present only with confusion or hypotension.`,
      subsections: [
        {
          title: 'Tokyo Guidelines 2018: cholangitis criteria',
          content: `| Group | Criteria |
|---|---|
| A. Systemic inflammation | Fever above 38 °C and/or shaking chills; laboratory evidence of inflammation (white cell count below 4,000 or above 10,000 per cubic mm, raised C-reactive protein) |
| B. Cholestasis | Jaundice (total bilirubin of 2 mg/dL or more); abnormal liver tests (ALP, GGT, AST or ALT above 1.5 times the upper limit of normal) |
| C. Imaging | Biliary dilatation; evidence of the cause on imaging (stone, stricture, stent) |

A **definite** diagnosis needs one item each from A, B and C. A **suspected** diagnosis needs one item from A plus one from either B or C.`,
        },
        {
          title: 'Severity grading of cholangitis',
          content: `| Grade | Definition |
|---|---|
| Grade III (severe) | Dysfunction of at least one organ system, using the same organ dysfunction definitions as for Grade III cholecystitis |
| Grade II (moderate) | Any two of: white cell count above 12,000 or below 4,000 per cubic mm; fever of 39 °C or more; age 75 years or older; total bilirubin of 5 mg/dL or more; hypoalbuminaemia (below 0.7 times the lower limit of normal) |
| Grade I (mild) | Meets neither Grade II nor Grade III criteria at diagnosis |

The grade dictates the urgency of drainage. Grade I patients often respond to antibiotics and can have elective drainage or treatment of the cause, but if they have not responded within about 24 hours, biliary drainage should be performed. Grade II patients need **early** biliary drainage. Grade III patients need organ support and **urgent** biliary drainage as soon as they are stable enough.`,
        },
        {
          title: 'Management of acute cholangitis',
          content: `1. **Resuscitate** with intravenous fluids, oxygen and, if hypotensive after fluids, vasopressors in a high-dependency setting. Insert a urinary catheter and monitor hourly output.
2. **Take blood cultures** and start intravenous antibiotics promptly. Community-acquired Grade I–II: ceftriaxone plus metronidazole is a common choice. Grade III or healthcare-associated: piperacillin–tazobactam, or a carbapenem where resistant organisms are likely. Local resistance patterns must guide choice.
3. **Correct coagulopathy** with intravenous vitamin K (phytomenadione 10 mg) and fresh frozen plasma if an intervention is imminent and the INR is high.
4. **Drain the bile duct.** The method of choice is **endoscopic** drainage (ERCP with stone removal or, in unstable patients, a plastic stent or nasobiliary drain without full stone clearance). **Percutaneous transhepatic biliary drainage** is the alternative when ERCP fails or anatomy prevents it. **Open surgical drainage** (choledochotomy and T-tube insertion, with minimal manipulation) carries the highest mortality but remains life-saving where endoscopy and interventional radiology are unavailable.
5. **Treat the cause.** Once the patient recovers, remove remaining stones and perform cholecystectomy, usually during the same admission or soon after.

TG18 suggests a total antibiotic course of 4–7 days once the source has been controlled, longer if there is bacteraemia with Enterococcus or Streptococcus species, or residual stones or obstruction.

In unstable patients the aim of drainage is **decompression, not perfection**. A short procedure that relieves pressure saves lives; complete stone clearance can wait.`,
        },
      ],
    },
    {
      title: 'Other Complications of Gallstones',
      content: `Several less common complications are favourite examination topics because they test anatomical understanding.`,
      subsections: [
        {
          title: 'Gallstone pancreatitis',
          content: `Gallstones are one of the two leading causes of acute pancreatitis worldwide, the other being alcohol. A stone passing through the ampulla causes transient obstruction and reflux of bile or pancreatic juice, triggering pancreatitis. Small stones and sludge are more likely to cause pancreatitis than large stones. Diagnosis needs two of three features: typical epigastric pain, serum lipase or amylase at least three times the upper limit of normal, and characteristic imaging.

Key management points relevant to the biliary surgeon:

- Supportive care with goal-directed fluids, analgesia and early enteral feeding forms the basis of treatment; the detailed management of pancreatitis is covered in a separate article.
- **Urgent ERCP is indicated for coexisting cholangitis.** The APEC trial found that routine urgent ERCP in predicted severe gallstone pancreatitis without cholangitis did not reduce major complications or death compared with conservative treatment.
- **Cholecystectomy in the same admission for mild gallstone pancreatitis.** The PONCHO trial showed that same-admission cholecystectomy reduced readmission for recurrent gallstone-related complications compared with interval surgery, without increasing complications.
- In severe pancreatitis with peripancreatic collections, cholecystectomy is usually deferred until collections have resolved or are dealt with, often after about six weeks.
- In patients unfit for cholecystectomy, endoscopic sphincterotomy reduces the risk of recurrent pancreatitis.`,
        },
        {
          title: 'Mirizzi syndrome',
          content: `Mirizzi syndrome is obstruction of the common hepatic duct caused by a stone impacted in Hartmann's pouch or the cystic duct, either by extrinsic compression or by erosion into the duct to form a cholecystobiliary fistula. It is uncommon but important because the distorted anatomy greatly increases the risk of bile duct injury.

| Csendes type | Description | Usual surgical approach |
|---|---|---|
| Type I | External compression of the common hepatic duct, no fistula | Cholecystectomy (often subtotal) |
| Type II | Fistula involving less than one third of the duct circumference | Subtotal cholecystectomy; repair of fistula with gallbladder remnant or suture; T-tube |
| Type III | Fistula involving one third to two thirds of the circumference | Repair with gallbladder flap (choledochoplasty) or biliary-enteric anastomosis |
| Type IV | Fistula involving the whole circumference (duct destroyed) | Roux-en-Y hepaticojejunostomy |
| Type V (added later by Beltran and Csendes) | Any type plus a cholecystoenteric fistula (Va without, Vb with gallstone ileus) | As above, plus closure of the enteric fistula |

The original 1989 Csendes classification had types I–IV; type V was added in a later modification.

The patient usually presents with jaundice and features of cholecystitis. Ultrasound shows a stone at the gallbladder neck with dilatation of the hepatic ducts above it and a normal-calibre duct below. MRCP or ERCP clarifies the anatomy. Often the diagnosis is made only at operation, where the surgeon finds a dense mass at the neck. The safe response is to open the gallbladder, remove the stone, identify the fistula from inside, and perform a subtotal cholecystectomy rather than attempt dissection in the triangle.`,
        },
        {
          title: 'Gallstone ileus',
          content: `Gallstone ileus is mechanical small bowel obstruction caused by a large gallstone (usually more than 2.5 cm) that has eroded through a cholecystoenteric fistula, most commonly into the duodenum. The stone typically impacts at the narrowest part of the bowel, the terminal ileum. It mainly affects elderly women, and presentation is often delayed because obstruction can be intermittent as the stone "tumbles" along the bowel. When the stone impacts in the duodenum or pylorus and causes gastric outlet obstruction, the condition is called **Bouveret syndrome**.

**Rigler's triad** on plain radiograph or CT: pneumobilia (air in the biliary tree), small bowel obstruction and an ectopic gallstone. CT is the most sensitive investigation.

Management:

1. Resuscitate as for any bowel obstruction.
2. Perform laparotomy with **enterolithotomy**: the stone is milked proximally to healthy bowel, removed through a longitudinal enterotomy, and the enterotomy closed transversely. The whole bowel must be checked for a second stone.
3. In most patients, who are elderly and unwell, the fistula and gallbladder are **left alone**. A one-stage procedure (enterolithotomy with cholecystectomy and fistula closure) is reserved for fit patients because it carries higher mortality.`,
        },
        {
          title: 'Chronic and long-term complications',
          content: `- **Chronic cholecystitis**: a contracted, thick-walled gallbladder after repeated attacks; makes surgery more difficult.
- **Cholecystoenteric fistula** without ileus: may be found only at operation or by pneumobilia on imaging.
- **Secondary biliary cirrhosis**: from long-standing duct obstruction or recurrent cholangitis.
- **Liver abscess**: pyogenic abscess from ascending cholangitis.
- **Gallbladder carcinoma**: gallstones are present in the great majority of gallbladder cancers, but the absolute risk for an individual with stones is low; it is covered in a separate article.`,
        },
      ],
    },
    {
      title: 'Cholecystectomy: Indications and Operative Principles',
      content: `Cholecystectomy is one of the commonest abdominal operations. **Laparoscopic cholecystectomy** is the standard of care for symptomatic gallstones, with less pain, shorter hospital stay and earlier return to work than open surgery. Its one important disadvantage, recognised soon after its introduction, was a higher rate of bile duct injury, largely from misidentification. The safety measures below were developed to address that.`,
      subsections: [
        {
          title: 'Indications',
          content: `- Symptomatic gallstones (biliary colic)
- Acute cholecystitis and its complications
- Gallstone pancreatitis (same admission for mild attacks)
- After clearance of bile duct stones
- Gallbladder polyps of 10 mm or more, or smaller polyps that are growing or associated with risk factors
- Porcelain gallbladder (selected cases, especially with incomplete or patchy calcification)
- Asymptomatic stones in selected high-risk groups, such as sickle cell disease
- Suspected or proven gallbladder carcinoma (as part of a radical operation)

Relative contraindications to laparoscopy include uncorrected coagulopathy, inability to tolerate pneumoperitoneum (severe cardiopulmonary disease), decompensated cirrhosis with portal hypertension, and dense adhesions from previous upper abdominal surgery. Pregnancy is **not** a contraindication.`,
        },
        {
          title: 'Preoperative preparation',
          content: `1. Confirm the diagnosis and that symptoms are truly biliary.
2. Assess the risk of duct stones (liver tests, ultrasound duct diameter) and arrange MRCP, EUS or ERCP as indicated.
3. Check haemoglobin genotype; patients with sickle cell disease need haematology input and usually preoperative transfusion (see special groups).
4. Optimise comorbidities: diabetes, hypertension, anaemia, coagulopathy.
5. Obtain informed consent that includes conversion to open surgery, bile leak, bile duct injury, bleeding, retained stones and port-site complications.
6. Give thromboprophylaxis according to risk. Routine antibiotic prophylaxis is not required for low-risk elective laparoscopic cholecystectomy but is commonly given in higher-risk patients (elderly, diabetic, recent cholecystitis, jaundice, expected bile spillage).`,
        },
        {
          title: 'Steps of laparoscopic cholecystectomy',
          content: `1. Establish pneumoperitoneum (open Hasson technique at the umbilicus is common) and insert usually four ports: umbilical camera port, epigastric operating port and two right subcostal ports.
2. Grasp the fundus and retract it cephalad over the liver; retract Hartmann's pouch laterally and inferiorly to open the hepatocystic triangle and separate the cystic duct from the common hepatic duct.
3. Take a **time-out** to identify landmarks: Rouviere's sulcus, the base of segment IV and the duodenum.
4. Divide the peritoneum on both the anterior and posterior aspects of the gallbladder neck, staying close to the gallbladder.
5. Clear fat and fibrous tissue from the hepatocystic triangle and separate the lower part of the gallbladder from the liver bed until the **critical view of safety** is achieved.
6. Clip and divide the cystic artery and cystic duct only once the critical view is confirmed (and documented, ideally with a photograph).
7. Perform intraoperative cholangiography if anatomy is uncertain or duct stones are suspected and facilities exist.
8. Dissect the gallbladder from the liver bed, achieve haemostasis, check clips, irrigate if needed, and remove the gallbladder in a retrieval bag.
9. Close fascia at port sites of 10 mm or more.`,
        },
        {
          title: 'The critical view of safety',
          content: `The critical view of safety, described by Strasberg, is a method of **conclusive identification** of the cystic duct and artery. It has three criteria:

1. The hepatocystic triangle is cleared of fat and fibrous tissue (the common bile duct and hepatic duct do not need to be exposed).
2. The lower one third of the gallbladder is separated from the liver bed, exposing the cystic plate.
3. Two, and only two, structures are seen entering the gallbladder.

It replaces the "infundibular technique" (identifying the cystic duct by the flare where it joins the gallbladder), which can be deceptive when inflammation fuses the gallbladder neck to the common duct. The SAGES "Safe Cholecystectomy" programme adds further principles: use the critical view, consider an intraoperative time-out before clipping, understand aberrant anatomy, use cholangiography liberally, recognise when dissection is approaching a zone of significant risk, and get help or bail out when conditions are difficult.`,
        },
        {
          title: 'The difficult gallbladder and bail-out options',
          content: `When severe inflammation, fibrosis or Mirizzi syndrome makes the critical view unattainable, the surgeon must not persist in blind dissection of the triangle. Safe options include:

- **Calling for help** from a more experienced colleague
- **Fundus-first (top-down) dissection**, which carries its own risk of injuring the right hepatic pedicle if the dissection plane is lost
- **Subtotal cholecystectomy**: the gallbladder is opened, stones are removed, and most of the wall is excised, leaving the posterior wall on the liver and a cuff at the neck. In the **fenestrating** type the remnant is left open (the cystic duct orifice may be sutured from inside); in the **reconstituting** type the remnant is closed to form a small gallbladder, which can later harbour stones. A drain is placed. Bile leaks are common but usually settle.
- **Cholecystostomy** (tube drainage) with delayed cholecystectomy
- **Conversion to open surgery**, recognising that conversion alone does not make the anatomy clearer and an open subtotal cholecystectomy may still be needed

Conversion or bail-out is a sign of **good judgement**, not failure.`,
        },
        {
          title: 'Open cholecystectomy',
          content: `Open cholecystectomy remains a core operation in Nigerian practice where laparoscopic equipment is unavailable or as the endpoint of conversion. The usual approach is a right subcostal (Kocher) incision, or an upper midline incision. The same anatomical rules apply: the critical view of safety should still be achieved before dividing structures, and the fundus-first technique is easier in open surgery. Postoperative pain and stay are greater, but the operation is safe in trained hands.`,
        },
      ],
    },
    {
      title: 'Complications of Cholecystectomy and Bile Duct Injury',
      content: `General complications include wound or port-site infection, port-site hernia, bleeding from the cystic artery or liver bed, retained stones in the duct, spilled stones forming abscesses, and visceral injury from trocar insertion. The most feared complication is bile duct injury, with a reported incidence of the order of 0.3–0.5% after laparoscopic cholecystectomy in large series, compared with lower rates in the open era.`,
      subsections: [
        {
          title: 'Strasberg classification of bile duct injury',
          content: `| Type | Description |
|---|---|
| A | Bile leak from the cystic duct stump or a duct of Luschka in the liver bed; main ducts intact |
| B | Occlusion (clipping) of an aberrant right hepatic duct |
| C | Transection of an aberrant right hepatic duct without ligation, causing a leak |
| D | Lateral injury to the common hepatic or common bile duct, without loss of continuity |
| E1 | Transection with a common hepatic duct stump of more than 2 cm |
| E2 | Transection with a stump of less than 2 cm |
| E3 | Injury at the hilum; confluence of right and left ducts preserved |
| E4 | Injury destroying the confluence; right and left ducts separated |
| E5 | Injury to the common hepatic duct together with an aberrant right duct |

Type E injuries correspond to Bismuth types I–V for postoperative strictures.`,
        },
        {
          title: 'Recognition and management',
          content: `**Recognised at operation.** Most major injuries are not recognised at the time. If an injury is suspected, stop. Do not attempt a repair unless an experienced hepatobiliary surgeon is present. Place a drain near the injury and refer urgently to a specialist hepatobiliary centre. Small lateral injuries may be repaired over a T-tube by an experienced surgeon; transection is best repaired by Roux-en-Y hepaticojejunostomy by a specialist.

**Recognised after operation.** Suspect bile leak or injury in any patient who is not recovering as expected within 24–48 hours: abdominal pain, distension, fever, ileus, jaundice or bile in the drain. Steps:

1. Resuscitate and give antibiotics.
2. Ultrasound or CT to look for collections; drain them percutaneously.
3. Define the biliary anatomy with MRCP and/or ERCP.
4. Minor leaks (type A, small type D) usually respond to ERCP with sphincterotomy and/or a stent, which lowers pressure in the duct so bile flows into the duodenum.
5. Major injuries (type E) need control of sepsis and bile collections first, then definitive reconstruction by hepaticojejunostomy in a specialist unit, often after several weeks once inflammation has settled.

Long-term consequences of major injury include strictures, recurrent cholangitis, secondary biliary cirrhosis and reduced quality of life. Bile duct injury is a common source of litigation, which underlines the importance of documentation of the critical view.`,
        },
        {
          title: 'Post-cholecystectomy syndrome',
          content: `Some patients continue to have abdominal symptoms after cholecystectomy. The term covers several distinct causes that should be sought specifically:

- **Biliary causes**: retained or recurrent duct stones, bile leak, stricture, a long cystic duct remnant or gallbladder remnant with stones, sphincter of Oddi dysfunction
- **Non-biliary causes**: peptic ulcer, gastro-oesophageal reflux, irritable bowel syndrome, pancreatitis, and bile acid diarrhoea
- **Wrong original diagnosis**: symptoms were never biliary

Investigation usually starts with liver tests, ultrasound and MRCP, followed by endoscopy as needed.`,
        },
      ],
    },
    {
      title: 'Gallbladder Polyps, Porcelain Gallbladder and Functional Disorders',
      content: `**Gallbladder polyps** are elevations of the mucosa seen on ultrasound that, unlike stones, do not move or cast an acoustic shadow. Most are **cholesterol polyps** (pseudopolyps), which are benign. A small proportion are adenomas, which carry malignant potential. Adenomyomatosis is a benign hyperplastic condition with characteristic comet-tail artefacts.

The 2022 joint European guideline (ESGAR, EAES, EFISDS and ESGE) recommends:

| Polyp size | Recommendation |
|---|---|
| 10 mm or more | Cholecystectomy, if fit and willing |
| 6–9 mm with risk factors (age above 60, primary sclerosing cholangitis, Asian ethnicity, sessile polyp or focal wall thickening) | Cholecystectomy |
| 6–9 mm without risk factors | Ultrasound surveillance at intervals |
| 5 mm or less with risk factors | Ultrasound surveillance |
| 5 mm or less without risk factors | No follow-up needed |

Growth of 2 mm or more during surveillance should prompt reassessment and consideration of cholecystectomy. Polyps with symptoms of biliary pain, or with coexisting stones, are usually removed.

**Porcelain gallbladder** is calcification of the gallbladder wall, visible on plain film or CT. The historical risk of carcinoma was overestimated in older studies; more recent series suggest a lower risk, highest with incomplete (mucosal or patchy) calcification. Cholecystectomy is reasonable in fit patients.

**Functional gallbladder disorder** (biliary dyskinesia) describes typical biliary pain with no stones on imaging. The diagnosis rests on Rome IV criteria, and a low gallbladder ejection fraction on cholecystokinin-stimulated scintigraphy is used in some centres to select patients for cholecystectomy. The evidence base is limited, and this diagnosis should be made only after careful exclusion of other conditions.`,
    },
    {
      title: 'Special Groups',
      content: `Gallstone disease behaves differently in several groups that are common in our practice.`,
      subsections: [
        {
          title: 'Children and sickle cell disease',
          content: `In children, gallstones are usually pigment stones from haemolysis, particularly sickle cell disease and hereditary spherocytosis. Other causes include total parenteral nutrition in neonates, prolonged ceftriaxone therapy, ileal resection and congenital anomalies such as choledochal cysts.

In sickle cell disease the features of cholecystitis and choledocholithiasis overlap with vaso-occlusive crisis, hepatic sequestration and intrahepatic cholestasis. Jaundice is already present from haemolysis, so **a rising conjugated bilirubin, rising alkaline phosphatase and a dilated duct** point to a stone rather than haemolysis alone. Many paediatric and adult surgeons offer elective laparoscopic cholecystectomy to patients with sickle cell disease and gallstones, symptomatic or not, because emergency surgery in a sickler carries a high risk of acute chest syndrome and crises.

Perioperative care of the patient with sickle cell disease (HbSS) needs a haematologist. The TAPS randomised trial showed that preoperative transfusion to a haemoglobin of about 10 g/dL in patients with HbSS undergoing low- or medium-risk surgery (including cholecystectomy) reduced perioperative complications, mainly acute chest syndrome. In the trial, patients with a lower baseline haemoglobin received a simple top-up transfusion, while those with a higher baseline haemoglobin had a partial exchange, to avoid hyperviscosity. Other measures include good hydration, avoidance of hypothermia and hypoxia, adequate analgesia, incentive spirometry and early mobilisation.

Choledochal cyst is a congenital dilatation of the bile ducts that can present with pain, jaundice and a mass in children; it requires excision of the cyst with hepaticojejunostomy because of the risk of cholangitis and cholangiocarcinoma.`,
        },
        {
          title: 'Pregnancy',
          content: `Pregnancy increases cholesterol saturation and reduces gallbladder emptying, so sludge and stones are common, and gallstone disease is one of the most frequent non-obstetric surgical problems in pregnancy. Ultrasound is safe and is the diagnostic test of choice; MRCP without gadolinium can be used for duct stones.

- Biliary colic can be managed with analgesia, but recurrence during pregnancy is common.
- Acute cholecystitis that does not settle, recurrent attacks, and gallstone pancreatitis are indications for laparoscopic cholecystectomy, which can be performed safely in **any trimester** according to SAGES guidance, with the second trimester often regarded as the most convenient.
- Practical measures include left lateral tilt to avoid aortocaval compression, open entry or entry away from the uterus, lower insufflation pressures, fetal monitoring according to gestation, and thromboprophylaxis.
- ERCP can be performed in pregnancy for cholangitis or obstructing duct stones, with shielding and minimal fluoroscopy.
- NSAIDs should be avoided from about 20 weeks' gestation (risk of fetal renal impairment, oligohydramnios and, later, premature closure of the ductus arteriosus); paracetamol and, when needed, opioids are used instead.

Differential diagnoses specific to pregnancy include HELLP syndrome, acute fatty liver of pregnancy, pre-eclampsia with liver involvement and intrahepatic cholestasis of pregnancy.`,
        },
        {
          title: 'The elderly and patients with cirrhosis',
          content: `Elderly patients present later and with fewer signs. Fever and Murphy's sign may be absent, and confusion may be the only clue to cholangitis. They are more likely to have gangrenous, emphysematous or perforated cholecystitis, duct stones and gallstone ileus. Age alone should not prevent cholecystectomy, which is safe in fit elderly patients, but for the frail patient percutaneous or endoscopic drainage and endoscopic sphincterotomy are reasonable alternatives.

In patients with **cirrhosis**, cholecystectomy carries higher risks of bleeding, decompensation and death, rising with Child–Pugh class. Child–Pugh A and selected B patients can undergo laparoscopic cholecystectomy in experienced hands; Child–Pugh C patients should generally avoid surgery, and subtotal cholecystectomy is a useful technique when the liver bed is very vascular.`,
        },
      ],
    },
    {
      title: 'Management in Resource-Limited Settings',
      content: `Many Nigerian hospitals still lack ERCP, MRCP, EUS, interventional radiology and reliable laparoscopic equipment, and patients often present late and pay out of pocket. Good care is still possible if the principles are kept clear.`,
      subsections: [
        {
          title: 'Diagnosis with basic tools',
          content: `- Clinical assessment, full blood count, liver function tests and an abdominal ultrasound will localise the problem in most patients.
- Haemoglobin genotype is an essential test in every Nigerian patient with gallstones.
- Ultrasound reports should be read critically: ask specifically about duct diameter, intrahepatic duct dilatation and stones at the gallbladder neck.
- CT is reserved for diagnostic uncertainty or suspected complications, where cost allows.
- When MRCP is unaffordable, a combination of clinical picture, liver tests and duct diameter can stratify risk, and operative cholangiography or open bile duct exploration can be planned.`,
        },
        {
          title: 'Treatment without ERCP',
          content: `1. **Acute cholecystitis**: early cholecystectomy (open or laparoscopic) during the index admission remains preferable if a competent surgeon and theatre are available. Where they are not, antibiotics and interval cholecystectomy are acceptable, recognising the risk of readmission. Open cholecystostomy under local anaesthesia is a safe rescue for the very sick patient.
2. **Bile duct stones**: open cholecystectomy with supraduodenal bile duct exploration and T-tube drainage is a safe, effective standard operation. A choledochoduodenostomy is useful for a markedly dilated duct with multiple stones in an older patient.
3. **Cholangitis**: resuscitation and antibiotics first. If the patient does not respond within 24–48 hours, or is in shock, urgent surgical decompression of the duct (choledochotomy and T-tube) must not be delayed waiting for transfer to an ERCP centre that may not be reachable.
4. **Referral networks**: knowing which regional centres offer ERCP and hepatobiliary surgery, and when to send patients, is part of good practice. Suspected bile duct injury should always be referred.

### Cost and patient factors

Late presentation, use of herbal remedies, and delays in raising funds are common. The surgeon should plan investigations sparingly and in order of value, explain risks clearly, and aim for a single definitive admission where possible. Counselling should address the expectation that cholecystectomy cures dyspepsia, which it often does not.`,
        },
      ],
    },
  ],

  keyPoints: [
    `Most gallstones are asymptomatic and do not need treatment; once symptomatic, most patients should be offered cholecystectomy because recurrent pain and complications are common.`,
    `Cholesterol stones relate to supersaturation and gallbladder stasis; black pigment stones relate to haemolysis and cirrhosis; brown pigment stones form in infected, stagnant ducts.`,
    `Sickle cell disease is a major cause of gallstones in Nigerian children and young adults, and haemoglobin genotype should be checked in every patient with gallstones.`,
    `Biliary colic is constant pain lasting from about half an hour to several hours with normal examination between attacks; persistent pain with fever and tenderness suggests acute cholecystitis.`,
    `Ultrasound is the first-line test for gallbladder stones and cholecystitis but is insensitive for distal bile duct stones; MRCP and EUS are used when duct stones are uncertain.`,
    `The Tokyo Guidelines 2018 define the diagnosis and severity grades of acute cholecystitis and cholangitis; the grade guides timing of surgery and urgency of drainage.`,
    `Early laparoscopic cholecystectomy during the index admission is preferred for fit patients with acute cholecystitis; percutaneous or open cholecystostomy is reserved for patients unfit for surgery.`,
    `Acute cholangitis requires obstruction plus infection; treatment is resuscitation, antibiotics and biliary drainage, with ERCP the method of choice and open choledochotomy the life-saving alternative.`,
    `ERCP is a therapeutic procedure; risk-stratify patients for duct stones before cholecystectomy and use MRCP or EUS for the intermediate-risk group.`,
    `Same-admission cholecystectomy is recommended after mild gallstone pancreatitis; urgent ERCP is indicated in pancreatitis only when cholangitis coexists.`,
    `The critical view of safety must be achieved before clipping and dividing any structure; when it cannot be achieved, bail out with subtotal cholecystectomy, cholecystostomy or help.`,
    `Bile duct injury is classified by Strasberg; suspect it in any patient not recovering after cholecystectomy, and refer major injuries to a hepatobiliary unit.`,
  ],

  examTips: [
    `When asked to "discuss the management of acute cholecystitis", structure your answer as resuscitation, confirmation of diagnosis, severity grading with the Tokyo criteria, definitive treatment and its timing, and management of complications.`,
    `Know Charcot's triad and Reynolds' pentad, but also state that many patients lack the full triad, and quote the Tokyo Guidelines 2018 diagnostic criteria for cholangitis.`,
    `Be able to draw and label the hepatocystic triangle, the cystic artery and its variants, and state the three components of the critical view of safety.`,
    `Courvoisier's law, Rigler's triad, Bouveret syndrome and the Csendes classification of Mirizzi syndrome are frequent short-note and viva topics; know each in one sentence.`,
    `Examiners in West Africa expect you to mention haemoglobin genotype, sickle cell disease and preoperative transfusion when discussing gallstones in a young Nigerian patient.`,
    `In a viva, when asked what you would do without ERCP, describe open bile duct exploration with T-tube drainage confidently and explain the T-tube cholangiogram.`,
  ],

  clinicalPearls: [
    `Biliary colic is not colicky: the pain is constant, and a patient who writhes in pain is more likely to have colic than peritonitis.`,
    `A very high but quickly falling transaminase level in a patient with gallstones and pain usually means a stone has just impacted in the duct, not viral hepatitis.`,
    `Gallbladder wall thickening without stones or tenderness is common in hypoalbuminaemia, heart failure and cirrhosis; do not call it cholecystitis.`,
    `In sickle cell disease, a rising conjugated bilirubin, rising alkaline phosphatase and a dilated common duct favour a duct stone over haemolysis.`,
    `In a septic, unstable patient with cholangitis, the goal of drainage is decompression of the duct; a stent or T-tube that relieves pressure is enough for the first procedure.`,
    `If the critical view of safety cannot be achieved after reasonable effort, the safest operation is often a subtotal cholecystectomy, not a heroic dissection of the triangle.`,
    `A patient who is not improving 24–48 hours after cholecystectomy has a bile leak or duct injury until proved otherwise; image early.`,
    `Ceftriaxone can cause biliary sludge that looks like stones on ultrasound, especially in children; it usually clears when the drug is stopped.`,
  ],

  commonMistakes: [
    `Using ERCP as a diagnostic test for possible duct stones instead of MRCP or EUS, exposing low-risk patients to the risk of post-ERCP pancreatitis.`,
    `Attributing dyspepsia, bloating and fatty food intolerance to incidental gallstones and promising the patient a cure by cholecystectomy.`,
    `Delaying biliary drainage in a patient with severe cholangitis who is not responding to antibiotics, in the hope that antibiotics alone will suffice.`,
    `Dividing a structure believed to be the cystic duct before achieving the critical view of safety, which is the usual mechanism of major bile duct injury.`,
    `Discharging a patient after mild gallstone pancreatitis without cholecystectomy or a firm early date, leading to recurrent pancreatitis.`,
    `Failing to check haemoglobin genotype, or operating on a patient with sickle cell disease without haematology input and preoperative preparation.`,
    `Assuming that jaundice in a patient with sickle cell disease is always haemolytic and missing an obstructing duct stone or cholangitis.`,
    `Attempting to repair a major bile duct injury at the time of recognition without hepatobiliary expertise, rather than draining and referring.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW, editors. Bailey & Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2021.`,
    `Jarnagin WR, editor. Blumgart's Surgery of the Liver, Biliary Tract and Pancreas. 6th ed. Philadelphia: Elsevier; 2017.`,
    `Yokoe M, Hata J, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis (with videos). J Hepatobiliary Pancreat Sci. 2018;25(1):41–54.`,
    `Kiriyama S, Kozaka K, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis (with videos). J Hepatobiliary Pancreat Sci. 2018;25(1):17–30.`,
    `Gomi H, Solomkin JS, Schlossberg D, et al. Tokyo Guidelines 2018: antimicrobial therapy for acute cholangitis and cholecystitis. J Hepatobiliary Pancreat Sci. 2018;25(1):3–16.`,
    `Buxbaum JL, Abbas Fehmi SM, Sultan S, et al. ASGE guideline on the role of endoscopy in the evaluation and management of choledocholithiasis. Gastrointest Endosc. 2019;89(6):1075–1105.`,
    `Williams E, Beckingham I, El Sayed G, et al. Updated guideline on the management of common bile duct stones (CBDS). Gut. 2017;66(5):765–782.`,
    `European Association for the Study of the Liver. EASL Clinical Practice Guidelines on the prevention, diagnosis and treatment of gallstones. J Hepatol. 2016;65(1):146–181.`,
    `National Institute for Health and Care Excellence. Gallstone disease: diagnosis and management (Clinical guideline CG188). London: NICE; 2014.`,
    `Strasberg SM, Hertl M, Soper NJ. An analysis of the problem of biliary injury during laparoscopic cholecystectomy. J Am Coll Surg. 1995;180(1):101–125.`,
    `Strasberg SM, Pucci MJ, Brunt LM, Deziel DJ. Subtotal cholecystectomy, "fenestrating" vs "reconstituting" subtypes and the prevention of bile duct injury: definition of the optimal procedure in difficult operative conditions. J Am Coll Surg. 2016;222(1):89–96.`,
    `Gutt CN, Encke J, Köninger J, et al. Acute cholecystitis: early versus delayed cholecystectomy, a multicenter randomized trial (ACDC study, NCT00447304). Ann Surg. 2013;258(3):385–393.`,
    `Loozen CS, van Santvoort HC, van Duijvendijk P, et al. Laparoscopic cholecystectomy versus percutaneous catheter drainage for acute cholecystitis in high risk patients (CHOCOLATE): multicentre randomised clinical trial. BMJ. 2018;363:k3965.`,
    `da Costa DW, Bouwense SA, Schepers NJ, et al. Same-admission versus interval cholecystectomy for mild gallstone pancreatitis (PONCHO): a multicentre randomised controlled trial. Lancet. 2015;386(10000):1261–1268.`,
    `Schepers NJ, Hallensleben NDL, Besselink MG, et al. Urgent endoscopic retrograde cholangiopancreatography with sphincterotomy versus conservative treatment in predicted severe acute gallstone pancreatitis (APEC): a multicentre randomised controlled trial. Lancet. 2020;396(10245):167–176.`,
    `Csendes A, Díaz JC, Burdiles P, Maluenda F, Nava O. Mirizzi syndrome and cholecystobiliary fistula: a unifying classification. Br J Surg. 1989;76(11):1139–1143.`,
    `Beltran MA, Csendes A, Cruces KS. The relationship of Mirizzi syndrome and cholecystoenteric fistula: validation of a modified classification. World J Surg. 2008;32(10):2237–2243.`,
    `Okamoto K, Suzuki K, Takada T, et al. Tokyo Guidelines 2018: flowchart for the management of acute cholecystitis. J Hepatobiliary Pancreat Sci. 2018;25(1):55–72.`,
    `Dumonceau JM, Kapral C, Aabakken L, et al. ERCP-related adverse events: European Society of Gastrointestinal Endoscopy (ESGE) Guideline. Endoscopy. 2020;52(2):127–149.`,
    `Pearl JP, Price RR, Tonkin AE, Richardson WS, Stefanidis D. SAGES guidelines for the use of laparoscopy during pregnancy. Surg Endosc. 2017;31(10):3767–3782.`,
    `Foley KG, Lahaye MJ, Thoeni RF, et al. Management and follow-up of gallbladder polyps: updated joint guidelines between the ESGAR, EAES, EFISDS and ESGE. Eur Radiol. 2022;32(5):3358–3368.`,
    `Howard J, Malfroy M, Llewelyn C, et al. The Transfusion Alternatives Preoperatively in Sickle Cell Disease (TAPS) study: a randomised, controlled, multicentre clinical trial. Lancet. 2013;381(9870):930–938.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 42-year-old woman has had three episodes of severe constant epigastric pain radiating to the right scapula, each lasting about 3 hours after an evening meal. Between attacks she is well. Examination, full blood count and liver function tests are normal. Ultrasound shows multiple gallbladder stones with a normal wall and a common bile duct of 4 mm. What is the most appropriate management?`,
      options: [
        `Reassurance and a low-fat diet with no further follow-up`,
        `Oral ursodeoxycholic acid for 12 months`,
        `Elective laparoscopic cholecystectomy`,
        `ERCP with sphincterotomy followed by cholecystectomy`,
        `MRCP before deciding on further management`,
      ],
      correctAnswer: 2,
      explanation: `This is uncomplicated symptomatic cholelithiasis (biliary colic). Recurrent pain and complications are common once symptoms begin, so elective laparoscopic cholecystectomy is recommended. Diet and reassurance do not prevent further attacks. Ursodeoxycholic acid dissolves only small cholesterol stones in a functioning gallbladder, works slowly and stones recur after stopping. With normal liver tests and a normal duct she is at low risk of duct stones, so MRCP and ERCP are unnecessary; ERCP would add risk without benefit.`,
    },
    {
      id: 'q2',
      question: `A 50-year-old man has had right upper quadrant pain for 36 hours with a temperature of 38.3 °C. He catches his breath on deep inspiration when the right subcostal region is palpated. White cell count is 14,000 per cubic mm. Ultrasound shows gallstones, a wall of 6 mm and pericholecystic fluid. He is otherwise fit and has no organ dysfunction. What is the best definitive plan?`,
      options: [
        `Intravenous antibiotics and laparoscopic cholecystectomy during this admission`,
        `Intravenous antibiotics, discharge, and interval cholecystectomy in three months`,
        `Percutaneous cholecystostomy followed by antibiotics`,
        `Urgent ERCP to clear the bile duct`,
        `Antibiotics alone with no plan for surgery`,
      ],
      correctAnswer: 0,
      explanation: `He meets Tokyo criteria for definite acute cholecystitis (local signs, systemic signs and imaging) without Grade II or III features, so this is Grade I in a fit patient. Early laparoscopic cholecystectomy in the index admission shortens total stay and avoids readmission compared with interval surgery, as shown in the ACDC trial. Cholecystostomy is for patients unfit for surgery. ERCP is not indicated without evidence of duct stones. Antibiotics alone leave a high risk of recurrence.`,
    },
    {
      id: 'q3',
      question: `A 68-year-old woman presents with fever with rigors, jaundice and right upper quadrant pain. Blood pressure is 85/50 mmHg despite 2 litres of crystalloid, and she is confused. Bilirubin is 7 mg/dL and ultrasound shows a dilated common bile duct of 14 mm with a distal stone. She has received intravenous antibiotics. What is the most important next step?`,
      options: [
        `Emergency laparoscopic cholecystectomy`,
        `Continue antibiotics alone for 48 hours and reassess`,
        `MRCP to confirm the number of duct stones`,
        `Vasopressor support and urgent endoscopic biliary drainage`,
        `Percutaneous cholecystostomy`,
      ],
      correctAnswer: 3,
      explanation: `She has Reynolds' pentad and Grade III (severe) cholangitis with cardiovascular and neurological dysfunction. Treatment is organ support plus urgent biliary decompression, preferably by ERCP; a stent alone is acceptable if she is unstable. Cholecystectomy does not drain an obstructed bile duct and is dangerous now. Antibiotics alone fail because infected bile remains under pressure. MRCP delays treatment and the diagnosis is already clear. Cholecystostomy drains the gallbladder and does not reliably decompress a duct obstructed below the cystic duct.`,
    },
    {
      id: 'q4',
      question: `A 16-year-old boy with haemoglobin SS disease has recurrent right upper quadrant pain. Ultrasound shows multiple small echogenic stones in the gallbladder with a normal duct. His steady-state haemoglobin is 7.5 g/dL. Elective laparoscopic cholecystectomy is planned. Which preoperative measure has the best evidence for reducing perioperative complications?`,
      options: [
        `Routine exchange transfusion to an HbS below 10%`,
        `Simple transfusion to a haemoglobin of about 10 g/dL`,
        `Hydroxyurea started one week before surgery`,
        `No transfusion, because laparoscopic surgery is low risk`,
        `Intravenous iron for two weeks before surgery`,
      ],
      correctAnswer: 1,
      explanation: `The TAPS randomised trial showed that preoperative simple transfusion to a haemoglobin of about 10 g/dL in HbSS patients having low- or medium-risk surgery, including cholecystectomy, reduced perioperative complications, chiefly acute chest syndrome. Aggressive exchange to very low HbS levels has not been shown to be better and adds risk. Starting hydroxyurea a week before surgery has no immediate protective effect. Omitting transfusion increased complications in TAPS. Iron is inappropriate because the anaemia is haemolytic, not iron-deficient.`,
    },
    {
      id: 'q5',
      question: `A 45-year-old woman is scheduled for laparoscopic cholecystectomy for biliary colic. Her bilirubin is normal, alkaline phosphatase is twice the upper limit of normal and ultrasound shows a common bile duct of 8 mm with no visible duct stone. What is the most appropriate next investigation according to current risk stratification?`,
      options: [
        `Proceed to cholecystectomy without duct imaging`,
        `Diagnostic ERCP before surgery`,
        `Percutaneous transhepatic cholangiography`,
        `Plain abdominal radiograph`,
        `MRCP or endoscopic ultrasound before surgery`,
      ],
      correctAnswer: 4,
      explanation: `Abnormal liver tests and a dilated duct place her at intermediate risk of duct stones under the ASGE 2019 guideline. The recommended next step is a non-invasive or low-risk test: MRCP or EUS (or intraoperative cholangiography). Proceeding without duct assessment would be correct only for low-risk patients. Diagnostic ERCP should be avoided because of the risk of pancreatitis, bleeding and perforation. PTC is invasive and reserved for drainage when ERCP fails. A plain film misses most stones.`,
    },
    {
      id: 'q6',
      question: `During laparoscopic cholecystectomy for chronic cholecystitis, the surgeon has cleared the hepatocystic triangle of fat and fibrous tissue. Which additional findings are required to complete the critical view of safety?`,
      options: [
        `Exposure of the full length of the common bile duct and the hepatic artery`,
        `Separation of the lower third of the gallbladder from the liver bed and only two structures entering the gallbladder`,
        `Identification of the cystic duct flaring into the gallbladder neck (the infundibular view)`,
        `A normal intraoperative cholangiogram showing the cystic duct`,
        `Identification of the cystic lymph node and division of the cystic artery`,
      ],
      correctAnswer: 1,
      explanation: `The critical view of safety has three components: a cleared hepatocystic triangle, separation of the lower third of the gallbladder from the cystic plate, and two and only two structures entering the gallbladder. Exposure of the common bile duct is not required and may itself cause injury. The infundibular view is deceptive when inflammation fuses the gallbladder to the common duct. Cholangiography is a useful adjunct but is not part of the definition. Dividing the artery comes after the view is achieved.`,
    },
    {
      id: 'q7',
      question: `A 72-year-old woman presents with five days of colicky abdominal pain, vomiting and distension. Plain radiograph shows dilated small bowel loops and air outlining the biliary tree. CT confirms a 3 cm calcified mass in the terminal ileum. She has diabetes and ischaemic heart disease. What is the most appropriate operation?`,
      options: [
        `Right hemicolectomy`,
        `Enterolithotomy with cholecystectomy and closure of the fistula`,
        `Endoscopic retrieval of the stone`,
        `Enterolithotomy alone after milking the stone to healthy bowel`,
        `Small bowel resection with primary anastomosis`,
      ],
      correctAnswer: 3,
      explanation: `Rigler's triad (pneumobilia, small bowel obstruction and an ectopic stone) confirms gallstone ileus. In an elderly patient with comorbidity, enterolithotomy alone through healthy bowel, with a search for further stones, has lower mortality than a one-stage procedure. Cholecystectomy and fistula repair at the same sitting is reserved for fit patients. Resection is needed only if the bowel is ischaemic or perforated. Hemicolectomy has no role. Endoscopy cannot reach a stone impacted in the terminal ileum.`,
    },
    {
      id: 'q8',
      question: `A 38-year-old woman is admitted with mild acute gallstone pancreatitis. Lipase is five times the upper limit of normal. She has no organ failure, and her bilirubin falls to normal within 48 hours. Pain resolves by the fourth day. What is the most appropriate plan?`,
      options: [
        `Laparoscopic cholecystectomy during the same admission`,
        `Discharge with cholecystectomy after six to eight weeks`,
        `Urgent ERCP with sphincterotomy`,
        `Discharge without cholecystectomy because the stone has passed`,
        `Long-term ursodeoxycholic acid`,
      ],
      correctAnswer: 0,
      explanation: `The PONCHO trial showed that same-admission cholecystectomy after mild gallstone pancreatitis reduced readmissions for recurrent gallstone-related complications, including recurrent pancreatitis, compared with interval surgery, without increasing complications. Delaying surgery for weeks exposes her to recurrence. Urgent ERCP is indicated only with cholangitis or persistent obstruction; her bilirubin has normalised. Omitting cholecystectomy leaves a high risk of further attacks. Ursodeoxycholic acid does not reliably prevent recurrence.`,
    },
    {
      id: 'q9',
      question: `A 34-year-old man with HbSS disease is admitted with jaundice and abdominal pain. Which finding most strongly suggests an obstructing bile duct stone rather than haemolysis alone?`,
      options: [
        `A total bilirubin of 4 mg/dL, mostly unconjugated`,
        `A raised reticulocyte count`,
        `A haemoglobin that has fallen by 1 g/dL`,
        `Raised lactate dehydrogenase`,
        `A rising conjugated bilirubin and alkaline phosphatase with a dilated common bile duct`,
      ],
      correctAnswer: 4,
      explanation: `Haemolysis raises unconjugated bilirubin, reticulocytes and lactate dehydrogenase, and lowers haemoglobin; these findings are expected in a sickle cell crisis and do not localise a stone. A rising conjugated bilirubin with raised alkaline phosphatase indicates cholestasis, and a dilated duct on ultrasound points to mechanical obstruction. This combination should prompt MRCP or ERCP. Relying on total bilirubin alone is a common error in patients with sickle cell disease.`,
    },
    {
      id: 'q10',
      question: `A 60-year-old woman presents with jaundice, dark urine and pale stools. Ultrasound shows a dilated common hepatic duct, dilated intrahepatic ducts, a stone impacted in Hartmann's pouch and a normal-calibre duct below the level of the cystic duct. What is the most likely diagnosis?`,
      options: [
        `Choledochal cyst`,
        `Carcinoma of the head of the pancreas`,
        `Mirizzi syndrome`,
        `Primary sclerosing cholangitis`,
        `Acute acalculous cholecystitis`,
      ],
      correctAnswer: 2,
      explanation: `Mirizzi syndrome is obstruction of the common hepatic duct by a stone impacted in Hartmann's pouch or the cystic duct. The typical imaging shows dilated ducts above the level of the impacted stone and a normal duct below. Pancreatic head carcinoma dilates the entire duct down to the pancreas. Choledochal cyst is a congenital cystic dilatation. Primary sclerosing cholangitis causes multifocal strictures. Acalculous cholecystitis, by definition, has no stone.`,
    },
    {
      id: 'q11',
      question: `During open cholecystectomy for Mirizzi syndrome, the surgeon finds a dense inflammatory mass at the gallbladder neck. After opening the gallbladder, a fistula involving about one quarter of the common hepatic duct circumference is seen. What is the most appropriate procedure?`,
      options: [
        `Subtotal cholecystectomy with repair of the fistula, using the gallbladder remnant if needed, and T-tube drainage`,
        `Total cholecystectomy with careful dissection of the hepatocystic triangle`,
        `Roux-en-Y hepaticojejunostomy`,
        `Closure of the abdomen and referral for ERCP`,
        `Whipple pancreaticoduodenectomy`,
      ],
      correctAnswer: 0,
      explanation: `A fistula involving less than one third of the circumference is Csendes type II. It is usually managed by subtotal cholecystectomy, closing the defect with sutures or a cuff of gallbladder wall, often with a T-tube. Attempted dissection of the triangle in this setting is the classic route to bile duct injury. Hepaticojejunostomy is reserved for type IV, where the duct is destroyed. Abandoning the operation leaves the problem untreated. Whipple has no role in benign disease.`,
    },
    {
      id: 'q12',
      question: `A 55-year-old man in the intensive care unit after major burns develops fever, rising white cell count and right upper quadrant tenderness on the tenth day. Ultrasound shows a distended gallbladder with a thickened wall, sludge and pericholecystic fluid, but no stones. He remains on mechanical ventilation and vasopressors. What is the best management?`,
      options: [
        `Observation and repeat ultrasound in one week`,
        `ERCP with sphincterotomy`,
        `Oral ursodeoxycholic acid`,
        `Broad-spectrum antibiotics and percutaneous cholecystostomy`,
        `Elective cholecystectomy after recovery from burns`,
      ],
      correctAnswer: 3,
      explanation: `This is acute acalculous cholecystitis in a critically ill patient, caused by stasis and ischaemia. Gangrene and perforation are common, so prompt treatment is needed. In an unstable ventilated patient, antibiotics with percutaneous cholecystostomy are preferred; cholecystectomy is considered if he stabilises or if the gallbladder is gangrenous. Observation risks perforation. ERCP does not drain the gallbladder and there is no duct obstruction. Ursodeoxycholic acid has no role in acute disease.`,
    },
    {
      id: 'q13',
      question: `A 70-year-old man with type 2 diabetes presents with severe right upper quadrant pain and sepsis. CT shows gas within the wall and lumen of the gallbladder. Which organisms are most commonly responsible?`,
      options: [
        `Staphylococcus aureus and Streptococcus pyogenes`,
        `Clostridium species and Escherichia coli`,
        `Salmonella Typhi and Shigella species`,
        `Candida species and Aspergillus species`,
        `Mycobacterium tuberculosis and Actinomyces`,
      ],
      correctAnswer: 1,
      explanation: `Emphysematous cholecystitis is caused by gas-forming organisms, most often Clostridium species (especially Clostridium perfringens) and Escherichia coli, sometimes Klebsiella. It is typical of older diabetic men, can occur without stones, and carries a high risk of gangrene and perforation, so it requires urgent cholecystectomy or drainage. Staphylococci and streptococci are not typical gas formers here. Salmonella can cause cholecystitis but not usually with gas. Fungi and mycobacteria are rare causes.`,
    },
    {
      id: 'q14',
      question: `Three days after an apparently straightforward laparoscopic cholecystectomy, a 40-year-old woman has abdominal distension, fever and pain. Bilirubin is mildly raised. Ultrasound shows a fluid collection in the gallbladder bed. After percutaneous drainage of bile, ERCP shows contrast leaking from the cystic duct stump with an intact common bile duct. What is the Strasberg type and appropriate treatment?`,
      options: [
        `Type D; laparotomy and primary repair of the common duct`,
        `Type E1; Roux-en-Y hepaticojejunostomy`,
        `Type B; observation only`,
        `Type C; ligation of the aberrant right duct`,
        `Type A; endoscopic sphincterotomy and/or biliary stent`,
      ],
      correctAnswer: 4,
      explanation: `A leak from the cystic duct stump or a duct of Luschka with intact main ducts is Strasberg type A. After draining the collection, ERCP with sphincterotomy and/or a stent reduces the pressure gradient across the sphincter so bile flows into the duodenum and the leak usually heals. Type D is a lateral injury to the main duct. Type E denotes transection or stricture of the main duct needing reconstruction. Types B and C involve an aberrant right hepatic duct.`,
    },
    {
      id: 'q15',
      question: `A 29-year-old woman at 18 weeks' gestation has her third admission with biliary colic in five weeks. Ultrasound shows gallstones with a normal duct and no cholecystitis. Which management is most appropriate?`,
      options: [
        `Defer all surgery until six weeks after delivery`,
        `Termination of pregnancy followed by cholecystectomy`,
        `Laparoscopic cholecystectomy now, with appropriate obstetric precautions`,
        `ERCP with sphincterotomy`,
        `Extracorporeal shock wave lithotripsy`,
      ],
      correctAnswer: 2,
      explanation: `Recurrent symptomatic gallstones in pregnancy are an indication for laparoscopic cholecystectomy, which SAGES guidance considers safe in any trimester; the second trimester is often the most convenient. Precautions include left lateral tilt, careful entry, low insufflation pressure and fetal monitoring. Deferring surgery risks further attacks, cholecystitis and pancreatitis. Termination is never indicated for gallstones. ERCP is reserved for duct stones or cholangitis. Lithotripsy is largely abandoned and unsuitable in pregnancy.`,
    },
    {
      id: 'q16',
      question: `A 64-year-old man presents with painless progressive jaundice, weight loss and pruritus. On examination a smooth, non-tender, distended gallbladder is palpable. What does Courvoisier's law suggest about the cause?`,
      options: [
        `A stone impacted in the common bile duct`,
        `Mirizzi syndrome`,
        `Acute viral hepatitis`,
        `A malignant obstruction of the distal bile duct, such as carcinoma of the pancreatic head`,
        `Chronic calculous cholecystitis`,
      ],
      correctAnswer: 3,
      explanation: `Courvoisier's law states that in the presence of jaundice, a palpable gallbladder is unlikely to be due to stones. Repeatedly inflamed, stone-bearing gallbladders are usually fibrosed and cannot distend, whereas a malignant distal obstruction distends a healthy gallbladder. Painless progressive jaundice and weight loss support carcinoma of the pancreatic head or ampulla. A duct stone usually causes painful, fluctuating jaundice. Hepatitis does not obstruct the duct, and chronic cholecystitis gives a shrunken gallbladder.`,
    },
    {
      id: 'q17',
      question: `During laparoscopic cholecystectomy for severe acute cholecystitis on the sixth day of symptoms, the hepatocystic triangle is obliterated by dense inflammation, and after 30 minutes of careful dissection the critical view of safety cannot be achieved. What is the safest next step?`,
      options: [
        `Subtotal cholecystectomy with drainage of the subhepatic space`,
        `Continue dissection with diathermy until the cystic duct is found`,
        `Clip the most likely structure entering the gallbladder neck and proceed`,
        `Abandon the procedure and close without drainage`,
        `Dissect the common bile duct along its length to identify the junction`,
      ],
      correctAnswer: 0,
      explanation: `When the critical view cannot be achieved, the surgeon should bail out rather than persist. Subtotal cholecystectomy removes the stones and most of the gallbladder while avoiding the dangerous triangle, with a drain to manage the frequent minor bile leak. Persisting with diathermy or clipping an unidentified structure is the mechanism of major bile duct injury. Dissecting the common duct risks direct and ischaemic injury. Abandoning without drainage leaves the septic gallbladder untreated.`,
    },
    {
      id: 'q18',
      question: `An ultrasound done for chronic back pain in a 48-year-old woman shows a 4 mm non-shadowing, non-mobile echogenic focus attached to the gallbladder wall. There are no stones. She has no biliary symptoms and no risk factors for gallbladder cancer. What is the recommended management?`,
      options: [
        `Laparoscopic cholecystectomy`,
        `Ultrasound every three months for one year`,
        `No follow-up required`,
        `CT of the abdomen to stage the lesion`,
        `Endoscopic ultrasound-guided biopsy`,
      ],
      correctAnswer: 2,
      explanation: `This is a gallbladder polyp. Under the 2022 joint European guideline, a polyp of 5 mm or less without risk factors needs no follow-up, because the great majority are benign cholesterol pseudopolyps. Cholecystectomy is reserved for polyps of 10 mm or more, or 6–9 mm with risk factors. Intensive ultrasound surveillance is unnecessary for very small polyps. CT and EUS biopsy are not indicated for a small, incidental polyp without features of malignancy.`,
    },
    {
      id: 'q19',
      question: `A 58-year-old man has Grade II acute cholangitis due to a 9 mm common bile duct stone. Your district hospital has no ERCP, no interventional radiology, and the nearest ERCP centre is a day's journey away. After 36 hours of intravenous antibiotics and fluids, he remains febrile and his bilirubin is rising. What is the best next step?`,
      options: [
        `Continue the same antibiotics for another five days`,
        `Change to a carbapenem and observe for another 72 hours`,
        `Arrange elective transfer for ERCP next month`,
        `Percutaneous cholecystostomy under ultrasound guidance`,
        `Laparotomy with choledochotomy, stone removal and T-tube drainage`,
      ],
      correctAnswer: 4,
      explanation: `Cholangitis that fails to respond to antibiotics needs biliary drainage. Where ERCP and percutaneous transhepatic drainage are unavailable, open choledochotomy with stone removal and T-tube drainage is the life-saving alternative and should not be delayed. Continuing or escalating antibiotics does not relieve infected bile under pressure. Delayed elective transfer is unsafe. Cholecystostomy drains the gallbladder and does not reliably decompress a duct obstructed below the cystic duct junction, and no interventional radiology is available.`,
    },
    {
      id: 'q20',
      question: `An 8-year-old girl with HbSS disease was treated with high-dose intravenous ceftriaxone for 10 days for osteomyelitis. A routine ultrasound now shows echogenic sludge in the gallbladder. She has no abdominal symptoms. What is the most appropriate management?`,
      options: [
        `Urgent cholecystectomy`,
        `Stop ceftriaxone when clinically appropriate and repeat the ultrasound in a few weeks`,
        `ERCP to clear the bile duct`,
        `Start oral ursodeoxycholic acid for six months`,
        `Add metronidazole for presumed cholecystitis`,
      ],
      correctAnswer: 1,
      explanation: `Ceftriaxone is excreted in bile and can precipitate as a calcium salt, causing pseudolithiasis, particularly in children on high doses. It usually resolves after the drug is stopped, so the right approach is to stop or switch when clinically appropriate and repeat the scan. Urgent cholecystectomy is not indicated for asymptomatic drug-related sludge. ERCP is unnecessary without duct obstruction. Metronidazole treats nothing here. However, she has sickle cell disease, so true pigment stones on follow-up would merit surgical review.`,
    },
    {
      id: 'q21',
      question: `Which of the following is the most important mechanism leading to major bile duct injury during laparoscopic cholecystectomy?`,
      options: [
        `Misidentification of the common bile duct as the cystic duct`,
        `Thermal injury from the laparoscope light source`,
        `Excessive insufflation pressure`,
        `Use of absorbable clips on the cystic duct`,
        `Spillage of stones into the peritoneal cavity`,
      ],
      correctAnswer: 0,
      explanation: `Strasberg's analysis showed that most major bile duct injuries result from misidentification, typically mistaking the common bile duct or common hepatic duct for the cystic duct, especially when lateral traction on Hartmann's pouch is inadequate or inflammation distorts anatomy. This is why the critical view of safety was introduced. Thermal injury from diathermy contributes to some strictures but light-source injury is rare. Insufflation pressure, clip type and stone spillage cause other complications, not major duct injury.`,
    },
    {
      id: 'q22',
      question: `A 47-year-old woman has a T-tube in her common bile duct after open bile duct exploration for multiple stones. On the eighth postoperative day she is well. What is the most appropriate next step before removing the T-tube?`,
      options: [
        `Remove the T-tube immediately without imaging`,
        `Inject sclerosant into the tube tract`,
        `Perform ERCP with sphincterotomy routinely`,
        `Request CT of the abdomen`,
        `Perform a T-tube cholangiogram, then clamp the tube if the duct is clear`,
      ],
      correctAnswer: 4,
      explanation: `A T-tube cholangiogram at about 7–10 days confirms clearance of the duct and free drainage into the duodenum. If clear, the tube is clamped and later removed once a mature tract has formed, commonly around two weeks or later. Removal without imaging risks missing retained stones. Routine ERCP is unnecessary if the cholangiogram is normal. CT does not reliably show small duct stones. Sclerosant injection has no role. Retained stones can be removed through the mature tract.`,
    },
    {
      id: 'q23',
      question: `A 76-year-old woman with Grade I acute cholangitis due to a common bile duct stone responds to antibiotics. ERCP clears the duct. She has gallstones in the gallbladder and is reasonably fit. What is the best subsequent management?`,
      options: [
        `No further treatment because the duct has been cleared`,
        `Repeat ERCP every year to clear new stones`,
        `Laparoscopic cholecystectomy, ideally during the same admission or soon afterwards`,
        `Long-term prophylactic antibiotics`,
        `Biliary stent left in place permanently`,
      ],
      correctAnswer: 2,
      explanation: `After duct clearance, the gallbladder remains a source of further stones, so cholecystectomy is recommended in fit patients, ideally during the same admission or within a short interval, to reduce recurrent biliary events. Age alone is not a contraindication. Leaving the gallbladder in place is acceptable only in very frail patients after sphincterotomy. Routine annual ERCP, permanent stents and prophylactic antibiotics are not standard, and permanent plastic stents block and cause cholangitis.`,
    },
    {
      id: 'q24',
      question: `A 52-year-old man is admitted with right upper quadrant pain and fever for 5 days. White cell count is 21,000 per cubic mm. Ultrasound shows gallstones, a thickened wall with intraluminal membranes and pericholecystic fluid. He has no organ dysfunction. How should his acute cholecystitis be graded according to the Tokyo Guidelines 2018?`,
      options: [
        `Grade I (mild)`,
        `Grade II (moderate)`,
        `Grade III (severe)`,
        `Ungraded, because Murphy's sign has not been described`,
        `Suspected cholecystitis only, because the CRP is not given`,
      ],
      correctAnswer: 1,
      explanation: `Grade II cholecystitis requires any one of: white cell count above 18,000 per cubic mm, a palpable tender mass, symptoms for more than 72 hours, or marked local inflammation such as gangrene. He has three of these (white count, duration and features suggesting gangrene) but no organ dysfunction, which would make it Grade III. Grade I requires none of these features. Fever, pain and ultrasound findings are enough for diagnosis, so missing details do not prevent grading.`,
    },
    {
      id: 'q25',
      question: `A 35-year-old woman underwent cholecystectomy two years ago. She now has recurrent attacks of right upper quadrant pain, but liver tests and ultrasound have been normal on several occasions. Upper gastrointestinal endoscopy is normal. Which statement best describes her condition?`,
      options: [
        `She must have a retained bile duct stone and needs ERCP`,
        `She has a gallbladder remnant that requires completion cholecystectomy`,
        `Her symptoms prove that the original cholecystectomy was unnecessary`,
        `She has post-cholecystectomy syndrome, which has several biliary and non-biliary causes that should be sought systematically`,
        `She has a bile duct injury that requires hepaticojejunostomy`,
      ],
      correctAnswer: 3,
      explanation: `Post-cholecystectomy syndrome describes persistent or new symptoms after cholecystectomy. Causes include retained or recurrent stones, remnant gallbladder, stricture, sphincter of Oddi dysfunction and non-biliary conditions such as irritable bowel syndrome or reflux. With repeatedly normal liver tests and ultrasound, a retained stone or duct injury is unlikely, so ERCP or reconstruction would be inappropriate without further evidence. A remnant should be shown on imaging before surgery. Symptoms after surgery do not prove the operation was wrong.`,
    },
  ],
};

export default article;
