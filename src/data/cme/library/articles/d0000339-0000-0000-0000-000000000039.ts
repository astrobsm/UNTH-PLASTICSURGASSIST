import type { CMEArticle } from '../../../../services/medicalTrainingService';

const article: CMEArticle = {
  title: 'Pancreatic Surgery: Indications and Techniques',

  overview: `The pancreas sits in the deepest, least forgiving part of the upper abdomen. It is wrapped around the superior mesenteric vessels, glued to the portal vein, shares a blood supply with the duodenum and carries the common bile duct through its head. Its secretions digest tissue, so a leak from a pancreatic anastomosis can erode a major artery days after an apparently perfect operation. For these reasons pancreatic surgery has long been seen as the summit of general abdominal surgery, and it remains one of the few areas in which hospital volume, team experience and postoperative support clearly decide whether a patient lives or dies.

On our wards in Enugu the pancreatic patient usually arrives in one of a few ways: the elderly man with painless progressive jaundice, weight loss and a palpable gallbladder; the young woman with severe gallstone pancreatitis who is still febrile in the third week; the patient with a large epigastric mass months after an attack of pancreatitis; the young adult with chronic abdominal pain, steatorrhoea and diabetes from tropical calcific pancreatitis; and the motorcyclist or child with a handlebar injury and a rising serum amylase. Each of these patients needs a surgeon who knows when **not** to operate as well as when and how to operate.

This lecture covers the surgical anatomy and physiology that make the operations possible, the indications for surgery in acute pancreatitis and its local complications, chronic pancreatitis, pancreatic ductal adenocarcinoma and other periampullary tumours, cystic neoplasms, neuroendocrine tumours and pancreatic trauma. It then describes the principal operations (pancreatoduodenectomy, distal pancreatectomy, central and total pancreatectomy, enucleation, drainage and bypass procedures), the recognised complications with their international definitions, and the adaptations needed in children, the elderly, pregnancy and resource-limited practice. The aim is a working understanding at MBBS final level, with the depth of reasoning that the WACS and NPMCN Part I and Part II examiners expect.`,

  learningObjectives: [
    'Describe the surgical anatomy of the pancreas, including its relations, arterial supply, venous drainage, duct system and the common arterial variants that alter operative strategy',
    'Classify acute pancreatitis and its local complications using the revised Atlanta classification and state the indications, timing and methods of intervention, including the step-up approach',
    'Outline the indications for surgery in chronic pancreatitis and choose between drainage, head resection and combined procedures according to duct size and the presence of a head mass',
    'Evaluate a patient with suspected pancreatic or periampullary cancer, interpret protocol CT and CA 19-9 levels, and assign resectability using accepted criteria',
    'Explain the steps of pancreatoduodenectomy and distal pancreatectomy and the principles of pancreatic anastomosis and stump closure',
    'Distinguish the main pancreatic cystic neoplasms and neuroendocrine tumours and state the indications for resection or surveillance',
    'Grade pancreatic injury and plan management according to ductal integrity and the physiological state of the patient',
    'Define and manage postoperative pancreatic fistula, delayed gastric emptying and post-pancreatectomy haemorrhage using ISGPS criteria',
    'Adapt the management of pancreatic disease to children, the elderly, pregnancy and resource-limited settings, including the role of surgical bypass',
  ],

  sections: [
    {
      title: 'Surgical Anatomy of the Pancreas',
      content: `The pancreas is a retroperitoneal gland, about 15 cm long and weighing roughly 80–100 g in the adult. It lies across the first and second lumbar vertebrae, behind the stomach and lesser sac, and is divided for surgical purposes into the **head** (with the uncinate process), **neck**, **body** and **tail**. The neck is the part that lies directly anterior to the superior mesenteric vein (SMV) and portal vein confluence, and it is the natural line of transection in both pancreatoduodenectomy and many distal resections.

Key relations:
- The **head** lies within the C-loop of the duodenum, anterior to the inferior vena cava and left renal vein. The intrapancreatic common bile duct runs in a groove on its posterior surface before joining the main duct at the ampulla of Vater.
- The **uncinate process** hooks behind the SMV and sometimes the superior mesenteric artery (SMA). Its dissection off the SMA is the most important step for a clear retroperitoneal (SMA) margin in cancer surgery.
- The **body** crosses the aorta and the origin of the SMA, with the splenic artery running tortuously along its upper border and the splenic vein embedded in its posterior surface.
- The **tail** reaches the splenic hilum within the splenorenal ligament, so tail operations commonly involve the spleen.`,
      subsections: [
        {
          title: 'Embryology and congenital anomalies',
          content: `The pancreas forms from a dorsal and a ventral bud of the foregut. The ventral bud rotates with the bile duct behind the duodenum and fuses with the dorsal bud to form the lower head and uncinate process. The ventral duct (Wirsung) joins the distal dorsal duct to become the main pancreatic duct; the proximal dorsal duct persists as the accessory duct of Santorini draining at the minor papilla.

| Anomaly | Embryological basis | Surgical relevance |
|---|---|---|
| Pancreas divisum | Failure of fusion of dorsal and ventral ducts | Most of the gland drains through the minor papilla; possible link with recurrent pancreatitis; treated endoscopically by minor papillotomy in selected patients |
| Annular pancreas | Ring of pancreatic tissue encircling the second part of the duodenum | Neonatal duodenal obstruction (double bubble); treated by duodenoduodenostomy, never by dividing the ring |
| Ectopic (heterotopic) pancreas | Rests in stomach, duodenum, jejunum or Meckel diverticulum | Submucosal nodule, may bleed or obstruct; can mimic a GIST |
| Pancreaticobiliary maljunction | Long common channel outside the duodenal wall | Associated with choledochal cyst and gallbladder cancer |`,
        },
        {
          title: 'Arterial supply and its variants',
          content: `The head shares its blood supply with the duodenum through two arcades: the **superior pancreaticoduodenal arteries** (anterior and posterior) from the gastroduodenal artery (GDA), a branch of the common hepatic artery from the coeliac trunk; and the **inferior pancreaticoduodenal arteries** from the SMA. This shared supply is why the head cannot be removed without the duodenum except in specialised duodenum-preserving operations. The body and tail are supplied by branches of the splenic artery, notably the dorsal pancreatic and great pancreatic (arteria pancreatica magna) arteries.

Variants that matter at operation:
- A **replaced or accessory right hepatic artery** arises from the SMA in roughly 10–20% of people and runs behind the head and portal vein. It must be identified on preoperative CT and preserved; dividing it can cause hepatic and biliary anastomotic ischaemia.
- **Coeliac axis stenosis** (from the median arcuate ligament or atheroma) makes the liver dependent on retrograde flow from the SMA through the pancreaticoduodenal arcades and the GDA. Ligating the GDA in such a patient can infarct the liver, which is why the GDA is test-clamped while the hepatic artery pulse is felt before it is divided.
- A **replaced common hepatic artery** from the SMA occasionally runs through the pancreatic head.`,
        },
        {
          title: 'Venous drainage and the portal confluence',
          content: `The splenic vein runs behind the body and joins the SMV behind the neck to form the portal vein. The inferior mesenteric vein drains into the splenic vein, the SMV or their junction. The gastrocolic trunk of Henle enters the right side of the SMV at the lower border of the pancreas and is a common source of troublesome bleeding during dissection of the infra-pancreatic SMV. Small, fragile pancreaticoduodenal veins drain directly into the right and posterior aspects of the SMV and portal vein; avulsing one is the classic cause of sudden haemorrhage during the uncinate dissection.

Tumour contact with these veins does not by itself prevent resection, because the SMV and portal vein can be resected and reconstructed. Arterial involvement is a different matter, and this distinction underpins the resectability criteria discussed later.`,
        },
        {
          title: 'Physiology relevant to surgery',
          content: `The exocrine pancreas secretes about 1.5–2.5 litres a day of bicarbonate-rich fluid containing trypsinogen, chymotrypsinogen, lipase, amylase and other enzymes, driven by secretin and cholecystokinin. Enzymes are activated in the duodenum when enterokinase converts trypsinogen to trypsin. Premature intrapancreatic activation of trypsin is the central event in acute pancreatitis.

The islets of Langerhans make up only 1–2% of the gland but contain beta cells (insulin), alpha cells (glucagon), delta cells (somatostatin) and PP cells (pancreatic polypeptide). Islets are denser in the tail, which is one reason why distal resections are more likely than head resections to precipitate diabetes.

Steatorrhoea appears only when lipase output falls below about 10% of normal, so considerable exocrine reserve exists. Exocrine and endocrine insufficiency after resection depend on the volume of remnant, its quality (fibrotic glands of chronic pancreatitis are already deficient) and the type of reconstruction. Total pancreatectomy produces complete exocrine insufficiency and a brittle form of diabetes (type 3c) because both insulin and glucagon are lost.`,
        },
      ],
    },
    {
      title: 'Indications for Pancreatic Surgery: An Overview',
      content: `Pancreatic operations are performed for a relatively small set of conditions. The broad categories are summarised below, with the operation most often used. The underlying rule is that the procedure is chosen by **where** the disease lies (head, neck, body or tail), **what** it is (benign, premalignant or malignant) and **why** the patient needs intervention (cure, relief of symptoms, control of sepsis, or control of bleeding).

| Indication | Typical operation(s) | Goal |
|---|---|---|
| Pancreatic head adenocarcinoma, ampullary, distal bile duct or duodenal cancer | Pancreatoduodenectomy (classic or pylorus-preserving) | Cure (R0 resection) |
| Body or tail adenocarcinoma | Radical antegrade modular pancreatosplenectomy (RAMPS) or distal pancreatosplenectomy | Cure |
| Unresectable periampullary cancer with jaundice or duodenal obstruction | Endoscopic stenting or surgical bypass (biliary and gastric) | Palliation |
| Infected necrotising pancreatitis | Step-up approach: drainage, then minimally invasive or endoscopic necrosectomy | Source control |
| Symptomatic pseudocyst or walled-off necrosis | Endoscopic or surgical cystogastrostomy or cystojejunostomy | Relief of symptoms, control of complications |
| Chronic pancreatitis with intractable pain | Lateral pancreaticojejunostomy, Frey, Beger, Whipple, total pancreatectomy | Pain relief, rule out cancer |
| Mucinous cystic neoplasm, main duct or high-risk IPMN, solid pseudopapillary neoplasm | Resection appropriate to site | Prevent or cure malignancy |
| Functioning or larger non-functioning neuroendocrine tumour | Enucleation or formal resection | Cure, hormone control |
| Pancreatic trauma with duct injury | Distal pancreatectomy, drainage, damage control | Control of leak and bleeding |
| Gallstone pancreatitis | Cholecystectomy (not a pancreatic resection, but the key preventive operation) | Prevent recurrence |`,
    },
    {
      title: 'Acute Pancreatitis: When the Surgeon Is Needed',
      content: `Acute pancreatitis is an acute inflammatory process of the pancreas with variable involvement of other tissues and remote organs. The diagnosis requires two of three features: typical upper abdominal pain, serum amylase or lipase at least three times the upper limit of normal, and characteristic imaging findings. Gallstones and alcohol account for most cases worldwide; other causes include hypertriglyceridaemia, hypercalcaemia, drugs, post-ERCP, trauma, infections such as mumps, ascariasis of the bile and pancreatic ducts (reported in tropical practice) and tumours obstructing the duct.

Most patients (about four in five) have mild, self-limiting disease that needs no operation. The surgeon's role is to (1) recognise severity early, (2) arrange definitive treatment of the cause (cholecystectomy for gallstones), (3) manage local complications, especially infected necrosis, and (4) avoid harmful early surgery.`,
      subsections: [
        {
          title: 'Revised Atlanta classification of severity',
          content: `| Grade | Definition | Typical course |
|---|---|---|
| Mild | No organ failure, no local or systemic complications | Resolves within a week; mortality very low |
| Moderately severe | Transient organ failure (resolving within 48 hours) and/or local complications, or exacerbation of comorbid disease | Longer stay; may need intervention for collections |
| Severe | Persistent organ failure (more than 48 hours), single or multiple | Highest mortality, especially when infected necrosis coexists |

Organ failure is assessed with the modified Marshall score (respiratory, renal, cardiovascular); a score of 2 or more in any system defines failure. Bedside predictors such as the Glasgow (Imrie) score, APACHE II, BISAP and a CRP above about 150 mg/L at 48 hours help triage but do not replace repeated clinical assessment.

**Early supportive care.** Fluid resuscitation should be prompt but goal-directed, preferably with Ringer lactate, guided by heart rate, blood pressure, urine output and haematocrit or urea. The WATERFALL trial (de-Madaria and colleagues, 2022) was stopped early because aggressive fluid loading caused more fluid overload without improving outcome, so the old habit of pouring in very large volumes is no longer recommended. Early oral or enteral feeding is preferred to prolonged fasting. In predicted severe gallstone pancreatitis **without** cholangitis, the APEC trial (Schepers and colleagues, 2020) found that urgent ERCP with sphincterotomy did not reduce major complications or death; ERCP is reserved for cholangitis or persistent bile duct obstruction.`,
        },
        {
          title: 'Local complications and their timing',
          content: `The revised Atlanta classification defines four types of peripancreatic collection, separated by the presence of necrosis and by time (4 weeks):

| Collection | Timing | Content | Wall |
|---|---|---|---|
| Acute peripancreatic fluid collection (APFC) | Under 4 weeks | Fluid only (interstitial oedematous pancreatitis) | No defined wall |
| Pancreatic pseudocyst | Over 4 weeks | Fluid only, no solid necrosis | Well-defined fibrous wall |
| Acute necrotic collection (ANC) | Under 4 weeks | Fluid and necrotic tissue | No defined wall |
| Walled-off necrosis (WON) | Over 4 weeks | Fluid and necrotic debris | Mature enhancing wall |

Any of these may become infected. Infection is suspected when a patient deteriorates or fails to improve after 7–10 days, and is supported by gas within the collection on CT. Fine-needle aspiration for Gram stain and culture is now used only when the picture is unclear.`,
        },
        {
          title: 'Indications for intervention',
          content: `Intervention in acute pancreatitis is reserved for specific problems:
- **Infected necrosis** (proven or strongly suspected) in a deteriorating patient: the main indication.
- **Symptomatic sterile WON or pseudocyst** causing gastric outlet, biliary or bowel obstruction, persistent pain or failure to thrive, usually after 4–8 weeks.
- **Abdominal compartment syndrome** (intra-abdominal pressure above 20 mmHg with new organ dysfunction) not responding to conservative measures, which may require percutaneous drainage of ascites or decompressive laparotomy.
- **Haemorrhage** from pseudoaneurysm (usually splenic or gastroduodenal artery), managed first by angiographic embolisation where available.
- **Bowel ischaemia or perforation**, which require laparotomy.
- **Persisting cholangitis** from an impacted stone, which needs urgent ERCP and sphincterotomy rather than surgery.

Early open necrosectomy in the first 2 weeks, when necrosis is not demarcated, carries high mortality and is no longer recommended. Prophylactic antibiotics do not prevent infected necrosis and are not routinely recommended by IAP/APA guidance; antibiotics are given when infection is suspected or confirmed.`,
        },
        {
          title: 'The step-up approach',
          content: `The PANTER trial (van Santvoort and colleagues, 2010) compared primary open necrosectomy with a step-up approach for infected necrotising pancreatitis. The step-up approach reduced the composite of major complications or death and the incidence of new-onset diabetes and incisional hernia, and about a third of step-up patients needed nothing more than percutaneous drainage. The later TENSION trial (2018) showed that an endoscopic step-up approach was not superior for major complications or death but reduced pancreatic fistula and hospital stay.

The practical algorithm:
1. Resuscitate and support organs; give enteral nutrition, preferably by nasojejunal or nasogastric tube.
2. When infection is suspected, start antibiotics that penetrate necrosis (for example a carbapenem or a quinolone with metronidazole, according to local sensitivities).
3. Postpone intervention, ideally until about 4 weeks, so that the collection walls off.
4. Drain first: CT- or ultrasound-guided percutaneous drainage (retroperitoneal route preferred) or endoscopic transluminal drainage under endoscopic ultrasound.
5. If the patient does not improve within about 72 hours, upsize drains or proceed to minimally invasive necrosectomy: video-assisted retroperitoneal debridement (VARD) along the drain track, or endoscopic transgastric necrosectomy.
6. Reserve open necrosectomy (with closed continuous lavage or packing) for failure of these steps or where they are not available.`,
        },
        {
          title: 'Cholecystectomy after gallstone pancreatitis',
          content: `After mild gallstone pancreatitis, cholecystectomy should be performed during the same admission. The PONCHO trial (da Costa and colleagues, 2015) showed that same-admission cholecystectomy reduced recurrent gallstone-related complications compared with interval surgery after about 25–30 days, without increasing operative difficulty. Discharging a patient to wait months for elective cholecystectomy invites recurrent, sometimes fatal, pancreatitis.

After necrotising pancreatitis the operation is deferred until collections have resolved or until about 6 weeks, and may be combined with drainage of a persisting collection. Patients unfit for surgery should have endoscopic sphincterotomy to reduce the risk of recurrence.`,
        },
      ],
    },
    {
      title: 'Pancreatic Pseudocysts and Walled-Off Necrosis',
      content: `A pancreatic pseudocyst is a collection of pancreatic fluid enclosed by a wall of fibrous or granulation tissue without an epithelial lining, persisting for more than 4 weeks after acute pancreatitis or arising in chronic pancreatitis or after trauma. The absence of epithelium distinguishes it from a true cyst or cystic neoplasm. Most pseudocysts occupy the lesser sac and displace the stomach forward.

Clinical features include persistent epigastric pain, early satiety, vomiting, weight loss, a palpable epigastric mass and persistently raised serum amylase. Complications are infection, haemorrhage from pseudoaneurysm into the cyst, rupture into the peritoneum (pancreatic ascites) or pleura, and obstruction of the stomach, duodenum or bile duct.`,
      subsections: [
        {
          title: 'Indications for drainage',
          content: `Older teaching held that pseudocysts larger than 6 cm or present for more than 6 weeks should be drained because they rarely resolve. Modern guidance has moved away from size and time alone: many large asymptomatic pseudocysts resolve, and drainage is now indicated for:
- Symptoms (pain, gastric outlet obstruction, early satiety, weight loss)
- Complications (infection, bleeding, biliary obstruction, rupture)
- Progressive enlargement on serial imaging
- Diagnostic doubt about a cystic neoplasm, which calls for resection rather than drainage

Internal drainage requires a mature wall, which usually takes 4–6 weeks to form. A suspected cystic neoplasm must never be internally drained; this mistake converts a curable lesion into disseminated disease. Before drainage, contrast CT should exclude a pseudoaneurysm, which should be embolised first.`,
        },
        {
          title: 'Methods of drainage',
          content: `| Method | Best suited to | Points to note |
|---|---|---|
| Endoscopic transmural (cystogastrostomy or cystoduodenostomy, increasingly with lumen-apposing metal stents) | Cyst adherent to the stomach or duodenum, within 1 cm of the wall | First-line where expertise exists; EUS guidance avoids vessels |
| Endoscopic transpapillary stent | Small cyst communicating with the main duct | Treats an associated duct leak or stricture |
| Percutaneous external drainage | Infected immature collection, unfit patient | Risk of external pancreatic fistula if the duct is disrupted |
| Open or laparoscopic cystogastrostomy | Retrogastric cyst | Biopsy of the wall is mandatory to exclude neoplasm |
| Roux-en-Y cystojejunostomy | Cyst not adherent to stomach (for example in the transverse mesocolon) | Most versatile surgical option |
| Resection (distal pancreatectomy) | Tail pseudocyst, suspected neoplasm, or disconnected duct with tail remnant | Removes the source |

A randomised trial by Varadarajulu and colleagues (2013) found endoscopic cystogastrostomy as effective as surgical cystogastrostomy, with shorter hospital stay and lower cost. In centres without EUS, open cystogastrostomy remains a safe, effective operation: an anterior gastrotomy, needle aspiration through the posterior gastric wall to confirm the cyst, a 4–5 cm posterior opening, wall biopsy, debridement of debris and a running haemostatic suture around the stoma.`,
        },
        {
          title: 'Disconnected pancreatic duct syndrome',
          content: `When central necrosis divides the main duct at the neck or body, the viable tail continues to secrete into the lesser sac with no route to the duodenum. These patients develop recurrent collections or persistent external fistula after drainage. The diagnosis is made on secretin-enhanced MRCP or ERCP. Management options include long-term indwelling transmural plastic stents, Roux-en-Y drainage of the tail remnant, or distal pancreatectomy. Recognising this syndrome explains why some pseudocysts keep coming back.`,
        },
      ],
    },
    {
      title: 'Chronic Pancreatitis: Surgical Management',
      content: `Chronic pancreatitis is a progressive inflammatory disease with irreversible fibrosis, leading to pain and loss of exocrine and endocrine function. Alcohol and smoking dominate in high-income countries. In West Africa and other tropical regions, **tropical calcific pancreatitis** (and its diabetic form, fibrocalculous pancreatic diabetes) has been described in young, often lean patients with large intraductal calculi, early diabetes and an increased risk of pancreatic cancer. Genetic mutations (PRSS1, SPINK1, CFTR), autoimmune pancreatitis and obstruction are other causes.

The cardinal features are recurrent or constant epigastric pain radiating to the back, steatorrhoea, weight loss and diabetes. Plain abdominal radiograph may show pancreatic calcification; CT shows calcification, atrophy and duct dilatation; MRCP defines the duct (the chain of lakes appearance of alternating strictures and dilatation).`,
      subsections: [
        {
          title: 'Indications for surgery',
          content: `- Intractable pain despite optimal medical therapy (analgesia, abstinence from alcohol and tobacco, enzyme replacement) and endoscopic treatment
- Suspicion of malignancy in a head mass, which cannot always be excluded by imaging or biopsy
- Complications: biliary stricture with persistent jaundice or cholangitis, duodenal obstruction, pseudocyst, pancreatic ascites or pleural effusion, splenic vein thrombosis with bleeding gastric varices, pseudoaneurysm

Pain mechanisms include ductal hypertension from strictures and stones, parenchymal hypertension, perineural inflammation and central sensitisation. The longer the pain has lasted and the more opioid has been used, the less effective any operation becomes. The ESCAPE trial (Issa and colleagues, 2020) showed that early surgery gave better pain relief than an endoscopy-first strategy in patients with a dilated duct, and an earlier trial by Cahen and colleagues (2007) showed surgical drainage outperforming endoscopic drainage for pain in obstructive chronic pancreatitis.`,
        },
        {
          title: 'Choice of operation',
          content: `| Operation | Anatomy suited | Principle |
|---|---|---|
| Lateral pancreaticojejunostomy (Partington–Rochelle modification of Puestow) | Dilated main duct (about 7 mm or more), no head mass | Duct opened along its length and drained side-to-side into a Roux loop |
| Frey procedure | Dilated duct with an inflammatory head mass | Local coring of the head combined with lateral pancreaticojejunostomy |
| Beger procedure (duodenum-preserving pancreatic head resection) | Inflammatory head mass, with or without biliary or duodenal obstruction | Subtotal head resection with division of the neck; two pancreatic anastomoses |
| Berne modification | As for Beger | Head excavation without dividing the neck; technically simpler |
| Pancreatoduodenectomy | Head mass where cancer cannot be excluded, or failed lesser procedures | Formal head resection |
| Distal pancreatectomy | Disease confined to the tail (for example after duct disruption) | Resection of the affected segment |
| Total pancreatectomy with islet autotransplantation | Diffuse small-duct disease, hereditary pancreatitis, failed previous surgery | Removes the source of pain while preserving some insulin secretion; specialised centres only |

Randomised comparisons of the duodenum-preserving procedures with pancreatoduodenectomy show similar pain relief, with the organ-preserving operations having fewer complications in some trials. In practice, a surgeon in a centre where frozen section is unreliable should keep a low threshold for formal pancreatoduodenectomy when a head mass could be cancer.`,
        },
        {
          title: 'Medical management after surgery',
          content: `Surgery does not cure exocrine or endocrine failure. Patients need pancreatic enzyme replacement taken with meals (a common adult starting dose is 40,000–50,000 lipase units with each main meal and about half that with snacks, titrated to symptoms and weight), a proton pump inhibitor if response is poor, fat-soluble vitamin and bone health monitoring, and careful management of type 3c diabetes, which carries a high risk of hypoglycaemia because glucagon secretion is also reduced. Continued abstinence from alcohol and smoking is the strongest single predictor of long-term pain control.`,
        },
      ],
    },
    {
      title: 'Pancreatic Ductal Adenocarcinoma: Diagnosis and Staging',
      content: `Pancreatic ductal adenocarcinoma (PDAC) accounts for about 90% of pancreatic malignancies. GLOBOCAN 2020 estimated nearly half a million new cases and almost as many deaths worldwide, so incidence and mortality are almost equal, a grim indicator of how lethal the disease is. It is a leading cause of cancer death in high-income countries and is projected to become more prominent as other cancers become more treatable. Five-year overall survival remains around 10%. In Nigeria and West Africa, published hospital series are small and population-based data are limited, but clinicians consistently report that most patients present late with advanced disease, and many die without a tissue diagnosis.

About two-thirds of tumours arise in the head, where they produce jaundice relatively early; tumours of the body and tail present later with pain, weight loss and metastases. Only about 15–20% of patients are resectable at presentation.`,
      subsections: [
        {
          title: 'Risk factors and precursor lesions',
          content: `- **Smoking**: the most important modifiable risk factor, roughly doubling risk
- **Diabetes**: long-standing diabetes is a modest risk factor, while **new-onset diabetes** in a person over 50 years may be an early manifestation of the cancer itself
- **Obesity**, chronic pancreatitis (including tropical calcific pancreatitis) and heavy alcohol use
- **Inherited syndromes**: BRCA2 and BRCA1, PALB2, Lynch syndrome, familial atypical multiple mole melanoma (CDKN2A), Peutz–Jeghers syndrome (STK11) and hereditary pancreatitis (PRSS1)
- **Precursors**: pancreatic intraepithelial neoplasia (PanIN), intraductal papillary mucinous neoplasm (IPMN) and mucinous cystic neoplasm (MCN)

KRAS mutation is found in more than 90% of tumours, with frequent inactivation of CDKN2A, TP53 and SMAD4. The dense desmoplastic stroma explains both the hard texture of the tumour and its resistance to chemotherapy.`,
        },
        {
          title: 'Clinical features',
          content: `The classic presentation of a head tumour is **painless progressive obstructive jaundice** with dark urine, pale stools and pruritus, weight loss and anorexia. Many patients do have dull epigastric or back pain; back pain suggests retroperitoneal and coeliac plexus invasion and is a poor prognostic sign.

Signs to look for:
- A palpable, non-tender gallbladder in a jaundiced patient (**Courvoisier law**: the cause is unlikely to be gallstones, because a stone-diseased gallbladder is usually fibrotic and cannot distend)
- Hepatomegaly from metastases or cholestasis, ascites, a left supraclavicular node (Virchow) or periumbilical nodule (Sister Mary Joseph)
- Migratory thrombophlebitis (Trousseau sign of malignancy) and deep vein thrombosis
- Gastric outlet obstruction from duodenal invasion, usually a late feature
- Steatorrhoea from duct obstruction and recent-onset diabetes

Ampullary tumours may cause intermittent jaundice (as the tumour sloughs) and occult gastrointestinal bleeding, producing the classic silver stool of jaundice plus melaena.`,
        },
        {
          title: 'Investigations and their interpretation',
          content: `1. **Liver function tests** show a cholestatic pattern: raised conjugated bilirubin and alkaline phosphatase out of proportion to the transaminases. Check the INR, which may be prolonged by vitamin K malabsorption.
2. **Transabdominal ultrasound** confirms dilated intra- and extrahepatic ducts, excludes gallstones as the cause and may show a head mass or liver metastases, but is poor at staging.
3. **Pancreas-protocol multidetector CT** (thin slices in pancreatic parenchymal and portal venous phases) is the key staging test. It shows the hypodense mass, the double duct sign (dilated bile and pancreatic ducts), the relationship to the SMA, coeliac axis, common hepatic artery, SMV and portal vein, and liver or peritoneal disease. Ideally it is done **before** any biliary stent, because stent-related inflammation blurs the planes.
4. **MRI with MRCP** helps characterise indeterminate liver lesions and isoattenuating tumours.
5. **Endoscopic ultrasound (EUS)** detects small tumours, assesses vascular involvement and allows fine-needle biopsy. Tissue is mandatory before neoadjuvant therapy or palliative chemotherapy, but not always before resection of a typical resectable lesion.
6. **CA 19-9 levels** support the diagnosis and carry prognostic value. The marker is not specific: it rises in benign biliary obstruction and cholangitis, so it should be interpreted after biliary decompression. About 5–10% of people are Lewis antigen negative and cannot produce it at all. A markedly raised level in an apparently resectable tumour raises the likelihood of occult metastatic disease.
7. **Staging laparoscopy** detects small peritoneal and liver surface metastases missed by CT, and is most useful for large tumours, body and tail tumours, ascites or very high CA 19-9 values.
8. **ERCP** is now a therapeutic rather than a diagnostic test: it allows brush cytology and stent placement.

**Beware the mimic.** Autoimmune pancreatitis (IgG4-related disease) can produce a head mass, a biliary stricture and painless jaundice. Clues are a diffusely enlarged sausage-shaped gland with a capsule-like rim, raised serum IgG4, other organ involvement and a dramatic response to corticosteroids. Considering it before operating avoids an unnecessary pancreatoduodenectomy, although when doubt persists after work-up, resection remains safer than missing a cancer.`,
        },
        {
          title: 'Resectability criteria',
          content: `The most widely used definitions are those of the NCCN, based on contact between tumour and the major vessels on protocol CT.

| Category | Arterial (coeliac axis, SMA, common hepatic artery) | Venous (SMV and portal vein) |
|---|---|---|
| Resectable | No arterial contact | No contact, or 180 degrees or less without contour irregularity |
| Borderline resectable | Head tumours: contact with common hepatic artery without extension to coeliac axis or hepatic bifurcation, or SMA contact of 180 degrees or less; body and tail: coeliac axis contact of 180 degrees or less | Contact over 180 degrees, or 180 degrees or less with contour irregularity or thrombosis, but suitable for reconstruction |
| Locally advanced | SMA or coeliac axis contact over 180 degrees; for body and tail, coeliac contact with aortic involvement | Unreconstructable SMV or portal vein |
| Metastatic | Distant metastases (liver, peritoneum, lung, non-regional nodes) | Any |

The TNM classification (AJCC eighth edition) stages T1–T3 tumours by size (2 cm and 4 cm cut-offs) and classes any tumour involving the coeliac axis, SMA or common hepatic artery as T4, with N1 and N2 defined by the number of positive nodes (1–3 and 4 or more). Resectability, rather than TNM, drives the immediate surgical decision.`,
        },
      ],
    },
    {
      title: 'Pancreatic and Periampullary Cancer: Treatment',
      content: `Treatment depends on resectability, performance status and the resources of the treating centre. Every patient should ideally be discussed at a multidisciplinary meeting including surgeon, gastroenterologist, radiologist, oncologist and pathologist. Surgery remains the only potentially curative treatment, but surgery alone cures very few; systemic chemotherapy is part of curative treatment for every fit patient.`,
      subsections: [
        {
          title: 'Management algorithm',
          content: `1. Confirm the diagnosis and stage with protocol CT (and EUS, MRI or laparoscopy as needed).
2. Assess fitness: performance status, nutrition, cardiorespiratory reserve, frailty and comorbidity.
3. **Resectable disease** in a fit patient: proceed to resection, followed by adjuvant chemotherapy. Many centres now offer neoadjuvant therapy even for resectable disease, particularly with high CA 19-9 levels, large tumours or marginal fitness; guidelines differ on this point.
4. **Borderline resectable disease**: neoadjuvant chemotherapy (with or without chemoradiotherapy) after tissue confirmation, then restaging and resection if there is no progression.
5. **Locally advanced disease**: systemic chemotherapy; a minority become resectable after prolonged response.
6. **Metastatic disease** or unfit patients: palliative chemotherapy if performance status allows, relief of jaundice, duodenal obstruction and pain, nutritional support and palliative care.`,
        },
        {
          title: 'Adjuvant and neoadjuvant therapy',
          content: `Adjuvant chemotherapy roughly doubles long-term survival compared with surgery alone. ESPAC-1 established adjuvant chemotherapy; ESPAC-4 (2017) showed that gemcitabine plus capecitabine improved survival over gemcitabine alone. The PRODIGE 24 trial (Conroy and colleagues, 2018) showed that modified FOLFIRINOX gave median overall survival of 54.4 months against 35.0 months with gemcitabine in fit patients after resection, and it is now the preferred regimen for patients who can tolerate it, with gemcitabine plus capecitabine for less fit patients. Treatment is usually started within 12 weeks of surgery and continued for 6 months.

Neoadjuvant therapy aims to treat micrometastatic disease early, select out patients whose cancer progresses rapidly (sparing them a futile major operation) and improve the R0 rate. Chemotherapy doses are set by oncologists and are not given here.`,
        },
        {
          title: 'Palliation of jaundice, obstruction and pain',
          content: `**Jaundice.** Endoscopic placement of a self-expanding metal stent is the preferred palliation in most settings; metal stents remain patent longer than plastic ones. Percutaneous transhepatic drainage is used when ERCP fails. Where stents are unavailable or unaffordable, or when unresectability is discovered at laparotomy, **surgical biliary bypass** (Roux-en-Y hepaticojejunostomy or choledochoduodenostomy) gives durable relief. Cholecystojejunostomy is quicker but should only be used when the cystic duct is patent and joins the bile duct well above the tumour, because tumour growth soon occludes the cystic duct junction otherwise.

**Duodenal obstruction.** Options are endoscopic duodenal stenting (quicker recovery, suited to short life expectancy) or gastrojejunostomy (more durable, suited to patients expected to live several months). When bypassing the bile duct at laparotomy, many surgeons add a prophylactic gastrojejunostomy (the double bypass) because a considerable proportion of patients would otherwise develop gastric outlet obstruction before death.

**Pain.** Use the analgesic ladder, with early opioids and laxatives. Coeliac plexus neurolysis (percutaneous, EUS-guided or intraoperative with 50% alcohol) gives useful relief and can reduce opioid requirements. Palliative radiotherapy is an option for refractory pain.`,
        },
        {
          title: 'Other periampullary cancers',
          content: `Periampullary tumours arise within about 2 cm of the ampulla: pancreatic head adenocarcinoma, ampullary carcinoma, distal cholangiocarcinoma and duodenal adenocarcinoma. All present with obstructive jaundice and all are treated by pancreatoduodenectomy when resectable. Their prognosis is very different:

| Tumour | Relative frequency among resected periampullary cancers | Prognosis after resection |
|---|---|---|
| Pancreatic head adenocarcinoma | Most common | Worst |
| Distal cholangiocarcinoma | Common | Intermediate |
| Ampullary carcinoma | Common | Better, especially intestinal type |
| Duodenal adenocarcinoma | Least common | Best of the four |

This is why a patient with an ampullary tumour deserves an aggressive attempt at resection and why the final histology must be explained carefully to the family. Small benign ampullary adenomas can be removed by endoscopic papillectomy or surgical transduodenal ampullectomy.`,
        },
      ],
    },
    {
      title: 'Pancreatic Cystic Neoplasms',
      content: `Cross-sectional imaging now finds pancreatic cysts incidentally in a substantial proportion of older adults. The surgeon must decide which cysts are inflammatory (pseudocysts), which are benign (serous cystadenoma), which are premalignant (mucinous lesions) and which already harbour cancer. Overtreatment carries the morbidity of pancreatectomy; undertreatment risks missing a curable cancer. History of previous pancreatitis, age, sex, location, morphology on CT, MRI and EUS, and cyst fluid analysis together guide the decision.`,
      subsections: [
        {
          title: 'Comparison of the main cystic lesions',
          content: `| Lesion | Typical patient | Location | Imaging | Fluid | Malignant potential | Management |
|---|---|---|---|---|---|---|
| Serous cystadenoma | Older women | Anywhere | Microcystic honeycomb, central stellate scar, may calcify | Thin, low CEA, low amylase | Negligible | Observe; resect only if symptomatic or diagnosis uncertain |
| Mucinous cystic neoplasm | Women, middle age | Body and tail | Unilocular or septated, peripheral calcification, no duct communication | Viscous, high CEA | Present | Resect (distal pancreatectomy) in fit patients |
| Branch-duct IPMN | Older, both sexes | Often head or uncinate | Grape-like cysts communicating with duct | Mucinous, high CEA, high amylase | Lower | Surveillance unless worrisome features or high-risk stigmata |
| Main-duct IPMN | Older, both sexes | Main duct, segmental or diffuse | Main duct dilated, mucin extruding from a fish-mouth papilla | Mucinous | High | Resection in fit patients |
| Solid pseudopapillary neoplasm | Young women | Any, often tail | Mixed solid and cystic, haemorrhagic | Bloody, necrotic | Low-grade malignant | Resect; excellent prognosis |
| Pseudocyst | History of pancreatitis | Any | Unilocular, may contain debris | Very high amylase, low CEA | None | Drain if symptomatic |

A cyst fluid CEA above about 192 ng/mL favours a mucinous lesion but does not indicate malignancy. Cytology is specific but insensitive.`,
        },
        {
          title: 'Features that call for resection',
          content: `The revised Fukuoka consensus (Tanaka and colleagues, 2017) and the European evidence-based guidelines (2018) define features associated with malignancy in IPMN. The two documents differ in detail, but the principles are shared.

**High-risk stigmata** (resection recommended in fit patients):
- Obstructive jaundice with a cystic lesion of the head
- Enhancing mural nodule of 5 mm or more
- Main pancreatic duct of 10 mm or more

**Worrisome features** (evaluate with EUS; resect or watch closely):
- Cyst of 3 cm or more
- Enhancing mural nodule under 5 mm, thickened enhancing cyst wall
- Main duct of 5–9 mm, abrupt change in duct calibre with distal atrophy
- Lymphadenopathy, raised serum CA 19-9, rapid cyst growth, pancreatitis attributable to the cyst

Resection for cystic neoplasms follows oncological principles when malignancy is suspected (formal resection with lymphadenectomy) but may be parenchyma-sparing for benign lesions. Patients with resected IPMN need continued surveillance of the remnant pancreas.`,
        },
      ],
    },
    {
      title: 'Pancreatic Neuroendocrine Tumours',
      content: `Pancreatic neuroendocrine tumours (PanNETs) arise from islet cells and make up a few percent of pancreatic neoplasms, though they are found more often with modern imaging. They may be **functioning** (producing a clinical hormone syndrome) or **non-functioning** (the majority), sporadic or part of inherited syndromes such as multiple endocrine neoplasia type 1 (MEN1), von Hippel–Lindau disease, neurofibromatosis type 1 and tuberous sclerosis. Their behaviour ranges from indolent to aggressive and is predicted mainly by grade, size and stage.`,
      subsections: [
        {
          title: 'WHO 2019 grading',
          content: `| Category | Differentiation | Ki-67 index | Mitotic count (per 2 mm squared) |
|---|---|---|---|
| NET grade 1 | Well differentiated | Under 3% | Under 2 |
| NET grade 2 | Well differentiated | 3–20% | 2–20 |
| NET grade 3 | Well differentiated | Over 20% | Over 20 |
| Neuroendocrine carcinoma (small or large cell) | Poorly differentiated | Over 20% | Over 20 |

Neuroendocrine carcinomas behave like other high-grade carcinomas and are treated mainly with chemotherapy. Chromogranin A is a general tumour marker; somatostatin receptor imaging with gallium-68 DOTATATE PET-CT (or octreotide scintigraphy) localises tumours and identifies patients suitable for somatostatin analogue or peptide receptor radionuclide therapy.`,
        },
        {
          title: 'Functioning tumours',
          content: `| Tumour | Hormone | Key features | Diagnosis | Surgical points |
|---|---|---|---|---|
| Insulinoma | Insulin | Whipple triad: symptoms of hypoglycaemia, low glucose at the time, relief with glucose; neuroglycopenic episodes, often misdiagnosed as epilepsy or psychiatric illness | Supervised fast (up to 72 hours) with inappropriately high insulin and C-peptide when glucose is low; exclude sulfonylurea use | About 90% benign, solitary and small, evenly distributed through the gland; enucleation is usually curative; EUS and intraoperative ultrasound localise |
| Gastrinoma | Gastrin | Zollinger–Ellison syndrome: refractory or atypical peptic ulcers, diarrhoea, oesophagitis | Raised fasting gastrin off PPI with acid gastric pH; secretin stimulation test | Most lie in the gastrinoma triangle; many are duodenal; higher malignant potential; associated with MEN1 |
| Glucagonoma | Glucagon | Necrolytic migratory erythema, diabetes, weight loss, venous thrombosis | Raised glucagon | Usually large and malignant at diagnosis |
| VIPoma | Vasoactive intestinal peptide | Watery diarrhoea, hypokalaemia, achlorhydria (WDHA, Verner–Morrison) | Raised VIP | Correct fluid and potassium; octreotide controls diarrhoea |
| Somatostatinoma | Somatostatin | Diabetes, gallstones, steatorrhoea | Raised somatostatin | Rare; often malignant |

The gastrinoma triangle is bounded by the junction of the cystic and common bile ducts superiorly, the junction of the second and third parts of the duodenum inferiorly and the junction of the neck and body of the pancreas medially.`,
        },
        {
          title: 'Surgical strategy for PanNETs',
          content: `- **Enucleation** is suitable for small, benign-appearing tumours (typically insulinomas) that lie at least 2–3 mm from the main duct; intraoperative ultrasound confirms the relationship to the duct.
- **Formal resection with lymphadenectomy** (pancreatoduodenectomy or distal pancreatectomy) is used for larger tumours, gastrinomas, tumours close to the duct or those with suspected malignancy.
- **Small non-functioning tumours** under 2 cm, especially grade 1 in older patients, may be observed with imaging, as guidelines increasingly allow; guidelines differ on the exact size and patient criteria.
- **Liver metastases** from well-differentiated tumours may still be resected with good survival, and debulking can control hormone syndromes.
- In **MEN1**, tumours are often multiple; surgery is selective and usually directed at functioning tumours or larger non-functioning lesions, and hyperparathyroidism is corrected first in patients with gastrinoma.

Before operating on a functioning tumour, control the syndrome: glucose infusion and diazoxide for insulinoma, high-dose proton pump inhibitor for gastrinoma, fluids, potassium and octreotide for VIPoma, and thromboprophylaxis for glucagonoma.`,
        },
      ],
    },
    {
      title: 'Pancreatic Trauma',
      content: `Pancreatic injury is uncommon but frequently missed, because the gland is retroperitoneal and early signs are subtle. Blunt injury occurs when the pancreas is crushed against the vertebral column by a steering wheel, motorcycle or bicycle handlebar, or a direct blow; it typically transects the gland at the neck, directly over the spine. Penetrating injuries from stab or gunshot wounds are commonly associated with injuries to the major vessels, duodenum, stomach, liver and colon, which dominate early mortality. Delayed recognition of a duct injury leads to pancreatic ascites, pseudocyst, fistula, abscess and late death.`,
      subsections: [
        {
          title: 'Diagnosis',
          content: `- **Serum amylase and lipase** are neither sensitive nor specific early after injury, but rising values on serial measurement should prompt further imaging.
- **Contrast-enhanced CT** may be normal in the first hours; repeat CT after 12–24 hours increases detection of a transection. Look for parenchymal laceration, peripancreatic fluid, fluid between the splenic vein and pancreas, and haematoma.
- **MRCP** (with or without secretin) and **ERCP** assess ductal integrity, the single most important determinant of management. ERCP also allows stenting of selected partial duct injuries.
- **At laparotomy**, full exploration requires opening the lesser sac through the gastrocolic omentum, a Kocher manoeuvre for the head and duodenum, and mobilisation of the spleen and tail when needed. Central retroperitoneal haematoma, bile staining or fat necrosis near the pancreas demand exploration.`,
        },
        {
          title: 'AAST grading and management',
          content: `| AAST grade | Injury | Usual management |
|---|---|---|
| I | Minor contusion or superficial laceration without duct injury | Observation or closed suction drainage if found at laparotomy |
| II | Major contusion or laceration without duct injury or tissue loss | Haemostasis and closed suction drainage |
| III | Distal transection or parenchymal injury with duct injury (left of the SMV) | Distal pancreatectomy with or without splenectomy |
| IV | Proximal transection or parenchymal injury involving the ampulla (right of the SMV) | Wide drainage; damage control; selected duct stenting; avoid immediate major resection in unstable patients |
| V | Massive disruption of the pancreatic head | Damage control first; staged pancreatoduodenectomy only for unreconstructable injury in a stabilised patient |

In haemodynamically unstable patients the principles of damage control apply: stop bleeding, control contamination, pack, drain widely and leave definitive reconstruction for a planned return. Pancreatoduodenectomy is rarely needed for trauma and carries high mortality in this setting. Stable children with blunt injury, including some with duct injury, are often managed non-operatively or endoscopically, accepting a higher rate of pseudocyst formation that is then treated electively.`,
        },
      ],
    },
    {
      title: 'Operative Technique: Pancreatoduodenectomy',
      content: `Pancreatoduodenectomy (the Whipple procedure, after Allen Whipple who popularised it in the 1930s and 1940s; first described by Kausch) removes the pancreatic head and uncinate process, the duodenum, the distal bile duct with the gallbladder, the proximal jejunum and, in the classic form, the gastric antrum. The pylorus-preserving modification (Traverso–Longmire) keeps the stomach and the first 2–3 cm of duodenum. Randomised trials show no consistent difference in survival or major complications between the two, and the choice is largely surgeon preference. In high-volume centres mortality is under about 3–5%, but morbidity remains in the region of 30–50%.`,
      subsections: [
        {
          title: 'Preoperative preparation',
          content: `- **Biliary drainage**: the DROP trial (van der Gaag and colleagues, 2010) showed that routine preoperative biliary drainage increased complications compared with early surgery. Drainage is therefore reserved for cholangitis, very high bilirubin (commonly quoted thresholds are around 250 µmol/L), severe pruritus, renal impairment, planned neoadjuvant therapy, or expected delay to surgery. In our setting delay is common, so many patients are stented; when they are, a metal stent is preferred.
- **Coagulation**: correct prolonged INR with vitamin K (10 mg intravenously daily for several days) and check before surgery.
- **Nutrition**: screen for malnutrition; give oral nutritional supplements or enteral feeding for 7–14 days if severely malnourished.
- **Renal protection** in jaundiced patients: adequate hydration before and during surgery to reduce the risk of hepatorenal impairment.
- **Fitness**: cardiorespiratory assessment, glycaemic control, thromboprophylaxis plan, cross-matched blood, ICU or high-dependency bed.
- **Antibiotic prophylaxis** at induction, chosen to cover biliary organisms, particularly when a stent is present (bile is then usually colonised).
- **Consent** covering the possibility of finding unresectable disease and performing a bypass instead.`,
        },
        {
          title: 'Steps of the resection',
          content: `1. **Assessment of resectability**: laparoscopy or careful laparotomy, examining the liver, peritoneum, root of the mesentery and para-aortic nodes. Distant disease usually means abandoning resection in favour of bypass.
2. **Kocher manoeuvre**: mobilise the duodenum and head off the IVC and aorta to the left renal vein, and palpate the relationship of the tumour to the SMA.
3. **Infra-pancreatic exposure of the SMV**: open the lesser sac, follow the middle colic vein or gastrocolic trunk to the SMV below the neck.
4. **Portal dissection**: cholecystectomy, division of the common hepatic duct above the cystic duct junction, identification of the common hepatic artery, test clamping and ligation of the GDA, and exposure of the portal vein above the neck.
5. **Tunnel** under the pancreatic neck along the anterior surface of the SMV and portal vein (an avascular plane in most patients).
6. **Division of the stomach** (antrectomy) or the duodenum 2–3 cm beyond the pylorus, and division of the jejunum about 10–15 cm beyond the duodenojejunal flexure, passing it under the mesenteric vessels.
7. **Division of the pancreatic neck**, with frozen section of the pancreatic and bile duct margins where available.
8. **Uncinate dissection**: separate the specimen from the right side of the SMV and portal vein, ligating small venous branches, and then from the SMA, clearing the tissue along the right side of the artery (the SMA margin). Venous resection and reconstruction is performed here if the tumour is adherent to the vein.
9. **Specimen orientation and inking** of the margins for the pathologist.`,
        },
        {
          title: 'Reconstruction',
          content: `The classic Child reconstruction brings a single jejunal limb to the right through the transverse mesocolon, with anastomoses in this order:
1. **Pancreaticojejunostomy** (end-to-side duct-to-mucosa, or invagination) or **pancreaticogastrostomy** into the posterior gastric wall. Randomised trials have not established clear superiority of either technique or of duct-to-mucosa over invagination, and surgeons should use the method they perform best. Internal or external duct stents are used selectively.
2. **Hepaticojejunostomy**, end-to-side, single layer of absorbable sutures, about 10 cm downstream.
3. **Gastrojejunostomy or duodenojejunostomy**, often antecolic, further downstream.

Drains are placed near the pancreatic and biliary anastomoses in most centres; drain amylase measured around the first and third postoperative days predicts fistula and guides early removal. The Fistula Risk Score (Callery and colleagues, 2013) combines soft gland texture, high-risk pathology (anything other than adenocarcinoma or chronic pancreatitis), a narrow pancreatic duct (points rise progressively as the duct falls below 5 mm) and intraoperative blood loss (points rise above 400 mL, with the most above 1,000 mL); the total runs from 0 to 10, and a high score identifies patients who benefit from closer monitoring and mitigation strategies.`,
        },
      ],
    },
    {
      title: 'Other Pancreatic Operations',
      content: `Not every pancreatic lesion needs a Whipple operation. The surgeon chooses the least extensive operation that achieves the oncological or symptomatic goal, preserving parenchyma (and therefore exocrine and endocrine function) when it is safe to do so. Laparoscopic and robotic approaches are now established for distal pancreatectomy and are used in selected centres for pancreatoduodenectomy; the LEOPARD trial suggested shorter time to functional recovery with laparoscopic distal pancreatectomy, but minimally invasive pancreatoduodenectomy should be done only within structured programmes.`,
      subsections: [
        {
          title: 'Distal pancreatectomy',
          content: `Distal pancreatectomy removes the body and tail to the left of the SMV and portal vein. For benign or low-grade lesions the spleen may be preserved, either by dissecting the splenic artery and vein off the pancreas (Kimura technique) or by dividing them and relying on the short gastric and left gastroepiploic vessels (Warshaw technique). For adenocarcinoma, **splenectomy with en-bloc lymphadenectomy** is standard; radical antegrade modular pancreatosplenectomy (RAMPS) dissects from right to left and includes the left adrenal or Gerota fascia when needed to achieve a clear posterior margin.

Stump closure is by stapler or suture. The DISPACT trial found no difference in fistula rate between stapled and hand-sewn closure, and postoperative pancreatic fistula after distal pancreatectomy occurs in roughly a quarter of patients in many series, though most fistulas are minor. Patients undergoing splenectomy need vaccination against pneumococcus, Haemophilus influenzae type b and meningococcus, ideally at least 2 weeks before elective surgery or about 2 weeks after emergency surgery, plus advice on antibiotic prophylaxis and malaria protection, which is especially important in West Africa.`,
        },
        {
          title: 'Central pancreatectomy and enucleation',
          content: `**Central (middle) pancreatectomy** removes a segment of the neck or proximal body for small benign or low-grade lesions, closing the head stump and draining the distal remnant into a Roux loop or the stomach. It preserves endocrine function at the cost of a higher fistula rate, because there are two cut surfaces.

**Enucleation** shells out small, well-encapsulated lesions such as insulinomas and small serous or neuroendocrine tumours. It is quick and preserves parenchyma but carries a significant fistula rate, particularly when the lesion lies close to the main duct. It is unsuitable for adenocarcinoma or malignant cystic lesions, which need formal resection with nodes.`,
        },
        {
          title: 'Total pancreatectomy',
          content: `Total pancreatectomy is indicated for diffuse main-duct IPMN, multifocal tumours, positive neck margins that cannot be cleared by further resection, some hereditary syndromes, and as salvage for a catastrophic pancreatic fistula after pancreatoduodenectomy. It may also be chosen deliberately for a very high-risk gland to avoid the pancreatic anastomosis altogether. The price is lifelong insulin-dependent diabetes, often brittle, and full enzyme replacement. In our environment, where insulin supply, glucose monitoring and patient education can be inconsistent, this price must be weighed carefully and discussed honestly with the patient and family.`,
        },
        {
          title: 'Bypass procedures at laparotomy',
          content: `When a tumour is found to be unresectable at laparotomy, a thoughtful palliative operation is better than closing the abdomen:
- **Biliary bypass**: Roux-en-Y hepaticojejunostomy is the most durable option; choledochoduodenostomy is acceptable when the duodenum is free of tumour; cholecystojejunostomy is reserved for a patent, well-separated cystic duct.
- **Gastrojejunostomy**: antecolic or retrocolic, placed well away from the tumour, to treat or prevent duodenal obstruction.
- **Coeliac plexus block** with 50% alcohol injected on each side of the aorta at the level of the coeliac axis for pain control.
- **Tissue diagnosis** by core biopsy of a liver metastasis, peritoneal nodule or the tumour itself, so that chemotherapy can be offered.`,
        },
      ],
    },
    {
      title: 'Complications of Pancreatic Resection',
      content: `Complications after pancreatic surgery are common and interlinked: a pancreatic fistula leads to collection and sepsis, which causes delayed gastric emptying, and the same fistula may erode the GDA stump and cause a sentinel bleed followed by massive haemorrhage. The International Study Group of Pancreatic Surgery (ISGPS) has standardised definitions so that outcomes can be compared. Failure to rescue (death after a complication) rather than the complication rate itself is what distinguishes high-performing units.`,
      subsections: [
        {
          title: 'Postoperative pancreatic fistula',
          content: `The 2016 ISGPS update defines postoperative pancreatic fistula (POPF) as drain output of any measurable volume on or after the third postoperative day with an amylase level more than three times the upper limit of normal serum amylase, **associated with a clinically relevant condition**.

| Category | Definition | Examples of management |
|---|---|---|
| Biochemical leak | High drain amylase without clinical consequence (no longer counted as a true fistula) | Drain removed when output settles |
| Grade B | Clinically relevant: drain kept for more than 3 weeks, change in management, percutaneous or endoscopic drainage, angiographic treatment of bleeding, or infection without organ failure | Antibiotics, nutrition, image-guided drainage |
| Grade C | Reoperation, organ failure or death related to the fistula | ICU care, relaparotomy, completion pancreatectomy in extreme cases |

Risk factors are a soft gland, a small duct, high-risk pathology, high blood loss, obesity and the surgeon's experience. Management principles are controlled drainage (keep the leak going outside the body rather than into the peritoneum), treatment of sepsis, nutritional support (enteral when possible), skin protection, and patience; most controlled fistulas close. Somatostatin analogues: octreotide has shown inconsistent benefit, and pasireotide (900 µg subcutaneously twice daily, started just before surgery and continued for 7 days, as in the Allen trial of 2014) reduced clinically significant fistula in one large trial but has not been universally adopted. Guidelines therefore differ.`,
        },
        {
          title: 'Delayed gastric emptying',
          content: `Delayed gastric emptying (DGE) is, with pancreatic fistula, one of the two commonest complications after pancreatoduodenectomy. ISGPS grades it by the duration of nasogastric decompression and the day solids are tolerated:

| Grade | Nasogastric tube required | Unable to tolerate solid oral intake by |
|---|---|---|
| A | 4–7 days, or reinserted after the third postoperative day | Seventh postoperative day |
| B | 8–14 days, or reinserted after the seventh postoperative day | Fourteenth postoperative day |
| C | Over 14 days, or reinserted after the fourteenth postoperative day | Twenty-first postoperative day |

DGE is often secondary to an intra-abdominal collection or fistula, which must be sought by CT. Treatment is nasogastric decompression, correction of electrolytes, enteral feeding beyond the stomach (nasojejunal tube or feeding jejunostomy) if prolonged, and prokinetics such as erythromycin or metoclopramide.`,
        },
        {
          title: 'Post-pancreatectomy haemorrhage',
          content: `The ISGPS definition (Wente and colleagues, 2007) classifies post-pancreatectomy haemorrhage (PPH) by timing (early, within 24 hours; late, after 24 hours), location (intraluminal or extraluminal) and severity (mild or severe), producing grades A, B and C.

- **Early haemorrhage** is usually technical (a slipped ligature, an inadequately secured vessel or bleeding from the pancreatic cut surface or anastomosis) and often needs return to theatre.
- **Late haemorrhage**, typically after the first week, is usually caused by a fistula eroding the GDA stump or another visceral artery, forming a pseudoaneurysm. It carries a high mortality.
- A **sentinel bleed** (a small amount of blood in the drain, nasogastric tube or stool) precedes massive haemorrhage in many patients and must prompt immediate CT angiography.
- **Angiographic embolisation or covered stent placement** is the first-line treatment for late arterial bleeding in a stable patient; relaparotomy is needed when angiography is unavailable or fails.`,
        },
        {
          title: 'Other complications and late sequelae',
          content: `| Complication | Comment |
|---|---|
| Bile leak | Less common than POPF; usually managed by drainage; percutaneous transhepatic drainage if persistent |
| Intra-abdominal abscess | Often secondary to fistula; percutaneous drainage plus antibiotics |
| Chyle leak | Milky drain fluid with high triglycerides after extensive lymphadenectomy; low-fat or medium-chain triglyceride diet |
| Wound infection and dehiscence | More common after preoperative stenting and in malnourished patients |
| Marginal ulcer | At the gastrojejunostomy; proton pump inhibitor |
| Exocrine insufficiency | Common after pancreatoduodenectomy; enzyme replacement |
| New-onset or worsened diabetes | More common after distal and total pancreatectomy |
| Anastomotic stricture | Late hepaticojejunostomy stricture causes cholangitis; percutaneous dilatation or revision |
| Recurrent cancer | Most recurrences occur within 2 years; local or hepatic |`,
        },
      ],
    },
    {
      title: 'Special Groups and Resource-Limited Practice',
      content: `Pancreatic disease and its surgery look different at the extremes of age and in pregnancy, and the risks and benefits must be weighed for each group. The same is true of the setting: an operation that is safe in a fully equipped high-volume unit may be reckless where interventional radiology, critical care or reliable insulin supply are lacking.`,
      subsections: [
        {
          title: 'Children',
          content: `- **Annular pancreas** and other causes of neonatal duodenal obstruction present with bilious or non-bilious vomiting and a double bubble on plain radiograph; treat with duodenoduodenostomy (diamond anastomosis), never by dividing the pancreatic ring, which causes fistula and pancreatitis.
- **Trauma** from bicycle handlebars, falls and child abuse is the commonest reason for pancreatic intervention in childhood; non-operative or endoscopic management succeeds more often than in adults.
- **Acute pancreatitis** in children follows trauma, drugs, viral infection, biliary disease and congenital anomalies such as choledochal cyst.
- **Tumours**: solid pseudopapillary neoplasm in adolescent girls, and pancreatoblastoma in young children; both are treated by resection with good outcomes.
- **Congenital hyperinsulinism** causes severe neonatal hypoglycaemia; focal forms are cured by limited resection, whereas diffuse forms may need near-total pancreatectomy if medical treatment fails.`,
        },
        {
          title: 'The elderly',
          content: `Age alone is not a contraindication to pancreatic resection. Carefully selected fit patients in their seventies and early eighties can undergo pancreatoduodenectomy with acceptable mortality, though with higher morbidity and slower recovery. The decision should rest on physiological fitness (performance status, frailty scales, cardiopulmonary reserve, nutrition and cognition) rather than chronological age. Older patients are less likely to tolerate adjuvant FOLFIRINOX, and for them the expected survival benefit of a major operation must be weighed against quality of remaining life. Endoscopic palliation is often the kinder choice for advanced disease in frail elderly patients.`,
        },
        {
          title: 'Pregnancy',
          content: `Acute pancreatitis in pregnancy is uncommon and is most often due to gallstones, followed by hypertriglyceridaemia (worsened by the physiological rise in lipids in late pregnancy). Management is supportive, with attention to fetal monitoring. Ultrasound and MRCP (without gadolinium) are the imaging tests of choice; ERCP with fetal shielding is used for cholangitis or persistent bile duct stones. Laparoscopic cholecystectomy is safest in the second trimester, and recurrent gallstone pancreatitis during pregnancy carries significant fetal risk, so cholecystectomy should not be deferred until after delivery without good reason. Pancreatic neoplasms in pregnancy are rare; solid pseudopapillary neoplasms and mucinous cystic neoplasms may enlarge and occasionally rupture, and timing of resection requires joint surgical and obstetric planning.`,
        },
        {
          title: 'Resource-limited settings: the context',
          content: `Many of the tools that make modern pancreatic surgery safe (EUS, interventional radiology, ERCP on demand, metal stents, critical care, total parenteral nutrition and frozen section) are unevenly available in Nigeria and much of sub-Saharan Africa. Costs are frequently borne by patients and families. Pancreatoduodenectomy is performed in a small number of Nigerian teaching hospitals, and good outcomes depend on a team rather than a single surgeon. The principles that follow help translate international guidance into safe local practice.`,
        },
        {
          title: 'Resource-limited settings: adapting the pathway',
          content: `- **Centralise complex resections** to centres with an experienced team, theatre, anaesthesia, ICU, radiology and blood bank. Pancreatoduodenectomy is not an operation to attempt occasionally; outcomes improve with volume.
- **Stage carefully with what is available**: a good-quality contrast CT is the minimum before attempting resection. Without it, many patients undergo futile laparotomy.
- **Treat jaundice pragmatically**: where ERCP is unavailable or a metal stent is unaffordable, surgical biliary and gastric bypass gives durable palliation and remains a legitimate first choice.
- **Pseudocysts**: open cystogastrostomy with wall biopsy is safe and effective when endoscopic drainage is not available.
- **Necrotising pancreatitis**: even without interventional radiology, the principle of delay holds. Support the patient, give antibiotics when infection is suspected, wait for demarcation and then perform a limited debridement with drainage rather than an early, bloody necrosectomy.
- **Nutrition**: enteral nutrition through a nasojejunal tube or surgical feeding jejunostomy placed at laparotomy is cheaper and safer than parenteral nutrition, which is often unavailable.
- **Fistula management**: a well-placed drain, careful fluid and electrolyte replacement, skin care and enteral feeding allow most fistulas to close without expensive drugs.
- **Insulin and enzymes after resection**: confirm that the patient can obtain and afford them before choosing an operation that will create dependence on them.`,
        },
        {
          title: 'Resource-limited settings: late presentation',
          content: `Late presentation is common, often after visits to patent medicine vendors and traditional healers and treatment for presumed hepatitis or malaria. Teaching junior colleagues and primary care workers that painless jaundice in an adult is a surgical emergency of diagnosis can shorten this delay. When cure is not possible, honest and culturally sensitive discussion of prognosis with the patient and family, early involvement of palliative care and effective pain control are central to good surgical care. Avoid a futile major operation whose cost may impoverish the family without changing the outcome.`,
        },
      ],
    },
  ],

  keyPoints: [
    'The pancreatic neck lies anterior to the SMV and portal vein confluence; the head shares its blood supply with the duodenum, so a standard head resection also removes the duodenum',
    'A replaced right hepatic artery from the SMA and coeliac axis stenosis must be identified on preoperative CT; the GDA is test-clamped before ligation',
    'Most acute pancreatitis needs no operation; intervention is mainly for infected necrosis, symptomatic collections and complications, and should be delayed until collections wall off (about 4 weeks)',
    'The step-up approach (drainage first, then minimally invasive or endoscopic necrosectomy) has replaced primary open necrosectomy for infected necrosis',
    'Cholecystectomy should be done during the same admission after mild gallstone pancreatitis',
    'Pseudocyst drainage is driven by symptoms and complications rather than size alone; internal drainage needs a mature wall, and a cystic neoplasm must never be drained',
    'In chronic pancreatitis, a dilated duct without a head mass suits lateral pancreaticojejunostomy; a head mass calls for a Frey, Beger or Whipple procedure',
    'Pancreas-protocol CT, ideally before any stent, decides resectability by the degree of arterial and venous contact; venous involvement can be reconstructed, arterial encasement usually cannot',
    'Surgery alone rarely cures pancreatic cancer; adjuvant chemotherapy (modified FOLFIRINOX in fit patients) is part of curative treatment',
    'Routine preoperative biliary drainage increases complications; drain only for cholangitis, very high bilirubin, neoadjuvant therapy or expected delay',
    'Mucinous cystic neoplasm, main-duct IPMN and IPMN with high-risk stigmata should be resected in fit patients; serous cystadenoma usually needs no surgery',
    'Postoperative pancreatic fistula is defined by ISGPS as drain amylase over three times the serum upper limit on or after the third day with clinical consequence; a sentinel bleed demands immediate CT angiography',
  ],

  examTips: [
    'When asked about painless obstructive jaundice, list the periampullary cancers and state that they differ in prognosis even though the operation is the same',
    'Quote the revised Atlanta classification accurately: three severity grades and four collection types separated by necrosis and the 4-week time point',
    'For resectability questions, separate arterial from venous involvement and name the vessels (coeliac axis, SMA, common hepatic artery, SMV, portal vein)',
    'In viva questions on the Whipple operation, describe the structures removed, the three anastomoses in order and the commonest complications with their ISGPS definitions',
    'Remember that CA 19-9 levels are falsely high in biliary obstruction and undetectable in Lewis antigen-negative patients; examiners like this limitation',
    'For pseudocysts, examiners expect the modern answer (symptoms and complications) as well as the traditional 6 cm and 6 week rule, with the reason it has changed',
    'Know the gastrinoma triangle boundaries and the Whipple triad of insulinoma; these are favourite short-answer questions',
  ],

  clinicalPearls: [
    'A palpable gallbladder in a jaundiced elderly patient is pancreatic or periampullary cancer until proved otherwise',
    'New-onset diabetes in a thin patient over 50 years with weight loss should prompt imaging of the pancreas',
    'Order the pancreas-protocol CT before the ERCP stent: stent inflammation blurs the fat planes around the SMA and SMV',
    'A small bleed into the drain a week after a Whipple operation is a warning from a pseudoaneurysm, not reassurance; get CT angiography that day',
    'Never internally drain a cyst without a clear history of pancreatitis; biopsy the wall at every surgical cystogastrostomy',
    'If the patient with infected necrosis is stable on antibiotics, time is your friend; the longer you wait, the safer the necrosectomy',
    'Feel the hepatic artery pulse while the GDA is clamped; if it disappears, suspect coeliac stenosis and do not ligate',
    'After splenectomy in West Africa, vaccination alone is not enough: counsel on malaria prophylaxis and early treatment of fever',
  ],

  commonMistakes: [
    'Performing early open necrosectomy in the first two weeks of severe acute pancreatitis because the patient is sick, rather than resuscitating and waiting for demarcation',
    'Discharging a patient after mild gallstone pancreatitis without cholecystectomy, leading to a recurrent and sometimes fatal attack',
    'Draining a mucinous cystic neoplasm as a pseudocyst, converting a curable lesion into disseminated disease',
    'Interpreting a raised CA 19-9 in a deeply jaundiced patient as proof of cancer, or a normal value as excluding it',
    'Stenting every jaundiced patient before surgery as routine, increasing infective complications when early resection was possible',
    'Dividing an annular pancreas in a neonate instead of bypassing the obstruction with duodenoduodenostomy',
    'Ignoring a sentinel bleed or treating late haemorrhage with transfusion alone when angiographic embolisation or relaparotomy is needed',
    'Choosing total pancreatectomy without confirming that the patient can obtain and manage insulin and enzyme replacement',
  ],

  references: [
    'Williams NS, O\'Connell PR, McCaskie AW, editors. Bailey and Love\'s Short Practice of Surgery. 28th ed. Boca Raton: CRC Press; 2023. Chapter on the pancreas.',
    'Townsend CM, Beauchamp RD, Evers BM, Mattox KL, editors. Sabiston Textbook of Surgery: The Biological Basis of Modern Surgical Practice. 21st ed. Philadelphia: Elsevier; 2022. Chapters on exocrine pancreas and endocrine pancreas.',
    'Banks PA, Bollen TL, Dervenis C, et al. Classification of acute pancreatitis 2012: revision of the Atlanta classification and definitions by international consensus. Gut. 2013;62(1):102–111.',
    'Working Group IAP/APA Acute Pancreatitis Guidelines. IAP/APA evidence-based guidelines for the management of acute pancreatitis. Pancreatology. 2013;13(4 Suppl 2):e1–e15.',
    'de-Madaria E, Buxbaum JL, Maisonneuve P, et al. Aggressive or moderate fluid resuscitation in acute pancreatitis. N Engl J Med. 2022;387(11):989–1000.',
    'Schepers NJ, Hallensleben NDL, Besselink MG, et al. Urgent endoscopic retrograde cholangiopancreatography with sphincterotomy versus conservative treatment in predicted severe acute gallstone pancreatitis (APEC): a multicentre randomised controlled trial. Lancet. 2020;396(10245):167–176.',
    'Allen PJ, Gönen M, Brennan MF, et al. Pasireotide for postoperative pancreatic fistula. N Engl J Med. 2014;370(21):2014–2022.',
    'van Santvoort HC, Besselink MG, Bakker OJ, et al. A step-up approach or open necrosectomy for necrotizing pancreatitis. N Engl J Med. 2010;362(16):1491–1502.',
    'van Brunschot S, van Grinsven J, van Santvoort HC, et al. Endoscopic or surgical step-up approach for infected necrotising pancreatitis: a multicentre randomised trial. Lancet. 2018;391(10115):51–58.',
    'da Costa DW, Bouwense SA, Schepers NJ, et al. Same-admission versus interval cholecystectomy for mild gallstone pancreatitis (PONCHO): a multicentre randomised controlled trial. Lancet. 2015;386(10000):1261–1268.',
    'Cahen DL, Gouma DJ, Nio Y, et al. Endoscopic versus surgical drainage of the pancreatic duct in chronic pancreatitis. N Engl J Med. 2007;356(7):676–684.',
    'Issa Y, Kempeneers MA, Bruno MJ, et al. Effect of early surgery vs endoscopy-first approach on pain in patients with chronic pancreatitis: the ESCAPE randomized clinical trial. JAMA. 2020;323(3):237–247.',
    'van der Gaag NA, Rauws EA, van Eijck CH, et al. Preoperative biliary drainage for cancer of the head of the pancreas. N Engl J Med. 2010;362(2):129–137.',
    'Conroy T, Hammel P, Hebbar M, et al. FOLFIRINOX or gemcitabine as adjuvant therapy for pancreatic cancer. N Engl J Med. 2018;379(25):2395–2406.',
    'Neoptolemos JP, Palmer DH, Ghaneh P, et al. Comparison of adjuvant gemcitabine and capecitabine with gemcitabine monotherapy in patients with resected pancreatic cancer (ESPAC-4): a multicentre, open-label, randomised, phase 3 trial. Lancet. 2017;389(10073):1011–1024.',
    'National Comprehensive Cancer Network. NCCN Clinical Practice Guidelines in Oncology: Pancreatic Adenocarcinoma. Current version, available at nccn.org.',
    'Tanaka M, Fernandez-del Castillo C, Kamisawa T, et al. Revisions of international consensus Fukuoka guidelines for the management of IPMN of the pancreas. Pancreatology. 2017;17(5):738–753.',
    'European Study Group on Cystic Tumours of the Pancreas. European evidence-based guidelines on pancreatic cystic neoplasms. Gut. 2018;67(5):789–804.',
    'Bassi C, Marchegiani G, Dervenis C, et al. The 2016 update of the International Study Group (ISGPS) definition and grading of postoperative pancreatic fistula: 11 years after. Surgery. 2017;161(3):584–591.',
    'Wente MN, Bassi C, Dervenis C, et al. Delayed gastric emptying (DGE) after pancreatic surgery: a suggested definition by the International Study Group of Pancreatic Surgery (ISGPS). Surgery. 2007;142(5):761–768.',
    'Wente MN, Veit JA, Bassi C, et al. Postpancreatectomy hemorrhage (PPH): an International Study Group of Pancreatic Surgery (ISGPS) definition. Surgery. 2007;142(1):20–25.',
    'Callery MP, Pratt WB, Kent TS, Chaikof EL, Vollmer CM. A prospectively validated clinical risk score accurately predicts pancreatic fistula after pancreatoduodenectomy. J Am Coll Surg. 2013;216(1):1–14.',
    'Varadarajulu S, Bang JY, Sutton BS, Trevino JM, Christein JD, Wilcox CM. Equal efficacy of endoscopic and surgical cystogastrostomy for pancreatic pseudocyst drainage in a randomized trial. Gastroenterology. 2013;145(3):583–590.',
  ],

  selfAssessment: [
    {
      id: 'q1',
      question: `A 64-year-old man presents with 6 weeks of painless progressive jaundice, pruritus, pale stools and 8 kg weight loss. A non-tender gallbladder is palpable. Ultrasound shows dilated intra- and extrahepatic ducts with no gallstones. What is the most appropriate next investigation?`,
      options: [
        `ERCP with insertion of a plastic biliary stent`,
        `Pancreas-protocol contrast-enhanced CT of the abdomen`,
        `Serum CA 19-9 level`,
        `Percutaneous ultrasound-guided biopsy of the pancreatic head`,
        `Diagnostic laparotomy`,
      ],
      correctAnswer: 1,
      explanation: `Painless jaundice with a palpable gallbladder suggests a periampullary malignancy. Pancreas-protocol CT is the key test for diagnosis and staging (vascular involvement, liver and peritoneal disease) and should be done before any stent, because stent-related inflammation blurs tissue planes and impairs assessment of resectability. CA 19-9 levels are falsely raised by biliary obstruction and do not stage the tumour. Percutaneous biopsy risks tumour seeding and is not required before resection of a typical lesion. Laparotomy without staging risks a futile operation.`,
    },
    {
      id: 'q2',
      question: `A 45-year-old woman with severe gallstone pancreatitis is in the ICU on day 9. She remains febrile with rising CRP, and CT shows a large heterogeneous peripancreatic collection containing gas, without a well-defined wall. She is haemodynamically stable on intravenous antibiotics. What is the best management now?`,
      options: [
        `Immediate open necrosectomy with closed lavage`,
        `Urgent ERCP and sphincterotomy`,
        `Stop antibiotics and repeat CT in 2 weeks`,
        `Continue antibiotics and organ support, postponing drainage until the collection walls off if she remains stable`,
        `Immediate laparoscopic cholecystectomy`,
      ],
      correctAnswer: 3,
      explanation: `Gas in an acute necrotic collection indicates infected necrosis. In a stable patient, current guidance is to continue antibiotics and supportive care and to delay intervention, ideally to about 4 weeks, when the collection is walled off, then use a step-up approach. Early open necrosectomy carries high mortality because necrosis is not demarcated. ERCP is indicated for cholangitis or persistent biliary obstruction, not infected necrosis. Stopping antibiotics is unsafe. Cholecystectomy is deferred after necrotising pancreatitis.`,
    },
    {
      id: 'q3',
      question: `A 38-year-old man recovers from mild acute gallstone pancreatitis. By day 4 his pain has settled, he is eating and his liver tests are normalising. Ultrasound confirms gallstones and a normal-calibre bile duct. What is the best definitive plan?`,
      options: [
        `Laparoscopic cholecystectomy during the same admission`,
        `Discharge with elective cholecystectomy after 3 months`,
        `ERCP and sphincterotomy, avoiding cholecystectomy`,
        `Ursodeoxycholic acid for 6 months`,
        `Discharge with advice to avoid fatty food and review if symptoms recur`,
      ],
      correctAnswer: 0,
      explanation: `After mild gallstone pancreatitis, same-admission cholecystectomy is recommended. The PONCHO trial showed that it reduced readmission for recurrent gallstone-related complications, including pancreatitis, compared with interval cholecystectomy, without increasing difficulty. Delaying for months risks recurrent, potentially severe attacks. Sphincterotomy alone is reserved for patients unfit for surgery. Ursodeoxycholic acid and dietary advice do not prevent recurrence. Necrotising pancreatitis is the exception in which cholecystectomy is deferred.`,
    },
    {
      id: 'q4',
      question: `A 50-year-old man had severe alcohol-related pancreatitis 10 weeks ago. He now has early satiety, vomiting after meals and weight loss. CT shows a 12 cm unilocular thin-walled collection without solid debris, abutting the posterior gastric wall, and no pseudoaneurysm. What is the most appropriate treatment?`,
      options: [
        `Observation with repeat CT in 6 months`,
        `Percutaneous external drainage under CT guidance`,
        `Distal pancreatectomy and splenectomy`,
        `Total pancreatectomy`,
        `Internal drainage by endoscopic or surgical cystogastrostomy`,
      ],
      correctAnswer: 4,
      explanation: `This is a mature, symptomatic pseudocyst adherent to the stomach, causing gastric outlet symptoms. Internal drainage into the stomach is the treatment of choice; endoscopic and surgical cystogastrostomy have similar success, with endoscopy giving shorter stay where available. Observation is inappropriate because he is symptomatic. Percutaneous external drainage risks a persistent external fistula and is reserved for infected immature collections or unfit patients. Resection is unnecessary for a pseudocyst of this type.`,
    },
    {
      id: 'q5',
      question: `A 42-year-old woman has a 4 cm septated cystic lesion in the tail of the pancreas with peripheral eggshell calcification, found on CT for abdominal discomfort. There is no history of pancreatitis and the cyst does not communicate with the main duct. EUS aspiration shows viscous fluid with a CEA of 650 ng/mL. What is the best management?`,
      options: [
        `Endoscopic cystogastrostomy`,
        `Surveillance MRI every 2 years`,
        `Distal pancreatectomy`,
        `Pancreatoduodenectomy`,
        `Percutaneous aspiration until dry`,
      ],
      correctAnswer: 2,
      explanation: `A septated tail cyst in a middle-aged woman with peripheral calcification, no duct communication and mucinous high-CEA fluid is a mucinous cystic neoplasm, which has malignant potential and should be resected in a fit patient. A tail lesion is removed by distal pancreatectomy, often laparoscopically. Draining it as if it were a pseudocyst risks dissemination. Surveillance is appropriate for small branch-duct IPMN or serous cystadenoma, not MCN. Pancreatoduodenectomy is for head lesions.`,
    },
    {
      id: 'q6',
      question: `A 60-year-old man has a 3 cm pancreatic head adenocarcinoma on protocol CT. The tumour abuts the SMV over 120 degrees without contour irregularity; there is a clear fat plane around the SMA, coeliac axis and common hepatic artery, and no metastases. How should this tumour be classified?`,
      options: [
        `Resectable`,
        `Borderline resectable`,
        `Locally advanced`,
        `Metastatic`,
        `Unresectable because of venous involvement`,
      ],
      correctAnswer: 0,
      explanation: `By NCCN criteria, a tumour with no arterial contact and venous contact of 180 degrees or less without contour irregularity is resectable. Borderline resectability would require venous contact over 180 degrees, contour irregularity or thrombosis that is reconstructable, or limited arterial contact. Locally advanced disease involves more than 180 degrees of SMA or coeliac contact or unreconstructable veins. Venous involvement alone does not preclude resection, because the SMV and portal vein can be resected and reconstructed.`,
    },
    {
      id: 'q7',
      question: `During a pancreatoduodenectomy, the surgeon test-clamps the gastroduodenal artery and the pulse in the proper hepatic artery disappears. What is the most likely explanation?`,
      options: [
        `A replaced right hepatic artery arising from the SMA`,
        `Thrombosis of the portal vein`,
        `Spasm of the splenic artery`,
        `Stenosis of the coeliac axis with liver perfusion dependent on retrograde GDA flow`,
        `Injury to the middle colic artery`,
      ],
      correctAnswer: 3,
      explanation: `If the coeliac axis is stenosed (by median arcuate ligament compression or atheroma), the liver is perfused through SMA collaterals via the pancreaticoduodenal arcades and retrograde flow in the GDA. Clamping the GDA therefore abolishes the hepatic artery pulse, and ligation could infarct the liver. A replaced right hepatic artery arises from the SMA and would not lose its pulse with GDA clamping. Portal vein thrombosis and splenic or middle colic problems do not abolish the hepatic arterial pulse.`,
    },
    {
      id: 'q8',
      question: `A 58-year-old woman with a resectable pancreatic head cancer has a bilirubin of 140 µmol/L, no fever and normal renal function. Surgery can be scheduled within 1 week in a unit with an available theatre and ICU bed. What is the best management of her jaundice?`,
      options: [
        `Routine ERCP with plastic stent before surgery`,
        `Proceed to early resection without preoperative biliary drainage`,
        `Percutaneous transhepatic biliary drainage for 6 weeks before surgery`,
        `Cholecystostomy before surgery`,
        `Delay surgery until bilirubin normalises with oral ursodeoxycholic acid`,
      ],
      correctAnswer: 1,
      explanation: `The DROP trial showed that routine preoperative biliary drainage increased serious complications compared with early surgery in patients with pancreatic head cancer and moderate jaundice. With no cholangitis, modest bilirubin and surgery available soon, early resection is preferred. Drainage is reserved for cholangitis, very high bilirubin, neoadjuvant therapy or expected delay. Percutaneous drainage and cholecystostomy add morbidity, and ursodeoxycholic acid does not relieve malignant obstruction.`,
    },
    {
      id: 'q9',
      question: `A 55-year-old man is jaundiced from a pancreatic head mass. His CA 19-9 level is 1,800 U/mL with a bilirubin of 320 µmol/L. Which statement best describes how this result should be interpreted?`,
      options: [
        `It confirms the diagnosis of adenocarcinoma and biopsy is unnecessary`,
        `It proves the presence of liver metastases`,
        `It excludes chronic pancreatitis as the cause of the mass`,
        `It indicates that the tumour is unresectable`,
        `It may be partly due to biliary obstruction and should be repeated after drainage`,
      ],
      correctAnswer: 4,
      explanation: `CA 19-9 rises in benign biliary obstruction and cholangitis as well as malignancy, so in a deeply jaundiced patient the value should be reassessed after biliary decompression. It supports, but does not confirm, a diagnosis of adenocarcinoma and cannot exclude chronic pancreatitis. A very high level after decompression suggests occult metastatic disease and may prompt staging laparoscopy, but it does not prove metastases or unresectability by itself. Staging still depends on imaging.`,
    },
    {
      id: 'q10',
      question: `A 40-year-old man with chronic alcohol-related pancreatitis has intractable pain despite abstinence and optimal analgesia. MRCP shows a main pancreatic duct dilated to 10 mm with multiple intraductal stones and strictures; the head is not enlarged and there is no suspicion of malignancy. Which operation is most appropriate?`,
      options: [
        `Total pancreatectomy with islet autotransplantation`,
        `Pancreatoduodenectomy`,
        `Lateral pancreaticojejunostomy (Partington–Rochelle)`,
        `Distal pancreatectomy`,
        `Coeliac plexus neurolysis alone`,
      ],
      correctAnswer: 2,
      explanation: `A dilated main duct (about 7 mm or more) without a head mass is the classic indication for lateral pancreaticojejunostomy, which decompresses the duct along its length into a Roux loop and gives good pain relief with low morbidity. Pancreatoduodenectomy or the Frey and Beger procedures are preferred when there is an inflammatory head mass. Total pancreatectomy is reserved for diffuse small-duct disease or failed surgery. Distal pancreatectomy treats tail disease only. Neurolysis gives temporary relief.`,
    },
    {
      id: 'q11',
      question: `A 47-year-old woman has a 1.5 cm well-circumscribed tumour in the body of the pancreas, 8 mm from the main duct on intraoperative ultrasound. She had episodes of confusion and sweating relieved by eating, a glucose of 2.1 mmol/L with inappropriately high insulin and C-peptide on a supervised fast, and a negative sulfonylurea screen. What is the most appropriate operation?`,
      options: [
        `Distal pancreatectomy with splenectomy and lymphadenectomy`,
        `Enucleation of the tumour`,
        `Total pancreatectomy`,
        `Pancreatoduodenectomy`,
        `Biopsy only and start octreotide`,
      ],
      correctAnswer: 1,
      explanation: `This is an insulinoma: Whipple triad with endogenous hyperinsulinism and a negative sulfonylurea screen. About 90% are benign, solitary and small, and enucleation is curative when the tumour lies a safe distance from the main duct, as here. Formal distal or head resections are reserved for tumours close to the duct, suspected malignancy or larger lesions. Total pancreatectomy is excessive. Octreotide may worsen hypoglycaemia in some patients and is not definitive treatment.`,
    },
    {
      id: 'q12',
      question: `A 52-year-old man has recurrent duodenal ulcers despite eradication of H. pylori, with chronic diarrhoea and oesophagitis. Fasting gastrin is markedly raised with an acid gastric pH while off proton pump inhibitors. His brother had parathyroid surgery. Where is the tumour most likely to be found?`,
      options: [
        `Within the gastrinoma triangle, often in the duodenal wall`,
        `In the tail of the pancreas near the splenic hilum`,
        `In the gastric fundus`,
        `In the left adrenal gland`,
        `In the terminal ileum`,
      ],
      correctAnswer: 0,
      explanation: `Refractory peptic ulceration with diarrhoea and a raised fasting gastrin with acid pH indicates Zollinger–Ellison syndrome, and the family history suggests MEN1. Most gastrinomas lie within the gastrinoma triangle, bounded by the cystic duct and common bile duct junction, the second and third parts of the duodenum and the pancreatic neck and body; many are small duodenal wall tumours, particularly in MEN1. Tail, gastric fundal, adrenal and ileal locations are much less likely.`,
    },
    {
      id: 'q13',
      question: `On the fifth day after pancreatoduodenectomy for a soft gland with a 2 mm duct, a 63-year-old man has a temperature of 38.6 °C and turbid drain fluid. Drain amylase is ten times the serum upper limit of normal. CT shows an undrained collection near the pancreaticojejunostomy, which is drained percutaneously. He has no organ failure. How is this fistula graded under ISGPS 2016?`,
      options: [
        `Biochemical leak`,
        `Grade A fistula`,
        `Grade C fistula`,
        `Not a fistula because the drain was placed after surgery`,
        `Grade B fistula`,
      ],
      correctAnswer: 4,
      explanation: `High drain amylase after the third day with clinical consequences that change management, such as infection and percutaneous drainage but without organ failure, reoperation or death, is a grade B fistula. A biochemical leak (the former grade A) has no clinical impact. Grade C requires organ failure, reoperation or death attributable to the fistula. The soft gland and small duct are recognised risk factors that raise the Fistula Risk Score.`,
    },
    {
      id: 'q14',
      question: `On the ninth day after pancreatoduodenectomy, a patient with a known grade B pancreatic fistula has 50 mL of fresh blood in the drain and a small haematemesis. He is now stable, with a haemoglobin drop of 1 g/dL. What is the most appropriate immediate step?`,
      options: [
        `Observe and transfuse if haemoglobin falls further`,
        `Upper endoscopy to look for a marginal ulcer`,
        `Start octreotide and tranexamic acid and repeat haemoglobin in 24 hours`,
        `Urgent CT angiography followed by angiographic embolisation or stenting`,
        `Remove the drain to allow tamponade`,
      ],
      correctAnswer: 3,
      explanation: `Late bleeding in the presence of a pancreatic fistula is a sentinel bleed until proved otherwise, typically from a pseudoaneurysm of the GDA stump or hepatic artery. It often precedes catastrophic haemorrhage. Urgent CT angiography and angiographic embolisation or covered stent placement are first-line in a stable patient, with relaparotomy if these fail or are unavailable. Observation, drug therapy or endoscopy alone delays definitive control, and removing the drain removes the warning sign.`,
    },
    {
      id: 'q15',
      question: `A 23-year-old motorcyclist sustains a blunt epigastric injury. He is stable. CT at 18 hours shows a complete transection of the pancreas to the left of the SMV, with peripancreatic fluid; the duodenum and head are intact. What is the most appropriate management?`,
      options: [
        `Non-operative management with serial amylase`,
        `Pancreatoduodenectomy`,
        `Distal pancreatectomy with or without splenic preservation`,
        `Closed suction drainage alone at laparotomy`,
        `Roux-en-Y drainage of both pancreatic ends`,
      ],
      correctAnswer: 2,
      explanation: `Distal transection with duct injury to the left of the SMV is AAST grade III. Standard treatment in a stable adult is distal pancreatectomy, with splenic preservation if the patient is stable and the vessels can be safely separated. Drainage alone suits injuries without duct disruption and, with a transected duct, leads to fistula and pseudocyst. Pancreatoduodenectomy is reserved for massive head disruption. Roux-en-Y drainage of both ends is complex and rarely indicated.`,
    },
    {
      id: 'q16',
      question: `A 2-day-old neonate has bilious vomiting and a double bubble on abdominal radiograph. At laparotomy, a ring of pancreatic tissue encircles the second part of the duodenum, which is dilated proximally. What is the correct operation?`,
      options: [
        `Division of the pancreatic ring`,
        `Gastrostomy and parenteral nutrition until the ring atrophies`,
        `Pancreatoduodenectomy`,
        `Pyloromyotomy`,
        `Duodenoduodenostomy bypassing the annulus`,
      ],
      correctAnswer: 4,
      explanation: `Annular pancreas causes duodenal obstruction and is treated by bypass, usually a diamond-shaped duodenoduodenostomy, or duodenojejunostomy if needed. The ring must never be divided, because this damages the pancreatic duct and causes fistula and pancreatitis, and associated duodenal stenosis often remains. The ring will not atrophy. Pyloromyotomy treats hypertrophic pyloric stenosis, which presents with non-bilious vomiting at a few weeks of age. Pancreatoduodenectomy is grossly excessive.`,
    },
    {
      id: 'q17',
      question: `At laparotomy for a planned pancreatoduodenectomy in a 66-year-old man, three small liver surface metastases are found, confirmed on frozen section. He is jaundiced (not yet stented) and the duodenum is narrowed but not yet obstructed. What is the best procedure?`,
      options: [
        `Roux-en-Y hepaticojejunostomy with gastrojejunostomy, biopsy and coeliac block`,
        `Proceed with pancreatoduodenectomy and wedge resection of the metastases`,
        `Close the abdomen and refer for ERCP later`,
        `Cholecystojejunostomy alone`,
        `Total pancreatectomy`,
      ],
      correctAnswer: 0,
      explanation: `Liver metastases make the cancer incurable, so resection offers no survival benefit. Having opened the abdomen in a jaundiced patient with a narrowed duodenum, a double bypass (durable Roux-en-Y hepaticojejunostomy plus gastrojejunostomy) relieves jaundice and prevents later duodenal obstruction; tissue confirmation and coeliac plexus neurolysis add value. Closing without palliation wastes the operation. Cholecystojejunostomy alone is less durable and leaves the duodenum unprotected. Total pancreatectomy is not indicated.`,
    },
    {
      id: 'q18',
      question: `A 70-year-old woman has an incidental 2.2 cm cyst in the uncinate process communicating with a 4 mm main pancreatic duct on MRCP. There are no mural nodules, the wall is thin, CA 19-9 levels are normal and she is asymptomatic. What is the best management?`,
      options: [
        `Pancreatoduodenectomy`,
        `Endoscopic cystoduodenostomy`,
        `Surveillance imaging with MRI and MRCP`,
        `Total pancreatectomy`,
        `No follow-up needed`,
      ],
      correctAnswer: 2,
      explanation: `A cyst communicating with a normal-calibre main duct is a branch-duct IPMN. Without high-risk stigmata (jaundice, enhancing nodule of 5 mm or more, main duct of 10 mm or more) or worrisome features (cyst of 3 cm or more, duct of 5–9 mm, nodule, wall thickening, raised CA 19-9), surveillance is recommended. Resection would expose her to unnecessary morbidity. Drainage is wrong for a neoplastic cyst. IPMN has malignant potential, so stopping follow-up is unsafe.`,
    },
    {
      id: 'q19',
      question: `After a pylorus-preserving pancreatoduodenectomy, a patient's nasogastric tube is removed on the third day, but he vomits large volumes and the tube is reinserted on the ninth day. He tolerates solid food on the eighteenth day. CT excludes a collection. How is this delayed gastric emptying graded by ISGPS?`,
      options: [
        `Grade A`,
        `Grade B`,
        `Grade C`,
        `Not delayed gastric emptying because the tube was removed early`,
        `Grade D`,
      ],
      correctAnswer: 1,
      explanation: `ISGPS grade B delayed gastric emptying is defined by a nasogastric tube needed for 8–14 days, or reinsertion after the seventh postoperative day, and inability to tolerate solids by the fourteenth day. Reinsertion on the ninth day and solids on the eighteenth day fit grade B. Grade A involves reinsertion after the third day or no solids by the seventh day. Grade C requires reinsertion after the fourteenth day or no solids by the twenty-first day. There is no grade D.`,
    },
    {
      id: 'q20',
      question: `A 19-year-old woman presents with abdominal discomfort and a large mass. CT shows a 9 cm well-encapsulated mixed solid and cystic lesion with areas of haemorrhage in the tail of the pancreas, with no metastases. Which is the most likely diagnosis and appropriate management?`,
      options: [
        `Serous cystadenoma; observation`,
        `Pancreatic pseudocyst; cystogastrostomy`,
        `Pancreatic ductal adenocarcinoma; palliative chemotherapy`,
        `Solid pseudopapillary neoplasm; distal pancreatectomy`,
        `Main-duct IPMN; total pancreatectomy`,
      ],
      correctAnswer: 3,
      explanation: `A large encapsulated, mixed solid and cystic haemorrhagic lesion in a young woman is typical of solid pseudopapillary neoplasm, a low-grade malignant tumour that should be completely resected; for a tail lesion this means distal pancreatectomy, and prognosis is excellent. Serous cystadenoma occurs in older women and is microcystic. There is no pancreatitis history for a pseudocyst. Adenocarcinoma is rare at this age and is not encapsulated. Main-duct IPMN affects older adults and the duct.`,
    },
    {
      id: 'q21',
      question: `A 62-year-old woman is planned for elective distal pancreatosplenectomy for body adenocarcinoma after neoadjuvant chemotherapy at UNTH. What is the most appropriate splenectomy-related preparation?`,
      options: [
        `No preparation; vaccinate only if she develops infection`,
        `Lifelong daily oral penicillin with no vaccination`,
        `Pneumococcal, Hib and meningococcal vaccines at least 2 weeks before surgery, with malaria prevention advice`,
        `Vaccinate on the first postoperative day`,
        `Give hepatitis B vaccine only`,
      ],
      correctAnswer: 2,
      explanation: `Patients undergoing elective splenectomy should receive pneumococcal, Haemophilus influenzae type b and meningococcal vaccines, ideally at least 2 weeks before surgery for the best antibody response. In West Africa, malaria in asplenic patients can be severe, so advice on prevention and early treatment of fever is essential. Antibiotic prophylaxis supplements vaccination but does not replace it. Vaccination on the first day after surgery gives a poorer response; emergency cases are vaccinated about 2 weeks postoperatively.`,
    },
    {
      id: 'q22',
      question: `A 33-year-old woman at 20 weeks of gestation has her second episode of mild gallstone pancreatitis in 6 weeks. She has recovered clinically and ultrasound shows gallstones with a normal bile duct. What is the best management?`,
      options: [
        `Defer cholecystectomy until 6 weeks after delivery`,
        `Induce labour once the fetus is viable, then operate`,
        `ERCP with sphincterotomy and stone extraction`,
        `Long-term somatostatin analogue therapy until delivery`,
        `Laparoscopic cholecystectomy during the second trimester`,
      ],
      correctAnswer: 4,
      explanation: `Recurrent gallstone pancreatitis in pregnancy carries significant maternal and fetal risk. Laparoscopic cholecystectomy is safest in the second trimester, when organogenesis is complete and the uterus is not yet large, and prevents further attacks. Deferring until after delivery exposes her to further episodes in the third trimester. ERCP is reserved for cholangitis or bile duct stones, which she does not have. Inducing labour to allow surgery is unjustified, and somatostatin analogues have no role.`,
    },
    {
      id: 'q23',
      question: `A 59-year-old man underwent pancreatoduodenectomy with R0 resection for a T2 N1 pancreatic adenocarcinoma. He has recovered well 6 weeks later with an ECOG performance status of 0. Which adjuvant treatment is most strongly supported by evidence for him?`,
      options: [
        `No further treatment because the margins are clear`,
        `Gemcitabine monotherapy for 3 months`,
        `External-beam radiotherapy alone`,
        `Modified FOLFIRINOX for 6 months`,
        `Lifelong octreotide`,
      ],
      correctAnswer: 3,
      explanation: `Surgery alone rarely cures pancreatic cancer, even with clear margins, because micrometastatic disease is common. In fit patients with good performance status, the PRODIGE 24 trial showed that 6 months of modified FOLFIRINOX gave substantially longer survival than gemcitabine. Gemcitabine with or without capecitabine is for less fit patients and is given for 6 months, not 3. Radiotherapy alone has no proven survival benefit, and octreotide has no antitumour role in adenocarcinoma.`,
    },
    {
      id: 'q24',
      question: `In a district hospital without ERCP or interventional radiology, a 75-year-old frail man with painless jaundice has CT showing a pancreatic head tumour encasing the SMA with multiple liver metastases. He has intractable pruritus. He is fit for a limited laparotomy and the family wishes to relieve his symptoms. What is the most appropriate intervention?`,
      options: [
        `Surgical biliary bypass, adding gastrojejunostomy if duodenal narrowing is present`,
        `Pancreatoduodenectomy with SMA reconstruction`,
        `Neoadjuvant FOLFIRINOX followed by resection`,
        `External biliary drainage by cholecystostomy for life`,
        `No intervention, with antihistamines only`,
      ],
      correctAnswer: 0,
      explanation: `With metastatic, arterially encased disease, cure is impossible, and the aim is symptom relief. Where endoscopic and percutaneous drainage are unavailable, surgical biliary bypass relieves jaundice and pruritus durably, and a gastrojejunostomy is added if the duodenum is narrowed. Resection or SMA reconstruction is futile and dangerous here. Aggressive chemotherapy is unsuitable for a frail elderly patient with metastases. Lifelong external drainage causes fluid and electrolyte losses, and antihistamines rarely control cholestatic pruritus.`,
    },
    {
      id: 'q25',
      question: `Which combination of findings gives the highest predicted risk of clinically relevant pancreatic fistula after pancreatoduodenectomy according to the Fistula Risk Score?`,
      options: [
        `Hard gland, 6 mm duct, adenocarcinoma, blood loss 300 mL`,
        `Soft gland, 2 mm duct, ampullary adenoma, blood loss 1,200 mL`,
        `Hard gland, 2 mm duct, chronic pancreatitis, blood loss 400 mL`,
        `Soft gland, 5 mm duct, adenocarcinoma, blood loss 300 mL`,
        `Hard gland, 8 mm duct, chronic pancreatitis, blood loss 1,000 mL`,
      ],
      correctAnswer: 1,
      explanation: `The Fistula Risk Score combines four factors: soft gland texture, high-risk pathology (anything other than adenocarcinoma or chronic pancreatitis, such as ampullary, duodenal, cystic or neuroendocrine lesions), a small pancreatic duct, and high intraoperative blood loss. The second option has all four adverse factors and carries the highest risk. Hard glands with wide ducts, typical of adenocarcinoma and chronic pancreatitis, have the lowest fistula rates. The other options carry only one or two risk factors.`,
    },
  ],
};

export default article;
