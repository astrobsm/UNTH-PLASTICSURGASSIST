import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Biliary Tract Surgery: Gallstones, Their Complications and Safe Cholecystectomy`,

  overview: `Gallstone disease and its complications make up the bulk of biliary tract surgery in every general surgical unit, and cholecystectomy is one of the commonest elective abdominal operations performed worldwide. For the final-year student, the subject is a reliable examination favourite: the jaundiced patient, the febrile patient with right upper quadrant pain, and the woman with recurrent post-prandial pain are classic long and short cases. For the senior resident, it is an area where judgement matters more than technical skill alone, because the commonest serious error (a major bile duct injury during a routine cholecystectomy) is largely a failure of recognition, not of dexterity.

This lecture covers the surgical anatomy of the extrahepatic biliary tree and its variants, the physiology of bile and the pathogenesis of gallstones, and the full clinical spectrum from asymptomatic stones to biliary colic, acute cholecystitis, choledocholithiasis, acute cholangitis, gallstone pancreatitis, Mirizzi syndrome and gallstone ileus. It sets out the internationally used classification and severity systems, chiefly the Tokyo Guidelines 2018 (TG18) for acute cholecystitis and acute cholangitis, the American Society for Gastrointestinal Endoscopy (ASGE) 2019 risk stratification for common bile duct stones, the Csendes classification of Mirizzi syndrome and the Strasberg classification of bile duct injury.

The operative sections describe the steps of laparoscopic cholecystectomy, the critical view of safety, the recognition of the difficult gallbladder and the bailout options (subtotal cholecystectomy, cholecystostomy and conversion), intraoperative cholangiography, common bile duct exploration and the management of bile leaks and bile duct injuries. Special groups are considered: pregnant women, children (in whom haemolytic disease, particularly sickle cell disease, is a dominant cause of stones in our population), the elderly and frail, and patients with cirrhosis.

Throughout, the lecture addresses practice in resource-limited settings such as ours. Endoscopic retrograde cholangiopancreatography (ERCP), magnetic resonance cholangiopancreatography (MRCP) and endoscopic ultrasound are not available around the clock in many Nigerian hospitals, and the surgeon must still be able to manage a jaundiced patient with stones by open common bile duct exploration, choose sensibly between a T-tube and primary closure, and know when to drain and refer rather than persist. Gallstone disease was once regarded as uncommon in sub-Saharan Africa, but hospital series from Nigeria and other West African countries describe it increasingly often, a change usually attributed to urbanisation, dietary change, rising obesity and wider access to ultrasound. The principles in this lecture therefore matter more each year to surgeons in our region.`,

  learningObjectives: [
    `Describe the surgical anatomy of the gallbladder, cystic duct, hepatocystic triangle and extrahepatic bile ducts, and list the arterial and ductal variants that predispose to injury`,
    `Explain the pathogenesis of cholesterol, black pigment and brown pigment stones, and relate each to its risk factors, including haemolytic disease such as sickle cell anaemia`,
    `Diagnose and grade acute cholecystitis and acute cholangitis using the Tokyo Guidelines 2018, and select management, including the timing of cholecystectomy or drainage, according to grade and fitness`,
    `Stratify the risk of common bile duct stones using the ASGE 2019 criteria and choose between ERCP, MRCP, endoscopic ultrasound, intraoperative cholangiography and surgical exploration`,
    `Describe the steps of a safe laparoscopic cholecystectomy, define the critical view of safety and outline the bailout options for the difficult gallbladder`,
    `Recognise and classify bile leaks and bile duct injuries (Strasberg), and outline their immediate and definitive management, including the place of Roux-en-Y hepaticojejunostomy`,
    `Recognise and manage Mirizzi syndrome, gallstone ileus and gallstone pancreatitis, including the timing of cholecystectomy after biliary pancreatitis`,
    `Adapt the management of gallstone disease to pregnancy, childhood, old age, cirrhosis and sickle cell disease, and to settings without round-the-clock endoscopy or cross-sectional imaging`,
  ],

  sections: [
    {
      title: `Surgical Anatomy of the Biliary Tree`,
      content: `Safe biliary surgery rests on anatomy, and in particular on the recognition that textbook anatomy is present in only a minority of patients. Most bile duct injuries happen because a surgeon misidentifies the common bile duct as the cystic duct, a "classical" injury pattern driven by a visual misperception that is reinforced, not corrected, as the dissection proceeds. Knowing the variants in advance is the first defence.`,
      subsections: [
        {
          title: `The Gallbladder and Extrahepatic Ducts`,
          content: `The gallbladder is a pear-shaped reservoir of about 30–50 mL lying in the gallbladder fossa on the undersurface of segments IVb and V of the liver. It is described as having a fundus, body, infundibulum (Hartmann's pouch, a sacculation in which stones commonly impact) and neck. The fundus projects beyond the inferior liver edge at the tip of the ninth costal cartilage, where the lateral border of the rectus sheath meets the costal margin; this is the point at which Murphy's sign is elicited. The gallbladder wall has mucosa, a lamina propria, a thin muscularis and a perimuscular connective tissue layer, and has no submucosa or muscularis mucosae; this is why gallbladder cancer spreads early into the liver.

The cystic duct, usually 2–4 cm long, contains the spiral folds of Heister and joins the common hepatic duct to form the common bile duct. The site of union is very variable: it may be low and parallel to the common hepatic duct, it may spiral behind it to join on its left side, or it may be very short or absent, so that the gallbladder appears to sit directly on the common duct. The right and left hepatic ducts join at the hilum to form the common hepatic duct, which lies anterior to the portal vein and to the right of the hepatic artery in the free edge of the lesser omentum.

The common bile duct is about 7–8 cm long and normally up to 6 mm in diameter in adults with an intact gallbladder, although the upper limit rises with age and after cholecystectomy. It has supraduodenal, retroduodenal, pancreatic and intraduodenal parts, and joins the main pancreatic duct to enter the second part of the duodenum at the ampulla of Vater, surrounded by the sphincter of Oddi. The blood supply of the supraduodenal duct is axial, running mainly in vessels at the 3 o'clock and 9 o'clock positions and arising predominantly from below (gastroduodenal and retroduodenal arteries). Excessive circumferential dissection of the duct therefore devascularises it and causes ischaemic strictures, a principle that governs both duct exploration and repair.`,
        },
        {
          title: `The Hepatocystic Triangle and Cystic Artery`,
          content: `The hepatocystic triangle is bounded by the cystic duct and gallbladder wall laterally, the common hepatic duct medially and the inferior surface of the liver above. Calot's original triangle used the cystic artery as its upper border, and the two terms are often used interchangeably in practice. The triangle contains the cystic artery, the cystic lymph node of Lund (Mascagni's node), fat and lymphatics, and sometimes an aberrant or accessory right hepatic duct or a looping right hepatic artery.

The cystic artery usually arises from the right hepatic artery within the triangle and divides into anterior (superficial) and posterior (deep) branches on the gallbladder wall. It may arise from the left hepatic, common hepatic or gastroduodenal artery, may pass anterior to the common hepatic duct, or may be doubled. The right hepatic artery itself can form a "caterpillar hump" or Moynihan's hump that loops close to the gallbladder neck and is easily mistaken for the cystic artery.

Rouvière's sulcus is a cleft on the inferior surface of the right lobe that marks the level of the right portal pedicle. Dissection that is kept anterior to and above the line of Rouvière's sulcus (the "R4U line" in some teaching) is kept away from the common bile duct. The cystic plate is the fibrous layer on the liver surface in the gallbladder bed, and the correct plane of dissection is between the gallbladder and the plate, not deep to it, where the middle hepatic vein tributaries and occasionally a subvesical duct lie.`,
        },
        {
          title: `Variants That Matter in Theatre`,
          content: `The following variants are those most often implicated in bile duct and vascular injury.

| Variant | Why it matters | How to protect the patient |
|---|---|---|
| Short or absent cystic duct | Common duct is tented and taken for the cystic duct | Achieve the critical view; consider cholangiography |
| Low or parallel cystic duct insertion | Long common wall with the common hepatic duct | Do not dissect down to the duct junction |
| Aberrant right sectoral duct joining the cystic duct or common hepatic duct | Divided during dissection, causing Strasberg B or C injury | Keep dissection on the gallbladder; check the cut ends |
| Right hepatic artery looping near the gallbladder neck | Mistaken for the cystic artery and clipped | Trace any artery onto the gallbladder wall before clipping |
| Subvesical duct in the gallbladder bed | Bile leak after an otherwise uneventful operation | Stay in the plane between gallbladder and cystic plate |
| Cystic artery passing anterior to the common hepatic duct | Clipped together with the duct | Identify the artery on the gallbladder side only |`,
        },
      ],
    },
    {
      title: `Bile Physiology and Gallstone Pathogenesis`,
      content: `The liver secretes about 500–1000 mL of bile per day. Bile is an aqueous solution of bile salts, phospholipids (mainly lecithin), cholesterol, conjugated bilirubin, electrolytes and proteins. Between meals the sphincter of Oddi is closed and bile is diverted into the gallbladder, where it is concentrated up to tenfold by active absorption of sodium, chloride and water. After a meal, cholecystokinin released from the duodenal mucosa in response to fat and amino acids causes gallbladder contraction and sphincter relaxation. About 95% of bile salts are reabsorbed in the terminal ileum and return to the liver in the enterohepatic circulation, which is why ileal resection or disease predisposes to gallstones.

