import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: `Biliary Disease: From Cholelithiasis to Cholangitis`,

  overview: `Gallstone disease is one of the commonest reasons for elective abdominal surgery worldwide and one of the commonest causes of acute abdominal pain in adults. Its spectrum runs from silent stones found by chance on an ultrasound scan, through biliary colic and acute cholecystitis, to stones in the common bile duct that cause obstructive jaundice, acute pancreatitis or acute cholangitis. The last of these can kill a previously well patient within hours if the obstructed, infected duct is not drained. A surgeon in training must therefore be able to recognise each point on the spectrum, choose investigations that answer the clinical question, decide how urgently to act, and perform or arrange the right procedure at the right time.

In Western populations about one adult in ten has gallstones, and the prevalence rises steeply with age and in women. Gallstones were long regarded as uncommon in sub-Saharan Africa. That view is now outdated: hospital series from Nigeria and other West African countries describe a steady rise in symptomatic gallstone disease, especially among urban, middle-aged women, together with the well-known burden of pigment stones in children and young adults with sickle cell disease. In our own practice in Enugu, cholecystectomy has moved from an occasional operation to a routine part of the elective general surgical list, and laparoscopic cholecystectomy is increasingly available. At the same time, late presentation, limited access to magnetic resonance cholangiopancreatography (MRCP) and endoscopic retrograde cholangiopancreatography (ERCP), and the need to manage some patients entirely with ultrasound and open surgery remain realities that a Nigerian surgeon must be equipped for.

This lecture follows the natural history of the disease. It begins with the surgical anatomy and physiology of the biliary tree, because the anatomy of the hepatocystic triangle explains both how to perform a safe cholecystectomy and how bile duct injuries happen. It then covers the types and formation of gallstones, the natural history of asymptomatic stones, biliary colic and chronic cholecystitis, and the investigation of biliary disease. Acute cholecystitis is treated in depth using the Tokyo Guidelines 2018 (TG18), followed by its complications, including Mirizzi syndrome and gallstone ileus, and acalculous cholecystitis. The operative section describes laparoscopic and open cholecystectomy, the critical view of safety and the bailout options for the difficult gallbladder. Bile duct injury, choledocholithiasis and acute cholangitis follow, with the risk stratification and drainage decisions that examiners expect. The lecture closes with gallstone pancreatitis, special groups (pregnancy, children, sickle cell disease and the elderly), practice in resource-limited settings and prognosis.`,

  learningObjectives: [
    `Describe the surgical anatomy of the extrahepatic biliary tree and the hepatocystic triangle, including the common arterial and ductal variants, and relate it to the prevention of bile duct injury`,
    `Explain the physiology of bile formation and the pathogenesis of cholesterol, black pigment and brown pigment gallstones, and list the risk factors relevant to Nigerian patients, including sickle cell disease`,
    `Distinguish biliary colic, acute cholecystitis, choledocholithiasis and acute cholangitis by history, examination and laboratory findings, and construct a differential diagnosis for right upper quadrant pain and jaundice`,
    `Select and interpret ultrasound, liver function tests, CT, MRCP, endoscopic ultrasound, HIDA scintigraphy, ERCP and percutaneous cholangiography in biliary disease`,
    `Apply the Tokyo Guidelines 2018 diagnostic criteria and severity grading for acute cholecystitis and acute cholangitis, and plan management, including the timing of cholecystectomy and biliary drainage`,
    `Describe the principles of laparoscopic and open cholecystectomy, the critical view of safety, subtotal cholecystectomy and other bailout strategies for the difficult gallbladder`,
    `Classify and outline the management of bile duct injury (Strasberg), Mirizzi syndrome (Csendes) and gallstone ileus`,
    `Stratify patients for common bile duct stones using the ASGE 2019 criteria and compare ERCP, laparoscopic and open bile duct exploration`,
    `Adapt the management of biliary disease to pregnancy, children, sickle cell disease, the elderly and resource-limited settings`,
  ],

  sections: [
    {
      title: `Surgical Anatomy of the Biliary Tree`,
      content: `Nearly every serious complication of biliary surgery is, at root, an anatomical error. The surgeon who understands the normal anatomy, expects the variants and refuses to divide any structure until it has been positively identified will rarely injure a bile duct. This section is examined at every level, from the MBBS viva to the Part II clinical.

The right and left hepatic ducts emerge from the liver at the hilum and join, usually just outside the liver, to form the common hepatic duct. This runs down in the free edge of the lesser omentum (the hepatoduodenal ligament) and is joined from the right by the cystic duct to form the common bile duct. The common bile duct is about 7–8 cm long and is described in four parts: supraduodenal, retroduodenal, pancreatic (in a groove or tunnel on the back of the pancreatic head) and intraduodenal. It usually joins the main pancreatic duct to form a short common channel, the ampulla of Vater, which opens on the major duodenal papilla on the posteromedial wall of the second part of the duodenum, surrounded by the sphincter of Oddi.

In the hepatoduodenal ligament the common bile duct lies anterolaterally (to the right), the hepatic artery anteromedially (to the left) and the portal vein posteriorly. The epiploic foramen (of Winslow) lies behind the free edge, which is why the Pringle manoeuvre, compressing the free edge between finger and thumb, controls bleeding from the hepatic artery and portal vein.

The gallbladder is a pear-shaped sac of about 30–50 mL capacity lying in the gallbladder fossa on the inferior surface of segments IVb and V of the liver. It is described as fundus, body, infundibulum and neck. A dilated, stone-filled pouch of the infundibulum (Hartmann's pouch) is a pathological finding rather than a normal structure, and it often lies close to, or adherent to, the common hepatic duct. The cystic duct is 2–4 cm long and contains the spiral valves of Heister. The gallbladder is separated from the liver by a fibrous layer, the cystic plate, which is continuous with the hilar plate; dissection that stays on the gallbladder side of this plate keeps the surgeon away from the hilum.`,
      subsections: [
        {
          title: `The hepatocystic triangle and Calot's triangle`,
          content: `- **Calot's triangle**, as originally described, is bounded by the cystic duct, the common hepatic duct and the cystic artery.
- **The hepatocystic triangle**, the area actually dissected at cholecystectomy, is bounded by the cystic duct below, the common hepatic duct medially and the inferior surface of the liver above.
- It contains the cystic artery, the cystic lymph node (Lund's or Mascagni's node, a useful landmark lying on the cystic artery), and sometimes the right hepatic artery or an aberrant bile duct.
- Rouviere's sulcus, a cleft on the inferior surface of the right lobe visible at laparoscopy in most patients, marks the plane of the bile duct. Dissection should begin on the gallbladder side, above and anterior to an imaginary line drawn from the sulcus to the base of segment IV.
- The cystic artery usually arises from the right hepatic artery within the triangle, but it may arise from the left hepatic, common hepatic or gastroduodenal artery, and may pass in front of the common hepatic duct.`,
        },
        {
          title: `Variants that cause injury`,
          content: `| Variant | Why it matters |
|---|---|
| Short or absent cystic duct | The gallbladder appears to open directly into the common duct, which may be clipped as the "cystic duct" |
| Cystic duct running parallel to the common hepatic duct | Low insertion; dissecting to its junction risks the common duct |
| Cystic duct entering the right hepatic duct | The right duct may be mistaken for the cystic duct |
| Aberrant right posterior sectoral duct | May drain into the cystic duct or common hepatic duct and be divided (Strasberg B or C injury) |
| Right hepatic artery looping close to the gallbladder (caterpillar or Moynihan's hump) | Its short branch may be mistaken for the cystic artery, and the main artery clipped |
| Accessory or replaced right hepatic artery from the superior mesenteric artery | Runs behind the common duct, at risk in posterior dissection |
| Subvesical ducts (ducts of Luschka) | Small ducts in the gallbladder bed that leak bile if the cystic plate is breached |

The commonest mechanism of major bile duct injury is the "classical injury": the common bile duct is mistaken for the cystic duct, clipped and divided, and then the common hepatic duct is divided higher up as the dissection continues, often with injury to the right hepatic artery. This is a failure of identification, not of technical skill, and it is prevented by the critical view of safety described later.`,
        },
        {
          title: `Blood supply of the bile duct`,
          content: `The supraduodenal common bile duct is supplied by small axial arteries running along its walls at about the 3 o'clock and 9 o'clock positions, arising mainly from the retroduodenal (posterior superior pancreaticoduodenal) artery below and the right hepatic artery above. Most of the flow ascends from below. Circumferential stripping of the duct, excessive use of diathermy near the duct, or injury to the right hepatic artery can therefore cause ischaemic stricture weeks or months after an operation that appeared uneventful. When a duct is repaired, the ends must be healthy and well perfused, which is why high injuries are usually reconstructed by a hepaticojejunostomy at the hilum rather than by end-to-end repair.`,
        },
      ],
    },
    {
      title: `Physiology of Bile and the Formation of Gallstones`,
      content: `The liver secretes about 500–1000 mL of bile each day. Bile consists of water, electrolytes, bile salts, phospholipids (mainly lecithin), cholesterol, conjugated bilirubin and proteins. Bile salts are synthesised from cholesterol in the hepatocyte (cholic and chenodeoxycholic acids), conjugated with glycine or taurine and secreted into the canaliculi. About 95% of the bile salt pool is reabsorbed in the terminal ileum and returned to the liver in the portal blood: the enterohepatic circulation. The pool of about 3 g circulates several times a day. Ileal resection or disease (for example Crohn's disease) interrupts this circulation, shrinks the bile salt pool and predisposes to cholesterol gallstones.

Between meals the sphincter of Oddi is contracted and bile is diverted into the gallbladder, which concentrates it five to tenfold by active absorption of sodium, chloride and water, and acidifies it. After a meal, fat and amino acids in the duodenum release cholecystokinin from duodenal I cells; cholecystokinin contracts the gallbladder and relaxes the sphincter of Oddi, delivering concentrated bile to the duodenum for fat digestion. Vagal stimulation contributes. Somatostatin and its analogues inhibit gallbladder emptying, which is why long-term octreotide therapy causes gallstones.

Cholesterol is insoluble in water and is carried in bile in mixed micelles with bile salts and phospholipid, and in phospholipid vesicles. When bile contains more cholesterol than these carriers can hold, it is supersaturated (lithogenic), and cholesterol crystals can nucleate. The classical description of three components, the triangle of Admirand and Small, relates the relative concentrations of cholesterol, bile salt and lecithin to the zone in which cholesterol remains in solution.`,
      subsections: [
        {
          title: `Types of gallstone`,
          content: `| Type | Composition and appearance | Main associations |
|---|---|---|
| Cholesterol stones | More than 70% cholesterol; pale yellow, often large and solitary or multiple and faceted; usually radiolucent | Female sex, age, obesity, pregnancy, oestrogen therapy, rapid weight loss, ileal disease, family history |
| Mixed stones | Cholesterol with calcium salts and pigment; multiple and faceted | The commonest stones in most series; same risk factors as cholesterol stones |
| Black pigment stones | Calcium bilirubinate polymer; small, hard, black, often numerous; more often radiopaque | Chronic haemolysis (sickle cell disease, hereditary spherocytosis, thalassaemia), cirrhosis, ileal disease, long-term parenteral nutrition |
| Brown pigment stones | Calcium bilirubinate with fatty acid soaps; soft, earthy, often form in the ducts | Biliary stasis and infection, parasites (Ascaris, Clonorchis), strictures; formed in situ in the bile ducts |

About 10–15% of gallstones are radiopaque on plain radiograph, which is why a plain film is not a test for gallstones. Brown pigment stones are the typical cause of primary bile duct stones and of recurrent pyogenic cholangitis in East Asia.`,
        },
        {
          title: `Pathogenesis of cholesterol stones`,
          content: `Three defects combine:

1. Supersaturation of bile with cholesterol, from increased hepatic cholesterol secretion (oestrogen, obesity, insulin resistance, rapid weight loss) or reduced bile salt secretion (ileal disease, a small bile salt pool).
2. Accelerated nucleation, promoted by mucin glycoproteins and other pronucleating proteins secreted by the gallbladder mucosa, which form a gel in which crystals aggregate.
3. Gallbladder hypomotility, which allows crystals to remain and grow. It occurs in pregnancy, prolonged fasting, parenteral nutrition, spinal cord injury and with somatostatin analogues.

Biliary sludge, a suspension of cholesterol crystals and calcium bilirubinate granules in mucin, is often the precursor of stones. It is common in pregnancy and fasting and frequently disappears when the cause resolves, but it can itself cause biliary colic, cholecystitis and pancreatitis.`,
        },
        {
          title: `Risk factors in practice`,
          content: `- The traditional mnemonic "fat, fair, female, fertile and forty" captures obesity, female sex, parity and age, but it misleads: gallstones occur in men, in thin patients, in children and at any age, and "fair" has no relevance in our population.
- Obesity, the metabolic syndrome and type 2 diabetes are rising in urban Nigeria and are probably an important reason for the rise in symptomatic gallstone disease.
- Rapid weight loss after bariatric surgery or very low calorie diets causes stones in a substantial proportion of patients during the first year.
- Pregnancy and oestrogen-containing contraceptives raise cholesterol secretion and reduce gallbladder motility.
- Chronic haemolysis, above all sickle cell anaemia, is the dominant cause of gallstones in Nigerian children and young adults. The prevalence rises with age, and a large proportion of adults with HbSS disease have stones.
- Ceftriaxone, widely used in our hospitals, can precipitate as a calcium salt in bile (pseudolithiasis), particularly in children on high doses; it usually resolves when the drug is stopped.
- Cirrhosis, Crohn's disease, ileal resection, parenteral nutrition and long-term octreotide are other recognised causes.`,
        },
      ],
    },
    {
      title: `Natural History and Asymptomatic Gallstones`,
      content: `Most gallstones never cause symptoms. Long-term cohort studies, notably the observation by Gracie and Ransohoff that "the innocent gallstone is not a myth", showed that patients with silent stones develop symptoms at a rate of roughly 1–2% per year, and that serious complications are usually preceded by an episode of biliary colic. The risk of a complication in a patient with truly asymptomatic stones is low, while every cholecystectomy carries a small risk of bile duct injury and other complications. For this reason, the general rule, endorsed by the European Association for the Study of the Liver (EASL) guideline, is that asymptomatic gallstones do not require treatment.

Once biliary colic has occurred, the picture changes: the risk of further attacks is high, and a proportion of patients go on to cholecystitis, choledocholithiasis or pancreatitis. Symptomatic gallstones are therefore an indication for cholecystectomy in a patient fit for surgery.

The difficulty in practice is deciding whether symptoms are really biliary. Many patients with incidental stones also have dyspepsia, bloating or fatty food intolerance, which are common in the general population and often persist after cholecystectomy. Upper abdominal discomfort that is not typical biliary colic should prompt a search for peptic ulcer disease, reflux and functional dyspepsia before the stones are blamed.`,
      subsections: [
        {
          title: `When to remove a silent gallbladder`,
          content: `Prophylactic cholecystectomy is reasonable in selected groups in whom the balance of risk differs. Indications vary between guidelines, but the following are widely accepted or commonly considered:

| Situation | Rationale |
|---|---|
| Sickle cell disease with stones | Biliary symptoms are hard to distinguish from abdominal crises, and emergency surgery during a crisis is hazardous; elective surgery after appropriate preoperative transfusion is preferred by many centres |
| Gallbladder polyp of 10 mm or more | Risk of neoplasia; smaller polyps with risk factors or growth on follow-up are also considered |
| Porcelain gallbladder | Historic association with carcinoma, now thought to be lower than once reported, especially for selective mucosal calcification |
| Very large stones (over 3 cm) | Association with gallbladder carcinoma |
| Anomalous pancreaticobiliary junction | Risk of gallbladder cancer |
| At the time of another abdominal operation, when safe | Selected patients, for example during bariatric surgery in some practices |
| Patients who will live far from surgical care or before organ transplantation | Individual judgement |

Diabetes alone is no longer considered an indication for prophylactic cholecystectomy.`,
        },
        {
          title: `Gallbladder polyps`,
          content: `Most gallbladder "polyps" seen on ultrasound are cholesterol polyps or adenomyomatosis and are benign. True adenomas carry malignant potential. The joint European guideline of radiological and surgical societies (2022) recommends cholecystectomy for polyps of 10 mm or more, cholecystectomy for polyps of 6–9 mm with risk factors (age over 60, primary sclerosing cholangitis, Asian ethnicity, sessile shape with focal wall thickening) if the patient is fit and willing, and ultrasound surveillance for 6–9 mm polyps without risk factors and for polyps of 5 mm or less with risk factors. Polyps of 5 mm or less without risk factors need no follow-up. A polyp that grows by 2 mm or more within the surveillance period should be discussed for cholecystectomy. A polyp with an associated mass, wall invasion or lymphadenopathy should be managed as suspected gallbladder carcinoma and not removed laparoscopically without proper staging.`,
        },
        {
          title: `Non-operative treatment of gallstones`,
          content: `Examiners often ask why gallstones are not simply dissolved. Oral ursodeoxycholic acid reduces cholesterol saturation of bile and can dissolve small, radiolucent, uncalcified cholesterol stones in a functioning gallbladder with a patent cystic duct. In practice few patients qualify, dissolution takes many months, it fails in a large proportion, and stones recur in up to about half of patients within five years of stopping treatment. EASL therefore does not recommend it as routine treatment for symptomatic stones. Extracorporeal shock wave lithotripsy for gallbladder stones has been largely abandoned for the same reasons.

Ursodeoxycholic acid does have a preventive role. EASL recommends at least 500 mg daily by mouth during rapid weight loss, for example after bariatric surgery, until body weight stabilises, because it reduces the formation of new stones. It is also used for small duct fragments after incomplete clearance in selected frail patients, and in some hepatological conditions, but it is not a substitute for cholecystectomy in a fit patient with symptomatic stones.`,
        },
      ],
    },
    {
      title: `Clinical Spectrum: Biliary Colic and Chronic Cholecystitis`,
      content: `The term "biliary colic" is a misnomer, because the pain is usually constant rather than colicky. It is caused by transient obstruction of the cystic duct or gallbladder neck by a stone, with the gallbladder contracting against the obstruction. It is visceral pain, felt in the epigastrium or right upper quadrant, often radiating to the right subscapular region or the tip of the right shoulder blade. It typically begins an hour or more after a meal, often in the evening or at night, builds over minutes to a plateau, and lasts from about 30 minutes to several hours before subsiding. Nausea and vomiting are common. The patient is restless rather than lying still. Between attacks the patient is well.

On examination during an attack there may be epigastric or right upper quadrant tenderness, but there is no fever, no peritonism and no palpable mass. Laboratory tests are normal; a mild rise in liver enzymes suggests passage of a stone into the common duct. Pain lasting more than about 6 hours, fever, a positive Murphy's sign or a raised white cell count indicates that the attack has progressed to acute cholecystitis.

"Chronic cholecystitis" describes a gallbladder with recurrent attacks of biliary colic and histological chronic inflammation and fibrosis. Clinically it is the same entity as symptomatic cholelithiasis, and the treatment is the same: elective cholecystectomy.`,
      subsections: [
        {
          title: `Managing an attack of biliary colic`,
          content: `1. Analgesia: a non-steroidal anti-inflammatory drug such as diclofenac 75 mg intramuscularly is effective and may reduce progression to acute cholecystitis; opioids are added for severe pain. Antispasmodics such as hyoscine butylbromide are less effective.
2. Antiemetic and intravenous fluids if vomiting.
3. Ultrasound to confirm stones and exclude cholecystitis, a dilated duct or other pathology.
4. Liver function tests and serum amylase or lipase to detect duct stones and pancreatitis.
5. Discharge once pain-free, with a plan for cholecystectomy. Early elective cholecystectomy, ideally within a few weeks, prevents recurrent attacks and complications while the patient waits; long waiting lists lead to readmissions with cholecystitis, pancreatitis and duct stones.
6. Dietary advice to reduce fatty meals may reduce attacks while waiting but does not treat the disease.`,
        },
        {
          title: `Differential diagnosis of right upper quadrant pain`,
          content: `| Condition | Distinguishing features |
|---|---|
| Biliary colic | Episodic post-prandial pain lasting hours, no fever, normal blood tests, stones on ultrasound |
| Acute cholecystitis | Constant pain over 6 hours, fever, Murphy's sign, raised white cell count and CRP, inflamed gallbladder on ultrasound |
| Acute cholangitis | Fever with rigors, jaundice, pain; dilated duct; may be septic and confused |
| Peptic ulcer disease or perforation | Epigastric pain related to meals, history of NSAID use; free gas on erect chest radiograph if perforated |
| Acute pancreatitis | Epigastric pain radiating to the back, serum amylase or lipase over three times normal |
| Acute hepatitis | Prodrome, tender hepatomegaly, very high transaminases |
| Amoebic or pyogenic liver abscess | Fever, tender hepatomegaly, intercostal tenderness, lesion on ultrasound; common in our setting |
| Right lower lobe pneumonia | Cough, pleuritic pain, chest signs and radiograph changes |
| Acute appendicitis (high or retrocaecal, or in pregnancy) | Migration of pain, right iliac fossa findings, ultrasound or CT |
| Fitz-Hugh–Curtis syndrome | Young woman, pelvic inflammatory disease, perihepatitis |
| Sickle cell abdominal crisis | Known HbSS, other features of crisis, hepatic sequestration may enlarge the liver |
| Myocardial infarction (inferior) | Risk factors, ECG and troponin |
| Renal colic or pyelonephritis | Loin pain, haematuria, pyuria |`,
        },
        {
          title: `Functional gallbladder disorder`,
          content: `Some patients have typical biliary-type pain without stones or sludge on repeated ultrasound. The Rome IV criteria describe a functional gallbladder disorder in such patients after exclusion of other causes. A cholecystokinin-stimulated HIDA scan with a low gallbladder ejection fraction (commonly quoted as below 40%) has been used to select patients for cholecystectomy, but the evidence is weak, results vary, and many patients continue to have pain after surgery. Endoscopic ultrasound should first exclude microlithiasis, which is a more convincing indication for surgery. In our setting, where HIDA scanning is rarely available, such patients should be investigated carefully for other causes before an operation is offered.`,
        },
      ],
    },
    {
      title: `Investigation of Biliary Disease`,
      content: `Investigation should answer specific questions in order: Are there gallstones? Is the gallbladder inflamed or complicated? Is the bile duct dilated, and is there a stone or other obstruction in it? Is there pancreatitis, sepsis or organ dysfunction? A sensible sequence is clinical assessment, blood tests and abdominal ultrasound for every patient, followed by selective use of MRCP, endoscopic ultrasound, CT and direct cholangiography according to the answers.

Blood tests should include a full blood count, C-reactive protein, urea, electrolytes and creatinine, liver function tests (bilirubin, alkaline phosphatase, gamma-glutamyl transferase, transaminases, albumin), serum amylase or lipase, clotting profile in the jaundiced patient, and blood cultures and lactate in the septic patient. A cholestatic pattern (raised alkaline phosphatase and gamma-glutamyl transferase with conjugated hyperbilirubinaemia) suggests duct obstruction. A very early stone impaction may produce a sharp rise in transaminases, sometimes into the hundreds, which falls within a day or two, and can be misread as hepatitis. Bilirubin above about 4 mg/dL (68 µmol/L) with a dilated duct strongly suggests a duct stone.

Ultrasound is the first-line imaging test. It is cheap, portable, free of radiation, available in most Nigerian hospitals and highly sensitive for gallbladder stones, which appear as mobile echogenic foci with posterior acoustic shadowing. It also shows wall thickening, pericholecystic fluid, the sonographic Murphy's sign, duct dilatation and liver lesions. Its great weakness is the distal common bile duct, which is often obscured by duodenal gas, so ultrasound misses many duct stones.`,
      subsections: [
        {
          title: `Imaging modalities compared`,
          content: `| Test | Best use | Limitations |
|---|---|---|
| Transabdominal ultrasound | First test for all suspected biliary disease; stones, cholecystitis, duct diameter | Operator dependent; poor for distal duct stones; obese patients |
| CT with contrast | Complications (perforation, abscess, emphysematous cholecystitis), pancreatitis, malignancy, uncertain diagnosis | Misses many cholesterol stones; radiation; contrast nephropathy |
| MRCP | Non-invasive diagnosis of duct stones, strictures and anatomy before surgery | Cost and availability; less sensitive for stones under about 5 mm; claustrophobia, metal implants |
| Endoscopic ultrasound | Small duct stones and microlithiasis; periampullary lesions | Invasive, needs sedation and expertise; limited availability |
| HIDA scintigraphy | Equivocal acute cholecystitis (non-filling of the gallbladder); bile leak; gallbladder ejection fraction | Availability; false positives in fasting, parenteral nutrition and severe illness |
| ERCP | Therapeutic duct clearance, stenting, drainage of cholangitis | Not a diagnostic first test; pancreatitis, bleeding, perforation, cholangitis |
| Percutaneous transhepatic cholangiography | Drainage when ERCP fails or is impossible (altered anatomy, hilar obstruction) | Needs dilated ducts; bleeding, bile leak |
| Intraoperative cholangiography or laparoscopic ultrasound | Duct stones and anatomy at operation | Needs equipment and training |
| Plain abdominal radiograph | Gallstone ileus (Rigler's triad), emphysematous cholecystitis, porcelain gallbladder | Not a test for gallstones |`,
        },
        {
          title: `Ultrasound features to report and interpret`,
          content: `- **Stones**: mobile echogenic foci with acoustic shadowing; a stone impacted in the neck that does not move with posture is significant in cholecystitis.
- **Wall thickness**: more than 4 mm suggests inflammation, but wall thickening also occurs in hypoalbuminaemia, ascites, heart failure, hepatitis, HIV-related cholangiopathy and an unfasted contracted gallbladder.
- **Pericholecystic fluid**, a distended gallbladder and the sonographic Murphy's sign (maximal tenderness under the probe over the gallbladder) support acute cholecystitis.
- **Duct diameter**: the common bile duct is normally up to about 6 mm; it widens modestly with age and after cholecystectomy, so the number must be read in context.
- **Intrahepatic duct dilatation** indicates more established obstruction.
- **Gas in the wall or lumen**, a disrupted wall or a pericholecystic collection indicates complicated cholecystitis and justifies CT.
- **A mass, polyp or wall irregularity** raises the possibility of gallbladder carcinoma.`,
        },
        {
          title: `Jaundice: obstructive or not?`,
          content: `In a jaundiced patient the first question is whether the ducts are dilated. Dilated ducts on ultrasound indicate extrahepatic obstruction; the level and cause are then defined by MRCP, CT or endoscopic ultrasound. Stones typically cause fluctuating jaundice with pain, sometimes with fever, and the gallbladder is usually fibrotic and impalpable. Painless progressive jaundice with a palpable gallbladder points to malignant obstruction of the distal duct, the clinical observation summarised as Courvoisier's law: in the presence of jaundice, a palpable gallbladder is unlikely to be due to stones. Exceptions exist, such as a stone impacted in the cystic duct with a mucocele, or a double impaction. Non-dilated ducts suggest a hepatocellular or intrahepatic cholestatic cause, although early or intermittent obstruction and sclerosing cholangitis may also leave the ducts undilated.`,
        },
      ],
    },
    {
      title: `Acute Calculous Cholecystitis`,
      content: `Acute cholecystitis is acute inflammation of the gallbladder, in more than 90% of cases caused by a stone impacted in the gallbladder neck or cystic duct. Obstruction raises intraluminal pressure; trauma to the mucosa releases phospholipase, which converts lecithin to lysolecithin, a mucosal toxin; prostaglandins mediate inflammation. Infection is secondary, not the initiating event, although bile is culture positive in a substantial proportion of patients, most often with Escherichia coli, Klebsiella, Enterococcus and anaerobes. Rising pressure compromises the wall's blood supply, and the inflammation may progress to empyema, gangrene and perforation, particularly in diabetic, elderly and immunosuppressed patients.

The patient presents with right upper quadrant pain that began like biliary colic but has persisted for more than about 6 hours, with fever, anorexia, nausea and vomiting. On examination there is right upper quadrant tenderness and guarding, and often a positive Murphy's sign: with the examiner's hand placed under the right costal margin, the patient catches the breath on deep inspiration as the inflamed gallbladder descends onto the hand. The sign should be negative on the left side. A tender mass may be palpable after a day or two, representing the inflamed gallbladder wrapped in omentum. Mild jaundice can occur from surrounding inflammation, but significant jaundice should prompt a search for duct stones or Mirizzi syndrome.`,
      subsections: [
        {
          title: `TG18 diagnostic criteria`,
          content: `| Category | Criteria |
|---|---|
| A. Local signs of inflammation | Murphy's sign; right upper quadrant mass, pain or tenderness |
| B. Systemic signs of inflammation | Fever; raised C-reactive protein; raised white cell count |
| C. Imaging findings | Imaging characteristic of acute cholecystitis (ultrasound, CT, MRI or HIDA) |

- **Suspected diagnosis**: one item in A plus one item in B.
- **Definite diagnosis**: one item in A, one item in B and C.

Acute hepatitis, other acute abdominal diseases and chronic cholecystitis should be excluded.`,
        },
        {
          title: `TG18 severity grading`,
          content: `| Grade | Definition |
|---|---|
| Grade III (severe) | Dysfunction of at least one organ system: cardiovascular (hypotension needing dopamine at 5 µg/kg/min or more, or any noradrenaline); neurological (reduced level of consciousness); respiratory (PaO2/FiO2 ratio under 300); renal (oliguria or creatinine over 2.0 mg/dL); hepatic (PT-INR over 1.5); haematological (platelets under 100,000/mm3) |
| Grade II (moderate) | Any one of: white cell count over 18,000/mm3; palpable tender right upper quadrant mass; symptoms for more than 72 hours; marked local inflammation (gangrenous or emphysematous cholecystitis, pericholecystic or hepatic abscess, biliary peritonitis) |
| Grade I (mild) | Neither Grade II nor Grade III criteria; mild inflammation in a healthy patient |

Grading is repeated at diagnosis, at 24 hours and between 24 and 48 hours, because patients can deteriorate. The patient's fitness for surgery is assessed separately, using the Charlson comorbidity index and the ASA physical status, and both the grade and the fitness determine the plan.`,
        },
        {
          title: `Initial management`,
          content: `1. Admit, keep nil by mouth initially, and give intravenous fluids, analgesia (NSAID and opioid as needed) and an antiemetic.
2. Send blood tests including liver function tests, amylase or lipase, and blood cultures if febrile.
3. Confirm the diagnosis by ultrasound; assess the grade and the patient's fitness.
4. Start intravenous antibiotics. For community-acquired mild to moderate disease a typical regimen is ceftriaxone 1–2 g intravenously once daily, or amoxicillin-clavulanate. TG18 recommends added anaerobic cover (metronidazole 500 mg intravenously 8-hourly) mainly when there is a biliary-enteric anastomosis, although many units add it routinely. Severe disease, healthcare-associated infection or failure to respond calls for broader cover such as piperacillin-tazobactam 4.5 g intravenously 6–8-hourly, guided by local antibiograms and blood cultures.
5. Correct dehydration, hyperglycaemia and electrolyte disturbance; give thromboprophylaxis.
6. Plan definitive treatment according to grade and fitness, as below.

TG18 advises that in Grade I and II cholecystitis, antibiotics can be stopped within 24 hours after cholecystectomy unless there is perforation, emphysematous change or necrosis, in which case 4–7 days of treatment is usual.`,
        },
        {
          title: `Timing of cholecystectomy`,
          content: `The old practice of "cooling off" the gallbladder with antibiotics and operating 6–12 weeks later has been replaced, wherever resources allow, by early laparoscopic cholecystectomy during the index admission. Randomised trials, including the ACDC trial by Gutt and colleagues (cholecystectomy within 24 hours of admission compared with delayed surgery at 7–45 days), and meta-analyses show that early surgery has similar or lower morbidity, no higher conversion rate, a shorter total hospital stay and lower cost, and it avoids the readmissions with recurrent cholecystitis, duct stones or pancreatitis that affect a substantial proportion of patients awaiting delayed surgery. The 2013 Tokyo Guidelines limited early surgery to within 72 hours of symptom onset; TG18 relaxed this, and early cholecystectomy is now considered acceptable even after 72 hours in an experienced centre. Many surgeons operate up to about 7–10 days from onset when the patient presents late, although the dissection becomes harder after the first few days.

If the patient presents after the window, or theatre access does not allow early surgery, the patient is treated conservatively and cholecystectomy is performed after about 6 weeks. Surgery in the intermediate period, when the inflammation is organising and the tissues are most fibrotic and vascular, is often the most difficult.`,
        },
        {
          title: `TG18 management by grade`,
          content: `| Grade | Recommended approach |
|---|---|
| Grade I | Early laparoscopic cholecystectomy if the patient is fit (Charlson index 5 or less and ASA class II or less); if not fit, antibiotics and observation, with drainage if they fail |
| Grade II | Early laparoscopic cholecystectomy in an experienced centre if the patient is fit; if the patient is unfit or the centre lacks experience, antibiotics with early or urgent gallbladder drainage, followed by delayed cholecystectomy |
| Grade III | Organ support and antibiotics; early laparoscopic cholecystectomy only in an advanced centre if organ failure is rapidly reversible (cardiovascular or renal), the patient is otherwise fit (Charlson index 3 or less and ASA class II or less) and there are no negative predictors (jaundice with bilirubin 2 mg/dL or more, neurological dysfunction, respiratory dysfunction); otherwise urgent or early gallbladder drainage |

For the frail, high-risk patient, percutaneous cholecystostomy has long been used as a bridge or as definitive treatment. The CHOCOLATE trial, however, showed that in high-risk but operable patients, laparoscopic cholecystectomy led to fewer major complications and reinterventions than percutaneous drainage, so drainage should be reserved for those who truly cannot tolerate surgery. Endoscopic ultrasound-guided gallbladder drainage is an alternative in specialist centres.`,
        },
      ],
    },
    {
      title: `Complicated and Acalculous Cholecystitis`,
      content: `Untreated or severe cholecystitis can progress along several paths. The surgeon must suspect a complication when the patient fails to improve within 24–48 hours of antibiotics, when there is a high swinging fever or rigors, increasing tenderness, generalised peritonitis, jaundice, or signs of sepsis. Contrast-enhanced CT is the investigation of choice for suspected complications.`,
      subsections: [
        {
          title: `Empyema, gangrene and perforation`,
          content: `- **Mucocele (hydrops)**: a stone obstructs the cystic duct without infection; bile pigment is absorbed and the gallbladder fills with clear mucus. It presents as a large, non-tender or mildly tender gallbladder and should be removed.
- **Empyema**: the obstructed gallbladder fills with pus. The patient is toxic with a high swinging fever and a tender mass. Treatment is urgent cholecystectomy or, in the unfit, percutaneous drainage.
- **Gangrenous cholecystitis**: ischaemic necrosis of the wall, commoner in the elderly and diabetic. Murphy's sign may be lost as the wall becomes necrotic and the nerves die.
- **Perforation**: classified by Niemeier as type I (acute free perforation with biliary peritonitis), type II (subacute, walled-off pericholecystic abscess) and type III (chronic, with a cholecystoenteric fistula). Free perforation needs resuscitation and emergency surgery; an abscess may be drained percutaneously or at operation.
- **Emphysematous cholecystitis**: gas in the gallbladder wall or lumen from gas-forming organisms (Clostridium species, E. coli, Klebsiella), commoner in men and diabetics, often acalculous, with a high risk of gangrene and perforation. It requires broad antibiotics with anaerobic cover and urgent cholecystectomy or drainage.`,
        },
        {
          title: `Mirizzi syndrome`,
          content: `Mirizzi syndrome is obstruction of the common hepatic duct by a stone impacted in Hartmann's pouch or the cystic duct, either by extrinsic compression and inflammation or by erosion into the duct to form a cholecystobiliary fistula. It presents with jaundice and features of cholecystitis. Ultrasound shows a stone in the gallbladder neck with dilatation of the ducts above it and a normal duct below; MRCP or ERCP defines the anatomy. Many cases are first recognised at operation, when the surgeon finds a dense, contracted neck fused to the common duct, and this is a classic setting for bile duct injury.

| Csendes type | Description |
|---|---|
| Type I | External compression of the common hepatic duct by an impacted stone, no fistula |
| Type II | Cholecystobiliary fistula involving less than one third of the duct circumference |
| Type III | Fistula involving up to two thirds of the circumference |
| Type IV | Fistula with complete destruction of the duct wall |
| Type V | Any of the above with a cholecystoenteric fistula; Va without and Vb with gallstone ileus |

The original 1989 Csendes classification described types I–IV; type V was added later by Csendes and colleagues (Beltran and colleagues, 2008), so some textbooks still list only four types.

Type I can usually be treated by cholecystectomy, often subtotal, through an open or laparoscopic approach in experienced hands. Higher types need repair of the defect using the remnant of the gallbladder wall (cholecystocholedochoplasty), a T-tube, or a Roux-en-Y hepaticojejunostomy for type IV. Preoperative ERCP and stenting help to decompress the duct and identify it at operation. Gallbladder carcinoma can mimic Mirizzi syndrome and should be considered.`,
        },
        {
          title: `Cholecystoenteric fistula and gallstone ileus`,
          content: `Chronic inflammation can cause a gallbladder adherent to the duodenum (most often) or colon to erode into it, forming a fistula. The stone passes into the bowel and, if larger than about 2–2.5 cm, may impact in the narrowest part of the small bowel, usually the terminal ileum, causing mechanical small bowel obstruction. Gallstone ileus typically affects elderly women and may present with intermittent "tumbling" obstruction as the stone moves.

Rigler's triad on plain radiograph or CT is pneumobilia (air in the biliary tree), small bowel obstruction and an ectopic radiopaque gallstone, usually in the right iliac fossa. CT is far more sensitive than a plain film. Treatment is resuscitation and laparotomy or laparoscopy with enterolithotomy: the stone is milked proximally to healthy bowel, removed through a longitudinal enterotomy closed transversely, and the rest of the bowel is checked for further stones. In most elderly patients the fistula is left alone, because a one-stage repair with cholecystectomy prolongs the operation and increases mortality; the fistula often closes spontaneously. Bouveret syndrome is gastric outlet obstruction from a stone impacted in the duodenum.`,
        },
        {
          title: `Acute acalculous cholecystitis`,
          content: `Acalculous cholecystitis accounts for a small minority of cases of acute cholecystitis but carries a much higher mortality, because it occurs in already critically ill patients and is often diagnosed late. It is associated with major trauma, burns, major surgery, sepsis, prolonged ventilation, parenteral nutrition, prolonged fasting, opioid use, vasopressors and diabetes. Gallbladder stasis and ischaemia lead to inflammation, and gangrene and perforation are common. In our setting it is also seen with infections such as typhoid fever, malaria and HIV-related opportunistic infections, and after severe trauma.

Diagnosis is difficult because the patient is often sedated and unable to report pain. An unexplained fever or deterioration in an intensive care patient should prompt ultrasound, which shows a distended, thick-walled gallbladder with sludge and pericholecystic fluid but no stones. Treatment is broad-spectrum antibiotics and gallbladder drainage, usually by percutaneous cholecystostomy, which is often definitive; cholecystectomy is required for gangrene or perforation.`,
        },
      ],
    },
    {
      title: `Cholecystectomy: Operative Principles`,
      content: `Laparoscopic cholecystectomy, introduced in the late 1980s, is the standard operation for symptomatic gallstones and acute cholecystitis. Compared with open cholecystectomy it causes less pain, a shorter hospital stay, a faster return to work and fewer wound complications. Its one persisting disadvantage has been a higher rate of major bile duct injury, especially early in a surgeon's experience, which is the reason behind the culture of safety described in this section.

Preoperative preparation includes confirmation of the indication, assessment of fitness, liver function tests, consent that includes the possibility of conversion to an open operation and the risk of bile duct injury and bile leak, a plan for any suspected duct stones, antibiotic prophylaxis for high-risk patients (acute cholecystitis, jaundice, age over 60–70, diabetes, immunosuppression), and thromboprophylaxis. Routine antibiotic prophylaxis is not required for low-risk elective cases in many guidelines, but practice varies.`,
      subsections: [
        {
          title: `Steps of laparoscopic cholecystectomy`,
          content: `1. Establish pneumoperitoneum at about 12–14 mmHg, by open (Hasson) or closed entry at the umbilicus.
2. Insert an epigastric operating port and two right subcostal ports in the standard four-port technique.
3. Retract the fundus over the liver towards the right shoulder and the infundibulum laterally and downwards, which opens the hepatocystic triangle and separates the cystic duct from the common duct.
4. Divide adhesions; decompress a tense gallbladder by needle aspiration.
5. Dissect the peritoneum on both the anterior and posterior aspects of the triangle, staying close to the gallbladder and above Rouviere's sulcus.
6. Clear the triangle of fat and fibrous tissue and separate the lower third of the gallbladder from the cystic plate.
7. Confirm the critical view of safety, take a time-out, and document it with a photograph where possible.
8. Clip and divide the cystic artery and cystic duct; use an endoloop or suture for a wide duct.
9. Dissect the gallbladder from the liver bed with diathermy, staying on the gallbladder side of the cystic plate.
10. Check haemostasis and the clips, irrigate, remove the gallbladder in a retrieval bag, and close fascial defects of 10 mm or more.`,
        },
        {
          title: `The critical view of safety`,
          content: `The critical view of safety was described by Strasberg in 1995 as a method of conclusive identification of the cystic duct and artery. Three criteria must all be met before any structure is clipped or divided:

1. The hepatocystic triangle is cleared of fat and fibrous tissue. The common bile duct and common hepatic duct do not need to be exposed.
2. The lower third of the gallbladder is separated from the liver to expose the cystic plate.
3. Two, and only two, structures are seen entering the gallbladder.

The "infundibular technique", in which the surgeon identifies the cystic duct by seeing it flare into the gallbladder, is unreliable when inflammation is severe and is the basis of most classical injuries. Other components of a safe cholecystectomy culture, emphasised in the multisociety SAGES safe cholecystectomy guideline, include recognising when the anatomy cannot be safely defined, a time-out before clipping, intraoperative cholangiography or ultrasound when in doubt, knowing bailout options, and asking a second surgeon for help.`,
        },
        {
          title: `The difficult gallbladder and bailout options`,
          content: `When dense inflammation, fibrosis or bleeding prevents the critical view of safety, the surgeon must stop dissecting in the dangerous area and choose a bailout:

| Option | Description and use |
|---|---|
| Subtotal cholecystectomy, fenestrating | The gallbladder is opened, stones removed, most of the wall excised, and the remnant left open with or without closure of the cystic duct orifice from inside; a drain is left; bile leak is common but usually settles |
| Subtotal cholecystectomy, reconstituting | The remnant is closed to form a small gallbladder; less bile leak, but the remnant may form new stones and cause symptoms later |
| Fundus-first (top-down) dissection | Dissection from the fundus down towards the neck; useful but can lead the surgeon into the hilar plate and cause severe vasculobiliary injury if continued too far |
| Cholecystostomy | Drainage of the gallbladder with removal of stones, leaving interval cholecystectomy or none |
| Conversion to open | Gives tactile feedback and access, but conversion alone does not make the dissection safe if the anatomy is still unclear |
| Abandon and refer | Close and transfer to a hepatobiliary centre if the anatomy is impossible and the surgeon lacks experience |

Strasberg and colleagues proposed the terms fenestrating and reconstituting in 2016 to standardise subtotal cholecystectomy. The aim of every bailout is the same: to remove the stones and control sepsis without risking the common duct.`,
        },
        {
          title: `Open cholecystectomy`,
          content: `Open cholecystectomy remains an essential skill, both as a planned operation where laparoscopy is unavailable and for conversion. A right subcostal (Kocher) incision, about two fingerbreadths below and parallel to the costal margin, or an upper midline incision gives good access. The principles are identical: define the anatomy before dividing anything. Many surgeons perform a fundus-first dissection in the open setting. The common duct can be palpated and explored if necessary, and intraoperative cholangiography performed through the cystic duct. Wound infection, incisional hernia and longer recovery are the main disadvantages. A drain is placed when there is concern about bile leak or haemostasis.`,
        },
        {
          title: `Complications of cholecystectomy`,
          content: `- Bile duct injury and bile leak, from the cystic duct stump, ducts of Luschka or an injured duct.
- Bleeding from the cystic artery, liver bed or a port site.
- Retained or spilled stones; spilled stones may cause abscesses months later, so retrieve them.
- Bowel injury at entry or from diathermy, which may present days later with peritonitis.
- Port-site hernia and wound infection.
- Retained common duct stones presenting with pain, jaundice or pancreatitis.
- Post-cholecystectomy diarrhoea from increased bile acid delivery to the colon, which responds to cholestyramine.
- General complications: venous thromboembolism, chest infection, cardiovascular events.
- Mortality after elective laparoscopic cholecystectomy is very low, but rises with age, comorbidity and emergency surgery.`,
        },
      ],
    },
    {
      title: `Bile Duct Injury`,
      content: `Bile duct injury is the most feared complication of cholecystectomy. The rate of major injury after laparoscopic cholecystectomy is generally quoted at about 0.3–0.5%, compared with about 0.1–0.2% in the open era. Injuries cause months of morbidity, repeated procedures, risk of stricture, cholangitis and secondary biliary cirrhosis, reduced quality of life, and they are among the commonest reasons for litigation in general surgery. Associated injury to the right hepatic artery (vasculobiliary injury) worsens outcomes.

Only about a third of injuries are recognised at the time of operation. Others present in the early postoperative period with bile leak (abdominal pain, distension, fever, ileus, bile in the drain, a slowly rising bilirubin) or obstruction (progressive jaundice), and some present months later with a stricture and cholangitis. Any patient who is not recovering as expected after cholecystectomy should be suspected of having a bile leak or injury: "the patient who is not well on day one or two after a laparoscopic cholecystectomy has a bile leak or a bowel injury until proved otherwise" is a useful working rule.`,
      subsections: [
        {
          title: `Strasberg classification`,
          content: `| Type | Injury |
|---|---|
| A | Leak from the cystic duct stump or from small ducts in the liver bed (ducts of Luschka) |
| B | Occlusion of an aberrant right hepatic (sectoral) duct |
| C | Transection without ligation of an aberrant right hepatic duct, with leak |
| D | Lateral injury to a major duct (common hepatic or common bile duct) without loss of continuity |
| E1 | Circumferential injury of the common hepatic duct more than 2 cm from the confluence |
| E2 | Circumferential injury less than 2 cm from the confluence |
| E3 | Injury at the confluence, with the confluence preserved |
| E4 | Destruction of the confluence, separating the right and left ducts |
| E5 | Injury of an aberrant right duct together with the common hepatic duct |

The E subtypes correspond to the Bismuth classification of postoperative biliary strictures, types 1–5, which is based on the length of healthy duct below the confluence and remains widely used for strictures.`,
        },
        {
          title: `Management of bile duct injury`,
          content: `- **Recognised at operation**: stop, do not attempt a hurried repair, and call an experienced hepatobiliary surgeon. If none is available, place drains in the subhepatic space and transfer the patient. A small lateral injury may be repaired over a T-tube by an experienced surgeon. Complete transection is best treated by a Roux-en-Y hepaticojejunostomy performed by a specialist, either immediately or after transfer. End-to-end duct repair has a high stricture rate and is generally avoided.
- **Bile leak after operation**: resuscitate, start antibiotics, and image with ultrasound or CT to find a collection. Drain collections percutaneously. MRCP or ERCP defines the injury. Strasberg A and most D injuries are treated by ERCP with sphincterotomy and a stent, which lowers the pressure gradient and allows the leak to seal.
- **Major injury with leak and sepsis**: control sepsis first with drainage and antibiotics; definitive reconstruction is then performed in a specialist centre, often after a delay to allow inflammation to settle, although timing is debated and depends on the injury and the patient.
- **Stricture**: presents with jaundice or cholangitis; treated by Roux-en-Y hepaticojejunostomy, or by endoscopic or percutaneous dilatation and stenting in selected cases.`,
        },
        {
          title: `Prevention: the rules of safe practice`,
          content: `1. Achieve the critical view of safety before clipping or dividing any structure.
2. Retract the infundibulum laterally to open the triangle and avoid aligning the cystic and common ducts.
3. Stay above Rouviere's sulcus and close to the gallbladder.
4. Avoid diathermy and blind clip application near the common duct; control bleeding with pressure before precise clipping.
5. Use cholangiography or intraoperative ultrasound when the anatomy is uncertain.
6. Recognise the difficult gallbladder early and use a bailout rather than persisting.
7. Ask for help from a colleague; this is a sign of maturity, not weakness.`,
        },
      ],
    },
    {
      title: `Choledocholithiasis and Gallstone Pancreatitis`,
      content: `Common bile duct stones are found in roughly 10–20% of patients with symptomatic gallstones. Most are secondary stones, formed in the gallbladder and migrated through the cystic duct; they are usually cholesterol or mixed stones resembling those in the gallbladder. Primary stones form within the ducts, usually brown pigment stones associated with stasis, infection, strictures, periampullary diverticula, parasites or previous biliary surgery. Stones found within about two years of cholecystectomy are usually retained stones missed at the time; later stones are more likely to be primary.

Duct stones may be silent, or may cause biliary pain, obstructive jaundice with pale stools, dark urine and itching, acute cholangitis or acute pancreatitis. Long-standing obstruction can cause secondary biliary cirrhosis. Examination may show jaundice with scratch marks, and the gallbladder is usually not palpable because it is fibrosed by chronic inflammation.`,
      subsections: [
        {
          title: `ASGE 2019 risk stratification`,
          content: `The American Society for Gastrointestinal Endoscopy guideline (2019) uses clinical, laboratory and ultrasound findings to stratify the probability of a duct stone in a patient with symptomatic gallstones:

| Risk | Criteria | Recommended next step |
|---|---|---|
| High (probability over 50%) | Stone in the common bile duct on ultrasound or cross-sectional imaging; or total bilirubin over 4 mg/dL with a dilated duct; or acute cholangitis | ERCP (or laparoscopic duct exploration at cholecystectomy, according to local expertise) |
| Intermediate (10–50%) | Abnormal liver tests; or age over 55; or dilated duct on ultrasound or cross-sectional imaging | Endoscopic ultrasound or MRCP before surgery, or intraoperative cholangiography or laparoscopic ultrasound |
| Low (under 10%) | None of the above | Cholecystectomy without further duct imaging |

The 2019 criteria are stricter than the 2010 version, which over-referred patients for ERCP, a procedure with a real complication rate. The aim is to reserve ERCP for therapy rather than diagnosis.`,
        },
        {
          title: `Options for clearing the duct`,
          content: `| Approach | Advantages | Disadvantages |
|---|---|---|
| Preoperative ERCP with sphincterotomy, then laparoscopic cholecystectomy | Widely practised; clears the duct before surgery; essential in cholangitis | Two procedures; post-ERCP pancreatitis, bleeding, perforation; some ERCPs negative |
| Laparoscopic cholecystectomy with laparoscopic duct exploration (transcystic or choledochotomy) | Single procedure and anaesthetic; shorter stay; preserves the sphincter | Needs equipment (choledochoscope) and specific skills |
| Laparoscopic cholecystectomy with postoperative ERCP | Avoids unnecessary preoperative ERCP | Failed ERCP may require a further operation |
| Open cholecystectomy with choledochotomy and T-tube | Universally available; effective for large and multiple stones | Larger wound, longer stay, T-tube complications |
| Choledochoduodenostomy or hepaticojejunostomy | For a very dilated duct with multiple or primary stones, or an impacted stone that cannot be removed | Sump syndrome after side-to-side choledochoduodenostomy; cholangitis |

Randomised trials and the British Society of Gastroenterology guideline (Williams and colleagues, 2017) found single-stage laparoscopic exploration and two-stage ERCP plus cholecystectomy to be similarly effective for duct clearance; the choice depends on local expertise and resources. Very large stones may need mechanical, laser or electrohydraulic lithotripsy, or a temporary plastic stent followed by repeat ERCP. In the elderly or frail patient with a stone in the duct, ERCP with sphincterotomy alone, leaving the gallbladder in place, is an accepted option, although some will later need cholecystectomy.`,
        },
        {
          title: `ERCP: adverse events and their prevention`,
          content: `ERCP is a therapeutic procedure with real risks, and the surgeon who requests it should know them and be able to manage them:

| Adverse event | Key points |
|---|---|
| Post-ERCP pancreatitis | The commonest serious complication, in roughly 3–10% of procedures; higher in young women, normal-calibre ducts, difficult cannulation, pancreatic duct injection and suspected sphincter dysfunction |
| Bleeding | Mostly after sphincterotomy, immediate or delayed; commoner with coagulopathy and anticoagulants; usually controlled endoscopically |
| Perforation | Duodenal wall, periampullary (after sphincterotomy) or guidewire; retroperitoneal gas on CT; many periampullary perforations settle non-operatively, but free duodenal wall perforation often needs surgery |
| Cholangitis | From incomplete drainage, especially of obstructed or hilar segments; prevented by achieving drainage and by antibiotics when drainage may be incomplete |
| Sedation and cardiopulmonary events | Commoner in the elderly and in septic patients |

The ESGE guideline recommends routine rectal administration of a non-steroidal anti-inflammatory drug, diclofenac or indometacin 100 mg, immediately before or after ERCP in all patients without contraindication, to reduce post-ERCP pancreatitis. Aggressive periprocedural hydration with lactated Ringer's solution and a prophylactic pancreatic duct stent in high-risk cases are further measures. Abdominal pain after ERCP with a serum amylase or lipase over three times normal at 24 hours confirms post-ERCP pancreatitis.`,
        },
        {
          title: `Open bile duct exploration`,
          content: `Open exploration is still performed in many Nigerian hospitals where ERCP is unavailable or interrupted, and every surgeon should understand it:

1. Perform cholecystectomy, or at least define the cystic duct and common duct.
2. Kocherise the duodenum to allow palpation of the distal duct and pancreatic head.
3. Place two stay sutures on the anterior wall of the supraduodenal common bile duct and open it longitudinally between them for about 1.5 cm.
4. Remove stones with Desjardins forceps, irrigation with a soft catheter and balloon catheters; use a choledochoscope where available to confirm clearance of the proximal and distal ducts.
5. Confirm free passage into the duodenum, but avoid forcing instruments through the papilla, which causes pancreatitis and false passages.
6. Close the duct around a T-tube of appropriate size with fine absorbable sutures, or close primarily over a stent in selected patients when clearance is certain.
7. Perform a T-tube cholangiogram at about 7–10 days; if the duct is clear, clamp the tube and remove it once a mature tract has formed. Practice varies from about 2 weeks to 6 weeks; removal is delayed in the elderly, the malnourished and patients on steroids, in whom the tract matures slowly.

A retained stone seen on T-tube cholangiography can be removed by ERCP, or through the matured T-tube tract by radiological or choledochoscopic extraction.`,
        },
        {
          title: `Gallstone pancreatitis`,
          content: `Gallstones are one of the two leading causes of acute pancreatitis worldwide, with alcohol. A small stone or sludge passing through, or impacting at, the ampulla obstructs the pancreatic duct and allows bile reflux, triggering pancreatic inflammation. Small stones and microlithiasis carry a higher risk than large stones. A raised alanine aminotransferase (more than about three times normal) in a patient with acute pancreatitis is a useful pointer to a biliary cause, and every patient with acute pancreatitis should have an ultrasound to look for gallstones.

The detailed management of acute pancreatitis is covered elsewhere in the library. The biliary points that matter here are three. First, urgent ERCP is indicated for gallstone pancreatitis with coexisting cholangitis; it is not indicated routinely for predicted severe pancreatitis without cholangitis, as shown by the APEC trial. ERCP is also indicated for persistent biliary obstruction. Second, cholecystectomy should be performed to prevent recurrence, which is common and may be more severe. Third, the timing: the Dutch PONCHO trial showed that in mild gallstone pancreatitis, cholecystectomy during the same admission reduced readmission for gallstone-related complications compared with interval surgery, without increasing operative difficulty. In severe pancreatitis with peripancreatic collections, cholecystectomy is delayed until the collections resolve or for about six weeks, unless they are being treated surgically. Patients unfit for cholecystectomy should have an endoscopic sphincterotomy to reduce the risk of recurrent attacks.`,
        },
      ],
    },
    {
      title: `Acute Cholangitis`,
      content: `Acute cholangitis is infection of an obstructed biliary tree. Two conditions must coexist: obstruction, which raises biliary pressure, and bacteria in bile. When intraductal pressure rises, bacteria and endotoxin reflux across the hepatocytes into the hepatic veins and lymphatics (cholangiovenous and cholangiolymphatic reflux), producing bacteraemia and sepsis. This is why the definitive treatment is drainage, and why antibiotics alone fail in severe cases.

The commonest cause is choledocholithiasis. Other causes are benign strictures (postoperative, chronic pancreatitis, primary sclerosing cholangitis), malignant obstruction (cholangiocarcinoma, pancreatic and periampullary cancer, gallbladder carcinoma), blocked biliary stents, instrumentation (after ERCP or percutaneous cholangiography), choledochal cysts, Mirizzi syndrome, and parasites such as Ascaris lumbricoides, which is endemic in Nigeria. Organisms are mainly enteric: E. coli, Klebsiella, Enterobacter, Enterococcus and anaerobes such as Bacteroides and Clostridium.

The classical presentation is Charcot's triad of fever with rigors, right upper quadrant pain and jaundice. The triad is specific but present in only a minority of patients, so its absence does not exclude cholangitis, particularly in the elderly. Reynolds' pentad adds shock and confusion and indicates severe, suppurative cholangitis with a high mortality unless the duct is drained urgently.`,
      subsections: [
        {
          title: `TG18 diagnostic criteria for cholangitis`,
          content: `| Category | Criteria |
|---|---|
| A. Systemic inflammation | A1: fever over 38 °C and/or shaking chills; A2: laboratory evidence of inflammation (white cell count under 4,000 or over 10,000/mm3, or raised C-reactive protein) |
| B. Cholestasis | B1: jaundice (total bilirubin 2 mg/dL or more); B2: abnormal liver tests (alkaline phosphatase, gamma-glutamyl transferase, AST or ALT more than 1.5 times the upper limit of normal) |
| C. Imaging | C1: biliary dilatation; C2: evidence of the cause on imaging (stricture, stone, stent) |

- **Suspected diagnosis**: one item in A plus one item in either B or C.
- **Definite diagnosis**: one item in each of A, B and C.`,
        },
        {
          title: `TG18 severity grading for cholangitis`,
          content: `| Grade | Definition |
|---|---|
| Grade III (severe) | Dysfunction of at least one organ system, using the same definitions as for cholecystitis: cardiovascular, neurological, respiratory, renal, hepatic or haematological |
| Grade II (moderate) | Any two of: abnormal white cell count (over 12,000 or under 4,000/mm3); high fever (39 °C or more); age 75 years or more; total bilirubin 5 mg/dL or more; hypoalbuminaemia (below 0.7 times the lower limit of normal) |
| Grade I (mild) | Does not meet Grade II or Grade III criteria at diagnosis |

The grade guides the urgency of drainage. Because cholangitis can deteriorate quickly, patients are reassessed repeatedly during the first 24–48 hours.`,
        },
        {
          title: `Management of acute cholangitis`,
          content: `1. Resuscitate according to sepsis principles: oxygen, intravenous access, crystalloid fluid, urine output monitoring, lactate, and early critical care referral for organ dysfunction.
2. Take blood cultures and start intravenous antibiotics within the first hour in septic patients. A common community-acquired regimen is ceftriaxone with metronidazole; severe or healthcare-associated cholangitis, recent instrumentation or a stent calls for piperacillin-tazobactam or a carbapenem, guided by local resistance patterns. Send bile for culture at drainage.
3. Correct coagulopathy: give vitamin K 10 mg intravenously in obstructive jaundice and fresh frozen plasma if an urgent procedure is needed and the INR is high.
4. Drain the bile duct, with urgency set by the grade: Grade I usually responds to antibiotics, with drainage if there is no response within 24 hours or for treatment of the cause; Grade II requires early drainage; Grade III requires urgent drainage as soon as the patient is resuscitated, with organ support.
5. ERCP is the drainage method of choice. In an unstable patient, the aim is decompression, not complete clearance: a plastic stent or nasobiliary drain may be placed without sphincterotomy, and stones are removed at a later, elective procedure.
6. If ERCP fails or is unavailable, percutaneous transhepatic biliary drainage is the next option. Open surgical drainage (choledochotomy and T-tube) carries high mortality in the septic patient and is reserved for when neither is possible; it should be a quick decompression, not a long definitive operation.
7. Treat the underlying cause later: cholecystectomy for gallstone disease, ideally during the same admission or soon after, and appropriate management of strictures or tumours.

TG18 suggests 4–7 days of antibiotics after the source of infection has been controlled; longer courses are needed for bacteraemia with Enterococcus or Streptococcus, and for residual stones or obstruction.`,
        },
        {
          title: `Recurrent pyogenic and parasitic cholangitis`,
          content: `- **Recurrent pyogenic cholangitis** (oriental cholangiohepatitis) is characterised by brown pigment stones throughout the intrahepatic and extrahepatic ducts, strictures and recurrent sepsis. It is most common in East and South-East Asia, associated with Clonorchis and Opisthorchis infection and poor nutrition. Management may require hepatectomy of affected segments or a hepaticojejunostomy with access loop.
- **Biliary ascariasis** is relevant in Nigeria. Adult Ascaris worms migrate into the ampulla and ducts, causing biliary colic, cholangitis, acute pancreatitis and occasionally liver abscess, more often in children and women and in endemic rural communities. Ultrasound may show the worm as a linear echogenic structure, sometimes moving, in the duct or gallbladder. Most patients respond to conservative treatment with analgesia, fluids and an anthelmintic such as albendazole 400 mg orally as a single dose (in adults and children over 2 years); worms that do not leave the duct, or patients with cholangitis or pancreatitis, need endoscopic extraction, and surgery is required for complications.
- **HIV cholangiopathy**, caused by opportunistic infections such as Cryptosporidium and cytomegalovirus, can cause papillary stenosis and sclerosing cholangitis in advanced immunosuppression and is now less common with antiretroviral therapy.`,
        },
      ],
    },
    {
      title: `Special Groups`,
      content: `Biliary disease presents differently, and the balance of risk and benefit of intervention changes, in several groups that every Nigerian surgeon will meet regularly.`,
      subsections: [
        {
          title: `Pregnancy`,
          content: `Pregnancy promotes stones and sludge through oestrogen-driven cholesterol secretion and progesterone-induced gallbladder hypomotility. Acute cholecystitis is the second commonest non-obstetric surgical emergency in pregnancy after acute appendicitis. Ultrasound is the investigation of choice; MRCP without gadolinium is safe when duct imaging is needed. The differential includes acute fatty liver of pregnancy, HELLP syndrome and pre-eclampsia, appendicitis displaced upwards by the uterus, pyelonephritis and placental abruption.

Conservative management of symptomatic gallstones in pregnancy has a high rate of recurrent symptoms, readmission and complications, including gallstone pancreatitis, which carries a risk to the fetus. Current guidance, including that of the Society of American Gastrointestinal and Endoscopic Surgeons, supports laparoscopic cholecystectomy in any trimester when indicated, with the second trimester the most convenient time for elective surgery. Practical points include left lateral tilt to avoid aortocaval compression, open entry or entry adjusted to the fundal height, the lowest insufflation pressure that gives an adequate view (the SAGES guideline regards 10–15 mmHg as safe), fetal heart monitoring before and after surgery, thromboprophylaxis and obstetric involvement. ERCP is safe when needed for duct stones or cholangitis, with minimal fluoroscopy and shielding.`,
        },
        {
          title: `Children and adolescents`,
          content: `Gallstones in children used to be considered rare and mostly haemolytic. Haemolytic disease, especially sickle cell anaemia, remains the leading cause in our setting, but cholesterol stones associated with obesity are increasing in adolescents everywhere. Other causes include parenteral nutrition, prematurity, ileal resection, cystic fibrosis, and ceftriaxone pseudolithiasis. Symptoms are often less typical, and stones may be found during assessment of abdominal pain or jaundice. Choledochal cyst and biliary atresia are part of the differential diagnosis of obstructive jaundice in childhood and are covered elsewhere. Laparoscopic cholecystectomy is safe in children in experienced hands. Sludge and pseudolithiasis caused by ceftriaxone usually resolve without treatment within weeks of stopping the drug.`,
        },
        {
          title: `Sickle cell disease`,
          content: `Black pigment gallstones are very common in sickle cell anaemia, and their prevalence rises with age. Right upper quadrant pain in a patient with sickle cell disease has a wide differential: biliary colic, acute cholecystitis, duct stones, hepatic sequestration, intrahepatic cholestasis, viral hepatitis and vaso-occlusive crisis. Jaundice is always present to some degree because of haemolysis (unconjugated hyperbilirubinaemia), so a rising conjugated bilirubin, raised alkaline phosphatase and a dilated duct are the clues to obstruction.

Elective cholecystectomy is widely recommended for symptomatic stones and is offered by many centres for asymptomatic stones, because emergency surgery during a crisis carries much higher risk. Perioperative care requires a haematologist's input: preoperative transfusion to a haemoglobin of about 10 g/dL in HbSS patients undergoing medium-risk surgery reduced complications, particularly acute chest syndrome, in the TAPS randomised trial. Attention to hydration, warmth, oxygenation, analgesia, incentive spirometry and early mobilisation helps to prevent crises after surgery.`,
        },
        {
          title: `The elderly and frail`,
          content: `Elderly patients present later and with fewer signs. Fever and leukocytosis may be absent, Murphy's sign is less reliable, and confusion may be the main feature of cholangitis. Gangrenous and emphysematous cholecystitis, perforation, gallstone ileus and severe cholangitis are commoner. Age alone is not a contraindication to cholecystectomy; fit elderly patients benefit from early surgery, and recurrence after conservative management is common. Frailty, cardiorespiratory disease and the patient's wishes must be weighed. For those truly unfit for surgery, percutaneous cholecystostomy, endoscopic drainage of the gallbladder, or ERCP with sphincterotomy alone for duct stones are appropriate alternatives.`,
        },
      ],
    },
    {
      title: `Practice in Resource-Limited Settings`,
      content: `Most of the evidence above comes from health systems with immediate access to CT, MRCP, ERCP and laparoscopy. Many Nigerian hospitals have intermittent access to some of these and none of others, and patients often present late, after self-medication or treatment in a patent medicine store, with established empyema, perforation, cholangitis or a long history of jaundice. Good practice adapts the principles rather than abandoning them.`,
      subsections: [
        {
          title: `Adapting the principles`,
          content: `- **Diagnosis**: a careful history, examination, full blood count, liver function tests and a good ultrasound answer most clinical questions. Surgeons should learn bedside ultrasound of the gallbladder and ducts.
- **Duct stones without MRCP or ERCP**: high-risk patients can be managed by open cholecystectomy with bile duct exploration and T-tube drainage, which remains a safe and effective operation in trained hands. Intraoperative cholangiography with a portable C-arm is a valuable investment.
- **Cholangitis without ERCP**: aggressive resuscitation and antibiotics, followed by percutaneous drainage if an interventional radiologist is available, or a short decompressive operation with choledochotomy and T-tube. Referral to a centre with ERCP should be considered early, before the patient becomes too unstable to travel.
- **Timing**: early cholecystectomy for acute cholecystitis is best practice, but it requires theatre time. Where emergency lists are overwhelmed, conservative treatment followed by interval surgery remains acceptable, provided patients are counselled about recurrence and given a definite date.
- **Laparoscopy**: as laparoscopic services expand, structured training, mentorship, the critical view of safety and early use of bailout options are essential to avoid an epidemic of bile duct injuries during the learning curve.
- **Antibiotic stewardship**: use local antibiograms, culture bile and blood, and avoid prolonged courses after source control.
- **Jaundiced patients**: give vitamin K, maintain hydration and urine output to protect the kidneys, and check clotting before surgery.
- **Referral**: bile duct injuries and complex Mirizzi syndrome should be referred to a hepatobiliary unit for reconstruction; the referring surgeon's job is to control sepsis, drain bile and transfer safely.`,
        },
        {
          title: `Gallbladder cancer must not be missed`,
          content: `Gallstones are the main risk factor for gallbladder carcinoma. The cancer may be suspected preoperatively (mass, wall thickening, liver invasion, jaundice, weight loss), found at operation, or discovered incidentally on histology. Every cholecystectomy specimen should be opened and inspected, and histology sent. A suspicious gallbladder at operation should not be breached or spilled; the surgeon should consider stopping and staging rather than proceeding with a laparoscopic cholecystectomy. Incidental T1b or more advanced tumours usually require re-resection of the liver bed and lymphadenectomy in a specialist unit. Late presentation is the norm in our region, and prognosis for advanced disease is poor.`,
        },
      ],
    },
    {
      title: `Prognosis and Outcomes`,
      content: `For most patients, cholecystectomy cures gallstone disease. Biliary pain resolves in the large majority of patients whose symptoms were typical before surgery, whereas non-specific dyspepsia often persists; careful preoperative selection is the best way to avoid disappointment. The so-called post-cholecystectomy syndrome is a heterogeneous group of symptoms after cholecystectomy and should be investigated for specific causes: retained or recurrent duct stones, bile leak, bile duct stricture, a long cystic duct remnant or gallbladder remnant containing stones, sphincter of Oddi dysfunction, bile acid diarrhoea, and unrelated conditions such as peptic ulcer disease, reflux, irritable bowel syndrome and pancreatitis.

Mortality after elective laparoscopic cholecystectomy is very low. Mortality from acute cholecystitis rises with age, comorbidity, gangrene and perforation, and is highest in acalculous cholecystitis in critically ill patients. Severe acute cholangitis was almost uniformly fatal before effective drainage; with prompt antibiotics and endoscopic drainage most patients now survive, but mortality remains significant in Grade III disease and when drainage is delayed. Outcomes after bile duct injury depend on the level of injury, associated arterial injury, early control of sepsis and reconstruction by an experienced hepatobiliary surgeon; good long-term results are achieved in most patients treated in specialist centres, although late strictures may appear years later and long follow-up is needed.

The lesson running through this lecture is that biliary disease rewards a systematic approach: confirm the diagnosis, grade the severity, assess fitness, drain sepsis, remove the source, respect the anatomy and know when to stop and ask for help.`,
    },
  ],

  keyPoints: [
    `Asymptomatic gallstones usually need no treatment; symptoms develop at roughly 1–2% per year. Selected groups, such as sickle cell disease, polyps of 10 mm or more and very large stones, may merit prophylactic cholecystectomy.`,
    `Biliary colic is constant visceral pain lasting from about 30 minutes to a few hours without fever or peritonism; pain beyond about 6 hours with fever and Murphy's sign means acute cholecystitis.`,
    `Ultrasound is the first-line test for gallbladder disease but misses many distal duct stones; MRCP and endoscopic ultrasound are used for intermediate-risk duct stones, and ERCP is reserved for therapy.`,
    `The TG18 criteria diagnose acute cholecystitis by local signs, systemic signs and imaging, and grade it as mild, moderate or severe; grade and fitness together decide the plan.`,
    `Early laparoscopic cholecystectomy during the index admission is preferred to delayed surgery for acute cholecystitis in fit patients; percutaneous cholecystostomy is for those genuinely unfit for surgery.`,
    `The critical view of safety (cleared triangle, lower third of the gallbladder off the cystic plate, two and only two structures) must be achieved before any structure is divided.`,
    `When the critical view cannot be obtained, use a bailout such as subtotal cholecystectomy rather than continuing dangerous dissection.`,
    `Bile duct injuries are classified by Strasberg; a major injury recognised at operation should be repaired by an experienced hepatobiliary surgeon, usually by Roux-en-Y hepaticojejunostomy.`,
    `The ASGE 2019 criteria stratify duct stone risk: high risk goes to ERCP or duct exploration, intermediate risk to MRCP or EUS, low risk to cholecystectomy alone.`,
    `Acute cholangitis requires obstruction plus infection; Charcot's triad is specific but insensitive, and Reynolds' pentad signals severe disease needing urgent drainage.`,
    `In severe cholangitis the priority is resuscitation, antibiotics and urgent decompression, preferably by ERCP with a stent; complete stone clearance can wait.`,
    `In mild gallstone pancreatitis, cholecystectomy should be performed during the same admission to prevent recurrence.`,
    `Laparoscopic cholecystectomy is safe in any trimester of pregnancy when indicated, and conservative management carries a high recurrence rate.`,
    `Open cholecystectomy and bile duct exploration with T-tube drainage remain essential skills where ERCP and MRCP are not reliably available.`,
  ],

  examTips: [
    `In a viva on acute cholecystitis, structure your answer: diagnosis by TG18 criteria, severity grade, fitness, antibiotics, then timing of definitive treatment, and quote the evidence for early cholecystectomy.`,
    `Be able to draw the hepatocystic triangle, list its boundaries and contents, and state the three components of the critical view of safety; this is a favourite Part I and Part II question.`,
    `Know Charcot's triad and Reynolds' pentad, but tell the examiner that the triad is insensitive and that the TG18 criteria are now used for diagnosis.`,
    `For the jaundiced patient, start with "are the ducts dilated?" and explain Courvoisier's law and its exceptions; examiners like a reasoned approach to obstructive jaundice.`,
    `Learn one classification for each major complication: Strasberg for bile duct injury, Csendes for Mirizzi syndrome, Niemeier for gallbladder perforation, and Rigler's triad for gallstone ileus.`,
    `When asked how you would manage duct stones in a hospital without ERCP, describe open bile duct exploration step by step, including the T-tube cholangiogram and timing of tube removal.`,
    `In the clinical examination, demonstrate Murphy's sign correctly with the hand still under the costal margin during inspiration, and compare with the left side.`,
  ],

  clinicalPearls: [
    `A patient who is not recovering normally within a day or two of laparoscopic cholecystectomy has a bile leak or a bowel injury until proved otherwise; image early.`,
    `In sickle cell disease jaundice is always present; it is the conjugated fraction, the alkaline phosphatase and the duct diameter that tell you about obstruction.`,
    `A sharp early rise in transaminases with right upper quadrant pain may be a passing duct stone rather than hepatitis; repeat the tests in 24–48 hours.`,
    `Loss of a previously positive Murphy's sign in a toxic patient may mean gangrene, not improvement.`,
    `In septic cholangitis, the endoscopist's job is decompression: a quick stent saves lives, while a long attempt at clearing every stone can kill.`,
    `Fundus-first dissection can lead into the hilum; if the plane is lost near the neck, stop and perform a subtotal cholecystectomy.`,
    `Always open the gallbladder specimen in theatre and send it for histology; an unexpected carcinoma changes management.`,
    `In an elderly woman with small bowel obstruction and no hernia or previous surgery, look for air in the biliary tree: gallstone ileus.`,
  ],

  commonMistakes: [
    `Attributing chronic dyspepsia to incidental gallstones and promising that cholecystectomy will cure it.`,
    `Clipping a structure because it "looks like" the cystic duct before the critical view of safety has been achieved.`,
    `Treating severe cholangitis with antibiotics alone and delaying biliary drainage until the patient is in multiorgan failure.`,
    `Discharging a patient after biliary colic or mild gallstone pancreatitis without a definite plan for cholecystectomy, leading to readmission with complications.`,
    `Relying on a normal-calibre duct on ultrasound to exclude duct stones in a patient with cholestatic liver tests.`,
    `Ordering ERCP as a diagnostic test in low or intermediate-risk patients, exposing them to post-ERCP pancreatitis unnecessarily.`,
    `Attempting a hurried end-to-end repair of a transected bile duct at the index operation instead of draining and calling for expert help.`,
    `Routinely postponing surgery for symptomatic gallstones in pregnancy until after delivery, despite a high recurrence rate.`,
  ],

  references: [
    `Williams NS, O'Connell PR, McCaskie AW (eds). Bailey and Love's Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023.`,
    `Townsend CM, Beauchamp RD, Evers BM, Mattox KL (eds). Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022.`,
    `Jarnagin WR (ed). Blumgart's Surgery of the Liver, Biliary Tract and Pancreas. 6th ed. Philadelphia: Elsevier; 2017.`,
    `Yokoe M, Hata J, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholecystitis (with videos). J Hepatobiliary Pancreat Sci. 2018;25(1):41–54.`,
    `Kiriyama S, Kozaka K, Takada T, et al. Tokyo Guidelines 2018: diagnostic criteria and severity grading of acute cholangitis (with videos). J Hepatobiliary Pancreat Sci. 2018;25(1):17–30.`,
    `Gomi H, Solomkin JS, Schlossberg D, et al. Tokyo Guidelines 2018: antimicrobial therapy for acute cholangitis and cholecystitis. J Hepatobiliary Pancreat Sci. 2018;25(1):3–16.`,
    `European Association for the Study of the Liver. EASL Clinical Practice Guidelines on the prevention, diagnosis and treatment of gallstones. J Hepatol. 2016;65(1):146–181.`,
    `Buxbaum JL, Abbas Fehmi SM, Sultan S, et al. ASGE guideline on the role of endoscopy in the evaluation and management of choledocholithiasis. Gastrointest Endosc. 2019;89(6):1075–1105.`,
    `Williams E, Beckingham I, El Sayed G, et al. Updated guideline on the management of common bile duct stones (CBDS). Gut. 2017;66(5):765–782.`,
    `Strasberg SM, Hertl M, Soper NJ. An analysis of the problem of biliary injury during laparoscopic cholecystectomy. J Am Coll Surg. 1995;180(1):101–125.`,
    `Strasberg SM, Pucci MJ, Brunt LM, Deziel DJ. Subtotal cholecystectomy: "fenestrating" vs "reconstituting" subtypes and the prevention of bile duct injury: definition of the optimal procedure in difficult operative conditions. J Am Coll Surg. 2016;222(1):89–96.`,
    `Gutt CN, Encke J, Köninger J, et al. Acute cholecystitis: early versus delayed cholecystectomy, a multicenter randomized trial (ACDC study, NCT00447304). Ann Surg. 2013;258(3):385–393.`,
    `Loozen CS, van Santvoort HC, van Duijvendijk P, et al. Laparoscopic cholecystectomy versus percutaneous catheter drainage for acute cholecystitis in high risk patients (CHOCOLATE): multicentre randomised clinical trial. BMJ. 2018;363:k3965.`,
    `da Costa DW, Bouwense SA, Schepers NJ, et al. Same-admission versus interval cholecystectomy for mild gallstone pancreatitis (PONCHO): a multicentre randomised controlled trial. Lancet. 2015;386(10000):1261–1268.`,
    `Gracie WA, Ransohoff DF. The natural history of silent gallstones: the innocent gallstone is not a myth. N Engl J Med. 1982;307(13):798–800.`,
    `Csendes A, Díaz JC, Burdiles P, Maluenda F, Nava O. Mirizzi syndrome and cholecystobiliary fistula: a unifying classification. Br J Surg. 1989;76(11):1139–1143.`,
    `Beltran MA, Csendes A, Cruces KS. The relationship of Mirizzi syndrome and cholecystoenteric fistula: validation of a modified classification. World J Surg. 2008;32(10):2237–2243.`,
    `Howard J, Malfroy M, Llewelyn C, et al. The Transfusion Alternatives Preoperatively in Sickle Cell Disease (TAPS) study: a randomised, controlled, multicentre clinical trial. Lancet. 2013;381(9870):930–938.`,
    `Brunt LM, Deziel DJ, Telem DA, et al. Safe cholecystectomy multi-society practice guideline and state of the art consensus conference on prevention of bile duct injury during cholecystectomy. Ann Surg. 2020;272(1):3–23.`,
    `Schepers NJ, Hallensleben NDL, Besselink MG, et al. Urgent endoscopic retrograde cholangiopancreatography with sphincterotomy versus conservative treatment in predicted severe acute gallstone pancreatitis (APEC): a multicentre randomised controlled trial. Lancet. 2020;396(10245):167–176.`,
    `Foley KG, Lahaye MJ, Thoeni RF, et al. Management and follow-up of gallbladder polyps: updated joint guidelines between the ESGAR, EAES, EFISDS and ESGE. Eur Radiol. 2022;32(5):3358–3368.`,
    `Dumonceau JM, Kapral C, Aabakken L, et al. ERCP-related adverse events: European Society of Gastrointestinal Endoscopy (ESGE) Guideline. Endoscopy. 2020;52(2):127–149.`,
    `Pearl JP, Price RR, Tonkin AE, Richardson WS, Stefanidis D. SAGES guidelines for the use of laparoscopy during pregnancy. Surg Endosc. 2017;31(10):3767–3782.`,
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 42-year-old woman has had three episodes of epigastric and right upper quadrant pain over four months, each starting about an hour after an evening meal and lasting 2–3 hours. She is now pain-free. Examination, full blood count and liver function tests are normal, and ultrasound shows multiple gallstones with a normal gallbladder wall and a common bile duct of 4 mm. What is the most appropriate management?`,
      options: [
        `Reassurance and discharge, as gallstones rarely cause complications`,
        `Oral ursodeoxycholic acid for six months`,
        `Elective laparoscopic cholecystectomy without further duct imaging`,
        `MRCP followed by cholecystectomy if the duct is clear`,
        `ERCP with sphincterotomy, then cholecystectomy`,
      ],
      correctAnswer: 2,
      explanation: `These are typical episodes of biliary colic with gallstones, so the stones are symptomatic and cholecystectomy is indicated. She has no ASGE risk factors for duct stones (normal liver tests, normal duct, under 55), so she is low risk and needs no further duct imaging. Reassurance is appropriate only for asymptomatic stones. Ursodeoxycholic acid dissolves only small cholesterol stones in a functioning gallbladder and recurrence is common. MRCP is for intermediate risk, and ERCP for high risk or therapy, not for this patient.`,
    },
    {
      id: 'q2',
      question: `A 55-year-old diabetic man presents with 36 hours of constant right upper quadrant pain and fever of 38.6 °C. He has a positive Murphy's sign, a white cell count of 14,000/mm3 and normal organ function. Ultrasound shows gallstones, a 6 mm wall and pericholecystic fluid. He is otherwise fit (ASA II). According to TG18, what is the best management?`,
      options: [
        `Antibiotics and early laparoscopic cholecystectomy during this admission`,
        `Antibiotics, discharge, and elective cholecystectomy in 8–12 weeks`,
        `Percutaneous cholecystostomy and interval cholecystectomy`,
        `ERCP with sphincterotomy`,
        `Antibiotics alone, with cholecystectomy only if symptoms recur`,
      ],
      correctAnswer: 0,
      explanation: `He meets the TG18 definite criteria (local signs, systemic signs and imaging). The white cell count is under 18,000, duration is under 72 hours, there is no mass and no marked local complication, so this is Grade I (mild) cholecystitis in a fit patient: early laparoscopic cholecystectomy is recommended. Delayed surgery leads to readmissions and offers no safety advantage. Cholecystostomy is for patients unfit for surgery. ERCP treats duct stones, which are not suggested here. Antibiotics alone leave a high recurrence risk.`,
    },
    {
      id: 'q3',
      question: `During laparoscopic cholecystectomy for acute cholecystitis, the infundibulum is densely fused to the hepatoduodenal ligament. After 40 minutes of careful dissection the surgeon still cannot see two separate structures entering the gallbladder, and there is oozing in the triangle. What is the most appropriate next step?`,
      options: [
        `Clip and divide the largest tubular structure leading to the infundibulum`,
        `Continue dissection with diathermy on the medial side of the neck`,
        `Abandon the procedure and treat with antibiotics alone, with no further plan`,
        `Clip the cystic artery blindly to stop the oozing, then proceed`,
        `Perform a subtotal cholecystectomy, removing the stones and leaving the neck`,
      ],
      correctAnswer: 4,
      explanation: `When the critical view of safety cannot be achieved, the surgeon should use a bailout rather than continue dangerous dissection; subtotal cholecystectomy removes the stones and sepsis while avoiding the hepatocystic triangle. Dividing the largest structure is the classic mechanism of common bile duct transection. Medial diathermy near the duct risks thermal and ischaemic injury. Blind clipping to control bleeding can occlude the right hepatic artery or the duct. Abandoning without a plan leaves the problem untreated; abandonment is acceptable only with referral.`,
    },
    {
      id: 'q4',
      question: `A 68-year-old woman is admitted with fever and rigors, jaundice and right upper quadrant pain. Six hours later she is confused, her blood pressure is 80/50 mmHg despite 2 L of crystalloid, and she needs noradrenaline. Ultrasound shows gallstones and a 12 mm common bile duct. Blood cultures have been taken and antibiotics started. What is the most important next step?`,
      options: [
        `Emergency open cholecystectomy and bile duct exploration`,
        `Urgent ERCP with biliary stent or nasobiliary drainage once resuscitated`,
        `MRCP to confirm a duct stone before any intervention`,
        `Continue antibiotics for 72 hours and perform ERCP if she does not improve`,
        `Elective ERCP with full stone clearance in 48 hours`,
      ],
      correctAnswer: 1,
      explanation: `This is Reynolds' pentad: Grade III (severe) acute cholangitis with cardiovascular and neurological dysfunction. Antibiotics alone cannot control infection in an obstructed duct; urgent decompression, ideally by ERCP with a stent or nasobiliary drain, is required. Open surgical drainage in a shocked patient carries high mortality and is reserved for when endoscopic and percutaneous drainage are impossible. MRCP delays treatment and is not needed when the diagnosis is clear. Waiting 48–72 hours risks death; stone clearance can be done later.`,
    },
    {
      id: 'q5',
      question: `A 47-year-old woman with symptomatic gallstones is seen in clinic. Her bilirubin is 1.1 mg/dL and alkaline phosphatase is mildly raised. Ultrasound shows gallstones and a common bile duct of 8 mm with no visible duct stone. Using the ASGE 2019 criteria, what is the most appropriate next step?`,
      options: [
        `Laparoscopic cholecystectomy with no further investigation`,
        `ERCP with sphincterotomy before cholecystectomy`,
        `Percutaneous transhepatic cholangiography`,
        `MRCP or endoscopic ultrasound before surgery`,
        `Repeat ultrasound in six months`,
      ],
      correctAnswer: 3,
      explanation: `Abnormal liver tests and a dilated duct without a visible stone or bilirubin over 4 mg/dL place her at intermediate risk. The ASGE recommends MRCP or EUS before surgery, or intraoperative cholangiography or laparoscopic ultrasound. Cholecystectomy without duct assessment is for low-risk patients. ERCP is reserved for high-risk patients because of its complications. Percutaneous cholangiography is invasive and used when endoscopic drainage fails. Waiting six months ignores symptomatic disease and a possible duct stone.`,
    },
    {
      id: 'q6',
      question: `Which of the following is a component of Strasberg's critical view of safety during laparoscopic cholecystectomy?`,
      options: [
        `The lower third of the gallbladder is separated from the liver bed to expose the cystic plate`,
        `The common bile duct is dissected and exposed along its supraduodenal length`,
        `The cystic duct is seen to flare into the infundibulum on the anterior view`,
        `An intraoperative cholangiogram is obtained before any clip is applied`,
        `The cystic artery is traced to its origin from the right hepatic artery`,
      ],
      correctAnswer: 0,
      explanation: `The three components are a hepatocystic triangle cleared of fat and fibrous tissue, the lower third of the gallbladder separated from the cystic plate, and two and only two structures entering the gallbladder. Exposure of the common duct is not required and its dissection risks injury. The flaring sign is the infundibular technique, which is unreliable in inflammation. Cholangiography is a useful adjunct but is not part of the critical view. Tracing the artery to its origin requires dissection outside the triangle.`,
    },
    {
      id: 'q7',
      question: `A 72-year-old woman presents with three days of colicky abdominal pain, distension and vomiting. She has no hernia and has never had abdominal surgery. CT shows dilated small bowel loops, air in the intrahepatic ducts and a 3 cm laminated opacity in the distal ileum. What is the most appropriate definitive treatment?`,
      options: [
        `ERCP and extraction of the stone through the papilla`,
        `Nasogastric decompression and observation for spontaneous passage`,
        `Laparotomy or laparoscopy with enterolithotomy, leaving the fistula alone`,
        `One-stage enterolithotomy, cholecystectomy and closure of the duodenal fistula`,
        `Right hemicolectomy`,
      ],
      correctAnswer: 2,
      explanation: `Pneumobilia, small bowel obstruction and an ectopic gallstone form Rigler's triad of gallstone ileus. A 3 cm stone will not pass reliably, and the treatment is enterolithotomy proximal to the impaction, checking the bowel for further stones. In elderly patients the cholecystoduodenal fistula is usually left, because one-stage repair increases operating time and mortality and the fistula often closes. ERCP cannot reach a stone in the ileum. Conservative management risks perforation. Resection is needed only for non-viable bowel.`,
    },
    {
      id: 'q8',
      question: `On the second day after a laparoscopic cholecystectomy, a 39-year-old man has increasing abdominal pain, distension, a pulse of 110/min and a temperature of 38 °C. Bilirubin is 2.4 mg/dL. Ultrasound shows a subhepatic fluid collection. What is the most appropriate next step?`,
      options: [
        `Reassure him that post-laparoscopy pain is normal and discharge with analgesia`,
        `Immediate relaparotomy and end-to-end repair of the bile duct`,
        `Oral antibiotics and review in clinic in one week`,
        `HIDA scan in six weeks`,
        `Percutaneous drainage of the collection, antibiotics, and MRCP or ERCP to define the leak`,
      ],
      correctAnswer: 4,
      explanation: `A patient who is unwell on the first or second day after laparoscopic cholecystectomy has a bile leak or bowel injury until proved otherwise. The priorities are sepsis control by drainage and antibiotics, then definition of the anatomy by MRCP or ERCP; a cystic stump or Luschka leak (Strasberg A) responds to ERCP with sphincterotomy and stenting. Reassurance or oral antibiotics miss a dangerous complication. Hurried end-to-end repair without knowing the injury has poor results. Delaying imaging six weeks allows sepsis to progress.`,
    },
    {
      id: 'q9',
      question: `A 19-year-old man with sickle cell anaemia (HbSS) has had two episodes of right upper quadrant pain after meals. His usual bilirubin is 3 mg/dL, mostly unconjugated, with normal alkaline phosphatase. Ultrasound shows multiple small gallstones and a normal duct. He is between crises. What is the most appropriate plan?`,
      options: [
        `Emergency cholecystectomy at the next attack`,
        `Elective laparoscopic cholecystectomy with haematology input and preoperative transfusion to about 10 g/dL`,
        `ERCP with sphincterotomy`,
        `Conservative management, since jaundice shows the pain is a crisis`,
        `Exchange transfusion to an HbS below 5% followed by surgery`,
      ],
      correctAnswer: 1,
      explanation: `Symptomatic pigment stones in sickle cell disease should be treated by elective cholecystectomy, avoiding emergency surgery during a crisis. The TAPS trial showed that preoperative transfusion to about 10 g/dL reduced complications, especially acute chest syndrome, in HbSS patients undergoing medium-risk surgery. Unconjugated jaundice is expected from haemolysis and does not exclude biliary pain. ERCP is not indicated with a normal duct and normal alkaline phosphatase. Aggressive exchange transfusion was no better than simple transfusion in earlier trials, and an HbS below 5% is not a realistic target.`,
    },
    {
      id: 'q10',
      question: `A 60-year-old woman presents with jaundice and pain. Ultrasound shows a stone impacted in Hartmann's pouch, a dilated common hepatic duct and intrahepatic ducts, and a normal-calibre distal common bile duct. ERCP shows a fistula between the gallbladder and the common hepatic duct involving about half the duct circumference. How is this classified?`,
      options: [
        `Csendes type I Mirizzi syndrome`,
        `Csendes type II Mirizzi syndrome`,
        `Strasberg type D bile duct injury`,
        `Csendes type III Mirizzi syndrome`,
        `Csendes type V Mirizzi syndrome`,
      ],
      correctAnswer: 3,
      explanation: `Mirizzi syndrome is obstruction of the common hepatic duct by a stone in the gallbladder neck. Csendes type I is external compression without fistula, type II a fistula under one third of the circumference, type III up to two thirds, type IV complete destruction of the wall and type V any type with a cholecystoenteric fistula. Half the circumference is therefore type III. Strasberg D describes an iatrogenic lateral duct injury after cholecystectomy, not a fistula caused by stone erosion.`,
    },
    {
      id: 'q11',
      question: `A 24-year-old woman at 18 weeks' gestation has her third admission with ultrasound-confirmed acute cholecystitis that settles on antibiotics. Liver tests are normal and the duct is not dilated. What is the most appropriate management?`,
      options: [
        `Continue conservative treatment and plan cholecystectomy six weeks after delivery`,
        `Laparoscopic cholecystectomy during the second trimester with obstetric involvement`,
        `ERCP with sphincterotomy to prevent further attacks`,
        `Percutaneous cholecystostomy until delivery`,
        `Oral ursodeoxycholic acid until delivery`,
      ],
      correctAnswer: 1,
      explanation: `Recurrent cholecystitis in pregnancy carries a high risk of further attacks, gallstone pancreatitis and fetal loss. Laparoscopic cholecystectomy is safe in any trimester when indicated, and the second trimester is the most convenient time. Delaying until after delivery exposes her to more attacks. ERCP treats duct stones, which are not present. Cholecystostomy is for patients unfit for surgery, not a fit young woman. Ursodeoxycholic acid does not treat cholecystitis or prevent attacks with established stones.`,
    },
    {
      id: 'q12',
      question: `A 34-year-old woman is admitted with mild acute gallstone pancreatitis. She improves on fluids and analgesia; by the third day she is eating and pain-free, liver tests are normalising and there are no peripancreatic collections. When should cholecystectomy be performed?`,
      options: [
        `After six weeks, to allow pancreatic inflammation to settle`,
        `Only if she has a second attack of pancreatitis`,
        `After an ERCP with sphincterotomy in all cases`,
        `After three months, once amylase has been normal for a month`,
        `During the same admission`,
      ],
      correctAnswer: 4,
      explanation: `The PONCHO trial showed that same-admission cholecystectomy for mild gallstone pancreatitis reduced readmission for recurrent gallstone-related complications compared with interval surgery, without increasing operative difficulty. Delays of six weeks or three months expose her to recurrent pancreatitis, which may be more severe. Waiting for a second attack is unsafe. Routine ERCP is not indicated when there is no cholangitis or persistent obstruction; sphincterotomy is used for patients unfit for cholecystectomy.`,
    },
    {
      id: 'q13',
      question: `A 63-year-old man has been in intensive care for 10 days after a laparotomy for perforated typhoid ileitis. He is ventilated, on parenteral nutrition and develops a new fever and rising white cell count. Ultrasound shows a distended gallbladder with a 6 mm wall, sludge, pericholecystic fluid and no stones. He requires noradrenaline. What is the most appropriate treatment?`,
      options: [
        `Broad-spectrum antibiotics and percutaneous cholecystostomy`,
        `Antibiotics alone and repeat ultrasound in one week`,
        `ERCP with sphincterotomy`,
        `Elective cholecystectomy after recovery`,
        `Stopping parenteral nutrition as the only intervention`,
      ],
      correctAnswer: 0,
      explanation: `This is acute acalculous cholecystitis in a critically ill patient, which carries a high risk of gangrene and perforation. Treatment is broad-spectrum antibiotics and gallbladder drainage; percutaneous cholecystostomy is preferred in an unstable patient and is often definitive, with cholecystectomy reserved for gangrene or perforation. Antibiotics alone and delayed review risk perforation. ERCP does not drain the gallbladder. Elective surgery later ignores active sepsis, and stopping parenteral nutrition alone will not treat the infection.`,
    },
    {
      id: 'q14',
      question: `A 58-year-old man presents with three weeks of progressive painless jaundice, pruritus, dark urine and pale stools. He has lost 7 kg. A smooth, non-tender, pear-shaped mass is palpable in the right upper quadrant. What is the most likely cause of his jaundice?`,
      options: [
        `Choledocholithiasis with a fibrosed gallbladder`,
        `Mirizzi syndrome`,
        `Acute viral hepatitis`,
        `Carcinoma of the head of the pancreas`,
        `Mucocele of the gallbladder from cystic duct obstruction`,
      ],
      correctAnswer: 3,
      explanation: `Courvoisier's law states that in a jaundiced patient a palpable gallbladder is unlikely to be due to stones, because chronic stone disease fibroses the gallbladder. Painless progressive jaundice, weight loss and a palpable gallbladder point to malignant distal duct obstruction, most commonly pancreatic head carcinoma. Duct stones usually cause painful, fluctuating jaundice. Mirizzi syndrome presents with pain and cholecystitis. Hepatitis does not produce a palpable gallbladder. A mucocele alone does not cause jaundice because the common duct is not obstructed.`,
    },
    {
      id: 'q15',
      question: `During laparoscopic cholecystectomy, the surgeon realises that a structure clipped and divided as the "cystic duct" was the common bile duct, which is completely transected about 3 cm below the confluence. The surgeon has no hepatobiliary training and none is available on site. What is the most appropriate action?`,
      options: [
        `Primary end-to-end anastomosis of the duct over a T-tube`,
        `Ligation of both ends of the duct and closure`,
        `Placement of subhepatic drains, closure, and urgent transfer to a hepatobiliary unit`,
        `Choledochoduodenostomy by the operating surgeon`,
        `Conversion to open and dissection of the hilum to find the right hepatic artery`,
      ],
      correctAnswer: 2,
      explanation: `This is a Strasberg E1 injury. Outcomes are best when reconstruction, usually a Roux-en-Y hepaticojejunostomy, is performed by an experienced hepatobiliary surgeon. A surgeon without that experience should not attempt repair but should control bile with drains and transfer the patient. End-to-end repair has a high stricture rate. Ligation of both ends causes obstruction and complicates later repair. Choledochoduodenostomy is not appropriate for a transected duct. Further hilar dissection by an inexperienced surgeon risks worse vasculobiliary injury.`,
    },
    {
      id: 'q16',
      question: `A 31-year-old woman from a rural community presents with recurrent episodes of severe epigastric pain with vomiting. Her amylase is mildly raised. Ultrasound shows a non-shadowing, linear, tubular echogenic structure in a mildly dilated common bile duct, which moved during the scan. There is no fever. What is the most appropriate initial management?`,
      options: [
        `Immediate open choledochotomy`,
        `Laparoscopic cholecystectomy`,
        `Percutaneous transhepatic drainage`,
        `Intravenous metronidazole for amoebiasis`,
        `Analgesia, fluids and albendazole 400 mg orally, with ERCP if the worm persists or complications develop`,
      ],
      correctAnswer: 4,
      explanation: `A mobile, linear echogenic structure in the duct is characteristic of biliary ascariasis, which is endemic in Nigeria. Most patients respond to conservative care and an anthelmintic such as single-dose albendazole, and the worm often leaves the duct. ERCP extraction is reserved for worms that remain in the duct or for cholangitis or pancreatitis. Open surgery and percutaneous drainage are reserved for complications or failure of endoscopy. Cholecystectomy does not treat the problem. Metronidazole treats amoebiasis, not Ascaris.`,
    },
    {
      id: 'q17',
      question: `A 45-year-old man has acute cholecystitis. Ultrasound shows a gallbladder with gas in its wall. He is diabetic and is febrile and tachycardic but haemodynamically stable. Which statement about this condition is correct?`,
      options: [
        `It carries a high risk of gangrene and perforation and needs urgent cholecystectomy or drainage with broad antibiotics`,
        `It is usually caused by a cholecystoenteric fistula and needs no specific treatment`,
        `It is more common in young women than in diabetic men`,
        `It responds well to oral antibiotics and outpatient management`,
        `It is diagnosed by Rigler's triad on plain radiograph`,
      ],
      correctAnswer: 0,
      explanation: `Emphysematous cholecystitis is caused by gas-forming organisms such as Clostridium, E. coli and Klebsiella. It is commoner in men and diabetics, is often acalculous, and progresses quickly to gangrene and perforation, so it needs broad antibiotics with anaerobic cover and urgent cholecystectomy or drainage. Gas in the lumen from a fistula is a different picture and is not in the wall. Outpatient management is unsafe. Rigler's triad describes gallstone ileus, not emphysematous cholecystitis.`,
    },
    {
      id: 'q18',
      question: `In a hospital without ERCP, a 50-year-old woman undergoes open cholecystectomy and choledochotomy with removal of three duct stones, and the duct is closed over a T-tube. What is the usual subsequent plan for the T-tube?`,
      options: [
        `Remove the T-tube on the second postoperative day if bile drainage is low`,
        `Leave the T-tube in permanently as a drainage route`,
        `T-tube cholangiogram at about 7–10 days, then clamp and remove once a mature tract has formed`,
        `Remove the T-tube only after an MRCP shows a clear duct at three months`,
        `Flush the T-tube daily with antibiotic solution for six weeks`,
      ],
      correctAnswer: 2,
      explanation: `A T-tube cholangiogram at around 7–10 days confirms duct clearance and free flow into the duodenum. The tube is then clamped and removed after a mature tract has formed, usually at about 2–6 weeks, so that bile does not leak into the peritoneum. Early removal before the tract matures causes bile peritonitis. A permanent T-tube is not standard. MRCP is unnecessary when cholangiography can be done through the tube. Routine antibiotic flushing is not practised and risks introducing infection.`,
    },
    {
      id: 'q19',
      question: `A 77-year-old woman with severe chronic obstructive pulmonary disease and recent heart failure (ASA IV) has Grade II acute cholecystitis that is not improving after 48 hours of intravenous antibiotics. What is the most appropriate next step?`,
      options: [
        `Emergency open cholecystectomy`,
        `Percutaneous cholecystostomy, with cholecystectomy considered later if her fitness improves`,
        `ERCP with sphincterotomy`,
        `Continue antibiotics for another two weeks`,
        `Discharge on oral antibiotics`,
      ],
      correctAnswer: 1,
      explanation: `TG18 recommends that patients with Grade II cholecystitis who are unfit for surgery, and who fail to respond to antibiotics, undergo gallbladder drainage, usually percutaneous cholecystostomy. The CHOCOLATE trial favoured surgery for high-risk but operable patients, but an ASA IV patient with severe lung disease and heart failure may genuinely be unfit. Open surgery under general anaesthesia has a high risk of death here. ERCP drains the duct, not the gallbladder. Prolonged antibiotics or discharge leave an infected, obstructed gallbladder untreated.`,
    },
    {
      id: 'q20',
      question: `Ultrasound in a 52-year-old man shows a single sessile gallbladder polyp of 12 mm with no stones, no wall invasion and no lymphadenopathy. He is asymptomatic. What is the most appropriate management?`,
      options: [
        `Reassurance and no follow-up`,
        `Repeat ultrasound in five years`,
        `Oral ursodeoxycholic acid`,
        `Cholecystectomy`,
        `Radical cholecystectomy with liver resection and lymphadenectomy`,
      ],
      correctAnswer: 3,
      explanation: `Guidelines recommend cholecystectomy for gallbladder polyps of 10 mm or more because of the risk that they are adenomas or early carcinomas, even without symptoms. Reassurance or a five-year interval would miss neoplastic progression. Ursodeoxycholic acid has no role in polyps. Radical surgery is reserved for proven or strongly suspected invasive gallbladder carcinoma with appropriate staging; here there is no wall invasion or lymphadenopathy, so a standard cholecystectomy with histology is appropriate.`,
    },
    {
      id: 'q21',
      question: `A 46-year-old woman has a Grade I acute cholangitis due to a duct stone and responds well to antibiotics within 24 hours. ERCP clears the stone the next day. She has gallstones in the gallbladder and is fit. What is the most appropriate further management?`,
      options: [
        `Laparoscopic cholecystectomy during the same admission or soon after`,
        `No further treatment, as the sphincterotomy prevents recurrence`,
        `Cholecystectomy only if she develops another episode of cholangitis`,
        `Lifelong prophylactic antibiotics`,
        `Repeat ERCP every year to check for new stones`,
      ],
      correctAnswer: 0,
      explanation: `After duct clearance, a fit patient with gallbladder stones should have cholecystectomy, ideally during the same admission or within a short interval, because without it many patients return with biliary colic, cholecystitis, further duct stones or pancreatitis. Sphincterotomy reduces but does not eliminate recurrent duct problems and does not protect against cholecystitis. Waiting for another episode is unsafe. Prophylactic antibiotics and surveillance ERCP have no role and expose her to unnecessary risks.`,
    },
    {
      id: 'q22',
      question: `A 33-year-old woman is investigated for acute right upper quadrant pain and fever. Which ultrasound finding is least specific for acute cholecystitis and is commonly seen in other conditions?`,
      options: [
        `A stone impacted in the gallbladder neck`,
        `A sonographic Murphy's sign`,
        `Thickening of the gallbladder wall`,
        `Pericholecystic fluid with a distended gallbladder`,
        `Gas within the gallbladder wall`,
      ],
      correctAnswer: 2,
      explanation: `Gallbladder wall thickening over 4 mm supports cholecystitis but also occurs with hypoalbuminaemia, ascites, heart failure, acute hepatitis, HIV cholangiopathy and an unfasted contracted gallbladder, so it is the least specific of these findings. A stone impacted in the neck, a sonographic Murphy's sign and pericholecystic fluid with distension are more directly related to cholecystitis. Gas in the wall is highly specific for emphysematous cholecystitis, a dangerous form of the disease.`,
    },
    {
      id: 'q23',
      question: `A 40-year-old man has biliary-type pain and jaundice. Total bilirubin is 6 mg/dL and ultrasound shows gallstones and a common bile duct of 11 mm, without a stone visible in the duct. He is afebrile. According to the ASGE 2019 guideline, which risk category does he fall into?`,
      options: [
        `Low risk, proceed to cholecystectomy alone`,
        `Intermediate risk, because no stone is seen on ultrasound`,
        `Intermediate risk, because he is under 55 years old`,
        `Unclassifiable without a CT scan`,
        `High risk, warranting ERCP or duct exploration`,
      ],
      correctAnswer: 4,
      explanation: `In the ASGE 2019 criteria, a total bilirubin over 4 mg/dL together with a dilated common bile duct places the patient at high risk of a duct stone even when no stone is seen on ultrasound; the other high-risk criteria are a visible duct stone and cholangitis. High-risk patients proceed to ERCP, or laparoscopic exploration where expertise exists. Age under 55 removes only one intermediate criterion; it does not lower the category. CT is not required to classify risk.`,
    },
    {
      id: 'q24',
      question: `Which mechanism best explains why biliary drainage, rather than antibiotics alone, is the cornerstone of treatment of moderate and severe acute cholangitis?`,
      options: [
        `Antibiotics do not reach therapeutic levels in the blood of jaundiced patients`,
        `Raised biliary pressure drives bacteria and endotoxin into the blood, and is relieved only by decompression`,
        `Biliary organisms are usually resistant to all available antibiotics`,
        `Drainage removes the gallbladder, which is the source of infection`,
        `Drainage is needed mainly to obtain bile for culture`,
      ],
      correctAnswer: 1,
      explanation: `Cholangitis requires obstruction and infection. Raised intraductal pressure causes cholangiovenous and cholangiolymphatic reflux of bacteria and endotoxin, producing bacteraemia and sepsis; only decompression lowers the pressure and stops this. Antibiotics reach the blood adequately, although biliary excretion falls when the duct is obstructed. Resistance is a growing problem but is not universal. Duct drainage does not remove the gallbladder. Bile culture is useful but is a secondary benefit, not the reason for drainage.`,
    },
    {
      id: 'q25',
      question: `Eighteen months after an uneventful cholecystectomy, a 49-year-old woman presents with episodic right upper quadrant pain, a mildly raised alkaline phosphatase and a common bile duct of 9 mm on ultrasound. MRCP shows a 7 mm stone in the distal duct. What is the best description and management?`,
      options: [
        `A primary brown pigment stone requiring hepaticojejunostomy`,
        `Sphincter of Oddi dysfunction requiring manometry`,
        `Post-cholecystectomy diarrhoea requiring cholestyramine`,
        `A probable retained stone, treated by ERCP with sphincterotomy and extraction`,
        `A Strasberg type A bile leak requiring a stent`,
      ],
      correctAnswer: 3,
      explanation: `Duct stones found within about two years of cholecystectomy are usually retained secondary stones that were missed at operation, and a single 7 mm stone is readily removed by ERCP with sphincterotomy. Primary pigment stones generally appear later and are associated with stasis or strictures; hepaticojejunostomy is reserved for multiple or recurrent primary stones. Sphincter dysfunction is diagnosed only after excluding stones. Diarrhoea is not her complaint. A Strasberg A leak presents in the early postoperative period, not 18 months later.`,
    },
  ],
};

export default article;