Cholesterol is insoluble in water and is held in solution in mixed micelles and vesicles formed with bile salts and lecithin. The relationship is described by Admirand and Small's triangular phase diagram: when the proportion of cholesterol exceeds the capacity of the bile salts and phospholipid to solubilise it, bile becomes supersaturated ("lithogenic") and cholesterol monohydrate crystals can nucleate.`,
      subsections: [
        {
          title: `Cholesterol Stones`,
          content: `Three defects combine in the formation of cholesterol stones, and all three are usually needed.

1. Cholesterol supersaturation of bile, from increased hepatic cholesterol secretion (obesity, oestrogens, rapid weight loss, genetic variants of the hepatic cholesterol transporter ABCG5/G8) or decreased bile salt secretion.
2. Accelerated nucleation, promoted by mucin glycoproteins and other pronucleating proteins secreted by the gallbladder mucosa.
3. Gallbladder hypomotility and stasis, seen in pregnancy, prolonged fasting, total parenteral nutrition, somatostatin analogue therapy, spinal cord injury and diabetes.

Biliary sludge, a suspension of cholesterol crystals and calcium bilirubinate in mucin, is often the precursor of stones and can itself cause colic, cholecystitis and pancreatitis. Most gallstones seen in adult surgical practice are cholesterol or mixed stones; pure cholesterol stones are pale, large and often solitary.`,
        },
        {
          title: `Pigment Stones and Haemolysis`,
          content: `Black pigment stones form in the gallbladder from calcium bilirubinate polymer when the bilirubin load is high or when the enterohepatic circulation of bilirubin is increased. They are small, hard, multiple and often radio-opaque. Their principal causes are chronic haemolysis (sickle cell disease, hereditary spherocytosis, thalassaemia, glucose-6-phosphate dehydrogenase deficiency with recurrent haemolysis), cirrhosis, ileal disease or resection, and long-term parenteral nutrition. In Nigeria, where sickle cell disease is common, pigment gallstones in children and young adults with haemoglobin SS disease are a frequent clinical problem, and any child or adolescent with gallstones should be investigated for haemolysis.

Brown pigment stones are soft, earthy and form in the bile ducts themselves, behind strictures or in dilated ducts colonised by bacteria. Bacterial beta-glucuronidase deconjugates bilirubin, which precipitates with calcium. They are associated with biliary infection, parasitic infestation (Ascaris lumbricoides and the liver flukes Clonorchis and Opisthorchis), choledochal cysts and long-standing biliary obstruction, and they are the stones of recurrent pyogenic cholangitis, a condition seen mainly in East and South-East Asia. Brown pigment stones found in the duct years after cholecystectomy are primary duct stones, as distinct from secondary stones that have migrated from the gallbladder.

| Feature | Cholesterol or mixed | Black pigment | Brown pigment |
|---|---|---|---|
| Site of formation | Gallbladder | Gallbladder | Bile ducts |
| Main constituent | Cholesterol monohydrate | Calcium bilirubinate polymer | Calcium bilirubinate and fatty acid soaps |
| Typical appearance | Yellow, faceted, sometimes solitary | Small, black, hard, multiple | Brown, soft, crumbly |
| Radio-opacity | Usually radiolucent | Often radio-opaque | Radiolucent |
| Key associations | Obesity, female sex, oestrogen, rapid weight loss | Haemolysis, cirrhosis, ileal disease | Biliary infection, stasis, parasites, strictures |
| Bacteria in bile | Uncommon | Uncommon | Usual |`,
        },
      ],
    },
    {
      title: `Epidemiology and Risk Factors`,
      content: `Gallstones are found in roughly 10–20% of adults in Europe and North America, with very high prevalence in some populations, notably Native American groups and parts of South America, and lower prevalence in much of Asia and sub-Saharan Africa. Prevalence rises steeply with age, and women are affected about two to three times as often as men during the reproductive years, the difference narrowing after the menopause. The great majority of people with gallstones (about 80% in population studies) never develop symptoms; the annual risk of developing biliary pain in an asymptomatic person is commonly quoted at 1–4%, and the risk of a complication without preceding pain is lower still.

In West Africa, gallstone disease was historically described as rare, and older surgical teaching attributed this to a high-fibre, low-fat diet. More recent hospital-based studies from Nigeria and neighbouring countries describe gallstones and cholecystectomy far more often, with a profile that increasingly resembles that of high-income countries: middle-aged, overweight women with cholesterol or mixed stones, alongside a distinct group of younger patients with haemolytic pigment stones. Population-based prevalence data for Nigeria are limited, and the apparent increase is partly due to the wide availability of abdominal ultrasound, which detects stones that would previously have gone unrecognised.`,
      subsections: [
        {
          title: `Risk Factors for Gallstones`,
          content: `The mnemonic "fair, fat, female, fertile and forty" is memorable but incomplete and is unhelpful in our population, where "fair" carries no meaning. A more useful list follows.

| Category | Risk factor |
|---|---|
| Non-modifiable | Increasing age, female sex, family history, ethnicity, genetic variants (ABCG8) |
| Hormonal | Pregnancy and multiparity, oestrogen therapy, combined oral contraceptives |
| Metabolic | Obesity, metabolic syndrome, type 2 diabetes, hypertriglyceridaemia |
| Weight change | Rapid weight loss, very low calorie diets, bariatric surgery |
| Gut and liver | Ileal resection or Crohn's disease, cirrhosis, parenteral nutrition |
| Haemolysis | Sickle cell disease, spherocytosis, thalassaemia |
| Drugs | Ceftriaxone (biliary pseudolithiasis, especially in children), octreotide, fibrates, oestrogens |
| Stasis | Prolonged fasting, spinal cord injury, critical illness, vagotomy |

Ceftriaxone deserves particular mention in Nigerian practice because it is used so widely: it is excreted in bile, can precipitate as calcium ceftriaxone sludge, and can cause biliary colic or even pancreatitis. The sludge usually resolves after the drug is stopped, and it should not prompt a cholecystectomy on its own.`,
        },
      ],
    },
    {
      title: `Clinical Spectrum of Gallbladder Stones`,
      content: `The clinical consequences of gallstones follow from where the stone goes. A stone that intermittently obstructs the cystic duct causes biliary colic; one that impacts and stays causes acute cholecystitis; one that passes into the common bile duct may cause obstructive jaundice, cholangitis or pancreatitis; one that erodes through the gallbladder wall into the bowel may cause gallstone ileus; and chronic inflammation is associated with gallbladder cancer. Thinking in this way helps the student organise the history and the differential diagnosis.

| Condition | Pain | Fever | Jaundice | Key findings |
|---|---|---|---|---|
| Biliary colic | Epigastric or right upper quadrant, steady, 30 minutes to a few hours | No | No | Normal white cell count and liver tests |
| Acute cholecystitis | Persistent beyond 6 hours, right upper quadrant, Murphy's sign | Often | Mild or none | Raised white cell count and CRP, thickened gallbladder wall |
| Choledocholithiasis | Colicky or none | No | Fluctuating | Dilated duct, cholestatic liver tests |
| Acute cholangitis | Right upper quadrant | High, with rigors | Yes | Dilated duct, sepsis, may be shocked or confused |
| Gallstone pancreatitis | Epigastric, radiating to the back | Variable | Transient | Amylase or lipase above three times normal |
| Gallstone ileus | Colicky, central | No | No | Small bowel obstruction, pneumobilia |`,
      subsections: [
        {
          title: `Biliary Colic and Chronic Cholecystitis`,
          content: `"Colic" is a misnomer: biliary pain is a steady, severe ache in the epigastrium or right upper quadrant that builds over minutes, lasts from about 30 minutes to several hours and then subsides. It may radiate to the right scapula or shoulder tip, often follows a fatty or large meal or wakes the patient at night, and is commonly accompanied by nausea and vomiting. Pain lasting more than about 6 hours, or associated with fever, suggests acute cholecystitis rather than simple colic. Bloating, belching, flatulence and fatty food intolerance are non-specific dyspeptic symptoms that are just as common in people without stones; they are poor predictors of relief after cholecystectomy, and the patient must be counselled accordingly.

Chronic cholecystitis is a histological diagnosis of a thickened, fibrosed, often contracted gallbladder, usually in patients with recurrent episodes of colic. Clinically it behaves as recurrent biliary pain. The differential diagnosis of recurrent upper abdominal pain in our setting includes peptic ulcer disease, functional dyspepsia, gastro-oesophageal reflux, chronic pancreatitis, hepatic causes such as amoebic liver abscess and hepatitis, right-sided pyelonephritis or renal colic, and, importantly in older patients, myocardial ischaemia.

Uncomplicated colic is managed with analgesia, a non-steroidal anti-inflammatory drug being the first choice where not contraindicated (for example diclofenac 75 mg by intramuscular injection), and elective laparoscopic cholecystectomy. Waiting lists are long in many public hospitals, and every attack carries a risk of a complicated presentation, so symptomatic patients should be prioritised and warned to return if pain persists, fever develops or the eyes become yellow.`,
        },
        {
          title: `Asymptomatic Gallstones`,
          content: `Most incidentally detected gallstones should be left alone, because the cumulative risk of symptoms is low and cholecystectomy carries a small but real risk of bile duct injury and other complications. International guidance, including the European Association for the Study of the Liver (EASL) 2016 guideline and the NICE gallstone disease guideline, does not recommend routine prophylactic cholecystectomy. Selected groups are offered surgery because their risk of complications or of cancer is higher.

- Patients with sickle cell disease and gallstones, because biliary symptoms are hard to distinguish from abdominal crisis and emergency surgery in crisis is hazardous; elective cholecystectomy with appropriate preoperative preparation is widely practised.
- A porcelain (calcified) gallbladder, historically linked with cancer, although the true risk is lower than once believed and depends on the pattern of calcification.
- Gallbladder polyps of 10 mm or more, or smaller polyps that are growing or associated with risk factors for malignancy.
- Very large stones (commonly quoted as over 3 cm) and populations with a high incidence of gallbladder cancer.
- An anomalous pancreaticobiliary junction, which predisposes to gallbladder cancer.
- Patients undergoing another abdominal operation in whom the gallbladder is easily accessible, or those about to undergo transplantation, may be considered case by case.

Diabetes, once thought to be an indication, is no longer considered one on its own.`,
        },
      ],
    },
    {
      title: `Investigations and Their Interpretation`,
      content: `Investigations answer four questions in sequence: are there stones, is the gallbladder inflamed, is the common bile duct obstructed, and is the patient septic or developing organ dysfunction. The choice of test depends as much on what is available at the time as on what is ideal, and a careful clinical assessment with ultrasound and liver tests will settle most cases.`,
      subsections: [
        {
          title: `Laboratory Tests`,
          content: `A full blood count, C-reactive protein, liver biochemistry, serum amylase or lipase, urea, electrolytes and creatinine, and a clotting profile are the core tests. Simple biliary colic gives normal results. Acute cholecystitis typically causes a leucocytosis and raised CRP with mildly abnormal liver tests; a mild rise in bilirubin can occur from inflammatory oedema around the duct or Mirizzi syndrome without any stone in the common duct.

A cholestatic pattern, with alkaline phosphatase and gamma-glutamyl transferase rising more than the transaminases and with conjugated hyperbilirubinaemia, suggests duct obstruction. In the first hours after a stone impacts at the ampulla, however, the transaminases can rise sharply (sometimes above 1000 IU/L) before the alkaline phosphatase follows, and this pattern is easily misread as hepatitis. A bilirubin above about 68 µmol/L (4 mg/dL) in a patient with a dilated duct makes a duct stone very likely. In sickle cell disease, unconjugated hyperbilirubinaemia from haemolysis is always present, so the conjugated fraction, the enzymes and the duct diameter are the useful markers. Blood cultures should be taken in every febrile patient before antibiotics are given.`,
        },
        {
          title: `Imaging`,
          content: `Transabdominal ultrasound is the first-line test. It detects gallbladder stones with a sensitivity and specificity above 90%: stones are echogenic, mobile and cast an acoustic shadow. In acute cholecystitis it may show a thickened wall (usually taken as 4 mm or more, although thresholds vary and wall thickening also occurs in hypoalbuminaemia, ascites, hepatitis and heart failure), pericholecystic fluid, gallbladder distension, an impacted stone in the neck and a sonographic Murphy's sign. It measures the common bile duct but detects duct stones themselves poorly, particularly in the distal duct obscured by duodenal gas. Its accuracy depends on the operator and on the patient's habitus.

| Test | Main use | Strengths | Limitations |
|---|---|---|---|
| Ultrasound | Gallbladder stones, cholecystitis, duct diameter | Cheap, portable, no radiation, widely available | Misses many duct stones; operator dependent |
| CT with contrast | Complications, alternative diagnoses, pancreatitis severity | Shows perforation, abscess, gas, tumours | Misses many radiolucent stones; radiation; cost |
| MRCP | Non-invasive duct imaging | Detects duct stones, strictures and variants | Cost, availability, claustrophobia, misses tiny stones |
| Endoscopic ultrasound | Small distal duct stones, ampullary lesions | Most sensitive for small duct stones | Needs endoscopist and sedation; limited availability |
| HIDA scintigraphy | Equivocal acute cholecystitis, bile leak | Non-filling of the gallbladder confirms cystic duct obstruction | Limited availability; fasting and opioids affect results |
| ERCP | Therapy for duct stones and leaks | Diagnosis and treatment in one sitting | Invasive; pancreatitis, bleeding, perforation |
| Intraoperative cholangiography | Duct anatomy and stones during surgery | Confirms anatomy, detects stones | Needs fluoroscopy; adds time |

ERCP should be reserved for patients who need a therapeutic procedure. Its complications include post-ERCP pancreatitis (in several per cent of procedures, more in young women and when the pancreatic duct is cannulated), haemorrhage after sphincterotomy, duodenal perforation and cholangitis. A single dose of rectal indomethacin or diclofenac 100 mg immediately before or after ERCP reduces post-ERCP pancreatitis and is recommended by the European Society of Gastrointestinal Endoscopy for patients without contraindication.

A plain abdominal radiograph shows only the minority of stones that are calcified, but it may reveal gas in the biliary tree, gas in the gallbladder wall in emphysematous cholecystitis, or the features of gallstone ileus.`,
        },
      ],
    },
    {
      title: `Acute Cholecystitis`,
      content: `Acute calculous cholecystitis follows impaction of a stone in the gallbladder neck or cystic duct. Continuing secretion into an obstructed gallbladder raises intraluminal pressure; lysolecithin released from lecithin by phospholipase injures the mucosa, prostaglandins amplify the inflammation, and secondary bacterial infection (most often Escherichia coli, Klebsiella, Enterococcus and anaerobes) follows in about half of cases. If the obstruction persists, the rising pressure compromises the wall's blood supply, leading to gangrene, empyema and perforation.

The patient presents with right upper quadrant pain that persists beyond the usual duration of colic, with fever, anorexia, nausea and vomiting. Murphy's sign is the arrest of inspiration when the examiner's fingers, placed under the right costal margin at the tip of the ninth costal cartilage, meet the descending inflamed gallbladder; the same manoeuvre on the left should be painless. A tender mass in the right upper quadrant suggests an empyema, a phlegmon formed by omentum wrapped around the gallbladder, or a mucocoele. Jaundice is unusual and should raise the possibility of a duct stone, cholangitis or Mirizzi syndrome. Boas' sign (hyperaesthesia below the right scapula) is classically described but rarely helpful.`,
      subsections: [
        {
          title: `TG18 Diagnostic Criteria`,
          content: `The Tokyo Guidelines, first published in 2007 and revised in 2013 and 2018, provide the internationally used diagnostic and severity criteria.

| Domain | Criteria |
|---|---|
| A. Local signs of inflammation | Murphy's sign; right upper quadrant mass, pain or tenderness |
| B. Systemic signs of inflammation | Fever; raised CRP; raised white cell count |
| C. Imaging findings | Imaging characteristic of acute cholecystitis |

A suspected diagnosis requires one item in A and one item in B. A definite diagnosis requires one item in A, one item in B and C. The criteria are a framework and not a substitute for judgement: elderly and diabetic patients can have gangrenous cholecystitis with little fever or tenderness.`,
        },
        {
          title: `TG18 Severity Grading`,
          content: `| Grade | Definition |
|---|---|
| Grade III (severe) | Dysfunction of any one organ system: cardiovascular (hypotension needing dopamine at 5 µg/kg/min or more, or any noradrenaline); neurological (reduced conscious level); respiratory (PaO2/FiO2 ratio below 300); renal (oliguria or creatinine above 2.0 mg/dL); hepatic (INR above 1.5); haematological (platelets below 100 × 10⁹/L) |
| Grade II (moderate) | Any one of: white cell count above 18 × 10⁹/L; palpable tender right upper quadrant mass; symptoms for more than 72 hours; marked local inflammation (gangrenous or emphysematous cholecystitis, pericholecystic or hepatic abscess, biliary peritonitis) |
| Grade I (mild) | Acute cholecystitis that meets neither Grade II nor Grade III criteria |

Grade II criteria predict a technically difficult operation; Grade III criteria predict mortality and determine whether the patient can safely undergo surgery at all.`,
        },
        {
          title: `Management and Timing of Surgery`,
          content: `Initial management for every grade is admission, intravenous fluids, analgesia, nil by mouth while vomiting, blood cultures where febrile, and intravenous antibiotics. Reasonable empirical regimens for community-acquired cholecystitis include co-amoxiclav 1.2 g intravenously 8-hourly, or ceftriaxone 1–2 g intravenously once daily with metronidazole 500 mg intravenously 8-hourly; piperacillin–tazobactam 4.5 g intravenously 6–8-hourly is reserved for severe or healthcare-associated infection. Local antibiograms should guide the choice, and regimens differ between guidelines. In Grade I disease, antibiotics can be stopped within 24 hours of cholecystectomy; where the gallbladder was gangrenous or perforated, a short course of about 4–7 days is usual.

The TG18 management flowchart is summarised below.

1. Grade I: early laparoscopic cholecystectomy if the patient is fit for surgery; if not, antibiotics with interval surgery or observation.
2. Grade II: early laparoscopic cholecystectomy by an experienced surgeon if the patient is fit (assessed by the Charlson comorbidity index and ASA grade); otherwise antibiotics with gallbladder drainage if there is no response, then delayed cholecystectomy when fit.
3. Grade III: organ support first; early laparoscopic cholecystectomy only in an advanced centre for selected patients whose organ dysfunction is cardiovascular or renal and rapidly reversible, and who have no adverse predictors such as jaundice, neurological dysfunction or respiratory dysfunction; otherwise urgent or early gallbladder drainage, with delayed cholecystectomy when fit.

The timing of surgery is the most examined decision. Randomised evidence, including the German ACDC trial (Gutt and colleagues, 2013), showed that cholecystectomy performed during the index admission, ideally within 24–72 hours of admission, gives lower overall morbidity, a shorter total hospital stay and lower cost than "cooling off" with antibiotics and returning after 6–12 weeks. Delayed surgery also exposes the patient to recurrent attacks and complications while waiting, and a substantial proportion are readmitted. The World Society of Emergency Surgery (WSES) 2020 guideline supports early cholecystectomy within 7 days of admission and within 10 days of symptom onset, accepting that the operation becomes harder as the inflammation matures. Between about the end of the first week and six weeks, dense, vascular adhesions make surgery most difficult, and many surgeons prefer to wait until the inflammation has settled if the window for early surgery has passed.

Where no theatre slot or no experienced surgeon is available, safe delayed surgery is better than unsafe early surgery. The goal is to remove the gallbladder without injuring the bile duct, not to meet a target time.`,
        },
        {
          title: `Gallbladder Drainage and Complications`,
          content: `Percutaneous cholecystostomy, placed under ultrasound guidance through a transhepatic route, decompresses the gallbladder in patients too ill for surgery. It can be done under local anaesthesia at the bedside. The tube is left until the cholecystitis settles and a tubogram confirms a patent cystic duct, usually several weeks; interval cholecystectomy is then offered to those who become fit. In a randomised comparison of high-risk patients (the CHOCOLATE trial, Loozen and colleagues, 2018), laparoscopic cholecystectomy gave fewer major complications than percutaneous drainage, so drainage is not a default for every elderly patient but a tool for those who genuinely cannot tolerate surgery. Endoscopic transpapillary or ultrasound-guided transmural drainage are alternatives in expert centres.

Complications of acute cholecystitis include the following.

- Empyema: a pus-filled gallbladder, with a swinging fever and a tender mass; it needs urgent drainage or cholecystectomy.
- Gangrene and perforation: classified by Niemeier into type I (acute free perforation with biliary peritonitis), type II (subacute perforation contained as a pericholecystic abscess) and type III (chronic perforation forming a cholecystoenteric fistula).
- Emphysematous cholecystitis: gas in the wall or lumen from gas-forming organisms such as Clostridium species, more common in men with diabetes and acalculous in a substantial minority; it carries a high risk of gangrene and needs urgent surgery.
- Mucocoele: a distended gallbladder full of clear mucus behind a stone that has obstructed a non-infected gallbladder.

Acute acalculous cholecystitis occurs without stones, most often in critically ill patients after major surgery, trauma, burns, sepsis or prolonged parenteral nutrition. Stasis and ischaemia are the main mechanisms, and gangrene and perforation are frequent. Diagnosis is difficult in a sedated patient and rests on ultrasound or CT; treatment is percutaneous cholecystostomy or cholecystectomy depending on the patient's condition. In tropical practice, acalculous cholecystitis can also accompany typhoid fever, malaria, leptospirosis and HIV-associated infections.`,
        },
      ],
    },
    {
      title: `Choledocholithiasis`,
      content: `Common bile duct stones are found in roughly 10–20% of patients with symptomatic gallbladder stones, and the proportion rises with age. Most are secondary stones that have passed from the gallbladder; primary stones form in the duct itself, usually brown pigment stones behind stasis or strictures. Stones discovered within about two years of cholecystectomy are usually considered retained, and those found later are recurrent.

The presentation ranges from no symptoms, through biliary pain with abnormal liver tests, to obstructive jaundice with dark urine, pale stools and pruritus, to cholangitis or pancreatitis. Jaundice from stones characteristically fluctuates and is accompanied by pain, whereas painless, progressive jaundice with a palpable gallbladder suggests malignant obstruction. Courvoisier's law states that in the presence of jaundice a palpable gallbladder is unlikely to be due to stones, because a gallbladder diseased by stones is usually fibrosed and unable to distend. There are well-known exceptions (a stone in the cystic duct with a separate duct stone, or a stone in the duct with a normal gallbladder), so it is a guide and not a rule.`,
      subsections: [
        {
          title: `ASGE 2019 Risk Stratification`,
          content: `The ASGE 2019 guideline replaced earlier predictors with a simpler scheme designed to keep diagnostic ERCP to a minimum.

| Risk | Criteria (any one) | Recommended approach |
|---|---|---|
| High | Duct stone seen on ultrasound or cross-sectional imaging; total bilirubin above 4 mg/dL (about 68 µmol/L) with a dilated duct; ascending cholangitis | ERCP (or surgical duct exploration where expertise exists) |
| Intermediate | Abnormal liver tests; age over 55 years; dilated duct on ultrasound or cross-sectional imaging | EUS, MRCP, laparoscopic ultrasound or intraoperative cholangiography before or during cholecystectomy |
| Low | None of the above | Cholecystectomy without further duct imaging |

A dilated duct is generally taken as more than 6 mm with the gallbladder in situ. Many surgeons in resource-limited settings still use the older practice of proceeding straight to ERCP when liver tests and duct diameter are both abnormal, which is reasonable where MRCP and EUS cannot be obtained, provided the patient understands the risks of an ERCP that may turn out to be unnecessary.`,
        },
        {
          title: `Treatment Options for Duct Stones`,
          content: `There are three accepted strategies for a patient with gallbladder and duct stones, and they are broadly equivalent in stone clearance when done by experienced teams.

1. Preoperative ERCP with sphincterotomy and stone extraction, followed by laparoscopic cholecystectomy, ideally within the same admission or within a few days. This is the commonest pathway where endoscopy is readily available.
2. Single-stage laparoscopic cholecystectomy with laparoscopic common bile duct exploration, either transcystic (for small stones in a cystic duct of adequate calibre) or by choledochotomy (for larger stones in a duct of at least about 8 mm). This avoids a second procedure and preserves the sphincter but needs equipment such as a choledochoscope and specific skills.
3. Laparoscopic cholecystectomy with intraoperative cholangiography, followed by postoperative ERCP for any stones found.

Open common bile duct exploration through a supraduodenal choledochotomy remains essential knowledge. The duct is opened longitudinally between stay sutures on its anterior surface, stones are removed with Desjardins forceps, scoops, irrigation with a soft catheter and, where available, a choledochoscope, and the duct is closed either over a T-tube or primarily. Primary closure has been shown in several randomised trials and meta-analyses to give shorter hospital stay and fewer tube-related complications than T-tube drainage when the duct is clear and of adequate size, but a T-tube remains a sensible choice when clearance is uncertain, the duct is inflamed or small, or postoperative ERCP will not be available to deal with a retained stone. A T-tube cholangiogram is performed at about 7–10 days and the tube is removed once a mature tract has formed, commonly after 2–6 weeks; retained stones can be extracted through the mature tract under radiological control.

When the duct is grossly dilated and full of stones, or when primary duct stones and a distal stricture are present, a biliary drainage procedure is considered: choledochoduodenostomy (side-to-side, with the risk of sump syndrome) or Roux-en-Y choledochojejunostomy. Transduodenal sphincteroplasty is now rarely performed. Large or impacted stones that cannot be removed endoscopically may be fragmented by mechanical, electrohydraulic or laser lithotripsy, or temporarily managed with a plastic stent, which also allows a frail patient to be treated in stages.`,
        },
      ],
    },
    {
      title: `Acute Cholangitis`,
      content: `Acute cholangitis is infection of an obstructed biliary system. Obstruction raises intraductal pressure above the level at which bile is secreted, and at pressures above about 25 cmH2O bacteria and endotoxin reflux through the hepatocyte junctions into the hepatic sinusoids and the systemic circulation (cholangiovenous and cholangiolymphatic reflux). The clinical picture is therefore one of bacteraemia and sepsis, and it can progress to septic shock within hours. Stones are the commonest cause; others include benign and malignant strictures, blocked stents, parasites (Ascaris can migrate into the duct and is a recognised cause in endemic areas), and instrumentation of an obstructed duct without adequate drainage.

Charcot's triad of fever with rigors, jaundice and right upper quadrant pain is specific but insensitive: in modern series it is present in only a quarter to a half of patients, which is why the TG18 criteria were developed. Reynolds' pentad adds confusion and hypotension, and indicates severe obstructive suppurative cholangitis with a high mortality unless the duct is drained.`,
      subsections: [
        {
          title: `TG18 Criteria for Acute Cholangitis`,
          content: `| Domain | Criteria |
|---|---|
| A. Systemic inflammation | Fever above 38 °C or shaking chills; laboratory evidence of inflammation (abnormal white cell count, raised CRP) |
| B. Cholestasis | Jaundice (bilirubin 2 mg/dL or more); abnormal liver tests above 1.5 times the upper limit of normal |
| C. Imaging | Biliary dilatation; evidence of the cause on imaging (stone, stricture, stent) |

A suspected diagnosis requires one item in A plus one item in either B or C. A definite diagnosis requires one item in each of A, B and C.

| Grade | Definition |
|---|---|
| Grade III (severe) | Dysfunction of at least one organ system, defined as for acute cholecystitis |
| Grade II (moderate) | Any two of: white cell count above 12 or below 4 × 10⁹/L; fever of 39 °C or more; age 75 years or more; bilirubin 5 mg/dL or more; albumin below 0.7 times the lower limit of normal |
| Grade I (mild) | Meets neither Grade II nor Grade III criteria |`,
        },
        {
          title: `Management of Cholangitis`,
          content: `The treatment of cholangitis is antibiotics plus drainage, and drainage is what saves lives in severe disease.

1. Resuscitate: intravenous crystalloid, oxygen, urinary catheter and hourly urine output, and vasopressors in a high-dependency setting if hypotension persists after fluids.
2. Take blood cultures and start intravenous antibiotics within the first hour in septic patients; piperacillin–tazobactam 4.5 g 6–8-hourly, or a third-generation cephalosporin with metronidazole, are common choices, adjusted to culture results. Bile should be sent for culture at drainage.
3. Correct coagulopathy with intravenous vitamin K (10 mg) and fresh frozen plasma if a procedure is imminent and the INR is high.
4. Drain the bile duct according to grade: Grade I usually responds to antibiotics, with drainage if there is no improvement within about 24 hours; Grade II needs early drainage; Grade III needs urgent drainage as soon as the patient has been stabilised enough to undergo it.
5. Treat the cause definitively once the patient has recovered, which for stones usually means duct clearance and cholecystectomy.

Endoscopic drainage (ERCP with sphincterotomy and stone extraction, or simply placement of a plastic stent or nasobiliary drain in an unstable patient) is the method of choice. Percutaneous transhepatic biliary drainage is the alternative when ERCP fails or is impossible, for example after gastric surgery. Open surgical drainage (choledochotomy and T-tube insertion, without prolonged attempts at stone clearance) carries a higher mortality in severe cholangitis but remains a life-saving option where neither endoscopic nor radiological drainage is available. In this situation the aim is a short operation that decompresses the duct; definitive clearance can wait. Once the source has been controlled by adequate drainage, TG18 recommends a course of antibiotics of about 4–7 days.`,
        },
      ],
    },
    {
      title: `Gallstone Pancreatitis, Mirizzi Syndrome and Gallstone Ileus`,
      content: `These three conditions are less common than cholecystitis but are examination favourites, and each has a management principle that differs from the general rules for gallstone disease.`,
      subsections: [
        {
          title: `Gallstone Pancreatitis`,
          content: `Gallstones are the commonest cause of acute pancreatitis in most series worldwide. A small stone or sludge passing through the ampulla causes transient obstruction of the pancreatic duct and reflux, triggering intra-pancreatic activation of trypsinogen. The diagnosis requires two of three features: characteristic epigastric pain radiating to the back; serum amylase or lipase at least three times the upper limit of normal; and characteristic imaging findings. An alanine aminotransferase above about three times normal at presentation strongly suggests a biliary cause. Ultrasound should be performed in every patient with pancreatitis to look for gallstones.

Severity is classified by the revised Atlanta classification of 2012 into mild (no organ failure or local complications), moderately severe (transient organ failure under 48 hours or local complications) and severe (persistent organ failure beyond 48 hours). Treatment is supportive: goal-directed fluid resuscitation, analgesia, early enteral feeding and monitoring for organ failure. Antibiotics are not given prophylactically.

Two points are specific to gallstone pancreatitis.

- Urgent ERCP is indicated for coexisting cholangitis. Without cholangitis, urgent ERCP does not improve outcome even in predicted severe disease (shown in the Dutch APEC trial, Schepers and colleagues, 2020); ERCP is reserved for persistent duct obstruction.
- In mild gallstone pancreatitis, cholecystectomy should be performed during the same admission. The Dutch PONCHO trial (da Costa and colleagues, 2015) showed that interval cholecystectomy after discharge led to a substantially higher rate of readmission for recurrent biliary events. In severe pancreatitis with peripancreatic collections, cholecystectomy is deferred until the collections resolve or until about 6 weeks, and is combined with any necrosectomy if one is needed.

In patients unfit for cholecystectomy, endoscopic sphincterotomy reduces the risk of recurrent pancreatitis, although not of cholecystitis.`,
        },
        {
          title: `Mirizzi Syndrome`,
          content: `Mirizzi syndrome is obstruction of the common hepatic duct by extrinsic compression from a stone impacted in Hartmann's pouch or the cystic duct, with or without erosion of the stone into the duct to form a cholecystobiliary fistula. It is found in a small percentage of cholecystectomies and presents with jaundice, pain and often cholangitis. Imaging shows a stone in the gallbladder neck with dilatation of the ducts above it and a normal-calibre duct below. It is often recognised only at operation, and its importance lies in the high risk of bile duct injury when a surgeon who has not recognised it dissects the fused gallbladder and duct. It is also associated with gallbladder cancer, and a mass, a thickened irregular gallbladder wall or lymphadenopathy should prompt that consideration; CA 19-9 is unreliable here because biliary obstruction and cholangitis raise it in benign disease.

| Csendes type | Description | Typical operative approach |
|---|---|---|
| I | External compression of the common hepatic duct, no fistula | Cholecystectomy, often subtotal |
| II | Fistula involving less than one third of the duct circumference | Subtotal cholecystectomy, suture of fistula or closure over a T-tube |
| III | Fistula involving one third to two thirds of the circumference | Repair using a gallbladder flap (choledochoplasty) or bilioenteric anastomosis |
| IV | Fistula involving more than two thirds, with destruction of the duct wall | Roux-en-Y hepaticojejunostomy |
| V | Any type with a cholecystoenteric fistula (Va without, Vb with gallstone ileus) | Treat the fistula and the duct; enterolithotomy in Vb |

Csendes described types I–IV in 1989; type V was added later by Beltrán and Csendes, and many surgeons also use the simpler McSherry scheme (type I external compression, type II fistula).

The safest operative principle is to open the gallbladder fundus first, remove the stones from inside, and perform a subtotal cholecystectomy, leaving the posterior wall and the fused area on the duct rather than attempting to dissect the hepatocystic triangle. Preoperative ERCP with a stent decompresses the duct, treats cholangitis and helps the surgeon identify the duct during operation.`,
        },
        {
          title: `Gallstone Ileus`,
          content: `Gallstone ileus is a mechanical small bowel obstruction caused by a large gallstone (usually over 2–2.5 cm) that has entered the bowel through a cholecystoenteric fistula, most often cholecystoduodenal. It is a disease of elderly women, accounts for a small fraction of all small bowel obstructions, and carries a relatively high mortality because of delayed diagnosis and comorbidity. The stone usually impacts in the terminal ileum, the narrowest part of the small bowel. The obstruction is often intermittent ("tumbling obstruction") as the stone moves and impacts again. Bouveret's syndrome is the rare variant in which the stone impacts in the duodenum or pylorus and causes gastric outlet obstruction.

Rigler's triad on a plain radiograph or CT consists of pneumobilia, small bowel obstruction and an ectopic gallstone; a change in the position of the stone on serial films is a fourth sign. CT is the most accurate test and shows all the features in most cases.

Treatment is resuscitation followed by laparotomy or laparoscopy and enterolithotomy: the stone is milked proximally to healthy bowel, removed through a longitudinal enterotomy on the antimesenteric border and the enterotomy closed transversely. The whole small bowel must be checked for further stones, because faceted stones indicate that there are others. In most patients, enterolithotomy alone is the preferred operation; the fistula frequently closes spontaneously, and a one-stage procedure (enterolithotomy, cholecystectomy and fistula repair) carries higher mortality and is reserved for fit patients in selected circumstances.`,
        },
      ],
    },
    {
      title: `Cholecystectomy: Indications and Technique`,
      content: `Laparoscopic cholecystectomy, introduced in the late 1980s, rapidly became the standard operation for symptomatic gallstones because it reduces pain, hospital stay and recovery time. It is now widely performed in Nigerian teaching and private hospitals, although open cholecystectomy remains common where equipment, consumables or trained teams are limited. The main indications are symptomatic gallstones, acute cholecystitis, gallstone pancreatitis, the selected asymptomatic groups described earlier, gallbladder polyps meeting criteria for removal and acalculous cholecystitis. Gallbladder cancer suspected before operation requires a different, oncological operation and should not be approached as a routine cholecystectomy.`,
      subsections: [
        {
          title: `Preoperative Preparation`,
          content: `Preparation covers the patient, the information and the equipment.

- Clinical: assess fitness (ASA grade, cardiorespiratory disease, diabetes control), correct anaemia and coagulopathy, and plan for patients with sickle cell disease, cirrhosis or pregnancy as described in the special groups section.
- Biliary assessment: confirm stones on ultrasound, review liver tests and duct diameter, and stratify the risk of duct stones so that duct imaging or clearance is arranged before or during the operation.
- Consent: explain the expected benefits, the possibility of conversion to open surgery, bile leak, bleeding, infection, retained stones, port-site hernia and bile duct injury, and the possibility of a subtotal cholecystectomy. Counsel that non-specific dyspeptic symptoms may not improve.
- Prophylaxis: venous thromboembolism prophylaxis according to risk. Routine antibiotic prophylaxis is not required in low-risk elective laparoscopic cholecystectomy according to several guidelines, but a single dose (for example cefazolin 2 g intravenously at induction) is commonly given and is recommended for higher-risk patients: those with recent cholecystitis, jaundice, duct stones, diabetes, age over about 60 years or immunosuppression.`,
        },
        {
          title: `Steps of Laparoscopic Cholecystectomy`,
          content: `The following sequence describes a standard four-port operation.

1. Establish a pneumoperitoneum by open (Hasson) entry at the umbilicus or by a Veress needle, at a pressure of about 12–15 mmHg, and insert the camera port.
2. Place a 10 mm epigastric working port and two 5 mm ports in the right subcostal region under vision.
3. Retract the gallbladder fundus cranially over the liver and Hartmann's pouch laterally and inferiorly, which opens the hepatocystic triangle and separates the cystic duct from the common duct.
4. Divide adhesions to the gallbladder, keeping close to its wall, and identify Rouvière's sulcus as a landmark for the level of safe dissection.
5. Incise the peritoneum on both the anterior and the posterior aspects of the gallbladder neck and dissect the hepatocystic triangle, working on the gallbladder side, until the critical view of safety is achieved.
6. Perform a time-out to confirm the critical view before any structure is clipped or divided, and document it, ideally with a photograph or video.
7. Clip and divide the cystic artery and cystic duct; use an endoloop or suture ligature for a wide cystic duct that a clip cannot occlude securely.
8. Dissect the gallbladder from the cystic plate with diathermy, staying in the correct plane, check haemostasis and bile leakage in the bed, and remove the gallbladder in a retrieval bag.
9. Close the fascia at 10 mm or larger port sites to reduce port-site hernia.

Monopolar diathermy should be used in short bursts and kept away from the common duct, because thermal injury can cause delayed leaks and strictures.`,
        },
        {
          title: `The Critical View of Safety`,
          content: `The critical view of safety, described by Strasberg in 1995, is a method of conclusive identification of the cystic duct and artery, which replaced the less reliable "infundibular technique" (identifying the cystic duct by the way it flares into the gallbladder, a view that can be produced by the common duct in severe inflammation). It has three requirements.

1. The hepatocystic triangle is cleared of fat and fibrous tissue; the common bile duct and common hepatic duct do not need to be exposed.
2. The lower one third of the gallbladder is separated from the liver bed to expose the cystic plate.
3. Two, and only two, structures are seen entering the gallbladder.

The view must be confirmed from both the anterior and the posterior aspects. If it cannot be achieved after reasonable effort, the surgeon should not clip a structure that might be the common duct, but should either obtain a cholangiogram, call a colleague or change to a bailout strategy. The multi-society SAGES "Safe Cholecystectomy" guideline of 2020 supports the critical view, the use of cholangiography when anatomy is uncertain, and subtotal cholecystectomy as the preferred bailout when the critical view cannot be achieved.`,
        },
        {
          title: `The Difficult Gallbladder and Bailout Options`,
          content: `Risk factors for a difficult operation include male sex, older age, obesity, previous upper abdominal surgery, a thick-walled or contracted gallbladder, an impacted stone, Grade II or III cholecystitis, Mirizzi syndrome, delayed presentation and cirrhosis. A difficult gallbladder is often recognised early by a contracted, fibrotic, intrahepatic or inflamed gallbladder obscuring the triangle. Strategies to keep the patient safe include the following.

- Decompress a tense gallbladder by aspiration to allow it to be grasped.
- Use a fundus-first (top-down) dissection, mobilising the gallbladder from the bed downwards towards the triangle. This can be valuable, but it carries a risk of injuring the right portal pedicle if the dissection strays deep to the cystic plate, so it is safer when combined with a subtotal approach.
- Perform a subtotal cholecystectomy. Strasberg and colleagues (2016) describe two types: the fenestrating type leaves the posterior wall on the liver, removes the anterior wall and stones and closes the cystic duct orifice from inside if possible, leaving a drain; the reconstituting type closes the gallbladder remnant, creating a small pouch that can later form stones and cause symptoms. Bile leak is common after the fenestrating type but usually settles, and an ERCP with stent may be needed.
- Place a cholecystostomy tube and abandon the operation if the anatomy is impossible and the patient would be better served by later surgery or referral.
- Convert to an open operation; conversion is a judgement, not a failure, but conversion alone does not remove the anatomical difficulty, and subtotal cholecystectomy is often still the safest open operation.

Open cholecystectomy is performed through a right subcostal (Kocher) incision or an upper midline incision, and a mini-laparotomy (incision under about 5–8 cm) is a useful, inexpensive alternative in centres without laparoscopic equipment. The same principles of the critical view and bailout apply.`,
        },
        {
          title: `Intraoperative Cholangiography`,
          content: `Intraoperative cholangiography is performed by cannulating the cystic duct through a small incision after the critical view has been achieved and injecting contrast under fluoroscopy. A normal study shows free flow of contrast into the duodenum, the full length of the common duct with no filling defects, and filling of the right and left hepatic ducts above the confluence. Failure to fill the proximal ducts is a warning sign that the catheter may be in the common duct, with the hepatic duct already clipped above. Contrast sometimes runs preferentially into the duodenum, so the study is first repeated with the patient head-down and more contrast; if the proximal ducts still do not fill, assume misidentification and stop dissecting until the anatomy is clear. Routine cholangiography (in every patient) and selective cholangiography (when stones are suspected or the anatomy is unclear) both have advocates; routine use has not been proven to prevent injury, but it allows injuries to be recognised during the operation, when repair gives the best results. Laparoscopic ultrasound is an alternative that needs no radiation but depends on experience. In many of our hospitals intraoperative fluoroscopy is not available, which makes the discipline of the critical view and the readiness to bail out even more important.`,
        },
      ],
    },
    {
      title: `Bile Leaks and Bile Duct Injury`,
      content: `Major bile duct injury complicates a few in every thousand laparoscopic cholecystectomies; the rate rose when laparoscopy was introduced and has fallen as experience has grown, but it remains higher than the rate in the open era. A major injury can transform a young person's life, with repeated admissions, cholangitis, strictures, secondary biliary cirrhosis and, in some cases, the need for liver transplantation. It is also among the commonest reasons for litigation in general surgery. Most injuries result from misidentification rather than poor technique, so prevention lies in the critical view, the time-out, a low threshold for cholangiography and early recourse to a bailout.`,
      subsections: [
        {
          title: `Strasberg Classification`,
          content: `The Strasberg classification (1995) extends the Bismuth classification of strictures to the range of injuries seen at laparoscopic cholecystectomy.

| Type | Description |
|---|---|
| A | Leak from the cystic duct stump or from small ducts in the liver bed (ducts of Luschka); duct continuity preserved |
| B | Occlusion (clipping) of an aberrant right hepatic duct, usually asymptomatic or presenting late with pain or cholangitis |
| C | Transection without ligation of an aberrant right hepatic duct, causing a leak |
| D | Lateral injury to the common hepatic or common bile duct without loss of continuity |
| E1 | Transection with a stump of common hepatic duct more than 2 cm long |
| E2 | Transection with a stump less than 2 cm long |
| E3 | Transection at the hilum, confluence preserved |
| E4 | Hilar injury with separation of the right and left hepatic ducts |
| E5 | Injury to an aberrant right duct together with a type E injury of the common hepatic duct |

The level of injury determines both the technical difficulty of repair and the prognosis; higher injuries (E3 to E5) do worse. A concomitant injury to the right hepatic artery is present in a significant proportion of major injuries and worsens the outlook, because it compromises the blood supply of the duct above the injury.`,
        },
        {
          title: `Recognition of a Leak or Injury`,
          content: `Only about a third of injuries are recognised during the operation. Clues include bile in the operative field when no duct has been opened, a second duct appearing after the "cystic duct" has been divided, an unusually large "cystic duct", or a cholangiogram that fails to fill the proximal ducts.

After surgery, a patient who is recovering normally after laparoscopic cholecystectomy should feel better each day. Persistent or increasing abdominal pain, distension, fever, anorexia, ileus, jaundice or bile in a drain beyond the first day or two is a bile leak or injury until proved otherwise, and the patient should not be discharged with reassurance. Investigation follows a sequence.

1. Blood tests for inflammation and liver function; a rising bilirubin suggests obstruction or a large leak.
2. Ultrasound or CT to find and drain collections.
3. Percutaneous drainage of any biloma or bile ascites.
4. ERCP, which defines the injury and treats most minor leaks, or MRCP when the duct may be transected and ERCP would show only the distal stump.
5. Percutaneous transhepatic cholangiography to define the proximal ducts in transection and to place drainage catheters.`,
        },
        {
          title: `Management Principles`,
          content: `Minor leaks (Strasberg A, and many type D injuries) are treated by drainage of any collection and ERCP with a biliary stent, with or without sphincterotomy, which reduces the pressure gradient across the papilla so that bile flows into the duodenum and the leak closes, usually within a few weeks.

Major injuries need a hepatobiliary surgeon. If the injury is recognised at the time of surgery and an experienced hepatobiliary surgeon is available, immediate repair can give good results. If not, the surgeon should not attempt a complex repair: the safest action is to place drains in the subhepatic space, and transfer the patient to a specialist unit. Small lateral injuries can be closed over a T-tube placed through a separate choledochotomy. Primary end-to-end repair of a transected duct has a high stricture rate and is generally avoided, except perhaps for clean injuries without tissue loss.

For injuries recognised after the operation, the priorities are control of sepsis and bile collections by percutaneous drainage, nutritional support and definition of the anatomy. Definitive repair is then a Roux-en-Y hepaticojejunostomy: a tension-free, mucosa-to-mucosa anastomosis to healthy, well-vascularised duct, often by the Hepp–Couinaud approach of extending the opening onto the left hepatic duct at the base of segment IV. Repair is performed either early (within the first days, if there is no sepsis) or after several weeks once inflammation and sepsis have settled; repair during the intermediate inflamed period is associated with worse results. Long-term follow-up is needed because anastomotic strictures may present years later with cholangitis or rising alkaline phosphatase, and are treated by percutaneous balloon dilatation or revision. Untreated or recurrent strictures lead to secondary biliary cirrhosis.

Open disclosure is an ethical and professional duty: the patient and family should be told what happened, what is being done and what to expect.`,
        },
        {
          title: `Other Postoperative Problems`,
          content: `Retained duct stones present as pain, jaundice, cholangitis or pancreatitis after cholecystectomy and are usually treated by ERCP. Spilled gallstones during laparoscopic cholecystectomy should be retrieved as far as possible, because lost stones can later cause abscesses and sinuses, sometimes years after surgery. Bleeding from the cystic artery or the liver bed may need return to theatre. Port-site and umbilical hernias are a late complication.

Post-cholecystectomy syndrome describes persistent or new symptoms after cholecystectomy. It is a heterogeneous label and should prompt a search for a specific cause: retained or recurrent duct stones, a long cystic duct remnant or gallbladder remnant containing stones (especially after a reconstituting subtotal cholecystectomy), a bile duct stricture, sphincter of Oddi dysfunction, or, most often, a non-biliary cause such as peptic ulcer disease, gastro-oesophageal reflux or irritable bowel syndrome that was present before surgery. Bile acid diarrhoea after cholecystectomy responds to bile acid sequestrants such as colestyramine.`,
        },
      ],
    },
    {
      title: `Special Patient Groups`,
      content: `The general principles of gallstone management apply to all patients, but the balance of risk and benefit shifts in particular groups, and several of these groups are common in our practice.`,
      subsections: [
        {
          title: `Pregnancy`,
          content: `Pregnancy promotes gallstones through oestrogen-driven cholesterol secretion and progesterone-driven gallbladder hypomotility, and biliary sludge is common in late pregnancy. Biliary disease is one of the commonest non-obstetric surgical problems in pregnancy, second to appendicitis among the indications for non-obstetric abdominal surgery. Ultrasound is the imaging test of choice; MRCP without gadolinium is safe when duct imaging is needed; and ERCP can be performed with lead shielding and minimal fluoroscopy when duct stones cause cholangitis or pancreatitis.

Conservative management of symptomatic gallstones in pregnancy is associated with high rates of recurrent symptoms, readmission and complications such as pancreatitis, which carries a risk of fetal loss. The SAGES guideline on laparoscopy in pregnancy states that laparoscopic cholecystectomy can be performed safely in any trimester, with the second trimester traditionally preferred because organogenesis is complete and the uterus is not yet large. Practical points include open entry or a Veress needle placed away from the uterus (with port positions adjusted for fundal height), left lateral tilt to relieve aortocaval compression after about 20 weeks, an insufflation pressure of 10–15 mmHg, fetal heart monitoring before and after surgery, thromboprophylaxis, and involvement of the obstetric team.`,
        },
        {
          title: `Children and Sickle Cell Disease`,
          content: `Gallstones in children were once rare, but they are increasingly recognised. In Nigeria and other West African countries, the most important cause is haemolysis, above all sickle cell disease, in which pigment stones may be found in childhood and in a large proportion of patients by adulthood. Other causes include hereditary spherocytosis, prolonged parenteral nutrition in neonates, ceftriaxone, obesity in adolescents and congenital biliary anomalies such as choledochal cyst.

In sickle cell disease, distinguishing an abdominal vaso-occlusive crisis from cholecystitis, cholangitis, hepatic sequestration or intrahepatic cholestasis is difficult, and the unconjugated hyperbilirubinaemia of haemolysis confuses liver tests. Elective laparoscopic cholecystectomy is generally recommended for symptomatic stones and is often offered for asymptomatic stones as well. Perioperative care is central to safety: good hydration, warmth, oxygenation, analgesia, early mobilisation and incentive spirometry to prevent acute chest syndrome. The TAPS trial (Howard and colleagues, 2013) showed that preoperative transfusion to a haemoglobin of about 100 g/L reduced perioperative complications, mainly acute chest syndrome, in patients with HbSS or HbSβ0 thalassaemia undergoing low- or medium-risk surgery, which includes cholecystectomy; local practice must be agreed with the haematology team, especially where blood is scarce. In hereditary spherocytosis, cholecystectomy may be combined with splenectomy when the latter is indicated.`,
        },
        {
          title: `The Elderly and Frail`,
          content: `Older patients present later and more atypically, with less fever, less tenderness and more confusion, and they have more severe cholecystitis, more duct stones and more gallstone ileus. Their mortality from complications is higher, and frailty rather than age itself should guide decisions. Early laparoscopic cholecystectomy remains the best treatment for most older patients with acute cholecystitis, and the CHOCOLATE trial cautions against routine percutaneous drainage simply because a patient is old. In patients who are genuinely unfit for surgery and have duct stones, endoscopic sphincterotomy and duct clearance, with the gallbladder left in place, is an accepted option; a long-term plastic stent may be used when stones cannot be cleared.`,
        },
        {
          title: `Cirrhosis and Other Comorbidity`,
          content: `Gallstones are more common in cirrhosis, and cholecystectomy carries higher risks of bleeding, decompensation, infection and death, which rise with the Child–Pugh class and the MELD score. Laparoscopic cholecystectomy is reasonable in Child–Pugh A and selected B patients, preferably in a specialist centre, with correction of coagulopathy and thrombocytopenia, careful handling of the gallbladder bed and portal hypertensive collaterals, and a low threshold for subtotal cholecystectomy. Surgery in Child–Pugh C cirrhosis is generally avoided, and alternatives such as cholecystostomy are preferred. In people living with HIV, gallstone disease is managed as in other patients, but acalculous cholecystitis and AIDS cholangiopathy (from cytomegalovirus, Cryptosporidium or microsporidia) are additional considerations in those with advanced immunosuppression.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Much of the evidence base for biliary surgery comes from health systems in which ultrasound, CT, MRCP, ERCP and endoscopic ultrasound are available on demand. In many Nigerian hospitals, these services are intermittent, concentrated in a few centres or paid for out of pocket, and the surgeon must deliver safe care within these limits. Several practical principles follow.`,
      subsections: [
        {
          title: `Diagnosis With Limited Imaging`,
          content: `Clinical assessment, a good-quality ultrasound and liver tests answer most questions. Where MRCP or EUS cannot be obtained, the ASGE intermediate-risk patient can be managed by intraoperative cholangiography if fluoroscopy is available, or by open or laparoscopic duct exploration if the duct is clearly dilated and the clinical suspicion is high. A plain radiograph remains valuable for pneumobilia and gallstone ileus. Ultrasound performed by the surgeon at the bedside is a useful skill to acquire.

The differential diagnosis must include conditions that are common locally and that mimic biliary disease: amoebic and pyogenic liver abscess, viral hepatitis, hepatocellular carcinoma (common in Nigeria and associated with hepatitis B), typhoid hepatitis and cholecystitis, malaria with jaundice, sickle cell crisis, and periampullary or pancreatic cancer in the painlessly jaundiced patient.`,
        },
        {
          title: `Biliary Ascariasis`,
          content: `Ascaris lumbricoides is endemic in Nigeria, and an adult worm can migrate through the ampulla into the bile duct, especially in children, in pregnancy and after sphincterotomy or biliary surgery. It causes biliary colic, acalculous cholecystitis, cholangitis, pancreatitis and liver abscess, and dead worm fragments can form the nidus of brown pigment duct stones. Ultrasound may show a linear echogenic tube within the duct, sometimes moving in real time, and stool microscopy often shows ova.

Most patients settle with analgesia, antispasmodics, fluids and an anthelminthic (albendazole 400 mg orally as a single dose is the usual regimen in adults and children over 2 years), because the worm usually returns to the duodenum. Antibiotics are added for cholangitis. ERCP extraction is indicated when symptoms persist, the worm remains in the duct on repeat ultrasound, or cholangitis or pancreatitis develops. Surgical duct exploration is reserved for failure of these measures or where endoscopy is unavailable, and the whole family should be treated and counselled on sanitation to prevent reinfestation.`,
        },
        {
          title: `Treatment Without Round-the-Clock ERCP`,
          content: `Where ERCP is not available, the surgeon should remain competent in open common bile duct exploration, T-tube insertion and choledochoduodenostomy, which remain safe and effective operations. The decision between transfer and local surgery should weigh the patient's condition, the distance and cost of transfer and the experience of the local team. A severely septic patient with cholangitis should not be transferred over long distances without resuscitation and, where possible, local drainage; a short decompressive operation can be life-saving.

Laparoscopic cholecystectomy is increasingly practised in Nigeria, but conversion rates and operating times are often higher during the learning curve, and equipment problems, including unreliable insufflators, reused disposable instruments and power interruptions, must be anticipated. A surgeon embarking on a laparoscopic operation should be able to complete it safely as an open procedure, and the theatre should be prepared for conversion. Structured training on simulators and mentored operating help shorten the learning curve. Every unit should agree written pathways for acute cholecystitis, jaundice and cholangitis that state who to call and where to refer when a major bile duct injury is suspected, because the outcome of a major injury depends heavily on the first decisions made.

Antibiotic stewardship is also a local priority: widespread empirical use of ceftriaxone and other broad-spectrum agents encourages resistance, and bile and blood cultures should be sent whenever possible to guide therapy. Finally, long waiting lists for elective surgery lead to patients presenting with complications; prioritising symptomatic patients, and especially those with previous pancreatitis or cholangitis, saves lives.`,
        },
      ],
    },
    {
      title: `Prognosis and Follow-Up`,
      content: `Elective laparoscopic cholecystectomy for symptomatic gallstones relieves typical biliary pain in the great majority of patients, has a mortality well below 1% in fit patients, and allows most patients to return to normal activity within one to two weeks. Outcomes are worse after emergency surgery, in older and comorbid patients and after complicated disease. The mortality of acute cholangitis has fallen dramatically with early drainage, but remains substantial in Grade III disease and in patients who cannot be drained promptly. Gallstone ileus carries a higher mortality, largely because of age and delayed diagnosis.

After an uneventful cholecystectomy, follow-up can be limited to a single clinic visit to review the histology. Every gallbladder removed should be examined histologically where possible, because incidental gallbladder cancer is found in a small percentage of specimens; a cancer invading beyond the lamina propria (T1b or deeper) usually needs referral for radical re-resection, and its management is covered in a separate article. Patients who have had a bile duct injury and repair need long-term follow-up with liver tests, because strictures can develop many years later.

| Condition | Key determinant of outcome |
|---|---|
| Biliary colic | Timely elective cholecystectomy before a complication occurs |
| Acute cholecystitis | Early, safe cholecystectomy; grade of severity |
| Acute cholangitis | Speed of biliary drainage and resuscitation |
| Gallstone pancreatitis | Severity by the Atlanta classification; same-admission cholecystectomy in mild disease |
| Bile duct injury | Early recognition, specialist repair, arterial involvement |
| Gallstone ileus | Early diagnosis and a limited operation in frail patients |`,
    },
  ],

  keyPoints: [
    `Most gallstones are asymptomatic and should be left alone; prophylactic cholecystectomy is reserved for selected groups such as sickle cell disease, polyps of 10 mm or more and a porcelain gallbladder.`,
    `Cholesterol or mixed stones predominate in adults; black pigment stones result from haemolysis, and in Nigeria sickle cell disease is a major cause of gallstones in children and young adults.`,
    `Biliary colic is a steady pain lasting from about 30 minutes to a few hours; pain beyond about 6 hours with fever suggests acute cholecystitis.`,
    `TG18 criteria define a definite diagnosis of acute cholecystitis as local signs plus systemic signs plus characteristic imaging, and grade severity by organ dysfunction (Grade III) and marked local inflammation (Grade II).`,
    `Early laparoscopic cholecystectomy during the index admission is preferred to delayed surgery for acute cholecystitis in fit patients, but safety is more important than timing.`,
    `The ASGE 2019 scheme stratifies the risk of duct stones: high risk goes to ERCP, intermediate risk to MRCP, EUS or intraoperative imaging, and low risk straight to cholecystectomy.`,
    `Acute cholangitis needs antibiotics and biliary drainage; Charcot's triad and Reynolds' pentad identify it, and the timing of drainage follows the TG18 grade.`,
    `After mild gallstone pancreatitis, cholecystectomy should be performed in the same admission; urgent ERCP is indicated only for coexisting cholangitis or persistent obstruction.`,
    `The critical view of safety requires a cleared hepatocystic triangle, the lower third of the gallbladder off the cystic plate, and only two structures entering the gallbladder, confirmed from both sides.`,
    `When the critical view cannot be achieved, bail out by subtotal cholecystectomy, cholecystostomy or conversion; never clip a structure that might be the common duct.`,
    `A patient who is not improving after cholecystectomy has a bile leak or injury until proved otherwise; ERCP and stenting treat most minor leaks.`,
    `Major bile duct injuries are classified by Strasberg and are best repaired by a hepatobiliary surgeon with a Roux-en-Y hepaticojejunostomy, avoiding repair in the inflamed intermediate period.`,
    `Mirizzi syndrome is best managed by opening the gallbladder and performing a subtotal cholecystectomy, rather than dissecting a fused triangle.`,
    `Enterolithotomy alone is the usual operation for gallstone ileus in elderly, frail patients.`,
  ],

  examTips: [
    `When presenting a jaundiced patient, state whether the jaundice is painful or painless, fluctuating or progressive, and whether the gallbladder is palpable, and use Courvoisier's law correctly with its exceptions.`,
    `Know the TG18 diagnostic and severity criteria for both acute cholecystitis and acute cholangitis; examiners frequently ask how the grade changes management.`,
    `Be able to draw the hepatocystic triangle, define its boundaries and contents, and list the three components of the critical view of safety.`,
    `Learn the Strasberg classification (A to E5) and the Csendes classification of Mirizzi syndrome as tables; fellowship examiners expect you to link each type to its treatment.`,
    `For the timing question, quote evidence: early cholecystectomy for acute cholecystitis (ACDC trial), same-admission cholecystectomy after mild biliary pancreatitis (PONCHO), and no routine urgent ERCP without cholangitis (APEC).`,
    `In a viva on open duct exploration, describe the indications for a T-tube versus primary closure and how a retained stone is managed through a mature T-tube tract.`,
    `Mention local factors without being asked: sickle cell disease, ceftriaxone sludge, limited ERCP access and the differential diagnoses of jaundice common in Nigeria.`,
  ],

  clinicalPearls: [
    `An early, very high transaminase with abdominal pain may be a stone at the ampulla, not hepatitis; repeat the liver tests and image the duct.`,
    `Courvoisier's law is a guide: a palpable gallbladder in a jaundiced patient suggests malignancy, but a gallbladder diseased by stones is usually small and fibrotic.`,
    `If the proximal hepatic ducts do not fill on an intraoperative cholangiogram, assume the catheter is in the common duct until proved otherwise.`,
    `Every patient who is getting worse, not better, after laparoscopic cholecystectomy needs imaging before discharge.`,
    `In sickle cell disease, judge biliary obstruction by the conjugated bilirubin, the enzymes and the duct diameter, not by total bilirubin alone.`,
    `Ceftriaxone sludge in a child on treatment usually disappears after the drug is stopped; do not operate on sludge alone.`,
    `In severe cholangitis with no ERCP available, a quick choledochotomy and T-tube saves lives; do not spend an hour chasing every stone in a shocked patient.`,
    `If you cannot see two structures and only two entering the gallbladder, stop: take a photograph, call a colleague, or bail out.`,
  ],

  commonMistakes: [
    `Clipping and dividing a structure as the "cystic duct" by the infundibular technique without achieving the critical view of safety, in a gallbladder with distorted anatomy.`,
    `Sending a patient for diagnostic ERCP on the basis of mildly abnormal liver tests alone, when MRCP or intraoperative imaging would answer the question with less risk.`,
    `Discharging a patient after mild gallstone pancreatitis to wait months for elective cholecystectomy, exposing them to recurrent pancreatitis.`,
    `Treating severe cholangitis with antibiotics alone and delaying biliary drainage in a patient with organ dysfunction.`,
    `Attempting a complex repair of a major bile duct injury without hepatobiliary experience, or performing primary end-to-end repair of a transected duct, instead of draining and referring.`,
    `Assuming that dyspepsia, bloating and fatty food intolerance will be cured by cholecystectomy, and failing to counsel the patient accordingly.`,
    `Dissecting the hepatocystic triangle in Mirizzi syndrome rather than opening the gallbladder and performing a subtotal cholecystectomy.`,
    `Forgetting to look for further stones throughout the small bowel during enterolithotomy for gallstone ileus.`,
  ],

  references: [
    `O'Connell PR, McCaskie AW, Sayers RD (eds). Bailey and Love's Short Practice of Surgery. 28th edition. Boca Raton: CRC Press; 2023. Chapter on the gallbladder and bile ducts.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Jarnagin WR (ed). Blumgart's Surgery of the Liver, Biliary Tract and Pancreas. 6th ed. Philadelphia: Elsevier; 2017.`,
    `Yokoe M, Hata J, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis. J Hepatobiliary Pancreat Sci. 2018;25(1):41–54.`,
    `Kiriyama S, Kozaka K, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis. J Hepatobiliary Pancreat Sci. 2018;25(1):17–30.`,
    `Okamoto K, Suzuki K, Takada T, et al. Tokyo Guidelines 2018: flowchart for the management of acute cholecystitis. J Hepatobiliary Pancreat Sci. 2018;25(1):55–72.`,
    `Pisano M, Allievi N, Gurusamy K, et al. 2020 World Society of Emergency Surgery updated guidelines for the diagnosis and treatment of acute calculus cholecystitis. World J Emerg Surg. 2020;15:61.`,
    `Buxbaum JL, Abbas Fehmi SM, Sultan S, et al. ASGE guideline on the role of endoscopy in the evaluation and management of choledocholithiasis. Gastrointest Endosc. 2019;89(6):1075–1105.`,
    `European Association for the Study of the Liver. EASL Clinical Practice Guidelines on the prevention, diagnosis and treatment of gallstones. J Hepatol. 2016;65(1):146–181.`,
    `National Institute for Health and Care Excellence. Gallstone disease: diagnosis and management (Clinical guideline CG188). London: NICE; 2014.`,
    `Strasberg SM, Hertl M, Soper NJ. An analysis of the problem of biliary injury during laparoscopic cholecystectomy. J Am Coll Surg. 1995;180(1):101–125.`,
    `Strasberg SM, Pucci MJ, Brunt LM, Deziel DJ. Subtotal cholecystectomy: "fenestrating" vs "reconstituting" subtypes and the prevention of bile duct injury. J Am Coll Surg. 2016;222(1):89–96.`,
    `Brunt LM, Deziel DJ, Telem DA, et al. Safe cholecystectomy multi-society practice guideline and state-of-the-art consensus conference on prevention of bile duct injury during cholecystectomy. Surg Endosc. 2020;34(7):2827–2855.`,
    `Gutt CN, Encke J, Köninger J, et al. Acute cholecystitis: early versus delayed cholecystectomy, a multicenter randomized trial (ACDC study). Ann Surg. 2013;258(3):385–393.`,
    `da Costa DW, Bouwense SA, Schepers NJ, et al. Same-admission versus interval cholecystectomy for mild gallstone pancreatitis (PONCHO): a multicentre randomised controlled trial. Lancet. 2015;386(10000):1261–1268.`,
    `Schepers NJ, Hallensleben NDL, Besselink MG, et al. Urgent endoscopic retrograde cholangiopancreatography with sphincterotomy versus conservative treatment in predicted severe acute gallstone pancreatitis (APEC): a multicentre randomised controlled trial. Lancet. 2020;396(10245):167–176.`,
    `Loozen CS, van Santvoort HC, van Duijvendijk P, et al. Laparoscopic cholecystectomy versus percutaneous catheter drainage for acute cholecystitis in high risk patients (CHOCOLATE): multicentre randomised clinical trial. BMJ. 2018;363:k3965.`,
    `Howard J, Malfroy M, Llewelyn C, et al. The Transfusion Alternatives Preoperatively in Sickle Cell Disease (TAPS) study: a randomised, controlled, multicentre clinical trial. Lancet. 2013;381(9870):930–938.`,
    `Csendes A, Díaz JC, Burdiles P, Maluenda F, Nava O. Mirizzi syndrome and cholecystobiliary fistula: a unifying classification. Br J Surg. 1989;76(11):1139–1143.`,
    `Beltrán MA, Csendes A, Cruces KS. The relationship of Mirizzi syndrome and cholecystoenteric fistula: validation of a modified classification. World J Surg. 2008;32(10):2237–2243.`,
    `Pearl JP, Price RR, Tonkin AE, Richardson WS, Stefanidis D. SAGES guidelines for the use of laparoscopy during pregnancy. Surg Endosc. 2017;31(10):3767–3782.`,
    `Banks PA, Bollen TL, Dervenis C, et al. Classification of acute pancreatitis 2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102–111.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 38-year-old woman has had four episodes of severe epigastric and right upper quadrant pain over six months, each lasting about two hours after an evening meal and settling spontaneously. Between attacks she is well. Ultrasound shows multiple gallbladder stones, a wall of 2 mm and a common bile duct of 4 mm. Liver tests are normal. What is the most appropriate management?`,
      options: [
        `Oral ursodeoxycholic acid for 12 months`,
        `MRCP before any decision about surgery`,
        `Elective laparoscopic cholecystectomy`,
        `ERCP with sphincterotomy, then observation`,
        `Reassurance and a low-fat diet only`,
      ],
      correctAnswer: 2,
      explanation: `She has recurrent typical biliary colic with stones, a normal duct and normal liver tests, so she is at low risk of duct stones by the ASGE criteria and should proceed to elective laparoscopic cholecystectomy. MRCP adds cost and delay without changing management in a low-risk patient. ERCP is invasive and is reserved for therapeutic need. Ursodeoxycholic acid dissolves only small radiolucent cholesterol stones in a functioning gallbladder, is slow, and stones recur after stopping. Diet alone leaves her exposed to recurrent attacks and complications.`,
    },
    {
      id: 'q2',
      question: `A 12-year-old boy with haemoglobin SS disease has recurrent right upper quadrant pain. Ultrasound shows multiple small echogenic gallstones and a normal common bile duct. Total bilirubin is raised, mostly unconjugated, with normal alkaline phosphatase and transaminases. Which type of stone is most likely?`,
      options: [
        `Black pigment stones composed mainly of calcium bilirubinate`,
        `Brown pigment stones formed in the bile ducts`,
        `Pure cholesterol stones from supersaturated bile`,
        `Calcium carbonate stones from gallbladder stasis`,
        `Calcium ceftriaxone precipitate from antibiotic use`,
      ],
      correctAnswer: 0,
      explanation: `Chronic haemolysis in sickle cell disease increases the bilirubin load in bile, producing small, hard, multiple black pigment stones of calcium bilirubinate in the gallbladder. Brown pigment stones form within the ducts in association with infection and stasis, which is not the picture here. Cholesterol stones are typical of adults with metabolic risk factors. Ceftriaxone can cause sludge in children, but nothing in this history suggests recent ceftriaxone, and it resolves after the drug is stopped. Calcium carbonate stones are rare.`,
    },
    {
      id: 'q3',
      question: `A 47-year-old woman presents 30 hours after the onset of right upper quadrant pain with a temperature of 38.4 °C, a positive Murphy's sign and a white cell count of 14 × 10⁹/L. Ultrasound shows gallstones, a 5 mm gallbladder wall and pericholecystic fluid. She has no organ dysfunction and no palpable mass. By the Tokyo Guidelines 2018, what is her diagnosis?`,
      options: [
        `Suspected acute cholecystitis, Grade I`,
        `Definite acute cholecystitis, Grade II`,
        `Suspected acute cholecystitis, Grade II`,
        `Definite acute cholecystitis, Grade I`,
        `Definite acute cholecystitis, Grade III`,
      ],
      correctAnswer: 3,
      explanation: `She has local signs (Murphy's sign), systemic signs (fever and leucocytosis) and characteristic imaging, giving a definite diagnosis. Grade II requires a white cell count above 18 × 10⁹/L, a palpable tender mass, symptoms for more than 72 hours or marked local inflammation such as gangrene or abscess; none is present, so she is Grade I. Grade III requires organ dysfunction. A suspected diagnosis applies only when imaging has not confirmed the diagnosis, which is not the case here.`,
    },
    {
      id: 'q4',
      question: `A fit 42-year-old man has Grade I acute cholecystitis diagnosed on the day of admission, 36 hours after symptom onset. An experienced laparoscopic surgeon and a theatre slot are available the next day. What is the best management?`,
      options: [
        `Antibiotics and discharge, with cholecystectomy after 6–12 weeks`,
        `Laparoscopic cholecystectomy during this admission`,
        `Percutaneous cholecystostomy followed by interval surgery`,
        `ERCP to exclude common bile duct stones before surgery`,
        `Antibiotics alone, with surgery only if symptoms recur`,
      ],
      correctAnswer: 1,
      explanation: `For fit patients with Grade I or II acute cholecystitis, early laparoscopic cholecystectomy during the index admission is recommended by TG18 and the WSES guideline, and randomised evidence such as the ACDC trial shows lower morbidity, shorter total stay and lower cost than delayed surgery. Delayed surgery leaves him exposed to recurrent attacks while waiting. Cholecystostomy is for patients unfit for surgery. ERCP is not indicated without evidence of duct stones. Antibiotics alone leave a high risk of recurrence.`,
    },
    {
      id: 'q5',
      question: `An 82-year-old man with severe heart failure and chronic kidney disease has acute cholecystitis with hypotension requiring noradrenaline despite fluid resuscitation and antibiotics. Bilirubin is 3.1 mg/dL and he is drowsy. What is the most appropriate next step?`,
      options: [
        `Emergency open cholecystectomy`,
        `Continue antibiotics alone and reassess in 72 hours`,
        `Emergency laparoscopic cholecystectomy`,
        `ERCP with sphincterotomy as the definitive treatment`,
        `Ultrasound-guided percutaneous cholecystostomy`,
      ],
      correctAnswer: 4,
      explanation: `He has Grade III acute cholecystitis with cardiovascular and neurological dysfunction, jaundice and severe comorbidity, all of which are negative predictors in the Tokyo flowchart. Urgent gallbladder drainage by percutaneous cholecystostomy, with organ support, is the appropriate step; cholecystectomy can be considered later if he recovers. Emergency cholecystectomy, laparoscopic or open, carries a high mortality in this situation. Continuing antibiotics alone in a shocked patient fails to control the source. ERCP does not drain an obstructed gallbladder.`,
    },
    {
      id: 'q6',
      question: `A 58-year-old woman with gallbladder stones has a common bile duct of 9 mm on ultrasound, with a stone seen in the distal duct. Bilirubin is 52 µmol/L. She is afebrile and stable. ERCP is available. According to the ASGE 2019 guideline, what is the recommended next step?`,
      options: [
        `ERCP with duct clearance, followed by cholecystectomy`,
        `MRCP to confirm the stone before any intervention`,
        `Endoscopic ultrasound before deciding on ERCP`,
        `Laparoscopic cholecystectomy without duct imaging`,
        `Repeat liver tests in two weeks and review`,
      ],
      correctAnswer: 0,
      explanation: `A duct stone seen on ultrasound places her in the ASGE high-risk group, for whom ERCP (or surgical duct exploration where expertise exists) is recommended without further diagnostic imaging, followed by cholecystectomy. MRCP and endoscopic ultrasound are for intermediate-risk patients and would only delay treatment here. Cholecystectomy without addressing the duct would leave the stone behind. Waiting risks cholangitis or pancreatitis. Her bilirubin is below 4 mg/dL, but the visualised stone alone is sufficient.`,
    },
    {
      id: 'q7',
      question: `A 60-year-old woman is listed for laparoscopic cholecystectomy for biliary colic. Ultrasound shows stones and a 7 mm common bile duct with no stone seen. Alkaline phosphatase is mildly raised and bilirubin is normal. Which strategy is most appropriate for assessing the duct?`,
      options: [
        `Proceed to ERCP before surgery`,
        `Cholecystectomy with no duct assessment`,
        `MRCP or EUS before surgery, or intraoperative cholangiography`,
        `Open common bile duct exploration at cholecystectomy`,
        `CT of the abdomen with oral contrast`,
      ],
      correctAnswer: 2,
      explanation: `She has intermediate-risk features (age over 55, abnormal liver tests and a dilated duct) without a visualised stone or bilirubin above 4 mg/dL. The ASGE guideline recommends MRCP, endoscopic ultrasound, laparoscopic ultrasound or intraoperative cholangiography rather than diagnostic ERCP, which carries a risk of pancreatitis. Ignoring the duct risks a retained stone. Open exploration without confirming a stone is excessive. CT misses many radiolucent duct stones and is not the recommended test.`,
    },
    {
      id: 'q8',
      question: `A 65-year-old man presents with fever and rigors, jaundice and right upper quadrant pain. His blood pressure is 85/50 mmHg after 2 litres of crystalloid and he is confused. Ultrasound shows a dilated common bile duct with stones. After starting noradrenaline and antibiotics, what is the most important next step?`,
      options: [
        `Continue antibiotics for 48 hours before considering drainage`,
        `Emergency open cholecystectomy and duct exploration`,
        `Elective cholecystectomy once he recovers`,
        `MRCP to define the duct anatomy`,
        `Urgent biliary drainage, preferably by ERCP`,
      ],
      correctAnswer: 4,
      explanation: `He has Reynolds' pentad and Grade III acute cholangitis with cardiovascular and neurological dysfunction. TG18 recommends urgent biliary drainage as soon as he is stabilised, preferably endoscopically, together with organ support and antibiotics. Delaying drainage while giving antibiotics alone increases mortality. Emergency open surgery with full duct exploration carries a higher mortality than endoscopic drainage. MRCP adds delay without changing the need for drainage. Cholecystectomy is deferred until he has recovered.`,
    },
    {
      id: 'q9',
      question: `A 78-year-old woman has a fever of 38.6 °C, a white cell count of 15 × 10⁹/L, bilirubin of 3 mg/dL and a dilated common bile duct on ultrasound. She is haemodynamically stable and alert, with normal renal function. Which TG18 severity grade of acute cholangitis applies?`,
      options: [
        `Grade I, because only fever and leucocytosis are present`,
        `Grade II, because she meets two of the moderate criteria`,
        `Grade III, because she has jaundice`,
        `Grade II, because she has a dilated duct`,
        `Grade III, because she is over 65 years`,
      ],
      correctAnswer: 1,
      explanation: `TG18 Grade II requires any two of: white cell count above 12 or below 4 × 10⁹/L, fever of 39 °C or more, age 75 years or more, bilirubin of 5 mg/dL or more, and low albumin. She meets two (leucocytosis and age 78), so she has Grade II cholangitis and needs early biliary drainage. Grade I applies only when fewer than two criteria are met. Jaundice and duct dilatation are diagnostic criteria, not severity markers, and Grade III requires organ dysfunction, which she does not have; age over 65 is not a criterion.`,
    },
    {
      id: 'q10',
      question: `A 45-year-old woman with mild gallstone pancreatitis recovers well with fluids and analgesia, and is eating normally by the fourth day of admission. There is no cholangitis, and her liver tests are improving. When should cholecystectomy be performed?`,
      options: [
        `After 6–8 weeks, to allow the pancreas to settle`,
        `Only if she has a second attack of pancreatitis`,
        `After an ERCP and sphincterotomy`,
        `During the same admission`,
        `After 3 months, once she has lost weight`,
      ],
      correctAnswer: 3,
      explanation: `In mild gallstone pancreatitis, same-admission cholecystectomy is recommended. The PONCHO trial showed that interval cholecystectomy led to substantially more readmissions for recurrent biliary events, including recurrent pancreatitis, without any safety advantage. Delay to 6–8 weeks is appropriate only in severe pancreatitis with peripancreatic collections. Waiting for a second attack exposes her to avoidable risk. Routine ERCP is not needed without cholangitis or persisting obstruction, and her liver tests are improving.`,
    },
    {
      id: 'q11',
      question: `A 50-year-old man has predicted severe gallstone pancreatitis on admission. He has no fever, his bilirubin is mildly raised and stable, and the common bile duct is not dilated. A colleague suggests urgent ERCP within 24 hours. What is the best response?`,
      options: [
        `Agree, because urgent ERCP reduces mortality in severe disease`,
        `Agree, because ERCP prevents pancreatic necrosis`,
        `Perform emergency cholecystectomy instead`,
        `Decline; urgent ERCP is reserved for cholangitis or persistent obstruction`,
        `Decline, and arrange MRCP within 6 hours`,
      ],
      correctAnswer: 3,
      explanation: `The APEC trial showed that in predicted severe gallstone pancreatitis without cholangitis, urgent ERCP with sphincterotomy did not reduce major complications or mortality compared with conservative treatment. ERCP is indicated for coexisting cholangitis or persisting biliary obstruction. It does not prevent necrosis. Emergency cholecystectomy in severe pancreatitis is hazardous and is deferred until collections resolve. Urgent MRCP is not required when there is no evidence of ongoing obstruction.`,
    },
    {
      id: 'q12',
      question: `During laparoscopic cholecystectomy, the surgeon has cleared the hepatocystic triangle of fat and fibrous tissue. Which additional findings are required to complete the critical view of safety?`,
      options: [
        `Lower third of the gallbladder separated from the liver bed and only two structures entering the gallbladder`,
        `The common bile duct exposed along its full supraduodenal length`,
        `A normal intraoperative cholangiogram filling both hepatic ducts`,
        `The cystic duct seen flaring into the gallbladder infundibulum`,
        `Rouvière's sulcus seen and the cystic artery pulsating`,
      ],
      correctAnswer: 0,
      explanation: `The critical view of safety has three components: a hepatocystic triangle cleared of fat and fibrous tissue, the lower third of the gallbladder separated from the cystic plate, and two and only two structures entering the gallbladder. Exposing the common bile duct is not required and increases the risk of injury. Cholangiography is a separate technique. The flaring infundibulum describes the infundibular technique, which is unreliable in inflammation. Rouvière's sulcus is a useful landmark but not part of the critical view.`,
    },
    {
      id: 'q13',
      question: `During laparoscopic cholecystectomy for Grade II cholecystitis, there is dense fibrosis in the hepatocystic triangle and, after 40 minutes of careful dissection, the critical view of safety cannot be achieved. Intraoperative cholangiography is not available. What is the safest next step?`,
      options: [
        `Clip the most likely cystic duct and proceed`,
        `Dissect onto the common bile duct to identify the junction`,
        `Abandon the procedure and discharge on antibiotics`,
        `Proceed with a fundus-first dissection deep to the cystic plate`,
        `Perform a subtotal cholecystectomy`,
      ],
      correctAnswer: 4,
      explanation: `When the critical view cannot be achieved, the SAGES safe cholecystectomy guideline recommends a bailout, of which subtotal cholecystectomy is usually the safest: it removes the stones and most of the gallbladder without dissecting the dangerous zone. Clipping an uncertain structure is the classic mechanism of a major duct injury. Dissecting onto the common duct risks injury and devascularisation. Dissection deep to the cystic plate risks the right portal pedicle. Abandoning without drainage leaves an infected gallbladder untreated.`,
    },
    {
      id: 'q14',
      question: `On the third day after laparoscopic cholecystectomy, a 40-year-old woman has increasing abdominal pain, distension, a temperature of 37.9 °C and anorexia. Bilirubin is mildly raised. Ultrasound shows a subhepatic collection. What is the most appropriate approach?`,
      options: [
        `Reassure her and discharge with oral analgesia`,
        `Immediate laparotomy and Roux-en-Y hepaticojejunostomy`,
        `Percutaneous drainage of the collection and ERCP`,
        `Intravenous antibiotics alone for 7 days`,
        `Repeat ultrasound in two weeks`,
      ],
      correctAnswer: 2,
      explanation: `A patient who deteriorates after cholecystectomy has a bile leak or injury until proved otherwise. The collection should be drained percutaneously and ERCP performed to define the leak and treat it, usually by stenting, which manages most cystic stump and Luschka leaks. If ERCP shows a transected duct, MRCP or transhepatic cholangiography and specialist referral follow. Immediate reconstruction before the injury is defined and sepsis controlled is premature. Reassurance, antibiotics alone or delayed imaging miss a treatable complication.`,
    },
    {
      id: 'q15',
      question: `ERCP after a difficult laparoscopic cholecystectomy shows complete transection of the common hepatic duct with a proximal stump of about 1 cm below the confluence. The confluence is intact. What is the Strasberg classification of this injury?`,
      options: [
        `Strasberg D`,
        `Strasberg E2`,
        `Strasberg E1`,
        `Strasberg E3`,
        `Strasberg C`,
      ],
      correctAnswer: 1,
      explanation: `Strasberg E injuries are complete transections classified by the length of remaining common hepatic duct: E1 leaves more than 2 cm, E2 less than 2 cm, E3 is at the hilum with the confluence preserved, and E4 separates the right and left ducts. A 1 cm stump with an intact confluence is therefore type E2, whereas type D is a lateral injury without loss of continuity and type C is transection of an aberrant right hepatic duct without ligation, causing a leak.`,
    },
    {
      id: 'q16',
      question: `A district hospital surgeon recognises a complete transection of the common bile duct during an open cholecystectomy. There is no hepatobiliary surgeon on site, and a specialist unit is three hours away. What is the most appropriate action?`,
      options: [
        `Primary end-to-end anastomosis over a T-tube`,
        `Place subhepatic drains, close, and transfer to a hepatobiliary unit`,
        `Ligate both ends of the duct and observe`,
        `Choledochoduodenostomy using the distal stump`,
        `Hepaticojejunostomy by the operating surgeon`,
      ],
      correctAnswer: 1,
      explanation: `When a major injury is recognised and no experienced hepatobiliary surgeon is available, the safest course is to place adequate drains to create a controlled biliary fistula and transfer the patient for specialist repair. Primary end-to-end repair has a high stricture rate. Ligating the proximal duct causes obstruction and cholangitis, and complicates later repair. Choledochoduodenostomy to a distal stump is inappropriate after transection. An inexperienced hepaticojejunostomy is associated with worse outcomes than specialist repair.`,
    },
    {
      id: 'q17',
      question: `A 55-year-old woman has jaundice and right upper quadrant pain. MRCP shows a large stone impacted in Hartmann's pouch compressing the common hepatic duct, with dilated intrahepatic ducts and a normal-calibre distal duct. No fistula is seen. What is this condition and its Csendes type?`,
      options: [
        `Choledocholithiasis with a stone in the distal duct`,
        `Mirizzi syndrome, Csendes type II`,
        `Cholangiocarcinoma of the common hepatic duct`,
        `Gallstone ileus, Csendes type V`,
        `Mirizzi syndrome, Csendes type I`,
      ],
      correctAnswer: 4,
      explanation: `External compression of the common hepatic duct by a stone in Hartmann's pouch or the cystic duct, without a fistula, is Mirizzi syndrome Csendes type I. Type II involves a cholecystobiliary fistula of less than one third of the circumference. The distal duct is normal and the stone lies in the gallbladder, so this is not simple choledocholithiasis. Cholangiocarcinoma enters the differential and must be considered, but the impacted stone explains the findings. Gallstone ileus is type Vb with a cholecystoenteric fistula.`,
    },
    {
      id: 'q18',
      question: `A 78-year-old woman presents with three days of colicky abdominal pain, vomiting and distension. Abdominal CT shows dilated small bowel loops, gas in the biliary tree and a 3 cm laminated stone in the terminal ileum. She has diabetes and ischaemic heart disease. What is the preferred operation?`,
      options: [
        `Enterolithotomy alone, with inspection of the whole small bowel`,
        `Enterolithotomy, cholecystectomy and repair of the fistula in one stage`,
        `Right hemicolectomy including the terminal ileum`,
        `Laparoscopic cholecystectomy only`,
        `Conservative management with a nasogastric tube for 7 days`,
      ],
      correctAnswer: 0,
      explanation: `She has gallstone ileus with Rigler's triad. In elderly patients with comorbidity, enterolithotomy alone is preferred, because the fistula often closes spontaneously and the one-stage procedure carries higher mortality; the whole bowel must be checked for further stones. The one-stage operation is reserved for fit patients in selected circumstances. Resection is unnecessary unless the bowel is non-viable. Cholecystectomy alone does not relieve the obstruction. Conservative management rarely succeeds with a 3 cm stone.`,
    },
    {
      id: 'q19',
      question: `A 29-year-old woman at 18 weeks of gestation has had three admissions with biliary colic and one episode of mild acute cholecystitis during this pregnancy. Ultrasound confirms gallstones with a normal duct. What is the most appropriate management?`,
      options: [
        `Defer all surgery until after delivery`,
        `Open cholecystectomy only, because laparoscopy is unsafe in pregnancy`,
        `ERCP with sphincterotomy to prevent further attacks`,
        `Laparoscopic cholecystectomy now, in the second trimester`,
        `Oral ursodeoxycholic acid until delivery`,
      ],
      correctAnswer: 3,
      explanation: `Recurrent symptomatic gallstone disease in pregnancy has a high rate of recurrence and complications, including pancreatitis with fetal risk. SAGES guidance states that laparoscopic cholecystectomy is safe in any trimester, and the second trimester is ideal. Deferring surgery exposes her to repeated attacks. Laparoscopy is not contraindicated in pregnancy. ERCP is reserved for duct stones and does not prevent cholecystitis. Ursodeoxycholic acid acts slowly and does not prevent acute attacks.`,
    },
    {
      id: 'q20',
      question: `A 16-year-old girl with haemoglobin SS disease is scheduled for elective laparoscopic cholecystectomy for symptomatic gallstones. Her steady-state haemoglobin is 75 g/L. Which perioperative measure is supported by randomised evidence to reduce complications?`,
      options: [
        `Exchange transfusion to an HbS level below 10%`,
        `Routine postoperative intravenous antibiotics for 7 days`,
        `Preoperative simple transfusion to a haemoglobin of about 100 g/L`,
        `Hydroxyurea started on the day of surgery`,
        `Avoiding laparoscopy in favour of open surgery`,
      ],
      correctAnswer: 2,
      explanation: `The TAPS trial showed that preoperative transfusion to a haemoglobin of about 100 g/L reduced perioperative complications, mainly acute chest syndrome, in patients with HbSS or HbSβ0 thalassaemia having low- or medium-risk surgery, including cholecystectomy. Aggressive exchange to very low HbS is not necessary for this operation. Prolonged antibiotics are not indicated. Hydroxyurea is a long-term disease-modifying drug, not a perioperative measure. Laparoscopy is preferred in sickle cell disease.`,
    },
    {
      id: 'q21',
      question: `A 34-year-old woman becomes jaundiced 10 months after laparoscopic cholecystectomy. Her bilirubin is raised with a high alkaline phosphatase, and MRCP shows a 7 mm stone in the distal common bile duct with a dilated duct above it. She is afebrile. What is the most appropriate treatment?`,
      options: [
        `ERCP with sphincterotomy and stone extraction`,
        `Open choledochotomy with T-tube drainage`,
        `Roux-en-Y hepaticojejunostomy`,
        `Percutaneous transhepatic drainage as definitive treatment`,
        `Oral ursodeoxycholic acid for 6 months`,
      ],
      correctAnswer: 0,
      explanation: `A stone found within about two years of cholecystectomy is usually a retained stone, and ERCP with sphincterotomy and extraction is the first-line treatment where it is available. Open choledochotomy is reserved for failed endoscopic clearance or where ERCP is not available. Hepaticojejunostomy is a reconstruction for strictures or injuries, not for a single stone. Percutaneous drainage is a temporising alternative when ERCP fails. Ursodeoxycholic acid does not reliably dissolve duct stones.`,
    },
    {
      id: 'q22',
      question: `At open common bile duct exploration in a hospital without ERCP, a 13 mm duct has been cleared of several stones, but the surgeon is not certain that the duct is completely clear and no choledochoscope is available. What is the best way to close the duct?`,
      options: [
        `Primary closure without drainage`,
        `Roux-en-Y hepaticojejunostomy`,
        `Leave the choledochotomy open with a drain alongside`,
        `Closure over a T-tube`,
        `Transduodenal sphincteroplasty in every case`,
      ],
      correctAnswer: 3,
      explanation: `When clearance is uncertain and postoperative ERCP is not available, closure over a T-tube allows a cholangiogram at about 7–10 days and, if a stone is retained, extraction through the mature tract under radiological control. Primary closure is appropriate when the duct is confirmed clear and of adequate size, ideally with ERCP backup. Hepaticojejunostomy is excessive for a cleared duct without stricture. Leaving the duct open causes a bile leak. Sphincteroplasty is now rarely performed and is not routine.`,
    },
    {
      id: 'q23',
      question: `During laparoscopic cholecystectomy in a 52-year-old man with a fibrotic gallbladder, a cholangiogram through the presumed cystic duct shows contrast filling the distal common bile duct and duodenum, but no filling of the common hepatic or intrahepatic ducts, even after repeating the injection head-down. What is the most likely explanation?`,
      options: [
        `A normal variant with a low cystic duct insertion`,
        `Spasm of the sphincter of Oddi`,
        `Retained stones in the intrahepatic ducts`,
        `Air bubbles introduced during injection`,
        `The catheter is in the common bile duct, which has been mistaken for the cystic duct`,
      ],
      correctAnswer: 4,
      explanation: `Failure of the proximal ducts to fill, with free flow distally, is the classical cholangiographic sign that the "cystic duct" is actually the common bile duct and that a clip may already be across the hepatic duct above. The operation should stop and the anatomy be clarified, with expert help if needed. Sphincter spasm affects distal flow, not proximal filling. Air bubbles appear as round filling defects. A low cystic duct insertion still allows proximal filling. Retained stones give filling defects rather than complete non-filling.`,
    },
    {
      id: 'q24',
      question: `A 9-year-old girl on day 6 of intravenous ceftriaxone for typhoid fever develops right upper quadrant discomfort. Ultrasound shows echogenic sludge in the gallbladder without shadowing stones or wall thickening. Liver tests are normal. What is the most appropriate course of action?`,
      options: [
        `Laparoscopic cholecystectomy during this admission`,
        `ERCP to clear the bile ducts`,
        `Complete or change the antibiotic and repeat ultrasound later`,
        `Start long-term ursodeoxycholic acid`,
        `Percutaneous cholecystostomy`,
      ],
      correctAnswer: 2,
      explanation: `Ceftriaxone is excreted in bile and can precipitate as calcium ceftriaxone sludge (biliary pseudolithiasis), especially in children. It usually resolves after the drug is stopped, so the antibiotic can be completed or changed and ultrasound repeated later. Cholecystectomy is not indicated for sludge alone. ERCP is unwarranted with normal liver tests and no duct involvement. Long-term ursodeoxycholic acid is unnecessary. Cholecystostomy is for acute cholecystitis in patients unfit for surgery.`,
    },
    {
      id: 'q25',
      question: `A 68-year-old man with Child–Pugh C alcoholic cirrhosis, ascites and an INR of 2.3 develops acute cholecystitis that is not improving after 48 hours of antibiotics. What is the most appropriate intervention?`,
      options: [
        `Emergency laparoscopic total cholecystectomy`,
        `Percutaneous cholecystostomy`,
        `Open cholecystectomy through a subcostal incision`,
        `ERCP with sphincterotomy`,
        `Continue antibiotics indefinitely`,
      ],
      correctAnswer: 1,
      explanation: `Cholecystectomy in Child–Pugh C cirrhosis carries a very high risk of bleeding, decompensation and death, so surgery is generally avoided and gallbladder drainage by percutaneous cholecystostomy is preferred when antibiotics fail; correction of coagulopathy helps make the procedure safer. Laparoscopic and open cholecystectomy are reserved for Child–Pugh A and selected B patients. ERCP does not drain the obstructed gallbladder. Continuing antibiotics without source control in a deteriorating patient risks gangrene and perforation.`,
    },
  ],
};

export default article;
